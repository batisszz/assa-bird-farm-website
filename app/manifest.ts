import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — Penangkaran Murai Batu Wonosobo`,
    short_name: "Assa BF",
    description: "Penangkaran murai batu trah jelas di Sapuran, Wonosobo.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#003A0B",
    lang: "id",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
