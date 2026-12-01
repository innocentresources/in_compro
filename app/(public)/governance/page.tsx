import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Governance",
  description:
    "How Innocent Resources approaches governance, compliance, safety and stakeholder engagement.",
};

const principles = [
  "Disciplined capital allocation and project evaluation",
  "Emphasis on safety, compliance and risk management",
  "ESG principles built into operational decisions",
  "Long-term relationships with host communities and regulators",
];

const areas = [
  {
    title: "Compliance",
    text: "The company works to operate within applicable laws and permit conditions, and to conduct its business ethically.",
  },
  {
    title: "Safety",
    text: "The company aims to keep people safe on and around its sites. Safety concerns can be raised through the emergency and site safety hotline on the contact page.",
  },
  {
    title: "Engagement",
    text: "The company works with transparent stakeholder engagement at every stage, and aims to build long-term relationships with host communities and regulators.",
  },
];

export default function GovernancePage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow light">Governance</span>
          <h1 className="display">How the company works.</h1>
          <p className="lede">
            The company works under governance frameworks, safety standards and
            transparent stakeholder engagement at every stage.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split top">
          <div className="reveal">
            <span className="eyebrow">Principles</span>
            <h2 className="h2">What guides our decisions.</h2>
          </div>
          <ul className="list-clean reveal">
            {principles.map((p, i) => (
              <li key={p}>
                <span>0{i + 1}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="reveal">
            <span className="eyebrow">In practice</span>
            <h2 className="h2">Compliance, safety and engagement.</h2>
          </div>
          <div className="grid cols-3 reveal">
            {areas.map((a, i) => (
              <div className="cell" key={a.title}>
                <span className="num">0{i + 1}</span>
                <h3 className="h3">{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark on-dark">
        <div className="wrap split wide-left">
          <div className="reveal">
            <span className="eyebrow light">Questions</span>
            <h2 className="h2">Want to know more about how we work?</h2>
            <p className="lede">
              Write to the head office and we will point you to the right
              person.
            </p>
          </div>
          <div className="reveal">
            <Link href="/contact" className="btn">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
