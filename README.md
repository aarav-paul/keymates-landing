# KeyMates — Waitlist Landing Page

Dark premium waitlist landing page for KeyMates, an AI operations agent for
self-managed landlords. Next.js 14 (App Router) + Tailwind CSS + TypeScript.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (fully static)
```

## Structure

```
app/
  layout.tsx        # fonts (Fraunces / Inter / IBM Plex Mono), metadata
  page.tsx          # all sections: hero, problem, how-it-works, features,
                    # savings, audience, waitlist, FAQ, final CTA, footer
  globals.css       # design tokens, glow cards, reveal system, form styles
components/
  Navbar.tsx        # sticky nav w/ scroll blur + mobile menu
  ProductMockup.tsx # hero mockup: tenant chat triage + dispatch dashboard
  WaitlistForm.tsx  # waitlist form (placeholder backend)
  Faq.tsx           # accordion
  Reveal.tsx        # IntersectionObserver scroll reveals
```

## Connecting the waitlist form to a real backend

The form builds a clean payload in `components/WaitlistForm.tsx`:

```ts
{ full_name, email, unit_count, city_state,
  management_style, pain_point, wishlist, created_at }
```

Swap the placeholder `console.log` for one of:

**Supabase**
```ts
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(url, anonKey);
await supabase.from("waitlist").insert(payload);
```

**API route** (then forward to Airtable / Sheets / email platform)
```ts
await fetch("/api/waitlist", { method: "POST", body: JSON.stringify(payload) });
```

## Design system

- Background `#0A0D0A` (green-tinted near-black), surfaces `#121712–#1D241D`
- Accent: sage `#A9C69B` with glow shadows; warm amber `#D9BC85` reserved
  for cost/fee references in the savings section
- Type: Fraunces (display), Inter (body), IBM Plex Mono (labels/data)
- Scroll reveals respect `prefers-reduced-motion`
