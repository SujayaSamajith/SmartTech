import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { user } = useAuth();
  const { items, isLoading, error } = useCart();

  const content = isLoading ? (
    <>
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-smarttech-blue">Checkout</p>
      <h1 className="mt-2 text-2xl font-bold text-smarttech-navy sm:text-3xl">Loading your cart…</h1>
    </>
  ) : !user ? (
    <>
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-smarttech-blue">Sign in required</p>
      <h1 className="mt-2 text-2xl font-bold text-smarttech-navy sm:text-3xl">Sign in to continue to checkout</h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">Your temporary cart will be merged into your account after you sign in, subject to current product availability.</p>
      <Link to="/login" state={{ from: { pathname: "/checkout" } }} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-smarttech-blue px-5 py-2.5 font-semibold text-white transition hover:bg-smarttech-navy">Sign in <ArrowLeft size={17} aria-hidden="true" /></Link>
      <p className="mt-4 text-sm text-slate-600">New to SmartTech? <Link to="/register" state={{ from: { pathname: "/checkout" } }} className="font-semibold text-smarttech-blue underline underline-offset-2">Create an account</Link></p>
    </>
  ) : items.length === 0 ? (
    <>
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-smarttech-blue">Checkout</p>
      <h1 className="mt-2 text-2xl font-bold text-smarttech-navy sm:text-3xl">Your cart is empty</h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">{error || "Add a product before continuing."}</p>
      <Link to="/products" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-smarttech-blue px-5 py-2.5 font-semibold text-white transition hover:bg-smarttech-navy">Browse Products <ArrowLeft size={17} aria-hidden="true" /></Link>
    </>
  ) : (
    <>
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-smarttech-blue">Checkout preparation</p>
      <h1 className="mt-2 text-2xl font-bold text-smarttech-navy sm:text-3xl">Your cart is ready</h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">{items.length} product{items.length === 1 ? " is" : "s are"} in your cart. Order placement and payment will be added in Phase 4.</p>
    </>
  );

  return (
    <>
      <Navbar />
      <main className="grid min-h-[55vh] place-items-center bg-[#F5F7FA] px-5 py-16 text-center">
        <div className="max-w-lg rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-smarttech-light/35 text-smarttech-blue"><ShoppingBag size={25} aria-hidden="true" /></span>
          {content}
          {(user && items.length > 0) && <Link to="/cart" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl border border-smarttech-blue px-5 py-2.5 font-semibold text-smarttech-blue transition hover:bg-smarttech-blue hover:text-white"><ArrowLeft size={17} aria-hidden="true" /> Return to Cart</Link>}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Checkout;
