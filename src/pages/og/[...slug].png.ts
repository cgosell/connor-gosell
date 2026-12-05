import type { APIRoute } from 'astro';
import { STATIC_PAGES } from '../../data/pages';
import { getProjects, getPosts, projectPath, postPath, ogSlug } from '../../lib/content';
import { renderOg } from '../../lib/og';

export async function getStaticPaths() {
  const projects = await getProjects();
  const posts = await getPosts();
  const entries = [
    ...STATIC_PAGES.map((p) => ({ path: p.path, title: p.title, kicker: p.kicker })),
    ...projects.map((p) => ({ path: projectPath(p.id), title: p.data.title, kicker: p.data.kicker })),
    ...posts.map((p) => ({ path: postPath(p.id), title: p.data.title, kicker: 'Writing' })),
  ];
  return entries.map((e) => ({ params: { slug: ogSlug(e.path) }, props: e }));
}

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props.title as string, props.kicker as string);
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
