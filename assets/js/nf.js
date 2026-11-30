/* 404 на английских адресах: GitHub Pages отдаёт одну корневую 404.html (русскую).
   Если адрес начинается с /en/ — подменяем страницу на /en/404.html (адрес в строке не меняется). */
(function () {
  var d = document.documentElement;
  if (location.pathname.indexOf('/en/') !== 0 || d.lang !== 'ru') return;
  d.style.visibility = 'hidden';
  var show = function () { d.style.visibility = ''; };
  var x = new XMLHttpRequest();
  x.open('GET', '/en/404.html');
  x.onload = function () {
    if (x.status !== 200) return show();
    var put = function () { document.open(); document.write(x.responseText); document.close(); };
    if (document.readyState === 'complete') put(); else window.addEventListener('load', put);
  };
  x.onerror = show;
  x.send();
  setTimeout(show, 4000);
})();
