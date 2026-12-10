// Builder for the hand-picked cars site (open with #admin). Max 20 cars, photos + inspection report pictures.
window.startAdmin = function (published) {
  const box = document.getElementById('adm'), app = document.getElementById('app');
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MAX = 20;
  const host = location.hostname.endsWith('github.io') ? location.hostname.split('.')[0] : 'noor-furaiji';
  const repo = location.hostname.endsWith('github.io') ? (location.pathname.split('/')[1] || 'select') : 'select';
  const API = `https://api.github.com/repos/${host}/${repo}/contents/`;
  const tmrKST = () => new Date(Date.now() + 33 * 36e5).toISOString().slice(0, 10);
  const AUCS = ['Kolon Auction', 'K Car Auction', 'HeyDealer', 'Lotte Auction', 'Autobell', 'Glovis Auction', 'Other'];
  const FUEL = ['Gasoline', 'Diesel', 'Hybrid', 'LPG', 'Electric'], GEAR = ['Auto', 'Manual'];
  const COL = ['White', 'Black', 'Grey', 'Silver', 'Blue', 'Red', 'Pearl', 'Brown', 'Green', 'Other'];
  const ACC = ['No accident', 'Panel replaced', 'Panel repair', 'Frame repair'];

  let site = JSON.parse(JSON.stringify(published || {})); site.cars = (site.cars || []).slice(0, MAX);
  const pending = {};          // path -> dataURL, pictures not uploaded yet
  const origPaths = new Set(site.cars.flatMap(c => [...(c.ph || []), ...(c.rp || [])]));
  let editing = null, draft = null;
  const S = (() => { try { return JSON.parse(localStorage.getItem('ac-set') || '{}'); } catch (e) { return {}; } })();
  const goodTok = v => /^(github_pat_|ghp_)/.test(v);

  box.innerHTML = `
<header class="top"><div class="wrap">
  <div class="brandrow"><div class="brand">AutoMatch <span>Korea</span> · Admin</div><a class="langbtn" href="#" style="display:inline-flex;align-items:center;text-decoration:none">Buyer view</a></div>
  <h1>Selected cars builder</h1>
  <p class="hint">Up to ${MAX} cars, each with photos and inspection report pictures. Add or edit cars, then click Publish.</p>
</div></header>
<div class="wrap">
  <section class="panel">
    <h2>1 · Rates and title</h2>
    <div class="fields">
      <label>1 EUR = ? KRW<input id="eur" type="number" step="0.01" min="0"></label>
      <label>1 USD = ? KRW<input id="usd" type="number" step="0.01" min="0"></label>
      <label>WhatsApp number (optional)<input id="phone" type="tel" placeholder="Leave empty: buyer chooses who to send to"></label>
      <label class="wide">Page title (optional)<input id="title" type="text" placeholder="Selected auction cars"></label>
    </div>
  </section>
  <section class="panel">
    <h2>2 · Cars <span id="cnt" class="msg"></span></h2>
    <div class="clist" id="clist"></div>
    <div id="formbox"></div>
    <div class="btns"><button class="btn main" id="add" type="button">+ Add car</button></div>
  </section>
  <section class="panel">
    <h2>3 · Publish to buyers</h2>
    <div class="btns"><button class="btn acc" id="pub" type="button">Publish to website</button></div>
    <p class="msg" id="pmsg"></p>
    <details><summary class="msg" style="cursor:pointer">GitHub key (same token as the auction catalog)</summary>
      <div class="fields" style="margin-top:10px"><label>GitHub token<input id="tok" type="text" name="ghkey-noautofill" autocomplete="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore placeholder="Paste github_pat_… here" style="-webkit-text-security:disc"></label></div>
      <p class="msg">The token needs access to the <b>${esc(repo)}</b> repo: GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → your token → Edit → Repository access → add ${esc(repo)} → Update.</p>
    </details>
  </section>
  <h2 style="margin:26px 0 0;color:var(--navy);font-size:18px">Preview: what buyers see</h2>
</div>`;

  $('eur').value = site.eur || S.eur || ''; $('usd').value = site.usd || S.usd || ''; $('phone').value = site.phone || ''; $('title').value = site.title || '';
  try { const t = localStorage.getItem('ac-tok') || ''; if (goodTok(t)) $('tok').value = t; } catch (e) { }
  ['eur', 'usd', 'phone', 'title'].forEach(id => $(id).addEventListener('input', () => { readSettings(); preview(); }));
  $('tok').addEventListener('change', () => { const v = $('tok').value.replace(/\s+/g, ''); if (goodTok(v)) try { localStorage.setItem('ac-tok', v); } catch (e) { } });
  function readSettings() { site.eur = +$('eur').value || 0; site.usd = +$('usd').value || 0; site.phone = $('phone').value.replace(/\D/g, ''); site.title = $('title').value.trim(); }
  readSettings();

  function preview() { renderSelect(site, app, { pending }); }
  function list() {
    $('cnt').textContent = `(${site.cars.length} / ${MAX})`;
    $('add').disabled = site.cars.length >= MAX || !!draft;
    $('clist').innerHTML = site.cars.map((c, i) => `<div class="crow">${c.ph && c.ph[0] ? `<img src="${esc(pending[c.ph[0]] || c.ph[0])}" alt="">` : '<span class="nothumb"></span>'}
      <div><b>${esc(c.b)} ${esc(c.m)}</b><small>${esc(c.auc)} ${esc(c.date || '')}${c.lot ? ' · #' + esc(c.lot) : ''} · ${(c.ph || []).length} photos · ${(c.rp || []).length} report pages</small></div>
      <div class="btns"><button class="btn" data-up="${i}" type="button" ${i ? '' : 'disabled'}>↑</button><button class="btn" data-ed="${i}" type="button">Edit</button><button class="btn" data-del="${i}" type="button">Delete</button></div></div>`).join('') || '<p class="msg">No cars yet. Click “+ Add car”.</p>';
    $('clist').querySelectorAll('[data-ed]').forEach(b => b.onclick = () => openForm(+b.dataset.ed));
    $('clist').querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const c = site.cars[+b.dataset.del]; if (window.confirm(`Delete ${c.b} ${c.m}?`)) { site.cars.splice(+b.dataset.del, 1); list(); preview(); } });
    $('clist').querySelectorAll('[data-up]').forEach(b => b.onclick = () => { const i = +b.dataset.up; [site.cars[i - 1], site.cars[i]] = [site.cars[i], site.cars[i - 1]]; list(); preview(); });
  }
  const opt = (arr, v) => arr.map(x => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('');

  function openForm(i) {
    editing = i; draft = i == null ? { id: 'c' + Date.now().toString(36), auc: 'Kolon Auction', date: tmrKST(), ph: [], rp: [] } : JSON.parse(JSON.stringify(site.cars[i]));
    const d = draft;
    $('formbox').innerHTML = `<div class="form">
  <h2>${i == null ? 'Add a car' : 'Edit car'}</h2>
  <div class="fields">
    <label>Auction<select id="f_auc">${opt(AUCS, d.auc)}</select></label>
    <label>Auction date<input id="f_date" type="date" value="${esc(d.date || '')}"></label>
    <label>Lot no.<input id="f_lot" value="${esc(d.lot || '')}" inputmode="numeric"></label>
    <label class="wide">Korean car name (optional: paste it, then click Translate)<span style="display:flex;gap:8px"><input id="f_ko" style="flex:1" placeholder="예: 기아 더 뉴 쏘렌토 2.2 디젤 프레스티지"><button class="btn" id="f_tr" type="button">Translate</button></span></label>
    <label>Brand<input id="f_b" value="${esc(d.b || '')}" placeholder="Kia"></label>
    <label class="wide">Model<input id="f_m" value="${esc(d.m || '')}" placeholder="The New Sorento 2.2 Diesel Prestige"></label>
    <label>Year<input id="f_y" type="number" value="${esc(d.y || '')}"></label>
    <label>Mileage (km)<input id="f_km" type="number" value="${esc(d.km || '')}"></label>
    <label>Fuel<select id="f_fu"><option value=""></option>${opt(FUEL, d.fu)}</select></label>
    <label>Gearbox<select id="f_gear"><option value=""></option>${opt(GEAR, d.gear)}</select></label>
    <label>Color<select id="f_col"><option value=""></option>${opt(COL, d.col)}</select></label>
    <label>Accident<select id="f_acc"><option value=""></option>${opt(ACC, d.acc)}</select></label>
    <label>Grade<input id="f_gr" value="${esc(d.gr || '')}" placeholder="A2"></label>
    <label>Start price (KRW)<input id="f_krw" type="number" value="${esc(d.krw || '')}" placeholder="12500000"></label>
    <label class="wide">Note for buyers (optional)<textarea id="f_note" placeholder="e.g. One owner, new tyres">${esc(d.note || '')}</textarea></label>
  </div>
  <label class="drop"><input id="f_ph" type="file" accept="image/*" multiple hidden><b>Add photos</b> (first photo is the cover)</label>
  <div class="thumbs" id="t_ph"></div>
  <label class="drop"><input id="f_rp" type="file" accept="image/*" multiple hidden><b>Add inspection report pictures</b> (in page order)</label>
  <div class="thumbs rp" id="t_rp"></div>
  <p class="msg" id="f_msg"></p>
  <div class="btns"><button class="btn acc" id="f_save" type="button">Save car</button><button class="btn" id="f_cancel" type="button">Cancel</button></div>
</div>`;
    thumbs(); list();
    $('f_tr').onclick = () => { if (!window.AC) return; const m = new Set(); const r = AC.translateName($('f_ko').value, m); $('f_b').value = r.brand; $('f_m').value = r.model; $('f_msg').textContent = m.size ? 'Some words stayed Korean: ' + [...m].join(', ') + '. Please fix them in Model.' : ''; };
    $('f_ph').onchange = e => addPics(e.target.files, 'ph'); $('f_rp').onchange = e => addPics(e.target.files, 'rp');
    $('f_cancel').onclick = () => { draft = null; $('formbox').innerHTML = ''; list(); };
    $('f_save').onclick = () => {
      const g = id => $(id).value.trim();
      Object.assign(draft, { auc: g('f_auc'), date: g('f_date'), lot: g('f_lot').replace(/\D/g, ''), b: g('f_b'), m: g('f_m'), y: +g('f_y') || 0, km: +g('f_km') || 0, fu: g('f_fu'), gear: g('f_gear'), col: g('f_col'), acc: g('f_acc'), gr: g('f_gr').toUpperCase(), krw: +g('f_krw') || 0, note: g('f_note') });
      if (!draft.b || !draft.m) { $('f_msg').textContent = 'Brand and model are needed.'; return; }
      if (editing == null) site.cars.push(draft); else site.cars[editing] = draft;
      draft = null; $('formbox').innerHTML = ''; list(); preview();
      $('pmsg').className = 'msg'; $('pmsg').textContent = 'Not published yet. Click “Publish to website” when you are done.';
    };
    $('formbox').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function thumbs() {
    for (const k of ['ph', 'rp']) {
      const arr = draft[k];
      $('t_' + k).innerHTML = arr.map((p, i) => `<figure><img src="${esc(pending[p] || p)}" alt=""><button class="x" data-k="${k}" data-x="${i}" type="button" aria-label="Remove">✕</button>${i ? `<button class="l" data-k="${k}" data-l="${i}" type="button" aria-label="Move left">‹</button>` : ''}${i < arr.length - 1 ? `<button class="r" data-k="${k}" data-r="${i}" type="button" aria-label="Move right">›</button>` : ''}</figure>`).join('');
      $('t_' + k).querySelectorAll('button').forEach(b => b.onclick = () => {
        const a = draft[b.dataset.k];
        if (b.dataset.x != null) a.splice(+b.dataset.x, 1);
        else { const i = +(b.dataset.l ?? b.dataset.r), j = b.dataset.l != null ? i - 1 : i + 1; [a[i], a[j]] = [a[j], a[i]]; }
        thumbs();
      });
    }
  }
  // Shrink each picture to max 1600px JPEG so pages load fast on phones.
  function shrink(file) {
    return new Promise((ok, no) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => { const k = Math.min(1, 1600 / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', 0.82)); };
      im.onerror = () => { URL.revokeObjectURL(url); no(new Error('Could not read ' + file.name)); };
      im.src = url;
    });
  }
  async function addPics(files, k) {
    $('f_msg').textContent = 'Preparing pictures…';
    for (const f of files) {
      try { const data = await shrink(f); const path = `${k === 'ph' ? 'photos' : 'reports'}/${draft.id}/${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}.jpg`; pending[path] = data; draft[k].push(path); }
      catch (e) { $('f_msg').textContent = e.message; }
    }
    $('f_msg').textContent = ''; thumbs();
  }

  // ---- Publish: upload new pictures, delete removed ones, then cars.json ----
  const b64 = str => { const b = new TextEncoder().encode(str); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); };
  $('pub').onclick = async () => {
    const m = $('pmsg');
    if (draft) { m.className = 'msg err'; m.textContent = '✗ Save or cancel the car you are editing first.'; return; }
    let tok = $('tok').value.replace(/\s+/g, ''); if (!goodTok(tok)) { try { tok = localStorage.getItem('ac-tok') || ''; } catch (e) { } }
    if (!goodTok(tok)) { m.className = 'msg err'; m.textContent = '✗ Add your GitHub token first (open “GitHub key” below).'; $('tok').closest('details').open = true; return; }
    if (!site.eur && !site.usd) { m.className = 'msg err'; m.textContent = '✗ Add at least one exchange rate in section 1.'; return; }
    const h = { Authorization: 'Bearer ' + tok, Accept: 'application/vnd.github+json' };
    $('pub').disabled = true; m.className = 'msg';
    const fail = (r, what) => { if (r.status === 401) throw new Error('GitHub says the token is not valid (401). Paste a fresh token.'); if (r.status === 403 || r.status === 404) throw new Error(`The token can't write to “${repo}” (${r.status}). Edit the token on GitHub → Repository access → add ${repo} → Update.`); throw new Error(`GitHub error ${r.status} while ${what}.`); };
    try {
      readSettings();
      const used = new Set(site.cars.flatMap(c => [...(c.ph || []), ...(c.rp || [])]));
      const ups = [...used].filter(p => pending[p]);
      let n = 0;
      for (const p of ups) {
        m.textContent = `Uploading pictures ${++n} / ${ups.length}…`;
        const r = await fetch(API + p, { method: 'PUT', headers: h, body: JSON.stringify({ message: 'Add picture', content: pending[p].split(',')[1], branch: 'main' }) });
        if (!r.ok && r.status !== 422) fail(r, 'uploading pictures');
        delete pending[p]; origPaths.add(p);
      }
      const gone = [...origPaths].filter(p => !used.has(p));
      n = 0;
      for (const p of gone) {
        m.textContent = `Removing old pictures ${++n} / ${gone.length}…`;
        const g = await fetch(API + p + '?ref=main', { headers: h, cache: 'no-store' });
        if (g.ok) { const sha = (await g.json()).sha; const r = await fetch(API + p, { method: 'DELETE', headers: h, body: JSON.stringify({ message: 'Remove picture', sha, branch: 'main' }) }); if (!r.ok && r.status !== 404) fail(r, 'removing pictures'); }
        origPaths.delete(p);
      }
      m.textContent = 'Saving the car list…';
      let sha; const g = await fetch(API + 'cars.json?ref=main', { headers: h, cache: 'no-store' });
      if (g.ok) sha = (await g.json()).sha; else if (g.status !== 404) fail(g, 'reading the car list');
      const r = await fetch(API + 'cars.json', { method: 'PUT', headers: h, body: JSON.stringify({ message: `Update selected cars (${site.cars.length})`, content: b64(JSON.stringify(site)), sha, branch: 'main' }) });
      if (!r.ok) fail(r, 'saving the car list');
      try { localStorage.setItem('ac-tok', tok); } catch (e) { }
      m.textContent = `✓ Published ${site.cars.length} cars. Buyers see it at ${location.origin + location.pathname} in about 1 minute.`;
    } catch (e) { m.className = 'msg err'; m.textContent = '✗ ' + e.message + ' Nothing is lost: fix it and click Publish again.'; }
    $('pub').disabled = false;
  };
  $('add').onclick = () => openForm(null);
  list(); preview();
};
