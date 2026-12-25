// Loaded in the head, before the first paint, so the opening never flashes the finished page first.
// The opening and the scroll scenes run only when the visitor allows motion. The opening is skipped for links into the page and for Back.
(function (d) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  d.classList.add('motion');
  var n = performance.getEntriesByType('navigation')[0];
  if (location.hash || (n && n.type === 'back_forward')) return;
  if (n && n.type === 'reload') history.scrollRestoration = 'manual';
  d.classList.add('intro');
})(document.documentElement);
