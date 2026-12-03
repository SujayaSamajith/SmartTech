import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const formatAmount = (amount: string | number) => {
  const value = Number(amount);
  return `LKR ${Number.isFinite(value) ? value.toLocaleString("en-LK", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) : "0"}`;
};

function Cart() {
  const { user } = useAuth();
  const { items, itemCount, total, isLoading, error, setQuantity, removeFromCart, clearCart, refreshCart } = useCart();
  const [busyItems, setBusyItems] = useState<string[]>([]);
  const [isClearing, setIsClearing] = useState(false);

  const withBusyItem = async (itemId: string, action: () => Promise<void>) => {
    setBusyItems((current) => [...current, itemId]);
    try { await action(); } catch { /* The cart context surfaces the request error. */ }
    finally { setBusyItems((current) => current.filter((busyId) => busyId !== itemId)); }
  };

  const handleClear = async () => {
    setIsClearing(true);
    try { await clearCart(); } catch { /* The cart context surfaces the request error. */ }
    finally { setIsClearing(false); }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-[60vh] bg-[#F5F7FA] px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-smarttech-blue">Your selection</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <h1 className="text-3xl font-bold text-smarttech-navy sm:text-4xl">Shopping Cart <span className="text-xl font-semibold text-slate-500">({itemCount})</span></h1>
            {items.length > 0 && <button type="button" onClick={handleClear} disabled={isClearing || isLoading} className="text-sm font-semibold text-slate-600 underline underline-offset-4 transition hover:text-rose-700 disabled:opacity-50">{isClearing ? "Clearing…" : "Clear cart"}</button>}
          </div>

          {error && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="alert">
              <span>{error}</span>
              {user && <button type="button" onClick={() => void refreshCart()} className="font-semibold underline underline-offset-2">Retry</button>}
              {!user && error.toLowerCase().includes("session") && <Link to="/login" state={{ from: { pathname: "/cart" } }} className="font-semibold underline underline-offset-2">Sign in</Link>}
            </div>
          )}

          {isLoading ? (
            <div className="mt-8 rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center text-sm font-medium text-slate-600" role="status" aria-live="polite">Loading your cart…</div>
          ) : items.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-smarttech-light/35 text-smarttech-blue"><ShoppingBag size={26} aria-hidden="true" /></span>
              <h2 className="mt-5 text-xl font-bold text-smarttech-navy">Your cart is empty</h2>
              <p className="mt-2 text-slate-600">Explore the catalog and add products you’re interested in.</p>
              <Link to="/products" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-smarttech-blue px-5 py-2.5 font-semibold text-white transition hover:bg-smarttech-navy">Browse Products <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
              <section aria-label="Cart items" className="space-y-4">
                {items.map((item) => {
                  const busy = busyItems.includes(item.id);
                  return (
                    <article key={item.id} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[120px_1fr_auto] sm:items-center sm:p-5">
                      <Link to={`/products/${item.productSlug ?? item.productId}`} aria-label={`View ${item.name}`} className="grid h-28 place-items-center rounded-xl bg-slate-50 p-3">
                        {item.image ? <img src={item.image} alt={item.name} className="h-full w-full object-contain" /> : <ShoppingBag size={28} className="text-slate-400" aria-hidden="true" />}
                      </Link>
                      <div>
                        <h2 className="font-bold text-smarttech-navy"><Link to={`/products/${item.productSlug ?? item.productId}`} className="hover:text-smarttech-blue">{item.name}</Link></h2>
                        <p className="mt-2 text-sm font-semibold text-smarttech-blue">{formatAmount(item.price)}</p>
                        {item.stock !== null && <p className="mt-1 text-xs text-slate-500">{item.stock > 0 ? `${item.stock} available` : "Currently out of stock"}</p>}
                      </div>
                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                        <div className="inline-flex h-10 items-center rounded-lg border border-slate-200">
                          <button type="button" onClick={() => void withBusyItem(item.id, () => setQuantity(item.id, item.productId, item.quantity - 1))} disabled={busy || isLoading} aria-label={`Decrease ${item.name} quantity`} className="grid h-9 w-9 place-items-center text-smarttech-navy hover:bg-slate-50 disabled:opacity-40"><Minus size={15} aria-hidden="true" /></button>
                          <span className="min-w-8 text-center text-sm font-semibold tabular-nums">{item.quantity}</span>
                          <button type="button" onClick={() => void withBusyItem(item.id, () => setQuantity(item.id, item.productId, item.quantity + 1))} disabled={busy || isLoading || (item.stock !== null && item.quantity >= item.stock)} aria-label={`Increase ${item.name} quantity`} className="grid h-9 w-9 place-items-center text-smarttech-navy hover:bg-slate-50 disabled:opacity-40"><Plus size={15} aria-hidden="true" /></button>
                        </div>
                        <div className="flex items-center gap-3">
                          <p className="font-bold text-smarttech-navy">{formatAmount(item.subtotal)}</p>
                          <button type="button" onClick={() => void withBusyItem(item.id, () => removeFromCart(item.id))} disabled={busy || isLoading} aria-label={`Remove ${item.name}`} className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-rose-50 hover:text-rose-700 disabled:opacity-40"><Trash2 size={17} aria-hidden="true" /></button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </section>

              <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="text-lg font-bold text-smarttech-navy">Order Summary</h2>
                <div className="mt-5 flex justify-between border-b border-slate-100 pb-4 text-sm text-slate-600"><span>Items ({itemCount})</span><span>{formatAmount(total)}</span></div>
                <div className="flex justify-between py-4 text-base font-bold text-smarttech-navy"><span>Subtotal</span><span>{formatAmount(total)}</span></div>
                <p className="text-xs leading-5 text-slate-500">Shipping is not included; no shipping rule is configured yet.</p>
                <div className="mt-4 flex justify-between border-t border-slate-100 pt-4 text-lg font-bold text-smarttech-navy"><span>Total</span><span>{formatAmount(total)}</span></div>
                <Link to="/checkout" className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-smarttech-blue px-5 py-3 font-semibold text-white transition hover:bg-smarttech-navy">Continue to Checkout <ArrowRight size={17} aria-hidden="true" /></Link>
              </aside>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Cart;
