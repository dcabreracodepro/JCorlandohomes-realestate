import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";

const PORTRAIT =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80";

export default function AboutJackie() {
  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-24">
        <Reveal className="lg:col-span-5">
          <div className="border border-foreground/15 bg-sand p-3">
            <div className="aspect-[4/5] w-full overflow-hidden bg-muted">
              <Image
                src={PORTRAIT}
                alt="Jackie Chang, Central Florida real estate agent"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7 lg:pt-6">
          <p className="text-[0.62rem] uppercase tracking-[0.26em] text-foreground/50">04. Meet Jackie</p>
          <h2 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl">Meet Jackie Chang</h2>

          <p className="mt-7 font-heading text-2xl leading-snug text-foreground/85">
            “Most families I work with are not buying their first home. They are buying the home that
            finally fits.”
          </p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-foreground/65">
            <p>
              I have spent eleven years selling Orlando one neighborhood at a time. That means I know which
              streets in Winter Park flood, which Lake Nona blocks hear the early flights, and why a Dr.
              Phillips listing at the same price can be worth two hundred thousand more than one three
              miles away.
            </p>
            <p>
              My job is clarity. You will know what your current home nets, what the next one costs to own,
              and what a fair offer looks like before you write it. Then we move quickly, because the homes
              worth moving for do not wait.
            </p>
            <p>
              I live here, I raise my family here, and I answer my own phone. That is the whole promise.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-6">
            <div>
              <p className="font-heading text-2xl italic">Jackie Chang</p>
              <p className="mt-1 text-[0.58rem] uppercase tracking-[0.2em] text-foreground/45">
                REALTOR® · Orlando, Florida
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Winter Park", "Lake Nona", "Windermere", "Dr. Phillips", "Kissimmee"].map((area) => (
                <span
                  key={area}
                  className="border border-foreground/15 px-3 py-1.5 text-[0.55rem] uppercase tracking-[0.16em] text-foreground/55"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-border pt-5">
            <p className="text-[0.56rem] uppercase tracking-[0.2em] text-foreground/45">Specialties</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              Single-family homes, condos and townhomes, new construction, and luxury estates.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}