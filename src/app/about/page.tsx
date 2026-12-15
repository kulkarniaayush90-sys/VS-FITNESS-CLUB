import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";
import MembershipCTA from "@/components/home/MembershipCTA";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `The story, philosophy and training environment of VS Fitness Club — Udaipur's premium fitness club in Shobhagpura since ${site.since}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Built on consistency."
        lede={`Since ${site.since}, VS Fitness Club has stood for one thing in Shobhagpura, Udaipur — ${site.tagline.toLowerCase()}.`}
      />

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Our Philosophy" title={<>Show up.<br />Do the work.</>} />
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 leading-relaxed text-mute md:text-lg">
                <p>
                  We believe fitness isn&apos;t bought — it&apos;s built. Every rep, every session, every week you
                  keep your word to yourself. Our job is to make that easier: a serious environment, honest
                  coaching, and no shortcuts sold.
                </p>
                <p>
                  The club runs on a simple contract with members: we provide the space, the equipment, the
                  programming and the push — you provide the consistency. That trade has worked since day one.
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-6">
            <SmartImage
              src="/images/about-1.jpg"
              alt="Members training at VS Fitness Club"
              label="THE CLUB"
              className="aspect-[4/3] border border-line"
            />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6 lg:order-2">
            <SectionHeading eyebrow="Mission & Environment" title={<>A floor that<br />raises your bar.</>} />
            <div className="mt-8 space-y-5 leading-relaxed text-mute md:text-lg">
              <p>
                Our mission: make Udaipur fitter, one member at a time — with training that respects your body
                and results that respect your effort.
              </p>
              <p>
                The environment matters as much as the equipment. Expect focused energy on the floor, members
                who spot each other, and a culture where beginners and regulars train side by side.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-3 divide-x divide-line border-y border-line">
              {[
                ["EST.", String(site.since)],
                ["AREA", "SHOBHAGPURA"],
                ["CITY", "UDAIPUR"],
              ].map(([k, v]) => (
                <div key={k} className="px-4 py-5 first:pl-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{k}</p>
                  <p className="mt-2 font-display text-lg uppercase md:text-xl">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:order-1">
            <SmartImage
              src="/images/about-2.jpg"
              alt="Training environment inside VS Fitness Club"
              label="TRAINING ENVIRONMENT"
              className="aspect-[4/3] border border-line"
            />
          </Reveal>
        </div>
      </section>

      <MembershipCTA />
    </>
  );
}