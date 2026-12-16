import HomePortfolioRow from "./HomePortfolioRow";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import "./brand-showcase.css";

const brands = [
  {
    name: "Rose Petal",
    category: "WHOLESALE COLLECTION",
    description:
      "Facial tissues, paper rolls and everyday essentials.",
    image: "/images/brands/rose-petal.webp",
    href: "/products?brand=rose-petal",
    theme: "rose",
  },
  {
    name: "TUX",
    category: "WHOLESALE COLLECTION",
    description:
      "Tissues and paper products for commercial use.",
    image: "/images/brands/tux.webp",
    href: "/products?brand=tux",
    theme: "tux",
  },
];

export default function BrandShowcase() {
  return (
    <section
      className="pt-brands"
      aria-labelledby="brands-heading"
    >
      <div className="pt-brands-container">

        <div className="pt-brands-heading">
          <span className="pt-brands-eyebrow">
            <i />
            OUR PREMIUM BRANDS
            <i />
          </span>

          <h2 id="brands-heading">
            Rose Petal & TUX.
            <em> Wholesale Collections.</em>
          </h2>

          <p>
            Explore tissue products for bulk orders and business supply.
          </p>
        </div>

        <div className="pt-brands-grid">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              href={brand.href}
              className={`pt-brand-card pt-brand-${brand.theme}`}
            >
              <Image
                src={brand.image}
                alt={`${brand.name} tissue product collection`}
                fill
                quality={90}
                sizes="(max-width: 767px) 50vw, 48vw"
                className="pt-brand-image"
              />

              <div className="pt-brand-overlay" />

              <div className="pt-brand-content">
                <span className="pt-brand-category">
                  {brand.category}
                </span>

                <h3>{brand.name}</h3>

                <p>{brand.description}</p>

                <div className="pt-brand-action">
                  <span>View Products</span>

                  <span className="pt-brand-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="pt-brands-bottom">
          <Link href="/products">
            Discover All Products
            <ArrowUpRight size={15} />
          </Link>
        </div>

      </div>
      <HomePortfolioRow start={1} end={26} />
    </section>
  );
}