import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import LinkedInCard from "@/components/LinkedInCard";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact details and enquiry form for Innocent Resources.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow light">Contact</span>
          <h1 className="display">Get in touch.</h1>
          <p className="lede">
            For general enquiries, partnerships or operational matters, write
            to the head office or use the form below.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid">
          <div className="reveal">
            <span className="eyebrow">Head office</span>
            <dl className="contact-list">
              <div>
                <dt>Address</dt>
                <dd>{contact.address}</dd>
              </div>
              <div>
                <dt>General enquiries</dt>
                <dd>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </dd>
              </div>
              <div>
                <dt>Emergency &amp; site safety hotline</dt>
                <dd>
                  <a href={`tel:${contact.hotlineTel}`}>{contact.hotline}</a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Innocent Resources Corporation
                  </a>
                </dd>
              </div>
            </dl>
            <LinkedInCard />
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
