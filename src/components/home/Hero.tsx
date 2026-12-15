"use client";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";
import SmartImage from "@/components/ui/SmartImage";
import { programs, site } from "@/config/site";

export default function Hero() {
  const reduce = useReducedMotion();
  const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
  const item = (d: number) => ({
    initial: reduce ? {} : { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d, ease },
  });

  const ticker = [...programs.map((p) => p.title), `EST. ${site.since}`, site.tagline.toUpperCase()];

  return (
    <section className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden border-b border-line">
      <div className="absolute inset-0">
        <SmartImage
          src="/images/hero.jpg"
          alt="Inside VS Fitness Club, Shobhagpura, Udaipur — members training"
          label="VS FITNESS CLUB — UDAIPUR"
          priority
          className="h-full w-full"
          imgClassName="grayscale-[35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/70" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-40 md:px-8 md:pb-20">
        <motion.p {...item(0.05)} className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
          {"// Shobhagpura · Udaipur · Est. "}{site.since}
        </motion.p>
        <h1 className="mt-6 font-display uppercase leading-[0.92] tracking-tight">
          <motion.span {...item(0.15)} className="block text-[clamp(3.2rem,11vw,9.5rem)]">Discipline</motion.span>
          <motion.span {...item(0.25)} className="block text-[clamp(3.2rem,11vw,9.5rem)]">is the</motion.span>
          <motion.span {...item(0.35)} className="block text-[clamp(3.2rem,11vw,9.5rem)] text-accent">Shortcut.</motion.span>
        </h1>
        <motion.p {...item(0.45)} className="mt-7 max-w-xl leading-relaxed text-mute md:text-lg">
          VS Fitness Club is Udaipur&apos;s training ground for people who show up — strength, cardio, functional
          and personal coaching under one roof, guided by a club built on consistency since {site.since}.
        </motion.p>
        <motion.div {...item(0.55)} className="mt-9 flex flex-wrap gap-4">
          <Button href="/contact" size="lg">Join Now</Button>
          <Button href="/facilities" variant="ghost" size="lg">Explore the Gym</Button>
        </motion.div>
      </div>

      <div className="relative border-t border-line bg-ink/70 backdrop-blur-sm" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 py-3.5">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-mono text-[10px] uppercase tracking-[0.3em] text-mute"
            >
              {t} <span className="text-accent">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}