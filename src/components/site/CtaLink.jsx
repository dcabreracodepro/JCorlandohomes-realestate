import { cn } from "@/lib/utils";

export default function CtaLink({ href, children, variant = "primary", className, ...rest }) {
  const styles =
    variant === "primary"
      ? "border-primary bg-primary text-primary-foreground hover:bg-[#b25f45]"
      : "border-foreground/25 bg-transparent text-foreground hover:border-foreground/60";

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center border px-7 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${variant === "primary" ? "border-primary bg-primary text-primary-foreground hover:bg-[#b25f45] hover:border-[#b25f45]" : "border-foreground/25 text-foreground hover:border-foreground/60"} ${className || ""}`}
      {...{}} 
    >
      {children}
    </a>
  );
}