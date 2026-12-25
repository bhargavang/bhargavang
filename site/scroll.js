// Ties the marble run to the page: scroll position, project text, project buttons, dragging. Stops: 0 name, 1 to 4 projects, 5 the cup.
// Starts just after the first paint, so building the model never holds up the text
requestAnimationFrame(() => setTimeout(() => {
  const root = document.documentElement, story = document.querySelector('.story'); if (!story || !root.classList.contains('scene')) return;
  const stage = story.querySelector('.story-stage'), { clamp, ease } = window.KIT, LAST = 5, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const steps = [...story.querySelectorAll('.step')], keys = [...story.querySelectorAll('.lift [data-stop]')], canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true'); stage.prepend(canvas);
  // No 3D here, or it stopped working: drop back to the still picture, keeping the reader's place in the page
  const giveUp = () => { const y = scrollY, h = story.offsetHeight; scene = null; root.classList.remove('scene'); if (y > story.offsetTop + h - 10) scrollTo({ top: y - h + story.offsetHeight, behavior: 'instant' }); };
  const copy = story.querySelector('.hero-copy');
  let peek = 0, scene = null, vw = 1, vh = 1, p = 0, yaw = 0, yawTo = 0, tilt = 0, tiltTo = 0, born = 0, bornAt = 0, seen = true, raf = 0, last = 0, stop = -1, sharp = 1, slow = 0;
  try { scene = window.MARBLE(canvas); } catch (e) { scene = null; } if (!scene) return giveUp();
  const span = () => (story.offsetHeight - stage.offsetHeight) / LAST, to = () => clamp((scrollY - story.offsetTop) / span(), 0, LAST);
  const size = () => { if (!scene) return; vw = stage.clientWidth; vh = stage.clientHeight; peek = 1 - 2 * (copy.getBoundingClientRect().bottom - story.getBoundingClientRect().top + 14) / vh; const r = Math.min(devicePixelRatio || 1, vw < 760 ? 2 : 1.75, Math.sqrt(4.2e6 / (vw * vh))) * sharp; canvas.width = Math.round(vw * r); canvas.height = Math.round(vh * r); wake(); };
  const draw = now => {
    raf = 0; if (!scene) return; const gap = now - last, dt = Math.min(.05, gap / 1000), k = reduce ? 1 : 1 - Math.exp(-dt * 8), g = to(); last = now;
    // Slow device: draw fewer pixels
    if (gap < 250) { slow = gap > 26 ? slow + 1 : Math.max(0, slow - 1); if (slow > 14 && sharp > .5) { sharp *= .78; slow = 0; size(); } }
    p += (g - p) * k; yaw += (yawTo - yaw) * k; tilt += (tiltTo - tilt) * k; if (born < 1) { bornAt ||= now; born = reduce ? 1 : clamp((now - bornAt) / 1800); }
    const i = Math.floor(p), h = scene.hold / 2, q = reduce ? Math.round(p) : Math.min(LAST, i + (i ? ease((p - i - h * .8) / (1 - h * 1.6)) : ease((p - .04) / .8))), s = Math.round(q);
    if (s !== stop) { stop = s; yawTo = 0; steps.forEach(e => { const on = +e.dataset.stop === s; e.classList.toggle('on', on); e.inert = !on; }); keys.forEach(e => +e.dataset.stop === s ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current')); const on = s > 0 && s < LAST; stage.classList.toggle('inside', on); stage.classList.toggle('open', on); }
    scene.draw({ q, vw, vh, wide: vw / vh > 1.05, yaw, tilt, peek, born: 1 - (1 - born) ** 3 });
    if (seen && !reduce && (born < 1 || Math.abs(g - p) > .0004 || Math.abs(yawTo - yaw) + Math.abs(tiltTo - tilt) > .001)) wake(); // nothing moving, nothing drawn
  };
  const wake = () => { if (!raf && seen && scene) raf = requestAnimationFrame(draw); };
  keys.forEach(k => k.addEventListener('click', () => scrollTo({ top: story.offsetTop + k.dataset.stop * span() + 1, behavior: reduce ? 'instant' : 'smooth' })));
  // Drag sideways to look around. Up and down still scrolls the page
  let grab = null; stage.addEventListener('pointerdown', e => { if (!e.button && !e.target.closest('button,a,p,h2')) grab = [e.clientX, yawTo]; });
  addEventListener('pointermove', e => { if (grab) yawTo = clamp(grab[1] - (e.clientX - grab[0]) / vw * 2, -.6, .6); else if (e.pointerType === 'mouse' && !reduce) tiltTo = (.5 - e.clientX / innerWidth) * .1; else return; wake(); }, { passive: true });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { grab = null; });
  if (document.fonts) document.fonts.ready.then(size); // the track stays below the name and buttons, whatever their height
  addEventListener('scroll', wake, { passive: true }); new ResizeObserver(size).observe(stage); new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(story);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); giveUp(); });
  p = to(); size();
}));
