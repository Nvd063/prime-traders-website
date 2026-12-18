import {
  categoryLabels,
  getBrandName,
  getProductPath,
  getProductTitle,
  type CatalogProduct,
} from "@/data/product-catalog";
import { absoluteUrl, serializeJsonLd } from "@/lib/seo";

export default function ProductSchema({ product }: { product: CatalogProduct }) {
  // This is a quote-based catalogue. No invented price, rating, review or stock quantity.
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": absoluteUrl(getProductPath(product)) + "#product",
    url: absoluteUrl(getProductPath(product)),
    name: getProductTitle(product),
    description: product.description,
    image: [absoluteUrl(product.image)],
    brand: {
      "@type": "Brand",
      name: getBrandName(product.brand),
    },
    category: categoryLabels[product.category],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
