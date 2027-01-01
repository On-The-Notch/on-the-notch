import Image from "next/image";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { externalLinkProps } from "@/lib/site";

function MdxImage({ src, alt = "" }: ComponentPropsWithoutRef<"img">) {
  if (typeof src !== "string" || !src) return null;
  return (
    <Image
      src={src}
      alt={alt}
      width={1440}
      height={810}
      sizes="(min-width: 768px) 720px, 100vw"
      className="h-auto w-full rounded-xl border border-white/10"
    />
  );
}

function MdxLink({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("#")) return <a href={href} {...rest}>{children}</a>;
  return (
    <a href={href} {...externalLinkProps} {...rest}>
      {children}
    </a>
  );
}

/**
 * Image avec légende optionnelle, utilisable dans un .mdx :
 * <Figure src="/images/articles/photo.jpg" alt="Description" caption="Légende" />
 */
function Figure({ src, alt = "", caption }: { src: string; alt?: string; caption?: string }) {
  return (
    <figure>
      <MdxImage src={src} alt={alt} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Composants disponibles dans les fichiers .mdx. */
export const mdxComponents = {
  img: MdxImage,
  a: MdxLink,
  Figure,
};
