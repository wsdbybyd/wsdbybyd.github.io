const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve('public');
const files = fs.readdirSync(root, {recursive:true, withFileTypes:true})
  .filter(f => f.isFile()).map(f => path.relative(root, path.join(f.parentPath,f.name)).replaceAll('\\','/'));
const pages = files.filter(f => f.endsWith('.html'));
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const links = new Set(files);
const posts = pages.filter(f => /^20\d\d\/\d\d\/\d\d\/.+\/index.html$/.test(f));
const entries = archive => Array.from(read(archive).matchAll(/class="entry" href="([^"]+)"/g),
  m=> decodeURIComponent(m[1].replaceAll('&amp;','&')).slice(1)+'index.html');
const tech = entries('blog/index.html'), essays = entries('blog/essay/index.html');
assert(tech.length && essays.length);
assert.deepEqual([...tech,...essays].sort(), posts.sort(), 'Check blog classification');
assert(posts.length >= 26, 'Missing migrated posts');
for (const f of ['index.html','zh/index.html','assets/Mingkang-Lu-CV.pdf','.nojekyll']) assert(links.has(f),f);
for (const f of pages) {
  const html = read(f);
  assert(!/github_pat_[a-zA-Z0-9_]{20}|gh[pousr]_[a-zA-Z0-9]{20}|BEGIN [A-Z ]*PRIVATE KEY|file:\/\/\//.test(html), f);
  for (const [,url] of html.matchAll(/\b(?:src|href)="([^"]*)"/g)) {
    if (/^(?:https?:|mailto:|data:|#|\/\/)/.test(url)) continue;
    const target = new URL(url.replaceAll('&amp;','&'), 'https://wsdbybyd.github.io/'+f);
    const local = decodeURIComponent(target.pathname.slice(1)).replace(/(^|\/)$/, '$1index.html');
    assert(links.has(local), f+' -> '+local);
    if (target.hash && ['index.html','zh/index.html'].includes(local))
      assert(read(local).includes('id="'+target.hash.slice(1)+'"'),url);
  }
}
for (const [,file] of read('assets/site.css').matchAll(/url\(([^)]+)\)/g))
  assert(links.has('assets/'+file),file);
console.log('Checked '+pages.length+' pages, '+tech.length+' tech posts, '+essays.length+' essays and all internal page links.');

