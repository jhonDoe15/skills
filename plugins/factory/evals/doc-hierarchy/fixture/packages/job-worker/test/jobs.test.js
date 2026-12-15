import assert from 'node:assert/strict';
import test from 'node:test';
import { setClockForTests } from '../src/clock.js';
import { claimJob, enqueueJob, failJob, findJob } from '../src/jobs.js';

test('a queued job can be claimed once', () => {
  setClockForTests(1000);
  const job = enqueueJob('email').value;
  assert.equal(claimJob(job.id).ok, true);
  assert.deepEqual(claimJob(job.id), { ok: false, reason: 'job-not-queued' });
});

test('findJob reports a missing job without throwing', () => {
  assert.deepEqual(findJob('job_missing'), { ok: false, reason: 'job-not-found' });
});

test('failJob needs a running job', () => {
  setClockForTests(1000);
  const job = enqueueJob('email').value;
  assert.deepEqual(failJob(job.id), { ok: false, reason: 'job-not-running' });
});
