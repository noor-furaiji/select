// Turns a Korean auction file (Kolon/Autohub .xlsx or K Car .xls) into English catalog records.
(function () {
  const SUB = DICT.SUB.slice().sort((a, b) => b[0].length - a[0].length);
  const ORD = { 1: '1st', 2: '2nd', 3: '3rd' };
  const HANGUL = /[가-힣]/;
  const VAL = {
    gear: { '오토': 'Auto', '수동': 'Manual', '세미오토': 'Semi-auto', 'CVT': 'CVT' },
    color: { '흰색': 'White', '기타': 'Other', '검정': 'Black', '검정색': 'Black', '회색': 'Grey', '파랑': 'Blue', '파란색': 'Blue', '빨강': 'Red', '빨간색': 'Red', '은색': 'Silver', '진주': 'Pearl', '진주색': 'Pearl', '갈색': 'Brown', '녹색': 'Green', '노랑': 'Yellow', '노란색': 'Yellow', '주황': 'Orange', '주황색': 'Orange', '쥐색': 'Dark grey', '은회색': 'Silver grey', '청색': 'Blue', '남색': 'Navy', '베이지': 'Beige', '금색': 'Gold', '자주': 'Purple', '자주색': 'Purple', '하늘색': 'Sky blue', '와인색': 'Wine', '흰색투톤': 'White two-tone', '검정투톤': 'Black two-tone' },
    fuel: { '가솔린': 'Gasoline', '휘발유': 'Gasoline', '디젤': 'Diesel', '경유': 'Diesel', '하이브리드': 'Hybrid', '가솔린+전기': 'Hybrid', '디젤+전기': 'Hybrid', 'LPG+전기': 'Hybrid', 'LPG': 'LPG', '전기': 'Electric', '겸용': 'Bi-fuel', '가솔린+LPG': 'Bi-fuel', '수소': 'Hydrogen', 'CNG': 'CNG' },
    hist: { '자가용': 'Private', '자가': 'Private', '렌터카': 'Rental', '렌트': 'Rental', '영업용': 'Commercial', '영업': 'Commercial', '관용': 'Government', '법인': 'Corporate', '상품': '' },
    acc: { '골격판금': 'Frame repair', '무사고': 'No accident', '단순교환': 'Panel replaced', '단순판금': 'Panel repair', '사고': 'Accident' },
    loc: { '세종경매장': 'Sejong', '오산경매장': 'Osan', '안성경매장': 'Anseong', '세종': 'Sejong', '오산': 'Osan' }
  };
  const GERMAN = ['Mercedes-Benz', 'BMW', 'Audi', 'Volkswagen', 'Porsche'];
  // Inspection parts that count as frame (골격) work.
  const FRAME = ['프론트패널', '크로스멤버', '인사이드패널', '사이드멤버', '사이드맴버', '휠하우스', '필러', '대쉬', '플로어', '리어패널', '패키지트레이'];

  function custom() { try { return JSON.parse(localStorage.getItem('ac-dict') || '{}'); } catch (e) { return {}; } }
  function gen(_, n, rest) { n = +n; return ' (' + (ORD[n] || n + 'th') + ' Gen' + (rest || '') + ')'; }

  function token(t, extra, missing) {
    if (extra[t] !== undefined) return extra[t];
    if (DICT.WORD[t] !== undefined) return DICT.WORD[t];
    if (!HANGUL.test(t)) return t;
    let s = t;
    s = s.replace(/\((\d+)세대([^)]*)\)/g, gen).replace(/^(\d+)세대/, (_, n) => (ORD[n] || n + 'th') + ' Gen')
      .replace(/(\d+)인승/g, '$1-seater').replace(/(\d+(?:\.\d+)?)톤/g, '$1t').replace(/(\d+)년/g, "'$1");
    for (const [k, v] of SUB) s = s.split(k).join(v);
    for (const k in extra) if (k.length > 1) s = s.split(k).join(extra[k]); // your own saved words fill what is left
    s = s.replace(/([a-z])([A-Z0-9(])/g, '$1 $2').replace(/([A-Za-z])\(/g, '$1 (').replace('F/L', ' F/L');
    const left = s.match(/[가-힣]+/g);
    if (left) missing.add(t); // report the whole original word, so it can be translated as one
    return s.trim();
  }

  function translateName(name, missing) {
    const extra = custom();
    const parts = String(name || '').replace(/세부등급\s*없음/g, '').trim().split(/\s+/);
    const b0 = parts.shift() || '';
    const brand = extra[b0] || DICT.BRAND[b0] || token(b0, extra, missing);
    const model = parts.map(p => token(p, extra, missing)).join(' ').replace(/\s+/g, ' ').trim()
      .replace(/-{2,}/g, '-').replace('The New New', 'The New').replace('All New New', 'All New')
      .replace(/(\w)\((\d+(?:st|nd|rd|th) Gen)/g, '$1 ($2');
    return { brand, model };
  }

  const mv = (m, v) => { const x = clean(v); return x in m ? m[x] : x; };
  const clean = v => String(v ?? '').replace(/\s+/g, ' ').trim();
  const num = v => parseFloat(String(v ?? '').replace(/[^\d.]/g, '')) || 0;
  function ym(v) {
    if (v instanceof Date) return v.toISOString().slice(0, 7);
    if (typeof v === 'number' && v > 20000 && v < 80000) return new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 7);
    const s = String(v ?? '').replace(/\D/g, '');
    return s.length >= 6 ? s.slice(0, 4) + '-' + s.slice(4, 6) : '';
  }
  const parts = v => clean(v).split(',').map(x => x.trim()).filter(x => x && x !== '없음' && x !== '무사고');

  function group(brand) { return GERMAN.includes(brand) ? 0 : brand === 'Kia' ? 1 : brand === 'Hyundai' ? 2 : 3; }

  // Find the header row and column positions by name.
  function header(rows, must) {
    const h = rows.findIndex(r => r && must.every(m => r.some(c => clean(c).replace(/\s/g, '') === m)));
    if (h < 0) return null;
    const names = rows[h].map(c => clean(c).replace(/\s/g, ''));
    return { h, col: (...ks) => { for (const k of ks) { const i = names.indexOf(k.replace(/\s/g, '')); if (i >= 0) return i; } return -1; } };
  }

  const FORMATS = {
    kolon: {
      name: 'Kolon Auction',
      detect: rows => header(rows, ['차량명', '출품번호', '연식']),
      map(rows, H, missing) {
        const c = H.col, ix = {
          name: c('차량명'), lot: c('출품번호'), lane: c('경매레인', '레인'), year: c('연식', '년식'), reg: c('최초등록일'), km: c('주행거리'),
          gear: c('변속기', '미션'), color: c('색상'), fuel: c('연료'), hist: c('차량경력', '용도'), grade: c('평가등급', '등급'),
          acc: c("사고'A'상세", '사고상세', '사고유무'), price: c('시작가(만원)', '시작가'), soh: c('SOH')
        };
        const g = (r, k) => ix[k] >= 0 ? r[ix[k]] : '';
        const man = clean(H.headerRow[ix.price] || '').includes('만원');
        return rows.slice(H.h + 1).filter(r => r && clean(g(r, 'name'))).map(r => {
          const { brand, model } = translateName(g(r, 'name'), missing);
          const p = num(g(r, 'price'));
          return {
            lot: clean(g(r, 'lot')).replace(/\.0$/, ''), lane: clean(g(r, 'lane')).replace(/\s*레인/, ''), b: brand, m: model,
            y: parseInt(g(r, 'year')) || 0, reg: ym(g(r, 'reg')), km: num(g(r, 'km')),
            gear: mv(VAL.gear, g(r, 'gear')), fu: mv(VAL.fuel, g(r, 'fuel')),
            col: mv(VAL.color, g(r, 'color')), h: mv(VAL.hist, g(r, 'hist')),
            gr: clean(g(r, 'grade')), acc: mv(VAL.acc, g(r, 'acc')),
            krw: p > 0 ? Math.round(man || p < 100000 ? p * 10000 : p) : 0, soh: num(g(r, 'soh'))
          };
        });
      }
    },
    kcar: {
      name: 'K Car Auction',
      detect: rows => header(rows, ['차량명', '출품번호', '성능점수']) || header(rows, ['차량명', '출품번호', '사고이력(교환)']),
      map(rows, H, missing) {
        const c = H.col, ix = {
          lane: c('레인구분'), lot: c('출품번호'), loc: c('경매장'), name: c('차량명'), price: c('시작가'), reg: c('최초등록일'),
          km: c('주행거리'), gear: c('미션'), fuel: c('연료'), color: c('색상'), rep: c('사고이력(교환)'), weld: c('사고이력(판금)'),
          note: c('특이사항'), use: c('용도'), grade: c('성능점수')
        };
        const g = (r, k) => ix[k] >= 0 ? r[ix[k]] : '';
        return rows.slice(H.h + 1).filter(r => r && clean(g(r, 'name')) && /^\d+$/.test(clean(g(r, 'lot')))).map(r => {
          const { brand, model } = translateName(g(r, 'name'), missing);
          const rp = parts(g(r, 'rep')), wd = parts(g(r, 'weld')), note = clean(g(r, 'note'));
          const frame = [...rp, ...wd].some(p => FRAME.some(f => p.includes(f)));
          const acc = frame ? 'Frame repair' : rp.length ? 'Panel replaced' : wd.length ? 'Panel repair' : 'No accident';
          const flags = [note.includes('전손') && 'Total-loss history', note.includes('침수') && 'Flood history'].filter(Boolean);
          const reg = ym(g(r, 'reg')), p = num(g(r, 'price'));
          return {
            lot: clean(g(r, 'lot')), lane: clean(g(r, 'lane')), loc: mv(VAL.loc, g(r, 'loc')), b: brand, m: model,
            y: parseInt(reg) || 0, reg, km: num(g(r, 'km')),
            gear: mv(VAL.gear, g(r, 'gear')), fu: mv(VAL.fuel, g(r, 'fuel')),
            col: mv(VAL.color, g(r, 'color')), h: mv(VAL.hist, g(r, 'use')),
            gr: clean(g(r, 'grade')), acc, rp: rp.length, wd: wd.length, fl: flags,
            krw: p > 0 ? Math.round(p < 100000 ? p * 10000 : p) : 0, soh: 0
          };
        });
      },
      date: rows => { for (const r of rows.slice(0, 15)) for (const c of r || []) { const m = clean(c).match(/★\s*(20\d{6})\s*★/); if (m) return m[1].replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3'); } return ''; }
    }
  };

  // rows: array of arrays of cell values. Returns { source, name, date, cars, missing }.
  function parseRows(rows) {
    for (const id in FORMATS) {
      const F = FORMATS[id], H = F.detect(rows);
      if (!H) continue;
      H.headerRow = rows[H.h];
      const missing = new Set();
      const cars = F.map(rows, H, missing).map(c => ({ gi: group(c.b), ...c }));
      cars.sort((a, c) => a.gi - c.gi || (a.gi === 3 ? a.b.localeCompare(c.b) : 0) || GERMAN.indexOf(a.b) - GERMAN.indexOf(c.b) || a.m.localeCompare(c.m) || c.y - a.y);
      return { source: id, name: F.name, date: F.date ? F.date(rows) : '', cars, missing: [...missing].sort() };
    }
    throw new Error('This file format is not recognised (supported: Kolon/Autohub .xlsx, K Car .xls).');
  }

  // K Car ".xls" files are really HTML tables: read every <tr> as a row.
  function htmlRows(text) {
    const doc = new DOMParser().parseFromString(text, 'text/html');
    return [...doc.querySelectorAll('tr')].map(tr => [...tr.children].map(td => td.textContent.replace(/\s+/g, ' ').trim()));
  }

  window.AC = { parseRows, htmlRows, translateName, FORMATS, GROUPS: ['German', 'Kia', 'Hyundai', 'Other brands'] };
})();
