import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

export default function LegalLayout({ title, updated, intro, children }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 lg:py-24">
        <p className="text-[0.62rem] uppercase tracking-[0.26em] text-foreground/50">Legal</p>
        <h1 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-3 text-[0.6rem] uppercase tracking-[0.18em] text-foreground/45">Last updated {updated}</p>
        <p className="mt-6 text-sm leading-relaxed text-foreground/70">{intro}</p>
        <div className="mt-10 space-y-4 border-t border-border pt-8 text-sm leading-relaxed text-foreground/70 [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:text-foreground [&_li]:ml-4 [&_li]:list-disc [&_strong]:text-foreground">
          {children}
        </div>
        <a
          href="/"
          className="mt-12 inline-flex border-b border-foreground/25 pb-1 text-[0.62rem] uppercase tracking-[0.18em] text-foreground/60 hover:border-foreground hover:text-foreground"
        >
          Back to Jackie Chang
        </a>
      </main>
      <SiteFooter />
    </div>
  );
}