import { useState } from "react";
import { Image } from "@/components/ui/image";
import { LISTINGS } from "@/data/siteContent";
import Reveal from "@/components/site/Reveal";

const FILTERS = ["All", "Winter Park", "Lake Nona", "Windermere", "Dr. Phillips"];

export default function Listings() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? LISTINGS : LISTINGS.filter((l) => l.neighborhood === filter);

  return (
    <section id="properties" className="border-b border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-border pb-7 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.26em] text-foreground/50">01. Properties</p>
              <h2 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl">Discover Current Properties</h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-foreground/60">
              Active listings across Central Florida, updated as homes come to market.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-7 flex flex-wrap gap-2">
            {FILTERS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`border px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  filter === option
                    ? "border-foreground bg-foreground text-background"
                    : "border-foreground/20 text-foreground/60 hover:border-foreground/50 hover:text-foreground"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-14 lg:gap-20">
          {visible.map((listing, index) => (
            <Reveal key={listing.id} delay={0.04}>
              <article className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={`overflow-hidden border border-border lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-muted">
                    <Image
                      src={listing.image}
                      alt={`${listing.address}, ${listing.city}`}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    {listing.badge && (
                      <span
                        className={`absolute left-4 top-4 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-white ${
                          listing.badge === "Featured" ? "bg-primary" : "bg-sage"
                        }`}
                      >
                        {listing.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="text-[0.6rem] uppercase tracking-[0.22em] text-primary">
                      {listing.neighborhood}
                    </span>
                    <span className="h-px flex-1 bg-border" />
                    <span className="font-heading text-xl">{listing.price}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-3xl leading-tight">{listing.address}</h3>
                  <p className="mt-1 text-sm text-foreground/55">{listing.city}</p>
                  <p className="mt-5 text-[0.68rem] uppercase tracking-[0.16em] text-foreground/70">
                    {listing.beds} Bed <span className="text-foreground/30">|</span> {listing.baths} Bath{" "}
                    <span className="text-foreground/30">|</span> {listing.sqft.toLocaleString("en-US")} Sq Ft
                  </p>
                  <p className="mt-5 max-w-md text-sm leading-relaxed text-foreground/65">{listing.description}</p>
                  <a
                    href="#consultation"
                    className="mt-7 inline-flex items-center gap-2 border-b border-foreground/25 pb-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-foreground/70 transition-colors hover:border-foreground hover:text-foreground"
                  >
                    Tour this home
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-14 border border-border bg-card px-6 py-10 text-center text-sm text-foreground/60">
            No active listings in this neighborhood right now. Ask me what is coming to market.
          </p>
        )}
      </div>
    </section>
  );
}