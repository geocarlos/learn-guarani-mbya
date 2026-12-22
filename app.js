{
const app = document.getElementById('app');
const hero = app.querySelector('.hero');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- saved progress (this browser only) ---------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('mbya.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('mbya.' + k, JSON.stringify(v)); } catch {} }
};
let progress = store.get('progress', {});   // {u1: {right, total}}
let boxes = store.get('boxes', {});         // {word: 0..4}

/* ---------- live state, kept across republishes ---------- */
let S = { ans: {}, done: {}, hideEn: false, fc: { units: [], dir: 'n2e', i: 0, flip: false } };
const hot = self.claude?.hot;
hot?.snapshot?.(() => S);

/* ---------- helpers ---------- */
/* Mbya books spell words differently, with no safe rule to convert them, so no automatic variants: other spellings are written out in the data. */
const variant = s => s;
const alt = s => { const v = variant(s); return v !== s ? v : ''; };
const altTag = s => { const a = alt(s); return a ? `<span class="alt">also ${esc(a)}</span>` : ''; };
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const unitVocab = UNITS.flatMap(u => u.vocab.map(v => ({ n: v[0], alt: alt(v[0]), e: v[1], pt: v[2], u: u.n })));
/* Guide words join the glossary and flashcards as "unit 0", unless the course already teaches them.
   g = the guide's form when it differs from Navarro's beyond spelling; note = what to know about it. */
const known = new Set(unitVocab.map(v => fold(v.n.toLowerCase())));
const norm = s => fold(s.toLowerCase()).replace(/[^a-z ]/g, '');
const sameWord = (a, b) => norm(a) === norm(b) || norm(variant(a.toLowerCase())) === norm(b);
/* Where a word list comes from: the guide by default, or src: "tapajowara" for Nheengatu Tapajowara (2016). */
const srcName = l => l.src === 'minidicionario' ? 'minidictionary' : 'source';
const guideVocab = (typeof GUIDE_WORDS === 'undefined' ? [] : GUIDE_WORDS).flatMap(l => l.items
  .filter(([n]) => !known.has(fold(n.toLowerCase())))
  .map(([n, e, pt, g, note]) => ({ n, alt: alt(n), e, pt, u: 0, g: sameWord(n, g) ? '' : g, note, list: l.t, from: srcName(l) })));
const allVocab = [...unitVocab, ...guideVocab];
const unitLink = v => v.u ? `<a href="#unit-${v.u}">${v.u}</a>` : `<a href="#phrases">word list</a>`;
const guideTag = v => `${v.g ? `<span class="alt">${v.from}: ${esc(v.g)}</span>` : ''}${v.note ? `<span class="alt">${esc(v.note)}</span>` : ''}`;
const clean = s => s.toLowerCase().replace(/[.!?¿¡,;:"“”]/g, '').replace(/\s+/g, ' ').trim();
const exList = (ex = []) => `<ul class="exl">${ex.map(([n, e]) => `<li><span class="n">${esc(n)}</span><span class="e">${esc(e)}</span></li>`).join('')}</ul>`;
const shuffle = (a, seed) => { const r = [...a]; let x = seed || 7; for (let i = r.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor(x / 233280 * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const pct = u => { const p = progress[u.id]; return p ? Math.round(100 * p.right / p.total) : 0; };

function setNav(route) {
  document.querySelectorAll('.top nav a').forEach(a => {
    const h = a.getAttribute('href').slice(1);
    const on = h === route || (h === 'unit-1' && route.startsWith('unit-'));
    on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  });
}

/* ---------- views ---------- */
function viewStart() {
  const next = UNITS.find(u => pct(u) < 80) || UNITS[0];
  hero.querySelector('.loading')?.remove();
  if (!hero.querySelector('.cta')) hero.querySelector('.hero-text').insertAdjacentHTML('beforeend',
    `<div class="cta"><a class="btn" id="go-next" href="#unit-${next.n}">Start unit ${next.n}</a><a class="btn ghost" href="#sounds">How it sounds</a></div>`);
  else { const g = hero.querySelector('#go-next'); g.href = `#unit-${next.n}`; g.textContent = pct(UNITS[0]) ? `Continue with unit ${next.n}` : 'Start unit 1'; }
  return `
  <section class="band"><div class="wrap">
    <h2>Each unit is one short sitting</h2>
    <ol class="steps">
      <li><b>Listen</b><span>Watch the matching video from the Mbya Guarani course, if there is one.</span></li>
      <li><b>Read the dialogue</b><span>Read it aloud, then hide the English and try again.</span></li>
      <li><b>Learn the words</b><span>20 to 30 per unit. Drill them as flashcards.</span></li>
      <li><b>Get the grammar</b><span>One idea per card, with real examples.</span></li>
      <li><b>Practise</b><span>Eight exercises that check your answers. Aim for 80%.</span></li>
    </ol>
  </div></section>
  <section class="band" style="background:var(--panel)"><div class="wrap">
    <h2>The ${UNITS.length} units</h2>
    <p class="muted">Start with <a href="#sounds">the sounds</a>; it takes five minutes and makes everything easier to read.</p>
    <div class="path">${UNITS.map(u => `
      <a class="ucard" href="#unit-${u.n}">
        <span class="num">Unit ${u.n}</span>
        <span class="nt">${esc(u.nhe)}</span>
        <span class="et">${esc(u.title)}</span>
        <span class="meter" title="Best exercise score ${pct(u)}%"><i style="width:${pct(u)}%"></i></span>
      </a>`).join('')}
    </div>
  </div></section>
  <section class="band"><div class="wrap">
    <h2>What is Mbya Guarani?</h2>
    <p>Mbya is one of the Guarani languages, of the Tupi-Guarani family. The Mbya are among the Guarani peoples who live along the Atlantic coast of Brazil, from Rio Grande do Sul to Espírito Santo and in Paraguay and Argentina. Their villages are called <i>tekoa</i>, and the Mbya way of life is <i>nhande reko</i>, “our way of living”.</p>
    <p>This course is made from school books written by Mbya teachers and pupils, and from video lessons. It is for a first look at the language. It is not a replacement for learning from Mbya speakers: ask them how a word is said and written in their village, because Mbya is spelled and spoken a little differently from one tekoa to the next.</p>
  </div></section>`;
}

function viewSounds() {
  return `
  <section class="band uhead"><div class="wrap">
    <h1>Sounds and spelling</h1>
    <p class="en">Read Mbya correctly from the first word</p>
    <p>Mbya is written with a few special signs: the apostrophe, the tilde and the vowel y. These notes come from the Nhu Porã minidictionary and the teachers' videos (EP 03). Mbya books spell some words differently, so each item here keeps the spelling of its source.</p>
  </div></section>
  <section class="band"><div class="wrap">
    <div class="snd">${SOUNDS.map(s => `
      <div class="gcard"><div class="big">${esc(s.l)}</div><p>${esc(s.r)}</p>${exList(s.ex)}</div>`).join('')}
    </div>
    <h3 style="margin-top:28px">Listening</h3>
    <p>This course has no audio yet. The only text-to-speech voices available are not Mbya, so they would teach the wrong sounds. Listen to Mbya speakers instead: the EP 03 and EP 04 video lessons, or people in your own tekoa.</p>
    <div class="row" style="margin-top:16px"><a class="btn" href="#unit-1">Go to unit 1</a></div>
  </div></section>`;
}

/* Exercise keys: "u7-3" = unit 7 practice; "u7r1-3" = unit 7, reading 1 (not counted in the unit score). */
function exRef(k) {
  const [uid, i] = k.split('-'), m = uid.match(/^(.+)r(\d+)$/);
  const unit = UNITS.find(x => x.id === (m ? m[1] : uid));
  return { u: m ? { id: uid, n: unit.n } : unit, x: (m ? unit.readings[+m[2]].ex : unit.ex)[+i], i: +i, rd: !!m, unit };
}
function exHTML(u, x, i) {
  const k = `${u.id}-${i}`, d = S.done[k];
  let body = '';
  if (x.t === 'mc') {
    /* Show options in a fixed shuffled order per exercise; data-j keeps the original index, so saved picks still match. */
    const seed = [...k].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 233280, 17);
    body = `<div class="opts" role="group">${shuffle(x.o.map((o, j) => j), seed).map(j => {
      const o = x.o[j];
      const cls = d ? (j === x.a ? ' ok' : (d.pick === j ? ' no' : '')) : '';
      return `<button class="opt${cls}" data-k="${k}" data-j="${j}">${esc(o)}</button>`;
    }).join('')}</div>`;
  } else if (x.t === 'type') {
    body = `<div class="row"><input type="text" id="in-${k}" data-k="${k}" value="${esc(S.ans[k] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"><button class="btn small" data-check="${k}">Check</button></div>`;
  } else {
    const words = x.a.split(' ');
    const picked = S.ans[k] || [];
    const pool = shuffle(words.map((w, j) => j), i + u.n * 13);
    body = `<div class="answer" aria-label="Your sentence">${picked.map(j => `<button class="tile" data-k="${k}" data-out="${j}">${esc(words[j])}</button>`).join('')}</div>
      <div class="pool">${pool.filter(j => !picked.includes(j)).map(j => `<button class="tile" data-k="${k}" data-in="${j}">${esc(words[j])}</button>`).join('')}</div>
      <div class="row"><button class="btn small" data-check="${k}">Check</button><button class="btn small ghost" data-reset="${k}">Clear</button></div>`;
  }
  const fb = d ? `<p class="fb ${d.ok ? 'ok' : 'no'}">${esc(d.msg)}</p>` : '';
  return `<div class="ex" id="ex-${k}"><p class="q">${esc(x.q)}</p>${body}${fb}</div>`;
}

function viewUnit(n) {
  const u = UNITS[n - 1];
  if (!u) return viewStart();
  const prev = UNITS[n - 2], next = UNITS[n];
  const g = u.grammar.map(gr => `
    <div class="gcard"><h3>${esc(gr.h)}</h3>${gr.p ? `<p>${esc(gr.p)}</p>` : ''}
      ${gr.table ? `<div class="tbl"><table class="stack"><thead><tr>${gr.th.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${gr.table.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      ${gr.ex ? exList(gr.ex) : ''}
    </div>`).join('');
  return `
  <section class="band uhead"><div class="wrap">
    <p class="kicker">Unit ${u.n} of ${UNITS.length}</p>
    <h1>${esc(u.nhe)}</h1>
    <p class="en">${esc(u.title)}</p>
    <p>${esc(u.goal)}</p>
    <nav class="unav" aria-label="In this unit"><a href="#unit-${n}" data-jump="dialogue">Dialogue</a><a href="#unit-${n}" data-jump="words">Words</a><a href="#unit-${n}" data-jump="grammar">Grammar</a>${u.readings ? `<a href="#unit-${n}" data-jump="reading-0">${u.readings.length > 1 ? 'Readings' : 'Reading'}</a>` : ''}<a href="#unit-${n}" data-jump="video">Video</a><a href="#unit-${n}" data-jump="practice">Practice</a></nav>
  </div></section>

  <section class="band sec" id="dialogue"><div class="wrap">
    <h2>${esc(u.dialogue.title)}</h2>
    <div class="row"><button class="btn small ghost" id="toggle-en" aria-pressed="${S.hideEn}">${S.hideEn ? 'Show English' : 'Hide English'}</button>${hasAudio(u) ? '<button class="btn small ghost" id="play-all">▶ Play all</button>' : ''}<span class="muted">Read each line aloud. Hide the English to test yourself.</span></div>
    <div class="dlg${S.hideEn ? ' hide-en' : ''}">${u.dialogue.lines.map(([w, nn, e], i) => {
      const a = audioFor(u, i);
      return `
      <div class="line"><span class="who">${esc(w)}</span><div><div class="n">${a ? `<button class="play" data-play="${a}" aria-label="Play line ${i + 1}">▶</button>` : ''}${esc(nn)}</div><div class="e">${esc(e)}</div></div></div>`;
    }).join('')}
    </div>
    ${hasAudio(u) ? '<p class="note synth"><b>About the audio:</b> these are computer voices, not speakers of Mbya. Each speaker has a voice of their own from the Kokoro text-to-speech model, mostly its Brazilian Portuguese voices, reading phonetic spellings made for this course with Navarro\'s stress rules. Antônio, Maria\'s son, has a voice raised to sound like a child. Stress and most sounds are close; some vowels have a Portuguese or Italian colour. Copy it as a guide, and trust Navarro\'s videos when they differ. Model licence: Apache 2.0.</p>' : ''}
    <p class="muted" style="margin-top:14px">Source: ${esc(u.src)}.</p>
  </div></section>

  <section class="band sec" id="words" style="background:var(--panel)"><div class="wrap">
    <h2>Words <small>${u.vocab.length} to learn</small></h2>
    <p class="muted">Words are spelled as in the source named under the dialogue. Other books may spell them differently (see Sounds, “Other spellings”).</p>
    <div class="tbl"><table class="stack"><thead><tr><th>Mbya</th><th>English</th><th>Português</th></tr></thead>
      <tbody>${u.vocab.map(v => `<tr><td>${esc(v[0])}${altTag(v[0])}</td><td>${esc(v[1])}</td><td>${esc(v[2])}</td></tr>`).join('')}</tbody></table></div>
    <a class="btn" href="#cards" data-cards="${u.n}">Practise these as flashcards</a>
  </div></section>

  <section class="band sec" id="grammar"><div class="wrap">
    <h2>How it works</h2>
    <div class="gram">${g}</div>
  </div></section>
  ${(u.readings || []).map((r, j) => `<section class="band sec" id="reading-${j}"${j % 2 ? ' style="background:var(--panel)"' : ''}><div class="wrap">
    <h2>Reading${u.readings.length > 1 ? ` ${j + 1}` : ''}: ${esc(r.title)}</h2>
    <p class="lede">${esc(r.intro)}</p>
    ${readingHasAudio(u, j) ? `<div class="row"><button class="btn small ghost" data-playall="reading-${j}">▶ Play all</button><span class="muted">Read by the course's narrator voice, a computer voice (see the note under the dialogue).</span></div>` : ''}
    <div class="dlg rdg${S.hideEn ? ' hide-en' : ''}">${r.lines.map(([nn, e, note], i) => { const a = AUD[`${u.id}r${j}-${i}`]; return `
      <div class="line"><span class="who">${i + 1}</span><div><div class="n">${a ? `<button class="play" data-play="${a}" aria-label="Play line ${i + 1}">▶</button>` : ''}${esc(nn)}</div><div class="e">${esc(e)}</div>${note ? `<div class="rn">${esc(note)}</div>` : ''}</div></div>`; }).join('')}
    </div>
    <p class="muted" style="margin-top:14px">Source: ${esc(r.src)}.</p>
    ${r.ex ? `<h3 style="margin-top:28px">Check your reading</h3><p class="muted">These don't count toward the unit score.</p>
    <div class="exs">${r.ex.map((x, i) => exHTML({ id: `${u.id}r${j}`, n: u.n }, x, i)).join('')}</div>` : ''}
  </div></section>`).join('')}

  <section class="band sec" id="video" style="background:var(--panel)"><div class="wrap">
    <h2>Videos</h2>
    ${u.videos.length ? `<div class="vids">${u.videos.map(([t, id]) => `<a class="btn ghost small" href="${VIDEO(id)}" target="_blank" rel="noopener">▶ ${esc(t)}</a>`).join('')}</div>` : '<p class="muted">The local video set has no matching lesson for this unit. Work through the dialogue and grammar here.</p>'}
    ${u.tips.length ? `<ul class="tips">${u.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
  </div></section>

  <section class="band sec" id="practice"><div class="wrap">
    <h2>Practice</h2>
    <p class="muted">Missing accents are accepted, but you'll be shown the correct spelling.</p>
    <div class="exs">${u.ex.map((x, i) => exHTML(u, x, i)).join('')}</div>
    <div class="score" id="score"></div>
    <div class="row" style="margin-top:22px;justify-content:space-between">
      ${prev ? `<a class="btn ghost" href="#unit-${prev.n}">← Unit ${prev.n}</a>` : '<a class="btn ghost" href="#sounds">← Sounds</a>'}
      ${next ? `<a class="btn" href="#unit-${next.n}">Unit ${next.n}: ${esc(next.nhe)} →</a>` : '<a class="btn" href="#cards">Review everything with flashcards →</a>'}
    </div>
  </div></section>`;
}

function viewPhrases() {
  return `
  <section class="band uhead"><div class="wrap">
    <h1>Phrasebook</h1><p class="en">Everyday phrases to use from day one</p>
    <p>Phrases from the Mbya school books, each in the form the book prints. There is no audio. Ask a speaker how to say them in your tekoa.</p>
    <nav class="unav" aria-label="On this page"><a href="#phrases" data-jump="ph-start">Starter phrases</a>${GP.map(g => `<a href="#phrases" data-jump="ph-${g.id}">${esc(g.t)}</a>`).join('')}<a href="#phrases" data-jump="ph-words">Word lists</a></nav>
  </div></section>
  <section class="band sec" id="ph-start"><div class="wrap">
    <h2>Phrases <small>from the Mbya school books</small></h2>
    <div class="phr">${PHRASES.map(([n, e], i) => phraseCard(n, e, `p-${i}`)).join('')}</div>
  </div></section>
  ${GP.length ? `<section class="band sec" style="background:var(--panel)"><div class="wrap">
    <h2>From the conversation guide</h2>
    <p class="lede">José Gamito's <i>Guia de Conversação em Nheengatu</i> (2023) is a student's collection of everyday phrases. It mixes regional varieties and spellings. Here each phrase is written the way Navarro writes it, with the guide's original underneath. Where the guide uses a regional word or construction, the phrase gives Navarro's equivalent and a note says what changed. The guide's sections on religion and Christian holidays are left out.</p>
  </div></section>` : ''}
  ${GP.map(g => `<section class="band sec" id="ph-${g.id}"><div class="wrap">
    <h2>${esc(g.t)}</h2>
    <div class="phr">${g.items.map(([n, e, o, note], i) => phraseCard(n, e, `g-${g.id}-${i}`, sameWord(n, o) ? '' : o, note)).join('')}</div>
  </div></section>`).join('')}
  ${GW.length ? `<section class="band sec" id="ph-words" style="background:var(--panel)"><div class="wrap">
    <h2>More word lists <small>from the Nhu Porã minidictionary</small></h2>
    <p class="lede">Words from the minidictionary of the Aldeia Nhu Porã whose picture caption or place in the list made the meaning clear. “minidictionary” shows the book's spelling when it differs. These words are also in the <a href="#glossary">glossary</a> and in the <a href="#cards">flashcards</a> under “Word lists”.</p>
    <div class="wl">${GW.map(l => `<div class="gcard"><h3>${esc(l.t)}</h3>${l.note ? `<p>${esc(l.note)}</p>` : ''}
      <table class="wlt"><tbody>${l.items.map(([n, e, , g, note]) => `<tr><td><span class="n">${esc(n)}</span>${altTag(n)}${!sameWord(n, g) ? `<span class="alt">${srcName(l)}: ${esc(g)}</span>` : ''}</td><td>${esc(e)}${note ? `<span class="alt">${esc(note)}</span>` : ''}</td></tr>`).join('')}</tbody></table></div>`).join('')}</div>
  </div></section>` : ''}`;
}
const GP = typeof GUIDE_PHRASES === 'undefined' ? [] : GUIDE_PHRASES;
const GW = typeof GUIDE_WORDS === 'undefined' ? [] : GUIDE_WORDS;
function phraseCard(n, e, key, orig = '', note = '') {
  const a = AUD[key];
  return `<div>${a ? `<button class="play" data-play="${a}" aria-label="Play: ${esc(n)}">▶</button>` : ''}<span class="n">${esc(n)}</span>${esc(e)}${orig ? `<span class="src">guide: ${esc(orig)}</span>` : ''}${note ? `<span class="note">${esc(note)}</span>` : ''}</div>`;
}

function viewGlossary() {
  return `
  <section class="band uhead"><div class="wrap">
    <h1>Glossary</h1><p class="en">Every word in the course, in one place</p>
  </div></section>
  <section class="band"><div class="wrap">
    <div class="gl-tools"><input type="search" id="gl-q" placeholder="Search: Mbya, English or Portuguese" aria-label="Search the glossary"><span class="muted" id="gl-n"></span></div>
    <div class="tbl"><table class="stack" id="gl"><thead><tr><th>Mbya</th><th>English</th><th>Português</th><th>Unit</th></tr></thead><tbody></tbody></table></div>
  </div></section>`;
}
function fillGlossary() {
  const q = fold(clean(document.getElementById('gl-q')?.value || ''));
  const rows = allVocab.filter(v => !q || fold(clean(`${v.n} ${v.alt} ${v.g || ''} ${v.e} ${v.pt}`)).includes(q))
    .sort((a, b) => fold(a.n.toLowerCase()).localeCompare(fold(b.n.toLowerCase())));
  document.querySelector('#gl tbody').innerHTML = rows.map(v => `<tr><td>${esc(v.n)}${altTag(v.n)}${guideTag(v)}</td><td>${esc(v.e)}</td><td>${esc(v.pt)}</td><td>${unitLink(v)}</td></tr>`).join('');
  document.getElementById('gl-n').textContent = `${rows.length} words`;
}

/* flashcards: a five-box Leitner system; cards you miss come back sooner */
function deck() {
  const sel = S.fc.units.length ? S.fc.units : UNITS.map(u => u.n);
  return allVocab.filter(v => sel.includes(v.u)).sort((a, b) => (boxes[a.n] || 0) - (boxes[b.n] || 0));
}
function viewCards() {
  return `
  <section class="band uhead"><div class="wrap">
    <h1>Flashcards</h1><p class="en">Words you miss come back sooner; words you know move up a box</p>
  </div></section>
  <section class="band"><div class="wrap fc-wrap">
    <div>
      <button class="card" id="card" aria-live="polite"></button>
      <div class="fc-btns">
        <button class="btn ghost" id="fc-again">Again</button>
        <button class="btn" id="fc-good">Got it</button>
      </div>
    </div>
    <aside>
      <h3>Units</h3>
      <div class="chips" id="fc-units">${UNITS.map(u => `<button class="chip" data-u="${u.n}" aria-pressed="${S.fc.units.includes(u.n)}">${u.n}</button>`).join('')}${guideVocab.length ? `<button class="chip" data-u="0" aria-pressed="${S.fc.units.includes(0)}">Word lists</button>` : ''}</div>
      <p class="muted" style="font-size:14px">None selected = all units. “Word lists” adds ${guideVocab.length} words from the Phrasebook's word lists (the Nhu Porã minidictionary).</p>
      <h3>Direction</h3>
      <div class="chips"><button class="chip" data-dir="n2e" aria-pressed="${S.fc.dir === 'n2e'}">Mbya → English</button><button class="chip" data-dir="e2n" aria-pressed="${S.fc.dir === 'e2n'}">English → Mbya</button></div>
      <h3 style="margin-top:18px">Your boxes</h3>
      <div class="boxes" id="fc-boxes"></div>
      <p class="muted" style="font-size:14px;margin-top:30px">Box 1 is new or missed, box 5 is well known. Saved in this browser only.</p>
    </aside>
  </div></section>`;
}
function drawCard() {
  const d = deck(); if (!d.length) return;
  const v = d[S.fc.i % d.length];
  const front = S.fc.dir === 'n2e' ? v.n : v.e, back = S.fc.dir === 'n2e' ? v.e : v.n;
  document.getElementById('card').innerHTML = `<span class="face">${esc(front)}</span>${S.fc.flip ? `<span class="back">${esc(back)}</span><span class="pt">${v.alt ? `also written ${esc(v.alt)} · ` : ''}${esc(v.pt)} · ${v.u ? `unit ${v.u}` : `word list: ${esc(v.list.toLowerCase())}`}</span>` : '<span class="hint">Tap to turn over</span>'}`;
  const counts = [0, 0, 0, 0, 0]; d.forEach(w => counts[boxes[w.n] || 0]++);
  const max = Math.max(...counts, 1);
  document.getElementById('fc-boxes').innerHTML = counts.map((c, i) => `<div style="height:${Math.max(4, 90 * c / max)}%" title="${c} words"><span>${i + 1}: ${c}</span></div>`).join('');
}

function viewAbout() {
  return `
  <section class="band uhead"><div class="wrap"><h1>About this course</h1><p class="en">What it is built from, and how to use it</p></div></section>
  <section class="band"><div class="wrap">
    <h2>Sources</h2>
    <div class="tbl"><table class="stack"><thead><tr><th>Source</th><th>Used for</th></tr></thead><tbody>${SOURCES.map(([s, w]) => `<tr><td>${esc(s)}</td><td>${esc(w)}</td></tr>`).join('')}</tbody></table></div>
    <h2 style="margin-top:28px">Good to know</h2>
    <p>Mbya is spoken and written a little differently from one tekoa to the next. This course follows the Aldeia Nhu Porã minidictionary where it can and keeps the spelling of the other books where it cannot. The Mbya teachers' own texts are credited to their authors and licences; check the rights with the authors and the UFSC, IFSC and UFF teams before making the course public.</p>
    <p>Some points are marked in the course as not confirmed by the Mbya sources (the pronoun peẽ, for one). Ask a Mbya speaker before you rely on them.</p>
  </div></section>`;
}

/* ---------- router ---------- */
function route() {
  const r = (location.hash || '#start').slice(1);
  const m = r.match(/^unit-(\d+)$/);
  const isStart = !m && !['sounds', 'phrases', 'cards', 'glossary', 'about'].includes(r);
  hero.hidden = !isStart;
  app.querySelectorAll('.view').forEach(e => e.remove());
  const v = document.createElement('div'); v.className = 'view';
  v.innerHTML = m ? viewUnit(+m[1]) : r === 'sounds' ? viewSounds() : r === 'phrases' ? viewPhrases()
    : r === 'cards' ? viewCards() : r === 'glossary' ? viewGlossary() : r === 'about' ? viewAbout() : viewStart();
  app.appendChild(v);
  setNav(isStart ? 'start' : r);
  if (r === 'glossary') fillGlossary();
  if (r === 'cards') drawCard();
  if (m) updateScore(UNITS[+m[1] - 1]);
  if (!S.keepScroll) window.scrollTo(0, 0);
  S.keepScroll = false;
}

/* ---------- exercises ---------- */
function judge(x, given) {
  if (x.t === 'mc') return given === x.a ? { ok: true, msg: 'Right!' } : { ok: false, msg: `Not quite. The answer is: ${x.o[x.a]}` };
  const accepted = x.t === 'type' ? x.a : [x.a];
  const g = clean(given);
  if (accepted.some(a => clean(a) === g)) return { ok: true, msg: 'Right!' };
  const near = accepted.find(a => fold(clean(a)) === fold(g));
  if (near) return { ok: true, msg: `Right, but check the accents: ${near}` };
  return { ok: false, msg: `Not quite. The answer is: ${accepted[0]}` };
}
function updateScore(u) {
  const el = document.getElementById('score'); if (!el) return;
  const done = u.ex.map((_, i) => S.done[`${u.id}-${i}`]).filter(Boolean);
  const right = done.filter(d => d.ok).length;
  if (done.length === u.ex.length) {
    const best = progress[u.id];
    if (!best || right > best.right) { progress[u.id] = { right, total: u.ex.length }; store.set('progress', progress); }
    el.innerHTML = `<b>${right}/${u.ex.length}</b><span>${right / u.ex.length >= .8 ? 'Well done. On to the next unit!' : 'Read the grammar notes again, then retry.'}</span><button class="btn small ghost" id="retry">Try again</button>`;
  } else el.innerHTML = done.length ? `<span class="muted">${done.length} of ${u.ex.length} answered · ${right} right</span>` : '';
}
function redrawEx(k) {
  const r = exRef(k);
  document.getElementById(`ex-${k}`).outerHTML = exHTML(r.u, r.x, r.i);
  if (!r.rd) updateScore(r.unit);
}

/* ---------- audio (synthetic, see tts-test/gen_kokoro_audio.py) ---------- */
const AUD = typeof AUDIO !== 'undefined' ? AUDIO : {};
/* source: config.js (local | remote), overridable with ?audio=local|remote|default (kept in localStorage) */
const audioSource = (() => {
  const cfg = window.AUDIO_CONFIG || {}, q = new URLSearchParams(location.search).get('audio');
  try {
    if (q === 'local' || q === 'remote') localStorage.setItem('mbya.audio', q);
    else if (q === 'default') localStorage.removeItem('mbya.audio');
    const saved = localStorage.getItem('mbya.audio'); if (saved) return { ...cfg, source: saved };
  } catch { /* storage blocked: config only */ }
  return cfg;
})();
const remoteBase = (audioSource.remoteBase || '').replace(/\/?$/, '/');
/* data-play keeps the manifest path (audio/<key>.mp3); this turns it into the URL to load */
const audioSrc = p => audioSource.source === 'remote' && remoteBase !== '/' ? remoteBase + p.replace(/^\/+/, '') : p;
const audioFor = (u, i) => AUD[`${u.id}-${i}`] || '';
const hasAudio = u => u.dialogue.lines.some((_, i) => audioFor(u, i));
const readingHasAudio = (u, j) => u.readings[j].lines.some((_, i) => AUD[`${u.id}r${j}-${i}`]);
const player = new Audio();
let queue = [];
function playQueue(btns) {
  const same = btns.length === 1 && btns[0].classList.contains('on');
  document.querySelectorAll('.play.on').forEach(b => b.classList.remove('on'));
  player.pause(); queue = same ? [] : btns; next();
}
function next() {
  document.querySelectorAll('.play.on').forEach(b => b.classList.remove('on'));
  const b = queue.shift(); if (!b || !b.isConnected) { queue = []; return; }
  b.classList.add('on');
  const local = b.dataset.play, src = audioSrc(local), stop = () => b.classList.remove('on');
  player.src = src;
  player.play().catch(err => {
    if (err.name === 'AbortError' || player.getAttribute('src') !== src) return stop(); // another play took over
    if (src === local) return stop();
    player.src = local; // remote file failed: try the local copy once
    player.play().catch(stop);
  });
}
player.addEventListener('ended', () => setTimeout(next, 450));

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button, a'); if (!t) return;
  const ds = t.dataset;
  if (ds.jump) { e.preventDefault(); document.getElementById(ds.jump)?.scrollIntoView(); return; }
  if (ds.cards) { S.fc.units = [+ds.cards]; S.fc.i = 0; S.fc.flip = false; return; }
  if (ds.play) { playQueue([t]); return; }
  if (t.id === 'play-all') { playQueue([...document.querySelectorAll('#dialogue .play')]); return; }
  if (ds.playall) { playQueue([...document.querySelectorAll(`#${ds.playall} .dlg .play`)]); return; }
  if (t.id === 'toggle-en') { S.hideEn = !S.hideEn; t.textContent = S.hideEn ? 'Show English' : 'Hide English'; t.setAttribute('aria-pressed', S.hideEn); document.querySelectorAll('.dlg').forEach(d => d.classList.toggle('hide-en', S.hideEn)); return; }
  if (t.id === 'retry') { const u = UNITS[+location.hash.slice(6) - 1]; u.ex.forEach((_, i) => { delete S.done[`${u.id}-${i}`]; delete S.ans[`${u.id}-${i}`]; }); S.keepScroll = true; route(); document.getElementById('practice').scrollIntoView(); return; }
  if (ds.k && ds.j !== undefined && !S.done[ds.k]) {
    const x = exRef(ds.k).x;
    S.done[ds.k] = { ...judge(x, +ds.j), pick: +ds.j }; redrawEx(ds.k); return;
  }
  if (ds.in !== undefined) { (S.ans[ds.k] ||= []).push(+ds.in); delete S.done[ds.k]; redrawEx(ds.k); return; }
  if (ds.out !== undefined) { S.ans[ds.k] = (S.ans[ds.k] || []).filter(j => j !== +ds.out); delete S.done[ds.k]; redrawEx(ds.k); return; }
  if (ds.reset) { S.ans[ds.reset] = []; delete S.done[ds.reset]; redrawEx(ds.reset); return; }
  if (ds.check) {
    const k = ds.check, x = exRef(k).x;
    let given = '';
    if (x.t === 'type') given = document.getElementById(`in-${k}`).value;
    else { const w = x.a.split(' '); given = (S.ans[k] || []).map(j => w[j]).join(' '); }
    if (!given.trim()) return;
    S.done[k] = judge(x, given); redrawEx(k);
    document.getElementById(`in-${k}`)?.focus();
    return;
  }
  if (t.id === 'card') { S.fc.flip = !S.fc.flip; drawCard(); return; }
  if (t.id === 'fc-good' || t.id === 'fc-again') {
    const d = deck(); const v = d[S.fc.i % d.length];
    boxes[v.n] = t.id === 'fc-good' ? Math.min(4, (boxes[v.n] || 0) + 1) : 0; store.set('boxes', boxes);
    S.fc.i = t.id === 'fc-good' ? S.fc.i : S.fc.i + 1; S.fc.flip = false; drawCard(); return;
  }
  if (ds.u) { const n = +ds.u; S.fc.units = S.fc.units.includes(n) ? S.fc.units.filter(x => x !== n) : [...S.fc.units, n]; t.setAttribute('aria-pressed', S.fc.units.includes(n)); S.fc.i = 0; S.fc.flip = false; drawCard(); return; }
  if (ds.dir) { S.fc.dir = ds.dir; document.querySelectorAll('[data-dir]').forEach(b => b.setAttribute('aria-pressed', b.dataset.dir === ds.dir)); S.fc.flip = false; drawCard(); return; }
});
document.addEventListener('input', e => {
  if (e.target.id === 'gl-q') fillGlossary();
  else if (e.target.dataset.k) { S.ans[e.target.dataset.k] = e.target.value; }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.dataset?.k && e.target.tagName === 'INPUT') document.querySelector(`[data-check="${e.target.dataset.k}"]`)?.click();
  if (location.hash === '#cards' && e.target.tagName !== 'INPUT') {
    if (e.key === ' ') { e.preventDefault(); S.fc.flip = !S.fc.flip; drawCard(); }
    if (e.key === 'ArrowRight') document.getElementById('fc-good')?.click();
    if (e.key === 'ArrowLeft') document.getElementById('fc-again')?.click();
  }
});
addEventListener('hashchange', route);
addEventListener('claude:export', e => e.detail.setRows('#gl', allVocab.map(v => ({ Mbya: v.n, 'Also written': v.alt, English: v.e, 'Português': v.pt, Unit: v.u ? String(v.u) : 'word list' }))));

const start = data => { if (data && data.ans) S = { ...S, ...data }; S.keepScroll = true; route(); };
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
