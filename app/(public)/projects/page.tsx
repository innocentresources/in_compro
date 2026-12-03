import Link from "next/link";
import type { Metadata } from "next";
import JurisdictionGrid from "@/components/JurisdictionGrid";
import AfricaMap from "@/components/AfricaMap";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The company's portfolio by jurisdiction and commodity focus.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero photo-hero hero-projects">
        <div className="wrap">
          <span className="eyebrow light">Projects</span>
          <h1 className="display">Portfolio across five jurisdictions.</h1>
          <p className="lede">
            An overview of where the company is active and what it is
            targeting.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split">
            <div className="reveal">
              <span className="eyebrow">Portfolio</span>
              <h2 className="h2">By jurisdiction.</h2>
            </div>
            <AfricaMap className="reveal" />
          </div>

          <JurisdictionGrid />

          <p className="disclosure-line">
            This website does not publish resource estimates, exploration results, production or revenue figures.
          </p>
        </div>
      </section>

      <section className="section dark on-dark">
        <div className="wrap split wide-left">
          <div className="reveal">
            <span className="eyebrow light">Enquiries</span>
            <h2 className="h2">
              Interested in a project or partnership discussion?
            </h2>
          </div>
          <div className="reveal">
            <Link href="/contact" className="btn">
              Contact the team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
