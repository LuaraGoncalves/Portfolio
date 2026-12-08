import styles from "@/styles/portfolio.module.css";

/** Retro window title bar used on top of each panel (decorative). */
export function WindowBar({ label, tone = "wine" }: { label: string; tone?: "wine" | "sage" | "ink" }) {
  return (
    <div aria-hidden="true" className={`${styles.winBar} ${styles[`win_${tone}`]}`}>
      <span className={styles.winLabel}>{label}</span>
      <span className={styles.winButtons}><i /><i /><i /></span>
    </div>
  );
}

/** Small paper clip, drawn with a single stroke. */
export function PaperClip({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 48">
      <path d="M8 14v22a5 5 0 0 0 10 0V9a7 7 0 0 0-14 0v26a9 9 0 0 0 18 0V16" stroke="currentColor" strokeLinecap="round" strokeWidth="2.4" />
    </svg>
  );
}
