// Baseball RPS: the one switch between "test the game" and "play the real game".
// On the day the game is out on both stores, change RELEASED to true and raise the ?v= number of
// release.js in games/baseball-rps/index.html and the five card-signup pages.
// It changes the button box on the game page, on the sign-up pages and after a finished sign-up.
(function () {
  var RELEASED = false;
  if (!RELEASED) return;
  var APPLE = 'https://apps.apple.com/app/id6798475780';
  var GOOGLE = 'https://play.google.com/store/apps/details?id=com.softbulbstudios.baseballrps';
  var TEXT = {
    en: ['Play the game now', 'Get it on the App Store', 'Get it on Google Play'],
    ja: ['今すぐプレイ', 'App Storeで入手', 'Google Playで入手'],
    ko: ['지금 플레이하세요', 'App Store에서 받기', 'Google Play에서 받기'],
    es: ['Juega ahora', 'Descargar en App Store', 'Descargar en Google Play'],
    'zh-Hant': ['立即遊玩', '前往 App Store 下載', '前往 Google Play 下載']
  };
  var T = TEXT[document.documentElement.lang] || TEXT.en;
  function show(link, url, text) { link.href = url; link.firstChild.nodeValue = text + ' '; }
  Array.prototype.forEach.call(document.querySelectorAll('.tester-now'), function (box) {
    var links = box.querySelectorAll('.tester-row .button');
    box.setAttribute('aria-label', T[0]);
    box.querySelector('.tester-now-title').textContent = T[0];
    show(links[0], APPLE, T[1]);
    show(links[1], GOOGLE, T[2]);
    links[2].remove();
    box.querySelector('.tester-now-note').remove();
  });
})();
