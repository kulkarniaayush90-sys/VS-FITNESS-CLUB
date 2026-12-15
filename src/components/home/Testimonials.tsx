import { Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/config/site";

export default function Testimonials() {
  if (testimonials.length === 0) return null; // renders only with verified, owner-approved reviews
  return (
    <section className="border-t border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeading index="09" eyebrow="Members" title={<>What members<br />actually say.</>} />
        <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
          {testimonials.map((t) => (
            <Reveal key={t.name} className="bg-ink">
              <blockquote className="flex h-full flex-col p-8 md:p-10">
                <Quote className="h-6 w-6 text-accent" aria-hidden />
                <p className="mt-5 flex-1 text-lg leading-relaxed text-white/90">“{t.quote}”</p>
                <footer className="mt-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white">{t.name}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">{t.context}</p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}