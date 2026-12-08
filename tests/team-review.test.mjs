import assert from 'node:assert/strict';
import { test } from 'node:test';
import { skillsAwaitingApproval } from '../bin/review.mjs';

test('a headless install defers flagged and unassessed skills until the displayed reports are approved', async (t) => {
  const groups = [{ source: 'example/design', skills: ['layout', 'copy', 'animation'] }];
  const report = {
    layout: { ath: { risk: 'safe' } },
    copy: { snyk: { risk: 'critical', analyzedAt: '2026-12-01' } },
  };
  t.mock.method(globalThis, 'fetch', async () => Response.json(report));
  const output = [];
  t.mock.method(console, 'log', (line) => output.push(line));
  t.mock.method(console, 'error', (line) => output.push(line));

  assert.deepEqual([...await skillsAwaitingApproval(groups)], ['copy', 'animation']);
  assert(output.some((line) => line.includes('/copy/security/snyk')));
  assert(output.some((line) => line.includes('Assessment unavailable')));
  const [, approval] = /--approve-review=([a-f0-9]{16})/.exec(output.join('\n'));

  const remaining = [{ source: groups[0].source, skills: ['copy', 'animation'] }];
  assert.equal((await skillsAwaitingApproval(remaining, approval)).size, 0);
  report.copy.snyk.analyzedAt = '2026-12-02';
  assert.deepEqual([...await skillsAwaitingApproval(remaining, approval)], ['copy', 'animation']);
});

test('a registry outage exposes every missing skill for review', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => { throw new Error('Offline'); });
  t.mock.method(console, 'log', () => {});
  const deferred = await skillsAwaitingApproval([{ source: 'example/design', skills: ['layout'] }]);
  assert.deepEqual([...deferred], ['layout']);
});
