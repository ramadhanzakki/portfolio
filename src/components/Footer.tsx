"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/content/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScroll";

export function Footer() {
  const { t } = useLanguage();
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="border-t border-[var(--border-subtle)] px-6 py-8 md:px-12 lg:px-16">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-[var(--text-muted)]">
          © 2026 {siteConfig.fullName}. {t.footer.rights}
        </p>

        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="group inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
        >
          <span>{t.footer.backToTop}</span>
          <ArrowUp
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </footer>
  );
}
