import { africaCountries, africaViewBox } from "@/lib/africaMap";
import { jurisdictions } from "@/lib/site";

/** Country-level map of Africa with the company's jurisdictions shaded. No locations or pins. */
export default function AfricaMap({ className = "" }: { className?: string }) {
  const active = new Set(jurisdictions.map((j) => j.country));
  const names = jurisdictions.map((j) => j.country).join(", ");

  return (
    <figure className={`africa-map ${className}`}>
      <svg
        viewBox={africaViewBox}
        role="img"
        aria-label={`Map of Africa with ${names} highlighted`}
      >
        {africaCountries.map((c) => (
          <path
            key={c.name}
            d={c.d}
            className={active.has(c.name) ? "am-on" : "am-off"}
          />
        ))}
      </svg>
      <figcaption>Jurisdictions highlighted</figcaption>
    </figure>
  );
}
