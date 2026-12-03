import {
  addCartItem,
  CartServiceError,
  clearCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../models/cartModel.js";

function handleCartError(error, req, res, next) {
  if (error instanceof CartServiceError) {
    return res.status(error.status).json({ message: error.message });
  }
  if (["ECONNREFUSED", "ETIMEDOUT", "ER_NO_SUCH_TABLE", "ER_BAD_FIELD_ERROR", "ER_NO_REFERENCED_ROW_2"].includes(error?.code)) {
    return res.status(503).json({ message: "Cart storage or product catalog is unavailable. Check the database schema and connection." });
  }
  return next(error);
}

export async function readCart(req, res, next) {
  try {
    return res.json({ cart: await getCart(req.auth.userId) });
  } catch (error) {
    return handleCartError(error, req, res, next);
  }
}

export async function addToCart(req, res, next) {
  try {
    const result = await addCartItem(req.auth.userId, req.body.product_id, req.body.quantity);
    const message = result.existingItem ? "Cart quantity updated." : "Product added to your cart.";
    return res.status(result.existingItem ? 200 : 201).json({ message, cart: result.cart });
  } catch (error) {
    return handleCartError(error, req, res, next);
  }
}

export async function setCartItemQuantity(req, res, next) {
  try {
    const cart = await updateCartItem(req.auth.userId, req.params.itemId, req.body.quantity);
    return res.json({ message: "Cart quantity updated.", cart });
  } catch (error) {
    return handleCartError(error, req, res, next);
  }
}

export async function deleteCartItem(req, res, next) {
  try {
    const deleted = await removeCartItem(req.auth.userId, req.params.itemId);
    if (!deleted) return res.status(404).json({ message: "Cart item not found." });
    return res.json({ message: "Product removed from your cart.", cart: await getCart(req.auth.userId) });
  } catch (error) {
    return handleCartError(error, req, res, next);
  }
}

export async function deleteCart(req, res, next) {
  try {
    await clearCart(req.auth.userId);
    return res.json({ message: "Your cart has been cleared.", cart: await getCart(req.auth.userId) });
  } catch (error) {
    return handleCartError(error, req, res, next);
  }
}
