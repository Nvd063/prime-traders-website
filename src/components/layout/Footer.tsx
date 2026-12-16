import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import { siteConfig } from "@/data/site";

import "./footer.css";

/* ========================================
   QUICK LINKS
======================================== */

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Clients", href: "/clients" },
  { label: "Industries", href: "/industries" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact Us", href: "/contact" },
];

/* ========================================
   PRODUCT LINKS
======================================== */

const productLinks = [
  {
    label: "All Products",
    href: "/products",
  },
  {
    label: "Rose Petal",
    href: "/products?brand=rose-petal",
  },
  {
    label: "TUX Collection",
    href: "/products?brand=tux",
  },
  {
    label: "Custom Solutions",
    href: "/custom-solutions",
  },
];

/* ========================================
   FOOTER
======================================== */

export default function Footer() {
  return (
    <footer className="pt-footer">
      <div className="pt-footer-container">

        {/* QUOTATION CTA */}

        <div className="pt-footer-cta">
          <div className="pt-footer-cta-content">

            <span className="pt-footer-eyebrow">
              YOUR BRAND. OUR EXPERTISE.
            </span>

            <h2>
              Make every detail
              <em> yours.</em>
            </h2>

            <p>
              Wholesale tissue products and customized
              packaging solutions for your business.
            </p>

          </div>

          <Link
            href="/contact?type=quotation"
            className="pt-footer-quote"
          >
            Request a Quote
            <ArrowUpRight size={19} />
          </Link>
        </div>

        {/* MAIN FOOTER */}

        <div className="pt-footer-main">

          {/* BRAND */}

          <div className="pt-footer-brand">

            <Link
              href="/"
              aria-label="Prime Traders Home"
            >
              <Image
                src={siteConfig.logo}
                alt="Prime Traders — Wholesale Tissue Paper Supplier"
                width={190}
                height={85}
                className="pt-footer-logo"
              />
            </Link>

            <p>
              Wholesale tissue paper supplier and distributor
              in Lahore, specializing in Rose Petal, TUX,
              bulk tissue supply and customized tissue
              packaging across Pakistan.
            </p>

            <span className="pt-footer-tagline">
              {siteConfig.tagline}.
            </span>

          </div>

          {/* QUICK LINKS */}

          <div className="pt-footer-column">

            <h3>Explore</h3>

            <ul>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* PRODUCT COLLECTION */}

          <div className="pt-footer-column">

            <h3>Our Collection</h3>

            <ul>
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* BUSINESS CONTACT */}

          <div className="pt-footer-column pt-footer-contact">

            <h3>Let&apos;s Connect</h3>

            <p>
              Looking for wholesale tissue supply or
              customized packaging for your business?
            </p>

            <Link
              href="/contact"
              className="pt-footer-contact-link"
            >
              Get in Touch
              <ArrowRight size={16} />
            </Link>

            <div className="pt-footer-contact-details">

              {/* PHONE */}

              <div className="pt-footer-location">
                <Phone size={15} />

                <a href={`tel:${siteConfig.contact.phone}`}>
                  {siteConfig.contact.phone}
                </a>
              </div>

              {/* EMAIL */}

              <div className="pt-footer-location">
                <Mail size={15} />

                <a href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </div>

              {/* LOCATION */}

              <div className="pt-footer-location">
                <MapPin size={16} />

                <a
                  href={siteConfig.googleMaps.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Prime Traders on Google Maps"
                >
                  Township, Lahore, Pakistan
                </a>
              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM BAR */}

        <div className="pt-footer-bottom">

          <p>
            © 2026 Prime Traders. All rights reserved.
          </p>

          <nav
            className="pt-footer-legal"
            aria-label="Legal navigation"
          >
            <Link href="/privacy-policy">
              Privacy Policy
            </Link>

            <span aria-hidden="true">|</span>

            <Link href="/terms-and-conditions">
              Terms &amp; Conditions
            </Link>
          </nav>

          <span className="pt-footer-bottom-tagline">
            Quality in every detail.
          </span>

        </div>

      </div>
    </footer>
  );
}