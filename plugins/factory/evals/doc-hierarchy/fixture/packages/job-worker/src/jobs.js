import { clock } from './clock.js';
import { emit } from './emit.js';
import { fail, ok } from './result.js';

const jobs = new Map();
let nextId = 1;

export function enqueueJob(kind) {
  const job = {
    id: `job_${nextId++}`,
    kind,
    status: 'queued',
    attempts: 0,
    runAfter: clock.now(),
    heartbeatAt: null,
  };
  jobs.set(job.id, job);
  emit({ event: 'job-enqueued', jobId: job.id });
  return ok(job);
}

export function findJob(jobId) {
  const job = jobs.get(jobId);
  return job ? ok(job) : fail('job-not-found');
}

export function claimJob(jobId) {
  const found = findJob(jobId);
  if (!found.ok) {
    return found;
  }
  const job = found.value;
  if (job.status !== 'queued') {
    return fail('job-not-queued');
  }
  if (job.runAfter > clock.now()) {
    return fail('job-not-due');
  }
  job.status = 'running';
  job.attempts += 1;
  job.heartbeatAt = clock.now();
  emit({ event: 'job-claimed', jobId });
  return ok(job);
}

export function failJob(jobId) {
  const found = findJob(jobId);
  if (!found.ok) {
    return found;
  }
  const job = found.value;
  if (job.status !== 'running') {
    return fail('job-not-running');
  }
  job.status = 'failed';
  emit({ event: 'job-failed', jobId });
  return ok(job);
}

export function heartbeat(jobId) {
  const found = findJob(jobId);
  if (!found.ok) {
    return found;
  }
  found.value.heartbeatAt = clock.now();
  return ok(found.value);
}
