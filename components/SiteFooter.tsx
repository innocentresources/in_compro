import Image from "next/image";
import Link from "next/link";
import { contact } from "@/lib/site";
import LinkedInCard from "@/components/LinkedInCard";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Image
              src="/logo-white.svg"
              alt="Innocent Resources"
              width={260}
              height={167}
              className="footer-logo"
            />
            <p style={{ maxWidth: "40ch" }}>
              Mining and mineral development across Africa.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/company">Company</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/commodities">Commodities</Link></li>
              <li><Link href="/sustainability">Sustainability</Link></li>
              <li><Link href="/governance">Governance</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/insights">Insights</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4>Head office</h4>
            <ul>
              <li>101 Katherine Street, Sandton, South Africa</li>
              <li>
                <a href="mailto:Info@InnocentResources.com">
                  Info@InnocentResources.com
                </a>
              </li>
              <li>
                Site safety hotline:{" "}
                <a href="tel:+27799190205">+27 79 919 0205</a>
              </li>
              <li>
                <a href="/company-profile.pdf" target="_blank" rel="noopener">
                  Company profile (PDF)
                </a>
              </li>
              <li className="li-pop">
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                {/* Preview on hover or keyboard focus; hidden on touch screens */}
                <div className="li-pop-box">
                  <LinkedInCard />
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-base">
          <span>
            © {new Date().getFullYear()} Innocent Resources Corporation Limited.
            All rights reserved.
          </span>
          <span className="footer-legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
