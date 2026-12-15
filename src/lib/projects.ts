import { projects, type ProjectCategory } from "@/data/site";

export type ProjectFilter = "All" | ProjectCategory;

export function filterProjects(filter: ProjectFilter) {
  return filter === "All"
    ? projects
    : projects.filter((project) => project.categories.includes(filter));
}
