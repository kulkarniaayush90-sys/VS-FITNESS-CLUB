"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Check, TriangleAlert } from "lucide-react";
import {
  calcBmi,
  classify,
  CATEGORY_LABEL,
  GUIDANCE,
  SCALE_MIN,
  SCALE_MAX,
  scalePos,
  ZONES,
  BMI_DISCLAIMER,
} from "@/lib/bmi";
import { messages, wa } from "@/config/site";
import { cn } from "@/lib/utils";

type Errors = { age?: string; height?: string; weight?: string };

const FIELD =
  "w-full border bg-ink px-4 py-3.5 font-mono text-sm text-white placeholder:text-mute/60 outline-none transition-colors";

export default function BMICalculator() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [shown, setShown] = useState(false);
  const [shared, setShared] = useState(false);

  const values = useMemo(() => {
    const a = parseFloat(age);
    const h = parseFloat(height);
    const w = parseFloat(weight);
    return { a, h, w, ok: Number.isFinite(a) && Number.isFinite(h) && Number.isFinite(w) };
  }, [age, height, weight]);

  const result = useMemo(() => {
    if (!values.ok || values.h < 50 || values.h > 250 || values.w < 10 || values.w > 300) return null;
    const bmi = calcBmi(values.w, values.h);
    return { bmi, display: bmi.toFixed(2), key: classify(bmi), adult: values.a >= 20 };
  }, [values]);

  // Live validation/recalculation while inputs change after first calculation
  useEffect(() => {
    if (shown) setErrors(validate());
  }, [age, height, weight]); // eslint-disable-line react-hooks/exhaustive-deps

  function validate(): Errors {
    const e: Errors = {};
    const a = parseFloat(age);
    if (!age.trim() || !Number.isFinite(a)) e.age = "Enter your age in years.";
    else if (a < 2 || a > 120) e.age = "Enter an age between 2 and 120 years.";
    const h = parseFloat(height);
    if (!height.trim() || !Number.isFinite(h)) e.height = "Enter your height in centimetres.";
    else if (h < 50 || h > 250) e.height = "Height must be between 50 and 250 cm.";
    const w = parseFloat(weight);
    if (!weight.trim() || !Number.isFinite(w)) e.weight = "Enter your weight in kilograms.";
    else if (w < 10 || w > 300) e.weight = "Weight must be between 10 and 300 kg.";
    return e;
  }

  const calculate = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) setShown(true);
  };

  const reset = () => {
    setAge("");
    setGender("");
    setHeight("");
    setWeight("");
    setErrors({});
    setShown(false);
    setShared(false);
  };

  const errorId = (k: string) => `bmi-err-${k}`;
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={errorId(k)} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[11px] text-accent">
        <TriangleAlert className="h-3 w-3" aria-hidden />
        {errors[k]}
      </p>
    ) : null;

  const consultHref =
    result && shared
      ? `/contact?share=bmi&bmi=${encodeURIComponent(result.display)}&cat=${result.key}&h=${encodeURIComponent(
          height
        )}&w=${encodeURIComponent(weight)}&age=${encodeURIComponent(age)}`
      : "/contact";

  const waMsg =
    result && shared
      ? `Hi VS Fitness Club! I'd like to book a fitness consultation. My BMI: ${result.display} (${
          result.adult ? CATEGORY_LABEL[result.key] : "age-specific assessment needed"
        }). Height: ${height} cm, Weight: ${weight} kg, Age: ${age}.`
      : messages.consult;

  const pos = result ? scalePos(result.bmi) : 0;

  return (
    <div className="border border-line bg-coal">
      <form onSubmit={calculate} noValidate className="p-6 md:p-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl uppercase md:text-3xl">BMI Calculator</h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">Metric · kg / cm</span>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="bmi-age" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
              Age (years) *
            </label>
            <input
              id="bmi-age"
              type="number"
              inputMode="numeric"
              placeholder="e.g. 28"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              aria-invalid={!!errors.age}
              aria-describedby={errors.age ? errorId("age") : undefined}
              className={cn(FIELD, errors.age ? "border-accent" : "border-line focus:border-accent")}
            />
            {err("age")}
          </div>
          <div>
            <label htmlFor="bmi-gender" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
              Gender (optional)
            </label>
            <select
              id="bmi-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className={cn(FIELD, "border-line focus:border-accent")}
            >
              <option value="">Select (optional)</option>
              <option>Male</option>
              <option>Female</option>
              <option>Prefer not to say</option>
            </select>
            <p className="mt-1.5 text-[11px] text-mute">Not used in the BMI formula.</p>
          </div>
          <div>
            <label htmlFor="bmi-h" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
              Height (cm) *
            </label>
            <input
              id="bmi-h"
              type="number"
              inputMode="numeric"
              placeholder="e.g. 175"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              aria-invalid={!!errors.height}
              aria-describedby={errors.height ? errorId("height") : undefined}
              className={cn(FIELD, errors.height ? "border-accent" : "border-line focus:border-accent")}
            />
            {err("height")}
          </div>
          <div>
            <label htmlFor="bmi-w" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
              Weight (kg) *
            </label>
            <input
              id="bmi-w"
              type="number"
              inputMode="decimal"
              placeholder="e.g. 70"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              aria-invalid={!!errors.weight}
              aria-describedby={errors.weight ? errorId("weight") : undefined}
              className={cn(FIELD, errors.weight ? "border-accent" : "border-line focus:border-accent")}
            />
            {err("weight")}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="submit"
            className="bg-accent px-8 py-4 font-mono text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:bg-white"
          >
            Calculate BMI
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 border border-line px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-white transition-colors hover:border-white/40 hover:bg-white/5"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
          </button>
        </div>
      </form>

      <AnimatePresence>
        {shown && result && (
          <motion.section
            key={result.display + String(result.adult)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
            className="border-t border-line bg-ink p-6 md:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">Your BMI</p>
                <div className="mt-2 flex items-end gap-4">
                  <p className="font-display text-7xl leading-none md:text-8xl">{result.display}</p>
                  <p className="pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">kg/m²</p>
                </div>

                {result.adult ? (
                  <p className="mt-4 inline-block border border-accent/50 bg-accent/10 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.25em] text-accent">
                    {CATEGORY_LABEL[result.key]}
                  </p>
                ) : (
                  <p className="mt-4 border border-line bg-coal px-4 py-3 text-xs leading-relaxed text-mute">
                    You are under 20, so adult BMI categories don&apos;t apply. BMI-for-age uses{" "}
                    <span className="text-white">age- and sex-specific percentile charts</span> assessed by a
                    paediatric professional — your number above is still useful to track over time.
                  </p>
                )}

                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
                  Age {age} · Height {height} cm · Weight {weight} kg
                </p>

                {result.adult && (
                  <div className="mt-8">
                    <div
                      role="img"
                      aria-label={`BMI ${result.display} — ${
                        CATEGORY_LABEL[result.key]
                      }. Scale from underweight below 18.5, healthy 18.5 to 24.9, overweight 25 to 29.9, obesity 30 and above. Your result is at ${Math.round(
                        pos
                      )} percent of the scale.`}
                    >
                      <div className="relative h-4 w-full">
                        <div className="absolute inset-0">
                          {ZONES.map((z, i) => {
                            const left = scalePos(i === 0 ? SCALE_MIN : ZONES[i - 1].to);
                            const width = scalePos(z.to) - left;
                            return (
                              <div
                                key={z.key}
                                style={{ left: `${left}%`, width: `${width}%` }}
                                className={cn("absolute h-full", i === 1 ? "bg-white/70" : "bg-white/20")}
                              />
                            );
                          })}
                        </div>
                        <motion.div
                          initial={{ left: "0%" }}
                          animate={{ left: `${pos}%` }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute top-[-6px] h-[28px] w-[3px] -translate-x-1/2 bg-accent shadow-[0_0_12px_rgba(255,74,31,0.8)]"
                        />
                      </div>
                    </div>
                    <div className="mt-3 flex justify-between font-mono text-[9px] uppercase tracking-[0.15em] text-mute">
                      <span>UNDERWEIGHT<br />&lt; 18.5</span>
                      <span className="text-white">HEALTHY<br />18.5–24.9</span>
                      <span>OVERWEIGHT<br />25–29.9</span>
                      <span>OBESITY<br />≥ 30</span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">Fitness Guidance</p>
                <ul className="mt-4 space-y-3">
                  {GUIDANCE[result.key].map((g) => (
                    <li key={g} className="flex gap-3 text-sm leading-relaxed text-white/85">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden /> {g}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-10 border-t border-line pt-5 font-mono text-[11px] leading-relaxed text-mute">
              {BMI_DISCLAIMER}
            </p>

            <div className="mt-8 border border-line bg-coal p-6 md:p-8">
              <h3 className="font-display text-2xl uppercase">Ready to take the next step?</h3>
              <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-mute">
                <input
                  type="checkbox"
                  checked={shared}
                  onChange={(e) => setShared(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#FF4A1F]"
                />
                <span>
                  Include my BMI result when I contact the club —{" "}
                  <span className="text-white">nothing is shared until you submit the enquiry.</span>
                </span>
              </label>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={consultHref}
                  className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-white"
                >
                  Book a Fitness Consultation
                </Link>
                <a
                  href={wa(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#25D366]/40 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8ce0ac] transition-colors hover:bg-[#25D366]/10"
                >
                  Contact Us on WhatsApp
                </a>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}