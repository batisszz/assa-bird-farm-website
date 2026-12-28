"use client";
import { useState } from "react";
import { Icon } from "./Sprite";

export default function TestimonialGallery({ reviews }: { reviews: string[] }) {
  const [all, setAll] = useState(false);

  const card = (t: string, i: number, dup = false) => (
    <figure
      key={`${dup ? "dup-" : ""}${i}`}
      style={all ? { animationDelay: `${Math.min(i, 5) * 70}ms` } : undefined}
      className={`flex shrink-0 flex-col rounded-[20px] border border-line bg-white p-6 ${
        all ? "w-full reveal-grid" : "w-[min(82vw,320px)] sm:w-[360px] lg:w-[380px]"
      }`}>
      <Icon n="qt" className="!size-7 text-green-700" />
      <p className="my-3 mb-4 text-ink-950">{t}</p>
      <small className="mt-auto text-sm text-ink-500">Pembeli Assa Bird Farm</small>
    </figure>
  );

  return (
    <>
      {all ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((t, i) => card(t, i))}
        </div>
      ) : (
        <div className="marquee-mask marquee reveal-grid overflow-hidden py-1">
          <div className="marquee-track marquee-slow flex w-max items-stretch">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1 ? true : undefined}>
                {reviews.map((t, i) => card(t, i, copy === 1))}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 flex justify-center">
        <button type="button" className="btn btn-dk" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Tampilkan lebih sedikit" : "Lihat semua ulasan"}
        </button>
      </div>
    </>
  );
}
