"use client";
import { useEffect } from "react";
import { animate } from "motion/mini";   // sekitar 2,5 KB, memakai Web Animations API (dipercepat GPU)
import { inView } from "motion";          // pengamat kemunculan, sangat kecil

// Memunculkan elemen bertanda [data-reveal] saat masuk layar: hanya transform + opacity.
// Anak dari [data-reveal-group] muncul berurutan (stagger). Tanpa JavaScript, elemen tetap terlihat.
export default function MotionInit() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((g) =>
      [...g.children].forEach((c, i) => ((c as HTMLElement).dataset.delay = String(Math.min(i, 5) * 0.07))));
    const stop = inView("[data-reveal]:not([data-revealed])", (el) => {
      const node = el as HTMLElement;
      const a = animate(node, { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] },
        { duration: 0.7, delay: Number(node.dataset.delay ?? 0), ease: [0.2, 0.7, 0.2, 1] });
      a.finished.then(() => node.setAttribute("data-revealed", ""));
    }, { amount: 0.15 });
    return () => stop();
  }, []);
  return null;
}
