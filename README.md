# On The Notch.

> « Ces avancées qui changent la face du monde. »

Site du podcast **On The Notch.** — Next.js (App Router, TypeScript), Tailwind CSS, articles en MDX, déployé sur Vercel.

## Démarrage

```bash
npm install
cp .env.example .env.local   # puis renseigner YOUTUBE_API_KEY
npm run dev                  # http://localhost:3000
```

Sans clé API, la page d'accueil affiche des cartes de **démonstration** en développement (jamais en production).

## Variables d'environnement

| Variable             | Description                                                        |
| -------------------- | ------------------------------------------------------------------ |
| `YOUTUBE_API_KEY`    | Clé YouTube Data API v3                                            |
| `YOUTUBE_CHANNEL_ID` | ID de chaîne (`UC...`) ou handle (`@onthenotch`, valeur par défaut) |

À configurer dans **Vercel → Project → Settings → Environment Variables**.

## Épisodes les plus regardés

`lib/youtube.ts` récupère toutes les vidéos de la chaîne, exclut les Shorts (≤ 60 s), trie par nombre de vues et garde les 4 premières. Le résultat est mis en cache 6 h (ISR, `revalidate = 21600`).

Pour afficher les invités sur les cartes, compléter `data/episodes-meta.json` :

```json
{
  "dQw4w9WgXcQ": { "guests": "Prénom Nom, Prénom Nom" }
}
```

(l'identifiant est la partie après `watch?v=` dans l'URL YouTube).

## Publier un article

1. Ajouter les images dans `public/images/articles/`.
2. Créer `content/articles/mon-article.mdx` (le nom du fichier devient l'URL `/dossiers/mon-article`) :

```mdx
---
title: "Titre de l'article"
date: "2026-12-31"
category: "Notes d'épisodes" # ou "Analyse", "Terrain"
readTime: "5 min"
excerpt: "Résumé court de 1 à 2 lignes."
coverImage: "/images/articles/nom-image.jpg" # optionnel
relatedEpisodeUrl: "https://www.youtube.com/watch?v=XXXXXX" # optionnel
relatedEpisodeTitle: "Titre de l'épisode associé" # optionnel
---

Texte en **Markdown** : titres `##`, listes, citations `>`, tableaux…

![Description de l'image](/images/articles/photo.jpg)

<Figure src="/images/articles/photo.jpg" alt="Description" caption="Légende optionnelle" />
```

3. `git add . && git commit -m "Nouvel article" && git push` → Vercel redéploie automatiquement.

## Liens (réseaux, plateformes)

Tous les liens externes sont centralisés dans `lib/site.ts`.

## Structure

```
app/            layout (header + footer), accueil, /dossiers, /dossiers/[slug]
components/     Header, Footer, EpisodeCarousel, EpisodeCard, mdx, icons
content/        articles .mdx
data/           episodes-meta.json (videoId → invités)
lib/            youtube.ts, articles.ts, site.ts
public/images/  footer-bg.jpg, articles/
```
