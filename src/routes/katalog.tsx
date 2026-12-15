import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, FileText, Minus, Plus, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import logo from "@/assets/maharasa-alfa99.png";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { KATALOG, KELOMPOK, type KelompokId, type Kue } from "@/data/katalog";
import { CATALOG_PDF_LINK, pesanKonsultasi, WA_LINK, waLink } from "@/lib/kontak";
import {
  bacaPesanan,
  batasiJumlah,
  cariKue,
  formatRupiah,
  type Pesanan,
  pesanWa,
  ringkas,
} from "@/lib/pesanan";

export const Route = createFileRoute("/katalog")({
  head: () => ({
    meta: [
      { title: "Katalog Kue & Harga — Maharasa by Alfa 99" },
      {
        name: "description",
        content:
          "Daftar kue tradisional Maharasa lengkap dengan harga. Pilih kue dan jumlahnya, lalu pesan lewat WhatsApp.",
      },
      { property: "og:title", content: "Katalog Kue & Harga — Maharasa by Alfa 99" },
      {
        property: "og:description",
        content: "Pilih kue dan jumlahnya, lalu pesan lewat WhatsApp.",
      },
    ],
  }),
  component: Katalog,
});

const KUNCI_SIMPAN = "maharasa-pesanan";
const LAYANAN = ["Catering", "Snack Box", "Kue Tampah Nusantara", "Tumpeng Nusantara"];
const KUE_BERFOTO = KATALOG.filter((k) => k.foto);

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

function Katalog() {
  const { pesanan, ubah, kosongkan } = usePesanan();
  const [kataKunci, setKataKunci] = useState("");
  const [kelompok, setKelompok] = useState<KelompokId | null>(null);

  const awalDaftar = useRef<HTMLDivElement>(null);
  const saringan = `${kelompok}|${kataKunci}`;
  const saringanTerakhir = useRef(saringan);

  // Daftar memendek saat disaring: kembali ke awal supaya hasilnya terlihat.
  useEffect(() => {
    if (saringanTerakhir.current === saringan) return;
    saringanTerakhir.current = saringan;
    const keAwal = () => {
      const atas = awalDaftar.current?.getBoundingClientRect().top ?? 0;
      if (atas < 0) window.scrollTo({ top: window.scrollY + atas, behavior: "instant" });
    };
    keAwal();
    // Ulangi sekali: animasi gulir yang masih berjalan bisa menimpa posisi di atas.
    const tunda = window.setTimeout(keAwal, 120);
    return () => window.clearTimeout(tunda);
  }, [saringan]);

  const ringkasan = ringkas(pesanan, KATALOG);
  const mencari = kataKunci.trim() !== "";
  const hasil = cariKue(KATALOG, kataKunci);
  // Saat mencari, seluruh katalog ikut dicari supaya hasil tidak tersembunyi oleh filter.
  const tampil = KELOMPOK.filter((g) => mencari || !kelompok || g.id === kelompok)
    .map((g) => ({ ...g, kue: hasil.filter((k) => k.kelompok === g.id) }))
    .filter((g) => g.kue.length > 0);

  const pilihKelompok = (id: KelompokId | null) => {
    setKelompok(id);
    setKataKunci("");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 pt-5 sm:pt-7">
        <Link to="/" aria-label="Maharasa, kembali ke beranda">
          <img src={logo} alt="Maharasa by Alfa 99" className="h-12 w-auto" />
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Beranda
        </Link>
      </header>

      <main className={`mx-auto max-w-6xl px-5 pt-8 ${ringkasan.jumlah ? "pb-36" : "pb-20"}`}>
        <h1 className="font-serif text-4xl sm:text-5xl">Katalog Kue</h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Pilih kue dan jumlahnya, lalu kirim pesanan lewat WhatsApp. Ketersediaan dan ongkir kami
          konfirmasi di chat.
        </p>

        <div ref={awalDaftar} className="mt-6" />
        <div className="sticky top-0 z-20 -mx-5 bg-background px-5 pb-3 pt-3">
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
          <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:flex-wrap lg:gap-1">
            {[{ id: null, nama: "Semua" }, ...KELOMPOK].map((g) => {
              const aktif = !mencari && kelompok === g.id;
              return (
                <button
                  key={g.nama}
                  type="button"
                  aria-pressed={aktif}
                  onClick={() => pilihKelompok(g.id)}
                  className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors lg:px-3 ${
                    aktif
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

        {!mencari && !kelompok && (
          <section className="mt-6" aria-labelledby="berfoto">
            <h2 id="berfoto" className="font-serif text-2xl">
              Intip dulu kuenya
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 lg:grid-cols-4">
              {KUE_BERFOTO.map((k) => (
                <li key={k.id} className="flex flex-col">
                  <img
                    src={k.foto}
                    alt={k.nama}
                    loading="lazy"
                    width={480}
                    height={480}
                    className="aspect-square w-full rounded-xl object-cover"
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
          <section key={g.id} className="mt-12" aria-labelledby={g.id}>
            <h2 id={g.id} className="font-serif text-2xl">
              {g.nama}
            </h2>
            <ul className="mt-3 grid gap-x-12 lg:grid-cols-2">
              {g.kue.map((k) => (
                <li
                  key={k.id}
                  className="flex min-h-[4.5rem] items-center gap-3 border-b border-border py-2.5"
                >
                  {k.foto && (
                    <img
                      src={k.foto}
                      alt=""
                      loading="lazy"
                      width={48}
                      height={48}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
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
              Coba kata lain, atau tanya kami. Mungkin bisa dibuatkan.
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
            Ceritakan tanggal, jumlah orang, dan budgetnya. Kami bantu pilihkan isinya.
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

        <a
          href={CATALOG_PDF_LINK}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-primary"
        >
          <FileText className="h-4 w-4" /> Buka daftar harga versi PDF
        </a>
      </main>

      {ringkasan.jumlah > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(46,26,20,0.12)]">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
            <div className="min-w-0">
              <div className="text-lg font-bold leading-tight" aria-live="polite">
                {formatRupiah(ringkasan.total)}
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                {ringkasan.jumlah} kue
                <button
                  type="button"
                  onClick={kosongkan}
                  className="-my-2 px-2 py-2 underline underline-offset-4 hover:text-primary"
                >
                  Kosongkan
                </button>
              </div>
            </div>
            <a
              href={waLink(pesanWa(ringkasan))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-whatsapp-foreground sm:px-7"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>
                Pesan<span className="hidden sm:inline"> via WhatsApp</span>
              </span>
            </a>
          </div>
        </div>
      ) : (
        <a
          href={WA_LINK}
          target="_blank"
          rel="noreferrer"
          aria-label="Tanya via WhatsApp"
          className="fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-xl"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      )}
    </div>
  );
}

function Harga({ kue }: { kue: Kue }) {
  return (
    <>
      {formatRupiah(kue.harga)}
      {kue.satuan && ` / ${kue.satuan}`}
    </>
  );
}

function AturJumlah({
  kue,
  jumlah,
  ubah,
}: {
  kue: Kue;
  jumlah: number;
  ubah: (id: string, jumlah: number) => void;
}) {
  // Teks sementara saat mengetik, supaya kolom boleh kosong sebelum angka baru diisi.
  const [ketikan, setKetikan] = useState<string | null>(null);
  const terbuka = jumlah > 0 || ketikan !== null;
  const tombol =
    "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors";

  return (
    <div className="flex shrink-0 items-center">
      {terbuka && (
        <>
          <button
            type="button"
            onClick={() => ubah(kue.id, jumlah - 1)}
            aria-label={`Kurangi ${kue.nama}`}
            className={`${tombol} border border-border bg-card hover:border-primary`}
          >
            <Minus className="h-4 w-4" />
          </button>
          <input
            type="text"
            inputMode="numeric"
            value={ketikan ?? jumlah}
            aria-label={`Jumlah ${kue.nama}`}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              const angka = e.target.value.replace(/\D/g, "").slice(0, 4);
              setKetikan(angka);
              ubah(kue.id, Number(angka));
            }}
            onBlur={() => setKetikan(null)}
            className="h-11 w-14 bg-transparent text-center text-base font-semibold tabular-nums outline-none focus:underline focus:decoration-primary focus:decoration-2 focus:underline-offset-4"
          />
        </>
      )}
      <button
        type="button"
        onClick={() => ubah(kue.id, jumlah + 1)}
        aria-label={`Tambah ${kue.nama}`}
        className={`${tombol} bg-primary text-primary-foreground hover:bg-primary/90`}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
