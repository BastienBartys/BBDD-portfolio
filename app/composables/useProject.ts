import { getProject, type EntryProject } from "~/settings/projects";

export function useProject(slug: string): EntryProject | undefined {
  return getProject(slug);
}
