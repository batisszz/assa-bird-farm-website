"use client";
import { useEffect, useState } from "react";
import WaLink from "./WaLink";
import { Icon } from "./Sprite";
import { MSG } from "@/lib/config";
import { webpSet } from "@/lib/img";

const links = [["beranda", "Beranda"], ["tentang", "Tentang"], ["burung", "Burung"], ["prestasi", "Prestasi"], ["testimoni", "Testimoni"], ["lokasi", "Lokasi"], ["faq", "FAQ"]];
const spyIds = ["beranda", "tentang", "burung", "prestasi", "testimoni", "lokasi", "faq"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("beranda");

  useEffect(() => {
    let raf = 0;
    const f = () => {
      raf = 0;
      setScrolled(scrollY > 8);
      const line = scrollY + 120;
      let cur = spyIds[0];
      for (const id of spyIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + scrollY <= line) cur = id;
      }
      setActive(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(f); };
    f();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px)");
    const f = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);

  const bar = "absolute left-0 h-[1.5px] w-5 rounded-full bg-current transition-[transform,opacity] duration-300 ease-[var(--ease-out-soft)]";

  return (
    <>
      <header className={`sticky top-0 z-20 border-b bg-white transition-colors ${scrolled ? "border-line" : "border-transparent"}`}>
        <div className="wrap flex h-16 items-center justify-between lg:h-[76px]">
          <a href="#beranda" aria-label="Assa Bird Farm"><img src="/logo.webp" srcSet={webpSet("/logo.webp", [180, 320], 560)} sizes="(min-width:1024px) 158px, 124px" width={560} height={199} alt="Assa Bird Farm" className="h-11 w-auto lg:h-14" /></a>
          <nav className="hidden gap-7 text-[15px] font-medium lg:flex" aria-label="Menu utama">
            {links.map(([id, t]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} className={`transition-colors hover:text-green-700 ${active === id ? "text-green-700" : ""}`}>{t}</a>
            ))}
          </nav>
          <div className="flex items-center">
            <WaLink className="btn btn-wa !min-h-11 !px-[18px]" message={MSG.hello}><Icon n="wa" />Chat</WaLink>
            <button
              type="button"
              className="relative ml-2 grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-white text-ink-950 transition-colors active:bg-mint-100 lg:hidden"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen(!open)}
            >
              <span className="relative block h-4 w-5">
                <span className={`${bar} top-[1px] ${open ? "translate-y-[6px] rotate-45" : ""}`} />
                <span className={`${bar} top-[7px] ${open ? "opacity-0" : ""}`} />
                <span className={`${bar} top-[13px] ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-x-0 bottom-0 top-16 z-[19] lg:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open} inert={!open}>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Tutup menu"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 cursor-default bg-ink-950/45 backdrop-blur-[3px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <nav
          id="menu-mobile"
          aria-label="Menu mobile"
          className={`absolute inset-x-3 top-2 origin-top rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,var(--color-green-900),#002908)] p-3 text-white shadow-float transition-[transform,opacity] duration-300 ease-[var(--ease-out-soft)] ${open ? "translate-y-0 scale-100 opacity-100" : "-translate-y-3 scale-[.97] opacity-0"}`}
        >
          <div className="flex flex-col">
            {links.map(([id, t], i) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active === id ? "true" : undefined}
                style={{ transitionDelay: open ? `${70 + i * 35}ms` : "0ms" }}
                className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-[18px] font-medium transition-[opacity,transform,background-color,color] duration-300 ease-[var(--ease-out-soft)] ${open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"} ${active === id ? "bg-mint-200 text-green-900" : "text-white/90 hover:bg-white/10"}`}
              >
                <span className={`w-5 text-[11px] font-semibold tabular-nums ${active === id ? "text-green-700/70" : "text-mint-200/50"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span>{t}</span>
                {active === id
                  ? <span className="ml-auto size-1.5 rounded-full bg-green-700" />
                  : <Icon n="rt" className="ml-auto !size-4 opacity-35 transition-transform group-hover:translate-x-0.5" />}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
