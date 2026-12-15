export type BmiKey = "underweight" | "healthy" | "overweight" | "obese";

export const SCALE_MIN = 14;
export const SCALE_MAX = 42;

export const ZONES: { key: BmiKey; label: string; range: string; to: number }[] = [
  { key: "underweight", label: "UNDERWEIGHT", range: "< 18.5", to: 18.5 },
  { key: "healthy", label: "HEALTHY", range: "18.5 – 24.9", to: 25 },
  { key: "overweight", label: "OVERWEIGHT", range: "25 – 29.9", to: 30 },
  { key: "obese", label: "OBESITY", range: "≥ 30", to: SCALE_MAX },
];

export const CATEGORY_LABEL: Record<BmiKey, string> = {
  underweight: "Underweight",
  healthy: "Healthy Weight",
  overweight: "Overweight",
  obese: "Obesity",
};

export function calcBmi(weightKg: number, heightCm: number): number {
  const m = heightCm / 100;
  return weightKg / (m * m);
}

export function classify(bmi: number): BmiKey {
  if (bmi < 18.5) return "underweight";
  if (bmi < 25) return "healthy";
  if (bmi < 30) return "overweight";
  return "obese";
}

export function scalePos(bmi: number): number {
  const pct = ((bmi - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
  return Math.min(100, Math.max(0, pct));
}

export const GUIDANCE: Record<BmiKey, string[]> = {
  underweight: [
    "Build meals around balanced nutrition — adequate protein, complex carbohydrates and healthy fats.",
    "Introduce structured strength training to support healthy muscle gain.",
    "Prioritise sleep and recovery — progress needs rest as much as work.",
    "Speak with a qualified professional before making major changes.",
  ],
  healthy: [
    "Keep the momentum — consistency beats intensity, every time.",
    "Combine strength training with cardiovascular work for a strong, resilient body.",
    "Support your training with balanced nutrition and quality sleep.",
    "Set new performance goals — our team can help you structure them.",
  ],
  overweight: [
    "Start with sustainable activity you can repeat weekly — walking, cycling, circuits.",
    "Build strength gradually; muscle raises your baseline metabolism.",
    "Add cardiovascular sessions progressively rather than all at once.",
    "Focus on balanced nutrition and steady habits over quick fixes.",
  ],
  obese: [
    "Begin with low-impact, gradual activity and build up at your own pace.",
    "Consult a healthcare professional before starting an intensive programme.",
    "Avoid extreme workout or dieting approaches — sustainable change wins.",
    "A medical check first is wise; then our trainers can help you start safely.",
  ],
};

export const BMI_DISCLAIMER =
  "BMI is a screening tool and does not directly measure body fat or determine overall health. Results should be interpreted alongside other health factors. Adult BMI categories are not appropriate for individuals under 20.";