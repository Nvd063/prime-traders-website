"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Layers3,
  Package,
  Sparkles,
  Boxes,
} from "lucide-react";

import { siteConfig } from "@/data/site";

const quoteWhatsAppUrl =
  "https://wa.me/923235052515?text=" +
  encodeURIComponent(
    "Assalam-o-Alaikum Prime Traders,\n\n" +
      "I would like to request a quotation for your tissue products and customized packaging solutions.\n\n" +
      "Please share further details and pricing.",
  );

const productCategories = [
  {
    name: "Rose Petal",
    description: "Premium everyday tissue products",
    href: "/products?brand=rose-petal",
    icon: Layers3,
  },
  {
    name: "TUX",
    description: "Professional tissue collection",
    href: "/products?brand=tux",
    icon: Package,
  },
  {
    name: "Other Brands",
    description: "Explore our diverse product range",
    href: "/products?brand=other-brands",
    icon: Boxes,
  },
  {
    name: "Custom Solutions",
    description: "Designed exclusively for your brand",
    href: "/custom-solutions",
    icon: Sparkles,
  },
];

export default function Header() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setProductsOpen(false);
        setMobileProducts(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1200px)");

    const handleResize = () => {
      if (media.matches) {
        setMobileOpen(false);
        setMobileProducts(false);
      } else {
        setProductsOpen(false);
      }
    };

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener("change", handleResize);
    };
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setProductsOpen(false);
    setMobileProducts(false);
  };

  const isActive = (href: string) => {
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={`prime-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="prime-nav-shell">
        {/* Brand Logo */}
        {/* Brand Logo */}
        <Link
          href="/"
          className="prime-brand"
          aria-label="Prime Traders Home"
          onClick={closeMenus}
        >
          {/* Desktop Logo */}
          <Image
            src={siteConfig.logo}
            alt="Prime Traders"
            width={190}
            height={85}
            priority
            className="prime-logo prime-logo-desktop"
          />

          {/* Tablet & Mobile Logo */}
          <Image
            src="/images/logo/prime-traders-mobile-logo.webp"
            alt="Prime Traders"
            width={900}
            height={274}
            priority
            className="prime-logo-mobile"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="prime-desktop-nav" aria-label="Main navigation">
          {siteConfig.navigation.map((item) => {
            if (item.href === "/products") {
              return (
                <div
                  key={item.href}
                  className="prime-dropdown"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setProductsOpen(false);
                    }
                  }}
                >
                  <div className="prime-products-trigger">
                    <Link
                      href="/products"
                      className={`prime-nav-link ${
                        isActive(item.href) ? "active" : ""
                      }`}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={closeMenus}
                    >
                      Products
                    </Link>

                    <button
                      type="button"
                      className="prime-products-arrow"
                      aria-label="Toggle product categories"
                      aria-expanded={productsOpen}
                      aria-controls="products-mega-menu"
                      onClick={() => setProductsOpen((prev) => !prev)}
                    >
                      <ChevronDown
                        size={13}
                        className={`prime-chevron ${
                          productsOpen ? "rotated" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {productsOpen && (
                      <motion.div
                        id="products-mega-menu"
                        className="prime-mega-wrapper"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                      >
                        <div className="prime-mega-menu">
                          <div className="prime-mega-intro">
                            <span>THE COLLECTION</span>

                            <h3>
                              Quality in
                              <br />
                              every detail.
                            </h3>

                            <p>
                              Discover premium tissue and packaging solutions
                              for your business.
                            </p>

                            <Link href="/products" onClick={closeMenus}>
                              Explore all products
                              <ArrowUpRight size={16} />
                            </Link>
                          </div>

                          <div className="prime-mega-grid">
                            {productCategories.map((category) => {
                              const Icon = category.icon;

                              return (
                                <Link
                                  key={category.name}
                                  href={category.href}
                                  className="prime-mega-item"
                                  onClick={closeMenus}
                                >
                                  <div className="prime-mega-icon">
                                    <Icon size={22} strokeWidth={1.5} />
                                  </div>

                                  <div>
                                    <strong>{category.name}</strong>
                                    <p>{category.description}</p>
                                  </div>

                                  <ArrowUpRight
                                    size={15}
                                    className="prime-mega-arrow"
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`prime-nav-link ${
                  isActive(item.href) ? "active" : ""
                }`}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={closeMenus}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <a
          href={quoteWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="prime-quote-button"
        >
          Request a Quote
          <ArrowUpRight size={17} />
        </a>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="prime-mobile-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="prime-mobile-menu"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setProductsOpen(false);
          }}
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="prime-mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenus}
              aria-hidden="true"
            />

            <motion.nav
              id="prime-mobile-menu"
              aria-label="Mobile navigation"
              className="prime-mobile-menu"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
            >
              <div className="prime-mobile-label">EXPLORE PRIME TRADERS</div>

              {siteConfig.navigation.map((item, index) => (
                <div key={item.href}>
                  {item.href === "/products" ? (
                    <>
                      <div
                        className={`prime-mobile-product-row ${
                          isActive(item.href) ? "active" : ""
                        }`}
                      >
                        <Link
                          href="/products"
                          className={`prime-mobile-link ${
                            isActive(item.href) ? "active" : ""
                          }`}
                          aria-current={
                            isActive(item.href) ? "page" : undefined
                          }
                          onClick={closeMenus}
                        >
                          <span className="prime-mobile-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="prime-mobile-text">Products</span>
                        </Link>

                        <button
                          type="button"
                          className="prime-mobile-products-arrow"
                          aria-label="Toggle product categories"
                          aria-expanded={mobileProducts}
                          aria-controls="mobile-product-categories"
                          onClick={() => setMobileProducts((prev) => !prev)}
                        >
                          <ChevronDown
                            size={19}
                            className={`prime-chevron ${
                              mobileProducts ? "rotated" : ""
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence>
                        {mobileProducts && (
                          <motion.div
                            id="mobile-product-categories"
                            className="prime-mobile-submenu"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                          >
                            <Link href="/products" onClick={closeMenus}>
                              All Products
                              <ArrowUpRight size={14} />
                            </Link>

                            {productCategories.map((category) => (
                              <Link
                                key={category.name}
                                href={category.href}
                                onClick={closeMenus}
                              >
                                {category.name}
                                <ArrowUpRight size={14} />
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`prime-mobile-link ${
                        isActive(item.href) ? "active" : ""
                      }`}
                      onClick={closeMenus}
                    >
                      <span className="prime-mobile-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="prime-mobile-text">{item.label}</span>

                      <ArrowUpRight size={17} />
                    </Link>
                  )}
                </div>
              ))}

              <a
                href={quoteWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="prime-mobile-quote"
              >
                Request a Quote
                <ArrowUpRight size={17} />
              </a>

              <p className="prime-mobile-tagline">
                Premium Quality, Everyday Comfort.
              </p>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
