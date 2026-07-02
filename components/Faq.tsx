"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What is KeyMates?",
    a: "KeyMates is an AI operations agent that helps self-managed landlords handle maintenance, tenant requests, vendor coordination, and property operations.",
  },
  {
    q: "Is KeyMates a property management company?",
    a: "No. KeyMates is software that helps landlords self-manage with less work.",
  },
  {
    q: "Who is KeyMates built for?",
    a: "Self-managed residential landlords, especially owners with 2–20 units.",
  },
  {
    q: "Does KeyMates replace the owner?",
    a: "No. The owner sets the rules and keeps final control. KeyMates handles the grunt work in between.",
  },
  {
    q: "When is KeyMates launching?",
    a: "We are currently validating demand and building the first version. Waitlist members hear first.",
  },
  {
    q: "How much will it cost?",
    a: "Pricing is still being finalized, but the goal is to be meaningfully cheaper than traditional property management.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-2xl divide-y divide-ink-700/70 rounded-2xl border border-ink-600/70 bg-ink-850/60">
      {faqs.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.q}>
            <button
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
            >
              <span className="text-[15px] font-semibold text-cream-100">{item.q}</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke={open ? "#A9C69B" : "#7E857A"}
                strokeWidth="1.8"
                strokeLinecap="round"
                className={`shrink-0 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                aria-hidden
              >
                <path d="M7 1 v12 M1 7 h12" />
              </svg>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 text-[14px] leading-relaxed text-cream-500">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
