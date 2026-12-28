import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { preload } from "react-dom";
import "./globals.css";
import { SITE } from "@/lib/config";
import { webpSet } from "@/lib/img";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

const title = "Assa Bird Farm | Penangkaran Murai Batu Wonosobo";
const description = "Penangkaran murai batu di Sapuran, Wonosobo. Trah jelas dari indukan sendiri, bisa dilihat langsung di kandang. Chat WhatsApp untuk info burung.";
const ogAlt = "Assa Bird Farm — Penangkaran Murai Batu di Sapuran, Wonosobo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: "%s | Assa Bird Farm" },
  description,
  applicationName: SITE.name,
  keywords: [
    "penangkaran murai batu Wonosobo",
    "jual murai batu Wonosobo",
    "murai batu Sapuran",
    "burung murai batu Jawa Tengah",
    "anakan murai batu Wonosobo",
    "indukan murai batu trah jelas",
    "Assa Bird Farm",
  ],
  authors: [{ name: SITE.name, url: "/" }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Hewan Peliharaan",
  alternates: { canonical: "/", languages: { "id-ID": "/" } },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: SITE.name,
    title,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: ogAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
  formatDetection: { telephone: false, address: false, email: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#003A0B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  preload("/images/hero.webp", {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: webpSet("/images/hero.webp", [960, 1280, 1600], 1920),
    imageSizes: "(min-width:1024px) 100vw, 900px",
  });
  return (
    <html lang="id" className={hanken.variable}>
      <body>
        <div className="progress fixed inset-x-0 top-0 z-30 h-[3px] origin-left bg-green-700" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
