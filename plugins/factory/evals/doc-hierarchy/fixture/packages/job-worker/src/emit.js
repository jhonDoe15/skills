const lines = [];

export function emit(record) {
  lines.push(record);
  process.stderr.write(`${JSON.stringify(record)}\n`);
}

export function emittedRecords() {
  return lines;
}
