import { Link } from "@tanstack/react-router";

import logo from "@/assets/maharasa-alfa99.webp";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { WA_LINK } from "@/lib/kontak";

const gaya =
  "inline-flex min-h-11 items-center rounded-full px-3 underline-offset-8 decoration-2 decoration-gold hover:text-primary sm:px-4";

/** Header yang sama untuk semua halaman. Di HP, tautan ke halaman yang sedang dibuka disembunyikan. */
export function HeaderSitus({ halaman }: { halaman: "beranda" | "katalog" }) {
  const tautan = (nama: typeof halaman) =>
    halaman === nama ? `${gaya} underline max-sm:hidden` : gaya;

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
      <nav aria-label="Utama" className="flex items-center text-sm font-semibold sm:text-base">
        <Link
          to="/"
          aria-current={halaman === "beranda" ? "page" : undefined}
          className={tautan("beranda")}
        >
          Beranda
        </Link>
        <Link
          to="/katalog"
          aria-current={halaman === "katalog" ? "page" : undefined}
          className={tautan("katalog")}
        >
          Katalog
        </Link>
        <Link to="/" hash="acara" className={`${gaya} max-[359px]:hidden`}>
          Untuk acara
        </Link>
        <Link to="/" hash="pesan" className={`${gaya} max-md:hidden`}>
          Cara pesan
        </Link>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noreferrer"
          className="ml-2 inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-whatsapp text-whatsapp-foreground sm:ml-3 sm:px-5"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span className="max-sm:sr-only">WhatsApp</span>
        </a>
      </nav>
    </header>
  );
}
