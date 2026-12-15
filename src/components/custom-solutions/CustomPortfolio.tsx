"use client";

import Image from "next/image";
import { useState } from "react";

import {
  ArrowUpRight,
  ChevronDown,
  PackageOpen,
} from "lucide-react";

import { motion } from "motion/react";

import {
  customPortfolio,
  type PortfolioItem,
} from "@/data/custom-portfolio";

import "./custom-portfolio.css";

const PAGE_SIZE = 8;
const WHATSAPP_NUMBER = "923235052515";

function getInquiryUrl(item: PortfolioItem) {
  const message = [
    "Assalam-o-Alaikum Prime Traders,",
    "",
    "I am interested in a customized tissue product from your portfolio.",
    "",
    `Design: ${item.name}`,
    `Category: ${item.category}`,
    `Reference ID: PT-${String(item.id).padStart(3, "0")}`,
    "",
    "I would like a similar design customized for my business.",
    "",
    "Please share pricing, minimum order quantity and customization options.",
    "",
    "Thank you!",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function PortfolioCard({
  item,
  index,
}: {
  item: PortfolioItem;
  index: number;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.article
      className="pt-portfolio-card"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.35,
        delay: (index % 4) * 0.06,
      }}
    >
      <a
        href={getInquiryUrl(item)}
        target="_blank"
        rel="noopener noreferrer"
        className="pt-portfolio-card-link"
        aria-label={`Inquire about ${item.name} on WhatsApp`}
      >
        <div className="pt-portfolio-media">

          <span className="pt-portfolio-reference">
            PT-{String(item.id).padStart(3, "0")}
          </span>

          {!imageFailed ? (
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 767px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="pt-portfolio-image"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="pt-portfolio-placeholder">
              <PackageOpen size={32} strokeWidth={1.2} />
              <span>Image coming soon</span>
            </div>
          )}

        </div>

        <div className="pt-portfolio-content">

          <span className="pt-portfolio-category">
            {item.category}
          </span>

          <h3>{item.name}</h3>

          <div className="pt-portfolio-inquiry">
            <span>Get Similar Design</span>
            <ArrowUpRight size={16} />
          </div>

        </div>
      </a>
    </motion.article>
  );
}

export default function CustomPortfolio() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleItems = customPortfolio.slice(0, visibleCount);

  return (
    <section
      className="pt-portfolio"
      id="custom-portfolio"
      aria-labelledby="portfolio-heading"
    >
      <div className="pt-portfolio-container">

        <div className="pt-portfolio-heading">

          <span>OUR CUSTOM PACKAGING PORTFOLIO</span>

          <h2 id="portfolio-heading">
            Crafted for <em>Your Brand.</em>
          </h2>

          <p>
            Explore our custom tissue packaging designs
            and find inspiration for your business.
          </p>

        </div>

        <div className="pt-portfolio-grid">

          {visibleItems.map((item, index) => (
            <PortfolioCard
              key={item.id}
              item={item}
              index={index}
            />
          ))}

        </div>

        {visibleCount < customPortfolio.length && (
          <div className="pt-portfolio-load-more">

            <button
              type="button"
              onClick={() =>
                setVisibleCount((prev) => prev + PAGE_SIZE)
              }
            >
              Explore More Designs
              <ChevronDown size={17} />
            </button>

            <span>
              Showing {visibleItems.length} of{" "}
              {customPortfolio.length} designs
            </span>

          </div>
        )}

      </div>
    </section>
  );
}