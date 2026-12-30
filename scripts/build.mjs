import { spawnSync } from 'node:child_process';
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { projects } from '../src/app/core/projects.ts';
import { languages, navigation, pageUrl } from '../src/app/core/urls.ts';

const origin = process.env.SITE_URL?.trim() ? validateOrigin(process.env.SITE_URL.trim()) : '';
const cli = fileURLToPath(new URL('../node_modules/@angular/cli/bin/ng.js', import.meta.url));
const result = spawnSync(process.execPath, [cli, 'build', '--define=PORTFOLIO_ORIGIN=' + JSON.stringify(origin)], { stdio: 'inherit' });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

const output = new URL('../dist/personal-portfolio/browser/', import.meta.url);
const routes = languages.flatMap(language => [
  ...navigation.map(page => pageUrl(language, page)),
  ...projects.map(project => pageUrl(language, 'detail', project.slug)),
]);
const csr = await readFile(new URL('index.csr.html', output), 'utf8');
const entry = csr
  .replace('</head>', '<meta name="robots" content="noindex, follow"></head>')
  .replace('</body>', '<noscript><a href="/vi" lang="vi">Ti&#7871;ng Vi&#7879;t</a> &middot; <a href="/en" lang="en">English</a></noscript></body>');
await writeFile(new URL('index.html', output), entry);
await copyFile(new URL('vi/404/index.html', output), new URL('404.html', output));

if (origin) {
  const entries = routes.map(path => '  <url><loc>' + origin + path + '</loc></url>');
  await writeFile(new URL('sitemap.xml', output), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n'));
}
await writeFile(new URL('robots.txt', output), origin
  ? 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n'
  : 'User-agent: *\nDisallow: /\n');
console.log(origin ? 'SEO origin: ' + origin : 'Preview build. Set SITE_URL to generate public SEO URLs.');

function validateOrigin(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must be an HTTPS origin, without credentials, path, query or fragment.');
  }
  return url.origin;
}
