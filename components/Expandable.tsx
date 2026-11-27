"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Sprite";

type Props = {
  trackClass: string;      // kelas saat berbentuk carousel / ringkas
  allClass: string;        // kelas saat diperluas (grid)
  more: string; less: string; children: React.ReactNode;
  prevLabel?: string; nextLabel?: string;   // bila ada: tampilkan panah
  auto?: boolean;                           // geser otomatis (testimoni)
  replayOnExpand?: boolean;                 // ulangi animasi kartu setiap kali diperluas
};

// Jarak satu "halaman": jumlah kartu yang terlihat dikali lebar kartu + gap.
function pageStep(e: HTMLElement) {
  const first = e.children[0] as HTMLElement | undefined;
  if (!first) return e.clientWidth;
  const gap = parseFloat(getComputedStyle(e).columnGap) || 0;
  const unit = first.offsetWidth + gap;
  const visible = Math.max(1, Math.round(e.clientWidth / unit));
  return visible * unit;
}

export default function Expandable({ trackClass, allClass, more, less, prevLabel, nextLabel, auto, replayOnExpand, children }: Props) {
  const t = useRef<HTMLDivElement>(null);
  const [all, setAll] = useState(false);
  const allRef = useRef(false);
  const held = useRef(false);
  const [end, setEnd] = useState({ start: true, last: false });
  const arrows = Boolean(prevLabel && nextLabel);

  const update = () => {
    const e = t.current; if (!e) return;
    setEnd({ start: e.scrollLeft <= 2, last: e.scrollLeft + e.clientWidth >= e.scrollWidth - 2 });
  };
  const go = (d: number) => {
    const e = t.current; if (!e) return;
    e.scrollBy({ left: d * pageStep(e), behavior: "smooth" });
  };

  useEffect(() => { allRef.current = all; update(); }, [all]);
  useEffect(() => { addEventListener("resize", update); return () => removeEventListener("resize", update); }, []);
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const e = t.current!; const hold = () => { held.current = true; };
    const evs = ["pointerdown", "focusin", "mouseenter", "touchstart"];
    evs.forEach((x) => e.addEventListener(x, hold));
    const id = setInterval(() => {
      if (held.current || allRef.current) return;
      if (e.scrollLeft + e.clientWidth >= e.scrollWidth - 4) e.scrollTo({ left: 0, behavior: "smooth" });
      else e.scrollBy({ left: pageStep(e), behavior: "smooth" });
    }, 5000);
    return () => { clearInterval(id); evs.forEach((x) => e.removeEventListener(x, hold)); };
  }, [auto]);
  useEffect(() => {
    const e = t.current; if (!e) return;
    let x = 0, y = 0, on = false;
    const start = (ev: TouchEvent) => {
      if (ev.touches.length !== 1) return;
      x = ev.touches[0].clientX; y = ev.touches[0].clientY; on = true;
    };
    const end = (ev: TouchEvent) => {
      if (!on) return;
      on = false;
      const p = ev.changedTouches[0];
      const dx = p.clientX - x, dy = p.clientY - y;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) go(dx < 0 ? 1 : -1);
    };
    const cancel = () => { on = false; };
    e.addEventListener("touchstart", start, { passive: true });
    e.addEventListener("touchend", end, { passive: true });
    e.addEventListener("touchcancel", cancel, { passive: true });
    return () => {
      e.removeEventListener("touchstart", start);
      e.removeEventListener("touchend", end);
      e.removeEventListener("touchcancel", cancel);
    };
  }, []);
  useEffect(() => {
    if (!replayOnExpand || !all) return;
    const e = t.current; if (!e) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    [...e.children].forEach((child, i) => {
      const node = child as HTMLElement;
      node.setAttribute("data-revealed", "");
      node.animate(
        [
          { opacity: 0, transform: "translateY(24px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 700, delay: Math.min(i, 5) * 70, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }
      );
    });
  }, [all, replayOnExpand]);

  const toggle = () => {
    const next = !all; setAll(next);
    if (!next) { if (t.current) t.current.scrollLeft = 0; t.current?.closest("section")?.scrollIntoView({ block: "start" }); }
  };
  return (
    <div>
      <div ref={t} onScroll={update} className={all ? allClass : trackClass}>{children}</div>
      <div className={`mt-10 flex flex-wrap items-center gap-4 ${arrows && !all ? "justify-between" : "justify-center"}`}>
        {arrows && !all && (
          <div className="flex gap-2.5">
            <button className="arb" aria-label={prevLabel} disabled={end.start} onClick={() => go(-1)}><Icon n="lt" /></button>
            <button className="arb" aria-label={nextLabel} disabled={end.last} onClick={() => go(1)}><Icon n="rt" /></button>
          </div>
        )}
        <button className="btn btn-dk" aria-expanded={all} onClick={toggle}>{all ? less : more}</button>
      </div>
    </div>
  );
}
