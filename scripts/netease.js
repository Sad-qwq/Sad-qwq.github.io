'use strict';

// Embed the official NetEase player without a third-party music API.
hexo.extend.tag.register('netease', function (args) {
  const songId = args[0];
  if (args.length !== 1 || !/^[1-9]\d*$/.test(songId || '')) {
    throw new Error('网易云音乐标签需要一个歌曲 ID，例如：{% netease 2727891411 %}');
  }

  const playerUrl = `https://music.163.com/outchain/player?type=2&amp;id=${songId}&amp;auto=0&amp;height=66`;

  return '<div class="netease-player">' +
    `<iframe src="${playerUrl}" title="网易云音乐播放器" width="420" height="86" loading="lazy" frameborder="0"></iframe>` +
    '</div>';
});
