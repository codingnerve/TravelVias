import type { Metadata } from "next";
import { site } from "./site";

/** Page metadata with matching canonical, Open Graph and Twitter values. */
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const socialTitle = `${title} | ${site.name}`;
  // Setting openGraph here replaces the parent's, so the image is repeated.
  const images = [
    { url: "/opengraph-image", width: 1200, height: 630, alt: site.tagline },
  ];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images,
    },
  };
}
