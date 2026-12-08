import { Instagram, Facebook, Linkedin } from "lucide-react";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/", Icon: Facebook },
  { label: "LinkedIn", href: "https://www.linkedin.com/", Icon: Linkedin },
];

const LEGAL = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Accessibility Statement", to: "/accessibility" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-sand">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-foreground/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center border border-foreground/30 font-heading text-lg leading-none">
                JC
              </span>
              <span className="font-heading text-2xl leading-none">Jackie Chang</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-foreground/70">
              Central Florida real estate for families ready for their next home. Orlando, Winter Park,
              Lake Nona, Windermere, Dr. Phillips and Kissimmee.
            </p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="grid h-10 w-10 place-items-center border border-foreground/25 transition-colors hover:bg-foreground hover:text-sand"
                >
                  <social.Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[0.58rem] uppercase tracking-[0.22em] text-foreground/55">Orlando Office</p>
            <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-foreground/75">
              <p>000 E. Central Boulevard, Suite 000</p>
              <p>Orlando, FL 32801</p>
              <p className="pt-2">By appointment, Eastern Time</p>
            </address>
          </div>

          <div className="md:col-span-4">
            <p className="text-[0.58rem] uppercase tracking-[0.22em] text-foreground/55">Licensing</p>
            <div className="mt-4 space-y-1 text-sm leading-relaxed text-foreground/75">
              <p>Florida Real Estate License #SL0000000</p>
              <p>Brokerage: [Brokerage Name], Licensed Real Estate Broker</p>
              <p className="pt-2 text-xs text-foreground/60">
                Equal Housing Opportunity. Information deemed reliable but not guaranteed.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.62rem] uppercase tracking-[0.16em] text-foreground/55">
            © 2026 Jackie Chang
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL.map((item) => (
              <a
                key={item.to}
                href={item.to}
                className="border-b border-transparent text-[0.62rem] uppercase tracking-[0.16em] text-foreground/60 transition-colors hover:border-foreground/40 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}