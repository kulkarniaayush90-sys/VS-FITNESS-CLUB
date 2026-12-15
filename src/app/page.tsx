import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import ProgramsSection from "@/components/home/ProgramsSection";
import FacilitiesTeaser from "@/components/home/FacilitiesTeaser";
import WhyUs from "@/components/home/WhyUs";
import TrainersPreview from "@/components/home/TrainersPreview";
import BMIPreview from "@/components/home/BMIPreview";
import MembershipCTA from "@/components/home/MembershipCTA";
import Testimonials from "@/components/home/Testimonials";
import LocationSection from "@/components/sections/LocationSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ProgramsSection />
      <FacilitiesTeaser />
      <WhyUs />
      <TrainersPreview />
      <BMIPreview />
      <MembershipCTA />
      <Testimonials />
      <LocationSection />
    </>
  );
}