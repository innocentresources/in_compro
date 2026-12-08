import Link from "next/link";
import type { Metadata } from "next";
import { commodities } from "@/lib/commodities";

export const metadata: Metadata = {
  title: "Commodities",
  description:
    "The commodity groups in the Innocent Resources portfolio: platinum group metals and chrome, gold, rare earths, tin, tantalum and tungsten, precious stones and base metals.",
};

export default function CommoditiesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow light">Commodities</span>
          <h1 className="display">What we focus on.</h1>
          <p className="lede">
            Background on the commodity groups in the company&apos;s portfolio
            across Africa.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="commodity-list reveal">
            {commodities.map((c) => (
              <Link href={`/commodities/${c.slug}`} key={c.slug} className="commodity-row">
                <h2>{c.name}</h2>
                <p>{c.summary}</p>
                <span className="where">{c.countries.join(" · ")}</span>
                <span className="go" aria-hidden>
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
