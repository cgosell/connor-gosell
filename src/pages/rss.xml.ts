import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postPath } from '../lib/content';
import { SITE } from '../data/site';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  return rss({
    title: `${SITE.name} · Writing`,
    description: 'Build notes by Connor Gosell on the software behind his projects and businesses.',
    site: context.site ?? SITE.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: postPath(p.id),
      categories: p.data.tags,
      author: 'Connor Gosell',
    })),
    customData: '<language>en-us</language>',
  });
}
