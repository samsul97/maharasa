import { INSTAGRAM_LINK, MAPS_LINK, WA_PHONE_DISPLAY } from "./kontak";

// maharasa.co dialihkan ke www, jadi www yang dipakai sebagai alamat utama.
export const SITE_URL = "https://www.maharasa.co";
export const NAMA_SITUS = "Maharasa by Alfa 99";
export const JAM_BUKA = "Buka setiap hari, 06.00–20.00 WIB";
export const ALAMAT = "Modern Town Market Blok KG 01, Jl. Hartono Raya, Kota Tangerang";

/** Judul, deskripsi, canonical, dan data share untuk satu halaman. */
export function seoHalaman({
  path,
  judul,
  deskripsi,
}: {
  path: string;
  judul: string;
  deskripsi: string;
}) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title: judul },
      { name: "description", content: deskripsi },
      { property: "og:title", content: judul },
      { property: "og:description", content: deskripsi },
      { property: "og:url", content: url },
      { name: "twitter:title", content: judul },
      { name: "twitter:description", content: deskripsi },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function jsonLd(data: object) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

// Rating sengaja tidak dimasukkan: Google tidak menerima ulasan yang ditampilkan bisnis
// tentang dirinya sendiri.
export const DATA_TOKO = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Bakery",
      "@id": `${SITE_URL}/#toko`,
      name: NAMA_SITUS,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-512.png`,
      image: `${SITE_URL}/og-maharasa.jpg`,
      telephone: WA_PHONE_DISPLAY,
      foundingDate: "2019-03-23",
      founder: { "@type": "Person", name: "Aldi Faisal" },
      priceRange: "Rp 1.500 - Rp 17.000",
      currenciesAccepted: "IDR",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Modern Town Market Blok KG 01, Jl. Hartono Raya",
        addressLocality: "Kota Tangerang",
        addressRegion: "Banten",
        addressCountry: "ID",
      },
      geo: { "@type": "GeoCoordinates", latitude: -6.1951158, longitude: 106.636739 },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "06:00",
        closes: "20:00",
      },
      hasMap: MAPS_LINK,
      hasMenu: `${SITE_URL}/katalog`,
      sameAs: [INSTAGRAM_LINK],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#situs`,
      name: NAMA_SITUS,
      url: `${SITE_URL}/`,
      inLanguage: "id-ID",
      publisher: { "@id": `${SITE_URL}/#toko` },
    },
  ],
};

export const DATA_KATALOG = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Beranda", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Katalog kue", item: `${SITE_URL}/katalog` },
  ],
};
