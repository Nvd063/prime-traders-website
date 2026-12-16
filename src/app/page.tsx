import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import BrandShowcase from "@/components/home/BrandShowcase";
import CustomSolutions from "@/components/home/CustomSolutions";
import Industries from "@/components/home/Industries";
import Clients from "@/components/home/Clients";
import WhyChooseUs from "@/components/home/WhyChooseUs";

import OrganizationSchema from "@/components/seo/OrganizationSchema";
import WebsiteSchema from "@/components/seo/WebsiteSchema";

import { createMetadata } from "@/lib/seo";

/* ========================================
   HOMEPAGE SEO
======================================== */

export const metadata: Metadata = createMetadata({
  title:
    "Tissue Paper Supplier & Distributor in Lahore, Pakistan",

  description:
    "Prime Traders supplies wholesale Rose Petal and TUX tissues, custom printed tissue boxes, branded napkins and bulk tissue products in Lahore and across Pakistan.",

  path: "/",
});

/* ========================================
   HOMEPAGE
======================================== */

export default function Home() {
  return (
    <>
      <OrganizationSchema />

      <WebsiteSchema />

      <main id="main-content">
        <Hero />

        <BrandShowcase />

        <CustomSolutions />

        <Industries />

        <Clients />

        <WhyChooseUs />
      </main>
    </>
  );
}