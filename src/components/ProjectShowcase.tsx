"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type ProjectItem } from "@/content/projects";
import { useLanguage } from "@/context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

interface ProjectShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

function ProjectCardContent({
  project,
  index,
  locale,
  viewDetailsLabel,
  priority,
}: {
  project: ProjectItem;
  index: number;
  locale: "en" | "id";
  viewDetailsLabel: string;
  priority: boolean;
}) {
  return (
    <>
      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[var(--bg-subtle)] p-4 lg:p-5">
        <div className="relative aspect-[16/10] max-h-full w-full overflow-hidden border border-[var(--border-subtle)] bg-white">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            priority={priority}
            sizes="(max-width: 1023px) 84vw, 560px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] bg-white px-5 py-4">
        <div className="min-w-0">
          <div className="mb-1 flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
            <span>{formatIndex(index)}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.category[locale]}</span>
          </div>
          <h3 className="truncate text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)] lg:text-lg">
            {project.title}
          </h3>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors group-hover:text-[var(--text-primary)]">
          <span className="hidden sm:inline">{viewDetailsLabel}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </>
  );
}

export function ProjectShowcase({ onSelectProject }: ProjectShowcaseProps) {
  const { locale, t } = useLanguage();
  const desktopSectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const stage = desktopSectionRef.current;
          const track = trackRef.current;
          const cards = cardRefs.current.filter(
            (el): el is HTMLButtonElement => el !== null
          );

          if (!stage || !track || cards.length === 0) return;

          const count = cards.length;
          const getMetrics = () => {
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const cardWidth = Math.min(vw * 0.42, 540);
            const cardHeight = Math.min(vh * 0.55, 440);
            // Constant visual gap across continuous scaling between 1.0 and 0.54
            const step = cardWidth * 0.77 + 34;
            const startX = vw / 2 - cardWidth / 2;
            const endX = startX - step * (count - 1);
            return { cardWidth, cardHeight, step, startX, endX };
          };

          const applyLayoutAndVisuals = (progress: number) => {
            const { cardWidth, cardHeight, step } = getMetrics();
            const currentPos = progress * (count - 1);
            const nearest = Math.round(currentPos);
            setActiveIndex((prev) => (prev === nearest ? prev : nearest));

            cards.forEach((card, i) => {
              const dist = Math.min(Math.abs(currentPos - i), 1);
              const scale = gsap.utils.interpolate(1, 0.54, dist);
              const opacity = gsap.utils.interpolate(1, 0.58, dist);

              gsap.set(card, {
                width: cardWidth,
                height: cardHeight,
                x: i * step,
                yPercent: -50,
                scale,
                opacity,
                zIndex: dist < 0.5 ? 20 : 10,
              });
            });

            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, {
                scaleX: Math.max(0.06, progress),
              });
            }
          };

          const { startX } = getMetrics();
          gsap.set(track, { x: startX });
          applyLayoutAndVisuals(0);

          const tween = gsap.to(track, {
            x: () => getMetrics().endX,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () => `+=${Math.max(1800, (count - 1) * 950)}`,
              pin: true,
              scrub: 0.75,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefresh: (self) => {
                gsap.set(track, { x: getMetrics().startX });
                applyLayoutAndVisuals(self.progress);
              },
              onUpdate: (self) => {
                applyLayoutAndVisuals(self.progress);
              },
            },
          });

          return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
          };
        }
      );

      return () => mm.revert();
    },
    { scope: desktopSectionRef }
  );

  // Sync mobile scroll-snap active indicator
  useEffect(() => {
    const container = mobileTrackRef.current;
    if (!container) return;

    const handleScroll = () => {
      const children = Array.from(container.children) as HTMLElement[];
      if (children.length === 0) return;

      const center = container.scrollLeft + container.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;

      children.forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(center - childCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setMobileIndex(closestIdx);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const totalFormatted = String(projects.length).padStart(2, "0");
  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <section
      id="projects"
      aria-label={t.showcase.title}
      className="relative border-t border-[var(--border-subtle)]"
    >
      {/* Desktop: Pinned Horizontal Scroll Gallery (oryzo.ai inspired) */}
      <div
        ref={desktopSectionRef}
        className="relative hidden h-screen w-full overflow-hidden lg:block"
      >
        {/* Top-left Metadata */}
        <div className="pointer-events-none absolute top-24 left-12 z-30 xl:left-16">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase">
            {t.showcase.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] xl:text-4xl">
            {t.showcase.title}
          </h2>
        </div>

        {/* Center Dashed Focal Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 z-10 h-[min(59vh,472px)] w-[min(45vw,574px)] -translate-x-1/2 -translate-y-1/2 border border-dashed border-[var(--border-focal)]"
        />

        {/* Horizontal Card Strip */}
        <div ref={trackRef} className="relative h-full w-full will-change-transform">
          {projects.map((project, index) => (
            <button
              key={project.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`${project.title} — ${t.showcase.viewDetails}`}
              className="group absolute top-1/2 left-0 flex cursor-pointer flex-col overflow-hidden rounded-none border border-[var(--border-subtle)] bg-white text-left shadow-[0_8px_30px_rgba(17,17,17,0.04)] transition-shadow duration-300 hover:shadow-[0_14px_40px_rgba(17,17,17,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <ProjectCardContent
                project={project}
                index={index}
                locale={locale}
                viewDetailsLabel={t.showcase.viewDetails}
                priority={index === 0}
              />
            </button>
          ))}
        </div>

        {/* Bottom-left Active Project Counter */}
        <div className="pointer-events-none absolute bottom-9 left-12 z-30 xl:left-16">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--text-primary)]">
            {formatIndex(activeIndex)}{" "}
            <span className="text-[var(--text-muted)]">/ {totalFormatted}</span>
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
            {activeProject.title}
          </p>
        </div>

        {/* Bottom-center Scroll Cue + Progress Line */}
        <div className="pointer-events-none absolute bottom-9 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2.5">
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase">
            {t.showcase.scrollCue}
          </span>
          <div className="h-[2px] w-36 overflow-hidden bg-[var(--border-subtle)]">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[var(--text-primary)]"
              style={{ transform: "scaleX(0.06)" }}
            />
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Horizontal Scroll-Snap Carousel */}
      <div className="py-20 md:py-24 lg:hidden">
        <div className="mb-8 flex items-end justify-between px-6 md:px-12">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase">
              {t.showcase.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
              {t.showcase.title}
            </h2>
          </div>

          <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--text-primary)]">
            {formatIndex(mobileIndex)}{" "}
            <span className="text-[var(--text-muted)]">/ {totalFormatted}</span>
          </p>
        </div>

        <div
          ref={mobileTrackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:px-12"
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`${project.title} — ${t.showcase.viewDetails}`}
              className="group flex h-[390px] w-[84vw] shrink-0 snap-center cursor-pointer flex-col overflow-hidden rounded-none border border-[var(--border-subtle)] bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] sm:h-[430px] sm:w-[68vw]"
            >
              <ProjectCardContent
                project={project}
                index={index}
                locale={locale}
                viewDetailsLabel={t.showcase.viewDetails}
                priority={index === 0}
              />
            </button>
          ))}
        </div>

        <p className="mt-4 px-6 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase md:px-12">
          {t.showcase.swipeCue} →
        </p>
      </div>
    </section>
  );
}
