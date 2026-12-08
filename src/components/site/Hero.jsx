import { Image } from "@/components/ui/image";
import { HERO_SPOTLIGHT } from "@/data/siteContent";
import CtaLink from "@/components/site/CtaLink";
import Reveal from "@/components/site/Reveal";

const NEIGHBORHOODS = ["Winter Park", "Lake Nona", "Windermere", "Dr. Phillips", "Kissimmee"];

export default function Hero() {
  const spot = HERO_SPOTLIGHT;

  return (
    <section id="top" className="border-b border-border">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-14 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-24">
        <div className="lg:col-span-7 lg:pr-8">
          <Reveal>
            <p className="text-[0.62rem] uppercase tracking-[0.26em] text-foreground/55">
              Orlando · {NEIGHBORHOODS.slice(1, 4).join(" · ")}
            </p>
            <h1 className="mt-7 font-heading text-[2.9rem] leading-[0.98] tracking-[-0.02em] sm:text-[4rem] lg:text-[4.9rem]">
              Stop Searching.
              <br />
              Start Living in <em className="italic">Central Florida</em>.
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-foreground/70">
              Your Direct Path to the Orlando Home You Deserve.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/55">
              Built for move-up buyers trading a starter home for the one with the extra bedroom, the
              office, and the yard.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <CtaLink href="#consultation">Contact Now</CtaLink>
              <a
                href="#properties"
                className="group inline-flex items-center gap-2 border-b border-foreground/25 pb-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:border-foreground hover:text-foreground"
              >
                View current properties
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
              {[
                ["$84M+", "Closed volume"],
                ["11 yrs", "Central Florida"],
                ["38 days", "Average to contract"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-heading text-2xl">{value}</dt>
                  <dd className="mt-1 text-[0.6rem] uppercase tracking-[0.18em] text-foreground/50">{label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="lg:col-span-5">
          <div className="border border-foreground/15 bg-sand p-3 sm:p-4">
            <div className="relative overflow-hidden bg-background">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={spot.image}
                  alt={`${spot.title} in ${spot.location}`}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 bg-sage px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white">
                  {spot.status}
                </span>
              </div>
              <div className="px-5 py-5">
                <p className="text-[0.58rem] uppercase tracking-[0.22em] text-foreground/50">Featured property</p>
                <h2 className="mt-2 font-heading text-2xl">{spot.title}</h2>
                <p className="mt-1 text-sm text-foreground/60">{spot.location}</p>
                <p className="mt-4 border-t border-border pt-4 text-[0.7rem] uppercase tracking-[0.14em] text-foreground/70">
                  {spot.beds} Bed <span className="text-foreground/30">|</span> {spot.baths} Bath{" "}
                  <span className="text-foreground/30">|</span> {spot.sqft.toLocaleString("en-US")} Sq Ft
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}