import { jurisdictions, slugOf } from "@/lib/site";

/** One card per jurisdiction, topped with a three-colour band from its national flag. */
export default function JurisdictionGrid({ only }: { only?: string[] }) {
  const shown = only ? jurisdictions.filter((j) => only.includes(j.country)) : jurisdictions;
  return (
    <div className={`juris-grid reveal${only ? " juris-some" : ""}`}>
      {shown.map((j) => (
        <article className="juris" key={j.country} data-c={slugOf(j.country)}>
          <div className="flag-band" aria-hidden>
            {j.flag.map((c) => (
              <span key={c} style={{ background: c }} />
            ))}
          </div>
          <div className="juris-head">
            <div className="country">{j.country}</div>
          </div>
          <div className="juris-body">
            <ul className="dash-list">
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
