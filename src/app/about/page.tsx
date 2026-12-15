import type { Metadata } from "next";

import AboutPage from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Us | Prime Traders",

  description:
    "Discover Prime Traders, a supplier of premium tissue paper products, Rose Petal and TUX collections, customized tissue boxes and wholesale packaging solutions in Pakistan.",

  keywords: [
    "Prime Traders",
    "Tissue paper supplier Pakistan",
    "Rose Petal tissue supplier",
    "TUX tissue supplier",
    "Customized tissue boxes",
    "Wholesale tissue products",
    "Custom tissue packaging",
  ],

  openGraph: {
    title: "About Prime Traders",
    description:
      "Premium tissue products and customized packaging solutions for businesses.",
    type: "website",
    images: [
      {
        url: "/images/about/about-hero.webp",
        width: 1920,
        height: 800,
        alt: "About Prime Traders",
      },
    ],
  },
};

export default function About() {
  return <AboutPage />;
}