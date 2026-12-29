import type { Product } from "@/Types/product.type";
import { Heart, Star } from "lucide-react";
import { Link } from "react-router";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[8/7] overflow-hidden rounded-2xl bg-neutral-200">
        <Link
          to={`/products/${product._id}`}
          aria-label={`View ${product.title}`}
          className="block h-full w-full"
        >
          {product.images[0] && (
            <img
              src={product.images[0]}
              alt={product.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          )}
        </Link>
        <button
          type="button"
          aria-label={`Add ${product.title} to wishlist`}
          className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-white/95 text-neutral-800 shadow-sm transition-all duration-200 hover:scale-110 hover:text-red-500"
        >
          <Heart size={20} strokeWidth={1.7} />
        </button>
      </div>

      <Link to={`/products/${product._id}`} className="block px-0.5 pt-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="truncate text-sm font-semibold text-neutral-900 md:text-base">
            {product.title}
          </h2>
          <div className="flex shrink-0 items-center gap-1">
            <Star size={14} className="fill-amber-400 text-amber-400" />
            <span className="text-xs text-neutral-500">
              {product.rating ?? 0}
            </span>
          </div>
        </div>
        <p className="mt-1.5 truncate text-xs text-neutral-500">
          {product.descriptions}
        </p>
        <p className="mt-3 text-base font-bold text-neutral-900">
          ₹{product.price.toLocaleString("en-IN")}
        </p>
      </Link>
    </article>
  );
}

export default ProductCard;
