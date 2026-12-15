import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { trainers, wa } from "@/config/site";

export default function TrainersPreview() {
  return (
    <section className="border-t border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-7xl">
        {trainers.length > 0 ? (
          <>
            <SectionHeading
              index="06"
              eyebrow="The Team"
              title={<>Coached,<br />not crowded.</>}
              lede="Every profile on this page is verified by the club."
            />
            <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {trainers.map((t) => (
                <article key={t.name} className="bg-ink p-6 md:p-8">
                  <h3 className="font-display text-2xl uppercase">{t.name}</h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">{t.role}</p>
                  <p className="mt-4 text-sm text-mute">Experience: {t.experience}</p>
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
          </>
        ) : (
          <div className="grid items-end gap-10 lg:grid-cols-2">
            <SectionHeading
              index="06"
              eyebrow="The Team"
              title={<>Coached,<br />not crowded.</>}
              lede="Our trainers are on the floor every day — individual profiles are being verified with the club and will be published here, with real credentials only."
            />
            <div className="border border-line bg-coal p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">{"// Verified profiles only"}</p>
              <p className="mt-4 text-sm leading-relaxed text-mute">
                We don&apos;t publish invented names or borrowed bios. Want to know exactly who will coach you —
                qualifications, specialties, experience? Ask us directly and we&apos;ll answer honestly.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={wa("Hi VS Fitness Club! I'd like to know about your trainers and personal training.")}
                  external
                  variant="wa"
                >
                  Ask About Our Trainers
                </Button>
                <Button href="/trainers" variant="ghost">Trainers Page</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}