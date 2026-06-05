import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

// ripper.dev aesthetic: JetBrains Mono is the brand voice (display, numerals,
// UI, code); Inter carries long-form body for readability.
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400", "500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "CloverAgent — Agentic Commerce for Clover",
  description:
    "Two engines to grow Clover card-not-present volume: make the merchant base agent-ready for AI shoppers, and stand up brand-new online stores with a platform-agnostic Integration Agent. Executive pitch + live demos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${jetbrains.variable} ${inter.variable}`}>
        <div className="grid-bg" aria-hidden="true" />
        <div className="aurora" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
