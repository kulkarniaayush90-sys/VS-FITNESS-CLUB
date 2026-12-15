import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grid min-h-[70svh] place-items-center px-5 pt-24">
      <div className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">{"// 404"}</p>
        <h1 className="mt-6 font-display text-6xl uppercase leading-[0.95] md:text-8xl">
          Lost? Good.
          <br />
          That&apos;s where training begins.
        </h1>
        <div className="mt-10 flex justify-center gap-4">
          <Button href="/">Back Home</Button>
          <Button href="/contact" variant="ghost">
            Join Now
          </Button>
        </div>
      </div>
    </section>
  );
}