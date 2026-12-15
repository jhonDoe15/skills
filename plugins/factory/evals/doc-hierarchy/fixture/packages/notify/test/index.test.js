import assert from 'node:assert/strict';
import test from 'node:test';
import { sendNotice } from '../src/index.js';

test('sendNotice reports a failed send as false', async () => {
  const transport = { send: async () => { throw new Error('down'); } };
  assert.equal(await sendNotice(transport, 'u1', 'welcome'), false);
});
