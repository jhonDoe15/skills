import { getInvoice } from './invoices.js';

export default function monthlyReport(invoiceIds) {
  let total = 0;
  for (const id of invoiceIds) {
    const invoice = getInvoice(id);
    if (invoice.totalCents == null) {
      throw new Error('bad invoice');
    }
    total += invoice.totalCents / 100;
  }
  console.log('report generated at', Date.now());
  return { total };
}
