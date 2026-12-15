import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";
import type { GalleryItem } from "@/config/site";
import { cn } from "@/lib/utils";

const SPANS = [
  "lg:col-span-7 aspect-[16/10]",
  "lg:col-span-5 aspect-[4/3]",
  "lg:col-span-5 aspect-[4/3]",
  "lg:col-span-7 aspect-[16/10]",
];

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
      {items.map((g, i) => (
        <Reveal key={g.title} delay={(i % 4) * 0.08} className={cn(SPANS[i % 4].split(" ")[0])}>
          <figure className="group relative h-full">
            <SmartImage
              src={g.image}
              alt={`${g.title} — VS Fitness Club`}
              label={g.title.toUpperCase()}
              className={cn("h-full w-full border border-line", SPANS[i % 4].split(" ")[1])}
              imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <figcaption className="pointer-events-none absolute bottom-0 left-0 bg-ink/85 px-4 py-3 backdrop-blur-sm">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white">{g.title}</span>
              <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.2em] text-mute">{g.caption}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}