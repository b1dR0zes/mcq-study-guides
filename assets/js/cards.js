/*
 * Flashcards with spaced repetition (Leitner boxes).
 * "Got it" moves a card up one box; it comes back after 1, 2, 4, 8 or 16 days.
 * "Again" sends it back to box 0 and repeats it later in this session.
 * State per card id: { b: box, d: due time }. Up to 20 new cards per session.
 */
(function () {
  'use strict';
  var el = document.getElementById('cards-data');
  if (!el) return;
  var deck = JSON.parse(el.textContent).cards;
  var MCQ = window.MCQ;
  var DAYS = [0, 1, 2, 4, 8, 16];
  var NEW_PER_SESSION = 20;
  var DAY = 86400000;
  var $ = function (id) { return document.getElementById(id); };

  var picks = Array.prototype.slice.call(document.querySelectorAll('#fc-chapters input'));
  var only = new URLSearchParams(location.search).get('ch');
  if (only && picks.some(function (p) { return p.value === only; })) picks.forEach(function (p) { p.checked = p.value === only; });
  var shuffleOn = MCQ ? MCQ.store.get('cardsShuffle', false) : false;

  // Fisher-Yates shuffle, in place.
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function state() { return MCQ ? MCQ.store.get('cards', {}) : {}; }
  function setState(s) { if (MCQ) MCQ.store.set('cards', s); }
  function chosen() {
    var on = picks.filter(function (p) { return p.checked; }).map(function (p) { return p.value; });
    return deck.filter(function (c) { return on.indexOf(c.ch) >= 0; });
  }

  function stats() {
    var s = state(), now = Date.now(), due = 0, fresh = 0, learned = 0, soonest = Infinity;
    var any = picks.some(function (p) { return p.checked; });
    $('fc-all').textContent = picks.every(function (p) { return p.checked; }) ? 'Clear all' : 'Select all';
    $('fc-start').disabled = !any;
    if (!any) { $('fc-stats').textContent = 'Pick one or more chapters to start.'; return { due: 0, fresh: 0, soonest: Infinity }; }
    chosen().forEach(function (c) {
      var x = s[c.id];
      if (!x) fresh++;
      else {
        if (x.b > 0) learned++;
        if (x.d <= now) due++;
        else soonest = Math.min(soonest, x.d);
      }
    });
    $('fc-stats').textContent = due + ' due · ' + fresh + ' new · ' + learned + ' learned';
    return { due: due, fresh: fresh, soonest: soonest };
  }

  var queue = [];
  var card = null;

  function begin() {
    var s = state(), now = Date.now();
    var cs = chosen();
    var due = cs.filter(function (c) { return s[c.id] && s[c.id].d <= now; }).sort(function (a, b) { return s[a.id].d - s[b.id].d; });
    var fresh = cs.filter(function (c) { return !s[c.id]; });
    if (shuffleOn) shuffle(fresh);
    queue = due.concat(fresh.slice(0, NEW_PER_SESSION));
    if (shuffleOn) shuffle(queue);
    $('fc-start').hidden = true;
    show();
  }

  var sfx = function (n) { if (MCQ && MCQ.sfx) MCQ.sfx.play(n); };

  function show() {
    card = queue.shift();
    if (!card) return done();
    $('fc-done').hidden = true;
    $('fc').hidden = false;
    $('fc-meta').innerHTML = card.t + ' · <span class="pg">p. ' + card.p + '</span>' + (card.u ? ' · <a href="' + card.u + '">Study</a>' : '') + ' · ' + (queue.length + 1) + ' left';
    $('fc-front').innerHTML = card.f;
    $('fc-back').innerHTML = card.b;
    $('fc-back').hidden = true;
    $('fc-grade').hidden = true;
    $('fc-flip').hidden = false;
    $('fc-flip').focus();
  }

  function flip() {
    if (!card || !$('fc-back').hidden) return;
    $('fc-back').hidden = false;
    sfx('flip');
    $('fc-flip').hidden = true;
    $('fc-grade').hidden = false;
    $('fc-good').focus();
  }

  function grade(good) {
    if (!card || $('fc-back').hidden) return;
    var s = state();
    var x = s[card.id] || { b: 0, d: 0 };
    if (good) { x.b = Math.min(x.b + 1, DAYS.length - 1); x.d = Date.now() + DAYS[x.b] * DAY; }
    else { x.b = 0; x.d = Date.now(); queue.push(card); }
    s[card.id] = x;
    setState(s);
    stats();
    sfx(!queue.length ? 'finish' : good ? 'correct' : 'wrong');
    show();
  }

  function done() {
    card = null;
    $('fc').hidden = true;
    $('fc-done').hidden = false;
    var st = stats();
    $('fc-next').textContent = st.fresh ? st.fresh + ' new cards left. Press Study now for more.' : st.soonest < Infinity ? 'Next card due ' + new Date(st.soonest).toLocaleDateString() + '.' : '';
    $('fc-start').hidden = !(st.due || st.fresh);
  }

  $('fc-start').addEventListener('click', begin);
  $('fc-flip').addEventListener('click', flip);
  $('fc-again').addEventListener('click', function () { grade(false); });
  $('fc-good').addEventListener('click', function () { grade(true); });
  function reset() { queue = []; card = null; $('fc').hidden = true; $('fc-done').hidden = true; $('fc-start').hidden = false; stats(); }
  picks.forEach(function (p) { p.addEventListener('change', reset); });
  $('fc-all').addEventListener('click', function () {
    var all = picks.every(function (p) { return p.checked; });
    picks.forEach(function (p) { p.checked = !all; });
    reset();
  });
  function paintShuffle() { $('fc-shuffle').setAttribute('aria-pressed', String(shuffleOn)); }
  $('fc-shuffle').addEventListener('click', function () {
    shuffleOn = !shuffleOn;
    if (MCQ) MCQ.store.set('cardsShuffle', shuffleOn);
    paintShuffle();
    // Mid-session: mix the cards still waiting, current card stays.
    if (shuffleOn && queue.length) shuffle(queue);
  });
  paintShuffle();
  document.addEventListener('keydown', function (e) {
    if (!card || e.altKey || e.ctrlKey || e.metaKey || e.target.tagName === 'INPUT') return;
    if (e.key === ' ' && $('fc-back').hidden) { e.preventDefault(); flip(); }
    else if (e.key === '1') grade(false);
    else if (e.key === '2') grade(true);
  });
  stats();
})();
