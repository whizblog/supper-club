import test from 'node:test';
import assert from 'node:assert/strict';
import fixtures from '../content/fixtures.json' with { type: 'json' };
import { validateEntries } from '../lib/model.mjs';
test('published fixtures satisfy the content model and relationships', () =>
  assert.equal(validateEntries(fixtures).length, fixtures.length));
test('malformed structured metadata fails before publication', () => {
  const broken = structuredClone(fixtures);
  delete broken[0].metadata['category'];
  assert.throws(() => validateEntries(broken), /Invalid/);
});

test('invalid domain values cannot publish a broken experience', () => {
  const broken = structuredClone(fixtures);
  broken[0].metadata.price = 12.99;
  assert.throws(() => validateEntries(broken), /price/);
});
