import Link from "next/link";
import { BriefcaseBusiness, Code2, Mail } from "lucide-react";

import { Sparkle } from "@/components/sparkle";
import { profile } from "@/lib/portfolio";
import styles from "./portfolio-home.module.css";

const title = "Portfólio";

const codeLines = [
  <><b>public class</b> <em>{profile.name}</em> : <em>Developer</em></>,
  <>{"{"}</>,
  <>{"  "}Stack = [<s>&quot;C#&quot;</s>, <s>&quot;.NET&quot;</s>, <s>&quot;Java&quot;</s>, <s>&quot;SQL&quot;</s>];</>,
  <>{"  "}Foco = <s>&quot;APIs REST&quot;</s>;</>,
  <>{"  "}Experiencia = <b>true</b>;</>,
  <>{"}"}</>
];

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className={`${styles.wrap} ${styles.cover}`} data-spotlight id="conteudo">
      <span aria-hidden="true" className={styles.spotlight} />
      <span aria-hidden="true" className={`${styles.blob} ${styles.blobA}`} />
      <span aria-hidden="true" className={`${styles.blob} ${styles.blobB}`} />
      <span aria-hidden="true" className={`${styles.blob} ${styles.blobC}`} />
      <Sparkle className={`${styles.sparkle} ${styles.s1}`} />
      <Sparkle className={`${styles.sparkle} ${styles.s2}`} />
      <Sparkle className={`${styles.sparkle} ${styles.s3}`} />
      <Sparkle className={`${styles.sparkle} ${styles.s4}`} />
      <Sparkle className={`${styles.sparkle} ${styles.s5}`} />

      <p className={styles.status}><span aria-hidden="true" /> Disponível para novos projetos</p>

      <h1 className={styles.coverTitle} id="hero-title">
        <span aria-hidden="true">
          {[...title].map((letter, index) => (
            <span className={styles.letter} key={index} style={{ "--i": index } as React.CSSProperties}>{letter}</span>
          ))}
        </span>
        <span className={styles.srOnly}>{title} de {profile.fullName}</span>
      </h1>

      <div aria-hidden="true" className={styles.codeWindow}>
        <div className={styles.codeBar}><i /><i /><i /><small>Luara.cs</small></div>
        <pre>
          <code>
            {codeLines.map((line, index) => (
              <span className={styles.codeLine} key={index} style={{ "--i": index } as React.CSSProperties}>{line}</span>
            ))}
          </code>
        </pre>
      </div>

      <p className={styles.coverRole}>[ Desenvolvedora Back-End | .NET · Java ]</p>

      <div className={styles.coverLinks}>
        <Link href="#portfolio"><Code2 aria-hidden="true" /> Ver projetos</Link>
        <Link href="#about"><BriefcaseBusiness aria-hidden="true" /> Minha experiência</Link>
        <Link href={`mailto:${profile.email}`}><Mail aria-hidden="true" /> Entre em contato</Link>
        {profile.resumeUrl && <a download href={profile.resumeUrl}>Baixar currículo</a>}
      </div>
    </section>
  );
}
