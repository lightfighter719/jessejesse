import { CERTIFICATIONS, FEATURED_BOOK, PROFILE } from "@/data/profile";

export const SITE_URL = "https://jessejesse.com";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

export function buildStructuredDataGraph() {
  const comptia = CERTIFICATIONS[0];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "JesseJesse.com",
        alternateName: ["Jesse Roper", "JRS Developments"],
        description:
          "Personal website, engineering portfolio, and interactive edge micro-lab of Jesse Roper — IT & Networking Engineer and Full-Stack Web Developer in Colorado.",
        inLanguage: "en-US",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: "Jesse Roper — IT & Networking Engineer · Full-Stack Developer",
        description:
          "Official profile and developer hub of Jesse Roper (@Lightfighter719), IT & Networking Engineer, military veteran, CompTIA Tech+ certified builder, and founder of JRS Developments.",
        inLanguage: "en-US",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        mainEntity: {
          "@id": `${SITE_URL}/#person`,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.name,
        alternateName: ["Lightfighter719", "@Lightfighter719", "JRS Developments"],
        url: `${SITE_URL}/`,
        image: OG_IMAGE_URL,
        jobTitle: "IT & Networking Engineer and Full-Stack Web Developer",
        description: PROFILE.bioShort,
        homeLocation: {
          "@type": "Place",
          name: "Colorado Springs, Colorado, US",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Colorado Technical University",
        },
        worksFor: {
          "@id": `${SITE_URL}/#organization`,
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: comptia.name,
          credentialCategory: "certification",
          url: comptia.verifyUrl,
          image: comptia.imageUrl,
          description: comptia.summary,
          recognizedBy: {
            "@type": "Organization",
            name: comptia.issuer,
          },
        },
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Cloudflare Workers",
          "Cloudflare Workers KV",
          "Cloudflare DNS",
          "TCP/IP Networking",
          "IPv4 Subnetting and CIDR",
          "IT Infrastructure",
        ],
        sameAs: [
          PROFILE.socials.x.url,
          PROFILE.socials.linkedin.url,
          PROFILE.socials.github.url,
          PROFILE.socials.hub.url,
        ],
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: PROFILE.brand,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: `${SITE_URL}/icon512.png`,
          contentUrl: `${SITE_URL}/bimi-logo.svg`,
          width: 512,
          height: 512,
          caption: "JesseJesse.com Logo",
        },
        founder: {
          "@id": `${SITE_URL}/#person`,
        },
        sameAs: [PROFILE.socials.linkedin.url, "https://bimi-svg.netlify.app"],
      },
      {
        "@type": "Book",
        "@id": `${SITE_URL}/#book`,
        name: FEATURED_BOOK.title,
        author: {
          "@id": `${SITE_URL}/#person`,
        },
        bookFormat: "https://schema.org/EBook",
        inLanguage: "en-US",
        description: FEATURED_BOOK.description,
        image: FEATURED_BOOK.coverUrl,
        url: FEATURED_BOOK.checkoutUrl,
        offers: {
          "@type": "Offer",
          price: "19.99",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: FEATURED_BOOK.checkoutUrl,
          seller: {
            "@id": `${SITE_URL}/#person`,
          },
        },
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_URL}/#quick-lab`,
        name: "JesseJesse.com Interactive Micro-Lab",
        url: `${SITE_URL}/#lab`,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        description:
          "Browser-based networking and developer utilities including an IPv4 CIDR subnet calculator, Cloudflare Edge IP JSON probe, UTF-8 Base64 codec, and edge GitHub repository search.",
        author: {
          "@id": `${SITE_URL}/#person`,
        },
      },
    ],
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
