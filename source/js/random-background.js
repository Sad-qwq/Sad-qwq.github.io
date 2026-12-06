(() => {
  // Select once before the body renders, sharing the image across page surfaces.
  const backgrounds = ['/img/background-1.webp', '/img/background-2.webp'];
  const selected = backgrounds[Math.floor(Math.random() * backgrounds.length)];
  document.documentElement.style.setProperty('--cyanotype-background', `url("${selected}")`);
})();
