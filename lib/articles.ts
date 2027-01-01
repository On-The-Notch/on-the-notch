import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");
const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/i;

export type ArticleMeta = {
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  coverImage?: string;
  relatedEpisodeUrl?: string;
  relatedEpisodeTitle?: string;
};

export type Article = ArticleMeta & { content: string };

function str(v: unknown): string | undefined {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
}

function parseFile(slug: string): Article | null {
  const file = path.join(ARTICLES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return {
    slug,
    title: str(data.title) ?? slug,
    date: str(data.date) ?? "",
    category: str(data.category) ?? "Article",
    readTime: str(data.readTime) ?? "",
    excerpt: str(data.excerpt) ?? "",
    coverImage: str(data.coverImage),
    relatedEpisodeUrl: str(data.relatedEpisodeUrl),
    relatedEpisodeTitle: str(data.relatedEpisodeTitle),
    content,
  };
}

export function getArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""))
    .filter((s) => SLUG_RE.test(s));
}

/** Tous les articles, du plus récent au plus ancien (sans le contenu). */
export function getAllArticles(): ArticleMeta[] {
  return getArticleSlugs()
    .map((slug) => parseFile(slug))
    .filter((a): a is Article => a !== null)
    .map((a) => ({
      slug: a.slug,
      title: a.title,
      date: a.date,
      category: a.category,
      readTime: a.readTime,
      excerpt: a.excerpt,
      coverImage: a.coverImage,
      relatedEpisodeUrl: a.relatedEpisodeUrl,
      relatedEpisodeTitle: a.relatedEpisodeTitle,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticleBySlug(slug: string): Article | null {
  if (!SLUG_RE.test(slug)) return null;
  return parseFile(slug);
}

export function formatDate(date: string): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}
