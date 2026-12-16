import OurClientsPage from "@/components/our-clients/OurClientsPage";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Our Clients & Wholesale Tissue Supply Partnerships",

  description:
    "Explore Prime Traders' clients across restaurants, hotels, cafés, healthcare and commercial businesses receiving wholesale tissue products and customized packaging solutions in Pakistan.",

  path: "/clients",
});

export default function OurClientsRoute() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          {
            name: "Our Clients",
            path: "/clients",
          },
        ]}
      />

      <OurClientsPage />
    </>
  );
}