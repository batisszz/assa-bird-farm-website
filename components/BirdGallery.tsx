"use client";
import { useEffect, useState } from "react";
import type { Bird } from "@/lib/data";
import { webpSet } from "@/lib/img";

export default function BirdGallery({ birds }: { birds: Bird[] }) {
  const [active, setActive] = useState<Bird | null>(null);
  const [all, setAll] = useState(false);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setActive(null); };
    addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [active]);

  const card = (b: Bird, dup = false, i = 0) => (
    <button
      key={`${dup ? "dup-" : ""}${b.id}`}
      type="button"
      tabIndex={dup ? -1 : undefined}
      onClick={() => setActive(b)}
      aria-label={`Lihat foto Murai batu #${b.code} lebih besar`}
      style={all ? { animationDelay: `${Math.min(i, 5) * 70}ms` } : undefined}
      className={`group block shrink-0 cursor-zoom-in overflow-hidden rounded-[20px] border border-line bg-mint-200 p-0 transition-transform duration-300 hover:scale-[1.04] ${all ? "w-full reveal-grid" : "w-44 sm:w-56 lg:w-64"}`}>
      <img
        src={b.image}
        srcSet={webpSet(b.image, [360, 540])}
        sizes="(min-width:1024px) 256px, (min-width:600px) 224px, 176px"
        style={{ objectPosition: b.pos }}
        width={900}
        height={1125}
        alt={`Murai batu #${b.code} — ${b.phase} ${b.sex}, trah indukan sendiri`}
        loading="lazy"
        decoding="async"
        className="aspect-[4/5] w-full object-cover"
      />
    </button>
  );

  return (
    <>
      {all ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {birds.map((b, i) => card(b, false, i))}
        </div>
      ) : (
        <div className="marquee-mask marquee reveal-grid overflow-hidden py-1">
          <div className="marquee-track flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1 ? true : undefined}>
                {birds.map((b) => card(b, copy === 1))}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 flex justify-center">
        <button type="button" className="btn btn-dk" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Tampilkan lebih sedikit" : "Lihat semua burung"}
        </button>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto Murai batu #${active.code}`}
          className="fixed inset-0 z-50 grid place-items-center bg-ink-950/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setActive(null)}>
          <button
            type="button"
            autoFocus
            aria-label="Tutup foto"
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-2xl leading-none text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6">
            ×
          </button>
          <figure className="flex max-h-full max-w-full flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <img
              src={active.image}
              alt={`Murai batu #${active.code} — ${active.phase} ${active.sex}, trah indukan sendiri`}
              className="max-h-[82vh] max-w-[92vw] rounded-2xl bg-mint-200 object-contain shadow-float sm:max-w-[min(90vw,960px)]"
            />
            <figcaption className="text-sm font-medium text-white/80">Murai batu #{active.code}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
