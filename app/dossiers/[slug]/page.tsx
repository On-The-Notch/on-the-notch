import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { formatDate, getArticleBySlug, getArticleSlugs } from "@/lib/articles";
import { mdxComponents } from "@/components/mdx";
import { PlayIcon } from "@/components/icons";
import { externalLinkProps } from "@/lib/site";

// Seuls les articles présents dans content/articles existent : les autres URL renvoient une 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/dossiers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      ...(article.coverImage ? { images: [article.coverImage] } : {}),
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/dossiers/[slug]">) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <article className="fade-in mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link
        href="/dossiers"
        className="mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted transition-colors hover:text-amber"
      >
        ← Retour aux dossiers
      </Link>

      <div className="mb-5 flex flex-wrap items-center gap-3 text-xs text-muted">
        <span className="rounded-full bg-amber/15 px-2.5 py-1 font-semibold uppercase tracking-wider text-amber">
          {article.category}
        </span>
        {article.date && <time dateTime={article.date}>{formatDate(article.date)}</time>}
        {article.readTime && (
          <>
            <span aria-hidden="true">•</span>
            <span>{article.readTime} de lecture</span>
          </>
        )}
      </div>

      <h1 className="mb-10 font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
        {article.title}
      </h1>

      {article.coverImage && (
        <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-thumb">
          <Image
            src={article.coverImage}
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 720px, 100vw"
            className="object-cover"
          />
        </div>
      )}

      <div className="prose-notch mb-14 border-t border-white/10 pt-8">
        <MDXRemote
          source={article.content}
          components={mdxComponents}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
        />
      </div>

      {article.relatedEpisodeUrl && (
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-amber">Épisode associé</p>
            {article.relatedEpisodeTitle && (
              <p className="font-display text-base font-semibold text-white sm:text-lg">
                {article.relatedEpisodeTitle}
              </p>
            )}
          </div>
          <a
            href={article.relatedEpisodeUrl}
            {...externalLinkProps}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-amber px-6 py-3 text-xs font-semibold uppercase tracking-wider text-black transition-colors hover:bg-amber-hover"
          >
            <PlayIcon />
            Regarder ↗
          </a>
        </div>
      )}
    </article>
  );
}
