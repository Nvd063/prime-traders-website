import ContactPage from "@/components/contact/ContactPage";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact Wholesale Tissue Supplier in Township, Lahore",

  description:
    "Contact Prime Traders in Township, Lahore for wholesale Rose Petal and TUX tissues, customized tissue boxes, bulk orders and business packaging solutions across Pakistan.",

  path: "/contact",
});

export default function ContactRoute() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          {
            name: "Contact Us",
            path: "/contact",
          },
        ]}
      />

      <ContactPage />
    </>
  );
}