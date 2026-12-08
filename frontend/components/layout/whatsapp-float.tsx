import Link from "next/link";

import { profile } from "@/lib/content/portfolio";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import styles from "@/styles/portfolio.module.css";

export function WhatsAppFloat() {
  const phone = profile.whatsappNumber.replace(/\D/g, "");
  if (!phone) return null;

  return (
    <Link
      aria-label="Conversar comigo pelo WhatsApp"
      className={styles.whatsapp}
      href={`https://wa.me/${phone}`}
      rel="noreferrer"
      target="_blank"
      title="Conversar pelo WhatsApp"
    >
      <WhatsAppIcon />
    </Link>
  );
}
