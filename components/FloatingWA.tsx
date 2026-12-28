"use client";
import WaLink from "./WaLink";
import { Icon } from "./Sprite";
import { MSG } from "@/lib/config";

// Tombol WhatsApp melayang: selalu terlihat, bulat ikon-saja seperti desktop.
export default function FloatingWA() {
  return (
    <WaLink
      message={MSG.hello}
      label="Chat WhatsApp dengan Assa Bird Farm"
      className="btn btn-wa fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-[15] !size-12 !min-h-0 !p-0 shadow-float lg:bottom-6 lg:right-6 lg:!size-[60px]"
    >
      <Icon n="wa" className="!size-5 lg:!size-[26px]" />
    </WaLink>
  );
}
