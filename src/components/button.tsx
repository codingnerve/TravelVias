import Link from "next/link";
import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

const base =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-center text-base font-bold transition duration-200 active:translate-y-px";

const variants = {
  accent: "bg-amber text-navy hover:bg-amber-light",
  primary: "bg-royal text-white hover:bg-royal-dark",
  outline: "border border-navy/25 bg-white text-navy hover:border-navy",
  ghost:
    "border border-white/40 text-white hover:border-white hover:bg-white/10",
};

type Variant = keyof typeof variants;

export function buttonClass(variant: Variant, className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

type Props = { variant?: Variant; className?: string; children?: ReactNode };

export function CallButton({ variant = "accent", className, children }: Props) {
  return (
    <a href={site.phone.href} className={buttonClass(variant, className)}>
      <Phone className="size-4.5 shrink-0" aria-hidden="true" />
      {children ?? `Call now: ${site.phone.display}`}
    </a>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: Props & { href: string }) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
