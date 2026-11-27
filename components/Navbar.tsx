"use client";
import { useEffect, useState } from "react";
import WaLink from "./WaLink";
import { Icon } from "./Sprite";
import { MSG } from "@/lib/config";

const links = [["tentang", "Tentang"], ["burung", "Burung"], ["prestasi", "Prestasi"], ["testimoni", "Testimoni"], ["lokasi", "Lokasi"], ["faq", "FAQ"]];
const dot = "before:mr-2 before:inline-block before:size-1.5 before:rounded-full before:bg-green-700 before:align-middle before:content-['']";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(scrollY > 8);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <header className={`sticky top-0 z-20 border-b bg-white transition-colors ${scrolled ? "border-line" : "border-transparent"}`}>
        <div className="wrap flex h-16 items-center justify-between lg:h-[76px]">
          <a href="#beranda" aria-label="Assa Bird Farm"><img src="/logo.png" width={560} height={196} alt="Assa Bird Farm" className="h-11 w-auto lg:h-14" /></a>
          <nav className="hidden gap-7 text-[15px] font-medium lg:flex" aria-label="Menu utama">
            <a className={dot} href="#beranda">Beranda</a>
            {links.map(([id, t]) => <a key={id} href={`#${id}`} className="transition-colors hover:text-green-700">{t}</a>)}
          </nav>
          <div className="flex items-center">
            <WaLink className="btn btn-wa !min-h-11 !px-[18px]" message={MSG.hello}><Icon n="wa" />Chat</WaLink>
            <button className="ml-2 grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-white text-ink-950 lg:hidden" aria-label="Buka menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <Icon n="mn" className="!size-6" />
            </button>
          </div>
        </div>
      </header>
      <div className={`fixed inset-x-0 bottom-0 top-16 z-[19] flex-col gap-1.5 bg-green-900 px-6 py-8 lg:hidden ${open ? "flex" : "hidden"}`} onClick={() => setOpen(false)}>
        {links.map(([id, t]) => <a key={id} href={`#${id}`} className="py-2.5 text-2xl font-medium text-white">{t}</a>)}
      </div>
    </>
  );
}
