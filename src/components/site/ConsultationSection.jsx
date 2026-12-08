import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/data/siteContent";
import Scheduler from "@/components/site/Scheduler";
import Reveal from "@/components/site/Reveal";
import { createConsultationRequest } from "@/lib/server-fns";

const EMPTY_FORM = {
  first_name: "",
  last_name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

export default function ConsultationSection() {
  const submitRequest = useServerFn(createConsultationRequest);
  const [form, setForm] = useState(EMPTY_FORM);
  const [slot, setSlot] = useState(null);
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const [emailed, setEmailed] = useState(false);

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!slot) {
      setError("Choose a day and a time for the call.");
      return;
    }
    setError("");
    setState("saving");
    try {
      const result = await submitRequest({
        data: {
          first_name: form.first_name,
          last_name: form.last_name,
          phone: form.phone,
          email: form.email,
          service: form.service,
          message: form.message,
          slot_date: slot.iso,
          slot_time: `${slot.start} – ${slot.end}`,
        },
      });
      setEmailed(Boolean(result?.emailed));
      setState("done");
    } catch {
      setState("idle");
      setError("That did not go through. Please try again, or call the office and I will book it for you.");
    }
  };

  return (
    <section id="consultation" className="border-b border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.26em] text-foreground/50">06. Consultation</p>
              <h2 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl">Book a Free Consultation</h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-foreground/60">
              Tell me about your move and pick a time. I call on Eastern Time and we talk it through.
            </p>
          </div>
        </Reveal>

        {state === "done" ? (
          <Reveal>
            <div className="mt-10 border border-foreground/15 bg-sand/45 p-8 sm:p-12">
              <span className="inline-flex items-center gap-2 border border-foreground/25 bg-background/70 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.2em]">
                <Check className="h-3 w-3 text-sage" strokeWidth={3} />
                Call scheduled
              </span>
              <h3 className="mt-6 font-heading text-3xl leading-tight sm:text-4xl">Thank you, {form.first_name}.</h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-foreground/70">
                Your call is requested for {slot.day.weekday}, {slot.day.month} {slot.day.day} at{" "}
                {slot.start} Eastern Time. I will call {form.phone}.
              </p>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-foreground/55">
                {emailed
                  ? "A confirmation email is on its way with the details."
                  : "Your request is saved. I will confirm the time by phone before the call."}
              </p>
              <p className="mt-9 font-heading text-2xl italic">Jackie Chang</p>
            </div>
          </Reveal>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14"
          >
            <Reveal className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[0.58rem] uppercase tracking-[0.2em] text-foreground/55">First Name</span>
                  <input type="text" required value={form.first_name} onChange={update("first_name")} className="mt-2 w-full border-b border-foreground/25 bg-transparent pb-2 text-sm outline-none transition-colors focus:border-primary" />
                </label>
                <label className="block">
                  <span className="text-[0.58rem] uppercase tracking-[0.2em] text-foreground/55">Last Name</span>
                  <input type="text" required value={form.last_name} onChange={update("last_name")} className="mt-2 w-full border-b border-foreground/25 bg-transparent pb-2 text-sm outline-none transition-colors focus:border-primary" />
                </label>
                <label className="block">
                  <span className="text-[0.58rem] uppercase tracking-[0.2em] text-foreground/55">Phone Number</span>
                  <input type="tel" required value={form.phone} onChange={update("phone")} className="mt-2 w-full border-b border-foreground/25 bg-transparent pb-2 text-sm outline-none transition-colors focus:border-primary" />
                </label>
                <label className="block">
                  <span className="text-[0.58rem] uppercase tracking-[0.2em] text-foreground/55">Email</span>
                  <input type="email" required value={form.email} onChange={update("email")} className="mt-2 w-full border-b border-foreground/25 bg-transparent pb-2 text-sm outline-none transition-colors focus:border-primary" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[0.58rem] uppercase tracking-[0.2em] text-foreground/55">Services</span>
                  <select
                    value={form.service}
                    onChange={update("service")}
                    className="mt-2 w-full appearance-none border-b border-foreground/25 bg-transparent pb-2 text-sm outline-none transition-colors focus:border-primary"
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[0.58rem] uppercase tracking-[0.2em] text-foreground/55">Message</span>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Your timeline, your current home, and the neighborhoods you are considering."
                    className="mt-2 w-full resize-none border-b border-foreground/25 bg-transparent pb-2 text-sm leading-relaxed outline-none transition-colors placeholder:text-foreground/35 focus:border-primary"
                  />
                </label>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-6">
              <Scheduler value={slot} onChange={setSlot} />

              {error && (
                <p className="mt-4 border border-destructive/40 bg-destructive/5 px-4 py-3 text-xs leading-relaxed text-destructive">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={state === "saving"}
                className="group mt-5 inline-flex w-full items-center justify-center gap-2 border border-primary bg-primary px-7 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-foreground hover:border-foreground disabled:cursor-not-allowed disabled:opacity-60"
              >
                {state === "saving" ? "Scheduling…" : "Schedule Call"}
                <ArrowRight className="h-3.5 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
              </button>
              <p className="mt-4 text-center text-[0.6rem] uppercase tracking-[0.14em] text-foreground/45">
                {slot
                  ? `${slot.day.weekday}, ${slot.day.month} ${slot.day.day} · ${slot.start} – ${slot.end} ET`
                  : "Select a day and time above"}
              </p>
            </Reveal>
          </form>
        )}
      </div>
    </section>
  );
}