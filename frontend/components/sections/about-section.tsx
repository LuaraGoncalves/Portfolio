import Image from "next/image";
import { BriefcaseBusiness, MapPin } from "lucide-react";

import { Sparkle } from "@/components/ui/sparkle";
import { PaperClip, WindowBar } from "@/components/ui/window-bar";
import { architecturePractices, mainTools, profile, skillGroups } from "@/lib/content/portfolio";
import styles from "@/styles/portfolio.module.css";

export function AboutSection() {
  return (
    <>
      <section aria-labelledby="about-title" className={`${styles.wrap} ${styles.aboutCard}`} data-reveal id="about">
        <WindowBar label="sobre_mim.txt" />
        <figure className={styles.polaroid}>
          <PaperClip className={styles.clip} />
          <div className={styles.photoFrame}>
            {profile.photoUrl ? (
              <Image alt={`Foto de ${profile.fullName}`} className={styles.photo} fill priority sizes="(max-width: 700px) 70vw, 300px" src={profile.photoUrl} />
            ) : (
              <span aria-label={`Iniciais de ${profile.fullName}`} role="img">{profile.name.slice(0, 2).toUpperCase()}</span>
            )}
          </div>
          <figcaption>{profile.name} <Sparkle className={styles.captionStar} /></figcaption>
        </figure>

        <div className={styles.aboutCopy}>
          <p className={styles.kicker}>oi! eu sou a</p>
          <h2 id="about-title">
            {profile.name}
            <span>{profile.role}</span>
          </h2>
          <ul aria-label="Destaques" className={styles.badges}>
            <li><BriefcaseBusiness aria-hidden="true" /> Experiência profissional</li>
            <li><MapPin aria-hidden="true" /> {profile.location} · remoto</li>
          </ul>
          <p>
            Para mim, desenvolver software é transformar ideias em soluções claras, acessíveis e confiáveis.
            Gosto de entender o problema antes de escrever a primeira linha de código.
          </p>
          <p>
            Já tenho experiência profissional como desenvolvedora, aplicando no trabalho o que estudo.
            Trabalho com C# e ASP.NET Core e também com Java e Spring Boot, com foco em APIs REST,
            bancos relacionais e integração entre sistemas. Também construo interfaces web com React,
            Next.js e Vue.js. Sou estudante de Análise e Desenvolvimento de Sistemas e estou sempre
            aprendendo algo novo.
          </p>
        </div>
      </section>

      <section aria-labelledby="tools-title" className={`${styles.wrap} ${styles.tools}`} data-reveal id="habilidades">
        <WindowBar label="ferramentas.exe" tone="sage" />
        <div className={styles.toolsCopy}>
          <h2 id="tools-title"><mark>Habilidades</mark></h2>
          <dl className={styles.skillGroups}>
            {skillGroups.map((group) => (
              <div key={group.title}>
                <dt>{group.title}</dt>
                <dd>{group.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
          <ul aria-label="Práticas de engenharia" className={styles.practiceList}>
            {architecturePractices.map(({ label }) => <li key={label}>{label}</li>)}
          </ul>
        </div>
        <ul aria-label="Principais ferramentas" className={styles.toolGrid}>
          {mainTools.map((tool) => (
            <li key={tool.name} style={{ "--tile": tool.color, "--tile-ink": tool.ink } as React.CSSProperties}>
              <span aria-hidden="true" style={{ fontSize: `${Math.max(13, 25 - tool.short.length * 2.4)}px` }}>{tool.short}</span>
              <small>{tool.name}</small>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
