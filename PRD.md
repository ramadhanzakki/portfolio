# Product Requirements Document (PRD)
## Minimalist Fullstack Developer Portfolio Website

- **Versi:** 1.0
- **Status:** Draft Final (Siap Implementasi)
- **Tipe Produk:** Single-Page Personal Portfolio Website
- **Bahasa Konten:** Bilingual — English (Default) & Bahasa Indonesia (`EN / ID`)
- **Tech Stack Utama:** Next.js (App Router), TypeScript, Tailwind CSS, GSAP (`ScrollTrigger`), Lenis

---

## 1. Ringkasan Produk & Tujuan

### 1.1 Latar Belakang
Website ini adalah portfolio pribadi untuk seorang **Fullstack Developer** dengan pendekatan **Minimalist Aesthetic**. Alih-alih menampilkan banyak halaman yang memecah perhatian, seluruh pengalaman dikemas dalam **satu halaman yang terkurasi (3 section utama + minimal footer)** dengan fokus pada tipografi tajam, ruang kosong (*whitespace*) yang lega, dan satu interaksi unggulan pada bagian Project Showcase.

### 1.2 Target Audiens
1. **Tech Recruiters & Engineering Managers** — ingin menilai kualitas engineering, cakupan fullstack, dan proyek nyata dalam < 60 detik.
2. **Founders & Klien Freelance** — ingin melihat taste desain/produk, demo aplikasi live, dan menghubungi developer tanpa hambatan.

### 1.3 Tujuan Utama & Metrik Keberhasilan
| Tujuan | Indikator Keberhasilan |
| :--- | :--- |
| Kesan pertama kuat & profesional | Pengunjung langsung memahami identitas & spesialisasi dalam < 3 detik di Hero Section |
| Eksplorasi proyek yang *memorable* | Scroll horizontal berjalan mulus 60fps di desktop dan mudah dijelajahi di mobile |
| Konversi kontak tanpa gesekan | Email dapat disalin dalam 1 klik dengan feedback instan; tautan GitHub/LinkedIn jelas |
| Performa & kualitas teknis | Lighthouse Score ≥ 95 (Performance, Accessibility, Best Practices, SEO) |

---

## 2. Arah Desain & Sintesis Referensi

Desain menggabungkan dua referensi utama secara harmonis ke dalam **satu sistem visual Light Mode yang konsisten**:

| Referensi | Elemen yang Diadopsi | Adaptasi untuk Portfolio Ini |
| :--- | :--- | :--- |
| **[metic.studio/en](https://metic.studio/en)** (Hero) | Palette warm off-white (`#F4F4F2`), tinta hitam pekat (`#111111`), 1 aksen minimal, layout asimetris, H1 *oversized* dengan animasi masuk staggered, 2 tombol CTA berbentuk *pill* dengan ikon panah, serta navbar tipis yang *auto-hide*. | Disederhanakan menjadi **Tipografi & Whitespace Murni** — tanpa ruler pixel, tanpa dot-grid, tanpa objek 3D/lensa X-ray agar lebih tenang, ringan, dan fokus pada pesan. |
| **[oryzo.ai](https://oryzo.ai/)** (Intro Horizontal Gallery) | Section *pinned* yang mengubah scroll vertikal menjadi pergerakan deretan kartu secara horizontal, *focal dashed frame* di tengah layar, kartu aktif membesar penuh di dalam frame sementara kartu di sisi kiri/kanan mengecil sebagai thumbnail, dan sudut kartu tajam (`0px`). | Diterjemahkan dari tema gelap WebGL menjadi **Light Mode DOM/CSS + GSAP ScrollTrigger** sehingga menyatu mulus dengan Hero dan tetap cepat, responsif, serta ramah SEO/aksesibilitas. |

---

## 3. Design System & Visual Tokens

### 3.1 Color Palette (Light Mode Dominan)
Seluruh warna didefinisikan via CSS custom properties agar aksen mudah disesuaikan di kemudian hari.

| Token | Hex / Value | Penggunaan |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F4F4F2` | Latar utama seluruh halaman (warm off-white / alabaster) |
| `--bg-surface` | `#FFFFFF` | Latar modal detail proyek & badge sekunder |
| `--bg-subtle` | `#EAEAE6` | Placeholder gambar, hover state halus, tag tech stack |
| `--text-primary` | `#111111` | Headline H1, judul proyek, teks utama, tombol CTA primer |
| `--text-secondary` | `#555555` | Bio singkat, deskripsi proyek, teks pendukung |
| `--text-muted` | `#888888` | Micro-label, counter (`01 / 06`), copyright footer |
| `--border-subtle` | `rgba(17, 17, 17, 0.14)` | Garis pemisah tipis, outline tombol sekunder |
| `--border-focal` | `rgba(17, 17, 17, 0.28)` | Garis putus-putus (*dashed*) pada focal frame Project Showcase |
| `--accent` | `#FF2E2E` | Aksen minimal (titik wordmark, badge panah CTA primer, dot status aktif). *Opsional diganti sesuai preferensi personal.* |

### 3.2 Tipografi
Menggunakan `next/font` agar tanpa layout shift (*FOUT/FOIT*).

- **Display & UI Sans-Serif:** `Plus Jakarta Sans` atau `Geist` (neo-grotesque bersih dan geometris).
- **Technical Monospace (opsional untuk meta/counter):** `JetBrains Mono` atau `Geist Mono` untuk indeks proyek (`01 / 06`), tahun, dan micro-caps.

| Gaya | Ukuran (Desktop → Mobile) | Weight | Line Height / Tracking |
| :--- | :--- | :--- | :--- |
| **Hero H1** | `clamp(3rem, 7.5vw, 6.5rem)` | `600`–`700` | `0.95` / `-0.04em` |
| **Section Heading** | `clamp(2rem, 4vw, 3.25rem)` | `600` | `1.05` / `-0.03em` |
| **Modal / Card Title** | `clamp(1.25rem, 2vw, 1.75rem)` | `600` | `1.2` / `-0.02em` |
| **Body Copy** | `1rem` – `1.125rem` | `400` | `1.6` / `0` |
| **Micro Label / Counter** | `0.75rem` – `0.8125rem` | `500` | `1.2` / `+0.08em` (uppercase) |

### 3.3 Shape & Motion Principles
- **Border Radius:**
  - Kartu Proyek: **`0px` (sharp corners)** untuk kesan editorial minimalis ala `oryzo.ai`.
  - Tombol CTA, Toggle Bahasa, Tech Stack Pills: **`9999px` (full pill)** ala `metic.studio`.
  - Modal Proyek: **`4px`–`8px`** (halus namun tetap tegas).
- **Motion:**
  - Smooth scroll via **Lenis** dengan damping natural.
  - Animasi entrance menggunakan easing `power3.out` (`0.6s`–`0.9s`).
  - Menghormati `prefers-reduced-motion: reduce` (menonaktifkan parallax/scrubbing berat dan mengganti dengan transisi instan/opacity).

---

## 4. Arsitektur Informasi & Alur Halaman

Website berbentuk **single-page scrolling experience** dengan 3 section utama dan 1 footer minimalis:

```mermaid
flowchart TD
    Nav["Fixed Minimal Navbar (Wordmark | Work | Contact | EN/ID)"]
    Hero["Section 1: Hero Section\n(Pure Typography & Whitespace)"]
    Showcase["Section 2: Project Showcase\n(Pinned Horizontal Scroll Gallery)"]
    Modal["Project Detail Modal\n(Image, Summary, Tech Stack, Live/GitHub CTAs)"]
    Contact["Section 3: Contact Section\n(Copy Email + Toast + Direct Links)"]
    Footer["Bonus: Minimal Footer\n(Copyright + Back to Top)"]

    Nav -.-> Hero
    Nav -.-> Showcase
    Nav -.-> Contact
    Hero --> Showcase
    Showcase <--> Modal
    Showcase --> Contact
    Contact --> Footer
```

---

## 5. Spesifikasi Fungsional Per Section

### 5.1 Navigation Bar
- **Tinggi:** `72px` fixed di bagian atas, latar transparan di top halaman dan menjadi `rgba(244, 244, 242, 0.85)` dengan `backdrop-blur-md` saat di-scroll ke atas.
- **Elemen Kiri:** Wordmark nama/brand singkat (misal `zakki.` dengan titik berwarna `--accent`). Klik menggulir mulus ke atas (`#hero`).
- **Elemen Kanan:**
  - Anchor links: `Projects` / `Proyek` (`#projects`) dan `Contact` / `Kontak` (`#contact`).
  - **Language Toggle (`EN / ID`)**: Pill switcher kecil yang menandai bahasa aktif secara jelas.
- **Perilaku Scroll:** Auto-hide ke atas saat user scroll ke bawah (agar fokus penuh ke Hero & Horizontal Showcase), dan muncul kembali saat user scroll ke atas.

### 5.2 Section 1 — Hero Section (`#hero`)
Mengadaptasi komposisi asimetris `metic.studio/en` dalam bentuk **Tipografi & Whitespace Murni**.

- **Layout Desktop (`100svh`, min-height `640px`):**
  - Ruang bagian atas dibiarkan lega (*breathing whitespace*) — tanpa objek 3D, tanpa grid/ruler teknis.
  - **Kiri-Bawah:** Headline H1 super besar (2–3 baris pendek, left-aligned) yang merangkum proposisi nilai sebagai Fullstack Developer.
  - **Kanan-Bawah:**
    - Paragraf bio singkat (2–3 baris, max-width `38ch`) mengenai peran fullstack (frontend + backend + product mindset).
    - 2 tombol CTA berbentuk *pill* sejajar:
      1. **Primary CTA (Solid Black Pill `#111111`, teks `#F4F4F2`):** `"View Projects"` / `"Lihat Proyek"` dengan circular arrow badge beraksen `--accent` (`↓` atau `↗`) → smooth scroll ke `#projects`.
      2. **Secondary CTA (Outlined Pill, border `--border-subtle`):** `"Get in Touch"` / `"Hubungi Saya"` → smooth scroll ke `#contact`.
- **Layout Mobile (`< 768px`):** Stacked vertikal yang bersih dengan jarak lega: H1 → Bio → 2 Pill CTAs.
- **Animasi:**
  - Staggered kinetic text reveal per baris/kata saat halaman pertama dimuat (`y: 40 → 0`, `opacity: 0 → 1`, masked overflow).
  - Bio & CTAs muncul menyusul dengan delay `~250ms`.
  - Saat scroll keluar menuju Project Showcase, konten Hero mengalami subtle parallax lift dan fade halus.

### 5.3 Section 2 — Project Showcase (`#projects`)
Mengadaptasi mekanik galeri horizontal `oryzo.ai` dengan estetika Light Mode.

#### A. Pengalaman Desktop (`>= 1024px`) — Pinned Horizontal Scroll
- **Stage Pinned (`100vh`):** Section di-pin oleh **GSAP ScrollTrigger** (`pin: true`, `scrub: 1`). Scroll vertikal user diterjemahkan secara kontinu menjadi pergerakan strip kartu proyek dari **kanan ke kiri**.
- **Left Rail Metadata:**
  - Di sisi kiri (tidak bertumpuk dengan kartu tengah):
    - Eyebrow micro-caps (`SELECTED WORK` / `PROYEK PILIHAN`)
    - Judul section singkat (`Projects` / `Proyek`)
    - Indikator posisi dinamis (misal `01 / 06`) + judul proyek yang sedang berada di focal frame.
- **Center Focal Frame:**
  - Bingkai vertikal bergaris putus-putus (`1px dashed var(--border-focal)`) berada di tengah viewport, tinggi ~`72vh`–`78vh`, rasio portrait/editorial (`~4:5` atau `3:4`).
- **Deretan Kartu Proyek & Efek Skala Dinamis:**
  - **Kartu Aktif (di dalam focal frame):** Tampil pada skala penuh (~`94%` dari ukuran focal frame) dengan gambar preview tajam, sudut `0px`, dan label ringkas (judul + kategori/tahun) di bawah atau overlay minimal saat hover (`"View details ↗"`).
  - **Kartu Samping (kiri & kanan luar focal frame):** Tampil sejajar secara vertikal di tengah dengan skala mengecil (~`42%`–`48%` dari tinggi kartu aktif) dan opacity sedikit diredam (`0.65`–`0.75`).
  - **Transisi Kontinu:** Saat user men-scroll, kartu yang masuk ke focal frame membesar secara proporsional dan kartu yang keluar menyusut kembali secara halus (dihitung berdasarkan jarak kartu dari titik tengah viewport saat ScrollTrigger `onUpdate`).
- **Bottom Cue:** Micro-label halus di bawah frame (`SCROLL TO EXPLORE ↓` / `GULIR UNTUK MENJELAJAHI ↓`) + progress bar tipis di bawah atau tepi kanan.
- **Interaksi Klik:** Mengklik kartu aktif membuka **Project Detail Modal**. Mengklik kartu samping yang terlihat dapat otomatis menggulir halus ke posisi kartu tersebut atau langsung membuka modalnya (rekomendasi: langsung membuka modal agar responsif terhadap intensi user).

#### B. Pengalaman Mobile & Tablet (`< 1024px`) + `prefers-reduced-motion`
- Menonaktifkan scroll-pinning berat agar pengalaman sentuh tetap natural.
- Menggunakan **horizontal scroll-snap carousel** (`overflow-x-auto snap-x snap-mandatory`) dengan kartu portrait ber-gap rapi, sedikit *peek* kartu berikutnya di sisi kanan, serta indikator slide (`01 / 06`).
- Ketuk kartu mana saja langsung membuka Project Detail Modal.

#### C. Project Detail Modal
Saat kartu proyek diklik, muncul modal minimalis di atas halaman (tanpa berpindah rute):
- **Konten Wajib:**
  1. **Gambar Preview Proyek:** Rasio `16:10` (high-res screenshot/mockup) dengan sudut tajam/halus dan latar `--bg-subtle` saat loading.
  2. **Header Proyek:** Judul proyek, tahun pembuatan, dan peran singkat (misal `Fullstack Developer`).
  3. **Deskripsi Ringkas:** 1 paragraf padat (2–4 kalimat, bilingual EN/ID) yang menjelaskan masalah yang diselesaikan, fitur kunci, serta sisi frontend & backend yang dibangun.
  4. **Tech Stack:** Deretan pill badge minimalis (contoh: `Next.js`, `TypeScript`, `PostgreSQL`, `Prisma`, `Docker`).
  5. **Tombol CTA Eksternal:**
     - **Live Website (`↗`)** — tombol solid black pill (ditampilkan jika `liveUrl` tersedia).
     - **GitHub Repository (`↗`)** — tombol outlined pill dengan ikon GitHub (ditampilkan jika `githubUrl` tersedia; jika repo private, tombol disembunyikan atau tampil sebagai badge non-aktif `"Private Repo"`).
- **Perilaku & Aksesibilitas Modal:**
  - Saat modal terbuka: panggil `lenis.stop()` dan lock body scroll agar halaman belakang tidak ikut bergerak.
  - Saat modal ditutup: panggil `lenis.start()` dan kembalikan fokus ke kartu pemicu.
  - Cara menutup: klik tombol `×` di kanan atas modal, klik area backdrop gelap transparan, atau tekan tombol `Escape`.
  - Menggunakan atribut ARIA (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`) dan focus trap.

### 5.4 Section 3 — Contact Section (`#contact`)
Minimalis, bebas form, fokus pada kecepatan kontak (**Direct Links & Copy Email Saja**).

- **Layout:** Whitespace luas (`min-height: 70vh`, konten terpusat atau aligned sesuai grid utama).
- **Elemen:**
  1. **Availability Badge (Opsional):** Titik kecil beraksen `--accent` + teks micro-caps (`AVAILABLE FOR NEW OPPORTUNITIES` / `TERBUKA UNTUK PELUANG BARU`).
  2. **Headline Ajakan:** Teks besar & langsung (misal EN: *"Let's build something together."* / ID: *"Mari bangun sesuatu bersama."*).
  3. **Primary Action — Copy Email:**
     - Menampilkan alamat email secara jelas dengan tombol pill besar atau interaktif untuk **1-klik salin email** (`navigator.clipboard.writeText`).
     - **Feedback Instan:** Ikon berubah dari `Copy` menjadi `Check` selama `2 detik` + muncul **Toast Notification** minimalis di pojok bawah layar (`"Email copied to clipboard"` / `"Email berhasil disalin"`).
     - Menyediakan fallback tautan `mailto:` kecil di samping/bawahnya bagi user yang lebih suka membuka email client langsung.
  4. **Direct Social Links:** Tautan horizontal yang bersih dengan efek underline/arrow hover:
     - **GitHub**
     - **LinkedIn**
     - **X / Twitter** *(opsional)*
     - **Download Resume / CV (PDF)** *(opsional, sangat direkomendasikan untuk recruiter)*

### 5.5 Bonus — Minimal Footer
- Ditempatkan tepat di bawah Contact Section dengan pembatas hairline `1px solid var(--border-subtle)`.
- Layout 1 baris di desktop (kiri–kanan), stacked rapi di mobile:
  - **Kiri:** `© 2026 [Nama Developer]. All rights reserved.` (terjemahan sesuai bahasa aktif).
  - **Tengah (opsional):** Lokasi & zona waktu lokal (misal `Indonesia (WIB / UTC+7)`).
  - **Kanan:** Tombol teks minimalis `Back to top ↑` / `Kembali ke atas ↑` yang menggulir mulus ke puncak halaman via Lenis.

---

## 6. Sistem Bilingual (`EN / ID`)

### 6.1 Arsitektur Implementasi
- **Pendekatan:** Typed dictionary (`src/content/translations.ts` & `src/content/projects.ts`) + React Context (`LanguageProvider`) dengan persistensi `localStorage` dan sinkronisasi `document.documentElement.lang`.
- **Alasan Pemilihan:** Karena website ini berupa **single-page dengan GSAP ScrollTrigger pinned section**, mengganti bahasa secara *in-place* (tanpa pindah URL / reload halaman) memastikan **posisi scroll dan kalkulasi ScrollTrigger tidak rusak atau lompat ke atas**, sementara SSR default tetap berbahasa Inggris (`en`) untuk SEO global.

### 6.2 Contoh Copywriting Bilingual (Draft Siap Pakai)

| Elemen | English (`EN` — Default) | Bahasa Indonesia (`ID`) |
| :--- | :--- | :--- |
| **Nav Links** | `Projects` · `Contact` | `Proyek` · `Kontak` |
| **Hero H1** | `Fullstack developer crafting clean, scalable web products.` | `Fullstack developer yang membangun produk web bersih dan skalabel.` |
| **Hero Bio** | `Focused on thoughtful interfaces and reliable backend systems — turning complex ideas into fast, maintainable software.` | `Berfokus pada antarmuka yang rapi dan sistem backend yang andal — mengubah ide kompleks menjadi perangkat lunak yang cepat dan mudah dirawat.` |
| **Hero Primary CTA** | `View Projects` | `Lihat Proyek` |
| **Hero Secondary CTA** | `Get in Touch` | `Hubungi Saya` |
| **Showcase Eyebrow** | `SELECTED WORK` | `PROYEK PILIHAN` |
| **Showcase Scroll Cue** | `SCROLL TO EXPLORE` | `GULIR UNTUK MENJELAJAHI` |
| **Modal CTA (Live / Repo)** | `Visit Website` · `Source Code` | `Kunjungi Web` · `Lihat GitHub` |
| **Contact Headline** | `Have a project or role in mind? Let's talk.` | `Punya proyek atau peluang kolaborasi? Mari berdiskusi.` |
| **Copy Email Button** | `Copy Email` | `Salin Email` |
| **Toast Copy Success** | `Email copied to clipboard` | `Email berhasil disalin` |
| **Footer Back to Top** | `Back to top ↑` | `Kembali ke atas ↑` |

---

## 7. Skema Data Proyek

Agar penambahan atau pembaruan proyek mudah dilakukan tanpa mengubah komponen UI, seluruh data proyek disimpan dalam file terstruktur (`src/content/projects.ts`).

```ts
export type Locale = "en" | "id";

export interface LocalizedText {
  en: string;
  id: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: LocalizedText;       // e.g. { en: "Fullstack Web App", id: "Aplikasi Web Fullstack" }
  role: LocalizedText;           // e.g. { en: "Fullstack Developer", id: "Fullstack Developer" }
  thumbnail: string;             // Portrait/editorial image for horizontal card (4:5)
  previewImage: string;          // Landscape image for modal preview (16:10)
  summary: LocalizedText;        // Concise 2-4 sentence description shown in Modal
  techStack: string[];           // e.g. ["Next.js", "TypeScript", "PostgreSQL", "Prisma"]
  liveUrl?: string;              // Optional live demo URL
  githubUrl?: string;            // Optional GitHub repository URL
}
```

*Rekomendasi jumlah proyek awal:* **4 hingga 6 proyek terbaik** (cukup panjang untuk membuat efek scroll horizontal terasa memuaskan, namun tidak terlalu panjang sehingga melelahkan untuk di-scroll).

---

## 8. Arsitektur Teknis & Struktur Folder

### 8.1 Dependensi Utama
- `next` (App Router, latest stable) + `react` + `typescript`
- `tailwindcss`
- `gsap` (dengan plugin `ScrollTrigger` & `@gsap/react` untuk cleanup `useGSAP` yang aman di React Strict Mode)
- `lenis` (smooth scrolling)
- `lucide-react` (ikon minimalis konsisten)

### 8.2 Struktur Folder yang Direkomendasikan
```text
Portfolio/
├── public/
│   ├── images/
│   │   └── projects/           # Thumbnail (4:5) & preview (16:10) proyek
│   └── resume.pdf              # Opsional: CV/Resume
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Font setup, metadata SEO, LanguageProvider, SmoothScrollProvider
│   │   ├── page.tsx            # Single-page assembly (Navbar, Hero, Showcase, Contact, Footer)
│   │   └── globals.css         # Tailwind & CSS design tokens
│   ├── components/
│   │   ├── Navbar.tsx          # Fixed auto-hide header + EN/ID toggle
│   │   ├── HeroSection.tsx     # Pure typographic asymmetric Hero
│   │   ├── ProjectShowcase.tsx # Pinned GSAP horizontal gallery (desktop) + snap carousel (mobile)
│   │   ├── ProjectModal.tsx    # Accessible project detail modal
│   │   ├── ContactSection.tsx  # Copy email + direct links
│   │   ├── Footer.tsx          # Minimal footer + back-to-top
│   │   ├── SmoothScroll.tsx    # Lenis + GSAP ScrollTrigger sync provider
│   │   └── Toast.tsx           # Lightweight copy-email feedback toast
│   ├── context/
│   │   └── LanguageContext.tsx # EN/ID state + localStorage persistence
│   └── content/
│       ├── siteConfig.ts       # Nama, email, social links, availability status
│       ├── translations.ts     # UI copy dictionary (EN & ID)
│       └── projects.ts         # Daftar proyek terstruktur
└── PRD.md
```

### 8.3 Catatan Integrasi Kritis (GSAP + Lenis + Next.js)
1. **Sinkronisasi Ticker:** Hubungkan Lenis ke `gsap.ticker.add((time) => lenis.raf(time * 1000))` dan matikan lag smoothing (`gsap.ticker.lagSmoothing(0)`), serta panggil `ScrollTrigger.update` pada event `lenis.on("scroll", ScrollTrigger.update)`.
2. **React Strict Mode Cleanup:** Selalu bungkus animasi GSAP di dalam `useGSAP()` atau `gsap.context()` + `gsap.matchMedia()` agar pin & trigger dibersihkan sempurna saat unmount/re-render dan otomatis menyesuaikan breakpoint desktop vs mobile.
3. **Refresh pada Perubahan Layout:** Panggil `ScrollTrigger.refresh()` setelah font selesai dimuat (`document.fonts.ready`) dan saat perubahan bahasa mengubah tinggi teks secara signifikan.
4. **Pause Lenis Saat Modal Aktif:** Ekspos instance Lenis via context/hook sehingga `ProjectModal` dapat memanggil `lenis.stop()` saat buka dan `lenis.start()` saat tutup.

---

## 9. Persyaratan Non-Fungsional

- **Performa:**
  - Optimasi seluruh gambar proyek menggunakan `next/image` (format WebP/AVIF, `sizes` akurat, lazy loading untuk kartu jauh, `priority` untuk gambar awal).
  - Animasi hanya memanipulasi properti GPU-composited (`transform`, `opacity`) — hindari animasi `width`, `height`, `top`, `left` pada scroll frame.
- **Aksesibilitas (WCAG 2.1 AA):**
  - Rasio kontras `#111111` pada `#F4F4F2` (~`17:1`, lolos AAA).
  - Semua elemen interaktif (kartu proyek, toggle bahasa, tombol copy email, modal) dapat diakses penuh lewat keyboard dengan `focus-visible` ring yang jelas.
  - Fallback penuh untuk `prefers-reduced-motion: reduce`.
- **SEO & Social Sharing:**
  - Metadata lengkap di `src/app/layout.tsx` (`title`, `description`, `openGraph`, `twitter` card, favicon).
  - Struktur HTML semantik (`<header>`, `<main>`, `<section>`, `<footer>`, satu `<h1>` pada Hero).

---

## 10. Roadmap Implementasi (Tahapan Pengerjaan)

| Fase | Fokus Pekerjaan | Deliverable |
| :--- | :--- | :--- |
| **Fase 1: Foundation** | Inisialisasi Next.js + Tailwind + TypeScript, setup design tokens, font, `LanguageContext`, dan `SmoothScroll` (Lenis + GSAP). | Boilerplate berjalan bersih dengan smooth scroll & toggle `EN/ID`. |
| **Fase 2: Navbar & Hero** | Implementasi Navbar auto-hide dan Hero Section asimetris dengan animasi entrance tipografi murni. | Hero & Navbar tampil presisi di desktop & mobile. |
| **Fase 3: Project Showcase & Modal** | Implementasi pinned horizontal scroll + focal dashed frame + dynamic card scaling (desktop), snap carousel (mobile), dan `ProjectModal`. | Showcase interaktif 60fps + modal detail berfungsi penuh. |
| **Fase 4: Contact & Footer** | Implementasi Contact Section (copy email + toast + direct links) dan Minimal Footer + back-to-top. | Alur lengkap dari Hero sampai Footer selesai. |
| **Fase 5: Polish & Launch** | Pengisian konten proyek asli, audit responsive & reduced-motion, optimasi Lighthouse & SEO metadata, deploy ke Vercel. | Website portfolio live dan siap dibagikan. |

---

## 11. Out of Scope (Versi 1.0)
Hal-hal berikut sengaja dikecualikan agar v1 tetap minimalis, cepat selesai, dan mudah dirawat:
- Contact form & integrasi backend/SMTP email.
- Halaman detail proyek terpisah (`/projects/[slug]`) atau blog/CMS eksternal.
- Objek 3D WebGL / Three.js atau elemen dekoratif teknis (ruler/X-ray).
- Theme switcher Dark/Light Mode (v1 fokus menyempurnakan Light Mode dominan).
