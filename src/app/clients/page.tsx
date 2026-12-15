import type { Metadata } from "next";

import OurClientsPage from "@/components/our-clients/OurClientsPage";

export const metadata: Metadata = {
  title: "Our Clients & Business Partnerships | Prime Traders",

  description:
    "Discover Prime Traders' valued clients across restaurants, cafés, healthcare and commercial businesses.",

  openGraph: {
    title: "Our Clients | Prime Traders",
    description:
      "Building lasting business relationships through quality tissue products and customized packaging.",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function OurClientsRoute() {
  return <OurClientsPage />;
}