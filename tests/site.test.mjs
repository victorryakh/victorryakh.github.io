import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { title, description, groups } from '../src/data/links.mjs';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');

test('static homepage contains the existing content', () => {
  assert.match(html, /<html\b[^>]*lang="ru"/);
  assert.ok(html.includes(title));
  assert.ok(html.includes(description));
  assert.ok(html.includes('💚'));
  for (const group of groups) {
    assert.ok(html.includes(group.label));
    for (const link of group.links) {
      assert.ok(html.includes('href="' + link.href + '"'));
      assert.ok(html.includes(link.label));
    }
  }
});

const about = readFileSync(new URL('../dist/about/index.html', import.meta.url), 'utf8');

test('about page is generated with a title and content', () => {
  assert.match(about, /<title>Обо мне — /);
  assert.ok(about.includes(title));
  assert.ok(about.includes('Об этом сайте'));
});

test('shared navigation links both pages and marks the current route', () => {
  for (const page of [html, about]) {
    assert.match(page, /<nav\b/);
    assert.match(page, /href="\/"(?:\s|>)/);
    assert.match(page, /href="\/about\/"(?:\s|>)/);
  }
  assert.match(html, /<a\b(?=[^>]*href="\/")(?=[^>]*aria-current="page")[^>]*>/);
  assert.match(about, /<a\b(?=[^>]*href="\/about\/")(?=[^>]*aria-current="page")[^>]*>/);
});
