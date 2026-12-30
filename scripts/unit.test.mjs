import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { formatMonth } from '../src/app/core/dates.ts';
import { projects } from '../src/app/core/projects.ts';
import { languages, navigation, pageUrl } from '../src/app/core/urls.ts';
import en from '../public/assets/i18n/en.json' with { type: 'json' };
import vi from '../public/assets/i18n/vi.json' with { type: 'json' };

const dictionaries = { vi, en };

test('localized routes are unique and preserve project slugs', () => {
  const urls = languages.flatMap(language => [
    ...navigation.map(page => pageUrl(language, page)),
    ...projects.map(project => pageUrl(language, 'detail', project.slug)),
  ]);
  assert.equal(urls.length, new Set(urls).size);
  assert.equal(pageUrl('vi', 'detail', projects[0].slug), '/vi/du-an/seafood-provenance-system');
  assert.equal(pageUrl('en', 'detail', projects[0].slug), '/en/projects/seafood-provenance-system');
  assert.equal(pageUrl('vi', 'home'), '/vi');
});

test('project records contain translations, valid dates and supported links', () => {
  assert.ok(projects.length >= 2);
  for (const item of projects) {
    assert.match(item.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(item.from <= item.to);
    for (const month of [item.from, item.to]) assert.match(month, /^\d{4}-(0[1-9]|1[0-2])$/);
    assert.equal(new URL(item.demo).protocol, 'https:');
    assert.ok(item.repositories.length);
    for (const repo of item.repositories) assert.equal(new URL(repo.url).hostname, 'github.com');
    for (const language of languages) {
      const copy = dictionaries[language].PROJECTS[item.slug];
      assert.ok(copy.contributions.length && copy.features.length);
      for (const [key, value] of Object.entries(copy)) {
        if (typeof value === 'string') assert.ok(value.trim(), item.slug + ' / ' + key);
      }
    }
    if (item.image) assert.ok(readFileSync(new URL('../public' + item.image, import.meta.url)).length > 0);
  }
  assert.equal(formatMonth('2026-08','vi'), '08/2026');
  assert.equal(formatMonth('2026-08','en'), 'Aug 2026');
});

test('translation dictionaries use the same keys', () => {
  function shape(value) {
    if (Array.isArray(value)) return 'list';
    if (typeof value !== 'object') return typeof value;
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, shape(value[key])]));
  }
  assert.deepEqual(shape(vi), shape(en));
});
