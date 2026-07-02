import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variantClasses = {
  primary:
    "bg-cyan-300 text-slate-950 shadow-[0_0_32px_rgba(103,232,249,0.28)] hover:bg-cyan-200",
  secondary:
    "border border-white/15 bg-white/5 text-white hover:border-cyan-200/40 hover:bg-white/10",
  ghost: "border border-white/10 bg-white/5 text-white hover:bg-white/10",
};

export function ButtonLink({
  children,
  className = "",
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition duration-200 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
