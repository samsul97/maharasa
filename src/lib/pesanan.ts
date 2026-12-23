type Item = { id: string; nama: string; harga: number };

/** id kue -> jumlah */
export type Pesanan = Record<string, number>;

export type Ringkasan = {
  item: { nama: string; jumlah: number; subtotal: number }[];
  jumlah: number;
  total: number;
};

export const JUMLAH_MAKS = 9999;

export function formatRupiah(n: number) {
  return `Rp ${String(n).replace(/\B(?=(\d{3})+$)/g, ".")}`;
}

export function batasiJumlah(n: number) {
  return Number.isFinite(n) ? Math.min(JUMLAH_MAKS, Math.max(0, Math.floor(n))) : 0;
}

export function cariKue<T extends Item>(kue: T[], kataKunci: string): T[] {
  const kata = kataKunci.toLowerCase().split(/\s+/).filter(Boolean);
  return kue.filter((k) => {
    const nama = k.nama.toLowerCase();
    return kata.every((w) => nama.includes(w));
  });
}

export function ringkas(pesanan: Pesanan, kue: Item[]): Ringkasan {
  const item = kue
    .filter((k) => pesanan[k.id] > 0)
    .map((k) => ({
      nama: k.nama,
      jumlah: pesanan[k.id],
      subtotal: pesanan[k.id] * k.harga,
    }));
  return {
    item,
    jumlah: item.reduce((n, i) => n + i.jumlah, 0),
    total: item.reduce((n, i) => n + i.subtotal, 0),
  };
}

export function pesanWa({ item, total }: Ringkasan) {
  return [
    "Halo Maharasa, saya mau pesan:",
    ...item.map((i) => `- ${i.nama} x${i.jumlah} = ${formatRupiah(i.subtotal)}`),
    `Total sementara: ${formatRupiah(total)}`,
    "Tanggal:",
    "Alamat / ambil di toko:",
  ].join("\n");
}

/** Membaca pesanan tersimpan; data rusak dan kue yang sudah tidak dijual dibuang. */
export function bacaPesanan(mentah: string | null, kue: Item[]): Pesanan {
  let data: unknown;
  try {
    data = JSON.parse(mentah ?? "null");
  } catch {
    return {};
  }
  if (typeof data !== "object" || data === null) return {};
  const hasil: Pesanan = {};
  for (const { id } of kue) {
    const n = batasiJumlah(Number((data as Record<string, unknown>)[id]));
    if (n > 0) hasil[id] = n;
  }
  return hasil;
}
