import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Zap } from "lucide-react";
import { getAllProducts } from "../api/product.api";
import { getAllCategory } from "@/api/category.api";
import { useNavigate } from "react-router";
import ProductCard from "@/components/ProductCard";
import ShopStickyFooter from "@/components/ShopStickyFooter";
import { useRef } from "react";
const Products = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const {
    data: products,
    isPending: isProductsPending,
    isError: isProductsError,
    error: productsError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getAllProducts,
  });

  const {
    data: categories,
    isPending: isCategoriesPending,
    isError: isCategoriesError,
    error: categoriesError,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: getAllCategory,
  });
  if (isProductsError) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <p className="text-sm font-medium text-red-500">
          {productsError.message}
        </p>
      </div>
    );
  }
  if (isCategoriesError) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <p className="text-sm font-medium text-red-500">
          {categoriesError.message}
        </p>
      </div>
    );
  }

  return (
    <section className="w-full bg-[#f8f7f2] px-5 pb-40 pt-12 md:px-10 md:pb-32 lg:px-16">
      {/* Section Header */}
      <div className="mb-9 flex min-w-0 flex-col gap-5">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-orange-500">
            <Zap size={15} fill="currentColor" />
            The good stuff, right now
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl">
            Today's{" "}
            <span className="font-serif font-normal italic text-neutral-500">
              little obsessions.
            </span>
          </h1>
        </div>
        <div className="flex min-w-0 w-full items-center gap-2">
          <button
            type="button"
            aria-label="Scroll categories left"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-900 hover:text-white"
            onClick={() => {
              scrollRef.current?.scrollBy({
                left: -300,
                behavior: "smooth",
              });
            }}
          >
            <ChevronLeft size={28} />
          </button>

          <div
            ref={scrollRef}
            className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto overscroll-x-contain py-4
               [scrollbar-width:none]
               [&::-webkit-scrollbar]:hidden"
          >
            <button
              onClick={() => navigate("/category")}
              className="shrink-0 rounded-full border border-neutral-200
                 bg-white px-5 py-2.5 text-sm font-medium
                 text-neutral-700 transition-all duration-200
                 hover:bg-neutral-900 hover:text-white"
            >
              All Category
            </button>

            {isCategoriesPending && <div>Loading...</div>}

            {categories?.map((category: { _id: string; name: string }) => (
              <button
                key={category._id}
                className="shrink-0 rounded-full border border-neutral-200
                     bg-white px-5 py-2.5 text-sm font-medium
                     text-neutral-700 transition-all duration-200
                     hover:bg-neutral-900 hover:text-white"
              >
                {category.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label="Scroll categories right"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-900 hover:text-white"
            onClick={() => {
              scrollRef.current?.scrollBy({
                left: 300,
                behavior: "smooth",
              });
            }}
          >
            <ChevronRight size={28} />
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {isProductsPending
          ? Array.from({ length: 8 }).map((_, index) => (
              /* Loading Skeleton */
              <div key={index} className="animate-pulse">
                <div className="aspect-[8/7] rounded-2xl bg-neutral-200" />

                <div className="mt-4 h-4 w-3/4 rounded bg-neutral-200" />

                <div className="mt-3 h-3 w-1/2 rounded bg-neutral-200" />

                <div className="mt-4 h-4 w-1/4 rounded bg-neutral-200" />
              </div>
            ))
          : products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
      </div>

      {/* Empty State */}
      {!isProductsPending && products.length === 0 && (
        <div className="py-20 text-center">
          <h2 className="text-lg font-semibold text-neutral-800">
            No products found
          </h2>

          <p className="mt-2 text-sm text-neutral-500">
            Check back later for new products.
          </p>
        </div>
      )}
      <ShopStickyFooter />
    </section>
  );
};

export default Products;
