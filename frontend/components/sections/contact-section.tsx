import Link from "next/link";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/sections/contact-form";
import { Sparkle } from "@/components/ui/sparkle";
import { WindowBar } from "@/components/ui/window-bar";
import { profile } from "@/lib/content/portfolio";
import styles from "@/styles/portfolio.module.css";

export function ContactSection() {
  const phone = profile.whatsappNumber.replace(/\D/g, "");

  return (
    <section aria-labelledby="contact-title" className={`${styles.wrap} ${styles.contact}`} data-reveal id="contact">
      <WindowBar label="contato.msg" />
      <Sparkle className={styles.contactSparkle} />
      <h2 className={styles.contactTitle} id="contact-title"><mark>Vamos conversar?</mark></h2>
      <div className={styles.contactGrid}>
        <div className={styles.contactInfo}>
          <div>
            <h3>Me encontre aqui</h3>
            <Link className={styles.infoRow} href={profile.githubUrl} rel="noreferrer" target="_blank"><span className={styles.infoIcon}><Github aria-hidden="true" /></span>GitHub</Link>
            <Link className={styles.infoRow} href={profile.linkedinUrl} rel="noreferrer" target="_blank"><span className={styles.infoIcon}><Linkedin aria-hidden="true" /></span>LinkedIn</Link>
          </div>
          <div>
            <h3>Como falar comigo</h3>
            <Link className={styles.infoRow} href={`mailto:${profile.email}`}><span className={styles.infoIcon}><Mail aria-hidden="true" /></span>{profile.email}</Link>
            {phone && <Link className={styles.infoRow} href={`https://wa.me/${phone}`} rel="noreferrer" target="_blank"><span className={styles.infoIcon}><Phone aria-hidden="true" /></span>{profile.whatsappNumber}</Link>}
            <p className={styles.infoRow}><span className={styles.infoIcon}><MapPin aria-hidden="true" /></span>Trabalho remoto · {profile.location}</p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
