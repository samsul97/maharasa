// Membuat public/katalog-maharasa.pdf dari src/data/katalog.ts.
// Jalankan `npm run pdf` setiap kali harga, kue, atau foto berubah. Butuh Google Chrome.
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createServer } from "vite";

const akar = resolve(import.meta.dirname, "..");
const chrome =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const keluaran = join(akar, "public/katalog-maharasa.pdf");

const vite = await createServer({
  root: akar,
  configFile: false,
  logLevel: "error",
  server: { middlewareMode: true },
  appType: "custom",
  resolve: { alias: { "@": join(akar, "src") } },
});
const { KATALOG, KELOMPOK, berfoto } = await vite.ssrLoadModule("/src/data/katalog.ts");
const { formatRupiah } = await vite.ssrLoadModule("/src/lib/pesanan.ts");
const { WA_LINK, WA_PHONE_DISPLAY, INSTAGRAM_LINK, MAPS_LINK } =
  await vite.ssrLoadModule("/src/lib/kontak.ts");
const { SITE_URL, ALAMAT } = await vite.ssrLoadModule("/src/lib/situs.ts");
await vite.close();

const aman = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const berkas = (p) => pathToFileURL(join(akar, p)).href;
// Spasi tanpa putus supaya "Rp" tidak terpisah dari angkanya.
const rupiah = (n) => formatRupiah(n).replace(" ", "\u00a0");
const harga = (k) => rupiah(k.harga) + (k.satuan ? ` / ${k.satuan}` : "");
// Kue basah tampil lebih dulu di halaman foto.
const foto = KATALOG.filter(berfoto).sort(
  (a, b) => (b.kelompok === "kue-basah") - (a.kelompok === "kue-basah"),
);
const termurah = Math.min(...KATALOG.map((k) => k.harga));

const kartu = (k) => `<figure><img src="${berkas(k.foto)}" alt="${aman(k.nama)}">
  <figcaption><b>${aman(k.nama)}</b><span>${harga(k)}</span></figcaption></figure>`;

const daftar = KELOMPOK.map(
  (g) =>
    `<section id="${g.id}"><h2>${aman(g.nama)}</h2><ul>${KATALOG.filter((k) => k.kelompok === g.id)
      .map((k) => `<li><span>${aman(k.nama)}</span><i></i><b>${harga(k)}</b></li>`)
      .join("")}</ul></section>`,
).join("");

const layanan = [
  ["Catering", "Masakan tradisional untuk acara keluarga dan kantor"],
  ["Snack Box", "Kue dan camilan dalam kotak untuk rapat, seminar, atau pengajian"],
  ["Kue Tampah Nusantara", "Aneka kue ditata di tampah, untuk hantaran atau suguhan tamu"],
  ["Tumpeng Nusantara", "Nasi tumpeng dengan lauknya untuk syukuran dan ulang tahun"],
];

const html = `<!doctype html><html lang="id"><head><meta charset="utf-8">
<title>Katalog Kue Maharasa by Alfa 99</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Plus+Jakarta+Sans:wght@400;500;700&display=block">
<style>
@page { size: A4; margin: 17mm 16mm 16mm; @bottom-left { content: "Maharasa by Alfa 99"; font: 500 8pt "Plus Jakarta Sans"; color: #6b5249 } @bottom-right { content: counter(page); font: 700 8pt "Plus Jakarta Sans"; color: #6b5249 } }
@page sampul { margin: 0; @bottom-left { content: none } @bottom-right { content: none } }
* { box-sizing: border-box; margin: 0; padding: 0 }
body { font: 400 10pt/1.45 "Plus Jakarta Sans", sans-serif; color: #2e1a14; -webkit-print-color-adjust: exact }
h1, h2 { font-family: Fraunces, serif; font-weight: 600; letter-spacing: -.01em; line-height: 1.1 }
a { color: inherit }
.sampul { page: sampul; width: 210mm; height: 296.5mm; display: flex; flex-direction: column; break-after: page; background: #fbf5ec; overflow: hidden }
.sampul .atas { flex: 1; padding: 20mm 18mm 0 }
.sampul img.logo { width: 62mm; display: block }
.sampul h1 { font-size: 50pt; margin-top: 17mm }
.sampul p { font-size: 13pt; margin-top: 6mm; max-width: 125mm }
.mosaik { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.2mm }
.mosaik img { width: 100%; aspect-ratio: 1; object-fit: cover; display: block }
.sampul .bawah { background: #9e1b2f; color: #fff; padding: 7mm 18mm; display: flex; justify-content: space-between; font-weight: 700; font-size: 11pt }
.sampul .bawah a { text-decoration: none }
.judul { font-size: 26pt; margin-bottom: 2mm }
.ket { color: #6b5249; margin-bottom: 7mm }
.foto { break-after: page }
.kisi { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7mm 6mm }
.kisi img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 2.5mm; display: block }
figcaption { margin-top: 2.2mm } figcaption b, figcaption span { display: block } figcaption span { color: #9e1b2f; font-weight: 700 }
.sisa { background: #9e1b2f; color: #fff; border-radius: 2.5mm; aspect-ratio: 1; padding: 6mm; display: flex; flex-direction: column; justify-content: flex-end }
.sisa strong { font: 600 34pt/1 Fraunces, serif } .sisa span { margin-top: 2mm }
.harga section { margin-bottom: 7mm }
#kue-basah, #lapis-talam { break-before: page }
.harga h2 { font-size: 16pt; color: #9e1b2f; margin-bottom: 2.5mm; break-after: avoid }
.harga ul { list-style: none; columns: 2; column-gap: 11mm }
.harga li { display: flex; align-items: baseline; padding: 1.15mm 0; break-inside: avoid; font-size: 9.6pt }
.harga li i { flex: 1; min-width: 4mm; margin: 0 1.5mm; border-bottom: .3mm dotted #b9a397 }
.harga li b { white-space: nowrap }
.akhir { break-inside: avoid; background: #fbf5ec; border-radius: 4mm; padding: 7mm 9mm 7mm; margin-top: 2mm }
.akhir h2 { font-size: 20pt }
.akhir dl { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm 9mm; margin: 4mm 0 5mm }
.akhir dt { font-weight: 700 } .akhir dd { color: #6b5249 }
.wa { display: inline-block; background: #1f7a45; color: #fff; text-decoration: none; font-weight: 700; padding: 3.2mm 6mm; border-radius: 99mm }
.kontak { margin-top: 4mm; line-height: 1.6 }
</style></head><body>
<div class="sampul"><div class="atas"><img class="logo" src="${berkas("src/assets/maharasa_alfa99-transparan.png")}" alt="Maharasa by Alfa 99">
<h1>Katalog Kue</h1><p>${KATALOG.length} kue tradisional, dibuat fresh setiap hari. Mulai ${rupiah(termurah)}.</p></div>
<div class="mosaik">${foto
  .slice(0, 8)
  .map((k) => `<img src="${berkas(k.foto)}" alt="">`)
  .join("")}</div>
<div class="bawah"><a href="${WA_LINK}">WhatsApp ${WA_PHONE_DISPLAY}</a><a href="${SITE_URL}/katalog">www.maharasa.co</a></div></div>
<div class="foto"><h1 class="judul">Intip dulu kuenya</h1><p class="ket">Harga per buah, kecuali tertulis lain.</p>
<div class="kisi">${foto.map(kartu).join("")}<div class="sisa"><strong>${KATALOG.length - foto.length}</strong><span>kue lainnya ada di daftar harga</span></div></div></div>
<div class="harga"><h1 class="judul">Daftar harga</h1><p class="ket">Harga per buah, kecuali tertulis lain. Harga bisa berubah, kami konfirmasi saat Anda memesan.</p>${daftar}</div>
<div class="akhir"><h2>Pesan untuk acara</h2><dl>${layanan.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
<a class="wa" href="${WA_LINK}">Pesan lewat WhatsApp ${WA_PHONE_DISPLAY}</a>
<div class="kontak">Pilih kue dan hitung totalnya di <a href="${SITE_URL}/katalog">www.maharasa.co/katalog</a><br>
Instagram <a href="${INSTAGRAM_LINK}">@maharasaalfa99</a><br><a href="${MAPS_LINK}">${ALAMAT}</a></div></div>
</body></html>`;

const sementara = mkdtempSync(join(tmpdir(), "katalog-"));
try {
  const sumber = join(sementara, "katalog.html");
  writeFileSync(sumber, html);
  const { status, stderr } = spawnSync(
    chrome,
    [
      "--headless",
      "--no-first-run",
      `--user-data-dir=${join(sementara, "profil")}`,
      "--allow-file-access-from-files",
      "--no-pdf-header-footer",
      "--virtual-time-budget=15000",
      `--print-to-pdf=${keluaran}`,
      pathToFileURL(sumber).href,
    ],
    { encoding: "utf8", timeout: 120_000 },
  );
  if (status !== 0) throw new Error(`Chrome gagal (${status}): ${stderr}`);
  console.log(`${keluaran} (${Math.round(statSync(keluaran).size / 1024)} KB)`);
} finally {
  rmSync(sementara, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
