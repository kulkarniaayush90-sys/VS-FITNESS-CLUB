import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="border-b border-line px-5 pb-14 pt-32 md:px-8 md:pb-20 md:pt-44">
      <div className="mx-auto w-full max-w-7xl">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">{`// ${eyebrow}`}</p>
          <h1 className="mt-6 font-display text-5xl uppercase leading-[0.95] md:text-8xl">{title}</h1>
          {lede && <p className="mt-6 max-w-2xl leading-relaxed text-mute md:text-lg">{lede}</p>}
        </Reveal>
      </div>
    </section>
  );
}