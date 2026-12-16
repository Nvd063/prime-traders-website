"use client";
import {
  productCatalog,
  productBrands,
  brandCategories,
  getBrandName,
  categoryDescriptions,
  categoryLabels,
  getProductPath,
  getProductTitle,
  getProductInquiryUrl,
  type CatalogProduct,
  type ProductBrand,
  type ProductCategory,
} from "@/data/product-catalog";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ChevronRight,
  Search,
  PackageOpen,
  X,
} from "lucide-react";

import "./products-page.css";

type BrandFilter = "all" | ProductBrand;
type CategoryFilter = "all" | ProductCategory;

const PAGE_SIZE = 12;

function ProductCard({ product }: { product: CatalogProduct }) {
  const [imageFailed, setImageFailed] = useState(false);

  const brandName = getBrandName(product.brand);

  return (
    <article className="pt-catalog-card">
      <a
        href={getProductInquiryUrl(product)}
        target="_blank"
        rel="noopener noreferrer"
        className="pt-catalog-card-main"
        aria-label={`Inquire about ${getProductTitle(product)} on WhatsApp`}
      >
        <div className="pt-catalog-card-media">
          <span className="pt-catalog-brand">{brandName}</span>

          {!imageFailed ? (
            <Image
              src={product.image}
              alt={getProductTitle(product)}
              fill
              sizes="(max-width: 767px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="pt-catalog-product-image"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="pt-catalog-placeholder">
              <PackageOpen size={36} strokeWidth={1} />

              <span>Image coming soon</span>
            </div>
          )}
        </div>

        <div className="pt-catalog-card-content">
          <span className="pt-catalog-category">{categoryLabels[product.category]}</span>

          <h2>{product.name}</h2>

          <div className="pt-catalog-inquiry">
            <span>Inquire on WhatsApp</span>

            <ArrowUpRight size={17} />
          </div>
        </div>
      </a>

      <Link
        href={getProductPath(product)}
        className="pt-catalog-details-link"
        aria-label={`View details of ${getProductTitle(product)}`}
      >
        View Product Details
        <ChevronRight size={15} />
      </Link>
    </article>
  );
}

export default function ProductsPage({
  initialBrand = "all",
}: {
  initialBrand?: BrandFilter;
}) {
  const [brand, setBrand] = useState<BrandFilter>(initialBrand);

  const [category, setCategory] = useState<CategoryFilter>("all");

  const router = useRouter();
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const brandProducts = useMemo(() => {
    return productCatalog.filter(
      (product) => brand === "all" || product.brand === brand,
    );
  }, [brand]);

  const categories = useMemo(() => {
    if (brand !== "all") {
      return brandCategories[brand];
    }

    return Array.from(new Set(productCatalog.map((p) => p.category)));
  }, [brand]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return brandProducts.filter((product) => {
      const matchesCategory =
        category === "all" || product.category === category;

      const brandName = getBrandName(product.brand);

      const searchableText =
        `${product.name} ${brandName} ${product.category} ${categoryLabels[product.category]} ${product.description}`.toLowerCase();

      return matchesCategory && query.split(/\s+/).every((word) => searchableText.includes(word));
    });
  }, [brandProducts, category, search]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  function changeBrand(value: BrandFilter) {
    setBrand(value);
    setCategory("all");
    setSearch("");
    setVisibleCount(PAGE_SIZE);

    router.replace(value === "all" ? "/products" : `/products?brand=${value}`, {
      scroll: false,
    });
  }

  function changeCategory(value: CategoryFilter) {
    setCategory(value);
    setVisibleCount(PAGE_SIZE);
  }

  function resetFilters() {
    changeBrand("all");
  }
  function changeSearch(value: string) {
    setSearch(value);
    setVisibleCount(PAGE_SIZE);
  }

  const activeBrandName =
    brand === "rose-petal"
      ? "Rose Petal"
      : brand === "tux"
        ? "TUX"
        : "All Products";

  return (
    <main className="pt-catalog">
      {/* PAGE HERO */}

      <section className="pt-catalog-hero">
        <div className="pt-catalog-hero-decoration" />

        <div className="pt-catalog-hero-content">
          <nav className="pt-catalog-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <span aria-current="page">Products</span>
          </nav>

          <span className="pt-catalog-eyebrow">OUR COLLECTIONS</span>

          <h1>
            Wholesale Tissue Products.
            <em> Premium Quality.</em>
          </h1>

          <p>
            Explore our primary brands, Rose Petal and TUX, for wholesale tissue supply across Pakistan. Other brands are available by inquiry.
          </p>
        </div>
      </section>

      {/* PRODUCT CATALOG */}

      <section className="pt-catalog-section">
        <div className="pt-catalog-container">
          {/* BRAND SELECTION */}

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

          {/* SUBCATEGORIES */}

          <div className="pt-catalog-subcategories">
            <div
              className="pt-catalog-category-list"
              role="group"
              aria-label="Product subcategories"
            >
              <button
                type="button"
                aria-pressed={category === "all"}
                className={`pt-catalog-category-button ${
                  category === "all" ? "is-active" : ""
                }`}
                onClick={() => changeCategory("all")}
              >
                All Products
                <span>{brandProducts.length}</span>
              </button>

              {categories.map((item) => {
                const count = brandProducts.filter(
                  (product) => product.category === item,
                ).length;

                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={category === item}
                    className={`pt-catalog-category-button ${
                      category === item ? "is-active" : ""
                    }`}
                    onClick={() => changeCategory(item)}
                  >
                    {categoryLabels[item]}
                    <span>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SEARCH */}

          <div className="pt-catalog-toolbar">
            <div className="pt-catalog-current">
              <strong>{activeBrandName}</strong>

              {category !== "all" && (
                <>
                  <ChevronRight size={14} />
                  <span>{categoryLabels[category]}</span>
                </>
              )}
            </div>

            <div className="pt-catalog-search">
              <Search size={19} strokeWidth={1.6} />

              <input
                type="search"
                placeholder="Search products..."
                aria-label="Search products"
                value={search}
                onChange={(event) => changeSearch(event.target.value)}
              />

              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => changeSearch("")}
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </div>

          {category !== "all" && (
            <p className="pt-catalog-category-description">{categoryDescriptions[category]}</p>
          )}

          {/* RESULTS */}

          <div className="pt-catalog-results">
            <span role="status" aria-live="polite">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </span>

            {(brand !== "all" || category !== "all" || search) && (
              <button type="button" onClick={resetFilters}>
                Clear Filters
                <X size={13} />
              </button>
            )}
          </div>

          {/* PRODUCT GRID */}

          {filteredProducts.length > 0 ? (
            <>
              <div className="pt-catalog-grid" key={`${brand}-${category}`}>
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* LOAD MORE */}

              {visibleCount < filteredProducts.length && (
                <div className="pt-catalog-load-more">
                  <span>
                    Showing {visibleProducts.length} of{" "}
                    {filteredProducts.length} products
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((previous) => previous + PAGE_SIZE)
                    }
                  >
                    Load More Products
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="pt-catalog-empty">
              <PackageOpen size={44} strokeWidth={1.2} />

              <h2>No products found.</h2>
              <p>Try another search or category, or contact us for additional brands.</p>

              <button type="button" onClick={resetFilters}>
                View All Products
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="pt-catalog-extra" aria-labelledby="other-brands-heading">
        <div className="pt-catalog-container pt-catalog-extra-inner">
          <div>
            <h2 id="other-brands-heading">Looking for another tissue brand?</h2>
            <p>Ask about additional brands, bulk pricing and product availability.</p>
          </div>
          <Link href="/contact">Request a Quote <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      {/* CUSTOM SOLUTIONS CTA */}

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

            <p>Custom printed tissue boxes and branded packaging for businesses.</p>
            <Link className="pt-catalog-area-link" href="/service-areas">Explore our nationwide service areas</Link>
          </div>

          <Link href="/custom-solutions" className="pt-catalog-cta-button">
            Explore Custom Solutions
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
