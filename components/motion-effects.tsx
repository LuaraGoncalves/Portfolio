"use client";

import { useEffect } from "react";

/**
 * Small progressive enhancements: sections fade in once as they enter the screen,
 * the header changes when the page scrolls, and the cover light follows the pointer.
 * Nothing runs when the visitor prefers reduced motion, so all content stays visible.
 */
export function MotionEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-motion-root]");
    if (!root) return;

    const onScroll = () => {
      root.toggleAttribute("data-scrolled", window.scrollY > 24);
      root.toggleAttribute("data-deep", window.scrollY > window.innerHeight * 0.8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the menu tab of the section in the middle of the screen.
    const sectionToTab: Record<string, string> = {
      conteudo: "#home", about: "#about", habilidades: "#about", estudos: "#estudos", portfolio: "#portfolio", contact: "#contact"
    };
    const tabs = root.querySelectorAll<HTMLAnchorElement>("nav[aria-label='Navegação principal'] a");
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = sectionToTab[entry.target.id];
          tabs.forEach((tab) => {
            if (tab.getAttribute("href") === target) tab.setAttribute("aria-current", "location");
            else tab.removeAttribute("aria-current");
          });
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    Object.keys(sectionToTab).forEach((id) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => {
        window.removeEventListener("scroll", onScroll);
        spy.disconnect();
      };
    }

    root.setAttribute("data-motion", "on");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
    root.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));

    const cover = root.querySelector<HTMLElement>("[data-spotlight]");
    const onPointer = (event: PointerEvent) => {
      if (!cover) return;
      const box = cover.getBoundingClientRect();
      cover.style.setProperty("--mx", `${event.clientX - box.left}px`);
      cover.style.setProperty("--my", `${event.clientY - box.top}px`);
    };
    cover?.addEventListener("pointermove", onPointer);

    return () => {
      window.removeEventListener("scroll", onScroll);
      spy.disconnect();
      observer.disconnect();
      cover?.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return null;
}
