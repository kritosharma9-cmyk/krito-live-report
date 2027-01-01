(function installKritoLiveMultiOptionExportCenterV16170() {
  if (window._kritoLiveExportCenterV16170Installed) return;
  window._kritoLiveExportCenterV16170Installed = true;

  var FB_PROJECT = 'krito-8feb5';
  var FB_KEY     = 'AIzaSyA6mTlRGDuCcAYhxe10XzfXhv3JzETAxSw';
  var FS_COL     = 'krito_ba_sales';
  var FS_DOC     = 'CFG_EXPORT_PASS_V16170';
  var LS_EMAIL   = 'krito_gate_admin_email_v16158';
  var AUTH_STATE = { unlocked: false, isAdmin: false, email: '', idToken: '' };
  var ORIG_CSV   = (typeof window.downloadLiveCsv === 'function') ? window.downloadLiveCsv : null;

  function escH(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function numV(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function growthStr(c, l) {
    c = numV(c); l = numV(l);
    if (l === 0) return c > 0 ? '+100%' : '0%';
    var p = ((c - l) / Math.abs(l)) * 100;
    return (p >= 0 ? '+' : '') + p.toFixed(1) + '%';
  }

  function sha256Fallback(str) {
    function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
    var mp = Math.pow, mw = mp(2, 32), i, j, res = '', w = [], abl = str.length * 8, h = [], k = [], pc = 0, ic = {};
    for (var c = 2; pc < 64; c++) if (!ic[c]) { for (i = 0; i < 313; i += c) ic[i] = c; h[pc] = (mp(c, 0.5) * mw) | 0; k[pc++] = (mp(c, 1 / 3) * mw) | 0; }
    str += '\x80'; while (str.length % 64 - 56) str += '\x00';
    for (i = 0; i < str.length; i++) { j = str.charCodeAt(i); if (j >> 8) return ''; w[i >> 2] |= j << ((3 - i) % 4) * 8; }
    w[w.length] = (abl / mw) | 0; w[w.length] = abl | 0;
    for (j = 0; j < w.length;) {
      var ww = w.slice(j, j += 16), oh = h.slice(0);
      for (i = 0; i < 64; i++) {
        var w15 = ww[i - 15], w2 = ww[i - 2], a = h[0], e = h[4];
        var t1 = h[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & h[5]) ^ ((~e) & h[6])) + k[i] +
          (ww[i] = (i < 16) ? ww[i] : (ww[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + ww[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
        var t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
        h = [(t1 + t2) | 0].concat(h); h[4] = (h[4] + t1) | 0;
      }
      for (i = 0; i < 8; i++) h[i] = (h[i] + oh[i]) | 0;
    }
    for (i = 0; i < 8; i++) for (j = 3; j + 1; j--) { var b = (h[i] >> (j * 8)) & 255; res += (b < 16 ? '0' : '') + b.toString(16); }
    return res;
  }

  async function hashPwd(pwd, salt) {
    var s = 'KRITO_EXP_V16170::' + String(salt || 'krito-8feb5') + '::' + String(pwd || '');
    try {
      if (window.crypto && window.crypto.subtle) {
        var buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
        return Array.from(new Uint8Array(buf)).map(function(b) { return b.toString(16).padStart(2, '0'); }).join('');
      }
    } catch (e) {}
    return sha256Fallback(unescape(encodeURIComponent(s)));
  }

  function fsUrl() {
    return 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT + '/databases/(default)/documents/' + FS_COL + '/' + encodeURIComponent(FS_DOC) + '?key=' + encodeURIComponent(FB_KEY);
  }
  async function fetchServerCfg() {
    try {
      var r = await fetch(fsUrl() + '&_t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return { enabled: false, hash: '', salt: 'krito-8feb5', adminOnly: false, updatedAt: '' };
      var j = await r.json(), f = (j && j.fields) || {};
      return {
        enabled: !!(f.enabled && f.enabled.booleanValue),
        hash: (f.passHash && f.passHash.stringValue) || '',
        salt: (f.salt && f.salt.stringValue) || 'krito-8feb5',
        adminOnly: !!(f.adminOnly && f.adminOnly.booleanValue),
        updatedAt: (f.updatedAt && f.updatedAt.stringValue) || ''
      };
    } catch (e) { return { enabled: false, hash: '', salt: 'krito-8feb5', adminOnly: false, updatedAt: '' }; }
  }
  async function saveServerCfg(cfg) {
    var hdrs = { 'Content-Type': 'application/json' };
    if (AUTH_STATE.idToken) hdrs['Authorization'] = 'Bearer ' + AUTH_STATE.idToken;
    var r = await fetch(fsUrl(), {
      method: 'PATCH', headers: hdrs,
      body: JSON.stringify({ fields: {
        enabled: { booleanValue: !!cfg.enabled },
        passHash: { stringValue: String(cfg.hash || '') },
        salt: { stringValue: String(cfg.salt || 'krito-8feb5') },
        adminOnly: { booleanValue: !!cfg.adminOnly },
        updatedBy: { stringValue: String(AUTH_STATE.email || 'admin') },
        updatedAt: { stringValue: new Date().toISOString() }
      }})
    });
    if (!r.ok) throw new Error('Firestore save failed (HTTP ' + r.status + ')');
    return true;
  }
  async function verifyFirebaseAdmin(email, password) {
    var r = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + encodeURIComponent(FB_KEY), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: password, returnSecureToken: true })
    });
    var j = await r.json().catch(function() { return {}; });
    if (!r.ok || !j.idToken) {
      var m = (j && j.error && j.error.message) || 'Invalid credentials';
      if (/INVALID_LOGIN|INVALID_PASSWORD|EMAIL_NOT_FOUND/.test(m)) m = 'Galat Email ya Password (Firebase Server rejected).';
      else if (/TOO_MANY_ATTEMPTS/.test(m)) m = 'Bahut zyada galat attempts. Thodi der baad try karein.';
      throw new Error(m);
    }
    try { localStorage.setItem(LS_EMAIL, email); } catch (e) {}
    return { email: j.email || email, idToken: j.idToken };
  }

  var _xlsxP = null, _zipP = null;
  function loadScriptOnce(src, checkFn) {
    if (checkFn()) return Promise.resolve(checkFn());
    return new Promise(function(res, rej) {
      var s = document.createElement('script'); s.src = src; s.async = true;
      s.onload = function() { checkFn() ? res(checkFn()) : rej(new Error('Library init failed')); };
      s.onerror = function() { rej(new Error('CDN load failed: ' + src)); };
      document.head.appendChild(s);
    });
  }
  function ensureXlsx() {
    if (!_xlsxP) _xlsxP = loadScriptOnce('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js', function() { return window.XLSX; }).catch(function(e) { _xlsxP = null; throw e; });
    return _xlsxP;
  }
  function ensureZip() {
    if (!_zipP) _zipP = loadScriptOnce('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js', function() { return window.JSZip; }).catch(function(e) { _zipP = null; throw e; });
    return _zipP;
  }

  function ensureCss() {
    if (document.getElementById('kritoExportCenterCssV16197')) return;
    var oldSt = document.getElementById('kritoExportCenterCssV16170');
    if (oldSt) oldSt.remove();
    var st = document.createElement('style'); st.id = 'kritoExportCenterCssV16197';
    st.textContent =
      '.kec170-bg{position:fixed;inset:0;z-index:2147482000;background:rgba(2,6,23,.82);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:8px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
      '.kec170-card{background:#fff;color:#0f172a;border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.45);width:100%;max-width:460px;overflow:hidden;border:1px solid #cbd5e1}' +
      '.kec170-card.wide{width:98.5vw;max-width:none;height:96.5vh;max-height:96.5vh;border-radius:12px;display:flex;flex-direction:column}' +
      '.kec170-hd{background:linear-gradient(135deg,#0f172a 0%,#1e293b 55%,#312e81 100%);color:#fff;padding:11px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;flex-shrink:0}' +
      '.kec170-ttl{font-size:15px;font-weight:800;display:flex;align-items:center;gap:8px;flex-wrap:wrap}' +
      '.kec170-sub{font-size:11px;color:#cbd5e1;font-weight:600;margin-top:2px}' +
      '.kec170-bd{padding:12px 14px;overflow:hidden;flex:1;background:#f1f5f9;display:flex;flex-direction:column;min-height:0}' +
      '.kec170-ws{display:grid;grid-template-columns:420px 1fr;gap:12px;flex:1;min-height:0;overflow:hidden}' +
      '.kec170-left{overflow-y:auto;padding-right:4px;display:flex;flex-direction:column;gap:9px;min-height:0}' +
      '.kec170-right{display:flex;flex-direction:column;gap:9px;min-height:0;overflow:hidden}' +
      '@media(max-width:1080px){.kec170-ws{grid-template-columns:1fr;overflow:auto}.kec170-left,.kec170-right{overflow:visible}}' +
      '.kec170-ft{padding:10px 18px;background:#fff;border-top:1px solid #cbd5e1;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;flex-shrink:0}' +
      '.kec170-tabs{display:flex;gap:6px;margin-bottom:12px}' +
      '.kec170-tab{flex:1;padding:7px 10px;border-radius:8px;border:1.5px solid #cbd5e1;background:#fff;color:#334155;font-size:12px;font-weight:700;cursor:pointer}' +
      '.kec170-tab.on{background:#4f46e5;border-color:#4f46e5;color:#fff}' +
      '.kec170-lbl{display:block;font-size:10.5px;font-weight:800;color:#475569;margin-bottom:5px;text-transform:uppercase;letter-spacing:.04em}' +
      '.kec170-inp,.kec170-sel{width:100%;box-sizing:border-box;padding:7px 10px;border-radius:8px;border:1.5px solid #cbd5e1;font-size:12px;background:#fff;color:#0f172a;outline:none;font-weight:600}' +
      '.kec170-inp:focus,.kec170-sel:focus{border-color:#4f46e5;box-shadow:0 0 0 3px rgba(79,70,229,.14)}' +
      '.kec170-btn{padding:7px 13px;border-radius:8px;border:none;font-size:12px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:filter .15s}' +
      '.kec170-btn:hover:not(:disabled){filter:brightness(.95)}' +
      '.kec170-btn:disabled{opacity:.55;cursor:not-allowed}' +
      '.kec170-btn.pri{background:#4f46e5;color:#fff}.kec170-btn.grn{background:#059669;color:#fff}.kec170-btn.drk{background:#1e293b;color:#fff}.kec170-btn.red{background:#dc2626;color:#fff}.kec170-btn.gh{background:#e2e8f0;color:#1e293b}.kec170-btn.sm{padding:4px 9px;font-size:11px}' +
      '.kec170-err{background:#fef2f2;border:1px solid #fca5a5;color:#b91c1c;padding:7px 10px;border-radius:8px;font-size:12px;font-weight:700;margin-top:6px;display:none}' +
      '.kec170-ok{background:#ecfdf5;border:1px solid #6ee7b7;color:#065f46;padding:7px 10px;border-radius:8px;font-size:12px;font-weight:700;margin-top:6px;display:none}' +
      '.kec170-g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.kec170-g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}' +
      '.kec170-box{background:#fff;border:1px solid #dbe2ea;border-radius:10px;padding:10px 12px;box-shadow:0 1px 2px rgba(15,23,42,.04)}' +
      '.kec170-box.pv{flex:1;display:flex;flex-direction:column;min-height:0;margin-bottom:0}' +
      '.kec170-cw{display:flex;flex-wrap:wrap;gap:5px;padding:2px 0}' +
      '.kec170-ch{display:inline-flex;align-items:center;gap:4px;padding:4px 8px;border-radius:7px;border:1px solid #cbd5e1;background:#f8fafc;font-size:11px;font-weight:700;color:#1e293b;cursor:pointer;user-select:none}' +
      '.kec170-ch.on{background:#eef2ff;border-color:#4f46e5;color:#312e81}' +
      '.kec170-fytabs{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}' +
      '.kec170-fytab{padding:4px 9px;border-radius:7px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11px;font-weight:800;cursor:pointer}' +
      '.kec170-fytab.on{background:#4f46e5;border-color:#4f46e5;color:#fff}' +
      '.kec170-fytab .cnt{display:inline-block;margin-left:4px;padding:0 5px;border-radius:99px;background:rgba(15,23,42,.14);font-size:10px}' +
      '.kec170-fytab.on .cnt{background:rgba(255,255,255,.25)}' +
      '.kec170-mgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}' +
      '.kec170-mgrid .kec170-ch{justify-content:center;padding:5px 4px;font-size:11px}' +
      '.kec170-selbar{display:flex;flex-wrap:wrap;gap:4px;margin-top:7px;padding-top:7px;border-top:1px dashed #e2e8f0;align-items:center}' +
      '.kec170-pw{flex:1;min-height:240px;overflow:auto;border:1px solid #cbd5e1;border-radius:8px;background:#fff}' +
      '.kec170-tbl{width:100%;border-collapse:collapse;font-size:11.5px}' +
      '.kec170-tbl th{position:sticky;top:0;z-index:2;background:#0f172a;color:#fff;padding:6px 9px;text-align:left;white-space:nowrap;font-weight:800}' +
      '.kec170-tbl td{padding:5px 9px;border-bottom:1px solid #e2e8f0;white-space:nowrap}.kec170-tbl tr:nth-child(even) td{background:#f8fafc}' +
      '.kec170-bdg{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:99px;font-size:11px;font-weight:800;background:#dbeafe;color:#1e40af}' +
      '.kec170-bdg.grn{background:#d1fae5;color:#065f46}.kec170-bdg.amb{background:#fef3c7;color:#92400e}.kec170-bdg.pur{background:#ede9fe;color:#5b21b6}';
    document.head.appendChild(st);
  }

  var MODES = [
    ['SingleCombined', '1. Single Combined Master Sheet - Saara data 1 sheet mein'],
    ['EanWise2Sheet', '2. Sales + SOH 2-Sheet Report (Sales Report + SOH Report)'],
    ['WorkingReport', '3. WORKING REPORT Format (Working Headers)'],
    ['PartyWiseMultiSheet', '4. Party-Wise Multi-Sheet Workbook - Har Party ki alag Sheet'],
    ['BrandTypeMultiSheet', '5. Brand + Data Type Multi-Sheet (ARROW_TERTIARY, FM_STOCK...)'],
    ['MonthWiseMultiSheet', '6. Month-Wise Multi-Sheet Workbook - Har Month ki alag Sheet'],
    ['ExecutiveSummaryPlusRaw', '7. Executive Summary Pivot + Detailed Data + Pending Sheet'],
    ['SeparatePartyFiles', '8. Separate Individual Files per Party (Batch ZIP Download)']
  ];
  var FMTS = [
    ['Xlsx', '1. Excel Workbook (.xlsx) - Standard', 'xlsx'],
    ['Xlsb', '2. Excel Fast Workbook (.xlsx / Compact Mode)', 'xlsx'],
    ['Xls', '3. Excel 97-2003 Legacy (.xls)', 'xls'],
    ['Csv', '4. CSV Comma Delimited (.csv)', 'csv'],
    ['Tsv', '5. TSV Tab Delimited (.tsv)', 'tsv'],
    ['PipeTxt', '6. Pipe Delimited Text (.txt)', 'txt'],
    ['Html', '7. Web Table Report (.html)', 'html'],
    ['Json', '8. Structured Data (.json)', 'json'],
    ['Xml', '9. XML Spreadsheet (.xml)', 'xml'],
    ['Ods', '10. OpenDocument Sheet (.ods)', 'ods']
  ];
  var LEVELS = [
    ['STORES', 'Store / Party Summary (Metrics + LY + Active Headers)'],
    ['SUBSTORES', 'Sub-Store / Location Breakdown'],
    ['DAILY', 'Date-Wise Daily Trend Rows'],
    ['CUBE', 'Category / Attribute Cube Breakdown (Color / Group / Item)']
  ];

  function openAuthGate(onOk) {
    ensureCss();
    if (AUTH_STATE.unlocked) { onOk(); return; }
    var old = document.getElementById('kec170AuthModal'); if (old) old.remove();
    var savedEm = ''; try { savedEm = localStorage.getItem(LS_EMAIL) || ''; } catch (e) {}
    var w = document.createElement('div'); w.id = 'kec170AuthModal'; w.className = 'kec170-bg';
    w.innerHTML =
      '<div class="kec170-card"><div class="kec170-hd"><div><div class="kec170-ttl">🔐 Server-Connected Export Lock</div><div class="kec170-sub">Firebase Server Auth (krito-8feb5) • Zero Hardcoded Password</div></div><button type="button" id="kec170AC" class="kec170-btn gh sm">✕</button></div>' +
      '<div class="kec170-bd">' +
        '<div id="kec170ATabs" class="kec170-tabs" style="display:none"><button type="button" class="kec170-tab on" data-at="pin">🔑 Server Export Password</button><button type="button" class="kec170-tab" data-at="fb">🛡️ Firebase Admin</button></div>' +
        '<div id="kec170APin" style="display:none"><label class="kec170-lbl">Server Export Password (Firestore Live)</label><input type="password" id="kec170PinIn" class="kec170-inp" placeholder="Enter Server Export Password..." autocomplete="off"></div>' +
        '<div id="kec170AFb"><div style="margin-bottom:9px"><label class="kec170-lbl">Firebase Admin Email</label><input type="email" id="kec170EmIn" class="kec170-inp" value="' + escH(savedEm) + '" placeholder="admin@example.com"></div>' +
        '<div><label class="kec170-lbl">Firebase Server Password</label><input type="password" id="kec170PwIn" class="kec170-inp" placeholder="Enter Firebase Password..."></div>' +
        '<div style="font-size:11px;color:#64748b;margin-top:6px">Krito Data Compiler Pro / Firebase Admin server password se direct verify hoga.</div></div>' +
        '<div id="kec170AErr" class="kec170-err"></div></div>' +
      '<div class="kec170-ft"><span id="kec170ABdg" class="kec170-bdg amb">🔄 Connecting Server...</span><div style="display:flex;gap:7px"><button type="button" id="kec170ACan" class="kec170-btn gh">Cancel</button><button type="button" id="kec170ASub" class="kec170-btn pri">🔓 Verify &amp; Open</button></div></div></div>';
    document.body.appendChild(w);
    var mode = 'fb', err = document.getElementById('kec170AErr'), bdg = document.getElementById('kec170ABdg'), tabs = document.getElementById('kec170ATabs'), sub = document.getElementById('kec170ASub');
    function setT(m) {
      mode = m; err.style.display = 'none';
      Array.from(tabs.querySelectorAll('.kec170-tab')).forEach(function(b) { b.classList.toggle('on', b.getAttribute('data-at') === m); });
      document.getElementById('kec170APin').style.display = (m === 'pin') ? 'block' : 'none';
      document.getElementById('kec170AFb').style.display = (m === 'fb') ? 'block' : 'none';
      setTimeout(function() { var el = document.getElementById(m === 'pin' ? 'kec170PinIn' : (savedEm ? 'kec170PwIn' : 'kec170EmIn')); if (el) el.focus(); }, 30);
    }
    tabs.onclick = function(ev) { var b = ev.target && ev.target.closest('[data-at]'); if (b) setT(b.getAttribute('data-at')); };
    document.getElementById('kec170AC').onclick = document.getElementById('kec170ACan').onclick = function() { w.remove(); };
    w.onclick = function(ev) { if (ev.target === w) w.remove(); };
    fetchServerCfg().then(function(cfg) {
      bdg.className = 'kec170-bdg grn'; bdg.textContent = '✅ Server Connected';
      if (cfg.enabled && cfg.hash && !cfg.adminOnly) { tabs.style.display = 'flex'; setT('pin'); } else { setT('fb'); }
    });
    async function go() {
      err.style.display = 'none'; sub.disabled = true; var ot = sub.textContent; sub.textContent = '⏳ Verifying...';
      try {
        if (mode === 'pin') {
          var pin = (document.getElementById('kec170PinIn').value || '').trim();
          if (!pin) throw new Error('Server Export Password daalein.');
          var fc = await fetchServerCfg();
          if (!fc.enabled || !fc.hash || fc.adminOnly) throw new Error('Server Export Password disabled hai. Firebase Admin Login karein.');
          if (await hashPwd(pin, fc.salt) !== fc.hash) throw new Error('Galat Server Export Password!');
          AUTH_STATE = { unlocked: true, isAdmin: false, email: 'Server Export Access', idToken: '' };
        } else {
          var em = (document.getElementById('kec170EmIn').value || '').trim(), pw = document.getElementById('kec170PwIn').value || '';
          if (!em || !pw) throw new Error('Email aur Password dono daalein.');
          var res = await verifyFirebaseAdmin(em, pw);
          AUTH_STATE = { unlocked: true, isAdmin: true, email: res.email, idToken: res.idToken };
        }
        w.remove(); onOk();
      } catch (e) { err.textContent = e.message || String(e); err.style.display = 'block'; }
      finally { sub.disabled = false; sub.textContent = ot; }
    }
    sub.onclick = go;
    w.addEventListener('keydown', function(ev) { if (ev.key === 'Enter') { ev.preventDefault(); go(); } if (ev.key === 'Escape') w.remove(); });
  }

  function getMeta() {
    var pl = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) ? LIVE_PAYLOAD : {}, ds = pl.datasets || {};
    var lnk = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) ? ACTIVE_LINK : null;
    var types = Object.keys(ds).filter(function(k) { return ds[k] && Object.keys(ds[k]).length; }); if (!types.length) types = ['TERTIARY'];
    var bS = {}, pS = {}, mS = {};
    types.forEach(function(tk) {
      Object.keys(ds[tk] || {}).forEach(function(br) {
        bS[br] = true;
        Object.keys(ds[tk][br] || {}).forEach(function(pk) {
          pS[pk] = true;
          ((ds[tk][br][pk] && ds[tk][br][pk].stores) || []).forEach(function(s) { if (s.manager) mS[String(s.manager).trim()] = true; });
        });
      });
    });
    if (lnk && Array.isArray(lnk.brands)) lnk.brands.forEach(function(b) { if (b) bS[b] = true; });
    var periods = Object.keys(pS).sort().reverse();
    if (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH && periods.indexOf(ACTIVE_MONTH) !== -1) {
      periods = [ACTIVE_MONTH].concat(periods.filter(function(p) { return p !== ACTIVE_MONTH; }));
    }
    return { ds: ds, pl: pl, types: types, brands: Object.keys(bS).sort(), periods: periods, managers: Object.keys(mS).sort() };
  }

  function safeSh(name, used) {
    var c = String(name || 'Sheet').replace(/[\\/?*\[\]:]/g, '_').replace(/\s+/g, ' ').trim().slice(0, 31).trim() || 'Sheet';
    var b = c, n = 2;
    while (used[c.toUpperCase()]) { var sf = '_' + n++; c = b.slice(0, Math.max(1, 31 - sf.length)) + sf; }
    used[c.toUpperCase()] = true; return c;
  }
  function lyKeyOf(pk) {
    if (typeof window.getLastYearPeriodKey === 'function') return window.getLastYearPeriodKey(pk);
    var m = /^([A-Z]{3})-(\d{4})$/.exec(String(pk || '')); if (m) return m[1] + '-' + (Number(m[2]) - 1);
    var f = /^FULL_FY::(\d{4})-(\d{2})$/.exec(String(pk || '')); if (f) return 'FULL_FY::' + (Number(f[1]) - 1) + '-' + String(Number(f[2]) - 1).padStart(2, '0');
    return '';
  }

  function collectRows(o) {
    var meta = getMeta(), ds = meta.ds, pps = (meta.pl && meta.pl.pendingPartyStatuses) || {};
    var rights = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights) ? ACTIVE_LINK.rights : {};
    var showMrp = o.mrp && rights.showMrpAndDisc !== false, showLy = o.ly && rights.allowCompareLY !== false;
    var mf = String(o.mgr || '').trim().toUpperCase(), pf = String(o.party || '').trim().toUpperCase();
    var rows = [], pend = [];
    o.types.forEach(function(tk) {
      o.brands.forEach(function(br) {
        var bp = (ds[tk] && ds[tk][br]) || {};
        o.periods.forEach(function(pk) {
          var md = bp[pk]; if (!md) return;
          var lyM = {}, lyK = showLy ? lyKeyOf(pk) : '';
          if (lyK && bp[lyK] && Array.isArray(bp[lyK].stores)) bp[lyK].stores.forEach(function(s) { lyM[String(s.party || '').trim().toUpperCase()] = s; });
          (md.pending || []).forEach(function(p) {
            if (!p || !p.party) return; var pn = String(p.party).trim(); if (pn[0] === '_') return;
            var pm = String(p.manager || 'Unassigned').trim();
            if (mf && pm.toUpperCase() !== mf) return;
            if (pf && pn.toUpperCase().indexOf(pf) === -1 && pm.toUpperCase().indexOf(pf) === -1) return;
            pend.push({ brand: br, dt: tk, month: pk, mgr: pm, party: pn, st: pps[pn.toUpperCase() + '||' + br.toUpperCase()] || pps[pn.toUpperCase()] || 'Pending' });
          });
          var lv = o.level;
          if (lv === 'STORES') {
            (md.stores || []).forEach(function(s) {
              var pn = String(s.party || '').trim(), pm = String(s.manager || 'Unassigned').trim();
              if (mf && pm.toUpperCase() !== mf) return;
              if (pf && pn.toUpperCase().indexOf(pf) === -1 && pm.toUpperCase().indexOf(pf) === -1) return;
              var pKey = pn.toUpperCase(), ls = lyM[pKey] || { qty: 0, net: 0 }, ex = {};
              if (o.hdrs && typeof ACTIVE_HEADERS_LIST !== 'undefined' && Array.isArray(ACTIVE_HEADERS_LIST) && md.attributes) {
                ACTIVE_HEADERS_LIST.forEach(function(hn) {
                  var ao = md.attributes[hn]; if (!ao || !ao.byStore) return;
                  var mp = ao.byStore[pKey] || ao.byStore[pn] || {};
                  var vs = Object.keys(mp).sort();
                  vs.forEach(function(v) { ex[ACTIVE_HEADERS_LIST.length > 1 ? (hn + ': ' + v) : v] = numV(mp[v]); });
                });
              }
              rows.push({ brand: br, dt: tk, month: pk, party: pn, mgr: pm, sub: '', date: '', cat: '', item: '', upd: String(s.lastUpd || ''), qty: numV(s.qty), mrp: numV(s.mrp), net: numV(s.net), disc: numV(s.disc), dp: numV(s.discPct), lq: numV(ls.qty), ln: numV(ls.net), qg: growthStr(s.qty, ls.qty), vg: growthStr(s.net, ls.net), ex: ex });
            });
          } else if (lv === 'SUBSTORES') {
            (md.stores || []).forEach(function(s) {
              var pn = String(s.party || '').trim(), pm = String(s.manager || 'Unassigned').trim();
              if (mf && pm.toUpperCase() !== mf) return;
              if (pf && pn.toUpperCase().indexOf(pf) === -1 && pm.toUpperCase().indexOf(pf) === -1) return;
              var subs = (Array.isArray(s.subStores) && s.subStores.length) ? s.subStores : [{ store: pn, manager: pm, qty: s.qty, mrp: s.mrp, net: s.net, disc: s.disc, discPct: s.discPct }];
              subs.forEach(function(ss) {
                var m = numV(ss.mrp), d = numV(ss.disc);
                rows.push({ brand: br, dt: tk, month: pk, party: pn, mgr: String(ss.manager || pm), sub: String(ss.store || ss.name || pn), date: '', cat: '', item: '', upd: String(s.lastUpd || ''), qty: numV(ss.qty), mrp: m, net: numV(ss.net), disc: d, dp: m > 0 ? Number(((d / m) * 100).toFixed(2)) : 0, lq: 0, ln: 0, qg: '', vg: '', ex: {} });
              });
            });
          } else if (lv === 'DAILY' && md.daily && Array.isArray(md.daily.r)) {
            var pd = md.daily.p || [], cd = md.daily.c || [];
            md.daily.r.forEach(function(dr) {
              var dts = String(dr[0] || ''), ents = Array.isArray(dr[6]) ? dr[6] : [];
              if (ents.length) {
                ents.forEach(function(pe) {
                  var pn = String(pd[pe[0]] || '').trim(), pm = String(cd[pe[1]] || 'Unassigned').trim();
                  if (mf && pm.toUpperCase() !== mf) return;
                  if (pf && pn.toUpperCase().indexOf(pf) === -1 && pm.toUpperCase().indexOf(pf) === -1) return;
                  var q = numV(pe[2]), m = numV(pe[3]), n = numV(pe[4]), d = numV(pe[5]);
                  rows.push({ brand: br, dt: tk, month: pk, party: pn, mgr: pm, sub: '', date: dts, cat: '', item: '', upd: '', qty: q, mrp: m, net: n, disc: d, dp: m > 0 ? Number(((d / m) * 100).toFixed(2)) : 0, lq: 0, ln: 0, qg: '', vg: '', ex: {} });
                });
              } else if (!mf && !pf) {
                var q0 = numV(dr[2]), m0 = numV(dr[3]), n0 = numV(dr[4]), d0 = numV(dr[5]);
                rows.push({ brand: br, dt: tk, month: pk, party: 'ALL STORES', mgr: 'ALL', sub: '', date: dts, cat: '', item: '', upd: '', qty: q0, mrp: m0, net: n0, disc: d0, dp: m0 > 0 ? Number(((d0 / m0) * 100).toFixed(2)) : 0, lq: 0, ln: 0, qg: '', vg: '', ex: {} });
              }
            });
          } else if (lv === 'CUBE' && md.cube && Array.isArray(md.cube.r) && Array.isArray(md.cube.h)) {
            var cb = md.cube, pl = cb.p || [], vl = cb.v || [], ch = cb.h, mbp = {};
            (md.stores || []).forEach(function(st) { mbp[String(st.party || '').trim().toUpperCase()] = String(st.manager || 'Unassigned'); });
            var g5 = ch.findIndex(function(h) { return /GROUP\s*NAME\s*5|CATEGORY/i.test(h); });
            var it = ch.findIndex(function(h) { return /ITEM\s*NAME|DESCRIPTION|COLOR/i.test(h); });
            var lim = Math.min(cb.r.length, 60000);
            for (var ci = 0; ci < lim; ci++) {
              var cr = cb.r[ci], pn = String(pl[cr[0]] || '').trim(), pm = mbp[pn.toUpperCase()] || 'Unassigned';
              if (mf && pm.toUpperCase() !== mf) continue;
              if (pf && pn.toUpperCase().indexOf(pf) === -1 && pm.toUpperCase().indexOf(pf) === -1) continue;
              var ex = {};
              for (var hi = 0; hi < ch.length; hi++) ex[ch[hi]] = (vl[hi] && vl[hi][cr[1 + hi]] != null) ? String(vl[hi][cr[1 + hi]]) : '';
              var q = numV(cr[1 + ch.length]), m = numV(cr[2 + ch.length]), n = numV(cr[3 + ch.length]), d = numV(cr[4 + ch.length]);
              rows.push({ brand: br, dt: tk, month: pk, party: pn, mgr: pm, sub: '', date: '', cat: g5 >= 0 ? ex[ch[g5]] : '', item: it >= 0 ? ex[ch[it]] : '', upd: '', qty: q, mrp: m, net: n, disc: d, dp: m > 0 ? Number(((d / m) * 100).toFixed(2)) : 0, lq: 0, ln: 0, qg: '', vg: '', ex: ex });
            }
          }
        });
      });
    });
    return { rows: rows, pend: pend, showMrp: showMrp, showLy: showLy };
  }

  function stdTable(rows, o, sm, sl) {
    var lv = o.level, xc = [], xs = {};
    rows.forEach(function(r) { Object.keys(r.ex || {}).forEach(function(k) { if (!xs[k]) { xs[k] = true; xc.push(k); } }); });
    var h = ['S.No', 'Brand', 'Data Type', 'Month', 'Party / Store Name', 'Cluster / Manager'];
    if (lv === 'SUBSTORES') h.push('Sub-Store / Unit');
    if (lv === 'DAILY') h.push('Date');
    if (lv === 'STORES') h.push('Last Report Date');
    xc.forEach(function(c) { h.push(c); });
    h.push('Qty', 'Net Value');
    if (sm) h.push('Total MRP', 'Discount', 'Disc %');
    if (sl && lv === 'STORES') h.push('LY Qty', 'Qty Growth %', 'LY Net Value', 'Val Growth %');
    var nc = { 'Qty': 1, 'Net Value': 1, 'Total MRP': 1, 'Discount': 1, 'LY Qty': 1, 'LY Net Value': 1 };
    if (lv === 'STORES') xc.forEach(function(c) { nc[c] = 1; });
    var aoa = rows.map(function(r, i) {
      var a = [i + 1, r.brand, r.dt, r.month, r.party, r.mgr];
      if (lv === 'SUBSTORES') a.push(r.sub);
      if (lv === 'DAILY') a.push(r.date);
      if (lv === 'STORES') a.push(r.upd);
      xc.forEach(function(c) { a.push(r.ex[c] != null ? r.ex[c] : (lv === 'STORES' ? 0 : '')); });
      a.push(r.qty, r.net);
      if (sm) a.push(r.mrp, r.disc, Number(r.dp.toFixed(2)));
      if (sl && lv === 'STORES') a.push(r.lq, r.qg, r.ln, r.vg);
      return a;
    });
    return { headers: h, rows: aoa, nc: nc };
  }

  function buildSheets(o) {
    var col = collectRows(o), rows = col.rows, pend = col.pend, sm = col.showMrp, sl = col.showLy, m = o.mode, sh = [], used = {};
    if (m === 'SingleCombined') {
      var t = stdTable(rows, o, sm, sl);
      sh.push({ name: safeSh('Master_Data', used), headers: t.headers, rows: t.rows, nc: t.nc });
    } else if (m === 'EanWise2Sheet') {
      var sr = rows.filter(function(r) { return r.dt !== 'STOCK'; }), hr = rows.filter(function(r) { return r.dt === 'STOCK'; });
      sh.push({ name: safeSh('Sales_Report', used), headers: ['BRANDS','ASM / CLUSTER','DEALER','BILL MONTH','LAST REPORT DATE','CATEGORY / DETAIL','SALE QTY','TOTAL MRP','GSV / NET','DIS','DIS%','LY QTY','LY NET','GROWTH %'], rows: sr.map(function(r) { return [r.brand,r.mgr,r.party,r.month,r.upd||r.date,r.cat||r.sub||r.dt,r.qty,sm?r.mrp:0,r.net,sm?r.disc:0,sm?Number(r.dp.toFixed(2)):0,sl?r.lq:0,sl?r.ln:0,sl?r.vg:'']; }), nc: {'SALE QTY':1,'TOTAL MRP':1,'GSV / NET':1,'DIS':1,'LY QTY':1,'LY NET':1} });
      sh.push({ name: safeSh('SOH_Report', used), headers: ['BRAND','ASM / CLUSTER','DEALER NAME','MONTH','LAST REPORT DATE','CATEGORY / DETAIL','TOTAL MRP','SOH QTY','NET VALUE'], rows: hr.map(function(r) { return [r.brand,r.mgr,r.party,r.month,r.upd||r.date,r.cat||r.sub||'STOCK',sm?r.mrp:0,r.qty,r.net]; }), nc: {'TOTAL MRP':1,'SOH QTY':1,'NET VALUE':1} });
    } else if (m === 'WorkingReport') {
      sh.push({ name: safeSh('Working_Report', used), headers: ['BRAND','TERTIARYNAMEfromDSR','Cluster / Manager','Month','Bill / Report Date','Data Type','Sub-Store / Category','Item / Detail','Qty','TotalMRP','Net amount','DISC AMOUNT','DISC %','LY Qty','LY Net','Val Growth %','Status','Remark'], rows: rows.map(function(r) { return [r.brand,r.party,r.mgr,r.month,r.date||r.upd,r.dt,r.sub||r.cat,r.item,r.qty,sm?r.mrp:0,r.net,sm?r.disc:0,sm?Number(r.dp.toFixed(2)):0,sl?r.lq:0,sl?r.ln:0,sl?r.vg:'','Uploaded','']; }), nc: {'Qty':1,'TotalMRP':1,'Net amount':1,'DISC AMOUNT':1,'LY Qty':1,'LY Net':1} });
    } else if (m === 'PartyWiseMultiSheet' || m === 'SeparatePartyFiles' || m === 'BrandTypeMultiSheet' || m === 'MonthWiseMultiSheet') {
      var grp = {};
      rows.forEach(function(r) {
        var k = (m === 'BrandTypeMultiSheet') ? (r.brand + '_' + r.dt) : (m === 'MonthWiseMultiSheet' ? r.month : (r.party || 'UNKNOWN'));
        if (!grp[k]) grp[k] = []; grp[k].push(r);
      });
      Object.keys(grp).sort().forEach(function(k) {
        var t = stdTable(grp[k], o, sm, sl);
        sh.push({ name: safeSh(k, used), raw: k, headers: t.headers, rows: t.rows, nc: t.nc });
      });
    } else if (m === 'ExecutiveSummaryPlusRaw') {
      var pv = {};
      rows.forEach(function(r) {
        var k = r.brand + '||' + r.dt + '||' + r.month + '||' + r.mgr;
        if (!pv[k]) pv[k] = { b: r.brand, dt: r.dt, m: r.month, mg: r.mgr, ps: {}, q: 0, mr: 0, n: 0, d: 0, lq: 0, ln: 0 };
        var g = pv[k]; g.ps[r.party] = 1; g.q += r.qty; g.mr += r.mrp; g.n += r.net; g.d += r.disc; g.lq += r.lq; g.ln += r.ln;
      });
      var shH = ['Brand','Data Type','Month','Cluster / Manager','Stores','Total Qty','Total Net Value'];
      if (sm) shH.push('Total MRP','Total Discount','Disc %');
      if (sl) shH.push('LY Qty','Qty Growth %','LY Net Value','Val Growth %');
      var shR = Object.keys(pv).sort().map(function(k) {
        var g = pv[k], a = [g.b, g.dt, g.m, g.mg, Object.keys(g.ps).length, Math.round(g.q), Math.round(g.n)];
        if (sm) a.push(Math.round(g.mr), Math.round(g.d), g.mr > 0 ? Number(((g.d / g.mr) * 100).toFixed(2)) : 0);
        if (sl) a.push(Math.round(g.lq), growthStr(g.q, g.lq), Math.round(g.ln), growthStr(g.n, g.ln));
        return a;
      });
      sh.push({ name: safeSh('Executive_Summary', used), headers: shH, rows: shR, nc: {'Stores':1,'Total Qty':1,'Total Net Value':1,'Total MRP':1,'Total Discount':1,'LY Qty':1,'LY Net Value':1} });
      var t2 = stdTable(rows, o, sm, sl);
      sh.push({ name: safeSh('Detailed_Data', used), headers: t2.headers, rows: t2.rows, nc: t2.nc });
      if (pend.length) sh.push({ name: safeSh('Pending_Stores', used), headers: ['S.No','Brand','Data Type','Month','Cluster / Manager','Party Name','Status'], rows: pend.map(function(p, i) { return [i+1,p.brand,p.dt,p.month,p.mgr,p.party,p.st]; }), nc: {} });
    }
    if (o.pendSheet && m !== 'ExecutiveSummaryPlusRaw' && m !== 'SeparatePartyFiles' && pend.length) {
      sh.push({ name: safeSh('Pending_Stores', used), headers: ['S.No','Brand','Data Type','Month','Cluster / Manager','Party Name','Status'], rows: pend.map(function(p, i) { return [i+1,p.brand,p.dt,p.month,p.mgr,p.party,p.st]; }), nc: {} });
    }
    return { sheets: sh, totalRows: rows.length, pendingCount: pend.length };
  }

  function colLet(i) { var s = '', n = i + 1; while (n > 0) { s = String.fromCharCode(65 + ((n - 1) % 26)) + s; n = Math.floor((n - 1) / 26); } return s; }
  function sumCol(sh, ci) { var s = 0; for (var r = 0; r < sh.rows.length; r++) s += numV(sh.rows[r][ci]); return Math.round(s * 100) / 100; }
  function fmtCell(v, sep) {
    var s = String(v == null ? '' : v);
    if (sep === ',' && /[,"\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return sep !== ',' ? s.replace(/[\r\n\t]/g, ' ') : s;
  }

  async function makeBlob(sheets, fmtId, title, subTop) {
    if (fmtId === 'Xlsx' || fmtId === 'Xlsb' || fmtId === 'Xls' || fmtId === 'Ods') {
      var XLSX = await ensureXlsx(), wb = XLSX.utils.book_new();
      sheets.forEach(function(sh) {
        var aoa = [], ds = subTop ? 3 : 2;
        if (subTop) aoa.push(sh.headers.map(function(h, ci) {
          if (ci === 0) return 'SUBTOTAL';
          if (sh.nc && sh.nc[h] && sh.rows.length) { var cl = colLet(ci); return { f: 'SUBTOTAL(9,' + cl + ds + ':' + cl + (ds + sh.rows.length - 1) + ')' }; }
          return '';
        }));
        aoa.push(sh.headers);
        for (var i = 0; i < sh.rows.length; i++) aoa.push(sh.rows[i]);
        var ws = XLSX.utils.aoa_to_sheet(aoa);
        if (sh.headers.length) ws['!autofilter'] = { ref: 'A' + (subTop ? 2 : 1) + ':' + colLet(sh.headers.length - 1) + ((subTop ? 2 : 1) + sh.rows.length) };
        XLSX.utils.book_append_sheet(wb, ws, sh.name);
      });
      var bt = fmtId === 'Ods' ? 'ods' : (fmtId === 'Xls' ? 'biff8' : 'xlsx');
      var buf = XLSX.write(wb, { bookType: bt, type: 'array', compression: fmtId !== 'Xls' });
      var mime = fmtId === 'Ods' ? 'application/vnd.oasis.opendocument.spreadsheet' : (fmtId === 'Xls' ? 'application/vnd.ms-excel' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      return new Blob([buf], { type: mime });
    }
    if (fmtId === 'Csv' || fmtId === 'Tsv' || fmtId === 'PipeTxt') {
      var sep = fmtId === 'Csv' ? ',' : (fmtId === 'Tsv' ? '\t' : '|'), out = [];
      sheets.forEach(function(sh, si) {
        if (sheets.length > 1) { if (si) out.push(''); out.push('### SHEET: ' + sh.name + ' ###'); }
        if (subTop && sh.rows.length) out.push(sh.headers.map(function(h, ci) { return fmtCell(ci === 0 ? 'TOTAL' : (sh.nc && sh.nc[h] ? sumCol(sh, ci) : ''), sep); }).join(sep));
        out.push(sh.headers.map(function(v) { return fmtCell(v, sep); }).join(sep));
        sh.rows.forEach(function(r) { out.push(r.map(function(v) { return fmtCell(v, sep); }).join(sep)); });
      });
      return new Blob(['\uFEFF' + out.join('\r\n')], { type: fmtId === 'Csv' ? 'text/csv;charset=utf-8;' : 'text/plain;charset=utf-8;' });
    }
    if (fmtId === 'Html') {
      var h = '<!doctype html><html><head><meta charset="utf-8"><title>' + escH(title) + '</title><style>body{font-family:Segoe UI,Arial,sans-serif;margin:16px}table{border-collapse:collapse;width:100%;font-size:12px;margin-bottom:18px}th{background:#1e293b;color:#fff;padding:5px 8px;text-align:left;border:1px solid #cbd5e1}td{padding:4px 8px;border:1px solid #cbd5e1}tr.s td{background:#fef3c7;font-weight:700}</style></head><body><h2>' + escH(title) + '</h2>';
      sheets.forEach(function(sh) {
        h += '<h3>' + escH(sh.name) + ' (' + sh.rows.length + ')</h3><table><thead><tr>' + sh.headers.map(function(x) { return '<th>' + escH(x) + '</th>'; }).join('') + '</tr></thead><tbody>';
        if (subTop && sh.rows.length) h += '<tr class="s">' + sh.headers.map(function(x, ci) { return '<td>' + escH(ci === 0 ? 'TOTAL' : (sh.nc && sh.nc[x] ? sumCol(sh, ci).toLocaleString('en-IN') : '')) + '</td>'; }).join('') + '</tr>';
        sh.rows.forEach(function(r) { h += '<tr>' + r.map(function(c) { return '<td>' + escH(c) + '</td>'; }).join('') + '</tr>'; });
        h += '</tbody></table>';
      });
      return new Blob([h + '</body></html>'], { type: 'text/html;charset=utf-8;' });
    }
    if (fmtId === 'Xml') {
      var x = '<?xml version="1.0" encoding="UTF-8"?>\n<?mso-application progid="Excel.Sheet"?>\n<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\n';
      sheets.forEach(function(sh) {
        x += '<Worksheet ss:Name="' + escH(sh.name) + '"><Table>\n';
        if (subTop && sh.rows.length) x += '<Row>' + sh.headers.map(function(h, ci) { return ci === 0 ? '<Cell><Data ss:Type="String">TOTAL</Data></Cell>' : (sh.nc && sh.nc[h] ? '<Cell><Data ss:Type="Number">' + sumCol(sh, ci) + '</Data></Cell>' : '<Cell><Data ss:Type="String"></Data></Cell>'); }).join('') + '</Row>\n';
        x += '<Row>' + sh.headers.map(function(h) { return '<Cell><Data ss:Type="String">' + escH(h) + '</Data></Cell>'; }).join('') + '</Row>\n';
        sh.rows.forEach(function(r) { x += '<Row>' + r.map(function(c) { return '<Cell><Data ss:Type="' + (typeof c === 'number' && isFinite(c) ? 'Number' : 'String') + '">' + escH(c) + '</Data></Cell>'; }).join('') + '</Row>\n'; });
        x += '</Table></Worksheet>\n';
      });
      return new Blob([x + '</Workbook>'], { type: 'application/xml;charset=utf-8;' });
    }
    return new Blob([JSON.stringify({ generatedAt: new Date().toISOString(), title: title, sheets: sheets.map(function(sh) { return { sheetName: sh.name, rows: sh.rows.map(function(r) { var o = {}; sh.headers.forEach(function(h, i) { o[h] = r[i]; }); return o; }) }; }) }, null, 2)], { type: 'application/json;charset=utf-8;' });
  }

  function dlBlob(blob, fn) {
    var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = fn; document.body.appendChild(a); a.click();
    setTimeout(function() { try { a.remove(); URL.revokeObjectURL(u); } catch (e) {} }, 1500);
  }

  function openServerSettings() {
    if (!AUTH_STATE.isAdmin) { alert('Sirf Firebase Admin Login se hi Server Export Password badal sakte hain.'); return; }
    var old = document.getElementById('kec170Srv'); if (old) old.remove();
    var w = document.createElement('div'); w.id = 'kec170Srv'; w.className = 'kec170-bg'; w.style.zIndex = '2147482100';
    w.innerHTML =
      '<div class="kec170-card"><div class="kec170-hd"><div><div class="kec170-ttl">⚙️ Server Export Password (Firestore)</div><div class="kec170-sub">krito-8feb5 / ' + FS_COL + '/' + FS_DOC + '</div></div><button type="button" id="kec170SC" class="kec170-btn gh sm">✕</button></div>' +
      '<div class="kec170-bd"><div style="font-size:12px;color:#334155;margin-bottom:9px">Firebase Admin ke alawa staff ke liye ek alag Server Export Password set/change kar sakte hain (Firestore par SHA-256 hash mein save hoga).</div>' +
        '<label class="kec170-ch" style="width:100%;box-sizing:border-box;margin-bottom:7px"><input type="checkbox" id="kec170SEn"> Enable Separate Server Export Password</label>' +
        '<label class="kec170-ch" style="width:100%;box-sizing:border-box;margin-bottom:9px"><input type="checkbox" id="kec170SAo"> Firebase Admin Only (Staff Password Disabled)</label>' +
        '<label class="kec170-lbl">New Server Export Password</label><input type="password" id="kec170SPw" class="kec170-inp" placeholder="Type new password (min 4 chars)...">' +
        '<div id="kec170SErr" class="kec170-err"></div><div id="kec170SOk" class="kec170-ok"></div></div>' +
      '<div class="kec170-ft"><span id="kec170SMt" style="font-size:11px;color:#64748b">Loading...</span><div style="display:flex;gap:7px"><button type="button" id="kec170SC2" class="kec170-btn gh">Close</button><button type="button" id="kec170SSv" class="kec170-btn grn">💾 Save to Server</button></div></div></div>';
    document.body.appendChild(w);
    var en = document.getElementById('kec170SEn'), ao = document.getElementById('kec170SAo'), pw = document.getElementById('kec170SPw'), er = document.getElementById('kec170SErr'), ok = document.getElementById('kec170SOk'), mt = document.getElementById('kec170SMt'), cur = {};
    fetchServerCfg().then(function(c) { cur = c; en.checked = !!c.enabled; ao.checked = !!c.adminOnly; mt.textContent = c.updatedAt ? ('Updated: ' + c.updatedAt.slice(0, 16).replace('T', ' ')) : 'Firebase Admin Only'; });
    document.getElementById('kec170SC').onclick = document.getElementById('kec170SC2').onclick = function() { w.remove(); };
    document.getElementById('kec170SSv').onclick = async function() {
      er.style.display = ok.style.display = 'none'; var b = this; b.disabled = true; b.textContent = '⏳ Saving...';
      try {
        var np = (pw.value || '').trim(), h = cur.hash || '', slt = cur.salt || ('k_' + Date.now());
        if (np) { if (np.length < 4) throw new Error('Min 4 characters required.'); slt = 'k_' + Date.now(); h = await hashPwd(np, slt); }
        if (en.checked && !ao.checked && !h) throw new Error('Enable karne ke liye naya password daalein.');
        var cfg = { enabled: en.checked, adminOnly: ao.checked, hash: h, salt: slt };
        await saveServerCfg(cfg); cur = cfg; pw.value = '';
        ok.textContent = '✅ Saved to Firestore Server!'; ok.style.display = 'block'; mt.textContent = 'Saved now';
      } catch (e) { er.textContent = e.message || String(e); er.style.display = 'block'; }
      finally { b.disabled = false; b.textContent = '💾 Save to Server'; }
    };
  }

  function groupPeriodsByFY(periods) {
    var FY_MONS = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];
    var fyMap = {};
    (periods || []).forEach(function(pk) {
      var m = /^([A-Z]{3})-(\d{4})$/.exec(String(pk || '').trim().toUpperCase());
      if (!m) return;
      var mn = m[1], yr = parseInt(m[2], 10);
      var mi = FY_MONS.indexOf(mn);
      if (mi === -1 || !isFinite(yr)) return;
      var sy = (mn === 'JAN' || mn === 'FEB' || mn === 'MAR') ? (yr - 1) : yr;
      var fy = sy + '-' + String((sy + 1) % 100).padStart(2, '0');
      if (!fyMap[fy]) fyMap[fy] = [];
      if (fyMap[fy].indexOf(mn + '-' + yr) === -1) fyMap[fy].push(mn + '-' + yr);
    });
    var fys = Object.keys(fyMap).sort().reverse();
    fys.forEach(function(fy) {
      fyMap[fy].sort(function(a, b) {
        return FY_MONS.indexOf(a.slice(0, 3)) - FY_MONS.indexOf(b.slice(0, 3));
      });
    });
    return { fys: fys, fyMap: fyMap };
  }

  function openExportModal() {
    ensureCss();
    var old = document.getElementById('kec170Exp'); if (old) old.remove();
    var meta = getMeta();
    var cT = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : meta.types[0];
    var cB = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : meta.brands[0];
    var rawCM = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH).trim().toUpperCase() : '';
    var fyInfo = groupPeriodsByFY(meta.periods);
    var fys = fyInfo.fys, fyMap = fyInfo.fyMap;

    var initFy = fys[0] || '';
    var initSelected = {};
    var fullFyMatch = /^FULL_FY::(\d{4}-\d{2})$/.exec(rawCM);
    if (fullFyMatch && fyMap[fullFyMatch[1]]) {
      initFy = fullFyMatch[1];
      fyMap[initFy].forEach(function(mk) { initSelected[mk] = true; });
    } else if (/^[A-Z]{3}-\d{4}$/.test(rawCM)) {
      for (var fi = 0; fi < fys.length; fi++) {
        if (fyMap[fys[fi]].indexOf(rawCM) !== -1) { initFy = fys[fi]; break; }
      }
      initSelected[rawCM] = true;
    } else if (initFy && fyMap[initFy] && fyMap[initFy].length) {
      initSelected[fyMap[initFy][fyMap[initFy].length - 1]] = true;
    }
    var activeFy = initFy;

    var w = document.createElement('div'); w.id = 'kec170Exp'; w.className = 'kec170-bg';
    w.innerHTML =
      '<div class="kec170-card wide">' +
        '<div class="kec170-hd">' +
          '<div>' +
            '<div class="kec170-ttl">\uD83D\uDCCA KRITO Multi-Option Excel Export Center <span class="kec170-bdg grn">Full-Screen \u2022 8 Modes \u2022 10 Formats</span></div>' +
            '<div class="kec170-sub">Verified: ' + escH(AUTH_STATE.email) + (AUTH_STATE.isAdmin ? ' (Firebase Admin)' : ' (Server Export Access)') + '</div>' +
          '</div>' +
          '<div style="display:flex;gap:6px">' +
            (AUTH_STATE.isAdmin ? '<button type="button" id="kec170BtnSrv" class="kec170-btn drk sm">\u2699\uFE0F Server Password</button>' : '') +
            '<button type="button" id="kec170BtnLk" class="kec170-btn red sm">\uD83D\uDD12 Lock</button>' +
            '<button type="button" id="kec170BtnX" class="kec170-btn gh sm">\u2715</button>' +
          '</div>' +
        '</div>' +
        '<div class="kec170-bd">' +
          '<div class="kec170-ws">' +
            '<div class="kec170-left">' +
              '<div class="kec170-box">' +
                '<div style="margin-bottom:8px"><label class="kec170-lbl">1. Data Level</label><select id="kec170Lv" class="kec170-sel">' + LEVELS.map(function(l) { return '<option value="' + l[0] + '">' + escH(l[1]) + '</option>'; }).join('') + '</select></div>' +
                '<div style="margin-bottom:8px"><label class="kec170-lbl">2. Export Mode (8 Options)</label><select id="kec170Md" class="kec170-sel">' + MODES.map(function(m) { return '<option value="' + m[0] + '">' + escH(m[1]) + '</option>'; }).join('') + '</select></div>' +
                '<div><label class="kec170-lbl">3. Output File Format (10 Formats)</label><select id="kec170Fm" class="kec170-sel">' + FMTS.map(function(f) { return '<option value="' + f[0] + '">' + escH(f[1]) + '</option>'; }).join('') + '</select></div>' +
              '</div>' +
              '<div class="kec170-box">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px"><label class="kec170-lbl" style="margin:0">4. Data Types</label><button type="button" class="kec170-btn gh sm" data-sa="kT">All</button></div>' +
                '<div class="kec170-cw" style="margin-bottom:9px">' + meta.types.map(function(t) { return '<label class="kec170-ch' + (t === cT ? ' on' : '') + '"><input type="checkbox" name="kT" value="' + escH(t) + '"' + (t === cT ? ' checked' : '') + '>' + escH(t) + '</label>'; }).join('') + '</div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px"><label class="kec170-lbl" style="margin:0">5. Brands</label><button type="button" class="kec170-btn gh sm" data-sa="kB">All</button></div>' +
                '<div class="kec170-cw">' + meta.brands.map(function(b) { return '<label class="kec170-ch' + (b === cB ? ' on' : '') + '"><input type="checkbox" name="kB" value="' + escH(b) + '"' + (b === cB ? ' checked' : '') + '>' + escH(b) + '</label>'; }).join('') + '</div>' +
              '</div>' +
              '<div class="kec170-box">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:4px">' +
                  '<label class="kec170-lbl" style="margin:0">6. Financial Year (FY) &amp; Months</label>' +
                  '<div style="display:flex;gap:4px">' +
                    '<button type="button" id="kec170FyAll" class="kec170-btn pri sm">Select Full FY</button>' +
                    '<button type="button" id="kec170FyClr" class="kec170-btn gh sm">Clear</button>' +
                  '</div>' +
                '</div>' +
                '<div id="kec170FyTabs" class="kec170-fytabs">' +
                  fys.map(function(fy) {
                    return '<button type="button" class="kec170-fytab' + (fy === activeFy ? ' on' : '') + '" data-fy="' + escH(fy) + '">FY ' + escH(fy) + '<span class="cnt" data-fycnt="' + escH(fy) + '"></span></button>';
                  }).join('') +
                '</div>' +
                '<div id="kec170FyPanels">' +
                  fys.map(function(fy) {
                    return '<div class="kec170-mgrid" data-fypanel="' + escH(fy) + '" style="display:' + (fy === activeFy ? 'grid' : 'none') + '">' +
                      fyMap[fy].map(function(p) {
                        var on = !!initSelected[p];
                        return '<label class="kec170-ch' + (on ? ' on' : '') + '"><input type="checkbox" name="kP" value="' + escH(p) + '"' + (on ? ' checked' : '') + '>' + escH(p.slice(0, 3)) + ' ' + escH(p.slice(6)) + '</label>';
                      }).join('') +
                    '</div>';
                  }).join('') +
                '</div>' +
                '<div id="kec170SelBar" class="kec170-selbar"></div>' +
              '</div>' +
              '<div class="kec170-box">' +
                '<div class="kec170-g2" style="margin-bottom:8px">' +
                  '<div><label class="kec170-lbl">7. Manager / Cluster</label><select id="kec170Mg" class="kec170-sel"><option value="">All Managers</option>' + meta.managers.map(function(m) { return '<option value="' + escH(m) + '">' + escH(m) + '</option>'; }).join('') + '</select></div>' +
                  '<div><label class="kec170-lbl">8. Party Filter</label><input type="text" id="kec170Pt" class="kec170-inp" placeholder="Type party name..."></div>' +
                '</div>' +
                '<div id="kec170OptRow" style="display:flex;flex-wrap:wrap;gap:6px">' +
                  '<label class="kec170-ch on"><input type="checkbox" id="kec170Sub" checked> Auto-Subtotal Top Row</label>' +
                  '<label class="kec170-ch on" data-sumopt="1"><input type="checkbox" id="kec170Mrp" checked> MRP &amp; Disc</label>' +
                  '<label class="kec170-ch on" data-sumopt="1"><input type="checkbox" id="kec170Ly" checked> Compare LY %</label>' +
                  '<label class="kec170-ch on" data-sumopt="1"><input type="checkbox" id="kec170Hdr" checked> Active Headers</label>' +
                  '<label class="kec170-ch" data-sumopt="1"><input type="checkbox" id="kec170Pnd"> Pending Stores Sheet</label>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="kec170-right">' +
              '<div class="kec170-box pv">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px">' +
                  '<div class="kec170-lbl" style="margin:0">\uD83D\uDC41\uFE0F Live Data Preview (First 50 Rows)</div>' +
                  '<div id="kec170St" style="display:flex;gap:6px;flex-wrap:wrap"></div>' +
                '</div>' +
                '<div id="kec170Pw" class="kec170-pw"></div>' +
                '<div id="kec170EEr" class="kec170-err"></div>' +
                '<div id="kec170EOk" class="kec170-ok"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="kec170-ft">' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
            (ORIG_CSV ? '<button type="button" id="kec170Qcsv" class="kec170-btn gh sm">\u26A1 Quick Current View CSV</button>' : '') +
            '<span style="font-size:11px;color:#64748b;font-weight:600">Clean unformatted export \u2022 Instant Excel ready \u2022 Zero FY/Month double-count</span>' +
          '</div>' +
          '<div style="display:flex;gap:8px">' +
            '<button type="button" id="kec170Can" class="kec170-btn gh">Close</button>' +
            '<button type="button" id="kec170Dl" class="kec170-btn grn">\uD83D\uDCE5 Download Export File</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(w);

    function switchFyTab(fy) {
      activeFy = fy;
      w.querySelectorAll('.kec170-fytab').forEach(function(b) {
        b.classList.toggle('on', b.getAttribute('data-fy') === fy);
      });
      w.querySelectorAll('[data-fypanel]').forEach(function(p) {
        p.style.display = (p.getAttribute('data-fypanel') === fy) ? 'grid' : 'none';
      });
    }
    w.querySelectorAll('.kec170-fytab').forEach(function(b) {
      b.onclick = function() { switchFyTab(b.getAttribute('data-fy')); };
    });

    function updatePeriodIndicators() {
      fys.forEach(function(fy) {
        var panel = w.querySelector('[data-fypanel="' + fy + '"]');
        var cnt = panel ? panel.querySelectorAll('input[name="kP"]:checked').length : 0;
        var sp = w.querySelector('[data-fycnt="' + fy + '"]');
        if (sp) sp.textContent = cnt > 0 ? String(cnt) : '';
      });
      var sel = Array.from(w.querySelectorAll('input[name="kP"]:checked')).map(function(c) { return c.value; });
      var bar = w.querySelector('#kec170SelBar');
      if (bar) {
        if (!sel.length) {
          bar.innerHTML = '<span style="font-size:11px;color:#b91c1c;font-weight:700">\u26A0\uFE0F Koi month selected nahi hai (kam se kam 1 month tick karein).</span>';
        } else {
          bar.innerHTML = '<span style="font-size:10.5px;font-weight:800;color:#475569;">Selected (' + sel.length + '):</span> ' +
            sel.slice(0, 8).map(function(p) { return '<span class="kec170-bdg pur">' + escH(p) + '</span>'; }).join('') +
            (sel.length > 8 ? '<span class="kec170-bdg">+' + (sel.length - 8) + ' more</span>' : '');
        }
      }
      var isRaw = (document.getElementById('kec170Lv').value === 'COMPILED_RAW');
      w.querySelectorAll('[data-sumopt="1"]').forEach(function(el) {
        el.style.display = isRaw ? 'none' : 'inline-flex';
      });
    }

    var fyAllBtn = w.querySelector('#kec170FyAll');
    if (fyAllBtn) fyAllBtn.onclick = function() {
      var panel = w.querySelector('[data-fypanel="' + activeFy + '"]');
      if (!panel) return;
      var cbs = Array.from(panel.querySelectorAll('input[name="kP"]'));
      var allOn = cbs.every(function(c) { return c.checked; });
      cbs.forEach(function(c) { c.checked = !allOn; });
      w.dispatchEvent(new Event('change', { bubbles: true }));
    };
    var fyClrBtn = w.querySelector('#kec170FyClr');
    if (fyClrBtn) fyClrBtn.onclick = function() {
      w.querySelectorAll('input[name="kP"]').forEach(function(c) { c.checked = false; });
      w.dispatchEvent(new Event('change', { bubbles: true }));
    };

    var last = null;
    function getO() {
      var gc = function(n) { return Array.from(w.querySelectorAll('input[name="' + n + '"]:checked')).map(function(c) { return c.value; }); };
      return { mode: document.getElementById('kec170Md').value, fmt: document.getElementById('kec170Fm').value, types: gc('kT'), brands: gc('kB'), periods: gc('kP'), level: document.getElementById('kec170Lv').value, mgr: document.getElementById('kec170Mg').value, party: document.getElementById('kec170Pt').value, sub: document.getElementById('kec170Sub').checked, mrp: document.getElementById('kec170Mrp').checked, ly: document.getElementById('kec170Ly').checked, hdrs: document.getElementById('kec170Hdr').checked, pendSheet: document.getElementById('kec170Pnd').checked };
    }
    function refresh() {
      w.querySelectorAll('.kec170-ch input[type="checkbox"]').forEach(function(c) { c.closest('.kec170-ch').classList.toggle('on', c.checked); });
      updatePeriodIndicators();
      var o = getO();
      if (o.level === 'COMPILED_RAW') return;
      var b = buildSheets(o); last = { o: o, b: b };
      var totQty = 0, totNet = 0;
      if (b.sheets.length) {
        var s0t = b.sheets[0];
        var qi = s0t.headers.findIndex(function(h) { return /^qty$/i.test(String(h || '').trim()); });
        var ni = s0t.headers.findIndex(function(h) { return /^(net|sale|saleval|net sale|net amount)$/i.test(String(h || '').trim()); });
        b.sheets.forEach(function(sh) {
          sh.rows.forEach(function(r) {
            if (qi >= 0) totQty += numV(r[qi]);
            if (ni >= 0) totNet += numV(r[ni]);
          });
        });
      }
      document.getElementById('kec170St').innerHTML =
        '<span class="kec170-bdg">\uD83D\uDCD1 Sheets: ' + b.sheets.length + '</span>' +
        '<span class="kec170-bdg grn">\uD83D\uDCCB Rows: ' + b.totalRows.toLocaleString('en-IN') + '</span>' +
        (totQty ? '<span class="kec170-bdg pur">Qty: ' + Math.round(totQty).toLocaleString('en-IN') + '</span>' : '') +
        (totNet ? '<span class="kec170-bdg grn">Net: \u20B9' + Math.round(totNet).toLocaleString('en-IN') + '</span>' : '') +
        '<span class="kec170-bdg amb">\u23F3 Pending: ' + b.pendingCount + '</span>';
      var pw = document.getElementById('kec170Pw');
      if (!b.sheets.length || !b.sheets[0].rows.length) { pw.innerHTML = '<div style="padding:24px;text-align:center;color:#64748b;font-size:12.5px;font-weight:700">Selected filters ke liye koi row nahi mili.</div>'; return; }
      var s0 = b.sheets[0];
      var subCells0 = s0.headers.map(function(h, ci) {
        if (ci === 0) return 'TOTAL (' + s0.rows.length.toLocaleString('en-IN') + ' Rows)';
        if (s0.nc && s0.nc[h]) return sumCol(s0, ci).toLocaleString('en-IN', { maximumFractionDigits: 2 });
        return '';
      });
      pw.innerHTML = '<table class="kec170-tbl" data-krito-skip-sub="1"><thead><tr class="k98-own-sub">' + subCells0.map(function(v) { return '<th>' + escH(v) + '</th>'; }).join('') + '</tr><tr class="k98-hdr-row">' + s0.headers.map(function(h) { return '<th>' + escH(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        s0.rows.slice(0, 50).map(function(r) { return '<tr>' + r.map(function(c) { return '<td>' + escH(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    }
    w.addEventListener('change', refresh);
    document.getElementById('kec170Pt').addEventListener('input', refresh);
    w.querySelectorAll('[data-sa]').forEach(function(b) {
      b.onclick = function() {
        var cbs = Array.from(w.querySelectorAll('input[name="' + b.getAttribute('data-sa') + '"]'));
        var all = cbs.every(function(c) { return c.checked; });
        cbs.forEach(function(c, i) { c.checked = all ? (i === 0) : true; });
        w.dispatchEvent(new Event('change', { bubbles: true }));
      };
    });
    document.getElementById('kec170BtnX').onclick = document.getElementById('kec170Can').onclick = function() { w.remove(); };
    w.onclick = function(ev) { if (ev.target === w) w.remove(); };
    document.getElementById('kec170BtnLk').onclick = function() { AUTH_STATE = { unlocked: false, isAdmin: false, email: '', idToken: '' }; w.remove(); };
    var sb = document.getElementById('kec170BtnSrv'); if (sb) sb.onclick = openServerSettings;
    var qb = document.getElementById('kec170Qcsv'); if (qb && ORIG_CSV) qb.onclick = function() { ORIG_CSV(); };

    document.getElementById('kec170Dl').onclick = async function() {
      var btn = this, er = document.getElementById('kec170EEr'), ok = document.getElementById('kec170EOk');
      er.style.display = ok.style.display = 'none';
      if (!last) refresh();
      var o = last.o, b = last.b;
      if (!b.sheets.length || !b.totalRows) { er.textContent = 'Export ke liye kam se kam 1 row honi chahiye.'; er.style.display = 'block'; return; }
      var fm = FMTS.find(function(f) { return f[0] === o.fmt; }) || FMTS[0];
      var bn = 'KRITO_' + (o.types.length === 1 ? o.types[0] : 'MULTI') + '_' + (o.brands.length === 1 ? o.brands[0].replace(/\s+/g, '_') : 'MULTI') + '_' + (o.periods.length === 1 ? o.periods[0].replace(/[:\s]+/g, '_') : 'MULTI') + '_' + new Date().toISOString().slice(0, 10);
      btn.disabled = true; var ot = btn.textContent; btn.textContent = '⏳ Generating...';
      try {
        if (o.mode === 'SeparatePartyFiles') {
          var JSZip = await ensureZip(), zip = new JSZip();
          for (var i = 0; i < b.sheets.length; i++) {
            var sh = b.sheets[i], pb = await makeBlob([sh], o.fmt, sh.name, o.sub);
            var sf = (sh.raw || sh.name).replace(/[^A-Za-z0-9_\- ]+/g, '_').trim().slice(0, 60) || ('Party_' + (i + 1));
            zip.file(sf + '.' + fm[2], pb);
          }
          dlBlob(await zip.generateAsync({ type: 'blob' }), bn + '_Party_Files.zip');
          ok.textContent = '✅ ZIP Downloaded (' + b.sheets.length + ' party files .' + fm[2] + ')!';
        } else {
          dlBlob(await makeBlob(b.sheets, o.fmt, bn, o.sub), bn + '.' + fm[2]);
          ok.textContent = '✅ Downloaded: ' + bn + '.' + fm[2] + ' (' + b.sheets.length + ' sheet(s), ' + b.totalRows + ' rows)!';
        }
        ok.style.display = 'block';
      } catch (e) { er.textContent = 'Export Error: ' + (e.message || String(e)); er.style.display = 'block'; }
      finally { btn.disabled = false; btn.textContent = ot; }
    };
    refresh();
  }

  function openExportWithAuth() { openAuthGate(openExportModal); }
  window.openKritoMultiOptionExportV16170 = openExportWithAuth;
  window.downloadLiveCsv = openExportWithAuth;
  window.downloadLiveCsv._v16170ExportCenter = true;

  function upgradeBtn() {
    var btns = document.querySelectorAll('button[onclick*="downloadLiveCsv"]');
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].getAttribute('data-kec170') === '1') continue;
      btns[i].setAttribute('data-kec170', '1');
      btns[i].title = 'Server-Locked Multi-Option Excel Export Center (8 Modes • 10 Formats)';
      btns[i].innerHTML = '🔐 Export ▾';
    }
  }
  if (typeof window.renderApp === 'function' && !window.renderApp._v16170ExportCenter) {
    var oR = window.renderApp;
    window.renderApp = function() { var r = oR.apply(this, arguments); upgradeBtn(); return r; };
    window.renderApp._v16170ExportCenter = true;
  }
  setTimeout(upgradeBtn, 400);
  setTimeout(upgradeBtn, 1500);
})();
