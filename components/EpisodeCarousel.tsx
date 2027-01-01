"use client";

import { useRef, type ReactNode } from "react";
import { externalLinkProps, site } from "@/lib/site";
import { ChevronIcon } from "@/components/icons";

/** Rail horizontal scroll-snap + flèches discrètes sur desktop. */
export default function EpisodeCarousel({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".carousel-item");
    const step = card ? card.offsetWidth + 24 : 370;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const arrowClass =
    "flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-surface text-muted transition-colors hover:border-amber hover:text-white";

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
        <div className="flex items-center gap-3">
          <span className="h-5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white sm:text-base">
            Les épisodes les plus regardés
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 md:flex">
            <button type="button" onClick={() => scroll(-1)} aria-label="Épisode précédent" className={arrowClass}>
              <ChevronIcon direction="left" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Épisode suivant" className={arrowClass}>
              <ChevronIcon direction="right" />
            </button>
          </div>
          <a
            href={site.youtubeChannelUrl}
            {...externalLinkProps}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-amber transition-colors hover:text-amber-hover"
          >
            Voir plus <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div
        ref={trackRef}
        className="carousel-track no-scrollbar flex gap-5 overflow-x-auto scroll-smooth pb-4 sm:gap-6"
      >
        {children}
      </div>
    </>
  );
}
