import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, MessageCircle } from "lucide-react";

import { clients, portfolioBrands, type Client } from "@/data/clients";

import "./our-clients.css";

const whatsappUrl =
  "https://wa.me/923235052515?text=" +
  encodeURIComponent(
    "Assalam-o-Alaikum Prime Traders,\n\n" +
      "I am interested in your tissue supply and customized packaging solutions for my business.\n\n" +
      "Please share further details."
  );

function BrandGrid({ items }: { items: Client[] }) {
  return (
    <div className="pt-our-clients-grid">
      {items.map((client) => (
        <article key={client.logo} className="pt-our-clients-card">
          <div className="pt-our-clients-logo">
            <Image
              src={client.logo}
              alt={`${client.name} logo`}
              fill
              sizes="(max-width: 480px) 44vw, (max-width: 767px) 30vw, (max-width: 1100px) 23vw, 16vw"
              className="pt-our-clients-logo-image"
              loading="lazy"
            />
          </div>
          <h3>{client.name}</h3>
        </article>
      ))}
    </div>
  );
}

export default function OurClientsPage() {
  return (
    <main className="pt-our-clients-page" id="main-content">
      <section className="pt-our-clients-hero">
        <div className="pt-our-clients-container">
          <nav className="pt-our-clients-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">Our Clients</span>
          </nav>
          <h1>
            Our Clients. <em>Our Pride.</em>
          </h1>
          <p>
            Wholesale tissue supply and custom-branded packaging for businesses
            across Pakistan.
          </p>
        </div>
      </section>

      <section
        className="pt-our-clients-showcase"
        aria-labelledby="client-network-heading"
      >
        <div className="pt-our-clients-container">
          <div className="pt-our-clients-heading">
            <h2 id="client-network-heading">
              Our <em>Client Network.</em>
            </h2>
            <div className="pt-our-clients-heading-line" aria-hidden="true" />
          </div>
          <BrandGrid items={clients} />
        </div>
      </section>

      {portfolioBrands.length > 0 && (
        <section
          className="pt-our-clients-showcase pt-our-clients-portfolio"
          aria-labelledby="client-portfolio-heading"
        >
          <div className="pt-our-clients-container">
            <div className="pt-our-clients-heading">
              <h2 id="client-portfolio-heading">
                Featured <em>Packaging Brands.</em>
              </h2>
              <p>
                Additional brand and packaging marks from our samples. Their
                appearance does not necessarily indicate a direct client relationship.
              </p>
              <div className="pt-our-clients-heading-line" aria-hidden="true" />
            </div>
            <BrandGrid items={portfolioBrands} />
            <div className="pt-our-clients-portfolio-link">
              <Link href="/custom-solutions">
                Explore Custom Designs
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="pt-our-clients-cta">
        <div className="pt-our-clients-container pt-our-clients-cta-inner">
          <div>
            <h2>
              Your Business. <em>Our Commitment.</em>
            </h2>
            <p>
              Let&apos;s create the right tissue and packaging solution for your brand.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pt-our-clients-button"
          >
            <MessageCircle size={19} aria-hidden="true" />
            Partner With Us
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
