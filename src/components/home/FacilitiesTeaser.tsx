import SectionHeading from "@/components/ui/SectionHeading";
import GalleryGrid from "@/components/sections/GalleryGrid";
import Button from "@/components/ui/Button";
import { facilities } from "@/config/site";

export default function FacilitiesTeaser() {
  return (
    <section className="border-t border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading index="04" eyebrow="The Space" title={<>Built for<br />the work.</>} />
          <Button href="/facilities" variant="ghost">View Full Gallery</Button>
        </div>
        <GalleryGrid items={facilities.slice(0, 4)} />
      </div>
    </section>
  );
}