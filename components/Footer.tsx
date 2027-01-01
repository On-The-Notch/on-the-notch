import Image from "next/image";
import type { ReactNode } from "react";
import { externalLinkProps, site } from "@/lib/site";
import {
  AppleIcon,
  InstagramIcon,
  SpotifyIcon,
  TikTokIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/icons";

const platforms: { label: string; href: string; icon: ReactNode }[] = [
  { label: "Spotify", href: site.listenOn.spotify, icon: <SpotifyIcon /> },
  { label: "Apple Podcasts", href: site.listenOn.applePodcasts, icon: <AppleIcon /> },
  { label: "YouTube", href: site.listenOn.youtube, icon: <YouTubeIcon /> },
];

const socials: { label: string; href: string; icon: ReactNode }[] = [
  { label: "X", href: site.social.x, icon: <XIcon /> },
  { label: "Instagram", href: site.social.instagram, icon: <InstagramIcon /> },
  { label: "TikTok", href: site.social.tiktok, icon: <TikTokIcon /> },
  { label: "YouTube", href: site.social.youtube, icon: <YouTubeIcon className="h-5 w-5" /> },
];

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/10">
      {/* Fond studio / micro assombri */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/footer-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-25 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/80 to-void" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
        <p className="mb-6 font-display text-lg font-medium text-white sm:text-xl">Écouter sur</p>
        <div className="mb-12 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {platforms.map((p) => (
            <a
              key={p.label}
              href={p.href}
              {...externalLinkProps}
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-black shadow-lg transition-all hover:bg-amber"
            >
              {p.icon}
              {p.label}
            </a>
          ))}
        </div>

        <p className="mb-5 font-display text-sm uppercase tracking-[0.18em] text-muted">Suivez-nous</p>
        <div className="flex items-center justify-center gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              {...externalLinkProps}
              aria-label={s.label}
              className="text-white transition-colors hover:text-amber"
            >
              {s.icon}
            </a>
          ))}
        </div>

        <p className="mt-10 text-xs text-muted/70">
          © {new Date().getFullYear()} On The Notch. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
