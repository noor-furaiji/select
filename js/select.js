// Buyer view for the hand-picked cars site (max 20 cars, photos + inspection report).
// Data: { title, eur, usd, phone, cars:[{ id, auc, date, lot, b, m, y, km, fu, gear, col, acc, gr, krw, note, ph:[paths], rp:[paths] }] }
window.renderSelect = function (S, root, opts) {
  root = root || document.getElementById('app'); opts = opts || {};
  const img = p => (opts.pending && opts.pending[p]) || p;  // admin preview shows not-yet-uploaded pictures
  const L = {
    en: {
      dir: 'ltr', locale: 'en-GB', other: 'العربية', title: 'Selected auction cars', cars: 'cars', sub: 'hand-picked from Korean auctions, with photos and inspection reports',
      hint: 'Prices are auction starting bids. Tap <b>Select</b> on the cars you like, then share your list on WhatsApp.',
      eur: '€ EUR', usd: '$ USD', photos: n => `Photos (${n})`, report: 'Inspection report', select: 'Select', selected: 'Selected ✓', tba: 'Price TBA', kmU: 'km',
      grade: 'Grade', nSel: 'selected', clr: 'Clear', wa: 'Share on WhatsApp', copy: 'Copy list', copied: 'Copied ✓', blocked: 'Copy blocked',
      msg: 'Hi, I am interested in these cars:', lotL: 'Lot', startL: 'start price', start: 'start', tomorrow: 'Tomorrow', today: 'Today', auction: 'Auction', all: 'All brands',
      sort: 'Sort: auction date', sortD: 'Auction date', allB: 'All', pa: 'Lowest price', pd: 'Highest price', yd: 'Newest', close: 'Close', none: 'No cars yet. Please check back soon.', of: 'of', v: {}
    },
    ar: {
      dir: 'rtl', locale: 'ar-u-nu-latn', other: 'English', title: 'سيارات مختارة من المزادات', cars: 'سيارة', sub: 'مختارة من المزادات الكورية مع الصور وتقارير الفحص',
      hint: 'الأسعار هي سعر الافتتاح في المزاد. اضغط <b>اختيار</b> على السيارات التي تعجبك، ثم شارك قائمتك عبر واتساب.',
      eur: '€ يورو', usd: '$ دولار', photos: n => `الصور (${n})`, report: 'تقرير الفحص', select: 'اختيار', selected: 'تم الاختيار ✓', tba: 'السعر لم يُحدد', kmU: 'كم',
      grade: 'تقييم', nSel: 'مختارة', clr: 'مسح', wa: 'مشاركة عبر واتساب', copy: 'نسخ القائمة', copied: 'تم النسخ ✓', blocked: 'النسخ غير متاح',
      msg: 'مرحباً، أنا مهتم بهذه السيارات:', lotL: 'رقم', startL: 'سعر البداية', start: 'سعر البداية', tomorrow: 'غداً', today: 'اليوم', auction: 'المزاد', all: 'كل الماركات',
      sort: 'الترتيب: تاريخ المزاد', sortD: 'تاريخ المزاد', allB: 'الكل', pa: 'الأقل سعراً', pd: 'الأعلى سعراً', yd: 'الأحدث', close: 'إغلاق', none: 'لا توجد سيارات بعد.', of: 'من',
      v: {
        Gasoline: 'بنزين', Diesel: 'ديزل', Hybrid: 'هايبرد', LPG: 'غاز LPG', Electric: 'كهربائي', Auto: 'أوتوماتيك', Manual: 'عادي',
        White: 'أبيض', Black: 'أسود', Grey: 'رمادي', Silver: 'فضي', Blue: 'أزرق', Red: 'أحمر', Pearl: 'لؤلؤي', Brown: 'بني', Green: 'أخضر', Other: 'أخرى',
        'No accident': 'بدون حوادث', 'Panel replaced': 'تبديل قطع خارجية', 'Panel repair': 'سمكرة خارجية', 'Frame repair': 'إصلاح في الهيكل',
        'Kolon Auction': 'مزاد كولون', 'K Car Auction': 'مزاد كي كار', 'HeyDealer': 'هاي ديلر', 'Lotte Auction': 'مزاد لوتي', 'Autobell': 'أوتوبيل', 'Glovis Auction': 'مزاد جلوفيس'
      }
    }
  };
  let lang = 'en'; try { lang = localStorage.getItem('ac-lang') || ((navigator.language || '').startsWith('ar') ? 'ar' : 'en'); } catch (e) { }
  if (!L[lang]) lang = 'en';
  const T = L[lang], tv = x => T.v[x] || x;
  root.setAttribute('dir', T.dir); root.setAttribute('lang', lang);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nf = n => Math.round(n).toLocaleString('en-US');
  const cars = (S.cars || []).slice(0, 20);
  let cur = S.eur ? 'EUR' : 'USD';
  try { cur = localStorage.getItem('ac-cur') || cur; } catch (e) { }
  if (!S[cur.toLowerCase()]) cur = S.eur ? 'EUR' : 'USD';
  const sym = () => cur === 'EUR' ? '€' : '$';
  const conv = k => { const r = S[cur.toLowerCase()]; return r ? k / r : 0; };
  const key = 'sel-picks';
  const sel = new Set(); try { JSON.parse(localStorage.getItem(key) || '[]').forEach(x => sel.add(x)); } catch (e) { }
  const save = () => { try { localStorage.setItem(key, JSON.stringify([...sel])); localStorage.setItem('ac-cur', cur); } catch (e) { } };
  const todayKST = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), tmrKST = new Date(Date.now() + 33 * 36e5).toISOString().slice(0, 10);
  const dlabel = d => d === todayKST ? T.today : d === tmrKST ? T.tomorrow : d ? new Date(d + 'T00:00:00').toLocaleDateString(T.locale, { weekday: 'short', day: 'numeric', month: 'short' }) : '';
  const rates = [S.eur ? `1 EUR = ${S.eur.toLocaleString('en-US', { minimumFractionDigits: 2 })} KRW` : '', S.usd ? `1 USD = ${S.usd.toLocaleString('en-US', { minimumFractionDigits: 2 })} KRW` : ''].filter(Boolean);
  let brand = '', sort = '';

  root.innerHTML = `
<header class="top"><div class="wrap">
  <div class="brandrow"><div class="brand" dir="ltr">AutoMatch <span>Korea</span></div><button class="langbtn" data-r="lang" type="button">${T.other}</button></div>
  <h1>${esc(lang === 'en' && S.title ? S.title : T.title)}</h1>
  <div class="meta"><span><b>${cars.length}</b> ${T.cars}</span>
    ${rates.map(r => `<span class="pill" dir="ltr">${esc(r)}</span>`).join('')}
    ${S.eur && S.usd ? `<span class="cur" role="group" aria-label="Currency"><button type="button" data-c="EUR">${T.eur}</button><button type="button" data-c="USD">${T.usd}</button></span>` : ''}
  </div>
</div></header>
<div class="wrap">
  ${cars.length > 1 ? `<div class="fbar"><div class="chips" data-r="brands" role="group" aria-label="Brand"></div>
  <div class="chips sorts" data-r="sorts" role="group" aria-label="Sort">${[['', T.sortD], ['pa', T.pa], ['pd', T.pd], ['yd', T.yd]].map(([k, l]) => `<button type="button" data-s="${k}" aria-pressed="${k === ''}">${l}</button>`).join('')}</div></div>` : ''}
  <div class="grid sgrid" data-r="grid"></div>
  <footer class="ft"><b>AutoMatch Korea</b> · automatchkorea.com</footer>
</div>
<div class="tray" data-r="tray"><p><b data-r="sn">0</b> ${T.nSel} · <span data-r="sl" dir="ltr"></span></p>
  <button data-r="clr" type="button">${T.clr}</button><button data-r="copy" type="button">${T.copy}</button>
  <a data-r="wa" href="#" target="_blank" rel="noopener">${T.wa}</a></div>
<div class="viewer" data-r="viewer" hidden role="dialog" aria-modal="true">
  <div class="vbar"><span data-r="vtitle"></span><span data-r="vcount" dir="ltr"></span><button type="button" data-r="vclose" aria-label="${T.close}">✕</button></div>
  <div class="vtrack" data-r="vtrack" dir="ltr"></div>
  <button type="button" class="vnav prev" data-r="vprev" aria-label="Previous">‹</button><button type="button" class="vnav next" data-r="vnext" aria-label="Next">›</button>
</div>`;

  const $ = n => root.querySelector(`[data-r="${n}"]`);
  const byId = new Map(cars.map(c => [c.id, c]));

  function card(c) {
    const on = sel.has(c.id), ph = c.ph || [], rp = c.rp || [];
    const spec = [c.y, tv(c.gear), c.km ? nf(c.km) + ' ' + T.kmU : '', tv(c.col), tv(c.fu)].filter(Boolean);
    return `<article class="car vcar${on ? ' sel' : ''}" data-id="${esc(c.id)}">
  <div class="cover">
    <button type="button" class="covbtn" data-act="ph" ${ph.length ? '' : 'disabled'} aria-label="${T.photos(ph.length)}">${ph.length ? `<img src="${esc(img(ph[0]))}" alt="${esc(c.b + ' ' + c.m)}" loading="lazy">` : '<span class="nophoto">No photo</span>'}</button>
    ${ph.length > 1 ? `<span class="badge">📷 ${ph.length}</span>` : ''}
    <button type="button" class="mark" data-act="sel" aria-pressed="${on}" aria-label="${on ? T.selected : T.select}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/></svg></button>
  </div>
  <div class="vhead"><span class="chip">${esc(tv(c.auc))}${c.date ? ' · ' + esc(dlabel(c.date)) : ''}</span>${c.lot ? `<span class="lotno" dir="ltr"><small>${T.lotL}</small> ${esc(c.lot)}</span>` : ''}</div>
  <h3 class="vtitle" dir="ltr">[${esc(c.b)}] ${esc(c.m)}</h3>
  <p class="vspec" dir="ltr">${spec.map(esc).join('<i>|</i>')}</p>
  <div class="tags">${c.gr ? `<span class="tag g">${T.grade} ${esc(c.gr)}</span>` : ''}${c.acc ? `<span class="tag${c.acc === 'No accident' ? ' ok' : ''}">${esc(tv(c.acc))}</span>` : ''}${rp.length ? `<button type="button" class="tag replink" data-act="rp">📋 ${T.report}</button>` : ''}</div>
  ${c.note ? `<p class="note" dir="auto">${esc(c.note)}</p>` : ''}
  <div class="vprice" dir="ltr">${c.krw ? `<b>${sym()}${nf(conv(c.krw))}</b><span>₩${nf(c.krw)} · ${T.startL}</span>` : `<span class="tba">${T.tba}</span>`}</div>
</article>`;
  }
  function list() {
    let l = cars.filter(c => !brand || c.b === brand);
    if (sort === 'pa') l = l.slice().sort((a, b) => (a.krw || 1e15) - (b.krw || 1e15)); else if (sort === 'pd') l = l.slice().sort((a, b) => b.krw - a.krw);
    else if (sort === 'yd') l = l.slice().sort((a, b) => b.y - a.y); else l = l.slice().sort((a, b) => (a.date || '9').localeCompare(b.date || '9'));
    return l;
  }
  function render() { const l = list(); $('grid').innerHTML = l.length ? l.map(card).join('') : `<p class="empty">${T.none}</p>`; }
  const sorted = () => [...sel].filter(id => byId.has(id)).sort((a, b) => (parseInt(byId.get(a).lot) || 0) - (parseInt(byId.get(b).lot) || 0));
  function msg() {
    return T.msg + '\n' + sorted().map(id => { const c = byId.get(id); return `${c.lot ? '#' + c.lot + ' – ' : ''}${[c.b, c.m, c.y || ''].filter(Boolean).join(' ')} (${c.auc}${c.date ? ' ' + c.date : ''})${c.krw ? ` – ${T.start} ${sym()}${nf(conv(c.krw))} (₩${nf(c.krw)})` : ''}`; }).join('\n');
  }
  function tray() {
    const ids = sorted();
    $('tray').classList.toggle('on', ids.length > 0); $('sn').textContent = ids.length;
    $('sl').textContent = ids.map(id => byId.get(id).lot ? '#' + byId.get(id).lot : byId.get(id).m).slice(0, 6).join(', ') + (ids.length > 6 ? ' …' : '');
    $('wa').href = `https://wa.me/${S.phone || ''}?text=${encodeURIComponent(msg())}`;
  }

  // ---- full-screen photo / report viewer ----
  let vlist = [], vi = 0, lastFocus = null;
  function vgo(i) { vi = Math.max(0, Math.min(vlist.length - 1, i)); $('vtrack').children[vi]?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' }); $('vcount').textContent = `${vi + 1} / ${vlist.length}`; }
  function vopen(c, kind) {
    vlist = (kind === 'rp' ? c.rp : c.ph) || []; if (!vlist.length) return;
    lastFocus = document.activeElement;
    $('vtitle').textContent = (kind === 'rp' ? T.report + ' · ' : '') + `${c.b} ${c.m}${c.lot ? ' #' + c.lot : ''}`;
    $('vtrack').innerHTML = vlist.map((p, i) => `<figure><a href="${esc(img(p))}" target="_blank" rel="noopener" title="Open full size to zoom"><img src="${esc(img(p))}" alt="${i + 1}" loading="${i < 2 ? 'eager' : 'lazy'}"></a></figure>`).join('');
    $('viewer').hidden = false; document.body.style.overflow = 'hidden'; vi = 0; $('vtrack').scrollLeft = 0; $('vcount').textContent = `1 / ${vlist.length}`; $('vclose').focus();
  }
  function vclose() { $('viewer').hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }
  $('vtrack').addEventListener('scroll', () => { const w = $('vtrack').clientWidth; if (w) { const i = Math.round($('vtrack').scrollLeft / w); if (i !== vi) { vi = i; $('vcount').textContent = `${vi + 1} / ${vlist.length}`; } } }, { passive: true });
  $('vclose').addEventListener('click', vclose);
  $('vprev').addEventListener('click', () => vgo(vi - 1)); $('vnext').addEventListener('click', () => vgo(vi + 1));
  if (window.__selKey) document.removeEventListener('keydown', window.__selKey);
  window.__selKey = e => { if ($('viewer').hidden) return; if (e.key === 'Escape') vclose(); if (e.key === 'ArrowRight') vgo(vi + 1); if (e.key === 'ArrowLeft') vgo(vi - 1); };
  document.addEventListener('keydown', window.__selKey);

  $('grid').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return; const a = b.closest('.car'), c = byId.get(a.dataset.id);
    if (b.dataset.act === 'sel') { sel.has(c.id) ? sel.delete(c.id) : sel.add(c.id); const on = sel.has(c.id); a.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? T.selected : T.select); save(); tray(); }
    else vopen(c, b.dataset.act);
  });
  $('lang').addEventListener('click', () => { try { localStorage.setItem('ac-lang', lang === 'en' ? 'ar' : 'en'); } catch (e) { } window.renderSelect(S, root, opts); });
  root.querySelectorAll('.cur button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.c === cur); b.addEventListener('click', () => { cur = b.dataset.c; save(); root.querySelectorAll('.cur button').forEach(x => x.setAttribute('aria-pressed', x.dataset.c === cur)); render(); tray(); }); });
  function brands() {
    if (!$('brands')) return;
    const cnt = {}; cars.forEach(c => cnt[c.b] = (cnt[c.b] || 0) + 1);
    $('brands').innerHTML = [['', T.allB, cars.length], ...Object.keys(cnt).sort().map(b => [b, b, cnt[b]])].map(([k, l, n]) => `<button type="button" data-b="${esc(k)}" aria-pressed="${k === brand}">${esc(l)} <small>${n}</small></button>`).join('');
  }
  if ($('brands')) {
    $('brands').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; brand = b.dataset.b; brands(); render(); });
    $('sorts').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; sort = b.dataset.s; $('sorts').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); render(); });
    brands();
  }
  $('clr').addEventListener('click', () => { sel.clear(); save(); tray(); render(); });
  $('copy').addEventListener('click', async () => { const b = $('copy'); try { await navigator.clipboard.writeText(msg()); b.textContent = T.copied; } catch (e) { b.textContent = T.blocked; } setTimeout(() => b.textContent = T.copy, 1800); });
  render(); tray();
};
