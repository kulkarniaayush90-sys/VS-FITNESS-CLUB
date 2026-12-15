import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const ROWS = [
  {
    no: "01",
    title: "A neighbourhood club with premium standards",
    body: "Serving Shobhagpura since 2019 — close enough to be part of your routine, built to the standard of the clubs you see in campaigns.",
  },
  {
    no: "02",
    title: "Guided, not guessed",
    body: "Your journey starts with understanding your body — a BMI-informed starting point, a conversation about your goal, and a plan to reach it.",
  },
  {
    no: "03",
    title: "Every way to train, one roof",
    body: "Strength, weight training, cardio, functional work, personal coaching and group energy — progress never depends on a single method.",
  },
  {
    no: "04",
    title: "Answers in minutes, not days",
    body: "WhatsApp-first club. One message and a real person from the team responds — programs, timings, memberships, anything.",
  },
  {
    no: "05",
    title: "Open to every level",
    body: "From the first push-up to contest prep — the floor is shared, the coaching is personal, and nobody trains alone unless they want to.",
  },
];

export default function WhyUs() {
  return (
    <section className="border-t border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeading index="05" eyebrow="Why VS" title={<>Why choose<br />VS Fitness Club?</>} />
        <div className="mt-12 border-b border-line">
          {ROWS.map((r, i) => (
            <Reveal key={r.no} delay={i * 0.05}>
              <div className="group grid gap-4 border-t border-line py-8 transition-colors hover:bg-coal md:grid-cols-12 md:items-baseline md:py-10">
                <span className="font-display text-4xl text-accent md:col-span-2">{r.no}</span>
                <h3 className="font-display text-2xl uppercase md:col-span-5 md:text-3xl">{r.title}</h3>
                <p className="text-sm leading-relaxed text-mute md:col-span-5 md:text-base">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}