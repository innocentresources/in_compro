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
            <div className="chips" style={{ marginTop: 0 }}>
              {j.commodities.map((c) => (
                <span className="chip" key={c}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
