"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { webpSet, webpVariant } from "@/lib/img";

type Achievement = { id: number; image: string; alt: string };
type GalleryItem = { id: string; title: string; desc: string; url: string; span: string };

const SIZES_WIDE = "(min-width:1280px) 614px, (min-width:768px) calc(50vw - 26px), (min-width:600px) calc(66.67vw - 31px), calc(100vw - 40px)";
const SIZES_NORMAL = "(min-width:1280px) 301px, (min-width:768px) calc(25vw - 19px), (min-width:600px) calc(33.33vw - 21.33px), calc(50vw - 26px)";

const toItem = (a: Achievement, i: number): GalleryItem => ({
  id: String(a.id),
  title: `Prestasi #${String(i + 1).padStart(2, "0")}`,
  desc: a.alt,
  url: a.image,
  span: i === 0 ? "col-span-2 row-span-2" : "col-span-1 row-span-1",
});

export default function PrestasiGallery({ achievements }: { achievements: Achievement[] }) {
  const reduce = useReducedMotion();
  const [items, setItems] = useState<GalleryItem[]>(() => achievements.map(toItem));
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const dragging = useRef(false);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [selected]);

  const reorder = (index: number, dir: number) => {
    const target = Math.min(items.length - 1, Math.max(0, index + dir));
    if (target === index) return;
    const next = [...items];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setItems(next);
  };

  return (
    <>
      <div className="bento-prestasi grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            layout
            role="button"
            tabIndex={0}
            aria-label={`Lihat foto ${item.title} lebih besar`}
            onClick={() => { if (!dragging.current) setSelected(item); }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSelected(item); }
            }}
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0.12}
            dragMomentum={false}
            onDragStart={() => { dragging.current = true; }}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 50) reorder(i, info.offset.x > 0 ? 1 : -1);
              setTimeout(() => { dragging.current = false; }, 0);
            }}
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 26, delay: reduce ? 0 : Math.min(i, 5) * 0.05 }}
            whileHover={reduce ? undefined : { scale: 1.015 }}
            style={{ touchAction: "pan-y" }}
            className={`group relative cursor-grab overflow-hidden rounded-[20px] border border-line bg-mint-200 shadow-sm active:cursor-grabbing ${item.span}`}>
            <img
              src={item.url}
              srcSet={webpSet(item.url, [360, 640], 900)}
              sizes={item.span.startsWith("col-span-2") ? SIZES_WIDE : SIZES_NORMAL}
              alt={`${item.desc} — ${item.title}`}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="size-full select-none object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/30 to-transparent p-2.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:p-3">
              <h3 className="text-xs font-medium !text-white sm:text-sm">{item.title}</h3>
              <p className="text-[10px] text-white/70 sm:text-xs">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Foto ${selected.title}`}
            onClick={() => setSelected(null)}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/90 p-4 pb-24 backdrop-blur-md sm:p-8 sm:pb-24">
            <motion.div
              key={selected.id}
              onClick={(e) => e.stopPropagation()}
              initial={reduce ? false : { scale: 0.96, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={reduce ? undefined : { scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.6 }}
              className="relative flex max-h-[80vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-ink-950 shadow-float">
              <img
                src={selected.url}
                alt={`${selected.desc} — ${selected.title}`}
                className="max-h-[68vh] w-full bg-ink-950 object-contain"
              />
              <div className="bg-gradient-to-t from-black/70 to-black/20 px-4 py-3 text-white sm:px-5">
                <h3 className="text-base font-semibold !text-white sm:text-lg">{selected.title}</h3>
                <p className="text-xs text-white/75 sm:text-sm">{selected.desc}</p>
              </div>
            </motion.div>

            <motion.button
              type="button"
              autoFocus
              aria-label="Tutup foto"
              onClick={(e) => { e.stopPropagation(); setSelected(null); }}
              whileHover={reduce ? undefined : { scale: 1.1 }}
              whileTap={reduce ? undefined : { scale: 0.9 }}
              className="absolute right-4 top-4 z-[80] grid size-10 cursor-pointer place-items-center rounded-full bg-white/10 text-2xl leading-none text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:right-6 sm:top-6">
              ×
            </motion.button>

            <motion.div
              drag
              dragMomentum={false}
              dragElastic={0.05}
              onClick={(e) => e.stopPropagation()}
              className="fixed bottom-4 left-1/2 z-[70] -translate-x-1/2 touch-none">
              <div className="flex items-center -space-x-2 rounded-2xl border border-white/20 bg-white/15 px-3 py-2 shadow-float backdrop-blur-xl">
                {items.map((item, i) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    aria-label={`Tampilkan ${item.title}`}
                    onClick={() => setSelected(item)}
                    initial={false}
                    animate={reduce ? undefined : {
                      scale: selected.id === item.id ? 1.18 : 1,
                      rotate: selected.id === item.id ? 0 : i % 2 === 0 ? -8 : 8,
                      y: selected.id === item.id ? -6 : 0,
                    }}
                    whileHover={reduce ? undefined : { scale: 1.25, rotate: 0, y: -8 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    style={{ zIndex: selected.id === item.id ? 30 : items.length - i }}
                    className={`relative size-8 shrink-0 cursor-pointer overflow-hidden rounded-lg sm:size-10 ${
                      selected.id === item.id ? "ring-2 ring-white" : "hover:ring-2 hover:ring-white/40"
                    }`}>
                    <img src={webpVariant(item.url, 360)} width={360} height={240} alt="" loading="lazy" draggable={false} className="size-full object-cover" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
