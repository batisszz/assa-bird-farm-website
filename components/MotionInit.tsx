"use client";
import { useEffect } from "react";

// Memunculkan elemen bertanda [data-reveal] saat masuk layar: CSS transition + IntersectionObserver.
// Anak dari [data-reveal-group] muncul berurutan (stagger). Tanpa JavaScript, elemen tetap terlihat.
export default function MotionInit() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((g) =>
      [...g.children].forEach((c, i) => {
        if (c.hasAttribute("data-reveal")) {
          (c as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(i, 5) * 70}ms`);
        }
      }));
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).setAttribute("data-revealed", "");
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.15 });
    document.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
