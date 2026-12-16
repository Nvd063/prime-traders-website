import { createMetadata } from "@/lib/seo";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import ServiceAreasPage from "@/components/service-areas/ServiceAreasPage";

export const metadata = createMetadata({
  title: "Wholesale Tissue Supply Across Lahore & Pakistan",
  description: "Order wholesale Rose Petal and TUX tissues, toilet rolls, napkins and custom tissue boxes from Prime Traders in Lahore, serving businesses across Pakistan.",
  path: "/service-areas",
});

export default function ServiceAreasRoute() {
  return <><BreadcrumbSchema items={[{ name: "Service Areas", path: "/service-areas" }]} /><ServiceAreasPage /></>;
}
