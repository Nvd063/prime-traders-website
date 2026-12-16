import {
  getBrandName,
  getProductPath,
  getProductTitle,
  type CatalogProduct,
} from "@/data/product-catalog";

import {
  absoluteUrl,
  serializeJsonLd,
} from "@/lib/seo";

type ProductSchemaProps = {
  product: CatalogProduct;
};

export default function ProductSchema({
  product,
}: ProductSchemaProps) {
  const url = absoluteUrl(getProductPath(product));

  const schema = {
    "@context": "https://schema.org",

    "@type": "Product",

    "@id": `${url}#product`,

    name: getProductTitle(product),

    description: product.description,

    url,

    image: [
      absoluteUrl(product.image),
    ],

    category: product.category,

    brand: {
      "@type": "Brand",
      name: getBrandName(product.brand),
    },

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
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