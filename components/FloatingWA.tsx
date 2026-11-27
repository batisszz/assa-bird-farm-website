"use client";
import { useEffect, useState } from "react";
import WaLink from "./WaLink";
import { Icon } from "./Sprite";
import { MSG } from "@/lib/config";

// Tombol WhatsApp melayang: muncul setelah gulir, dan sembunyi saat ajakan WhatsApp lain sudah terlihat.
export default function FloatingWA() {
  const [show, setShow] = useState(false);
  const [covered, setCovered] = useState(true);
  useEffect(() => {
    const f = () => setShow(scrollY > 200);
    f(); addEventListener("scroll", f, { passive: true });
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting));
      setCovered([...seen.values()].some(Boolean));
    }, { threshold: 0.15 });
    document.querySelectorAll("#beranda,[data-cta],footer").forEach((e) => io.observe(e));
    return () => { removeEventListener("scroll", f); io.disconnect(); };
  }, []);
  const on = show && !covered;
  return (
    <WaLink
      message={MSG.hello}
      label="Chat WhatsApp dengan Assa Bird Farm"
      className={`btn btn-wa fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-[15] shadow-float transition-[opacity,transform,background-color] duration-300 lg:bottom-6 lg:right-6 lg:size-[60px] lg:!p-0 ${on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-5 opacity-0"}`}
    >
      <Icon n="wa" /><b className="lg:hidden">Chat WhatsApp</b>
    </WaLink>
  );
}
