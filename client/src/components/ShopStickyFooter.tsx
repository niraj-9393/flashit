import type { Product } from "@/Types/product.type";
import { CartContext } from "@/context/cartContext";
import { MapPin, ShoppingBag, Tags } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router";

interface ShopStickyFooterProps {
  product?: Product;
  onAddToCart?: () => void;
  isAdding?: boolean;
}

function ShopStickyFooter({
  product,
  onAddToCart,
  isAdding = false,
}: ShopStickyFooterProps) {
  const { cart } = useContext(CartContext)!;
  const itemCount =
    cart?.items.reduce((total, item) => total + item.quantity, 0) ?? 0;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-3 px-5 py-3 md:grid-cols-5 md:gap-5 md:px-10 lg:px-16">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wide text-neutral-500">
            {product ? "Current product" : "Products"}
          </p>
          <p className="truncate text-sm font-semibold text-neutral-900">
            {product ? product.title : "Explore the latest finds"}
          </p>
          {product ? (
            <p className="text-sm font-bold text-neutral-900">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
          ) : (
            <p className="text-xs text-neutral-500">Find your next favorite</p>
          )}
        </div>

        <Link
          to="/cart"
          className="flex items-center gap-2 text-neutral-700 transition hover:text-orange-600"
        >
          <ShoppingBag size={18} />
          <span className="text-xs">
            <span className="block font-semibold">Cart</span>
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
        </Link>

        <div className="flex items-center gap-2 text-neutral-700">
          <MapPin size={18} />
          <span className="text-xs">
            <span className="block font-semibold">Delivery address</span>
            Add address
          </span>
        </div>

        <Link
          to="/category"
          className="flex items-center gap-2 text-neutral-700 transition hover:text-orange-600"
        >
          <Tags size={18} />
          <span className="text-xs">
            <span className="block font-semibold">Categories</span>
            Browse categories
          </span>
        </Link>

        {product ? (
          <button
            type="button"
            onClick={onAddToCart}
            disabled={product.stock <= 0 || isAdding || !onAddToCart}
            className="col-span-2 rounded-full bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-neutral-400 md:col-span-1"
          >
            {isAdding ? "Adding..." : "Add to cart"}
          </button>
        ) : (
          <Link
            to="/category"
            className="col-span-2 rounded-full bg-neutral-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-orange-600 md:col-span-1"
          >
            Browse categories
          </Link>
        )}
      </div>
    </div>
  );
}

export default ShopStickyFooter;
