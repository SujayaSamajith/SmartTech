-- Select smarttech_db before running this migration.
-- This preserves existing users/products and copies their actual key types.
-- The products table must have an `id` primary/unique key.
DELIMITER $$
DROP PROCEDURE IF EXISTS create_smarttech_cart_items$$
CREATE PROCEDURE create_smarttech_cart_items()
BEGIN
  DECLARE user_id_type VARCHAR(255);
  DECLARE user_id_charset VARCHAR(64);
  DECLARE user_id_collation VARCHAR(64);
  DECLARE product_id_type VARCHAR(255);
  DECLARE product_id_charset VARCHAR(64);
  DECLARE product_id_collation VARCHAR(64);

  DECLARE CONTINUE HANDLER FOR NOT FOUND
  BEGIN
    SET user_id_type = NULL;
    SET product_id_type = NULL;
  END;

  SELECT COLUMN_TYPE, CHARACTER_SET_NAME, COLLATION_NAME
    INTO user_id_type, user_id_charset, user_id_collation
    FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'users' AND COLUMN_NAME = 'id'
   LIMIT 1;

  SELECT COLUMN_TYPE, CHARACTER_SET_NAME, COLLATION_NAME
    INTO product_id_type, product_id_charset, product_id_collation
    FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'products' AND COLUMN_NAME = 'id'
   LIMIT 1;

  IF user_id_type IS NULL OR product_id_type IS NULL THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'cart_items migration requires users.id and products.id in the selected database';
  END IF;

  IF user_id_charset IS NOT NULL THEN
    SET user_id_type = CONCAT(user_id_type, ' CHARACTER SET ', user_id_charset, ' COLLATE ', user_id_collation);
  END IF;
  IF product_id_charset IS NOT NULL THEN
    SET product_id_type = CONCAT(product_id_type, ' CHARACTER SET ', product_id_charset, ' COLLATE ', product_id_collation);
  END IF;

  SET @cart_items_ddl = CONCAT(
    'CREATE TABLE IF NOT EXISTS cart_items (',
    'id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,',
    'user_id ', user_id_type, ' NOT NULL,',
    'product_id ', product_id_type, ' NOT NULL,',
    'quantity INT UNSIGNED NOT NULL DEFAULT 1,',
    'created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,',
    'updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,',
    'PRIMARY KEY (id),',
    'UNIQUE KEY uq_cart_items_user_product (user_id, product_id),',
    'KEY idx_cart_items_product (product_id),',
    'CONSTRAINT chk_cart_items_quantity CHECK (quantity >= 1),',
    'CONSTRAINT fk_cart_items_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,',
    'CONSTRAINT fk_cart_items_product FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE',
    ') ENGINE=InnoDB DEFAULT CHARACTER SET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci'
  );

  PREPARE create_cart_items_stmt FROM @cart_items_ddl;
  EXECUTE create_cart_items_stmt;
  DEALLOCATE PREPARE create_cart_items_stmt;
END$$
CALL create_smarttech_cart_items()$$
DROP PROCEDURE create_smarttech_cart_items$$
DELIMITER ;
