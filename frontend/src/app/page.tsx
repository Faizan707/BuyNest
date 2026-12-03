"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import ProductShowcase from "@/components/ProductShowcase";

export default function Home() {
  const router = useRouter();

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 md:px-10">
        <p className="font-[family-name:var(--font-syne)] text-2xl font-semibold tracking-tight text-paper md:text-3xl">
          BuyNest
        </p>
        <nav className="flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={() => router.push("/login")}
          >
            Log in
          </Button>
          <Button
            type="button"
            variant="secondary"
            className="border-0"
            onClick={() => router.push("/register")}
          >
            Join
          </Button>
        </nav>
      </header>

      <section className="relative min-h-[100svh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=2000&q=80"
          alt="Shoppers browsing a bright marketplace aisle"
          fill
          priority
          className="animate-zoom object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />

        <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-6 pb-16 md:px-10 md:pb-20">
          <div className="max-w-2xl">
            <h1 className="animate-rise font-[family-name:var(--font-syne)] text-4xl leading-[1.05] font-semibold tracking-tight text-paper sm:text-5xl md:text-6xl">
              Shop from many stores. Sell from your own.
            </h1>
            <p className="animate-rise-delay mt-4 max-w-lg text-base text-paper/85 md:text-lg">
              BuyNest is a multi-seller marketplace where buyers discover
              independent shops and sellers grow their nest.
            </p>
            <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
              <Button
                type="button"
                variant="secondary"
                className="border-0"
                onClick={scrollToProducts}
              >
                Browse products
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => router.push("/register")}
              >
                Open a store
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ProductShowcase />

      <section className="site-grain px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <h2 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Built for a marketplace of many sellers.
          </h2>
          <p className="max-w-xl text-muted md:text-lg">
            Every seller gets their own store space. Buyers browse products
            across those stores in one clean nest — no single-shop limit, no
            cluttered mall feel.
          </p>
        </div>
      </section>

      <section className="bg-ink px-6 py-20 text-paper md:px-10">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight">
              For buyers
            </h2>
            <p className="mt-4 max-w-md text-paper/75">
              Discover products from independent sellers, compare offerings, and
              shop with a simple account.
            </p>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight">
              For sellers
            </h2>
            <p className="mt-4 max-w-md text-paper/75">
              Create your store, add products, and reach buyers who are already
              looking inside BuyNest.
            </p>
            <div className="mt-6">
              <Button
                type="button"
                variant="secondary"
                className="border-0"
                onClick={() => router.push("/register")}
              >
                Become a seller
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-paper px-6 py-8 md:px-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-[family-name:var(--font-syne)] text-lg font-semibold text-ink">
            BuyNest
          </p>
          <p className="text-sm text-muted">
            Multi-seller marketplace for modern local commerce.
          </p>
        </div>
      </footer>
    </div>
  );
}
