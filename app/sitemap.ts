import type { MetadataRoute } from "next";
import { absoluteUrl, siteUrl } from "./site";
import { workPages } from "./work/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, images: [absoluteUrl("/hero-background.png"), absoluteUrl("/hero-mobile.png")] },
    ...workPages.map((work) => ({
      url: absoluteUrl(`/work/${work.slug}`),
      images: work.images.map(absoluteUrl),
    })),
  ];
}
