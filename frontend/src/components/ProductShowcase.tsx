"use client";

import { useGetProductsQuery } from "@/api/productApi";

export default function ProductShowcase() {
  const { data, isLoading, isError } = useGetProductsQuery();
  const products = data?.data ?? [];

  return (
    <section id="products" className="bg-paper px-6 py-20 md:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Products from BuyNest sellers
          </h2>
          <p className="mt-3 text-muted md:text-lg">
            Browse live listings from independent stores on the marketplace.
          </p>
        </div>

        {isLoading && (
          <p className="mt-10 text-muted">Loading products...</p>
        )}

        {isError && (
          <p className="mt-10 text-danger">Could not load products right now.</p>
        )}

        {!isLoading && !isError && products.length === 0 && (
          <p className="mt-10 text-muted">
            No products yet. Sellers can add their first items from the
            dashboard.
          </p>
        )}

        {products.length > 0 && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product._id}
                className="overflow-hidden rounded-lg border border-line bg-fog transition hover:border-leaf"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-48 w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="font-medium text-ink">{product.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">
                    {product.description}
                  </p>
                  <p className="mt-3 font-[family-name:var(--font-syne)] text-lg font-semibold text-ink">
                    ${product.price}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
