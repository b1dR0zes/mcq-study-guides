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
  var recallAll = $('[data-recall-all]');
  function syncRecallAll() {
    if (!recallAll) return;
    var scope = recallAll.closest('.layer') || document;
    var zones = $$('[data-recall-zone]', scope);
    var on = zones.length > 0 && zones.every(function (z) { return z.classList.contains('recall-on'); });
    recallAll.setAttribute('aria-pressed', String(on));
    var span = $('span', recallAll);
    if (span) span.textContent = on ? 'Show all answers' : 'Hide all answers';
    var use = $('use', recallAll);
    if (use) use.setAttribute('href', on ? '#i-eye' : '#i-eye-off');
  }
  if (recallAll) {
    recallAll.addEventListener('click', function () {
      var scope = recallAll.closest('.layer') || document;
      var on = recallAll.getAttribute('aria-pressed') !== 'true';
      $$('[data-recall-zone]', scope).forEach(function (z) { setRecall(z, on); });
      syncRecallAll();
    });
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var el = e.target.closest('.recall-on .rc:not(.shown)');
    // Tapping a drawing in a figure grid reveals its label too.
    var item = !el && e.target.closest('.recall-on .fitem');
    if (item) el = item.querySelector('.rc:not(.shown)');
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

  /**
   * Auto rule: Mastered = every question in the topic last answered correctly and
   * answered correctly at least twice. Learning = topic opened or any question tried.
   * New = neither. A manual choice in the status menu overrides the rule.
   */
  function autoStatus(key) {
    var ids = chapterIndex[key] || [];
    var attempts = store.get('attempts', {});
    var opened = store.get('opened', {});
    var tried = ids.some(function (id) { return attempts[id]; });
    var mastered = ids.length > 0 && ids.every(function (id) {
      var a = attempts[id];
      return a && a.last === true && a.c >= 2;
    });
    if (mastered) return 'mastered';
    if (tried || opened[key]) return 'learning';
    return 'new';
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
  window.MCQ = { store: store, statusOf: statusOf, labels: LABELS, paintStatus: paintStatus };
})();
