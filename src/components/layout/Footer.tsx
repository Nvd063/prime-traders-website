import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
} from "lucide-react";

import { siteConfig } from "@/data/site";

import "./footer.css";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Clients", href: "/clients" },
  { label: "Industries", href: "/industries" },
  { label: "Contact Us", href: "/contact" },
];

const productLinks = [
  { label: "All Products", href: "/products" },
  {
    label: "Rose Petal",
    href: "/products?brand=rose-petal",
  },
  {
    label: "TUX Collection",
    href: "/products?brand=tux",
  },
  {
    label: "Other Brands",
    href: "/products?brand=other-brands",
  },
  {
    label: "Custom Solutions",
    href: "/custom-solutions",
  },
];

export default function Footer() {
  return (
    <footer className="pt-footer">
      <div className="pt-footer-container">

        {/* Quotation CTA */}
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
              Premium tissue products and customized
              packaging for your business.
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

        {/* Main Footer */}
        <div className="pt-footer-main">

          {/* Brand */}
          <div className="pt-footer-brand">
            <Link href="/" aria-label="Prime Traders Home">
              <Image
                src={siteConfig.logo}
                alt="Prime Traders"
                width={190}
                height={85}
                className="pt-footer-logo"
              />
            </Link>

            <p>
              Your trusted partner for premium tissue
              paper products, bulk supply and customized
              branding solutions.
            </p>

            <span className="pt-footer-tagline">
              Premium Quality, Everyday Comfort.
            </span>
          </div>

          {/* Quick Links */}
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

          {/* Products */}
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

          {/* Business Contact */}
          <div className="pt-footer-column pt-footer-contact">
            <h3>Let's Connect</h3>

            <p>
              Looking for reliable tissue supply or
              customized packaging for your brand?
            </p>

            <Link
              href="/contact"
              className="pt-footer-contact-link"
            >
              Get in Touch
              <ArrowRight size={16} />
            </Link>

            <div className="pt-footer-location">
              <MapPin size={16} />
              <span>Pakistan</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-footer-bottom">
          <p>
            © {new Date().getFullYear()} Prime Traders.
            All rights reserved.
          </p>

          <span>
            Quality in every detail.
          </span>
        </div>

      </div>
    </footer>
  );
}