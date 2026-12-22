"use client";

import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const NAV_LINKS = [
  { href: "#architecture", label: "Architecture" },
  { href: "#experience", label: "Experience" },
  { href: "#systems", label: "Systems" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export const Navbar: React.FC = () => {
  const { linkedin } = portfolioData.personal;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main Navigation">
        <a
          href="#top"
          className={styles.brand}
          onClick={() => setMenuOpen(false)}
        >
          <span className={styles.brandMark} aria-hidden="true" />
          <span className={styles.brandText}>hariharan.sriram</span>
        </a>

        <ul className={styles.links}>
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={styles.linkItem}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className={styles.ctaBtn}
          >
            LinkedIn
          </a>
          <button
            type="button"
            className={styles.menuBtn}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-nav-drawer" className={styles.mobileDrawer}>
          <ul className={styles.mobileLinks}>
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={styles.mobileLinkItem}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};
