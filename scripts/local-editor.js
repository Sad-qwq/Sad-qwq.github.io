'use strict';

// Only registered on the local Hexo server; no editor files enter public/.
const path = require('node:path');
const fs = require('node:fs');
const serveStatic = require('serve-static');

hexo.extend.filter.register('server_middleware', function (app) {
  const clientPath = '/pro/static/js/6671a0ecee4e27.chunk.js';
  const clientFile = path.join(path.dirname(require.resolve('hexo-pro/package.json')), 'www', clientPath.slice(5));
  const patchedClient = require('../tools/editor-client')(fs.readFileSync(clientFile, 'utf8'));
  const previewScript = fs.readFileSync(path.join(hexo.base_dir, 'tools/editor-preview.js'), 'utf8');
  const editorHtml = fs.readFileSync(path.join(path.dirname(require.resolve('hexo-pro/package.json')), 'www/index.html'), 'utf8')
    .replace('</body>', '<script src="/editor-assets/cyanotype-preview.js"></script></body>');
  app.use(function (req, res, next) {
    const pathname = req.url.split('?')[0];
    if (!/^\/(?:pro|hexopro|editor|editor-assets)(?:\/|$)/.test(pathname)) return next();

    const host = req.headers.host || '';
    const localHost = /^(?:127\.0\.0\.1|localhost)(?::\d+)?$/.test(host);
    const origin = req.headers.origin;
    if (!localHost || (origin && origin !== `http://${host}`) || req.headers['sec-fetch-site'] === 'cross-site') {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('This editor is available only on this computer.');
    }
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Frame-Options', 'DENY');
    next();
  });

  app.use('/editor-assets/vditor', serveStatic(path.dirname(require.resolve('vditor/package.json'))));
  app.use(function (req, res, next) {
    const pathname = req.url.split('?')[0];
    if (pathname === '/editor-assets/cyanotype-preview.js') {
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
      return res.end(previewScript);
    }
    if (req.url.split('?')[0] === clientPath) {
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
      return res.end(patchedClient);
    }
    if (/^\/pro(?:\/|$)/.test(pathname) && !pathname.startsWith('/pro/static/') && !/\.[a-z0-9]+$/i.test(pathname)) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(editorHtml);
    }
    if (!/^\/editor\/?(?:\?.*)?$/.test(req.url)) return next();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cyanotype · 本地编辑器</title>
<style>body{font:16px/1.8 system-ui;max-width:600px;margin:15vh auto;padding:24px;color:#30465e}a{color:#527da7}</style>
<main id="cyanotype-local-editor"><h1>Cyanotype 本地编辑器</h1>
<p id="status">正在打开可视化编辑器……</p><a href="/pro/">进入编辑器</a> · <a href="/" target="_blank">查看博客</a></main>
<script>
(async () => {
  localStorage.setItem('hexoProEditorMode', 'wysiwyg');
  localStorage.setItem('hexoProVditorCdn', '/editor-assets/vditor');
  localStorage.setItem('hexoProLinkRedirectEnabled', 'true');
  localStorage.setItem('hexoProCustomDomain', location.origin);
  try {
    const state = await fetch('/hexopro/api/settings/check-first-use').then(r => r.json());
    if (state.code === 0 && state.data.isFirstUse) {
      const auth = await fetch('/hexopro/api/settings/skip-setup', {method:'POST'}).then(r => r.json());
      if (auth.code !== 0 || !auth.data.token) throw new Error('本地初始化失败');
      localStorage.setItem('hexoProToken', auth.data.token);
    }
    if (!localStorage.getItem('cyanotypeEditorImagesReady')) {
      const config = await fetch('/hexopro/api/images/config/set', {
        method:'POST', headers:{'Content-Type':'application/json',
          Authorization:'Bearer ' + (localStorage.getItem('hexoProToken') || '')},
        body:JSON.stringify({storageType:'local',customPath:'images/uploads'})
      }).then(r => r.json());
      if (config.code === 0) localStorage.setItem('cyanotypeEditorImagesReady', '1');
    }
    location.replace('/pro/');
  } catch (error) {
    document.getElementById('status').textContent = '编辑器还在启动，请稍后刷新。' + error.message;
  }
})();
</script></html>`);
  });
}, 1);
