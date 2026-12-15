import type { Metadata } from "next";

import IndustriesPage from "@/components/industries/IndustriesPage";

export const metadata: Metadata = {
  title: "Industries We Serve | Prime Traders",

  description:
    "Prime Traders supplies tissue products and customized tissue packaging for restaurants, hotels, cafés, corporate offices, healthcare facilities and commercial businesses in Pakistan.",

  keywords: [
    "Restaurant tissue supplier Pakistan",
    "Hotel tissue supplier",
    "Commercial tissue supplier",
    "Corporate tissue supplier",
    "Wholesale tissue paper Pakistan",
    "Customized tissue boxes",
    "Restaurant napkins supplier",
    "Prime Traders",
  ],

  openGraph: {
    title: "Industries We Serve | Prime Traders",
    description:
      "Professional tissue supply and customized packaging solutions for your business.",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function IndustriesRoute() {
  return <IndustriesPage />;
}