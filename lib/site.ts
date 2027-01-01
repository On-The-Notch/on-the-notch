/**
 * Configuration centrale du site : liens externes et métadonnées.
 * Modifiez ce fichier pour mettre à jour les liens du header et du footer.
 */
export const site = {
  name: "On The Notch.",
  tagline: "Ces avancées qui changent la face du monde.",
  url: "https://onthenotch.com",
  description:
    "On The Notch. — le podcast vidéo et audio sur l'innovation, la DeepTech, la technologie et l'Afrique.",
  youtubeChannelUrl: "https://www.youtube.com/@onthenotch",
  listenOn: {
    spotify: "https://open.spotify.com/show/033qZ90WCdfCQMPAY5rXCx",
    applePodcasts: "https://podcasts.apple.com/us/podcast/on-the-notch/id1896896740",
    youtube: "https://www.youtube.com/@onthenotch",
  },
  social: {
    x: "https://x.com/OnTheNotch",
    instagram: "https://www.instagram.com/onthenotch",
    tiktok: "https://www.tiktok.com/@onthenotch",
    youtube: "https://www.youtube.com/@onthenotch",
  },
} as const;

export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
