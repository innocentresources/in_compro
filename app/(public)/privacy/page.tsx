import type { Metadata } from "next";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "What personal information this website collects and how it is used.",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="wrap">
        <article className="article legal">
          <span className="eyebrow">Legal</span>
          <h1>Privacy notice</h1>
          <p>
            Innocent Resources Corporation Limited operates this website. If you
            use the contact form, we receive your name, email address, chosen
            topic and message, and use them only to deal with your enquiry. The
            form is delivered to our email by Web3Forms.
          </p>
          <p>
            We count visits with Vercel Web Analytics, which does not use
            cookies. Our hosting provider, Vercel, also processes technical data
            such as IP addresses to deliver and secure the site.
          </p>
          <p>
            To see, correct or delete your information, email{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
        </article>
      </div>
    </section>
  );
}
