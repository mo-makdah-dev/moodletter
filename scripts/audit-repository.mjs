// Best-effort, redacted audit. Never print matched values or Git identities.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const git = (...args) => execFileSync('git', args, { maxBuffer: 32 * 1024 * 1024 });
const patterns = [
  ['private-key', /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/g],
  ['credential-token', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{50,}|AKIA[A-Z0-9]{16}|sk_live_[A-Za-z0-9]{16,})\b/g],
  ['credential-assignment', /(?:password|secret|api[_-]?key|access[_-]?token)\s*[:=]\s*["'][^"'\s]{8,}["']/gi],
];
const emailPattern = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const isSynthetic = (value) => /@(?:example\.(?:com|net|org)|[^@]*\.(?:test|invalid)|localhost|(?:[\w.-]+\.)?noreply\.github\.com)$/i.test(value);

const isAttribution = (path) => path === 'public/third-party-notices.txt' || path === 'apps/web/public/third-party-notices.txt' || path.startsWith('third_party/licenses/');
function scan(buffer, attribution = false) {
  if (buffer.includes(0)) return { binary: true, categories: [] };
  const source = buffer.toString('utf8');
  const categories = patterns.flatMap(([label, pattern]) => {
    const count = [...source.matchAll(pattern)].length;
    return count ? [{ category: label, count }] : [];
  });
  const emailCount = [...source.matchAll(emailPattern)].filter(([value]) => !isSynthetic(value)).length;
  if (emailCount && !attribution) categories.push({ category: 'non-example-email-needs-review', count: emailCount });
  return { binary: false, categories };
}

const currentFiles = git('ls-files', '--cached', '--others', '--exclude-standard', '-z').toString().split('\0').filter(Boolean);
const current = currentFiles.filter(existsSync).flatMap((path) => {
  const result = scan(readFileSync(path), isAttribution(path));
  return result.categories.length ? [{ path, ...result }] : [];
});
const objects = git('rev-list', '--objects', '--all').toString().trim().split('\n');
const paths = new Map(objects.map((line) => {
  const [sha, ...parts] = line.split(' ');
  return [sha, parts.join(' ')];
}));
const types = execFileSync('git', ['cat-file', '--batch-check'], {
  input: [...paths.keys()].join('\n') + '\n',
}).toString().trim().split('\n');
const blobIds = types.filter((line) => line.split(' ')[1] === 'blob').map((line) => line.split(' ')[0]);
const contents = execFileSync('git', ['cat-file', '--batch'], {
  input: blobIds.join('\n') + '\n', maxBuffer: 32 * 1024 * 1024,
});
const historical = [];
const binaryObjects = [];
const blobs = blobIds.length;
let offset = 0;
for (const sha of blobIds) {
  const end = contents.indexOf(10, offset);
  const size = Number(contents.subarray(offset, end).toString().split(' ')[2]);
  const result = scan(contents.subarray(end + 1, end + 1 + size), isAttribution(paths.get(sha)));
  offset = end + 1 + size + 1;
  const path = paths.get(sha);
  if (result.binary) binaryObjects.push({ sha, path });
  if (result.categories.length) historical.push({ sha, path, categories: result.categories });
}
const identities = git('log', '--all', '--format=%ae%n%ce').toString().trim().split('\n');
const personalIdentities = new Set(identities.filter((value) => value && !isSynthetic(value)));
const messageResult = scan(git('log', '--all', '--format=%B'));
const report = {
  scope: 'Current tracked and untracked nonignored files and all unique blobs, messages and author/committer email metadata reachable from locally fetched refs; matched values are redacted.',
  commits: Number(git('rev-list', '--count', '--all').toString()),
  blobs,
  current,
  historical,
  binaryObjects,
  commitMessageFindings: messageResult.categories,
  nonExampleCommitEmailIdentities: personalIdentities.size,
  attribution: 'Copyright contact addresses in third_party/licenses/ and current/historical web third-party notices are intentionally retained; credential patterns are still checked there.',
  limitations: 'Heuristic scan; does not prove absence of secrets or ownership. Binary assets require separate review. Unreachable objects, other services and browser profiles are outside scope.',
};
console.log(JSON.stringify(report, null, 2));
if (current.some(({ categories }) => categories.some(({ category }) => category !== 'non-example-email-needs-review'))) process.exitCode = 1;
