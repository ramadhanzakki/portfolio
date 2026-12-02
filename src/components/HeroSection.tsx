"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { t } = useLanguage();
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-reveal-line", {
          yPercent: 110,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.from(".hero-fade-in", {
          y: 20,
          opacity: 0,
          duration: 0.75,
          delay: 0.25,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });

        if (window.innerWidth >= 1024 && contentRef.current && sectionRef.current) {
          gsap.to(contentRef.current, {
            y: -42,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-end px-6 pt-28 pb-10 md:px-12 md:pb-14 lg:px-16 lg:pb-16"
    >
      <div
        ref={contentRef}
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8"
      >
        {/* Bottom-left: Eyebrow + Oversized Display Headline */}
        <div className="lg:col-span-7">
          <p className="hero-fade-in mb-5 font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase">
            {t.hero.eyebrow}
          </p>

          <h1 className="text-[clamp(2.5rem,6.1vw,5.35rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)]">
            {t.hero.headlineLines.map((line, index) => (
              <span key={index} className="block overflow-hidden pb-1.5">
                <span className="hero-reveal-line block">{line}</span>
              </span>
            ))}
          </h1>
        </div>

        {/* Bottom-right: Short Bio + Signature Pill CTAs */}
        <div className="hero-fade-in flex flex-col gap-7 lg:col-span-5 lg:pl-8">
          <p className="max-w-[38ch] text-base leading-[1.6] text-[var(--text-secondary)] md:text-[1.0625rem]">
            {t.hero.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo("#projects")}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[var(--text-primary)] py-2 pr-2 pl-5 text-sm font-medium text-[var(--bg-canvas)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <span>{t.hero.primaryCta}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-transparent py-2 pr-2 pl-5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <span>{t.hero.secondaryCta}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
