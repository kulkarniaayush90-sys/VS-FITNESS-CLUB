import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProgramsGrid from "@/components/sections/ProgramsGrid";
import MembershipCTA from "@/components/home/MembershipCTA";
import { programs } from "@/config/site";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Strength training, weight training, cardio, personal training, functional fitness and group training — programs at VS Fitness Club, Udaipur.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Pick your path."
        lede="Six structured ways to train — each coached to the same standard. Not sure which fits? Message us and we'll help you choose."
      />
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto w-full max-w-7xl">
          <ProgramsGrid items={programs} detailed />
        </div>
      </section>
      <MembershipCTA />
    </>
  );
}