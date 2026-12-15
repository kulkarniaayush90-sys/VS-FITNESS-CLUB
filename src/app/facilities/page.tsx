import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import GalleryGrid from "@/components/sections/GalleryGrid";
import MembershipCTA from "@/components/home/MembershipCTA";
import { facilities } from "@/config/site";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Explore VS Fitness Club's facilities — strength zones, free weights, cardio deck, functional area and a training floor built for serious work.",
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title="See the floor."
        lede="Every corner of the club exists for one reason — better training. Walk the space before you commit."
      />
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto w-full max-w-7xl">
          <GalleryGrid items={facilities} />
        </div>
      </section>
      <MembershipCTA />
    </>
  );
}