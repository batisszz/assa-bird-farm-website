"use client";
import { useState } from "react";
import { Icon } from "./Sprite";
import WaLink from "./WaLink";
import { MSG, waUrl } from "@/lib/config";

const interests = ["Anakan", "Remaja", "Burung jadi", "Pasangan", "Indukan"];
const input = "h-[52px] rounded-[14px] border-[1.5px] border-line bg-white px-4 text-base font-normal text-ink-700 outline-none transition-colors focus:border-green-900";

// Form hanya menyusun pesan lalu membuka WhatsApp. Tidak ada data yang dikirim atau disimpan di server.
export default function LeadForm() {
  const [minat, setMinat] = useState(interests[0]);
  return (
    <form
      className="grid gap-3.5 rounded-[20px] bg-white p-5 text-ink-700 lg:p-6"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        window.open(waUrl(MSG.form(String(f.get("nama")), String(f.get("alamat")), minat)), "_blank", "noopener");
      }}
    >
      <label className="grid gap-1.5 text-sm font-semibold text-ink-950">Nama<input className={input} type="text" name="nama" required autoComplete="name" /></label>
      <label className="grid gap-1.5 text-sm font-semibold text-ink-950">Alamat<input className={input} type="text" name="alamat" required autoComplete="address-level2" placeholder="Kecamatan atau kota" /></label>
      <fieldset className="border-0 p-0">
        <legend className="mb-1.5 text-sm font-semibold text-ink-950">Minat</legend>
        <div className="flex flex-wrap gap-2">
          {interests.map((i) => (
            <label key={i} className="block">
              <input className="peer sr-only" type="radio" name="minat" value={i} checked={minat === i} onChange={() => setMinat(i)} />
              <span className="flex min-h-11 cursor-pointer items-center rounded-full border-[1.5px] border-line px-4 text-sm font-medium transition-colors peer-checked:border-green-900 peer-checked:bg-green-900 peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-green-700">{i}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <button className="btn btn-wa whitespace-nowrap !px-4" type="submit"><Icon n="wa" />Kirim lewat WhatsApp</button>
      <WaLink className="text-center text-sm font-semibold text-green-700" message={MSG.hello}>Chat langsung tanpa isi form</WaLink>
    </form>
  );
}
