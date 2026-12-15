export function toLedgerAmount(amountCents) {
  return { units: BigInt(amountCents) * 100n, scale: 4 };
}
