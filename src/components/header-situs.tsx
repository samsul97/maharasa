import { Link } from "@tanstack/react-router";

import logo from "@/assets/maharasa-alfa99.webp";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { WA_LINK } from "@/lib/kontak";

/** Header ringkas: logo, satu tautan ke halaman lainnya, dan WhatsApp. */
export function HeaderSitus({ halaman }: { halaman: "beranda" | "katalog" }) {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 pt-4 sm:pt-6">
      <Link to="/" className="shrink-0">
        <img
          src={logo}
          alt="Maharasa by Alfa 99, ke beranda"
          width={320}
          height={266}
          className="h-16 w-auto sm:h-24"
        />
      </Link>
      <div className="flex items-center gap-3 font-semibold sm:gap-5">
        <Link
          to={halaman === "beranda" ? "/katalog" : "/"}
          className="inline-flex min-h-11 items-center px-2 text-primary underline decoration-gold decoration-2 underline-offset-8 hover:decoration-primary"
        >
          {halaman === "beranda" ? "Katalog" : "Beranda"}
        </Link>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 text-sm text-whatsapp-foreground sm:px-5 sm:text-base"
        >
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp
        </a>
      </div>
    </header>
  );
}
