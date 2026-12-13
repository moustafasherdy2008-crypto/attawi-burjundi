/* ============================================================
   العطوي البرجندي - واجهة اللعبة
   المنطق كله في engine.js والبيانات في مجلد data
   ============================================================ */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var S = window.APP_SETTINGS || {};
  var ITEMS = window.ITEMS || [];
  var QUESTIONS = window.QUESTIONS || [];

  var CUSTOM_KEY = 'attawi.custom.v1';
  var MUTE_KEY = 'attawi.muted';

  var cfg = {
    appName: S.appName || 'العطوي البرجندي',
    tagline: S.tagline || '',
    credit: S.credit || '',
    logo: S.logo || 'assets/logo.jpg',
    character: S.character || 'assets/character.jpg',
    maxGuesses: Number(S.maxGuesses) > 0 ? Number(S.maxGuesses) : 4,
    seconds: Number(S.secondsPerQuestion) > 0 ? Number(S.secondsPerQuestion) : 20
  };

  var engine = null;
  var currentQ = null;
  var guessItem = null;
  var guessCount = 0;
  var screen = 'intro';
  var lastLossReason = '';

  /* ---------- أدوات صغيرة ---------- */
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }

  var muted = read(MUTE_KEY, (S.sound === false) ? '1' : '0') === '1';
  var ac = null;

  function audio() {
    if (!ac) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      try { ac = new Ctx(); } catch (e) { return null; }
    }
    if (ac.state === 'suspended' && ac.resume) ac.resume();
    return ac;
  }

  function blip(kind) {
    if (muted) return;
    var ctx = audio();
    if (!ctx) return;
    try {
      var t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = (kind === 'bad') ? 'square' : 'sine';
      if (kind === 'good') { o.frequency.setValueAtTime(660, t); o.frequency.exponentialRampToValueAtTime(990, t + 0.12); }
      else if (kind === 'bad') { o.frequency.setValueAtTime(240, t); o.frequency.exponentialRampToValueAtTime(120, t + 0.22); }
      else { o.frequency.setValueAtTime(520, t); o.type = 'triangle'; }
      var len = (kind === 'tap') ? 0.08 : 0.28;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(kind === 'tap' ? 0.05 : 0.10, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + len + 0.02);
    } catch (e) {}
  }

  function vibrate(p) { if (navigator.vibrate) { try { navigator.vibrate(p); } catch (e) {} } }

  function syncMute() {
    var label = muted ? 'الصوت: مقفول' : 'الصوت: شغال';
    ['btnMuteWin'].forEach(function (id) {
      var b = $(id);
      if (b) { b.textContent = label; b.setAttribute('aria-pressed', muted ? 'true' : 'false'); }
    });
  }

  function toggleMute() {
    muted = !muted;
    store(MUTE_KEY, muted ? '1' : '0');
    syncMute();
    if (!muted) blip('tap');
  }

  /* ---------- بيانات إضافية اتخزنت من اللاعب ---------- */
  function customItems() {
    var list;
    try { list = JSON.parse(read(CUSTOM_KEY, '[]')); } catch (e) { list = []; }
    return Array.isArray(list) ? list : [];
  }

  function allItems() { return ITEMS.concat(customItems()); }

  /* ---------- الشاشات ---------- */
  var SCREENS = ['Intro', 'Guess', 'Win', 'Lose', 'Error'];

  function show(name) {
    screen = name;
    SCREENS.forEach(function (s) {
      var el = $('screen' + s);
      if (el) el.hidden = (s.toLowerCase() !== name);
    });
  }

  /* ---------- الصور ---------- */
  function setupImages() {
    var logo = $('introLogo');
    if (cfg.logo && logo) {
      logo.addEventListener('load', function () {
        logo.hidden = false;
        var t = $('introTitle'); if (t) t.hidden = true;
        var g = document.querySelector('.intro-hero .genie');
        if (g) g.style.display = 'none';
      });
      logo.addEventListener('error', function () { logo.hidden = true; });
      logo.src = cfg.logo;
      ['guessImg', 'winImg'].forEach(function (id) {
        var el = $(id);
        if (el) { el.src = cfg.logo; el.hidden = false; }
      });
    }

    var ch = $('charImg');
    if (cfg.character && ch) {
      ch.addEventListener('load', function () {
        ch.hidden = false;
        var g = document.querySelector('.character .genie');
        if (g) g.style.display = 'none';
      });
      ch.addEventListener('error', function () { ch.hidden = true; });
      ch.src = cfg.character;
    }
  }

  /* ---------- التايمر (مش بيعاقب: لما يخلص بيتحسب "لا أعرف") ---------- */
  var timer = { id: 0, deadline: 0, running: false, last: -1, pausedLeft: 0 };

  function paintTimer(frac, secs) {
    var ring = $('timerRing');
    if (!ring) return;
    ring.style.setProperty('--p', Math.max(0, Math.min(100, frac * 100)).toFixed(1));
    if (secs !== timer.last) { timer.last = secs; $('timerNum').textContent = String(secs); }
    ring.classList.toggle('low', frac <= 0.25);
  }

  function stopTimer() {
    timer.running = false;
    clearInterval(timer.id);
  }

  function startTimer() {
    stopTimer();
    timer.deadline = performance.now() + cfg.seconds * 1000;
    timer.last = -1;
    timer.running = true;
    paintTimer(1, cfg.seconds);
    timer.id = setInterval(tickTimer, 100);
  }

  function tickTimer() {
    if (!timer.running) return;
    var left = Math.max(0, timer.deadline - performance.now());
    var frac = left / (cfg.seconds * 1000);
    paintTimer(frac, Math.ceil(left / 1000));
    if (left <= 0) {
      stopTimer();
      answer('unknown');
    }
  }

  document.addEventListener('visibilitychange', function () {
    if (!timer.running) return;
    if (document.hidden) {
      timer.pausedLeft = Math.max(0, timer.deadline - performance.now());
      clearInterval(timer.id);
    } else {
      timer.deadline = performance.now() + (timer.pausedLeft || cfg.seconds * 1000);
      clearInterval(timer.id);
      timer.id = setInterval(tickTimer, 100);
    }
  });

  /* ---------- اللعب ---------- */
  function updateProgress() {
    var p = 0;
    if (engine) {
      var r = engine.ranking();
      p = r.length ? r[0].p : 0;
    }
    $('progressFill').style.width = Math.max(2, Math.round(p * 100)) + '%';
  }

  function hintText() {
    var c = engine.certainty();
    if (engine.askedCount() < 2) return 'جاوب على الأسئلة وأنا هعرف اللي في دماغك';
    if (c < 0.25) return 'لسه في احتمالات كتير… كمّل';
    if (c < 0.6) return 'قربت… كمّل';
    return 'خلاص، هخمّن';
  }

  function next() {
    if (!engine || screen !== 'game') return;
    updateProgress();
    if (engine.shouldGuess()) { makeGuess(); return; }
    var q = engine.nextQuestion();
    if (!q) { makeGuess(); return; }
    currentQ = q;
    $('qPill').textContent = 'سؤال ' + (engine.askedCount() + 1);
    $('question').textContent = q.q;
    $('hint').textContent = hintText();
    startTimer();
  }

  function answer(v) {
    if (screen !== 'game' || !currentQ) return;
    stopTimer();
    blip('tap');
    vibrate(8);
    engine.answer(currentQ.id, v);
    currentQ = null;
    $('question').textContent = '…';
    setTimeout(next, 90);
  }

  function makeGuess() {
    stopTimer();
    var b = engine.best();
    if (!b) { lose('no-candidate'); return; }
    guessItem = b.item;
    guessCount += 1;
    $('guessName').textContent = guessItem.name;
    updateProgress();
    show('guess');
  }

  function correctGuess() {
    stopTimer();
    blip('good');
    vibrate(30);
    var n = engine.askedCount();
    $('winDetail').textContent = 'خمّنت «' + guessItem.name + '» بعد ' + n + ' سؤال.';
    show('win');
  }

  function wrongGuess() {
    blip('bad');
    vibrate([20, 50, 20]);
    engine.reject(guessItem.id);
    if (guessCount >= cfg.maxGuesses) { lose('max'); return; }
    var b = engine.best();
    if (!b) { lose('no-candidate'); return; }
    show('game');
    if (!engine.nextQuestion() || engine.shouldGuess()) { makeGuess(); return; }
    next();
  }

  function lose(reason) {
    stopTimer();
    lastLossReason = reason || '';
    $('addForm').hidden = false;
    $('savedMsg').hidden = true;
    $('snippet').hidden = true;
    $('newName').value = '';
    $('loseMsg').textContent = (reason === 'max')
      ? 'خمّنت ' + cfg.maxGuesses + ' مرات ومانفعش… قولي إنت كنت بتفكر في إيه؟'
      : 'خلاص، استسلمت… قولي إنت كنت بتفكر في إيه؟';
    show('lose');
  }

  function startGame() {
    audio();
    stopTimer();
    engine = new window.GuessEngine({ items: allItems(), questions: QUESTIONS });
    guessCount = 0;
    guessItem = null;
    currentQ = null;
    $('qPill').textContent = 'سؤال 1';
    $('question').textContent = '…';
    $('hint').textContent = hintText();
    $('progressFill').style.width = '2%';
    paintTimer(1, cfg.seconds);
    show('game');
    next();
  }

  /* ---------- إضافة حاجة جديدة ---------- */
  $('addForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = ($('newName').value || '').trim();
    var cat = $('newCat').value;
    if (!name) return;

    var attrs = engine ? engine.attributesFromAnswers() : {};
    attrs.cat = cat;
    var item = { id: 'custom-' + Date.now(), name: name, cat: cat, a: attrs };

    var list = customItems();
    list.push(item);
    store(CUSTOM_KEY, JSON.stringify(list));

    $('addForm').hidden = true;
    $('savedMsg').hidden = false;

    var snippet = '  { name: "' + name + '", cat: "' + cat + '", a: ' + JSON.stringify(attrs) + ' },';
    var pre = $('snippet');
    pre.textContent = snippet;
    pre.hidden = false;
  });

  /* ---------- الربط ---------- */
  $('btnStart').addEventListener('click', startGame);
  $('btnAgain').addEventListener('click', startGame);
  $('btnAgain2').addEventListener('click', startGame);
  $('btnCorrect').addEventListener('click', correctGuess);
  $('btnWrong').addEventListener('click', wrongGuess);
  $('btnMuteWin').addEventListener('click', toggleMute);

  Array.prototype.forEach.call(document.querySelectorAll('.ans'), function (b) {
    b.addEventListener('click', function () { answer(b.getAttribute('data-a')); });
  });

  document.addEventListener('keydown', function (e) {
    if (screen === 'intro' || screen === 'win' || screen === 'lose') {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startGame(); }
      return;
    }
    if (screen === 'guess') {
      if (e.key === 'Enter' || e.key === '1') { e.preventDefault(); correctGuess(); }
      if (e.key === '2') { e.preventDefault(); wrongGuess(); }
      return;
    }
    var map = { '1': 'yes', '2': 'no', '3': 'maybe', '4': 'unknown' };
    if (map[e.key]) { e.preventDefault(); answer(map[e.key]); }
  });

  /* ---------- إعداد أولي ---------- */
  if (!ITEMS.length || !QUESTIONS.length || !window.GuessEngine) {
    $('errorText').textContent = !ITEMS.length
      ? 'مفيش حاجات في data/items.js'
      : (!QUESTIONS.length ? 'مفيش أسئلة في data/questions.js' : 'مش لاقي engine.js');
    show('error');
    return;
  }

  document.title = cfg.appName;
  var creditEl = $('introCredit');
  if (creditEl) {
    if (cfg.credit) creditEl.textContent = cfg.credit;
    else creditEl.hidden = true;
  }
  var tagEl = $('introTagline');
  if (tagEl && cfg.tagline) tagEl.textContent = cfg.tagline;
  var metaEl = $('introMeta');
  if (metaEl) metaEl.textContent = ITEMS.length + ' حاجة في دماغي · ' + QUESTIONS.length + ' سؤال';
  setupImages();
  syncMute();
  show('intro');

  /* للتجربة الآلية بس */
  window.__attawi = {
    get engine() { return engine; },
    get screen() { return screen; },
    get currentQ() { return currentQ; },
    get guessItem() { return guessItem; },
    answer: answer, start: startGame
  };
})();
