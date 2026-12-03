import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-paper hover:bg-ink-soft focus-visible:outline-leaf",
  secondary:
    "bg-paper text-ink border border-line hover:bg-mist focus-visible:outline-leaf",
  ghost:
    "bg-transparent text-paper border border-white/35 hover:bg-white/10 focus-visible:outline-white",
};

export default function Button({
  children,
  className = "",
  disabled,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex cursor-pointer items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium tracking-wide transition duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
