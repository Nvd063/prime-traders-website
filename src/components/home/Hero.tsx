
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

import "./hero.css";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="pt-hero" aria-labelledby="hero-heading">
      {/* Hero Background */}
      <Image
        src="/images/hero/prime-traders-hero.webp"
        alt="Premium tissue boxes, paper rolls and customized packaging solutions"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="pt-hero-image"
      />

      <div className="pt-hero-overlay" />

      <div className="pt-hero-container">
        <motion.div
          className="pt-hero-content"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >
          <div className="pt-hero-label">
            <span />
            PREMIUM TISSUE & PACKAGING SOLUTIONS
          </div>

          <h1 id="hero-heading">
            Premium Quality,
            <em>Everyday Comfort.</em>
          </h1>

          <div className="pt-hero-divider" />

          <p className="pt-hero-description">
            Discover premium tissue products from Rose Petal,
            TUX and customized packaging solutions tailored
            to your business.
          </p>

          <div className="pt-hero-actions">
            <Link
              href="/products"
              className="pt-hero-primary"
            >
              Explore Products
              <ArrowUpRight size={18} strokeWidth={1.7} />
            </Link>

            <Link
              href="/custom-solutions"
              className="pt-hero-secondary"
            >
              Custom Solutions
              <ArrowRight size={17} strokeWidth={1.7} />
            </Link>
          </div>

          <div className="pt-hero-features">
            <span>Premium Products</span>
            <i />
            <span>Custom Branding</span>
            <i />
            <span>Bulk Supply</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
