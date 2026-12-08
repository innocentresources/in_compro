import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Message sent",
  description: "Your message has been sent to Innocent Resources.",
  // Only reached after sending the contact form; keep it out of search results.
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow light">Contact</span>
          <h1 className="display">Thank you.</h1>
          <p className="lede">
            Your message has been sent to the head office.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: 28 }}>
            <Link href="/" className="link-arrow">
              Back to home <span aria-hidden>→</span>
            </Link>
            <Link href="/insights" className="link-arrow">
              Latest insights <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
