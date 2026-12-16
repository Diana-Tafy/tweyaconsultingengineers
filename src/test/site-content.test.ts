import { describe, expect, it } from "vitest";
import { companyStats, projects, siteSettings } from "@/data/site";

describe("Approved site content", () => {
  it("shows only the three approved statistics", () => {
    const visibleStats = companyStats.filter((stat) => stat.isVisible);

    expect(visibleStats.map((stat) => ({ label: stat.label, value: stat.value }))).toEqual([
      { label: "Established", value: 2015 },
      { label: "Regions Served", value: 3 },
      { label: "Joint Venture Projects", value: 2 },
    ]);
    expect(visibleStats[1]?.detail).toBe("Khomas · Kunene · Omusati");
  });

  it("hides unapproved testimonials and logos while retaining demo mode", () => {
    expect(siteSettings.showTestimonials).toBe(false);
    expect(siteSettings.showClientPartnerLogos).toBe(false);
    expect(siteSettings.demoMode).toBe(true);
  });

  it("marks both real project photographs as illustrative", () => {
    const realProjects = projects.filter((project) => !project.isDemo);

    expect(realProjects).toHaveLength(2);
    expect(realProjects.every((project) => project.imageIsIllustrative)).toBe(true);
  });
});
