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

test('formatDuration formats minutes and seconds', () => {
  assert.equal(formatDuration(0), '0:00');
  assert.equal(formatDuration(75), '1:15');
});

test('formatDuration formats hours from one hour', () => {
  assert.equal(formatDuration(3599), '59:59');
  assert.equal(formatDuration(3600), '1:00:00');
  assert.equal(formatDuration(3725), '1:02:05');
});

test('formatDuration throws RangeError for negative input', () => {
  assert.throws(() => formatDuration(-5), RangeError);
});
