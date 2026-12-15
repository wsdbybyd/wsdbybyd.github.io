// Keep the deployment checkout separate from Hexo's disposable public/ directory.
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const repository='https://github.com/wsdbybyd/wsdbybyd.github.io.git';
function git(...args) {
  return execFileSync('git',['-C','.publish',...args],{encoding:'utf8'}).trim();
}
if (!fs.existsSync('.publish')) {
  execFileSync('git',['clone','--branch','main',repository,'.publish'],{stdio:'inherit'});
}
if (!fs.existsSync('.publish/.git') || git('remote','get-url','origin') !== repository ||
    git('branch','--show-current') !== 'main' || git('status','--porcelain'))
  throw new Error('Check .publish branch, origin and local changes before publishing.');
git('pull','--ff-only','origin','main');
if (git('rev-parse','HEAD') !== git('rev-parse','origin/main'))
  throw new Error('Unpublished commits in .publish. Review before pushing.');
const existing = git('ls-files','-z').split('\0').filter(Boolean);
// Retain historical Fluid assets and search indexes so existing public URLs continue to resolve.
const historical = /^(css\/|js\/|img\/|(?:xml\/)?local-search\.xml$)/;
const obsolete = existing.filter(file=> !historical.test(file) && !fs.existsSync('public/'+file));
if (obsolete.length)
  throw new Error('Review files missing from this build before removing them in .publish: '+obsolete.join(', '));
fs.cpSync('public','.publish',{recursive:true});
git('add','-A');
if (git('status','--porcelain')) {
  git('commit','-m','Publish academic homepage and blog');
  git('push','origin','main');
}
console.log('Published main at '+git('rev-parse','--short','HEAD'));

