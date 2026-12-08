import { africaCountries, africaViewBox } from "@/lib/africaMap";
import { jurisdictions, slugOf } from "@/lib/site";

/** Label position (map units), the point on the country its leader line meets, and which side it sits. */
const labels: Record<string, { x: number; y: number; to: [number, number]; left?: boolean }> = {
  Rwanda: { x: 545, y: 300, to: [383, 320] },
  Malawi: { x: 545, y: 385, to: [417, 398] },
  Botswana: { x: 575, y: 466, to: [350, 482] },
  Namibia: { x: 180, y: 478, to: [268, 486], left: true },
  "South Africa": { x: 180, y: 566, to: [318, 551], left: true },
};

/** Country-level map of Africa with the company's jurisdictions shaded and named. No locations or pins. */
export default function AfricaMap({ className = "" }: { className?: string }) {
  const active = new Set(jurisdictions.map((j) => j.country));
  const names = jurisdictions.map((j) => j.country).join(", ");
  // Wider than the continent, so the right-hand labels have room.
  const viewBox = africaViewBox.replace(" 560 ", " 690 ");

  return (
    <figure className={`africa-map ${className}`}>
      <svg viewBox={viewBox} role="img" aria-label={`Map of Africa with ${names} highlighted`}>
        {africaCountries.map((c) => (
          <path
            key={c.name}
            d={c.d}
            className={active.has(c.name) ? "am-on" : "am-off"}
            data-c={active.has(c.name) ? slugOf(c.name) : undefined}
          />
        ))}
        {jurisdictions.map(({ country }) => {
          const l = labels[country];
          if (!l) return null;
          return (
            <g key={country} className="am-label" data-c={slugOf(country)}>
              <line x1={l.x + (l.left ? 8 : -8)} y1={l.y - 6} x2={l.to[0]} y2={l.to[1]} />
              <circle cx={l.to[0]} cy={l.to[1]} r="3" />
              <text x={l.x} y={l.y} textAnchor={l.left ? "end" : "start"}>
                {country}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
