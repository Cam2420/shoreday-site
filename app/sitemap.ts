import type { MetadataRoute } from "next";
import { GUIDES } from "@/data/guides";
import { SHIP_GUIDES } from "@/data/ships";
import { SITE_URL } from "@/data/shoreday";
import {
  DIRECTORY_PATH,
  DIRECTORY_CATEGORIES,
  PLACE_ENTRIES,
  entryPath,
  directoryModified,
} from "@/data/nassau-directory";
export default function sitemap(): MetadataRoute.Sitemap {
  // Only canonical, indexable public pages; retain existing funnel noindex rules.
  // Editorial dates from the published source. Update the affected record
  // when its content changes, never on an unrelated rebuild.
  const page = (path: string, lastModified: string) => ({
    url: SITE_URL + path,
    lastModified: lastModified.slice(0, 10),
  });
  return [
    page("", "2026-12-28"), // Homepage offer, support and pricing revision
    page("/about", "2026-12-28"),
    page("/author/cam", "2026-12-28"),
    ...GUIDES.map((g) => page("/" + g.slug, g.dateModified)),
    ...SHIP_GUIDES.map((g) => page("/ships/" + g.slug, g.dateModified)),
    page("/concierge-terms", "2026-12-28"),
    page("/privacy", "2026-10-20"),
    page("/terms", "2026-04-22"),
    page(DIRECTORY_PATH, directoryModified()),
    ...DIRECTORY_CATEGORIES.map((category) =>
      page(DIRECTORY_PATH + "/" + category.slug, directoryModified(category)),
    ),
    ...PLACE_ENTRIES.map((entry) => page(entryPath(entry), directoryModified(entry))),
  ];
}
