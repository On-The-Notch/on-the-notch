import "server-only";
import episodesMeta from "@/data/episodes-meta.json";

/** Durée de mise en cache des appels YouTube (ISR) : 6 heures. */
export const YOUTUBE_REVALIDATE_SECONDS = 21600;

/** Les vidéos de durée inférieure ou égale à ce seuil (Shorts) sont exclues. */
const SHORTS_MAX_SECONDS = 60;
/** Nombre maximum de pages de 50 vidéos parcourues dans la playlist « uploads ». */
const MAX_PLAYLIST_PAGES = 10;
const TOP_COUNT = 4;

const API_BASE = "https://www.googleapis.com/youtube/v3";
const DEFAULT_HANDLE = "@onthenotch";

export type Episode = {
  videoId: string;
  title: string;
  guests: string;
  thumbnail: string;
  url: string;
};

type Thumb = { url: string; width?: number; height?: number };
type VideoItem = {
  id: string;
  snippet: {
    title: string;
    thumbnails: Partial<Record<"default" | "medium" | "high" | "standard" | "maxres", Thumb>>;
  };
  statistics?: { viewCount?: string };
  contentDetails?: { duration?: string };
};

const meta = episodesMeta as Record<string, { guests?: string }>;

async function ytFetch<T>(endpoint: string, params: Record<string, string>): Promise<T> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) throw new Error("YOUTUBE_API_KEY manquante");
  const qs = new URLSearchParams({ ...params, key });
  const res = await fetch(`${API_BASE}/${endpoint}?${qs.toString()}`, {
    next: { revalidate: YOUTUBE_REVALIDATE_SECONDS },
  });
  if (!res.ok) {
    throw new Error(`YouTube API ${endpoint} : HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

/** Convertit une durée ISO 8601 (ex. PT1H2M30S) en secondes. */
function parseDuration(iso = ""): number {
  const m = iso.match(/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 0;
  const [, d, h, min, s] = m.map((v) => Number(v ?? 0));
  return d * 86400 + h * 3600 + min * 60 + s;
}

function bestThumbnail(item: VideoItem): string {
  const t = item.snippet.thumbnails;
  return (
    t.maxres?.url ??
    t.standard?.url ??
    t.high?.url ??
    t.medium?.url ??
    `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`
  );
}

/** 1) channels.list → identifiant de la playlist « uploads ». */
async function getUploadsPlaylistId(): Promise<string> {
  const raw = (process.env.YOUTUBE_CHANNEL_ID || DEFAULT_HANDLE).trim();
  const params: Record<string, string> = { part: "contentDetails" };
  if (raw.startsWith("UC")) params.id = raw;
  else params.forHandle = raw.startsWith("@") ? raw : `@${raw}`;

  const data = await ytFetch<{
    items?: { contentDetails: { relatedPlaylists: { uploads: string } } }[];
  }>("channels", params);
  const uploads = data.items?.[0]?.contentDetails.relatedPlaylists.uploads;
  if (!uploads) throw new Error("Chaîne YouTube introuvable");
  return uploads;
}

/** 2) playlistItems.list → liste des identifiants de vidéos. */
async function getAllVideoIds(playlistId: string): Promise<string[]> {
  const ids: string[] = [];
  let pageToken: string | undefined;
  for (let page = 0; page < MAX_PLAYLIST_PAGES; page++) {
    const data = await ytFetch<{
      items?: { contentDetails: { videoId: string } }[];
      nextPageToken?: string;
    }>("playlistItems", {
      part: "contentDetails",
      playlistId,
      maxResults: "50",
      ...(pageToken ? { pageToken } : {}),
    });
    data.items?.forEach((i) => ids.push(i.contentDetails.videoId));
    pageToken = data.nextPageToken;
    if (!pageToken) break;
  }
  return ids;
}

/** 3) videos.list (snippet, statistics, contentDetails) par lots de 50. */
async function getVideos(ids: string[]): Promise<VideoItem[]> {
  const videos: VideoItem[] = [];
  for (let i = 0; i < ids.length; i += 50) {
    const data = await ytFetch<{ items?: VideoItem[] }>("videos", {
      part: "snippet,statistics,contentDetails",
      id: ids.slice(i, i + 50).join(","),
      maxResults: "50",
    });
    if (data.items) videos.push(...data.items);
  }
  return videos;
}

/**
 * Récupère les 4 épisodes les plus vus de la chaîne, triés par viewCount décroissant.
 * 4) exclusion des Shorts ; 5) tri + sélection des 4 premiers.
 */
export async function getTopEpisodes(): Promise<Episode[]> {
  if (!process.env.YOUTUBE_API_KEY) {
    console.warn("[youtube] YOUTUBE_API_KEY non définie : épisodes indisponibles.");
    return process.env.NODE_ENV === "production" ? [] : DEMO_EPISODES;
  }
  try {
    const playlistId = await getUploadsPlaylistId();
    const ids = await getAllVideoIds(playlistId);
    const videos = await getVideos(ids);

    return videos
      .filter((v) => parseDuration(v.contentDetails?.duration) > SHORTS_MAX_SECONDS)
      .sort((a, b) => Number(b.statistics?.viewCount ?? 0) - Number(a.statistics?.viewCount ?? 0))
      .slice(0, TOP_COUNT)
      .map((v) => ({
        videoId: v.id,
        title: v.snippet.title,
        guests: meta[v.id]?.guests ?? "",
        thumbnail: bestThumbnail(v),
        url: `https://www.youtube.com/watch?v=${v.id}`,
      }));
  } catch (error) {
    console.error("[youtube] Impossible de récupérer les épisodes :", error);
    // En développement sans clé API, on affiche des cartes de démonstration
    // pour pouvoir travailler la mise en page. Jamais en production.
    return process.env.NODE_ENV === "production" ? [] : DEMO_EPISODES;
  }
}

const DEMO_EPISODES: Episode[] = [
  {
    videoId: "demo-1",
    guests: "Invité de démonstration",
    title: "La chaîne de valeur de l'IA en Afrique : de la donnée à l'impact réel",
    thumbnail: "/images/demo-thumbnail.svg",
    url: "https://www.youtube.com/@onthenotch",
  },
  {
    videoId: "demo-2",
    guests: "Invitée de démonstration",
    title: "Réseaux intelligents et stockage solaire : réinventer l'énergie décentralisée",
    thumbnail: "/images/demo-thumbnail.svg",
    url: "https://www.youtube.com/@onthenotch",
  },
  {
    videoId: "demo-3",
    guests: "Invité de démonstration",
    title: "Chaîne du froid et DeepTech : réduire les pertes agricoles à grande échelle",
    thumbnail: "/images/demo-thumbnail.svg",
    url: "https://www.youtube.com/@onthenotch",
  },
  {
    videoId: "demo-4",
    guests: "Invitée de démonstration",
    title: "Rails de paiement et souveraineté numérique : les coulisses de la nouvelle fintech",
    thumbnail: "/images/demo-thumbnail.svg",
    url: "https://www.youtube.com/@onthenotch",
  },
];
