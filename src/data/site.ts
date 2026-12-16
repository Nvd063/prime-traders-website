import { seoConfig } from "@/data/seo";

export const siteConfig = {
  name: seoConfig.name,

  tagline: seoConfig.tagline,

  description: seoConfig.description,

  logo: seoConfig.logo,

  url: seoConfig.siteUrl,

  contact: {
    phone: seoConfig.contact.phone,

    whatsapp: seoConfig.contact.whatsapp,

    email: seoConfig.contact.email,

    address: [
      seoConfig.address.streetAddress,
      seoConfig.address.addressLocality,
      seoConfig.address.postalCode,
      "Pakistan",
    ].join(", "),
  },

  googleMaps: {
    url: seoConfig.googleMaps.url,
    embedUrl: seoConfig.googleMaps.embedUrl,
  },

  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Custom Solutions", href: "/custom-solutions" },
    { label: "Our Clients", href: "/clients" },
    { label: "Industries", href: "/industries" },
    { label: "Service Areas", href: "/service-areas" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;
