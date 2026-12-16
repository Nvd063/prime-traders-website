import Link from "next/link";

import {
  Utensils,
  Hotel,
  Coffee,
  Building2,
  HeartPulse,
  ShoppingBag,
  ArrowUpRight,
} from "lucide-react";

import "./industries.css";

const industries = [
  {
    name: "Restaurants",
    icon: Utensils,
  },
  {
    name: "Hotels",
    icon: Hotel,
  },
  {
    name: "Cafés",
    icon: Coffee,
  },
  {
    name: "Corporate Offices",
    icon: Building2,
  },
  {
    name: "Healthcare",
    icon: HeartPulse,
  },
  {
    name: "Retail & Commercial",
    icon: ShoppingBag,
  },
];

export default function Industries() {
  return (
    <section
      className="pt-industries"
      aria-labelledby="industries-heading"
    >
      <div className="pt-industries-container">
        <div className="pt-industries-heading">
          <span className="pt-industries-eyebrow">
            <i />
            INDUSTRIES WE SERVE
            <i />
          </span>

          <h2 id="industries-heading">
            Commercial Tissue Supply.
            <em> For Every Industry.</em>
          </h2>

          <p>
            Bulk tissue products for hospitality, healthcare, offices and retail businesses.
          </p>
        </div>

        <div className="pt-industries-grid">
          {industries.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="pt-industry-card"
            >
              <div className="pt-industry-icon">
                <Icon
                  size={30}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </div>

              <h3>{name}</h3>
            </div>
          ))}
        </div>

        <div className="pt-industries-bottom">
          <Link href="/industries">
            Explore Industries
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}