const WA = '919268489076';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const img = n => `img/${n}.jpg`;
const SVC = [
  { id: 'hard-binding', name: 'Hard binding', img: 'piled-books-shelf', short: 'Theses, dissertations and reports',
    lead: 'A firm, clean cover for the work you have spent months on. Bring a thesis, a report or a stack of pages and leave with a book that stands on a shelf.',
    inc: ['Theses, dissertations and project reports', 'Cloth or paper covers in a choice of colours', 'Title lettering on the cover and spine', 'Single copies or a batch for a whole class'],
    good: ['Tell us the page count and size, and we suggest the right binding.', 'Bring a printed copy, or send the file and we print it too.'] },
  { id: 'leather-binding', name: 'Leather binding', img: 'dark-leather-texture', short: 'Leather covers with foil lettering',
    lead: 'For books meant to last: a leather cover, a spine that opens flat and lettering pressed in foil. Good for family records, ledgers, albums and gifts.',
    inc: ['Leather covers in a range of finishes', 'Gold or silver foil lettering', 'Repair and re-binding of old books', 'Gift copies, ledgers and registers'],
    good: ['Leather finishes and foil colours can be seen in person at the shop.', 'An old book can be re-bound; bring it and we look at its condition first.'] },
  { id: 'booklet-printing', name: 'Booklet printing', img: 'printing-press-paper', short: 'Booklets and brochures',
    lead: 'Booklets, brochures and programmes, printed and folded or stapled. A clean job for events, classes, menus and small publications.',
    inc: ['Stapled and folded booklets', 'Brochures and programmes', 'Black and white or colour', 'Short runs, from a few copies upwards'],
    good: ['Send a PDF at the final page size for the best result.', 'We check the file for margins and page order before printing.'] },
  { id: 'other-print', name: 'Other print work', img: 'press-workshop-papers', short: 'Cards, letterheads and more',
    lead: 'The small jobs a business or a family needs again and again: cards, letterheads, invitations, bills and stationery.',
    inc: ['Visiting cards and letterheads', 'Invitations and certificates', 'Bill books and stationery', 'Anything else: ask, we will tell you honestly if we can do it'],
    good: ['Tell us the quantity and paper preference and we will confirm what is possible.'] }
];
const WORK = [
  { img: 'artisan-handcrafting', cat: 'Hard binding', t: 'Finishing a cover by hand' },
  { img: 'red-books-wooden-table', cat: 'Hard binding', t: 'A set of bound volumes' },
  { img: 'gold-floral-dark-leather', cat: 'Leather', t: 'Leather with gold tooling' },
  { img: 'vintage-leather-stack', cat: 'Leather', t: 'Leather-bound books' },
  { img: 'piled-books-shelf', cat: 'Hard binding', t: 'Finished books on a shelf' },
  { img: 'dark-leather-texture', cat: 'Leather', t: 'Leather cover, close up' },
  { img: 'printing-press-paper', cat: 'Print', t: 'The press at work' },
  { img: 'press-workshop-papers', cat: 'Print', t: 'Print and finishing' }
];
const NEEDS = ['Hard binding', 'Leather binding', 'Booklet printing', 'Other print work', 'Not sure yet'];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ARROW = '→';

function form(id, compact) {
  return `<form class="form ${compact ? '' : 'two'}" id="${id}" novalidate>
  <div class="fld"><label for="${id}-n">Your name</label><input id="${id}-n" autocomplete="name"><div class="em">Please tell us your name.</div></div>
  <div class="fld"><label for="${id}-p">Phone number</label><input id="${id}-p" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile number"><div class="em">Enter a 10-digit mobile number.</div></div>
  <div class="fld full"><label for="${id}-s">What do you need?</label><select id="${id}-s">${NEEDS.map(n => `<option>${n}</option>`).join('')}</select></div>
  ${compact ? '' : `<div class="fld full"><label for="${id}-d">Details (optional)</label><textarea id="${id}-d" placeholder="Page count, size, number of copies, when you need it"></textarea></div>`}
  <div class="full"><button class="btn primary lg" type="submit" style="width:100%">Prepare my WhatsApp message</button></div>
  <div class="ok full" aria-live="polite"><h3>Message ready.</h3><p class="lead">One more tap opens WhatsApp with your details filled in. We reply with a price and a date.</p><a class="btn primary lg" target="_blank" rel="noopener">Open WhatsApp ${ARROW}</a></div></form>`;
}
function wireForm(id) {
  const f = $('#' + id); if (!f) return;
  f.addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#' + id + '-n'), p = $('#' + id + '-p'), s = $('#' + id + '-s'), d = $('#' + id + '-d');
    const okN = n.value.trim().length > 1, okP = /^[6-9]\d{9}$/.test(p.value.replace(/[\s+-]|^91/g, ''));
    n.closest('.fld').classList.toggle('err', !okN); p.closest('.fld').classList.toggle('err', !okP);
    if (!okN || !okP) { (okN ? p : n).focus(); return; }
    const msg = `Hello, I am ${n.value.trim()}. I need: ${s.value}.${d && d.value.trim() ? ' ' + d.value.trim() : ''} My number: ${p.value.trim()}`;
    const ok = $('.ok', f); $('a', ok).href = wa(msg); ok.classList.add('on'); $('button[type=submit]', f).parentElement.style.display = 'none';
  });
  $$('input', f).forEach(i => i.addEventListener('input', () => i.closest('.fld').classList.remove('err')));
}
const tile = s => `<div class="tile" data-go="${s.id}" tabindex="0" role="link" aria-label="${s.name}: details"><div class="ph"><img src="${img(s.img)}" alt="${s.name} sample" loading="lazy"></div><h3>${s.name}</h3><p class="small">${s.short}</p><a class="wa" href="${wa('Hello, I need ' + s.name.toLowerCase() + '.')}" target="_blank" rel="noopener">Ask on WhatsApp ${ARROW}</a></div>`;
const cta = (t) => `<div class="cta"><div><h2 class="h2">${t}</h2><p style="color:var(--dim);margin-top:8px">Send us a message. We reply with a price and a date before we start.</p></div><div style="display:flex;gap:12px;flex:none"><a class="btn primary lg" href="${wa('Hello, I would like a quote.')}" target="_blank" rel="noopener">Get a quote on WhatsApp</a><a class="btn light lg" href="tel:+919268489076">Call +91 92684 89076</a></div></div>`;
const steps = `<div class="steps"><div class="step"><b>1</b><h3>Send your file</h3><p>On WhatsApp, or through the form. Or bring the pages to the shop.</p></div><div class="step"><b>2</b><h3>Choose cover and finish</h3><p>We show you the options and what each costs.</p></div><div class="step"><b>3</b><h3>Get price and date</h3><p>Confirmed before we start. No surprises later.</p></div></div>`;

const PAGES = {
  home: () => `<section class="hero"><div class="wrap"><span class="label">Book binding and printing · Delhi NCR</span>
    <h1 class="display">Hand-bound books, theses and print work.</h1>
    <div class="hero-row"><p class="lead">What do you need? Pick one and we start a WhatsApp message for you.</p>
    <div class="hero-act"><div class="row"><a class="btn primary lg" href="${wa('Hello, I would like a quote.')}" target="_blank" rel="noopener">Get a quote on WhatsApp</a><a class="btn outline lg" href="tel:+919268489076">Call +91 92684 89076</a></div><span class="small">Delhi NCR · Price and date confirmed before we start</span></div></div>
    </div><div class="strip tiles" data-strip="page" aria-label="Services">${SVC.map(tile).join('')}</div></section>
    <section class="s" style="padding-top:0"><div class="wrap"><div class="gal-h"><div><span class="label">Recent work</span><h2 class="h1" style="margin-top:8px">Made on our bench.</h2></div><div class="arrows"><button class="arr" data-dir="-1" aria-label="Scroll left">←</button><button class="arr" data-dir="1" aria-label="Scroll right">→</button></div></div></div>
    <div class="strip gal2" id="gal" data-strip="view" aria-label="Recent work">${WORK.map(w => `<div class="gi" tabindex="0" role="button" aria-label="${w.t}"><img src="${img(w.img)}" alt="${w.t}" loading="lazy"><span class="cap"><span>${w.cat} · ${w.t}</span></span></div>`).join('')}</div></section>
    <section class="s" style="padding-top:0"><div class="wrap"><div class="panel"><span class="label" style="color:var(--dim)">How it works</span><h2 class="h1" style="margin-top:8px">Three steps.</h2>${steps}</div></div></section>
    <section class="s" style="padding-top:0"><div class="wrap"><div class="split" style="align-items:start"><div><span class="label">Get a quote</span><h2 class="h1" style="margin:8px 0 16px">Tell us what you need.</h2><p class="lead">Two details are enough to start. We reply with a price and a date.</p></div><div class="card">${form('qh', true)}</div></div></div></section>`,
  services: () => `<section class="s s-tight"><div class="wrap"><span class="label">Services</span><h1 class="display" style="margin:12px 0 16px">What we make.</h1><p class="lead">Four kinds of work, done in one place. Pick the closest one; if yours is in between, just ask.</p>
    <div style="margin-top:48px">${SVC.map(s => `<div class="svc-row"><div class="svc-img"><img src="${img(s.img)}" alt="${s.name}" loading="lazy"></div><div><h2 class="h1">${s.name}</h2><p class="lead" style="margin-top:12px">${s.short}.</p><ul class="ticks">${s.inc.slice(0, 3).map(i => `<li>${i}</li>`).join('')}</ul><div style="display:flex;gap:24px;align-items:center;margin-top:32px"><a class="btn primary" href="#${s.id}">See details</a><a class="tlink" href="${wa('Hello, I need ' + s.name.toLowerCase() + '.')}" target="_blank" rel="noopener">Ask on WhatsApp ${ARROW}</a></div></div></div>`).join('')}</div></div></section>`,
  work: () => `<section class="s s-tight"><div class="wrap"><span class="label">Work</span><h1 class="display" style="margin:12px 0 16px">Recent work.</h1><p class="lead">A look at what leaves the bench. Tap a photo to see it larger.</p>
    <div class="pills" role="group" aria-label="Filter work">${['All', 'Hard binding', 'Leather', 'Print'].map((c, i) => `<button class="pill" data-f="${c}" aria-pressed="${i === 0}">${c}</button>`).join('')}</div>
    <div class="masonry" id="mas"></div></div></section>`,
  'how-it-works': () => `<section class="s s-tight"><div class="wrap"><span class="label">How it works</span><h1 class="display" style="margin:12px 0 16px">Simple, and in writing.</h1><p class="lead">From first message to finished book in three steps.</p>
    <div class="panel" style="margin-top:48px">${steps}</div>
    <div class="split" style="margin-top:96px;align-items:start"><div><h2 class="h1">Before you send your file</h2><p class="lead" style="margin-top:12px">A little preparation saves a day.</p></div><ul class="ticks" style="margin-top:0"><li>Send a PDF where possible. It prints the same everywhere.</li><li>Tell us the page size and the number of copies.</li><li>For binding, tell us the title you want on the cover and spine.</li><li>If you need it by a date, say so in your first message.</li></ul></div>
    <div style="margin-top:96px"><h2 class="h1" style="margin-bottom:32px">Questions people ask</h2>
    <details><summary>How much will it cost?</summary><p>It depends on the binding, the page count and the number of copies. Send us the details and we confirm the price in writing before we start. Rates to be added by the shop.</p></details>
    <details><summary>How long does it take?</summary><p>Turnaround depends on the job and how busy the bench is. We confirm a date with the price. Typical timings to be added by the shop.</p></details>
    <details><summary>Can you print and bind?</summary><p>Yes. Send the file and we print it, then bind it. Or bring a printed copy and we only bind.</p></details>
    <details><summary>Can an old book be repaired?</summary><p>Often, yes. Bring it to the shop and we tell you what can be saved before you decide.</p></details>
    <details><summary>Do you work with single copies?</summary><p>Yes. One thesis or a batch for a class, we handle both.</p></details></div>
    <div style="margin-top:96px">${cta('Ready when you are.')}</div></div></section>`,
  about: () => `<section class="s s-tight"><div class="wrap"><span class="label">About</span><h1 class="display" style="margin:12px 0 48px;max-width:900px">A bindery that still does it by hand.</h1>
    <div class="split"><img src="${img('vintage-leather-stack')}" alt="Leather-bound books stacked together"><div><h2 class="h1">Naseem Book Binding House</h2><p class="lead" style="margin-top:16px">We bind and print for students, offices and families across Delhi NCR. Books, theses and records come to us as loose pages and leave as something that lasts.</p><p style="margin-top:16px;color:var(--grey)">Story, year of founding and the people behind the bench to be added by the shop.</p></div></div>
    <div class="grid3" style="margin-top:96px">${[['Made to last', 'Good materials and careful stitching, so a book survives being used.'], ['Clear and honest', 'Price and date are confirmed in writing before we start.'], ['Easy to reach', 'Message on WhatsApp, call, or walk in. A real person answers.']].map(v => `<div class="card" style="padding:32px"><h3 class="h3" style="margin-bottom:8px">${v[0]}</h3><p style="color:var(--grey)">${v[1]}</p></div>`).join('')}</div>
    <div style="margin-top:96px">${cta('Have a book in mind?')}</div></div></section>`,
  contact: () => `<section class="s s-tight"><div class="wrap"><span class="label">Contact</span><h1 class="display" style="margin:12px 0 16px">Get a quote.</h1><p class="lead">Send the details and we reply with a price and a date. The fastest way is WhatsApp.</p>
    <div class="split" style="margin-top:48px;align-items:start"><div class="card"><h2 class="h3" style="margin-bottom:24px">Tell us what you need</h2>${form('qc', false)}</div>
    <div><div class="ci"><span class="label">WhatsApp</span><a class="h3" style="font-family:var(--serif)" href="${wa('Hello, I would like a quote.')}" target="_blank" rel="noopener">+91 92684 89076</a><span class="small">Fastest reply. Send your file here.</span></div>
    <div class="ci"><span class="label">Call</span><a class="h3" style="font-family:var(--serif)" href="tel:+919268489076">+91 92684 89076</a></div>
    <div class="ci"><span class="label">Visit</span><span>Address: to be confirmed</span><span class="small">Hours: to be confirmed</span></div>
    <div class="map" style="margin-top:16px">Map goes here once the address is confirmed.</div></div></div></div></section>`
};
SVC.forEach(s => PAGES[s.id] = () => `<section class="s s-tight"><div class="wrap"><div class="crumb"><a href="#services">Services</a> / ${s.name}</div>
  <div class="split"><div><h1 class="display">${s.name}</h1><p class="lead" style="margin-top:16px">${s.lead}</p><div style="display:flex;gap:12px;margin-top:32px"><a class="btn primary lg" href="${wa('Hello, I need ' + s.name.toLowerCase() + '.')}" target="_blank" rel="noopener">Ask on WhatsApp</a><a class="btn outline lg" href="#contact">Get a quote</a></div></div><img src="${img(s.img)}" alt="${s.name} sample"></div>
  <div class="split" style="margin-top:96px;align-items:start"><div><h2 class="h1">What we do</h2><ul class="ticks">${s.inc.map(i => `<li>${i}</li>`).join('')}</ul></div><div><h2 class="h1">Good to know</h2><ul class="ticks">${s.good.map(i => `<li>${i}</li>`).join('')}</ul><div class="note small">Prices and timings for ${s.name.toLowerCase()} to be confirmed by the shop. We always confirm both before starting.</div></div></div>
  <div style="margin-top:96px">${cta('Start with ' + s.name.toLowerCase() + '.')}</div>
  <h2 class="h2" style="margin:96px 0 32px">Other services</h2><div class="tiles" style="grid-template-columns:repeat(3,1fr)">${SVC.filter(o => o.id !== s.id).map(tile).join('')}</div></div></section>`);

const TITLES = { home: 'Home', services: 'Services', work: 'Work', 'how-it-works': 'How it works', about: 'About', contact: 'Contact' };
const main = $('#main'); let curWork = 'All', lbList = [], lbI = 0;
function route() {
  let r = location.hash.slice(1); if (!PAGES[r]) r = 'home';
  main.innerHTML = `<div class="page on">${PAGES[r]()}</div>`;
  const svc = SVC.find(s => s.id === r);
  document.title = (svc ? svc.name : TITLES[r]) + ' — Naseem Book Binding House';
  $$('[data-nav]').forEach(a => a.removeAttribute('aria-current')); const nv = $(`[data-nav="${svc ? 'services' : r}"]`); if (nv) nv.setAttribute('aria-current', 'page');
  window.scrollTo(0, 0); wireForm('qh'); wireForm('qc'); wireTiles(); wireGal(); wireStrips(); if (r === 'work') wireWork();
}
function wireTiles() {
  $$('.tile').forEach(t => { const go = () => location.hash = t.dataset.go; t.addEventListener('click', e => { if (!e.target.closest('a')) go(); }); t.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === t) go(); }); });
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
function wireStrips() {
  $$('[data-strip]').forEach(s => {
    const upd = () => { if (reduceMotion) return; const vh = innerHeight, max = s.scrollWidth - s.clientWidth; let p;
      if (s.dataset.strip === 'page') p = scrollY / (vh * 0.9); else { const r = s.getBoundingClientRect(); p = (vh * 0.95 - r.top) / (vh * 0.75); }
      s.scrollLeft = Math.min(1, Math.max(0, p)) * max; };
    addEventListener('scroll', upd, { passive: true }); upd();
  });
  $$('.arr').forEach(b => b.addEventListener('click', () => { const s = $('#gal'); s.scrollBy({ left: +b.dataset.dir * 440, behavior: 'smooth' }); }));
}
function wireGal() {
  const g = $('#gal'); if (!g) return;
  const items = $$('.gi', g);
  const sel = it => { items.forEach(x => x.classList.toggle('on', x === it)); g.classList.toggle('sel', !!it); };
  items.forEach(it => { it.addEventListener('mouseenter', () => sel(it)); it.addEventListener('focus', () => sel(it)); it.addEventListener('click', () => sel(it)); });
  g.addEventListener('mouseleave', () => { if (!g.contains(document.activeElement)) sel(null); });
}
function wireWork() {
  const m = $('#mas');
  const draw = () => { lbList = WORK.filter(w => curWork === 'All' || w.cat === curWork); m.innerHTML = lbList.map((w, i) => `<button class="mi" data-i="${i}" aria-label="Open ${w.t}"><img src="${img(w.img)}" alt="${w.t}" loading="lazy"><span>${w.cat}</span></button>`).join(''); };
  draw();
  $$('.pill').forEach(p => p.addEventListener('click', () => { curWork = p.dataset.f; $$('.pill').forEach(x => x.setAttribute('aria-pressed', x === p)); draw(); }));
  m.addEventListener('click', e => { const b = e.target.closest('.mi'); if (b) openLb(+b.dataset.i); });
}
const lb = $('#lb');
function openLb(i) { lbI = (i + lbList.length) % lbList.length; const w = lbList[lbI]; $('#lb-img').src = img(w.img); $('#lb-img').alt = w.t; $('#lb-t').textContent = w.cat + ' · ' + w.t; lb.classList.add('on'); $('.x', lb).focus(); }
const closeLb = () => lb.classList.remove('on');
$('.x', lb).onclick = closeLb; $('.pv', lb).onclick = () => openLb(lbI - 1); $('.nx', lb).onclick = () => openLb(lbI + 1);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') openLb(lbI - 1); if (e.key === 'ArrowRight') openLb(lbI + 1); });
addEventListener('scroll', () => $('#hdr').classList.toggle('scrolled', scrollY > 8), { passive: true });
$('#f-svc').innerHTML = SVC.map(s => `<li><a href="#${s.id}">${s.name}</a></li>`).join('');
addEventListener('hashchange', route); route();
