import { describe, expect, it } from "vitest";
import { projects, services } from "@/data/site";
import { filterProjects } from "@/lib/projects";

describe("Project gallery filters", () => {
  it("shows all six demo projects when All is selected", () => {
    expect(filterProjects("All")).toHaveLength(6);
  });

  it("shows only the two civil demo projects when Civil is selected", () => {
    const result = filterProjects("civil");
    expect(result).toHaveLength(2);
    expect(result.every((project) => project.category === "civil")).toBe(true);
  });

  it.each(services.map((service) => ({ category: service.id })))(
    "returns only $category projects",
    ({ category }) => {
      const result = filterProjects(category);
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((project) => project.category === category)).toBe(true);
      expect(result).toEqual(projects.filter((project) => project.category === category));
    },
  );
});
