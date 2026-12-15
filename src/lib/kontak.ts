export const WA_PHONE_DISPLAY = "+62 811-1528-500";
export const WA_LINK = "https://wa.me/628111528500";
export const CATALOG_PDF_LINK = "/katalog-maharasa.pdf";
export const MAPS_LINK = "https://maps.app.goo.gl/rQXTLXFBsGU6dDyz5";
export const INSTAGRAM_LINK = "https://www.instagram.com/maharasaalfa99/";

export function waLink(pesan: string) {
  return `${WA_LINK}?text=${encodeURIComponent(pesan)}`;
}

export function pesanKonsultasi(layanan: string) {
  return [
    `Halo Maharasa, saya mau konsultasi ${layanan}.`,
    "Tanggal acara:",
    "Jumlah orang:",
    "Budget:",
  ].join("\n");
}
