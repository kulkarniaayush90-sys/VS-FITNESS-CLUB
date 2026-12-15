import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { messages, wa } from "@/config/site";

export default function MembershipCTA() {
  return (
    <section className="bg-accent px-5 py-20 text-ink md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-7xl">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink/70">{"// Membership"}</p>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,8vw,7rem)] uppercase leading-[0.92]">
            Your fitness journey starts here.
          </h2>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact" variant="ink" size="lg">
              Join Now
            </Button>
            <Button
              href={wa(messages.general)}
              external
              size="lg"
              className="border border-ink/40 bg-transparent text-ink hover:bg-ink hover:text-white"
            >
              Talk to Our Team
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}