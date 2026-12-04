"use client";

import { useState, type FormEvent } from "react";

const CITIES = [
  "Delhi NCR",
  "Mumbai",
  "Bengaluru",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Kolkata",
  "Other",
] as const;

type Submission = { name: string; contact: string; city: string; submittedAt: string };
type Errors = Partial<Record<"name" | "contact" | "city", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(\+?91)?[6-9]\d{9}$/;

function validate(name: string, contact: string, city: string): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = "What should we call you?";
  const c = contact.trim();
  const digits = c.replace(/[\s-]/g, "");
  if (!c) errors.contact = "Add a phone number or email so we can ping you.";
  else if (!EMAIL_RE.test(c) && !PHONE_RE.test(digits))
    errors.contact = "That doesn't look like a 10-digit mobile number or an email.";
  if (!city) errors.city = "Pick your city (or Other).";
  return errors;
}

export function Waitlist() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [city, setCity] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  // Local-only store until the backend exists.
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [done, setDone] = useState<Submission | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(name, contact, city);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = (["name", "contact", "city"] as const).find((k) => errs[k]);
      if (first) document.getElementById(`wl-${first}`)?.focus();
      return;
    }
    const entry: Submission = {
      name: name.trim(),
      contact: contact.trim(),
      city,
      submittedAt: new Date().toISOString(),
    };

    // TODO(api): send `entry` to the waitlist API here, e.g.
    //   await fetch("/api/waitlist", { method: "POST", body: JSON.stringify(entry) });
    // and handle errors. For now submissions only live in local state.
    setSubmissions((s) => [...s, entry]);
    setDone(entry);
  }

  function reset() {
    setName("");
    setContact("");
    setCity("");
    setErrors({});
    setDone(null);
  }

  const firstName = done?.name.split(" ")[0];

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-title"
      className="border-t-[3px] border-navy bg-tangerine py-16 sm:py-24"
    >
      <div className="wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="label-caps text-xs">The waitlist</p>
          <h2 id="waitlist-title" className="mt-3 font-display text-[2.5rem] leading-[1.05] sm:text-6xl">
            Get first dibs.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">
            Join the list for launch drops, first tastes, and early access to the Yumzo tracker.
            No spam. Just snacks.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="tag tag-navy">First tastes</span>
            <span className="tag">Early tracker access</span>
            <span className="tag">Launch drops</span>
          </div>
        </div>

        <div className="yz-card bg-cream p-6 sm:p-8" aria-live="polite">
          {done ? (
            <div className="text-center">
              <p className="callout -rotate-3 text-xl">Fresh outta the waitlist</p>
              <p
                ref={(el) => {
                  if (el) {
                    el.focus({ preventScroll: true });
                    el.scrollIntoView({ block: "center" });
                  }
                }}
                tabIndex={-1}
                className="mt-6 font-display outline-none text-[2.2rem] leading-[1.08] sm:text-4xl">
                You&apos;re in, {firstName}!
              </p>
              <p className="mt-4 text-lg leading-relaxed">
                Your spot in the {done.city} queue is locked. We&apos;ll ping you before the first
                bowl leaves the kitchen. Go stretch or something.
              </p>
              <button type="button" onClick={reset} className="btn btn-cobalt mt-7">
                Add someone else
              </button>
              <p className="sr-only">{submissions.length} sign-ups on this device.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="wl-name" className="label-caps block text-xs">
                  Name
                </label>
                <input
                  id="wl-name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "wl-name-err" : undefined}
                  className="field mt-2"
                />
                {errors.name && (
                  <p id="wl-name-err" className="mt-1.5 text-sm font-semibold text-[#8a1c14]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="wl-contact" className="label-caps block text-xs">
                  Phone or email
                </label>
                <input
                  id="wl-contact"
                  name="contact"
                  autoComplete="on"
                  placeholder="98765 43210 or you@email.com"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  aria-invalid={!!errors.contact}
                  aria-describedby={errors.contact ? "wl-contact-err" : undefined}
                  className="field mt-2"
                />
                {errors.contact && (
                  <p id="wl-contact-err" className="mt-1.5 text-sm font-semibold text-[#8a1c14]">
                    {errors.contact}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="wl-city" className="label-caps block text-xs">
                  City
                </label>
                <select
                  id="wl-city"
                  name="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  aria-invalid={!!errors.city}
                  aria-describedby={errors.city ? "wl-city-err" : undefined}
                  className="field mt-2"
                >
                  <option value="" disabled>
                    Choose your city
                  </option>
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.city && (
                  <p id="wl-city-err" className="mt-1.5 text-sm font-semibold text-[#8a1c14]">
                    {errors.city}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-cobalt w-full">
                Join the waitlist
              </button>
              {/* PLACEHOLDER: link to the real privacy policy. */}
              <p className="text-sm">
                We&apos;ll only use this to tell you about Yumzo. See our{" "}
                <a href="#privacy" className="font-semibold underline underline-offset-2">
                  privacy policy
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
