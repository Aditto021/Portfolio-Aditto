"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SiteMotion() {
  const path = usePathname();

  useEffect(() => {
    const setting = window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine) and (min-width: 840px)");
    let cancel = () => {};

    function update() {
      cancel();
      cancel = () => {};
      if (!setting.matches) return;

      let disposed = false;
      let stopAnimation = () => {};
      const start = async () => {
        try {
          const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
          if (disposed || !setting.matches) return;
          gsap.registerPlugin(ScrollTrigger);
          const controls: (() => void)[] = [];
          const context = gsap.context(() => {
            const hero = document.querySelector(".hero");
            if (hero && window.scrollY < 80) {
              gsap.from(hero.querySelectorAll("[data-intro]"), {
                y: 12, duration: 0.52, stagger: 0.065, ease: "power3.out", clearProps: "transform",
              });
              gsap.to(".hero-art-inner", {
                yPercent: 7, ease: "none",
                scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.7 },
              });
            }

            const introduction = document.querySelector(".inner-intro");
            if (introduction) {
              gsap.from(introduction.children, {
                y: 10, duration: 0.46, stagger: 0.045, ease: "power3.out", clearProps: "transform",
              });
            }

            const reveal = new IntersectionObserver((entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                reveal.unobserve(entry.target);
                context.add(() => gsap.from(entry.target, {
                  y: 21, duration: 0.64, ease: "power3.out", clearProps: "transform",
                }));
              }
            }, { threshold: 0.11 });
            document.querySelectorAll("[data-reveal]").forEach((element) => reveal.observe(element));
            controls.push(() => reveal.disconnect());

            document.querySelectorAll<HTMLElement>(".hero-actions .button, .header-cta").forEach((button) => {
              const x = gsap.quickTo(button, "x", { duration: 0.3, ease: "power3.out" });
              const y = gsap.quickTo(button, "y", { duration: 0.3, ease: "power3.out" });
              const move = (event: PointerEvent) => {
                const bounds = button.getBoundingClientRect();
                x((event.clientX - bounds.left - bounds.width / 2) * 0.1);
                y((event.clientY - bounds.top - bounds.height / 2) * 0.15);
              };
              const reset = () => { x(0); y(0); };
              button.addEventListener("pointermove", move);
              button.addEventListener("pointerleave", reset);
              controls.push(() => {
                button.removeEventListener("pointermove", move);
                button.removeEventListener("pointerleave", reset);
              });
            });
          });
          stopAnimation = () => { controls.forEach((stop) => stop()); context.revert(); };
        } catch {
          // The static document remains usable if an optional motion chunk cannot load.
        }
      };

      const idle = typeof window.requestIdleCallback === "function";
      const scheduled = idle
        ? window.requestIdleCallback(() => { void start(); }, { timeout: 1600 })
        : window.setTimeout(() => { void start(); }, 350);
      cancel = () => {
        disposed = true;
        if (idle) window.cancelIdleCallback(scheduled);
        else window.clearTimeout(scheduled);
        stopAnimation();
      };
    }

    update();
    setting.addEventListener("change", update);
    return () => { setting.removeEventListener("change", update); cancel(); };
  }, [path]);

  return null;
}
