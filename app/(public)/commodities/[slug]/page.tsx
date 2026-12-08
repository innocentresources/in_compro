import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JurisdictionGrid from "@/components/JurisdictionGrid";
import { commodities } from "@/lib/commodities";
import { getInsightBySlug } from "@/lib/getInsights";

export const revalidate = 300;

type Params = Promise<{ slug: string }>;

const find = (slug: string) => commodities.find((c) => c.slug === slug);

export function generateStaticParams() {
  return commodities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return { title: "Commodity not found" };
  return { title: c.name, description: c.summary };
}

export default async function CommodityPage({ params }: { params: Params }) {
  const c = find((await params).slug);
  if (!c) notFound();
  const post = c.related ? await getInsightBySlug(c.related) : null;
  const other = c.seeAlso ? find(c.seeAlso) : null;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow light">Commodities</span>
          <h1 className="display">{c.name}.</h1>
          <p className="lede">{c.summary}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split top">
          <div className="reveal">
            <span className="eyebrow">Overview</span>
            <h2 className="h2">What it is.</h2>
            <div className="prose">
              {c.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="reveal">
            <span className="eyebrow">Main uses</span>
            <ul className="dash-list uses">
              {c.uses.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
            {other && (
              <Link href={`/commodities/${other.slug}`} className="link-arrow">
                See also: {other.name} <span aria-hidden>→</span>
              </Link>
            )}
            {post && (
              <Link href={`/insights/${post.slug}`} className="link-arrow">
                Related reading <span aria-hidden>→</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="reveal">
            <span className="eyebrow">In the portfolio</span>
            <h2 className="h2">Where it is a focus.</h2>
          </div>
          <JurisdictionGrid only={c.countries} />
          <div style={{ marginTop: 32 }}>
            <Link href="/commodities" className="link-arrow">
              All commodities <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
