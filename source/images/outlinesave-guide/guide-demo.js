'use strict';
(() => {
  const card = document.querySelector('[data-guide-demo]');
  const video = card?.querySelector('video');
  if (!video) return;
  const english = /^en(?:-|$)/i.test(document.documentElement?.lang || '');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const description = video.getAttribute('aria-label') || (english ? 'Demo' : '演示');
  let wanted = !motion.matches;
  let over = false;
  let visible = !('IntersectionObserver' in window);
  video.muted = true;
  const syncLabel = () => {
    const action = english ? (video.ended ? 'Replay' : video.paused ? 'Play' : 'Pause') :
      (video.ended ? '重播' : video.paused ? '播放' : '暂停');
    video.setAttribute('aria-label', action + ': ' + description);
  };
  const syncPlayback = () => {
    if (!wanted || over || !visible || document.hidden) {
      if (!video.paused) video.pause();
    } else if (video.paused && !video.ended) {
      video.play().catch(syncLabel);
    }
    syncLabel();
  };
  const toggle = () => {
    wanted = video.paused || video.ended;
    if (wanted && video.ended) video.currentTime = 0;
    over = false;
    syncPlayback();
  };
  video.addEventListener('click', toggle);
  video.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    toggle();
  });
  video.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    over = true;
    syncPlayback();
  });
  video.addEventListener('pointerleave', () => {
    over = false;
    syncPlayback();
  });
  video.addEventListener('play', syncLabel);
  video.addEventListener('pause', syncLabel);
  video.addEventListener('ended', () => {
    wanted = false;
    syncLabel();
  });
  video.addEventListener('error', () => {
    const fallback = card.querySelector('[data-guide-video-fallback]');
    if (fallback) fallback.hidden = false;
  });
  motion.addEventListener?.('change', event => {
    if (event.matches) wanted = false;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  if (matchMedia('(hover: hover)').matches) over = video.matches(':hover');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      syncPlayback();
    }, {threshold: [0, 0.25]}).observe(video);
  }
  syncPlayback();
})();
