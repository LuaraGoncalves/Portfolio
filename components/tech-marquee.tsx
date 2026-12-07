import { Sparkle } from "@/components/sparkle";
import { skillGroups } from "@/lib/portfolio";
import styles from "./portfolio-home.module.css";

const techs = skillGroups.flatMap((group) => group.items);

export function TechMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className={styles.marqueeRow}>
      {techs.map((tech) => (
        <li key={tech}>{tech}<Sparkle className={styles.marqueeStar} /></li>
      ))}
    </ul>
  );

  return (
    <div aria-label="Tecnologias que uso" className={styles.marquee} role="region">
      <div className={styles.marqueeTrack}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
