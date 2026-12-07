import Image from "next/image";
import { BriefcaseBusiness, GraduationCap, MapPin } from "lucide-react";

import { Sparkle } from "@/components/sparkle";
import { PaperClip, WindowBar } from "@/components/window-bar";
import { architecturePractices, mainTools, profile, skillGroups } from "@/lib/portfolio";
import styles from "./portfolio-home.module.css";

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
          <Sparkle className={styles.photoSparkle} />
        </figure>

        <div className={styles.aboutCopy}>
          <h2 id="about-title"><mark>Oi! Eu sou a {profile.name}, {profile.role.charAt(0).toLowerCase() + profile.role.slice(1)}</mark></h2>
          <ul aria-label="Destaques" className={styles.badges}>
            <li><BriefcaseBusiness aria-hidden="true" /> Experiência profissional</li>
            <li><GraduationCap aria-hidden="true" /> Análise e Desenvolvimento de Sistemas</li>
          </ul>
          <p>
            Para mim, desenvolver software é transformar ideias em soluções claras, acessíveis e confiáveis.
            Gosto de entender o problema antes de escrever a primeira linha de código.
          </p>
          <p>
            Já tenho experiência profissional como desenvolvedora, aplicando no trabalho o que estudo.
            Trabalho com C# e ASP.NET Core e também com Java e Spring Boot, com foco em APIs REST,
            bancos relacionais e integração entre sistemas.
            Também construo interfaces web com React, Next.js e Vue.js. Sou estudante de Análise e
            Desenvolvimento de Sistemas e estou sempre aprendendo algo novo.
          </p>
          <p className={styles.aboutLocation}><MapPin aria-hidden="true" /> {profile.location} · Disponível para projetos</p>

          <h3><mark>Habilidades</mark></h3>
          <p className={styles.skillLine} id="habilidades">
            {skillGroups.map((group) => (
              <span key={group.title}><strong>{group.title}:</strong> {group.items.join(", ")}. </span>
            ))}
          </p>
        </div>
      </section>

      <section aria-labelledby="tools-title" className={`${styles.wrap} ${styles.tools}`} data-reveal>
        <WindowBar label="ferramentas.exe" tone="sage" />
        <div className={styles.toolsCopy}>
          <h2 id="tools-title"><mark>Principais ferramentas</mark></h2>
          <p>Desenvolvimento back-end com .NET e Java (Spring Boot) e boas práticas de arquitetura.</p>
          <p>Conhecimento de interfaces web modernas e bancos de dados relacionais.</p>
          <ul className={styles.practiceList}>
            {architecturePractices.map(({ label }) => <li key={label}>{label}</li>)}
          </ul>
        </div>
        <ul aria-label="Ferramentas" className={styles.toolGrid}>
          {mainTools.map((tool, index) => (
            <li key={tool.name} style={{ "--tile": tool.color, "--tile-ink": tool.ink, "--i": index } as React.CSSProperties}>
              <span aria-hidden="true">{tool.short}</span>
              <small>{tool.name}</small>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
