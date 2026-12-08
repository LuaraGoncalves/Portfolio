import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { WhatsAppFloat } from "@/components/whatsapp-float";
import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { WhySection } from "@/components/why-section";
import { CoursesSection } from "@/components/courses-section";
import { StudiesSection } from "@/components/studies-section";
import { ProjectGallery } from "@/components/project-gallery";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { MotionEffects } from "@/components/motion-effects";
import { TechMarquee } from "@/components/tech-marquee";
import type { PortfolioProject } from "@/lib/portfolio";
import type { StudyNote } from "@/lib/studies";
import styles from "./portfolio-home.module.css";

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
