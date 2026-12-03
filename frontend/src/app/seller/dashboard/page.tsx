"use client";

import Link from "next/link";
import { useGetMyStoreQuery } from "@/api/storeApi";
import { useGetMyProductsQuery } from "@/api/productApi";

export default function SellerDashboardPage() {
  const { data: storeData } = useGetMyStoreQuery();
  const { data: productsData } = useGetMyProductsQuery();

  const store = storeData?.data;
  const productsCount = productsData?.data?.length ?? 0;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <div>
        <h1 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          Overview
        </h1>
        <p className="mt-2 text-muted">
          Manage your store and products from one place.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/seller/store"
          className="rounded-lg border border-line bg-paper p-5 transition hover:border-leaf"
        >
          <p className="text-sm text-muted">Store</p>
          <p className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-semibold text-ink">
            {store ? store.name : "Not created yet"}
          </p>
        </Link>
        <Link
          href="/seller/products"
          className="rounded-lg border border-line bg-paper p-5 transition hover:border-leaf"
        >
          <p className="text-sm text-muted">Products</p>
          <p className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-semibold text-ink">
            {productsCount}
          </p>
        </Link>
      </div>
    </div>
  );
}
