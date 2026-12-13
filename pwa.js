/* العطوي البرجندي - تثبيت التطبيق
   1) يسجّل service worker عشان اللعبة تشتغل أوفلاين.
   2) على أندرويد/كروم بيطلع زرار التثبيت الرسمي.
   3) على سفاري الآيفون (مفيش زرار تثبيت) بيطلع تنبيه «أضف للشاشة الرئيسية» بخطواته. */
(function () {
  'use strict';

  /* --- 1) service worker --- */
  if ('serviceWorker' in navigator) {
    var host = location.hostname;
    var httpish = location.protocol === 'https:' ||
                  location.protocol === 'http:';  /* file:// بيتخطّى بهدوء */
    if (httpish) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(function () { /* مش مشكلة */ });
      });
    }
  }

  /* --- 2) واجهة التثبيت --- */
  var hint = document.getElementById('installHint');
  var btn = document.getElementById('btnInstall');
  var note = document.getElementById('installNote');
  var close = document.getElementById('btnInstallDismiss');
  if (!hint || !btn) return;

  var KEY = 'attawi.installDismissed.v1';
  var dismissed = false;
  try { dismissed = localStorage.getItem(KEY) === '1'; } catch (e) {}

  var standalone = false;
  try {
    standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
                 window.navigator.standalone === true;
  } catch (e) {}

  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) ||
              (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  var deferred = null;

  function show() { hint.hidden = false; }
  function hide() { hint.hidden = true; }

  if (standalone || dismissed) return;

  /* أندرويد / كروم: زرار التثبيت الرسمي */
  window.addEventListener('beforeinstallprompt', function (ev) {
    ev.preventDefault();
    deferred = ev;
    btn.textContent = 'ثبّت التطبيق';
    show();
  });

  window.addEventListener('appinstalled', function () { hide(); });

  /* آيفون سفاري: مفيش prompt، فنعلمه الخطوات */
  if (isIOS) {
    btn.textContent = 'أضف للشاشة الرئيسية';
    show();
  }

  btn.addEventListener('click', function () {
    if (deferred) {
      var p = deferred;
      deferred = null;
      p.prompt();
      if (p.userChoice && p.userChoice.then) {
        p.userChoice.then(function (res) {
          if (res && res.outcome === 'accepted') hide();
        });
      }
      return;
    }
    if (isIOS && note) {
      if (note.hidden) {
        note.textContent = 'دوس على زرار المشاركة (المربع اللي فيه سهم لفوق) تحت الشاشة، وبعدين اختار «أضف إلى الشاشة الرئيسية».';
      }
      note.hidden = !note.hidden;
    }
  });

  if (close) {
    close.addEventListener('click', function () {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      hide();
    });
  }

  /* --- 3) تحديث النسخة: لما ينزل إصدار جديد بنقوله للاعب بدل ما يفضل على القديم --- */
  if ('serviceWorker' in navigator) {
    var banner = document.getElementById('updateBanner');
    var reloadBtn = document.getElementById('btnReload');
    if (banner) {
      var hadController = !!navigator.serviceWorker.controller;
      var showUpdate = function () { banner.hidden = false; };
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (hadController) showUpdate();
      });
      if (reloadBtn) reloadBtn.addEventListener('click', function () { location.reload(); });
      navigator.serviceWorker.ready.then(function (reg) {
        var check = function () { try { reg.update(); } catch (e) {} };
        if (reg.waiting || reg.installing) showUpdate();
        window.addEventListener('focus', check);
        document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
        check();
      }).catch(function () {});
    }
  }
})();
