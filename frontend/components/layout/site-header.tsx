import Link from "next/link";

import { profile } from "@/lib/content/portfolio";
import styles from "@/styles/portfolio.module.css";

export function SiteHeader() {
  return (
    <header className={styles.headerBar} id="home">
      <div className={`${styles.wrap} ${styles.header}`}>
        <Link aria-label={`${profile.name}, página inicial`} className={styles.logo} href="#home">{profile.name.toLowerCase()}<span>.dev</span></Link>
        <nav aria-label="Navegação principal" className={styles.nav}>
          <Link aria-current="location" href="#home">início</Link>
          <Link href="#about">sobre</Link>
          <Link href="#portfolio">projetos</Link>
          <Link href="#estudos">estudos</Link>
          <Link className={styles.navContact} href="#contact">contato</Link>
        </nav>
      </div>
    </header>
  );
}
