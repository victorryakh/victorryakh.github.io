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
