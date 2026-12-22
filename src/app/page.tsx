import React from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { BentoGrid } from "@/components/BentoGrid/BentoGrid";
import { portfolioData } from "@/data/portfolioData";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#0A0B0D",
      }}
    >
      <Navbar />
      <BentoGrid />
      <footer
        style={{
          width: "100%",
          borderTop: "1px solid #22262C",
          backgroundColor: "#0A0B0D",
          color: "#8E95A0",
          fontSize: "0.75rem",
          fontFamily: "var(--font-geist-mono), monospace",
          marginTop: "auto",
        }}
      >
        <div className="footer-frame">
          <span>
            © {new Date().getFullYear()} {portfolioData.personal.fullName}
          </span>
          <span>Platform Engineering · Resilient Systems</span>
        </div>
      </footer>
    </main>
  );
}
