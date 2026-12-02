import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { SmoothScroll } from "@/components/SmoothScroll";
import { siteConfig } from "@/content/siteConfig";

export const metadata: Metadata = {
  title: `${siteConfig.fullName} — Fullstack Developer`,
  description:
    "Minimalist portfolio of Muhammad Zakki Fitra Ramadhan, a Fullstack Developer based in Malang, Indonesia building clean and reliable web applications with Laravel, React, and MySQL.",
  openGraph: {
    title: `${siteConfig.fullName} — Fullstack Developer`,
    description:
      "Fullstack Developer based in Malang, Indonesia. Building clean, scalable web products with Laravel, React, and MySQL.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.fullName} — Fullstack Developer`,
    description:
      "Fullstack Developer based in Malang, Indonesia. Building clean, scalable web products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <LanguageProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
