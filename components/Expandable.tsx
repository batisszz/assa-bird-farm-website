"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Sprite";

type Props = {
  trackClass: string;      // kelas saat berbentuk carousel / ringkas
  allClass: string;        // kelas saat diperluas (grid)
  more: string; less: string; children: React.ReactNode;
  prevLabel?: string; nextLabel?: string;   // bila ada: tampilkan panah
  auto?: boolean;                           // geser otomatis (testimoni)
};

export default function Expandable({ trackClass, allClass, more, less, prevLabel, nextLabel, auto, children }: Props) {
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
      else e.scrollBy({ left: (e.children[0] as HTMLElement).offsetWidth + 16, behavior: "smooth" });
    }, 5000);
    return () => { clearInterval(id); evs.forEach((x) => e.removeEventListener(x, hold)); };
  }, [auto]);

  const go = (d: number) => t.current?.scrollBy({ left: d * t.current.clientWidth * 0.85, behavior: "smooth" });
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
