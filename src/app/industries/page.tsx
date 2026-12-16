import IndustriesPage from "@/components/industries/IndustriesPage";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Commercial Tissue Supplier for Restaurants, Hotels & Businesses",

  description:
    "Wholesale tissue paper, branded napkins and customized tissue packaging for restaurants, hotels, cafés, hospitals, corporate offices and commercial businesses across Lahore and Pakistan.",

  path: "/industries",
});

export default function IndustriesRoute() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          {
            name: "Industries",
            path: "/industries",
          },
        ]}
      />

      <IndustriesPage />
    </>
  );
}