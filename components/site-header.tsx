import Link from "next/link";
import { Search } from "lucide-react";

import { profile } from "@/lib/portfolio";
import styles from "./portfolio-home.module.css";

export function SiteHeader() {
  return (
    <header className={styles.headerBar} id="home">
      <div className={`${styles.wrap} ${styles.header}`}>
        <Link aria-label={`${profile.name}, página inicial`} className={styles.logo} href="#home">{profile.name.toLowerCase()}<span>.dev</span></Link>
        <nav aria-label="Navegação principal" className={styles.nav}>
          <Link className={styles.navTabActive} href="#home">início</Link>
          <Link href="#about">sobre</Link>
          <Link href="#portfolio">projetos</Link>
          <Link className={styles.navContact} href="#contact">contato</Link>
        </nav>
        <div aria-hidden="true" className={styles.addressBar}>
          <span>{profile.name.toLowerCase()}.dev/portfólio</span>
          <Search />
        </div>
      </div>
    </header>
  );
}
