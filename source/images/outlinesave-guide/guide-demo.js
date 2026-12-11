'use strict';

(() => {
  const card = document.querySelector('[data-guide-demo]');
  if (!card) return;
  const video = card.querySelector('video');
  const button = card.querySelector('[data-guide-play]');
  if (!video || !button) return;
  const english = /^en(?:-|$)/i.test(document.documentElement?.lang || '');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let wanted = !motion.matches;
  let over = false;
  let visible = !('IntersectionObserver' in window);
  video.muted = true;
  const syncLabel = () => {
    button.textContent = video.paused ? (button.dataset?.playLabel || (english ? 'Play demo' : '播放演示')) : (button.dataset?.pauseLabel || (english ? 'Pause demo' : '暂停演示'));
  };
  const syncPlayback = () => {
    if (!wanted || over || !visible || document.hidden) {
      if (!video.paused) video.pause();
    } else if (video.paused) {
      video.play().catch(syncLabel);
    }
    syncLabel();
  };
  video.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    over = true;
    syncPlayback();
  });
  video.addEventListener('pointerleave', () => {
    over = false;
    syncPlayback();
  });
  button.addEventListener('click', () => {
    wanted = video.paused;
    syncPlayback();
  });
  video.addEventListener('play', syncLabel);
  video.addEventListener('pause', syncLabel);
  video.addEventListener('error', () => {
    button.hidden = true;
    const fallback = card.querySelector('[data-guide-video-fallback]');
    if (fallback) fallback.hidden = false;
  });
  motion.addEventListener?.('change', event => {
    if (event.matches) wanted = false;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  if (matchMedia('(hover: hover)').matches) over = video.matches(':hover');
  button.hidden = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      syncPlayback();
    }, {threshold: [0, 0.25]}).observe(video);
  }
  syncPlayback();
})();
