import { getCollection, type CollectionEntry } from 'astro:content';
import { SHOW_DRAFTS } from '../data/site';

export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'writing'>;

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('writing', ({ data }) => SHOW_DRAFTS || !data.draft);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const projectPath = (id: string) => `/projects/${id}/`;
export const postPath = (id: string) => `/writing/${id}/`;

/** "/" -> "index", "/projects/x/" -> "projects/x" */
export const ogSlug = (path: string) => path.replace(/^\/|\/$/g, '') || 'index';
export const ogPath = (path: string) => `/og/${ogSlug(path)}.png`;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
