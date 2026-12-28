// DATA CONTOH. Di tahap berikutnya diganti dengan data dari database (Supabase) yang diisi lewat panel admin.
const B = "/images/birds/";
export const IMG = {
  heroWide: "/images/hero.webp",
  about: "/images/about.webp",
  thumbs: [`${B}a04.webp`, `${B}a05.webp`, `${B}a08.webp`],
};
const pos = ["50% 45%", "50% 40%", "50% 50%", "50% 42%"];

export type Bird = { id: string; code: string; phase: string; sex: string; ring: boolean; lineage: string; image: string; pos: string; visible: boolean };
const rows: [string, string, string][] = [
  ["A01", "Anakan", "Jantan"], ["A02", "Remaja", "Jantan"], ["A03", "Burung jadi", "Jantan"], ["A04", "Pasangan", "Jantan dan betina"], ["A05", "Indukan", "Betina"],
  ["A06", "Remaja", "Jantan"], ["A07", "Anakan", "Betina"], ["A08", "Burung jadi", "Jantan"], ["A09", "Remaja", "Jantan"], ["A10", "Anakan", "Jantan"],
];
export const birds: Bird[] = rows.map(([code, phase, sex], i) => ({
  id: code, code, phase, sex, ring: true, lineage: "Trah dari indukan sendiri", image: `${B}a${String(i + 1).padStart(2, "0")}.webp`, pos: pos[i % 4], visible: true,
}));

export const reviews: string[] = [
  "Burung sampai dalam kondisi sehat dan aktif. Proses chat-nya juga enak dan jelas.",
  "Datang langsung ke kandang, burungnya terawat dan sesuai yang diceritakan.",
  "Anakan tumbuh bagus dan mentalnya berani. Penjual ramah dan mau menjawab banyak pertanyaan.",
  "Responsnya cepat lewat WhatsApp. Saya jadi tenang karena bisa lihat kandangnya.",
  "Trah indukan dijelaskan dengan jujur. Cocok untuk yang mau mulai ternak.",
  "Burung jadi sesuai kebutuhan lomba, mental stabil dan suara jelas.",
  "Pelayanan sopan dan tidak memaksa. Burung sehat sampai rumah.",
  "Sudah dua kali beli di sini dan tidak pernah kecewa.",
  "Kandangnya bersih dan burungnya aktif. Dijelaskan juga cara merawat di rumah.",
  "Anakan yang saya beli cepat beradaptasi dan mulai berkicau.",
];
export const achievements = Array.from({ length: 9 }, (_, i) => ({
  id: i, image: `/images/prestasi/${String(i + 1).padStart(2, "0")}.webp`, pos: pos[i % 3], alt: "Murai batu Assa Bird Farm",
}));
export const steps = [
  { n: 1, t: "Memilih indukan", d: "Indukan dipilih dari burung sehat dengan suara dan mental yang baik.", img: "/images/steps/step-1.webp", pos: "50% 50%", variants: [320], w: 450 },
  { n: 3, t: "Melatih mental dan suara", d: "Burung dibiasakan agar tenang, berani, dan rajin berkicau.", img: "/images/steps/step-3.webp", pos: "10% 50%", variants: [320, 480, 640], w: 900 },
  { n: 2, t: "Merawat anakan", d: "Anakan dipantau sejak menetas dengan pakan dan kandang yang bersih.", img: "/images/steps/step-2.webp", pos: "50% 50%", variants: [320, 480, 640], w: 900 },
  { n: 4, t: "Memeriksa kondisi", d: "Kondisi burung dicek sebelum diserahkan kepada pembeli.", img: "/images/steps/step-4.webp", pos: "50% 50%", variants: [320, 480, 640], w: 900 },
];
export const faqs: [string, string][] = [
  ["Apakah harga bisa dilihat di website?", "Harga ditanyakan langsung lewat WhatsApp karena stok dan kondisi burung selalu berubah."],
  ["Apakah burung bisa dilihat langsung di kandang?", "Bisa. Datang pada jam buka 06.00-22.00, dan chat dulu supaya kami siap menyambut."],
  ["Bagaimana cara membeli?", "Hubungi langsung lewat WhatsApp. Pembayaran dan pengiriman dibahas saat chat."],
  ["Apakah burung bergaransi?", "Ada garansi. Detailnya dijelaskan saat chat."],
  ["Apakah burung punya ring?", "Ya, ring bervariasi."],
  ["Apakah ada pasangan atau indukan?", "Tergantung kondisi kandang. Tanyakan langsung lewat WhatsApp."],
];
