"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { clearAuth, getToken, getUser } from "@/lib/auth";
import type { UserResponse } from "@/types/api";

const links = [
  { href: "/seller/dashboard", label: "Overview" },
  { href: "/seller/store", label: "Store" },
  { href: "/seller/products", label: "Products" },
];

export default function SellerShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<UserResponse | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const token = getToken();
    const currentUser = getUser();

    if (!token || !currentUser) {
      router.replace("/login");
      return;
    }

    if (!currentUser.isSeller) {
      router.replace("/");
      return;
    }

    setUser(currentUser);
  }, [router]);

  const handleLogout = () => {
    clearAuth();
    router.push("/login");
  };

  if (!user) {
    return (
      <main className="site-grain flex flex-1 items-center justify-center p-8">
        <p className="text-muted">Loading your nest...</p>
      </main>
    );
  }

  return (
    <div className="site-grain flex min-h-full flex-1">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-line bg-paper md:flex">
        <div className="border-b border-line px-5 py-5">
          <p className="font-[family-name:var(--font-syne)] text-2xl font-semibold tracking-tight text-ink">
            BuyNest
          </p>
          <p className="mt-1 text-sm text-muted">Seller workspace</p>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-ink text-white"
                    : "text-ink hover:bg-mist"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-line p-4">
          <p className="truncate text-sm font-medium text-ink">{user.name}</p>
          <p className="truncate text-xs text-muted">{user.email}</p>
          <Button
            type="button"
            variant="secondary"
            className="mt-3 w-full"
            onClick={handleLogout}
          >
            Log out
          </Button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-line bg-paper/90 px-4 py-3 backdrop-blur md:hidden">
          <p className="font-[family-name:var(--font-syne)] text-xl font-semibold text-ink">
            BuyNest
          </p>
          <button
            type="button"
            className="cursor-pointer rounded-md border border-line px-3 py-1.5 text-sm text-ink"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            Menu
          </button>
        </header>

        {mobileOpen && (
          <div className="border-b border-line bg-paper p-3 md:hidden">
            <nav className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                    pathname === link.href
                      ? "bg-ink text-white"
                      : "text-ink hover:bg-mist"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Button
              type="button"
              variant="secondary"
              className="mt-3 w-full"
              onClick={handleLogout}
            >
              Log out
            </Button>
          </div>
        )}

        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
