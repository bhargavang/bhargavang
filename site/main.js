// Portfolio page: nav letters, copy email, card videos, project detail sheets with carousels, scroll reveals.
// The page reads fine without this file; it only adds these touches.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hover = window.matchMedia('(hover: hover)').matches;

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var nav = document.querySelector('.nav');
  var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Split nav labels into letters (screen readers keep the aria-label)
  document.querySelectorAll('.nav nav a:not(.gh)').forEach(function (a) {
    var text = a.textContent.trim();
    a.setAttribute('aria-label', text);
    a.classList.add('split');
    a.innerHTML = text.split('').map(function (ch, i) {
      return '<span aria-hidden="true" style="transition-delay:' + (i * 25) + 'ms">' + ch + '</span>';
    }).join('');
  });

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () { btn.textContent = 'Copied ✓'; setTimeout(function () { btn.textContent = label; }, 1800); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, function () { window.prompt('Copy this email:', text); });
      else window.prompt('Copy this email:', text);
    });
  });

  var play = function (v) { v.preload = 'auto'; var p = v.play(); if (p && p.catch) p.catch(function () {}); };

  // Card videos: play on hover with a mouse; on touch screens, while the card is on screen.
  var cardVideos = document.querySelectorAll('.card video');
  if (!reduce) {
    if (hover) {
      cardVideos.forEach(function (v) {
        var card = v.closest('.card');
        card.addEventListener('mouseenter', function () { play(v); });
        card.addEventListener('mouseleave', function () { v.pause(); });
      });
    } else if ('IntersectionObserver' in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.isIntersecting ? play(e.target) : e.target.pause(); });
      }, { threshold: 0.5 });
      cardVideos.forEach(function (v) { vio.observe(v); });
    }
  } // with reduced motion the cards keep their picture; the video, with controls, is in the project details

  // Project detail sheets
  document.querySelectorAll('dialog.case').forEach(function (dlg) {
    var slides = dlg.querySelector('.slides');
    var dots = dlg.querySelector('.dots');
    var items = slides ? Array.prototype.slice.call(slides.children) : [];
    var setCurrent = function (i) {
      Array.prototype.forEach.call(dots.children, function (d, k) { d.setAttribute('aria-current', String(k === i)); });
      items.forEach(function (el, k) { if (el.tagName === 'VIDEO') { if (k === i && dlg.open && !reduce) play(el); else el.pause(); } });
    };
    items.forEach(function (el, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', 'Show slide ' + (i + 1));
      b.addEventListener('click', function () { slides.scrollTo({ left: slides.clientWidth * i, behavior: reduce ? 'auto' : 'smooth' }); });
      dots.appendChild(b);
    });
    if (slides) {
      var t;
      slides.addEventListener('scroll', function () {
        clearTimeout(t);
        t = setTimeout(function () { setCurrent(Math.round(slides.scrollLeft / slides.clientWidth)); }, 80);
      }, { passive: true });
      if (reduce) items.forEach(function (el) { if (el.tagName === 'VIDEO') el.controls = true; });
    }
    dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); // click on the dimmed backdrop
    dlg.addEventListener('close', function () { items.forEach(function (el) { if (el.tagName === 'VIDEO') el.pause(); }); });
    dlg.__open = function () {
      items.forEach(function (el) { if (el.dataset.poster) el.poster = el.dataset.poster; }); // only downloaded once opened
      dlg.showModal();
      dlg.querySelector('.case-scroll').scrollTop = 0;
      if (slides) { slides.scrollLeft = 0; setCurrent(0); }
    };
  });
  // Clicking a project card (or its "View project details" button) opens its sheet.
  // Only the small round icons are real links out to the live site and GitHub.
  var openSheet = function (id) { var dlg = document.getElementById(id); if (dlg && dlg.showModal) dlg.__open(); };
  document.querySelectorAll('button[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () { openSheet(btn.getAttribute('data-open')); });
  });
  document.querySelectorAll('.card[data-open]').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      openSheet(card.getAttribute('data-open'));
    });
  });

  // Tool logo ring: a pause button (touch screens can't hover), and no spinning while it's off screen
  var ringBox = document.querySelector('.icons-r');
  var ringBtn = document.querySelector('.ring-toggle');
  if (ringBox && ringBtn && !reduce) {
    var userPaused = false, offscreen = false;
    var syncRing = function () {
      ringBox.classList.toggle('paused', userPaused || offscreen);
      ringBtn.setAttribute('aria-pressed', String(userPaused));
    };
    ringBtn.hidden = false;
    ringBtn.addEventListener('click', function () { userPaused = !userPaused; syncRing(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { offscreen = !entries[0].isIntersecting; syncRing(); }).observe(ringBox);
    }
  }

  // Content arrives as you scroll: each piece waits until it is on screen, and pieces that arrive together follow one another
  if (reduce || !('IntersectionObserver' in window)) return;
  var parts = [];
  document.querySelectorAll('.reveal').forEach(function (el) {
    if (el.matches('.statement')) { splitWords(el); parts.push(el); return; }
    var kids = el.matches('.box') ? el.querySelectorAll('h3, li, p') : el.children;
    Array.prototype.forEach.call(kids, function (k) {
      if (k.tagName === 'H2') k.innerHTML = '<span class="rise">' + k.innerHTML + '</span>';
      parts.push(k);
    });
  });
  parts.forEach(function (el) { el.classList.add('rv'); });

  function splitWords(el) {
    var n = 0, walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    texts.forEach(function (t) {
      var frag = document.createDocumentFragment();
      t.data.split(/(\s+)/).forEach(function (bit) {
        if (!bit.trim()) { frag.append(bit); return; }
        var w = document.createElement('span');
        w.className = 'w'; w.style.setProperty('--w', n++); w.textContent = bit;
        frag.append(w);
      });
      t.replaceWith(frag);
    });
  }

  var show = function (els) {
    var step = 0;
    els.forEach(function (el) {
      if (el.getBoundingClientRect().bottom > 0) el.style.setProperty('--d', Math.min(step++, 8) * 70 + 'ms');
      io.unobserve(el);
      // Pictures wait until they are downloaded and ready to draw, so they never stutter or uncover an empty box
      var img = el.matches('.media') && el.querySelector('img');
      var go = function () { requestAnimationFrame(function () { el.classList.add('in'); }); };
      if (img && img.decode) img.decode().then(go, go); else el.classList.add('in');
    });
  };
  // The tall top margin counts anything already scrolled past as arrived, so a jump down the page leaves no gaps
  var io = new IntersectionObserver(function (entries) {
    show(entries.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; }));
  }, { rootMargin: '100000px 0px -4% 0px' });
  parts.forEach(function (el) { io.observe(el); });
  // At the very bottom there is nothing left to scroll, so show whatever remains
  window.addEventListener('scroll', function () {
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) show(parts.filter(function (el) { return !el.classList.contains('in'); }));
  }, { passive: true });
})();
