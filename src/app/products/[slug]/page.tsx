import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import { notFound } from "next/navigation";

import {
  ArrowUpRight,
  ArrowLeft,
  ChevronRight,
  MessageCircle,
  Package,
  MapPin,
} from "lucide-react";

import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import ProductSchema from "@/components/seo/ProductSchema";

import {
  productCatalog,
  getBrandName,
  getProductBySlug,
  getProductTitle,
  getProductPath,
  getRelatedProducts,
  getProductInquiryUrl,
} from "@/data/product-catalog";

import { createMetadata } from "@/lib/seo";

import "@/components/products/product-detail.css";

/* ========================================
   ROUTE TYPES
======================================== */

type ProductRouteProps = {
  params: Promise<{
    slug: string;
  }>;
};

/* ========================================
   STATIC PRODUCT GENERATION
======================================== */

export function generateStaticParams() {
  return productCatalog.map((product) => ({
    slug: product.slug,
  }));
}

/* ========================================
   DYNAMIC PRODUCT SEO
======================================== */

export async function generateMetadata({
  params,
}: ProductRouteProps): Promise<Metadata> {
  const { slug } = await params;

  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return createMetadata({
    title: `${getProductTitle(product)} Wholesale Supplier`,

    description: `${product.description} Contact Prime Traders in Lahore for wholesale supply across Pakistan.`,

    path: getProductPath(product),

    image: product.image,
  });
}

/* ========================================
   PRODUCT DETAIL PAGE
======================================== */

export default async function ProductDetailRoute({
  params,
}: ProductRouteProps) {
  const { slug } = await params;

  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const brandName = getBrandName(product.brand);
  const productTitle = getProductTitle(product);
  const relatedProducts = getRelatedProducts(product);

  return (
    <>
      <ProductSchema product={product} />

      <BreadcrumbSchema
        items={[
          {
            name: "Products",
            path: "/products",
          },
          {
            name: productTitle,
            path: getProductPath(product),
          },
        ]}
      />

      <main className="pt-detail">

        {/* PRODUCT HEADER */}

        <section className="pt-detail-header">
          <div className="pt-detail-container">

            <nav
              className="pt-detail-breadcrumb"
              aria-label="Breadcrumb"
            >
              <Link href="/">Home</Link>

              <ChevronRight size={13} />

              <Link href="/products">
                Products
              </Link>

              <ChevronRight size={13} />

              <span aria-current="page">
                {product.name}
              </span>
            </nav>

            <Link
              href={`/products?brand=${product.brand}`}
              className="pt-detail-back"
            >
              <ArrowLeft size={15} />

              Explore {brandName} Products
            </Link>

          </div>
        </section>

        {/* PRODUCT OVERVIEW */}

        <section className="pt-detail-overview">
          <div className="pt-detail-container pt-detail-grid">

            <div className="pt-detail-media">

              <span className="pt-detail-brand">
                {brandName}
              </span>

              <Image
                src={product.image}
                alt={productTitle}
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="pt-detail-image"
                preload
              />

            </div>

            <div className="pt-detail-content">

              <span className="pt-detail-eyebrow">
                WHOLESALE COLLECTION
              </span>

              <h1>{productTitle}</h1>

              <p className="pt-detail-description">
                {product.description}
              </p>

              <dl className="pt-detail-specifications">

                <div>
                  <dt>Brand</dt>
                  <dd>{brandName}</dd>
                </div>

                <div>
                  <dt>Category</dt>
                  <dd>{product.category}</dd>
                </div>

                <div>
                  <dt>Order Type</dt>
                  <dd>Wholesale & Bulk</dd>
                </div>

                <div>
                  <dt>Pricing</dt>
                  <dd>Request a Quote</dd>
                </div>

              </dl>

              <div className="pt-detail-benefits">

                <span>
                  <Package size={18} />
                  Business & Bulk Orders
                </span>

                <span>
                  <MapPin size={18} />
                  Nationwide Supply
                </span>

              </div>

              <a
                href={getProductInquiryUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-detail-whatsapp"
              >
                <MessageCircle size={21} />

                Request Quote on WhatsApp

                <ArrowUpRight size={18} />
              </a>

              <p className="pt-detail-note">
                Contact our team for pricing, available
                quantities and delivery arrangements.
              </p>

            </div>

          </div>
        </section>

        {/* WHOLESALE INFORMATION */}

        <section className="pt-detail-information">
          <div className="pt-detail-container">

            <h2>
              {productTitle} Wholesale Supply
            </h2>

            <p>
              Prime Traders supplies {productTitle} from
              Township, Lahore to businesses across Pakistan.
              Contact our team to discuss your required
              quantities, wholesale pricing and delivery
              arrangements.
            </p>

            <Link href="/contact">
              Contact Prime Traders
              <ArrowUpRight size={15} />
            </Link>

          </div>
        </section>

        {/* RELATED PRODUCTS */}

        {relatedProducts.length > 0 && (
          <section className="pt-detail-related">
            <div className="pt-detail-container">

              <div className="pt-detail-related-heading">

                <h2>Related Products</h2>

                <Link
                  href={`/products?brand=${product.brand}`}
                >
                  View Collection
                  <ArrowUpRight size={15} />
                </Link>

              </div>

              <div className="pt-detail-related-grid">

                {relatedProducts.map((item) => (
                  <Link
                    key={item.id}
                    href={getProductPath(item)}
                    className="pt-detail-related-card"
                  >

                    <div className="pt-detail-related-media">

                      <Image
                        src={item.image}
                        alt={getProductTitle(item)}
                        fill
                        sizes="(max-width: 767px) 50vw, 25vw"
                      />

                    </div>

                    <div className="pt-detail-related-content">

                      <span>
                        {getBrandName(item.brand)}
                      </span>

                      <h3>{item.name}</h3>

                      <span className="pt-detail-related-link">
                        View Product
                        <ArrowUpRight size={14} />
                      </span>

                    </div>

                  </Link>
                ))}

              </div>

            </div>
          </section>
        )}

      </main>
    </>
  );
}