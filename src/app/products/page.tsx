import type { Metadata } from "next";
import { Suspense } from "react";

import ProductsPage from "@/components/products/ProductsPage";

export const metadata: Metadata = {
  title: "Wholesale Tissue Products, Rolls & Napkins in Pakistan",

  description:
    "Browse wholesale facial tissues, toilet rolls, kitchen rolls and napkins from primary brands Rose Petal and TUX. Ask Prime Traders about additional brands and bulk supply.",

  keywords: [
    "Prime Traders",
    "Rose Petal tissues",
    "TUX tissues",
    "Tissue paper supplier Pakistan",
    "Wholesale tissue products",
    "Facial tissues",
    "Kitchen towels",
    "Toilet rolls",
    "Commercial tissue supplier",
  ],

  openGraph: {
    title: "Premium Tissue Products | Prime Traders",
    description:
      "Discover our Rose Petal and TUX tissue collections.",
    type: "website",
  },
};

type ProductsRouteProps = {
  searchParams: Promise<{
    brand?: string | string[];
  }>;
};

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

export default function ProductsRoute({
  searchParams,
}: ProductsRouteProps) {
  return (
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
  );
}