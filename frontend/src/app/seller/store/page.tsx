"use client";

import { useState } from "react";
import { useGetMyStoreQuery } from "@/api/storeApi";
import CreateStoreForm from "@/components/seller/CreateStoreForm";
import Button from "@/components/ui/Button";
import Drawer from "@/components/ui/Drawer";

export default function SellerStorePage() {
  const [open, setOpen] = useState(false);
  const { data, isLoading, refetch, isError } = useGetMyStoreQuery();
  const store = data?.data;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-ink">
            Store
          </h1>
          <p className="mt-2 text-muted">
            Your public shop identity on BuyNest.
          </p>
        </div>
        {!store && (
          <Button type="button" onClick={() => setOpen(true)}>
            Create store
          </Button>
        )}
      </div>

      {isLoading && <p className="text-muted">Loading store...</p>}

      {!isLoading && !store && (
        <div className="rounded-lg border border-dashed border-line bg-paper p-8">
          <p className="font-medium text-ink">No store yet</p>
          <p className="mt-2 text-muted">
            Create your store first, then start adding products.
          </p>
        </div>
      )}

      {store && (
        <div className="rounded-lg border border-line bg-paper p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            {store.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={store.logo}
                alt={store.name}
                className="h-20 w-20 rounded-md object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-md bg-mist text-sm text-muted">
                No logo
              </div>
            )}
            <div>
              <h2 className="font-[family-name:var(--font-syne)] text-2xl font-semibold text-ink">
                {store.name}
              </h2>
              <p className="mt-2 max-w-2xl text-muted">{store.description}</p>
            </div>
          </div>
        </div>
      )}

      {isError && (
        <p className="text-sm text-danger">Could not load store details.</p>
      )}

      <Drawer open={open} title="Create store" onClose={() => setOpen(false)}>
        <CreateStoreForm
          onSuccess={async () => {
            setOpen(false);
            await refetch();
          }}
        />
      </Drawer>
    </div>
  );
}
