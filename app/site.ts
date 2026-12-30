import type { Metadata } from "next";

export const siteUrl = "https://www.briskfold.workers.dev/";
export const siteName = "Briskfold";
export const homeTitle = "Briskfold — Web Design, Development & Custom Software";
export const homeDescription = "Briskfold designs and builds websites, web apps and custom tools for growing businesses. Explore the work, try a live demo or discuss your project.";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

// Set these per public page so a missing route never inherits an index directive or the home canonical.
export function publicPage(path: string, title: string, description: string, image: string, alt: string): Metadata {
  const url = absoluteUrl(path);
  const preview = { url: absoluteUrl(image), alt };
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: { type: "website", title, description, siteName, url, images: [preview] },
    twitter: { card: "summary_large_image", title, description, images: [preview] },
  };
}
