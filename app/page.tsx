import Sprite, { Icon } from "@/components/Sprite";
import Navbar from "@/components/Navbar";
import FloatingWA from "@/components/FloatingWA";
import MotionInit from "@/components/MotionInit";
import WaLink from "@/components/WaLink";
import BirdGallery from "@/components/BirdGallery";
import PrestasiGallery from "@/components/PrestasiGallery";
import TestimonialGallery from "@/components/TestimonialGallery";
import LeadForm from "@/components/LeadForm";
import { SITE, MSG } from "@/lib/config";
import { IMG, birds, reviews, achievements, steps, faqs } from "@/lib/data";
import { webpSet, webpVariant } from "@/lib/img";

const mapQ = encodeURIComponent("Jl. Wonosobo - Purworejo No.45, Sapuran, Wonosobo");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "Store"],
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
      alternateName: "Assa BF",
      description: "Penangkaran murai batu di Sapuran, Wonosobo. Burung dari indukan sendiri dengan trah jelas, bisa dilihat langsung di kandang.",
      url: SITE.url,
      logo: `${SITE.url}/icon-512.png`,
      image: [`${SITE.url}/og.jpg`, `${SITE.url}/images/hero.webp`, `${SITE.url}/images/about.webp`],
      telephone: `+${SITE.phone}`,
      founder: { "@type": "Person", name: "Prastyono" },
      knowsAbout: ["Murai batu", "Penangkaran murai batu", "Perawatan anakan murai batu"],
      areaServed: [
        { "@type": "City", name: "Wonosobo" },
        { "@type": "AdministrativeArea", name: "Jawa Tengah" },
        { "@type": "Country", name: "Indonesia" },
      ],
      address: { "@type": "PostalAddress", streetAddress: "Jl. Wonosobo - Purworejo No.45, Sidodadi", addressLocality: "Sapuran", addressRegion: "Jawa Tengah", postalCode: "56373", addressCountry: "ID" },
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "06:00", closes: "22:00" }],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "id-ID",
      publisher: { "@id": `${SITE.url}/#business` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

const perks = [
  ["lf", "Indukan terpilih", "Anakan lahir dari indukan sendiri."],
  ["ok", "Trah jelas", "Garis keturunan bisa ditanyakan."],
  ["hh", "Perawatan harian", "Dirawat rutin oleh keluarga."],
  ["ok", "Garansi", "Ada garansi, dijelaskan saat chat."],
];
const R = "data-reveal";
const rise = (d: string) => `animate-rise [animation-delay:${d}]`;

export default function Home() {
  const visibleBirds = birds.filter((b) => b.visible);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Sprite />
      <a className="absolute -left-[999px] top-2 z-50 rounded-full bg-white px-4 py-2.5 focus:left-2" href="#tentang">Lewati ke konten</a>
      <Navbar />
      <main>
        {/* HERO (gaya Grostore) */}
        <section id="beranda" className="torn-bottom relative isolate flex min-h-[min(600px,calc(100svh-64px))] items-end overflow-hidden bg-green-900 pb-24 pt-12 text-white lg:min-h-[640px] lg:items-center lg:pb-[88px] lg:pt-16">
          <div className="hero-media absolute inset-x-0 -top-20 bottom-0 -z-20">
            <img src={IMG.heroWide} srcSet={webpSet(IMG.heroWide, [960, 1280, 1600], 1920)} sizes="(min-width:1024px) 100vw, 900px" width={1280} height={853} alt="Murai batu koleksi Assa Bird Farm di Sapuran, Wonosobo" fetchPriority="high" className="size-full animate-settle object-cover object-[62%_40%]" />
          </div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(0,58,11,.94),rgba(0,58,11,.6)_55%,rgba(0,58,11,.2))] lg:bg-[linear-gradient(90deg,rgba(0,58,11,.92),rgba(0,58,11,.66)_45%,rgba(0,58,11,.2))]" />
          <div className="wrap">
            <div className={`inline-flex items-center gap-2.5 text-[15px] font-medium tracking-[.04em] ${rise(".05s")}`}>
              <i className="grid size-7 place-items-center rounded-full bg-mint-100 text-green-900"><Icon n="bd" className="!size-4" /></i>
              Penangkaran murai batu di Sapuran, Wonosobo
            </div>
            <h1 className={`mb-4 mt-[18px] max-w-[12ch] text-[40px] font-semibold leading-[1.04] tracking-[-.03em] !text-white lg:max-w-[9em] lg:text-[72px] ${rise("0s")}`}>Murai batu dari kandang sendiri, trah jelas.</h1>
            <p className={`max-w-[52ch] text-[17px] text-white/85 lg:text-[19px] ${rise(".25s")}`}>Lebih dari 5 tahun beternak di Assa Bird Farm. Setiap burung punya karakter dan pesonanya sendiri. Hubungi kami untuk melihat koleksi burung terbaik secara langsung.</p>
            <div className={`my-7 flex flex-col gap-3 sm:flex-row ${rise(".35s")}`}>
              <WaLink className="btn btn-wa" message={MSG.hello}><Icon n="wa" />Hubungi Kami</WaLink>
              <a className="btn btn-ol" href="#burung">Lihat burung</a>
            </div>
            <a className={`mt-2 flex items-center gap-3 text-sm lg:absolute lg:bottom-[72px] lg:right-[max(20px,calc(50%-620px))] lg:mt-0 ${rise(".45s")}`} href="#burung">
              <span className="flex">{IMG.thumbs.map((s, i) => <img key={i} src={webpVariant(s, 160)} width={48} height={48} alt="" decoding="async" className="-ml-3.5 size-12 rounded-full border-[3px] border-white bg-mint-200 object-cover first:ml-0" />)}</span>
              Lihat burung tersedia
            </a>
          </div>
        </section>

        <section className="sec wrap">
          <p {...{ [R]: "" }} className="statement max-w-[24em] text-[26px] font-medium leading-[1.2] tracking-[-.02em] lg:text-[44px]">Setiap murai batu kami tumbuh dari indukan sendiri, dirawat tiap hari, dan boleh kamu lihat langsung di kandang sebelum memutuskan.</p>
        </section>

        <section id="tentang" className="wrap">
          <div className="grid gap-7 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-14">
            <img {...{ [R]: "" }} src={IMG.about} srcSet={webpSet(IMG.about, [480, 800], 926)} sizes="(min-width:1024px) 710px, calc(100vw - 40px)" width={926} height={835} alt="Murai batu dari penangkaran Assa Bird Farm, Sapuran, Wonosobo" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-[28px] bg-mint-200 object-cover" />
            <div {...{ [R]: "" }}>
              <h2 className="text-[22px] font-semibold">Tentang kami</h2>
              <div className="mt-3.5 max-w-[62ch] space-y-4 text-justify">
                <p>Berawal dari hobi dan ketekunan belajar langsung di lapangan, Assa Bird Farm telah tumbuh selama lebih dari 5 tahun menjadi penangkaran burung Murai Batu terpercaya di Sapuran, Wonosobo. Dari yang semula hanya hobi rumahan, kini Assa Bird Farm berkembang dengan deretan kandang ternak aktif yang terawat.</p>
                <p>Seluruh burung yang kami hadirkan berasal dari indukan sendiri dengan trah dan silsilah yang jelas dari generasi ke generasi. Bagi kami, kualitas tidak lahir secara kebetulan—mulai dari pemilihan indukan hingga perawatan harian, semuanya ditangani langsung oleh Bapak Prastyono bersama keluarga.</p>
                <p>Hasilnya adalah burung Murai Batu dengan asal-usul genetik yang terukur, terawat, dan siap menjadi pilihan tepercaya bagi penghobi maupun kolektor yang mengutamakan kejelasan trah.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="sec wrap">
          <div className="grid grid-cols-2" data-reveal-group>
            {[[`5`, "Tahun<br>beternak"], [`${visibleBirds.length}`, "Burung<br>tersedia"]].map(([n, l], i) => (
              <div key={i} {...{ [R]: "" }} className={`flex flex-col gap-1 border-t border-line py-6 lg:flex-row lg:items-start lg:gap-3 lg:border-0 lg:border-l lg:px-10 lg:py-0 lg:first:border-l-0 lg:first:pl-0 ${i === 1 ? "border-l pl-5 lg:pl-10" : ""}`}>
                <b className="text-[52px] font-medium leading-none tracking-[-.04em] text-ink-950 sm:text-[64px] lg:text-[128px]">{n}<sup className="align-top text-[.35em]">+</sup></b>
                <small className="text-sm leading-[1.4] text-ink-500 lg:pt-2" dangerouslySetInnerHTML={{ __html: l }} />
              </div>
            ))}
          </div>
        </section>

        <section className="wrap">
          <h2 className="sr-only">Keunggulan kami</h2>
          <div className="grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-0" data-reveal-group>
            {perks.map(([ic, t, d], i) => (
              <div key={i} {...{ [R]: "" }} className="grid grid-cols-[36px_1fr] gap-x-4 gap-y-0.5 border-t border-line py-6 lg:block lg:border-t-0 lg:border-l lg:px-7 lg:py-1 lg:first:border-l-0 lg:first:pl-0">
                <Icon n={ic} className="row-span-2 mt-0.5 !size-8 !stroke-[1.5] text-green-700 lg:mb-4 lg:!size-9" />
                <h3 className="text-[19px] font-semibold lg:text-xl">{t}</h3>
                <p className="text-[15px] leading-normal">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* KATALOG */}
        <section id="burung" className="sec wrap">
          <div className="text-center" {...{ [R]: "" }}>
            <h2 className="h2">Burung kami</h2>
            <p className="mx-auto mt-3 max-w-[54ch] text-ink-500">Semua burung di sini berasal dari indukan sendiri dan dirawat rutin setiap hari, jadi Anda bisa memilih dengan tenang.</p>
          </div>
          <div className="mt-10">
            <BirdGallery birds={visibleBirds} />
          </div>
        </section>

        {/* CARA MERAWAT */}
        <section id="rawat" className="sec bg-sage-100">
          <div className="wrap">
            <h2 className="h2 text-center" {...{ [R]: "" }}>Cara kami merawat burung</h2>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:items-stretch" data-reveal-group>
              {[steps.slice(0, 2), steps.slice(2)].map((pair, k) => (
                <div key={k} {...{ [R]: "" }} className="rounded-[20px] border border-line bg-white px-3 sm:px-6 lg:flex lg:flex-col lg:justify-around lg:px-8">
                  {pair.map((s) => (
                    <div key={s.n} className="grid gap-3 border-line py-5 not-first:border-t sm:gap-5 sm:py-7 lg:grid-cols-[1fr_168px] lg:items-center lg:gap-7 lg:py-8">
                      <div><span className="chip !px-2 !text-[11px] sm:!px-3 sm:!text-[13px]">Langkah {s.n}</span><h3 className="mb-1.5 mt-3 text-base font-semibold leading-tight sm:text-xl">{s.t}</h3><p className="text-[13px] sm:text-[15px]">{s.d}</p></div>
                      <img src={s.img} srcSet={webpSet(s.img, s.variants, s.w)} sizes="(min-width:1024px) 168px, (min-width:600px) calc(50vw - 76px), calc(50vw - 50px)" style={{ objectPosition: s.pos }} width={500} height={333} alt={`Langkah ${s.n}: ${s.t}`} loading="lazy" decoding="async" className="aspect-[3/2] w-full rounded-xl bg-mint-200 object-cover sm:rounded-2xl lg:aspect-square" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRESTASI */}
        <section id="prestasi" className="sec wrap">
          <h2 className="h2 text-center" {...{ [R]: "" }}>Prestasi kami</h2>
          <div className="mt-10">
            <PrestasiGallery achievements={achievements} />
          </div>
        </section>

        {/* TESTIMONI */}
        <section id="testimoni" className="sec wrap">
          <h2 className="h2 text-center" {...{ [R]: "" }}>Kata pembeli kami</h2>
          <div className="mt-10">
            <TestimonialGallery reviews={reviews} />
          </div>
        </section>

        {/* LOKASI */}
        <section id="lokasi" className="sec bg-sage-100">
          <div className="wrap">
            <h2 className="h2 text-center" {...{ [R]: "" }}>Datang ke kandang kami</h2>
            <div className="mt-10 grid gap-4 lg:grid-cols-[3fr_2fr]" {...{ [R]: "" }}>
              <iframe title="Peta Assa Bird Farm" loading="lazy" src={`https://www.google.com/maps?q=${mapQ}&output=embed`} className="h-80 w-full rounded-[28px] border-0 bg-mint-200 lg:h-[460px]" />
              <div className="grid content-start gap-3.5 rounded-3xl bg-white p-7">
                <h3 className="text-[22px] font-semibold">{SITE.name}</h3>
                <div className="flex items-start gap-3"><Icon n="pin" className="mt-0.5 shrink-0 text-green-700" /><span>{SITE.address}</span></div>
                <div className="flex items-start gap-3"><Icon n="clk" className="mt-0.5 shrink-0 text-green-700" /><span>Buka setiap hari {SITE.hours}</span></div>
                <p>Hubungi kami supaya kami dapat menyambut anda.</p>
                <WaLink className="btn btn-wa" message={MSG.visit}><Icon n="wa" />Hubungi Kami</WaLink>
                <a className="btn btn-dk" href={`https://www.google.com/maps/search/?api=1&query=${mapQ}`} target="_blank" rel="noopener">Petunjuk arah</a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="sec wrap">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div {...{ [R]: "" }}>
              <h2 className="h2">Pertanyaan yang sering muncul</h2>
              <p className="mt-3 max-w-[40ch]">Jawaban singkat seputar burung dan kandang kami. Pertanyaan lain? Tanya langsung lewat WhatsApp.</p>
            </div>
            <div {...{ [R]: "" }}>
              {faqs.map(([q, a]) => (
                <details key={q} className="group mb-3 rounded-2xl border border-line bg-white open:bg-paper">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between px-5 text-[17px] font-semibold text-ink-950 after:text-2xl after:font-normal after:transition-transform after:duration-200 after:content-['+'] group-open:after:rotate-45 [&::-webkit-details-marker]:hidden">{q}</summary>
                  <p className="px-5 pb-5">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA AKHIR: selebar layar, gradasi ke hitam menuju footer */}
        <section data-cta className="torn-top relative overflow-hidden bg-[linear-gradient(180deg,#003A0B_0%,#003A0B_42%,#0E0F08_100%)] pb-[72px] pt-24 text-white lg:pb-24 lg:pt-[120px]">
          <div className="wrap grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div {...{ [R]: "" }}>
              <h2 className="h2 !text-white">Tertarik dengan murai batu kami?</h2>
              <p className="mb-6 mt-3 text-white/80">Chat langsung atau isi form singkat, lalu lanjut di WhatsApp.</p>
              <WaLink className="btn btn-wa" message={MSG.hello}><Icon n="wa" />Chat WhatsApp</WaLink>
            </div>
            <div {...{ [R]: "" }}><LeadForm /></div>
          </div>
        </section>
      </main>

      <footer className="overflow-hidden bg-ink-950 pb-24 pt-16 text-white/70">
        <div className="wrap">
          <p className="max-w-[36ch]">Penangkaran murai batu di Sapuran, Wonosobo. Trah jelas dari indukan sendiri.</p>
          <div aria-hidden="true" {...{ [R]: "" }} className="mt-11 select-none whitespace-nowrap bg-[linear-gradient(180deg,rgba(255,255,255,.2)_0%,rgba(255,255,255,.1)_45%,#0E0F08_95%)] bg-clip-text text-[min(21vw,270px)] font-semibold leading-[.85] tracking-[-.04em] text-transparent">ASSA BF</div>
          <div className="mt-12 grid grid-cols-2 gap-7 lg:grid-cols-4 [&_a]:block [&_a]:py-0.5 [&_a]:text-[15px] [&_a]:transition-colors [&_a:hover]:text-white [&_h3]:mb-2.5 [&_h3]:font-semibold [&_h3]:text-white">
            <div><h3>Menu</h3><a href="#tentang">Tentang</a><a href="#burung">Burung</a><a href="#testimoni">Testimoni</a></div>
            <div><h3>Burung</h3><a href="#burung">Katalog</a><a href="#prestasi">Prestasi</a><a href="#faq">FAQ</a></div>
            <div><h3>Lokasi</h3><a href="#lokasi">Jl. Wonosobo - Purworejo No.45, Sapuran</a><a href="#lokasi">Buka {SITE.hours}</a></div>
            <div><h3>Kontak</h3><a href={`https://wa.me/${SITE.phone}`}>{SITE.phoneLabel}</a><WaLink message={MSG.hello}>WhatsApp</WaLink></div>
          </div>
          <div className="mt-7 border-t border-white/10 pt-5 text-sm">© 2026 {SITE.name}</div>
        </div>
      </footer>
      <FloatingWA />
      <MotionInit />
    </>
  );
}
