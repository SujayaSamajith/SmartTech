# SmartTech Backend API

## Setup

1. Copy `.env.example` to `.env` and set the MySQL password plus a random JWT secret of at least 32 characters. Keep `.env` private.
2. Create the `smarttech_db` database if it does not already exist.
3. Inspect any existing `users` table before applying `migrations/001_create_users.sql`. It uses `CREATE TABLE IF NOT EXISTS`, keeps existing rows, and does not create an admin account. If a `users` table already exists with a different schema, reconcile it with a separate reviewed migration before starting this API.
4. Before enabling cart APIs, inspect the existing `products` table and run `migrations/002_create_cart_items.sql` in MySQL Workbench with `smarttech_db` selected. It requires `products.id`; cart reads also need a name, price, and stock column. If product IDs are numeric, the frontend catalog must match them or the table must expose a `slug`, `product_slug`, or `sku` matching the current catalog IDs.
5. Install and run:

   ```powershell
   npm install
   npm run dev
   ```

The API listens on port 5000 by default. `GET /health` reports whether MySQL is connected.

## Session behavior

The API puts a signed JWT in the `HttpOnly` `smarttech_session` cookie after login. The cookie lasts 12 hours by default or 30 days when Remember me is selected. Logout clears the cookie. The browser cannot read the JWT, and the frontend keeps only the safe user profile in memory. In production, serve over HTTPS and set `COOKIE_SAME_SITE=none` only when the frontend and API are on different sites; `Secure` is then enabled automatically.

The default allowed frontend origins are `http://localhost:5173` and `http://127.0.0.1:5173`. Change `FRONTEND_ORIGINS` for deployment.

## Cart migration

Select `smarttech_db` before running `migrations/002_create_cart_items.sql`. The script reads the existing `users.id` and `products.id` SQL types and uses them for the foreign keys. It requires a `products` table with an `id` key. Cart APIs also require product name, price, and stock columns; common names are supported (`name`/`product_name`, `price`/`product_price`/`unit_price`, and `stock`/`stock_quantity`/`quantity`). Product images can come from the product row or the `product_images` table. The repository resolves incoming product IDs against `products.id` and, if present, `slug`, `product_slug`, or `sku`. Inspect the current database first; the migration never seeds or deletes users/products.
