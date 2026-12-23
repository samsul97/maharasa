import * as Dialog from "@radix-ui/react-dialog";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";

import type { Kue, KueBerfoto } from "@/data/katalog";
import { formatRupiah } from "@/lib/pesanan";

export function Harga({ kue }: { kue: Kue }) {
  return (
    <>
      {formatRupiah(kue.harga)}
      {kue.satuan && ` / ${kue.satuan}`}
    </>
  );
}

export function TombolFoto({
  kue,
  onClick,
  className,
}: {
  kue: KueBerfoto;
  onClick: () => void;
  className: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Perbesar foto ${kue.nama}`}
      className={`block shrink-0 cursor-zoom-in overflow-hidden outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary ${className}`}
    >
      <img
        src={kue.foto}
        alt={kue.nama}
        loading="lazy"
        width={480}
        height={480}
        className="h-full w-full object-cover"
      />
    </button>
  );
}

type PropsPopup = {
  /** Kalau isinya lebih dari satu, fotonya bisa digeser. */
  daftar: KueBerfoto[];
  /** Posisi foto yang dibuka, null kalau tertutup. */
  mulai: number | null;
  tutup: () => void;
  aksi: (kue: KueBerfoto) => ReactNode;
};

export function PopupFoto({ daftar, mulai, tutup, aksi }: PropsPopup) {
  return (
    <Dialog.Root open={mulai !== null} onOpenChange={(buka) => !buka && tutup()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-espresso/80 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0" />
        {mulai !== null && <IsiPopup daftar={daftar} mulai={mulai} aksi={aksi} />}
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function IsiPopup({
  daftar,
  mulai,
  aksi,
}: Omit<PropsPopup, "mulai" | "tutup"> & { mulai: number }) {
  const bisaGeser = daftar.length > 1;
  const [rel, embla] = useEmblaCarousel({
    startIndex: mulai,
    loop: true,
    watchDrag: bisaGeser,
  });
  const [posisi, setPosisi] = useState(mulai);
  const kue = daftar[posisi];

  useEffect(() => {
    if (!embla) return;
    const pilih = () => setPosisi(embla.selectedScrollSnap());
    embla.on("select", pilih);
    return () => {
      embla.off("select", pilih);
    };
  }, [embla]);

  const panah =
    "absolute top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-card text-foreground shadow-md";

  return (
    <Dialog.Content
      aria-describedby={undefined}
      onOpenAutoFocus={(e) => {
        // Fokus ke panelnya, bukan ke tombol pertama.
        e.preventDefault();
        (e.currentTarget as HTMLElement).focus();
      }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement) return;
        if (e.key === "ArrowLeft") embla?.scrollPrev();
        if (e.key === "ArrowRight") embla?.scrollNext();
      }}
      className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[min(30rem,calc(100vw-2rem),calc(100dvh-9rem))] min-w-72 -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-card text-card-foreground outline-none motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95"
    >
      <div className="relative">
        <div ref={rel} className="overflow-hidden">
          <div className="flex touch-pan-y">
            {daftar.map((k) => (
              <img
                key={k.id}
                src={k.foto}
                alt={k.nama}
                width={480}
                height={480}
                draggable={false}
                className="aspect-square w-full min-w-0 shrink-0 grow-0 basis-full select-none object-cover"
              />
            ))}
          </div>
        </div>
        {bisaGeser && (
          <>
            <button
              type="button"
              aria-label="Foto sebelumnya"
              onClick={() => embla?.scrollPrev()}
              className={`${panah} left-3`}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Foto berikutnya"
              onClick={() => embla?.scrollNext()}
              className={`${panah} right-3`}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-espresso/80 px-3 py-1 text-sm font-semibold tabular-nums text-cream">
              {posisi + 1} / {daftar.length}
            </div>
          </>
        )}
      </div>
      <div className="flex min-h-24 flex-wrap items-center justify-between gap-x-4 gap-y-3 p-5">
        <div className="min-w-0 flex-1" aria-live="polite">
          <Dialog.Title className="font-serif text-xl leading-snug">{kue.nama}</Dialog.Title>
          <div className="mt-0.5 text-muted-foreground">
            <Harga kue={kue} />
          </div>
        </div>
        {aksi(kue)}
      </div>
      <Dialog.Close
        aria-label="Tutup foto"
        className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-card text-foreground shadow-md"
      >
        <X className="h-5 w-5" />
      </Dialog.Close>
    </Dialog.Content>
  );
}
