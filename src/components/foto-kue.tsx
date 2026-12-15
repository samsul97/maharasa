import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

import type { Kue } from "@/data/katalog";
import { formatRupiah } from "@/lib/pesanan";

export function Harga({ kue }: { kue: Kue }) {
  return (
    <>
      {formatRupiah(kue.harga)}
      {kue.satuan && ` / ${kue.satuan}`}
    </>
  );
}

/** Foto kue yang membesar saat diklik. `aksi` tampil di samping nama dan harga. */
export function FotoKue({
  kue,
  className,
  aksi,
}: {
  kue: Kue & { foto: string };
  className: string;
  aksi: ReactNode;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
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
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-espresso/80 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[min(30rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-card text-card-foreground outline-none motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95"
        >
          <img src={kue.foto} alt={kue.nama} width={480} height={480} className="block w-full" />
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 p-5">
            <div>
              <Dialog.Title className="font-serif text-xl leading-snug">{kue.nama}</Dialog.Title>
              <div className="mt-0.5 text-muted-foreground">
                <Harga kue={kue} />
              </div>
            </div>
            {aksi}
          </div>
          <Dialog.Close
            aria-label="Tutup foto"
            className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-card text-foreground shadow-md"
          >
            <X className="h-5 w-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
