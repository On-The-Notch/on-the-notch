"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { externalLinkProps, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const onDossiers = pathname?.startsWith("/dossiers");

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-void/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group text-left" aria-label="On The Notch. — Accueil">
          <span className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
            On The Notch<span className="text-amber">.</span>
          </span>
          <span className="mt-0.5 block h-0.5 w-16 rounded-full bg-white transition-all duration-300 group-hover:w-full group-hover:bg-amber" />
        </Link>

        <nav className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider sm:gap-8 sm:text-sm">
          <a
            href={site.youtubeChannelUrl}
            {...externalLinkProps}
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-white"
          >
            Épisodes
            <span className="text-xs leading-none text-amber" aria-hidden="true">
              ↗
            </span>
          </a>
          <Link
            href="/dossiers"
            aria-current={onDossiers ? "page" : undefined}
            className={`border-b-2 pb-0.5 transition-colors hover:text-white ${
              onDossiers ? "border-amber text-white" : "border-transparent text-muted"
            }`}
          >
            Dossiers &amp; Articles
          </Link>
        </nav>
      </div>
    </header>
  );
}
