import { createContext, useContext } from "react";
import type { CartItem } from "../services/cart";

export type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  total: string;
  isLoading: boolean;
  error: string;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  setQuantity: (itemId: string, productId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
};

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
