export const SITE = {
  name: "Assa Bird Farm",
  phone: "6282314838485",
  phoneLabel: "0823 1483 8485",
  address: "Jl. Wonosobo - Purworejo No.45, Sidodadi, Kec. Sapuran, Kab. Wonosobo, Jawa Tengah 56373",
  hours: "06.00-22.00",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};
export const waUrl = (m: string) => `https://wa.me/${SITE.phone}?text=${encodeURIComponent(m)}`;
export const MSG = {
  hello: "Halo Assa Bird Farm, saya tertarik dengan burung murai batu. Boleh tanya-tanya?",
  visit: "Halo Assa Bird Farm, saya ingin datang ke kandang. Boleh tanya jam dan arah?",
  bird: (n: string) => `Halo Assa Bird Farm, saya tertarik dengan ${n}. Apakah masih tersedia?`,
  form: (nama: string, alamat: string, minat: string) =>
    `Halo Assa Bird Farm, saya ${nama} dari ${alamat}. Saya tertarik dengan ${minat}. Mohon info lebih lanjut.`,
};
