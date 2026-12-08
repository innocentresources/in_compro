import Image from "next/image";
import { contact } from "@/lib/site";

/**
 * A look at the company's LinkedIn page, drawn here rather than embedded:
 * LinkedIn cannot be framed, and its widgets would set tracking cookies.
 * Update the text here if the page's tagline changes.
 */
export default function LinkedInCard({ className = "" }: { className?: string }) {
  return (
    <a
      className={`li-card ${className}`}
      href={contact.linkedin}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Image src="/img/linkedin-banner.png" alt="" width={1128} height={191} className="li-banner" />
      <span className="li-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mark-black.svg" alt="" />
      </span>
      <span className="li-body">
        <span className="li-name">Innocent Resources Corporation</span>
        <span className="li-tag">Mining and mineral development across Africa.</span>
        <span className="li-meta">Mining · Johannesburg, Gauteng</span>
        <span className="li-cta">View on LinkedIn →</span>
      </span>
    </a>
  );
}
