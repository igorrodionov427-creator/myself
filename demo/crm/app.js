(() => {
  'use strict';
  // без ниши в адресе показываем список всех примеров
  function catalog() {
    const e = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; };
    document.title = 'Примеры программ для бизнеса | VORIQ';
    document.getElementById('company').textContent = 'Примеры программ'; document.getElementById('ptitle').textContent = 'Выберите свой бизнес и попробуйте';
    ['tabs', 'add', 'reset'].forEach(i => document.getElementById(i).remove()); document.querySelector('.cta').remove();
    const box = e('div', 'cat'); Object.entries(NICHES).forEach(([k, n]) => { const a = e('a', 'card'); a.href = '?' + k + '.' + (['kz', 'tj', 'ru'].includes(P.country) ? P.country : 'ru'); a.append(e('b', '', n.title), e('span', '', n.what[0].toUpperCase() + n.what.slice(1))); box.append(a); });
    document.getElementById('view').append(box);
  }
  const P = VLink.parse(location.search);
  if (!Object.hasOwn(NICHES, P.niche)) return catalog();
  const KEY = P.niche, N = NICHES[KEY];
  const C = ['kz', 'tj', 'ru'].includes(P.country) ? P.country : 'ru';
  const CUR = { kz: [6, 100, '₸'], tj: [.12, 5, 'смн'], ru: [1, 50, '₽'] }[C];
  const COMPANY = P.name || 'Ваша компания';
  // форма на главной узнает из адреса, какое демо смотрели и для какой компании
  document.getElementById('fit').href = '/?demo=' + VLink.build(KEY, C, P.name).slice(1) + '#contact';
  const PEOPLE = { kz: ['Айдар К.', 'Динара С.', 'Ерлан М.', 'Алия Т.', 'Сергей В.', 'Марина Л.', 'Нурлан Б.', 'Жанна О.', 'Тимур А.', 'Ольга П.', 'Асель Р.', 'Данияр Ж.', 'Виктория Н.', 'Арман Е.', 'Гульнара И.', 'Максим Д.'],
    tj: ['Фаррух К.', 'Мадина С.', 'Джамшед М.', 'Нигина Т.', 'Рустам В.', 'Зарина Л.', 'Далер Б.', 'Шахноза О.', 'Тимур А.', 'Мехрангез П.', 'Сухроб Р.', 'Фируза Ж.', 'Бахтиёр Н.', 'Парвина Е.', 'Комрон И.', 'Манижа Д.'],
    ru: ['Алексей К.', 'Дарья С.', 'Евгений М.', 'Анна Т.', 'Сергей В.', 'Марина Л.', 'Никита Б.', 'Жанна О.', 'Тимур А.', 'Ольга П.', 'Ирина Р.', 'Денис Ж.', 'Виктория Н.', 'Артём Е.', 'Галина И.', 'Максим Д.'] }[C];
  const PREF = { kz: '+7 700 000-00-', tj: '+992 00 000-00-', ru: '+7 900 000-00-' }[C];
  const LAST = N.stages.length - 1, TIMED = N.mods.includes('schedule'), ROOMS = N.mods.includes('rooms'), LS = 'vq_demo_' + KEY + '_' + C;

  /* ---------- помощники ---------- */
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const plus = (s, n) => { const d = new Date(s + 'T12:00'); d.setDate(d.getDate() + n); return iso(d); };
  const diff = (a, b) => Math.round((new Date(a + 'T12:00') - new Date(b + 'T12:00')) / 864e5);
  const TODAY = iso(new Date());
  const dd = s => s === TODAY ? 'сегодня' : s === plus(TODAY, 1) ? 'завтра' : s === plus(TODAY, -1) ? 'вчера' : new Date(s + 'T12:00').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  const hm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const mins = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const loc = rub => Math.max(CUR[1], Math.round(rub * CUR[0] / CUR[1]) * CUR[1]);
  const money = n => Math.round(n).toLocaleString('ru-RU') + ' ' + CUR[2];
  const plural = (n, a, b, c) => { const x = n % 100, y = n % 10; return n + ' ' + (x > 10 && x < 20 ? c : y === 1 ? a : y > 1 && y < 5 ? b : c); };

  /* ---------- данные ---------- */
  function seed() {
    let h = 7; for (const c of KEY + C) h = Math.imul(h ^ c.charCodeAt(0), 2654435761);
    const rnd = () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const pick = a => a[Math.floor(rnd() * a.length)], recs = []; let id = 1;
    if (ROOMS) N.res.forEach((res, ri) => { let o = -29 + ri % 3; while (o < 9) {
      const s = pick(N.services), nights = 1 + Math.floor(rnd() * 4), end = o + nights, who = o > -18 ? PEOPLE[Math.floor(rnd() * 12)] : pick(PEOPLE);
      const stage = end < 0 ? LAST : end === 0 ? 3 : o <= 0 ? (o === 0 ? 1 : 2) : rnd() > .5 ? 1 : 0;
      recs.push({ id: id++, client: who, phone: PREF + String(10 + PEOPLE.indexOf(who)), service: s[0], price: loc(s[1]) * nights, dur: 0, nights, res, day: plus(TODAY, o), time: null, extra: pick(N.extras), stage, paid: stage === LAST ? rnd() > .05 : false, sent: false });
      o = end + (rnd() > .55 ? 1 : 0); } });
    else
    for (let o = -29; o <= 3; o++) {
      const day = plus(TODAY, o), n = o === 0 ? 7 : o > 0 ? 4 : 3 + Math.floor(rnd() * 3), list = [];
      for (let k = 0; k < n; k++) {
        const s = pick(N.services), dur = s[2] || 0, res = pick(N.res);
        // последние 4 человека давно не приходили: на них видно работу списка «вернуть»
        let who; do who = o > -20 ? PEOPLE[Math.floor(rnd() * 12)] : pick(PEOPLE); while (list.some(r => r.client === who));
        let time = null;
        if (TIMED) {
          for (let tr = 0; tr < 30 && time === null; tr++) { const t = (N.hours[0] + Math.floor(rnd() * (N.hours[1] - N.hours[0]))) * 60 + (rnd() > .6 ? 30 : 0); if (t + dur <= N.hours[1] * 60 && !list.some(r => r.res === res && t < r.time + r.dur && r.time < t + dur)) time = t; }
          if (time === null) continue;
        }
        list.push({ id: id++, client: who, phone: PREF + String(10 + PEOPLE.indexOf(who)), service: s[0], price: loc(s[1]), dur, res, day, time, extra: pick(N.extras), stage: LAST, paid: true, sent: false });
      }
      list.sort((a, b) => a.time - b.time).forEach((r, i) => {
        if (o < 0) { r.paid = rnd() > .05; if (!TIMED && o > -4 && i === 0) { r.stage = 2; r.paid = false; } }
        else { r.paid = false; r.stage = o > 0 ? (rnd() > .5 ? 1 : 0) : TIMED ? [LAST, LAST, 3, 2, 1, 1, 0][i] : [0, 0, 1, 1, 2, 3, LAST][i]; if (r.stage === LAST) r.paid = i !== 1; }
      });
      recs.push(...list);
    }
    const passes = PEOPLE.slice(0, 10).map((c, i) => N.passes && N.passes.mode === 'visits' ? { c, left: [1, 7, 0, 10, 4, 2, 12, 5, 9, 3][i], till: plus(TODAY, [3, 20, 9, 28, 12, 2, 30, 15, 24, -2][i]) } : { c, n: [7, 3, 5, 1, 6, 2, 7, 4, 0, 5][i] % (N.passes ? N.passes.of : 8) });
    const stock = (N.stockNames || N.services.map(s => s[0])).map((s, i) => ({ n: s, q: [14, 3, 41, 2, 18][i], min: 5 }));
    return { day: TODAY, next: id, recs, passes, stock, own: false };
  }
  let S; try { S = JSON.parse(localStorage.getItem(LS)); } catch (e) { S = null; }
  if (!S || !Array.isArray(S.recs)) S = seed();
  else if (S.day !== TODAY) {              // вернулись в другой день: сдвигаем пример, чтобы «сегодня» не было пустым
    if (!S.own) S = seed(); else { const k = diff(TODAY, S.day); S.recs.forEach(r => { r.day = plus(r.day, k); }); S.passes.forEach(p => { if (p.till) p.till = plus(p.till, k); }); S.day = TODAY; }
  }
  const save = () => { S.own = true; try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} };
  const byId = id => S.recs.find(r => r.id === +id);
  const clash = (res, day, t, dur, skip) => S.recs.find(r => r.id !== skip && r.res === res && r.day === day && t < r.time + r.dur && r.time < t + dur);
  const fin = r => plus(r.day, r.nights || 0), busy = (res, day, n) => S.recs.find(r => r.res === res && r.day < plus(day, n) && fin(r) > day);
  const nn = n => plural(n, ...N.unit);
  function freeSlot(res, day, t, dur) { for (let x = Math.max(t, N.hours[0] * 60); x + dur <= N.hours[1] * 60; x += 30) if (!clash(res, day, x, dur)) return x; return null; }
  // ближайшее свободное место: сначала тот же день у других, потом следующие дни
  function findFree(day, dur, nights, t, first) {
    const order = first == null ? N.res.map((_, i) => i) : [first, ...N.res.map((_, i) => i).filter(i => i !== first)];
    for (let k = 0; k < 90; k++) for (const i of order) { const d = plus(day, k);
      if (ROOMS) { if (!busy(N.res[i], d, nights)) return { res: i, day: d }; } else { const x = freeSlot(N.res[i], d, k ? 0 : t, dur); if (x !== null) return { res: i, day: d, time: x }; } }
    return null;
  }
  const freeText = f => `${N.res[f.res]}, ${dd(f.day)}${f.time != null ? ', ' + hm(f.time) : ''}`;
  function clients() {
    const m = new Map();
    S.recs.forEach(r => { const c = m.get(r.client) || { name: r.client, phone: r.phone, n: 0, sum: 0, last: '', next: '', debt: 0 }; m.set(r.client, c); if (r.phone) c.phone = r.phone;
      if (r.stage === LAST) { c.n++; if (r.paid) c.sum += r.price; else c.debt += r.price; if (r.day > c.last) c.last = r.day; } else if (fin(r) >= TODAY && (!c.next || r.day < c.next)) c.next = r.day; });
    return [...m.values()];
  }
  const lost = () => clients().filter(c => c.last && !c.next && diff(TODAY, c.last) >= N.back).sort((a, b) => a.last < b.last ? -1 : 1);

  /* ---------- вид ---------- */
  const TABS = [['today', 'Сегодня'], ['board', N.many], ...N.mods.map(m => [m, { schedule: 'Журнал', passes: N.passes && N.passes.tab, calc: 'Расчёт цены', stock: 'Остатки', rooms: 'Шахматка' }[m]]), ['clients', ({ 'Гость': 'Гости', 'Пациент': 'Пациенты', 'Ученик': 'Ученики', 'Покупатель': 'Покупатели', 'Владелец': 'Владельцы', 'Заказчик': 'Заказчики', 'Турист': 'Туристы' })[N.client] || 'Клиенты'], ['report', 'Отчёт'], ['fit', 'Под вас']];
  let tab = 'today', day = TODAY, q = '', span = 7;
  const stageTag = r => `<span class="tag ${r.stage === LAST ? 'g' : ''}">${esc(N.stages[r.stage])}</span>`;
  const when = r => dd(r.day) + (r.time != null ? ', ' + hm(r.time) : r.nights ? ', ' + nn(r.nights) : '');
  const rowRec = r => `<div class="row">${r.time != null ? `<span class="t">${hm(r.time)}</span>` : ''}<button class="open m" data-open="${r.id}"><b>${esc(r.client)}</b><span>${esc(r.service)} · ${esc(r.res)}${r.nights ? ' · ' + when(r) : r.time == null ? ' · срок ' + dd(r.day) : ''}</span></button>${stageTag(r)}</div>`;

  const V = {
    today() {
      const t = S.recs.filter(r => TIMED ? r.day === TODAY : r.stage < LAST && r.day <= plus(TODAY, 1)).sort((a, b) => TIMED ? a.time - b.time : a.day < b.day ? -1 : 1);
      const paidToday = S.recs.filter(r => r.day === TODAY && r.stage === LAST && r.paid).reduce((s, r) => s + r.price, 0);
      const debts = S.recs.filter(r => r.stage === LAST && !r.paid), debt = debts.reduce((s, r) => s + r.price, 0);
      const conf = S.recs.filter(r => (TIMED || ROOMS) && r.stage === 0 && !r.sent && r.day >= TODAY && r.day <= plus(TODAY, 1)), late = S.recs.filter(r => !TIMED && r.stage < LAST && (ROOMS ? fin(r) : r.day) < TODAY), L = lost();
      const att = [
        ...late.slice(0, 3).map(r => [r.client, `${r.service}: срок был ${dd(r.day)}`, 'просрочено', 'r', `data-open="${r.id}"`, 'Открыть']),
        ...conf.slice(0, 3).map(r => [r.client, `${r.service}, ${when(r)}`, 'не подтверждено', 'a', `data-remind="${r.id}"`, 'Напомнить']),
        ...debts.slice(-2).map(r => [r.client, `${r.service}, ${dd(r.day)}: ${money(r.price)}`, 'не оплачено', 'r', `data-pay="${r.id}"`, 'Оплачено']),
        ...L.slice(0, 2).map(c => [c.name, `последний раз ${dd(c.last)}`, N.backText, '', `data-back="${esc(c.name)}"`, 'Написать'])];
      return `<div class="kpi"><div><b>${t.length}</b><span>${TIMED ? 'записей сегодня' : ROOMS ? 'занято сейчас и на завтра' : 'в работе на сегодня и завтра'}</span></div><div><b>${ROOMS ? N.res.filter(r => busy(r, TODAY, 1)).length + ' из ' + N.res.length : money(paidToday)}</b><span>${ROOMS ? 'занято сегодня' : 'оплачено сегодня'}</span></div><div><b>${money(debt)}</b><span>ждём оплату</span></div><div><b>${L.length}</b><span>пора вернуть</span></div></div>
      <div class="cols c2"><section class="card"><h2>${TIMED ? 'Расписание на сегодня' : ROOMS ? 'Сейчас и завтра' : 'Ближайшие сроки'}</h2>${t.map(rowRec).join('') || '<p class="empty">Пока пусто. Добавьте первую запись.</p>'}</section>
      <section class="card"><h2>Требует внимания</h2>${att.map(a => `<div class="row"><div class="m"><b>${esc(a[0])}</b><span>${esc(a[1])}</span><br><span class="tag ${a[3]}">${esc(a[2])}</span></div><button class="btn sm" ${a[4]}>${a[5]}</button></div>`).join('') || '<p class="empty">Всё под контролем.</p>'}</section></div>`;
    },
    board() {
      return `<div class="bar"><h2>${esc(N.many)}</h2><span class="empty">Перетащите карточку или нажмите «Дальше»</span></div><div class="board">${N.stages.map((s, i) => {
        const all = S.recs.filter(r => r.stage === i), l = (i === LAST ? all.filter(r => r.day >= plus(TODAY, -1)) : all).sort((a, b) => (a.day + hm(a.time || 0)).localeCompare(b.day + hm(b.time || 0)));
        return `<section class="lane" data-lane="${i}"><h3>${esc(s)}<span>${l.length}</span></h3>${l.map(r => `<article class="tk" draggable="true" data-id="${r.id}"><button class="open" data-open="${r.id}"><b>${esc(r.client)}</b><div class="s">${esc(r.service)}<br>${esc(r.extra)}</div></button><div class="f"><span>${when(r)}<br>${money(r.price)}</span>${i < LAST ? `<button class="btn sm" data-next="${r.id}">Дальше</button>` : r.paid ? '<span class="tag g">оплачено</span>' : `<button class="btn sm" data-pay="${r.id}">Оплачено</button>`}</div></article>`).join('') || '<p class="empty">Нет карточек</p>'}</section>`; }).join('')}</div>`;
    },
    schedule() {
      const [a, b] = N.hours, rows = (b - a) * 2, L = S.recs.filter(r => r.day === day && r.time != null);
      let g = `<div class="h" style="border-left:0;grid-column:1;grid-row:1"></div>` + N.res.map((r, i) => `<div class="h" style="grid-column:${i + 2};grid-row:1">${esc(r)}</div>`).join('');
      for (let k = 0; k < rows; k++) { if (k % 2 === 0) g += `<div class="hr" style="grid-column:1;grid-row:${k + 2}/span 2">${hm(a * 60 + k * 30)}</div>`;
        N.res.forEach((r, i) => { const t = a * 60 + k * 30; if (!clash(r, day, t, 30)) g += `<button class="slot" style="grid-column:${i + 2};grid-row:${k + 2}" data-slot="${i}|${t}" aria-label="Записать: ${esc(r)}, ${hm(t)}">+ ${hm(t)}</button>`; }); }
      L.forEach(r => { g += `<button class="ev ${r.stage === LAST ? 'done' : r.stage > 1 ? 'now' : ''}" data-open="${r.id}" style="grid-column:${N.res.indexOf(r.res) + 2};grid-row:${Math.floor((r.time - a * 60) / 30) + 2}/span ${Math.max(1, Math.ceil(r.dur / 30))}"><b>${hm(r.time)} ${esc(r.client)}</b>${esc(r.service)}</button>`; });
      return `<div class="bar"><h2>Журнал: ${dd(day)}</h2><button class="btn sm" data-day="-1" aria-label="День назад">←</button><button class="btn sm" data-day="0">Сегодня</button><button class="btn sm" data-day="1" aria-label="День вперёд">→</button></div><p class="empty" style="padding-top:0">Нажмите на свободное время, чтобы записать. Два человека на одно время не встанут.</p><div class="gridw"><div class="grid" style="grid-template-columns:52px repeat(${N.res.length},minmax(120px,1fr));grid-template-rows:auto repeat(${rows},26px)">${g}</div></div>`;
    },
    rooms() {
      const D = [...Array(10)].map((_, i) => plus(day, i - 2));
      let g = '<div class="h" style="grid-column:1;grid-row:1;border-left:0"></div>' + D.map((d, i) => `<div class="h${d === TODAY ? ' td' : ''}" style="grid-column:${i + 2};grid-row:1">${new Date(d + 'T12:00').toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric' })}</div>`).join('');
      N.res.forEach((x, k) => {
        g += `<div class="hr rn" style="grid-column:1;grid-row:${k + 2}">${esc(x)}</div>`;
        D.forEach((d, i) => { if (!busy(x, d, 1)) g += `<button class="slot" style="grid-column:${i + 2};grid-row:${k + 2}" data-room="${k}|${d}" aria-label="Забронировать: ${esc(x)}, ${dd(d)}">+</button>`; });
        S.recs.filter(r => r.res === x && r.day <= D[9] && fin(r) > D[0]).forEach(r => { const f = Math.max(0, diff(r.day, D[0])), t = Math.min(10, diff(fin(r), D[0])); g += `<button class="ev ${r.stage === LAST ? 'done' : r.stage > 1 ? 'now' : ''}" data-open="${r.id}" style="grid-row:${k + 2};grid-column:${f + 2}/${t + 2}"><b>${esc(r.client)}</b>${esc(N.stages[r.stage])}</button>`; });
      });
      return `<div class="bar"><h2>Шахматка</h2><button class="btn sm" data-day="-7" aria-label="Неделя назад">←</button><button class="btn sm" data-day="0">Сегодня</button><button class="btn sm" data-day="7" aria-label="Неделя вперёд">→</button></div><p class="empty" style="padding-top:0">Нажмите на свободный день, чтобы забронировать. Двойную бронь программа не пропустит.</p><div class="gridw"><div class="grid" style="grid-template-columns:116px repeat(10,minmax(70px,1fr));grid-template-rows:auto repeat(${N.res.length},52px)">${g}</div></div>`;
    },
    passes() {
      const p = N.passes;
      if (p.mode === 'visits') return `<h2>${esc(p.tab)}</h2><div class="card">${S.passes.map((x, i) => { const d = diff(x.till, TODAY), end = x.left < 1 || d < 0, low = !end && (x.left < 3 || d < 4);
        return `<div class="row"><div class="m"><b>${esc(x.c)}</b><span>осталось ${x.left} из ${p.of} · до ${dd(x.till)}</span> ${end ? '<span class="tag r">закончился</span>' : low ? '<span class="tag a">скоро закончится</span>' : ''}<div class="pb ${end || low ? 'low' : ''}"><i style="width:${x.left / p.of * 100}%"></i></div></div>${end ? `<button class="btn sm" data-renew="${i}">Продлить</button>` : `<button class="btn sm" data-visit="${i}">Отметить визит</button>`}</div>`; }).join('')}</div>`;
      return `<h2>${esc(p.tab)}: каждый ${p.of}-й визит, ${esc(p.gift)}</h2><div class="card">${S.passes.map((x, i) => `<div class="row"><div class="m"><b>${esc(x.c)}</b><span>${x.n >= p.of - 1 ? 'следующий визит: ' + esc(p.gift) : plural(x.n, 'визит', 'визита', 'визитов') + ' из ' + p.of}</span><div class="pb"><i style="width:${x.n / p.of * 100}%"></i></div></div><button class="btn sm" data-stamp="${i}">+ визит</button></div>`).join('')}</div>`;
    },
    calc() {
      const c = N.calc;
      return `<div class="cols c2"><form class="card" id="calc"><h2>Расчёт цены</h2><label>Что делаем<select name="t">${c.types.map((t, i) => `<option value="${i}">${esc(t[0])}: ${money(rate(t[1]))}</option>`).join('')}</select></label><label>${esc(c.qty)}<input name="q" type="number" inputmode="decimal" min="1" max="100000" value="${c.start || (KEY === 'remont' ? 54 : 10)}"></label>${c.adds.map((a, i) => `<label class="ck"><input type="checkbox" name="a${i}">${esc(a[0])}${a[2] === 's' ? ': ' + money(loc(a[1])) : ''}</label>`).join('')}</form><section class="card"><h2>Итого клиенту</h2><div class="total" id="sum"></div><p id="sumd" class="empty"></p><button class="btn pri" id="mk">Создать заказ из расчёта</button><p class="empty">В рабочей версии здесь ваш прайс, скидки и печать предложения.</p></section></div>`;
    },
    stock() {
      return `<h2>Остатки</h2><div class="card">${S.stock.map((x, i) => `<div class="row"><div class="m"><b>${esc(x.n)}</b><span>${x.q} шт. на складе, минимум ${x.min}</span> ${x.q <= x.min ? '<span class="tag r">пора заказать</span>' : ''}</div><button class="btn sm" data-stock="${i}|-1" aria-label="Списать 1">−1</button><button class="btn sm" data-stock="${i}|10">+10</button></div>`).join('')}</div><p class="empty">Новый заказ сам списывает товар со склада.</p>`;
    },
    clients() {
      return `<div class="bar"><h2>${TABS.find(t => t[0] === 'clients')[1]}</h2></div><label>Поиск по имени или телефону<input id="q" type="search" value="${esc(q)}" autocomplete="off"></label><div class="card" id="cl">${clientRows()}</div>`;
    },
    report() {
      const from = plus(TODAY, 1 - span), L = S.recs.filter(r => r.day >= from && r.day <= TODAY && r.stage === LAST && r.paid), sum = L.reduce((s, r) => s + r.price, 0);
      const grp = k => { const m = {}; L.forEach(r => { m[r[k]] = (m[r[k]] || 0) + r.price; }); const a = Object.entries(m).sort((x, y) => y[1] - x[1]), mx = a.length ? a[0][1] : 1; return `<div class="rep">${a.map(([n, v]) => `<span>${esc(n)}</span><div class="pb"><i style="width:${v / mx * 100}%"></i></div><span>${money(v)}</span>`).join('')}</div>`; };
      return `<div class="bar"><h2>Отчёт</h2>${[7, 30].map(n => `<button class="btn sm ${span === n ? 'pri' : ''}" data-span="${n}" aria-pressed="${span === n}">${n} дней</button>`).join('')}</div><div class="kpi"><div><b>${money(sum)}</b><span>${N.sum || 'Выручка'}</span></div><div><b>${L.length}</b><span>завершено и оплачено</span></div><div><b>${money(L.length ? sum / L.length : 0)}</b><span>в среднем</span></div><div><b>${new Set(L.map(r => r.client)).size}</b><span>разных людей</span></div></div><div class="cols c2"><section class="card"><h3>По видам</h3>${grp('service')}</section><section class="card"><h3>${esc(N.resName)}</h3>${grp('res')}</section></div>`;
    },
    fit() {
      return `<div class="cols c2"><section class="card"><h2>Что добавить в вашу версию?</h2><p>Отметьте нужное. Из этого получится готовое сообщение, отправите его сами.</p><form id="wish">${N.wish.map((w, i) => `<label class="ck"><input type="checkbox" name="w" value="${i}">${esc(w)}</label>`).join('')}<label style="margin-top:12px">Как у вас это устроено сейчас и чего не хватает<textarea name="t" maxlength="600"></textarea></label></form></section><section class="card"><h2>Сообщение</h2><p id="wm" style="white-space:pre-wrap;overflow-wrap:anywhere"></p><div class="acts"><a class="btn pri" id="wa" target="_blank" rel="noopener">Отправить в WhatsApp</a><a class="btn" id="tg" target="_blank" rel="noopener">Открыть Telegram</a><button class="btn" id="cp" type="button">Скопировать</button></div><p class="empty">Ответит Игорь, VORIQ. Начать можно с одной главной функции.</p></section></div>`;
    }
  };
  const rate = r => { const v = r * CUR[0]; return v < 100 ? Math.max(1, Math.round(v)) : Math.round(v / 10) * 10; };
  function clientRows() {
    const s = q.trim().toLowerCase(), dg = s.replace(/\D/g, '');
    return clients().filter(c => !s || c.name.toLowerCase().includes(s) || (dg.length > 1 && c.phone.replace(/\D/g, '').includes(dg))).sort((a, b) => b.sum - a.sum).map(c => `<div class="row"><button class="open m" data-client="${esc(c.name)}"><b>${esc(c.name)}</b><span>${plural(c.n, 'визит', 'визита', 'визитов')} · ${money(c.sum)}${c.last ? ' · был ' + dd(c.last) : ''}</span></button>${c.debt ? '<span class="tag r">долг</span>' : c.next ? `<span class="tag">${dd(c.next)}</span>` : ''}</div>`).join('') || '<p class="empty">Никого не нашли.</p>';
  }
  function draw(focus) {
    $('#tabs').innerHTML = TABS.map(([k, n]) => `<button type="button" data-tab="${k}" ${k === tab ? 'aria-current="page"' : ''}>${esc(n)}</button>`).join('');
    $('#view').innerHTML = V[tab]();
    if (tab === 'calc') calcSum(); if (tab === 'fit') wish();
    if (focus) { const b = $('#tabs [aria-current]'), box = $('#tabs'); box.scrollLeft = b.offsetLeft - 40; b.focus({ preventScroll: true }); scrollTo(0, 0); }
  }
  let tt; const toast = s => { const e = $('#toast'); e.textContent = s; e.className = 'on'; clearTimeout(tt); tt = setTimeout(() => { e.className = ''; }, 3200); };
  const dlg = $('#dlg'), modal = h => { dlg.innerHTML = h; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; };

  /* ---------- окна ---------- */
  function form(pre = {}) {
    if ((TIMED || ROOMS) && pre.res == null) { const f = findFree(pre.day || TODAY, N.services[0][2] || 0, 2, (N.hours ? N.hours[0] + 3 : 0) * 60); if (f) pre = { ...pre, ...f }; }
    modal(`<form id="nf"><h2 id="dlgT">${esc(N.add)}</h2><div id="err" aria-live="assertive"></div><label>${esc(N.client)}<input name="client" list="ppl" required maxlength="60" autocomplete="off" value="${esc(pre.client || '')}"></label><datalist id="ppl">${clients().map(c => `<option value="${esc(c.name)}">`).join('')}</datalist><label>Телефон<input name="phone" type="tel" maxlength="25" autocomplete="off"></label><label>Что нужно<select name="service">${N.services.map((s, i) => `<option value="${i}" ${pre.service === i ? 'selected' : ''}>${esc(s[0])}: ${money(loc(s[1]))}</option>`).join('')}</select></label><label>${esc(N.extra)}<input name="extra" maxlength="80" value="${esc(pre.extra || '')}"></label><label>${esc(N.resName)}<select name="res">${N.res.map((r, i) => `<option value="${i}" ${pre.res === i ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select></label><div class="${TIMED || ROOMS ? 'two' : ''}"><label>${TIMED ? 'Дата' : ROOMS ? 'Начало' : 'Срок'}<input name="day" type="date" required value="${pre.day || TODAY}"></label>${TIMED ? `<label>Время<input name="time" type="time" step="1800" required value="${hm(pre.time != null ? pre.time : (N.hours[0] + 3) * 60)}"></label>` : ROOMS ? `<label>Сколько ${N.unit[2]}<input name="nights" type="number" inputmode="numeric" min="1" max="60" required value="2"></label>` : ''}</div>${pre.price ? `<p>Цена из расчёта: <b>${money(pre.price)}</b></p>` : ''}<div class="acts"><button class="btn" type="button" data-close>Отмена</button><button class="btn pri">Сохранить</button></div></form>`);
    $('#nf').addEventListener('submit', e => {
      e.preventDefault(); const f = e.target.elements, s = N.services[+f.service.value], res = N.res[+f.res.value], client = f.client.value.trim(), dur = s[2] || 0;
      const err = h => { $('#err').innerHTML = `<div class="msg err">${h}</div>`; dlg.scrollTop = 0; };
      const offer = (h, x) => { err(h + (x ? `<br><button type="button" class="btn sm" id="fr">Поставить: ${esc(freeText(x))}</button>` : '')); if (x) $('#fr').onclick = () => { f.res.value = x.res; f.day.value = x.day; if (x.time != null) f.time.value = hm(x.time); $('#nf').requestSubmit(); }; };
      if (!client) return err('Укажите имя.');
      let t = null;
      if (TIMED) {
        t = mins(f.time.value);
        if (t < N.hours[0] * 60 || t + dur > N.hours[1] * 60) return err(`Работаем с ${N.hours[0]}:00 до ${N.hours[1]}:00, а «${esc(s[0])}» занимает ${dur} мин.`);
        const c = clash(res, f.day.value, t, dur);
        if (c) { offer(`${esc(res)}: с ${hm(c.time)} до ${hm(c.time + c.dur)} занято (${esc(c.client)}).`, findFree(f.day.value, dur, 0, t, +f.res.value)); return; }
      }
      let nights = 0;
      if (ROOMS) {
        nights = Math.min(60, Math.max(1, Math.round(+f.nights.value || 1))); const c = busy(res, f.day.value, nights);
        if (c) { offer(`${esc(res)}: занято до ${dd(fin(c))} (${esc(c.client)}).`, findFree(f.day.value, 0, nights, 0, +f.res.value)); return; }
      }
      const old = S.recs.find(r => r.client === client);
      const r = { id: S.next++, client, phone: f.phone.value.trim() || (old ? old.phone : ''), service: pre.name || s[0], price: pre.price || loc(s[1]) * (nights || 1), dur, ...(nights ? { nights } : {}), res, day: f.day.value, time: t, extra: f.extra.value.trim(), stage: 0, paid: false, sent: false };
      S.recs.push(r);
      if (N.mods.includes('stock')) { const x = S.stock[+f.service.value]; if (x && x.q > 0) x.q--; }
      save(); dlg.close(); if (tab === 'schedule' || tab === 'rooms') day = r.day; draw(); toast(`Сохранено: ${client}, ${when(r)}`);
    });
  }
  function card(id) {
    const r = byId(id); if (!r) return;
    modal(`<h2 id="dlgT">${esc(r.client)}</h2><dl class="kv"><dt>Телефон</dt><dd>${esc(r.phone || 'не указан')}</dd><dt>${esc(N.one)}</dt><dd>${esc(r.service)}</dd><dt>${esc(N.extra)}</dt><dd>${esc(r.extra || 'нет')}</dd><dt>${esc(N.resName)}</dt><dd>${esc(r.res)}</dd><dt>${TIMED || ROOMS ? 'Когда' : 'Срок'}</dt><dd>${when(r)}</dd><dt>${N.sum || 'Сумма'}</dt><dd>${money(r.price)} ${r.paid ? '<span class="tag g">оплачено</span>' : ''}</dd></dl><label>Этап<select id="st">${N.stages.map((s, i) => `<option value="${i}" ${i === r.stage ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></label><div class="acts"><button class="btn" data-del="${r.id}">Удалить</button>${r.stage < LAST ? `<button class="btn" data-remind="${r.id}">Напомнить</button>` : ''}${r.paid ? '' : `<button class="btn" data-pay="${r.id}">Оплачено</button>`}<button class="btn pri" data-close>Готово</button></div>`);
    $('#st').onchange = e => { r.stage = +e.target.value; save(); draw(); toast('Этап: ' + N.stages[r.stage]); };
  }
  function message(name, text, done) {
    modal(`<h2 id="dlgT">Сообщение: ${esc(name)}</h2><label>Текст<textarea id="mt">${esc(text)}</textarea></label><div class="msg">Это пример, никому ничего не уйдёт. В рабочей версии такие сообщения отправляются сами: в WhatsApp, Telegram или по SMS.</div><div class="acts"><button class="btn" data-close>Закрыть</button><button class="btn pri" id="ok">Показать, как отправится</button></div>`);
    $('#ok').onclick = () => { if (done) done(); dlg.close(); draw(); toast('Отмечено как отправленное (пример)'); };
  }
  function person(name) {
    const c = clients().find(x => x.name === name); if (!c) return; const h = S.recs.filter(r => r.client === name).sort((a, b) => b.day.localeCompare(a.day)).slice(0, 8);
    modal(`<h2 id="dlgT">${esc(name)}</h2><p>${esc(c.phone || 'телефон не указан')}<br>${plural(c.n, 'визит', 'визита', 'визитов')}, всего ${money(c.sum)}${c.debt ? `, долг ${money(c.debt)}` : ''}</p><h3>История</h3>${h.map(r => `<div class="row"><div class="m"><b>${esc(r.service)}</b><span>${when(r)} · ${esc(r.extra)}</span></div>${stageTag(r)}</div>`).join('')}<div class="acts"><button class="btn" data-close>Закрыть</button><button class="btn pri" data-again="${esc(name)}">${esc(N.add)}</button></div>`);
  }
  function calcSum() {
    const f = $('#calc').elements, t = N.calc.types[+f.t.value], n = Math.min(1e5, Math.max(0, parseFloat(String(f.q.value).replace(',', '.')) || 0)); let s = rate(t[1]) * n, parts = [`${t[0]} × ${n}`];
    N.calc.adds.forEach((a, i) => { if (f['a' + i].checked && a[2] === 'p') { s *= 1 + a[1] / 100; parts.push(a[0]); } }); N.calc.adds.forEach((a, i) => { if (f['a' + i].checked && a[2] === 's') { s += loc(a[1]); parts.push(a[0]); } });
    $('#sum').textContent = money(s); $('#sumd').textContent = parts.join(', '); $('#mk').disabled = !n; $('#mk').onclick = () => form({ price: Math.round(s), name: t[0].replace(/,.*$/, ''), extra: parts.join(', ').slice(0, 80) });
  }
  function wish() {
    const f = $('#wish'), w = [...f.querySelectorAll('[name=w]:checked')].map(x => '• ' + N.wish[+x.value]), t = f.elements.t.value.trim();
    const m = `Здравствуйте! Посмотрели пример «${N.title}»${P.name ? ' для ' + P.name : ''}.` + (w.length ? '\n\nНам нужно:\n' + w.join('\n') : '') + (t ? '\n\nСейчас у нас так: ' + t : '') + '\n\nРасскажите, с чего можно начать?';
    $('#wm').textContent = m; $('#wa').href = 'https://wa.me/79670450339?text=' + encodeURIComponent(m); $('#tg').href = 'https://t.me/rydr3?text=' + encodeURIComponent(m);
    $('#cp').onclick = async () => { try { await navigator.clipboard.writeText(m); toast('Сообщение скопировано'); } catch (e) { toast('Не получилось скопировать, выделите текст вручную'); } };
  }

  /* ---------- события ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('button,[data-close]'); if (!b) return; const d = b.dataset;
    if (d.tab) { tab = d.tab; draw(true); }
    else if ('close' in d) dlg.close();
    else if (d.open) card(d.open);
    else if (d.next) { const r = byId(d.next); r.stage = Math.min(LAST, r.stage + 1); save(); draw(); toast(`${r.client}: ${N.stages[r.stage]}`); }
    else if (d.pay) { const r = byId(d.pay); r.paid = true; save(); if (dlg.open) dlg.close(); draw(); toast(`Оплачено: ${money(r.price)}`); }
    else if (d.del) { S.recs = S.recs.filter(r => r.id !== +d.del); save(); dlg.close(); draw(); toast('Удалено'); }
    else if (d.remind) { const r = byId(d.remind); message(r.client, `Здравствуйте, ${r.client.split(' ')[0]}! Это ${COMPANY}: ` + N.remind.replace('{service}', r.service).replace('{date}', dd(r.day)).replace('{time}', r.time != null ? hm(r.time) : '') + '. Всё в силе?', () => { r.sent = true; save(); }); }
    else if (d.back) message(d.back, `Здравствуйте, ${d.back.split(' ')[0]}! Это ${COMPANY}. Давно вас не видели. Подобрать удобное время?`);
    else if (d.client) person(d.client);
    else if (d.again) form({ client: d.again });
    else if (d.slot) { const [i, t] = d.slot.split('|').map(Number); form({ res: i, time: t, day }); }
    else if (d.room) { const [i, x] = d.room.split('|'); form({ res: +i, day: x }); }
    else if (d.day) { day = +d.day ? plus(day, +d.day) : TODAY; draw(); }
    else if (d.span) { span = +d.span; draw(); }
    else if (d.visit) { const x = S.passes[+d.visit]; x.left--; save(); draw(); toast(`${x.c}: осталось ${x.left}`); }
    else if (d.renew) { const x = S.passes[+d.renew]; x.left = N.passes.of; x.till = plus(TODAY, 30); save(); draw(); toast(`${x.c}: продлено до ${dd(x.till)}`); }
    else if (d.stamp) { const x = S.passes[+d.stamp]; x.n++; const gift = x.n >= N.passes.of; if (gift) x.n = 0; save(); draw(); toast(gift ? `${x.c}: ${N.passes.gift}!` : `${x.c}: визит отмечен`); }
    else if (d.stock) { const [i, n] = d.stock.split('|').map(Number); S.stock[i].q = Math.max(0, S.stock[i].q + n); save(); draw(); }
    else if (b.id === 'add') form(tab === 'schedule' ? { day } : {});
    else if (b.id === 'reset') { S = seed(); try { localStorage.removeItem(LS); } catch (x) {} day = TODAY; q = ''; draw(); toast('Исходные данные восстановлены'); }
  });
  document.addEventListener('input', e => { if (e.target.id === 'q') { q = e.target.value; $('#cl').innerHTML = clientRows(); } else if (e.target.closest('#calc')) calcSum(); else if (e.target.closest('#wish')) wish(); });
  document.addEventListener('submit', e => { if (e.target.id === 'calc' || e.target.id === 'wish') e.preventDefault(); });
  let drag = null;
  document.addEventListener('dragstart', e => { const c = e.target.closest && e.target.closest('.tk'); if (c) { drag = c.dataset.id; e.dataTransfer.setData('text/plain', drag); } });
  document.addEventListener('dragover', e => { const l = e.target.closest && e.target.closest('.lane'); document.querySelectorAll('.lane.over').forEach(x => x !== l && x.classList.remove('over')); if (l && drag) { e.preventDefault(); l.classList.add('over'); } });
  document.addEventListener('drop', e => { const l = e.target.closest && e.target.closest('.lane'); if (l && drag) { e.preventDefault(); const r = byId(drag); r.stage = +l.dataset.lane; save(); draw(); } drag = null; });
  document.addEventListener('dragend', () => { drag = null; document.querySelectorAll('.lane.over').forEach(x => x.classList.remove('over')); });

  document.title = `Демо «${N.title}»: ${COMPANY} | VORIQ`;
  $('#company').textContent = COMPANY; $('#ptitle').textContent = N.title; $('#add').textContent = '+ ' + N.one;
  draw();
})();
