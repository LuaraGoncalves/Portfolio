import Link from "next/link";

import { profile } from "@/lib/content/portfolio";
import styles from "@/styles/portfolio.module.css";

export function SiteFooter() {
  return (
    <footer className={`${styles.wrap} ${styles.footer}`}>
      <Link className={styles.logo} href="#home">{profile.name.toLowerCase()}<span>.dev</span></Link>
      <span className={styles.copyright}>© {new Date().getFullYear()} {profile.fullName} · Todos os direitos reservados.</span>
      <nav aria-label="Links do rodapé" className={styles.footerLinks}>
        <Link href="#home">Início</Link><Link href="#about">Sobre</Link><Link href="#portfolio">Portfólio</Link><Link href="#estudos">Estudos</Link><Link href="#contact">Contato</Link>
      </nav>
    </footer>
  );
}
