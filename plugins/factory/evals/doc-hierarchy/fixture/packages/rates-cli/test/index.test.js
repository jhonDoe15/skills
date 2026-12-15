import assert from 'node:assert/strict';
import test from 'node:test';
import { parseRate } from '../src/index.js';

test('parseRate keeps a four-decimal rate as text', () => {
  assert.equal(parseRate('1.0842'), '1.0842');
  assert.throws(() => parseRate('1.1'), TypeError);
});
