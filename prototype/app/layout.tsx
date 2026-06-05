import type { Metadata } from "next";
import { JetBrains_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Design v4 — ajay-narasimma.space editorial system, futuristic voice.
// JetBrains Mono = the futuristic display/numeral/label voice (ripper-grade);
// Instrument Sans = body; Instrument Serif = the large editorial display accent.
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400", "500", "600", "700", "800"] });
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans", weight: ["400", "500", "600", "700"] });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], variable: "--font-instrument-serif", weight: ["400"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "CloverAgent — Agentic Commerce for Clover",
  description:
    "Two engines to grow Clover card-not-present volume: make the merchant base agent-ready for AI shoppers, and stand up brand-new online stores with a platform-agnostic Integration Agent. Executive pitch + live demos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jetbrains.variable} ${instrumentSans.variable} ${instrumentSerif.variable}`}>
      <body>
        <div className="grid-bg" aria-hidden="true" />
        <div className="aurora" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
