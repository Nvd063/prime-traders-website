"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ChevronRight,
  Search,
  PackageOpen,
  SlidersHorizontal,
  X,
} from "lucide-react";

import {
  productCatalog,
  productBrands,
  type CatalogProduct,
  type ProductBrand,
} from "@/data/product-catalog";

import "./products-page.css";

type BrandFilter = "all" | ProductBrand;

function ProductCard({
  product,
}: {
  product: CatalogProduct;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  const brandName =
    product.brand === "rose-petal" ? "Rose Petal" : "TUX";

  const inquiryUrl = `/contact?${new URLSearchParams({
    product: product.name,
    brand: brandName,
  }).toString()}`;

  return (
    <article className="pt-catalog-card">

      <div className="pt-catalog-card-media">

        <span className="pt-catalog-brand">
          {brandName}
        </span>

        {!imageFailed ? (
          <Image
            src={product.image}
            alt={`${brandName} ${product.name}`}
            fill
            sizes="(max-width: 767px) 50vw,
                   (max-width: 1024px) 33vw,
                   25vw"
            className="pt-catalog-product-image"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="pt-catalog-placeholder">
            <PackageOpen size={42} strokeWidth={1} />
            <span>Image coming soon</span>
          </div>
        )}

      </div>

      <div className="pt-catalog-card-content">

        <span className="pt-catalog-category">
          {product.category}
        </span>

        <h2>{product.name}</h2>

        <Link
          href={inquiryUrl}
          className="pt-catalog-inquiry"
          aria-label={`Inquire about ${brandName} ${product.name}`}
        >
          <span>Inquire Now</span>
          <ArrowUpRight size={17} />
        </Link>

      </div>
    </article>
  );
}

export default function ProductsPage({
  initialBrand = "all",
}: {
  initialBrand?: BrandFilter;
}) {
  const [brand, setBrand] =
    useState<BrandFilter>(initialBrand);

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  const categories = useMemo(() => {
    const availableProducts = productCatalog.filter(
      (product) =>
        brand === "all" || product.brand === brand
    );

    return Array.from(
      new Set(
        availableProducts.map((product) => product.category)
      )
    );
  }, [brand]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return productCatalog.filter((product) => {
      const matchesBrand =
        brand === "all" || product.brand === brand;

      const matchesCategory =
        category === "all" ||
        product.category === category;

      const brandName =
        product.brand === "rose-petal"
          ? "Rose Petal"
          : "TUX";

      const matchesSearch =
        `${product.name} ${brandName} ${product.category}`
          .toLowerCase()
          .includes(query);

      return (
        matchesBrand &&
        matchesCategory &&
        matchesSearch
      );
    });
  }, [brand, category, search]);

  function changeBrand(value: BrandFilter) {
    setBrand(value);
    setCategory("all");
  }

  function resetFilters() {
    setBrand("all");
    setCategory("all");
    setSearch("");
  }

  return (
    <main className="pt-catalog">

      {/* ================= PAGE HERO ================= */}

      <section className="pt-catalog-hero">

        <div className="pt-catalog-hero-decoration" />

        <div className="pt-catalog-hero-content">

          <nav
            className="pt-catalog-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <span aria-current="page">Products</span>
          </nav>

          <span className="pt-catalog-eyebrow">
            OUR COLLECTIONS
          </span>

          <h1>
            Everyday Essentials.
            <em> Premium Quality.</em>
          </h1>

          <p>
            Explore our Rose Petal and TUX collections.
          </p>

        </div>
      </section>

      {/* ================= CATALOG ================= */}

      <section className="pt-catalog-section">

        <div className="pt-catalog-container">

          {/* Brand Tabs */}

          <div
            className="pt-catalog-tabs"
            role="group"
            aria-label="Filter by brand"
          >

            {productBrands.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={brand === item.id}
                className={`pt-catalog-tab ${
                  brand === item.id ? "is-active" : ""
                }`}
                onClick={() => changeBrand(item.id)}
              >
                {item.name}
              </button>
            ))}

          </div>

          {/* Search and Filters */}

          <div className="pt-catalog-toolbar">

            <div className="pt-catalog-search">

              <Search size={19} strokeWidth={1.6} />

              <input
                type="search"
                placeholder="Search products..."
                aria-label="Search products"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />

              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch("")}
                >
                  <X size={17} />
                </button>
              )}

            </div>

            <div className="pt-catalog-filter">

              <SlidersHorizontal
                size={18}
                strokeWidth={1.6}
              />

              <select
                value={category}
                aria-label="Filter by product category"
                onChange={(event) =>
                  setCategory(event.target.value)
                }
              >
                <option value="all">
                  All Categories
                </option>

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

            </div>

          </div>

          <div className="pt-catalog-results">

            <span role="status">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1
                ? "product"
                : "products"}
            </span>

            {(brand !== "all" ||
              category !== "all" ||
              search) && (
              <button
                type="button"
                onClick={resetFilters}
              >
                Clear Filters
                <X size={13} />
              </button>
            )}

          </div>

          {/* Products Grid */}

          {filteredProducts.length > 0 ? (

            <div
              className="pt-catalog-grid"
              key={`${brand}-${category}`}
            >

              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          ) : (

            <div className="pt-catalog-empty">

              <PackageOpen size={48} strokeWidth={1.2} />

              <h2>No products found.</h2>

              <p>Try another search or category.</p>

              <button
                type="button"
                onClick={resetFilters}
              >
                View All Products
              </button>

            </div>

          )}

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="pt-catalog-cta">

        <div className="pt-catalog-container pt-catalog-cta-inner">

          <div>
            <span className="pt-catalog-eyebrow">
              WHOLESALE & CUSTOM ORDERS
            </span>

            <h2>
              Need Something
              <em> Customized?</em>
            </h2>

            <p>
              Tailored tissue solutions for your business.
            </p>
          </div>

          <Link
            href="/custom-solutions"
            className="pt-catalog-cta-button"
          >
            Explore Custom Solutions
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </section>

    </main>
  );
}