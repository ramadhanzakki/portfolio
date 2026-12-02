"use client";

import React, { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/content/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScroll";

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const { scrollTo } = useSmoothScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (currentY > 80 && currentY > lastScrollY.current + 6) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6 || currentY <= 40) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 h-[72px] transition-all duration-300 ease-out ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled
          ? "bg-[rgba(244,244,242,0.86)] backdrop-blur-md border-b border-[var(--border-subtle)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-16">
        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="cursor-pointer text-lg font-bold tracking-[-0.03em] text-[var(--text-primary)] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          aria-label={siteConfig.fullName}
        >
          {siteConfig.wordmark}
          <span className="text-[var(--accent)]">.</span>
        </button>

        <nav className="flex items-center gap-5 sm:gap-7">
          <button
            type="button"
            onClick={() => scrollTo("#projects")}
            className="cursor-pointer text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          >
            {t.nav.projects}
          </button>

          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            className="cursor-pointer text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          >
            {t.nav.contact}
          </button>

          <div
            className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-white/60 p-0.5 font-mono text-[11px] font-medium"
            role="group"
            aria-label={t.nav.languageLabel}
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                locale === "en"
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                locale === "id"
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              ID
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
