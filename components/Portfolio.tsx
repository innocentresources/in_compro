import AfricaMap from "@/components/AfricaMap";
import JurisdictionGrid from "@/components/JurisdictionGrid";

/** Heading and country cards beside the map. Pointing at a card highlights its country (CSS only). */
export default function Portfolio({
  children,
  after,
}: {
  children: React.ReactNode;
  after?: React.ReactNode;
}) {
  return (
    <div className="portfolio">
      <div>
        {children}
        <JurisdictionGrid />
        {after}
      </div>
      <AfricaMap className="reveal" />
    </div>
  );
}
