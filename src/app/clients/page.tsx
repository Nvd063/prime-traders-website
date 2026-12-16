import OurClientsPage from "@/components/our-clients/OurClientsPage";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Our Clients & Custom Tissue Packaging Portfolio",
  description:
    "Explore Prime Traders' client network and custom tissue packaging portfolio for restaurants, hotels, healthcare, corporate and commercial businesses in Lahore and across Pakistan.",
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
