import logoShare from "@/assets/tweya-logo-for-dark-backgrounds.png.asset.json";
import { siteSettings } from "@/data/site";

export const logoShareUrl = `https://tweyaconsultingengineers.lovable.app${logoShare.url}`;

type SeoInput = { title: string; description: string; path: string };

export function professionalService(company = siteSettings.company) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${company.url}/#professional-service`,
    name: company.name,
    url: company.url,
    logo: logoShareUrl,
    image: logoShareUrl,
    address: { "@type": "PostalAddress", ...company.address },
    telephone: company.phone,
    email: company.email,
    foundingDate: String(company.founded),
    areaServed: company.areaServed,
    sameAs: [company.linkedin, company.facebook].filter(Boolean),
  };
}

export function seo({ title, description, path }: SeoInput) {
  const url = new URL(path, siteSettings.company.url).href;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: siteSettings.company.name },
      { property: "og:url", content: url },
      { property: "og:image", content: logoShareUrl },
      { property: "og:image:width", content: "1518" },
      { property: "og:image:height", content: "987" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:alt", content: siteSettings.company.name + " logo" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: logoShareUrl },
      { name: "twitter:image:alt", content: siteSettings.company.name + " logo" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
