(() => {
  'use strict';
  const link = document.createElement('a');
  link.textContent = '博客预览 ↗';
  link.href = '/';
  link.target = '_blank';
  link.rel = 'noopener';
  link.title = '在新标签页查看当前文章的 Butterfly 排版';
  link.style.cssText = 'position:fixed;right:24px;bottom:20px;z-index:1000;padding:9px 16px;border:1px solid #cedceb;border-radius:8px;background:#fff;color:#426c96;font:14px/1.5 system-ui;text-decoration:none;box-shadow:0 3px 14px #30465e15';
  const update = () => {
    link.href = '/';
    const match = location.pathname.match(/^\/pro\/(?:post|page)\/(.+)$/);
    if (!match) return;
    try {
      const bytes = Uint8Array.from(atob(decodeURIComponent(match[1])), c => c.charCodeAt(0));
      const url = new URL(new TextDecoder().decode(bytes));
      link.href = new URL(url.pathname + url.search + url.hash, location.origin).href;
    } catch (_) { /* Other editor screens link to the blog home. */ }
  };
  link.addEventListener('pointerenter', update);
  link.addEventListener('focus', update);
  link.addEventListener('click', update);
  document.body.append(link);
  update();
})();
