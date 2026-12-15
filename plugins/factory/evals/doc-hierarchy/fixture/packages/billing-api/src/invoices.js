import { ApiError, CODES } from './errors.js';
import { log } from './log.js';

const invoices = new Map();
let nextId = 1;

export function createInvoice({ customerId, totalCents, dueAt }) {
  if (!Number.isInteger(totalCents) || totalCents <= 0) {
    throw new ApiError(CODES.TOTAL_NOT_POSITIVE, 'An invoice total must be a positive number of cents.');
  }
  const invoice = { id: `inv_${nextId++}`, customerId, totalCents, dueAt, status: 'open', paidAt: null };
  invoices.set(invoice.id, invoice);
  log.event('invoice.created', { invoiceId: invoice.id, totalCents });
  return invoice;
}

export function getInvoice(invoiceId) {
  const invoice = invoices.get(invoiceId);
  if (!invoice) {
    throw new ApiError(CODES.INVOICE_NOT_FOUND, `No invoice has the id ${invoiceId}.`);
  }
  return invoice;
}

export function isOverdue(invoice, now) {
  return invoice.status === 'open' && invoice.dueAt < now;
}

export function markPaid(invoiceId, now) {
  const invoice = getInvoice(invoiceId);
  if (invoice.status === 'paid') {
    throw new ApiError(CODES.INVOICE_ALREADY_PAID, `Invoice ${invoiceId} is already paid.`);
  }
  invoice.status = 'paid';
  invoice.paidAt = now;
  log.event('invoice.paid', { invoiceId });
  return invoice;
}
