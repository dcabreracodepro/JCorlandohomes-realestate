import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/siteContent";
import CtaLink from "@/components/site/CtaLink";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] w-full max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center border border-foreground/30 font-heading text-lg leading-none">
              JC
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-heading text-xl tracking-tight">Jackie Chang</span>
              <span className="mt-1 text-[0.6rem] uppercase tracking-[0.22em] text-foreground/55">
                Orlando Real Estate
              </span>
            </span>
          </a>

          <div className="flex items-center gap-3">
            <CtaLink href="#consultation" className="hidden sm:inline-flex">
              Get a Free Consultation
            </CtaLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              className="grid h-11 w-11 place-items-center border border-foreground/25 text-foreground transition-colors hover:border-foreground/60 hover:bg-foreground hover:text-background"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-foreground/40 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col justify-between border-l border-border bg-background px-7 py-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[0.62rem] uppercase tracking-[0.24em] text-foreground/55">Menu</span>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close navigation menu"
                    className="grid h-10 w-10 place-items-center border border-foreground/25 transition-colors hover:bg-foreground hover:text-background"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
                <nav className="mt-10 flex flex-col">
                  {NAV_LINKS.map((link, index) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 border-b border-border py-4 font-heading text-2xl transition-colors hover:text-primary"
                    >
                      <span className="text-[0.62rem] uppercase tracking-[0.2em] text-foreground/40">
                        0{index + 1}
                      </span>
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div>
                <CtaLink href="#consultation" className="w-full" onClick={() => setOpen(false)}>
                  Get a Free Consultation
                </CtaLink>
                <p className="mt-5 text-xs leading-relaxed text-foreground/55">
                  Serving Orlando, Winter Park, Lake Nona, Windermere, Dr. Phillips and Kissimmee.
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}