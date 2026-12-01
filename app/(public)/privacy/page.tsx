import type { Metadata } from "next";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What personal information this website collects, how it is used, and how to contact us about it.",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="wrap">
        <article className="article legal">
          <span className="eyebrow">Legal</span>
          <h1>Privacy policy</h1>
          <p className="updated">Last updated 1 December 2026</p>

          <h2>Who we are</h2>
          <p>
            This website is operated by Innocent Resources Corporation Limited
            (&ldquo;Innocent Resources&rdquo;, &ldquo;we&rdquo;,
            &ldquo;us&rdquo;). Our head office is at {contact.address}. You can
            reach us at{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>
              <strong>Contact form.</strong> If you write to us through the
              contact form, we receive your name, email address and the message
              you choose to send.
            </li>
            <li>
              <strong>Technical data.</strong> Our hosting provider may process
              technical information such as IP address, browser type and the
              pages requested, in order to deliver and secure the website.
            </li>
          </ul>
          <p>
            We do not run analytics, advertising or tracking tools on this
            website, and its public pages do not set cookies.
          </p>

          <h2>How we use it</h2>
          <p>
            We use the information you send us to read and respond to your
            enquiry and to keep a record of it. We do not use it for any other
            purpose without asking you first.
          </p>

          <h2>Who handles it</h2>
          <p>
            Messages sent through the contact form are delivered to our email
            by a third-party form service (Web3Forms). Your message is then
            held in our email account. Our hosting provider processes the
            technical data described above.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiries for as long as we need them to respond and for
            reasonable record-keeping.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us to tell you what personal information we hold about
            you, to correct it, or to delete it, by emailing{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>. We aim to
            handle personal information in line with the data protection laws
            that apply to us.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The date at the top
            shows when it was last changed.
          </p>
        </article>
      </div>
    </section>
  );
}
