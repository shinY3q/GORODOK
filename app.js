'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const page = document.body.dataset.page;
let language = 'uk';

/* ================= Дані ================= */

// Магазини Технохабу: назви, телефони, графіки та сайти взято з gorodok.ua/tehnohab-magazini-tehniki/ (грудень 2026).
const categories = {
  phones: {uk: 'Смартфони й гаджети', en: 'Smartphones & gadgets'},
  apple: {uk: 'Техніка Apple', en: 'Apple'},
  home: {uk: 'Побутова техніка', en: 'Home appliances'},
  pc: {uk: 'Комп’ютери й геймінг', en: 'Computers & gaming'},
  acc: {uk: 'Аксесуари', en: 'Accessories'},
  mobile: {uk: 'Мобільний зв’язок', en: 'Mobile operator'},
  vape: {uk: 'Вейп', en: 'Vape'}
};
const stores = [
  {id: 'citrus', name: 'Citrus', cats: ['phones', 'apple'], color: 'yellow', open: '10:00', close: '20:00', tel: '044 503 70 30', site: 'ctrs.com.ua',
    uk: 'Гаджети, смартфони, розумний дім, акустика', en: 'Gadgets, smartphones, smart home, audio'},
  {id: 'foxtrot', name: 'Фокстрот', en_name: 'Foxtrot', cats: ['home', 'phones'], color: 'pink', open: '10:00', close: '21:00', tel: '0 800 300 353', site: 'foxtrot.com.ua',
    uk: 'Цифрова та побутова техніка', en: 'Electronics and home appliances'},
  {id: 'allo', name: 'Алло', en_name: 'Allo', cats: ['phones'], color: 'yellow', open: '10:00', close: '22:00', tel: '050 422 52 16', site: 'allo.ua',
    uk: 'Смартфони, гаджети, видача онлайн-замовлень', en: 'Smartphones, gadgets, online order pickup'},
  {id: 'comfy', name: 'Comfy', cats: ['home', 'phones'], color: 'violet', open: '10:00', close: '21:00', tel: '0 800 303 505', site: 'comfy.ua',
    uk: 'Побутова техніка та електроніка', en: 'Home appliances and electronics'},
  {id: 'yabko', name: 'Ябко', en_name: 'Jabko', cats: ['apple', 'phones'], color: 'blue', open: '10:00', close: '20:00', tel: '0 800 307 775', site: 'jabko.ua',
    uk: 'Apple, Google Pixel, Samsung, Dyson, JBL, Marshall', en: 'Apple, Google Pixel, Samsung, Dyson, JBL, Marshall'},
  {id: 'xiaomi', name: 'Xiaomi', cats: ['phones', 'home'], color: 'pink', open: '10:00', close: '21:00', tel: '099 354 58 20', site: 'mi.com',
    uk: 'Смартфони, розумний дім, техніка Xiaomi', en: 'Smartphones, smart home, Xiaomi devices'},
  {id: 'mta', name: 'MTA', cats: ['phones', 'apple'], color: 'lime', open: '10:00', close: '22:00', tel: '095 405 15 15', site: 'mta.ua',
    uk: 'Смартфони, ноутбуки та цифрова техніка', en: 'Smartphones, laptops and electronics'},
  {id: 'idobrik', name: 'iDobrik', cats: ['apple'], color: 'violet', open: '10:00', close: '20:00', tel: '063 978 20 28', site: 'idobrik.ua',
    uk: 'Нові та вживані iPhone, iPad, MacBook, ремонт Apple', en: 'New and used iPhone, iPad, MacBook, Apple repair'},
  {id: 'telemart', name: 'Telemart', cats: ['pc'], color: 'lime', open: '09:00', close: '21:00', tel: '067 400 08 80', site: 'telemart.ua',
    uk: 'Ігрові та робочі ПК, збирання під задачу', en: 'Gaming and work PCs built to order'},
  {id: 'brain', name: 'Brain', cats: ['pc'], color: 'blue', open: '10:00', close: '19:00', tel: '093 460 25 30', site: 'brain.com.ua',
    uk: 'Комп’ютери, комплектуючі та гаджети', en: 'Computers, components and gadgets'},
  {id: 'gt-racer', name: 'GT Racer', cats: ['pc'], color: 'pink', open: '10:00', close: '21:00', tel: '0 800 21 24 20',
    uk: 'Геймерські та офісні крісла, комп’ютерні столи', en: 'Gaming and office chairs, computer desks'},
  {id: 'lifecell', name: 'Lifecell', cats: ['mobile', 'phones'], color: 'yellow', open: '10:00', close: '21:00', tel: '0 800 303 505', site: 'lifecell.ua',
    uk: 'Зв’язок, поповнення, смартфони та аксесуари', en: 'Mobile plans, top-up, phones and accessories'},
  {id: 'techno-yizhak', name: 'Техно Їжак', en_name: 'Techno Yizhak', cats: ['acc', 'apple'], color: 'lime', open: '10:00', close: '20:00', tel: '0 800 204 402', site: 'ti.ua',
    uk: 'Гаджети та аксесуари, власні бренди для Apple', en: 'Gadgets and accessories, own brands for Apple'},
  {id: 'redi', name: 'Redi', cats: ['acc'], color: 'pink', open: '10:00', close: '22:00', tel: '068 867 12 12', site: 'redi.ua',
    uk: 'Мобільні аксесуари', en: 'Mobile accessories'},
  {id: 'case-store', name: 'Case Store', cats: ['acc'], color: 'yellow', open: '10:00', close: '22:00',
    uk: 'Аксесуари до мобільних телефонів', en: 'Phone accessories'},
  {id: 'my-device', name: 'My Device', cats: ['acc'], color: 'blue', tel: '099 477 70 03', site: 'my-device.com.ua',
    uk: 'Чохли, захисне скло, зарядки, навушники', en: 'Cases, screen protectors, chargers, headphones'},
  {id: 'vapors', name: 'Vapors', cats: ['vape'], color: 'violet', open: '10:00', close: '21:00', tel: '063 071 44 86', site: 'getvape.com.ua',
    uk: 'Електронні сигарети та рідини', en: 'E-cigarettes and liquids'}
];
// Інші магазини для пошуку на головній (повний каталог підтягується з бекенду).
const otherShops = [
  {name: 'Sinsay', cat: {uk: 'Одяг і взуття', en: 'Fashion'}, url: 'https://gorodok.ua/odyag-vzuttya-aksesuari/sinsay/'},
  {name: 'Clasna', cat: {uk: 'Одяг і взуття', en: 'Fashion'}, url: 'https://gorodok.ua/odyag-vzuttya-aksesuari/clasna/'},
  {name: 'Intertop Outlet', cat: {uk: 'Одяг і взуття', en: 'Fashion'}, url: 'https://gorodok.ua/odyag-vzuttya-aksesuari/intertop-outlet/'},
  {name: 'Sport City outlet', cat: {uk: 'Одяг і взуття', en: 'Fashion'}, url: 'https://gorodok.ua/odyag-vzuttya-aksesuari/sport_city_outlet/'},
  {name: 'Сільпо', en_name: 'Silpo', cat: {uk: 'Продукти', en: 'Groceries'}, url: 'https://gorodok.ua/produkti-harchuvannya/'}
];
const allShops = [
  ...stores.map(s => ({name: s.name, en_name: s.en_name, cat: {uk: 'Технохаб', en: 'Tech Hub'}, url: 'technohub.html#' + s.id})),
  ...otherShops
].sort((a, b) => a.name.localeCompare(b.name, 'uk'));

// Демо-акції для макета. Дата завершення рахується від сьогодні, тож завершені акції зникають самі.
const promos = [
  {store: 'Сільпо', big: '−15%', color: 'lime', days: 2, img: 'promo-grocery', uk: 'Святковий кошик для всієї родини', en: 'Holiday basket for the whole family', url: 'https://gorodok.ua/produkti-harchuvannya/'},
  {store: 'Comfy', big: '−25%', color: 'violet', days: 4, img: 'promo-kitchen', hub: 'comfy', uk: 'Знижки на техніку для кухні', en: 'Kitchen appliance deals'},
  {store: 'Техно Їжак', big: '−40%', color: 'yellow', days: 6, img: 'promo-accessories', hub: 'techno-yizhak', uk: 'Знижка на другий аксесуар', en: '40% off your second accessory'},
  {store: 'Clasna', big: '−30%', color: 'blue', days: 7, img: 'promo-shoes', uk: 'Зимове взуття', en: 'Winter shoes', url: 'https://gorodok.ua/odyag-vzuttya-aksesuari/clasna/'},
  {store: 'Intertop Outlet', big: '1+1', color: 'pink', days: 9, img: 'promo-fashion', uk: 'Друга річ у подарунок', en: 'Second item free', url: 'https://gorodok.ua/odyag-vzuttya-aksesuari/intertop-outlet/'},
  {store: 'Sinsay', big: '−50%', color: 'yellow', days: 12, img: 'shopping', uk: 'Зимовий розпродаж одягу', en: 'Winter clothing sale', url: 'https://gorodok.ua/odyag-vzuttya-aksesuari/sinsay/'},
  {store: 'GT Racer', big: '−20%', color: 'blue', days: 15, img: 'promo-gaming-chair', hub: 'gt-racer', uk: 'Крісло й стіл комплектом', en: 'Chair and desk bundle'},
  {store: 'Ябко', big: 'Trade-in', color: 'lime', days: 20, img: 'promo-trade-in', hub: 'yabko', uk: 'Обміняйте старий смартфон на новий', en: 'Trade in your old smartphone'},
  {store: 'Telemart', big: '0%', color: 'violet', days: 25, img: 'promo-gaming-pc', hub: 'telemart', uk: 'Ігровий ПК у розстрочку без переплат', en: 'Gaming PC in interest-free instalments'},
  {store: 'Brain', big: '−10%', color: 'yellow', days: -3, hub: 'brain', uk: 'Акція вже завершилась і не показується', en: 'Finished offer, hidden automatically'}
];
const tasks = [
  {cat: 'phones', icon: 'phone', img: 'task-smartphone', color: 'pink', uk: 'Купити смартфон', en: 'Buy a smartphone'},
  {cat: 'apple', icon: 'laptop', img: 'task-apple', color: 'blue', uk: 'Apple: купити чи полагодити', en: 'Apple: buy or repair'},
  {cat: 'home', icon: 'washer', img: 'task-home', color: 'yellow', uk: 'Техніка для дому', en: 'Home appliances'},
  {cat: 'pc', icon: 'gamepad', img: 'task-gaming', color: 'violet', uk: 'Ігровий або робочий ПК', en: 'Gaming or work PC'},
  {cat: 'acc', icon: 'plug', img: 'task-accessories', color: 'lime', uk: 'Чохол, скло, зарядка', en: 'Case, screen glass, charger'}
];

/* ================= Допоміжне ================= */

const t = item => item[language] ?? item.uk;
const storeName = s => (language === 'en' && s.en_name) || s.name;
const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids.filter(k => k !== null && k !== undefined && k !== false));
  return node;
};
const icon = (id, cls = 'icon') => {
  const span = document.createElement('span');
  span.innerHTML = `<svg class="${cls}"><use href="#${id}"/></svg>`;
  return span.firstChild;
};
const today = new Date(); today.setHours(0, 0, 0, 0);
const addDays = n => new Date(today.getTime() + n * 864e5);
function plural(n, one, few, many) {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return one;
  if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return few;
  return many;
}
function kyivMinutes() {
  const parts = new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}).formatToParts(new Date());
  const get = type => Number(parts.find(p => p.type === type).value);
  return get('hour') * 60 + get('minute');
}
const toMin = hhmm => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));
function status(s) {
  if (!s.open) return {open: null, text: language === 'en' ? 'Check hours with the store' : 'Графік уточнюйте в магазині'};
  const now = kyivMinutes();
  const isOpen = now >= toMin(s.open) && now < toMin(s.close);
  const text = isOpen
    ? (language === 'en' ? `Open until ${s.close}` : `Відчинено до ${s.close}`)
    : (language === 'en' ? `Closed · opens at ${s.open}` : `Зачинено · відчиниться о ${s.open}`);
  return {open: isOpen, text};
}
function track(event, params = {}) {
  // Сюди підключається GA4: window.dataLayer.push(...) або gtag('event', ...).
  (window.dataLayer = window.dataLayer || []).push({event, ...params});
}

/* ================= Акції ================= */

function promoCard(p) {
  const until = addDays(p.days);
  const date = until.toLocaleDateString(language === 'en' ? 'en-GB' : 'uk-UA', {day: 'numeric', month: 'long'});
  const href = p.hub ? 'technohub.html#' + p.hub : p.url || 'https://gorodok.ua/magazini/';
  const soon = p.days <= 3
    ? el('span', {className: 'soon', textContent: language === 'en'
        ? `${p.days} day${p.days === 1 ? '' : 's'} left`
        : `ще ${p.days} ${plural(p.days, 'день', 'дні', 'днів')}`})
    : null;
  const store = stores.find(s => s.id === p.hub);
  const top = el('div', {className: 'promo-top'},
    el('div', {className: 'promo-badge'},
      el('span', {className: 'promo-store', textContent: store ? storeName(store) : (language === 'en' && p.store === 'Сільпо' ? 'Silpo' : p.store)}),
      el('span', {className: 'big', textContent: p.big})));
  if (p.img) top.style.backgroundImage = `url("assets/images/${p.img}.webp")`;
  return el('article', {className: 'promo ' + p.color},
    top,
    el('div', {className: 'promo-body'},
      el('h3', {}, el('a', {href, textContent: t(p)})),
      el('p', {className: 'until'}, (language === 'en' ? 'Until ' : 'До ') + date, soon)));
}
function renderPromos(target, list) {
  if (!target) return;
  const active = list.filter(p => p.days >= 0).sort((a, b) => a.days - b.days);
  target.replaceChildren(...active.map(promoCard));
  carousel(target).update();
  return active.length;
}
/* ================= Карусель ================= */
// Основа: нативний горизонтальний скрол зі scroll-snap (свайп, тачпад, інерція працюють як у системі).
// Зверху: кнопки ← →, крапки-індикатор, перетягування мишею, клавіші ← → і підписи для скрінрідера. Без автопрокрутки.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const carousels = new Map();
function carousel(track) {
  if (carousels.has(track)) return carousels.get(track);
  const root = el('div', {className: 'carousel at-start'});
  track.before(root);
  const prev = el('button', {className: 'car-btn prev', type: 'button'}, icon('arrow'));
  const next = el('button', {className: 'car-btn next', type: 'button'}, icon('arrow'));
  const dots = el('div', {className: 'car-dots'});
  root.append(track, prev, next, dots);
  root.setAttribute('aria-roledescription', 'carousel');

  const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
  const step = () => (track.firstElementChild?.getBoundingClientRect().width || track.clientWidth) + gap();
  const perView = () => Math.max(1, Math.floor((track.clientWidth + gap() + 2) / step()));
  const lastIndex = () => Math.max(0, Math.ceil((track.scrollWidth - track.clientWidth - 2) / step()));
  const pages = () => Math.ceil(lastIndex() / perView()) + 1;
  const index = () => Math.round(track.scrollLeft / step());
  // target — куди карусель уже їде: повторні кліки під час анімації додаються, а не починаються спочатку.
  let target = null;
  let settle;
  const go = i => {
    target = Math.min(lastIndex(), Math.max(0, i));
    const max = track.scrollWidth - track.clientWidth;
    track.scrollTo({left: Math.min(max, target * step()), behavior: reduceMotion.matches ? 'auto' : 'smooth'});
  };
  const base = () => target ?? index();
  prev.addEventListener('click', () => go(base() - perView()));
  next.addEventListener('click', () => go(base() + perView()));

  function update() {
    const en = language === 'en';
    const n = pages();
    const atStart = track.scrollLeft < 4;
    const atEnd = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
    const current = atEnd ? n - 1 : Math.min(Math.round(index() / perView()), n - 1);
    if (dots.children.length !== n) {
      dots.replaceChildren(...Array.from({length: n}, (_, k) => {
        const d = el('button', {type: 'button'});
        d.addEventListener('click', () => go(k * perView()));
        return d;
      }));
    }
    [...dots.children].forEach((d, k) => {
      d.setAttribute('aria-current', String(k === current));
      d.setAttribute('aria-label', (en ? 'Go to ' : 'Перейти до ') + (k + 1));
    });
    prev.disabled = atStart;
    next.disabled = atEnd;
    prev.setAttribute('aria-label', en ? 'Previous' : 'Попередні');
    next.setAttribute('aria-label', en ? 'Next' : 'Наступні');
    root.classList.toggle('at-start', atStart);
    root.classList.toggle('at-end', atEnd);
    root.classList.toggle('static', n === 1);
    const top = track.querySelector('.promo-top');
    if (top) root.style.setProperty('--btn-y', 6 + top.offsetHeight / 2 + 'px');
    const slides = [...track.children];
    slides.forEach((s, k) => {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', en ? 'slide' : 'слайд');
      s.setAttribute('aria-label', `${k + 1} / ${slides.length}`);
    });
  }
  let frame;
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
    clearTimeout(settle);
    settle = setTimeout(() => { target = null; update(); }, 160);
  }, {passive: true});
  addEventListener('resize', update);
  track.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    go(base() + (e.key === 'ArrowRight' ? 1 : -1));
  });

  // Перетягування мишею (на тач-екранах працює звичайний свайп).
  let drag = null;
  let moved = false;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = {x: e.clientX, left: track.scrollLeft, id: e.pointerId};
    moved = false;
  });
  track.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!moved && Math.abs(dx) > 6) {
      moved = true;
      track.classList.add('dragging');
      track.setPointerCapture(drag.id);
    }
    if (moved) track.scrollLeft = drag.left - dx;
  });
  const endDrag = () => {
    if (!drag) return;
    const wasMoving = moved;
    drag = null;
    if (!wasMoving) return;
    const target = index();
    go(target);
    setTimeout(() => track.classList.remove('dragging'), reduceMotion.matches ? 0 : 450);
  };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  track.addEventListener('lostpointercapture', endDrag);
  track.addEventListener('click', e => {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
  }, true);
  track.addEventListener('dragstart', e => e.preventDefault());

  const api = {update};
  carousels.set(track, api);
  return api;
}

/* ================= Головна: пошук магазину ================= */

function renderShopResults() {
  const box = $('#shop-results');
  if (!box) return;
  const term = $('#shop-query').value.trim().toLowerCase();
  const list = allShops.filter(s => !term || s.name.toLowerCase().includes(term) || (s.en_name || '').toLowerCase().includes(term));
  const shown = term ? list.slice(0, 8) : ['Sinsay', 'Comfy', 'Intertop Outlet', 'Ябко', 'Сільпо'].map(n => allShops.find(s => s.name === n));
  box.replaceChildren(...shown.map(s => el('a', {href: s.url},
    document.createTextNode((language === 'en' && s.en_name) || s.name), el('span', {textContent: t(s.cat)}), icon('arrow', 'icon arrow'))));
  if (term && !list.length) {
    box.replaceChildren(el('p', {className: 'empty', textContent: language === 'en'
      ? 'No match. The full catalogue will search all 67 shops.'
      : 'Не знайдено. У повному каталозі пошук іде по всіх 67 магазинах.'}));
  }
  if (term) track('site_search', {search_term: term});
}

/* ================= Технохаб ================= */

let activeCat = 'all';
function renderWall() {
  const wall = $('#brand-wall');
  if (!wall) return;
  // 17 плиток, з них 3 широкі (по 2 клітинки) = 20 клітинок.
  // Цей порядок рівно заповнює і 5 колонок (4 ряди), і 4 колонки на телефоні (5 рядів).
  const order = ['comfy', 'citrus', 'yabko', 'xiaomi', 'mta', 'foxtrot', 'idobrik', 'telemart', 'brain', 'gt-racer',
    'allo', 'lifecell', 'techno-yizhak', 'redi', 'case-store', 'my-device', 'vapors'];
  const wide = ['comfy', 'foxtrot', 'allo'];
  const cells = order.map(id => {
    const s = stores.find(x => x.id === id);
    const isWide = wide.includes(id);
    const b = el('button', {className: [s.color, isWide && 'wide', ['violet', 'blue', 'pink'].includes(s.color) && 'on-dark'].filter(Boolean).join(' ')},
      el('span', {textContent: storeName(s)}),
      isWide ? el('small', {textContent: t(categories[s.cats[0]])}) : null);
    b.dataset.goto = s.id;
    b.style.setProperty('--color', `var(--${s.color})`);
    return b;
  });
  wall.replaceChildren(...cells);
}
function renderTasks() {
  const box = $('#tasks');
  if (!box) return;
  box.replaceChildren(...tasks.map(task => {
    const names = stores.filter(s => s.cats.includes(task.cat)).map(storeName);
    const b = el('button', {className: 'task ' + task.color},
      el('img', {src: `assets/images/${task.img}.webp`, alt: '', loading: 'lazy', width: 640, height: 480}),
      el('span', {className: 'task-head'}, icon(task.icon), el('strong', {textContent: t(task)})),
      el('small', {textContent: names.slice(0, 4).join(', ') + (names.length > 4 ? ` +${names.length - 4}` : '')}));
    b.dataset.cat = task.cat;
    b.setAttribute('aria-pressed', String(activeCat === task.cat));
    return b;
  }));
}
function renderFilters() {
  const box = $('#filters');
  if (!box) return;
  $$('.chip', box).forEach(c => c.remove());
  const keys = ['all', ...Object.keys(categories)];
  const chips = keys.map(key => {
    const count = key === 'all' ? stores.length : stores.filter(s => s.cats.includes(key)).length;
    const label = key === 'all' ? (language === 'en' ? 'All' : 'Усі') : t(categories[key]);
    const c = el('button', {className: 'chip'}, document.createTextNode(label), el('b', {textContent: count}));
    c.dataset.cat = key;
    c.setAttribute('aria-pressed', String(activeCat === key));
    return c;
  });
  box.prepend(...chips);
}
const telLink = tel => {
  const digits = tel.replace(/\D/g, '');
  return digits.startsWith('0800') ? digits : '+38' + digits;
};
function storeCard(s) {
  const st = status(s);
  const links = el('div', {className: 'store-links'},
    s.tel ? el('a', {href: 'tel:' + telLink(s.tel)}, icon('call'), document.createTextNode(s.tel)) : null,
    s.site ? el('a', {href: 'https://' + s.site, target: '_blank', rel: 'noopener'}, icon('globe'), document.createTextNode(language === 'en' ? 'Website' : 'Сайт')) : null);
  links.querySelectorAll('a[href^="tel:"]').forEach(a => { a.dataset.track = 'phone'; a.dataset.store = s.name; });
  const card = el('article', {className: 'store ' + s.color, id: s.id},
    el('div', {className: 'store-name', textContent: storeName(s)}),
    el('div', {className: 'store-body'},
      el('span', {className: 'status' + (st.open ? '' : ' closed'), textContent: st.text}),
      el('p', {textContent: t(s)}),
      el('p', {textContent: s.cats.map(c => t(categories[c])).join(' · ') + (language === 'en' ? ' · Floor 1' : ' · 1 поверх')}),
      links));
  card.style.setProperty('--color', `var(--${s.color})`);
  return card;
}
function renderStores() {
  const grid = $('#store-grid');
  if (!grid) return;
  const term = ($('#store-query')?.value || '').trim().toLowerCase();
  const list = stores.filter(s =>
    (activeCat === 'all' || s.cats.includes(activeCat)) &&
    (!term || s.name.toLowerCase().includes(term) || (s.en_name || '').toLowerCase().includes(term)));
  grid.replaceChildren(...list.map(storeCard));
  $('#no-stores').hidden = list.length > 0;
  $('#hub-count').textContent = stores.length;
  $('#hub-open').textContent = stores.filter(s => status(s).open).length;
}
function setCategory(cat) {
  activeCat = activeCat === cat && cat !== 'all' ? 'all' : cat;
  renderFilters(); renderTasks(); renderStores();
}
function marquee() {
  const names = stores.map(storeName);
  const cats = Object.values(categories).filter((_, i) => i < 6).map(t);
  for (const line of $$('[data-brands]')) line.replaceChildren(...names.map(n => el('span', {textContent: n})));
  for (const line of $$('[data-cats]')) line.replaceChildren(...[...cats, ...cats].map(n => el('span', {textContent: n})));
}

/* ================= Рендер усього динамічного ================= */

function renderDynamic() {
  const count = renderPromos($('#promo-track'), promos);
  if ($('#promo-count')) $('#promo-count').textContent = language === 'en' ? `${count} active` : `${count} ${plural(count, 'чинна', 'чинні', 'чинних')}`;
  renderPromos($('#hub-track'), promos.filter(p => p.hub));
  renderShopResults();
  marquee(); renderWall(); renderTasks(); renderFilters(); renderStores();
}

/* ================= Мова ================= */

for (const link of $$('footer nav a')) {
  const copy = link.cloneNode(true);
  const label = document.createElement('span');
  label.textContent = copy.textContent;
  label.dataset.en = copy.dataset.en;
  delete copy.dataset.en;
  copy.replaceChildren(label, icon('arrow', 'icon arrow'));
  $('.drawer-links').append(copy);
}
const labels = $$('[data-en]').map(node => [node, node.textContent]);
const accessibleLabels = $$('[data-label]').map(node => [node, node.getAttribute('aria-label')]);
const placeholders = $$('[data-ph-en]').map(node => [node, node.placeholder]);
const alts = $$('[data-alt-en]').map(node => [node, node.alt]);
const localTitle = document.title;
const englishTitle = page === 'hub' ? 'Tech Hub — tech stores at Gorodok Gallery, Kyiv' : 'Gorodok Gallery — offers and shops in Kyiv';

function setLanguage(lang) {
  const en = lang === 'en';
  language = en ? 'en' : 'uk';
  document.documentElement.lang = language;
  document.title = en ? englishTitle : localTitle;
  for (const [node, uk] of labels) node.textContent = en ? node.dataset.en : uk;
  for (const [node, uk] of accessibleLabels) node.setAttribute('aria-label', en ? node.dataset.label : uk);
  for (const [node, uk] of placeholders) node.placeholder = en ? node.dataset.phEn : uk;
  for (const [node, uk] of alts) node.alt = en ? node.dataset.altEn : uk;
  $$('[data-lang]').forEach(node => node.setAttribute('aria-pressed', node.dataset.lang === language));
  try { localStorage.setItem('gorodok.language', language); } catch {}
  renderDynamic();
}
let savedLang;
try { savedLang = localStorage.getItem('gorodok.language'); } catch {}
setLanguage(new URLSearchParams(location.search).get('lang') || savedLang || 'uk');
if (location.hash && page === 'hub') {
  const card = document.getElementById(location.hash.slice(1));
  if (card?.classList.contains('store')) requestAnimationFrame(() => { card.scrollIntoView({block: 'center'}); card.classList.add('flash'); });
}

/* ================= Меню, діалоги, пошук ================= */

function closeDropdowns(except) {
  for (const button of $$('.dropdown > button')) {
    if (button === except) continue;
    button.setAttribute('aria-expanded', 'false');
    button.nextElementSibling.hidden = true;
  }
}
for (const button of $$('.dropdown > button')) {
  button.addEventListener('click', () => {
    const panel = button.nextElementSibling;
    closeDropdowns(button);
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
  });
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const button = $('.dropdown > [aria-expanded=true]');
  if (button) { closeDropdowns(); button.focus(); }
});
for (const dialog of $$('dialog')) {
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
}
const drawer = $('#drawer');
matchMedia('(min-width:961px)').addEventListener('change', e => { if (e.matches) drawer.close(); closeDropdowns(); });

const search = $('#search');
const query = $('input', search);
function suggestions() {
  const term = query.value.trim().toLowerCase();
  const sections = $$('.main-nav > a, .drawer-extra a').map(a => ({name: a.textContent.trim(), url: a.href, route: a.dataset.route,
    cat: {uk: 'Розділ', en: 'Section'}}));
  const pool = [...sections, ...allShops];
  const found = pool.filter(s => !term || s.name.toLowerCase().includes(term) || (s.en_name || '').toLowerCase().includes(term));
  $('#suggestions').replaceChildren(...found.slice(0, term ? 10 : 6).map(s => {
    const a = el('a', {href: s.url}, document.createTextNode((language === 'en' && s.en_name) || s.name), el('span', {textContent: t(s.cat)}), icon('arrow', 'icon arrow'));
    if (s.route) a.dataset.route = s.route;
    return a;
  }));
}
query.addEventListener('input', suggestions);
$('form', search).addEventListener('submit', e => {
  e.preventDefault();
  const first = $('#suggestions a');
  if (first) first.click();
});

$('#shop-query')?.addEventListener('input', renderShopResults);
$('#store-query')?.addEventListener('input', renderStores);
setInterval(() => { if (page === 'hub') renderStores(); }, 60000);

/* ================= Карта ТЦ ================= */

const map = $('#floor-plan');
const mapWindow = $('.map-window');
const plan = $('img', map);
let zoom = 1;
function fitPlan() {
  const base = Math.min(mapWindow.clientWidth, mapWindow.clientHeight);
  const oldWidth = plan.clientWidth || base;
  const cx = (mapWindow.scrollLeft + mapWindow.clientWidth / 2 - Math.max(0, (mapWindow.clientWidth - oldWidth) / 2)) / oldWidth;
  const cy = (mapWindow.scrollTop + mapWindow.clientHeight / 2) / oldWidth;
  plan.style.width = base * zoom + 'px';
  mapWindow.scrollLeft = cx * base * zoom - mapWindow.clientWidth / 2;
  mapWindow.scrollTop = cy * base * zoom - mapWindow.clientHeight / 2;
  $('#minus').disabled = zoom === 1;
  $('#plus').disabled = zoom === 5;
  mapWindow.classList.toggle('zoomed', zoom > 1);
}
function showFloor(value) {
  const floor = Number(value);
  zoom = 1;
  plan.src = 'assets/images/floor' + floor + '.jpg';
  plan.alt = language === 'uk' ? 'Схема ТЦ, поверх ' + floor : 'Floor plan ' + floor;
  $$('[data-floor]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.floor) === floor));
  fitPlan();
}
$('#minus').onclick = () => { zoom--; fitPlan(); };
$('#plus').onclick = () => { zoom++; fitPlan(); };
addEventListener('resize', () => { if (map.open) fitPlan(); });
let drag;
mapWindow.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse' || zoom === 1 || e.button !== 0) return;
  drag = [e.clientX + mapWindow.scrollLeft, e.clientY + mapWindow.scrollTop];
  mapWindow.setPointerCapture(e.pointerId);
  mapWindow.classList.add('dragging');
});
mapWindow.addEventListener('pointermove', e => { if (drag) mapWindow.scrollTo(drag[0] - e.clientX, drag[1] - e.clientY); });
mapWindow.addEventListener('lostpointercapture', () => { drag = null; mapWindow.classList.remove('dragging'); });

/* ================= Кліки ================= */

document.addEventListener('click', e => {
  const control = e.target.closest('button, a');
  if (!e.target.closest('.dropdown > button')) closeDropdowns();
  if (!control) return;
  const data = control.dataset;
  if (data.track) track(data.track === 'phone' ? 'phone_click' : 'route_click', {store: data.store});
  if (data.lang) setLanguage(data.lang);
  if (data.open) {
    if (data.open === 'search') { query.value = ''; suggestions(); }
    document.getElementById(data.open).showModal();
  }
  if (data.close !== undefined) control.closest('dialog').close();
  if (data.floor) showFloor(data.floor);
  if (data.cat) setCategory(data.cat);
  if (data.goto) {
    activeCat = 'all';
    if ($('#store-query')) $('#store-query').value = '';
    renderFilters(); renderTasks(); renderStores();
    const card = document.getElementById(data.goto);
    card.scrollIntoView({behavior: 'smooth', block: 'center'});
    card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash');
  }
  if (control.matches('a')) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (drawer.open) drawer.close();
    if (search.open) search.close();
    if (data.route === 'map') {
      e.preventDefault();
      map.showModal();
      showFloor(1);
    }
  }
});
