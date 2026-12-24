// Writes src/data/post-dates.json: { "<lang>/<slug>": { created, updated } } from git history.
// Missing git / uncommitted file -> the key is simply left out and the site falls back to front-matter.
import { execSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
const root = 'src/content/blog', out = {};
const git = (a) => { try { return execSync('git ' + a, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; } };
if (git('rev-parse --is-inside-work-tree') === 'true') {
  if (git('rev-parse --is-shallow-repository') === 'true') console.warn('[gitdates] shallow clone: set fetch-depth: 0 in the workflow for correct dates');
  const dirs = fs.existsSync(root) ? fs.readdirSync(root).filter(d => fs.statSync(path.join(root, d)).isDirectory()) : [];
  for (const lang of dirs) for (const f of fs.readdirSync(path.join(root, lang))) {
    if (!f.endsWith('.md')) continue;
    const log = git(`log --follow --format=%aI -- "${path.join(root, lang, f)}"`).split('\n').filter(Boolean);
    if (log.length) out[`${lang}/${f.replace(/\.md$/, '')}`] = { created: log[log.length - 1], updated: log[0] };
  }
}
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/post-dates.json', JSON.stringify(out, null, 1));
console.log(`[gitdates] ${Object.keys(out).length} posts dated from git`);
