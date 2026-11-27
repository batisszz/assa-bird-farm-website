// DATA CONTOH. Di tahap berikutnya diganti dengan data dari database (Supabase) yang diisi lewat panel admin.
const WM = "https://upload.wikimedia.org/wikipedia/commons/thumb/";
const male = (w: number) => `${WM}9/98/Copsychus_malabaricus_male_-_Khao_Yai.jpg/${w}px-Copsychus_malabaricus_male_-_Khao_Yai.jpg`;
const female = (w: number) => `${WM}0/0f/Copsychus_malabaricus_-_Khao_Yai.jpg/${w}px-Copsychus_malabaricus_-_Khao_Yai.jpg`;
const E1 = "https://beta-repo.eol.org/data/media/d5/a7/8e/509.22a319fd7a59b91ebbaa6b5e05681373.580x360.jpg";
const E2 = "https://beta-repo.eol.org/data/media/e9/1b/b6/509.fc1a3b706aaf2a9d736576805330eabc.580x360.jpg";
export const IMG = { heroWide: male(1280), male500: male(500), female500: female(500), female960: female(960), thumbs: [male(330), female(330), E1], e1: E1, e2: E2 };
const pool = [IMG.male500, IMG.female500, E1, E2];
const pos = ["50% 40%", "30% 50%", "70% 45%"];

export type Bird = { id: string; code: string; phase: string; sex: string; ring: boolean; lineage: string; image: string; pos: string; visible: boolean };
const rows: [string, string, string][] = [
  ["A01", "Anakan", "Jantan"], ["A02", "Remaja", "Jantan"], ["A03", "Burung jadi", "Jantan"], ["A04", "Pasangan", "Jantan dan betina"], ["A05", "Indukan", "Betina"],
  ["A06", "Remaja", "Jantan"], ["A07", "Anakan", "Betina"], ["A08", "Burung jadi", "Jantan"], ["A09", "Remaja", "Jantan"], ["A10", "Anakan", "Jantan"],
];
export const birds: Bird[] = rows.map(([code, phase, sex], i) => ({
  id: code, code, phase, sex, ring: true, lineage: "Trah dari indukan sendiri", image: pool[i % 4], pos: pos[i % 3], visible: true,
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
export const achievements = Array.from({ length: 9 }, (_, i) => ({ id: i, image: pool[(i + 1) % 4], pos: pos[i % 3], alt: "Foto prestasi lomba (contoh)" }));
export const steps = [
  { n: 1, t: "Memilih indukan", d: "Indukan dipilih dari burung sehat dengan suara dan mental yang baik.", img: IMG.male500 },
  { n: 3, t: "Melatih mental dan suara", d: "Burung dibiasakan agar tenang, berani, dan rajin berkicau.", img: E1 },
  { n: 2, t: "Merawat anakan", d: "Anakan dipantau sejak menetas dengan pakan dan kandang yang bersih.", img: IMG.female500 },
  { n: 4, t: "Memeriksa kondisi", d: "Kondisi burung dicek sebelum diserahkan kepada pembeli.", img: E2 },
];
export const faqs: [string, string][] = [
  ["Apakah harga bisa dilihat di website?", "Harga ditanyakan langsung lewat WhatsApp karena stok dan kondisi burung selalu berubah."],
  ["Apakah burung bisa dilihat langsung di kandang?", "Bisa. Datang pada jam buka 06.00-22.00, dan chat dulu supaya kami siap menyambut."],
  ["Bagaimana cara membeli?", "Hubungi langsung lewat WhatsApp. Pembayaran dan pengiriman dibahas saat chat."],
  ["Apakah burung bergaransi?", "Ada garansi. Detailnya dijelaskan saat chat."],
  ["Apakah burung punya ring?", "Ya, ring bervariasi."],
  ["Apakah ada pasangan atau indukan?", "Tergantung kondisi kandang. Tanyakan langsung lewat WhatsApp."],
];
