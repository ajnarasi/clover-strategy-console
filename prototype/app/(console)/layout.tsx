import { Nav } from "@/components/Nav";

export default function ConsoleLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main">{children}</main>
      <footer className="wrap" style={{ padding: "3rem 0 4rem", borderTop: "1px solid var(--hairline)", marginTop: "4rem" }}>
        <p className="mono faint" style={{ fontSize: "var(--text-micro)", letterSpacing: "0.1em", margin: 0, textTransform: "uppercase" }}>
          CloverAgent · internal strategy artifact · illustrative — figures directional, not a forecast · A. Narasimmamoorthy
        </p>
      </footer>
    </>
  );
}
