import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { WhySection } from "@/components/sections/why-section";
import { CoursesSection } from "@/components/sections/courses-section";
import { StudiesSection } from "@/components/sections/studies-section";
import { ProjectGallery } from "@/components/sections/project-gallery";
import { ContactSection } from "@/components/sections/contact-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { MotionEffects } from "@/components/layout/motion-effects";
import { TechMarquee } from "@/components/sections/tech-marquee";
import type { PortfolioProject } from "@/lib/content/portfolio";
import type { StudyNote } from "@/lib/content/studies";
import styles from "@/styles/portfolio.module.css";

export default function PortfolioHome({
  initialProjects,
  studies
}: {
  initialProjects: PortfolioProject[] | null;
  studies: StudyNote[];
}) {
  return (
    <main className={styles.page} data-motion-root>
      <a className={styles.skipLink} href="#conteudo">Pular para o conteúdo</a>
      <SiteHeader />
      <HeroSection />
      <TechMarquee />
      <AboutSection />
      <WhySection />
      <CoursesSection />
      <ProjectGallery initialProjects={initialProjects} />
      <StudiesSection notes={studies} />
      <ContactSection />
      <SiteFooter />
      <Link aria-label="Voltar ao início" className={styles.backTop} href="#home"><ArrowUp aria-hidden="true" /></Link>
      <WhatsAppFloat />
      <MotionEffects />
    </main>

 );
}
