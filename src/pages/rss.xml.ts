import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { feedDescription, person } from '../data/site';
import { getPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((post) => !post.data.draft);
  const origin = context.site ?? new URL('https://jmh55.github.io');
  const site = new URL(import.meta.env.BASE_URL, origin).href;

  return rss({
    title: person.name,
    description: feedDescription,
    site,
    trailingSlash: true,
    customData: '<language>en-us</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `blog/${post.id}/`,
    })),
  });
}
