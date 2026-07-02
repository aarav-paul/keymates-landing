"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#problem", label: "Problem" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#features", label: "Features" },
  { href: "#savings", label: "Savings" },
  { href: "#faq", label: "FAQ" },
];

function KeyMark() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="9" cy="9" r="5.5" stroke="#A9C69B" strokeWidth="2" />
      <path
        d="M13 13 L21 21 M18 18 l3-3 M15.5 15.5 l2.5-2.5"
        stroke="#A9C69B"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink-700/70 bg-ink-950/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <KeyMark />
          <span className="font-display text-lg font-semibold tracking-tight text-cream-50">
            KeyMates
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13.5px] font-medium text-cream-500 transition hover:text-cream-50"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a href="#waitlist" className="btn-primary !px-5 !py-2.5 text-[13px]">
            Join Waitlist
          </a>
        </div>

        {/* mobile toggle */}
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink-600 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#E9E6DB" strokeWidth="1.8" strokeLinecap="round">
            {open ? (
              <path d="M3 3 L15 15 M15 3 L3 15" />
            ) : (
              <path d="M2 4.5 h14 M2 9 h14 M2 13.5 h14" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink-700/70 bg-ink-950/95 px-5 pb-6 pt-3 backdrop-blur-xl md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-ink-800 py-3.5 text-sm font-medium text-cream-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#waitlist"
            onClick={() => setOpen(false)}
            className="btn-primary mt-5 w-full"
          >
            Join Waitlist
          </a>
        </div>
      )}
    </header>
  );
}
