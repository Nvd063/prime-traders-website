import { Suspense } from "react";

import ProductsPage from "@/components/products/ProductsPage";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { createMetadata } from "@/lib/seo";

/* ========================================
   PRODUCTS SEO
======================================== */

export const metadata = createMetadata({
  title: "Wholesale Tissue Paper Products – Rose Petal & TUX",

  description:
    "Explore Rose Petal and TUX facial tissues, toilet rolls, kitchen rolls, paper napkins and commercial tissue products. Wholesale supply in Lahore and across Pakistan.",

  path: "/products",
});

/* ========================================
   ROUTE TYPES
======================================== */

type ProductsRouteProps = {
  searchParams: Promise<{
    brand?: string | string[];
  }>;
};

/* ========================================
   DYNAMIC BRAND SELECTION
======================================== */

async function ProductsContent({
  searchParams,
}: ProductsRouteProps) {
  const params = await searchParams;

  const brand =
    params.brand === "rose-petal"
      ? "rose-petal"
      : params.brand === "tux"
        ? "tux"
        : "all";

  return (
    <ProductsPage
      key={brand}
      initialBrand={brand}
    />
  );
}

/* ========================================
   PRODUCTS ROUTE
======================================== */

export default function ProductsRoute({
  searchParams,
}: ProductsRouteProps) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          {
            name: "Products",
            path: "/products",
          },
        ]}
      />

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
        <ProductsContent
          searchParams={searchParams}
        />
      </Suspense>
    </>
  );
}