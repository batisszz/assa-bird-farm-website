import { waUrl } from "@/lib/config";

// Tautan WhatsApp biasa (server component): tanpa JavaScript tambahan.
export default function WaLink({ message, className, label, children }: {
  message: string; className?: string; label?: string; children: React.ReactNode;
}) {
  return <a className={className} href={waUrl(message)} target="_blank" rel="noopener" aria-label={label}>{children}</a>;
}
