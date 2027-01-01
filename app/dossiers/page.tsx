import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatDate, getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Dossiers & Articles",
  description: "Notes d'épisodes, analyses et terrain : les dossiers de fond d'On The Notch.",
};

export default function DossiersPage() {
  const articles = getAllArticles();

  return (
    <section className="fade-in mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-12 max-w-3xl sm:mb-16">
        <h1 className="mb-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Dossiers &amp; Articles<span className="text-amber">.</span>
        </h1>
        <p className="text-lg text-muted">Notes d&apos;épisodes, analyses et terrain.</p>
      </div>

      {articles.length === 0 ? (
        <p className="text-muted">Les premiers dossiers arrivent très bientôt.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
          {articles.map((art) => (
            <Link
              key={art.slug}
              href={`/dossiers/${art.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition-all duration-300 hover:border-amber/70"
            >
              {art.coverImage && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-thumb">
                  <Image
                    src={art.coverImage}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-muted">
                    <span className="rounded-full bg-amber/15 px-2.5 py-1 font-semibold uppercase tracking-wider text-amber">
                      {art.category}
                    </span>
                    {art.date && <time dateTime={art.date}>{formatDate(art.date)}</time>}
                  </div>
                  <h2 className="mb-3 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-amber sm:text-2xl">
                    {art.title}
                  </h2>
                  <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-muted">{art.excerpt}</p>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-muted">
                  <span>{art.readTime && `${art.readTime} de lecture`}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-amber transition-transform group-hover:translate-x-1">
                    Lire le dossier →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
