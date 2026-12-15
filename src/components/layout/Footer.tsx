import Link from "next/link";
import { MapPin, Phone, Instagram, MessageCircle } from "lucide-react";
import { nav, messages, programs, site, wa } from "@/config/site";
import Wordmark from "@/components/ui/Wordmark";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <Wordmark className="text-2xl" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
            {site.tagline}. Udaipur&apos;s premium training ground for strength, cardio and coached fitness —
            since {site.since}.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center border border-line text-mute transition-colors hover:border-white/40 hover:text-white"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={wa(messages.general)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center border border-line text-mute transition-colors hover:border-white/40 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={site.phoneHref}
              aria-label="Call us"
              className="grid h-10 w-10 place-items-center border border-line text-mute transition-colors hover:border-white/40 hover:text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-mute">Pages</p>
          <ul className="mt-4 space-y-2.5">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-white/80 transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-mute">Programs</p>
          <ul className="mt-4 space-y-2.5">
            {programs.map((p) => (
              <li key={p.slug}>
                <Link href={`/programs#${p.slug}`} className="text-sm text-white/80 transition-colors hover:text-accent">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-mute">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>{site.locality}</span>
            </li>
            <li>
              <a href={site.phoneHref} className="flex gap-3 transition-colors hover:text-accent">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={wa(messages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-3 transition-colors hover:text-[#8ce0ac]"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" aria-hidden />
                WhatsApp us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-2 px-5 py-6 font-mono text-[10px] uppercase tracking-[0.25em] text-mute sm:flex-row md:px-8">
          <span>© {new Date().getFullYear()} VS Fitness Club. All rights reserved.</span>
          <span>Shobhagpura · Udaipur · Rajasthan</span>
        </div>
      </div>
    </footer>
  );
}