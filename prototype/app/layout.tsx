import type { Metadata } from "next";
import { Sora, Orbitron, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["300", "400", "500", "600", "700", "800"] });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron", weight: ["500", "600", "700", "800", "900"] });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-plex-mono", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "CloverAgent — Agentic Commerce for Clover",
  description:
    "Two engines to grow Clover card-not-present volume: make the merchant base agent-ready for AI shoppers, and stand up brand-new online stores with a platform-agnostic Integration Agent. Executive pitch + live demos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${orbitron.variable} ${plexMono.variable}`}>
        <div className="grid-bg" aria-hidden="true" />
        <div className="aurora" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
