import { jurisdictions } from "@/lib/site";

/** One card per jurisdiction, topped with a three-colour band from its national flag. */
export default function JurisdictionGrid() {
  return (
    <div className="juris-grid reveal">
      {jurisdictions.map((j) => (
        <article className="juris" key={j.country}>
          <div className="flag-band" aria-hidden>
            {j.flag.map((c) => (
              <span key={c} style={{ background: c }} />
            ))}
          </div>
          <div className="juris-head">
            <div className="country">{j.country}</div>
          </div>
          <div className="juris-body">
            <ul className="minerals">
              {j.commodities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
