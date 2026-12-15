import SmartImage from "@/components/ui/SmartImage";
import Button from "@/components/ui/Button";
import { messages, type Program, wa } from "@/config/site";

export default function ProgramsGrid({ items }: { items: Program[]; detailed?: boolean }) {
  return (
    <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <article key={p.slug} id={p.slug} className="group flex flex-col bg-ink p-6 transition-colors hover:bg-coal md:p-8">
          <div className="flex items-center">
            <span className="font-mono text-[11px] tracking-[0.3em] text-accent">{p.no}</span>
            <span className="mx-4 h-px flex-1 bg-line" aria-hidden />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">Program</span>
          </div>
          <SmartImage
            src={p.image}
            alt={`${p.title} at VS Fitness Club`}
            label={p.title.toUpperCase()}
            className="mt-6 aspect-[4/3] w-full"
            imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <h3 className="mt-6 font-display text-2xl uppercase md:text-3xl">{p.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{p.desc}</p>
          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5" aria-label={`${p.title} benefits`}>
            {p.benefits.map((b) => (
              <li key={b} className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                <span className="text-accent">·</span> {b}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Button href={wa(messages.program(p.title))} external variant="ghost" className="w-full sm:w-auto">
              Enquire About {p.title}
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}