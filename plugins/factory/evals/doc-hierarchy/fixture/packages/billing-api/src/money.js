export function percentOfCents(amountCents, percent) {
  return Math.round((amountCents * percent) / 100);
}

export function formatCents(amountCents) {
  return `${Math.trunc(amountCents / 100)}.${String(amountCents % 100).padStart(2, '0')}`;
}
