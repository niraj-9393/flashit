import { CartContext } from "@/context/cartContext";
import { useContext } from "react";
import Button from "./Button";

function Cart({ compact = false }: { compact?: boolean }) {
  const { cart, isCartPending, cartError } = useContext(CartContext)!;
  const cartItems = cart?.items ?? [];
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );
  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN")}`;

  return (
    <section
      className={`w-full rounded-3xl border border-neutral-200 bg-white shadow-sm ${
        compact ? "p-5" : "mx-auto max-w-6xl p-6 md:p-8"
      }`}
      aria-labelledby="cart-heading"
    >
      <header className="mb-5 flex items-end justify-between gap-3 border-b border-neutral-100 pb-4">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-orange-600">
            Your basket
          </p>
          <h1
            id="cart-heading"
            className={compact ? "text-xl font-bold text-neutral-900" : "text-3xl font-bold tracking-tight text-neutral-900"}
          >
            Your cart
          </h1>
        </div>
        <span className="text-sm text-neutral-500">
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
      </header>

      {isCartPending ? (
        <p className="py-8 text-center text-sm text-neutral-500" role="status">
          Loading your cart...
        </p>
      ) : cartError ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {cartError}
        </p>
      ) : cartItems.length === 0 ? (
        <p className="py-8 text-center text-sm text-neutral-500">
          Your cart is empty. Add a product to get started.
        </p>
      ) : (
        <div className={compact ? "max-h-[28rem] space-y-4 overflow-y-auto pr-1" : "divide-y divide-neutral-100"}>
          {cartItems.map((item) => (
            <div
              key={item._id}
              className={`flex items-center justify-between gap-3 ${
                compact ? "pb-4 last:pb-0" : "py-5 first:pt-0 last:pb-0"
              }`}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                {item.product.images[0] ? (
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className={`shrink-0 rounded-xl border border-neutral-100 bg-neutral-50 object-contain p-1 ${
                      compact ? "size-16" : "size-20 md:size-24"
                    }`}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className={`shrink-0 rounded-xl bg-neutral-100 ${
                      compact ? "size-16" : "size-20 md:size-24"
                    }`}
                  />
                )}

                <div className="flex min-w-0 flex-col gap-1">
                  <span className="line-clamp-2 text-sm font-semibold text-neutral-900">
                    {item.product.title}
                  </span>
                  {!compact && (
                    <span className="line-clamp-2 text-xs leading-relaxed text-neutral-500">
                      {item.product.descriptions}
                    </span>
                  )}
                  <div className="mt-1 flex h-8 w-fit items-center overflow-hidden rounded-lg border border-green-600 bg-green-50 text-green-700">
                    <Button
                      operation="dec"
                      productId={item.product._id}
                      className="h-full w-9 cursor-pointer text-lg font-semibold transition hover:bg-green-100 disabled:cursor-not-allowed"
                    >
                      -
                    </Button>
                    <span className="flex h-full min-w-8 items-center justify-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <Button
                      operation="inc"
                      productId={item.product._id}
                      className="h-full w-9 cursor-pointer text-lg font-semibold transition hover:bg-green-100 disabled:cursor-not-allowed"
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>

              <span className="shrink-0 self-start pt-1 text-sm font-bold text-neutral-900">
                {formatPrice(item.product.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
      )}

      <footer className="mt-5 border-t border-neutral-200 pt-4">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="text-sm font-medium text-neutral-600">Subtotal</span>
          <span className="text-lg font-bold text-neutral-900">
            {formatPrice(subtotal)}
          </span>
        </div>
        <button
          type="button"
          disabled
          title="Checkout is not available yet"
          className="w-full cursor-not-allowed rounded-xl bg-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-600"
        >
          Place order
        </button>
        <p className="mt-2 text-center text-xs text-neutral-500">
          Order placement is not available yet.
        </p>
      </footer>
    </section>
  );
}

export default Cart;
