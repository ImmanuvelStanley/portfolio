// The artwork is static at rest. Only the three composited layers move.
(() => {
  'use strict';
  const stage = document.querySelector('.stage');
  const layers = [...stage.querySelectorAll('.desk, .insights, .code-tile')];
  const interactive = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const depth = [-5,12,20];
  let bounds, frame = 0, dx = 0, dy = 0;

  function paint() {
    frame = 0;
    layers.forEach((layer,i) => {
      layer.style.transform = 'translate3d(' + dx*depth[i] + 'px,' + dy*depth[i] + 'px,0)';
    });
  }
  function move(e) {
    if (!interactive.matches || e.pointerType === 'touch') return;
    if (!bounds) bounds = stage.getBoundingClientRect();
    dx = (e.clientX - bounds.left) / bounds.width * 2 - 1;
    dy = (e.clientY - bounds.top) / bounds.height * 2 - 1;
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function reset() {
    if (!bounds) return;
    bounds = null;
    cancelAnimationFrame(frame);
    frame = 0;
    for (const layer of layers) layer.style.removeProperty('transform');
  }
  stage.addEventListener('pointermove',move,{passive:true});
  stage.addEventListener('pointerleave',reset);
  stage.addEventListener('pointercancel',reset);
  interactive.addEventListener('change',reset);
  window.addEventListener('blur',reset);
  window.addEventListener('scroll',reset,{passive:true});
  window.addEventListener('resize',reset);
})();
