export function ok(value) {
  return { ok: true, value };
}

export function fail(reason) {
  return { ok: false, reason };
}
