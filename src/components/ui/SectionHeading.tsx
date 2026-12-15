import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  lede,
  className,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
        {index ? `// ${index} — ${eyebrow}` : `// ${eyebrow}`}
      </p>
      <h2 className="mt-5 font-display text-4xl uppercase leading-[0.95] md:text-6xl">{title}</h2>
      {lede && <p className="mt-5 max-w-2xl leading-relaxed text-mute">{lede}</p>}
    </Reveal>
  );
}