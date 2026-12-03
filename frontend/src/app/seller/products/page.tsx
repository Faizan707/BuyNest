"use client";

import { useState } from "react";
import { useGetMyProductsQuery } from "@/api/productApi";
import { useGetMyStoreQuery } from "@/api/storeApi";
import CreateProductForm from "@/components/seller/CreateProductForm";
import Button from "@/components/ui/Button";
import Drawer from "@/components/ui/Drawer";

export default function SellerProductsPage() {
  const [open, setOpen] = useState(false);
  const { data: storeData, isLoading: storeLoading } = useGetMyStoreQuery();
  const {
    data: productsData,
    isLoading: productsLoading,
    refetch,
  } = useGetMyProductsQuery();

  const store = storeData?.data;
  const products = productsData?.data ?? [];

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-ink">
            Products
          </h1>
          <p className="mt-2 text-muted">
            Add and manage items in your store catalog.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setOpen(true)}
          disabled={!store}
        >
          Add product
        </Button>
      </div>

      {!storeLoading && !store && (
        <div className="rounded-lg border border-dashed border-line bg-paper p-8">
          <p className="font-medium text-ink">Create your store first</p>
          <p className="mt-2 text-muted">
            Products need a store before they can be listed.
          </p>
        </div>
      )}

      {(storeLoading || productsLoading) && (
        <p className="text-muted">Loading products...</p>
      )}

      {!productsLoading && store && products.length === 0 && (
        <div className="rounded-lg border border-dashed border-line bg-paper p-8">
          <p className="font-medium text-ink">No products yet</p>
          <p className="mt-2 text-muted">
            Open the drawer and add your first product.
          </p>
        </div>
      )}

      {products.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product._id}
              className="overflow-hidden rounded-lg border border-line bg-paper"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.title}
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <h2 className="font-medium text-ink">{product.title}</h2>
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

      <Drawer open={open} title="Add product" onClose={() => setOpen(false)}>
        {store && (
          <CreateProductForm
            storeId={store._id}
            onSuccess={async () => {
              setOpen(false);
              await refetch();
            }}
          />
        )}
      </Drawer>
    </div>
  );
}
