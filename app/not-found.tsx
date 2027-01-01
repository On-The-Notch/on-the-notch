import Link from "next/link";

export default function NotFound() {
  return (
    <section className="fade-in mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-amber">Erreur 404</p>
      <h1 className="mb-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
        Page introuvable<span className="text-amber">.</span>
      </h1>
      <p className="mb-10 text-muted">Le contenu que vous cherchez n&apos;existe pas ou a été déplacé.</p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-full bg-amber px-6 py-3 text-xs font-semibold uppercase tracking-wider text-black transition-colors hover:bg-amber-hover"
      >
        Retour à l&apos;accueil
      </Link>
    </section>
  );
}
