import Link from "next/link";
import type { ReactNode } from "react";

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
};

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: AuthShellProps) {
  return (
    <main className="grid min-h-full flex-1 lg:grid-cols-2">
      <section className="auth-panel relative hidden min-h-[42vh] overflow-hidden lg:block">
        <div className="absolute inset-0 animate-zoom" />
        <div className="relative z-10 flex h-full flex-col justify-between p-10 text-paper">
          <Link
            href="/"
            className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight"
          >
            BuyNest
          </Link>
          <div className="max-w-md animate-rise">
            <p className="font-[family-name:var(--font-syne)] text-4xl leading-tight font-semibold">
              Many sellers. One nest for discovery.
            </p>
            <p className="mt-4 text-base text-paper/80">
              Browse independent stores or open yours and start selling in
              minutes.
            </p>
          </div>
        </div>
      </section>

      <section className="site-grain flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md animate-fade">
          <Link
            href="/"
            className="mb-10 inline-block font-[family-name:var(--font-syne)] text-2xl font-semibold tracking-tight text-ink lg:hidden"
          >
            BuyNest
          </Link>
          <h1 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-ink">
            {title}
          </h1>
          <p className="mt-2 text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-6 text-sm text-muted">{footer}</div>
        </div>
      </section>
    </main>
  );
}
