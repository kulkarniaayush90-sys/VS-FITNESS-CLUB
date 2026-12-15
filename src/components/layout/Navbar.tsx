"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, Instagram, MessageCircle } from "lucide-react";
import { nav, messages, site, wa } from "@/config/site";
import { cn } from "@/lib/utils";
import Wordmark from "@/components/ui/Wordmark";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 md:h-[72px] md:px-8">
          <Wordmark className="text-lg md:text-xl" />
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-white",
                  pathname === l.href ? "text-accent" : "text-mute"
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden bg-accent px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:bg-white sm:block"
            >
              Join Now
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center border border-line lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-ink lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <Wordmark className="text-lg" />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center border border-line"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1 px-6">
              {nav.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                >
                  <Link
                    href={l.href}
                    className={cn(
                      "block py-3 font-display text-5xl uppercase leading-none",
                      pathname === l.href ? "text-accent" : "text-white"
                    )}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="grid grid-cols-3 divide-x divide-line border-t border-line">
              <a
                href={site.phoneHref}
                className="flex items-center justify-center gap-2 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute"
              >
                <Phone className="h-4 w-4" aria-hidden /> Call
              </a>
              <a
                href={wa(messages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8ce0ac]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute"
              >
                <Instagram className="h-4 w-4" aria-hidden /> Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}