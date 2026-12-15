import { createFileRoute } from "@tanstack/react-router";
import { FileDown, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { AturJumlah } from "@/components/atur-jumlah";
import { Harga, PopupFoto, TombolFoto } from "@/components/foto-kue";
import { HeaderSitus } from "@/components/header-situs";
import { RincianPesanan } from "@/components/rincian-pesanan";
import { WaMengambang } from "@/components/wa-mengambang";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { berfoto, KATALOG, KELOMPOK, KUE_BERFOTO, type KueBerfoto } from "@/data/katalog";
import { CATALOG_PDF_LINK, pesanKonsultasi, waLink } from "@/lib/kontak";
import { bacaPesanan, batasiJumlah, cariKue, type Pesanan } from "@/lib/pesanan";
import { DATA_KATALOG, jsonLd, seoHalaman } from "@/lib/situs";

export const Route = createFileRoute("/katalog")({
  head: () => ({
    ...seoHalaman({
      path: "/katalog",
      judul: "Katalog & Harga Kue Basah di Tangerang | Maharasa",
      deskripsi:
        "Daftar harga kue basah Maharasa: lemper, risol, dadar gulung, bolu, lapis, puding, dan lainnya. Mulai Rp 1.500. Pilih jumlahnya, pesan lewat WhatsApp.",
    }),
    scripts: [jsonLd(DATA_KATALOG)],
  }),
  component: Katalog,
});

const KUNCI_SIMPAN = "maharasa-pesanan";
const LAYANAN = ["Catering", "Snack Box", "Kue Tampah Nusantara", "Tumpeng Nusantara"];
const FOTO = "foto";
const BAGIAN = [{ id: FOTO, nama: "Foto kue" }, ...KELOMPOK];

/** Pesanan disimpan di browser supaya tidak hilang saat halaman dimuat ulang. */
function usePesanan() {
  const [pesanan, setPesanan] = useState<Pesanan>({});
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    try {
      setPesanan(bacaPesanan(localStorage.getItem(KUNCI_SIMPAN), KATALOG));
    } catch {
      // Penyimpanan diblokir browser: pesanan tetap jalan, hanya tidak tersimpan.
    }
    setSiap(true);
  }, []);

  useEffect(() => {
    if (!siap) return;
    try {
      localStorage.setItem(KUNCI_SIMPAN, JSON.stringify(pesanan));
    } catch {
      // Lihat catatan di atas.
    }
  }, [pesanan, siap]);

  const ubah = (id: string, jumlah: number) =>
    setPesanan((p) => ({ ...p, [id]: batasiJumlah(jumlah) }));

  return { pesanan, ubah, kosongkan: () => setPesanan({}) };
}

/** Menandai bagian yang sedang dilihat, dan menggulir ke bagian yang dipilih. */
function useBagianAktif(nonaktif: boolean) {
  const [aktif, setAktif] = useState<string>(FOTO);
  const bar = useRef<HTMLDivElement>(null);
  const deretan = useRef<HTMLDivElement>(null);
  // Selama menggulir karena klik, sorotan tidak ikut berpindah-pindah.
  const terkunci = useRef(false);

  useEffect(() => {
    if (nonaktif) return;
    const hitung = () => {
      if (terkunci.current) return;
      // Menjelang dasar halaman batasnya diturunkan, supaya kelompok terakhir yang pendek
      // tetap kebagian giliran walau tidak sampai ke atas layar.
      const sisa = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      const batas =
        (bar.current?.getBoundingClientRect().bottom ?? 0) +
        48 +
        Math.max(0, window.innerHeight / 2 - sisa);
      let kini: string = FOTO;
      for (const { id } of BAGIAN) {
        const atas = document.getElementById(id)?.getBoundingClientRect().top;
        if (atas !== undefined && atas <= batas) kini = id;
      }
      setAktif(kini);
    };
    const lepas = () => {
      terkunci.current = false;
    };
    hitung();
    window.addEventListener("scroll", hitung, { passive: true });
    window.addEventListener("wheel", lepas, { passive: true });
    window.addEventListener("touchmove", lepas, { passive: true });
    window.addEventListener("scrollend", lepas);
    return () => {
      window.removeEventListener("scroll", hitung);
      window.removeEventListener("wheel", lepas);
      window.removeEventListener("touchmove", lepas);
      window.removeEventListener("scrollend", lepas);
    };
  }, [nonaktif]);

  // Badge yang aktif selalu terlihat walau deretannya lebih lebar dari layar.
  useEffect(() => {
    const d = deretan.current;
    const badge = d?.querySelector<HTMLElement>("[aria-current]");
    if (!d || !badge) return;
    const a = d.getBoundingClientRect();
    const b = badge.getBoundingClientRect();
    d.scrollBy({ left: b.left - a.left - (a.width - b.width) / 2, behavior: "smooth" });
  }, [aktif, nonaktif]);

  const keBagian = (id: string) => {
    setAktif(id);
    terkunci.current = true;
    // Safari lama tidak punya "scrollend".
    window.setTimeout(() => (terkunci.current = false), 1200);
    // Tunggu daftar lengkap tampil lagi kalau sebelumnya sedang mencari.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView()),
    );
  };

  return { aktif, bar, deretan, keBagian };
}

function Katalog() {
  const { pesanan, ubah, kosongkan } = usePesanan();
  const [kataKunci, setKataKunci] = useState("");
  const [galeri, setGaleri] = useState<{ daftar: KueBerfoto[]; mulai: number } | null>(null);
  const mencari = kataKunci.trim() !== "";
  const { aktif, bar, deretan, keBagian } = useBagianAktif(mencari);
  const awalDaftar = useRef<HTMLDivElement>(null);

  // Daftar memendek saat mencari: kembali ke awal supaya hasilnya terlihat.
  useEffect(() => {
    if (kataKunci.trim() === "") return;
    const keAwal = () => {
      const atas = awalDaftar.current?.getBoundingClientRect().top ?? 0;
      if (atas < 0) window.scrollTo({ top: window.scrollY + atas, behavior: "instant" });
    };
    keAwal();
    // Ulangi sekali: animasi gulir yang masih berjalan bisa menimpa posisi di atas.
    const tunda = window.setTimeout(keAwal, 120);
    return () => window.clearTimeout(tunda);
  }, [kataKunci]);

  const adaPesanan = Object.values(pesanan).some((n) => n > 0);
  const hasil = cariKue(KATALOG, kataKunci);
  const tampil = KELOMPOK.map((g) => ({
    ...g,
    kue: hasil.filter((k) => k.kelompok === g.id),
  })).filter((g) => g.kue.length > 0);
  const atur = (k: KueBerfoto) => (
    <AturJumlah key={k.id} kue={k} jumlah={pesanan[k.id] ?? 0} ubah={ubah} />
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeaderSitus halaman="katalog" />

      <main className={`mx-auto max-w-6xl px-5 pt-8 ${adaPesanan ? "pb-36" : "pb-20"}`}>
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl">Katalog Kue</h1>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Pilih kue dan jumlahnya, lalu kirim ke WhatsApp. Stok dan ongkirnya kami kabari di
              chat.
            </p>
          </div>
          <a
            href={CATALOG_PDF_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-gold px-6 font-semibold text-gold-foreground transition-opacity hover:opacity-90"
          >
            <FileDown className="h-5 w-5" /> Unduh katalog PDF
          </a>
        </div>

        <div ref={awalDaftar} className="mt-6" />
        <div ref={bar} className="sticky top-0 z-20 -mx-5 bg-background px-5 pb-3 pt-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              inputMode="search"
              enterKeyHint="search"
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
              placeholder="Cari kue, misalnya lemper"
              aria-label="Cari kue"
              className="h-12 w-full rounded-xl border border-foreground/25 bg-card pl-12 pr-12 text-base outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
            {kataKunci && (
              <button
                type="button"
                onClick={() => setKataKunci("")}
                aria-label="Hapus pencarian"
                className="absolute right-0.5 top-0.5 inline-flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
          <div
            ref={deretan}
            className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:gap-1"
          >
            {BAGIAN.map((g) => {
              const kini = !mencari && aktif === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  aria-current={kini ? "true" : undefined}
                  onClick={() => {
                    setKataKunci("");
                    keBagian(g.id);
                  }}
                  className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors lg:px-2.5 ${
                    kini
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary"
                  }`}
                >
                  {g.nama}
                </button>
              );
            })}
          </div>
        </div>

        {!mencari && (
          <section id={FOTO} className="mt-6 scroll-mt-40" aria-labelledby="judul-foto">
            <h2 id="judul-foto" className="font-serif text-2xl">
              Intip dulu kuenya
            </h2>
            <p className="mt-1 text-muted-foreground">
              Klik fotonya, lalu geser untuk melihat yang lain.
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 lg:grid-cols-4">
              {KUE_BERFOTO.map((k, i) => (
                <li key={k.id} className="flex flex-col">
                  <TombolFoto
                    kue={k}
                    className="aspect-square w-full rounded-xl"
                    onClick={() => setGaleri({ daftar: KUE_BERFOTO, mulai: i })}
                  />
                  <div className="mt-3 font-semibold leading-snug">{k.nama}</div>
                  <div className="mb-2 mt-0.5 text-sm text-muted-foreground">
                    <Harga kue={k} />
                  </div>
                  <div className="mt-auto">
                    <AturJumlah kue={k} jumlah={pesanan[k.id] ?? 0} ubah={ubah} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tampil.map((g) => (
          <section
            key={g.id}
            id={g.id}
            className="mt-12 scroll-mt-40"
            aria-labelledby={`judul-${g.id}`}
          >
            <h2 id={`judul-${g.id}`} className="font-serif text-2xl">
              {g.nama}
            </h2>
            <ul className="mt-3 grid gap-x-12 lg:grid-cols-2">
              {g.kue.map((k) => (
                <li
                  key={k.id}
                  className="flex min-h-[4.5rem] items-center gap-3 border-b border-border py-2.5"
                >
                  {berfoto(k) && (
                    <TombolFoto
                      kue={k}
                      className="h-14 w-14 rounded-lg"
                      onClick={() => setGaleri({ daftar: [k], mulai: 0 })}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold leading-snug">{k.nama}</div>
                    <div className="mt-0.5 text-sm text-muted-foreground">
                      <Harga kue={k} />
                    </div>
                  </div>
                  <AturJumlah kue={k} jumlah={pesanan[k.id] ?? 0} ubah={ubah} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        {tampil.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-lg font-semibold">“{kataKunci.trim()}” belum ada di daftar</p>
            <p className="mt-2 text-muted-foreground">
              Coba kata lain, atau tanyakan langsung ke kami.
            </p>
            <a
              href={waLink(`Halo Maharasa, apakah ada ${kataKunci.trim()}?`)}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-6 font-semibold text-whatsapp-foreground"
            >
              <WhatsAppIcon className="h-5 w-5" /> Tanya lewat WhatsApp
            </a>
          </div>
        )}

        <section className="mt-16 rounded-2xl bg-espresso px-6 py-8 text-cream sm:px-10">
          <h2 className="font-serif text-2xl text-cream">Pesan untuk acara?</h2>
          <p className="mt-2 max-w-xl text-cream/80">
            Kirim tanggal, jumlah orang, dan budgetnya. Kami bantu susun menunya.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LAYANAN.map((l) => (
              <li key={l}>
                <a
                  href={waLink(pesanKonsultasi(l))}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-12 items-center gap-2.5 rounded-xl border border-cream/25 px-4 py-3 text-sm font-semibold transition-colors hover:border-gold hover:text-gold"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" /> {l}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <PopupFoto
        daftar={galeri?.daftar ?? []}
        mulai={galeri?.mulai ?? null}
        tutup={() => setGaleri(null)}
        aksi={atur}
      />
      <RincianPesanan pesanan={pesanan} ubah={ubah} kosongkan={kosongkan} />
      {!adaPesanan && <WaMengambang />}
    </div>
  );
}
