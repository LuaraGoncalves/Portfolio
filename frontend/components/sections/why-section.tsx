import { WindowBar } from "@/components/ui/window-bar";
import styles from "@/styles/portfolio.module.css";

const reasons = [
  {
    title: "Back-end sólido",
    text: "APIs REST com .NET e Java, organizadas com Clean Architecture, SOLID e injeção de dependência."
  },
  {
    title: "Entrega com cuidado",
    text: "Testes unitários, Docker e CI/CD para que cada mudança chegue com segurança ao ar."
  },
  {
    title: "Sempre aprendendo",
    text: "Experiência profissional somada à graduação em Análise e Desenvolvimento de Sistemas e estudo contínuo."
  }
];

export function WhySection() {
  return (
    <section aria-labelledby="why-title" className={`${styles.wrap} ${styles.why}`} data-reveal>
      <WindowBar label="por_que_eu.txt" tone="sage" />
      <div className={styles.whyHead}>
        <p className={styles.kicker}>vamos trabalhar juntos?</p>
        <h2 id="why-title">Por que trabalhar comigo?</h2>
      </div>
      <ol className={styles.notes}>
        {reasons.map((reason, index) => (
          <li key={reason.title} style={{ "--i": index } as React.CSSProperties}>
            <span aria-hidden="true" className={styles.noteNumber}>{String(index + 1).padStart(2, "0")}</span>
            <h3>{reason.title}</h3>
            <p>{reason.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
