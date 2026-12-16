import {
  absoluteUrl,
  serializeJsonLd,
} from "@/lib/seo";

type BreadcrumbItem = {
  name: string;
  path: string;
};

type BreadcrumbSchemaProps = {
  items: BreadcrumbItem[];
};

export default function BreadcrumbSchema({
  items,
}: BreadcrumbSchemaProps) {
  const breadcrumbs = [
    {
      name: "Home",
      path: "/",
    },
    ...items.filter((item) => item.path !== "/"),
  ];

  const schema = {
    "@context": "https://schema.org",

    "@type": "BreadcrumbList",

    itemListElement: breadcrumbs.map((item, index) => ({
      "@type": "ListItem",

      position: index + 1,

      name: item.name,

      item: absoluteUrl(item.path),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(schema),
      }}
    />
  );
}