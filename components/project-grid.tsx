"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";

export const projects = [
  {
    title: "RepetiChess",
    date: "Mar 2026",
    description: "Spaced repetition chess training app.",
    tech: "Next.js · Drizzle · Neon · Stockfish",
    images: [
      "/projects/repetichess-landing.png",
      "/projects/repetichess.png",
      "/projects/repetichess-openings.png",
      "/projects/repetichess-practice.png",
      "/projects/repetichess-preferences.png",
    ],
  },
  {
    title: "Ranked Score",
    date: "2025",
    description: "Stream overlay showing live rank and score updates.",
    tech: "TypeScript · OBS · Node.js",
    images: [
      "/projects/ranked-score.png",
      "/projects/ranked-score-light.png",
      "/projects/ranked-score-overlay.png",
    ],
  },
  {
    title: "Bossfight GameMaker",
    date: "2024",
    description: "Arcade boss fight prototype built in GameMaker.",
    tech: "GameMaker · GML",
    images: ["/projects/bossfight.gif"],
  },
  {
    title: "VodPOV",
    date: "2024",
    description: "Twitch VOD viewer focused on the streamer’s POV.",
    tech: "Next.js · TypeScript",
    images: ["/projects/vodpov.png"],
  },
];

const AUTO_SCROLL_BASE = 4500;
const AUTO_SCROLL_JITTER = 2500;

function ProjectCard({
  project,
  aspectRatio = "4/3",
  autoDelay = 0,
}: {
  project: (typeof projects)[number];
  aspectRatio?: string;
  autoDelay?: number;
}) {
  const [current, setCurrent] = useState(0);
  const hasMultiple = project.images.length > 1;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const intervalMs = useRef(
    AUTO_SCROLL_BASE + Math.random() * AUTO_SCROLL_JITTER,
  ).current;

  const startAutoScroll = useCallback(() => {
    if (!hasMultiple) return;
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % project.images.length);
    }, intervalMs);
  }, [hasMultiple, project.images.length, intervalMs]);

  const resetAutoScroll = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    startAutoScroll();
  }, [startAutoScroll]);

  useEffect(() => {
    if (!hasMultiple) return;
    timeoutRef.current = setTimeout(() => {
      startAutoScroll();
    }, autoDelay);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [hasMultiple, autoDelay, startAutoScroll]);

  const prev = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrent(
        (c) => (c - 1 + project.images.length) % project.images.length,
      );
      resetAutoScroll();
    },
    [project.images.length, resetAutoScroll],
  );

  const next = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrent((c) => (c + 1) % project.images.length);
      resetAutoScroll();
    },
    [project.images.length, resetAutoScroll],
  );

  return (
    <Card className="group relative overflow-hidden rounded-none border-2 border-white p-0 shadow-none">
      <div className="relative w-full overflow-hidden" style={{ aspectRatio }}>
        {project.images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${project.title} – ${i + 1} of ${project.images.length}`}
            fill
            unoptimized={src.endsWith(".gif")}
            className={`object-cover transition-opacity duration-700 ease-in-out ${i === current ? "opacity-100" : "opacity-0"
              }`}
          />
        ))}

        {hasMultiple && (
          <>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 3L5 8L10 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M6 3L11 8L6 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-full bg-black/30 px-2.5 py-1.5 backdrop-blur-sm">
              {project.images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrent(i);
                    resetAutoScroll();
                  }}
                  aria-label={`Go to image ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${i === current
                      ? "h-2 w-5 bg-[#FFFFFF] shadow-[0_0_6px_rgba(255,255,255,0.6)]"
                      : "h-2 w-2 bg-[#FFFFFF]/40 hover:bg-[#FFFFFF]/70"
                    }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="relative z-10 -mt-5 ml-3">
        <div className="inline-flex max-w-xs flex-col gap-1 bg-background px-3 py-2">
          <div className="flex items-baseline gap-2">
            <h3 className="text-sm font-semibold">{project.title}</h3>
            <span className="text-xs text-muted-foreground">
              {project.date}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {project.description}
          </p>
          <p className="text-[11px] text-muted-foreground/80">
            {project.tech}
          </p>
        </div>
      </div>
    </Card>
  );
}

const featured = projects.slice(0, 3);
const other = projects.slice(3);

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <h2 className="shrink-0 text-sm font-medium uppercase tracking-widest text-muted-foreground">
        {children}
      </h2>
      <div className="h-px w-full bg-border" />
    </div>
  );
}

export function FeaturedWork() {
  const hero = featured[0];
  const secondary = featured.slice(1);

  return (
    <section>
      <SectionHeading>Featured Work</SectionHeading>
      <div className="space-y-6">
        <ProjectCard project={hero} aspectRatio="16/9" autoDelay={0} />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {secondary.map((p, i) => (
            <ProjectCard
              key={p.title}
              project={p}
              aspectRatio="4/3"
              autoDelay={1200 + i * 1800}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function OtherWork() {
  return (
    <section>
      <SectionHeading>Other Work</SectionHeading>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {other.map((p, i) => (
          <ProjectCard
            key={p.title}
            project={p}
            aspectRatio="3/2"
            autoDelay={3000 + i * 1500}
          />
        ))}
      </div>
    </section>
  );
}
