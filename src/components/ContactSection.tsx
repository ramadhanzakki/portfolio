"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { siteConfig } from "@/content/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

interface ContactSectionProps {
  onShowToast: (message: string) => void;
}

export function ContactSection({ onShowToast }: ContactSectionProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      onShowToast(t.contact.toastCopied);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = siteConfig.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        onShowToast(t.contact.toastCopied);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <section
      id="contact"
      className="px-6 py-28 md:px-12 md:py-36 lg:px-16 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2.5">
            <span
              className="h-2 w-2 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase">
              {t.contact.availability}
            </span>
          </div>

          <h2 className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--text-primary)]">
            {t.contact.headline}
          </h2>

          <p className="mt-5 max-w-[46ch] text-base leading-[1.6] text-[var(--text-secondary)] md:text-lg">
            {t.contact.subcopy}
          </p>

          {/* 1-Click Copy Email + Mailto Fallback */}
          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex max-w-full cursor-pointer flex-wrap items-center justify-between gap-3 rounded-full bg-[var(--text-primary)] py-2 pr-2.5 pl-4 text-sm font-medium text-[var(--bg-canvas)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] sm:py-2.5 sm:pr-3 sm:pl-5 sm:text-base"
            >
              <span className="truncate font-mono text-xs sm:text-sm">
                {siteConfig.email}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{t.contact.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.contact.copyEmail}</span>
                  </>
                )}
              </span>
            </button>

            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <Mail className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              <span>{t.contact.openMail}</span>
            </a>
          </div>

          {/* Direct Links */}
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[var(--border-subtle)] pt-8">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {siteConfig.linkedinUrl ? (
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : null}

            <span className="font-mono text-xs text-[var(--text-muted)]">
              {siteConfig.location} · {siteConfig.timezone}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
