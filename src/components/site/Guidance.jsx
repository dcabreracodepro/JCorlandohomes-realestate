import { GUIDANCE } from "@/data/siteContent";
import Reveal from "@/components/site/Reveal";

export default function Guidance() {
  return (
    <section id="guidance" className="border-b border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-6 pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.26em] text-foreground/50">02. Guidance</p>
              <h2 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl">Exclusive Guidance</h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-foreground/60">
              Four ways I work with Central Florida families, each priced and planned around your timeline.
            </p>
          </div>
        </Reveal>

        <div className="border-t border-border">
          {GUIDANCE.map((block, index) => (
            <Reveal key={block.number} delay={index * 0.04}>
              <div className="group grid grid-cols-1 gap-6 border-b border-border py-9 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-4">
                  <span className="font-heading text-sm text-primary">{block.number}</span>
                  <h3 className="mt-3 font-heading text-3xl leading-tight transition-colors group-hover:text-primary">
                    {block.title}
                  </h3>
                  {block.kicker && (
                    <p className="mt-2 text-[0.6rem] uppercase tracking-[0.2em] text-foreground/45">
                      {block.kicker}
                    </p>
                  )}
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-foreground/70">{block.body}</p>
                </div>
                <ul className="space-y-2 md:col-span-3">
                  {block.points.map((point) => (
                    <li key={point} className="flex gap-2 text-[0.72rem] leading-relaxed text-foreground/55">
                      <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}