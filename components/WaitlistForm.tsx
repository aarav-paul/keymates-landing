"use client";

import { useState } from "react";

const painPoints = [
  "Maintenance",
  "Tenant communication",
  "Vendor coordination",
  "Rent collection",
  "Lease renewals",
  "Cost of property management",
  "Other",
];

export default function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const payload = {
      full_name: formData.get("full_name"),
      email: formData.get("email"),
      unit_count: formData.get("unit_count"),
      city_state: formData.get("city_state"),
      management_style: formData.get("management_style"),
      pain_point: formData.get("pain_point"),
      wishlist: formData.get("wishlist"),
      created_at: new Date().toISOString(),
    };

    // Placeholder backend. Swap in one of:
    //   Supabase:  await supabase.from("waitlist").insert(payload)
    //   API route: await fetch("/api/waitlist", { method: "POST", body: JSON.stringify(payload) })
    //   Airtable / Sheets / email platform via the same shape.
    console.log("waitlist_signup", payload);
    await new Promise((r) => setTimeout(r, 700));

    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="card-surface mx-auto max-w-xl px-8 py-14 text-center shadow-glow">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage-900/60 ring-1 ring-sage-500/50">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#C0D6B4" strokeWidth="2" strokeLinecap="round">
            <path d="M3.5 10.5 L8 15 L16.5 5" />
          </svg>
        </span>
        <h3 className="mt-5 font-display text-2xl text-cream-50">You&apos;re on the list.</h3>
        <p className="mt-2 text-[15px] text-cream-500">
          We&apos;ll reach out as KeyMates gets closer to launch.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-surface mx-auto max-w-2xl px-6 py-8 md:px-10 md:py-10 shadow-glow-sm"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="full_name" className="field-label">Full name</label>
          <input id="full_name" name="full_name" required className="field-input" placeholder="Alex Rivera" />
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" name="email" type="email" required className="field-input" placeholder="alex@example.com" />
        </div>
        <div>
          <label htmlFor="unit_count" className="field-label">Number of rental units owned</label>
          <select id="unit_count" name="unit_count" required className="field-input" defaultValue="">
            <option value="" disabled>Select</option>
            <option>1</option>
            <option>2–5</option>
            <option>6–10</option>
            <option>11–20</option>
            <option>20+</option>
          </select>
        </div>
        <div>
          <label htmlFor="city_state" className="field-label">City / state</label>
          <input id="city_state" name="city_state" required className="field-input" placeholder="Minneapolis, MN" />
        </div>
        <div>
          <label htmlFor="management_style" className="field-label">How do you manage today?</label>
          <select id="management_style" name="management_style" required className="field-input" defaultValue="">
            <option value="" disabled>Select</option>
            <option>I self-manage</option>
            <option>I use a property manager</option>
            <option>A mix of both</option>
          </select>
        </div>
        <div>
          <label htmlFor="pain_point" className="field-label">Biggest pain point</label>
          <select id="pain_point" name="pain_point" required className="field-input" defaultValue="">
            <option value="" disabled>Select</option>
            {painPoints.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="wishlist" className="field-label">
            What do you wish property management software handled for you?{" "}
            <span className="text-cream-600">(optional)</span>
          </label>
          <textarea
            id="wishlist"
            name="wishlist"
            rows={3}
            className="field-input resize-none"
            placeholder="The 9 PM 'my AC stopped working' texts…"
          />
        </div>
      </div>

      <button type="submit" disabled={submitting} className="btn-primary mt-7 w-full disabled:opacity-60">
        {submitting ? "Joining…" : "Join the Waitlist"}
      </button>
      <p className="mt-3.5 text-center text-[12px] text-cream-600">
        No spam. Early access, early pricing, and a say in what gets built first.
      </p>
    </form>
  );
}
