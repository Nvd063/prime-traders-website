import type { Metadata } from "next";
import { Suspense } from "react";

import ProductsPage from "@/components/products/ProductsPage";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import {
  catalogKeywords,
  productCatalog,
  getProductPath,
  getProductTitle,
} from "@/data/product-catalog";
import { absoluteUrl, createMetadata, serializeJsonLd } from "@/lib/seo";

const title = "Tissue Paper Supplier & Wholesale Distributor in Lahore";
const description =
  "Prime Traders supplies Rose Petal and TUX facial tissues, toilet rolls, kitchen towels, napkins and hand towels wholesale in Lahore and across Pakistan.";

export const metadata: Metadata = {
  ...createMetadata({ title, description, path: "/products" }),
  keywords: [...catalogKeywords],
};

type ProductsRouteProps = {
  searchParams: Promise<{ brand?: string | string[] }>;
};

async function ProductsContent({ searchParams }: ProductsRouteProps) {
  const params = await searchParams;
  const brand =
    params.brand === "rose-petal" || params.brand === "tux"
      ? params.brand
      : "all";

  return (
    <>
      {brand === "all" && <CatalogSchema />}
      <ProductsPage key={brand} initialBrand={brand} />
    </>
  );
}

function CatalogSchema() {
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl("/products") + "#collection",
    url: absoluteUrl("/products"),
    name: title,
    description,
    inLanguage: "en-PK",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: productCatalog.length,
      itemListElement: productCatalog.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(getProductPath(product)),
        name: getProductTitle(product),
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(collection) }}
    />
  );
}

export default function ProductsRoute({ searchParams }: ProductsRouteProps) {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Products", path: "/products" }]} />
      <Suspense
        fallback={
          <div
            role="status"
            style={{
              minHeight: "50vh",
              display: "grid",
              placeItems: "center",
              color: "#093b2d",
            }}
          >
            Loading collection...
          </div>
        }
      >
        <ProductsContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
