import pool from "../config/database.js";

export class CartServiceError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const quote = (identifier) => `\`${String(identifier).replaceAll("`", "``")}\``;
let productSchemaPromise;

async function getProductSchema() {
  if (!productSchemaPromise) {
    productSchemaPromise = (async () => {
      const [columns] = await pool.execute(
        `SELECT TABLE_NAME AS tableName, COLUMN_NAME AS columnName
           FROM INFORMATION_SCHEMA.COLUMNS
          WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME IN ('products', 'product_images')`,
      );
      const products = new Set(columns.filter((column) => column.tableName === "products").map((column) => column.columnName));
      const images = new Set(columns.filter((column) => column.tableName === "product_images").map((column) => column.columnName));
      const pick = (set, candidates) => candidates.find((candidate) => set.has(candidate));
      const schema = {
        id: products.has("id") ? "id" : null,
        name: pick(products, ["name", "product_name", "product_title", "title"]),
        price: pick(products, ["price", "product_price", "unit_price", "amount"]),
        stock: pick(products, ["stock", "stock_quantity", "quantity_in_stock", "available_stock", "available_quantity", "units_in_stock", "quantity"]),
        slug: pick(products, ["slug", "product_slug", "sku"]),
        routeSlug: pick(products, ["slug", "product_slug"]),
        directImage: pick(products, ["image_url", "image", "product_image", "thumbnail_url", "image_path", "main_image"]),
        relatedImage: pick(images, ["image_url", "image", "url", "image_path"]),
        relatedProductId: images.has("product_id") ? "product_id" : null,
        relatedPrimary: pick(images, ["is_primary", "is_main"]),
        relatedSort: pick(images, ["sort_order", "position"]),
      };

      if (!schema.id || !schema.name || !schema.price || !schema.stock) {
        throw new CartServiceError(503, "The product catalog must expose an id, name, price, and stock column before cart operations are available.");
      }
      return schema;
    })().catch((error) => {
      productSchemaPromise = undefined;
      throw error;
    });
  }
  return productSchemaPromise;
}

function imageExpression(schema) {
  if (schema.directImage) return `p.${quote(schema.directImage)}`;
  if (!schema.relatedImage || !schema.relatedProductId) return "NULL";
  const order = schema.relatedPrimary
    ? ` ORDER BY pi.${quote(schema.relatedPrimary)} DESC`
    : schema.relatedSort
      ? ` ORDER BY pi.${quote(schema.relatedSort)} ASC`
      : "";
  return `(SELECT pi.${quote(schema.relatedImage)} FROM product_images pi WHERE pi.${quote(schema.relatedProductId)} = p.${quote(schema.id)}${order} LIMIT 1)`;
}

function selectedProductColumns(schema) {
  return `CAST(p.${quote(schema.id)} AS CHAR) AS productId,
          ${schema.routeSlug ? `p.${quote(schema.routeSlug)} AS productSlug` : "NULL AS productSlug"},
          p.${quote(schema.name)} AS name,
          p.${quote(schema.price)} AS price,
          p.${quote(schema.stock)} AS stock,
          ${imageExpression(schema)} AS image`;
}

export async function findProduct(executor, productIdentifier, { lock = false } = {}) {
  const schema = await getProductSchema();
  const lockClause = lock ? " FOR UPDATE" : "";
  const [idRows] = await executor.execute(
    `SELECT ${selectedProductColumns(schema)}
       FROM products p
      WHERE CAST(p.${quote(schema.id)} AS CHAR) = ?
      LIMIT 1${lockClause}`,
    [productIdentifier],
  );
  if (idRows[0] || !schema.slug) return idRows[0] ?? null;
  const [slugRows] = await executor.execute(
    `SELECT ${selectedProductColumns(schema)}
       FROM products p
      WHERE p.${quote(schema.slug)} = ?
      LIMIT 1${lockClause}`,
    [productIdentifier],
  );
  return slugRows[0] ?? null;
}

export async function getCart(userId) {
  const schema = await getProductSchema();
  const [rows] = await pool.execute(
    `SELECT CAST(ci.id AS CHAR) AS id,
            ${selectedProductColumns(schema)},
            ci.quantity,
            p.${quote(schema.price)} * ci.quantity AS subtotal
       FROM cart_items ci
       JOIN products p ON p.${quote(schema.id)} = ci.product_id
      WHERE ci.user_id = ?
      ORDER BY ci.created_at DESC, ci.id DESC`,
    [userId],
  );
  const [totals] = await pool.execute(
    `SELECT COALESCE(SUM(p.${quote(schema.price)} * ci.quantity), 0.00) AS total
       FROM cart_items ci
       JOIN products p ON p.${quote(schema.id)} = ci.product_id
      WHERE ci.user_id = ?`,
    [userId],
  );
  const items = rows.map((row) => ({
    ...row,
    id: String(row.id),
    productId: String(row.productId),
    productSlug: row.productSlug == null ? null : String(row.productSlug),
    quantity: Number(row.quantity),
    stock: Number(row.stock),
    price: String(row.price),
    subtotal: String(row.subtotal),
    image: row.image == null ? null : String(row.image),
  }));
  return {
    items,
    itemCount: items.reduce((count, item) => count + item.quantity, 0),
    total: String(totals[0]?.total ?? "0.00"),
  };
}

export async function addCartItem(userId, productIdentifier, quantity) {
  const connection = await pool.getConnection();
  let existingItem = false;
  try {
    await connection.beginTransaction();
    const product = await findProduct(connection, productIdentifier, { lock: true });
    if (!product) throw new CartServiceError(404, "This product is not available.");
    const stock = Number(product.stock);
    if (!Number.isInteger(stock) || stock < 0) throw new CartServiceError(503, "The product stock value is invalid.");
    if (quantity > stock) throw new CartServiceError(409, `Only ${stock} item${stock === 1 ? " is" : "s are"} available.`);

    const [rows] = await connection.execute(
      "SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ? FOR UPDATE",
      [userId, product.productId],
    );
    const currentQuantity = Number(rows[0]?.quantity ?? 0);
    existingItem = rows.length > 0;
    if (currentQuantity + quantity > stock) {
      throw new CartServiceError(409, `Your cart already contains ${currentQuantity}. Only ${Math.max(0, stock - currentQuantity)} more item${stock - currentQuantity === 1 ? " is" : "s are"} available.`);
    }

    await connection.execute(
      `INSERT INTO cart_items (user_id, product_id, quantity)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE quantity = cart_items.quantity + VALUES(quantity)`,
      [userId, product.productId, quantity],
    );
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
  return { cart: await getCart(userId), existingItem };
}

export async function updateCartItem(userId, itemId, quantity) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute(
      `SELECT ci.id, p.${quote((await getProductSchema()).stock)} AS stock
         FROM cart_items ci
         JOIN products p ON p.id = ci.product_id
        WHERE ci.user_id = ? AND ci.id = ?
        FOR UPDATE`,
      [userId, itemId],
    );
    const item = rows[0];
    if (!item) throw new CartServiceError(404, "Cart item not found.");
    const stock = Number(item.stock);
    if (quantity > stock) throw new CartServiceError(409, `Only ${stock} item${stock === 1 ? " is" : "s are"} available.`);
    await connection.execute("UPDATE cart_items SET quantity = ? WHERE user_id = ? AND id = ?", [quantity, userId, itemId]);
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
  return getCart(userId);
}

export async function removeCartItem(userId, itemId) {
  const [result] = await pool.execute("DELETE FROM cart_items WHERE user_id = ? AND id = ?", [userId, itemId]);
  return result.affectedRows > 0;
}

export async function clearCart(userId) {
  await pool.execute("DELETE FROM cart_items WHERE user_id = ?", [userId]);
}
