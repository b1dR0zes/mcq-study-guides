/*
 * Site behaviour shared by every page: theme, chapter menu, study layers,
 * Hide and Recall, Full Notes deep links, and topic status.
 * Progress lives in localStorage under "mcq:v1:" keys. Nothing leaves the browser.
 */
(function () {
  'use strict';

  var PREFIX = 'mcq:v1:';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Storage ---------- */
  var store = {
    get: function (name, fallback) {
      try {
        var raw = localStorage.getItem(PREFIX + name);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (name, value) {
      try { localStorage.setItem(PREFIX + name, JSON.stringify(value)); } catch (e) { /* storage full or blocked */ }
    }
  };

  /* ---------- Theme ---------- */
  var root = document.documentElement;
  function applyTheme(theme) {
    root.dataset.theme = theme;
    $$('[data-theme-set]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.themeSet === theme)); });
  }
  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  $$('[data-theme-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.dataset.themeSet;
      applyTheme(t);
      try { localStorage.setItem(PREFIX + 'theme', t); } catch (e) { /* ignore */ }
    });
  });

  /* ---------- Chapter menu (phones) ---------- */
  var side = $('#side');
  var scrim = $('#scrim');
  var menuBtn = $('#menu-btn');
  function setMenu(open) {
    if (!side) return;
    side.classList.toggle('open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
    if (scrim) {
      if (open) {
        scrim.hidden = false;
        requestAnimationFrame(function () { scrim.classList.add('open'); });
      } else {
        scrim.classList.remove('open');
        setTimeout(function () { if (!side.classList.contains('open')) scrim.hidden = true; }, 220);
      }
    }
    if (open) {
      var first = $('.nav-list a[aria-current="page"]', side) || $('a', side);
      if (first) first.focus();
    } else if (menuBtn && side.contains(document.activeElement)) {
      menuBtn.focus();
    }
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!side.classList.contains('open')); });
  if (scrim) scrim.addEventListener('click', function () { setMenu(false); });
  $$('.side-close').forEach(function (b) { b.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && side && side.classList.contains('open')) setMenu(false);
  });

  /* ---------- Study layers: Quick Review / Full Notes ---------- */
  var tabs = $$('.layer-tabs [role="tab"]');
  var layers = $$('.layer[data-layer]');
  function showLayer(name, focusTab) {
    if (!tabs.length) return;
    tabs.forEach(function (t) {
      var on = t.dataset.layer === name;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    layers.forEach(function (l) { l.hidden = l.dataset.layer !== name; });
  }
  if (tabs.length) {
    showLayer('qr');
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        showLayer(t.dataset.layer);
        var url = location.pathname + location.search + (t.dataset.layer === 'fn' ? '#full-notes' : '');
        history.replaceState(null, '', url);
      });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var next = tabs[(i + d + tabs.length) % tabs.length];
        showLayer(next.dataset.layer, true);
      });
    });
  }

  /* Deep links: a hash pointing anywhere inside Full Notes opens that tab and its section. */
  function followHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var target = document.getElementById(id);
    if (!target) return;
    var layer = target.closest('.layer[data-layer]');
    if (layer) showLayer(layer.dataset.layer);
    var d = target.closest('details');
    while (d) {
      d.open = true;
      d = d.parentElement && d.parentElement.closest('details');
    }
    if (target.tagName === 'DETAILS') target.open = true;
    requestAnimationFrame(function () {
      target.scrollIntoView({ block: 'start' });
      if (target.id !== 'full-notes' && target.id !== 'quick-review') {
        var mark = target.tagName === 'DETAILS' ? target.querySelector('summary') || target : target;
        mark.classList.remove('flash');
        void mark.offsetWidth;
        mark.classList.add('flash');
      }
    });
  }
  window.addEventListener('hashchange', followHash);
  followHash();

  /* ---------- Expand all (Full Notes) ---------- */
  var expandBtn = $('#expand-all');
  if (expandBtn) {
    var notes = $$('details.note');
    var sync = function () {
      var allOpen = notes.length && notes.every(function (n) { return n.open; });
      expandBtn.textContent = allOpen ? 'Collapse all' : 'Expand all';
      expandBtn.setAttribute('aria-pressed', String(Boolean(allOpen)));
    };
    expandBtn.addEventListener('click', function () {
      var open = !notes.every(function (n) { return n.open; });
      notes.forEach(function (n) { n.open = open; });
      sync();
    });
    notes.forEach(function (n) { n.addEventListener('toggle', sync); });
    sync();
  }

  /* ---------- Hide and Recall ---------- */
  function setRecall(zone, on) {
    zone.classList.toggle('recall-on', on);
    $$('.rc', zone).forEach(function (el) {
      el.classList.remove('shown');
      if (on) {
        el.tabIndex = 0;
        el.setAttribute('role', 'button');
        el.setAttribute('aria-label', 'Hidden answer. Press to reveal.');
      } else {
        el.removeAttribute('tabindex');
        el.removeAttribute('role');
        el.removeAttribute('aria-label');
      }
    });
    $$('[data-recall]', zone).forEach(function (b) { labelRecallBtn(b, on); });
  }
  function labelRecallBtn(b, on) {
    b.setAttribute('aria-pressed', String(on));
    var span = $('span', b);
    if (span) span.textContent = on ? 'Show all' : b.dataset.label;
    var use = $('use', b);
    if (use) use.setAttribute('href', on ? '#i-eye' : '#i-eye-off');
  }
  function reveal(el) {
    el.classList.add('shown');
    el.removeAttribute('role');
    el.removeAttribute('aria-label');
    el.removeAttribute('tabindex');
  }
  $$('[data-recall]').forEach(function (b) {
    b.addEventListener('click', function () {
      var zone = document.getElementById(b.dataset.recall);
      if (zone) setRecall(zone, !zone.classList.contains('recall-on'));
      syncRecallAll();
    });
  });
  /* Each "Hide all answers" button covers its own section (or layer, or the page). */
  var recallAlls = $$('[data-recall-all]');
  function scopeOf(btn) { return btn.closest('[data-recall-scope]') || btn.closest('.layer') || document; }
  function syncRecallAll() {
    recallAlls.forEach(function (btn) {
      var zones = $$('[data-recall-zone]', scopeOf(btn));
      var on = zones.length > 0 && zones.every(function (z) { return z.classList.contains('recall-on'); });
      btn.setAttribute('aria-pressed', String(on));
      var span = $('span', btn);
      if (span) span.textContent = on ? 'Show all answers' : 'Hide all answers';
      var use = $('use', btn);
      if (use) use.setAttribute('href', on ? '#i-eye' : '#i-eye-off');
    });
  }
  recallAlls.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var on = btn.getAttribute('aria-pressed') !== 'true';
      $$('[data-recall-zone]', scopeOf(btn)).forEach(function (z) { setRecall(z, on); });
      syncRecallAll();
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var el = e.target.closest('.recall-on .rc:not(.shown)');
    // Tapping a drawing in a figure grid reveals its label too.
    var item = !el && e.target.closest('.recall-on .fitem');
    if (item) el = item.querySelector('.rc:not(.shown)');
    // Anion test tiles: tapping the tube or any hidden part reveals the whole test.
    var tile = e.target.closest('.recall-on .an-t');
    if (tile) { $$('.rc:not(.shown)', tile).forEach(reveal); return; }
    if (el) reveal(el);
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('rc') && e.target.closest('.recall-on') && !e.target.classList.contains('shown')) {
      e.preventDefault();
      reveal(e.target);
    }
  });

  /* ---------- Topic status: New / Learning / Mastered ---------- */
  var LABELS = { new: 'New', learning: 'Learning', mastered: 'Mastered' };
  var indexEl = $('#chapter-index');
  var chapterIndex = {};
  if (indexEl) {
    try { chapterIndex = JSON.parse(indexEl.textContent).topics || {}; } catch (e) { chapterIndex = {}; }
  }
  function statusOf(key) {
    var manual = store.get('status', {})[key];
    return LABELS[manual] ? manual : autoStatus(key);
  }
  function paintStatus() {
    $$('svg.st[data-topic-key]').forEach(function (svg) {
      var s = statusOf(svg.dataset.topicKey);
      svg.setAttribute('class', 'st st-' + s);
      svg.setAttribute('aria-label', LABELS[s]);
      var use = $('use', svg);
      if (use) use.setAttribute('href', '#i-' + s);
    });
    $$('select[data-status-select]').forEach(function (sel) {
      var manual = store.get('status', {})[sel.dataset.statusSelect];
      sel.value = LABELS[manual] ? manual : 'auto';
      var autoOpt = $('option[value="auto"]', sel);
      if (autoOpt) autoOpt.textContent = 'Auto · ' + LABELS[autoStatus(sel.dataset.statusSelect)];
    });
  }
  $$('select[data-status-select]').forEach(function (sel) {
    sel.addEventListener('change', function () {
      var all = store.get('status', {});
      if (sel.value === 'auto') delete all[sel.dataset.statusSelect];
      else all[sel.dataset.statusSelect] = sel.value;
      store.set('status', all);
      paintStatus();
    });
  });

  // Opening a topic's study page counts as starting it.
  var topicPage = $('[data-topic-page]');
  if (topicPage) {
    var opened = store.get('opened', {});
    if (!opened[topicPage.dataset.topicPage]) {
      opened[topicPage.dataset.topicPage] = Date.now();
      store.set('opened', opened);
    }
  }
  /* Chapter page: the sidebar marks the section being read. */
  var secs = $$('[data-topic-sec]');
  if (secs.length && 'IntersectionObserver' in window) {
    var spyLinks = $$('[data-spy]');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          spyLinks.forEach(function (a) {
            if (a.dataset.spy === en.target.id) a.setAttribute('aria-current', 'location');
            else a.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  }
  paintStatus();


  /* ---------- Coverage checklist ticks (keyed by text hash) ---------- */
  var covBoxes = $$('input[data-cov]');
  if (covBoxes.length) {
    var covCount = $('[data-cov-count]');
    var syncCov = function () {
      var n = covBoxes.filter(function (b) { return b.checked; }).length;
      if (covCount) covCount.textContent = n + ' of ' + covBoxes.length + ' facts ticked';
    };
    var ticks = store.get('cov', {});
    covBoxes.forEach(function (b) {
      b.checked = Boolean(ticks[b.dataset.cov]);
      b.addEventListener('change', function () {
        var t = store.get('cov', {});
        if (b.checked) t[b.dataset.cov] = 1; else delete t[b.dataset.cov];
        store.set('cov', t);
        syncCov();
      });
    });
    syncCov();
  }

  // Shared with quiz.js.
  /* ---------- Sound: soft chimes made with Web Audio, quiet by default ---------- */
  var sfx = (function () {
    var on = store.get('sound', true) !== false;
    var ctx = null, out = null;
    var btn = document.getElementById('sound-btn');
    function paint() {
      if (!btn) return;
      btn.setAttribute('aria-pressed', String(on));
      btn.title = on ? 'Sound on: click to mute' : 'Sound off: click to turn on';
    }
    function audio() {
      if (!ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        out = ctx.createGain();
        out.gain.value = 0.16;
        out.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    /* One marimba-like note: a sine with a quiet octave partial and a fast exponential decay. */
    function note(freq, at, len, vol) {
      var c = audio(); if (!c) return;
      var t = c.currentTime + (at || 0);
      [[1, 1], [4, 0.12]].forEach(function (h) {
        var o = c.createOscillator(), g = c.createGain();
        o.type = 'sine';
        o.frequency.value = freq * h[0];
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime((vol || 1) * h[1], t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (len || 0.5) / (h[0] > 1 ? 3 : 1));
        o.connect(g); g.connect(out);
        o.start(t); o.stop(t + (len || 0.5) + 0.05);
      });
    }
    var SOUNDS = {
      correct: function () { note(659.25, 0, 0.45, 0.8); note(987.77, 0.09, 0.6, 0.7); },
      wrong: function () { note(196, 0, 0.22, 0.7); note(174.61, 0.12, 0.3, 0.6); },
      flip: function () { note(523.25, 0, 0.18, 0.35); },
      finish: function () { [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { note(f, i * 0.09, 0.7, 0.6); }); },
      milestone: function () { note(783.99, 0, 0.35, 0.6); note(1174.66, 0.07, 0.55, 0.55); }
    };
    function play(name) {
      if (!on || !SOUNDS[name]) return;
      try { SOUNDS[name](); } catch (e) { /* audio blocked */ }
    }
    paint();
    if (btn) btn.addEventListener('click', function () {
      on = !on;
      store.set('sound', on);
      paint();
      if (on) play('flip');
    });
    return { play: play };
  })();

  /* ---------- Desktop: hide or show the chapter menu (remembered) ---------- */
  var sideToggle = document.getElementById('side-toggle');
  if (sideToggle) {
    var paintSide = function () {
      var closed = document.documentElement.classList.contains('side-closed');
      var label = closed ? 'Show chapter menu' : 'Hide chapter menu';
      sideToggle.setAttribute('aria-expanded', String(!closed));
      sideToggle.setAttribute('aria-label', label);
      sideToggle.title = label;
    };
    sideToggle.addEventListener('click', function () {
      var closed = document.documentElement.classList.toggle('side-closed');
      try { localStorage.setItem('mcq:v1:sideClosed', closed ? '1' : '0'); } catch (e) { /* ignore */ }
      paintSide();
    });
    paintSide();
  }

  /* Home: a random crying panda beside each subject, no two alike while there are enough. */
  var pandas = $$('img[data-panda]');
  if (pandas.length) {
    var pool = [1, 2, 3, 4, 5];
    for (var pi = pool.length - 1; pi > 0; pi--) {
      var pj = Math.floor(Math.random() * (pi + 1));
      var tmp = pool[pi]; pool[pi] = pool[pj]; pool[pj] = tmp;
    }
    pandas.forEach(function (img, i) {
      img.src = img.getAttribute('src').replace(/p\d\.png$/, 'p' + pool[i % pool.length] + '.png');
    });
  }

  /* Compound names: switch between the by-element and by-use groupings. */
  $$('[data-views]').forEach(function (box) {
    var btns = $$('[data-view-btn]', box);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        $$('[data-view]', box).forEach(function (sec) { sec.hidden = sec.dataset.view !== b.dataset.viewBtn; });
      });
    });
  });

  window.MCQ = { sfx: sfx, store: store, statusOf: statusOf, labels: LABELS, paintStatus: paintStatus };
})();
