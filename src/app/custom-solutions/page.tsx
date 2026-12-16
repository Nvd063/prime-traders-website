import CustomSolutionsPage from "@/components/custom-solutions/CustomSolutionsPage";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Customized Tissue Boxes & Custom Printing in Lahore",

  description:
    "Prime Traders provides custom printed tissue boxes, logo-branded tissues, personalized napkins and customized tissue packaging for restaurants, hotels and businesses across Pakistan.",

  path: "/custom-solutions",

  image: "/images/custom-packaging.webp",
});

export default function CustomSolutionsRoute() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          {
            name: "Custom Solutions",
            path: "/custom-solutions",
          },
        ]}
      />

      <CustomSolutionsPage />
    </>
  );
}