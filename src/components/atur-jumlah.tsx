import { Minus, Plus } from "lucide-react";
import { useState } from "react";

import type { Kue } from "@/data/katalog";

export function AturJumlah({
  kue,
  jumlah,
  ubah,
}: {
  kue: Pick<Kue, "id" | "nama">;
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
