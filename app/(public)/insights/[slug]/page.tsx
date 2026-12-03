import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getInsightBySlug, labelFor } from "@/lib/getInsights";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const insight = await getInsightBySlug(slug);
  if (!insight) return { title: "Insight not found" };
  const { title, excerpt: description } = insight;
  const images = [insight.image || "/img/og.jpg"];
  return {
    title,
    description,
    openGraph: {
      type: "article",
      siteName: "Innocent Resources",
      title,
      description,
      publishedTime: insight.date.toISOString(),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function InsightPage({ params }: { params: Params }) {
  const { slug } = await params;
  const insight = await getInsightBySlug(slug);
  if (!insight) notFound();

  const publisher = {
    "@type": "Organization",
    name: "Innocent Resources Corporation Limited",
    url: siteUrl,
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.excerpt,
    datePublished: insight.date.toISOString(),
    image: new URL(insight.image || "/img/og.jpg", siteUrl).toString(),
    mainEntityOfPage: `${siteUrl}/insights/${insight.slug}`,
    author: publisher,
    publisher,
  };

  return (
    <section className="section">
      <div className="wrap">
        <script
          type="application/ld+json"
          // Escape "<" so post text cannot close the script tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\u003c"),
          }}
        />
        <article className="article">
          <Link href="/insights" className="link-arrow">
            <span aria-hidden>←</span> All insights
          </Link>
          <div style={{ marginTop: 40 }}>
            <span className="eyebrow">{labelFor(insight.category)}</span>
          </div>
          <h1>{insight.title}</h1>
          <p style={{ marginTop: 16, color: "var(--muted)" }}>
            <time dateTime={insight.date.toISOString()}>
              {new Intl.DateTimeFormat("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              }).format(insight.date)}
            </time>
          </p>
          <p className="lede">{insight.excerpt}</p>
          {insight.image && (
            <figure className="article-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={insight.image} alt={insight.title} />
            </figure>
          )}
          <div className="body">{insight.content}</div>
        </article>
      </div>
    </section>
  );
}
