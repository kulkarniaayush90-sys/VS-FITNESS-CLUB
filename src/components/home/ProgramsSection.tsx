import SectionHeading from "@/components/ui/SectionHeading";
import ProgramsGrid from "@/components/sections/ProgramsGrid";
import { programs } from "@/config/site";

export default function ProgramsSection() {
  return (
    <section className="border-t border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeading
          index="03"
          eyebrow="Train Your Way"
          title={<>Programs built<br />around <span className="text-accent">you</span>.</>}
          lede="Six ways to train — one standard of coaching. Pick your path, or let us help you choose."
        />
        <ProgramsGrid items={programs} />
      </div>
    </section>
  );
}