import { useEffect, useState } from "react";

const SLOTS = [
  { start: "10:00 AM", end: "10:30 AM", startMin: 600 },
  { start: "10:30 AM", end: "11:00 AM", startMin: 630 },
  { start: "11:00 AM", end: "11:30 AM", startMin: 660 },
  { start: "11:30 AM", end: "12:00 PM", startMin: 690 },
  { start: "1:00 PM", end: "1:30 PM", startMin: 780 },
  { start: "1:30 PM", end: "2:00 PM", startMin: 810 },
  { start: "2:00 PM", end: "2:30 PM", startMin: 840 },
  { start: "2:30 PM", end: "3:00 PM", startMin: 870 },
];

function buildDays(count = 7) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const read = (type) => Number(parts.find((part) => part.type === type).value);
  const base = Date.UTC(read("year"), read("month") - 1, read("day"));

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(base + index * 86400000);
    return {
      iso: date.toISOString().slice(0, 10),
      weekday: new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short" }).format(date),
      day: new Intl.DateTimeFormat("en-US", { timeZone: "UTC", day: "numeric" }).format(date),
      month: new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short" }).format(date),
      isToday: index === 0,
    };
  });
}

function etNowMinutes() {
  const clock = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
  const [hours, minutes] = clock.split(":").map(Number);
  return hours * 60 + minutes;
}

export default function Scheduler({ value, onChange }) {
  const [days, setDays] = useState([]);
  const [iso, setIso] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const built = buildDays();
    setDays(built);
    setIso(built[0].iso);
  }, []);

  const activeDay = days.find((day) => day.iso === iso);
  const openSlots = activeDay?.isToday
    ? SLOTS.filter((slot) => slot.startMin > etNowMinutes())
    : SLOTS;
  const visibleSlots = showAll ? openSlots : openSlots.slice(0, 4);

  return (
    <div className="border border-foreground/15 bg-sand/45 p-5 sm:p-7">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[0.58rem] uppercase tracking-[0.22em] text-foreground/55">Pick a day</p>
        <span className="border border-foreground/20 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.18em] text-foreground/60">
          Eastern Time · ET
        </span>
      </div>

      {days.length === 0 ? (
        <p className="mt-5 text-xs uppercase tracking-[0.16em] text-foreground/45">Loading available days…</p>
      ) : (
        <div className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1">
          {days.map((day) => (
            <button
              key={day.iso}
              type="button"
              onClick={() => {
                setIso(day.iso);
                setShowAll(false);
                if (value) onChange(null);
              }}
              className={`flex min-w-[3.4rem] shrink-0 flex-col items-center border px-2 py-3 transition-colors ${
                iso === day.iso
                  ? "border-foreground bg-foreground text-background"
                  : "border-foreground/20 bg-background/60 text-foreground/70 hover:border-foreground/50"
              }`}
            >
              <span className="text-[0.52rem] uppercase tracking-[0.16em]">{day.weekday}</span>
              <span className="mt-1 font-heading text-xl leading-none">{day.day}</span>
              <span className="mt-1 text-[0.5rem] uppercase tracking-[0.14em] opacity-60">{day.month}</span>
            </button>
          ))}
        </div>
      )}

      <p className="mt-6 text-[0.58rem] uppercase tracking-[0.22em] text-foreground/55">
        Available times · 30 minutes
      </p>

      {openSlots.length === 0 ? (
        <p className="mt-4 border border-foreground/15 bg-background/70 px-4 py-6 text-center text-xs leading-relaxed text-foreground/60">
          No slots left today. Choose another day and I will call you then.
        </p>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {visibleSlots.map((slot) => {
            const active = value?.iso === iso && value?.start === slot.start;
            return (
              <button
                key={slot.start}
                type="button"
                onClick={() => onChange({ iso, start: slot.start, end: slot.end, day: activeDay })}
                className={`border px-3 py-3 text-[0.66rem] font-medium uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-foreground/20 bg-background/70 text-foreground/75 hover:border-primary hover:text-primary"
                }`}
              >
                {slot.start} – {slot.end}
              </button>
            );
          })}
        </div>
      )}

      {openSlots.length > 4 && (
        <button
          type="button"
          onClick={() => setShowAll((previous) => !previous)}
          className="mt-3 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-foreground/60 underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-primary"
        >
          {showAll ? "Show fewer slots" : "Show more slots"}
        </button>
      )}
    </div>
  );
}