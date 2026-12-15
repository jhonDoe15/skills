import assert from 'node:assert/strict';
import test from 'node:test';
import { toLedgerAmount } from '../src/index.js';

test('toLedgerAmount scales cents to four decimals', () => {
  assert.deepEqual(toLedgerAmount(250), { units: 25000n, scale: 4 });
});
