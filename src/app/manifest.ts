import type { MetadataRoute } from "next";

import { seoConfig } from "@/data/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",

    name: seoConfig.name,

    short_name: "Prime Traders",

    description: seoConfig.description,

    start_url: "/",

    scope: "/",

    display: "standalone",

    orientation: "any",

    background_color: "#F8F5EE",

    theme_color: "#093B2D",

    lang: "en-PK",

    dir: "ltr",

    categories: [
      "business",
      "shopping",
    ],

    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}