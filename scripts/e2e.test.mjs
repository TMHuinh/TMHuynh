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
  await page.getByRole('button', { name: 'EN · Site language' }).click();
  await page.getByRole('link', { name: 'Switch to Vietnamese' }).click();
  await page.waitForURL('**/vi/du-an/seafood-provenance-system?source=test#content');
  assert.match(await page.title(), /Seafood Provenance System/);
  assert.equal(await page.locator('html').getAttribute('lang'), 'vi');
  assert.equal(await page.locator('meta[property="og:locale"]').getAttribute('content'), 'vi_VN');
  await page.getByRole('heading', { name: 'Đóng góp cá nhân' }).waitFor();
  await page.getByRole('button', { name: 'Chế độ tối' }).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await page.getByRole('link', { name: 'Liên hệ', exact: true }).first().click();
  await page.waitForURL('**/vi/lien-he');
  await page.getByRole('button', { name: 'Sao chép email' }).click();
  await page.getByText('Đã sao chép địa chỉ email.').waitFor();
  const email = await page.locator('.contact-email a[href^="mailto:"]').getAttribute('href');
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
  const navigation = page.locator('#site-navigation');
  await menu.focus();
  await page.keyboard.press('Enter');
  await navigation.waitFor();
  await page.keyboard.press('Escape');
  await navigation.waitFor({ state: 'hidden' });
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  await page.keyboard.press('Enter');
  await navigation.getByRole('link', { name: 'Dự án' }).click();
  await page.waitForURL('**/vi/du-an');
  await navigation.waitFor({ state: 'hidden' });
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');

  for (const size of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width: size, height: 900 });
    for (const path of ['/vi', '/vi/gioi-thieu', '/en/about', '/en/projects', '/vi/du-an/seafood-provenance-system', '/en/contact']) {
      await page.goto(origin + path);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, path + ' / ' + size);
      assert.equal(await page.locator('.site-footer a[download]').count(), Number(path === '/vi/du-an/seafood-provenance-system'), path);
    }
  }
  const cards = page.getByRole('article');
  await page.goto(origin + '/en/projects');
  assert.equal(await cards.count(), 2);
  assert.equal(await cards.getByRole('link', { name: 'Live Demo' }).count(), 2);
  assert.equal(await cards.getByRole('link', { name: /GitHub/ }).count(), 3);
  await page.close();
});

test('header and footer motion follows interaction and reduced-motion preference', async t => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  t.after(() => page.close());
  await page.goto(origin + '/en/about');
  const header = page.locator('.site-header');
  const navigation = header.locator('.site-nav');
  assert.match(await header.evaluate(el => getComputedStyle(el).animationName), /header-in/);
  await navigation.locator('a[aria-current="page"]').waitFor();
  await navigation.and(page.locator('.has-indicator')).waitFor();
  const marker = await navigation.evaluate(el => el.style.getPropertyValue('--indicator-x'));
  await navigation.getByRole('link', { name: 'Skills' }).click();
  await page.waitForURL('**/en/skills');
  await page.waitForFunction(previous => document.querySelector('.site-nav').style.getPropertyValue('--indicator-x') !== previous, marker);

  const language = header.getByRole('button', { name: 'EN · Site language' });
  await language.press('Enter');
  await header.locator('#site-languages').waitFor();
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('#site-languages a:focus').getAttribute('hreflang'), 'vi');
  await page.keyboard.press('Escape');
  await page.locator('#site-languages').waitFor({ state: 'hidden' });
  assert.equal(await language.evaluate(el => el === document.activeElement), true);

  const footer = page.locator('.site-footer');
  await footer.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => Array.from(document.querySelectorAll('.footer-column')).every(el => el.classList.contains('is-revealed')));
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.site-header')).backdropFilter === 'blur(16px)');
  const delays = await footer.locator('.footer-column').evaluateAll(columns => columns.map(el => parseFloat(getComputedStyle(el).animationDelay)));
  assert.ok(delays[0] < delays[1] && delays[1] < delays[2]);

  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto(origin + '/vi/du-an');
  const hamburger = header.getByRole('button', { name: 'Menu' });
  await hamburger.click();
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.site-nav')).opacity === '1');
  assert.notEqual(await hamburger.locator('path').first().evaluate(el => getComputedStyle(el).transform), 'none');
  const arrow = await navigation.locator('a[aria-current="page"]').evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el, '::after').transform).b);
  assert.ok(arrow > .6);
  await page.keyboard.press('Escape');
  await navigation.waitFor({ state: 'hidden' });

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await hamburger.click();
  assert.equal(await header.evaluate(el => getComputedStyle(el).animationName), 'none');
  assert.equal(await navigation.locator('a').first().evaluate(el => getComputedStyle(el).animationName), 'none');
});

test('home keeps its sections and aligns project cards at desktop and mobile widths', async t => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  t.after(() => page.close());
  await page.goto(origin + '/en');
  await page.evaluate(() => document.fonts.ready);

  const home = page.locator('app-home');
  assert.match(await home.locator('.hero-intro').textContent(), /IUH.*MongoDB/);
  const projects = home.locator('.project-card');
  assert.equal(await home.locator('.timeline-item').count(), 2);
  assert.equal(await home.locator('.timeline-item .bullet-list li').count(), 8);
  assert.match(await projects.first().locator('.project-summary').textContent(), /Gemini AI/);
  assert.equal(await home.locator('.education-card').count(), 2);
  assert.equal(await home.locator('.skills-panel').count(), 8);
  assert.equal(await home.locator('.contact-cta a').count(), 3);
  assert.equal(await home.locator('img[src="/assets/tech/java.svg"]').count(), 1);
  const employerLines = await home.locator('.career-employer a').evaluate(link => {
    const text = document.createRange();
    text.selectNodeContents(link);
    return text.getClientRects().length;
  });
  assert.equal(employerLines, 1);

  const projectTops = await projects.evaluateAll(cards => cards.map(card => card.getBoundingClientRect().top));
  const actionTops = await home.locator('.project-detail').evaluateAll(links => links.map(link => link.getBoundingClientRect().top));
  assert.equal(projectTops.length, 2);
  assert.ok(Math.abs(projectTops[0] - projectTops[1]) < 1);
  assert.ok(Math.abs(actionTops[0] - actionTops[1]) < 1);

  await page.setViewportSize({ width: 320, height: 760 });
  const mobileTops = await projects.evaluateAll(cards => cards.map(card => card.getBoundingClientRect().top));
  assert.ok(mobileTops[1] > mobileTops[0]);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
});

test('about keeps its profile readable and animates the timeline on scroll', async t => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 620 }, reducedMotion: 'no-preference' });
  t.after(() => page.close());
  await page.goto(origin + '/vi/gioi-thieu');
  await page.evaluate(() => document.fonts.ready);
  const name = page.locator('app-about').getByRole('heading', { name: 'Trương Minh Huynh' });
  const nameLines = () => name.evaluate(element => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return new Set(Array.from(range.getClientRects(), rect => rect.top)).size;
  });
  assert.equal(await nameLines(), 1);
  const bio = page.locator('.bio-copy');
  assert.equal(await bio.evaluate(element => getComputedStyle(element).textAlign), 'justify');
  const identity = page.locator('.bio-identity');
  const diagram = page.locator('.stack-diagram');
  const boxes = await Promise.all([identity.boundingBox(), diagram.boundingBox()]);
  assert.ok(boxes[0].x + boxes[0].width < boxes[1].x);

  const entries = page.locator('.journey-entry');
  const stageTops = () => entries.evaluateAll(items => items.map(item => item.closest('li').getBoundingClientRect().top));
  assert.equal(new Set(await stageTops()).size, 1);
  await entries.last().scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelectorAll('.journey-entry.is-visible').length === 3);
  const delays = await entries.evaluateAll(elements => elements.map(element => parseFloat(getComputedStyle(element).animationDelay)));
  assert.ok(delays[0] < delays[1] && delays[1] < delays[2]);

  const heights = await page.locator('.contact-cta a').evaluateAll(links => links.map(link => link.getBoundingClientRect().height));
  assert.equal(heights.length, 5);
  assert.ok(heights.every(height => height >= 44));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 375, height: 760 });
  assert.equal(await nameLines(), 1);
  assert.equal(await bio.evaluate(element => getComputedStyle(element).textAlign), 'start');
  const [first, second, third] = await stageTops();
  assert.ok(first < second && second < third);
  assert.equal(await entries.first().evaluate(element => getComputedStyle(element).animationName), 'none');
  const mobileButtons = await page.locator('.contact-cta a').evaluateAll(links => links.map(link => link.getBoundingClientRect().width));
  assert.ok(mobileButtons[0] > mobileButtons[1]);
  assert.ok(mobileButtons.slice(1).every(width => Math.abs(width - mobileButtons[1]) < 1));
});
