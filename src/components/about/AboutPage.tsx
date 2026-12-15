import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ChevronRight,
  Layers3,
  PackageCheck,
  Fingerprint,
  Truck,
  Target,
  Eye,
} from "lucide-react";

import "./about.css";

const expertise = [
  {
    icon: Layers3,
    title: "Premium Tissue Products",
    description: "Quality essentials from Rose Petal and TUX.",
  },
  {
    icon: Fingerprint,
    title: "Custom Branding",
    description: "Personalized tissues and packaging for your brand.",
  },
  {
    icon: PackageCheck,
    title: "Wholesale Supply",
    description: "Bulk tissue solutions for commercial businesses.",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    description: "Supply solutions tailored to your business needs.",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-about">

      {/* ================= HERO ================= */}

      <section className="pt-about-hero">

        <Image
          src="/images/about/about-hero.webp"
          alt="Prime Traders premium tissue and packaging products"
          fill
          preload
          sizes="100vw"
          className="pt-about-hero-image"
        />

        <div className="pt-about-hero-overlay" />

        <div className="pt-about-hero-content">

          <nav
            className="pt-about-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <span aria-current="page">About Us</span>
          </nav>

          <span className="pt-about-eyebrow">
            THE STORY BEHIND PRIME
          </span>

          <h1>
            Quality First.
            <em> Always.</em>
          </h1>

          <p>
            Your partner in premium tissue products
            and customized packaging.
          </p>

        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}

      <section className="pt-about-intro">
        <div className="pt-about-container pt-about-intro-grid">

          <div className="pt-about-intro-image">

            <Image
              src="/images/about/about-company.webp"
              alt="Premium tissue products and customized packaging collection"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="pt-about-company-image"
            />

            <div className="pt-about-image-frame" />

          </div>

          <div className="pt-about-intro-content">

            <span className="pt-about-eyebrow">
              <i />
              WHO WE ARE
            </span>

            <h2>
              Everyday Essentials.
              <em> Exceptional Standards.</em>
            </h2>

            <p>
              Prime Traders specializes in supplying premium
              tissue paper products and customized packaging
              solutions for businesses across Pakistan.
            </p>

            <p>
              From Rose Petal and TUX collections to personalized
              tissue boxes, we bring quality, functionality and
              brand identity together.
            </p>

            <Link
              href="/products"
              className="pt-about-text-link"
            >
              Discover Our Products
              <ArrowUpRight size={17} />
            </Link>

          </div>
        </div>
      </section>

      {/* ================= EXPERTISE ================= */}

      <section className="pt-about-expertise">
        <div className="pt-about-container">

          <div className="pt-about-section-heading">

            <span className="pt-about-eyebrow">
              <i />
              WHAT WE DO
              <i />
            </span>

            <h2>
              Expertise That
              <em> Delivers.</em>
            </h2>

          </div>

          <div className="pt-about-expertise-grid">

            {expertise.map(
              ({ icon: Icon, title, description }, index) => (
                <article
                  className="pt-about-expertise-item"
                  key={title}
                >

                  <span className="pt-about-feature-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="pt-about-feature-icon">
                    <Icon
                      size={32}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </div>

                  <h3>{title}</h3>

                  <p>{description}</p>

                </article>
              )
            )}

          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}

      <section className="pt-about-purpose">
        <div className="pt-about-container pt-about-purpose-grid">

          <article className="pt-about-purpose-item">

            <Target
              size={36}
              strokeWidth={1.3}
              aria-hidden="true"
            />

            <div>
              <span className="pt-about-eyebrow">
                OUR MISSION
              </span>

              <h2>Quality Without Compromise.</h2>

              <p>
                To deliver dependable tissue and packaging
                solutions that meet everyday business needs.
              </p>
            </div>

          </article>

          <article className="pt-about-purpose-item">

            <Eye
              size={36}
              strokeWidth={1.3}
              aria-hidden="true"
            />

            <div>
              <span className="pt-about-eyebrow">
                OUR VISION
              </span>

              <h2>Growing Together.</h2>

              <p>
                To become a trusted supply partner through
                quality, customization and lasting relationships.
              </p>
            </div>

          </article>

        </div>
      </section>

      {/* ================= CTA ================= */}

      <section className="pt-about-cta">
        <div className="pt-about-container pt-about-cta-inner">

          <div>
            <span className="pt-about-eyebrow">
              LET&apos;S WORK TOGETHER
            </span>

            <h2>
              Your Business.
              <em> Our Commitment.</em>
            </h2>
          </div>

          <Link
            href="/contact"
            className="pt-about-cta-button"
          >
            Request a Quote
            <ArrowUpRight size={19} />
          </Link>

        </div>
      </section>

    </main>
  );
}