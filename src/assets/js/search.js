/*
 * Site search. Opens with the Search button, "/" or Ctrl/Cmd+K.
 * Loads assets/search.json on first use, then matches every word of the query
 * against the start of words in each entry (titles count most).
 */
(function () {
  'use strict';
  var dlg = document.getElementById('search-dlg');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  var q = document.getElementById('search-q');
  var list = document.getElementById('search-list');
  var status = document.getElementById('search-status');
  var root = document.body.dataset.root || './';
  var data = null, loading = null, hits = [], active = -1, timer = 0;
  var MAX = 40;
  var WEIGHT = { topic: 6, card: 4, block: 3, note: 2 };
  var KIND = { topic: 'Topic', card: 'Flashcard', block: 'Key box', note: 'Full notes' };

  function norm(s) {
    return String(s || '')
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[₀-₉]/g, function (c) { return String(c.charCodeAt(0) - 0x2080); })
      .replace(/[²³]/g, function (c) { return c === '²' ? '2' : '3'; })
      .toLowerCase().replace(/[^a-z0-9]+/g, ' ');
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function rx(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function load() {
    if (!loading) {
      loading = fetch(root + 'assets/search.json')
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (a) {
          data = a.map(function (e) {
            e.nt = ' ' + norm(e.t) + ' ';
            e.nx = ' ' + norm(e.x) + ' ';
            e.ns = ' ' + norm(e.s + ' ' + e.c) + ' ';
            return e;
          });
        })
        .catch(function () { loading = null; status.textContent = 'Search could not load. Check your connection and try again.'; });
    }
    return loading;
  }

  function find(raw) {
    var nq = norm(raw).trim();
    if (!nq) return [];
    var toks = nq.split(' ');
    var out = [];
    for (var i = 0; i < data.length; i++) {
      var e = data[i], score = 0, ok = true;
      for (var j = 0; j < toks.length; j++) {
        var t = toks[j], w = ' ' + t;
        var inT = e.nt.indexOf(w) >= 0, inX = e.nx.indexOf(w) >= 0, inS = e.ns.indexOf(w) >= 0;
        if (inT || inX || inS) {
          score += (inT ? 10 : 0) + (inX ? 2 : 0) + (inS ? 1 : 0) + (e.nt.indexOf(w + ' ') >= 0 ? 5 : 0);
        } else if (t.length >= 4 && (e.nt.indexOf(t) >= 0 || e.nx.indexOf(t) >= 0)) {
          score += 1; // middle of a word, e.g. "phosphate" in "hydrogenphosphate"
        } else { ok = false; break; }
      }
      if (!ok) continue;
      if (e.nt === ' ' + nq + ' ') score += 25;
      else if (toks.length > 1 && e.nt.indexOf(' ' + nq) >= 0) score += 12;
      else if (toks.length > 1 && e.nx.indexOf(' ' + nq) >= 0) score += 6;
      out.push({ s: score + WEIGHT[e.k], e: e });
    }
    out.sort(function (a, b) { return b.s - a.s; });
    return out;
  }

  function mark(text, toks) {
    var h = esc(text);
    if (!toks.length) return h;
    var re = new RegExp('(^|[^A-Za-z0-9])(' + toks.map(rx).join('|') + ')', 'gi');
    return h.replace(re, '$1<mark>$2</mark>');
  }
  function snippet(text, toks) {
    var low = text.toLowerCase(), at = -1;
    for (var i = 0; i < toks.length && at < 0; i++) at = low.indexOf(toks[i]);
    var start = Math.max(0, at - 50);
    if (start > 0) { var sp = text.indexOf(' ', start); if (sp > 0 && sp < at) start = sp + 1; }
    var s = text.slice(start, start + 170);
    return (start > 0 ? '…' : '') + mark(s, toks) + (start + 170 < text.length ? '…' : '');
  }

  function render() {
    var raw = q.value;
    var toks = norm(raw).trim().split(' ').filter(Boolean);
    active = -1;
    q.removeAttribute('aria-activedescendant');
    if (!toks.length) {
      hits = [];
      list.innerHTML = '';
      q.setAttribute('aria-expanded', 'false');
      status.textContent = 'Search every chapter: drugs, uses, terms, page facts. Try “calamine” or “fluorosis”.';
      return;
    }
    var all = find(raw);
    hits = all.slice(0, MAX);
    q.setAttribute('aria-expanded', String(hits.length > 0));
    status.textContent = !all.length ? 'No matches for “' + raw.trim() + '”. Try fewer or shorter words.' : all.length > MAX ? 'Top ' + MAX + ' of ' + all.length + ' results' : all.length + ' result' + (all.length === 1 ? '' : 's');
    list.innerHTML = hits.map(function (h, i) {
      var e = h.e;
      var meta = [KIND[e.k], e.c, e.k === 'topic' ? '' : e.s, e.p].filter(Boolean).map(esc).join(' · ');
      return '<li role="option" id="sr-' + i + '" aria-selected="false"><a href="' + esc(root + e.u) + '" tabindex="-1">' +
        '<span class="sr-t">' + mark(e.t, toks) + '</span><span class="sr-m">' + meta + '</span>' +
        (e.x ? '<span class="sr-x">' + snippet(e.x, toks) + '</span>' : '') + '</a></li>';
    }).join('');
    if (hits.length) move(0);
  }

  function move(i) {
    if (!hits.length) return;
    if (active >= 0) list.children[active].setAttribute('aria-selected', 'false');
    active = (i + hits.length) % hits.length;
    var li = list.children[active];
    li.setAttribute('aria-selected', 'true');
    q.setAttribute('aria-activedescendant', li.id);
    li.scrollIntoView({ block: 'nearest' });
  }

  function go(i) {
    var h = hits[i];
    if (!h) return;
    var url = new URL(root + h.e.u, location.href);
    dlg.close();
    if (url.pathname === location.pathname && url.hash) {
      if (location.hash === url.hash) window.dispatchEvent(new HashChangeEvent('hashchange'));
      else location.hash = url.hash;
    } else location.href = url.href;
  }

  function open() {
    if (dlg.open) return;
    dlg.showModal();
    q.focus();
    q.select();
    if (!data) status.textContent = 'Loading…';
    load().then(function () { if (data) render(); });
  }

  q.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { if (data) render(); }, 60);
  });
  q.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(active - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); go(active < 0 ? 0 : active); }
  });
  list.addEventListener('click', function (e) {
    var li = e.target.closest('li[role="option"]');
    if (!li || e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    go(Array.prototype.indexOf.call(list.children, li));
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  document.getElementById('search-close').addEventListener('click', function () { dlg.close(); });
  Array.prototype.forEach.call(document.querySelectorAll('[data-search-open]'), function (b) { b.addEventListener('click', open); });
  document.addEventListener('keydown', function (e) {
    var t = e.target, typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); open(); }
    else if (e.key === '/' && !typing && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); open(); }
  });
})();
