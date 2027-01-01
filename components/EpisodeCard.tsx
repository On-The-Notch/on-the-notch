import Image from "next/image";
import type { Episode } from "@/lib/youtube";
import { externalLinkProps } from "@/lib/site";
import { PlayIcon } from "@/components/icons";

/**
 * Carte épisode stricte 1:1.
 * Haut (~62 %) : miniature sans recadrage (object-contain).
 * Bas (~38 %) : invités, titre sur 2 lignes, bouton « Regarder ».
 */
export default function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <article className="carousel-item group flex aspect-square w-[84%] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-xl transition-all duration-300 hover:border-amber/70 sm:w-[340px] lg:w-[355px]">
      <div className="relative h-[62%] w-full overflow-hidden bg-thumb p-2">
        <div className="relative h-full w-full">
          <Image
            src={episode.thumbnail}
            alt={`Miniature de l'épisode « ${episode.title} »`}
            fill
            unoptimized={episode.thumbnail.endsWith(".svg")}
            sizes="(min-width: 1024px) 355px, (min-width: 640px) 340px, 84vw"
            className="rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </div>

      <div className="flex h-[38%] flex-col justify-between bg-surface px-4 py-3.5">
        <div className="min-w-0">
          {episode.guests && (
            <p className="mb-1 truncate text-[11px] font-semibold uppercase tracking-wider text-amber">
              {episode.guests}
            </p>
          )}
          <h3 className="line-clamp-2 font-display text-[14px] font-semibold leading-snug text-white sm:text-[15px]">
            {episode.title}
          </h3>
        </div>

        <div className="pt-2">
          <a
            href={episode.url}
            {...externalLinkProps}
            aria-label={`Regarder « ${episode.title} » sur YouTube`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold tracking-wide text-white transition-all hover:border-amber hover:bg-amber hover:text-black"
          >
            <PlayIcon />
            Regarder ↗
          </a>
        </div>
      </div>
    </article>
  );
}
