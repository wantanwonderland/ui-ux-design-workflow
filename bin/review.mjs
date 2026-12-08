import { createHash } from 'node:crypto';
import { createInterface } from 'node:readline/promises';

const providers = {
  ath: ['Gen Agent Trust Hub', 'agent-trust-hub'],
  socket: ['Socket', 'socket'],
  snyk: ['Snyk', 'snyk'],
};
const reportedRisks = new Set(['medium', 'high', 'critical']);

async function readReports({ source, skills }) {
  const repo = source.startsWith('https://') ? new URL(source).pathname.split('/').slice(1, 3).join('/') : source;
  const endpoint = new URL('https://www.skills.sh/tele/audit');
  endpoint.search = new URLSearchParams({ source: repo, skills: skills.join(',') }).toString();
  let results;
  try {
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(10000) });
    if (response.ok) results = await response.json();
  } catch {
    // A missing assessment goes into the same review as a flagged one.
  }
  return skills.flatMap((name) => {
    const page = `https://skills.sh/${repo}/${name}`;
    const reviews = [];
    let assessed = false;
    for (const [key, data] of Object.entries(results?.[name] ?? {}).sort()) {
      if (!data) continue;
      const [provider, slug] = Object.hasOwn(providers, key) ? providers[key] : ['Registry'];
      const level = String(data.risk ?? '').toLowerCase();
      const alerts = Number(data.alerts) || 0;
      const status = data.status;
      if (reportedRisks.has(level) || alerts > 0 || status === 'warn' || status === 'fail') {
        const rating = reportedRisks.has(level) ? level : 'flagged';
        const label = `${provider} ${rating}${alerts > 0 ? ` (${alerts} alerts)` : ''}`;
        reviews.push({ label, url: slug ? `${page}/security/${slug}` : page, date: data.analyzedAt });
        assessed = true;
      } else if (['safe', 'low', 'none'].includes(level) || status === 'pass') {
        assessed = true;
      }
    }
    if (!assessed) reviews.push({ label: 'Assessment unavailable', url: page });
    return reviews.length ? [{ source, name, reviews }] : [];
  });
}

export async function skillsAwaitingApproval(groups, approval) {
  const findings = (await Promise.all(groups.map(readReports))).flat();
  if (!findings.length) return new Set();
  const token = createHash('sha256').update(JSON.stringify(findings)).digest('hex').slice(0, 16);
  console.log('\nReview these registry findings before installing the listed skills:');
  for (const { name, reviews } of findings) {
    console.log(name);
    for (const { label, url } of reviews) console.log(`  ${label}  ${url}`);
  }
  if (approval === token) return new Set();
  if (approval) console.error('The approval does not match the current reports.');
  if (process.stdin.isTTY && process.stdout.isTTY) {
    const terminal = createInterface({ input: process.stdin, output: process.stdout });
    try {
      const answer = await terminal.question(`Install these ${findings.length} skills as well? [y/N] `);
      if (/^(y|yes)$/i.test(answer.trim())) return new Set();
    } finally {
      terminal.close();
    }
  } else {
    console.log('An interactive terminal is unavailable. If running from Codex, ask the user once whether to include the listed skills.');
    console.log(`After the user approves these reports, rerun the same command with --approve-review=${token}.`);
  }
  return new Set(findings.map(({ name }) => name));
}
