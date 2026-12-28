import type { Metadata } from "next";
import { SITE_URL } from "@/data/shoreday";
// Prefer the full name. Use an editorial short title for long names and
// drop the suffix only when necessary. Never cut a word or a venue name.
export function directoryTitle(name: string, detail: string, short?: string) {
  const topic = short ?? name + detail;
  const branded = topic + " | ShoreDay";
  if (Buffer.byteLength(branded) <= 60) return branded;
  return topic;
}

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image?: { url: string; alt: string; width: number; height: number },
): Metadata {
  // These public pages are statically generated. Flag invalid source copy
  // during the build instead of publishing a truncated search snippet.
  if (title.length < 30 || Buffer.byteLength(title) > 60) {
    throw new Error("Edit the search title for " + path + " (30–60 characters): " + title);
  }
  if (description.length < 110 || Buffer.byteLength(description) > 160) {
    throw new Error("Edit the search description for " + path + " (110–160 characters)");
  }
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "ShoreDay",
      type: "website",
      images: [
        {
          url: image?.url ?? "/opengraph-image",
          width: image?.width ?? 1200,
          height: image?.height ?? 630,
          alt: image?.alt ?? "ShoreDay — Your Nassau day, in one WhatsApp chat",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}${image?.url ?? "/opengraph-image"}`],
    },
  };
}
