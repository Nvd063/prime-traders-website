import type { Metadata } from "next";
import { seoConfig } from "@/data/seo";

type SEOOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function absoluteUrl(path = "/"): string {
  return new URL(path, seoConfig.siteUrl).toString();
}

export function createMetadata({ title, description, path = "/", image, noIndex = false }: SEOOptions): Metadata {
  const canonical = absoluteUrl(path);
  const socialImage = absoluteUrl(image || seoConfig.socialImage);
  const socialTitle = `${title} | ${seoConfig.name}`;
  return {
    title, description,
    applicationName: seoConfig.name,
    authors: [{ name: seoConfig.name, url: seoConfig.siteUrl }],
    creator: seoConfig.name,
    publisher: seoConfig.name,
    alternates: { canonical },
    robots: {
      index: !noIndex, follow: !noIndex,
      googleBot: { index: !noIndex, follow: !noIndex, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      type: "website", locale: seoConfig.locale, url: canonical,
      siteName: seoConfig.name, title: socialTitle, description,
      images: [{ url: socialImage, alt: image ? title : seoConfig.name, ...(!image ? { width: 1200, height: 630 } : {}) }],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [socialImage] },
    category: "Wholesale Tissue Supply",
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
