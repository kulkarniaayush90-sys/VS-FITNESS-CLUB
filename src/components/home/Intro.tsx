import SmartImage from "@/components/ui/SmartImage";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/config/site";

export default function Intro() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading index="02" eyebrow="The Club" title={<>More than a gym.<br />A standard.</>} />
          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 leading-relaxed text-mute md:text-lg">
              <p>
                VS Fitness Club opened its doors in Shobhagpura in {site.since} with one promise —{" "}
                <span className="text-white">quality fitness and wellness</span> for everyone willing to put in
                the work.
              </p>
              <p>
                This is a training environment, not a hangout. Every floor, every machine and every session
                exists to move you forward — whether that&apos;s your first ever workout or your next personal
                best.
              </p>
              <p>
                What makes the club different is attention: guided onboarding, a BMI-informed starting point, and
                a team that treats your progress as the club&apos;s report card.
              </p>
            </div>
            <dl className="mt-10 grid grid-cols-3 divide-x divide-line border-y border-line">
              {[
                ["EST.", String(site.since)],
                ["LOCATED", "SHOBHAGPURA"],
                ["PROMISE", "QUALITY & WELLNESS"],
              ].map(([k, v]) => (
                <div key={k} className="px-4 py-5 first:pl-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{k}</dt>
                  <dd className="mt-2 font-display text-lg uppercase md:text-xl">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-6">
          <SmartImage
            src="/images/club-interior.jpg"
            alt="The training floor at VS Fitness Club"
            label="THE TRAINING FLOOR"
            className="aspect-[4/3] w-full border border-line"
          />
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-mute">
            The training floor — Shobhagpura, Udaipur
          </p>
        </Reveal>
      </div>
    </section>
  );
}