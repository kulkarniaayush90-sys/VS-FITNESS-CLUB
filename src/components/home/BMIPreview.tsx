"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { calcBmi, classify, CATEGORY_LABEL } from "@/lib/bmi";

export default function BMIPreview() {
  const [h, setH] = useState("");
  const [w, setW] = useState("");

  const preview = useMemo(() => {
    const hc = parseFloat(h);
    const wc = parseFloat(w);
    if (!hc || !wc || hc < 50 || hc > 250 || wc < 10 || wc > 300) return null;
    const bmi = calcBmi(wc, hc);
    return { bmi: bmi.toFixed(2), key: classify(bmi) };
  }, [h, w]);

  const field =
    "w-full border border-line bg-ink px-4 py-3 font-mono text-sm text-white placeholder:text-mute/60 outline-none transition-colors focus:border-accent";

  return (
    <section className="border-t border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            index="07"
            eyebrow="Know Your Body"
            title={<>Know your body.<br /><span className="text-accent">Understand</span> your fitness.</>}
            lede="Calculate your Body Mass Index and take the first step towards understanding your fitness journey."
          />
          <Reveal delay={0.1}>
            <div className="mt-8">
              <Link
                href="/bmi"
                className="inline-flex items-center gap-2 bg-accent px-8 py-4 font-mono text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:bg-white"
              >
                Calculate Your BMI <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="border border-line bg-coal p-6 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">Quick Check</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="pv-h" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                  Height (cm)
                </label>
                <input
                  id="pv-h"
                  type="number"
                  inputMode="numeric"
                  placeholder="175"
                  value={h}
                  onChange={(e) => setH(e.target.value)}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="pv-w" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                  Weight (kg)
                </label>
                <input
                  id="pv-w"
                  type="number"
                  inputMode="numeric"
                  placeholder="70"
                  value={w}
                  onChange={(e) => setW(e.target.value)}
                  className={field}
                />
              </div>
            </div>
            <div className="mt-6 border-t border-line pt-6" aria-live="polite">
              {preview ? (
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">Your BMI</p>
                    <p className="mt-1 font-display text-6xl leading-none">{preview.bmi}</p>
                  </div>
                  <p className="border border-accent/40 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    {CATEGORY_LABEL[preview.key]}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-mute">Enter your height and weight to see your BMI instantly.</p>
              )}
            </div>
            <Link
              href="/bmi"
              className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-accent"
            >
              Open the full calculator <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}