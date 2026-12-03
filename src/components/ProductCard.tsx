
import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";
import { getCartErrorMessage } from "../services/cart";

type ProductCardProps = {
  productId: string;
  name: string;
  category: string;
  price: string;
  image: string;
  rating: number;
  stock?: number;
  variant?: "default" | "featured";
};

function ProductCard({
  name,
  category,
  price,
  image,
  rating,
  stock,
  variant = "default",
  productId,
}: ProductCardProps) {
  const isFeatured = variant === "featured";
  const [added, setAdded] = useState(false);
  const [addError, setAddError] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart, isLoading } = useCart();

  const handleAddToCart = async () => {
    setIsAdding(true);
    setAdded(false);
    setAddError("");
    try {
      await addToCart(productId);
      setAdded(true);
    } catch (error) {
      setAddError(getCartErrorMessage(error));
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition duration-300 motion-reduce:transition-none ${
        isFeatured
          ? "border-slate-200/80 shadow-[0_10px_30px_rgba(27,54,93,0.07)] hover:-translate-y-1 hover:border-smarttech-sky/70 hover:shadow-[0_20px_42px_rgba(27,54,93,0.14)] motion-reduce:hover:translate-y-0"
          : "border-gray-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0"
      }`}
    >
      <Link
        to={`/products/${productId}`}
        aria-label={`View ${name} details`}
        className={`relative flex h-52 items-center justify-center p-5 ${isFeatured ? "bg-gradient-to-br from-slate-50 to-[#EAF8FC]" : "bg-gray-50"}`}
      >
        <img
          src={image}
          alt={`${name} product`}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-contain ${isFeatured ? "transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" : ""}`}
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-smarttech-blue/80">{category}</p>

        <h3 className="mt-2 min-h-12 font-semibold leading-6 text-smarttech-navy">
          <Link to={`/products/${productId}`} className="rounded-sm hover:text-smarttech-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-smarttech-blue">
          {name}
          </Link>
        </h3>

        <div className="mt-3 flex items-center gap-1.5 text-amber-500" aria-label={`Rating: ${rating} out of 5`}>
          <Star size={16} fill="currentColor" aria-hidden="true" />
          <span className="text-sm font-medium text-gray-600">{rating}</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className="text-lg font-bold text-smarttech-blue">
            {price}
          </p>

          <button
            type="button"
            aria-label={`Add ${name} to cart`}
            onClick={() => void handleAddToCart()}
            disabled={isAdding || isLoading || stock === 0}
            className="rounded-xl bg-smarttech-blue p-3 text-white shadow-sm transition hover:bg-smarttech-navy focus:outline-none focus-visible:ring-4 focus-visible:ring-smarttech-sky/40 motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart size={18} aria-hidden="true" />
          </button>
        </div>
        {stock === 0 && <p className="mt-2 text-xs font-medium text-rose-700">Out of stock</p>}
        {added && <p className="mt-2 text-xs font-medium text-emerald-700" role="status">Added to cart</p>}
        {addError && <p className="mt-2 text-xs font-medium text-rose-700" role="alert">{addError}</p>}
      </div>
    </article>
  );
}

export default ProductCard;
