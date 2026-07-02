/* Signature element: a dual-pane product mockup rendered in code.
   Left — tenant chat thread with AI triage.
   Right — owner dashboard showing the dispatch timeline and approval threshold. */

function Dot({ className = "" }: { className?: string }) {
  return <span className={`inline-block h-1.5 w-1.5 rounded-full ${className}`} />;
}

function StepRow({
  state,
  time,
  label,
  detail,
  delay,
}: {
  state: "done" | "active" | "next";
  time: string;
  label: string;
  detail: string;
  delay: string;
}) {
  return (
    <div
      className="relative flex gap-3 pb-5 pl-1 last:pb-0 animate-rise"
      style={{ animationDelay: delay }}
    >
      <div className="flex flex-col items-center">
        {state === "done" && (
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage-700/60 ring-1 ring-sage-500/50">
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="#C0D6B4" strokeWidth="2" strokeLinecap="round">
              <path d="M1.5 5.5 L4 8 L8.5 2" />
            </svg>
          </span>
        )}
        {state === "active" && (
          <span className="flex h-5 w-5 items-center justify-center rounded-full ring-1 ring-sage-400/70 bg-ink-800">
            <Dot className="bg-sage-400 animate-pulseDot" />
          </span>
        )}
        {state === "next" && (
          <span className="flex h-5 w-5 items-center justify-center rounded-full ring-1 ring-ink-600 bg-ink-900">
            <Dot className="bg-ink-600" />
          </span>
        )}
        <span className="mt-1 w-px flex-1 bg-ink-600/70 last:hidden" />
      </div>
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <p className={`text-[12.5px] font-semibold ${state === "next" ? "text-cream-600" : "text-cream-100"}`}>
            {label}
          </p>
          <span className="font-mono text-[10px] text-cream-600">{time}</span>
        </div>
        <p className="mt-0.5 text-[11.5px] leading-relaxed text-cream-500">{detail}</p>
      </div>
    </div>
  );
}

export default function ProductMockup() {
  return (
    <div className="relative mx-auto mt-16 max-w-5xl px-2 md:mt-20">
      {/* ambient glow behind the mockup */}
      <div
        aria-hidden
        className="absolute -inset-x-8 -top-10 bottom-0 -z-10 rounded-[40px] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 30%, rgba(169,198,155,0.16), transparent 70%)",
        }}
      />
      <div className="grid gap-4 md:grid-cols-[1fr_1.15fr] md:gap-5">
        {/* ------- LEFT: tenant thread + AI triage ------- */}
        <div className="card-surface overflow-hidden shadow-glow-sm">
          <div className="flex items-center justify-between border-b border-ink-700/70 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink-700 font-mono text-[10px] text-cream-300">
                MB
              </span>
              <div>
                <p className="text-[12px] font-semibold text-cream-100">Maya B. — Unit 2, Fremont Ave</p>
                <p className="font-mono text-[9.5px] uppercase tracking-widest text-cream-600">Tenant thread</p>
              </div>
            </div>
            <span className="rounded-full border border-sage-700/60 bg-sage-900/40 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-wider text-sage-300">
              Handled by KeyMates
            </span>
          </div>

          <div className="space-y-3 px-4 py-4">
            <div className="max-w-[85%] animate-rise rounded-2xl rounded-tl-sm bg-ink-700/80 px-3.5 py-2.5" style={{ animationDelay: "0.1s" }}>
              <p className="text-[12.5px] leading-relaxed text-cream-100">
                Hey — the kitchen sink is leaking under the cabinet. There&apos;s water pooling. Sending a photo.
              </p>
              <div className="mt-2 flex h-16 w-24 items-center justify-center rounded-lg border border-ink-600 bg-ink-900">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7E857A" strokeWidth="1.5">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <circle cx="9" cy="10" r="1.6" />
                  <path d="M21 16 l-5-5 -6 6 -3-3 -4 4" />
                </svg>
              </div>
              <p className="mt-1.5 font-mono text-[9.5px] text-cream-600">9:42 PM</p>
            </div>

            <div className="ml-auto max-w-[88%] animate-rise rounded-2xl rounded-tr-sm border border-sage-700/50 bg-sage-900/30 px-3.5 py-2.5" style={{ animationDelay: "0.45s" }}>
              <p className="mb-1 font-mono text-[9.5px] uppercase tracking-widest text-sage-400">KeyMates · AI triage</p>
              <p className="text-[12.5px] leading-relaxed text-cream-100">
                Thanks Maya — that looks like a supply-line leak. I&apos;m marking this <span className="font-semibold text-sage-300">urgent</span> and contacting a plumber now. Shut the valve under the sink if you can reach it safely.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <span className="rounded-md border border-ink-600 bg-ink-900 px-2 py-0.5 font-mono text-[9.5px] text-cream-500">Category: Plumbing</span>
                <span className="rounded-md border border-ink-600 bg-ink-900 px-2 py-0.5 font-mono text-[9.5px] text-cream-500">Urgency: High</span>
                <span className="rounded-md border border-ink-600 bg-ink-900 px-2 py-0.5 font-mono text-[9.5px] text-amber-soft">Est. $180–260</span>
              </div>
              <p className="mt-1.5 text-right font-mono text-[9.5px] text-cream-600">9:43 PM</p>
            </div>

            <div className="ml-auto max-w-[88%] animate-rise rounded-2xl rounded-tr-sm border border-sage-700/50 bg-sage-900/30 px-3.5 py-2.5" style={{ animationDelay: "0.8s" }}>
              <p className="text-[12.5px] leading-relaxed text-cream-100">
                Update: Rios Plumbing confirmed for tomorrow, 8–10 AM. I&apos;ll send a reminder in the morning.
              </p>
              <p className="mt-1.5 text-right font-mono text-[9.5px] text-cream-600">9:51 PM</p>
            </div>
          </div>
        </div>

        {/* ------- RIGHT: owner dashboard ------- */}
        <div className="card-surface overflow-hidden shadow-glow-sm">
          <div className="flex items-center justify-between border-b border-ink-700/70 px-4 py-3">
            <div>
              <p className="text-[12px] font-semibold text-cream-100">Dispatch #1187 — Kitchen supply-line leak</p>
              <p className="font-mono text-[9.5px] uppercase tracking-widest text-cream-600">Owner dashboard · Fremont Ave</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-ink-600 bg-ink-900 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-wider text-cream-300">
              <Dot className="bg-sage-400 animate-pulseDot" /> In progress
            </span>
          </div>

          <div className="grid gap-0 md:grid-cols-[1.2fr_1fr]">
            <div className="px-4 py-4">
              <StepRow state="done" time="9:42 PM" label="Tenant request received" detail="Photo attached. Leak under kitchen sink, Unit 2." delay="0.15s" />
              <StepRow state="done" time="9:43 PM" label="AI diagnosis" detail="Supply-line leak · Plumbing · High urgency · est. $180–260." delay="0.4s" />
              <StepRow state="done" time="9:47 PM" label="Vendor dispatched" detail="Rios Plumbing accepted. Window: tomorrow 8–10 AM." delay="0.65s" />
              <StepRow state="active" time="9:51 PM" label="Tenant updated" detail="Appointment confirmed with Maya. Reminder queued." delay="0.9s" />
              <StepRow state="next" time="—" label="Resolution summary" detail="Invoice, photos, and repair notes logged to the property record." delay="1.15s" />
            </div>

            <div className="border-t border-ink-700/70 px-4 py-4 md:border-l md:border-t-0">
              <div className="animate-rise rounded-xl border border-sage-700/50 bg-sage-900/25 p-3.5" style={{ animationDelay: "1.1s" }}>
                <p className="font-mono text-[9.5px] uppercase tracking-widest text-sage-400">Approval threshold</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-cream-100">
                  Estimate <span className="font-semibold text-sage-300">$180–260</span> is under your{" "}
                  <span className="font-semibold">$500 auto-approve</span> rule.
                </p>
                <p className="mt-1 text-[11.5px] text-cream-500">No action needed — proceeding automatically.</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-700">
                  <div className="h-full w-[46%] rounded-full bg-gradient-to-r from-sage-600 to-sage-400" />
                </div>
                <div className="mt-1 flex justify-between font-mono text-[9px] text-cream-600">
                  <span>$0</span>
                  <span>$500 limit</span>
                </div>
              </div>

              <div className="mt-3.5 animate-rise rounded-xl border border-ink-600 bg-ink-900 p-3.5" style={{ animationDelay: "1.3s" }}>
                <p className="font-mono text-[9.5px] uppercase tracking-widest text-cream-600">Your involvement</p>
                <p className="mt-1.5 font-display text-2xl text-cream-50">0 min</p>
                <p className="mt-0.5 text-[11.5px] text-cream-500">You&apos;ll get the summary when it&apos;s resolved.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
