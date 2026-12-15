import Link from "next/link";

import {
  ArrowUpRight,
  ChevronRight,
  Utensils,
  Hotel,
  Coffee,
  Building2,
  HeartPulse,
  Store,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

import "./industries-page.css";

const WHATSAPP_NUMBER = "923235052515";

const industries = [
  {
    id: "restaurants",
    number: "01",
    title: "Restaurants",
    icon: Utensils,
    description:
      "Practical tissue and customized packaging solutions for everyday dining experiences.",
    products: [
      "Table Napkins",
      "Facial Tissues",
      "Custom Branded Tissue Boxes",
    ],
  },
  {
    id: "hotels",
    number: "02",
    title: "Hotels & Hospitality",
    icon: Hotel,
    description:
      "Premium tissue products designed around guest comfort and hospitality requirements.",
    products: [
      "Premium Facial Tissues",
      "Toilet Rolls",
      "Customized Guest Room Tissue Boxes",
    ],
  },
  {
    id: "cafes",
    number: "03",
    title: "Cafés & Coffee Shops",
    icon: Coffee,
    description:
      "Everyday tissue essentials and personalized packaging for your café's identity.",
    products: [
      "Table Napkins",
      "Hand Towels",
      "Branded Tissue Packaging",
    ],
  },
  {
    id: "corporate",
    number: "04",
    title: "Corporate Offices",
    icon: Building2,
    description:
      "Professional tissue supply solutions for offices, meeting rooms and workplaces.",
    products: [
      "Facial Tissue Boxes",
      "Toilet Rolls",
      "Corporate Branded Packaging",
    ],
  },
  {
    id: "healthcare",
    number: "05",
    title: "Healthcare Facilities",
    icon: HeartPulse,
    description:
      "Essential tissue products for hospitals, clinics and healthcare environments.",
    products: [
      "Facial Tissues",
      "Hand Towels",
      "Toilet Rolls",
    ],
  },
  {
    id: "commercial",
    number: "06",
    title: "Commercial Businesses",
    icon: Store,
    description:
      "Flexible tissue supply and bulk order solutions for commercial requirements.",
    products: [
      "Bulk Tissue Supply",
      "Kitchen Rolls",
      "Customized Tissue Packaging",
    ],
  },
];

function getInquiryUrl(industry: string) {
  const message = [
    "Assalam-o-Alaikum Prime Traders,",
    "",
    "I am interested in your tissue supply solutions.",
    "",
    `Business Industry: ${industry}`,
    "",
    "Please share available products, wholesale pricing, customization options and order details.",
    "",
    "Thank you!",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function IndustriesPage() {
  return (
    <main className="pt-industries-page">

      {/* HERO */}

      <section className="pt-ip-hero">

        <div className="pt-ip-container">

          <nav
            className="pt-ip-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <span aria-current="page">Industries</span>
          </nav>

          <span className="pt-ip-eyebrow">
            SOLUTIONS FOR EVERY BUSINESS
          </span>

          <h1>
            Different Industries.
            <em>One Trusted Supplier.</em>
          </h1>

          <p>
            Quality tissue products and personalized
            packaging solutions tailored to your
            business requirements.
          </p>

          <a
            href={getInquiryUrl("General Business Inquiry")}
            target="_blank"
            rel="noopener noreferrer"
            className="pt-ip-button"
          >
            Discuss Your Requirements
            <ArrowUpRight size={18} />
          </a>

        </div>

      </section>

      {/* INDUSTRIES GRID */}

      <section className="pt-ip-collection">

        <div className="pt-ip-container">

          <div className="pt-ip-heading">

            <span className="pt-ip-eyebrow">
              INDUSTRIES WE SERVE
            </span>

            <h2>
              Solutions Built Around
              <em> Your Business.</em>
            </h2>

          </div>

          <div className="pt-ip-grid">

            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article
                  key={industry.id}
                  className="pt-ip-card"
                  style={{
                    animationDelay:
                      `${Number(industry.number) * 60}ms`,
                  }}
                >

                  <div className="pt-ip-card-top">

                    <div className="pt-ip-icon">
                      <Icon
                        size={29}
                        strokeWidth={1.5}
                      />
                    </div>

                    <span className="pt-ip-number">
                      {industry.number}
                    </span>

                  </div>

                  <h3>{industry.title}</h3>

                  <p>{industry.description}</p>

                  <div className="pt-ip-products">

                    <span className="pt-ip-products-label">
                      RECOMMENDED SOLUTIONS
                    </span>

                    <ul>

                      {industry.products.map((product) => (
                        <li key={product}>
                          <CheckCircle2
                            size={15}
                            strokeWidth={1.7}
                          />

                          <span>{product}</span>
                        </li>
                      ))}

                    </ul>

                  </div>

                  <a
                    href={getInquiryUrl(industry.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pt-ip-card-link"
                  >
                    Request a Quote
                    <ArrowUpRight size={17} />
                  </a>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* CUSTOM PACKAGING */}

      <section className="pt-ip-custom">

        <div className="pt-ip-container pt-ip-custom-inner">

          <div>

            <span className="pt-ip-eyebrow">
              MAKE IT YOUR OWN
            </span>

            <h2>
              Your Business.
              <em> Your Branding.</em>
            </h2>

            <p>
              Explore customized tissue boxes and
              personalized packaging for your brand.
            </p>

          </div>

          <Link
            href="/custom-solutions"
            className="pt-ip-button"
          >
            Explore Custom Solutions
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="pt-ip-cta">

        <div className="pt-ip-container pt-ip-cta-inner">

          <div>

            <h2>Looking for a Tissue Supplier?</h2>

            <p>
              Let&apos;s discuss the right products
              for your business.
            </p>

          </div>

          <a
            href={getInquiryUrl("Wholesale Tissue Supply")}
            target="_blank"
            rel="noopener noreferrer"
            className="pt-ip-contact-button"
          >
            <MessageCircle size={19} />
            Contact on WhatsApp
            <ArrowUpRight size={17} />
          </a>

        </div>

      </section>

    </main>
  );
}