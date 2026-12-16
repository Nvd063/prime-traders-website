"use client";

import Link from "next/link";
import { seoConfig } from "@/data/seo";
import { siteConfig } from "@/data/site";
import type { FormEvent } from "react";

import {
  ArrowUpRight,
  ChevronRight,
  MessageCircle,
  Phone,
  Package,
  Building2,
  Send,
  Mail,
  MapPin,
} from "lucide-react";

import "./contact-page.css";

const WHATSAPP_NUMBER = seoConfig.contact.whatsapp;
const PHONE_NUMBER = seoConfig.contact.displayPhone;

const inquiryTypes = [
  "Rose Petal Products",
  "TUX Products",
  "Custom Tissue Packaging",
  "Wholesale & Bulk Orders",
  "Business Partnership",
  "General Inquiry",
];

const businessTypes = [
  "Restaurant",
  "Hotel & Hospitality",
  "Café & Coffee Shop",
  "Corporate Office",
  "Healthcare Facility",
  "Retail & Commercial Business",
  "Other",
];

const whatsappUrl =
  `https://wa.me/${WHATSAPP_NUMBER}?text=` +
  encodeURIComponent(
    "Assalam-o-Alaikum Prime Traders,\n\n" +
    "I would like to inquire about your products and services."
  );

export default function ContactPage() {
  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const getValue = (key: string) =>
      String(formData.get(key) ?? "").trim();

    const message = [
      "Assalam-o-Alaikum Prime Traders,",
      "",
      "I would like to request a quotation.",
      "",
      `Name: ${getValue("name")}`,
      `Company: ${getValue("company") || "Not specified"}`,
      `Phone: ${getValue("phone")}`,
      `Email: ${getValue("email") || "Not specified"}`,
      `Business Type: ${getValue("businessType")}`,
      `Inquiry Type: ${getValue("inquiryType")}`,
      `Required Quantity: ${getValue("quantity") || "To be discussed"}`,
      "",
      "Requirements:",
      getValue("message"),
      "",
      "Please share pricing and further details.",
      "Thank you!",
    ].join("\n");

    const url =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(message);

    window.location.assign(url);
  }

  return (
    <main className="pt-contact-page">

      {/* ================= HERO ================= */}

      <section className="pt-contact-hero">
        <div className="pt-contact-container">

          <nav
            className="pt-contact-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <span aria-current="page">Contact Us</span>
          </nav>

          <span className="pt-contact-eyebrow">
            LET&apos;S START A CONVERSATION
          </span>

          <h1>
            Get in <em>Touch.</em>
          </h1>

          <p>
            Contact our wholesale tissue supply team in Township, Lahore
            for bulk orders and customized packaging across Pakistan.
          </p>

        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}

      <section className="pt-contact-section">
        <div className="pt-contact-container pt-contact-grid">

          {/* CONTACT INFORMATION */}

          <aside className="pt-contact-info">

            <span className="pt-contact-eyebrow">
              CONNECT WITH US
            </span>

            <h2>
              Let&apos;s Discuss
              <em> Your Requirements.</em>
            </h2>

            <p className="pt-contact-intro">
              Whether you need everyday tissue products,
              bulk supply or personalized packaging,
              we are here to help.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pt-contact-method"
            >
              <div className="pt-contact-icon">
                <MessageCircle size={24} strokeWidth={1.6} />
              </div>

              <div>
                <span>WhatsApp</span>
                <strong>{PHONE_NUMBER}</strong>
                <small>Start a conversation</small>
              </div>

              <ArrowUpRight
                className="pt-contact-arrow"
                size={18}
              />
            </a>

            <a
              href={`tel:${seoConfig.contact.phone}`}
              className="pt-contact-method"
            >
              <div className="pt-contact-icon">
                <Phone size={23} strokeWidth={1.6} />
              </div>

              <div>
                <span>Call Us</span>
                <strong>{PHONE_NUMBER}</strong>
                <small>Discuss your requirements</small>
              </div>

              <ArrowUpRight
                className="pt-contact-arrow"
                size={18}
              />
            </a>

            <a href={`mailto:${seoConfig.contact.email}`} className="pt-contact-method">
              <div className="pt-contact-icon"><Mail size={23} /></div>
              <div><span>Email Us</span><strong>{seoConfig.contact.email}</strong></div>
              <ArrowUpRight className="pt-contact-arrow" size={18} />
            </a>
            <a href={seoConfig.googleMaps.url} target="_blank" rel="noopener noreferrer" className="pt-contact-method">
              <div className="pt-contact-icon"><MapPin size={23} /></div>
              <div><span>Lahore Warehouse</span><strong>{siteConfig.contact.address}</strong><small>Get directions</small></div>
              <ArrowUpRight className="pt-contact-arrow" size={18} />
            </a>
            <div className="pt-contact-services">

              <div>
                <Package size={21} strokeWidth={1.5} />
                <span>Wholesale & Bulk Supply</span>
              </div>

              <div>
                <Building2 size={21} strokeWidth={1.5} />
                <span>Business & Custom Orders</span>
              </div>

            </div>

          </aside>

          {/* QUOTATION FORM */}

          <div className="pt-contact-form-card">

            <div className="pt-contact-form-heading">

              <span className="pt-contact-eyebrow">
                BUSINESS INQUIRIES
              </span>

              <h2>Request a Quote.</h2>

              <p>
                Share your requirements with our team.
              </p>

            </div>

            <form
              className="pt-contact-form"
              onSubmit={handleSubmit}
            >

              <div className="pt-contact-field">

                <label htmlFor="contact-name">
                  Full Name *
                </label>

                <input
                  id="contact-name"
                  name="name"
                  placeholder="Your full name"
                  autoComplete="name"
                  maxLength={100}
                  required
                />

              </div>

              <div className="pt-contact-field">

                <label htmlFor="contact-company">
                  Company Name
                </label>

                <input
                  id="contact-company"
                  name="company"
                  placeholder="Your business name"
                  autoComplete="organization"
                  maxLength={150}
                />

              </div>

              <div className="pt-contact-field">

                <label htmlFor="contact-phone">
                  Phone Number *
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="03XX XXXXXXX"
                  autoComplete="tel"
                  maxLength={25}
                  required
                />

              </div>

              <div className="pt-contact-field">

                <label htmlFor="contact-email">
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Your email address"
                  autoComplete="email"
                  maxLength={150}
                />

              </div>

              <div className="pt-contact-field">

                <label htmlFor="contact-business">
                  Business Type *
                </label>

                <select
                  id="contact-business"
                  name="businessType"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select business type
                  </option>

                  {businessTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>

              </div>

              <div className="pt-contact-field">

                <label htmlFor="contact-inquiry">
                  Inquiry Type *
                </label>

                <select
                  id="contact-inquiry"
                  name="inquiryType"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select inquiry type
                  </option>

                  {inquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>

              </div>

              <div className="pt-contact-field pt-contact-wide">

                <label htmlFor="contact-quantity">
                  Required Quantity
                </label>

                <input
                  id="contact-quantity"
                  name="quantity"
                  placeholder="e.g. 500 boxes, monthly bulk supply"
                  maxLength={150}
                />

              </div>

              <div className="pt-contact-field pt-contact-wide">

                <label htmlFor="contact-message">
                  Your Requirements *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={1500}
                  placeholder="Tell us about the products or custom packaging you require..."
                  required
                />

              </div>

              <div className="pt-contact-wide">

                <button
                  type="submit"
                  className="pt-contact-submit"
                >
                  <MessageCircle size={20} />

                  Send Inquiry via WhatsApp

                  <Send size={17} />
                </button>

                <p className="pt-contact-form-note">
                  Your details will open in WhatsApp
                  as a prepared message for you to send.
                </p>

              </div>

            </form>

          </div>

        </div>
      </section>

      <section className="pt-contact-map-section">
        <div className="pt-contact-container">
          <h2>Our Lahore Warehouse</h2>
          <p>Wholesale tissue supply from Township, Lahore. <Link href="/service-areas">Explore our nationwide service areas.</Link></p>
          <iframe title="Prime Traders warehouse location on Google Maps" src={seoConfig.googleMaps.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <a href={seoConfig.googleMaps.url} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight size={15} /></a>
        </div>
      </section>
    </main>
  );
}