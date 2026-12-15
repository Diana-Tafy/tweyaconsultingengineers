import { describe, expect, it } from "vitest";
import { projects, services } from "@/data/site";
import { filterProjects } from "@/lib/projects";

describe("Project gallery filters", () => {
  it("shows all eight projects when All is selected", () => {
    expect(filterProjects("All")).toHaveLength(8);
  });

  it("puts the two client-supplied DAT JV projects first", () => {
    expect(projects[0]?.title).toBe("Oute River Bridge, DR3703, Kunene Region");
    expect(projects[1]?.title).toBe(
      "Road Construction: Iipanda yaAmiti Settlement to Andreas Amushila Primary School, Omusati Region",
    );
    expect(projects.slice(0, 2).every((project) => project.datJv && !project.isDemo)).toBe(true);
  });

  it("shows both DAT JV projects and the two civil demos under Civil", () => {
    const result = filterProjects("civil");
    expect(result).toHaveLength(4);
    expect(result.every((project) => project.categories.includes("civil"))).toBe(true);
  });

  it.each(services.map((service) => ({ category: service.id })))(
    "returns only $category projects",
    ({ category }) => {
      const result = filterProjects(category);
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((project) => project.categories.includes(category))).toBe(true);
      expect(result).toEqual(projects.filter((project) => project.categories.includes(category)));
    },
  );
});
