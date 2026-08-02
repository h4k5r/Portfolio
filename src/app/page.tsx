import React from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { BentoGrid } from "@/components/BentoGrid/BentoGrid";
import { portfolioData } from "@/data/portfolioData";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <BentoGrid />
      <footer
        style={{
          textAlign: "center",
          padding: "2.5rem 1rem 3.5rem",
          color: "#8B949E",
          fontSize: "0.78rem",
          borderTop: "1px solid rgba(240, 243, 246, 0.08)",
          marginTop: "auto",
          fontFamily: "var(--font-jetbrains-mono), monospace",
        }}
      >
        <p style={{ margin: 0, fontWeight: 500 }}>
          // © {new Date().getFullYear()} {portfolioData.personal.name} — SYS.BUILD: Next.js 16 • TypeScript • Material UI 6 • Telemetry Bento Grid
        </p>
      </footer>
    </main>
  );
}
