import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify, truncate, formatDuration } from '../src/index.js';

test('slugify removes accents and punctuation', () => {
  assert.equal(slugify('  Cómo usar Kiro CLI!  '), 'como-usar-kiro-cli');
});

test('truncate keeps short text and cuts long text', () => {
  assert.equal(truncate('short', 10), 'short');
  assert.equal(truncate('a longer sentence', 9), 'a longer…');
});

test('truncate accepts a custom suffix', () => {
  const result = truncate('a longer sentence', 10, '...');
  assert.equal(result, 'a longe...');
  assert.equal(result.length, 10);
});

test('formatDuration formats minutes and seconds', () => {
  assert.equal(formatDuration(0), '0:00');
  assert.equal(formatDuration(75), '1:15');
});
