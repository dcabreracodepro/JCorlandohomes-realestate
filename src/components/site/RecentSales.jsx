import { Image } from "@/components/ui/image";
import { RECENT_SALES, TESTIMONIALS } from "@/data/siteContent";
import Reveal from "@/components/site/Reveal";

export default function RecentSales() {
  return (
    <section id="recent-sales" className="border-b border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.26em] text-foreground/50">05. Results</p>
              <h2 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl">Recent Sales & Clients</h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-foreground/60">
              A sample of what closed this year, and what the families said afterward.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {RECENT_SALES.map((sale, index) => (
            <Reveal key={sale.address} delay={index * 0.05}>
              <article className="group border border-border bg-card">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <Image
                    src={sale.image}
                    alt={`${sale.address}, ${sale.city}`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 bg-sage px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.22em] text-white">
                    Sold
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-heading text-lg leading-tight">{sale.address}</h3>
                    <span className="font-heading text-base text-primary">{sale.price}</span>
                  </div>
                  <p className="mt-1 text-xs text-foreground/50">{sale.city}</p>
                  <p className="mt-3 border-t border-border pt-3 text-[0.6rem] uppercase tracking-[0.14em] text-foreground/60">
                    {sale.beds} Bed <span className="text-foreground/25">|</span> {sale.baths} Bath{" "}
                    <span className="text-foreground/25">|</span> {sale.sqft.toLocaleString("en-US")} Sq Ft
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.05} className="bg-background">
              <figure className="flex h-full flex-col justify-between p-7">
                <blockquote className="font-heading text-lg leading-snug text-foreground/85">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em]">{item.name}</p>
                  <p className="mt-1 text-[0.62rem] uppercase tracking-[0.14em] text-foreground/45">
                    {item.city || item.location}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}