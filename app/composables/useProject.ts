import { projects, type EntryProject } from '~/settings/projects';

export function useProject(slug: string): EntryProject | undefined {
  return projects.find((p) => p.slug === slug);
}
