export function parseRate(text) {
  const match = /^(\d+)\.(\d{4})$/.exec(text);
  if (!match) {
    throw new TypeError(`"${text}" is not a rate with four decimals.`);
  }
  return text;
}

export function printRate(pair, rate) {
  console.log(`${pair} ${rate}`);
}
