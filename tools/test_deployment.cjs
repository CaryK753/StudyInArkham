// 部署环境隔离回归。作者：wwj
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'js/deployment.js'), 'utf8');

function scripts(hostname, { marked = false, pages = false, protocol = 'https:' } = {}) {
  const appended = [];
  const context = {
    location: { hostname, protocol },
    navigator: {},
    document: {
      querySelector: () => marked ? { content: 'vercel' } : null,
      createElement: () => ({}),
      head: { appendChild: element => appended.push(element.src) },
    },
  };
  context.window = context;
  if (pages) context.VN_DEPLOY = { base: '/StudyInArkham/', hash: true };
  vm.runInNewContext(source, context);
  return appended;
}

(async () => {
  assert.deepEqual(scripts('arkham.deltropy.com'), []);
  assert.deepEqual(scripts('localhost', { protocol: 'http:' }), []);
  assert.deepEqual(scripts('127.0.0.1', { protocol: 'http:' }), []);
  assert.deepEqual(scripts('caryk753.github.io', { pages: true }), []);
  assert.deepEqual(scripts('pages.example.com', { pages: true }), []);
  assert.deepEqual(scripts('studyinarkham.vercel.app'), ['/_vercel/insights/script.js']);
  assert.deepEqual(scripts('custom.example.com', { marked: true }), ['/_vercel/insights/script.js']);
  assert.deepEqual(scripts('custom.example.com', { marked: true, pages: true }), []);
  assert.deepEqual(scripts('evil.vercel.app.example.com'), []);

  const middlewareSource = fs.readFileSync(path.join(root, 'middleware.js'), 'utf8');
  const { default: middleware } = await import('data:text/javascript;base64,' + Buffer.from(middlewareSource).toString('base64'));
  const originalFetch = global.fetch;
  global.fetch = async () => new Response(fs.readFileSync(path.join(root, 'index.html'), 'utf8'));
  try {
    for (const pathname of ['/', '/atlas/vol1/1.1', '/play/vol1/1.1']) {
      const response = await middleware(new Request('https://custom.example.com' + pathname));
      const html = await response.text();
      assert(html.includes('<meta name="vn-hosting" content="vercel" />'));
      assert(html.indexOf('name="vn-hosting"') < html.indexOf('src="js/deployment.js'));
      assert.equal(response.status, 200);
    }
  } finally {
    global.fetch = originalFetch;
  }
  assert(!fs.readFileSync(path.join(root, 'index.html'), 'utf8').includes('name="vn-hosting"'));
  console.log('PASS: 9 种部署组合及 3 条 Vercel 路由标记验证');
})().catch(error => { console.error(error); process.exitCode = 1; });
