import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone, MapPin, Instagram } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/contact/ContactForm";
import LocationSection from "@/components/sections/LocationSection";
import { site, wa } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact & Join Now",
  description: `Join VS Fitness Club — call ${site.phoneDisplay}, WhatsApp us, or send an enquiry. Shobhagpura, Udaipur.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact / Join Now"
        title="Start today."
        lede="Send an enquiry, call, or WhatsApp us — a real person from the team responds fast."
      />
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Suspense
              fallback={
                <div className="border border-line bg-coal p-10 font-mono text-xs uppercase tracking-[0.2em] text-mute">
                  Loading form…
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
          <aside className="flex flex-col gap-4 lg:col-span-2">
            <div className="border border-line bg-coal p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">Prefer to talk?</p>
              <a href={site.phoneHref} className="mt-4 flex items-center gap-3 font-display text-3xl transition-colors hover:text-accent">
                <Phone className="h-6 w-6 text-accent" aria-hidden />
                {site.phoneDisplay}
              </a>
              <p className="mt-2 text-xs text-mute">Tap to call — memberships, programs, timings.</p>
            </div>
            <div className="flex-1 border border-line bg-coal p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">Fastest response</p>
              <a
                href={wa("Hi VS Fitness Club! I'd like to join.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex border border-[#25D366]/40 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8ce0ac] hover:bg-[#25D366]/10"
              >
                WhatsApp the Club
              </a>
              <ul className="mt-6 space-y-2 text-sm text-mute">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {site.locality}
                </li>
                <li className="flex items-center gap-2">
                  <Instagram className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  @vsfitness_udaipur
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
      <LocationSection />
    </>
  );
}