"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Copy, ExternalLink, Github } from "lucide-react";

import { WindowBar } from "@/components/ui/window-bar";
import type { StudyNote } from "@/lib/content/studies";
import styles from "@/styles/portfolio.module.css";

const allTopics = "Todos";

export function StudiesSection({ notes }: { notes: StudyNote[] }) {
  const topics = useMemo(() => [allTopics, ...new Set(notes.map((study) => study.topic))], [notes]);
  const [active, setActive] = useState(allTopics);
  const visible = active === allTopics ? notes : notes.filter((study) => study.topic === active);

  if (notes.length === 0) return null;

  return (
    <section aria-labelledby="studies-title" className={`${styles.wrap} ${styles.studies}`} data-reveal id="estudos">
      <WindowBar label="estudos/anotacoes.md" tone="ink" />
      <div className={styles.studiesHead}>
        <div>
          <p className={styles.kicker}>caderno de código</p>
          <h2 id="studies-title"><mark>Estudos</mark></h2>
          <p className={styles.studiesIntro}>Anotações e trechos de código que guardo enquanto estudo.</p>
        </div>
        {topics.length > 2 && (
          <div aria-label="Filtrar estudos" className={styles.filters} role="group">
            {topics.map((topic) => (
              <button aria-pressed={active === topic} className={active === topic ? styles.activeFilter : undefined} key={topic} onClick={() => setActive(topic)} type="button">{topic}</button>
            ))}
          </div>
        )}
      </div>
      <ul className={styles.studyGrid}>
        {visible.map((study) => <StudyCard key={study.id ?? study.title} study={study} />)}
      </ul>
    </section>
  );
}

function StudyCard({ study }: { study: StudyNote }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(study.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <li className={styles.studyCard}>
      <span className={styles.studyTopic}>{study.topic}</span>
      <h3>{study.title}</h3>
      <p>{study.note}</p>
      <div className={styles.studyCode}>
        <div className={styles.studyCodeBar}>
          <span>{study.language}</span>
          <button aria-label={`Copiar código: ${study.title}`} onClick={copy} type="button">
            {copied ? <><Check aria-hidden="true" /> Copiado</> : <><Copy aria-hidden="true" /> Copiar</>}
          </button>
        </div>
        <pre tabIndex={0}><code>{study.code}</code></pre>
      </div>
      {study.link && (
        <Link className={styles.studyLink} href={study.link} rel="noreferrer" target="_blank">
          {study.source === "gist"
            ? <><Github aria-hidden="true" /> Ver no GitHub</>
            : <>Ver material completo <ExternalLink aria-hidden="true" /></>}
        </Link>
      )}
    </li>
  );
}
