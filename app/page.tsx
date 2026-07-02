import Navbar from "@/components/Navbar";
import ProductMockup from "@/components/ProductMockup";
import WaitlistForm from "@/components/WaitlistForm";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";

/* ---------------- inline icon set (custom strokes, no icon lib) ---------------- */

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#A9C69B",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const Icons = {
  moon: (
    <svg {...iconProps}>
      <path d="M20 13.5A8.5 8.5 0 0 1 10.5 4 7 7 0 1 0 20 13.5Z" />
      <path d="M17 3v3M15.5 4.5h3" strokeWidth={1.4} />
    </svg>
  ),
  phoneLoop: (
    <svg {...iconProps}>
      <path d="M8 5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V5Z" />
      <path d="M4 9c-1.2 1.8-1.2 4.2 0 6M20 9c1.2 1.8 1.2 4.2 0 6" />
    </svg>
  ),
  receipt: (
    <svg {...iconProps}>
      <path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21V3Z" />
      <path d="M9.5 8h5M9.5 12h5" />
    </svg>
  ),
  triage: (
    <svg {...iconProps}>
      <path d="M12 3v5M12 8l-6 4v6M12 8l6 4v6" />
      <circle cx="12" cy="4.5" r="1.8" />
      <circle cx="6" cy="19" r="1.8" />
      <circle cx="18" cy="19" r="1.8" />
    </svg>
  ),
  threshold: (
    <svg {...iconProps}>
      <path d="M4 12h10M18 12h2" />
      <circle cx="16" cy="12" r="2.2" />
      <path d="M4 6h4M12 6h8" />
      <circle cx="10" cy="6" r="2.2" />
      <path d="M4 18h12M20 18h0" />
      <circle cx="18" cy="18" r="2.2" />
    </svg>
  ),
  wrench: (
    <svg {...iconProps}>
      <path d="M14.5 6.5a4 4 0 0 0-5.6 4.9L4 16.3a2 2 0 1 0 2.8 2.8l4.9-4.9a4 4 0 0 0 4.9-5.6l-2.6 2.6-2.1-2.1 2.6-2.6Z" />
    </svg>
  ),
  dashboard: (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
      <path d="M12.5 13h5M12.5 16.5h3" strokeWidth={1.4} />
    </svg>
  ),
  door: (
    <svg {...iconProps}>
      <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16" />
      <path d="M3 21h18" />
      <circle cx="14.5" cy="12" r="1" fill="#A9C69B" stroke="none" />
    </svg>
  ),
  cycle: (
    <svg {...iconProps}>
      <path d="M20 11a8 8 0 0 0-14.5-4M4 13a8 8 0 0 0 14.5 4" />
      <path d="M5.5 3v4h4M18.5 21v-4h-4" />
    </svg>
  ),
  keyHouse: (
    <svg {...iconProps}>
      <path d="M4 11 12 4l8 7" />
      <path d="M6.5 10v9h11v-9" />
      <circle cx="11" cy="14" r="1.6" />
      <path d="M12.3 15.3 15 18M14 17l1.2-1.2" strokeWidth={1.4} />
    </svg>
  ),
  briefcase: (
    <svg {...iconProps}>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  ),
  compass: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </svg>
  ),
};

/* ---------------- shared section header ---------------- */

function SectionHeader({
  eyebrow,
  title,
  copy,
  center = true,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl leading-[1.15] text-cream-50 md:text-[2.6rem]">
        {title}
      </h2>
      {copy && <p className="mt-5 text-[16px] leading-relaxed text-cream-500">{copy}</p>}
    </Reveal>
  );
}

/* ---------------- page ---------------- */

export default function Page() {
  return (
    <main id="top">
      <Navbar />

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden px-5 pb-24 pt-36 md:pt-44">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]"
          style={{
            background:
              "radial-gradient(700px 420px at 50% -80px, rgba(169,198,155,0.14), transparent 70%)",
          }}
        />
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-rise inline-flex items-center gap-2 rounded-full border border-ink-600 bg-ink-850/80 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-400 animate-pulseDot" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-cream-300">
              Now onboarding the founding waitlist
            </span>
          </div>

          <h1
            className="animate-rise mt-8 font-display text-[2.7rem] leading-[1.06] text-cream-50 md:text-[4.2rem]"
            style={{ animationDelay: "0.1s" }}
          >
            Stop being your own <span className="gradient-text">property manager.</span>
          </h1>

          <p
            className="animate-rise mx-auto mt-7 max-w-2xl text-[16.5px] leading-relaxed text-cream-500 md:text-[18px]"
            style={{ animationDelay: "0.22s" }}
          >
            KeyMates is an AI operations agent for self-managed landlords. It handles tenant
            requests, maintenance coordination, vendor scheduling, and follow-ups — so you only
            step in when a real decision is needed.
          </p>

          <div
            className="animate-rise mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
            style={{ animationDelay: "0.34s" }}
          >
            <a href="#waitlist" className="btn-primary w-full sm:w-auto">
              Join the Waitlist
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <a href="#how-it-works" className="btn-ghost w-full sm:w-auto">
              See How It Works
            </a>
          </div>
        </div>

        <ProductMockup />
      </section>

      {/* ============ PROBLEM ============ */}
      <section id="problem" className="scroll-mt-20 px-5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="The problem"
            title="Owning rentals should build wealth, not create another job."
            copy="Self-managing means constant interruptions: diagnosing issues, calling vendors, coordinating schedules, updating tenants, chasing invoices. Hiring it out means handing over 8–10% of rent — and many owners still end up involved anyway."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Icons.moon,
                title: "Late-night tenant texts",
                copy: "The water heater doesn't care that it's 11 PM on a Sunday. Every ping is your problem to diagnose, respond to, and follow up on — no matter what you were doing.",
              },
              {
                icon: Icons.phoneLoop,
                title: "Endless vendor coordination",
                copy: "Three calls to find a plumber. Two more to align their window with the tenant's schedule. Then reminders, follow-ups, and tracking down the invoice.",
              },
              {
                icon: Icons.receipt,
                title: "Expensive property managers",
                copy: "8–10% of monthly rent, every month, per property — cutting into already-thin margins. And you'll probably still get pulled into the big decisions.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 120}>
                <div className="card-surface card-glow h-full p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sage-700/50 bg-sage-900/30">
                    {card.icon}
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold text-cream-50">{card.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-cream-500">{card.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="hairline mx-auto max-w-5xl" />

      {/* ============ SOLUTION / HOW IT WORKS ============ */}
      <section id="how-it-works" className="scroll-mt-20 px-5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="How it works"
            title="KeyMates does the work. You stay in control."
            copy="When a tenant reports a problem, KeyMates evaluates the request, determines urgency, contacts the right vendor, coordinates with the tenant, logs everything — and only asks you for approval when it's needed."
          />

          {/* flow strip */}
          <Reveal delay={150}>
            <div className="mt-14 grid gap-3 md:grid-cols-5 md:gap-0">
              {[
                { n: "Tenant request", d: "Photos, videos, and details come straight in." },
                { n: "AI diagnosis", d: "Category, urgency, and estimated cost — in seconds." },
                { n: "Vendor scheduled", d: "The right pro, booked around the tenant." },
                { n: "Tenant updated", d: "Confirmations and reminders, handled." },
                { n: "Owner summary", d: "One clean record: work, photos, invoice." },
              ].map((step, i, arr) => (
                <div key={step.n} className="relative flex md:flex-col md:items-center md:text-center">
                  <div className="card-surface flex-1 p-5 md:mx-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage-400">
                      Step {i + 1}
                    </span>
                    <p className="mt-2 text-[14.5px] font-semibold text-cream-50">{step.n}</p>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-cream-500">{step.d}</p>
                  </div>
                  {i < arr.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-sage-600 md:block"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <path d="M3 8h9M8.5 4l4 4-4 4" />
                      </svg>
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          {/* value proposition */}
          <Reveal delay={250}>
            <div className="relative mx-auto mt-20 max-w-3xl overflow-hidden rounded-3xl border border-sage-700/40 px-8 py-14 text-center md:px-14">
              <div
                aria-hidden
                className="absolute inset-0 -z-10"
                style={{
                  background:
                    "radial-gradient(70% 120% at 50% 0%, rgba(169,198,155,0.13), rgba(14,18,14,0.6) 70%)",
                }}
              />
              <p className="font-display text-2xl leading-snug text-cream-50 md:text-[2rem]">
                Every other tool helps landlords <em className="text-cream-300">organize</em> the
                work. KeyMates helps <span className="text-sage-300">do</span> the work.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="hairline mx-auto max-w-5xl" />

      {/* ============ FEATURES ============ */}
      <section id="features" className="scroll-mt-20 px-5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="What's inside"
            title="An operations layer for your entire portfolio."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Icons.triage,
                title: "AI Maintenance Dispatch",
                copy: "Tenants submit requests with photos or videos. KeyMates triages urgency, category, and estimated cost, then coordinates next steps.",
              },
              {
                icon: Icons.threshold,
                title: "Pre-Approval Thresholds",
                copy: "Set rules like \u201cauto-approve repairs under $500.\u201d KeyMates handles the small stuff and escalates the bigger decisions to you.",
              },
              {
                icon: Icons.wrench,
                title: "Contractor Coordination",
                copy: "KeyMates contacts vendors, schedules appointments, follows up, and keeps the tenant informed the whole way through.",
              },
              {
                icon: Icons.dashboard,
                title: "Real-Time Owner Dashboard",
                copy: "Rent status, maintenance history, tenant communication logs, invoices, and property updates — all in one place.",
              },
              {
                icon: Icons.door,
                title: "Tenant Portal",
                copy: "Tenants submit maintenance requests, receive updates, and eventually pay rent through the platform.",
              },
              {
                icon: Icons.cycle,
                title: "Lease Lifecycle Automation",
                copy: "On the roadmap: renewal reminders, AI-suggested rent pricing, e-signatures, vacancy workflows, and listing syndication.",
                badge: "Coming later",
              },
            ].map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 110}>
                <div className="card-surface card-glow relative h-full p-7">
                  {"badge" in f && f.badge && (
                    <span className="absolute right-5 top-5 rounded-full border border-ink-600 bg-ink-900 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-cream-500">
                      {f.badge}
                    </span>
                  )}
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sage-700/50 bg-sage-900/30">
                    {f.icon}
                  </span>
                  <h3 className="mt-5 text-[16.5px] font-semibold text-cream-50">{f.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-cream-500">{f.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="hairline mx-auto max-w-5xl" />

      {/* ============ SAVINGS ============ */}
      <section id="savings" className="scroll-mt-20 px-5 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <SectionHeader
            center={false}
            eyebrow="The math"
            title="Property management fees add up fast."
            copy="On a $2,500/month rental, a 10% property management fee costs $250/month — $3,000/year per property. KeyMates is being built to give owners an affordable alternative without forcing them to do everything themselves."
          />

          <Reveal delay={150}>
            <div className="space-y-4">
              {/* Traditional PM */}
              <div className="card-surface p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[15px] font-semibold text-cream-100">Traditional property manager</p>
                  <p className="font-mono text-[13px] text-amber-soft">8–10% of rent</p>
                </div>
                <div className="mt-3.5 h-2 overflow-hidden rounded-full bg-ink-700">
                  <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-amber-soft/70 to-amber-soft" />
                </div>
                <p className="mt-2.5 text-[12.5px] text-cream-600">
                  ≈ $3,000/year per property on a $2,500/mo rental — and you may still get pulled in.
                </p>
              </div>

              {/* DIY */}
              <div className="card-surface p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[15px] font-semibold text-cream-100">DIY landlord</p>
                  <p className="font-mono text-[13px] text-cream-300">High time cost</p>
                </div>
                <div className="mt-3.5 h-2 overflow-hidden rounded-full bg-ink-700">
                  <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-cream-600/60 to-cream-500" />
                </div>
                <p className="mt-2.5 text-[12.5px] text-cream-600">
                  $0 in fees — paid for in nights, weekends, and being permanently on call.
                </p>
              </div>

              {/* KeyMates */}
              <div className="rounded-2xl border border-sage-500/50 bg-sage-900/20 p-6 shadow-glow-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[15px] font-semibold text-cream-50">KeyMates</p>
                  <p className="font-mono text-[13px] text-sage-300">Affordable AI operations layer</p>
                </div>
                <div className="mt-3.5 h-2 overflow-hidden rounded-full bg-ink-700">
                  <div className="h-full w-[26%] rounded-full bg-gradient-to-r from-sage-600 to-sage-400" />
                </div>
                <p className="mt-2.5 text-[12.5px] text-cream-500">
                  The grunt work handled, the control kept — at a fraction of a manager&apos;s fee.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="hairline mx-auto max-w-5xl" />

      {/* ============ TARGET CUSTOMER ============ */}
      <section className="px-5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Who it's for"
            title="Built for self-managed landlords with 2–20 units."
            copy="Our first customers are owners with 3–10 units who want to grow their portfolio — but are tired of the operational headaches that come with every new door."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Icons.compass,
                title: "Intentional small investors",
                copy: "You bought rentals on purpose and run them like a business. You want leverage, not another layer of fees between you and your properties.",
              },
              {
                icon: Icons.keyHouse,
                title: "Accidental landlords",
                copy: "You inherited a house or kept the old one when you moved. You never signed up for vendor phone tag — and you shouldn't have to learn it.",
              },
              {
                icon: Icons.briefcase,
                title: "Lifestyle landlords",
                copy: "Rentals are your side income, not your identity. You want the cash flow without the second job attached to it.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 120}>
                <div className="card-surface card-glow h-full p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sage-700/50 bg-sage-900/30">
                    {card.icon}
                  </span>
                  <h3 className="mt-5 text-[16.5px] font-semibold text-cream-50">{card.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-cream-500">{card.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WAITLIST ============ */}
      <section id="waitlist" className="relative scroll-mt-20 overflow-hidden px-5 py-24 md:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full"
          style={{
            background:
              "radial-gradient(600px 400px at 50% 30%, rgba(169,198,155,0.10), transparent 70%)",
          }}
        />
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Early access"
            title="Join the KeyMates waitlist."
            copy="We're building with landlords first. Join the waitlist and help shape the product before launch."
          />
          <Reveal delay={150} className="mt-12">
            <WaitlistForm />
          </Reveal>
        </div>
      </section>

      <div className="hairline mx-auto max-w-5xl" />

      {/* ============ FAQ ============ */}
      <section id="faq" className="scroll-mt-20 px-5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeader eyebrow="Questions" title="Frequently asked questions" />
          <Reveal delay={120} className="mt-12">
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="px-5 pb-28">
        <Reveal>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-sage-700/40 px-8 py-16 text-center md:py-20">
            <div
              aria-hidden
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(75% 130% at 50% 0%, rgba(169,198,155,0.16), rgba(10,13,10,0.4) 75%)",
              }}
            />
            <h2 className="font-display text-3xl leading-tight text-cream-50 md:text-[2.6rem]">
              Get your nights and weekends back.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-cream-500">
              Founding waitlist members get early access, early pricing, and a direct line to the
              team building it.
            </p>
            <a href="#waitlist" className="btn-primary mt-8">
              Join the Waitlist
            </a>
          </div>
        </Reveal>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-ink-700/70 px-5 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-display text-lg font-semibold text-cream-50">KeyMates</p>
            <p className="mt-1 text-[13px] text-cream-600">
              AI property operations for self-managed landlords.
            </p>
          </div>
          <div className="flex items-center gap-7 text-[13px] text-cream-500">
            <a href="#" className="transition hover:text-cream-100">Privacy Policy</a>
            <a href="#" className="transition hover:text-cream-100">Terms</a>
            <a href="mailto:hello@keymates.com" className="transition hover:text-cream-100">Contact</a>
          </div>
          <p className="font-mono text-[11px] text-cream-600">© 2026 KeyMates</p>
        </div>
      </footer>
    </main>
  );
}
