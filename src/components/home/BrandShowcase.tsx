import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import "./brand-showcase.css";

const brands = [
  {
    name: "Rose Petal",
    category: "THE EVERYDAY COLLECTION",
    description:
      "Premium tissue products designed for everyday comfort.",
    image: "/images/brands/rose-petal.webp",
    href: "/products?brand=rose-petal",
    theme: "rose",
  },
  {
    name: "TUX",
    category: "THE SIGNATURE COLLECTION",
    description:
      "Refined tissue solutions for homes and businesses.",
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
            Exceptional Brands.
            <em> Exceptional Quality.</em>
          </h2>

          <p>
            Discover our carefully selected tissue collections
            for everyday and professional needs.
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
                  <span>Explore Collection</span>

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
    </section>
  );
}