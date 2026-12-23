/// <reference types="node" />
import assert from "node:assert/strict";
import { test } from "node:test";

import { batasiJumlah, bacaPesanan, cariKue, formatRupiah, pesanWa, ringkas } from "./pesanan.ts";

const kue = [
  { id: "lemper-bakar", nama: "Lemper Bakar", harga: 3000 },
  { id: "dadar-gulung", nama: "Dadar Gulung", harga: 2000 },
  { id: "kanom", nama: "Kanom Piak Poon", harga: 4500, satuan: "cup" },
];

test("total dan jumlah dihitung dari item yang dipilih", () => {
  const r = ringkas({ "lemper-bakar": 20, "dadar-gulung": 25 }, kue);
  assert.equal(r.jumlah, 45);
  assert.equal(r.total, 110000);
  assert.equal(r.item.length, 2);
});

test("pesan WhatsApp sesuai format", () => {
  const r = ringkas({ "lemper-bakar": 20, "dadar-gulung": 25 }, kue);
  assert.equal(
    pesanWa(r),
    [
      "Halo Maharasa, saya mau pesan:",
      "- Lemper Bakar x20 = Rp 60.000",
      "- Dadar Gulung x25 = Rp 50.000",
      "Total sementara: Rp 110.000",
      "Tanggal:",
      "Alamat / ambil di toko:",
    ].join("\n"),
  );
});

test("rupiah memakai titik ribuan", () => {
  assert.equal(formatRupiah(2500), "Rp 2.500");
  assert.equal(formatRupiah(1250000), "Rp 1.250.000");
});

test("pencarian mengabaikan huruf besar, spasi, dan urutan kata", () => {
  assert.deepEqual(
    cariKue(kue, "  BAKAR lemper ").map((k) => k.id),
    ["lemper-bakar"],
  );
  assert.equal(cariKue(kue, "").length, 3);
  assert.equal(cariKue(kue, "pizza").length, 0);
});

test("jumlah dibatasi 0 sampai 9999 dan selalu bulat", () => {
  assert.equal(batasiJumlah(-3), 0);
  assert.equal(batasiJumlah(2.7), 2);
  assert.equal(batasiJumlah(123456), 9999);
  assert.equal(batasiJumlah(Number.NaN), 0);
});

test("simpanan rusak atau kue yang sudah dihapus diabaikan", () => {
  assert.deepEqual(bacaPesanan(null, kue), {});
  assert.deepEqual(bacaPesanan("{rusak", kue), {});
  assert.deepEqual(bacaPesanan("[1,2]", kue), {});
  assert.deepEqual(bacaPesanan("null", kue), {});
  assert.deepEqual(bacaPesanan('{"lemper-bakar":5,"hilang":3,"kanom":"x"}', kue), {
    "lemper-bakar": 5,
  });
});
