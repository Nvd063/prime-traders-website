import { seoConfig } from "@/data/seo";
import { serializeJsonLd } from "@/lib/seo";

export default function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",

    "@type": "WebSite",

    "@id": `${seoConfig.siteUrl}/#website`,

    name: seoConfig.name,

    url: seoConfig.siteUrl,

    description: seoConfig.description,

    inLanguage: "en-PK",

    publisher: {
      "@id": `${seoConfig.siteUrl}/#organization`,
    },
  };

  return (
    <script
      id="prime-traders-website-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(schema),
      }}
    />
  );
}