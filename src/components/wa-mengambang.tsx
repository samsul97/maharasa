import { useEffect, useState } from "react";

import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { WA_LINK } from "@/lib/kontak";

/** Muncul setelah header terlewati, karena header sudah punya tombol WhatsApp. */
export function WaMengambang() {
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const hitung = () => setTampil(window.scrollY > 320);
    hitung();
    window.addEventListener("scroll", hitung, { passive: true });
    return () => window.removeEventListener("scroll", hitung);
  }, []);

  if (!tampil) return null;
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noreferrer"
      aria-label="Tanya lewat WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-xl motion-safe:animate-in motion-safe:fade-in-0"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
