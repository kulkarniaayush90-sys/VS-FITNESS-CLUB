import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import BMICalculator from "@/components/bmi/BMICalculator";
import Reveal from "@/components/ui/Reveal";
import { ZONES, BMI_DISCLAIMER } from "@/lib/bmi";

export const metadata: Metadata = {
  title: "BMI Calculator",
  description:
    "Calculate your Body Mass Index instantly with the VS Fitness Club BMI calculator. Understand your category and take the first step towards your fitness journey.",
};

export default function BMIPage() {
  return (
    <>
      <PageHero
        eyebrow="BMI Calculator"
        title="Know your body. Understand your fitness."
        lede="Calculate your Body Mass Index and take the first step towards understanding your fitness journey — free, instant, and private."
      />
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto w-full max-w-5xl">
          <BMICalculator />
        </div>
      </section>
      <section className="border-t border-line px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl uppercase md:text-5xl">How BMI is calculated</h2>
            <p className="mt-6 font-mono text-sm text-accent">BMI = Weight (kg) ÷ Height (m)²</p>
            <p className="mt-5 text-sm leading-relaxed text-mute md:text-base">
              Example: 70 kg at 175 cm → 70 ÷ (1.75 × 1.75) = <span className="text-white">22.86</span>. Gender is
              optional and never changes the formula.
            </p>
            <p className="mt-4 border border-line bg-coal p-5 text-xs leading-relaxed text-mute">{BMI_DISCLAIMER}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl uppercase md:text-5xl">Adult categories</h2>
            <table className="mt-6 w-full border border-line text-left text-sm">
              <caption className="sr-only">Adult BMI categories (age 20 and above)</caption>
              <thead>
                <tr className="border-b border-line font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                  <th scope="col" className="p-4">Category</th>
                  <th scope="col" className="p-4">BMI Range</th>
                </tr>
              </thead>
              <tbody>
                {ZONES.map((z) => (
                  <tr key={z.key} className="border-b border-line last:border-0">
                    <th scope="row" className="p-4 font-medium text-white">
                      {z.label.charAt(0) + z.label.slice(1).toLowerCase()}
                    </th>
                    <td className="p-4 font-mono text-mute">{z.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs leading-relaxed text-mute">
              For individuals below 20 years old, adult BMI categories do not apply — BMI-for-age percentiles
              require age- and sex-specific assessment by a qualified professional.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}