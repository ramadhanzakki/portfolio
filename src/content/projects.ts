import type { Locale } from "./translations";

export type LocalizedText = Record<Locale, string>;

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: LocalizedText;
  role: LocalizedText;
  thumbnail: string;
  previewImage: string;
  summary: LocalizedText;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "mochimod-pos",
    title: "Point of Sales Mochimod-id",
    year: "2025",
    category: {
      en: "POS & Inventory System",
      id: "Sistem POS & Inventori",
    },
    role: {
      en: "Fullstack Developer",
      id: "Fullstack Developer",
    },
    thumbnail: "/images/projects/mochimod-pos.jpg",
    previewImage: "/images/projects/mochimod-pos.jpg",
    summary: {
      en: "A point-of-sale web application built for Mochimod MSME to solve daily stock tracking for mochi and juice items as well as QRIS payment reconciliation. Covers the cashier cart checkout, real-time stock status management, and sales reporting in one unified React, Inertia.js, and Laravel workflow.",
      id: "Website kasir (POS) untuk UMKM Mochimod yang mengatasi masalah pencatatan stok mochi dan jus serta rekonsiliasi pembayaran via QRIS. Mencakup keranjang transaksi kasir, manajemen produk dan stok real-time, hingga laporan penjualan dalam satu alur React, Inertia.js, dan Laravel.",
    },
    techStack: ["React", "Inertia.js", "Laravel", "MySQL"],
    githubUrl: "https://github.com/Kirosaurus/mochimod-id",
  },
  {
    id: "ppm-generus",
    title: "PPM Generus",
    year: "2025",
    category: {
      en: "Directory Platform",
      id: "Platform Direktori",
    },
    role: {
      en: "Fullstack Developer",
      id: "Fullstack Developer",
    },
    thumbnail: "/images/projects/ppm-generus.jpg",
    previewImage: "/images/projects/ppm-generus.jpg",
    summary: {
      en: "A discovery platform helping university students who want to pursue higher education while living in an Islamic boarding environment find the nearest Pondok Pesantren Mahasiswa (PPM) to their campus, complete with search and structured profile listings.",
      id: "Platform pencarian yang memudahkan mahasiswa yang ingin berkuliah sekaligus menjadi santri untuk menemukan Pondok Pesantren Mahasiswa (PPM) terdekat dengan kampusnya, lengkap dengan pencarian kampus dan daftar profil pesantren.",
    },
    techStack: ["Laravel", "MySQL"],
    liveUrl: "https://ppm.generus.app/",
  },
  {
    id: "catalog-sumber-manis",
    title: "Catalog Sumber Manis",
    year: "2025",
    category: {
      en: "Product Catalog & Admin CMS",
      id: "Katalog Produk & CMS Admin",
    },
    role: {
      en: "Fullstack Developer",
      id: "Fullstack Developer",
    },
    thumbnail: "/images/projects/catalog-sumber-manis.svg",
    previewImage: "/images/projects/catalog-sumber-manis.svg",
    summary: {
      en: "A digital product catalog for a local grocery store showcasing available merchandise alongside active promotions. Includes a dedicated admin dashboard to manage product listings and promotional banners cleanly.",
      id: "Website katalog untuk toko kelontong yang menampilkan daftar produk beserta promo yang sedang berlangsung. Dilengkapi halaman admin khusus untuk mengelola data produk dan banner promo dengan mudah.",
    },
    techStack: ["Laravel", "MySQL"],
    githubUrl: "https://github.com/ramadhanzakki/katalog-sumbermanis",
  },
];
