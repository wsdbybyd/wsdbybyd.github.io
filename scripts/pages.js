const fs = require('node:fs');
const path = require('node:path');

hexo.extend.helper.register('essay', post =>
  post.categories.toArray().some(c => ['思考', '测试', '随笔', 'Essay'].includes(c.name)));

hexo.extend.generator.register('academic', function (locals) {
  const font = path.join(this.base_dir, 'node_modules/@fontsource-variable/outfit');
  const posts = locals.posts.sort('-date');
  return [
    {path: 'index.html', layout: 'home', data: {home: true}},
    {path: 'zh/index.html', layout: 'home', data: {home: true, zh: true}},
    {path: 'blog/essay/index.html', layout: 'blog', data: {essayList: true, posts}},
    {path: 'assets/outfit.woff2', data: () => fs.createReadStream(path.join(font, 'files/outfit-latin-wght-normal.woff2'))},
    {path: 'assets/outfit-license.txt', data: fs.readFileSync(path.join(font,'LICENSE'), 'utf8')},
    {path: '.nojekyll', data: ''},
    ...['page/2/', 'page/3/', 'links/', 'tags/', 'categories/'].map(p => ({
      path: p+'index.html', layout: 'archive', data: {posts, legacy: p}
    }))
  ];
});

