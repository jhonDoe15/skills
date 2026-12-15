import assert from 'node:assert/strict';
import test from 'node:test';
import { auditRow } from '../src/index.js';

test('auditRow writes an ISO time first', () => {
  assert.equal(auditRow('u1', 'login', new Date(0)), '1970-01-01T00:00:00.000Z\tu1\tlogin');
});
