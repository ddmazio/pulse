import type { Metadata } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

/** Titles font (GCMOX, demo), as in the PULSE prototype: used with Geist, never instead of it. */
const gcmox = localFont({
  variable: "--font-title",
  src: [
    { path: "./fonts/GCMOXDemo-Regular.ttf", weight: "400" },
    { path: "./fonts/GCMOXDemo-Medium.ttf", weight: "500" },
    { path: "./fonts/GCMOXDemo-SemiBold.ttf", weight: "600" },
    { path: "./fonts/GCMOXDemo-Bold.ttf", weight: "700" },
    { path: "./fonts/GCMOXDemo-ExtraBold.ttf", weight: "800" },
  ],
});

export const metadata: Metadata = {
  title: "PULSE · Personas, jornadas e survey",
  description:
    "Personas, jornadas do consumidor, anti-persona e resultados do survey para o PULSE, microsseguro de acidentes para desporto ao ar livre.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className={`${GeistSans.variable} ${GeistMono.variable} ${gcmox.variable}`}>
      <body className="min-h-screen bg-page font-sans text-ink antialiased selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
