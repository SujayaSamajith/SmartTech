
import { ShoppingCart, Star } from "lucide-react";

type ProductCardProps = {
  name: string;
  category: string;
  price: string;
  image: string;
  rating: number;
};

function ProductCard({
  name,
  category,
  price,
  image,
  rating,
}: ProductCardProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">

      <div className="flex h-52 items-center justify-center bg-gray-50 p-5">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="p-5">
        <p className="text-sm text-gray-500">{category}</p>

        <h3 className="mt-2 font-semibold text-smarttech-navy">
          {name}
        </h3>

        <div className="mt-3 flex items-center gap-1 text-yellow-500">
          <Star size={16} fill="currentColor" />
          <span className="text-sm text-gray-600">{rating}</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-bold text-smarttech-blue">
            {price}
          </p>

          <button
            aria-label={`Add ${name} to cart`}
            className="rounded-lg bg-smarttech-blue p-3 text-white transition hover:bg-smarttech-navy"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
