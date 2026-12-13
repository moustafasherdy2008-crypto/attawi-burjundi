/* ============================================================
   محرك التخمين (زي أكيناتور)
   - بيحسب احتمال كل حاجة بناءً على الإجابات
   - بيسأل السؤال اللي بيقسّم الاحتمالات أحسن
   - لما حاجة تبقى واضحة، بيخمّنها
   ============================================================ */
(function (root) {
  'use strict';

  /* القيم الافتراضية لكل نوع، عشان ملف البيانات يفضل صغير */
  var DEFAULTS = {
    fruit:  { cat: 'fruit',  edible: true,  alive: false, sweet: true,  kitchen: true,  hand: true,  tree: true,  underground: false, water: false, flies: false, domestic: false, dangerous: false, electronic: false, wearable: false, vehicle: false, liquid: false, round: false, legs: 0 },
    veg:    { cat: 'veg',    edible: true,  alive: false, sweet: false, kitchen: true,  hand: true,  tree: false, underground: false, water: false, flies: false, domestic: false, dangerous: false, electronic: false, wearable: false, vehicle: false, liquid: false, round: false, legs: 0 },
    animal: { cat: 'animal', edible: false, alive: true,  sweet: false, kitchen: false, hand: false, tree: false, underground: false, water: false, flies: false, domestic: false, dangerous: false, electronic: false, wearable: false, vehicle: false, liquid: false, round: false },
    person: { cat: 'person', edible: false, alive: true,  famous: true, sweet: false, kitchen: false, hand: false, tree: false, underground: false, water: false, flies: false, domestic: false, dangerous: false, electronic: false, wearable: false, vehicle: false, liquid: false, round: false, legs: 2, size: 'medium', platform: [], content: [], arab: false },
    thing:  { cat: 'thing',  edible: false, alive: false, famous: false, sweet: false, kitchen: false, hand: false, tree: false, underground: false, water: false, flies: false, domestic: false, dangerous: false, electronic: false, wearable: false, vehicle: false, liquid: false, round: false }
  };

  function prepare(raw, i) {
    var base = DEFAULTS[raw.cat] || {};
    var a = {};
    var k;
    for (k in base) if (Object.prototype.hasOwnProperty.call(base, k)) a[k] = base[k];
    if (raw.a) for (k in raw.a) if (Object.prototype.hasOwnProperty.call(raw.a, k)) a[k] = raw.a[k];
    if (raw.cat) a.cat = raw.cat;
    return {
      id: raw.id || ('it' + i),
      name: raw.name,
      hint: raw.hint || '',
      cat: raw.cat,
      a: a
    };
  }

  function valueOf(item, q) {
    var v = item.a[q.attr];
    if (v === undefined || v === null) return undefined;
    var want = (q.val === undefined) ? true : q.val;
    if (Array.isArray(v)) return v.indexOf(want) >= 0;
    if (typeof v === 'boolean') return v;
    return v === want;
  }

  function GuessEngine(config) {
    this.items = (config.items || []).map(prepare);
    this.questions = (config.questions || []).slice();
    this.qmap = {};
    for (var i = 0; i < this.questions.length; i++) this.qmap[this.questions[i].id] = this.questions[i];
    this.answers = {};
    this.order = [];
    this.rejected = {};
    this.maxQuestions = config.maxQuestions || 22;
    this.guessAt = config.guessAt || 0.8;
  }

  GuessEngine.prototype.reset = function () {
    this.answers = {}; this.order = []; this.rejected = {};
  };

  GuessEngine.prototype.askedCount = function () { return this.order.length; };

  GuessEngine.prototype.scoreItem = function (item) {
    var lp = 0;
    for (var i = 0; i < this.order.length; i++) {
      var q = this.qmap[this.order[i]];
      var a = this.answers[q.id];
      var v = valueOf(item, q);
      if (v === undefined || a === 'unknown') continue;
      var w = q.w || 1;
      var pc = (w >= 1.8) ? 0.96 : 0.88;
      var like;
      if (a === 'maybe') like = 0.58;
      else if (a === 'yes') like = v ? pc : (1 - pc);
      else like = v ? (1 - pc) : pc;
      lp += w * Math.log(like);
    }
    return lp;
  };

  /* قائمة مرتبة: أعلى احتمال الأول */
  GuessEngine.prototype.ranking = function () {
    var out = [], i, it, s;
    for (i = 0; i < this.items.length; i++) {
      it = this.items[i];
      if (this.rejected[it.id]) continue;
      s = this.scoreItem(it);
      out.push({ item: it, logp: s });
    }
    if (!out.length) return [];
    var max = -Infinity;
    for (i = 0; i < out.length; i++) if (out[i].logp > max) max = out[i].logp;
    var sum = 0;
    for (i = 0; i < out.length; i++) { out[i].p = Math.exp(out[i].logp - max); sum += out[i].p; }
    for (i = 0; i < out.length; i++) out[i].p = out[i].p / sum;
    out.sort(function (a, b) { return b.p - a.p; });
    return out;
  };

  GuessEngine.prototype.best = function () {
    var r = this.ranking();
    return r.length ? r[0] : null;
  };

  /* احتمال إننا صح (لشريط التقدم) */
  GuessEngine.prototype.certainty = function () {
    var r = this.ranking();
    if (!r.length) return 0;
    var n = r.length, h = 0, i;
    for (i = 0; i < n; i++) if (r[i].p > 0) h -= r[i].p * Math.log(r[i].p);
    var hmax = Math.log(n);
    return hmax > 0 ? Math.max(0, Math.min(1, 1 - h / hmax)) : 1;
  };

  /* اختيار السؤال اللي بيقسّم الاحتمالات أحسن */
  GuessEngine.prototype.nextQuestion = function () {
    var r = this.ranking();
    if (!r.length) return null;
    var best = null, bestScore = 0, i, j, q, yes, no, v, p, score;
    for (i = 0; i < this.questions.length; i++) {
      q = this.questions[i];
      if (this.answers[q.id] !== undefined) continue;
      yes = 0; no = 0;
      for (j = 0; j < r.length; j++) {
        v = valueOf(r[j].item, q);
        if (v === undefined) continue;
        if (v) yes += r[j].p; else no += r[j].p;
      }
      if (yes <= 0.001 || no <= 0.001) continue;
      score = Math.min(yes, no) * (q.w || 1);
      if (score > bestScore) { bestScore = score; best = q; }
    }
    return best;
  };

  GuessEngine.prototype.answer = function (qid, value) {
    if (this.answers[qid] === undefined) this.order.push(qid);
    this.answers[qid] = value;
  };

  GuessEngine.prototype.lastAnswer = function (qid) { return this.answers[qid]; };

  GuessEngine.prototype.reject = function (id) { this.rejected[id] = true; };

  GuessEngine.prototype.shouldGuess = function () {
    var r = this.ranking();
    if (!r.length) return true;
    if (this.order.length >= this.maxQuestions) return true;
    var first = r[0].p;
    var second = r.length > 1 ? r[1].p : 0;
    var rejected = 0, k;
    for (k in this.rejected) if (Object.prototype.hasOwnProperty.call(this.rejected, k)) rejected++;
    /* بعد تخمين غلط بنشدّد الشرط: نسأل أكتر بدل ما نخمّن تاني بثقة ضعيفة */
    var minP = this.guessAt + (rejected ? 0.06 : 0);
    var ratio = rejected ? 3.0 : 2.6;
    if (!rejected && first >= 0.93) return true;
    if (first >= minP && first >= second * ratio) return true;
    if (!this.nextQuestion()) return true;
    return false;
  };

  /* تعلّم: نحول إجابات اللاعب لخصائص للحاجة الجديدة */
  GuessEngine.prototype.attributesFromAnswers = function () {
    var a = {}, i, q, v;
    for (i = 0; i < this.order.length; i++) {
      q = this.qmap[this.order[i]];
      v = this.answers[q.id];
      if (v !== 'yes' && v !== 'no') continue;
      var val = (q.val === undefined) ? true : q.val;
      if (q.attr === 'color' || q.attr === 'field') {
        if (v === 'yes') { a[q.attr] = a[q.attr] || []; if (a[q.attr].indexOf(val) < 0) a[q.attr].push(val); }
      } else if (typeof val === 'boolean') {
        a[q.attr] = (v === 'yes');
      } else {
        if (v === 'yes') a[q.attr] = val;
      }
    }
    return a;
  };

  root.GuessEngine = GuessEngine;
  if (typeof module !== 'undefined' && module.exports) module.exports = GuessEngine;
})(typeof window !== 'undefined' ? window : globalThis);
