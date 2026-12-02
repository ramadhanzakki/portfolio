export type Locale = "en" | "id";

export interface TranslationSchema {
  nav: {
    projects: string;
    contact: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    headlineLines: [string, string, string];
    bio: string;
    primaryCta: string;
    secondaryCta: string;
  };
  showcase: {
    eyebrow: string;
    title: string;
    scrollCue: string;
    swipeCue: string;
    viewDetails: string;
  };
  modal: {
    roleLabel: string;
    techStackLabel: string;
    visitWebsite: string;
    sourceCode: string;
    closeLabel: string;
  };
  contact: {
    availability: string;
    headline: string;
    subcopy: string;
    copyEmail: string;
    copied: string;
    toastCopied: string;
    openMail: string;
  };
  footer: {
    rights: string;
    backToTop: string;
  };
}

export const translations: Record<Locale, TranslationSchema> = {
  en: {
    nav: {
      projects: "Projects",
      contact: "Contact",
      languageLabel: "Switch language",
    },
    hero: {
      eyebrow: "FULLSTACK DEVELOPER · MALANG, ID",
      headlineLines: [
        "Fullstack developer",
        "building clean,",
        "useful web apps.",
      ],
      bio: "I'm Zakki — a university student and fullstack developer focused on thoughtful interfaces and reliable backend systems with Laravel, React, and MySQL.",
      primaryCta: "View Projects",
      secondaryCta: "Get in Touch",
    },
    showcase: {
      eyebrow: "SELECTED WORK",
      title: "Projects",
      scrollCue: "SCROLL TO EXPLORE",
      swipeCue: "SWIPE TO EXPLORE",
      viewDetails: "View details",
    },
    modal: {
      roleLabel: "Role",
      techStackLabel: "Tech Stack",
      visitWebsite: "Visit Website",
      sourceCode: "GitHub Repo",
      closeLabel: "Close modal",
    },
    contact: {
      availability: "UNIVERSITY STUDENT · OPEN TO OPPORTUNITIES",
      headline: "Let's build something together.",
      subcopy:
        "Have a project, internship, or collaboration in mind? Copy my email or reach out directly.",
      copyEmail: "Copy Email",
      copied: "Copied!",
      toastCopied: "Email copied to clipboard",
      openMail: "Open Mail App",
    },
    footer: {
      rights: "All rights reserved.",
      backToTop: "Back to top",
    },
  },
  id: {
    nav: {
      projects: "Proyek",
      contact: "Kontak",
      languageLabel: "Ganti bahasa",
    },
    hero: {
      eyebrow: "FULLSTACK DEVELOPER · MALANG, ID",
      headlineLines: [
        "Fullstack developer",
        "membangun web",
        "bersih & bermanfaat.",
      ],
      bio: "Saya Zakki — mahasiswa sekaligus fullstack developer yang fokus membangun antarmuka rapi dan sistem backend andal dengan Laravel, React, dan MySQL.",
      primaryCta: "Lihat Proyek",
      secondaryCta: "Hubungi Saya",
    },
    showcase: {
      eyebrow: "PROYEK PILIHAN",
      title: "Proyek",
      scrollCue: "GULIR UNTUK MENJELAJAHI",
      swipeCue: "GESER UNTUK MENJELAJAHI",
      viewDetails: "Lihat detail",
    },
    modal: {
      roleLabel: "Peran",
      techStackLabel: "Tech Stack",
      visitWebsite: "Kunjungi Web",
      sourceCode: "Lihat GitHub",
      closeLabel: "Tutup modal",
    },
    contact: {
      availability: "MAHASISWA · TERBUKA UNTUK PELUANG",
      headline: "Mari bangun sesuatu bersama.",
      subcopy:
        "Punya ide proyek, peluang magang, atau kolaborasi? Salin email saya atau hubungi langsung.",
      copyEmail: "Salin Email",
      copied: "Tersalin!",
      toastCopied: "Email berhasil disalin",
      openMail: "Buka Aplikasi Email",
    },
    footer: {
      rights: "Seluruh hak cipta dilindungi.",
      backToTop: "Kembali ke atas",
    },
  },
};
