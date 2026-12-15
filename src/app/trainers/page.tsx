import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SmartImage from "@/components/ui/SmartImage";
import Button from "@/components/ui/Button";
import MembershipCTA from "@/components/home/MembershipCTA";
import { trainers, wa } from "@/config/site";

export const metadata: Metadata = {
  title: "Trainers",
  description:
    "Meet the verified training team at VS Fitness Club, Udaipur — qualifications, specialties and experience published only once confirmed by the club.",
};

export default function TrainersPage() {
  return (
    <>
      <PageHero
        eyebrow="Trainers"
        title="The people behind the progress."
        lede="Verified profiles only — published once confirmed by the club."
      />
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto w-full max-w-7xl">
          {trainers.length > 0 ? (
            <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {trainers.map((t) => (
                <article key={t.name} className="bg-ink p-6 md:p-8">
                  <SmartImage
                    src={t.image}
                    alt={`${t.name} — trainer at VS Fitness Club`}
                    label={t.name.toUpperCase()}
                    className="aspect-[3/4]"
                  />
                  <h2 className="mt-6 font-display text-2xl uppercase">{t.name}</h2>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">{t.role}</p>
                  <ul className="mt-4 space-y-1 text-sm text-mute">
                    <li>Experience: {t.experience}</li>
                    {t.quals.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                  <Button
                    href={wa(`Hi VS Fitness Club! I'd like to enquire about training with ${t.name}.`)}
                    external
                    variant="ghost"
                    className="mt-6 w-full"
                  >
                    Enquire
                  </Button>
                </article>
              ))}
            </div>
          ) : (
            <Reveal className="max-w-3xl border border-line bg-coal p-8 md:p-12">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">{"// Verified profiles only"}</p>
              <h2 className="mt-5 font-display text-3xl uppercase md:text-4xl">Profiles are being finalised with the club.</h2>
              <p className="mt-5 text-sm leading-relaxed text-mute md:text-base">
                We don&apos;t publish invented names, stock-photo coaches or borrowed credentials. Every trainer
                profile on this page will be confirmed and approved by VS Fitness Club before it appears. In the
                meantime, the team is on the floor every day — ask us directly and you&apos;ll get an honest answer
                about who trains, what they specialise in, and how they can help you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  href={wa("Hi VS Fitness Club! I'd like to know about your trainers and personal training.")}
                  external
                  variant="wa"
                >
                  Ask About Our Trainers
                </Button>
                <Button href="/contact" variant="ghost">
                  Visit the Club
                </Button>
              </div>
            </Reveal>
          )}
        </div>
      </section>
      <MembershipCTA />
    </>
  );
}