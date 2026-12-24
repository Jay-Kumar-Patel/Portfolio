import { getCollection } from 'astro:content';

const newestFirst = <T extends { data: { date: Date } }>(entries: T[]) =>
  entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

// Entries marked `draft: true` are left out.
export const getProjects = async () =>
  (await getCollection('projects', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);
export const getBlogs = async () => newestFirst(await getCollection('blogs', ({ data }) => !data.draft));
export const getResearch = async () => newestFirst(await getCollection('research', ({ data }) => !data.draft));
