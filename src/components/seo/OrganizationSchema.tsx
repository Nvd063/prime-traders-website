import { seoConfig } from "@/data/seo";

import { absoluteUrl, serializeJsonLd } from "@/lib/seo";
export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",

    "@id": `${seoConfig.siteUrl}/#organization`,

    name: seoConfig.name,
    legalName: seoConfig.legalName,
    image: absoluteUrl(seoConfig.logo),

    url: seoConfig.siteUrl,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(seoConfig.logo),
    },

    description: seoConfig.description,

    telephone: seoConfig.contact.phone,

    email: seoConfig.contact.email,

    address: {
      "@type": "PostalAddress",
      ...seoConfig.address,
    },

    hasMap: seoConfig.googleMaps.url,

    sameAs: [seoConfig.googleMaps.url],

    areaServed: [
      {
        "@type": "Country",
        name: "Pakistan",
      },
      ...seoConfig.serviceAreas
        .filter((city) => city !== "Pakistan")
        .map((city) => ({
          "@type": "City",
          name: city,
          containedInPlace: {
            "@type": "Country",
            name: "Pakistan",
          },
        })),
    ],

    contactPoint: {
      "@type": "ContactPoint",
      telephone: seoConfig.contact.phone,
      email: seoConfig.contact.email,
      contactType: "sales",
      areaServed: "PK",
      availableLanguage: ["English", "Urdu"],
    },

    knowsAbout: [...seoConfig.brands, ...seoConfig.services],

    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Wholesale Tissue Supply & Custom Packaging",

      itemListElement: seoConfig.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service,
          provider: {
            "@id": `${seoConfig.siteUrl}/#organization`,
          },
          areaServed: {
            "@type": "Country",
            name: "Pakistan",
          },
        },
      })),
    },
  };

  return (
    <script
      id="prime-traders-organization-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(schema),
      }}
    />
  );
}
