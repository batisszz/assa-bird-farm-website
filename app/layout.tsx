import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/config";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

const title = "Assa Bird Farm | Penangkaran Murai Batu Wonosobo";
const description = "Penangkaran murai batu di Sapuran, Wonosobo. Trah jelas dari indukan sendiri, bisa dilihat langsung di kandang. Chat WhatsApp untuk info burung.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title, description,
  keywords: ["penangkaran murai batu Wonosobo", "jual murai batu Wonosobo", "murai batu Sapuran", "burung murai batu Jawa Tengah"],
  openGraph: { title, description, type: "website", locale: "id_ID", siteName: SITE.name },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#003A0B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={hanken.variable}>
      <body>
        <div className="progress fixed inset-x-0 top-0 z-30 h-[3px] origin-left bg-green-700" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
