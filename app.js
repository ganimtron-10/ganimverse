import { GAMES, ROWS, FEATURED } from './games.js';

const byId = new Map(GAMES.map((g) => [g.id, g]));
const $ = (what, el = document) => el.querySelector(what);
const wide = matchMedia('(min-width: 960px)');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });

const PLAY = '<svg viewBox="0 0 13 14" aria-hidden="true"><path d="M2.300.4 12.200 6.100a1 1 0 0 1 0 1.800L2.300 13.600A1 1 0 0 1 .8 12.700V1.300A1 1 0 0 1 2.300.4z"/></svg>';
const HOLD = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.500.5h3v11h-3zM7.500.5h3v11h-3z"/></svg>';
const CROSS = '<svg viewBox="0 0 15 15" aria-hidden="true"><path d="M1.500 1.500l12 12M13.500 1.500l-12 12"/></svg>';
const VEE = '<svg viewBox="0 0 46 41" aria-hidden="true"><path d="M5 0h36a5 5 0 0 1 4.300 7.500L27.300 38.500a5 5 0 0 1-8.600 0L.7 7.500A5 5 0 0 1 5 0z"/></svg>';

/** el('a.play', { href }, 'Play') */
function el(kind, more = {}, ...inside) {
  const [tag, ...classes] = kind.split('.');
  const e = document.createElement(tag);
  if (classes.length) e.className = classes.join(' ');
  for (const [k, v] of Object.entries(more)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k.startsWith('--')) e.style.setProperty(k, v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...inside.filter((x) => x !== null && x !== undefined && x !== false));
  return e;
}

// --- What a game looks like -----------------------------------------------------------

const file = (g, name) => `games/${g.id}/${name}`;
/** Dark or light words on the colour of a game, whichever can be read better. */
const ink = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2 ? '#14110a' : '#ffffff';
};
const colours = (g) => ({ '--tint': g.tint, '--ink': ink(g.tint), '--x': `${g.at[0]}%`, '--y': `${g.at[1]}%` });
const mark = (g) => el('img.mark', { src: file(g, 'title.svg'), alt: g.title, '--m': Math.sqrt(g.ratio).toFixed(3), width: Math.round(g.ratio * 100), height: 100 });
const art = (g, name = 'art.webp') => el('img.art', { src: file(g, name), alt: '', loading: 'lazy', decoding: 'async', width: 1280, height: 720 });
const facts = (g) => el('p.facts', {}, [g.kind, g.players, g.on].join(' · '));
const play = (g) => el('a.play', { href: g.play, html: `${PLAY}<span>Play</span>`, 'aria-label': `Play ${g.title}` });
const more = (g, words = 'What is it?') => el('button.more', { type: 'button', 'aria-label': `${words} ${g.title}`, onclick: () => openSheet(g.id) }, words);

// --- Trailers: only one moves at a time --------------------------------------------------

const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } } };
let moving = store.get('ganimverse.still') !== '1' && !calm.matches && !navigator.connection?.saveData;

const film = {
  now: null,
  /** Puts the trailer of a game into `box` and starts it. The box gets the class rolling once pictures come. */
  start(box, g, { loop = true, big = false, at = 0, ended } = {}) {
    let v = $('video', box);
    if (!g.film) return null;
    if (!v) {
      v = el('video', { muted: true, playsinline: true, preload: 'auto', disablepictureinpicture: true, disableremoteplayback: true, tabindex: -1, 'aria-hidden': 'true' });
      v.muted = true; // the attribute alone does not count for a video that a script has made
      v.loop = loop;
      if (big && g.hd) v.append(el('source', { src: file(g, 'trailer-hd.mp4'), type: 'video/mp4', media: '(min-width: 960px)' }));
      v.append(el('source', { src: file(g, 'trailer.mp4'), type: 'video/mp4' }));
      v.addEventListener('playing', () => box.classList.add('rolling'));
      if (ended) v.addEventListener('ended', ended);
      const picture = $('img.art', box) || $('img', box);
      picture.after(v);
    }
    if (at) v.currentTime = at;
    if (this.now && this.now !== v) this.now.pause();
    this.now = v;
    v.play().catch(() => { if (this.now === v) this.now = null; });
    return v;
  },
  /** Back to the picture. */
  stop(box) {
    const v = $('video', box);
    box.classList.remove('rolling');
    if (!v) return;
    v.pause();
    if (this.now === v) this.now = null;
    setTimeout(() => { if (!box.classList.contains('rolling') && this.now !== v) { v.replaceChildren(); v.removeAttribute('src'); v.load(); v.remove(); } }, 500);
  },
};

// --- The top of the page ------------------------------------------------------------------

const hero = (() => {
  const root = $('.hero');
  const games = FEATURED.map((id) => byId.get(id));
  const screens = [el('div.screen'), el('div.screen')];
  const billing = el('div.billing');
  const frames = games.map((g, i) => el('button.frame', { type: 'button', 'aria-label': `Trailer of ${g.title}`, onclick: () => show(i) }, art(g), el('i')));
  const still = el('button.still', { type: 'button', onclick: () => setMoving(!moving) });
  root.append(...screens, billing, el('div.reel', {}, el('ul', {}, ...frames.map((f) => el('li', {}, f))), still));
  let at = -1; let front = 0; let seen = true; let away = false; let timer = 0; let turn = 0;

  const bill = (g) => { billing.replaceChildren(el('h2', {}, mark(g)), el('p.pitch', {}, g.pitch), facts(g), el('div.acts', {}, play(g), more(g))); };
  const next = () => show((at + 1) % games.length);

  async function show(i) {
    if (i === at) return;
    const mine = ++turn; const first = at < 0; const g = games[i]; at = i; clearTimeout(timer);
    frames.forEach((f, k) => { f.setAttribute('aria-current', k === i); f.style.setProperty('--p', 0); });
    const old = screens[front]; front = 1 - front; const now = screens[front];
    const picture = el('img', { src: large(g), alt: '', fetchpriority: 'high' });
    now.replaceChildren(picture); now.classList.remove('rolling'); now.style.setProperty('--x', `${g.at[0]}%`);
    if (!first) { billing.classList.add('leaving'); await Promise.race([picture.decode().catch(() => {}), wait(900)]); }
    if (mine !== turn) return;
    for (const [k, v] of Object.entries(colours(g))) if (k === '--tint' || k === '--ink') document.body.style.setProperty(k, v);
    now.classList.add('on'); old.classList.remove('on');
    bill(g); billing.classList.remove('leaving');
    setTimeout(() => { if (mine === turn) old.replaceChildren(); }, 1000);
    roll();
  }

  /** Lets the trailer run, or only the picture stand for a while when it cannot. */
  function roll() {
    clearTimeout(timer);
    const now = screens[front]; const g = games[at];
    if (!moving || !seen || away || document.hidden) { $('video', now)?.pause(); return; }
    if (g.film) film.start(now, g, { loop: false, big: true, ended: next });
    else timer = setTimeout(next, 7000);
  }

  const large = (g) => file(g, wide.matches ? 'wide.webp' : 'art.webp');
  let ready = -1; // the game whose large picture has been fetched ahead
  const tick = () => {
    const v = $('video', screens[front]);
    if (v?.duration) {
      const p = v.currentTime / v.duration;
      frames[at].style.setProperty('--p', p.toFixed(4));
      const then = (at + 1) % games.length;
      if (p > 0.5 && ready !== then) { ready = then; new Image().src = large(games[then]); }
    }
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(([e]) => { seen = e.intersectionRatio > 0.35; if (at >= 0) roll(); }, { threshold: [0, 0.35, 0.5] }).observe(root);
  document.addEventListener('visibilitychange', () => roll());

  return {
    root, begin() { show(0); if (!calm.matches) requestAnimationFrame(tick); },
    /** Stands still while something else is in front of it. */
    set away(v) { away = v; roll(); }, get showing() { return seen && !away; },
    label() { still.innerHTML = moving ? HOLD : PLAY; still.setAttribute('aria-label', moving ? 'Hold the trailers' : 'Let the trailers run'); },
    roll,
  };
})();

function setMoving(v) {
  moving = v; store.set('ganimverse.still', v ? '0' : '1');
  hero.label(); hero.roll();
  if (!v) { film.now?.pause(); for (const d of document.querySelectorAll('.door.rolling')) film.stop(d); }
}

// --- The rows ---------------------------------------------------------------------------------

const doors = new Map(); // the element of a door -> its game
let pointed = null; // the door under the mouse, or the one with the focus

function door(g) {
  const cover = el('button.cover', { type: 'button', 'aria-label': `${g.title}: ${g.pitch}` });
  const d = el('li.door', { ...colours(g), 'data-id': g.id },
    el('div.pane', {}, art(g), el('div.tag', { 'aria-hidden': 'true' }, mark(g))),
    el('div.about', {}, el('div', {}, mark(g), el('p.pitch', {}, g.pitch), facts(g), el('div.acts', {}, play(g), more(g, 'Details')))),
    cover);
  for (const m of d.querySelectorAll('.mark')) m.alt = '';
  doors.set(d, g);
  let intent = 0;
  d.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse' || !wide.matches) return; clearTimeout(intent); intent = setTimeout(() => { pointed = d; open(d); watch(); }, 70); });
  d.addEventListener('pointerleave', () => { clearTimeout(intent); if (pointed === d) { pointed = null; watch(); } });
  d.addEventListener('focusin', () => { if (d.matches(':has(:focus-visible)')) { pointed = d; open(d); watch(); } });
  d.addEventListener('focusout', () => { if (pointed === d) pointed = null; });
  // A finger has no way to point first: the first tap opens the door, the second one the details.
  cover.addEventListener('click', () => { if (d.classList.contains('open')) openSheet(g.id); else { open(d); watch(d); } });
  return d;
}

function open(d) {
  if (d.classList.contains('open')) return;
  for (const o of d.parentElement.children) if (o !== d && o.classList.contains('open')) { o.classList.remove('open'); film.stop(o); mind(o); }
  d.classList.add('open'); mind(d);
}
/** The buttons of a closed door cannot be reached. */
const mind = (d) => { const a = $('.about', d); if (a) a.inert = !d.classList.contains('open'); };

/** Chooses the one trailer that runs in the rows: where the mouse is, otherwise the open door nearest to the middle of the window. */
let watching = null; let soon = 0;
function watch(chosen = pointed) {
  clearTimeout(soon);
  soon = setTimeout(() => {
    let best = null;
    if (moving && !sheet.open && !document.hidden) {
      const middle = innerHeight / 2; let least = Infinity;
      for (const d of doors.keys()) {
        if (!d.classList.contains('open') || !doors.get(d).film) continue;
        const { top, bottom } = $('.pane', d).getBoundingClientRect(); const h = bottom - top;
        if (Math.min(bottom, innerHeight) - Math.max(top, 0) < h * 0.7) continue;
        const off = d === chosen ? -1 : Math.abs((top + bottom) / 2 - middle);
        if (off < least) { least = off; best = d; }
      }
      if (hero.showing && best !== chosen) best = null;
    }
    if (best === watching && (!best || best.classList.contains('rolling'))) return;
    if (watching && watching !== best) film.stop(watching);
    watching = best;
    if (best) film.start(best, doors.get(best)); else if (hero.showing) hero.roll();
  }, chosen ? 220 : 350);
}
addEventListener('scroll', () => watch(), { passive: true });
addEventListener('resize', () => watch());
document.addEventListener('visibilitychange', () => { if (document.hidden) film.now?.pause(); else watch(); });

$('.rows').append(...ROWS.map(({ title, games, next }) => {
  const list = games.map((id) => door(byId.get(id)));
  list[0].classList.add('open');
  list.forEach(mind);
  if (next) list.push(el('li.door.next', { html: `${VEE}<span>${next}</span>` }));
  return el('section.row', {}, el('h2', {}, title), el('ul.doors', {}, ...list));
}));

// --- One game, in detail ------------------------------------------------------------------------

const sheet = $('.sheet');
let came = false; // whether the sheet has its own step in the history of the browser

function fill(g) {
  for (const [k, v] of Object.entries(colours(g))) sheet.style.setProperty(k, v);
  sheet.setAttribute('aria-label', g.title);
  const show = el('div.show', { tabindex: -1, autofocus: true }, art(g), el('div.billing', {}, el('h2', {}, mark(g)), el('div.acts', {}, play(g), copy(g))));
  $('img', show).loading = 'eager';
  const row = ROWS.find((r) => r.games.includes(g.id)).games;
  const others = [...row.slice(row.indexOf(g.id) + 1), ...row.slice(0, row.indexOf(g.id))].slice(0, 3).map((id) => byId.get(id));
  const card = el('dl.card');
  for (const [name, value] of [['Players', g.players], ['Plays on', g.on], ['Controls', g.controls], ['Built with', g.made]]) card.append(el('div', {}, el('dt', {}, name), el('dd', {}, value)));
  if (g.code) card.append(el('div', {}, el('dt', {}, 'Source'), el('dd', {}, el('a', { href: g.code }, 'on GitHub'))));
  const shots = g.film?.map((t, i) => el('button', { type: 'button', 'aria-label': `Trailer from picture ${i + 1}`, onclick: () => { roll(t + 0.01); sheet.scrollTo({ top: 0, behavior: 'smooth' }); } }, el('img', { src: file(g, `${i + 1}.webp`), alt: '', loading: 'lazy', width: 640, height: 360 })));
  /** Lets the trailer run, and marks the small picture of the shot it is in. */
  const roll = (at = 0) => {
    const v = film.start(show, g, { big: true, at });
    if (v) v.ontimeupdate = () => shots.forEach((b, i) => { b.toggleAttribute('data-now', v.currentTime >= g.film[i] && !(v.currentTime >= g.film[i + 1])); });
  };
  sheet.replaceChildren(...[
    el('button.shut-it', { type: 'button', 'aria-label': 'Close', html: CROSS, onclick: closeSheet }),
    show,
    el('div.low.acts', {}, play(g), copy(g)),
    el('div.tell', {}, el('div', {}, el('p.pitch', {}, g.pitch), el('p.long', {}, g.about), el('ul.things', {}, ...g.things.map((t) => el('li', {}, t)))), card),
    shots && el('div.strip', {}, ...shots),
    el('div.others', {}, el('h3', {}, 'More like this'), el('ul', {}, ...others.map((o) => el('li', {}, el('button', { type: 'button', 'aria-label': o.title, onclick: () => openSheet(o.id) }, art(o), mark(o)))))),
  ].filter(Boolean));
  sheet.scrollTop = 0;
  return { show, roll };
}

function copy(g) {
  const b = el('button.more.copy', { type: 'button' }, 'Copy link');
  b.addEventListener('click', async () => {
    const link = new URL(`#${g.id}`, location.href.split('#')[0]).href;
    try { await navigator.clipboard.writeText(link); b.textContent = 'Copied'; } catch { prompt('The link to this game:', link); }
    await wait(1800); b.textContent = 'Copy link';
  });
  return b;
}

function openSheet(id, { quiet = false } = {}) {
  const g = byId.get(id);
  if (!g) return;
  const { show, roll } = fill(g);
  if (!sheet.open) { sheet.showModal(); document.documentElement.classList.add('shut'); }
  document.title = `${g.title} · Ganimverse`;
  if (!quiet) { if (came || location.hash.length > 1) history.replaceState(null, '', `#${id}`); else { history.pushState(null, '', `#${id}`); came = true; } }
  hero.away = true; if (watching) { film.stop(watching); watching = null; }
  if (moving) setTimeout(() => { if (sheet.open && show.isConnected && !show.classList.contains('rolling')) roll(); }, 500);
}
const title = document.title;
function closeSheet() { if (came) history.back(); else { history.replaceState(null, '', location.pathname + location.search); shutSheet(); } }
function shutSheet() {
  came = false;
  if (!sheet.open) return;
  const show = $('.show', sheet); if (show) film.stop(show);
  sheet.close(); sheet.replaceChildren(); document.documentElement.classList.remove('shut'); document.title = title;
  hero.away = false; watch();
}
sheet.addEventListener('cancel', (e) => { e.preventDefault(); closeSheet(); });
sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });
addEventListener('popstate', () => { const id = location.hash.slice(1); if (byId.has(id)) openSheet(id, { quiet: true }); else shutSheet(); });

$('.dice').addEventListener('click', () => { const left = GAMES.filter((g) => g.id !== last); const g = left[Math.floor(Math.random() * left.length)]; last = g.id; openSheet(g.id); });
let last = '';

// --- Arrow keys: a row at a time, a door at a time ----------------------------------------------------

addEventListener('keydown', (e) => {
  const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (!step || sheet.open || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const lines = [[$('.billing .play'), $('.billing .more'), ...document.querySelectorAll('.frame')], ...[...document.querySelectorAll('.doors')].map((r) => [...r.querySelectorAll('.cover')])];
  const here = document.activeElement.closest?.('.door')?.querySelector('.cover') ?? document.activeElement;
  const y = lines.findIndex((l) => l.includes(here));
  if (y < 0 && step[0]) return; // nothing is chosen yet, and sideways there is nothing to scroll
  let to;
  if (y < 0) { if (step[1] < 0) return; [to] = lines[0]; }
  // Lying on their side the doors follow each other downwards.
  else if (!wide.matches && y > 0 && step[1]) to = lines[y][lines[y].indexOf(here) + step[1]] ?? (step[1] > 0 ? lines[y + 1]?.[0] : lines[y - 1]?.at(y - 1 ? -1 : 0));
  else if (step[0]) to = lines[y][lines[y].indexOf(here) + step[0]];
  else { const line = lines[y + step[1]]; to = line && (y + step[1] === 0 ? line[0] : line.find((c) => c.parentElement.classList.contains('open')) ?? line[0]); }
  if (!to) return;
  e.preventDefault();
  to.focus({ preventScroll: true, focusVisible: true });
  const line = to.closest('.row') ?? hero.root;
  if (line === hero.root) scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); else (wide.matches ? line : to).scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
});

// --- Begin -------------------------------------------------------------------------------------------

const top_ = $('.top');
const dim = () => top_.classList.toggle('away', scrollY > innerHeight * 0.5);
addEventListener('scroll', dim, { passive: true }); dim();
hero.label(); hero.begin();
if (byId.has(location.hash.slice(1))) openSheet(location.hash.slice(1), { quiet: true });
