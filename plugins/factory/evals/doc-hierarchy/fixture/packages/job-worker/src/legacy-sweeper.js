import { findJob } from './jobs.js';

export default function sweep(jobIds, timeout) {
  const stale = [];
  for (const id of jobIds) {
    const found = findJob(id);
    if (!found.ok) {
      throw new Error('missing job ' + id);
    }
    if (new Date().getTime() - found.value.heartbeatAt > timeout * 1000) {
      stale.push(id);
    }
  }
  console.log('swept', stale.length);
  return stale;
}
