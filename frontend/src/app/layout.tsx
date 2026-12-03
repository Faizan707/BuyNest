import type { Metadata } from "next";
import { Suspense } from "react";
import { Figtree, Syne } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BuyNest",
  description: "A multi-seller marketplace to shop local stores and grow your own shop.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Suspense
          fallback={
            <main className="flex flex-1 items-center justify-center p-8">
              <p className="text-muted">Loading BuyNest...</p>
            </main>
          }
        >
          <Providers>{children}</Providers>
        </Suspense>
      </body>
    </html>
  );
}
