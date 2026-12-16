import type { MetadataRoute } from "next";

import {
  productCatalog,
  getProductPath,
} from "@/data/product-catalog";

import { absoluteUrl } from "@/lib/seo";

/* ========================================
   STATIC WEBSITE ROUTES
======================================== */

const staticRoutes = [
  "/",
  "/about",
  "/products",
  "/custom-solutions",
  "/clients",
  "/industries",
  "/service-areas",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

/* ========================================
   DYNAMIC XML SITEMAP
======================================== */

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap =
    staticRoutes.map((path) => ({
      url: absoluteUrl(path),
    }));

  const productPages: MetadataRoute.Sitemap =
    productCatalog.map((product) => ({
      url: absoluteUrl(getProductPath(product)),

      images: [
        absoluteUrl(product.image),
      ],
    }));

  return [
    ...staticPages,
    ...productPages,
  ];
}