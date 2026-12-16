import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { seoConfig } from "@/data/seo";
import { lahoreAreas, nationwideCities, supplyCategories } from "@/data/service-areas";
import "./service-areas.css";

export default function ServiceAreasPage() {
  return (
    <main className="pt-areas">
      <section className="pt-areas-hero">
        <div className="pt-areas-container">
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Service Areas</span></nav>
          <span className="pt-areas-kicker">LAHORE BASED · NATIONWIDE SUPPLY</span>
          <h1>Wholesale Tissue Supply Across Pakistan</h1>
          <p>Rose Petal and TUX tissues, bulk paper products and customized tissue packaging for businesses.</p>
        </div>
      </section>
      <section className="pt-areas-container pt-areas-section">
        <div className="pt-areas-grid">
          <article className="pt-areas-card">
            <MapPin size={24} />
            <h2>Tissue Supplier in Lahore</h2>
            <p>Our warehouse is in Township. We welcome wholesale inquiries from businesses throughout Lahore, including:</p>
            <ul className="pt-areas-cities">{lahoreAreas.map(area => <li key={area}>{area}</li>)}</ul>
            <a className="pt-areas-link" href={seoConfig.googleMaps.url} target="_blank" rel="noopener noreferrer">Warehouse directions <ArrowUpRight size={15} /></a>
          </article>
          <article className="pt-areas-card">
            <MapPin size={24} />
            <h2>Nationwide Tissue Distribution</h2>
            <p>Request bulk tissue supply and custom packaging quotations for your business in these cities and other areas of Pakistan.</p>
            <ul className="pt-areas-cities">{nationwideCities.map(city => <li key={city}>{city}</li>)}</ul>
            <p>Delivery arrangements and charges are confirmed with each quotation. Our warehouse is located in Lahore.</p>
          </article>
        </div>
        <h2 className="pt-areas-heading">Products & Packaging Solutions</h2>
        <div className="pt-areas-products">{supplyCategories.map(item => <Link key={item.title} href={item.href} className="pt-areas-card"><h3>{item.title}</h3><p>{item.description}</p><span className="pt-areas-link">Explore <ArrowUpRight size={15} /></span></Link>)}</div>
        <div className="pt-areas-cta"><div><h2>Request a Wholesale Quote</h2><p>Tell us your city, product requirements and quantity.</p></div><Link href="/contact">Contact Our Team <ArrowUpRight size={17} /></Link></div>
      </section>
    </main>
  );
}
