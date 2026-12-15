import assert from 'node:assert/strict';
import test from 'node:test';
import { createInvoice, getInvoice, isOverdue, markPaid } from '../src/invoices.js';

test('createInvoice stores an open invoice', () => {
  const invoice = createInvoice({ customerId: 'c1', totalCents: 1200, dueAt: 100 });
  assert.equal(getInvoice(invoice.id).status, 'open');
});

test('createInvoice refuses a total that is not positive', () => {
  assert.throws(() => createInvoice({ customerId: 'c1', totalCents: 0, dueAt: 100 }), { code: 'TOTAL_NOT_POSITIVE' });
});

test('markPaid refuses an invoice that is already paid', () => {
  const invoice = createInvoice({ customerId: 'c1', totalCents: 500, dueAt: 100 });
  markPaid(invoice.id, 50);
  assert.throws(() => markPaid(invoice.id, 60), { code: 'INVOICE_ALREADY_PAID' });
});

test('isOverdue compares the due time with the given time', () => {
  const invoice = createInvoice({ customerId: 'c1', totalCents: 500, dueAt: 100 });
  assert.equal(isOverdue(invoice, 101), true);
  assert.equal(isOverdue(invoice, 99), false);
});
