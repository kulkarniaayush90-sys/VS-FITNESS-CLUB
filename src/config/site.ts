export const site = {
  name: "VS Fitness Club",
  shortName: "VS",
  tagline: "Quality Fitness & Wellness",
  since: 2019,

  // ── Verified ─────────────────────────────────────────────
  locality: "Shobhagpura, Udaipur, Rajasthan 313001",
  phoneDisplay: "+91 91665 45323",
  phoneHref: "tel:+919166545323",
  whatsapp: "919166545323",
  instagram: "https://www.instagram.com/vsfitness_udaipur/",
  mapQuery: "VS Fitness Club, Shobhagpura, Udaipur, Rajasthan 313001",

  // ── Owner must confirm (null = feature hides itself) ─────
  email: null as string | null,
  formEndpoint: null as string | null, // e.g. "https://formsubmit.co/ajax/owner@email.com"
  street: null as string | null,
  hours: null as { days: string; time: string }[] | null,

  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.vsfitnessclub.in",
};

export const wa = (msg: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const messages = {
  general: "Hi VS Fitness Club! I have an enquiry about membership.",
  consult: "Hi VS Fitness Club! I'd like to book a fitness consultation.",
  program: (p: string) => `Hi VS Fitness Club! I'd like to know more about the ${p} program.`,
  trainer: (t: string) => `Hi VS Fitness Club! I'd like to enquire about training with ${t}.`,
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Facilities", href: "/facilities" },
  { label: "Trainers", href: "/trainers" },
  { label: "BMI Calculator", href: "/bmi" },
  { label: "Contact", href: "/contact" },
];

export type Program = {
  slug: string;
  title: string;
  no: string;
  desc: string;
  benefits: string[];
  image: string;
};

// Owner to confirm final list before launch — edit here, whole site updates.
export const programs: Program[] = [
  {
    slug: "strength",
    no: "01",
    title: "Strength Training",
    image: "/images/programs/strength.jpg",
    desc: "Progressive barbell and machine work built on fundamentals — squat, hinge, press, pull. Coached for form first, load second.",
    benefits: ["Compound lifts", "Progressive overload", "Form coaching"],
  },
  {
    slug: "weight-training",
    no: "02",
    title: "Weight Training",
    image: "/images/programs/weight-training.jpg",
    desc: "Structured hypertrophy and conditioning programming for building muscle, changing body composition and adding visible, measurable strength.",
    benefits: ["Hypertrophy plans", "Split routines", "Progress tracking"],
  },
  {
    slug: "cardio",
    no: "03",
    title: "Cardio",
    image: "/images/programs/cardio.jpg",
    desc: "Treadmill, cycle and circuit conditioning that builds endurance, supports heart health and drives sustainable fat loss.",
    benefits: ["Endurance", "Heart health", "Fat-loss support"],
  },
  {
    slug: "personal-training",
    no: "04",
    title: "Personal Training",
    image: "/images/programs/personal-training.jpg",
    desc: "One-to-one coaching with a plan written around your body, your schedule and your goal — from first session to measurable results.",
    benefits: ["Custom plans", "1-on-1 attention", "Accountability"],
  },
  {
    slug: "functional",
    no: "05",
    title: "Functional Fitness",
    image: "/images/programs/functional.jpg",
    desc: "Movement training for real life — mobility, core strength and conditioning that makes everything outside the gym easier.",
    benefits: ["Mobility", "Core strength", "Everyday resilience"],
  },
  {
    slug: "group",
    no: "06",
    title: "Group Training",
    image: "/images/programs/group.jpg",
    desc: "Coach-led sessions with the energy of a room pulling in the same direction. Structured, scalable and seriously motivating.",
    benefits: ["Community energy", "Structured sessions", "Motivation"],
  },
];

export type GalleryItem = { title: string; caption: string; image: string };

export const facilities: GalleryItem[] = [
  { title: "Strength Zone", caption: "Racks, plate-loaded machines and open lifting space", image: "/images/facilities/strength-zone.jpg" },
  { title: "Free Weights Area", caption: "Dumbbells, benches and open floor for heavy work", image: "/images/facilities/free-weights.jpg" },
  { title: "Cardio Deck", caption: "Treadmills, cycles and conditioning equipment", image: "/images/facilities/cardio-deck.jpg" },
  { title: "Functional Area", caption: "Open turf-style space for circuits and movement", image: "/images/facilities/functional-area.jpg" },
  { title: "Training Floor", caption: "The main floor — where the work happens", image: "/images/facilities/training-floor.jpg" },
  { title: "Stretching Zone", caption: "Dedicated space to mobilise, warm up and cool down", image: "/images/facilities/stretching.jpg" },
  { title: "Club Interior", caption: "Designed to keep you training, not waiting", image: "/images/facilities/interior.jpg" },
  { title: "Reception", caption: "Where every membership journey begins", image: "/images/facilities/reception.jpg" },
];

// VERIFIED DATA ONLY. Do not add profiles the club has not confirmed.
export type Trainer = {
  name: string;
  role: string;
  quals: string[];
  specialties: string[];
  experience: string;
  image: string;
};
export const trainers: Trainer[] = [];

// VERIFIED DATA ONLY. Real Google reviews with member permission.
export type Testimonial = { quote: string; name: string; context: string };
export const testimonials: Testimonial[] = [];