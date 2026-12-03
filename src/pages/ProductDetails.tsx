import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
  Star,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { getProductById, products } from "../data/products";
import { useCart } from "../context/CartContext";
import { getCartErrorMessage } from "../services/cart";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const { addToCart, isLoading: cartLoading } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [cartMessage, setCartMessage] = useState("");
  const [cartError, setCartError] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const images = product?.images?.length ? product.images : product ? [product.image] : [];
  const relatedProducts = product
    ? products.filter((candidate) => candidate.category === product.category && candidate.id !== product.id).slice(0, 4)
    : [];

  const addSelectedToCart = async () => {
    if (!product || (product.stock !== undefined && product.stock < 1)) return;
    const selectedQuantity = product.stock === undefined ? quantity : Math.min(quantity, product.stock);
    setIsAdding(true);
    setCartMessage("");
    setCartError("");
    try {
      await addToCart(product.id, selectedQuantity);
      setCartMessage(`${selectedQuantity} ${selectedQuantity === 1 ? "item" : "items"} added to your cart.`);
    } catch (error) {
      setCartError(getCartErrorMessage(error));
    } finally {
      setIsAdding(false);
    }
  };

  const buyNow = async () => {
    if (!product || (product.stock !== undefined && product.stock < 1)) return;
    setIsAdding(true);
    setCartMessage("");
    setCartError("");
    try {
      await addToCart(product.id, product.stock === undefined ? quantity : Math.min(quantity, product.stock));
      navigate("/checkout");
    } catch (error) {
      setCartError(getCartErrorMessage(error));
    } finally {
      setIsAdding(false);
    }
  };

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="grid min-h-[55vh] place-items-center bg-[#F5F7FA] px-5 py-16 text-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-smarttech-blue">Product unavailable</p>
            <h1 className="mt-3 text-3xl font-bold text-smarttech-navy">We couldn’t find that product</h1>
            <p className="mt-3 text-slate-600">It may have been removed from the current catalog.</p>
            <Link to="/products" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-smarttech-blue px-5 py-2.5 font-semibold text-white transition hover:bg-smarttech-navy">
              <ArrowLeft size={17} aria-hidden="true" /> Browse Products
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const unavailable = product.stock !== undefined && product.stock < 1;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <Link to="/" className="hover:text-smarttech-blue">Home</Link>
            <ChevronRight size={15} aria-hidden="true" />
            <Link to="/products" className="hover:text-smarttech-blue">Products</Link>
            <ChevronRight size={15} aria-hidden="true" />
            <span className="font-medium text-smarttech-navy" aria-current="page">{product.name}</span>
          </nav>

          <section className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div>
              <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(27,54,93,0.07)] sm:min-h-[430px] sm:p-10">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(160,224,239,0.25),transparent_68%)]" aria-hidden="true" />
                <img
                  key={images[activeImage]}
                  src={images[activeImage]}
                  alt={product.name}
                  fetchPriority="high"
                  decoding="async"
                  className="relative max-h-[390px] w-full object-contain transition-opacity duration-300 motion-reduce:transition-none"
                />
              </div>
              {images.length > 1 && (
                <div className="mt-4 flex flex-wrap gap-3" aria-label="Product images">
                  {images.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      aria-label={`Show product image ${index + 1}`}
                      aria-pressed={activeImage === index}
                      className={`grid h-20 w-20 place-items-center overflow-hidden rounded-xl border bg-white p-2 transition focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-sky/50 motion-reduce:transition-none ${activeImage === index ? "border-smarttech-blue ring-2 ring-smarttech-blue/15" : "border-slate-200 hover:border-smarttech-sky"}`}
                    >
                      <img src={image} alt="" loading="lazy" className="h-full w-full object-contain" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_14px_40px_rgba(27,54,93,0.07)] sm:p-8 lg:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-smarttech-blue">{product.category}</p>
              <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-smarttech-navy sm:text-4xl">{product.name}</h1>
              {product.brand && <p className="mt-2 text-sm text-slate-600">Brand: <span className="font-semibold text-smarttech-navy">{product.brand}</span></p>}

              <div className="mt-5 flex flex-wrap items-center gap-2 text-amber-500">
                <Star size={18} fill="currentColor" aria-hidden="true" />
                <span className="font-semibold text-smarttech-navy">{product.rating.toFixed(1)}</span>
                <span className="text-sm text-slate-500">Rating</span>
              </div>

              <p className="mt-7 text-3xl font-bold tracking-tight text-smarttech-blue sm:text-4xl">{product.price}</p>

              {product.stock !== undefined && (
                <p className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${unavailable ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>
                  <span className={`h-2 w-2 rounded-full ${unavailable ? "bg-rose-500" : "bg-emerald-500"}`} aria-hidden="true" />
                  {unavailable ? "Out of stock" : `${product.stock} available`}
                </p>
              )}

              <div className="mt-7 border-t border-slate-200 pt-6">
                <p className="text-sm font-semibold text-smarttech-navy">Quantity</p>
                <div className="mt-2 inline-flex h-12 items-center rounded-xl border border-slate-200 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="grid h-11 w-11 place-items-center rounded-l-xl text-smarttech-navy transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  ><Minus size={16} aria-hidden="true" /></button>
                  <span className="min-w-10 text-center font-semibold tabular-nums text-smarttech-navy" aria-live="polite">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => product.stock === undefined ? current + 1 : Math.min(product.stock, current + 1))}
                    disabled={product.stock !== undefined && quantity >= product.stock}
                    aria-label="Increase quantity"
                    className="grid h-11 w-11 place-items-center rounded-r-xl text-smarttech-navy transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  ><Plus size={16} aria-hidden="true" /></button>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => void addSelectedToCart()}
                  disabled={unavailable || isAdding || cartLoading}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-smarttech-blue px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-smarttech-navy focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-sky/40 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
                >
                  <ShoppingCart size={18} aria-hidden="true" /> Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => void buyNow()}
                  disabled={unavailable || isAdding || cartLoading}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-smarttech-blue px-5 py-3 font-semibold text-smarttech-blue transition hover:bg-smarttech-blue hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-sky/40 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
                >
                  Buy Now <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
              {cartMessage && (
                <p className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status" aria-live="polite">
                  <Check size={17} aria-hidden="true" /> {cartMessage} <Link to="/cart" className="ml-auto font-semibold underline underline-offset-2">View cart</Link>
                </p>
              )}
              {cartError && <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800" role="alert">{cartError}</p>}
            </div>
          </section>

          <section className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="text-xl font-bold text-smarttech-navy sm:text-2xl">Product Specifications</h2>
              {product.specifications && Object.keys(product.specifications).length > 0 ? (
                <dl className="mt-5 divide-y divide-slate-100">
                  {Object.entries(product.specifications).map(([label, value]) => (
                    <div key={label} className="grid grid-cols-2 gap-4 py-3 text-sm">
                      <dt className="font-medium text-slate-500">{label}</dt>
                      <dd className="text-right font-semibold text-smarttech-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-4 text-sm leading-6 text-slate-600">Specifications have not been provided for this product yet.</p>
              )}
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="text-xl font-bold text-smarttech-navy sm:text-2xl">Description</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                {product.description ?? "A detailed description has not been provided for this product yet. Please check back as the catalog is updated."}
              </p>
            </article>
          </section>

          {relatedProducts.length > 0 && (
            <section className="mt-12 pb-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-smarttech-blue">You may also like</p>
                  <h2 className="mt-2 text-2xl font-bold text-smarttech-navy sm:text-3xl">Related Products</h2>
                </div>
                <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-smarttech-blue hover:text-smarttech-navy">All products <ArrowRight size={17} aria-hidden="true" /></Link>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((related) => (
                  <ProductCard key={related.id} productId={related.id} name={related.name} category={related.category} price={related.price} image={related.image} rating={related.rating} stock={related.stock} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default ProductDetails;
