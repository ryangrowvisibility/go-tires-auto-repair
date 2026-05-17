"use client";

import { useEffect, useState } from "react";

/* ---------- data ---------- */

const PHONE_DISPLAY = "(916) 455-9434";
const PHONE_HREF = "tel:+19164559434";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Since 1994", href: "#heritage" },
  { label: "How It Works", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#contact" },
];

const SERVICES = [
  {
    no: "01",
    title: "Tire Sales & Installation",
    body: "New and quality used tires for cars, trucks, SUVs and vans. We help you pick the right tire for how you actually drive, then mount and balance it — fair prices, no pressure, no upsell.",
  },
  {
    no: "02",
    title: "Wheel Alignment",
    body: "Pulling to one side or wearing tires unevenly? A proper alignment protects the tires you just paid for and keeps the car tracking straight down Stockton Blvd and the freeway alike.",
  },
  {
    no: "03",
    title: "Brake Service",
    body: "Pads, rotors and the everyday brake work a car needs to stop the way it should. We check what is actually worn, show you, and replace only what the inspection calls for.",
  },
  {
    no: "04",
    title: "Flat Repair",
    body: "Fast, cheap, done. A nail or a slow leak gets patched and back on the car quickly — the kind of quick flat-repair turnaround the neighborhood has counted on for three decades.",
  },
  {
    no: "05",
    title: "General Auto Repair",
    body: "Beyond tires, Go-Tires handles the general repair work that keeps an older car reliable. Honest diagnosis first, then a straight price before anything gets done.",
  },
  {
    no: "06",
    title: "Oil Changes & Maintenance",
    body: "Routine oil changes and upkeep that catch small problems before they become expensive ones. In and out without the wait or the runaround of a bigger shop.",
  },
];

const PROCESS = [
  {
    no: "1",
    title: "Drive in or call ahead",
    body: "Stop by the shop on Stockton Blvd or call first. Tell us what the car is doing — a noise, a flat, a wobble, or just time for tires.",
  },
  {
    no: "2",
    title: "An honest look",
    body: "We check the car and tell you what we find. If a tire can be patched instead of replaced, that is what we will say.",
  },
  {
    no: "3",
    title: "A straight price",
    body: "You hear the price before the work starts — the competitive, upfront pricing reviewers mention again and again. No surprise on the final bill.",
  },
  {
    no: "4",
    title: "Fast, fair work",
    body: "The job gets done quickly and correctly. Thirty-one years on the same corner means we do not waste a customer's time.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Not the prettiest shop, but I trust them with my car. Prices are competitive compared to other shops in the area — and that is what keeps me coming back.",
    context: "On general auto repair",
    place: "Stockton Blvd regular",
  },
  {
    quote:
      "Fast and good service for a flat tire repair. Cheap prices — you simply cannot beat it anywhere else in South Sac.",
    context: "On a flat repair",
    place: "South Sacramento",
  },
  {
    quote:
      "The owner is courteous, the pricing is fair, and they are upfront about every service. No games, just honest work.",
    context: "On a tire purchase",
    place: "Fruitridge corridor",
  },
  {
    quote:
      "I have been bringing my cars here for years. A shop that has been around since the nineties for a reason — they earn the trust.",
    context: "A long-time customer",
    place: "Florin corridor",
  },
];

const FAQS = [
  {
    q: "How long has Go-Tires been in business?",
    a: "Since 1994 — more than 31 years on Stockton Blvd in South Sacramento. The shop has been family-owned and operated that entire time, which is a big part of why the neighborhood trusts it.",
  },
  {
    q: "Who owns and runs the shop?",
    a: "Go-Tires Auto Repair is run by the same family operators, Don Van Dam and Thanh Phan, who also operate the sister location, Go Tires Auto Repair 2, on Fruitridge Rd.",
  },
  {
    q: "Do you only do tires, or full auto repair too?",
    a: "Both. Tires, installation, alignment and flat repair are the core, but Go-Tires also handles brake service, oil changes and general auto repair — a real one-stop shop for keeping a car running.",
  },
  {
    q: "What are your hours?",
    a: "The shop is open Monday through Saturday, 9:00 AM to 5:00 PM, and closed on Sunday. Calling ahead is always welcome so we can have you in and out quickly.",
  },
  {
    q: "Where are you located?",
    a: "Go-Tires Auto Repair is at 4007 Stockton Blvd, Sacramento, CA 95820 — in the Stockton Blvd, Fruitridge and Florin corridor of South Sacramento.",
  },
  {
    q: "Will you give me a price before doing the work?",
    a: "Always. Reviewers consistently describe the shop as upfront and fair on pricing. You will hear what the work costs before it begins — no surprises when you come to pick up the car.",
  },
];

/* ---------- reveal hook ---------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".gt-reveal");
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- parts ---------- */

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex gap-[3px] ${className}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-[1em] w-[1em] fill-current">
          <path d="M10 1.8l2.46 5.22 5.74.6-4.3 3.86 1.2 5.64L10 14.86l-5.1 2.84 1.2-5.64-4.3-3.86 5.74-.6z" />
        </svg>
      ))}
    </span>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-bone-3 bg-bone px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-copper-deep">
      <span className="h-1.5 w-1.5 rounded-full bg-copper" />
      {children}
    </span>
  );
}

function ArrowCta({
  href,
  children,
  variant = "forest",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "forest" | "copper";
}) {
  const base =
    variant === "forest"
      ? "bg-forest text-bone hover:bg-forest-deep"
      : "bg-copper text-bone hover:bg-copper-deep";
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full py-3 pl-6 pr-2.5 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${base}`}
    >
      <span className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.06em]">
        {children}
      </span>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bone/15 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-[1px]">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-none stroke-bone"
          strokeWidth="2.2"
        >
          <path
            d="M5 12h14M13 6l6 6-6 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </a>
  );
}

/* ---------- header ---------- */

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full border border-bone-3 bg-bone/90 py-2.5 pl-6 pr-2.5 backdrop-blur-xl">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-[1.3rem] font-bold tracking-tight text-forest">
            Go-Tires
          </span>
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-ink-soft sm:inline">
            Est. 1994
          </span>
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-forest"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={PHONE_HREF}
          className="hidden rounded-full bg-forest px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-bone transition-colors hover:bg-forest-deep md:inline-block"
        >
          Call now
        </a>
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full bg-forest md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span
            className={`block h-[2px] w-4 bg-bone transition-transform duration-300 ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-4 bg-bone transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-4 bg-bone transition-transform duration-300 ${
              open ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>
      {open && (
        <nav className="mx-auto mt-2 max-w-5xl rounded-3xl border border-bone-3 bg-bone p-4 md:hidden">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-bone-3 py-3 font-mono text-[12px] uppercase tracking-[0.12em] text-ink last:border-b-0"
            >
              {n.label}
            </a>
          ))}
          <a
            href={PHONE_HREF}
            className="mt-3 block rounded-full bg-forest px-5 py-3 text-center font-mono text-[12px] font-semibold uppercase tracking-[0.07em] text-bone"
          >
            Call {PHONE_DISPLAY}
          </a>
        </nav>
      )}
    </header>
  );
}

/* ---------- hero ---------- */

function Hero() {
  return (
    <section id="top" className="px-4 pb-16 pt-14 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="gt-reveal">
          <Pill>South Sacramento · Stockton Blvd</Pill>
        </div>
        <h1 className="gt-reveal mt-7 max-w-4xl font-display text-[clamp(2.7rem,7.6vw,6rem)] font-bold leading-[0.98] tracking-[-0.02em] text-ink">
          The family tire shop the neighborhood has{" "}
          <span className="text-forest">trusted since 1994.</span>
        </h1>
        <p className="gt-reveal mt-7 max-w-xl text-[17px] leading-relaxed text-ink-soft">
          Go-Tires Auto Repair has held the same corner of Stockton Blvd for 31
          years. No frills, no runaround — just fair prices, fast service, and
          a shop South Sacramento keeps coming back to.
        </p>
        <div className="gt-reveal mt-9 flex flex-wrap items-center gap-4">
          <ArrowCta href={PHONE_HREF}>Call {PHONE_DISPLAY}</ArrowCta>
          <a
            href="#services"
            className="font-mono text-[12px] uppercase tracking-[0.13em] text-forest underline decoration-copper decoration-2 underline-offset-[7px] transition-colors hover:text-copper-deep"
          >
            See our services
          </a>
        </div>

        <div className="gt-reveal mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { big: "5.0", small: "stars · 70 reviews", stars: true },
            { big: "31", small: "years on Stockton Blvd" },
            { big: "1994", small: "family-owned since" },
            { big: "2", small: "South Sac locations" },
          ].map((s, i) => (
            <div
              key={s.small}
              className="rounded-[1.6rem] border border-bone-3 bg-bone-2 p-1.5"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex h-full flex-col rounded-[calc(1.6rem-0.375rem)] bg-bone p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[2.6rem] font-bold leading-none text-forest">
                    {s.big}
                  </span>
                  {s.stars && <Stars className="text-copper text-[13px]" />}
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.13em] text-ink-soft">
                  {s.small}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- rating strip ---------- */

function RatingStrip() {
  return (
    <section className="bg-forest text-bone">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5">
        <div className="flex items-center gap-3">
          <Stars className="text-copper text-lg" />
          <span className="font-display text-lg font-bold">5.0 out of 5</span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-bone/65">
            across 70 reviews
          </span>
        </div>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-bone/65">
          Fair prices · fast service · honest work
        </p>
      </div>
    </section>
  );
}

/* ---------- services ---------- */

function Services() {
  return (
    <section id="services" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="gt-reveal max-w-2xl">
          <Pill>What we do</Pill>
          <h2 className="mt-6 font-display text-[clamp(2.1rem,5vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
            Tires and the rest of what your car needs.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink-soft">
            A real one-stop shop — diagnosed honestly, priced upfront, and
            turned around fast.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article
              key={s.no}
              className="gt-reveal rounded-[1.9rem] border border-bone-3 bg-bone-2 p-1.5"
              style={{ animationDelay: `${(i % 3) * 80}ms` }}
            >
              <div className="flex h-full flex-col rounded-[calc(1.9rem-0.375rem)] bg-bone p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest font-mono text-[12px] font-semibold text-bone">
                    {s.no}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-copper" />
                </div>
                <h3 className="mt-5 font-display text-[1.55rem] font-bold leading-tight tracking-tight text-forest">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-ink-soft">
                  {s.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- heritage / year-span ---------- */

function Heritage() {
  return (
    <section id="heritage" className="px-4">
      <div className="mx-auto max-w-6xl rounded-[2.4rem] bg-forest p-1.5">
        <div className="rounded-[calc(2.4rem-0.375rem)] bg-forest-deep px-6 py-20 sm:px-12 sm:py-28">
          <div className="gt-reveal">
            <span className="inline-flex items-center gap-2 rounded-full border border-bone/20 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-copper">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              Three decades, one corner
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-2 text-bone">
            <span className="font-display text-[clamp(3rem,12vw,8.5rem)] font-bold leading-none">
              1994
            </span>
            <span className="mb-3 font-mono text-[clamp(1.4rem,3.5vw,2.4rem)] text-copper">
              ——→
            </span>
            <span className="font-display text-[clamp(3rem,12vw,8.5rem)] font-bold leading-none">
              2025
            </span>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
            <div className="gt-reveal space-y-5 text-[16.5px] leading-relaxed text-bone/85">
              <p>
                In 1994, Go-Tires Auto Repair opened on Stockton Blvd. Thirty-one
                years later it is still here, still family-owned, and still run
                by the same operators — Don Van Dam and Thanh Phan.
              </p>
              <p>
                Customers are honest about what the shop is and is not. As one
                review puts it: not the prettiest shop, but the one they trust
                with their car. That is the whole reputation in a sentence — a
                no-frills place that does fair, fast, honest work and charges a
                price you can actually afford. In a corridor where shops come
                and go, three decades on the same corner is its own kind of
                guarantee.
              </p>
              <p>
                The family also runs a sister location, Go Tires Auto Repair 2,
                on Fruitridge Rd — the same people, the same standards, two
                doors for South Sacramento to count on. Tires, alignment,
                brakes, flat repair, oil changes and general auto work: whatever
                the car needs, the answer has been on Stockton Blvd since 1994.
              </p>
            </div>
            <ul className="gt-reveal flex flex-col gap-3 self-start">
              {[
                ["Same family since 1994", "31 years, no ownership churn"],
                ["Two South Sac locations", "Stockton Blvd + Fruitridge Rd"],
                ["Upfront on price", "You hear the cost before the work"],
                ["5.0 stars · 70 reviews", "A perfect rating, earned slowly"],
              ].map(([t, d]) => (
                <li
                  key={t}
                  className="rounded-2xl bg-forest p-5"
                >
                  <div className="font-display text-[1.15rem] font-bold text-bone">
                    {t}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-copper">
                    {d}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- process ---------- */

function Process() {
  return (
    <section id="process" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="gt-reveal max-w-2xl">
          <Pill>How a visit works</Pill>
          <h2 className="mt-6 font-display text-[clamp(2.1rem,5vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
            Four steps, no runaround.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <div
              key={p.no}
              className="gt-reveal rounded-[1.7rem] border border-bone-3 bg-bone-2 p-1.5"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex h-full flex-col rounded-[calc(1.7rem-0.375rem)] bg-bone p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]">
                <span className="font-display text-[3rem] font-bold leading-none text-copper">
                  {p.no}
                </span>
                <h3 className="mt-3 font-display text-[1.3rem] font-bold leading-tight tracking-tight text-forest">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-ink-soft">
                  {p.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- testimonials ---------- */

function Testimonials() {
  return (
    <section id="reviews" className="px-4 pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl">
        <div className="gt-reveal flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <Pill>From the neighborhood</Pill>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,5vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
              What South Sacramento says.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Stars className="text-copper text-lg" />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
              5.0 / 70 reviews
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={i}
              className="gt-reveal rounded-[1.9rem] border border-bone-3 bg-bone-2 p-1.5"
              style={{ animationDelay: `${(i % 2) * 90}ms` }}
            >
              <div className="flex h-full flex-col rounded-[calc(1.9rem-0.375rem)] bg-bone p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)] sm:p-8">
                <Stars className="text-copper" />
                <blockquote className="mt-5 flex-1 font-display text-[1.35rem] font-medium leading-snug tracking-tight text-ink sm:text-[1.5rem]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-bone-3 pt-4 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-soft">
                  {t.context}
                  <span className="text-copper-deep"> · {t.place}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
        <p className="gt-reveal mt-6 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-soft">
          Reviews paraphrased from public Google review themes.
        </p>
      </div>
    </section>
  );
}

/* ---------- faq ---------- */

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="px-4 pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="gt-reveal">
            <Pill>Good to know</Pill>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
              Questions before you drive in.
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-soft">
              Straight answers — the same way you would get them at the counter.
            </p>
          </div>

          <div className="gt-reveal flex flex-col gap-3">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-bone-3 bg-bone-2"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-[1.15rem] font-bold leading-snug tracking-tight text-ink sm:text-[1.3rem]">
                      {f.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isOpen ? "bg-copper" : "bg-forest"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 fill-none stroke-bone transition-transform duration-300"
                        strokeWidth="2.4"
                        style={{
                          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                        }}
                      >
                        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl px-6 pb-6 text-[14.5px] leading-relaxed text-ink-soft">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */

function Contact() {
  return (
    <section id="contact" className="px-4 pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl">
        <div className="gt-reveal max-w-2xl">
          <Pill>Find the shop</Pill>
          <h2 className="mt-6 font-display text-[clamp(2.2rem,5.6vw,4rem)] font-bold leading-[1] tracking-[-0.02em] text-ink">
            Drive in on Stockton Blvd.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="gt-reveal rounded-[2rem] bg-forest p-1.5">
            <div className="rounded-[calc(2rem-0.375rem)] bg-forest-deep p-8 text-bone sm:p-10">
              <a href={PHONE_HREF} className="group block">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-copper">
                  Call the shop
                </span>
                <span className="mt-2 block font-display text-[clamp(2rem,5.4vw,3.3rem)] font-bold leading-none tracking-tight transition-colors group-hover:text-copper">
                  {PHONE_DISPLAY}
                </span>
              </a>
              <dl className="mt-8 space-y-4 text-[14.5px]">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-copper">
                    Address
                  </dt>
                  <dd className="mt-1 text-bone/90">
                    4007 Stockton Blvd, Sacramento, CA 95820
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-copper">
                    Hours
                  </dt>
                  <dd className="mt-1 text-bone/90">
                    Monday – Saturday, 9:00 AM – 5:00 PM · Closed Sunday
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-copper">
                    Sister location
                  </dt>
                  <dd className="mt-1 text-bone/90">
                    Go Tires Auto Repair 2 — 4320 Fruitridge Rd
                  </dd>
                </div>
              </dl>
              <div className="mt-8">
                <ArrowCta href={PHONE_HREF} variant="copper">
                  Call now
                </ArrowCta>
              </div>
            </div>
          </div>

          <div className="gt-reveal overflow-hidden rounded-[2rem] border border-bone-3 bg-bone-2 p-1.5">
            <iframe
              title="Go-Tires Auto Repair location map"
              src="https://maps.google.com/maps?q=4007%20Stockton%20Blvd%2C%20Sacramento%2C%20CA%2095820&output=embed"
              className="h-full min-h-[340px] w-full rounded-[calc(2rem-0.375rem)]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- footer ---------- */

function Footer() {
  return (
    <footer className="bg-forest text-bone">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="font-display text-[2rem] font-bold tracking-tight">
              Go-Tires Auto Repair
            </div>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-bone/70">
              A 31-year family-owned tire and auto repair shop on Stockton Blvd,
              South Sacramento. Fair prices, fast service, honest work since
              1994.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-7 gap-y-2">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="font-mono text-[10.5px] uppercase tracking-[0.13em] text-bone/60 transition-colors hover:text-copper"
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-bone/15 pt-6 font-mono text-[10.5px] uppercase tracking-[0.1em] text-bone/55 sm:flex-row sm:items-center sm:justify-between">
          <span>{PHONE_DISPLAY} · 4007 Stockton Blvd, Sacramento, CA 95820</span>
          <span>© 2026 Go-Tires Auto Repair</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- page ---------- */

export default function Page() {
  useReveal();
  return (
    <main>
      <Header />
      <Hero />
      <RatingStrip />
      <Services />
      <Heritage />
      <Process />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
