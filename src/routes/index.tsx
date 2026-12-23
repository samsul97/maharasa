import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MessageCircle,
  BookOpen,
  Star,
  Cake,
  Utensils,
  Package,
  Flower2,
  Mountain,
  MapPin,
  Clock,
  Instagram,
} from "lucide-react";
import { useState } from "react";

import { Harga, PopupFoto, TombolFoto } from "@/components/foto-kue";
import { HeaderSitus } from "@/components/header-situs";
import { GojekIcon, GrabIcon, ShopeeIcon } from "@/components/ikon-aplikasi";
import { WaMengambang } from "@/components/wa-mengambang";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { berfoto, KATALOG } from "@/data/katalog";
import {
  INSTAGRAM_LINK,
  MAPS_LINK,
  pesanKonsultasi,
  WA_LINK,
  WA_PHONE_DISPLAY,
  waLink,
} from "@/lib/kontak";
import { ALAMAT, DATA_TOKO, JAM_BUKA, jsonLd, seoHalaman } from "@/lib/situs";

import fotoPendiri from "@/assets/aldi-faisal.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seoHalaman({
      path: "/",
      judul: "Kue Tradisional, Snack Box & Tumpeng di Tangerang | Maharasa",
      deskripsi:
        "Toko kue tradisional di Modernland, Tangerang. 200+ pilihan kue dibuat fresh setiap hari, mulai Rp 1.500. Terima snack box, kue tampah, tumpeng, dan catering.",
    }),
    scripts: [jsonLd(DATA_TOKO)],
  }),
  component: Landing,
});

const GOFOOD_LINK =
  "https://gofood.co.id/jakarta/restaurant/alfa-99-modernland-hartono-raya-dfeef8d1-bede-47c5-814d-0e5cbdf158bd";
const GRABFOOD_LINK = "https://r.grab.com/g/2-1-6-CZEWLNBJE8M2HA";
const SHOPEEFOOD_LINK =
  "https://shopee.co.id/universal-link/now-food/shop/37235?deep_and_deferred=1&shareChannel=whatsapp";

const services = [
  {
    icon: Utensils,
    title: "Catering",
    desc: "Masakan tradisional untuk acara keluarga dan kantor",
  },
  {
    icon: Package,
    title: "Snack Box",
    desc: "Kue dan camilan dalam kotak untuk rapat, seminar, atau pengajian",
  },
  {
    icon: Flower2,
    title: "Kue Tampah Nusantara",
    desc: "Aneka kue ditata di tampah, untuk hantaran atau suguhan tamu",
  },
  {
    icon: Mountain,
    title: "Tumpeng Nusantara",
    desc: "Nasi tumpeng dengan lauknya untuk syukuran dan ulang tahun",
  },
];

const KUE_PILIHAN = [
  "dadar-gulung",
  "kueku-kecil",
  "nagasari-pisang",
  "gemblong-asli-bogor",
  "bika-ambon-bulat",
  "singkong-thailand",
];
const KUE_HERO = ["dadar-gulung", "kueku-kecil", "bika-ambon-bulat", "martabak-lumpia"];
const fotoHero = KUE_HERO.map((id) => KATALOG.filter(berfoto).find((k) => k.id === id)).filter(
  (k) => k !== undefined,
);

const menu = KATALOG.filter(berfoto)
  .filter((k) => KUE_PILIHAN.includes(k.id))
  .sort((a, b) => KUE_PILIHAN.indexOf(a.id) - KUE_PILIHAN.indexOf(b.id));

// Warna merek digelapkan sedikit supaya tulisan putih terbaca (kontras minimal 4,5:1).
const orderChannels = [
  {
    name: "WhatsApp",
    Icon: WhatsAppIcon,
    href: WA_LINK,
    color: "bg-whatsapp text-whatsapp-foreground",
  },
  {
    name: "GrabFood",
    Icon: GrabIcon,
    href: GRABFOOD_LINK,
    color: "bg-[#00803A] text-white",
    // Logonya berupa tulisan lebar, jadi perlu lebih besar supaya seimbang.
    ukuran: "h-16 w-16",
  },
  { name: "GoFood", Icon: GojekIcon, href: GOFOOD_LINK, color: "bg-[#D32F2F] text-white" },
  {
    name: "ShopeeFood",
    Icon: ShopeeIcon,
    href: SHOPEEFOOD_LINK,
    color: "bg-[#D73211] text-white",
  },
];

function Landing() {
  const [galeri, setGaleri] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* HERO */}
      <section className="relative overflow-hidden bg-grain">
        <HeaderSitus halaman="beranda" />

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 sm:pb-24 sm:pt-14 lg:grid-cols-2 lg:gap-12">
          <div className="animate-fade-up">
            <h1 className="text-balance font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Kue tradisional di Tangerang, <span className="text-primary">fresh setiap hari</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Lemper, dadar gulung, risol, bolu, dan 200+ pilihan lainnya. Untuk camilan di rumah,
              arisan, sampai acara kantor.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 text-base font-semibold text-whatsapp-foreground shadow-lg shadow-whatsapp/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Pesan lewat WhatsApp
              </a>
              <Link
                to="/katalog"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-base font-semibold text-gold-foreground shadow-sm transition hover:-translate-y-0.5 hover:opacity-95"
              >
                <BookOpen className="h-5 w-5" />
                Lihat kue & harga
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-primary"
              >
                <MapPin className="h-4 w-4" />
                Alfa 99 Modernland, Hartono Raya
              </a>
              <span className="hidden h-1 w-1 rounded-full bg-muted-foreground/40 sm:block" />
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-primary"
              >
                <Instagram className="h-4 w-4" />
                @maharasaalfa99
              </a>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <span>4.9 dari 7.000+ ulasan</span>
            </div>
          </div>

          <div className="relative animate-fade-up">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-primary/15 via-gold/20 to-transparent blur-2xl" />
            <div className="relative grid aspect-square grid-cols-2 gap-2 overflow-hidden rounded-[2rem] border border-border bg-card p-2 shadow-2xl shadow-primary/10">
              {fotoHero.map((k, i) => (
                <figure key={k.id} className="relative overflow-hidden rounded-[1.5rem]">
                  <img
                    src={k.foto}
                    alt={k.nama}
                    width={480}
                    height={480}
                    fetchPriority={i === 0 ? "high" : undefined}
                    className="h-full w-full object-cover"
                  />
                  <figcaption className="absolute left-2 top-2 rounded-full bg-card/90 px-2.5 py-1 text-xs font-medium text-foreground shadow-sm backdrop-blur">
                    {k.nama}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="absolute -bottom-4 left-4 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-xl sm:flex sm:items-center sm:gap-3">
              <div className="rounded-full bg-primary/10 p-2 text-primary">
                <Cake className="h-5 w-5" />
              </div>
              <div className="text-sm">
                <div className="font-semibold">Mulai Rp 1.500</div>
                <div className="text-muted-foreground">per buah</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-espresso text-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-7 px-5 py-8 text-center sm:grid-cols-4 sm:py-10">
          {[
            { k: "4.9★", v: "7K+ ulasan" },
            { k: "9K+", v: "transaksi di GrabFood" },
            { k: "200+", v: "pilihan kue" },
            { k: "Sejak 2019", v: "melayani pelanggan" },
          ].map((s) => (
            <div key={s.k}>
              <div className="font-serif text-2xl text-gold sm:text-4xl">{s.k}</div>
              <div className="mt-1 text-xs text-cream/70 sm:text-sm">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TENTANG */}
      <section id="tentang" className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
        <div className="text-center">
          <h2 className="mt-3 text-balance font-serif text-3xl sm:text-4xl">
            Toko kue Nusantara dari Modernland, Tangerang
          </h2>
        </div>
        <figure className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:gap-7 sm:text-left">
          <img
            src={fotoPendiri}
            alt="Aldi Faisal"
            width={320}
            height={320}
            loading="lazy"
            className="h-28 w-28 shrink-0 rounded-full object-cover ring-4 ring-gold/40 sm:h-32 sm:w-32"
          />
          <div>
            <blockquote className="text-balance font-serif text-xl leading-snug text-foreground sm:text-2xl">
              “Kami ingin kue tradisional yang biasa dibeli di pasar tetap ada setiap pagi, dengan
              rasa yang sama dari hari ke hari.”
            </blockquote>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              <strong className="text-foreground">Aldi Faisal</strong>, pendiri Maharasa by Alfa 99
            </figcaption>
          </div>
        </figure>
        <div className="mx-auto mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <p>
            Aldi Faisal mendirikan <strong className="text-foreground">Maharasa by Alfa 99</strong>{" "}
            pada 23 Maret 2019. Setiap hari kami membuat kue tradisional Nusantara, juga tumpeng dan
            catering untuk acara. Pada 2024, nama Maharasa by Alfa 99 resmi kami daftarkan sebagai
            merek.
          </p>
          <p>
            Kami melayani pembeli di toko dan lewat aplikasi pesan antar, sekaligus menyiapkan
            pesanan untuk kantor dan acara keluarga.
          </p>
        </div>
      </section>

      {/* LAYANAN */}
      <section id="acara" className="bg-white/60">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <div className="text-center">
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Pesan untuk acara</h2>
            <p className="mx-auto mt-3 max-w-lg text-balance text-muted-foreground">
              Kirim tanggal, jumlah orang, dan budgetnya lewat WhatsApp. Kami bantu susun menunya.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, desc }) => (
              <a
                key={title}
                href={waLink(pesanKonsultasi(title))}
                target="_blank"
                rel="noreferrer"
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
              >
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-serif text-xl">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary">
                  <WhatsAppIcon className="h-4 w-4" /> Tanya menu & harga
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* MENU UNGGULAN */}
      <section id="menu" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="flex flex-col items-center text-center">
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Kue pilihan Maharasa</h2>
          <p className="mt-3 max-w-lg text-balance text-muted-foreground">
            Dibuat fresh setiap hari. Klik fotonya, lalu geser untuk melihat yang lain.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {menu.map((m, i) => (
            <article
              key={m.id}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              <TombolFoto kue={m} className="aspect-square w-full" onClick={() => setGaleri(i)} />
              <div className="flex flex-wrap items-center justify-between gap-2 p-4 sm:p-5">
                <h3 className="font-serif text-base sm:text-lg">{m.nama}</h3>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary sm:text-sm">
                  <Harga kue={m} />
                </span>
              </div>
            </article>
          ))}
        </div>
        <PopupFoto
          daftar={menu}
          mulai={galeri}
          tutup={() => setGaleri(null)}
          aksi={() => (
            <Link
              to="/katalog"
              className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Pesan di katalog
            </Link>
          )}
        />
      </section>

      {/* CATALOG CTA */}
      <section className="px-5 pb-16 sm:pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-espresso px-6 py-12 text-cream shadow-xl sm:px-12 sm:py-16">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
          <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="mt-3 font-serif text-3xl text-cream sm:text-4xl">
                {KATALOG.length} kue, lengkap dengan harganya
              </h2>
              <p className="mt-3 text-cream/70">
                Pilih kue dan jumlahnya. Rincian pesanannya langsung tersusun di WhatsApp.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto">
              <Link
                to="/katalog"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-base font-semibold text-gold-foreground shadow-lg transition hover:-translate-y-0.5"
              >
                <BookOpen className="h-5 w-5" /> Pilih kue sekarang
              </Link>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 text-base font-semibold text-whatsapp-foreground"
              >
                <WhatsAppIcon className="h-5 w-5" /> Tanya lewat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CARA PESAN */}
      <section id="pesan" className="mx-auto max-w-6xl scroll-mt-6 px-5 pb-20 sm:pb-28">
        <div className="text-center">
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Mau pesan lewat mana?</h2>
          <p className="mt-3 text-muted-foreground">
            Untuk pesanan banyak atau acara, pakai WhatsApp. Untuk beli eceran dan diantar, pakai
            GrabFood, GoFood, atau ShopeeFood.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {orderChannels.map(({ name, Icon, href, color, ukuran = "h-10 w-10" }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={`group flex flex-col items-center justify-center gap-3 rounded-2xl ${color} px-4 py-8 font-semibold shadow-md transition hover:-translate-y-1 hover:shadow-xl`}
            >
              <span className="flex h-10 items-center">
                <Icon className={`${ukuran} transition group-hover:scale-110`} />
              </span>
              <span>{name}</span>
            </a>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-espresso text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="font-serif text-2xl text-cream">Maharasa by Alfa 99</h3>
            <p className="mt-2 text-sm text-gold">Kue tradisional, fresh setiap hari</p>
            <p className="mt-4 text-sm text-cream/70">
              Delicious cake & excellent taste, sejak 2019.
            </p>
          </div>
          <div className="space-y-3 text-sm text-cream/80">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-gold"
              >
                {ALAMAT}
              </a>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 text-gold" />
              <span>{JAM_BUKA}</span>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 text-gold" />
              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-gold"
              >
                {WA_PHONE_DISPLAY}
              </a>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-cream">Hubungi kami</div>
            <div className="mt-3 flex items-center gap-3">
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 transition hover:bg-gold hover:text-espresso"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 transition hover:bg-whatsapp"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-cream/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-cream/50 sm:flex-row">
            <div>© {new Date().getFullYear()} Maharasa by Alfa 99.</div>
            <div>maharasa.co</div>
          </div>
        </div>
      </footer>

      <WaMengambang />
    </main>
  );
}
