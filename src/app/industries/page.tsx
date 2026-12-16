import type { Metadata } from "next";
import IndustriesPage from "@/components/industries/IndustriesPage";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Wholesale Tissue Supply for Businesses in Pakistan",
  description: "Bulk tissues, napkins, toilet rolls and custom tissue boxes for restaurants, hotels, offices, cafés and healthcare facilities in Lahore and across Pakistan.",
  path: "/industries",
});

export default function IndustriesRoute() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Industries", path: "/industries" }]} />
      <IndustriesPage />
    </>
  );
}
