import { SITE_URL } from "./shoreday";

// Only add sameAs when Cam supplies personal profiles for publication.
export const GUIDE_AUTHOR = {
  "@type": "Person",
  "@id": SITE_URL + "/author/cam#person",
  name: "Cam",
  url: SITE_URL + "/author/cam",
  jobTitle: "Founder",
  worksFor: { "@type": "Organization", name: "ShoreDay", "@id": SITE_URL + "/#organization" },
};
