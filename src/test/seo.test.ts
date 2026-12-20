import { describe, expect, it } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { companyContact, contact, siteSettings } from "@/data/site";
import { professionalService, seo, logoShareUrl } from "@/lib/seo";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { routeTree } from "@/routeTree.gen";

describe("Shared company settings", () => {
  it("publishes the approved business facts without invented claims", () => {
    expect(contact.address).toBe("Erf 4425, Diaz Street, Suiderhof, Windhoek, 9000, Namibia");
    expect(contact.phone).toBe("+264 61 236 889");
    expect(contact.email).toBe("admin@tweyace.com");
    const schema = professionalService();
    expect(schema["@type"]).toBe("ProfessionalService");
    expect(schema.name).toBe("Tweya Consulting Engineers");
    expect(schema.foundingDate).toBe("2015");
    expect(schema.areaServed).toBe("Namibia");
    expect(schema.telephone).toBe(contact.phone);
    expect(schema.email).toBe(contact.email);
    expect(schema.sameAs).toEqual([contact.linkedin, contact.facebook]);
    expect(schema).not.toHaveProperty("aggregateRating");
    expect(schema).not.toHaveProperty("award");
  });
  it("uses updated settings for both display details and structured data", () => {
    const changed = {
      ...siteSettings.company,
      phone: "+264 61 111 222",
      email: "office@example.com",
      address: { ...siteSettings.company.address, streetAddress: "10 Test Street" },
    };
    const displayed = companyContact(changed);
    const schema = professionalService(changed);
    expect(displayed.address).toBe("10 Test Street, Windhoek, 9000, Namibia");
    expect(schema.address.streetAddress).toBe("10 Test Street");
    expect(schema.telephone).toBe(displayed.phone);
    expect(schema.email).toBe(displayed.email);
    expect(displayed.phoneHref).toBe("tel:+26461111222");
  });
});

describe("Search metadata and sitemap", () => {
  it.each(["/", "/about", "/services", "/projects", "/news", "/careers", "/contact"])(
    "self-references %s at tweyace.com",
    (path) => {
      const result = seo({ title: "Page title", description: "Page description", path });
      const url = `https://tweyace.com${path}`;
      expect(result.links).toEqual([{ rel: "canonical", href: url }]);
      expect(result.meta).toContainEqual({ property: "og:url", content: url });
      expect(result.meta).toContainEqual({ property: "og:image", content: logoShareUrl });
    },
  );
  it("includes all seven public pages, excludes the sitemap endpoint and omits unsupported dates", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = sitemapStaticPaths(router);
    expect(paths).toEqual([
      "/",
      "/about",
      "/careers",
      "/contact",
      "/news",
      "/projects",
      "/services",
    ]);
    const xml = sitemapXML(
      "https://tweyace.com",
      paths.map((path) => ({ path })),
    );
    expect(xml).toContain("<loc>https://tweyace.com/contact</loc>");
    expect(xml).not.toContain("<lastmod>");
    expect(xml).not.toContain("/sitemap.xml</loc>");
  });
});
