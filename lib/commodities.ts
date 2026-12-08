/**
 * General background on the commodity groups in the portfolio.
 * Textbook facts only: no project detail, resources, results or forecasts.
 */
export type Commodity = {
  slug: string;
  name: string;
  summary: string;
  about: string[];
  uses: string[];
  countries: string[];
  /** Slug of a related Insights post, shown only if it is published. */
  related?: string;
  /** Slug of a neighbouring commodity page. */
  seeAlso?: string;
};

export const commodities: Commodity[] = [
  {
    slug: "platinum-group-metals-and-chrome",
    name: "Platinum group metals and chrome",
    summary: "Catalyst and industrial metals, and the key ingredient in stainless steel.",
    about: [
      "The platinum group metals are six chemically similar metals: platinum, palladium, rhodium, ruthenium, iridium and osmium. They resist heat and corrosion and are valued as catalysts.",
      "Chrome is produced from chromite ore. Most of it goes into stainless steel, usually by way of ferrochrome. South Africa's Bushveld Complex is one of the world's most important sources of both platinum group metals and chromite.",
    ],
    uses: [
      "Vehicle exhaust catalysts",
      "Chemical, glass and electronics industries",
      "Hydrogen electrolysers and fuel cells",
      "Jewellery and investment",
      "Stainless and alloy steels",
    ],
    countries: ["South Africa"],
    related: "platinum-outlook-a-2026-surplus-then-back-to-deficit-in-2027",
  },
  {
    slug: "gold",
    name: "Precious metals: gold",
    summary: "A precious metal held as a store of value and used in jewellery and electronics.",
    about: [
      "Gold is a dense, soft precious metal that does not tarnish or corrode and conducts electricity well.",
      "It is found mainly as native metal and in sulphide minerals, in hard-rock deposits such as quartz veins, and in river gravels known as placer or alluvial deposits.",
    ],
    uses: [
      "Jewellery",
      "Bars, coins and other investment",
      "Central bank reserves",
      "Electronic contacts and connectors",
      "Dental and medical uses",
    ],
    countries: ["Namibia"],
    seeAlso: "platinum-group-metals-and-chrome",
  },
  {
    slug: "rare-earth-elements",
    name: "Rare earth elements",
    summary: "Seventeen elements behind high-strength magnets and many technologies.",
    about: [
      "The rare earths are 17 metallic elements: the 15 lanthanides, together with scandium and yttrium.",
      "Despite the name, most are not especially scarce in the Earth's crust. They are, however, seldom concentrated enough to mine, and separating one from another is difficult.",
    ],
    uses: [
      "Permanent magnets for electric motors",
      "Wind turbine generators",
      "Refining and vehicle catalysts",
      "Glass polishing and optics",
      "Electronics and displays",
    ],
    countries: ["Malawi", "Namibia"],
  },
  {
    slug: "tin-tantalum-tungsten",
    name: "3Ts: tin, tantalum and tungsten",
    summary: "Three metals essential to electronics and hard-wearing tools.",
    about: [
      "The 3Ts are tin, tantalum and tungsten, recovered mainly from the minerals cassiterite, coltan, wolframite and scheelite.",
      "Responsible sourcing matters for all three. Buyers expect traceability, guided by the OECD Due Diligence Guidance and, in Europe, the EU Conflict Minerals Regulation.",
    ],
    uses: [
      "Solder for electronics (tin)",
      "Capacitors in electronic devices (tantalum)",
      "Cutting and drilling tools (tungsten)",
      "Coatings and high-temperature alloys",
    ],
    countries: ["Rwanda"],
  },
  {
    slug: "precious-stones",
    name: "Precious stones",
    summary: "Diamonds and coloured gemstones for jewellery and industry.",
    about: [
      "Precious stones include diamonds and coloured gemstones such as emerald, ruby and sapphire.",
      "Natural diamonds form deep in the Earth's mantle and reach the surface mainly in kimberlite pipes; they are also recovered from river and coastal gravels. Rough diamonds are traded under the Kimberley Process Certification Scheme.",
    ],
    uses: [
      "Jewellery",
      "Cutting, grinding and drilling (industrial diamonds)",
    ],
    countries: ["Botswana"],
    related: "diamonds-and-silver-two-precious-markets-in-two-different-cycles",
  },
  {
    slug: "base-metals",
    name: "Base metals",
    summary: "Copper, zinc, lead and nickel, the working metals of infrastructure.",
    about: [
      "Base metals are the widely used industrial metals, chiefly copper, zinc, lead and nickel, as distinct from precious metals.",
      "Demand is closely tied to construction, power networks, transport and manufacturing.",
    ],
    uses: [
      "Electrical wiring and power grids (copper)",
      "Galvanising steel (zinc)",
      "Batteries (lead and nickel)",
      "Stainless steel (nickel)",
    ],
    countries: ["Namibia"],
    related: "copper-in-2026-slower-mine-growth-softer-demand-and-a-market-in-transition",
  },
];
