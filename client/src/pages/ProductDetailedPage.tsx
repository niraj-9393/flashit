import { getProductById, getSimilarProduct } from "@/api/product.api";
import ProductCard from "@/components/ProductCard";
import ShopStickyFooter from "@/components/ShopStickyFooter";
import { useQuery } from "@tanstack/react-query";
import { Heart, Star } from "lucide-react";
import { useParams } from "react-router";

function ProductDetailedPage() {
  const { productId } = useParams<{ productId: string }>();

  const {
    data: product,
    isPending: isProductPending,
    isError: isProductError,
    error: productError,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => getProductById(productId!),
    enabled: Boolean(productId),
  });

  const {
    data: similarProducts = [],
    isPending: isSimilarPending,
    isError: isSimilarError,
    error: similarProductError,
  } = useQuery({
    queryKey: ["similar-products", productId],
    queryFn: () => getSimilarProduct(productId!),
    enabled: Boolean(productId),
  });

  if (isProductPending) {
    return (
      <div className="flex min-h-80 items-center justify-center bg-[#f8f7f2] text-neutral-500">
        Loading product...
      </div>
    );
  }

  if (isProductError) {
    return (
      <div className="flex min-h-80 items-center justify-center bg-[#f8f7f2] px-5 text-center text-red-600">
        {productError.message}
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-80 items-center justify-center bg-[#f8f7f2] text-neutral-600">
        Product not found.
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#f8f7f2] px-5 pb-48 pt-10 md:px-10 md:pb-32 lg:px-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-12">
        <article className="grid min-w-0 gap-8 md:grid-cols-2 lg:col-span-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-200 md:aspect-auto md:min-h-[480px]">
            {product.images[0] && (
              <img
                src={product.images[0]}
                alt={product.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <button
              type="button"
              aria-label={`Add ${product.title} to wishlist`}
              className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/95 text-neutral-800 shadow-sm transition hover:scale-105 hover:text-red-500"
            >
              <Heart size={20} strokeWidth={1.7} />
            </button>
          </div>

          <div className="flex flex-col justify-center py-2">
            <div className="mb-5 flex items-center gap-1.5 text-sm text-neutral-600">
              <Star size={16} className="fill-amber-400 text-amber-400" />
              <span className="font-semibold text-neutral-900">
                {product.rating ?? 0}
              </span>
              <span>rating</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl">
              {product.title}
            </h1>
            <p className="mt-4 text-2xl font-bold text-neutral-900">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
            <p className="mt-6 whitespace-pre-line text-sm leading-7 text-neutral-600 md:text-base">
              {product.descriptions}
            </p>
            <p className="mt-5 text-sm text-neutral-600">
              {product.stock > 0
                ? `${product.stock} in stock`
                : "Currently out of stock"}
            </p>
            <button
              type="button"
              disabled={product.stock <= 0}
              className="mt-7 w-full rounded-full bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-neutral-400 sm:w-fit"
            >
              Add to cart
            </button>
          </div>
        </article>

        <div
          aria-hidden="true"
          className="hidden min-h-[480px] lg:col-span-4 lg:block"
        />

        <section className="min-w-0 lg:col-span-8" aria-labelledby="similar-heading">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-orange-500">
                Keep exploring
              </p>
              <h2
                id="similar-heading"
                className="text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl"
              >
                Similar finds
              </h2>
            </div>
          </div>

          {isSimilarPending ? (
            <p className="py-8 text-sm text-neutral-500">
              Loading similar products...
            </p>
          ) : isSimilarError ? (
            <p className="py-8 text-sm text-red-600">
              {similarProductError.message}
            </p>
          ) : similarProducts.length === 0 ? (
            <p className="py-8 text-sm text-neutral-500">
              No similar products found.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3">
              {similarProducts.map((similarProduct) => (
                <ProductCard
                  key={similarProduct._id}
                  product={similarProduct}
                />
              ))}
            </div>
          )}
        </section>
      </div>
      <ShopStickyFooter product={product} />
    </section>
  );
}

export default ProductDetailedPage;