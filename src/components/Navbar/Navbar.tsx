import React from "react";
import styles from "./Navbar.module.css";
import { Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export const Navbar: React.FC = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main Navigation">
        <a href="#about" className={styles.brand}>
          <Terminal size={18} className={styles.terminalIcon} />
          <span className={styles.brandText}>
            hariharan<span className={styles.dot}>.</span>sriram
          </span>
        </a>

        <ul className={styles.links}>
          <li>
            <a href="#about" className={styles.linkItem}>
              {"// about"}
            </a>
          </li>
          <li>
            <a href="#skills" className={styles.linkItem}>
              {"// skills"}
            </a>
          </li>
          <li>
            <a href="#experience" className={styles.linkItem}>
              {"// experience"}
            </a>
          </li>
          <li>
            <a href="#projects" className={styles.linkItem}>
              {"// projects"}
            </a>
          </li>
          <li>
            <a href="#contact" className={styles.linkItem}>
              {"// contact"}
            </a>
          </li>
        </ul>

        <div className={styles.actions}>
          <div className={styles.statusBadge} title="Production Systems Optimal • UKRI STFC (ISIS)">
            <span className={styles.pulseDot} />
            <span>SYS: ONLINE // 99.99%</span>
          </div>
        </div>
      </nav>
    </header>
  );
};
