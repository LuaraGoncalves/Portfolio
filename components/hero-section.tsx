import Link from "next/link";
import { Code2, Mail } from "lucide-react";

import { Sparkle } from "@/components/sparkle";
import { profile } from "@/lib/portfolio";
import styles from "./portfolio-home.module.css";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className={`${styles.wrap} ${styles.cover}`} id="conteudo">
      <span aria-hidden="true" className={`${styles.blob} ${styles.blobA}`} />
      <span aria-hidden="true" className={`${styles.blob} ${styles.blobB}`} />
      <span aria-hidden="true" className={`${styles.blob} ${styles.blobC}`} />
      <Sparkle className={`${styles.sparkle} ${styles.s1}`} />
      <Sparkle className={`${styles.sparkle} ${styles.s2}`} />
      <Sparkle className={`${styles.sparkle} ${styles.s3}`} />
      <Sparkle className={`${styles.sparkle} ${styles.s4}`} />
      <Sparkle className={`${styles.sparkle} ${styles.s5}`} />

      <h1 className={styles.coverTitle} id="hero-title">
        Portfólio
        <span className={styles.srOnly}> de {profile.fullName}</span>
      </h1>

      <div aria-hidden="true" className={styles.codeWindow}>
        <div className={styles.codeBar}><i /><i /><i /></div>
        <pre>
          <code>
            <b>public class</b> <em>{profile.name}</em> : <em>Developer</em>{"\n"}
            {"{"}{"\n"}
            {"  "}Stack = [<s>&quot;C#&quot;</s>, <s>&quot;.NET&quot;</s>, <s>&quot;SQL&quot;</s>];{"\n"}
            {"  "}Foco = <s>&quot;APIs REST&quot;</s>;{"\n"}
            {"}"}
          </code>
        </pre>
      </div>

      <p className={styles.coverRole}>[ {profile.role.replace(" .NET", "")} | .NET ]</p>

      <div className={styles.coverLinks}>
        <Link href="#portfolio"><Code2 aria-hidden="true" /> Ver projetos</Link>
        <Link href={`mailto:${profile.email}`}><Mail aria-hidden="true" /> Entre em contato</Link>
        {profile.resumeUrl && <a download href={profile.resumeUrl}>Baixar currículo</a>}
      </div>
    </section>
  );
}
