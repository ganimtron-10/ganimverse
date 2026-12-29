import { GAMES, WHO, OPEN, ROWS, FEATURED } from './games.js';

const byId = new Map(GAMES.map((g) => [g.id, g]));
const $ = (what, el = document) => el.querySelector(what);
const wide = matchMedia('(min-width: 960px)');
const upright = matchMedia('(max-width: 559px)'); // a phone in one hand
const lying = matchMedia('(max-height: 520px)'); // the same phone held sideways
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });
const glide = () => (calm.matches ? 'auto' : 'smooth');
const kept = new Set(ROWS.filter((r) => r.archive).flatMap((r) => r.games)); // the old ones, which nobody meets by chance
const fresh = GAMES.filter((g) => !kept.has(g.id));

const PLAY = '<svg viewBox="0 0 13 14" aria-hidden="true"><path d="M2.300.4 12.200 6.100a1 1 0 0 1 0 1.800L2.300 13.600A1 1 0 0 1 .8 12.700V1.300A1 1 0 0 1 2.300.4z"/></svg>';
const HOLD = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.500.5h3v11h-3zM7.500.5h3v11h-3z"/></svg>';
const CROSS = '<svg viewBox="0 0 15 15" aria-hidden="true"><path d="M1.500 1.500l12 12M13.500 1.500l-12 12"/></svg>';
const VEE = '<svg class="v" viewBox="0 0 46 41" aria-hidden="true"><path d="M5 0h36a5 5 0 0 1 4.300 7.500L27.300 38.500a5 5 0 0 1-8.600 0L.7 7.500A5 5 0 0 1 5 0z"/></svg>';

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
const mark = (g, loading = 'lazy') => el('img.mark', { loading, src: file(g, 'title.svg'), alt: g.title, '--m': Math.sqrt(g.ratio).toFixed(3), width: Math.round(g.ratio * 100), height: 100 });
const WIDTHS = { 480: 'art-480.webp', 960: 'art-960.webp', 1280: 'art.webp', 1920: 'wide.webp' };
/** The key picture. `sizes` says how wide it stands on the page, so that the browser takes the smallest file that is enough. */
const art = (g, sizes, { most = 960, least = 480, loading = 'lazy' } = {}) => el('img.art', { loading, decoding: 'async', sizes, srcset: Object.entries(WIDTHS).filter(([w]) => w >= least && w <= most).map(([w, f]) => `${file(g, f)} ${w}w`).join(', '), src: file(g, WIDTHS[least]), alt: '', width: 480, height: 270 });
const facts = (g) => el('p.facts', {}, [g.kind, g.players, g.on].join(' · '));
const play = (g) => el('a.play', { href: g.play, html: `${PLAY}<span>Play</span>`, 'aria-label': `Play ${g.title}` });
const more = (g, words = 'What is it?') => el('a.more', { href: `#${g.id}`, 'aria-label': `${words} ${g.title}` }, words);

// The little people are made of the V in the name of the page. The yellow one is always you.
const BODY = 'M-9.200 0H9.200q4 0 2 3.400L2.200 19.100q-2.200 3.400-4.400 0L-11.200 3.400q-2-3.400 2-3.400z';
const one = (x, y, s, colour) => `<g class="p" style="--c:${colour}"><g transform="translate(${x} ${y}) scale(${s})"><path d="${BODY}"/><circle cy="-8.200" r="6.300"/></g></g>`;
const bot = (x, y, s) => `<g class="p" style="--c:#aeb6c6"><g transform="translate(${x} ${y}) scale(${s})"><path d="${BODY}"/><path d="M-5-15H5q3 0 3 3v6q0 3-3 3H-5q-3 0-3-3v-6q0-3 3-3zM-1-20h2v5h-2z"/><circle cy="-20.500" r="2.200"/><path class="eye" d="M-4.500-10.700h3v3h-3zM1.500-10.700h3v3h-3z"/></g></g>`;
const YOU = '#ffc629';
const home = (x) => `<rect class="home" x="${x - 17}" y="-27" width="34" height="54" rx="7"/>`;
const figure = (key) => {
  const [w, inside] = {
    alone: [52, one(0, -5, 1.55, YOU)],
    friends: [116, `${home(-39)}${home(0)}${home(39)}${one(-39, -2, 0.92, '#5b8cff')}${one(0, -2, 0.92, YOU)}${one(39, -2, 0.92, '#ff7a4d')}`],
    group: [112, `${one(-39, -4, 0.92, '#ff86bd')}${one(39, -4, 0.92, '#19d3ab')}${one(-20, 0, 1.05, '#5b8cff')}${one(20, 0, 1.05, '#ff7a4d')}${one(0, 4, 1.2, YOU)}`],
    bots: [100, `${bot(-34, 1, 1.08)}${bot(34, 1, 1.08)}${one(0, -5, 1.36, YOU)}`],
  }[key];
  return `<svg class="figure" viewBox="${-w / 2} -32 ${w} 64" width="${w}" height="64" aria-hidden="true">${inside}</svg>`;
};

// --- Trailers: only one moves at a time --------------------------------------------------

const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } } };
const line = navigator.connection;
let moving = store.get('ganimverse.still') !== '1' && !calm.matches && !line?.saveData;
/** Too slow for the large trailers: the line (the browser says so, or one of them did not begin in time), or the machine (it drops too many pictures). */
let thin = /2g|3g/.test(line?.effectiveType ?? '') || (line?.downlink ?? 9) < 2.5;
/** Can this machine show the large trailers in the newer format, which is half as heavy, without stumbling? The small ones are no trouble for anybody who knows the format. */
let fluent = false;
const asked = (async () => { try { const r = await navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="av01.0.08M.08"', width: 1920, height: 1080, bitrate: 3500000, framerate: 30 } }); fluent = r.supported && r.smooth; } catch { /* an older browser */ } })();

const film = {
  now: null,
  /** The files of a trailer, the lighter format first. Sizes: large, small, and tall for the top of the page on a phone. */
  files(g, size) {
    const old = el('source', { src: file(g, `${size}.mp4`), type: 'video/mp4' });
    return size === 'large' && !fluent ? [old] : [el('source', { src: file(g, `${size}.av1.mp4`), type: `video/mp4; codecs="av01.0.0${size === 'large' ? 8 : 4}M.08"` }), old];
  },
  /** Puts the trailer of a game into `box`, so that it loads. At its end it begins again, unless `ended` says what comes then. */
  ready(box, g, size, { ended } = {}) {
    let v = $('video', box);
    if (v || !g.film) return v;
    if (thin && size === 'large') size = 'small';
    v = el('video', { muted: true, playsinline: true, preload: 'auto', disablepictureinpicture: true, disableremoteplayback: true, tabindex: -1, 'aria-hidden': 'true' }, ...this.files(g, size));
    v.muted = true; // the attribute alone does not count for a video that a script has made
    v.size = size;
    v.addEventListener('playing', () => box.classList.add('rolling'));
    v.addEventListener('waiting', () => { const at = v.currentTime; setTimeout(() => { if (v.size === 'large' && at > v.from + 0.5 && Math.abs(v.currentTime - at) < 0.1 && !v.paused && !v.seeking) this.lighten(box, v, g); }, 500); }); // it ran dry, and stands still for longer than a blink. Not readyState: WebKit says it has nothing, and plays on
    v.addEventListener('ended', ended ?? (() => { if (this.now === v) { v.currentTime = 0; v.play().catch(() => {}); } })); // not with the attribute loop: WebKit on Linux needs seconds to hold a film that has it
    ($('picture', box) ?? $('img.art', box)).after(v);
    return v;
  },
  /** Starts it. The box gets the class rolling once pictures come. */
  start(box, g, size, more = {}) {
    const v = this.ready(box, g, size, more);
    if (!v) return null;
    if (more.at) v.currentTime = more.at;
    v.from = more.at ?? v.currentTime; const turn = v.turn = (v.turn ?? 0) + 1;
    if (this.now && this.now !== v) this.now.pause();
    this.now = v;
    v.play().catch((e) => { if (this.now === v && v.paused) this.now = null; if (e.name !== 'AbortError') more.refused?.(); });
    if (v.size === 'large') setTimeout(() => { // it has not moved in all this time: the line is slower than it says. Somebody who has jumped since then waits for something else
      if (this.now === v && v.turn === turn && v.size === 'large' && !v.paused && Math.abs(v.currentTime - v.from) < 0.1 && v.isConnected) this.lighten(box, v, g);
    }, 3500);
    return v;
  },
  /** The small trailer takes over from the large one, at the same place. All that follow are small as well. */
  lighten(box, v, g) {
    const at = v.currentTime; thin = true; v.size = 'small'; box.classList.remove('rolling');
    v.replaceChildren(...this.files(g, 'small')); v.load(); if (at) v.currentTime = at; v.play().catch(() => {});
  },
  /** Back to the picture. */
  stop(box) {
    const v = $('video', box);
    box.classList.remove('rolling');
    if (!v) return;
    v.pause();
    if (this.now === v) this.now = null;
    setTimeout(() => { if (!box.classList.contains('rolling') && this.now !== v) this.clear(v); }, 500);
  },
  /** Does this machine drop every fourth picture, or more? */
  stumbles(v) { const q = v.getVideoPlaybackQuality?.(); return q?.totalVideoFrames > 60 && q.droppedVideoFrames > q.totalVideoFrames / 4; },
  /** Lets go of the video and of what it still wants to load. */
  clear(v) { v.replaceChildren(); v.removeAttribute('src'); v.load(); v.remove(); },
};

// --- The top of the page ------------------------------------------------------------------

const hero = (() => {
  const root = $('.hero');
  const games = FEATURED.map((id) => byId.get(id));
  const screens = [$('.screen', root), el('div.screen')]; // the first one stands in index.html already, with the picture of the first game
  const billing = $('.billing', root);
  const frames = games.map((g, i) => el('button.frame', { type: 'button', title: g.title, 'aria-label': `Trailer of ${g.title}`, '--x': `${g.at[0]}%`, onclick: () => show(i) }, art(g, '120px', { most: 480 }), el('i', {}, el('b'))));
  const still = el('button.still', { type: 'button', onclick: () => setMoving(!moving) });
  screens[0].after(screens[1]);
  root.append(el('div.reel', {}, el('ul', {}, ...frames.map((f) => el('li', {}, f))), still));
  let at = 0; let front = 0; let begun = false; let seen = true; let away = false; let timer = 0; let turn = 0; let bar = null;
  const has = [0, -1]; // which game each screen holds

  const next = () => show((at + 1) % games.length);
  const size = () => (upright.matches ? 'tall' : lying.matches ? 'small' : 'large');
  const film_ = { ended: next, refused: () => pause() }; // an iPhone that saves its battery refuses to start films
  /** No film: the picture stands for a while, and then the next one comes. */
  const pause = () => { clearTimeout(timer); timer = setTimeout(next, 7000); };

  function paint(g) {
    root.style.setProperty('--tint', g.tint); root.style.setProperty('--ink', ink(g.tint));
    billing.replaceChildren(el('h2', {}, mark(g, 'eager')), el('p.pitch', {}, g.pitch), facts(g), el('div.acts', {}, play(g), more(g)));
  }
  /** Puts the picture of a game on a screen, unless it is there already. */
  function fill(which, i) {
    const s = screens[which]; const g = games[i];
    if (has[which] !== i) {
      const v = $('video', s); if (v) film.clear(v);
      has[which] = i; s.classList.remove('rolling'); s.style.setProperty('--x', `${g.at[0]}%`);
      s.replaceChildren(el('picture', {}, el('source', { media: '(max-width: 559px)', srcset: file(g, 'tall.webp') }), el('img', { sizes: '100vw', srcset: [960, 1280, 1920].map((w) => `${file(g, WIDTHS[w])} ${w}w`).join(', '), src: file(g, 'art.webp'), alt: '' })));
    }
    return $('img', s);
  }

  async function show(i) {
    if (i === at) return;
    const mine = ++turn; at = i; clearTimeout(timer);
    frames.forEach((f, k) => f.setAttribute('aria-current', k === i)); bar?.cancel(); bar = null;
    const old = front; front = 1 - front;
    const picture = fill(front, i); new Image().src = file(games[i], 'title.svg');
    billing.classList.add('leaving'); await Promise.race([picture.decode().catch(() => {}), wait(900)]);
    if (mine !== turn) return;
    screens[front].classList.add('on'); screens[old].classList.remove('on');
    paint(games[i]); billing.classList.remove('leaving');
    setTimeout(() => { if (mine === turn) { const v = $('video', screens[old]); if (v) film.clear(v); screens[old].classList.remove('rolling'); } }, 1000);
    roll();
  }

  /** Lets the trailer run, or only the picture stand for a while when it cannot. */
  function roll() {
    clearTimeout(timer);
    const now = screens[front]; const g = games[at];
    if (!begun || !moving || !seen || away || document.hidden) { $('video', now)?.pause(); return; }
    const v = film.start(now, g, size(), film_);
    if (!v) pause(); else if (!v.followed) follow(v, at);
  }

  /** The line in the small picture runs by itself, as long as the trailer does. What comes next is fetched while this one runs. */
  function follow(v, i) {
    v.followed = true; const mine = () => at === i && v.isConnected;
    const run = () => { if (!mine() || !v.duration) return; bar?.cancel(); bar = $('b', frames[i]).animate([{ transform: `scaleX(${v.currentTime / v.duration})` }, { transform: 'none' }], { duration: Math.max(1, (v.duration - v.currentTime) * 1000), fill: 'both' }); };
    v.addEventListener('playing', run); v.addEventListener('seeked', () => { if (!v.paused) run(); });
    for (const e of ['pause', 'waiting']) v.addEventListener(e, () => { if (mine()) bar?.pause(); });
    v.addEventListener('timeupdate', () => {
      const p = v.currentTime / v.duration; const then = (i + 1) % games.length;
      if (!mine() || v.paused || !(p > 0.4)) return;
      if (v.size === 'large' && film.stumbles(v)) thin = true;
      fill(1 - front, then);
      if (p > 0.65 && !thin) film.ready(screens[1 - front], games[then], size(), film_);
    });
  }

  new IntersectionObserver(([e]) => { seen = e.intersectionRatio > 0.35; roll(); }, { threshold: [0, 0.35, 0.5] }).observe(root);
  document.addEventListener('visibilitychange', () => roll());

  return {
    root, begin() { begun = true; frames[at].setAttribute('aria-current', true); roll(); },
    /** Stands still while something else is in front of it. */
    set away(v) { away = v; roll(); }, get showing() { return seen && !away; },
    label() { still.innerHTML = moving ? HOLD : PLAY; still.setAttribute('aria-label', moving ? 'Hold the trailers' : 'Let the trailers run'); },
    roll,
  };
})();

function setMoving(v) {
  moving = v; store.set('ganimverse.still', v ? '0' : '1');
  hero.label(); hero.roll();
  if (!v) { film.now?.pause(); for (const d of doors.keys()) film.stop(d); }
}

// --- Doors ------------------------------------------------------------------------------------

const doors = new Map(); // the element of a door -> its game
let pointed = null; // the door under the mouse, or the one with the focus

/** `who`: the door stands in one of the lists under "Who's playing?", and says how it goes there. */
function door(g, who, sizes = '(max-width: 959px) 92vw, 46vw') {
  const how = who && g.with[who.key];
  const cover = el('button.cover', { type: 'button', 'aria-label': `${g.title}: ${how ?? g.pitch}` });
  const d = el('li.door', { ...colours(g), 'data-id': g.id },
    el('div.pane', {}, art(g, sizes), el('div.tag', { 'aria-hidden': 'true' }, mark(g), how && el('p.how', {}, how))),
    el('div.about', {}, el('div', {}, mark(g), el('p.pitch', {}, g.pitch), how ? el('p.facts', {}, how) : facts(g), el('div.acts', {}, play(g), more(g, 'Details')))),
    cover);
  for (const m of d.querySelectorAll('.mark')) m.alt = '';
  doors.set(d, g);
  let intent = 0;
  d.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse' || !wide.matches) return; clearTimeout(intent); intent = setTimeout(() => { pointed = d; open(d); if (moving) film.ready(d, g, 'small'); watch(); }, 70); });
  d.addEventListener('pointerleave', () => { clearTimeout(intent); if (pointed === d) { pointed = null; watch(); } });
  d.addEventListener('focusin', () => { if (d.matches(':has(:focus-visible)')) { pointed = d; open(d); watch(); } });
  d.addEventListener('focusout', () => { if (pointed === d) pointed = null; });
  // A finger has no way to point first: the first tap opens the door, the second one the details.
  cover.addEventListener('click', () => { if (d.classList.contains('open')) { openSheet(g.id); return; } open(d); watch(d); if (!wide.matches) setTimeout(() => d.scrollIntoView({ block: 'nearest', behavior: glide() }), 540); }); // the one above it has closed meanwhile and pulled it up
  return d;
}

function open(d) {
  if (d.classList.contains('open')) return;
  for (const o of d.parentElement.children) if (o !== d && o.classList.contains('open')) { o.classList.remove('open'); film.stop(o); mind(o); }
  d.classList.add('open'); mind(d);
}
/** The buttons of a closed door cannot be reached. */
const mind = (d) => { const a = $('.about', d); if (a) a.inert = !d.classList.contains('open'); };
/** A line of doors. The first one stands open. */
const lineUp = (list, ...after) => { list[0].classList.add('open'); list.forEach(mind); return el('ul.doors', {}, ...list, ...after); };

/** Chooses the one trailer that runs below the top: where the mouse is, otherwise the open door nearest to the middle of the window. */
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
        if (!h || Math.min(bottom, innerHeight) - Math.max(top, 0) < h * 0.7) continue;
        const off = d === chosen ? -1 : Math.abs((top + bottom) / 2 - middle);
        if (off < least) { least = off; best = d; }
      }
      if (hero.showing && best !== chosen) best = null;
    }
    for (const d of doors.keys()) if (d !== best && $('video', d)) film.stop(d);
    if (best === watching && (!best || best.classList.contains('rolling'))) return;
    watching = best;
    if (best) film.start(best, doors.get(best), 'small'); else if (hero.showing) hero.roll();
  }, chosen ? 130 : 350);
}
addEventListener('scroll', () => watch(), { passive: true });
addEventListener('resize', () => watch());
document.addEventListener('visibilitychange', () => { if (document.hidden) film.now?.pause(); else watch(); });

// --- Who's playing? ------------------------------------------------------------------------------

const people = (() => {
  const tiles = WHO.map((w) => el('button.tile', { type: 'button', role: 'tab', id: `tab-${w.id}`, 'aria-controls': 'wall', onclick: () => { choose(w.id); history.replaceState(null, '', `#${w.id}`); reach(); } }, el('span.stage', { html: figure(w.key) }), el('span.words', {}, el('b', {}, w.title), el('span', {}, w.line)), el('span.point', { html: VEE })));
  const wall = el('div.wall', { id: 'wall', role: 'tabpanel' });
  const root = el('section.row.people', { id: 'who' }, el('h2', {}, 'Who’s playing?'), el('div.tiles', { role: 'tablist', 'aria-label': 'Who’s playing?' }, ...tiles), wall);
  let now = '';

  /** Fills the wall with the games for these players, in lines of at most five doors. */
  function choose(id) {
    if (id === now) return;
    now = id; const who = WHO.find((w) => w.id === id); const first = byId.get(who.first);
    tiles.forEach((t, i) => { t.setAttribute('aria-selected', WHO[i].id === id); });
    for (const d of wall.querySelectorAll('.door')) { const v = $('video', d); if (v) film.clear(v); if (watching === d) watching = null; if (pointed === d) pointed = null; doors.delete(d); }
    const list = [first, ...fresh.filter((g) => g.with[who.key] && g !== first)]; const lines = Math.ceil(list.length / 5); const each = Math.ceil(list.length / lines);
    wall.replaceChildren(...Array.from({ length: lines }, (_, i) => lineUp(list.slice(i * each, (i + 1) * each).map((g, k) => { const d = door(g, who, '(max-width: 959px) 92vw, 36vw'); d.style.setProperty('--n', i + k); return d; }))));
    wall.setAttribute('aria-labelledby', `tab-${id}`); wall.dataset.who = id; watch();
  }
  /** On a small window the doors may still be below its edge after a tap: then the tiles move up. */
  function reach() { if (wall.getBoundingClientRect().top > innerHeight * 0.62) root.scrollIntoView({ block: 'start', behavior: glide() }); }
  return { root, wall, choose, get now() { return now; } };
})();

// --- Brain games: the small games inside Zor and Soft Spots, by topic -----------------------------------

let brain; // fetched when somebody comes near
function shelf(g) {
  const d = door(g, null, '(max-width: 959px) 92vw, (max-width: 1199px) 68vw, 46vw'); d.classList.add('open');
  const chips = el('div.chips', { role: 'tablist' }); const say = el('p.say'); const bits = el('ul.bits'); const ask = el('h3');
  const right = el('div.pick', {}, ask, chips, say, bits);
  const root = el('section.shelf', { ...colours(g), 'aria-label': g.title }, el('ul.one', {}, d), right);
  root.fill = ({ ask: words, sheet: pictures, cols, rows, topics }) => {
    const pick = (t) => {
      [...chips.children].forEach((c, i) => { if (topics[i]) c.setAttribute('aria-selected', topics[i] === t); });
      say.textContent = t.line; root.style.setProperty('--topic', t.tint); bits.style.setProperty('--n', Math.ceil(t.list.length / 3)); bits.scrollLeft = 0;
      bits.replaceChildren(...t.list.map(([name, what, long, path, n]) => el('li', {}, el('a.bit', { href: g.play + path },
        el('i', { '--sheet': `url(${pictures})`, '--cols': cols, '--rows': rows, '--px': `${(n % cols) / (cols - 1) * 100}%`, '--py': `${Math.floor(n / cols) / (rows - 1) * 100}%` }), el('span', {}, el('b', {}, name), el('span', {}, what)), el('small', {}, long)))));
    };
    ask.textContent = words;
    chips.replaceChildren(...topics.map((t) => el('button.chip', { type: 'button', role: 'tab', '--topic': t.tint, onclick: () => pick(t) }, t.title)));
    pick(topics[0]);
  };
  return root;
}

// --- The old ones, and three closed doors ------------------------------------------------------------

const old = (g) => el('li.old', { ...colours(g) }, el('a.back', { href: `#${g.id}`, tabindex: -1, 'aria-hidden': 'true' }, art(g, '200px', { most: 480 })), el('div', {}, el('h3', {}, el('a', { href: `#${g.id}` }, g.title)), el('p', {}, `${g.kind}. ${g.pitch}`), el('a.go', { href: g.play, html: `${PLAY}<span>Play</span>`, 'aria-label': `Play ${g.title}` })));

const luck = (() => {
  const three = el('ul');
  const some = (n, but = []) => { const left = fresh.filter((g) => !but.includes(g)); return Array.from({ length: n }, () => left.splice(Math.floor(Math.random() * left.length), 1)[0]); };
  let behind = [];
  /** Closes the doors, with other games behind them. */
  function deal() {
    behind = some(3, behind);
    three.replaceChildren(...behind.map((g, i) => {
      const b = el('button.gate', { type: 'button', 'aria-label': `Door ${i + 1}`, ...colours(g) }, art(g, '(max-width: 959px) 30vw, 220px', { most: 480 }), mark(g), el('span.leaf', { html: VEE }, el('b', {}, i + 1)));
      $('.mark', b).alt = '';
      b.addEventListener('click', async () => { if ($('.ajar', three)) return; b.classList.add('ajar'); await wait(calm.matches ? 0 : 950); openSheet(g.id); });
      return el('li', {}, b);
    }));
  }
  deal();
  let last = [];
  return {
    root: el('section.luck', { id: 'pick-a-door' }, el('div', {}, el('h2', {}, 'Can’t decide?'), el('p', {}, 'Pick a door. There is a game behind each one.')), three), deal, get open() { return !!$('.ajar', three); },
    any() { last = some(1, last); return last[0]; },
  };
})();

$('.rows').append(people.root, ...ROWS.map(({ id, title, line: words, games, next, brain: small, archive }) => {
  const head = [el('h2', {}, title), words && el('p.line', {}, words)]; const list = games.map((g) => byId.get(g));
  if (small) { brain = el('section.row.brain', { id }, ...head, ...list.map(shelf)); return brain; }
  if (archive) return el('section.row.archive', { id }, ...head, el('ul.olds', {}, ...list.map(old)));
  return el('section.row', { id }, ...head, lineUp(list.map((g) => door(g)), next && el('li.door.next', { html: `${VEE}<span>${next}</span>` })));
}));
$('.archive').before(luck.root);
people.choose(OPEN);

/** The list of small games comes when its place on the page does. */
const fillBrain = () => { fillBrain.done ??= import('./brain.js').then(({ BRAIN }) => { [...brain.querySelectorAll('.shelf')].forEach((s, i) => s.fill(BRAIN[ROWS.find((r) => r.brain).games[i]])); }, () => { fillBrain.done = null; }); return fillBrain.done; };
new IntersectionObserver((all, me) => { if (all.some((e) => e.isIntersecting)) { me.disconnect(); fillBrain(); } }, { rootMargin: '1200px 0px' }).observe(brain);

// --- One game, in detail ------------------------------------------------------------------------

const sheet = $('.sheet');
let came = false; // whether the sheet has its own step in the history of the browser

function fill(g) {
  for (const [k, v] of Object.entries(colours(g))) sheet.style.setProperty(k, v);
  sheet.setAttribute('aria-label', g.title);
  const show = el('div.show', { tabindex: -1, autofocus: true }, art(g, '(max-width: 959px) 100vw, 1120px', { least: 960, most: 1920, loading: 'eager' }), el('div.billing', {}, el('h2', {}, mark(g, 'eager')), el('div.acts', {}, play(g), copy(g))));
  const row = ROWS.find((r) => r.games.includes(g.id)); const near = (row?.games ?? []).filter((id) => id !== g.id).map((id) => byId.get(id));
  // Its neighbours, and then whatever can be played by as many people.
  const same = (o) => Object.keys(g.with ?? {}).filter((k) => o.with[k]).length - Object.keys(o.with).length / 10;
  const others = (row?.archive ? near : [...near, ...fresh.filter((o) => o !== g && !near.includes(o)).sort((a, b) => same(b) - same(a))]).slice(0, 3);
  const card = el('dl.card');
  const say = (name, value) => value && card.append(el('div', {}, el('dt', {}, name), el('dd', {}, value)));
  if (!g.with) say('Players', g.players);
  say('Plays on', g.on); say('Controls', g.controls); say('Built with', g.made); if (g.code) say('Source', el('a', { href: g.code }, 'on GitHub'));
  const whos = g.with && el('ul.whos', {}, ...WHO.filter((w) => g.with[w.key]).map((w) => el('li', {}, el('a', { href: `#${w.id}` }, el('span.stage', { html: figure(w.key) }), el('span', {}, el('b', {}, w.title), el('span', {}, g.with[w.key]))))));
  const shots = g.film?.map((t, i) => el('button', { type: 'button', 'aria-label': `Trailer from picture ${i + 1}`, onclick: () => { roll(t + 0.01); sheet.scrollTo({ top: 0, behavior: glide() }); } }, el('img', { loading: 'lazy', decoding: 'async', src: file(g, `${i + 1}.webp`), alt: '', width: 480, height: 270 })));
  /** Lets the trailer run, and marks the small picture of the shot it is in. */
  const roll = (at = 0) => {
    const v = film.start(show, g, wide.matches ? 'large' : 'small', { at });
    if (v) v.ontimeupdate = () => shots.forEach((b, i) => { b.toggleAttribute('data-now', v.currentTime >= g.film[i] && !(v.currentTime >= g.film[i + 1])); });
  };
  sheet.replaceChildren(...[
    el('button.shut-it', { type: 'button', 'aria-label': 'Close', html: CROSS, onclick: closeSheet }),
    show,
    el('div.low.acts', {}, play(g), copy(g)),
    el('div.tell', {}, el('div', {}, el('p.pitch', {}, g.pitch), el('p.long', {}, g.about), el('ul.things', {}, ...g.things.map((t) => el('li', {}, t)))), el('div.side', {}, whos, card)),
    shots && el('div.strip', {}, ...shots),
    el('div.others', {}, el('h3', {}, row?.archive ? 'Also in the archives' : 'More like this'), el('ul', {}, ...others.map((o) => el('li', {}, el('a', { href: `#${o.id}`, 'aria-label': o.title }, art(o, '(max-width: 959px) 46vw, 350px'), mark(o)))))),
  ].filter(Boolean));
  sheet.scrollTop = 0;
  return roll;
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
  const roll = fill(g); const again = sheet.open;
  if (!again) { sheet.showModal(); document.documentElement.classList.add('shut'); }
  document.title = `${g.title} · Ganimverse`;
  if (!quiet) { if (again) history.replaceState(null, '', `#${id}`); else { history.pushState(null, '', `#${id}`); came = true; } }
  hero.away = true; for (const d of doors.keys()) if ($('video', d)) film.stop(d); watching = null;
  if (moving) roll();
}
const title = document.title;
function closeSheet() { if (came) history.back(); else { history.replaceState(null, '', location.pathname + location.search); shutSheet(); } }
function shutSheet() {
  came = false;
  if (!sheet.open) return;
  const v = $('.show video', sheet); if (v) { if (film.now === v) film.now = null; film.clear(v); }
  sheet.close(); sheet.replaceChildren(); document.documentElement.classList.remove('shut'); document.title = title;
  if (luck.open) luck.deal();
  hero.away = false; watch();
}
sheet.addEventListener('cancel', (e) => { e.preventDefault(); closeSheet(); });
sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });

// --- Links on the page: a game opens its details, a category goes there ----------------------------------------

async function go(id, behavior = glide()) {
  const who = WHO.some((w) => w.id === id); if (who) people.choose(id);
  const place = who ? people.root : document.getElementById(id);
  if (place && !who) await fillBrain(); // it lies above whatever else one can go to, and grows when it comes
  place?.scrollIntoView({ block: 'start', behavior });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href^="#"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); const id = a.hash.slice(1);
  if (byId.has(id)) { openSheet(id); return; }
  history.replaceState(null, '', a.hash); shutSheet(); go(id);
});
addEventListener('popstate', () => { const id = location.hash.slice(1); if (byId.has(id)) openSheet(id, { quiet: true }); else if (sheet.open) shutSheet(); else if (id) go(id); });
$('.dice').addEventListener('click', () => openSheet(luck.any().id));

// --- Arrow keys, on a TV too: to whatever lies nearest in that direction ------------------------------------------

addEventListener('keydown', (e) => {
  const [dx, dy] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key] ?? [];
  if (dx === undefined || sheet.open || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const all = [...document.querySelectorAll('.hero .play, .hero .more, .frame, .still, .tile, .cover, .chip, .bit, .old h3 a, .old .go, .gate')];
  const here = document.activeElement.closest?.('.door')?.querySelector('.cover') ?? document.activeElement;
  let to;
  if (!all.includes(here)) { if (dy !== 1) return; [to] = all; } // nothing is chosen yet
  else {
    const a = here.getBoundingClientRect(); let least = Infinity;
    for (const o of all) {
      const b = o.getBoundingClientRect(); if (o === here || !b.width) continue;
      const far = dx ? (dx > 0 ? b.left - a.right : a.left - b.right) : (dy > 0 ? b.top - a.bottom : a.top - b.bottom);
      const beside = dx ? Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) : 1;
      if (far < -6 || beside <= 0) continue; // the other way, or not in this line
      const off = dx ? Math.abs((a.top + a.bottom - b.top - b.bottom) / 2) : Math.max(0, b.left - a.right, a.left - b.right) + Math.abs(a.left - b.left) / 20;
      const cost = far * (dx ? 1 : 3) + off; if (cost < least) { least = cost; to = o; }
    }
  }
  if (!to) return;
  e.preventDefault();
  to.focus({ preventScroll: true, focusVisible: true });
  if (hero.root.contains(to)) scrollTo({ top: 0, behavior: glide() }); else (wide.matches ? to.closest('.doors') ?? to : to).scrollIntoView({ block: 'center', inline: 'nearest', behavior: glide() });
});

// --- Begin -------------------------------------------------------------------------------------------

const top_ = $('.top'); const cats = [...document.querySelectorAll('.cats a')]; let drawn = 0;
/** What the head of the page shows depends on how far down one is: its ground, the categories on a phone, and the one that is in sight. */
const look = () => {
  drawn = 0; const y = scrollY; const tiles = $('.tiles').getBoundingClientRect().bottom;
  top_.classList.toggle('away', y > innerHeight * 0.5); top_.classList.toggle('past', tiles < 70);
  const middle = innerHeight * 0.5; const last = $('.archive'); const end = y + innerHeight > document.documentElement.scrollHeight - 60; // the last part is too short to come to the middle of a large window
  const here = end ? last : [people.root, brain, last].find((s) => { const r = s.getBoundingClientRect(); return r.top < middle && r.bottom > middle; });
  const id = here === people.root ? people.now : here?.id;
  for (const a of cats) { const now = a.hash.slice(1) === id; if (a.hasAttribute('data-now') !== now) { a.toggleAttribute('data-now', now); if (now) a.parentElement.scrollTo({ left: a.offsetLeft - 60, behavior: glide() }); } }
};
const soonLook = () => { drawn ||= requestAnimationFrame(look); };
addEventListener('scroll', soonLook, { passive: true }); addEventListener('resize', soonLook); people.root.addEventListener('click', soonLook); look();
hero.label(); if (!moving) hero.begin(); else Promise.race([asked, wait(300)]).then(() => hero.begin());
{ const id = location.hash.slice(1); if (byId.has(id)) openSheet(id, { quiet: true }); else if (id) go(id, 'instant'); }
