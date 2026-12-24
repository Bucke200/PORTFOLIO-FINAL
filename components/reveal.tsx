"use client";
import { textTrail } from "./text-trail";
import { useEffect } from "react";

function countResults(figure: Element, signal: AbortSignal) {
  const numbers = Array.from(figure.querySelectorAll("b"));
  const values = numbers.map((element) => Number(element.textContent));
  const start = performance.now();
  function tick(now: number) {
    const t = signal.aborted ? 1 : Math.min(1, Math.max(0, (now - start) / 850));
    const progress = 1 - (1 - t) ** 3;
    numbers.forEach((element, i) => {
      element.textContent = (values[i] * progress).toFixed(3);
    });
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// All copy and chart values are present in the static page before any effects run.
export default function Reveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    textTrail(controller.signal, motion);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target;
          observer.unobserve(element);
          if (motion.matches || entry.boundingClientRect.top < 0) continue;
          element.classList.add("arrived");
          if (element.matches("figure")) countResults(element, controller.signal);
        }
      },
      { rootMargin: "0px 0px -3% 0px" },
    );
    for (const element of document.querySelectorAll(
      "[data-reveal], main section:not(#intro), .study figure",
    )) {
      observer.observe(element);
    }

    // Observe individual titles separately from one-time section and chart reveals.
    const headings = document.querySelectorAll("main h2, main h3");
    const header = document.querySelector("header");
    let decoder: IntersectionObserver;
    function watchHeadings() {
      decoder?.disconnect();
      decoder = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            // Re-arm only after the whole title has left the visible area.
            if (!entry.isIntersecting) entry.target.classList.remove("decoding");
            else if (entry.intersectionRatio >= 0.35) entry.target.classList.add("decoding");
          }
        },
        {
          rootMargin: `-${header?.offsetHeight ?? 0}px 0px 0px 0px`,
          threshold: [0, 0.35],
        },
      );
      for (const heading of headings) decoder.observe(heading);
    }
    watchHeadings();
    const resize = new ResizeObserver(watchHeadings);
    if (header) resize.observe(header);

    function attract(e: PointerEvent) {
      if (motion.matches || e.pointerType !== "mouse") return;
      const container = e.currentTarget as HTMLElement;
      const icon = container.querySelector<SVGElement>(".jump, .email svg");
      if (!icon) return;
      const bounds = container.getBoundingClientRect();
      const dx = e.clientX - bounds.right + 16;
      const dy = e.clientY - bounds.top - bounds.height / 2;
      const strength = Math.max(0, 1 - Math.hypot(dx, dy) / 180);
      icon.style.translate = `${dx * strength * 0.32}px ${dy * strength * 0.32}px`;
    }
    for (const container of document.querySelectorAll<HTMLElement>(".project, .email")) {
      container.addEventListener("pointermove", attract, { signal: controller.signal });
      container.addEventListener(
        "pointerleave",
        () => {
          container
            .querySelector<SVGElement>(".jump, .email svg")
            ?.style.removeProperty("translate");
        },
        { signal: controller.signal },
      );
    }
    return () => {
      controller.abort();
      observer.disconnect();
      decoder.disconnect();
      resize.disconnect();
    };
  }, []);
  return null;
}
