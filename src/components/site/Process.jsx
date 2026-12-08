import { PROCESS } from "@/data/siteContent";
import CtaLink from "@/components/site/CtaLink";
import Reveal from "@/components/site/Reveal";

export default function Process() {
  return (
    <section id="process" className="border-b border-border bg-muted/40">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.26em] text-foreground/50">03. Process</p>
              <h2 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl">Curated Process</h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-foreground/60">
              Three steps, one point of contact, no handoffs to an assistant.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
          {PROCESS.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.06} className="bg-background">
              <div className="flex h-full flex-col p-7 lg:p-9">
                <span className="font-heading text-sm text-primary">{step.number}.</span>
                <h3 className="mt-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em]">{step.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-foreground/65">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <CtaLink href="#consultation">Get a Free Consultation</CtaLink>
            <p className="text-xs text-foreground/50">30 minutes, Eastern Time, no obligation.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}