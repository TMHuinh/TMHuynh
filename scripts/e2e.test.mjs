import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../dist/personal-portfolio/browser', import.meta.url));
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.pdf': 'application/pdf', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };
const testServer = createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  const path = decodeURIComponent(url.pathname);
  const file = resolve(root, '.' + path);
  if (file !== root && !file.startsWith(root + sep)) {
    response.writeHead(400).end();
    return;
  }
  try {
    const filename = extname(file) ? file : join(file, 'index.html');
    const content = await readFile(filename);
    response.writeHead(200, { 'Content-Type': mime[extname(filename)] ?? 'application/octet-stream' }).end(content);
  } catch {
    const locale = path.startsWith('/en/') ? 'en' : 'vi';
    const html = await readFile(join(root, locale, '404', 'index.html'));
    response.writeHead(404, { 'Content-Type': 'text/html' }).end(html);
  }
});

let origin;
let browser;
before(async () => {
  await new Promise((resolve, reject) => testServer.once('error', reject).listen(0, '127.0.0.1', resolve));
  origin = 'http://127.0.0.1:' + testServer.address().port;
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
});
after(async () => {
  await browser?.close();
  await new Promise(resolve => testServer.close(resolve));
});

test('direct routes serve localized content and metadata in the initial HTML', async () => {
  const paths = [
    '/vi','/vi/gioi-thieu','/vi/kinh-nghiem','/vi/du-an','/vi/ky-nang','/vi/lien-he',
    '/en','/en/about','/en/experience','/en/projects','/en/skills','/en/contact',
    '/vi/du-an/seafood-provenance-system','/en/projects/seafood-provenance-system',
    '/vi/du-an/electronics-shop-management','/en/projects/electronics-shop-management',
  ];
  for (const path of paths) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, new RegExp('<html[^>]+lang="' + path.slice(1, 3) + '"'));
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.match(html, /og:title/);
    if (process.env.SITE_URL) {
      assert.ok(html.includes('href="' + new URL(process.env.SITE_URL).origin + path + '"'), path);
      assert.match(html, /hreflang="vi"/);
      assert.match(html, /hreflang="en"/);
      assert.match(html, /application\/ld\+json/);
    }
  }
  const missing = await fetch(origin + '/en/projects/not-a-project');
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /Page not found/);
  if (process.env.SITE_URL) {
    const sitemap = await (await fetch(origin + '/sitemap.xml')).text();
    assert.equal((sitemap.match(/<loc>/g) ?? []).length, paths.length);
    assert.doesNotMatch(sitemap, /404/);
    const robots = await (await fetch(origin + '/robots.txt')).text();
    assert.match(robots, /Sitemap:/);
  }
});

test('language, theme, refresh, email, downloads and 404 work in Chromium', async () => {
  const context = await browser.newContext({ permissions: ['clipboard-read','clipboard-write'] });
  const page = await context.newPage();
  const failures = [];
  const remote = [];
  page.on('pageerror', error => failures.push(error.message));
  page.on('request', request => { if (!request.url().startsWith(origin)) remote.push(request.url()); });
  await page.goto(origin + '/en/projects/seafood-provenance-system?source=test#content');
  await page.getByRole('link', { name: 'Switch to Vietnamese' }).click();
  await page.waitForURL('**/vi/du-an/seafood-provenance-system?source=test#content');
  assert.match(await page.title(), /Seafood Provenance System/);
  assert.equal(await page.locator('html').getAttribute('lang'), 'vi');
  assert.equal(await page.locator('meta[property="og:locale"]').getAttribute('content'), 'vi_VN');
  await page.getByRole('heading', { name: 'Đóng góp cá nhân' }).waitFor();
  await page.getByRole('button', { name: 'Đổi chế độ sáng hoặc tối' }).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await page.getByRole('link', { name: 'Liên hệ', exact: true }).first().click();
  await page.waitForURL('**/vi/lien-he');
  await page.getByRole('button', { name: 'Sao chép email' }).click();
  await page.getByText('Đã sao chép địa chỉ email.').waitFor();
  const email = await page.getByRole('link', { name: '@gmail.com', exact: false }).getAttribute('href');
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), email.slice('mailto:'.length));
  const download = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Tải CV' }).click();
  assert.equal((await download).suggestedFilename(), 'CV-TruongMinhHuynh.pdf');
  assert.equal((await context.request.get(origin + '/assets/CV-TruongMinhHuynh.pdf')).headers()['content-type'], 'application/pdf');
  await page.goto(origin + '/en/projects/no-such-project');
  await page.getByRole('heading', { name: 'Page not found' }).waitFor();
  await page.getByRole('link', { name: 'Back to home' }).click();
  await page.waitForURL('**/en');
  await page.goto(origin);
  await page.waitForURL('**/en');
  assert.deepEqual(failures, []);
  assert.deepEqual(remote, []);
  await context.close();
});

test('mobile navigation works with keyboard and layouts fit common viewports', async () => {
  const page = await browser.newPage({ viewport: { width: 375, height: 760 }, reducedMotion: 'reduce' });
  await page.goto(origin + '/vi', { waitUntil: 'networkidle' });
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('navigation', { name: 'Điều hướng chính' }).waitFor();
  await menu.press('Escape');
  await page.getByRole('navigation', { name: '?i?u h??ng ch?nh' }).waitFor({ state: 'hidden' });
  await page.locator('.menu-trigger[aria-expanded="false"]').waitFor();
  await page.keyboard.press('Enter');
  await page.getByRole('navigation', { name: 'Điều hướng chính' }).getByRole('link', { name: 'Dự án' }).click();
  await page.waitForURL('**/vi/du-an');
  await page.getByRole('navigation', { name: '?i?u h??ng ch?nh' }).waitFor({ state: 'hidden' });
  await page.locator('.menu-trigger[aria-expanded="false"]').waitFor();

  for (const size of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width: size, height: 900 });
    for (const path of ['/vi', '/en/projects', '/vi/du-an/seafood-provenance-system', '/en/contact']) {
      await page.goto(origin + path);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, path + ' / ' + size);
    }
  }
  const cards = page.getByRole('article');
  await page.goto(origin + '/en/projects');
  assert.equal(await cards.count(), 2);
  assert.equal(await cards.getByRole('link', { name: 'Live Demo' }).count(), 2);
  assert.equal(await cards.getByRole('link', { name: /GitHub/ }).count(), 3);
  await page.close();
});
