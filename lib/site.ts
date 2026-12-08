/**
 * Verified company facts, taken from the current innocentresources.com
 * content and the source repository. Nothing here is a resource estimate,
 * production figure, financial result, approval or partnership.
 */
export type Jurisdiction = {
  country: string;
  commodities: string[];
  /** Three principal colours of the national flag, in display order. */
  flag: [string, string, string];
};

export const jurisdictions: Jurisdiction[] = [
  {
    country: "Namibia",
    commodities: ["Base metals", "Precious metals (gold)", "Rare earths"],
    flag: ["#003580", "#D21034", "#009543"],
  },
  {
    country: "South Africa",
    commodities: ["Chrome", "Platinum group metals"],
    flag: ["#E03C31", "#007749", "#001489"],
  },
  {
    country: "Botswana",
    commodities: ["Precious stones"],
    flag: ["#75AADB", "#000000", "#FFFFFF"],
  },
  {
    country: "Rwanda",
    commodities: ["Critical minerals", "3Ts"],
    flag: ["#00A1DE", "#FAD201", "#20603D"],
  },
  {
    country: "Malawi",
    commodities: ["Critical minerals", "Rare earth elements"],
    flag: ["#000000", "#CE1126", "#339E35"],
  },
];

/** Canonical origin for sitemap, robots and share links. */
export const siteUrl = (
  (process.env.NEXT_PUBLIC_SITE_URL || "https://www.innocentresources.com")
  // The apex domain redirects to www, so never advertise it.
  .replace("//innocentresources.com", "//www.innocentresources.com")
).replace(/[/]$/, "");

export const contact = {
  address: "101 Katherine Street, Sandton, South Africa",
  email: "Info@InnocentResources.com",
  hotline: "+27 79 919 0205",
  hotlineTel: "+27799190205",
  linkedin: "https://www.linkedin.com/company/innocent-resources-corporation/",
};

/** "South Africa" -> "south-africa"; links a country card to its shape on the map. */
export const slugOf = (name: string) => name.toLowerCase().replace(/\s+/g, "-");
