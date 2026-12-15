import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: false,
  tanstackStart: {
    server: { entry: "server" },
    // Setiap halaman dibuat jadi HTML utuh saat build. Route baru harus didaftarkan di sini.
    prerender: { enabled: true, crawlLinks: false, failOnError: true },
    pages: [{ path: "/" }, { path: "/katalog" }],
  },
});
