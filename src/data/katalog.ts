import smokeBeef from "@/assets/katalog/smoke-beef.jpg";
import martabakLumpia from "@/assets/katalog/martabak-lumpia.jpg";
import gemblong from "@/assets/katalog/gemblong.jpg";
import dadarGulung from "@/assets/katalog/dadar-gulung.jpg";
import nagasari from "@/assets/katalog/nagasari.jpg";
import serabi from "@/assets/katalog/serabi.jpg";
import singkongThailand from "@/assets/katalog/singkong-thailand.jpg";
import bikaAmbon from "@/assets/katalog/bika-ambon.jpg";
import kueku from "@/assets/katalog/kueku.jpg";

export const KELOMPOK = [
  { id: "lemper-lontong", nama: "Lemper, Lontong & Ketan" },
  { id: "gorengan-gurih", nama: "Gorengan & Gurih" },
  { id: "kue-basah", nama: "Kue Basah Tradisional" },
  { id: "bolu-cake", nama: "Bolu & Cake" },
  { id: "lapis-talam", nama: "Lapis & Talam" },
  { id: "puding-pie", nama: "Puding, Pie & Soes" },
  { id: "roti-donat", nama: "Roti & Donat" },
] as const;

export type KelompokId = (typeof KELOMPOK)[number]["id"];

export type Kue = {
  id: string;
  nama: string;
  /** Rupiah, per satuan */
  harga: number;
  kelompok: KelompokId;
  /** Default: pcs */
  satuan?: "cup" | "mika";
  foto?: string;
};

export type KueBerfoto = Kue & { foto: string };

export function berfoto(k: Kue): k is KueBerfoto {
  return Boolean(k.foto);
}

// Harga disalin dari PDF "Daftar Menu" Maharasa. Untuk menambah foto, simpan berkas
// persegi di src/assets/katalog lalu isi kolom `foto`.
export const KATALOG: Kue[] = [
  {
    id: "lemper-ayam-kukus-standar",
    nama: "Lemper Ayam Kukus Standar",
    harga: 2500,
    kelompok: "lemper-lontong",
  },
  {
    id: "lemper-ayam-tjap-enak",
    nama: "Lemper Ayam Tjap Enak",
    harga: 3000,
    kelompok: "lemper-lontong",
  },
  {
    id: "lemper-spesial-isi-ayam",
    nama: "Lemper Spesial Isi Ayam",
    harga: 3500,
    kelompok: "lemper-lontong",
  },
  {
    id: "lemper-bakar-standar",
    nama: "Lemper Bakar Standar",
    harga: 3000,
    kelompok: "lemper-lontong",
  },
  {
    id: "lemper-bakar-ayam-spesial",
    nama: "Lemper Bakar Ayam Spesial",
    harga: 3500,
    kelompok: "lemper-lontong",
  },
  { id: "lemper-bakar-super", nama: "Lemper Bakar Super", harga: 5000, kelompok: "lemper-lontong" },
  { id: "lemper-bakar-jumbo", nama: "Lemper Bakar Jumbo", harga: 7500, kelompok: "lemper-lontong" },
  {
    id: "semar-mendem-isi-ayam-spesial",
    nama: "Semar Mendem Isi Ayam Spesial",
    harga: 3500,
    kelompok: "lemper-lontong",
  },
  {
    id: "lontong-isi-oncom-gurih",
    nama: "Lontong Isi Oncom Gurih",
    harga: 2500,
    kelompok: "lemper-lontong",
  },
  {
    id: "lontong-ayam-standar",
    nama: "Lontong Ayam Standar",
    harga: 2000,
    kelompok: "lemper-lontong",
  },
  { id: "lontong-isi-sayur", nama: "Lontong Isi Sayur", harga: 2000, kelompok: "lemper-lontong" },
  {
    id: "lontong-isi-ayam-sayur",
    nama: "Lontong Isi Ayam Sayur",
    harga: 2500,
    kelompok: "lemper-lontong",
  },
  {
    id: "lontong-isi-sayur-semur-kecap",
    nama: "Lontong Isi Sayur Semur Kecap",
    harga: 2500,
    kelompok: "lemper-lontong",
  },
  {
    id: "lontong-jumbo-isi-telur-asin-ayam",
    nama: "Lontong Jumbo Isi Telur Asin & Ayam",
    harga: 7000,
    kelompok: "lemper-lontong",
  },
  { id: "arem-ayam", nama: "Arem Ayam", harga: 3000, kelompok: "lemper-lontong" },
  { id: "arem-ayam-spesial", nama: "Arem Ayam Spesial", harga: 3500, kelompok: "lemper-lontong" },
  { id: "bacang-ayam", nama: "Bacang Ayam", harga: 2500, kelompok: "lemper-lontong" },
  {
    id: "bacang-ayam-spesial",
    nama: "Bacang Ayam Spesial",
    harga: 6000,
    kelompok: "lemper-lontong",
  },
  { id: "ketan-serundeng", nama: "Ketan Serundeng", harga: 2000, kelompok: "lemper-lontong" },
  {
    id: "ketan-serundeng-medium",
    nama: "Ketan Serundeng Medium",
    harga: 2500,
    kelompok: "lemper-lontong",
  },
  {
    id: "ketan-serundeng-jumbo-bumbu-ebi",
    nama: "Ketan Serundeng Jumbo (Bumbu Ebi)",
    harga: 10000,
    kelompok: "lemper-lontong",
  },
  {
    id: "lepet-ketan-isi-kacang",
    nama: "Lepet Ketan Isi Kacang",
    harga: 3500,
    kelompok: "lemper-lontong",
  },
  {
    id: "pastel-telur-kentang-wortel",
    nama: "Pastel (Telur, Kentang, Wortel)",
    harga: 3000,
    kelompok: "gorengan-gurih",
  },
  {
    id: "pastel-spesial-bihun-sayur-telur",
    nama: "Pastel Spesial (Bihun, Sayur, Telur)",
    harga: 3500,
    kelompok: "gorengan-gurih",
  },
  {
    id: "lumpia-kering-isi-bengkuang",
    nama: "Lumpia Kering Isi Bengkuang",
    harga: 2500,
    kelompok: "gorengan-gurih",
  },
  { id: "lumpia-sayur", nama: "Lumpia Sayur", harga: 2500, kelompok: "gorengan-gurih" },
  { id: "smoke-beef-mayo", nama: "Smoke Beef Mayo", harga: 3000, kelompok: "gorengan-gurih" },
  {
    id: "smoke-beef-mayo-spesial",
    nama: "Smoke Beef Mayo Spesial",
    harga: 3500,
    kelompok: "gorengan-gurih",
    foto: smokeBeef,
  },
  { id: "risol-rogout", nama: "Risol Rogout", harga: 2500, kelompok: "gorengan-gurih" },
  {
    id: "risol-rogout-spesial",
    nama: "Risol Rogout Spesial",
    harga: 3500,
    kelompok: "gorengan-gurih",
  },
  {
    id: "risol-ayam-teriyaki",
    nama: "Risol Ayam Teriyaki",
    harga: 3000,
    kelompok: "gorengan-gurih",
  },
  {
    id: "risol-ayam-mayo-spesial",
    nama: "Risol Ayam Mayo Spesial",
    harga: 3500,
    kelompok: "gorengan-gurih",
  },
  { id: "risol-udang-mayo", nama: "Risol Udang Mayo", harga: 3000, kelompok: "gorengan-gurih" },
  {
    id: "risol-udang-mayo-spesial",
    nama: "Risol Udang Mayo Spesial",
    harga: 3500,
    kelompok: "gorengan-gurih",
  },
  {
    id: "panada-isi-cakalang-ayam",
    nama: "Panada Isi Cakalang/Ayam",
    harga: 3500,
    kelompok: "gorengan-gurih",
  },
  { id: "sosis-solo-ayam", nama: "Sosis Solo Ayam", harga: 2500, kelompok: "gorengan-gurih" },
  {
    id: "sosis-solo-ayam-super",
    nama: "Sosis Solo Ayam Super",
    harga: 3500,
    kelompok: "gorengan-gurih",
  },
  { id: "kroket-standar", nama: "Kroket Standar", harga: 2500, kelompok: "gorengan-gurih" },
  { id: "kroket-spesial", nama: "Kroket Spesial", harga: 3500, kelompok: "gorengan-gurih" },
  { id: "makaroni-schotel", nama: "Makaroni Schotel", harga: 6000, kelompok: "gorengan-gurih" },
  {
    id: "martabak-lumpia",
    nama: "Martabak Lumpia",
    harga: 2500,
    kelompok: "gorengan-gurih",
    foto: martabakLumpia,
  },
  { id: "bakwan-udang", nama: "Bakwan Udang", harga: 2500, kelompok: "gorengan-gurih" },
  { id: "bakwan-sayur", nama: "Bakwan Sayur", harga: 2500, kelompok: "gorengan-gurih" },
  { id: "tahu-bakso-sapi", nama: "Tahu Bakso Sapi", harga: 3500, kelompok: "gorengan-gurih" },
  {
    id: "tahu-isi-sayur-telur",
    nama: "Tahu Isi Sayur Telur",
    harga: 3000,
    kelompok: "gorengan-gurih",
  },
  { id: "choipan-mini-isi-4", nama: "Choipan Mini Isi 4", harga: 9000, kelompok: "gorengan-gurih" },
  {
    id: "choipan-jumbo-isi-4",
    nama: "Choipan Jumbo Isi 4",
    harga: 17000,
    kelompok: "gorengan-gurih",
  },
  { id: "siomay-ayam-isi-4", nama: "Siomay Ayam Isi 4", harga: 10000, kelompok: "gorengan-gurih" },
  { id: "cilok-jepret-isi-5", nama: "Cilok Jepret Isi 5", harga: 6500, kelompok: "gorengan-gurih" },
  { id: "kue-cincin", nama: "Kue Cincin", harga: 2500, kelompok: "kue-basah" },
  {
    id: "getuk-lindri-original",
    nama: "Getuk Lindri Original",
    harga: 2000,
    kelompok: "kue-basah",
  },
  {
    id: "gemblong-asli-bogor",
    nama: "Gemblong Asli Bogor",
    harga: 2500,
    kelompok: "kue-basah",
    foto: gemblong,
  },
  {
    id: "dadar-gulung",
    nama: "Dadar Gulung",
    harga: 2000,
    kelompok: "kue-basah",
    foto: dadarGulung,
  },
  { id: "cenil", nama: "Cenil", harga: 6000, kelompok: "kue-basah", satuan: "mika" },
  { id: "wajik-gula-merah", nama: "Wajik Gula Merah", harga: 2500, kelompok: "kue-basah" },
  { id: "dodol-bogor", nama: "Dodol Bogor", harga: 2500, kelompok: "kue-basah" },
  {
    id: "nagasari-pisang",
    nama: "Nagasari Pisang",
    harga: 2000,
    kelompok: "kue-basah",
    foto: nagasari,
  },
  { id: "bugis-mandi-spesial", nama: "Bugis Mandi Spesial", harga: 2500, kelompok: "kue-basah" },
  { id: "bugis-mandi-super", nama: "Bugis Mandi Super", harga: 5000, kelompok: "kue-basah" },
  {
    id: "bugis-daun-ketan-hitam",
    nama: "Bugis Daun Ketan Hitam",
    harga: 2000,
    kelompok: "kue-basah",
  },
  { id: "bugis-mendut", nama: "Bugis Mendut", harga: 2500, kelompok: "kue-basah" },
  {
    id: "lukcup-kue-thailand-isi-3",
    nama: "Lukcup/Kue Thailand Isi 3",
    harga: 5000,
    kelompok: "kue-basah",
  },
  {
    id: "lukcup-kue-thailand-spesial-isi-5",
    nama: "Lukcup/Kue Thailand Spesial Isi 5",
    harga: 15000,
    kelompok: "kue-basah",
  },
  { id: "singkong-pelangi", nama: "Singkong Pelangi", harga: 2000, kelompok: "kue-basah" },
  {
    id: "singkong-pelangi-spesial",
    nama: "Singkong Pelangi Spesial",
    harga: 3000,
    kelompok: "kue-basah",
  },
  {
    id: "singkong-thailand",
    nama: "Singkong Thailand",
    harga: 5000,
    kelompok: "kue-basah",
    foto: singkongThailand,
  },
  { id: "singkong-keju", nama: "Singkong Keju", harga: 7500, kelompok: "kue-basah" },
  { id: "nona-manis-hijau", nama: "Nona Manis Hijau", harga: 2500, kelompok: "kue-basah" },
  { id: "nona-manis-ubi-ungu", nama: "Nona Manis Ubi Ungu", harga: 2500, kelompok: "kue-basah" },
  { id: "kue-cucur-gula-merah", nama: "Kue Cucur Gula Merah", harga: 2000, kelompok: "kue-basah" },
  {
    id: "kanom-piak-poon",
    nama: "Kanom Piak Poon",
    harga: 4500,
    kelompok: "kue-basah",
    satuan: "cup",
  },
  { id: "kue-lumpur-lapindo", nama: "Kue Lumpur Lapindo", harga: 3000, kelompok: "kue-basah" },
  {
    id: "kue-mangkok-pink-isi-5",
    nama: "Kue Mangkok Pink Isi 5",
    harga: 9000,
    kelompok: "kue-basah",
  },
  {
    id: "kue-mangkok-spesial-isi-4",
    nama: "Kue Mangkok Spesial Isi 4",
    harga: 13000,
    kelompok: "kue-basah",
  },
  { id: "putu-ayu", nama: "Putu Ayu", harga: 2000, kelompok: "kue-basah" },
  { id: "putu-mayang", nama: "Putu Mayang", harga: 6000, kelompok: "kue-basah" },
  {
    id: "bika-ambon-bulat",
    nama: "Bika Ambon Bulat",
    harga: 2000,
    kelompok: "kue-basah",
    foto: bikaAmbon,
  },
  { id: "bika-ambon-oval-keju", nama: "Bika Ambon Oval Keju", harga: 3000, kelompok: "kue-basah" },
  { id: "cantik-manis-jagung", nama: "Cantik Manis Jagung", harga: 2000, kelompok: "kue-basah" },
  {
    id: "pisang-cokelat-hunkwe",
    nama: "Pisang Cokelat Hunkwe",
    harga: 2000,
    kelompok: "kue-basah",
  },
  { id: "pisang-garing", nama: "Pisang Garing", harga: 2000, kelompok: "kue-basah" },
  { id: "kueku-kecil", nama: "Kueku Kecil", harga: 2500, kelompok: "kue-basah", foto: kueku },
  { id: "kueku-besar", nama: "Kueku Besar", harga: 5000, kelompok: "kue-basah" },
  {
    id: "wingko-babat-semarang",
    nama: "Wingko Babat Semarang",
    harga: 3500,
    kelompok: "kue-basah",
  },
  { id: "mochi-isi-6", nama: "Mochi Isi 6", harga: 8000, kelompok: "kue-basah" },
  { id: "lopis-isi-2", nama: "Lopis Isi 2", harga: 8000, kelompok: "kue-basah" },
  { id: "klepon-isi-3", nama: "Klepon Isi 3", harga: 2500, kelompok: "kue-basah" },
  { id: "klepon-spesial-isi-4", nama: "Klepon Spesial Isi 4", harga: 5000, kelompok: "kue-basah" },
  { id: "serabi-solo", nama: "Serabi Solo", harga: 3000, kelompok: "kue-basah", foto: serabi },
  { id: "serabi-kuah-isi-2", nama: "Serabi Kuah Isi 2", harga: 8000, kelompok: "kue-basah" },
  {
    id: "bolu-gula-merah-manado",
    nama: "Bolu Gula Merah Manado",
    harga: 2500,
    kelompok: "bolu-cake",
  },
  {
    id: "bolu-gula-merah-manado-spesial",
    nama: "Bolu Gula Merah Manado Spesial",
    harga: 3000,
    kelompok: "bolu-cake",
  },
  { id: "rainbow-cake", nama: "Rainbow Cake", harga: 2500, kelompok: "bolu-cake" },
  { id: "bolu-kukus-bogel", nama: "Bolu Kukus Bogel", harga: 3500, kelompok: "bolu-cake" },
  { id: "bolu-kukus-jumbo", nama: "Bolu Kukus Jumbo", harga: 6000, kelompok: "bolu-cake" },
  { id: "bolu-boneka-isi-2", nama: "Bolu Boneka Isi 2", harga: 6000, kelompok: "bolu-cake" },
  { id: "bolu-karakter", nama: "Bolu Karakter", harga: 8500, kelompok: "bolu-cake" },
  { id: "brownies-karakter", nama: "Brownies Karakter", harga: 7500, kelompok: "bolu-cake" },
  { id: "muffin-choco-mini", nama: "Muffin Choco Mini", harga: 2500, kelompok: "bolu-cake" },
  {
    id: "muffin-choco-mete-besar",
    nama: "Muffin Choco/Mete Besar",
    harga: 4000,
    kelompok: "bolu-cake",
  },
  { id: "chiffon-pandan", nama: "Chiffon Pandan", harga: 3500, kelompok: "bolu-cake" },
  { id: "bolu-mamon", nama: "Bolu Mamon", harga: 4000, kelompok: "bolu-cake" },
  { id: "caramel", nama: "Caramel", harga: 2500, kelompok: "bolu-cake" },
  { id: "bolu-gulung", nama: "Bolu Gulung", harga: 3000, kelompok: "bolu-cake" },
  { id: "bolu-castella", nama: "Bolu Castella", harga: 6000, kelompok: "bolu-cake" },
  { id: "bolu-wenny-original", nama: "Bolu Wenny Original", harga: 5500, kelompok: "bolu-cake" },
  { id: "bolu-amoy", nama: "Bolu Amoy", harga: 2000, kelompok: "bolu-cake" },
  { id: "bolu-ketan-hitam", nama: "Bolu Ketan Hitam", harga: 6500, kelompok: "bolu-cake" },
  { id: "pancake-fla-cokelat", nama: "Pancake Fla Cokelat", harga: 2500, kelompok: "bolu-cake" },
  { id: "banana-roll", nama: "Banana Roll", harga: 3500, kelompok: "bolu-cake" },
  { id: "lapis-beras-pelangi", nama: "Lapis Beras Pelangi", harga: 2000, kelompok: "lapis-talam" },
  {
    id: "lapis-pepe-hijau-cokelat",
    nama: "Lapis Pepe Hijau/Cokelat",
    harga: 1500,
    kelompok: "lapis-talam",
  },
  { id: "lapis-pepe-spesial", nama: "Lapis Pepe Spesial", harga: 3000, kelompok: "lapis-talam" },
  { id: "lapis-kanji-bogor", nama: "Lapis Kanji Bogor", harga: 2500, kelompok: "lapis-talam" },
  { id: "balapis-manado", nama: "Balapis Manado", harga: 2000, kelompok: "lapis-talam" },
  {
    id: "balapis-manado-spesial",
    nama: "Balapis Manado Spesial",
    harga: 2500,
    kelompok: "lapis-talam",
  },
  { id: "lapis-legit-dkk", nama: "Lapis Legit dkk", harga: 3500, kelompok: "lapis-talam" },
  { id: "lapis-surabaya", nama: "Lapis Surabaya", harga: 3500, kelompok: "lapis-talam" },
  { id: "lapis-spesial-isi-2", nama: "Lapis Spesial Isi 2", harga: 10000, kelompok: "lapis-talam" },
  { id: "talam-ubi-standar", nama: "Talam Ubi Standar", harga: 2500, kelompok: "lapis-talam" },
  { id: "talam-ubi-spesial", nama: "Talam Ubi Spesial", harga: 5000, kelompok: "lapis-talam" },
  {
    id: "puding-mocacino-madona",
    nama: "Puding Mocacino Madona",
    harga: 2000,
    kelompok: "puding-pie",
  },
  { id: "puding-lapis-madona", nama: "Puding Lapis Madona", harga: 2500, kelompok: "puding-pie" },
  { id: "puding-buah-spesial", nama: "Puding Buah Spesial", harga: 3000, kelompok: "puding-pie" },
  {
    id: "puding-sutera-djadoel",
    nama: "Puding Sutera Djadoel",
    harga: 3500,
    kelompok: "puding-pie",
  },
  { id: "lapis-puding-spesial", nama: "Lapis Puding Spesial", harga: 4000, kelompok: "puding-pie" },
  {
    id: "puding-koktail",
    nama: "Puding Koktail",
    harga: 7500,
    kelompok: "puding-pie",
    satuan: "cup",
  },
  { id: "pie-buah-spesial", nama: "Pie Buah Spesial", harga: 3500, kelompok: "puding-pie" },
  {
    id: "pie-buah-jumbo-spesial",
    nama: "Pie Buah Jumbo Spesial",
    harga: 5000,
    kelompok: "puding-pie",
  },
  {
    id: "soes-buah-jumbo-spesial",
    nama: "Soes Buah Jumbo Spesial",
    harga: 5000,
    kelompok: "puding-pie",
  },
  { id: "soes-fla-vanilla", nama: "Soes Fla Vanilla", harga: 2500, kelompok: "puding-pie" },
  {
    id: "soes-fla-vanilla-jumbo",
    nama: "Soes Fla Vanilla Jumbo",
    harga: 3500,
    kelompok: "puding-pie",
  },
  { id: "klapertart", nama: "Klapertart", harga: 6000, kelompok: "puding-pie" },
  {
    id: "donat-kampung-gula-besta",
    nama: "Donat Kampung Gula Besta",
    harga: 2500,
    kelompok: "roti-donat",
  },
  { id: "donat-kentang-jumbo", nama: "Donat Kentang Jumbo", harga: 5000, kelompok: "roti-donat" },
  {
    id: "donat-kentang-mika-isi-2",
    nama: "Donat Kentang Mika Isi 2",
    harga: 8500,
    kelompok: "roti-donat",
  },
  { id: "aneka-roti", nama: "Aneka Roti", harga: 6000, kelompok: "roti-donat" },
  { id: "roti-goreng-isi-ayam", nama: "Roti Goreng Isi Ayam", harga: 5500, kelompok: "roti-donat" },
  { id: "bakpau-srikaya", nama: "Bakpau Srikaya", harga: 6500, kelompok: "roti-donat" },
  { id: "bakpau-daging-ayam", nama: "Bakpau Daging Ayam", harga: 7500, kelompok: "roti-donat" },
];

/** Semua kue yang ada fotonya, kue basah lebih dulu. */
export const KUE_BERFOTO = KATALOG.filter(berfoto).sort(
  (a, b) => Number(b.kelompok === "kue-basah") - Number(a.kelompok === "kue-basah"),
);
