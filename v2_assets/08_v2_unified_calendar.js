(function installKritoUnifiedCalendarEngineV1695() {
  if (window._kritoUnifiedCalV1695Installed) return;
  window._kritoUnifiedCalV1695Installed = true;

  // Silence any legacy calendar patch flags permanently
  window._kritoV1671CalendarInstalled = true;
  window._kritoV1672CalRangeInstalled = true;
  window._kritoV1673CalLyFixInstalled = true;
  window._kritoV1674PureCalModeInstalled = true;
  window._kritoV1675CalMultiTickInstalled = true;

  var MON_UP = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var MON_SHORT = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var FY_ORDER = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR'];
  var WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  var STATE = {
    open: false,
    // Applied state: 'SINGLE' | 'MULTI' | 'RANGE'
    mode: 'SINGLE',
    months: [],      // applied multi-month keys (e.g. ['DEC-2026','NOV-2026'])
    fromIso: '',     // applied YYYY-MM-DD
    toIso: '',       // applied YYYY-MM-DD
    // Draft state inside modal
    draftFy: '',
    draftViewMonth: '', // e.g. 'DEC-2026'
    draftMode: 'SINGLE', // 'SINGLE' | 'FULL_FY' | 'MULTI' | 'RANGE'
    draftSingleKey: '',  // e.g. 'DEC-2026' or 'FULL_FY::2026-27'
    draftMonths: [],     // ticked months for MULTI
    draftFrom: '',
    draftTo: '',
    lastBrandType: '',
    patching: false
  };
  window._kritoUnifiedCalV1695 = STATE;

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s)
      .replace(/[-\u2013\u2014]?\s*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN|US\s*POLO|USPA|GAP|COLOUR\s*PLUS|JACK\s*&?\s*JONES)\s*\)\s*$/g, '')
      .replace(/[-\u2013\u2014]\s*$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function compKey(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) {
    var n = Math.round(Number(v) || 0);
    return (n < 0 ? '-' : '') + '\u20B9' + Math.abs(n).toLocaleString('en-IN');
  }
  function fmtCompact(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '\u20B9' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '\u20B9' + (a / 100000).toFixed(1) + 'L';
    if (a >= 1000) return sg + '\u20B9' + (a / 1000).toFixed(1) + 'k';
    return sg + '\u20B9' + Math.round(a);
  }
  function fmtIsoNice(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!m) return String(iso || '');
    return m[3] + ' ' + (MON_SHORT[parseInt(m[2], 10)] || m[2]) + ' ' + m[1];
  }
  function shiftIsoYear(iso, delta) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!m) return '';
    var ny = parseInt(m[1], 10) + delta;
    var mm = parseInt(m[2], 10);
    var dd = Math.min(parseInt(m[3], 10), new Date(ny, mm, 0).getDate());
    return ny + '-' + pad2(mm) + '-' + pad2(dd);
  }
  function parseMonKey(pk) {
    var m = /^([A-Z]{3})-(\d{4})$/.exec(String(pk || '').trim().toUpperCase());
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function monKeyToFy(pk) {
    if (!pk) return '';
    if (String(pk).indexOf('FULL_FY::') === 0) return String(pk).slice(9);
    var p = parseMonKey(pk);
    if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftMonKey(pk, delta) {
    var p = parseMonKey(pk);
    return p ? (p.mon3 + '-' + (p.year + delta)) : '';
  }
  function getFyMonthsList(fy) {
    var m = /^(\d{4})-(\d{2})$/.exec(String(fy || '').trim());
    if (!m) return [];
    var y1 = parseInt(m[1], 10), y2 = y1 + 1;
    return FY_ORDER.map(function(mo) {
      return mo + '-' + (MON_NUM[mo] <= 3 ? y2 : y1);
    });
  }
  function sortMonsDesc(arr) {
    return arr.slice().sort(function(a, b) {
      var pa = parseMonKey(a), pb = parseMonKey(b);
      if (pa && pb) return (pb.year * 100 + pb.monNum) - (pa.year * 100 + pa.monNum);
      return String(b).localeCompare(String(a));
    });
  }
  function growthBadgeHtml(cy, ly) {
    cy = Number(cy) || 0; ly = Number(ly) || 0;
    if (ly <= 0 && cy > 0) return '<span class="gr-new">\u2605 NEW</span>';
    if (ly <= 0 && cy <= 0) return '<span class="gr-flat">0.0%</span>';
    var pct = ((cy - ly) / Math.abs(ly)) * 100;
    return '<span class="' + (pct >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (pct >= 0 ? '\u25B2 +' : '\u25BC ') + pct.toFixed(1) + '%</span>';
  }

  function getActiveType() { return (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE) : 'TERTIARY'; }
  function getActiveBrand() { return (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? String(ACTIVE_BRAND) : 'ARROW'; }
  function getActiveMonth() { return (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : ''; }
  function isCompareLyOn() {
    var rights = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights) ? ACTIVE_LINK.rights : {};
    return !!(rights.allowCompareLY && typeof COMPARE_LY_ENABLED !== 'undefined' && COMPARE_LY_ENABLED);
  }
  function getBrandPeriods() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
    var dt = getActiveType(), br = getActiveBrand();
    var ds = (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[dt]) || (dt === 'TERTIARY' ? LIVE_PAYLOAD.brands : null) || {};
    return ds[br] || {};
  }
  function getAvailableFysAndMonths() {
    var bp = getBrandPeriods();
    var keys = Object.keys(bp);
    var fyMap = {};
    var months = [];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (k.indexOf('FULL_FY::') === 0) {
        var f = k.slice(9);
        if (!fyMap[f]) fyMap[f] = { fy: f, hasFullFy: false, months: [] };
        fyMap[f].hasFullFy = true;
      } else if (parseMonKey(k)) {
        months.push(k);
        var fy = (bp[k] && bp[k].year2) ? String(bp[k].year2) : monKeyToFy(k);
        if (fy) {
          if (!fyMap[fy]) fyMap[fy] = { fy: fy, hasFullFy: false, months: [] };
          fyMap[fy].months.push(k);
        }
      }
    }
    var fys = Object.keys(fyMap).sort().reverse();
    fys.forEach(function(f) { fyMap[f].months = sortMonsDesc(fyMap[f].months); });
    return { bp: bp, fys: fys, fyMap: fyMap, allMonths: sortMonsDesc(months) };
  }

  function getActiveClusterAndPartyFilter() {
    var cluster = '', party = '';
    var gf = window._kritoGlobalFilterStateV1637 || window._kritoGlobalFilterV1637 || null;
    if (gf) {
      if (gf.cluster) cluster = normUp(gf.cluster);
      if (gf.party) party = String(gf.party).trim().toLowerCase();
    }
    return { cluster: cluster, party: party };
  }

  function getMgrRenameMap() {
    var map = {};
    try {
      var raw = localStorage.getItem('krito_mgr_merge_v1663');
      if (raw) {
        var st = JSON.parse(raw);
        if (st && st.active && Array.isArray(st.rules)) {
          st.rules.forEach(function(r) {
            if (!r || !r.target || !Array.isArray(r.sources)) return;
            var tgt = String(r.target).trim();
            r.sources.forEach(function(s) { map[normUp(s)] = tgt; });
          });
        }
      }
    } catch (e) {}
    return map;
  }

  function canonicalMgr(m, renameMap) {
    var s = String(m || 'Unassigned').trim() || 'Unassigned';
    var up = normUp(s);
    return (renameMap && renameMap[up]) ? renameMap[up] : s;
  }

  function storePassesFilter(partyName, mgrName, flt) {
    if (flt.cluster && flt.cluster !== 'ALL' && normUp(mgrName) !== flt.cluster) return false;
    if (flt.party && String(partyName || '').toLowerCase().indexOf(flt.party) === -1) return false;
    return true;
  }

  // =========================================================================
  // 1. EXACT AGGREGATION ENGINES (MULTI-MONTH & CUSTOM DATE RANGE)
  // =========================================================================
  function aggregateMonthsList(monthKeys, flt) {
    var bp = getBrandPeriods();
    var rMap = getMgrRenameMap();
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, byMgr: {}, byStore: {}, storeNameByComp: {} };
    for (var i = 0; i < monthKeys.length; i++) {
      var pObj = bp[monthKeys[i]];
      if (!pObj || !Array.isArray(pObj.stores)) continue;
      for (var si = 0; si < pObj.stores.length; si++) {
        var st = pObj.stores[si];
        var pn = String(st.party || '').trim();
        var mn = canonicalMgr(st.manager, rMap);
        if (!storePassesFilter(pn, mn, flt)) continue;
        var q = Number(st.qty) || 0, n = Number(st.net) || 0, m = Number(st.mrp) || 0;
        var d = (st.disc != null) ? (Number(st.disc) || 0) : Math.max(0, m - n);
        out.qty += q; out.net += n; out.mrp += m; out.disc += d;

        var mk = normUp(mn);
        if (!out.byMgr[mk]) out.byMgr[mk] = { name: mn, qty: 0, net: 0, mrp: 0, disc: 0 };
        out.byMgr[mk].qty += q; out.byMgr[mk].net += n; out.byMgr[mk].mrp += m; out.byMgr[mk].disc += d;

        var sk = compKey(pn);
        if (!out.byStore[sk]) out.byStore[sk] = { name: pn, mgr: mn, qty: 0, net: 0, mrp: 0, disc: 0 };
        out.byStore[sk].qty += q; out.byStore[sk].net += n; out.byStore[sk].mrp += m; out.byStore[sk].disc += d;
        out.storeNameByComp[sk] = pn;
      }
    }
    out.discPct = out.mrp > 0 ? (out.disc / out.mrp) * 100 : 0;
    return out;
  }

  function iterateIsoDates(fromIso, toIso, cb) {
    var f = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fromIso);
    var t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(toIso);
    if (!f || !t) return;
    var d1 = new Date(parseInt(f[1], 10), parseInt(f[2], 10) - 1, parseInt(f[3], 10));
    var d2 = new Date(parseInt(t[1], 10), parseInt(t[2], 10) - 1, parseInt(t[3], 10));
    if (d1 > d2) { var tmp = d1; d1 = d2; d2 = tmp; }
    var guard = 0;
    for (var cur = new Date(d1.getTime()); cur <= d2 && guard < 400; cur.setDate(cur.getDate() + 1), guard++) {
      var y = cur.getFullYear(), m = cur.getMonth() + 1, d = cur.getDate();
      cb(MON_UP[m] + '-' + y, d, y + '-' + pad2(m) + '-' + pad2(d));
    }
  }

  function aggregateDateRange(fromIso, toIso, flt) {
    var bp = getBrandPeriods();
    var rMap = getMgrRenameMap();
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, byMgr: {}, byStore: {}, byDay: {}, hasDaily: false };
    var daysByMonth = {};
    iterateIsoDates(fromIso, toIso, function(mk, dn, iso) {
      if (!daysByMonth[mk]) daysByMonth[mk] = {};
      daysByMonth[mk][dn] = iso;
    });

    Object.keys(daysByMonth).forEach(function(mk) {
      var pObj = bp[mk];
      if (!pObj) return;
      var daySet = daysByMonth[mk];

      // Build party->manager map from pObj.stores
      var pMgrMap = {};
      (pObj.stores || []).forEach(function(st) {
        pMgrMap[compKey(st.party)] = canonicalMgr(st.manager, rMap);
      });

      var usedUnitDaily = false;
      if (pObj.unitDaily && typeof pObj.unitDaily === 'object') {
        var uKeys = Object.keys(pObj.unitDaily);
        if (uKeys.length > 0) {
          usedUnitDaily = true;
          out.hasDaily = true;
          for (var ui = 0; ui < uKeys.length; ui++) {
            var uFull = uKeys[ui];
            var pPart = uFull.split('||')[0] || uFull;
            var pComp = compKey(pPart);
            var mn = pMgrMap[pComp] || 'Unassigned';
            if (!storePassesFilter(pPart, mn, flt)) continue;
            var uDays = pObj.unitDaily[uFull];
            if (!uDays || typeof uDays !== 'object') continue;
            Object.keys(uDays).forEach(function(dk) {
              var dn = parseInt(dk, 10);
              if (!daySet[dn]) return;
              var rec = uDays[dk];
              if (!rec) return;
              var q = Number(rec.qty != null ? rec.qty : rec[0]) || 0;
              var n = Number(rec.net != null ? rec.net : rec[1]) || 0;
              var m = Number(rec.mrp != null ? rec.mrp : rec[2]) || 0;
              var d = (rec.disc != null) ? (Number(rec.disc) || 0) : Math.max(0, m - n);
              out.qty += q; out.net += n; out.mrp += m; out.disc += d;

              var mUp = normUp(mn);
              if (!out.byMgr[mUp]) out.byMgr[mUp] = { name: mn, qty: 0, net: 0, mrp: 0, disc: 0 };
              out.byMgr[mUp].qty += q; out.byMgr[mUp].net += n; out.byMgr[mUp].mrp += m; out.byMgr[mUp].disc += d;

              if (!out.byStore[pComp]) out.byStore[pComp] = { name: pPart, mgr: mn, qty: 0, net: 0, mrp: 0, disc: 0 };
              out.byStore[pComp].qty += q; out.byStore[pComp].net += n; out.byStore[pComp].mrp += m; out.byStore[pComp].disc += d;

              var iso = daySet[dn];
              if (!out.byDay[iso]) out.byDay[iso] = { qty: 0, net: 0, mrp: 0 };
              out.byDay[iso].qty += q; out.byDay[iso].net += n; out.byDay[iso].mrp += m;
            });
          }
        }
      }

      if (!usedUnitDaily && pObj.daily && typeof pObj.daily === 'object') {
        out.hasDaily = true;
        Object.keys(pObj.daily).forEach(function(dk) {
          var dn = parseInt(dk, 10);
          if (!daySet[dn]) return;
          var rec = pObj.daily[dk];
          if (!rec) return;
          var q = Number(rec.qty != null ? rec.qty : rec[0]) || 0;
          var n = Number(rec.net != null ? rec.net : rec[1]) || 0;
          var m = Number(rec.mrp != null ? rec.mrp : rec[2]) || 0;
          var d = Math.max(0, m - n);
          out.qty += q; out.net += n; out.mrp += m; out.disc += d;
          var iso = daySet[dn];
          if (!out.byDay[iso]) out.byDay[iso] = { qty: 0, net: 0, mrp: 0 };
          out.byDay[iso].qty += q; out.byDay[iso].net += n; out.byDay[iso].mrp += m;
        });
      }
    });

    out.discPct = out.mrp > 0 ? (out.disc / out.mrp) * 100 : 0;
    return out;
  }

  function getMonthDaySummaryMap(monKey, flt) {
    var p = parseMonKey(monKey);
    if (!p) return {};
    var lastD = new Date(p.year, p.monNum, 0).getDate();
    var res = aggregateDateRange(p.year + '-' + pad2(p.monNum) + '-01', p.year + '-' + pad2(p.monNum) + '-' + pad2(lastD), flt);
    return res.byDay || {};
  }

  // =========================================================================
  // 2. CSS + CLEAN UNIFIED TOP BAR BUTTON (HIDES LEGACY DUPLICATES)
  // =========================================================================
  function ensureCss() {
    if (document.getElementById('kritoUnifiedCalCssV1695')) return;
    var st = document.createElement('style');
    st.id = 'kritoUnifiedCalCssV1695';
    st.textContent = [
      '#kritoTopCalWrapV1648, #kritoUnifiedCalBtnV1671, #kritoCalActiveStripV1671, #kritoMultiCalStripV1675, #kritoCalActiveStripV1648 { display:none !important; }',
      'select.ctrl-select[data-k95-hidden="1"] { display:none !important; }',
      '#kritoUnifiedCalBtnV1695 { display:inline-flex; align-items:center; gap:7px; padding:7px 13px; border-radius:9px; border:1.5px solid #38bdf8; background:#ffffff; color:#0f172a; font-size:12px; font-weight:800; cursor:pointer; box-shadow:0 2px 8px rgba(15,23,42,0.12); transition:0.15s; white-space:nowrap; }',
      '#kritoUnifiedCalBtnV1695:hover { background:#f0f9ff; border-color:#0284c7; }',
      '#kritoUnifiedCalBtnV1695.is-filtered { background:linear-gradient(135deg,#0284c7,#2563eb); color:#ffffff; border-color:#7dd3fc; }',
      '#kritoUnifiedCalBtnV1695 .k95-fy { background:#fef3c7; color:#92400e; padding:1px 7px; border-radius:6px; font-size:10.5px; font-weight:900; }',
      '#kritoUnifiedCalBtnV1695.is-filtered .k95-fy { background:rgba(255,255,255,0.22); color:#ffffff; }',
      '#kritoCalBannerV1695 { margin:8px 0 10px 0; padding:8px 14px; border-radius:10px; background:linear-gradient(90deg,#1e3a8a,#2563eb); color:#ffffff; display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; font-size:12px; font-weight:800; box-shadow:0 4px 14px rgba(37,99,235,0.24); }',
      '#kritoCalBannerV1695 button { background:#ef4444; color:#fff; border:none; padding:4px 12px; border-radius:7px; font-size:11.5px; font-weight:800; cursor:pointer; }',
      '#kritoCalModalV1695 { position:fixed; inset:0; z-index:100140; background:rgba(15,23,42,0.74); backdrop-filter:blur(4px); display:none; align-items:center; justify-content:center; padding:12px; font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif; }',
      '#kritoCalModalV1695.is-open { display:flex; }',
      '.k95-card { width:100%; max-width:740px; max-height:92vh; background:#ffffff; border-radius:14px; overflow:hidden; box-shadow:0 24px 64px rgba(0,0,0,0.45); display:flex; flex-direction:column; border:1.5px solid #cbd5e1; }',
      '.k95-hd { background:linear-gradient(135deg,#0f172a,#1e3a8a); color:#ffffff; padding:12px 16px; display:flex; align-items:center; justify-content:space-between; gap:10px; }',
      '.k95-bd { padding:13px 16px; overflow:auto; flex:1; background:#f8fafc; display:flex; flex-direction:column; gap:11px; }',
      '.k95-ft { padding:10px 16px; background:#ffffff; border-top:1px solid #e2e8f0; display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; }',
      '.k95-sec { background:#ffffff; border:1px solid #e2e8f0; border-radius:10px; padding:10px 12px; }',
      '.k95-sec-lbl { font-size:10.5px; font-weight:900; color:#475569; text-transform:uppercase; letter-spacing:0.03em; margin-bottom:7px; display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; }',
      '.k95-row { display:flex; flex-wrap:wrap; gap:6px; align-items:center; }',
      '.k95-fy-btn { padding:5px 11px; border-radius:8px; border:1.5px solid #cbd5e1; background:#f8fafc; color:#1e293b; font-size:11.5px; font-weight:800; cursor:pointer; }',
      '.k95-fy-btn.on { background:#1e3a8a; color:#ffffff; border-color:#1e3a8a; }',
      '.k95-fullfy-btn { padding:5px 11px; border-radius:8px; border:1.5px solid #f59e0b; background:#fffbeb; color:#92400e; font-size:11.5px; font-weight:800; cursor:pointer; }',
      '.k95-fullfy-btn.on { background:#d97706; color:#ffffff; border-color:#b45309; }',
      '.k95-mgrid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; }',
      '@media(max-width:600px){ .k95-mgrid { grid-template-columns:repeat(3,minmax(0,1fr)); } }',
      '.k95-mcell { display:flex; align-items:center; justify-content:space-between; gap:4px; padding:6px 8px; border-radius:8px; border:1.5px solid #e2e8f0; background:#ffffff; font-size:11.5px; font-weight:800; color:#1e293b; cursor:pointer; }',
      '.k95-mcell:hover { border-color:#38bdf8; background:#f0f9ff; }',
      '.k95-mcell.on { border-color:#0284c7; background:#e0f2fe; color:#0c4a6e; }',
      '.k95-mcell.multi { border-color:#7c3aed; background:#ede9fe; color:#4c1d95; }',
      '.k95-mcell.dis { opacity:0.4; cursor:not-allowed; background:#f1f5f9; }',
      '.k95-mchk { width:14px; height:14px; accent-color:#7c3aed; cursor:pointer; margin:0; }',
      '.k95-dgrid { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:4px; }',
      '.k95-wd { text-align:center; font-size:10px; font-weight:800; color:#64748b; padding:2px 0; }',
      '.k95-day { min-height:42px; padding:4px; border-radius:7px; border:1px solid #e2e8f0; background:#ffffff; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; font-size:11.5px; font-weight:800; color:#0f172a; }',
      '.k95-day:hover { border-color:#0284c7; background:#f0f9ff; }',
      '.k95-day.has-sale { background:#f0fdf4; border-color:#86efac; }',
      '.k95-day.in-rng { background:#dbeafe; border-color:#3b82f6; color:#1e3a8a; }',
      '.k95-day.edge { background:linear-gradient(135deg,#0284c7,#2563eb); color:#ffffff; border-color:#1d4ed8; }',
      '.k95-day .k95-dq { font-size:9px; font-weight:700; color:#047857; margin-top:1px; }',
      '.k95-day.edge .k95-dq { color:#e0f2fe; }',
      '.k95-inp { padding:5px 8px; border-radius:7px; border:1.5px solid #cbd5e1; font-size:11.5px; font-weight:700; color:#0f172a; }',
      '.k95-qbtn { padding:4px 9px; border-radius:7px; border:1px solid #cbd5e1; background:#f1f5f9; color:#334155; font-size:10.5px; font-weight:800; cursor:pointer; }',
      '.k95-qbtn:hover { background:#e2e8f0; }',
      '.k95-apply { padding:8px 18px; border-radius:8px; border:none; background:linear-gradient(135deg,#059669,#10b981); color:#ffffff; font-size:12px; font-weight:900; cursor:pointer; box-shadow:0 3px 10px rgba(5,150,105,0.3); }',
      '.k95-cancel { padding:7px 13px; border-radius:8px; border:1px solid #cbd5e1; background:#ffffff; color:#334155; font-size:11.5px; font-weight:800; cursor:pointer; }'
    ].join('\n');
    document.head.appendChild(st);
  }

  function formatButtonDisplay() {
    var curM = getActiveMonth();
    var curFy = monKeyToFy(curM) || (typeof ACTIVE_YEAR2 !== 'undefined' && ACTIVE_YEAR2 !== 'ALL' ? String(ACTIVE_YEAR2) : '');
    if (STATE.mode === 'RANGE' && STATE.fromIso && STATE.toIso) {
      var rTxt = (STATE.fromIso === STATE.toIso)
        ? fmtIsoNice(STATE.fromIso)
        : (fmtIsoNice(STATE.fromIso).slice(0, 6) + ' \u2013 ' + fmtIsoNice(STATE.toIso));
      return { fy: 'DATE', main: rTxt, filtered: true };
    }
    if (STATE.mode === 'MULTI' && STATE.months.length > 1) {
      var ms = sortMonsDesc(STATE.months);
      var lbl = ms.length <= 2 ? ms.join(' + ') : (ms.length + ' Months (' + ms[ms.length - 1] + '..' + ms[0] + ')');
      return { fy: 'MULTI', main: lbl, filtered: true };
    }
    if (curM.indexOf('FULL_FY::') === 0) {
      return { fy: 'FULL FY', main: curM.slice(9), filtered: false };
    }
    return { fy: curFy ? ('FY ' + curFy) : 'PERIOD', main: curM || 'Select Month', filtered: false };
  }

  function mountUnifiedTopBarButton() {
    ensureCss();
    var sels = document.querySelectorAll('select.ctrl-select');
    var monSel = null, fySel = null;
    for (var i = 0; i < sels.length; i++) {
      var oc = String(sels[i].getAttribute('onchange') || '');
      if (oc.indexOf('ACTIVE_YEAR2') !== -1) fySel = sels[i];
      else if (oc.indexOf('ACTIVE_MONTH') !== -1) monSel = sels[i];
    }
    var anchor = monSel || fySel;
    if (!anchor || !anchor.parentElement) return;
    if (fySel) fySel.setAttribute('data-k95-hidden', '1');
    if (monSel) monSel.setAttribute('data-k95-hidden', '1');

    var btn = document.getElementById('kritoUnifiedCalBtnV1695');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'kritoUnifiedCalBtnV1695';
      anchor.insertAdjacentElement('afterend', btn);
    } else if (btn.previousElementSibling !== anchor) {
      anchor.insertAdjacentElement('afterend', btn);
    }

    var disp = formatButtonDisplay();
    btn.className = disp.filtered ? 'is-filtered' : '';
    btn.title = 'Click to select FY, Single Month, Full FY, Multiple Months, or Custom Date Range';
    btn.innerHTML = '\uD83D\uDCC5 <span class="k95-fy">' + esc(disp.fy) + '</span> <span>' + esc(disp.main) + '</span> \u25BE';
  }

  // =========================================================================
  // 3. MODAL RENDERER (FY + SINGLE/MULTI MONTH + VISUAL DATE RANGE)
  // =========================================================================
  function ensureModalRoot() {
    var r = document.getElementById('kritoCalModalV1695');
    if (!r) {
      r = document.createElement('div');
      r.id = 'kritoCalModalV1695';
      document.body.appendChild(r);
    }
    return r;
  }

  function initDraftFromCurrent() {
    var meta = getAvailableFysAndMonths();
    var curM = getActiveMonth();
    var curFy = monKeyToFy(curM) || meta.fys[0] || '';
    STATE.draftFy = curFy;
    STATE.draftViewMonth = parseMonKey(curM) ? curM : ((meta.fyMap[curFy] && meta.fyMap[curFy].months[0]) || meta.allMonths[0] || '');

    if (STATE.mode === 'RANGE' && STATE.fromIso && STATE.toIso) {
      STATE.draftMode = 'RANGE';
      STATE.draftFrom = STATE.fromIso;
      STATE.draftTo = STATE.toIso;
      STATE.draftMonths = [];
      var mEnd = parseMonKey(MON_UP[parseInt(STATE.toIso.slice(5, 7), 10)] + '-' + STATE.toIso.slice(0, 4));
      if (mEnd) {
        var mkEnd = mEnd.mon3 + '-' + mEnd.year;
        if (meta.bp[mkEnd]) { STATE.draftViewMonth = mkEnd; STATE.draftFy = monKeyToFy(mkEnd); }
      }
    } else if (STATE.mode === 'MULTI' && STATE.months.length > 1) {
      STATE.draftMode = 'MULTI';
      STATE.draftMonths = STATE.months.slice();
      STATE.draftFrom = ''; STATE.draftTo = '';
    } else if (curM.indexOf('FULL_FY::') === 0) {
      STATE.draftMode = 'FULL_FY';
      STATE.draftSingleKey = curM;
      STATE.draftMonths = [];
      STATE.draftFrom = ''; STATE.draftTo = '';
    } else {
      STATE.draftMode = 'SINGLE';
      STATE.draftSingleKey = curM || STATE.draftViewMonth;
      STATE.draftMonths = [];
      STATE.draftFrom = ''; STATE.draftTo = '';
    }
  }

  function getDraftSummaryText() {
    if (STATE.draftMode === 'RANGE' && STATE.draftFrom) {
      var to = STATE.draftTo || STATE.draftFrom;
      return (STATE.draftFrom === to)
        ? ('Single Day: ' + fmtIsoNice(STATE.draftFrom))
        : ('Date Range: ' + fmtIsoNice(STATE.draftFrom) + ' \u2013 ' + fmtIsoNice(to));
    }
    if (STATE.draftMode === 'MULTI' && STATE.draftMonths.length > 0) {
      var ms = sortMonsDesc(STATE.draftMonths);
      return ms.length === 1 ? ('Full Month: ' + ms[0]) : (ms.length + ' Months Combined: ' + ms.join(', '));
    }
    if (STATE.draftMode === 'FULL_FY') {
      return 'Full Financial Year: FY ' + STATE.draftFy;
    }
    return 'Full Month: ' + (STATE.draftSingleKey || STATE.draftViewMonth || '-');
  }

  function renderCalendarModal() {
    var root = ensureModalRoot();
    if (!STATE.open) {
      root.className = '';
      root.innerHTML = '';
      return;
    }
    var meta = getAvailableFysAndMonths();
    if (!STATE.draftFy || !meta.fyMap[STATE.draftFy]) STATE.draftFy = meta.fys[0] || '';
    var fyInfo = meta.fyMap[STATE.draftFy] || { fy: STATE.draftFy, hasFullFy: false, months: [] };
    if (!STATE.draftViewMonth || !meta.bp[STATE.draftViewMonth]) {
      STATE.draftViewMonth = fyInfo.months[0] || meta.allMonths[0] || '';
    }

    var fyBtnsHtml = meta.fys.map(function(fy) {
      var on = (fy === STATE.draftFy);
      return '<button type="button" class="k95-fy-btn' + (on ? ' on' : '') + '" data-k95-fy="' + esc(fy) + '">FY ' + esc(fy) + '</button>';
    }).join('');

    var fullFyOn = (STATE.draftMode === 'FULL_FY' && STATE.draftSingleKey === ('FULL_FY::' + STATE.draftFy));
    var fullFyBtnHtml = STATE.draftFy
      ? '<button type="button" class="k95-fullfy-btn' + (fullFyOn ? ' on' : '') + '" data-k95-act="FULL_FY">\uD83D\uDCC6 Full FY ' + esc(STATE.draftFy) + '</button>'
      : '';

    var fy12 = getFyMonthsList(STATE.draftFy);
    var mGridHtml = fy12.map(function(mk) {
      var hasData = !!meta.bp[mk];
      var isMultiTicked = STATE.draftMonths.indexOf(mk) !== -1;
      var isSingleOn = (STATE.draftMode === 'SINGLE' && STATE.draftSingleKey === mk) || (STATE.draftMode === 'RANGE' && STATE.draftViewMonth === mk);
      var cls = 'k95-mcell' + (!hasData ? ' dis' : (isMultiTicked ? ' multi' : (isSingleOn ? ' on' : '')));
      var gt = hasData && meta.bp[mk].grandTotal ? meta.bp[mk].grandTotal : null;
      var sub = gt ? ('<span style="font-size:9.5px;color:#047857;font-weight:700;">' + fmtQ(gt.qty) + '</span>') : '';
      return '<div class="' + cls + '" data-k95-mon="' + esc(mk) + '" data-k95-avail="' + (hasData ? '1' : '0') + '">' +
        '<span style="display:flex;align-items:center;gap:5px;">' +
          (hasData ? '<input type="checkbox" class="k95-mchk" data-k95-mchk="' + esc(mk) + '"' + (isMultiTicked ? ' checked' : '') + '>' : '') +
          '<span>' + esc(mk) + '</span>' +
        '</span>' + sub +
      '</div>';
    }).join('');

    // Build day calendar grid for STATE.draftViewMonth
    var pm = parseMonKey(STATE.draftViewMonth);
    var flt = getActiveClusterAndPartyFilter();
    var dayMap = pm ? getMonthDaySummaryMap(STATE.draftViewMonth, flt) : {};
    var dayGridHtml = '';
    if (pm) {
      var firstDow = new Date(pm.year, pm.monNum - 1, 1).getDay();
      var daysInM = new Date(pm.year, pm.monNum, 0).getDate();
      dayGridHtml += WEEKDAYS.map(function(w) { return '<div class="k95-wd">' + w + '</div>'; }).join('');
      for (var b = 0; b < firstDow; b++) dayGridHtml += '<div></div>';
      var fIso = STATE.draftMode === 'RANGE' ? STATE.draftFrom : '';
      var tIso = STATE.draftMode === 'RANGE' ? (STATE.draftTo || STATE.draftFrom) : '';
      if (fIso && tIso && fIso > tIso) { var sw = fIso; fIso = tIso; tIso = sw; }
      for (var d = 1; d <= daysInM; d++) {
        var iso = pm.year + '-' + pad2(pm.monNum) + '-' + pad2(d);
        var info = dayMap[iso];
        var isEdge = (fIso && iso === fIso) || (tIso && iso === tIso);
        var inRng = (fIso && tIso && iso >= fIso && iso <= tIso);
        var dCls = 'k95-day' + (isEdge ? ' edge' : (inRng ? ' in-rng' : (info && info.qty > 0 ? ' has-sale' : '')));
        dayGridHtml += '<button type="button" class="' + dCls + '" data-k95-day="' + iso + '">' +
          '<span>' + d + '</span>' +
          (info && info.qty > 0 ? '<span class="k95-dq">' + fmtQ(info.qty) + '</span>' : '') +
        '</button>';
      }
    }

    var sumTxt = getDraftSummaryText();
    root.className = 'is-open';
    root.innerHTML =
      '<div class="k95-card">' +
        '<div class="k95-hd">' +
          '<div>' +
            '<div style="font-size:14.5px;font-weight:900;">\uD83D\uDCC5 Unified Calendar &amp; Period Selector</div>' +
            '<div style="font-size:11px;color:#cbd5e1;font-weight:600;">' + esc(getActiveBrand()) + ' \u00B7 ' + esc(getActiveType()) + ' \u2014 Single Month, Full FY, Multi-Month ya Custom Date Range select karke Apply dabayein</div>' +
          '</div>' +
          '<button type="button" class="k95-cancel" data-k95-act="CLOSE" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);">\u2716 Close</button>' +
        '</div>' +
        '<div class="k95-bd">' +
          '<div class="k95-sec">' +
            '<div class="k95-sec-lbl"><span>1. Financial Year</span><span>' + fullFyBtnHtml + '</span></div>' +
            '<div class="k95-row">' + fyBtnsHtml + '</div>' +
          '</div>' +
          '<div class="k95-sec">' +
            '<div class="k95-sec-lbl">' +
              '<span>2. Months in FY ' + esc(STATE.draftFy) + ' (Click = Single Month | Tick Checkbox = Multi-Month)</span>' +
              '<span style="display:flex;gap:5px;">' +
                '<button type="button" class="k95-qbtn" data-k95-act="TICK_FY">Tick All FY</button>' +
                (STATE.draftMonths.length ? '<button type="button" class="k95-qbtn" data-k95-act="CLR_MULTI">Clear Ticks (' + STATE.draftMonths.length + ')</button>' : '') +
              '</span>' +
            '</div>' +
            '<div class="k95-mgrid">' + mGridHtml + '</div>' +
          '</div>' +
          '<div class="k95-sec">' +
            '<div class="k95-sec-lbl">' +
              '<span>3. Specific Day / Custom Date Range (' + esc(STATE.draftViewMonth || '-') + ')</span>' +
              '<span style="display:flex;gap:5px;flex-wrap:wrap;">' +
                '<button type="button" class="k95-qbtn" data-k95-act="Q_FULL_MON">Full Month</button>' +
                '<button type="button" class="k95-qbtn" data-k95-act="Q_LAST7">Last 7 Days</button>' +
                '<button type="button" class="k95-qbtn" data-k95-act="Q_MTD">1st \u2013 Latest</button>' +
              '</span>' +
            '</div>' +
            '<div class="k95-row" style="margin-bottom:8px;">' +
              '<label style="font-size:11px;font-weight:800;color:#334155;">From: <input type="date" id="k95FromInp" class="k95-inp" value="' + esc(STATE.draftFrom) + '"></label>' +
              '<label style="font-size:11px;font-weight:800;color:#334155;">To: <input type="date" id="k95ToInp" class="k95-inp" value="' + esc(STATE.draftTo) + '"></label>' +
              (STATE.draftMode === 'RANGE' ? '<button type="button" class="k95-qbtn" data-k95-act="CLR_RANGE" style="color:#dc2626;">Clear Dates</button>' : '') +
            '</div>' +
            (pm ? ('<div class="k95-dgrid">' + dayGridHtml + '</div>') : '<div style="font-size:11.5px;color:#64748b;">Daily data is month ke liye available nahi hai.</div>') +
          '</div>' +
        '</div>' +
        '<div class="k95-ft">' +
          '<div style="font-size:12px;font-weight:800;color:#1e3a8a;">\uD83C\uDFAF ' + esc(sumTxt) + '</div>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" class="k95-cancel" data-k95-act="CLOSE">Cancel</button>' +
            '<button type="button" class="k95-apply" data-k95-act="APPLY">\u2705 Apply to Full Page</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // =========================================================================
  // 4. APPLY TO FULL PAGE (ZERO FIGHTING, ZERO REVERT, 100% SYNC)
  // =========================================================================
  function syncLegacyBridgeFlags() {
    var curCtx = getActiveType() + '|' + getActiveBrand() + '|' + getActiveMonth();
    var isRange = (STATE.mode === 'RANGE' && !!STATE.fromIso && !!STATE.toIso);
    if (window._kritoTopCalendarStateV1648) {
      window._kritoTopCalendarStateV1648.active = isRange;
      window._kritoTopCalendarStateV1648.fromIso = isRange ? STATE.fromIso : '';
      window._kritoTopCalendarStateV1648.toIso = isRange ? STATE.toIso : '';
      window._kritoTopCalendarStateV1648.lastContextKey = curCtx;
    }
    window._kritoCalStateV1671 = {
      active: isRange,
      fromIso: isRange ? STATE.fromIso : '',
      toIso: isRange ? STATE.toIso : '',
      viewMonthKey: getActiveMonth()
    };
    window._kritoMultiCalStateV1675 = {
      active: (STATE.mode === 'MULTI' && STATE.months.length > 1),
      months: STATE.mode === 'MULTI' ? STATE.months.slice() : []
    };
  }

  function applyDraftSelection() {
    var meta = getAvailableFysAndMonths();
    var rights = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights) ? ACTIVE_LINK.rights : {};

    if (STATE.draftMode === 'RANGE' && STATE.draftFrom) {
      var fIso = STATE.draftFrom;
      var tIso = STATE.draftTo || STATE.draftFrom;
      if (fIso > tIso) { var tmp = fIso; fIso = tIso; tIso = tmp; }
      STATE.mode = 'RANGE';
      STATE.fromIso = fIso;
      STATE.toIso = tIso;
      STATE.months = [];
      var targetMon = MON_UP[parseInt(tIso.slice(5, 7), 10)] + '-' + tIso.slice(0, 4);
      if (!meta.bp[targetMon]) targetMon = STATE.draftViewMonth || meta.allMonths[0] || getActiveMonth();
      if (targetMon) {
        if (rights.showYear2 && typeof ACTIVE_YEAR2 !== 'undefined') ACTIVE_YEAR2 = monKeyToFy(targetMon) || 'ALL';
        if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = targetMon;
      }
    } else if (STATE.draftMode === 'MULTI' && STATE.draftMonths.length > 1) {
      var ms = sortMonsDesc(STATE.draftMonths.filter(function(m) { return !!meta.bp[m]; }));
      if (ms.length > 1) {
        STATE.mode = 'MULTI';
        STATE.months = ms;
        STATE.fromIso = ''; STATE.toIso = '';
        var anchorM = ms[0];
        if (rights.showYear2 && typeof ACTIVE_YEAR2 !== 'undefined') ACTIVE_YEAR2 = monKeyToFy(anchorM) || 'ALL';
        if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = anchorM;
      } else {
        STATE.mode = 'SINGLE'; STATE.months = []; STATE.fromIso = ''; STATE.toIso = '';
        if (ms[0]) {
          if (rights.showYear2 && typeof ACTIVE_YEAR2 !== 'undefined') ACTIVE_YEAR2 = monKeyToFy(ms[0]) || 'ALL';
          if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = ms[0];
        }
      }
    } else if (STATE.draftMode === 'FULL_FY') {
      var fyKey = 'FULL_FY::' + STATE.draftFy;
      if (meta.bp[fyKey]) {
        STATE.mode = 'SINGLE'; STATE.months = []; STATE.fromIso = ''; STATE.toIso = '';
        if (rights.showYear2 && typeof ACTIVE_YEAR2 !== 'undefined') ACTIVE_YEAR2 = STATE.draftFy;
        if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = fyKey;
      } else {
        var fyMs = (meta.fyMap[STATE.draftFy] && meta.fyMap[STATE.draftFy].months) || [];
        if (fyMs.length > 1) {
          STATE.mode = 'MULTI'; STATE.months = fyMs.slice(); STATE.fromIso = ''; STATE.toIso = '';
          if (rights.showYear2 && typeof ACTIVE_YEAR2 !== 'undefined') ACTIVE_YEAR2 = STATE.draftFy;
          if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = fyMs[0];
        } else if (fyMs.length === 1) {
          STATE.mode = 'SINGLE'; STATE.months = []; STATE.fromIso = ''; STATE.toIso = '';
          if (rights.showYear2 && typeof ACTIVE_YEAR2 !== 'undefined') ACTIVE_YEAR2 = STATE.draftFy;
          if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = fyMs[0];
        }
      }
    } else {
      var chosen = (STATE.draftMode === 'MULTI' && STATE.draftMonths.length === 1)
        ? STATE.draftMonths[0]
        : (STATE.draftSingleKey || STATE.draftViewMonth);
      STATE.mode = 'SINGLE'; STATE.months = []; STATE.fromIso = ''; STATE.toIso = '';
      if (chosen && meta.bp[chosen]) {
        var cFy = (meta.bp[chosen].year2) ? String(meta.bp[chosen].year2) : monKeyToFy(chosen);
        if (rights.showYear2 && typeof ACTIVE_YEAR2 !== 'undefined') ACTIVE_YEAR2 = cFy || 'ALL';
        if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = chosen;
      }
    }

    STATE.open = false;
    renderCalendarModal();
    STATE.lastBrandType = getActiveType() + '|' + getActiveBrand();
    syncLegacyBridgeFlags();
    if (typeof window.renderApp === 'function') window.renderApp();
  }

  function clearCustomCalendarAndRedraw() {
    STATE.mode = 'SINGLE';
    STATE.months = [];
    STATE.fromIso = '';
    STATE.toIso = '';
    syncLegacyBridgeFlags();
    if (typeof window.renderApp === 'function') window.renderApp();
  }

  // =========================================================================
  // 5. POST-RENDER DOM SYNC FOR MULTI-MONTH & CUSTOM DATE RANGE
  // =========================================================================
  function patchTableWithAgg(tbl, isStore, cyAgg, lyAgg, showLy) {
    if (!tbl) return;
    var hdrRow = tbl.querySelector('thead tr:last-child') || tbl.querySelector('tr');
    if (!hdrRow) return;
    var ths = Array.from(hdrRow.children);
    var colIdx = { name: -1, qty: -1, lyQty: -1, qGr: -1, net: -1, lyNet: -1, vGr: -1, mrp: -1, disc: -1, discP: -1 };
    for (var i = 0; i < ths.length; i++) {
      var t = normUp(ths[i].textContent || '');
      if (colIdx.name < 0 && (t.indexOf('PARTY') !== -1 || t.indexOf('STORE') !== -1 || t.indexOf('MANAGER') !== -1 || t.indexOf('CLUSTER') !== -1)) colIdx.name = i;
      else if (t === 'QTY' || t === 'CY QTY' || t === 'TOTAL QTY' || t === 'SALE QTY') colIdx.qty = i;
      else if (t === 'LY QTY') colIdx.lyQty = i;
      else if (t.indexOf('QTY') !== -1 && (t.indexOf('GR') !== -1 || t.indexOf('%') !== -1)) colIdx.qGr = i;
      else if (t === 'NET VALUE' || t === 'CY VALUE' || t === 'NET AMT' || t === 'VALUE' || t === 'TERTIARY VALUE' || t === 'SALE VAL') colIdx.net = i;
      else if (t === 'LY VALUE' || t === 'LY NET' || t === 'LY NET VALUE') colIdx.lyNet = i;
      else if ((t.indexOf('VAL') !== -1 || t.indexOf('NET') !== -1) && (t.indexOf('GR') !== -1 || t.indexOf('%') !== -1)) colIdx.vGr = i;
      else if (t === 'MRP' || t === 'MRP VALUE' || t === 'TOTAL MRP') colIdx.mrp = i;
      else if (t === 'DISCOUNT' || t === 'DISC' || t === 'DISC AMT') colIdx.disc = i;
      else if (t === 'DIS%' || t === 'DISC%' || t === 'DISC %' || t === 'DIS %') colIdx.discP = i;
    }
    if (colIdx.qty < 0 && colIdx.net < 0) return;

    function writeRow(tr, cRec, lRec) {
      var tds = tr.children;
      var cq = cRec ? cRec.qty : 0, cn = cRec ? cRec.net : 0, cm = cRec ? cRec.mrp : 0, cd = cRec ? cRec.disc : 0;
      var lq = lRec ? lRec.qty : 0, ln = lRec ? lRec.net : 0;
      var dp = cm > 0 ? ((cd / cm) * 100).toFixed(1) + '%' : '0.0%';
      if (colIdx.qty >= 0 && tds[colIdx.qty]) tds[colIdx.qty].textContent = fmtQ(cq);
      if (showLy && colIdx.lyQty >= 0 && tds[colIdx.lyQty]) tds[colIdx.lyQty].textContent = fmtQ(lq);
      if (showLy && colIdx.qGr >= 0 && tds[colIdx.qGr]) tds[colIdx.qGr].innerHTML = growthBadgeHtml(cq, lq);
      if (colIdx.net >= 0 && tds[colIdx.net]) tds[colIdx.net].textContent = fmtI(cn);
      if (showLy && colIdx.lyNet >= 0 && tds[colIdx.lyNet]) tds[colIdx.lyNet].textContent = fmtI(ln);
      if (showLy && colIdx.vGr >= 0 && tds[colIdx.vGr]) tds[colIdx.vGr].innerHTML = growthBadgeHtml(cn, ln);
      if (colIdx.mrp >= 0 && tds[colIdx.mrp]) tds[colIdx.mrp].textContent = fmtI(cm);
      if (colIdx.disc >= 0 && tds[colIdx.disc]) tds[colIdx.disc].textContent = fmtI(cd);
      if (colIdx.discP >= 0 && tds[colIdx.discP]) tds[colIdx.discP].textContent = dp;
    }

    var bodyRows = tbl.querySelectorAll('tbody tr');
    for (var ri = 0; ri < bodyRows.length; ri++) {
      var tr = bodyRows[ri];
      if (tr.classList.contains('total-row') || tr.getAttribute('data-total-row') === '1') {
        writeRow(tr, cyAgg, lyAgg);
        continue;
      }
      if (colIdx.name < 0 || !tr.children[colIdx.name]) continue;
      var rawN = String(tr.children[colIdx.name].textContent || '').split('\n')[0].trim();
      if (!rawN || /^TOTAL\b/i.test(rawN)) {
        if (/^TOTAL\b/i.test(rawN)) writeRow(tr, cyAgg, lyAgg);
        continue;
      }
      var k = isStore ? compKey(rawN) : normUp(rawN);
      var cRec = isStore ? cyAgg.byStore[k] : cyAgg.byMgr[k];
      var lRec = isStore ? lyAgg.byStore[k] : lyAgg.byMgr[k];
      writeRow(tr, cRec || null, lRec || null);
    }
    var tfootTr = tbl.querySelector('tfoot tr');
    if (tfootTr) writeRow(tfootTr, cyAgg, lyAgg);
  }

  function applyCustomPeriodOverlay() {
    if (STATE.patching) return;
    STATE.patching = true;
    try {
      var curBT = getActiveType() + '|' + getActiveBrand();
      if (STATE.lastBrandType && STATE.lastBrandType !== curBT && STATE.mode !== 'SINGLE') {
        STATE.mode = 'SINGLE'; STATE.months = []; STATE.fromIso = ''; STATE.toIso = '';
      }
      STATE.lastBrandType = curBT;
      syncLegacyBridgeFlags();
      mountUnifiedTopBarButton();

      var oldBanner = document.getElementById('kritoCalBannerV1695');
      if (STATE.mode === 'SINGLE') {
        if (oldBanner) oldBanner.remove();
        return;
      }

      var flt = getActiveClusterAndPartyFilter();
      var showLy = isCompareLyOn();
      var cyAgg, lyAgg, bannerTitle, pillLabel, lyLabel;

      if (STATE.mode === 'RANGE' && STATE.fromIso && STATE.toIso) {
        var lyFrom = shiftIsoYear(STATE.fromIso, -1);
        var lyTo = shiftIsoYear(STATE.toIso, -1);
        cyAgg = aggregateDateRange(STATE.fromIso, STATE.toIso, flt);
        lyAgg = showLy ? aggregateDateRange(lyFrom, lyTo, flt) : { qty: 0, net: 0, mrp: 0, disc: 0, byMgr: {}, byStore: {} };
        pillLabel = (STATE.fromIso === STATE.toIso)
          ? fmtIsoNice(STATE.fromIso)
          : (fmtIsoNice(STATE.fromIso) + ' \u2013 ' + fmtIsoNice(STATE.toIso));
        lyLabel = (lyFrom === lyTo)
          ? fmtIsoNice(lyFrom)
          : (fmtIsoNice(lyFrom) + ' \u2013 ' + fmtIsoNice(lyTo));
        bannerTitle = '\uD83D\uDCC5 Active Date Range Filter: ' + pillLabel + (showLy ? ('  (vs LY: ' + lyLabel + ')') : '');
      } else if (STATE.mode === 'MULTI' && STATE.months.length > 1) {
        var lyMs = STATE.months.map(function(m) { return shiftMonKey(m, -1); }).filter(Boolean);
        cyAgg = aggregateMonthsList(STATE.months, flt);
        lyAgg = showLy ? aggregateMonthsList(lyMs, flt) : { qty: 0, net: 0, mrp: 0, disc: 0, byMgr: {}, byStore: {} };
        pillLabel = STATE.months.length + ' Months (' + STATE.months.join(', ') + ')';
        lyLabel = lyMs.length + ' LY Months';
        bannerTitle = '\uD83D\uDCC6 Active Multi-Month Filter (' + STATE.months.length + ' Months): ' + STATE.months.join(' + ');
      } else {
        if (oldBanner) oldBanner.remove();
        return;
      }

      // 1. Mount / Update Active Filter Banner right above Grand Card
      var grandCard = document.querySelector('.grand-card');
      if (grandCard && grandCard.parentElement) {
        if (!oldBanner) {
          oldBanner = document.createElement('div');
          oldBanner.id = 'kritoCalBannerV1695';
          grandCard.insertAdjacentElement('beforebegin', oldBanner);
        }
        oldBanner.innerHTML =
          '<span>' + esc(bannerTitle) + ' \u2022 Qty: ' + fmtQ(cyAgg.qty) + ' | Net: ' + fmtI(cyAgg.net) + '</span>' +
          '<button type="button" id="kritoCalClearBtnV1695">\u2716 Reset to Full Month</button>';
      }

      // 2. Patch Hero Period Badge & 4 KPI Cards cleanly
      if (grandCard) {
        var badges = grandCard.querySelectorAll('span');
        for (var bi = 0; bi < badges.length; bi++) {
          var bt = String(badges[bi].textContent || '').trim();
          if (bt.indexOf('\uD83D\uDDD3') !== -1 || bt.indexOf('FULL FY') !== -1) {
            badges[bi].textContent = '\uD83D\uDCC5 ' + pillLabel;
          } else if (bt.indexOf('vs LY:') === 0) {
            badges[bi].textContent = 'vs LY: ' + lyLabel;
          }
        }
        var kpiCards = grandCard.querySelectorAll('.kpi-grid > div');
        var metrics = [
          { cy: fmtQ(cyAgg.qty), ly: fmtQ(lyAgg.qty), cN: cyAgg.qty, lN: lyAgg.qty },
          { cy: fmtI(cyAgg.net), ly: fmtI(lyAgg.net), cN: cyAgg.net, lN: lyAgg.net },
          { cy: fmtI(cyAgg.mrp), ly: fmtI(lyAgg.mrp), cN: cyAgg.mrp, lN: lyAgg.mrp },
          { cy: fmtI(cyAgg.disc) + ' (' + cyAgg.discPct.toFixed(1) + '%)', ly: fmtI(lyAgg.disc), cN: cyAgg.disc, lN: lyAgg.disc }
        ];
        for (var ki = 0; ki < Math.min(kpiCards.length, 4); ki++) {
          var card = kpiCards[ki];
          var m = metrics[ki];
          var valEl = card.querySelector('.kpi-val, .kpi-main-val, [style*="font-size:22px"], [style*="font-size: 22px"], [style*="font-size:24px"], [style*="font-size: 24px"]');
          if (valEl) valEl.textContent = m.cy;
          var lyWrap = card.querySelector('.krito-ly4-wrap-v1648');
          if (lyWrap) {
            lyWrap.innerHTML =
              '<div style="margin-top:8px;padding:7px 9px;border-radius:8px;background:rgba(15,23,42,0.45);border:1px solid rgba(148,163,184,0.22);font-size:11px;display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
                '<span style="color:#cbd5e1;font-weight:700;">' + esc(showLy ? ('LY (' + lyLabel + ')') : 'Filtered Total') + '</span>' +
                '<span style="color:#ffffff;font-weight:900;">' + esc(showLy ? m.ly : m.cy) + ' ' + (showLy ? growthBadgeHtml(m.cN, m.lN) : '') + '</span>' +
              '</div>';
          }
        }
      }

      // 3. Patch Manager Table & Individual Store Table
      var tables = document.querySelectorAll('table');
      for (var ti = 0; ti < tables.length; ti++) {
        var tbl = tables[ti];
        if (tbl.closest('#kritoCatSaleModalRootV1697, #k185EossSuiteCard, .kec170-bg, #kritoCalModalV1695')) continue;
        var hTxt = normUp((tbl.querySelector('thead') || tbl).textContent || '');
        if (hTxt.indexOf('PARTY') !== -1 || hTxt.indexOf('RETAILER') !== -1) {
          patchTableWithAgg(tbl, true, cyAgg, lyAgg, showLy);
        } else if (hTxt.indexOf('MANAGER') !== -1 || hTxt.indexOf('CLUSTER') !== -1) {
          patchTableWithAgg(tbl, false, cyAgg, lyAgg, showLy);
        }
      }
    } catch (e) {
    } finally {
      STATE.patching = false;
    }
  }

  // =========================================================================
  // 6. EVENT HANDLERS & SINGLE CLEAN RENDER HOOK (ZERO setInterval!)
  // =========================================================================
  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#kritoUnifiedCalBtnV1695')) {
      ev.preventDefault(); ev.stopPropagation();
      initDraftFromCurrent();
      STATE.open = true;
      renderCalendarModal();
      return;
    }
    if (t.closest('#kritoCalClearBtnV1695')) {
      ev.preventDefault(); ev.stopPropagation();
      clearCustomCalendarAndRedraw();
      return;
    }

    var root = document.getElementById('kritoCalModalV1695');
    if (!root || !STATE.open) return;
    if (t === root) { STATE.open = false; renderCalendarModal(); return; }

    var fyBtn = t.closest('[data-k95-fy]');
    if (fyBtn) {
      STATE.draftFy = fyBtn.getAttribute('data-k95-fy') || STATE.draftFy;
      var meta = getAvailableFysAndMonths();
      var fms = (meta.fyMap[STATE.draftFy] && meta.fyMap[STATE.draftFy].months) || [];
      if (fms.length) STATE.draftViewMonth = fms[0];
      renderCalendarModal();
      return;
    }

    var mChk = t.closest('[data-k95-mchk]');
    if (mChk) {
      var mk = mChk.getAttribute('data-k95-mchk');
      var idx = STATE.draftMonths.indexOf(mk);
      if (mChk.checked) { if (idx === -1) STATE.draftMonths.push(mk); }
      else { if (idx !== -1) STATE.draftMonths.splice(idx, 1); }
      if (STATE.draftMonths.length > 0) {
        STATE.draftMode = 'MULTI';
        STATE.draftFrom = ''; STATE.draftTo = '';
      } else {
        STATE.draftMode = 'SINGLE';
      }
      renderCalendarModal();
      return;
    }

    var mCell = t.closest('[data-k95-mon]');
    if (mCell && mCell.getAttribute('data-k95-avail') === '1') {
      var mk2 = mCell.getAttribute('data-k95-mon');
      STATE.draftViewMonth = mk2;
      STATE.draftSingleKey = mk2;
      STATE.draftMode = 'SINGLE';
      STATE.draftMonths = [];
      STATE.draftFrom = ''; STATE.draftTo = '';
      renderCalendarModal();
      return;
    }

    var dBtn = t.closest('[data-k95-day]');
    if (dBtn) {
      var iso = dBtn.getAttribute('data-k95-day');
      STATE.draftMode = 'RANGE';
      STATE.draftMonths = [];
      if (!STATE.draftFrom || (STATE.draftFrom && STATE.draftTo && STATE.draftFrom !== STATE.draftTo)) {
        STATE.draftFrom = iso;
        STATE.draftTo = iso;
      } else {
        STATE.draftTo = iso;
        if (STATE.draftFrom > STATE.draftTo) {
          var sw = STATE.draftFrom; STATE.draftFrom = STATE.draftTo; STATE.draftTo = sw;
        }
      }
      renderCalendarModal();
      return;
    }

    var actBtn = t.closest('[data-k95-act]');
    if (actBtn) {
      var act = actBtn.getAttribute('data-k95-act');
      if (act === 'CLOSE') { STATE.open = false; renderCalendarModal(); }
      else if (act === 'FULL_FY') {
        STATE.draftMode = 'FULL_FY';
        STATE.draftSingleKey = 'FULL_FY::' + STATE.draftFy;
        STATE.draftMonths = []; STATE.draftFrom = ''; STATE.draftTo = '';
        renderCalendarModal();
      } else if (act === 'TICK_FY') {
        var meta2 = getAvailableFysAndMonths();
        var fms2 = (meta2.fyMap[STATE.draftFy] && meta2.fyMap[STATE.draftFy].months) || [];
        fms2.forEach(function(m) { if (STATE.draftMonths.indexOf(m) === -1) STATE.draftMonths.push(m); });
        if (STATE.draftMonths.length) { STATE.draftMode = 'MULTI'; STATE.draftFrom = ''; STATE.draftTo = ''; }
        renderCalendarModal();
      } else if (act === 'CLR_MULTI') {
        STATE.draftMonths = [];
        STATE.draftMode = 'SINGLE';
        renderCalendarModal();
      } else if (act === 'CLR_RANGE' || act === 'Q_FULL_MON') {
        STATE.draftFrom = ''; STATE.draftTo = '';
        STATE.draftMode = 'SINGLE';
        STATE.draftSingleKey = STATE.draftViewMonth;
        renderCalendarModal();
      } else if (act === 'Q_LAST7' || act === 'Q_MTD') {
        var dm = getMonthDaySummaryMap(STATE.draftViewMonth, getActiveClusterAndPartyFilter());
        var ds = Object.keys(dm).filter(function(k) { return dm[k] && dm[k].qty > 0; }).sort();
        if (ds.length) {
          var latest = ds[ds.length - 1];
          STATE.draftMode = 'RANGE'; STATE.draftMonths = [];
          STATE.draftTo = latest;
          if (act === 'Q_MTD') {
            STATE.draftFrom = latest.slice(0, 8) + '01';
          } else {
            var ld = new Date(parseInt(latest.slice(0, 4), 10), parseInt(latest.slice(5, 7), 10) - 1, parseInt(latest.slice(8, 10), 10));
            ld.setDate(ld.getDate() - 6);
            STATE.draftFrom = ld.getFullYear() + '-' + pad2(ld.getMonth() + 1) + '-' + pad2(ld.getDate());
          }
          renderCalendarModal();
        }
      } else if (act === 'APPLY') {
        applyDraftSelection();
      }
    }
  });

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el || !STATE.open) return;
    if (el.id === 'k95FromInp' || el.id === 'k95ToInp') {
      var fv = (document.getElementById('k95FromInp') || {}).value || '';
      var tv = (document.getElementById('k95ToInp') || {}).value || '';
      STATE.draftFrom = fv;
      STATE.draftTo = tv || fv;
      if (fv) {
        STATE.draftMode = 'RANGE';
        STATE.draftMonths = [];
      }
      renderCalendarModal();
    }
  });

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && STATE.open) {
      STATE.open = false;
      renderCalendarModal();
    }
  });

  function installHooks() {
    ensureCss();
    ['renderApp', 'updateStoreTableBodyOnly', 'applyGlobalFilterEverywhereV1637', 'applyHeroHeaderConnectedLyV1649', 'runAllV1648'].forEach(function(fn) {
      if (typeof window[fn] === 'function' && !window[fn]._v1695Cal) {
        var orig = window[fn];
        window[fn] = function() {
          syncLegacyBridgeFlags();
          var res = orig.apply(this, arguments);
          applyCustomPeriodOverlay();
          return res;
        };
        window[fn]._v1695Cal = true;
      }
    });
    applyCustomPeriodOverlay();
  }

  installHooks();
  document.addEventListener('DOMContentLoaded', installHooks);
  window.addEventListener('load', function() {
    installHooks();
    setTimeout(installHooks, 250);
  });
})();
