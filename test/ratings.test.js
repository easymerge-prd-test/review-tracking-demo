import assert from 'node:assert/strict';
import test from 'node:test';
import { ratingCount } from '../src/ratings.js';

test('counts ratings for the product page', () => {
  assert.equal(ratingCount([]), 0);
  assert.equal(ratingCount([4, 5]), 2);
});
