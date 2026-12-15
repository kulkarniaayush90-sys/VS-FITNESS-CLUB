"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, TriangleAlert } from "lucide-react";
import { messages, programs, site, wa } from "@/config/site";
import { CATEGORY_LABEL, type BmiKey } from "@/lib/bmi";
import { cn, normalizePhone } from "@/lib/utils";

const FIELD =
  "w-full border bg-ink px-4 py-3.5 text-sm text-white placeholder:text-mute/60 outline-none transition-colors";

export default function ContactForm() {
  const params = useSearchParams();
  const shared = params.get("share") === "bmi";

  const bmiLine = useMemo(() => {
    if (!shared) return "";
    const bmi = params.get("bmi");
    const cat = params.get("cat") as BmiKey | null;
    const h = params.get("h");
    const w = params.get("w");
    const age = params.get("age");
    if (!bmi) return "";
    const label = cat && cat in CATEGORY_LABEL ? CATEGORY_LABEL[cat] : "";
    return `My BMI result: ${bmi}${label ? ` (${label})` : ""} — height ${h} cm, weight ${w} kg, age ${age}.`;
  }, [params, shared]);

  const [form, setForm] = useState({ name: "", phone: "", program: "", message: "" });
  const [includeBmi, setIncludeBmi] = useState(shared);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  function validate() {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!normalizePhone(form.phone))
      e.phone = "Enter a valid 10-digit Indian mobile number (with optional +91 or 0).";
    if (form.message.trim().length < 5) e.message = "Tell us a little about what you're looking for.";
    return e;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      program: form.program || "Not sure yet",
      message: form.message.trim(),
      bmi: includeBmi ? bmiLine : undefined,
      _subject: `Website enquiry — ${form.name.trim()}`,
      _honey: "",
    };

    if (site.formEndpoint) {
      try {
        setState("sending");
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(String(res.status));
        setState("success");
      } catch {
        setState("error");
      }
    } else {
      // No endpoint configured yet → real submission path: structured WhatsApp handoff
      const lines = [
        "NEW ENQUIRY — VS FITNESS CLUB WEBSITE",
        `Name: ${payload.name}`,
        `Phone: ${payload.phone}`,
        `Interested in: ${payload.program}`,
        payload.message,
        payload.bmi ? `\n${payload.bmi}` : "",
      ]
        .filter(Boolean)
        .join("\n");
      window.open(wa(lines), "_blank", "noopener");
      setState("success");
    }
  }

  const err = (k: string) =>
    errors[k] ? (
      <p role="alert" className="mt-1.5 text-[11px] text-accent">
        {errors[k]}
      </p>
    ) : null;
  const cls = (k: string) => cn(FIELD, errors[k] ? "border-accent" : "border-line focus:border-accent");

  if (state === "success")
    return (
      <div className="flex h-full flex-col justify-center border border-line bg-coal p-8 md:p-10" aria-live="polite">
        <CheckCircle2 className="h-10 w-10 text-accent" aria-hidden />
        <h2 className="mt-5 font-display text-3xl uppercase">Enquiry received.</h2>
        <p className="mt-4 text-sm leading-relaxed text-mute">
          {site.formEndpoint
            ? "Thank you — our team will reach out to you shortly. If it's urgent, message us on WhatsApp."
            : "Your enquiry is prepared in WhatsApp — press send there to complete it, and our team will respond in minutes."}
        </p>
        <a
          href={wa(messages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-2 border border-[#25D366]/40 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8ce0ac] hover:bg-[#25D366]/10"
        >
          Open WhatsApp Again
        </a>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="border border-line bg-coal p-6 md:p-10">
      <h2 className="font-display text-3xl uppercase">Join VS Fitness Club</h2>
      <p className="mt-3 text-sm text-mute">Tell us about you — we respond fast.</p>

      {shared && (
        <label className="mt-6 flex cursor-pointer items-start gap-3 border border-line bg-ink p-4 text-xs text-mute">
          <input
            type="checkbox"
            checked={includeBmi}
            onChange={(e) => setIncludeBmi(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#FF4A1F]"
          />
          <span>
            Include my BMI result with this enquiry:{" "}
            <span className="font-mono text-white">{bmiLine}</span>
            <br />
            You control what&apos;s sent — uncheck to remove.
          </span>
        </label>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
            Full Name *
          </label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={form.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            className={cls("name")}
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
            Phone Number *
          </label>
          <input
            id="cf-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="98XXX XXXXX"
            value={form.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            className={cls("phone")}
          />
          {err("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-program" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
            Interested Program
          </label>
          <select id="cf-program" value={form.program} onChange={set("program")} className={cls("program")}>
            <option value="">Not sure yet</option>
            {programs.map((p) => (
              <option key={p.slug} value={p.title}>
                {p.title}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-msg" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
            Message *
          </label>
          <textarea
            id="cf-msg"
            rows={4}
            placeholder="Your goal, preferred timing, anything we should know…"
            value={form.message}
            onChange={set("message")}
            aria-invalid={!!errors.message}
            className={cn(cls("message"), "resize-y")}
          />
          {err("message")}
        </div>
      </div>

      {state === "error" && (
        <p
          role="alert"
          className="mt-5 flex items-start gap-2 border border-accent/40 bg-accent/10 p-4 text-sm text-white"
        >
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
          Something went wrong sending your enquiry. Please try again, or message us directly on WhatsApp below.
        </p>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className="bg-accent px-8 py-4 font-mono text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:bg-white disabled:opacity-50"
        >
          {state === "sending" ? "Sending…" : "Send Enquiry"}
        </button>
        <a
          href={wa(messages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-[#25D366]/40 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8ce0ac] transition-colors hover:bg-[#25D366]/10"
        >
          Or WhatsApp Us Directly
        </a>
      </div>
    </form>
  );
}