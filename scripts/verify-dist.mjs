import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const base = process.env.BASE_PATH && process.env.BASE_PATH !== '/' ? process.env.BASE_PATH.replace(/\/$/, '') : '';
const site = (process.env.SITE_URL || 'https://jmh55.github.io').replace(/\/$/, '');

function read(rel) {
  const file = path.join(dist, rel);
  if (!fs.existsSync(file)) {
    throw new Error(`Missing ${rel}`);
  }
  return fs.readFileSync(file, 'utf8');
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const home = read('index.html');
assert(home.includes('Jason Holland'), 'Home is missing the name');
assert(home.includes('<h1>Jason Holland</h1>') || home.includes('<h1>Jason Holland</h1>'.replace(' ', '')), 'Home is missing the h1');
assert((home.match(/<h1[\s>]/g) || []).length === 1, 'Home should have one h1');
assert(home.includes('Skip to content'), 'Home is missing the skip link');
assert(home.includes(`${site}${base}/`), `Canonical or origin missing for ${site}${base}/`);
assert(home.includes('og:image'), 'Home is missing Open Graph image');
assert(home.includes('application/ld+json'), 'Home is missing JSON-LD');
assert(home.includes('linkedin.com/in/jasonholland503'), 'Home is missing LinkedIn');
assert(home.includes('github.com/jmh55'), 'Home is missing GitHub');
assert(home.includes('rss.xml'), 'Home is missing the RSS link');
assert(!/cdnjs|googletagmanager|google-analytics|fonts\.googleapis|font-awesome/i.test(home), 'Home references a third-party tracker or CDN');
assert(!home.includes('instagram.com'), 'Instagram was intentionally left off the hiring page');

const prefixed = `${base}/blog/`;
assert(home.includes(`href="${prefixed}"`) || home.includes(`href="${base}/blog/"`), `Blog link should include base "${base}"`);

const blog = read('blog/index.html');
assert(blog.includes('No published posts yet'), 'Blog index should say nothing is published yet');
assert(blog.includes('Draft'), 'Blog index should show the draft');
assert(blog.includes('/blog/what-this-blog-is-for/'), 'Blog index should link the draft so the layout is reachable');

const draft = read('blog/what-this-blog-is-for/index.html');
assert(/noindex/i.test(draft), 'Draft post must be noindex');
assert(draft.includes('not a published article'), 'Draft banner is missing');
assert((draft.match(/<h1[\s>]/g) || []).length === 1, 'Draft post should have one h1');

const rss = read('rss.xml');
assert(!rss.includes('what-this-blog-is-for'), 'RSS must not include the draft');
assert(!rss.includes('What this blog is for'), 'RSS must not include the draft title');

const robots = read('robots.txt');
assert(robots.includes('Sitemap:'), 'robots.txt needs a sitemap line');
assert(robots.includes(`${site}${base}/sitemap-index.xml`), 'Sitemap URL is wrong');

const sitemapFiles = fs.readdirSync(dist).filter((file) => file.startsWith('sitemap') && file.endsWith('.xml'));
assert(sitemapFiles.length > 0, 'Sitemap was not generated');
const sitemap = sitemapFiles.map((file) => fs.readFileSync(path.join(dist, file), 'utf8')).join('\n');
assert(!sitemap.includes('what-this-blog-is-for'), 'Sitemap must not include the draft');
assert(sitemap.includes(`${site}${base}/`), 'Sitemap is missing the homepage');
assert(sitemap.includes('/blog/'), 'Sitemap should include the blog index');

assert(fs.existsSync(path.join(dist, 'favicon.svg')), 'Favicon missing from dist');
assert(fs.existsSync(path.join(dist, 'og.png')), 'OG image missing from dist');
assert(fs.existsSync(path.join(dist, '404.html')), '404 page missing from dist');

const assetDir = path.join(dist, '_astro');
assert(fs.existsSync(assetDir), 'Built assets missing');
const assets = fs.readdirSync(assetDir).join('\n');
assert(/portrait|jpg|webp|avif/.test(assets), 'Portrait was not emitted');

console.log(`Verified dist for ${site}${base || '/'}`);
