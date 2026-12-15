import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="VS Fitness Club — home"
      className={cn("font-display uppercase leading-none tracking-wide", className)}
    >
      VS<span className="text-accent">/</span>FITNESS&nbsp;<span className="hidden sm:inline">CLUB</span>
    </Link>
  );
}