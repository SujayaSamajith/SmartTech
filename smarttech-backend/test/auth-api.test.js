import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { randomBytes, randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";

process.env.JWT_SECRET = randomBytes(48).toString("hex");
process.env.FRONTEND_ORIGINS = "http://localhost:5173";
process.env.JWT_ISSUER = "smarttech-api-test";
process.env.JWT_AUDIENCE = "smarttech-web-test";

const { default: app } = await import("../app.js");
const { default: pool } = await import("../config/database.js");
let server;
let baseUrl;
let databaseReady = false;
let cartDatabaseReady = false;
let stockedProductId;
let stockedProductQuantity;

try {
  await pool.query("SELECT id, full_name, email, password_hash, phone_number, role FROM users LIMIT 0");
  databaseReady = true;
} catch {
  // Keep validation and authorization tests runnable without a configured MySQL database.
}

if (databaseReady) {
  try {
    const [productColumns] = await pool.query(
      "SELECT COLUMN_NAME AS columnName FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'products'",
    );
    const [cartColumns] = await pool.query(
      "SELECT COLUMN_NAME AS columnName FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'cart_items'",
    );
    const productColumnNames = new Set(productColumns.map((column) => column.columnName));
    const cartColumnNames = new Set(cartColumns.map((column) => column.columnName));
    const stockColumn = ["stock", "stock_quantity", "quantity_in_stock", "available_stock", "available_quantity", "units_in_stock", "quantity"].find((column) => productColumnNames.has(column));
    const hasName = ["name", "product_name", "product_title", "title"].some((column) => productColumnNames.has(column));
    const hasPrice = ["price", "product_price", "unit_price", "amount"].some((column) => productColumnNames.has(column));
    const hasCartColumns = ["id", "user_id", "product_id", "quantity"].every((column) => cartColumnNames.has(column));
    if (stockColumn && hasName && hasPrice && hasCartColumns) {
      const safeStockColumn = `\`${stockColumn.replaceAll("`", "``")}\``;
      const [stockRows] = await pool.query(
        `SELECT CAST(id AS CHAR) AS productId, ${safeStockColumn} AS stock FROM products WHERE ${safeStockColumn} >= 2 LIMIT 1`,
      );
      if (stockRows[0]) {
        cartDatabaseReady = true;
        stockedProductId = String(stockRows[0].productId);
        stockedProductQuantity = Number(stockRows[0].stock);
      }
    }
  } catch {
    // Cart integration tests require the cart migration, catalog fields, and an in-stock product.
  }
}

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  await pool.end();
});

function customerCookie(expiresIn = "5m") {
  const token = jwt.sign({ role: "customer" }, process.env.JWT_SECRET, {
    subject: "42",
    issuer: process.env.JWT_ISSUER,
    audience: process.env.JWT_AUDIENCE,
    expiresIn,
  });
  return `smarttech_session=${token}`;
}

test("registration rejects an invalid email before database access", async () => {
  const response = await fetch(`${baseUrl}/api/auth/register`, {
    method: "POST",
    headers: { Origin: "http://localhost:5173", "Content-Type": "application/json" },
    body: JSON.stringify({ fullName: "Test User", email: "not-an-email", password: "SmartTech123" }),
  });
  assert.equal(response.status, 400);
  assert.ok((await response.json()).errors.some((error) => error.field === "email"));
});

test("registration rejects a weak password before database access", async () => {
  const response = await fetch(`${baseUrl}/api/auth/register`, {
    method: "POST",
    headers: { Origin: "http://localhost:5173", "Content-Type": "application/json" },
    body: JSON.stringify({ fullName: "Test User", email: "test@example.com", password: "weak" }),
  });
  assert.equal(response.status, 400);
  assert.ok((await response.json()).errors.some((error) => error.field === "password"));
});

test("private and admin endpoints reject requests without a session", async () => {
  const [me, admin] = await Promise.all([
    fetch(`${baseUrl}/api/auth/me`),
    fetch(`${baseUrl}/api/admin/status`),
  ]);
  assert.equal(me.status, 401);
  assert.equal(admin.status, 401);
});

test("a customer session cannot access the admin endpoint", async () => {
  const response = await fetch(`${baseUrl}/api/admin/status`, {
    headers: { Cookie: customerCookie() },
  });
  assert.equal(response.status, 403);
});

test("expired sessions are rejected", async () => {
  const response = await fetch(`${baseUrl}/api/auth/me`, {
    headers: { Cookie: customerCookie("-1s") },
  });
  assert.equal(response.status, 401);
});

test("logout clears the HttpOnly session cookie", async () => {
  const response = await fetch(`${baseUrl}/api/auth/logout`, {
    method: "POST",
    headers: { Origin: "http://localhost:5173" },
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("set-cookie") || "", /smarttech_session=.*HttpOnly/i);
  assert.match(response.headers.get("set-cookie") || "", /Expires=Thu, 01 Jan 1970/i);
});

test("unapproved browser origins are rejected", async () => {
  const response = await fetch(`${baseUrl}/api/auth/me`, {
    headers: { Origin: "https://unapproved.example" },
  });
  assert.equal(response.status, 403);
});

test("all cart endpoints require an authenticated session", async () => {
  const requests = [
    ["GET", "/api/cart"],
    ["POST", "/api/cart", { product_id: "sample-product", quantity: 1 }],
    ["PUT", "/api/cart/1", { quantity: 2 }],
    ["DELETE", "/api/cart/1"],
    ["DELETE", "/api/cart"],
  ];
  for (const [method, path, body] of requests) {
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: {
        ...(method !== "GET" ? { Origin: "http://localhost:5173" } : {}),
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    assert.equal(response.status, 401, `${method} ${path} must require a session`);
  }
});

test("cart endpoints reject malformed product IDs, item IDs, and quantities", async () => {
  const cookie = customerCookie();
  const requests = [
    ["POST", "/api/cart", { product_id: "", quantity: 1 }],
    ["POST", "/api/cart", { product_id: "sample-product", quantity: 0 }],
    ["PUT", "/api/cart/not-a-row", { quantity: 2 }],
    ["PUT", "/api/cart/1", { quantity: -4 }],
    ["DELETE", "/api/cart/not-a-row"],
  ];
  for (const [method, path, body] of requests) {
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: {
        Origin: "http://localhost:5173",
        Cookie: cookie,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    assert.equal(response.status, 400, `${method} ${path} must validate input before touching the database`);
  }
});

test("database-backed register, duplicate, login, session, and logout flow", { skip: databaseReady ? false : "MySQL users table is unavailable; configure the DB and apply the migration to run this integration test." }, async () => {
  const email = `${randomUUID()}@example.com`;
  const password = `SmartTech-${randomBytes(12).toString("hex")}A1`;
  const userDetails = {
    fullName: "SmartTech Auth Test",
    email,
    password,
  };

  try {
    const registerResponse = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { Origin: "http://localhost:5173", "Content-Type": "application/json" },
      body: JSON.stringify(userDetails),
    });
    assert.equal(registerResponse.status, 201);
    const registered = await registerResponse.json();
    assert.equal(registered.user.email, email);
    assert.equal(registered.user.role, "customer");
    assert.equal("passwordHash" in registered.user, false);
    assert.equal("password_hash" in registered.user, false);

    const duplicateResponse = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { Origin: "http://localhost:5173", "Content-Type": "application/json" },
      body: JSON.stringify(userDetails),
    });
    assert.equal(duplicateResponse.status, 409);

    const invalidLoginResponse = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { Origin: "http://localhost:5173", "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: `${password}-wrong` }),
    });
    assert.equal(invalidLoginResponse.status, 401);

    const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { Origin: "http://localhost:5173", "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    assert.equal(loginResponse.status, 200);
    const cookie = (loginResponse.headers.get("set-cookie") || "").split(";")[0];
    assert.match(loginResponse.headers.get("set-cookie") || "", /HttpOnly/i);
    assert.ok(cookie.startsWith("smarttech_session="));

    const meResponse = await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: cookie } });
    assert.equal(meResponse.status, 200);
    assert.equal((await meResponse.json()).user.id, registered.user.id);

    const logoutResponse = await fetch(`${baseUrl}/api/auth/logout`, {
      method: "POST",
      headers: { Origin: "http://localhost:5173", Cookie: cookie },
    });
    assert.equal(logoutResponse.status, 200);
    const clearedCookie = (logoutResponse.headers.get("set-cookie") || "").split(";")[0];
    const afterLogoutResponse = await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: clearedCookie } });
    assert.equal(afterLogoutResponse.status, 401);
  } finally {
    await pool.execute("DELETE FROM users WHERE email = ?", [email]);
  }
});

test("database-backed cart stock, duplicate, quantity, persistence, ownership, removal, and clear flow", { skip: cartDatabaseReady ? false : "MySQL cart/product schema or a product with stock is unavailable; configure it to run this integration test." }, async () => {
  const firstEmail = `${randomUUID()}@example.com`;
  const secondEmail = `${randomUUID()}@example.com`;
  const password = `SmartTech-${randomBytes(12).toString("hex")}A1`;
  const emails = [firstEmail, secondEmail];
  const origin = "http://localhost:5173";

  async function createCustomer(email) {
    const details = { fullName: "SmartTech Cart Test", email, password };
    const registration = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { Origin: origin, "Content-Type": "application/json" },
      body: JSON.stringify(details),
    });
    assert.equal(registration.status, 201);
    const login = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { Origin: origin, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    assert.equal(login.status, 200);
    return (login.headers.get("set-cookie") || "").split(";")[0];
  }

  async function cartRequest(cookie, method, path, body) {
    return fetch(`${baseUrl}/api/cart${path}`, {
      method,
      headers: {
        Origin: origin,
        Cookie: cookie,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  }

  try {
    const firstCookie = await createCustomer(firstEmail);
    const secondCookie = await createCustomer(secondEmail);
    const initial = await cartRequest(firstCookie, "GET", "");
    assert.equal((await initial.json()).cart.items.length, 0);

    if (stockedProductQuantity < 1000) {
      const overStock = await cartRequest(firstCookie, "POST", "", { product_id: stockedProductId, quantity: stockedProductQuantity + 1 });
      assert.equal(overStock.status, 409);
    }

    const firstAdd = await cartRequest(firstCookie, "POST", "", { product_id: stockedProductId, quantity: 1 });
    assert.equal(firstAdd.status, 201);
    const repeatAdd = await cartRequest(firstCookie, "POST", "", { product_id: stockedProductId, quantity: 1 });
    assert.equal(repeatAdd.status, 200);
    const repeatedCart = (await repeatAdd.json()).cart;
    assert.equal(repeatedCart.items.length, 1);
    assert.equal(repeatedCart.items[0].quantity, 2);
    assert.ok(Number(repeatedCart.items[0].subtotal) > 0);
    assert.equal(Number(repeatedCart.total), Number(repeatedCart.items[0].subtotal));

    const persisted = await cartRequest(firstCookie, "GET", "");
    assert.equal((await persisted.json()).cart.items[0].quantity, 2);
    const itemId = repeatedCart.items[0].id;
    const increase = await cartRequest(firstCookie, "PUT", `/${itemId}`, { quantity: 2 });
    assert.equal((await increase.json()).cart.items[0].quantity, 2);
    const decrease = await cartRequest(firstCookie, "PUT", `/${itemId}`, { quantity: 1 });
    assert.equal((await decrease.json()).cart.items[0].quantity, 1);

    const otherCustomerCart = await cartRequest(secondCookie, "GET", "");
    assert.equal((await otherCustomerCart.json()).cart.items.length, 0);
    const crossCustomerDelete = await cartRequest(secondCookie, "DELETE", `/${itemId}`);
    assert.equal(crossCustomerDelete.status, 404);
    const originalOwnerCart = await cartRequest(firstCookie, "GET", "");
    assert.equal((await originalOwnerCart.json()).cart.items.length, 1);

    const remove = await cartRequest(firstCookie, "DELETE", `/${itemId}`);
    assert.equal((await remove.json()).cart.items.length, 0);
    await cartRequest(firstCookie, "POST", "", { product_id: stockedProductId, quantity: 1 });

    const logout = await fetch(`${baseUrl}/api/auth/logout`, {
      method: "POST",
      headers: { Origin: origin, Cookie: firstCookie },
    });
    assert.equal(logout.status, 200);
    const relogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { Origin: origin, "Content-Type": "application/json" },
      body: JSON.stringify({ email: firstEmail, password }),
    });
    assert.equal(relogin.status, 200);
    const reloginCookie = (relogin.headers.get("set-cookie") || "").split(";")[0];
    const afterLogin = await cartRequest(reloginCookie, "GET", "");
    assert.equal((await afterLogin.json()).cart.items[0].quantity, 1);

    const clear = await cartRequest(reloginCookie, "DELETE", "");
    assert.equal((await clear.json()).cart.items.length, 0);
  } finally {
    await pool.execute("DELETE FROM cart_items WHERE user_id IN (SELECT id FROM users WHERE email IN (?, ?))", emails);
    await pool.execute("DELETE FROM users WHERE email IN (?, ?)", emails);
  }
});
