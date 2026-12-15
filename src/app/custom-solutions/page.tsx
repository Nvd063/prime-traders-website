import type { Metadata } from "next";

import CustomSolutionsPage from "@/components/custom-solutions/CustomSolutionsPage";

export const metadata: Metadata = {
  title: "Custom Tissue Packaging & Branded Tissue Boxes | Prime Traders",

  description:
    "Prime Traders provides customized tissue boxes, branded tissue packaging and wholesale tissue supply solutions for restaurants, hotels, corporate offices and businesses across Pakistan.",

  keywords: [
    "Custom tissue boxes Pakistan",
    "Branded tissue boxes",
    "Customized tissue packaging",
    "Custom printed tissue boxes",
    "Restaurant tissue supplier",
    "Hotel tissue supplier",
    "Wholesale tissue paper Pakistan",
    "Corporate branded tissues",
    "Prime Traders",
  ],

  openGraph: {
    title: "Custom Tissue Solutions | Prime Traders",
    description:
      "Personalized tissue packaging and wholesale supply solutions designed around your business.",
    type: "website",
    images: [
      {
        url: "/images/custom-packaging.webp",
        alt: "Prime Traders custom tissue packaging",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function CustomSolutionsRoute() {
  return <CustomSolutionsPage />;
}