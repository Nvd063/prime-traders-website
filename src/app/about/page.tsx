import AboutPage from "@/components/about/AboutPage";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Wholesale Tissue Paper Supplier & Distributor in Pakistan",

  description:
    "Learn about Prime Traders, a Lahore-based wholesale tissue paper distributor supplying Rose Petal, TUX tissues, customized tissue boxes and commercial packaging across Pakistan.",

  path: "/about",

  image: "/images/about/about-hero.webp",
});

export default function About() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          {
            name: "About Us",
            path: "/about",
          },
        ]}
      />

      <AboutPage />
    </>
  );
}