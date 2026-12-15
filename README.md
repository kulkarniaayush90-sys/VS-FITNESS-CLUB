# VS Fitness Club — Website

Premium dark-luxury fitness club website. Next.js 14 (App Router) + TypeScript +
Tailwind CSS + Framer Motion + Lucide Icons.

## Run locally
1. Install Node.js 20 LTS
2. npm install
3. npm run dev  →  http://localhost:3000
4. Production check: npm run build

## Before launch (owner data — edit src/config/site.ts only)
- Opening hours        → site.hours
- Exact street address → site.street
- Trainer profiles     → trainers[] (verified data only)
- Testimonials         → testimonials[] (real reviews, member permission)
- Program list         → programs[] (confirm what is actually offered)
- Form endpoint        → site.formEndpoint (FormSubmit/Formspree email)
- Club email           → site.email
- Live domain          → NEXT_PUBLIC_SITE_URL in .env.local

## Images (drop real club photos into public/images/, same filenames)
- hero.jpg, club-interior.jpg, about-1.jpg, about-2.jpg, og.jpg (1200x630)
- programs/: strength.jpg, weight-training.jpg, cardio.jpg,
  personal-training.jpg, functional.jpg, group.jpg
- facilities/: strength-zone.jpg, free-weights.jpg, cardio-deck.jpg,
  functional-area.jpg, training-floor.jpg, stretching.jpg, interior.jpg,
  reception.jpg
Missing photos are fine — SmartImage shows a branded fallback automatically.

The current image set contains stock fitness photography for preview and layout purposes.
Replace these files with approved VS Fitness Club photos before public launch.

## Verified business data used (do not change without proof)
- VS Fitness Club, Shobhagpura, Udaipur, Rajasthan 313001
- Phone/WhatsApp: +91 91665 45323
- Est. 2019 · Instagram: @vsfitness_udaipur
- Tagline: "Quality Fitness & Wellness"