import EpisodeCard from "@/components/EpisodeCard";
import EpisodeCarousel from "@/components/EpisodeCarousel";
import { getTopEpisodes } from "@/lib/youtube";
import { externalLinkProps, site } from "@/lib/site";

// ISR : le classement YouTube est régénéré toutes les 6 heures.
export const revalidate = 21600;

export default async function HomePage() {
  const episodes = await getTopEpisodes();

  return (
    <div className="fade-in">
      {/* Hero compact */}
      <section className="relative overflow-hidden px-4 pb-10 pt-14 text-center sm:px-6 sm:pb-14 sm:pt-20 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[220px] w-[520px] max-w-full -translate-x-1/2 rounded-full bg-amber/15 blur-[110px]"
        />
        <div className="relative mx-auto max-w-4xl">
          <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            Ces avancées qui changent la face du monde<span className="text-amber">.</span>
          </h1>
        </div>
      </section>

      {/* Les épisodes les plus regardés */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <EpisodeCarousel>
          {episodes.length > 0 ? (
            episodes.map((ep) => <EpisodeCard key={ep.videoId} episode={ep} />)
          ) : (
            <div className="w-full rounded-2xl border border-white/10 bg-surface p-8 text-center text-muted">
              Retrouvez tous nos épisodes sur{" "}
              <a href={site.youtubeChannelUrl} {...externalLinkProps} className="text-amber hover:text-amber-hover">
                notre chaîne YouTube
              </a>
              .
            </div>
          )}
        </EpisodeCarousel>
      </section>
    </div>
  );
}
