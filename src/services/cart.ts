import { isAxiosError } from "axios";
import api from "./api";

export type CartItem = {
  id: string;
  productId: string;
  productSlug: string | null;
  name: string;
  price: string;
  image: string | null;
  stock: number | null;
  quantity: number;
  subtotal: string;
};

export type CartSnapshot = {
  items: CartItem[];
  itemCount: number;
  total: string;
};

type CartResponse = { cart: CartSnapshot };

export async function fetchCart(): Promise<CartSnapshot> {
  const { data } = await api.get<CartResponse>("/cart");
  return data.cart;
}

export async function addCartProduct(productId: string, quantity: number): Promise<CartSnapshot> {
  const { data } = await api.post<CartResponse>("/cart", { product_id: productId, quantity });
  return data.cart;
}

export async function updateCartProduct(itemId: string, quantity: number): Promise<CartSnapshot> {
  const { data } = await api.put<CartResponse>(`/cart/${encodeURIComponent(itemId)}`, { quantity });
  return data.cart;
}

export async function removeCartProduct(itemId: string): Promise<CartSnapshot> {
  const { data } = await api.delete<CartResponse>(`/cart/${encodeURIComponent(itemId)}`);
  return data.cart;
}

export async function clearRemoteCart(): Promise<CartSnapshot> {
  const { data } = await api.delete<CartResponse>("/cart");
  return data.cart;
}

export function getCartErrorMessage(error: unknown, fallback = "Could not update your cart. Please try again."): string {
  if (isAxiosError<{ message?: string }>(error)) {
    if (error.response?.data?.message) return error.response.data.message;
    if (!error.response) return "Could not reach SmartTech. Check that the backend and database are running.";
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
