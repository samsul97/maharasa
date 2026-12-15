import * as Dialog from "@radix-ui/react-dialog";
import { ChevronUp, ShoppingBasket, X } from "lucide-react";
import { useState } from "react";

import { AturJumlah } from "@/components/atur-jumlah";
import { Harga } from "@/components/foto-kue";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { KATALOG } from "@/data/katalog";
import { waLink } from "@/lib/kontak";
import { formatRupiah, type Pesanan, pesanWa, ringkas } from "@/lib/pesanan";

/** Bar bawah berisi total pesanan, dan panel rinciannya. */
export function RincianPesanan({
  pesanan,
  ubah,
  kosongkan,
}: {
  pesanan: Pesanan;
  ubah: (id: string, jumlah: number) => void;
  kosongkan: () => void;
}) {
  // Daftar dikunci saat panel dibuka, jadi kue yang jumlahnya jadi 0 masih bisa ditambah lagi.
  const [dibuka, setDibuka] = useState<string[] | null>(null);
  const ringkasan = ringkas(pesanan, KATALOG);
  const baris = KATALOG.filter((k) => dibuka?.includes(k.id));
  const jenis = ringkasan.item.length;

  const tombolWa = (
    <a
      href={waLink(pesanWa(ringkasan))}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-whatsapp-foreground sm:px-7"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span>
        Pesan<span className="max-sm:sr-only"> lewat WhatsApp</span>
      </span>
    </a>
  );

  return (
    <Dialog.Root
      open={dibuka !== null}
      onOpenChange={(buka) =>
        setDibuka(buka ? KATALOG.filter((k) => pesanan[k.id] > 0).map((k) => k.id) : null)
      }
    >
      {jenis > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(46,26,20,0.12)]">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-5">
            <Dialog.Trigger className="flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-xl border border-border px-3 py-1.5 text-left hover:border-primary sm:max-w-sm">
              <ShoppingBasket className="h-5 w-5 shrink-0 text-primary" />
              <span className="min-w-0 flex-1">
                <span className="block font-bold leading-tight" aria-live="polite">
                  {formatRupiah(ringkasan.total)}
                </span>
                <span className="block text-sm leading-tight text-muted-foreground">
                  Lihat {ringkasan.jumlah} kue
                </span>
              </span>
              <ChevronUp className="h-5 w-5 shrink-0" />
            </Dialog.Trigger>
            {tombolWa}
          </div>
        </div>
      )}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-espresso/70 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            // Fokus ke panelnya, bukan ke tombol pertama.
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
          }}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[88dvh] max-w-xl flex-col rounded-t-2xl bg-card text-card-foreground outline-none motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:slide-in-from-bottom-8 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:rounded-2xl"
        >
          <div className="flex items-center justify-between border-b border-border py-2 pl-5 pr-2">
            <Dialog.Title className="font-serif text-xl">Rincian pesanan</Dialog.Title>
            <Dialog.Close
              aria-label="Tutup rincian"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-muted"
            >
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>
          <ul className="flex-1 overflow-y-auto overscroll-contain px-5">
            {baris.map((k) => {
              const jumlah = pesanan[k.id] ?? 0;
              return (
                <li key={k.id} className="border-b border-border py-3 last:border-0">
                  <div className="flex items-start justify-between gap-3 font-semibold leading-snug">
                    <span>{k.nama}</span>
                    <span className="shrink-0 tabular-nums">{formatRupiah(jumlah * k.harga)}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-3">
                    <span className="text-sm text-muted-foreground">
                      {jumlah} × <Harga kue={k} />
                    </span>
                    <AturJumlah kue={k} jumlah={jumlah} ubah={ubah} />
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-border px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-muted-foreground">
                {jenis} jenis, {ringkasan.jumlah} kue
              </span>
              <span className="text-xl font-bold tabular-nums">
                {formatRupiah(ringkasan.total)}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">Belum termasuk ongkir.</p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  kosongkan();
                  setDibuka(null);
                }}
                className="min-h-11 text-sm font-semibold underline underline-offset-4 hover:text-primary"
              >
                Kosongkan
              </button>
              {jenis > 0 && tombolWa}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
