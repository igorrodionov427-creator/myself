/* Уведомление владельцу о заходе на сайт: одно сообщение админу @voriq_applicationsBot на каждый просмотр страницы.
   Ничего не хранит в браузере (без cookie/localStorage). IP узнаёт через api.ipify.org (браузер сам его не знает). Роботов и автотесты пропускает. */
(function () {
  try {
    var h = location.hostname;
    if (h !== 'voriq.ru' && h !== 'www.voriq.ru' && !/[?&]visit-test\b/.test(location.search)) return;
    var ua = navigator.userAgent || '';
    if (navigator.webdriver || /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|facebookexternalhit|yandex(?!browser)|google(?!app)|bing|curl|python|wget/i.test(ua)) return;
  } catch (e) { return; }
  const _k = [55, 97, 91, 248, 205, 65, 75, 241, 153];
  const _p = [[139, 244, 9, 10, 176, 163, 1, 88, 110, 200, 252, 116, 115, 192, 168, 14], [126, 9, 16, 169, 168, 57, 42, 195, 160, 98, 85, 62, 141, 189, 34], [30, 162, 227, 127, 37, 30, 190, 248, 23, 32, 158, 172, 127, 20, 31]];
  const _o = [1, 2, 0];
  const _c = [6, 82, 108, 206, 245, 117, 121, 199, 174, 2];
  const _d = arr => arr.map((n, i) => String.fromCharCode(n ^ _k[i % _k.length])).join('');
  const _t = () => _d(_o.flatMap(i => _p[i])).split('').reverse().join('');

  var from = function () {
    var r = document.referrer;
    if (!r) return 'напрямую (ссылка, закладка или мессенджер)';
    try {
      var u = new URL(r);
      if (u.hostname === location.hostname) return 'перешёл со страницы ' + decodeURI(u.pathname);
      var m = { 'google': 'Google', 'yandex': 'Яндекс', 'ya.ru': 'Яндекс', 'bing': 'Bing', 't.me': 'Telegram', 'telegram': 'Telegram', 'vk.com': 'ВКонтакте',
                'instagram': 'Instagram', 'tiktok': 'TikTok', 'youtube': 'YouTube', 'dzen': 'Дзен', 'chatgpt': 'ChatGPT', 'openai': 'ChatGPT', 'perplexity': 'Perplexity',
                'claude.ai': 'Claude', 'avito': 'Авито', 'mail.ru': 'Mail.ru', 'duckduckgo': 'DuckDuckGo', 'whatsapp': 'WhatsApp' };
      for (var k in m) if (u.hostname.indexOf(k) !== -1) return m[k] + ' (' + u.hostname + ')';
      return u.hostname;
    } catch (e) { return r.slice(0, 80); }
  };
  var dev = function () {
    var mob = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
    var os = /iPhone|iPad/.test(navigator.userAgent) ? 'iPhone/iPad' : /Android/.test(navigator.userAgent) ? 'Android' : /Windows/.test(navigator.userAgent) ? 'Windows' : /Mac OS/.test(navigator.userAgent) ? 'Mac' : /Linux/.test(navigator.userAgent) ? 'Linux' : '';
    return (mob ? '📱 телефон' : '💻 компьютер') + (os ? ', ' + os : '') + ' · ' + screen.width + '×' + screen.height;
  };
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var t = new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  var p = decodeURI(location.pathname);
  var q = location.search.replace(/[?&]visit-test\b/, '');
  var text = '👀 Заход на сайт voriq.ru\n' +
    '📄 ' + (document.title || '').replace(/\s*\|\s*VORIQ$/, '').slice(0, 90) + '\n' +
    '🔗 ' + location.origin + p + (q && q !== '?' ? q : '') + (location.hash || '') + '\n' +
    '↪️ Откуда: ' + from() + '\n' +
    dev() + '\n' +
    '🌍 ' + (navigator.language || '?') + (tz ? ' · ' + tz : '') + '\n' +
    '🕒 ' + t + ' МСК';
  var api = function (m) { return 'https://api.telegram.org/bot' + _t() + '/' + m; };
  var send = function () {
    try {
      // выключатель в админ-меню бота: если в командах чата админа есть /visits_off — молчим
      fetch(api('getMyCommands') + '?scope=' + encodeURIComponent(JSON.stringify({ type: 'chat', chat_id: Number(_d(_c)) })))
        .then(function (r) { return r.json(); })
        .then(function (j) {
          var off = j && j.ok && (j.result || []).some(function (c) { return c.command === 'visits_off'; });
          if (!off) post();
        }).catch(post);
    } catch (e) {}
  };
  // IP посетителя: браузер его не знает, спрашиваем api.ipify.org; не ответил за 2,5 с — шлём без IP
  var withIp = function (cb) {
    var done = false, fin = function (ip) { if (done) return; done = true; cb(ip); };
    setTimeout(function () { fin(''); }, 2500);
    try {
      fetch('https://api.ipify.org?format=json').then(function (r) { return r.json(); })
        .then(function (j) { fin(j && j.ip ? String(j.ip).slice(0, 45) : ''); }).catch(function () { fin(''); });
    } catch (e) { fin(''); }
  };
  var post = function () { withIp(function (ip) { if (ip) text = text.replace('\n🕒 ', '\n🖧 IP: ' + ip + '\n🕒 '); postNow(); }); };
  var postNow = function () {
    if (window.VORIQ_DEMO) text = text.replace(/^.*\n/, '🔥 Нажали «Собрать свою» в демо ' + window.VORIQ_DEMO + '\n');
    try {
      fetch(api('sendMessage'), { method: 'POST', keepalive: true,
        body: new URLSearchParams({ chat_id: _d(_c), text: text, disable_web_page_preview: 'true' }) }).catch(function () {});
    } catch (e) {}
  };
  // ждём 1,5 с: случайные мгновенные «прыжки» и предзагрузку не считаем
  if (document.visibilityState === 'prerender') return;
  setTimeout(send, 1500);
})();
