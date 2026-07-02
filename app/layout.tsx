import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KeyMates — Stop being your own property manager",
  description:
    "KeyMates is an AI operations agent for self-managed landlords. It handles tenant requests, maintenance coordination, vendor scheduling, and follow-ups — so you only step in when a real decision is needed.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Display: Fraunces (warm editorial serif — ownership, not corporate).
            Body: Inter. Data/UI labels: IBM Plex Mono. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <style>{`:root{--font-display:'Fraunces';--font-sans:'Inter';--font-mono:'IBM Plex Mono';}`}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
