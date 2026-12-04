import Link from "next/link";

import { profile } from "@/lib/portfolio";
import styles from "./portfolio-home.module.css";

export function SiteHeader() {
  return (
    <header className={`${styles.wrap} ${styles.header}`} id="home">
      <Link aria-label={`${profile.name}, página inicial`} className={styles.logo} href="#home">{profile.name.toLowerCase()}<span>.dev</span></Link>
      <nav aria-label="Navegação principal" className={styles.nav}>
        <Link href="#about">Sobre</Link>
        <Link href="#portfolio">Portfólio</Link>
        <Link className={styles.navContact} href="#contact">Contato</Link>
      </nav>
    </header>
  );
}
