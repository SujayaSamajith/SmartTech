import { isAxiosError } from "axios";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { CartContext } from "./CartContext";
import type { CartContextValue } from "./CartContext";
import {
  addCartProduct,
  clearRemoteCart,
  fetchCart,
  getCartErrorMessage,
  removeCartProduct,
  updateCartProduct,
} from "../services/cart";
import type { CartItem, CartSnapshot } from "../services/cart";
import { getProductById } from "../data/products";

const GUEST_CART_KEY = "smarttech_guest_cart_v1";
const EMPTY_CART: CartSnapshot = { items: [], itemCount: 0, total: "0.00" };
type GuestCartEntry = { productId: string; quantity: number };

function readGuestEntries(): GuestCartEntry[] {
  try {
    const saved = window.sessionStorage.getItem(GUEST_CART_KEY);
    const parsed: unknown = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(parsed)) return [];
    const entries = new Map<string, number>();
    for (const item of parsed) {
      if (
        item && typeof item.productId === "string" && Number.isInteger(item.quantity)
        && item.quantity > 0
      ) {
        entries.set(item.productId, (entries.get(item.productId) ?? 0) + item.quantity);
      }
    }
    return [...entries].map(([productId, quantity]) => ({ productId, quantity }));
  } catch {
    return [];
  }
}

function writeGuestEntries(entries: GuestCartEntry[]) {
  try {
    if (entries.length) window.sessionStorage.setItem(GUEST_CART_KEY, JSON.stringify(entries));
    else window.sessionStorage.removeItem(GUEST_CART_KEY);
  } catch {
    // Guest storage is an optional convenience; cart actions remain available for this page session.
  }
}

function guestSnapshot(entries: GuestCartEntry[]): CartSnapshot {
  const items: CartItem[] = entries.flatMap(({ productId, quantity }) => {
    const product = getProductById(productId);
    if (!product) return [];
    const safeQuantity = product.stock === undefined ? quantity : Math.min(quantity, product.stock);
    return [{
      id: productId,
      productId,
      productSlug: productId,
      name: product.name,
      price: String(product.amount),
      image: product.image,
      stock: product.stock ?? null,
      quantity: safeQuantity,
      subtotal: String(product.amount * safeQuantity),
    }];
  }).filter((item) => item.quantity > 0);
  return {
    items,
    itemCount: items.reduce((count, item) => count + item.quantity, 0),
    total: String(items.reduce((sum, item) => sum + Number(item.subtotal), 0)),
  };
}

async function fetchAndMergeGuestCart(): Promise<{ cart: CartSnapshot; message: string }> {
  let snapshot = await fetchCart();
  const pending = readGuestEntries();
  let stockRejected = false;

  for (const guestEntry of pending) {
    try {
      snapshot = await addCartProduct(guestEntry.productId, guestEntry.quantity);
      writeGuestEntries(readGuestEntries().filter((entry) => entry.productId !== guestEntry.productId));
    } catch (mergeError) {
      const status = isAxiosError(mergeError) ? mergeError.response?.status : undefined;
      if (status !== 404 && status !== 409) throw mergeError;
      stockRejected = true;
      writeGuestEntries(readGuestEntries().filter((entry) => entry.productId !== guestEntry.productId));
    }
  }

  if (pending.length) snapshot = await fetchCart();
  return {
    cart: snapshot,
    message: stockRejected
      ? "Some guest items were not added because the product was unavailable or stock had changed."
      : "",
  };
}

function CartProvider({ children }: { children: ReactNode }) {
  const { user, isLoading: authLoading, logout } = useAuth();
  const userId = user ? String(user.id) : null;
  const [cart, setCart] = useState<CartSnapshot>(EMPTY_CART);
  const [ownerId, setOwnerId] = useState<string | null | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const lastUserId = useRef<string | null>(null);
  const expiredSession = useRef(false);
  const userCartRequest = useRef<{ userId: string; promise: Promise<{ cart: CartSnapshot; message: string }> } | null>(null);

  const expireSession = useCallback(async () => {
    expiredSession.current = true;
    await logout().catch(() => undefined);
  }, [logout]);

  useEffect(() => {
    if (authLoading) {
      return;
    }

    let active = true;
    if (userId) {
      lastUserId.current = userId;

      let request = userCartRequest.current;
      if (!request || request.userId !== userId) {
        const promise = fetchAndMergeGuestCart();
        request = { userId, promise };
        userCartRequest.current = request;
      }

      request.promise
        .then(({ cart: nextCart, message }) => {
          if (active) {
            setOwnerId(userId);
            setCart(nextCart);
            setError(message);
          }
        })
        .catch(async (loadError: unknown) => {
          if (!active) return;
          const expired = isAxiosError(loadError) && loadError.response?.status === 401;
          setOwnerId(userId);
          setCart(EMPTY_CART);
          setError(expired ? "Your session expired. Sign in again to sync your saved cart." : getCartErrorMessage(loadError, "Could not load your saved cart."));
          if (expired) await expireSession();
        })
        .finally(() => {
          if (active) setIsLoading(false);
          if (userCartRequest.current?.promise === request?.promise) userCartRequest.current = null;
        });
    } else {
      let nextCart = EMPTY_CART;
      if (lastUserId.current !== null) {
        writeGuestEntries([]);
        lastUserId.current = null;
      } else {
        nextCart = guestSnapshot(readGuestEntries());
      }
      const nextError = expiredSession.current ? "Your session expired. Sign in again to sync your saved cart." : "";
      expiredSession.current = false;
      Promise.resolve().then(() => {
        if (!active) return;
        setOwnerId(null);
        setCart(nextCart);
        setIsLoading(false);
        setError(nextError);
      });
    }

    return () => { active = false; };
  }, [authLoading, userId, expireSession]);

  const updateFromError = useCallback(async (mutationError: unknown) => {
    const expired = isAxiosError(mutationError) && mutationError.response?.status === 401;
    setError(expired ? "Your session expired. Sign in again to sync your saved cart." : getCartErrorMessage(mutationError));
    if (expired) await expireSession();
  }, [expireSession]);

  const addToCart = useCallback(async (productId: string, quantity = 1) => {
    setError("");
    try {
      if (authLoading) throw new Error("Your cart is still loading. Try again in a moment.");
      if (!Number.isInteger(quantity) || quantity < 1) throw new Error("Choose a quantity of at least one.");
      if (userId) {
        const nextCart = await addCartProduct(productId, quantity);
        setCart(nextCart);
        setOwnerId(userId);
        return;
      }

      const product = getProductById(productId);
      if (!product) throw new Error("This product is not available.");
      const entries = readGuestEntries();
      const current = entries.find((entry) => entry.productId === productId)?.quantity ?? 0;
      if (product.stock !== undefined && current + quantity > product.stock) {
        throw new Error(`Only ${product.stock} item${product.stock === 1 ? " is" : "s are"} available.`);
      }
      const nextEntries = entries.filter((entry) => entry.productId !== productId);
      nextEntries.push({ productId, quantity: current + quantity });
      writeGuestEntries(nextEntries);
      setCart(guestSnapshot(nextEntries));
      setOwnerId(null);
    } catch (mutationError) {
      await updateFromError(mutationError);
      throw mutationError;
    }
  }, [authLoading, updateFromError, userId]);

  const setQuantity = useCallback(async (itemId: string, productId: string, quantity: number) => {
    setError("");
    try {
      if (quantity <= 0) {
        if (userId) setCart(await removeCartProduct(itemId));
        else {
          const nextEntries = readGuestEntries().filter((entry) => entry.productId !== productId);
          writeGuestEntries(nextEntries);
          setCart(guestSnapshot(nextEntries));
        }
        return;
      }
      if (userId) {
        const nextCart = await updateCartProduct(itemId, quantity);
        setCart(nextCart);
      } else {
        const entries = readGuestEntries();
        const product = getProductById(productId);
        if (product?.stock !== undefined && quantity > product.stock) {
          throw new Error(`Only ${product.stock} item${product.stock === 1 ? " is" : "s are"} available.`);
        }
        const nextEntries = entries.map((entry) => entry.productId === productId ? { ...entry, quantity } : entry);
        writeGuestEntries(nextEntries);
        setCart(guestSnapshot(nextEntries));
      }
    } catch (mutationError) {
      await updateFromError(mutationError);
      throw mutationError;
    }
  }, [updateFromError, userId]);

  const removeFromCart = useCallback(async (itemId: string) => {
    setError("");
    try {
      if (userId) {
        setCart(await removeCartProduct(itemId));
      } else {
        const nextEntries = readGuestEntries().filter((entry) => entry.productId !== itemId);
        writeGuestEntries(nextEntries);
        setCart(guestSnapshot(nextEntries));
      }
    } catch (mutationError) {
      await updateFromError(mutationError);
      throw mutationError;
    }
  }, [updateFromError, userId]);

  const clearCart = useCallback(async () => {
    setError("");
    try {
      if (userId) setCart(await clearRemoteCart());
      else {
        writeGuestEntries([]);
        setCart(EMPTY_CART);
      }
    } catch (mutationError) {
      await updateFromError(mutationError);
      throw mutationError;
    }
  }, [updateFromError, userId]);

  const refreshCart = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      if (userId) {
        const result = await fetchAndMergeGuestCart();
        setCart(result.cart);
        setOwnerId(userId);
        setError(result.message);
      } else setCart(guestSnapshot(readGuestEntries()));
    } catch (loadError) {
      await updateFromError(loadError);
    } finally {
      setIsLoading(false);
    }
  }, [updateFromError, userId]);

  const isCurrentOwner = ownerId === userId && ownerId !== undefined;
  const visibleCart = isCurrentOwner ? cart : EMPTY_CART;
  const value = useMemo<CartContextValue>(() => ({
    items: visibleCart.items,
    itemCount: visibleCart.itemCount,
    total: visibleCart.total,
    isLoading: authLoading || isLoading || !isCurrentOwner,
    error,
    addToCart,
    setQuantity,
    removeFromCart,
    clearCart,
    refreshCart,
  }), [visibleCart, authLoading, isLoading, isCurrentOwner, error, addToCart, setQuantity, removeFromCart, clearCart, refreshCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartProvider;
