export const SITE_URL = "https://kimhorp.github.io"
export const SITE_NAME = "Phoeurn Kimhor Portfolio"
export const SITE_TITLE = "Phoeurn Kimhor | Data Scientist & AI Engineer"
export const SITE_DESCRIPTION =
  "Portfolio of Phoeurn Kimhor, a data scientist and AI engineer in Phnom Penh building machine learning models, pipelines, and tools for Khmer data."

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Phoeurn Kimhor",
  jobTitle: "Data Scientist & AI Engineer",
  description:
    "Data scientist and AI engineer in Phnom Penh building machine learning models, analytics pipelines, and tools for Khmer data.",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-cover.png`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Institute of Technology of Cambodia",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Phnom Penh",
    addressCountry: "KH",
  },
  knowsAbout: [
    "Data Science",
    "Machine Learning",
    "Natural Language Processing",
    "Statistical Modeling",
    "Khmer language technology",
  ],
  sameAs: [
    "https://github.com/kimhorP",
    "https://www.linkedin.com/in/kimhor-phoeurn",
  ],
}
