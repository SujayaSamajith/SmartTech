import { Router } from "express";
import { body, param } from "express-validator";
import {
  addToCart,
  deleteCart,
  deleteCartItem,
  readCart,
  setCartItemQuantity,
} from "../controllers/cartController.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireAllowedOrigin } from "../middleware/requireAllowedOrigin.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();
const productIdValidation = body("product_id")
  .custom((value) => (
    (typeof value === "string" && value.trim().length > 0 && value.trim().length <= 191)
    || (Number.isSafeInteger(value) && value > 0)
  ))
  .withMessage("Enter a valid product ID.")
  .customSanitizer((value) => typeof value === "string" ? value.trim() : String(value));
const quantityValidation = body("quantity")
  .isInt({ min: 1, max: 1000 })
  .withMessage("Quantity must be a whole number between 1 and 1000.")
  .toInt();
const itemIdValidation = param("itemId")
  .matches(/^[1-9]\d{0,19}$/)
  .withMessage("Enter a valid cart item ID.");

router.use(authenticate);
router.get("/", readCart);
router.post("/", requireAllowedOrigin, productIdValidation, quantityValidation, validateRequest, addToCart);
router.put("/:itemId", requireAllowedOrigin, itemIdValidation, quantityValidation, validateRequest, setCartItemQuantity);
router.delete("/", requireAllowedOrigin, deleteCart);
router.delete("/:itemId", requireAllowedOrigin, itemIdValidation, validateRequest, deleteCartItem);

export default router;
