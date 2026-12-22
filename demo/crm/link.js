/* Именная ссылка: ?ниша.страна.Название  (пример: ?auto.kz.GT-oil-service)
   «~» перед названием = русские буквы, записанные латиницей: так ссылка остаётся короткой и читаемой.
   Если обратное чтение не совпало с исходным названием, кодируем обычным способом (%D0...). */
window.VLink = (() => {
  const M = { 'щ': 'shh', 'ё': 'yo', 'ж': 'zh', 'ч': 'ch', 'ш': 'sh', 'э': 'eh', 'ю': 'yu', 'я': 'ya', 'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'з': 'z', 'и': 'i', 'й': 'j', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'c', 'ъ': 'w', 'ы': 'y', 'ь': 'q' };
  const R = Object.entries(M).map(([a, b]) => [b, a]).sort((x, y) => y[0].length - x[0].length);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const enc = s => [...s].map(ch => { const l = ch.toLowerCase(), t = M[l]; return t === undefined ? ch : (l === ch ? t : cap(t)); }).join('');
  const dec = s => { let o = ''; for (let i = 0; i < s.length;) { const hit = R.find(([b]) => s.slice(i, i + b.length).toLowerCase() === b); if (!hit) { o += s[i++]; continue; } const up = s[i] !== s[i].toLowerCase(); o += up ? hit[1].toUpperCase() : hit[1]; i += hit[0].length; } return o; };
  const sp = s => s.replace(/-/g, '--').replace(/ /g, '-'), unsp = s => s.replace(/--/g, '\u0001').replace(/-/g, ' ').replace(/\u0001/g, '-');
  const clean = s => String(s || '').replace(/[^\p{L}\p{N} .,&+№'’«»"!-]/gu, '').replace(/\s+/g, ' ').replace(/ ?- ?/g, '-').trim().slice(0, 48);
  function build(niche, country, name) {
    const n = clean(name).replace(/[.,!]+$/, '');
    if (!n) return `?${niche}.${country}`;
    let v = encodeURIComponent(sp(n));
    if (/[а-яё]/i.test(n) && !/[a-z]/i.test(n)) { const t = '~' + sp(enc(n)); if (/^[\w~.,&+-]+$/.test(t) && parse(`?${niche}.${country}.${t}`).name === n) v = t; }
    return `?${niche}.${country}.${v}`;
  }
  function parse(search) {
    // мессенджеры и реклама могут дописать &utm_...: берём только первую часть
    const q = String(search || '').replace(/^\?/, '').split(/&(?=[a-z_]+=)/i)[0], a = q.indexOf('.'), b = a < 0 ? -1 : q.indexOf('.', a + 1);
    const niche = a < 0 ? q : q.slice(0, a), country = a < 0 ? '' : (b < 0 ? q.slice(a + 1) : q.slice(a + 1, b));
    let raw = b < 0 ? '' : q.slice(b + 1); try { raw = decodeURIComponent(raw); } catch (e) { raw = ''; }
    const name = raw[0] === '~' ? dec(unsp(raw.slice(1))) : unsp(raw);
    return { niche, country, name: clean(name) };
  }
  return { build, parse, clean };
})();
