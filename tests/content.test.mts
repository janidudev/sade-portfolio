import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test, type TestContext } from 'node:test';
import { loadCollection, poemStanzas, previewPoems } from '../lib/content.ts';

function collectionFixture(t: TestContext) {
  const root = mkdtempSync(join(tmpdir(), 'words-by-sade-'));
  const directory = join(root, 'content', 'poems');
  mkdirSync(directory, { recursive: true });
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return {
    root,
    write: (file: string, metadata: string, body = '[Sample line]') =>
      writeFileSync(join(directory, file + '.mdx'), `---\n${metadata}\n---\n${body}\n`),
  };
}

test('loads preview content with the exact stanza text and indentation', () => {
  const poems = previewPoems();
  assert.equal(poems.length, 1);
  assert.equal(poems[0].slug, 'reading-sample');
  const stanzas = poemStanzas(poems[0].body);
  assert.equal(stanzas.length, 3);
  assert.equal(stanzas[0].split('\n').length, 3);
  assert.match(stanzas[1], /\n {4}\[An indented line/);
  assert.equal(stanzas[2], '[Closing line]');
});

test('sorts dates descending with a deterministic slug fallback and defaults to draft', (t) => {
  const { root, write } = collectionFixture(t);
  write('z', 'slug: older\ntitle: Older\npublishedAt: 2025-12-10');
  write('a', 'slug: newer\ntitle: Newer\npublishedAt: 2026-01-01\nstatus: published');
  write('c', 'slug: charlie\ntitle: Charlie');
  write('b', 'slug: bravo\ntitle: Bravo');
  const entries = loadCollection('poems', root);
  assert.deepEqual(entries.map(({ slug }) => slug), ['newer', 'older', 'bravo', 'charlie']);
  assert.equal(entries[1].status, 'draft');
});

test('rejects invalid metadata, missing images and duplicate slugs', (t) => {
  const { root, write } = collectionFixture(t);
  write('a', 'slug: Invalid Slug\ntitle: Fixture');
  assert.throws(() => loadCollection('poems', root), /a\.mdx/);
  write('a', 'slug: fixture\ntitle: Fixture\ncoverImage: /missing.webp\nalt: A sample image');
  assert.throws(() => loadCollection('poems', root), /missing cover image/);
  write('a', 'slug: fixture\ntitle: First fixture');
  write('b', 'slug: fixture\ntitle: Second fixture');
  assert.throws(() => loadCollection('poems', root), /duplicate slug fixture/);
});
