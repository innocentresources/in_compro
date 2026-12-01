import type { Metadata } from "next";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply when you use the Innocent Resources website.",
};

export default function TermsPage() {
  return (
    <section className="section">
      <div className="wrap">
        <article className="article legal">
          <span className="eyebrow">Legal</span>
          <h1>Terms of use</h1>
          <p className="updated">Last updated 1 December 2026</p>

          <h2>About this website</h2>
          <p>
            This website is provided by Innocent Resources Corporation Limited
            to share general information about the company. By using it you
            agree to these terms.
          </p>

          <h2>No offer or advice</h2>
          <p>
            Nothing on this website is an offer or invitation to buy or sell
            any security or interest, or investment, financial, legal or
            technical advice. Please take your own advice before relying on any
            information here.
          </p>

          <h2>Accuracy</h2>
          <p>
            We aim to keep the information on this website accurate and up to
            date, but we provide it as is, without warranty. Descriptions of
            plans, targets or intentions are statements of aims, not confirmed
            results.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The text, logo and design of this website belong to Innocent
            Resources or its licensors. Please do not copy or reuse them
            without our written permission. Some photographs are used under
            licence from third parties.
          </p>

          <h2>Liability</h2>
          <p>
            To the extent the law allows, Innocent Resources is not liable for
            any loss arising from your use of, or reliance on, this website.
          </p>

          <h2>Changes and contact</h2>
          <p>
            We may update these terms from time to time; the date above shows
            the latest version. Questions can be sent to{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
        </article>
      </div>
    </section>
  );
}
