import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { base44 } from "@/api/base44Client";

export const Route = createFileRoute("/_authed/requests")({
  head: () => ({ meta: [{ title: "Consultation Requests | Jackie Chang" }] }),
  component: RequestsPage,
});

const STATUS_STYLES = {
  new: "border-primary/40 bg-primary/10 text-primary",
  contacted: "border-foreground/20 bg-muted text-foreground/70",
  closed: "border-sage/50 bg-sage/15 text-foreground/70",
};

function formatWhen(iso, time) {
  const parsed = new Date(`${iso}T12:00:00Z`);
  const day = Number.isNaN(parsed.getTime())
    ? iso
    : parsed.toLocaleDateString("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" });
  return `${day} · ${time} ET`;
}

function RequestsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    base44.entities.BookingRequest
      .filter({}, { sort: "-created_date", limit: 50 })
      .then((page) => setItems(page.items))
      .catch(() => setError("Could not load the requests. Refresh to try again."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-end justify-between gap-4 px-5 py-8 sm:px-8">
          <div>
            <p className="text-[0.58rem] uppercase tracking-[0.24em] text-foreground/50">Jackie Chang</p>
            <h1 className="mt-2 font-heading text-3xl sm:text-4xl">Consultation Requests</h1>
          </div>
          <Link
            to="/"
            className="border-b border-foreground/25 pb-1 text-[0.62rem] uppercase tracking-[0.18em] text-foreground/60 transition-colors hover:border-foreground hover:text-foreground"
          >
            Back to the site
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8">
        {loading && <p className="text-xs uppercase tracking-[0.18em] text-foreground/45">Loading requests…</p>}

        {error && <p className="border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">{error}</p>}

        {!loading && !error && items.length === 0 && (
          <div className="border border-border bg-card px-6 py-16 text-center">
            <p className="font-heading text-2xl">No requests yet.</p>
            <p className="mt-2 text-sm text-foreground/55">Every booking from the site lands here.</p>
          </div>
        )}

        <div className="space-y-4">
          {items.map((item) => (
            <article key={item.id} className="border border-border bg-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-heading text-2xl leading-tight">
                    {item.first_name} {item.last_name}
                  </h2>
                  <p className="mt-1 text-[0.6rem] uppercase tracking-[0.16em] text-foreground/45">
                    {formatWhen(item.slot_date, item.slot_time)}
                  </p>
                </div>
                <span
                  className={`border px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.2em] ${
                    STATUS_STYLES[item.status] || STATUS_STYLES.new
                  }`}
                >
                  {item.status || "new"}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <a href={`tel:${item.phone}`} className="border-b border-foreground/20 pb-0.5 hover:border-foreground">
                  {item.phone}
                </a>
                <a href={`mailto:${item.email}`} className="border-b border-foreground/20 pb-0.5 hover:border-foreground">
                  {item.email}
                </a>
                <span className="text-foreground/55">{item.service || "No service selected"}</span>
              </div>

              {item.message && (
                <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-foreground/65">
                  {item.message}
                </p>
              )}
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}