/*
 * One quiz engine for topic practice, chapter quizzes and the combined exam.
 * Modes: practice (explain every option), timed (review at the end),
 * mistakes (repeat until right twice), streak (ends on the first mistake).
 * Attempts are saved per question id: { n, c, last, s (run of correct), open (needs review) }.
 */
(function () {
  'use strict';

  var dataEl = document.getElementById('quiz-data');
  if (!dataEl) return;
  var data;
  try { data = JSON.parse(dataEl.textContent); } catch (e) { return; }
  var MCQ = window.MCQ;
  var SECONDS_PER_Q = 60;

  var $ = function (id) { return document.getElementById(id); };
  var setup = $('q-setup');
  var run = $('q-run');
  var results = $('results');
  var tagsEl = $('q-tags');
  var textEl = $('q-text');
  var optsEl = $('opts');
  var liveEl = $('q-live');
  var nextBtn = $('next-btn');
  var quizEl = $('quiz');
  var headEl = $('quiz-h');
  var setupTitle = headEl ? headEl.textContent : '';
  var MODE_NAMES = { practice: 'Practice', timed: 'Timed exam', mistakes: 'Mistake review', streak: 'Streak' };
  /* Bring the quiz top into view after Start, Next and Finish, so on a phone the question is never left half off screen. */
  function toTop() {
    var head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head-h')) || 60;
    var y = quizEl.getBoundingClientRect().top;
    if (y < head || y > window.innerHeight * 0.35) window.scrollTo(0, window.scrollY + y - head - 12);
  }
  var countEl = $('q-count');
  var scoreEl = $('q-score');
  var barEl = $('q-bar');

  var svg = function (n, cls) { return '<svg class="' + (cls || 'icon') + '" aria-hidden="true" focusable="false"><use href="#i-' + n + '"/></svg>'; };

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function plain(html) { var d = document.createElement('div'); d.innerHTML = html; return d.textContent; }
  function attempts() { return MCQ ? MCQ.store.get('attempts', {}) : {}; }

  var mode = 'practice';
  var queue = [];     // items still to ask
  var current = null; // { q, options, need }
  var asked = 0;
  var total = 0;
  var score = 0;
  var answered = false;
  var pending = -1;   // timed mode: chosen option, not yet committed
  var log = [];
  var timer = null;
  var deadline = 0;
  var runOk = 0;      // correct answers in a row, for the milestone chime
  var sfx = function (n) { if (MCQ && MCQ.sfx) MCQ.sfx.play(n); };

  function item(q) { return { q: q, options: shuffle(q.options), need: 2 }; }

  /** Build the question set for the chosen settings. */
  var LEVELS = ['remember', 'understand', 'apply', 'analyze', 'synthesize', 'evaluate'];
  var LEVEL_NAMES = { remember: 'Remembering', understand: 'Understanding', apply: 'Applying', analyze: 'Analyzing', synthesize: 'Synthesis', evaluate: 'Evaluating' };
  var tosRun = false;

  function rowOf(q) {
    var rows = (data.blueprint && data.blueprint.rows) || [];
    for (var i = 0; i < rows.length; i++)
      if (rows[i].from.some(function (f) { return f === q.ch || f === q.ch + '/' + q.ts; })) return i;
    return -1;
  }

  /** Table-of-specifications draw: each topic row gets its count per level. A level the bank cannot fill
   *  borrows from the same topic's other levels, so the topic still gets its full count. Rows keep exam order. */
  function drawTos() {
    var out = [];
    data.blueprint.rows.forEach(function (row, r) {
      var inRow = shuffle(data.questions.filter(function (q) { return rowOf(q) === r; }));
      var picked = [];
      var short = 0;
      LEVELS.forEach(function (lv, i) {
        var need = row.n[i] || 0;
        var got = inRow.filter(function (q) { return q.lv === lv; }).slice(0, need);
        picked = picked.concat(got);
        short += need - got.length;
      });
      var spare = inRow.filter(function (q) { return picked.indexOf(q) < 0; });
      picked = picked.concat(spare.slice(0, short));
      out = out.concat(shuffle(picked));
    });
    return out;
  }

  function draw(settings) {
    tosRun = Boolean(settings.tos);
    if (tosRun) return drawTos();
    var pool = data.questions;
    if (settings.chapters) pool = pool.filter(function (q) { return settings.chapters.indexOf(q.ch) >= 0; });
    if (settings.mode === 'mistakes') {
      var att = attempts();
      return shuffle(pool.filter(function (q) { return att[q.id] && att[q.id].open; }));
    }
    if (settings.mode === 'streak') return shuffle(pool);
    var n = settings.count || pool.length;
    if (settings.chapters && settings.chapters.length > 1) {
      // Split evenly across chapters; any remainder goes to the first chapters.
      var per = settings.chapters.map(function (ch) { return shuffle(pool.filter(function (q) { return q.ch === ch; })); });
      var out = [];
      var base = Math.floor(n / per.length);
      var extra = n % per.length;
      per.forEach(function (list, i) { out = out.concat(list.slice(0, base + (i < extra ? 1 : 0))); });
      // A chapter with too few questions leaves a gap: fill it from the rest.
      var rest = shuffle(pool.filter(function (q) { return out.indexOf(q) < 0; }));
      while (out.length < Math.min(n, pool.length) && rest.length) out.push(rest.pop());
      return shuffle(out);
    }
    return shuffle(pool).slice(0, n);
  }

  function start(settings) {
    mode = settings.mode;
    queue = draw(settings).map(item);
    if (!queue.length) {
      msg(mode === 'mistakes' ? 'No mistakes to review here yet. Questions you get wrong will collect here.' : 'No questions match these settings.');
      return false;
    }
    total = queue.length;
    asked = 0; score = 0; log = []; runOk = 0;
    if (setup) setup.hidden = true;
    results.hidden = true;
    run.hidden = false;
    if (setup && headEl) headEl.textContent = MODE_NAMES[mode] || setupTitle;
    quizEl.classList.add('running');
    clearInterval(timer);
    if (mode === 'timed') {
      deadline = Date.now() + total * SECONDS_PER_Q * 1000;
      timer = setInterval(tick, 1000);
      setTimeout(tick);
    }
    nextQuestion(true);
    if (setup) { toTop(); textEl.focus({ preventScroll: true }); }
    return true;
  }

  function msg(t) { var m = $('setup-msg'); if (m) m.textContent = t; }

  function tick() {
    var left = Math.max(0, Math.round((deadline - Date.now()) / 1000));
    scoreEl.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') + ' left';
    if (!left) finish('time');
  }

  function progress() {
    var done = asked + (answered ? 1 : 0);
    if (mode === 'mistakes') {
      countEl.textContent = (queue.length + (answered ? 0 : 1)) + ' to clear';
      barEl.style.width = (total ? (1 - (queue.length + (current && current.need > 0 && !answered ? 1 : 0)) / total) * 100 : 0) + '%';
      scoreEl.textContent = score + ' correct';
      return;
    }
    if (mode === 'streak') {
      countEl.textContent = 'Streak ' + score;
      barEl.style.width = (total ? (done / total) * 100 : 0) + '%';
      scoreEl.textContent = 'Best ' + best();
      return;
    }
    countEl.textContent = 'Question ' + Math.min(asked + 1, total) + ' of ' + total;
    barEl.style.width = (total ? (done / total) * 100 : 0) + '%';
    if (mode !== 'timed') scoreEl.textContent = score + ' correct';
  }

  function nextQuestion(first) {
    current = queue.shift();
    answered = false;
    pending = -1;
    optsEl.classList.remove('answered');
    var q = current.q;
    var where = data.scope === 'topic' ? '' : '<span class="tag tag-plain">' + (data.scope === 'exam' ? 'Ch ' + q.chn + ' · ' : '') + q.tn + ' ' + q.tt + '</span>';
    var lvTag = data.blueprint && LEVEL_NAMES[q.lv] ? '<span class="tag tag-plain">' + LEVEL_NAMES[q.lv] + '</span>' : '';
    tagsEl.innerHTML = where + lvTag + '<span class="pg">' + q.page + '</span>';
    textEl.innerHTML = q.text;
    optsEl.innerHTML = current.options.map(function (o, i) {
      return '<li><button class="opt" type="button" data-i="' + i + '" aria-pressed="false"><span class="key" aria-hidden="true">' + (i + 1) + '</span><span class="ot">' + o.t + '</span><span class="verdict"></span><span class="why">' + o.why + '</span></button></li>';
    }).join('');
    run.classList.remove('q-in'); void run.offsetWidth; run.classList.add('q-in');
    liveEl.textContent = '';
    nextBtn.disabled = true;
    var last = mode === 'timed' || mode === 'practice' ? queue.length === 0 : false;
    nextBtn.querySelector('span').textContent = mode === 'timed' ? (last ? 'Finish exam' : 'Next question') : last ? 'See results' : 'Next question';
    progress();
    if (!first) { toTop(); textEl.focus({ preventScroll: true }); }
  }

  function choose(i) {
    if (answered || !current.options[i]) return;
    if (mode === 'timed') {
      pending = i;
      Array.prototype.forEach.call(optsEl.querySelectorAll('.opt'), function (b, j) { b.classList.toggle('picked', j === i); b.setAttribute('aria-pressed', String(j === i)); });
      nextBtn.disabled = false;
      sfx('flip');
      return;
    }
    commit(i);
    reveal(i);
  }

  /** Record an answer. */
  function commit(i) {
    var chosen = current.options[i];
    var ok = Boolean(chosen.ok);
    answered = true;
    if (ok) score++;
    save(current.q.id, ok);
    log.push({ q: current.q, options: current.options, chosen: i, ok: ok });
    return ok;
  }

  function reveal(i) {
    var ok = Boolean(current.options[i].ok);
    optsEl.classList.add('answered');
    Array.prototype.forEach.call(optsEl.querySelectorAll('.opt'), function (btn, j) {
      var o = current.options[j];
      var v = btn.querySelector('.verdict');
      btn.disabled = true;
      btn.classList.add(o.ok ? 'correct' : 'wrong');
      if (j === i) btn.classList.add('chosen');
      if (o.ok) v.innerHTML = svg('check') + (j === i ? 'Correct · your answer' : 'Correct answer');
      else if (j === i) v.innerHTML = svg('x') + 'Wrong · your answer';
      else v.textContent = 'Wrong';
    });
    runOk = ok ? runOk + 1 : 0;
    sfx(!ok ? 'wrong' : runOk % 5 === 0 ? 'milestone' : 'correct');
    var right = current.options.filter(function (o) { return o.ok; })[0];
    liveEl.textContent = ok ? 'Correct. ' + plain(current.options[i].why) : 'Wrong. The answer is: ' + plain(right.t) + '. ' + plain(right.why);
    if (mode === 'mistakes') {
      current.need = ok ? current.need - 1 : 2;
      if (current.need > 0) queue.splice(Math.min(queue.length, 3), 0, current);
    }
    if (mode === 'streak' && !ok) nextBtn.querySelector('span').textContent = 'See results';
    if (mode === 'mistakes' && !queue.length) nextBtn.querySelector('span').textContent = 'See results';
    nextBtn.disabled = false;
    progress();
    nextBtn.focus({ preventScroll: true });
  }

  function save(id, ok) {
    if (!MCQ) return;
    var all = MCQ.store.get('attempts', {});
    var a = all[id] || { n: 0, c: 0, s: 0 };
    a.n += 1;
    if (ok) { a.c += 1; a.s = (a.s || 0) + 1; if (a.s >= 2) a.open = false; }
    else { a.s = 0; a.open = true; }
    a.last = ok;
    a.t = Date.now();
    all[id] = a;
    MCQ.store.set('attempts', all);
  }

  function bestKey() { return 'best:' + data.scope + ':' + location.pathname; }
  function best() { return MCQ ? MCQ.store.get(bestKey(), 0) : 0; }

  function next() {
    if (mode === 'timed') {
      if (pending < 0) return;
      commit(pending);
      asked++;
      if (!queue.length) return finish('done');
      return nextQuestion();
    }
    if (!answered) return;
    asked++;
    var lastWrong = log.length && !log[log.length - 1].ok;
    if ((mode === 'streak' && lastWrong) || !queue.length) return finish('done');
    nextQuestion();
  }

  function finish(reason) {
    clearInterval(timer);
    if (mode === 'timed' && reason === 'time' && pending >= 0 && !answered) commit(pending);
    run.hidden = true;
    results.hidden = false;
    quizEl.classList.remove('running');
    sfx('finish');
    var n = log.length;
    var unanswered = mode === 'timed' ? total - n : 0;
    var line;
    if (mode === 'streak') {
      var b = best();
      if (score > b && MCQ) MCQ.store.set(bestKey(), score);
      $('res-score').textContent = 'Streak ' + score;
      line = score > b ? 'New best streak.' : 'Best so far: ' + Math.max(b, score) + '.';
    } else if (mode === 'mistakes') {
      $('res-score').textContent = 'All clear';
      line = 'Every question in this set was answered right twice. ' + n + ' answers in total.';
    } else {
      $('res-score').textContent = score + ' / ' + total;
      line = Math.round((score / total) * 100) + '% correct.' + (unanswered ? ' Time ran out with ' + unanswered + ' unanswered.' : '');
    }
    $('res-line').textContent = line;

    // Score per chapter (exam) or per topic.
    var byExam = data.scope === 'exam';
    $('res-group').textContent = tosRun ? 'Topic, then level' : byExam ? 'Chapter' : 'Topic';
    var groups = {}, order = [];
    var add = function (k, title, ok) {
      if (!groups[k]) { groups[k] = { title: title, n: 0, c: 0 }; order.push(k); }
      groups[k].n++;
      if (ok) groups[k].c++;
    };
    log.forEach(function (l) {
      if (tosRun) { var r = rowOf(l.q); add('r' + r, data.blueprint.rows[r].label, l.ok); }
      else if (byExam) add(l.q.ch, 'Chapter ' + l.q.chn, l.ok);
      else add(l.q.key, l.q.tn + ' ' + l.q.tt, l.ok);
    });
    if (tosRun) LEVELS.forEach(function (lv) {
      log.forEach(function (l) { if (l.q.lv === lv) add('lv-' + lv, 'Level: ' + LEVEL_NAMES[lv], l.ok); });
    });
    $('res-rows').innerHTML = order.map(function (k) {
      var r = groups[k];
      return '<tr><th scope="row">' + r.title + '</th><td class="tnum">' + r.c + ' / ' + r.n + '</td></tr>';
    }).join('');

    // Timed exam: review every question at the end.
    var review = $('review');
    if (mode === 'timed') {
      review.hidden = false;
      review.innerHTML = log.map(function (l) {
        var right = l.options.filter(function (o) { return o.ok; })[0];
        var mine = l.options[l.chosen];
        return '<li class="rv ' + (l.ok ? 'rv-ok' : 'rv-bad') + '"><p class="rv-q">' + l.q.text + ' <span class="pg">' + l.q.page + '</span></p>' +
          '<p class="rv-a">' + (l.ok ? svg('check') + '<b>Your answer, correct:</b> ' : svg('x') + '<b>Your answer:</b> ') + mine.t + (l.ok ? '' : '<br><span class="muted">' + mine.why + '</span>') + '</p>' +
          (l.ok ? '' : '<p class="rv-a rv-right">' + svg('check') + '<b>Correct answer:</b> ' + right.t + '</p>') +
          '<p class="rv-why">' + right.why + '</p></li>';
      }).join('');
    } else {
      review.hidden = true;
      review.innerHTML = '';
    }
    toTop();
    $('res-score').focus({ preventScroll: true });
  }

  optsEl.addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (b) choose(Number(b.dataset.i)); });
  nextBtn.addEventListener('click', next);
  $('again-btn').addEventListener('click', function () {
    if (setup) { results.hidden = true; setup.hidden = false; msg(''); if (headEl) headEl.textContent = setupTitle; toTop(); setup.querySelector('input').focus({ preventScroll: true }); }
    else start({ mode: 'practice' });
  });
  document.addEventListener('keydown', function (e) {
    if (run.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = e.target.tagName;
    if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (/^[1-9]$/.test(e.key) && !answered) {
      var i = Number(e.key) - 1;
      if (current && i < current.options.length) { e.preventDefault(); choose(i); }
    } else if (e.key === 'Enter' && (answered || pending >= 0) && tag !== 'BUTTON' && tag !== 'A') {
      e.preventDefault();
      next();
    }
  });

  if (setup) {
    var countFs = $('count-fs');
    var customFs = $('custom-fs');
    var tosPicked = function () {
      var s = setup.querySelector('input[name="set"]:checked');
      return Boolean(s && s.value === 'tos');
    };
    var syncCount = function () {
      var m = setup.querySelector('input[name="mode"]:checked').value;
      var tos = tosPicked() && (m === 'practice' || m === 'timed');
      if (countFs) countFs.hidden = tos || m === 'mistakes' || m === 'streak';
      if (customFs) customFs.hidden = tos;
    };
    setup.addEventListener('change', syncCount);
    syncCount();
    setup.addEventListener('submit', function (e) {
      e.preventDefault();
      var settings = {
        mode: setup.querySelector('input[name="mode"]:checked').value,
        count: Number((setup.querySelector('input[name="count"]:checked') || {}).value || 0)
      };
      settings.tos = tosPicked() && data.blueprint && (settings.mode === 'practice' || settings.mode === 'timed');
      var chs = setup.querySelectorAll('input[name="ch"]');
      if (chs.length && !settings.tos) {
        settings.chapters = Array.prototype.filter.call(chs, function (c) { return c.checked; }).map(function (c) { return c.value; });
        if (!settings.chapters.length) return msg('Pick at least one chapter.');
      }
      start(settings);
    });
  } else {
    start({ mode: 'practice' });
  }
})();
