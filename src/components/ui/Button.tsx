import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  external?: boolean;
  variant?: "primary" | "ghost" | "wa" | "ink";
  size?: "md" | "lg";
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
};

const styles = {
  base: "inline-flex items-center justify-center gap-2 font-mono uppercase tracking-[0.18em] transition-colors duration-300",
  variants: {
    primary: "bg-accent text-ink hover:bg-white",
    ghost: "border border-line text-white hover:border-white/40 hover:bg-white/5",
    wa: "border border-[#25D366]/40 text-[#8ce0ac] hover:bg-[#25D366]/10",
    ink: "bg-ink text-white hover:bg-coal",
  },
  sizes: { md: "px-6 py-3.5 text-[11px]", lg: "px-8 py-4 text-xs" },
};

export default function Button({
  href,
  external,
  variant = "primary",
  size = "md",
  className,
  children,
  onClick,
  type = "button",
  ariaLabel,
}: Props) {
  const cls = cn(styles.base, styles.variants[variant], styles.sizes[size], className);
  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
    </>
  );
  if (href)
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  return (
    <button type={type} onClick={onClick} className={cls} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}