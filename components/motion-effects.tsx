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

    const onScroll = () => root.toggleAttribute("data-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("scroll", onScroll);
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
      observer.disconnect();
      cover?.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return null;
}
