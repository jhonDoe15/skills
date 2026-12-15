export function auditRow(actorId, action, at = new Date()) {
  return [at.toISOString(), actorId, action].join('\t');
}
