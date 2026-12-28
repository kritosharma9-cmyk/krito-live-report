
/* ===== BLOCK S084_installTopBarBossViewAndMultiYearHeroV16120 ===== */
(function installTopBarBossViewAndMultiYearHeroV16120() {

  if (window._kritoV16120Installed) return;
  window._kritoV16120Installed = true;

  var sp120 = new URLSearchParams(window.location.search || '');
  if (sp120.get('ba') === '1' || sp120.has('ba_unit') || sp120.has('unit_name')) return;

  if (!document.getElementById('kritoV16120Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16120Css';
    st.textContent = [
      '.top-card.k120-top-card{display:flex !important;flex-direction:column !important;padding:12px 18px !important;}',
      '.k120-hide-note{display:none !important;}',
      '.k120-top-hdr{order:1 !important;}',
      '.k120-top-brands-row{order:2 !important;margin-top:9px !important;padding-top:9px !important;border-top:1px solid rgba(255,255,255,0.14) !important;}',
      '.k120-top-dtypes-row{order:3 !important;margin-top:8px !important;padding-top:0 !important;border-top:none !important;}',

      '.k120-gc-headrow{display:flex !important;flex-wrap:wrap !important;align-items:center !important;justify-content:flex-start !important;row-gap:7px !important;column-gap:8px !important;}',
      '.k120-gc-title{order:1 !important;flex:1 0 100% !important;}',
      '.k120-gc-monthpills{order:2 !important;flex-shrink:0 !important;display:inline-flex !important;align-items:center !important;gap:6px !important;}',
      '.k120-gc-filters{order:3 !important;margin-left:2px !important;}',

      '.krito-ly4-wrap-v1648.k120-ly4-reordered{display:flex !important;flex-direction:column !important;gap:4px !important;}',
      '.krito-ly4-wrap-v1648.k120-ly4-reordered > .krito-ly4-hdrtag-v1649{order:0 !important;}',
      '.krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-r-mth-till{order:10 !important;}',
      '.krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-r-yr-till{order:20 !important;}',
      '.krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-r-mth-full{order:30 !important;margin-top:2px !important;padding-top:4px !important;border-top:1px dashed rgba(148,163,184,0.28) !important;}',
      '.krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-hist-mth-wrap{order:35 !important;display:flex;flex-direction:column;gap:3px;}',
      '.krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-r-yr-full{order:40 !important;margin-top:2px !important;padding-top:4px !important;border-top:1px dashed rgba(148,163,184,0.28) !important;}',
      '.krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-hist-fy-wrap{order:45 !important;display:flex;flex-direction:column;gap:3px;}',

      '.k120-hist-row{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:2.5px 6px;border-radius:6px;background:rgba(15,23,42,0.34);border:1px solid rgba(148,163,184,0.16);font-size:10.5px;line-height:1.25;}',
      '.k120-hist-lbl{color:#cbd5e1;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.k120-hist-lbl b{color:#e2e8f0;font-weight:800;}',
      '.k120-hist-right{display:inline-flex;align-items:center;gap:5px;flex-shrink:0;white-space:nowrap;}',
      '.k120-hist-val{color:#f8fafc;font-weight:800;font-size:10.5px;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var ALLOWED_HIST_TYPES = { TERTIARY: true, SELL_IN: true, SELL_OUT: true };
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }

  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fyStartYear(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/);
    return m ? parseInt(m[1], 10) : 0;
  }
  function fyMonths(fy) {
    var sy = fyStartYear(fy); if (!sy) return [];
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getCaseEntry(obj, key) {
    if (!obj || !key) return null;
    if (obj[key] !== undefined) return obj[key];
    var ku = normUp(key), ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) if (normUp(ks[i]) === ku) return obj[ks[i]];
    return null;
  }

  function getActiveType() {
    return (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
  }
  function getBrandDs(dt) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[dt] && LIVE_PAYLOAD.datasets[dt][br]) return LIVE_PAYLOAD.datasets[dt][br];
    if (dt === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    return null;
  }

  function getActiveGlobalFilter() {
    var cl = '', pl = '';
    try {
      var gf = window._kritoGlobalFilterV1637 || window._kritoGlobalFilterStateV1637;
      if (gf) {
        if (gf.cluster) cl = normUp(gf.cluster);
        if (gf.party) pl = String(gf.party).trim().toLowerCase();
      }
    } catch (e) {}
    if (!cl) {
      var clSel = document.getElementById('kritoGfClusterSelV1637');
      if (clSel && clSel.value && normUp(clSel.value) !== 'ALL') cl = normUp(clSel.value);
    }
    if (!pl) {
      var pInp = document.getElementById('kritoGfPartyInpV1637');
      if (pInp && pInp.value) pl = String(pInp.value).trim().toLowerCase();
    }
    return { clusterUp: cl, partyLow: pl, hasFilter: !!(cl || pl) };
  }

  function getHeaderAllowedSet(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s41 = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s41 instanceof Set && s41.size > 0) return s41;
    }
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues && Array.isArray(ACTIVE_LINK.allowedHeaderValues[headerName])) {
      var unchk = (typeof UNCHECKED_ATTR_VALS !== 'undefined' && UNCHECKED_ATTR_VALS && UNCHECKED_ATTR_VALS[headerName] instanceof Set)
        ? UNCHECKED_ATTR_VALS[headerName] : null;
      var s = new Set();
      ACTIVE_LINK.allowedHeaderValues[headerName].forEach(function(v) {
        if (!unchk || !unchk.has(v)) s.add(normUp(v));
      });
      if (s.size > 0) return s;
    }
    return null;
  }

  function isSubValAllowed(v, allowSet) {
    var vu = normUp(v);
    if (allowSet) return allowSet.has(vu);
    return vu.indexOf('PROMO') === -1;
  }

  function sumPeriodFull(pObj, flt) {
    var o = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!pObj) return o;
    if (!flt || !flt.hasFilter) {
      var gt = pObj.grandTotal || pObj.summary;
      if (gt && (Number(gt.qty) || Number(gt.net) || Number(gt.mrp))) {
        return { qty: Math.round(Number(gt.qty) || 0), net: Math.round(Number(gt.net) || 0), mrp: Math.round(Number(gt.mrp) || 0), disc: Math.round(Number(gt.disc) || 0), hasData: true };
      }
    }
    if (Array.isArray(pObj.stores)) {
      for (var i = 0; i < pObj.stores.length; i++) {
        var s = pObj.stores[i]; if (!s) continue;
        if (flt && flt.clusterUp && normUp(s.manager || 'Unassigned') !== flt.clusterUp) continue;
        if (flt && flt.partyLow && String(s.party || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
        o.qty += Number(s.qty) || 0; o.net += Number(s.net) || 0;
        o.mrp += Number(s.mrp) || 0; o.disc += Number(s.disc) || 0;
        o.hasData = true;
      }
    }
    o.qty = Math.round(o.qty); o.net = Math.round(o.net); o.mrp = Math.round(o.mrp); o.disc = Math.round(o.disc);
    return o;
  }

  function sumPeriodByHeader(pObj, headerName, flt) {
    if (!pObj) return { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!headerName || headerName === 'ALL_WITH_PROMO') return sumPeriodFull(pObj, flt);
    var aObj = pObj.attributes ? getCaseEntry(pObj.attributes, headerName) : null;
    if (!aObj) return sumPeriodFull(pObj, flt);

    var allowSet = getHeaderAllowedSet(headerName);
    var o = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };

    if ((!flt || !flt.hasFilter) && aObj.totalsMetrics) {
      var ks = Object.keys(aObj.totalsMetrics);
      for (var i = 0; i < ks.length; i++) {
        if (!isSubValAllowed(ks[i], allowSet)) continue;
        var m = aObj.totalsMetrics[ks[i]];
        if (!Array.isArray(m)) continue;
        o.qty += Number(m[0]) || 0; o.net += Number(m[1]) || 0;
        o.mrp += Number(m[2]) || 0; o.disc += Number(m[3]) || 0;
        o.hasData = true;
      }
      o.qty = Math.round(o.qty); o.net = Math.round(o.net); o.mrp = Math.round(o.mrp); o.disc = Math.round(o.disc);
      return o;
    }

    if (Array.isArray(pObj.stores)) {
      for (var sIdx = 0; sIdx < pObj.stores.length; sIdx++) {
        var st = pObj.stores[sIdx]; if (!st) continue;
        if (flt && flt.clusterUp && normUp(st.manager || 'Unassigned') !== flt.clusterUp) continue;
        if (flt && flt.partyLow && String(st.party || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
        var stMap = aObj.byStore ? getCaseEntry(aObj.byStore, st.party) : null;
        if (!stMap) continue;
        var stQ = 0, vks = Object.keys(stMap);
        for (var j = 0; j < vks.length; j++) if (isSubValAllowed(vks[j], allowSet)) stQ += Number(stMap[vks[j]]) || 0;
        o.qty += stQ; o.hasData = true;
        var stTotQ = Number(st.qty) || 0;
        if (stTotQ > 0) {
          var ratio = Math.min(1, Math.max(0, stQ / stTotQ));
          o.net += (Number(st.net) || 0) * ratio;
          o.mrp += (Number(st.mrp) || 0) * ratio;
          o.disc += (Number(st.disc) || 0) * ratio;
        }
      }
      o.qty = Math.round(o.qty); o.net = Math.round(o.net); o.mrp = Math.round(o.mrp); o.disc = Math.round(o.disc);
      return o;
    }
    return sumPeriodFull(pObj, flt);
  }

  function pctBadgeHtml(curV, pastV) {
    var c = Number(curV) || 0, p = Number(pastV) || 0;
    if (!p) return c > 0 ? '<span class="krito-ly4-pct-v1648 is-new">★ NEW</span>' : '<span class="krito-ly4-pct-v1648 is-na">-</span>';
    var pct = ((c - p) / Math.abs(p)) * 100;
    if (!isFinite(pct)) return '<span class="krito-ly4-pct-v1648 is-na">-</span>';
    return '<span class="krito-ly4-pct-v1648 ' + (pct >= 0 ? 'is-up' : 'is-dn') + '">' + (pct >= 0 ? '▲ +' : '▼ ') + pct.toFixed(1) + '%</span>';
  }

  // =========================================================================
  // PART 1: 1ST PICTURE — TOP CARD MODIFICATIONS
  // =========================================================================
  function applyTopCardChanges120() {
    var topCard = document.querySelector('.top-card');
    if (!topCard) return;
    topCard.classList.add('k120-top-card');

    var swBtns = topCard.querySelectorAll('.view-switch-btn');
    for (var i = 0; i < swBtns.length; i++) {
      var t = String(swBtns[i].textContent || '');
      if (t.indexOf('Visual Graph Dashboard') !== -1) {
        swBtns[i].textContent = '📊 BOSS VIEW';
      }
    }

    var kids = Array.from(topCard.children);
    for (var k = 0; k < kids.length; k++) {
      var el = kids[k];
      if (!el || el.tagName !== 'DIV') continue;
      if (el.querySelector('.view-switch-bar') || el.querySelector('.status-pill')) {
        el.classList.add('k120-top-hdr');
      } else if (el.querySelector('.brand-btn')) {
        el.classList.add('k120-top-brands-row');
      } else if (el.querySelector('.dtype-btn')) {
        el.classList.add('k120-top-dtypes-row');
      } else if (!el.querySelector('button, select, input') && (el.textContent || '').indexOf('Note:') !== -1) {
        el.classList.add('k120-hide-note');
      }
    }
  }

  // =========================================================================
  // PART 2: 2ND PICTURE #1 — FILTER BAR BESIDE MONTH PILL
  // =========================================================================
  function applyGrandCardHeaderLayout120() {
    var gc = document.querySelector('.grand-card');
    if (!gc) return;
    var headRow = gc.firstElementChild;
    if (!headRow || headRow.tagName !== 'DIV') return;

    headRow.classList.add('k120-gc-headrow');
    var kids = Array.from(headRow.children);
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.id === 'kritoGlobalFilterBarV1637') {
        el.classList.add('k120-gc-filters');
      } else if ((el.textContent || '').indexOf('Updated Stores') !== -1 || (el.textContent || '').indexOf('🏆') !== -1) {
        el.classList.add('k120-gc-title');
      } else {
        el.classList.add('k120-gc-monthpills');
      }
    }
  }

  // =========================================================================
  // PART 3: 2ND PICTURE #2 & #3 — HERO 4-BOX ROW SWAP + MULTI-YEAR HISTORY
  //         (STRICTLY TERTIARY, SELL_IN & SELL_OUT ONLY — ZERO BLINK!)
  // =========================================================================
  var histCacheKey = '', histCacheVal = null;

  function computeMultiYearHeroData120() {
    var dt = getActiveType();
    if (!ALLOWED_HIST_TYPES[dt]) return null;
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var activeP = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    if (!activeP) return null;

    var cal = window._kritoTopCalendarStateV1648 || { active: false };
    if (cal.active && cal.fromIso && cal.toIso) return null;

    var ds = getBrandDs(dt);
    if (!ds) return null;
    var dsKeys = Object.keys(ds);
    var hdrSel = document.getElementById('kritoHeroHdrSelV1649');
    var activeHdr = (hdrSel && hdrSel.value) ? hdrSel.value : '';
    var flt = getActiveGlobalFilter();
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';

    var sig = [
      LIVE_PAYLOAD.generatedAtIso || '',
      LIVE_PAYLOAD._kritoAllShardsReady108 ? '1' : '0',
      dsKeys.length, dt, br, activeP, activeHdr, flt.clusterUp, flt.partyLow
    ].join('|');

    if (histCacheKey === sig && histCacheVal) return histCacheVal;

    var refMonth = parseMon(activeP) ? activeP : '';
    var refFy = refMonth ? monToFy(refMonth) : (activeP.indexOf('FULL_FY::') === 0 ? activeP.slice(9) : '');
    if (!refMonth && refFy) {
      var fms = fyMonths(refFy);
      for (var fi = fms.length - 1; fi >= 0; fi--) if (ds[fms[fi]]) { refMonth = fms[fi]; break; }
    }
    if (!refMonth || !refFy) return null;

    var refMonInfo = parseMon(refMonth);
    var refMon3 = refMonInfo.mon3;
    var refYear = refMonInfo.year;
    var refFyStart = fyStartYear(refFy);

    var curMthFull = sumPeriodByHeader(ds[refMonth], activeHdr, flt);
    var curYrFullObj = ds['FULL_FY::' + refFy];
    var curYrFull = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (curYrFullObj) {
      curYrFull = sumPeriodByHeader(curYrFullObj, activeHdr, flt);
    } else {
      var cMs = fyMonths(refFy);
      for (var ci = 0; ci < cMs.length; ci++) {
        var cp = sumPeriodByHeader(ds[cMs[ci]], activeHdr, flt);
        if (cp.hasData) {
          curYrFull.qty += cp.qty; curYrFull.net += cp.net;
          curYrFull.mrp += cp.mrp; curYrFull.disc += cp.disc;
          curYrFull.hasData = true;
        }
      }
    }

    var pastMonKeys = [];
    for (var i = 0; i < dsKeys.length; i++) {
      var pm = parseMon(dsKeys[i]);
      if (pm && pm.mon3 === refMon3 && pm.year <= refYear - 2) {
        pastMonKeys.push({ key: dsKeys[i], year: pm.year });
      }
    }
    pastMonKeys.sort(function(a, b) { return b.year - a.year; });

    var pastMonths = [];
    for (var m = 0; m < pastMonKeys.length; m++) {
      var mk = pastMonKeys[m].key;
      var mSum = sumPeriodByHeader(ds[mk], activeHdr, flt);
      if (mSum.hasData && (mSum.qty !== 0 || mSum.net !== 0 || mSum.mrp !== 0)) {
        pastMonths.push({ label: mk, sum: mSum });
      }
    }

    var fySet = new Set();
    for (var j = 0; j < dsKeys.length; j++) {
      var k = dsKeys[j];
      if (k.indexOf('FULL_FY::') === 0) {
        var f1 = k.slice(9);
        if (fyStartYear(f1) > 0 && fyStartYear(f1) <= refFyStart - 2) fySet.add(f1);
      } else {
        var f2 = monToFy(k);
        if (f2 && fyStartYear(f2) > 0 && fyStartYear(f2) <= refFyStart - 2) fySet.add(f2);
      }
    }
    var pastFyList = Array.from(fySet).sort(function(a, b) { return fyStartYear(b) - fyStartYear(a); });

    var pastFys = [];
    for (var f = 0; f < pastFyList.length; f++) {
      var fy = pastFyList[f];
      var fySum = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
      if (ds['FULL_FY::' + fy]) {
        fySum = sumPeriodByHeader(ds['FULL_FY::' + fy], activeHdr, flt);
      } else {
        var ms = fyMonths(fy);
        for (var x = 0; x < ms.length; x++) {
          var part = sumPeriodByHeader(ds[ms[x]], activeHdr, flt);
          if (part.hasData) {
            fySum.qty += part.qty; fySum.net += part.net;
            fySum.mrp += part.mrp; fySum.disc += part.disc;
            fySum.hasData = true;
          }
        }
      }
      if (fySum.hasData && (fySum.qty !== 0 || fySum.net !== 0 || fySum.mrp !== 0)) {
        pastFys.push({ label: fy, sum: fySum });
      }
    }

    histCacheKey = sig;
    histCacheVal = { sig: sig, curMthFull: curMthFull, curYrFull: curYrFull, pastMonths: pastMonths, pastFys: pastFys };
    return histCacheVal;
  }

  function applyHeroFourBoxMultiYearAndOrder120() {
    var wraps = document.querySelectorAll('.krito-ly4-wrap-v1648');
    if (!wraps.length) return;

    var dt = getActiveType();
    var isAllowed = !!ALLOWED_HIST_TYPES[dt];
    var data = isAllowed ? computeMultiYearHeroData120() : null;

    for (var wi = 0; wi < wraps.length; wi++) {
      var wrap = wraps[wi];
      var card = wrap.parentElement;
      if (!card) continue;

      if (!isAllowed || !data) {
        wrap.classList.remove('k120-ly4-reordered');
        wrap.removeAttribute('data-k120-sig');
        var oldM = wrap.querySelector('.k120-hist-mth-wrap');
        var oldF = wrap.querySelector('.k120-hist-fy-wrap');
        if (oldM) oldM.remove();
        if (oldF) oldF.remove();
        continue;
      }

      wrap.classList.add('k120-ly4-reordered');
      var origRows = wrap.querySelectorAll('.krito-ly4-row-v1648');
      if (origRows[0]) origRows[0].classList.add('k120-r-mth-till');
      if (origRows[1]) origRows[1].classList.add('k120-r-mth-full');
      if (origRows[2]) origRows[2].classList.add('k120-r-yr-till');
      if (origRows[3]) origRows[3].classList.add('k120-r-yr-full');

      var kt = (card.textContent || '').toUpperCase();
      var mk = kt.indexOf('DISCOUNT') !== -1 ? 'disc'
        : (kt.indexOf('TOTAL MRP') !== -1 ? 'mrp'
        : (kt.indexOf('VALUE') !== -1 ? 'net'
        : (kt.indexOf('QTY') !== -1 ? 'qty' : '')));
      if (!mk) continue;

      var cardSig = data.sig + '|' + mk;
      if (wrap.getAttribute('data-k120-sig') === cardSig &&
          (data.pastMonths.length === 0 || wrap.querySelector('.k120-hist-mth-wrap')) &&
          (data.pastFys.length === 0 || wrap.querySelector('.k120-hist-fy-wrap'))) {
        continue;
      }

      var fmt = (mk === 'qty') ? fmtQ : fmtI;

      var mBox = wrap.querySelector('.k120-hist-mth-wrap');
      if (data.pastMonths.length === 0) {
        if (mBox) mBox.remove();
      } else {
        if (!mBox) {
          mBox = document.createElement('div');
          mBox.className = 'k120-hist-mth-wrap';
          wrap.appendChild(mBox);
        }
        var curMVal = data.curMthFull[mk] || 0;
        var mHtml = data.pastMonths.map(function(pm) {
          var v = pm.sum[mk] || 0;
          return '<div class="k120-hist-row">' +
            '<div class="k120-hist-lbl">Curr Mth <b>(Full ' + esc(pm.label) + ')</b></div>' +
            '<div class="k120-hist-right"><span class="k120-hist-val">' + fmt(v) + '</span>' + pctBadgeHtml(curMVal, v) + '</div>' +
          '</div>';
        }).join('');
        if (mBox.innerHTML !== mHtml) mBox.innerHTML = mHtml;
      }

      var fBox = wrap.querySelector('.k120-hist-fy-wrap');
      if (data.pastFys.length === 0) {
        if (fBox) fBox.remove();
      } else {
        if (!fBox) {
          fBox = document.createElement('div');
          fBox.className = 'k120-hist-fy-wrap';
          wrap.appendChild(fBox);
        }
        var curFVal = data.curYrFull[mk] || 0;
        var fHtml = data.pastFys.map(function(pf) {
          var v = pf.sum[mk] || 0;
          return '<div class="k120-hist-row">' +
            '<div class="k120-hist-lbl">Curr Yr <b>(Full ' + esc(pf.label) + ')</b></div>' +
            '<div class="k120-hist-right"><span class="k120-hist-val">' + fmt(v) + '</span>' + pctBadgeHtml(curFVal, v) + '</div>' +
          '</div>';
        }).join('');
        if (fBox.innerHTML !== fHtml) fBox.innerHTML = fHtml;
      }

      wrap.setAttribute('data-k120-sig', cardSig);
    }
  }

  function runAll120() {
    if (document.getElementById('viewerPinInp')) return;
    try { applyTopCardChanges120(); } catch (e) {}
    try { applyGrandCardHeaderLayout120(); } catch (e) {}
    try { applyHeroFourBoxMultiYearAndOrder120(); } catch (e) {}
  }

  ['renderApp', 'applyHeroHeaderConnectedLyV1649', 'runAllV1648', 'applyGlobalFilterEverywhereV1637'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16120) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        runAll120();
        return res;
      };
      window[fn]._v16120 = true;
    }
  });

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoHeroHdrSelV1649' || el.id === 'kritoGfClusterSelV1637' || el.id === 'kritoGfHdrSelV1637') {
      setTimeout(runAll120, 20);
      setTimeout(runAll120, 180);
    }
  }, true);

  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'kritoGfPartyInpV1637') {
      setTimeout(runAll120, 240);
    }
  }, true);

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    runAll120();
    setTimeout(runAll120, 220);
    setTimeout(runAll120, 800);
  }

})();

/* ===== BLOCK S085_installHeroSymmetryBigLabelAndThreeBoxesV16121 ===== */
(function installHeroSymmetryBigLabelAndThreeBoxesV16121() {

  if (window._kritoV16121HeroSymmetryInstalled) return;
  window._kritoV16121HeroSymmetryInstalled = true;

  var sp121 = new URLSearchParams(window.location.search || '');
  if (sp121.get('ba') === '1' || sp121.has('ba_unit') || sp121.has('unit_name')) return;

  var ALLOWED_TYPES_121 = { TERTIARY: true, SELL_IN: true, SELL_OUT: true };

  if (!document.getElementById('kritoV16121Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16121Css';
    st.textContent = [
      '.grand-card.k121-hero-pro .kpi-grid{display:grid !important;grid-template-columns:repeat(4, minmax(0, 1fr)) !important;gap:10px !important;align-items:stretch !important;}',
      '@media (max-width: 1180px){.grand-card.k121-hero-pro .kpi-grid{grid-template-columns:repeat(2, minmax(0, 1fr)) !important;}}',
      '@media (max-width: 640px){.grand-card.k121-hero-pro .kpi-grid{grid-template-columns:1fr !important;}}',

      '.grand-card.k121-hero-pro .kpi-box{display:flex !important;flex-direction:column !important;justify-content:flex-start !important;gap:0 !important;padding:11px 11px 10px 11px !important;}',
      '.grand-card.k121-hero-pro .kpi-split{display:grid !important;grid-template-columns:1.06fr 0.94fr !important;gap:8px !important;align-items:stretch !important;flex:0 0 auto !important;}',

      '.grand-card.k121-hero-pro .kpi-left{display:flex !important;flex-direction:column !important;justify-content:space-between !important;padding:4px 2px 4px 2px !important;min-width:0 !important;}',
      '.grand-card.k121-hero-pro .kpi-white-box{display:flex !important;flex-direction:column !important;justify-content:space-between !important;padding:6px 8px !important;border:1.5px solid rgba(255,255,255,0.62) !important;border-radius:9px !important;background:rgba(255,255,255,0.05) !important;min-width:0 !important;}',

      '.grand-card.k121-hero-pro .kpi-left .kpi-lbl{font-size:13.5px !important;font-weight:800 !important;color:#f8fafc !important;line-height:1.18 !important;min-height:33px !important;display:flex !important;align-items:flex-start !important;letter-spacing:0.01em !important;}',
      '.grand-card.k121-hero-pro .kpi-white-box .kpi-lbl{font-size:12.5px !important;font-weight:800 !important;color:#f1f5f9 !important;line-height:1.18 !important;min-height:31px !important;display:flex !important;align-items:flex-start !important;letter-spacing:0.01em !important;}',

      '.grand-card.k121-hero-pro .kpi-val{font-size:19px !important;font-weight:900 !important;line-height:1.15 !important;min-height:24px !important;margin-top:3px !important;white-space:nowrap !important;}',
      '.grand-card.k121-hero-pro .kpi-val span{font-size:11px !important;font-weight:700 !important;}',
      '.grand-card.k121-hero-pro .kpi-val-sm{font-size:15.5px !important;font-weight:800 !important;line-height:1.18 !important;min-height:24px !important;margin-top:3px !important;white-space:nowrap !important;}',
      '.grand-card.k121-hero-pro .kpi-val-sm span{font-size:10.5px !important;font-weight:700 !important;}',
      '.grand-card.k121-hero-pro .kpi-promo{margin-top:5px !important;font-size:10.5px !important;padding:2px 7px !important;}',

      '.grand-card.k121-hero-pro .kpi-sub{margin-top:auto !important;padding-top:6px !important;display:flex !important;flex-direction:column !important;align-items:flex-start !important;justify-content:flex-end !important;gap:3px !important;min-height:40px !important;font-size:10.5px !important;}',

      '.grand-card.k121-hero-pro .krito-ly4-wrap-v1648.k120-ly4-reordered{margin-top:8px !important;padding-top:8px !important;border-top:1.5px dashed rgba(148,163,184,0.52) !important;gap:0 !important;flex:1 1 auto !important;}',
      '.grand-card.k121-hero-pro .krito-ly4-wrap-v1648.k120-ly4-reordered > .krito-ly4-hdrtag-v1649{order:0 !important;margin:0 0 6px 0 !important;min-height:15px !important;}',

      '.grand-card.k121-hero-pro .krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-r-mth-till{order:10 !important;margin:0 !important;padding:4px 7px !important;background:rgba(15,23,42,0.58) !important;border:1.5px solid rgba(56,189,248,0.48) !important;border-bottom:1px solid rgba(148,163,184,0.16) !important;border-radius:8px 8px 0 0 !important;}',
      '.grand-card.k121-hero-pro .krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-r-yr-till{order:20 !important;margin:0 0 7px 0 !important;padding:4px 7px !important;background:rgba(15,23,42,0.58) !important;border:1.5px solid rgba(56,189,248,0.48) !important;border-top:none !important;border-radius:0 0 8px 8px !important;}',
      '.grand-card.k121-hero-pro .krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-r-yr-till.k121-solo-top{border-top:1.5px solid rgba(56,189,248,0.48) !important;border-radius:8px !important;}',

      '.grand-card.k121-hero-pro .krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-r-mth-full{order:30 !important;margin:0 !important;padding:4px 7px !important;background:rgba(15,23,42,0.58) !important;border:1.5px solid rgba(52,211,153,0.48) !important;border-bottom:1px solid rgba(148,163,184,0.16) !important;border-radius:8px 8px 0 0 !important;}',
      '.grand-card.k121-hero-pro .krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-r-mth-full.k121-solo-box{border-bottom:1.5px solid rgba(52,211,153,0.48) !important;border-radius:8px !important;margin-bottom:7px !important;}',
      '.grand-card.k121-hero-pro .krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-hist-mth-wrap{order:35 !important;margin:0 0 7px 0 !important;padding:0 !important;gap:0 !important;background:rgba(15,23,42,0.58) !important;border:1.5px solid rgba(52,211,153,0.48) !important;border-top:none !important;border-radius:0 0 8px 8px !important;overflow:hidden !important;}',

      '.grand-card.k121-hero-pro .krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-r-yr-full{order:40 !important;margin:0 !important;padding:4px 7px !important;background:rgba(15,23,42,0.58) !important;border:1.5px solid rgba(167,139,250,0.5) !important;border-bottom:1px solid rgba(148,163,184,0.16) !important;border-radius:8px 8px 0 0 !important;}',
      '.grand-card.k121-hero-pro .krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-r-yr-full.k121-solo-box{border-bottom:1.5px solid rgba(167,139,250,0.5) !important;border-radius:8px !important;}',
      '.grand-card.k121-hero-pro .krito-ly4-wrap-v1648.k120-ly4-reordered > .k120-hist-fy-wrap{order:45 !important;margin:0 !important;padding:0 !important;gap:0 !important;background:rgba(15,23,42,0.58) !important;border:1.5px solid rgba(167,139,250,0.5) !important;border-top:none !important;border-radius:0 0 8px 8px !important;overflow:hidden !important;}',

      '.grand-card.k121-hero-pro .k120-hist-mth-wrap .k120-hist-row, .grand-card.k121-hero-pro .k120-hist-fy-wrap .k120-hist-row{margin:0 !important;padding:3.5px 7px !important;background:transparent !important;border:none !important;border-bottom:1px solid rgba(148,163,184,0.14) !important;border-radius:0 !important;}',
      '.grand-card.k121-hero-pro .k120-hist-mth-wrap .k120-hist-row:last-child, .grand-card.k121-hero-pro .k120-hist-fy-wrap .k120-hist-row:last-child{border-bottom:none !important;}',

      '.grand-card.k121-hero-pro .krito-ly4-lbl-v1648, .grand-card.k121-hero-pro .k120-hist-lbl{font-size:9.8px !important;}',
      '.grand-card.k121-hero-pro .krito-ly4-val-v1648, .grand-card.k121-hero-pro .k120-hist-val{font-size:10.2px !important;}',
      '.grand-card.k121-hero-pro .krito-ly4-pct-v1648, .grand-card.k121-hero-pro .krito-ly4-badge-v1648{min-width:43px !important;padding:1px 4px !important;font-size:9px !important;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function equalizeHeroSymmetry121() {
    var gc = document.querySelector('.grand-card');
    if (!gc) return;

    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
    var isAllowed = !!ALLOWED_TYPES_121[dt];
    gc.classList.toggle('k121-hero-pro', isAllowed);

    var splits = gc.querySelectorAll('.kpi-box > .kpi-split');
    if (!isAllowed) {
      for (var r0 = 0; r0 < splits.length; r0++) splits[r0].style.removeProperty('min-height');
      return;
    }

    var maxSplitH = 0;
    for (var i = 0; i < splits.length; i++) splits[i].style.removeProperty('min-height');
    for (var j = 0; j < splits.length; j++) {
      var h = Math.ceil(splits[j].getBoundingClientRect().height || 0);
      if (h > maxSplitH) maxSplitH = h;
    }
    if (maxSplitH > 0) {
      for (var k = 0; k < splits.length; k++) splits[k].style.minHeight = maxSplitH + 'px';
    }

    var wraps = gc.querySelectorAll('.krito-ly4-wrap-v1648.k120-ly4-reordered');
    for (var w = 0; w < wraps.length; w++) {
      var wrap = wraps[w];
      var rMthTill = wrap.querySelector('.k120-r-mth-till');
      var rYrTill  = wrap.querySelector('.k120-r-yr-till');
      var rMthFull = wrap.querySelector('.k120-r-mth-full');
      var rYrFull  = wrap.querySelector('.k120-r-yr-full');
      var mHist    = wrap.querySelector('.k120-hist-mth-wrap');
      var fHist    = wrap.querySelector('.k120-hist-fy-wrap');

      if (rYrTill) {
        var mTillHid = !rMthTill || rMthTill.style.display === 'none';
        rYrTill.classList.toggle('k121-solo-top', mTillHid);
      }
      if (rMthFull) {
        rMthFull.classList.toggle('k121-solo-box', !(mHist && mHist.children.length > 0));
      }
      if (rYrFull) {
        rYrFull.classList.toggle('k121-solo-box', !(fHist && fHist.children.length > 0));
      }
    }
  }

  ['renderApp', 'applyHeroHeaderConnectedLyV1649', 'runAllV1648', 'applyGlobalFilterEverywhereV1637'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16121) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        equalizeHeroSymmetry121();
        return res;
      };
      window[fn]._v16121 = true;
    }
  });

  document.addEventListener('change', function(ev) {
    if (ev.target && (ev.target.id === 'kritoHeroHdrSelV1649' || ev.target.id === 'kritoGfClusterSelV1637' || ev.target.id === 'kritoGfHdrSelV1637')) {
      setTimeout(equalizeHeroSymmetry121, 30);
      setTimeout(equalizeHeroSymmetry121, 220);
    }
  }, true);

  window.addEventListener('resize', equalizeHeroSymmetry121);

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    equalizeHeroSymmetry121();
    setTimeout(equalizeHeroSymmetry121, 260);
    setTimeout(equalizeHeroSymmetry121, 860);
  }

})();

/* ===== BLOCK S086_fixHeroDataDisappearingAndRemoveTertiaryLabelV16122 ===== */
(function fixHeroDataDisappearingAndRemoveTertiaryLabelV16122() {

  if (window._kritoV16122Installed) return;
  window._kritoV16122Installed = true;

  var sp122 = new URLSearchParams(window.location.search || '');
  if (sp122.get('ba') === '1' || sp122.has('ba_unit') || sp122.has('unit_name')) return;

  var ALLOWED_TYPES_122 = { TERTIARY: true, SELL_IN: true, SELL_OUT: true };
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  if (!document.getElementById('kritoV16122Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16122Css';
    st.textContent = [
      '.grand-card.k121-hero-pro .kpi-left .kpi-lbl{min-height:22px !important;}',
      '.grand-card.k121-hero-pro .kpi-white-box .kpi-lbl{min-height:22px !important;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }

  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fyStartYear(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/);
    return m ? parseInt(m[1], 10) : 0;
  }
  function fyMonths(fy) {
    var sy = fyStartYear(fy); if (!sy) return [];
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getCaseEntry(obj, key) {
    if (!obj || !key) return null;
    if (obj[key] !== undefined) return obj[key];
    var ku = normUp(key), ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) if (normUp(ks[i]) === ku) return obj[ks[i]];
    return null;
  }
  function getActiveType() {
    return (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
  }
  function getBrandDs(dt) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[dt] && LIVE_PAYLOAD.datasets[dt][br]) return LIVE_PAYLOAD.datasets[dt][br];
    if (dt === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    return null;
  }
  function getActiveGlobalFilter() {
    var cl = '', pl = '';
    try {
      var gf = window._kritoGlobalFilterV1637 || window._kritoGlobalFilterStateV1637;
      if (gf) {
        if (gf.cluster) cl = normUp(gf.cluster);
        if (gf.party) pl = String(gf.party).trim().toLowerCase();
      }
    } catch (e) {}
    if (!cl) {
      var clSel = document.getElementById('kritoGfClusterSelV1637');
      if (clSel && clSel.value && normUp(clSel.value) !== 'ALL') cl = normUp(clSel.value);
    }
    if (!pl) {
      var pInp = document.getElementById('kritoGfPartyInpV1637');
      if (pInp && pInp.value) pl = String(pInp.value).trim().toLowerCase();
    }
    return { clusterUp: cl, partyLow: pl, hasFilter: !!(cl || pl) };
  }
  function getHeaderAllowedSet(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s41 = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s41 instanceof Set && s41.size > 0) return s41;
    }
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues && Array.isArray(ACTIVE_LINK.allowedHeaderValues[headerName])) {
      var unchk = (typeof UNCHECKED_ATTR_VALS !== 'undefined' && UNCHECKED_ATTR_VALS && UNCHECKED_ATTR_VALS[headerName] instanceof Set)
        ? UNCHECKED_ATTR_VALS[headerName] : null;
      var s = new Set();
      ACTIVE_LINK.allowedHeaderValues[headerName].forEach(function(v) {
        if (!unchk || !unchk.has(v)) s.add(normUp(v));
      });
      if (s.size > 0) return s;
    }
    return null;
  }
  function isSubValAllowed(v, allowSet) {
    var vu = normUp(v);
    if (allowSet) return allowSet.has(vu);
    return vu.indexOf('PROMO') === -1;
  }
  function sumPeriodFull(pObj, flt) {
    var o = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!pObj) return o;
    if (!flt || !flt.hasFilter) {
      var gt = pObj.grandTotal || pObj.summary;
      if (gt && (Number(gt.qty) || Number(gt.net) || Number(gt.mrp))) {
        return { qty: Math.round(Number(gt.qty) || 0), net: Math.round(Number(gt.net) || 0), mrp: Math.round(Number(gt.mrp) || 0), disc: Math.round(Number(gt.disc) || 0), hasData: true };
      }
    }
    if (Array.isArray(pObj.stores)) {
      for (var i = 0; i < pObj.stores.length; i++) {
        var s = pObj.stores[i]; if (!s) continue;
        if (flt && flt.clusterUp && normUp(s.manager || 'Unassigned') !== flt.clusterUp) continue;
        if (flt && flt.partyLow && String(s.party || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
        o.qty += Number(s.qty) || 0; o.net += Number(s.net) || 0;
        o.mrp += Number(s.mrp) || 0; o.disc += Number(s.disc) || 0;
        o.hasData = true;
      }
    }
    o.qty = Math.round(o.qty); o.net = Math.round(o.net); o.mrp = Math.round(o.mrp); o.disc = Math.round(o.disc);
    return o;
  }
  function sumPeriodByHeader(pObj, headerName, flt) {
    if (!pObj) return { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!headerName || headerName === 'ALL_WITH_PROMO') return sumPeriodFull(pObj, flt);
    var aObj = pObj.attributes ? getCaseEntry(pObj.attributes, headerName) : null;
    if (!aObj) return sumPeriodFull(pObj, flt);

    var allowSet = getHeaderAllowedSet(headerName);
    var o = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };

    if ((!flt || !flt.hasFilter) && aObj.totalsMetrics) {
      var ks = Object.keys(aObj.totalsMetrics);
      for (var i = 0; i < ks.length; i++) {
        if (!isSubValAllowed(ks[i], allowSet)) continue;
        var m = aObj.totalsMetrics[ks[i]];
        if (!Array.isArray(m)) continue;
        o.qty += Number(m[0]) || 0; o.net += Number(m[1]) || 0;
        o.mrp += Number(m[2]) || 0; o.disc += Number(m[3]) || 0;
        o.hasData = true;
      }
      o.qty = Math.round(o.qty); o.net = Math.round(o.net); o.mrp = Math.round(o.mrp); o.disc = Math.round(o.disc);
      return o;
    }

    if (Array.isArray(pObj.stores)) {
      for (var sIdx = 0; sIdx < pObj.stores.length; sIdx++) {
        var st = pObj.stores[sIdx]; if (!st) continue;
        if (flt && flt.clusterUp && normUp(st.manager || 'Unassigned') !== flt.clusterUp) continue;
        if (flt && flt.partyLow && String(st.party || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
        var stMap = aObj.byStore ? getCaseEntry(aObj.byStore, st.party) : null;
        if (!stMap) continue;
        var stQ = 0, vks = Object.keys(stMap);
        for (var j = 0; j < vks.length; j++) if (isSubValAllowed(vks[j], allowSet)) stQ += Number(stMap[vks[j]]) || 0;
        o.qty += stQ; o.hasData = true;
        var stTotQ = Number(st.qty) || 0;
        if (stTotQ > 0) {
          var ratio = Math.min(1, Math.max(0, stQ / stTotQ));
          o.net += (Number(st.net) || 0) * ratio;
          o.mrp += (Number(st.mrp) || 0) * ratio;
          o.disc += (Number(st.disc) || 0) * ratio;
        }
      }
      o.qty = Math.round(o.qty); o.net = Math.round(o.net); o.mrp = Math.round(o.mrp); o.disc = Math.round(o.disc);
      return o;
    }
    return sumPeriodFull(pObj, flt);
  }
  function pctBadgeHtml(curV, pastV) {
    var c = Number(curV) || 0, p = Number(pastV) || 0;
    if (!p) return c > 0 ? '<span class="krito-ly4-pct-v1648 is-new">★ NEW</span>' : '<span class="krito-ly4-pct-v1648 is-na">-</span>';
    var pct = ((c - p) / Math.abs(p)) * 100;
    if (!isFinite(pct)) return '<span class="krito-ly4-pct-v1648 is-na">-</span>';
    return '<span class="krito-ly4-pct-v1648 ' + (pct >= 0 ? 'is-up' : 'is-dn') + '">' + (pct >= 0 ? '▲ +' : '▼ ') + pct.toFixed(1) + '%</span>';
  }

  var histKey122 = '', histVal122 = null;

  function computeHistory122() {
    var dt = getActiveType();
    if (!ALLOWED_TYPES_122[dt]) return null;
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var activeP = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    if (!activeP) return null;
    var cal = window._kritoTopCalendarStateV1648 || { active: false };
    if (cal.active && cal.fromIso && cal.toIso) return null;

    var ds = getBrandDs(dt);
    if (!ds) return null;
    var dsKeys = Object.keys(ds);
    var hdrSel = document.getElementById('kritoHeroHdrSelV1649');
    var activeHdr = (hdrSel && hdrSel.value) ? hdrSel.value : '';
    var flt = getActiveGlobalFilter();
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';

    var sig = [LIVE_PAYLOAD.generatedAtIso || '', LIVE_PAYLOAD._kritoAllShardsReady108 ? '1' : '0', dsKeys.length, dt, br, activeP, activeHdr, flt.clusterUp, flt.partyLow].join('|');
    if (histKey122 === sig && histVal122) return histVal122;

    var refMonth = parseMon(activeP) ? activeP : '';
    var refFy = refMonth ? monToFy(refMonth) : (activeP.indexOf('FULL_FY::') === 0 ? activeP.slice(9) : '');
    if (!refMonth && refFy) {
      var fms = fyMonths(refFy);
      for (var fi = fms.length - 1; fi >= 0; fi--) if (ds[fms[fi]]) { refMonth = fms[fi]; break; }
    }
    if (!refMonth || !refFy) return null;

    var refMonInfo = parseMon(refMonth), refMon3 = refMonInfo.mon3, refYear = refMonInfo.year, refFyStart = fyStartYear(refFy);
    var curMthFull = sumPeriodByHeader(ds[refMonth], activeHdr, flt);
    var curYrFullObj = ds['FULL_FY::' + refFy];
    var curYrFull = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (curYrFullObj) curYrFull = sumPeriodByHeader(curYrFullObj, activeHdr, flt);
    else {
      var cMs = fyMonths(refFy);
      for (var ci = 0; ci < cMs.length; ci++) {
        var cp = sumPeriodByHeader(ds[cMs[ci]], activeHdr, flt);
        if (cp.hasData) { curYrFull.qty += cp.qty; curYrFull.net += cp.net; curYrFull.mrp += cp.mrp; curYrFull.disc += cp.disc; curYrFull.hasData = true; }
      }
    }

    var pastMonKeys = [];
    for (var i = 0; i < dsKeys.length; i++) {
      var pm = parseMon(dsKeys[i]);
      if (pm && pm.mon3 === refMon3 && pm.year <= refYear - 2) pastMonKeys.push({ key: dsKeys[i], year: pm.year });
    }
    pastMonKeys.sort(function(a, b) { return b.year - a.year; });

    var pastMonths = [];
    for (var m = 0; m < pastMonKeys.length; m++) {
      var mk = pastMonKeys[m].key, mSum = sumPeriodByHeader(ds[mk], activeHdr, flt);
      if (mSum.hasData && (mSum.qty !== 0 || mSum.net !== 0 || mSum.mrp !== 0)) pastMonths.push({ label: mk, sum: mSum });
    }

    var fySet = new Set();
    for (var j = 0; j < dsKeys.length; j++) {
      var k = dsKeys[j];
      if (k.indexOf('FULL_FY::') === 0) {
        var f1 = k.slice(9); if (fyStartYear(f1) > 0 && fyStartYear(f1) <= refFyStart - 2) fySet.add(f1);
      } else {
        var f2 = monToFy(k); if (f2 && fyStartYear(f2) > 0 && fyStartYear(f2) <= refFyStart - 2) fySet.add(f2);
      }
    }
    var pastFyList = Array.from(fySet).sort(function(a, b) { return fyStartYear(b) - fyStartYear(a); });

    var pastFys = [];
    for (var f = 0; f < pastFyList.length; f++) {
      var fy = pastFyList[f], fySum = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
      if (ds['FULL_FY::' + fy]) fySum = sumPeriodByHeader(ds['FULL_FY::' + fy], activeHdr, flt);
      else {
        var ms = fyMonths(fy);
        for (var x = 0; x < ms.length; x++) {
          var part = sumPeriodByHeader(ds[ms[x]], activeHdr, flt);
          if (part.hasData) { fySum.qty += part.qty; fySum.net += part.net; fySum.mrp += part.mrp; fySum.disc += part.disc; fySum.hasData = true; }
        }
      }
      if (fySum.hasData && (fySum.qty !== 0 || fySum.net !== 0 || fySum.mrp !== 0)) pastFys.push({ label: fy, sum: fySum });
    }

    histKey122 = sig;
    histVal122 = { sig: sig, curMthFull: curMthFull, curYrFull: curYrFull, pastMonths: pastMonths, pastFys: pastFys };
    return histVal122;
  }

  function cleanTertiaryHeadingAndSymmetry122() {
    var gc = document.querySelector('.grand-card');
    if (!gc) return;
    var dt = getActiveType();
    var isAllowed = !!ALLOWED_TYPES_122[dt];
    gc.classList.toggle('k121-hero-pro', isAllowed);

    if (isAllowed) {
      var lbls = gc.querySelectorAll('.kpi-left .kpi-lbl');
      for (var i = 0; i < lbls.length; i++) {
        var txt = String(lbls[i].textContent || '').trim();
        if (/^TERTIARY\s+NET\s+VALUE/i.test(txt)) {
          lbls[i].textContent = txt.replace(/^TERTIARY\s+/i, '');
        }
      }
    }

    var splits = gc.querySelectorAll('.kpi-box > .kpi-split');
    if (!isAllowed) {
      for (var r0 = 0; r0 < splits.length; r0++) splits[r0].style.removeProperty('min-height');
      return;
    }
    var maxH = 0;
    for (var s1 = 0; s1 < splits.length; s1++) splits[s1].style.removeProperty('min-height');
    for (var s2 = 0; s2 < splits.length; s2++) {
      var h = Math.ceil(splits[s2].getBoundingClientRect().height || 0);
      if (h > maxH) maxH = h;
    }
    if (maxH > 0) {
      for (var s3 = 0; s3 < splits.length; s3++) splits[s3].style.minHeight = maxH + 'px';
    }
  }

  function enhanceSingleWrap122(wrap) {
    if (!wrap || !wrap.parentElement) return;
    var dt = getActiveType();
    if (!ALLOWED_TYPES_122[dt]) {
      wrap.classList.remove('k120-ly4-reordered');
      var oM = wrap.querySelector('.k120-hist-mth-wrap'), oF = wrap.querySelector('.k120-hist-fy-wrap');
      if (oM) oM.remove();
      if (oF) oF.remove();
      return;
    }
    var data = computeHistory122();
    if (!data) return;

    wrap.classList.add('k120-ly4-reordered');
    var origRows = wrap.querySelectorAll('.krito-ly4-row-v1648');
    if (origRows[0]) origRows[0].classList.add('k120-r-mth-till');
    if (origRows[1]) origRows[1].classList.add('k120-r-mth-full');
    if (origRows[2]) origRows[2].classList.add('k120-r-yr-till');
    if (origRows[3]) origRows[3].classList.add('k120-r-yr-full');

    var card = wrap.parentElement;
    var kt = (card.textContent || '').toUpperCase();
    var mk = kt.indexOf('DISCOUNT') !== -1 ? 'disc'
      : (kt.indexOf('TOTAL MRP') !== -1 ? 'mrp'
      : (kt.indexOf('VALUE') !== -1 ? 'net'
      : (kt.indexOf('QTY') !== -1 ? 'qty' : '')));
    if (!mk) return;

    var fmt = (mk === 'qty') ? fmtQ : fmtI;

    var mBox = wrap.querySelector('.k120-hist-mth-wrap');
    if (data.pastMonths.length === 0) {
      if (mBox) mBox.remove();
    } else {
      if (!mBox) { mBox = document.createElement('div'); mBox.className = 'k120-hist-mth-wrap'; wrap.appendChild(mBox); }
      var curM = data.curMthFull[mk] || 0;
      var mHtml = data.pastMonths.map(function(pm) {
        var v = pm.sum[mk] || 0;
        return '<div class="k120-hist-row"><div class="k120-hist-lbl">Curr Mth <b>(Full ' + esc(pm.label) + ')</b></div><div class="k120-hist-right"><span class="k120-hist-val">' + fmt(v) + '</span>' + pctBadgeHtml(curM, v) + '</div></div>';
      }).join('');
      if (mBox.innerHTML !== mHtml) mBox.innerHTML = mHtml;
    }

    var fBox = wrap.querySelector('.k120-hist-fy-wrap');
    if (data.pastFys.length === 0) {
      if (fBox) fBox.remove();
    } else {
      if (!fBox) { fBox = document.createElement('div'); fBox.className = 'k120-hist-fy-wrap'; wrap.appendChild(fBox); }
      var curF = data.curYrFull[mk] || 0;
      var fHtml = data.pastFys.map(function(pf) {
        var v = pf.sum[mk] || 0;
        return '<div class="k120-hist-row"><div class="k120-hist-lbl">Curr Yr <b>(Full ' + esc(pf.label) + ')</b></div><div class="k120-hist-right"><span class="k120-hist-val">' + fmt(v) + '</span>' + pctBadgeHtml(curF, v) + '</div></div>';
      }).join('');
      if (fBox.innerHTML !== fHtml) fBox.innerHTML = fHtml;
    }

    if (origRows[2]) {
      var mTillHid = !origRows[0] || origRows[0].style.display === 'none';
      origRows[2].classList.toggle('k121-solo-top', mTillHid);
    }
    if (origRows[1]) origRows[1].classList.toggle('k121-solo-box', data.pastMonths.length === 0);
    if (origRows[3]) origRows[3].classList.toggle('k121-solo-box', data.pastFys.length === 0);
  }

  function enhanceAll122() {
    if (document.getElementById('viewerPinInp')) return;
    try { cleanTertiaryHeadingAndSymmetry122(); } catch (e) {}
    var wraps = document.querySelectorAll('.krito-ly4-wrap-v1648');
    for (var i = 0; i < wraps.length; i++) {
      try { enhanceSingleWrap122(wraps[i]); } catch (e) {}
    }
  }

  // Intercept v16.49B / v16.48 delayed outerHTML & insertAdjacentHTML writes synchronously
  var origOuterDesc = Object.getOwnPropertyDescriptor(Element.prototype, 'outerHTML');
  if (origOuterDesc && origOuterDesc.set && !Element.prototype._k122OuterPatched) {
    Object.defineProperty(Element.prototype, 'outerHTML', {
      configurable: true,
      get: origOuterDesc.get,
      set: function(val) {
        try {
          if (this.classList && this.classList.contains('krito-ly4-wrap-v1648')) {
            var newStr = String(val || '');
            if (ALLOWED_TYPES_122[getActiveType()] &&
                this.classList.contains('k120-ly4-reordered') &&
                this.getAttribute('data-k122-base') === newStr) {
              return;
            }
            var parent = this.parentElement;
            origOuterDesc.set.call(this, val);
            if (parent) {
              var fresh = parent.querySelector('.krito-ly4-wrap-v1648');
              if (fresh) {
                fresh.setAttribute('data-k122-base', newStr);
                enhanceSingleWrap122(fresh);
                cleanTertiaryHeadingAndSymmetry122();
              }
            }
            return;
          }
        } catch (e) {}
        return origOuterDesc.set.call(this, val);
      }
    });
    Element.prototype._k122OuterPatched = true;
  }

  if (typeof Element.prototype.insertAdjacentHTML === 'function' && !Element.prototype.insertAdjacentHTML._k122Patched) {
    var origInsertAdj = Element.prototype.insertAdjacentHTML;
    Element.prototype.insertAdjacentHTML = function(pos, text) {
      var res = origInsertAdj.apply(this, arguments);
      try {
        if (typeof text === 'string' && text.indexOf('krito-ly4-wrap-v1648') !== -1) {
          var fresh = this.querySelector('.krito-ly4-wrap-v1648');
          if (fresh) {
            fresh.setAttribute('data-k122-base', text);
            enhanceSingleWrap122(fresh);
            cleanTertiaryHeadingAndSymmetry122();
          }
        }
      } catch (e) {}
      return res;
    };
    Element.prototype.insertAdjacentHTML._k122Patched = true;
  }

  ['renderApp', 'applyHeroHeaderConnectedLyV1649', 'runAllV1648', 'applyGlobalFilterEverywhereV1637'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16122) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        enhanceAll122();
        return res;
      };
      window[fn]._v16122 = true;
    }
  });

  document.addEventListener('change', function(ev) {
    if (ev.target && (ev.target.id === 'kritoHeroHdrSelV1649' || ev.target.id === 'kritoGfClusterSelV1637' || ev.target.id === 'kritoGfHdrSelV1637')) {
      setTimeout(enhanceAll122, 30);
      setTimeout(enhanceAll122, 260);
    }
  }, true);

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    enhanceAll122();
    setTimeout(enhanceAll122, 320);
    setTimeout(enhanceAll122, 900);
  }

})();

/* ===== BLOCK S087_fixHeroWhiteBoxCompactAutoFitV16123 ===== */
(function fixHeroWhiteBoxCompactAutoFitV16123() {

  if (window._kritoV16123WhiteBoxFitInstalled) return;
  window._kritoV16123WhiteBoxFitInstalled = true;

  var sp123 = new URLSearchParams(window.location.search || '');
  if (sp123.get('ba') === '1' || sp123.has('ba_unit') || sp123.has('unit_name')) return;

  var ALLOWED_TYPES_123 = { TERTIARY: true, SELL_IN: true, SELL_OUT: true };

  if (!document.getElementById('kritoV16123Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16123Css';
    st.textContent = [
      '.grand-card.k121-hero-pro .kpi-split{display:grid !important;grid-template-columns:minmax(0, 1fr) auto !important;gap:6px !important;align-items:start !important;}',

      '.grand-card.k121-hero-pro .kpi-white-box{align-self:start !important;justify-content:flex-start !important;gap:2px !important;padding:5px 7px !important;width:auto !important;max-width:100% !important;min-width:0 !important;overflow:hidden !important;box-sizing:border-box !important;}',
      '.grand-card.k121-hero-pro .kpi-white-box > div{margin:0 !important;padding:0 !important;min-width:0 !important;}',
      '.grand-card.k121-hero-pro .kpi-white-box .kpi-lbl{font-size:11.5px !important;line-height:1.15 !important;min-height:0 !important;margin:0 !important;padding:0 !important;white-space:nowrap !important;}',
      '.grand-card.k121-hero-pro .kpi-white-box .kpi-val-sm{font-size:15px !important;line-height:1.18 !important;min-height:0 !important;margin-top:2px !important;white-space:nowrap !important;}',
      '.grand-card.k121-hero-pro .kpi-white-box .kpi-val-sm span{font-size:10px !important;font-weight:700 !important;}',
      '.grand-card.k121-hero-pro .kpi-white-box .kpi-sub{margin-top:3px !important;padding-top:0 !important;min-height:0 !important;gap:2px !important;line-height:1.15 !important;white-space:nowrap !important;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function autoFitWhiteBoxes123() {
    var gc = document.querySelector('.grand-card');
    if (!gc) return;
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
    if (!ALLOWED_TYPES_123[dt] || !gc.classList.contains('k121-hero-pro')) return;

    var splits = gc.querySelectorAll('.kpi-box > .kpi-split');
    for (var i = 0; i < splits.length; i++) {
      var split = splits[i];
      var leftBox = split.querySelector('.kpi-left');
      var wBox = split.querySelector('.kpi-white-box');
      if (!wBox) continue;

      var wLbl = wBox.querySelector('.kpi-lbl');
      var wVal = wBox.querySelector('.kpi-val-sm');
      var wSub = wBox.querySelector('.kpi-sub');
      var lVal = leftBox ? leftBox.querySelector('.kpi-val') : null;

      if (wLbl) wLbl.style.removeProperty('font-size');
      if (wVal) wVal.style.removeProperty('font-size');
      if (wSub) wSub.style.removeProperty('font-size');
      if (lVal) lVal.style.removeProperty('font-size');
      wBox.style.removeProperty('padding');

      var step = 0;
      while (step < 14) {
        var boxOverflow = (wBox.scrollWidth > wBox.clientWidth + 1);
        var splitOverflow = (split.scrollWidth > split.clientWidth + 1);
        var leftOverflow = (leftBox && leftBox.scrollWidth > leftBox.clientWidth + 1);
        if (!boxOverflow && !splitOverflow && !leftOverflow) break;

        step++;
        if (wVal) {
          var curWV = parseFloat(getComputedStyle(wVal).fontSize) || 15;
          if (curWV > 10.5) wVal.style.setProperty('font-size', (curWV - 0.6).toFixed(1) + 'px', 'important');
        }
        if (wLbl && step >= 2) {
          var curWL = parseFloat(getComputedStyle(wLbl).fontSize) || 11.5;
          if (curWL > 9.5) wLbl.style.setProperty('font-size', (curWL - 0.5).toFixed(1) + 'px', 'important');
        }
        if (wSub && step >= 3) {
          var curWS = parseFloat(getComputedStyle(wSub).fontSize) || 10.5;
          if (curWS > 9) wSub.style.setProperty('font-size', (curWS - 0.4).toFixed(1) + 'px', 'important');
        }
        if (leftOverflow && lVal && step >= 2) {
          var curLV = parseFloat(getComputedStyle(lVal).fontSize) || 19;
          if (curLV > 13.5) lVal.style.setProperty('font-size', (curLV - 0.6).toFixed(1) + 'px', 'important');
        }
        if (step >= 4) {
          wBox.style.setProperty('padding', '4px 5px', 'important');
        }
      }
    }
  }

  ['renderApp', 'applyHeroHeaderConnectedLyV1649', 'runAllV1648', 'applyGlobalFilterEverywhereV1637'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16123) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        autoFitWhiteBoxes123();
        return res;
      };
      window[fn]._v16123 = true;
    }
  });

  document.addEventListener('change', function(ev) {
    if (ev.target && (ev.target.id === 'kritoHeroHdrSelV1649' || ev.target.id === 'kritoGfClusterSelV1637' || ev.target.id === 'kritoGfHdrSelV1637')) {
      setTimeout(autoFitWhiteBoxes123, 40);
      setTimeout(autoFitWhiteBoxes123, 280);
    }
  }, true);

  window.addEventListener('resize', autoFitWhiteBoxes123);

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    autoFitWhiteBoxes123();
    setTimeout(autoFitWhiteBoxes123, 350);
    setTimeout(autoFitWhiteBoxes123, 950);
  }

})();

/* ===== BLOCK S088_installBossViewAnnualSummaryAndFyTabsV16124 ===== */
(function installBossViewAnnualSummaryAndFyTabsV16124() {

  if (window._kritoV16124BossViewInstalled) return;
  window._kritoV16124BossViewInstalled = true;

  var sp124 = new URLSearchParams(window.location.search || '');
  if (sp124.get('ba') === '1' || sp124.has('ba_unit') || sp124.has('unit_name')) return;

  var ALLOWED_DT_124 = { TERTIARY: true, SELL_IN: true, SELL_OUT: true };
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var FY_MON_ORDER = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];

  if (!document.getElementById('kritoV16124Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16124Css';
    st.textContent = [
      '.k124-std-hidden{display:none !important;}',

      '.k124-mode-wrap{display:inline-flex;align-items:center;gap:7px;background:linear-gradient(135deg,#fef3c7,#fde68a);border:2px solid #f59e0b;border-radius:10px;padding:3px 8px;box-shadow:0 3px 10px rgba(245,158,11,0.22);}',
      '.k124-mode-lbl{font-size:11px;font-weight:900;color:#92400e;text-transform:uppercase;letter-spacing:0.03em;white-space:nowrap;}',
      '.k124-mode-sel{border:1.5px solid #d97706;border-radius:7px;background:#ffffff;color:#0f172a;font-size:12px;font-weight:800;padding:4px 10px;cursor:pointer;outline:none;}',
      '.k124-mode-sel:focus{border-color:#4f46e5;box-shadow:0 0 0 2px rgba(79,70,229,0.2);}',

      '.k124-fy-bar{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:9px 14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;box-shadow:0 3px 10px rgba(15,23,42,0.04);}',
      '.k124-fy-tabs{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '.k124-fy-tab{padding:5px 12px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11.5px;font-weight:800;cursor:pointer;transition:0.15s;white-space:nowrap;}',
      '.k124-fy-tab:hover{border-color:#6366f1;background:#eef2ff;color:#312e81;}',
      '.k124-fy-tab.is-active{background:linear-gradient(135deg,#4f46e5,#3730a3);color:#ffffff;border-color:#3730a3;box-shadow:0 3px 8px rgba(79,70,229,0.3);}',

      '.k124-gran-wrap{display:inline-flex;align-items:center;background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:9px;padding:2px;gap:3px;}',
      '.k124-gran-btn{border:none;background:transparent;color:#475569;padding:4px 11px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
      '.k124-gran-btn.is-active{background:#0f172a;color:#ffffff;box-shadow:0 2px 6px rgba(15,23,42,0.25);}',

      '#kritoAsaRootV16124{display:flex;flex-direction:column;gap:14px;width:100%;}',

      '.k124-flt-card{background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%);color:#fff;border:1.5px solid #4f46e5;border-radius:14px;padding:12px 16px;display:flex;flex-direction:column;gap:10px;box-shadow:0 8px 24px rgba(15,23,42,0.14);}',
      '.k124-flt-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;}',
      '.k124-flt-grp{display:inline-flex;align-items:center;gap:7px;flex-wrap:wrap;}',
      '.k124-flt-sel{padding:5px 10px;border-radius:8px;border:1.5px solid #818cf8;background:#ffffff;color:#0f172a;font-size:11.5px;font-weight:800;cursor:pointer;max-width:250px;}',
      '.k124-flt-sel.is-stk{border-color:#34d399;}',

      '.k124-pipe-grid{display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:10px;}',
      '@media (max-width: 1120px){.k124-pipe-grid{grid-template-columns:repeat(2, minmax(0, 1fr));}}',
      '@media (max-width: 640px){.k124-pipe-grid{grid-template-columns:1fr;}}',
      '.k124-kpi{background:rgba(255,255,255,0.08);border:1.5px solid rgba(255,255,255,0.18);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:5px;}',
      '.k124-kpi.is-si{border-color:rgba(167,139,250,0.65);}',
      '.k124-kpi.is-so{border-color:rgba(56,189,248,0.65);}',
      '.k124-kpi.is-tr{border-color:rgba(52,211,153,0.65);}',
      '.k124-kpi.is-st{border-color:rgba(251,191,36,0.65);}',
      '.k124-kpi-top{display:flex;align-items:center;justify-content:space-between;gap:6px;}',
      '.k124-kpi-title{font-size:12px;font-weight:900;letter-spacing:0.02em;color:#f8fafc;}',
      '.k124-kpi-role{font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:99px;background:rgba(255,255,255,0.14);color:#e2e8f0;white-space:nowrap;}',
      '.k124-kpi-nums{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:2px;padding-top:5px;border-top:1px dashed rgba(255,255,255,0.18);}',
      '.k124-kpi-col{display:flex;flex-direction:column;gap:2px;min-width:0;}',
      '.k124-kpi-sublbl{font-size:9.5px;color:#94a3b8;font-weight:700;text-transform:uppercase;}',
      '.k124-kpi-big{font-size:15.5px;font-weight:900;line-height:1.15;white-space:nowrap;}',
      '.k124-kpi-ly{font-size:10px;color:#cbd5e1;font-weight:700;display:flex;align-items:center;gap:4px;flex-wrap:wrap;}',
      '.k124-kpi-foot{font-size:10.5px;font-weight:800;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.3);border-radius:6px;padding:3px 7px;margin-top:2px;}',

      '.k124-sec-card{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:14px;padding:13px 15px;box-shadow:0 5px 16px rgba(15,23,42,0.05);display:flex;flex-direction:column;gap:11px;}',
      '.k124-sec-card.sec-si{border-top:4px solid #7c3aed;}',
      '.k124-sec-card.sec-so{border-top:4px solid #0284c7;}',
      '.k124-sec-card.sec-tr{border-top:4px solid #059669;}',
      '.k124-sec-card.sec-st{border-top:4px solid #d97706;}',
      '.k124-sec-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding-bottom:8px;border-bottom:1px solid #e2e8f0;}',
      '.k124-sec-title{font-size:14.5px;font-weight:900;color:#0f172a;display:flex;align-items:center;gap:7px;flex-wrap:wrap;}',
      '.k124-sec-pill{font-size:10.5px;font-weight:800;padding:2px 9px;border-radius:99px;background:#eef2ff;color:#4338ca;border:1px solid #c7d2fe;}',
      '.k124-sec-meta{font-size:11px;font-weight:700;color:#475569;display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;}',

      '.k124-2col{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:12px;}',
      '@media (max-width: 980px){.k124-2col{grid-template-columns:1fr;}}',
      '.k124-chart-panel{background:#f8fafc;border:1px solid #e2e8f0;border-radius:11px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;min-width:0;}',
      '.k124-panel-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;}',
      '.k124-panel-title{font-size:12px;font-weight:800;color:#1e293b;}',
      '.k124-panel-tag{font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;background:#e0f2fe;color:#0369a1;}',
      '.k124-panel-tag.is-qty{background:#ede9fe;color:#6d28d9;}',
      '.k124-canvas-box{position:relative;width:100%;height:245px;}',
      '.k124-canvas-box-sm{position:relative;width:100%;height:225px;}',
      '.k124-empty-msg{height:100%;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:12px;font-weight:700;text-align:center;padding:16px;}',

      '.k124-plan-tbl{width:100%;border-collapse:collapse;font-size:12px;}',
      '.k124-plan-tbl th{background:#0f172a;color:#f8fafc;padding:8px 9px;font-weight:800;text-align:right;white-space:nowrap;border-bottom:2px solid #4f46e5;}',
      '.k124-plan-tbl th:first-child{text-align:left;}',
      '.k124-plan-tbl td{padding:7px 9px;border-bottom:1px solid #e2e8f0;text-align:right;white-space:nowrap;font-weight:600;color:#0f172a;}',
      '.k124-plan-tbl td:first-child{text-align:left;font-weight:800;color:#1e1b4b;}',
      '.k124-plan-tbl tr:nth-child(even) td{background:#f8fafc;}',
      '.k124-plan-tbl tr.k124-tot td{background:#eef2ff !important;border-top:2px solid #4f46e5;font-weight:900;color:#1e1b4b;}',
      '.k124-sub-mini{display:block;font-size:10px;font-weight:700;color:#64748b;margin-top:1px;}',
      '.k124-cov-hi{background:#fee2e2;color:#b91c1c;padding:2px 7px;border-radius:99px;font-size:10.5px;font-weight:800;}',
      '.k124-cov-ok{background:#dcfce7;color:#15803d;padding:2px 7px;border-radius:99px;font-size:10.5px;font-weight:800;}',
      '.k124-cov-lo{background:#fef3c7;color:#b45309;padding:2px 7px;border-radius:99px;font-size:10.5px;font-weight:800;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var ASA_STATE = {
    bossSubMode: 'ANNUAL_SUMMARY',
    selectedFy: '',
    granularity: 'MONTH',
    salesHeader: '',
    subCategory: 'ALL',
    stockGroup2Header: ''
  };

  var ASA_CHARTS = [];

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(1) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + 'k';
    return sg + '₹' + Math.round(a);
  }
  function fmtShortQ(v) {
    var n = Math.round(Number(v) || 0), a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 100000) return sg + (a / 100000).toFixed(2) + 'L';
    if (a >= 10000) return sg + (a / 1000).toFixed(1) + 'k';
    return sg + a.toLocaleString('en-IN');
  }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fyStart(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/);
    return m ? parseInt(m[1], 10) : 0;
  }
  function shiftFy(fy, dy) {
    var sy = fyStart(fy); if (!sy) return '';
    var ns = sy + dy;
    return ns + '-' + pad2((ns + 1) % 100);
  }
  function fyMonthsList(fy) {
    var sy = fyStart(fy); if (!sy) return [];
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getCaseEntry(obj, key) {
    if (!obj || !key) return null;
    if (obj[key] !== undefined) return obj[key];
    var ku = normUp(key), ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) if (normUp(ks[i]) === ku) return obj[ks[i]];
    return null;
  }
  function growthBadgeHtml(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }

  function isBossViewEligible124() {
    if (typeof VIEW_MODE === 'undefined' || VIEW_MODE !== 'GRAPHS') return false;
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
    return !!ALLOWED_DT_124[dt];
  }

  function getDatasetForType(typeKey) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey] && LIVE_PAYLOAD.datasets[typeKey][br]) {
      return LIVE_PAYLOAD.datasets[typeKey][br];
    }
    if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) {
      return LIVE_PAYLOAD.brands[br];
    }
    return {};
  }

  function getAllAvailableFys124() {
    var set = new Set();
    ['TERTIARY', 'SELL_IN', 'SELL_OUT', 'STOCK'].forEach(function(tk) {
      var ds = getDatasetForType(tk);
      Object.keys(ds).forEach(function(pk) {
        if (pk.indexOf('FULL_FY::') === 0) {
          var fy1 = pk.slice(9);
          if (fyStart(fy1) > 0) set.add(fy1);
        } else {
          var fy2 = monToFy(pk);
          if (fy2) set.add(fy2);
        }
      });
    });
    return Array.from(set).sort(function(a, b) { return fyStart(b) - fyStart(a); });
  }

  function getDefaultCurrentFy124(availFys) {
    if (typeof ACTIVE_YEAR2 !== 'undefined' && ACTIVE_YEAR2 && ACTIVE_YEAR2 !== 'ALL' && availFys.indexOf(ACTIVE_YEAR2) !== -1) {
      return ACTIVE_YEAR2;
    }
    var am = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    if (am.indexOf('FULL_FY::') === 0) {
      var f1 = am.slice(9);
      if (availFys.indexOf(f1) !== -1) return f1;
    } else if (parseMon(am)) {
      var f2 = monToFy(am);
      if (availFys.indexOf(f2) !== -1) return f2;
    }
    return availFys[0] || '2026-27';
  }

  function getAvailableHeadersForTypes(typeKeys) {
    var set = new Set();
    typeKeys.forEach(function(tk) {
      var ds = getDatasetForType(tk);
      Object.keys(ds).forEach(function(pk) {
        var p = ds[pk];
        if (p && p.attributes) Object.keys(p.attributes).forEach(function(h) { if (h) set.add(h); });
      });
    });
    var arr = Array.from(set).sort();
    var g5 = arr.find(function(h) { var u = normUp(h); return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5'; });
    var g7 = arr.find(function(h) { var u = normUp(h); return u === 'MASTER_GROUP NAME7' || u.indexOf('GROUP NAME7') !== -1 || u === 'GROUP7'; });
    var ordered = [];
    if (g5) ordered.push(g5);
    if (g7 && g7 !== g5) ordered.push(g7);
    arr.forEach(function(h) { if (ordered.indexOf(h) === -1) ordered.push(h); });
    return { all: ordered, g5: g5 || ordered[0] || '', g7: g7 || ordered[1] || '' };
  }

  function getAllowedSetForHeader(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s41 = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s41 instanceof Set && s41.size > 0) return s41;
    }
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues && Array.isArray(ACTIVE_LINK.allowedHeaderValues[headerName])) {
      var s = new Set();
      ACTIVE_LINK.allowedHeaderValues[headerName].forEach(function(v) { s.add(normUp(v)); });
      if (s.size > 0) return s;
    }
    return null;
  }

  function isSubValOk(valName, allowSet, subCatFilter) {
    var vu = normUp(valName);
    if (subCatFilter && subCatFilter !== 'ALL') return vu === normUp(subCatFilter);
    if (allowSet) return allowSet.has(vu);
    return vu.indexOf('PROMO') === -1;
  }

  function getPeriodMetrics124(pObj, headerName, subCatFilter) {
    var out = { qty: 0, net: 0, hasData: false };
    if (!pObj) return out;
    var hasSub = !!(subCatFilter && subCatFilter !== 'ALL');
    var useFull = (!headerName || headerName === 'ALL_WITH_PROMO') && !hasSub;
    if (useFull) {
      var gt = pObj.grandTotal || pObj.summary;
      if (gt && (Number(gt.qty) || Number(gt.net))) {
        return { qty: Math.round(Number(gt.qty) || 0), net: Math.round(Number(gt.net) || 0), hasData: true };
      }
      if (Array.isArray(pObj.stores)) {
        for (var i = 0; i < pObj.stores.length; i++) {
          out.qty += Number(pObj.stores[i].qty) || 0;
          out.net += Number(pObj.stores[i].net) || 0;
          out.hasData = true;
        }
        out.qty = Math.round(out.qty); out.net = Math.round(out.net);
      }
      return out;
    }

    var aObj = (pObj.attributes && headerName) ? getCaseEntry(pObj.attributes, headerName) : null;
    if (!aObj) return hasSub ? out : getPeriodMetrics124(pObj, 'ALL_WITH_PROMO', 'ALL');

    var allowSet = getAllowedSetForHeader(headerName);
    if (aObj.totalsMetrics) {
      var ks = Object.keys(aObj.totalsMetrics);
      for (var k = 0; k < ks.length; k++) {
        if (!isSubValOk(ks[k], allowSet, subCatFilter)) continue;
        var arr = aObj.totalsMetrics[ks[k]];
        if (!Array.isArray(arr)) continue;
        out.qty += Number(arr[0]) || 0;
        out.net += Number(arr[1]) || 0;
        out.hasData = true;
      }
      out.qty = Math.round(out.qty); out.net = Math.round(out.net);
      return out;
    }
    if (aObj.totals) {
      var full = getPeriodMetrics124(pObj, 'ALL_WITH_PROMO', 'ALL');
      var sumQ = 0, totAllQ = 0;
      Object.keys(aObj.totals).forEach(function(v) {
        var q = Number(aObj.totals[v]) || 0;
        totAllQ += q;
        if (isSubValOk(v, allowSet, subCatFilter)) { sumQ += q; out.hasData = true; }
      });
      out.qty = Math.round(sumQ);
      out.net = (totAllQ > 0 && full.net) ? Math.round(full.net * (sumQ / totAllQ)) : 0;
      return out;
    }
    return hasSub ? out : getPeriodMetrics124(pObj, 'ALL_WITH_PROMO', 'ALL');
  }

  function getCategoryBreakdown124(ds, periodKeys, headerName, isStockPointInTime) {
    var map = {};
    if (!ds || !headerName || headerName === 'ALL_WITH_PROMO') return map;
    var allowSet = getAllowedSetForHeader(headerName);

    var keysToUse = periodKeys.slice();
    if (isStockPointInTime) {
      var latest = '';
      for (var li = periodKeys.length - 1; li >= 0; li--) {
        var p = ds[periodKeys[li]];
        if (p && p.grandTotal && (Number(p.grandTotal.qty) > 0 || Number(p.grandTotal.net) > 0)) {
          latest = periodKeys[li];
          break;
        }
      }
      keysToUse = latest ? [latest] : [];
    }

    for (var i = 0; i < keysToUse.length; i++) {
      var pObj = ds[keysToUse[i]];
      if (!pObj || !pObj.attributes) continue;
      var aObj = getCaseEntry(pObj.attributes, headerName);
      if (!aObj) continue;

      if (aObj.totalsMetrics) {
        Object.keys(aObj.totalsMetrics).forEach(function(v) {
          if (!isSubValOk(v, allowSet, 'ALL')) return;
          var arr = aObj.totalsMetrics[v];
          if (!Array.isArray(arr)) return;
          var vu = normUp(v);
          if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0 };
          map[vu].qty += Number(arr[0]) || 0;
          map[vu].net += Number(arr[1]) || 0;
        });
      } else if (aObj.totals) {
        var full = getPeriodMetrics124(pObj, 'ALL_WITH_PROMO', 'ALL');
        var totQ = 0;
        Object.keys(aObj.totals).forEach(function(v) { totQ += Number(aObj.totals[v]) || 0; });
        Object.keys(aObj.totals).forEach(function(v) {
          if (!isSubValOk(v, allowSet, 'ALL')) return;
          var q = Number(aObj.totals[v]) || 0;
          var vu = normUp(v);
          if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0 };
          map[vu].qty += q;
          if (totQ > 0 && full.net) map[vu].net += full.net * (q / totQ);
        });
      }
    }
    Object.keys(map).forEach(function(k) {
      map[k].qty = Math.round(map[k].qty);
      map[k].net = Math.round(map[k].net);
    });
    return map;
  }

  function getFyTotals124(ds, fy, headerName, subCatFilter, isStock) {
    var ms = fyMonthsList(fy);
    if (isStock) {
      for (var i = ms.length - 1; i >= 0; i--) {
        var m = getPeriodMetrics124(ds[ms[i]], headerName, subCatFilter);
        if (m.hasData && (m.qty > 0 || m.net > 0)) return { qty: m.qty, net: m.net, hasData: true, monthUsed: ms[i] };
      }
      var foS = ds['FULL_FY::' + fy];
      if (foS) { var fmS = getPeriodMetrics124(foS, headerName, subCatFilter); return { qty: fmS.qty, net: fmS.net, hasData: fmS.hasData, monthUsed: fy }; }
      return { qty: 0, net: 0, hasData: false, monthUsed: '' };
    }
    var fo = ds['FULL_FY::' + fy];
    if (fo && (!subCatFilter || subCatFilter === 'ALL')) {
      var fm = getPeriodMetrics124(fo, headerName, subCatFilter);
      if (fm.hasData && (fm.qty > 0 || fm.net > 0)) return { qty: fm.qty, net: fm.net, hasData: true, activeMonths: ms.filter(function(x) { return !!ds[x]; }).length };
    }
    var q = 0, n = 0, cnt = 0, has = false;
    for (var j = 0; j < ms.length; j++) {
      var p = getPeriodMetrics124(ds[ms[j]], headerName, subCatFilter);
      if (p.hasData && (p.qty !== 0 || p.net !== 0)) { q += p.qty; n += p.net; cnt++; has = true; }
    }
    return { qty: Math.round(q), net: Math.round(n), hasData: has, activeMonths: cnt };
  }

  // =========================================================================
  // RAZOR-SHARP DATA LABELS FOR ANNUAL SUMMARY CHARTS (ZERO OVERLAP!)
  // =========================================================================
  function drawAsaChartLabels124(chart) {
    try {
      var ctx = chart.ctx;
      var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
      var isValChart = cid.indexOf('_VAL') !== -1;
      var isHoriz = !!(chart.options && chart.options.indexAxis === 'y');
      var area = chart.chartArea || { top: 20, bottom: chart.height, left: 0, right: chart.width };

      ctx.save();
      ctx.font = '700 10px "Segoe UI", Roboto, Arial, sans-serif';
      ctx.textBaseline = isHoriz ? 'middle' : 'bottom';
      ctx.textAlign = isHoriz ? 'left' : 'center';

      var drawnBoxes = [];
      for (var dIdx = 0; dIdx < chart.data.datasets.length; dIdx++) {
        var meta = chart.getDatasetMeta(dIdx);
        if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
        var vals = chart.data.datasets[dIdx].data || [];
        var lblColor = dIdx === 0 ? '#1e1b4b' : '#475569';

        for (var i = 0; i < meta.data.length; i++) {
          var v = Number(vals[i]);
          if (!isFinite(v) || v === 0) continue;
          var el = meta.data[i];
          if (!el) continue;

          var txt = isValChart ? fmtShortI(v) : fmtShortQ(v);
          var tw = ctx.measureText(txt).width;

          if (isHoriz) {
            var hx = Math.min(el.x + 5, chart.width - tw - 4);
            ctx.fillStyle = lblColor;
            ctx.fillText(txt, hx, el.y);
          } else {
            var vx = el.x;
            var vy = Math.max(area.top - 4, el.y - 3);
            for (var b = 0; b < drawnBoxes.length; b++) {
              var db = drawnBoxes[b];
              if (Math.abs(vx - db.x) < (tw + db.w) * 0.5 + 3 && Math.abs(vy - db.y) < 11) {
                vy = db.y - 12;
              }
            }
            if (vy < 11) vy = 11;
            drawnBoxes.push({ x: vx, y: vy, w: tw });
            ctx.fillStyle = lblColor;
            ctx.fillText(txt, vx, vy);
          }
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function hookChartPluginForAsa124() {
    if (typeof window.Chart === 'undefined') return false;
    var p = null;
    try { if (window.Chart.registry && window.Chart.registry.plugins) p = window.Chart.registry.plugins.get('kritoDataLabelsV1652'); } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; }
    }
    if (!p || typeof p.afterDatasetsDraw !== 'function') return false;
    if (!p.afterDatasetsDraw._v16124) {
      var prev = p.afterDatasetsDraw;
      p.afterDatasetsDraw = function(chart) {
        var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
        if (cid.indexOf('k124Asa_') === 0) {
          drawAsaChartLabels124(chart);
          return;
        }
        return prev.apply(this, arguments);
      };
      p.afterDatasetsDraw._v16124 = true;
    }
    return true;
  }

  function destroyAsaCharts124() {
    for (var i = 0; i < ASA_CHARTS.length; i++) {
      try { ASA_CHARTS[i].destroy(); } catch (e) {}
    }
    ASA_CHARTS = [];
  }

  function createDualBarChart124(canvasId, labels, cyData, lyData, cyLabel, lyLabel, isVal, cyColor, lyColor, isHoriz) {
    var cv = document.getElementById(canvasId);
    if (!cv || typeof window.Chart === 'undefined') return;
    var existing = window.Chart.getChart ? window.Chart.getChart(cv) : null;
    if (existing) { try { existing.destroy(); } catch (e) {} }

    var datasets = [
      {
        label: cyLabel,
        data: cyData,
        backgroundColor: cyColor,
        borderColor: cyColor,
        borderWidth: 1,
        borderRadius: 5,
        maxBarThickness: isHoriz ? 16 : 28
      }
    ];
    if (lyData && lyData.length > 0) {
      datasets.push({
        label: lyLabel,
        data: lyData,
        backgroundColor: lyColor,
        borderColor: lyColor,
        borderWidth: 1,
        borderRadius: 5,
        maxBarThickness: isHoriz ? 16 : 28
      });
    }

    var ch = new window.Chart(cv.getContext('2d'), {
      type: 'bar',
      data: { labels: labels, datasets: datasets },
      options: {
        indexAxis: isHoriz ? 'y' : 'x',
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 220 },
        layout: { padding: isHoriz ? { top: 6, right: 62, bottom: 4, left: 4 } : { top: 28, right: 8, bottom: 2, left: 2 } },
        plugins: {
          legend: { position: 'top', labels: { boxWidth: 12, padding: 10, font: { size: 11, weight: '700' } } },
          tooltip: {
            callbacks: {
              label: function(ctx) {
                var v = isHoriz ? ctx.parsed.x : ctx.parsed.y;
                return ctx.dataset.label + ': ' + (isVal ? fmtI(v) : (fmtQ(v) + ' Pcs'));
              }
            }
          }
        },
        scales: isHoriz
          ? {
              x: { beginAtZero: true, ticks: { font: { size: 10 }, callback: function(v) { return isVal ? fmtShortI(v) : fmtShortQ(v); } } },
              y: { ticks: { font: { size: 10.5, weight: '700' } } }
            }
          : {
              x: { ticks: { font: { size: 10.5, weight: '700' } } },
              y: { beginAtZero: true, ticks: { font: { size: 10 }, callback: function(v) { return isVal ? fmtShortI(v) : fmtShortQ(v); } } }
            }
      }
    });
    ASA_CHARTS.push(ch);
  }

  // =========================================================================
  // PART 1: FIX STANDARD VISUAL ANALYTICS (DEFAULT CY VS LY + FY TABS)
  // =========================================================================
  function findGraphBannerCard124() {
    var cards = document.querySelectorAll('#app .section-card');
    for (var i = 0; i < cards.length; i++) {
      if ((cards[i].textContent || '').indexOf('Visual Analytics Dashboard') !== -1) return cards[i];
    }
    return null;
  }

  function getStandardGraphSiblings124(bannerCard) {
    var out = [];
    if (!bannerCard || !bannerCard.parentElement) return out;
    var cur = bannerCard.nextElementSibling;
    while (cur) {
      if (cur.id !== 'kritoBossFyBarV16124' && cur.id !== 'kritoAsaRootV16124') out.push(cur);
      cur = cur.nextElementSibling;
    }
    return out;
  }

  function applyFyFilterToStandardCharts124(selFy) {
    if (!selFy || typeof window.Chart === 'undefined') return;
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var ds = getDatasetForType(dt);
    var lyFy = shiftFy(selFy, -1);
    var fyMs = fyMonthsList(selFy);
    var lyMs = fyMonthsList(lyFy);

    var hdrSel = document.getElementById('kritoVgHdrSelV1650');
    var activeHdr = (hdrSel && hdrSel.value) ? hdrSel.value : (getAvailableHeadersForTypes([dt]).g5 || 'ALL_WITH_PROMO');
    var isQty = (typeof GRAPH_METRIC !== 'undefined' && GRAPH_METRIC === 'QTY');

    var keepLabels = [], cyArr = [], lyArr = [], discArr = [], netArr = [];
    for (var i = 0; i < fyMs.length; i++) {
      var cm = getPeriodMetrics124(ds[fyMs[i]], activeHdr, 'ALL');
      var lm = getPeriodMetrics124(ds[lyMs[i]], activeHdr, 'ALL');
      if (cm.hasData || lm.hasData) {
        keepLabels.push(fyMs[i]);
        cyArr.push(isQty ? cm.qty : cm.net);
        lyArr.push(isQty ? lm.qty : lm.net);
        var gt = ds[fyMs[i]] && ds[fyMs[i]].grandTotal;
        discArr.push(gt ? (Number(gt.discPct) || 0) : 0);
        netArr.push(cm.net);
      }
    }
    if (keepLabels.length === 0) return;

    var ch1 = window.Chart.getChart ? window.Chart.getChart('chartMonthComparison') : null;
    if (ch1 && ch1.data && ch1.data.datasets) {
      ch1.data.labels = keepLabels;
      if (ch1.data.datasets[0]) ch1.data.datasets[0].data = cyArr;
      if (ch1.data.datasets[1]) ch1.data.datasets[1].data = lyArr;
      var card1 = ch1.canvas && ch1.canvas.closest('.chart-card');
      var sub1 = card1 ? card1.querySelector('.chart-card-head span') : null;
      if (sub1) sub1.textContent = 'FY ' + selFy + ' vs LY FY ' + lyFy + ' • Hover any bar for exact numbers';
      ch1.update();
    }

    var ch5 = window.Chart.getChart ? window.Chart.getChart('chartDiscountTrend') : null;
    if (ch5 && ch5.data && ch5.data.datasets) {
      ch5.data.labels = keepLabels;
      if (ch5.data.datasets[0]) ch5.data.datasets[0].data = discArr;
      if (ch5.data.datasets[1]) ch5.data.datasets[1].data = netArr;
      ch5.update();
    }

    var keepSet = new Set(keepLabels);
    var tables = document.querySelectorAll('#app .section-card table');
    for (var t = 0; t < tables.length; t++) {
      var th0 = tables[t].querySelector('thead th');
      if (!th0 || normUp(th0.textContent) !== 'MONTH') continue;
      var trs = tables[t].querySelectorAll('tbody tr');
      for (var r = 0; r < trs.length; r++) {
        if (trs[r].classList.contains('total-row')) continue;
        var mTxt = normUp(trs[r].children[0] ? trs[r].children[0].textContent : '').replace(/ACTIVE/g, '').trim();
        trs[r].style.display = keepSet.has(mTxt) ? '' : 'none';
      }
    }
  }

  // =========================================================================
  // PART 2: RENDER EXECUTIVE "ANNUAL SUMMARY ANALYSIS" DASHBOARD
  // =========================================================================
  function buildPipelineSectionHtml124(code, secCls, title, granTitle, hdrName, subCat, isStock, stockHdr2) {
    var fltTag = (hdrName === 'ALL_WITH_PROMO' ? 'All Items' : hdrName) + (subCat !== 'ALL' ? (' → ' + subCat) : '');
    var grpHtml = isStock
      ? '<div class="k124-2col">' +
          '<div class="k124-chart-panel"><div class="k124-panel-head"><span class="k124-panel-title">🧩 ' + esc(hdrName || 'Group 5') + ' — Stock Qty (CY vs LY)</span><span class="k124-panel-tag is-qty">Group 5</span></div><div class="k124-canvas-box-sm"><canvas id="k124Asa_' + code + '_G1_QTY"></canvas></div></div>' +
          '<div class="k124-chart-panel"><div class="k124-panel-head"><span class="k124-panel-title">🧩 ' + esc(stockHdr2 || 'Group 7') + ' — Stock Qty (CY vs LY)</span><span class="k124-panel-tag" style="background:#fef3c7;color:#92400e;">Group 7 / 2nd</span></div><div class="k124-canvas-box-sm"><canvas id="k124Asa_' + code + '_G2_QTY"></canvas></div></div>' +
        '</div>'
      : '<div class="k124-2col">' +
          '<div class="k124-chart-panel"><div class="k124-panel-head"><span class="k124-panel-title">🧩 ' + esc(hdrName || 'Group 5') + ' Split — Value (₹) CY vs LY</span><span class="k124-panel-tag">Value ₹</span></div><div class="k124-canvas-box-sm"><canvas id="k124Asa_' + code + '_GRP_VAL"></canvas></div></div>' +
          '<div class="k124-chart-panel"><div class="k124-panel-head"><span class="k124-panel-title">🧩 ' + esc(hdrName || 'Group 5') + ' Split — Qty (Pcs) CY vs LY</span><span class="k124-panel-tag is-qty">Qty Pcs</span></div><div class="k124-canvas-box-sm"><canvas id="k124Asa_' + code + '_GRP_QTY"></canvas></div></div>' +
        '</div>';

    return '<div class="k124-sec-card ' + secCls + '">' +
      '<div class="k124-sec-head">' +
        '<div class="k124-sec-title"><span>' + esc(title) + '</span><span class="k124-sec-pill">' + esc(fltTag) + '</span></div>' +
        '<div class="k124-sec-meta"><span>' + esc(granTitle) + '</span></div>' +
      '</div>' +
      '<div class="k124-2col">' +
        '<div class="k124-chart-panel"><div class="k124-panel-head"><span class="k124-panel-title">💰 Value Comparison (₹)</span><span class="k124-panel-tag">Value ₹</span></div><div class="k124-canvas-box"><canvas id="k124Asa_' + code + '_TREND_VAL"></canvas></div></div>' +
        '<div class="k124-chart-panel"><div class="k124-panel-head"><span class="k124-panel-title">📦 Quantity Comparison (Pcs)</span><span class="k124-panel-tag is-qty">Qty Pcs</span></div><div class="k124-canvas-box"><canvas id="k124Asa_' + code + '_TREND_QTY"></canvas></div></div>' +
      '</div>' +
      grpHtml +
    '</div>';
  }

  function showEmptyCanvasMsg(canvasId, msg) {
    var cv = document.getElementById(canvasId);
    if (cv && cv.parentElement) cv.parentElement.innerHTML = '<div class="k124-empty-msg">' + esc(msg) + '</div>';
  }

  function mountPipelineCharts124(code, ds, isStock, selFy, lyFy, allFysAsc, isFyMode, hdr1, subCat, cyCol, lyCol, stockHdr2) {
    var labels = [], cyV = [], lyV = [], cyQ = [], lyQ = [];

    if (isFyMode) {
      for (var fi = 0; fi < allFysAsc.length; fi++) {
        var fy = allFysAsc[fi];
        var t = getFyTotals124(ds, fy, hdr1, subCat, isStock);
        if (t.hasData && (t.qty !== 0 || t.net !== 0)) {
          labels.push('FY ' + fy);
          cyV.push(t.net);
          cyQ.push(t.qty);
        }
      }
      if (labels.length === 0) {
        showEmptyCanvasMsg('k124Asa_' + code + '_TREND_VAL', 'No FY Value data available');
        showEmptyCanvasMsg('k124Asa_' + code + '_TREND_QTY', 'No FY Qty data available');
      } else {
        createDualBarChart124('k124Asa_' + code + '_TREND_VAL', labels, cyV, null, 'FY Value (₹)', '', true, cyCol, lyCol, false);
        createDualBarChart124('k124Asa_' + code + '_TREND_QTY', labels, cyQ, null, 'FY Qty (Pcs)', '', false, cyCol, lyCol, false);
      }
    } else {
      var fyMs = fyMonthsList(selFy), lyMs = fyMonthsList(lyFy);
      for (var i = 0; i < fyMs.length; i++) {
        var cm = getPeriodMetrics124(ds[fyMs[i]], hdr1, subCat);
        var lm = getPeriodMetrics124(ds[lyMs[i]], hdr1, subCat);
        if (cm.hasData || lm.hasData) {
          labels.push(FY_MON_ORDER[i]);
          cyV.push(cm.net); lyV.push(lm.net);
          cyQ.push(cm.qty); lyQ.push(lm.qty);
        }
      }
      if (labels.length === 0) {
        showEmptyCanvasMsg('k124Asa_' + code + '_TREND_VAL', 'No Monthly Value data for FY ' + selFy + ' / ' + lyFy);
        showEmptyCanvasMsg('k124Asa_' + code + '_TREND_QTY', 'No Monthly Qty data for FY ' + selFy + ' / ' + lyFy);
      } else {
        createDualBarChart124('k124Asa_' + code + '_TREND_VAL', labels, cyV, lyV, 'CY ' + selFy + ' (₹)', 'LY ' + lyFy + ' (₹)', true, cyCol, '#94a3b8', false);
        createDualBarChart124('k124Asa_' + code + '_TREND_QTY', labels, cyQ, lyQ, 'CY ' + selFy + ' (Pcs)', 'LY ' + lyFy + ' (Pcs)', false, cyCol, '#94a3b8', false);
      }
    }

    var cyKeys = fyMonthsList(selFy), lyKeys = fyMonthsList(lyFy);

    function mountGroupChart(canvasId, grpHdr, isValChart) {
      if (!grpHdr || grpHdr === 'ALL_WITH_PROMO') {
        showEmptyCanvasMsg(canvasId, 'Select Group 5 or any Header above to view breakdown');
        return;
      }
      var cyM = getCategoryBreakdown124(ds, cyKeys, grpHdr, isStock);
      var lyM = getCategoryBreakdown124(ds, lyKeys, grpHdr, isStock);
      var ks = Array.from(new Set([].concat(Object.keys(cyM), Object.keys(lyM))));
      var items = ks.map(function(k) {
        var c = cyM[k] || { name: '', qty: 0, net: 0 }, l = lyM[k] || { name: '', qty: 0, net: 0 };
        return { name: c.name || l.name || k, cyV: c.net, lyV: l.net, cyQ: c.qty, lyQ: l.qty };
      }).filter(function(x) {
        return (isValChart ? (x.cyV || x.lyV) : (x.cyQ || x.lyQ)) && (subCat === 'ALL' || normUp(x.name) === normUp(subCat) || isStock);
      }).sort(function(a, b) {
        return isValChart ? ((b.cyV - a.cyV) || (b.lyV - a.lyV)) : ((b.cyQ - a.cyQ) || (b.lyQ - a.lyQ));
      }).slice(0, 8);

      if (items.length === 0) {
        showEmptyCanvasMsg(canvasId, 'No ' + grpHdr + ' data available');
        return;
      }
      createDualBarChart124(
        canvasId,
        items.map(function(x) { return x.name.length > 18 ? (x.name.slice(0, 18) + '…') : x.name; }),
        items.map(function(x) { return isValChart ? x.cyV : x.cyQ; }),
        items.map(function(x) { return isValChart ? x.lyV : x.lyQ; }),
        'CY ' + selFy,
        'LY ' + lyFy,
        isValChart,
        cyCol,
        '#94a3b8',
        true
      );
    }

    if (isStock) {
      mountGroupChart('k124Asa_' + code + '_G1_QTY', hdr1, false);
      mountGroupChart('k124Asa_' + code + '_G2_QTY', stockHdr2, false);
    } else {
      mountGroupChart('k124Asa_' + code + '_GRP_VAL', hdr1, true);
      mountGroupChart('k124Asa_' + code + '_GRP_QTY', hdr1, false);
    }
  }

  function renderAnnualSummaryDashboard124(anchorEl, availFys) {
    destroyAsaCharts124();
    hookChartPluginForAsa124();

    var root = document.getElementById('kritoAsaRootV16124');
    if (!root) {
      root = document.createElement('div');
      root.id = 'kritoAsaRootV16124';
      anchorEl.insertAdjacentElement('afterend', root);
    }

    var selFy = ASA_STATE.selectedFy;
    var lyFy = shiftFy(selFy, -1);
    var isFyMode = (ASA_STATE.granularity === 'FY');

    var dsSI = getDatasetForType('SELL_IN');
    var dsSO = getDatasetForType('SELL_OUT');
    var dsTR = getDatasetForType('TERTIARY');
    var dsST = getDatasetForType('STOCK');

    var salesHdrInfo = getAvailableHeadersForTypes(['TERTIARY', 'SELL_OUT', 'SELL_IN']);
    var stockHdrInfo = getAvailableHeadersForTypes(['STOCK']);

    if (!ASA_STATE.salesHeader || (ASA_STATE.salesHeader !== 'ALL_WITH_PROMO' && salesHdrInfo.all.indexOf(ASA_STATE.salesHeader) === -1)) {
      ASA_STATE.salesHeader = salesHdrInfo.g5 || 'ALL_WITH_PROMO';
    }
    if (!ASA_STATE.stockGroup2Header || stockHdrInfo.all.indexOf(ASA_STATE.stockGroup2Header) === -1) {
      ASA_STATE.stockGroup2Header = stockHdrInfo.g7 || stockHdrInfo.all.find(function(h) { return h !== salesHdrInfo.g5; }) || salesHdrInfo.g5 || '';
    }

    var salesHdr = ASA_STATE.salesHeader;
    var stockHdr1 = (salesHdr !== 'ALL_WITH_PROMO' && stockHdrInfo.all.indexOf(salesHdr) !== -1) ? salesHdr : (stockHdrInfo.g5 || salesHdr);
    var stockHdr2 = ASA_STATE.stockGroup2Header;

    var fyMs = fyMonthsList(selFy);
    var lyMs = fyMonthsList(lyFy);
    var subCatMap = getCategoryBreakdown124(dsTR, fyMs, salesHdr, false);
    if (Object.keys(subCatMap).length === 0) subCatMap = getCategoryBreakdown124(dsSO, fyMs, salesHdr, false);
    var subCats = Object.values(subCatMap).sort(function(a, b) { return b.net - a.net; }).map(function(x) { return x.name; });
    if (ASA_STATE.subCategory !== 'ALL' && subCats.indexOf(ASA_STATE.subCategory) === -1) ASA_STATE.subCategory = 'ALL';
    var subCat = ASA_STATE.subCategory;

    var kSI_cy = getFyTotals124(dsSI, selFy, salesHdr, subCat, false);
    var kSI_ly = getFyTotals124(dsSI, lyFy,  salesHdr, subCat, false);
    var kSO_cy = getFyTotals124(dsSO, selFy, salesHdr, subCat, false);
    var kSO_ly = getFyTotals124(dsSO, lyFy,  salesHdr, subCat, false);
    var kTR_cy = getFyTotals124(dsTR, selFy, salesHdr, subCat, false);
    var kTR_ly = getFyTotals124(dsTR, lyFy,  salesHdr, subCat, false);
    var kST_cy = getFyTotals124(dsST, selFy, stockHdr1, subCat, true);
    var kST_ly = getFyTotals124(dsST, lyFy,  stockHdr1, subCat, true);

    var sellThruQ = kSO_cy.qty > 0 ? ((kTR_cy.qty / kSO_cy.qty) * 100).toFixed(1) + '%' : '-';
    var sellThruV = kSO_cy.net > 0 ? ((kTR_cy.net / kSO_cy.net) * 100).toFixed(1) + '%' : '-';
    var avgMthTrQ = kTR_cy.activeMonths > 0 ? (kTR_cy.qty / kTR_cy.activeMonths) : 0;
    var coverMths = (avgMthTrQ > 0 && kST_cy.qty > 0) ? (kST_cy.qty / avgMthTrQ).toFixed(1) : '-';

    var hdrOptsHtml = salesHdrInfo.all.map(function(h) {
      return '<option value="' + esc(h) + '"' + (salesHdr === h ? ' selected' : '') + '>📌 ' + esc(h) + ' (W/o Promo)</option>';
    }).join('') + '<option value="ALL_WITH_PROMO"' + (salesHdr === 'ALL_WITH_PROMO' ? ' selected' : '') + '>🌐 All Items (With Promo)</option>';

    var subCatOptsHtml = '<option value="ALL"' + (subCat === 'ALL' ? ' selected' : '') + '>All Categories (' + subCats.length + ')</option>' +
      subCats.map(function(c) { return '<option value="' + esc(c) + '"' + (subCat === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('');

    var stk2OptsHtml = stockHdrInfo.all.map(function(h) {
      return '<option value="' + esc(h) + '"' + (stockHdr2 === h ? ' selected' : '') + '>📦 Stock 2nd Group: ' + esc(h) + '</option>';
    }).join('') || '<option value="">No 2nd Stock Header</option>';

    var brName = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    var granTitle = isFyMode ? 'FY-Wise Multi-Year Comparison' : ('FY ' + selFy + ' vs LY FY ' + lyFy + ' (Monthly)');

    var planHdr = (salesHdr !== 'ALL_WITH_PROMO') ? salesHdr : (salesHdrInfo.g5 || '');
    var planSI = getCategoryBreakdown124(dsSI, fyMs, planHdr, false);
    var planSO = getCategoryBreakdown124(dsSO, fyMs, planHdr, false);
    var planTR = getCategoryBreakdown124(dsTR, fyMs, planHdr, false);
    var planST = getCategoryBreakdown124(dsST, fyMs, planHdr, true);
    var planTR_ly = getCategoryBreakdown124(dsTR, lyMs, planHdr, false);

    var catKeysSet = new Set([].concat(Object.keys(planSI), Object.keys(planSO), Object.keys(planTR), Object.keys(planST)));
    var planRows = Array.from(catKeysSet).map(function(k) {
      var si = planSI[k] || { name: '', qty: 0, net: 0 };
      var so = planSO[k] || { name: '', qty: 0, net: 0 };
      var tr = planTR[k] || { name: '', qty: 0, net: 0 };
      var st = planST[k] || { name: '', qty: 0, net: 0 };
      var trL = planTR_ly[k] || { qty: 0, net: 0 };
      var nm = tr.name || so.name || si.name || st.name || k;
      return { name: nm, si: si, so: so, tr: tr, trL: trL, st: st };
    }).filter(function(r) {
      return (r.si.qty || r.so.qty || r.tr.qty || r.st.qty) && (subCat === 'ALL' || normUp(r.name) === normUp(subCat));
    }).sort(function(a, b) { return (b.tr.net - a.tr.net) || (b.so.net - a.so.net) || (b.st.qty - a.st.qty); });

    var pTot = { siQ:0, siV:0, soQ:0, soV:0, trQ:0, trV:0, trLQ:0, trLV:0, stQ:0, stV:0 };
    var planTbodyHtml = planRows.map(function(r) {
      pTot.siQ += r.si.qty; pTot.siV += r.si.net; pTot.soQ += r.so.qty; pTot.soV += r.so.net;
      pTot.trQ += r.tr.qty; pTot.trV += r.tr.net; pTot.trLQ += r.trL.qty; pTot.trLV += r.trL.net;
      pTot.stQ += r.st.qty; pTot.stV += r.st.net;
      var stPct = r.so.qty > 0 ? ((r.tr.qty / r.so.qty) * 100).toFixed(1) + '%' : '-';
      var avgQ = kTR_cy.activeMonths > 0 ? (r.tr.qty / kTR_cy.activeMonths) : 0;
      var cov = (avgQ > 0 && r.st.qty > 0) ? (r.st.qty / avgQ) : -1;
      var covHtml = cov < 0 ? '-' : ('<span class="' + (cov > 4 ? 'k124-cov-hi' : (cov < 1.5 ? 'k124-cov-lo' : 'k124-cov-ok')) + '">' + cov.toFixed(1) + ' M</span>');
      return '<tr>' +
        '<td>' + esc(r.name) + '</td>' +
        '<td><b>' + fmtShortI(r.si.net) + '</b><span class="k124-sub-mini">' + fmtQ(r.si.qty) + ' Pcs</span></td>' +
        '<td><b>' + fmtShortI(r.so.net) + '</b><span class="k124-sub-mini">' + fmtQ(r.so.qty) + ' Pcs</span></td>' +
        '<td style="color:#047857;"><b>' + fmtShortI(r.tr.net) + '</b><span class="k124-sub-mini">' + fmtQ(r.tr.qty) + ' Pcs</span></td>' +
        '<td>' + growthBadgeHtml(r.tr.net, r.trL.net) + '</td>' +
        '<td style="color:#b45309;"><b>' + fmtShortI(r.st.net) + '</b><span class="k124-sub-mini">' + fmtQ(r.st.qty) + ' Pcs</span></td>' +
        '<td><b>' + stPct + '</b></td>' +
        '<td>' + covHtml + '</td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:14px;">No category data available for this selection.</td></tr>';

    var totStPct = pTot.soQ > 0 ? ((pTot.trQ / pTot.soQ) * 100).toFixed(1) + '%' : '-';
    var totAvgQ = kTR_cy.activeMonths > 0 ? (pTot.trQ / kTR_cy.activeMonths) : 0;
    var totCov = (totAvgQ > 0 && pTot.stQ > 0) ? (pTot.stQ / totAvgQ).toFixed(1) + ' M' : '-';
    var planTotHtml = planRows.length > 0 ? (
      '<tr class="k124-tot">' +
        '<td>TOTAL (' + planRows.length + ' Categories)</td>' +
        '<td>' + fmtShortI(pTot.siV) + '<span class="k124-sub-mini">' + fmtQ(pTot.siQ) + ' Pcs</span></td>' +
        '<td>' + fmtShortI(pTot.soV) + '<span class="k124-sub-mini">' + fmtQ(pTot.soQ) + ' Pcs</span></td>' +
        '<td>' + fmtShortI(pTot.trV) + '<span class="k124-sub-mini">' + fmtQ(pTot.trQ) + ' Pcs</span></td>' +
        '<td>' + growthBadgeHtml(pTot.trV, pTot.trLV) + '</td>' +
        '<td>' + fmtShortI(pTot.stV) + '<span class="k124-sub-mini">' + fmtQ(pTot.stQ) + ' Pcs</span></td>' +
        '<td>' + totStPct + '</td>' +
        '<td>' + totCov + '</td>' +
      '</tr>'
    ) : '';

    root.innerHTML =
      '<div class="k124-flt-card">' +
        '<div class="k124-flt-row">' +
          '<div style="font-size:15px;font-weight:900;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<span>🏆 ANNUAL SUMMARY ANALYSIS — ' + esc(brName) + '</span>' +
            '<span style="font-size:11px;background:#10b981;color:#fff;padding:2px 9px;border-radius:99px;">' + esc(granTitle) + '</span>' +
          '</div>' +
          '<div class="k124-flt-grp">' +
            '<select id="k124SalesHdrSel" class="k124-flt-sel" title="Filter Group 5 / Other Group across Sell In, Sell Out, Tertiary & Stock">' + hdrOptsHtml + '</select>' +
            '<select id="k124SubCatSel" class="k124-flt-sel" title="Drilldown into a specific Category across all 4 stages">' + subCatOptsHtml + '</select>' +
            '<select id="k124StockHdr2Sel" class="k124-flt-sel is-stk" title="Secondary Group for Market Stock (Default: Group 7)">' + stk2OptsHtml + '</select>' +
          '</div>' +
        '</div>' +
        '<div class="k124-pipe-grid">' +
          '<div class="k124-kpi is-si">' +
            '<div class="k124-kpi-top"><span class="k124-kpi-title">📥 1. SELL IN</span><span class="k124-kpi-role">Purchase Kiya</span></div>' +
            '<div class="k124-kpi-nums">' +
              '<div class="k124-kpi-col"><span class="k124-kpi-sublbl">Value (₹)</span><span class="k124-kpi-big" style="color:#c4b5fd;">' + fmtShortI(kSI_cy.net) + '</span><span class="k124-kpi-ly">LY: ' + fmtShortI(kSI_ly.net) + ' ' + growthBadgeHtml(kSI_cy.net, kSI_ly.net) + '</span></div>' +
              '<div class="k124-kpi-col"><span class="k124-kpi-sublbl">Qty (Pcs)</span><span class="k124-kpi-big" style="color:#fff;">' + fmtQ(kSI_cy.qty) + '</span><span class="k124-kpi-ly">LY: ' + fmtQ(kSI_ly.qty) + ' ' + growthBadgeHtml(kSI_cy.qty, kSI_ly.qty) + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="k124-kpi is-so">' +
            '<div class="k124-kpi-top"><span class="k124-kpi-title">📤 2. SELL OUT</span><span class="k124-kpi-role">Retailers Billed</span></div>' +
            '<div class="k124-kpi-nums">' +
              '<div class="k124-kpi-col"><span class="k124-kpi-sublbl">Value (₹)</span><span class="k124-kpi-big" style="color:#38bdf8;">' + fmtShortI(kSO_cy.net) + '</span><span class="k124-kpi-ly">LY: ' + fmtShortI(kSO_ly.net) + ' ' + growthBadgeHtml(kSO_cy.net, kSO_ly.net) + '</span></div>' +
              '<div class="k124-kpi-col"><span class="k124-kpi-sublbl">Qty (Pcs)</span><span class="k124-kpi-big" style="color:#fff;">' + fmtQ(kSO_cy.qty) + '</span><span class="k124-kpi-ly">LY: ' + fmtQ(kSO_ly.qty) + ' ' + growthBadgeHtml(kSO_cy.qty, kSO_ly.qty) + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="k124-kpi is-tr">' +
            '<div class="k124-kpi-top"><span class="k124-kpi-title">🔥 3. TERTIARY</span><span class="k124-kpi-role">Customer Sale</span></div>' +
            '<div class="k124-kpi-nums">' +
              '<div class="k124-kpi-col"><span class="k124-kpi-sublbl">Value (₹)</span><span class="k124-kpi-big" style="color:#34d399;">' + fmtShortI(kTR_cy.net) + '</span><span class="k124-kpi-ly">LY: ' + fmtShortI(kTR_ly.net) + ' ' + growthBadgeHtml(kTR_cy.net, kTR_ly.net) + '</span></div>' +
              '<div class="k124-kpi-col"><span class="k124-kpi-sublbl">Qty (Pcs)</span><span class="k124-kpi-big" style="color:#fff;">' + fmtQ(kTR_cy.qty) + '</span><span class="k124-kpi-ly">LY: ' + fmtQ(kTR_ly.qty) + ' ' + growthBadgeHtml(kTR_cy.qty, kTR_ly.qty) + '</span></div>' +
            '</div>' +
            '<div class="k124-kpi-foot">⚡ Sell-Thru (Tert/Sell Out): Qty ' + sellThruQ + ' | Val ' + sellThruV + '</div>' +
          '</div>' +
          '<div class="k124-kpi is-st">' +
            '<div class="k124-kpi-top"><span class="k124-kpi-title">📦 4. MARKET STOCK</span><span class="k124-kpi-role">Bacha Hua Stock</span></div>' +
            '<div class="k124-kpi-nums">' +
              '<div class="k124-kpi-col"><span class="k124-kpi-sublbl">Closing Val (' + esc(kST_cy.monthUsed || selFy) + ')</span><span class="k124-kpi-big" style="color:#fbbf24;">' + fmtShortI(kST_cy.net) + '</span><span class="k124-kpi-ly">LY: ' + fmtShortI(kST_ly.net) + ' ' + growthBadgeHtml(kST_cy.net, kST_ly.net) + '</span></div>' +
              '<div class="k124-kpi-col"><span class="k124-kpi-sublbl">Closing Qty</span><span class="k124-kpi-big" style="color:#fff;">' + fmtQ(kST_cy.qty) + '</span><span class="k124-kpi-ly">LY: ' + fmtQ(kST_ly.qty) + ' ' + growthBadgeHtml(kST_cy.qty, kST_ly.qty) + '</span></div>' +
            '</div>' +
            '<div class="k124-kpi-foot">🧭 Stock Cover: <b>' + coverMths + (coverMths !== '-' ? ' Months' : '') + '</b> (at avg monthly Tertiary)</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      buildPipelineSectionHtml124('SI', 'sec-si', '📥 1. SELL IN (Humne Jo Purchase Kiya)', granTitle, salesHdr, subCat, false) +
      buildPipelineSectionHtml124('SO', 'sec-so', '📤 2. SELL OUT (Retailers Ko Billed Kiya)', granTitle, salesHdr, subCat, false) +
      buildPipelineSectionHtml124('TR', 'sec-tr', '🔥 3. TERTIARY (Retailer Ne Customer Ko Billed Kiya)', granTitle, salesHdr, subCat, false) +
      buildPipelineSectionHtml124('ST', 'sec-st', '📦 4. MARKET STOCK (Market Mein Bacha Hua Stock)', granTitle, stockHdr1, subCat, true, stockHdr2) +
      '<div class="k124-sec-card" style="border-top:4px solid #0f172a;">' +
        '<div class="k124-sec-head">' +
          '<div class="k124-sec-title"><span>🎯 NEXT SEASON PURCHASE PLANNING MATRIX (' + esc(planHdr || 'Category') + ')</span><span class="k124-sec-pill">FY ' + esc(selFy) + '</span></div>' +
          '<div class="k124-sec-meta"><span>🟢 1.5–4M = Healthy Cover</span><span>🟡 &lt;1.5M = Re-Order Needed</span><span>🔴 &gt;4M = High Stock</span></div>' +
        '</div>' +
        '<div style="overflow-x:auto;">' +
          '<table class="k124-plan-tbl">' +
            '<thead><tr><th>Category (' + esc(planHdr || 'Group 5') + ')</th><th>📥 Sell In</th><th>📤 Sell Out</th><th>🔥 Tertiary (CY)</th><th>Tert vs LY</th><th>📦 Market Stock</th><th>Sell-Thru %</th><th>Stock Cover</th></tr></thead>' +
            '<tbody>' + planTbodyHtml + planTotHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    var sortedFysAsc = availFys.slice().sort(function(a, b) { return fyStart(a) - fyStart(b); });
    mountPipelineCharts124('SI', dsSI, false, selFy, lyFy, sortedFysAsc, isFyMode, salesHdr, subCat, '#7c3aed', '#a78bfa');
    mountPipelineCharts124('SO', dsSO, false, selFy, lyFy, sortedFysAsc, isFyMode, salesHdr, subCat, '#0284c7', '#38bdf8');
    mountPipelineCharts124('TR', dsTR, false, selFy, lyFy, sortedFysAsc, isFyMode, salesHdr, subCat, '#059669', '#34d399');
    mountPipelineCharts124('ST', dsST, true,  selFy, lyFy, sortedFysAsc, isFyMode, stockHdr1, subCat, '#d97706', '#fbbf24', stockHdr2);
  }

  // =========================================================================
  // PART 3: MOUNT YELLOW-BOX DROPDOWN + FY TABS BAR & ORCHESTRATE BOSS VIEW
  // =========================================================================
  function mountBossViewControlsAndRender124() {
    var oldFy = document.getElementById('kritoBossFyBarV16124');
    var oldAsa = document.getElementById('kritoAsaRootV16124');

    if (!isBossViewEligible124()) {
      destroyAsaCharts124();
      if (oldFy) oldFy.remove();
      if (oldAsa) oldAsa.remove();
      var hid = document.querySelectorAll('.k124-std-hidden');
      for (var h = 0; h < hid.length; h++) hid[h].classList.remove('k124-std-hidden');
      return;
    }

    var banner = findGraphBannerCard124();
    if (!banner) return;

    var availFys = getAllAvailableFys124();
    if (!ASA_STATE.selectedFy || availFys.indexOf(ASA_STATE.selectedFy) === -1) {
      ASA_STATE.selectedFy = getDefaultCurrentFy124(availFys);
    }

    var titleEl = banner.firstElementChild;
    var metricWrap = banner.lastElementChild;
    var modeWrap = document.getElementById('kritoBossModeWrapV16124');
    if (!modeWrap) {
      modeWrap = document.createElement('div');
      modeWrap.id = 'kritoBossModeWrapV16124';
      modeWrap.className = 'k124-mode-wrap';
      modeWrap.innerHTML =
        '<span class="k124-mode-lbl">📊 View:</span>' +
        '<select id="kritoBossModeSelV16124" class="k124-mode-sel">' +
          '<option value="ANNUAL_SUMMARY">🏆 ANNUAL SUMMARY ANALYSIS</option>' +
          '<option value="STANDARD">📈 Visual Analytics (Standard)</option>' +
        '</select>';
      if (metricWrap && metricWrap !== titleEl) banner.insertBefore(modeWrap, metricWrap);
      else banner.appendChild(modeWrap);
    }
    var modeSel = document.getElementById('kritoBossModeSelV16124');
    if (modeSel && modeSel.value !== ASA_STATE.bossSubMode) modeSel.value = ASA_STATE.bossSubMode;

    var fyBar = document.getElementById('kritoBossFyBarV16124');
    if (!fyBar) {
      fyBar = document.createElement('div');
      fyBar.id = 'kritoBossFyBarV16124';
      fyBar.className = 'k124-fy-bar';
      banner.insertAdjacentElement('afterend', fyBar);
    }
    var fyBtnsHtml = availFys.map(function(fy) {
      var ly = shiftFy(fy, -1);
      var isAct = (fy === ASA_STATE.selectedFy);
      return '<button type="button" class="k124-fy-tab' + (isAct ? ' is-active' : '') + '" data-k124-fy="' + esc(fy) + '">📅 FY ' + esc(fy) + ' <span style="opacity:0.8;font-size:10px;">(vs ' + esc(ly) + ')</span></button>';
    }).join('');

    var granHtml = (ASA_STATE.bossSubMode === 'ANNUAL_SUMMARY')
      ? '<div class="k124-gran-wrap">' +
          '<button type="button" class="k124-gran-btn' + (ASA_STATE.granularity === 'MONTH' ? ' is-active' : '') + '" data-k124-gran="MONTH">🗓️ Month-Wise (CY vs LY)</button>' +
          '<button type="button" class="k124-gran-btn' + (ASA_STATE.granularity === 'FY' ? ' is-active' : '') + '" data-k124-gran="FY">📊 FY-Wise (All Years)</button>' +
        '</div>'
      : '<span style="font-size:11.5px;font-weight:800;color:#4f46e5;">Showing CY FY ' + esc(ASA_STATE.selectedFy) + ' vs LY FY ' + esc(shiftFy(ASA_STATE.selectedFy, -1)) + ' (Click any FY tab to compare)</span>';

    fyBar.innerHTML =
      '<div class="k124-fy-tabs"><span style="font-size:11.5px;font-weight:900;color:#1e293b;">Select FY:</span>' + fyBtnsHtml + '</div>' +
      granHtml;

    var stdSiblings = getStandardGraphSiblings124(banner);
    if (ASA_STATE.bossSubMode === 'ANNUAL_SUMMARY') {
      if (metricWrap && metricWrap !== titleEl && metricWrap !== modeWrap) metricWrap.classList.add('k124-std-hidden');
      for (var s = 0; s < stdSiblings.length; s++) stdSiblings[s].classList.add('k124-std-hidden');
      renderAnnualSummaryDashboard124(fyBar, availFys);
    } else {
      destroyAsaCharts124();
      if (oldAsa) oldAsa.remove();
      if (metricWrap) metricWrap.classList.remove('k124-std-hidden');
      for (var s2 = 0; s2 < stdSiblings.length; s2++) stdSiblings[s2].classList.remove('k124-std-hidden');
      setTimeout(function() { applyFyFilterToStandardCharts124(ASA_STATE.selectedFy); }, 60);
      setTimeout(function() { applyFyFilterToStandardCharts124(ASA_STATE.selectedFy); }, 280);
    }
  }

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoBossModeSelV16124') {
      ev.stopPropagation();
      ASA_STATE.bossSubMode = el.value || 'ANNUAL_SUMMARY';
      mountBossViewControlsAndRender124();
      return;
    }
    if (el.id === 'k124SalesHdrSel') {
      ev.stopPropagation();
      ASA_STATE.salesHeader = el.value || 'ALL_WITH_PROMO';
      ASA_STATE.subCategory = 'ALL';
      mountBossViewControlsAndRender124();
      return;
    }
    if (el.id === 'k124SubCatSel') {
      ev.stopPropagation();
      ASA_STATE.subCategory = el.value || 'ALL';
      mountBossViewControlsAndRender124();
      return;
    }
    if (el.id === 'k124StockHdr2Sel') {
      ev.stopPropagation();
      ASA_STATE.stockGroup2Header = el.value || '';
      mountBossViewControlsAndRender124();
      return;
    }
    if (el.id === 'kritoVgHdrSelV1650' && isBossViewEligible124() && ASA_STATE.bossSubMode === 'STANDARD') {
      setTimeout(function() { applyFyFilterToStandardCharts124(ASA_STATE.selectedFy); }, 120);
    }
  }, true);

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var fyBtn = t.closest('[data-k124-fy]');
    if (fyBtn) {
      ev.preventDefault(); ev.stopPropagation();
      ASA_STATE.selectedFy = fyBtn.getAttribute('data-k124-fy') || ASA_STATE.selectedFy;
      mountBossViewControlsAndRender124();
      return;
    }
    var gBtn = t.closest('[data-k124-gran]');
    if (gBtn) {
      ev.preventDefault(); ev.stopPropagation();
      ASA_STATE.granularity = gBtn.getAttribute('data-k124-gran') || 'MONTH';
      mountBossViewControlsAndRender124();
      return;
    }
  }, true);

  if (typeof window.renderApp === 'function' && !window.renderApp._v16124) {
    var origRender124 = window.renderApp;
    window.renderApp = function() {
      destroyAsaCharts124();
      var res = origRender124.apply(this, arguments);
      if (isBossViewEligible124()) {
        hookChartPluginForAsa124();
        mountBossViewControlsAndRender124();
        if (ASA_STATE.bossSubMode === 'STANDARD') {
          setTimeout(function() { applyFyFilterToStandardCharts124(ASA_STATE.selectedFy); }, 280);
          setTimeout(function() { applyFyFilterToStandardCharts124(ASA_STATE.selectedFy); }, 650);
        }
      }
      return res;
    };
    window.renderApp._v16124 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && isBossViewEligible124()) {
    hookChartPluginForAsa124();
    setTimeout(mountBossViewControlsAndRender124, 120);
  }

})();

/* ===== BLOCK S089_installBossViewHdAnimatedAndMaster4StageV16125 ===== */
(function installBossViewHdAnimatedAndMaster4StageV16125() {

  if (window._kritoV16125BossViewHdInstalled) return;
  window._kritoV16125BossViewHdInstalled = true;
  window._kritoV16124BossViewInstalled = true;

  var sp125 = new URLSearchParams(window.location.search || '');
  if (sp125.get('ba') === '1' || sp125.has('ba_unit') || sp125.has('unit_name')) return;

  var ALLOWED_DT_125 = { TERTIARY: true, SELL_IN: true, SELL_OUT: true };
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var FY_MON_ORDER = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];

  if (!document.getElementById('kritoV16125Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16125Css';
    st.textContent = [
      '#kritoBossModeWrapV16124, #kritoBossFyBarV16124, #kritoAsaRootV16124{display:none !important;}',
      '.k125-std-hidden{display:none !important;}',

      '@keyframes k125FadeUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}',
      '.k125-anim-in{animation:k125FadeUp 0.42s cubic-bezier(0.22,1,0.36,1) both;}',

      '.k125-mode-wrap{display:inline-flex;align-items:center;gap:7px;background:linear-gradient(135deg,#fef3c7,#fde68a);border:2px solid #f59e0b;border-radius:10px;padding:3px 8px;box-shadow:0 3px 10px rgba(245,158,11,0.25);}',
      '.k125-mode-lbl{font-size:11px;font-weight:900;color:#92400e;text-transform:uppercase;letter-spacing:0.03em;white-space:nowrap;}',
      '.k125-mode-sel{border:1.5px solid #d97706;border-radius:7px;background:#ffffff;color:#0f172a;font-size:12px;font-weight:800;padding:4px 10px;cursor:pointer;outline:none;}',
      '.k125-mode-sel:focus{border-color:#4f46e5;box-shadow:0 0 0 2px rgba(79,70,229,0.2);}',

      '.k125-fy-bar{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:9px 14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;box-shadow:0 4px 14px rgba(15,23,42,0.05);}',
      '.k125-fy-tabs{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '.k125-fy-tab{padding:5px 12px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11.5px;font-weight:800;cursor:pointer;transition:all 0.18s ease;white-space:nowrap;}',
      '.k125-fy-tab:hover{border-color:#6366f1;background:#eef2ff;color:#312e81;transform:translateY(-1px);}',
      '.k125-fy-tab.is-active{background:linear-gradient(135deg,#4f46e5,#3730a3);color:#ffffff;border-color:#3730a3;box-shadow:0 4px 12px rgba(79,70,229,0.34);}',

      '.k125-gran-wrap{display:inline-flex;align-items:center;background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:9px;padding:2px;gap:3px;}',
      '.k125-gran-btn{border:none;background:transparent;color:#475569;padding:4px 11px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
      '.k125-gran-btn.is-active{background:linear-gradient(135deg,#0f172a,#1e293b);color:#ffffff;box-shadow:0 2px 8px rgba(15,23,42,0.28);}',

      '#kritoAsaRootV16125{display:flex;flex-direction:column;gap:14px;width:100%;}',

      '.k125-flt-card{background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 55%,#0f172a 100%);color:#fff;border:1.5px solid #4f46e5;border-radius:15px;padding:13px 16px;display:flex;flex-direction:column;gap:11px;box-shadow:0 12px 30px rgba(15,23,42,0.18);}',
      '.k125-flt-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;}',
      '.k125-flt-grp{display:inline-flex;align-items:center;gap:7px;flex-wrap:wrap;}',
      '.k125-flt-sel{padding:5px 10px;border-radius:8px;border:1.5px solid #818cf8;background:#ffffff;color:#0f172a;font-size:11.5px;font-weight:800;cursor:pointer;max-width:240px;}',
      '.k125-flt-sel.is-stk{border-color:#34d399;}',

      '.k125-pipe-grid{display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:10px;}',
      '@media (max-width: 1120px){.k125-pipe-grid{grid-template-columns:repeat(2, minmax(0, 1fr));}}',
      '@media (max-width: 640px){.k125-pipe-grid{grid-template-columns:1fr;}}',
      '.k125-kpi{background:rgba(255,255,255,0.07);border:1.5px solid rgba(255,255,255,0.16);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:5px;transition:transform 0.18s ease, box-shadow 0.18s ease;}',
      '.k125-kpi:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,0.22);}',
      '.k125-kpi.is-si{border-color:rgba(167,139,250,0.68);}',
      '.k125-kpi.is-so{border-color:rgba(56,189,248,0.68);}',
      '.k125-kpi.is-tr{border-color:rgba(52,211,153,0.68);}',
      '.k125-kpi.is-st{border-color:rgba(251,191,36,0.68);}',
      '.k125-kpi-top{display:flex;align-items:center;justify-content:space-between;gap:6px;}',
      '.k125-kpi-title{font-size:12px;font-weight:900;letter-spacing:0.02em;color:#f8fafc;}',
      '.k125-kpi-role{font-size:9.5px;font-weight:700;padding:1px 7px;border-radius:99px;background:rgba(255,255,255,0.14);color:#e2e8f0;white-space:nowrap;}',
      '.k125-kpi-nums{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:2px;padding-top:5px;border-top:1px dashed rgba(255,255,255,0.18);}',
      '.k125-kpi-col{display:flex;flex-direction:column;gap:2px;min-width:0;}',
      '.k125-kpi-sublbl{font-size:9.5px;color:#94a3b8;font-weight:700;text-transform:uppercase;}',
      '.k125-kpi-big{font-size:15.5px;font-weight:900;line-height:1.15;white-space:nowrap;}',
      '.k125-kpi-ly{font-size:10px;color:#cbd5e1;font-weight:700;display:flex;align-items:center;gap:4px;flex-wrap:wrap;}',
      '.k125-kpi-foot{font-size:10.5px;font-weight:800;color:#fde68a;background:rgba(245,158,11,0.15);border:1px solid rgba(251,191,36,0.34);border-radius:6px;padding:3px 7px;margin-top:2px;}',

      '.k125-master-card{background:linear-gradient(180deg,#ffffff 0%,#f8fafc 100%);border:2px solid #4f46e5;border-radius:16px;padding:14px 16px;box-shadow:0 12px 32px rgba(79,70,229,0.12);display:flex;flex-direction:column;gap:10px;}',
      '.k125-master-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-bottom:10px;border-bottom:1.5px solid #e2e8f0;}',
      '.k125-master-title{font-size:15.5px;font-weight:900;color:#0f172a;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
      '.k125-master-badge{font-size:10.5px;font-weight:900;padding:3px 10px;border-radius:99px;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#ffffff;letter-spacing:0.02em;}',
      '.k125-master-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;background:#eef2ff;border:1.5px solid #c7d2fe;border-radius:11px;padding:8px 11px;}',
      '.k125-master-flts{display:inline-flex;align-items:center;gap:7px;flex-wrap:wrap;}',
      '.k125-m-sel{padding:5px 10px;border-radius:8px;border:1.5px solid #6366f1;background:#ffffff;color:#0f172a;font-size:12px;font-weight:800;cursor:pointer;max-width:255px;box-shadow:0 2px 5px rgba(79,70,229,0.1);}',
      '.k125-m-sel.is-sub{border-color:#059669;background:#ecfdf5;color:#065f46;}',
      '.k125-m-toggles{display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;}',
      '.k125-st-chk{display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:99px;font-size:11px;font-weight:800;cursor:pointer;border:1.5px solid #cbd5e1;background:#ffffff;color:#475569;user-select:none;transition:0.15s;}',
      '.k125-st-chk.on-si{border-color:#7c3aed;background:#f5f3ff;color:#5b21b6;}',
      '.k125-st-chk.on-so{border-color:#0284c7;background:#f0f9ff;color:#0369a1;}',
      '.k125-st-chk.on-tr{border-color:#059669;background:#ecfdf5;color:#047857;}',
      '.k125-st-chk.on-st{border-color:#d97706;background:#fffbeb;color:#b45309;}',
      '.k125-m-canvas-box{position:relative;width:100%;height:375px;}',
      '.k125-m-canvas-box-dual{position:relative;width:100%;height:310px;}',
      '.k125-m-legend-note{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:11px;font-weight:700;color:#475569;padding-top:4px;border-top:1px dashed #cbd5e1;}',

      '.k125-sec-card{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:15px;padding:14px 16px;box-shadow:0 6px 22px rgba(15,23,42,0.06);display:flex;flex-direction:column;gap:12px;}',
      '.k125-sec-card.sec-si{border-top:4px solid #7c3aed;}',
      '.k125-sec-card.sec-so{border-top:4px solid #0284c7;}',
      '.k125-sec-card.sec-tr{border-top:4px solid #059669;}',
      '.k125-sec-card.sec-st{border-top:4px solid #d97706;}',
      '.k125-sec-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding-bottom:8px;border-bottom:1.5px solid #f1f5f9;}',
      '.k125-sec-title{font-size:14.5px;font-weight:900;color:#0f172a;display:flex;align-items:center;gap:7px;flex-wrap:wrap;}',
      '.k125-sec-pill{font-size:10.5px;font-weight:800;padding:2px 9px;border-radius:99px;background:#eef2ff;color:#4338ca;border:1px solid #c7d2fe;}',
      '.k125-sec-meta{font-size:11px;font-weight:700;color:#475569;display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;}',

      '.k125-2col{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:12px;}',
      '@media (max-width: 980px){.k125-2col{grid-template-columns:1fr;}}',
      '.k125-chart-panel{background:linear-gradient(180deg,#ffffff 0%,#f8fafc 100%);border:1.5px solid #e2e8f0;border-radius:12px;padding:11px 13px;display:flex;flex-direction:column;gap:7px;min-width:0;box-shadow:0 3px 10px rgba(15,23,42,0.03);}',
      '.k125-chart-panel.is-grp-hd{background:linear-gradient(180deg,#ffffff 0%,#f5f7ff 100%);border-color:#c7d2fe;box-shadow:0 4px 14px rgba(79,70,229,0.07);}',
      '.k125-panel-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding-bottom:5px;border-bottom:1px dashed #e2e8f0;}',
      '.k125-panel-title{font-size:12.5px;font-weight:800;color:#0f172a;display:inline-flex;align-items:center;gap:6px;}',
      '.k125-hd-dot{width:8px;height:8px;border-radius:50%;display:inline-block;}',
      '.k125-panel-tag{font-size:10px;font-weight:800;padding:2px 8px;border-radius:99px;background:#e0f2fe;color:#0369a1;}',
      '.k125-panel-tag.is-qty{background:#ede9fe;color:#6d28d9;}',
      '.k125-panel-tag.is-hd{background:linear-gradient(135deg,#0f172a,#312e81);color:#e0e7ff;}',
      '.k125-canvas-box{position:relative;width:100%;height:260px;}',
      '.k125-canvas-box-grp{position:relative;width:100%;height:295px;}',
      '.k125-empty-msg{height:100%;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:12px;font-weight:700;text-align:center;padding:16px;}',

      '.k125-plan-tbl{width:100%;border-collapse:collapse;font-size:12px;}',
      '.k125-plan-tbl th{background:#0f172a;color:#f8fafc;padding:8px 9px;font-weight:800;text-align:right;white-space:nowrap;border-bottom:2px solid #4f46e5;}',
      '.k125-plan-tbl th:first-child{text-align:left;}',
      '.k125-plan-tbl td{padding:7px 9px;border-bottom:1px solid #e2e8f0;text-align:right;white-space:nowrap;font-weight:600;color:#0f172a;}',
      '.k125-plan-tbl td:first-child{text-align:left;font-weight:800;color:#1e1b4b;}',
      '.k125-plan-tbl tr:nth-child(even) td{background:#f8fafc;}',
      '.k125-plan-tbl tr.k125-tot td{background:#eef2ff !important;border-top:2px solid #4f46e5;font-weight:900;color:#1e1b4b;}',
      '.k125-sub-mini{display:block;font-size:10px;font-weight:700;color:#64748b;margin-top:1px;}',
      '.k125-cov-hi{background:#fee2e2;color:#b91c1c;padding:2px 7px;border-radius:99px;font-size:10.5px;font-weight:800;}',
      '.k125-cov-ok{background:#dcfce7;color:#15803d;padding:2px 7px;border-radius:99px;font-size:10.5px;font-weight:800;}',
      '.k125-cov-lo{background:#fef3c7;color:#b45309;padding:2px 7px;border-radius:99px;font-size:10.5px;font-weight:800;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var BOSS_STATE = {
    bossSubMode: 'ANNUAL_SUMMARY',
    selectedFy: '',
    granularity: 'MONTH',
    salesHeader: '',
    subCategory: 'ALL',
    stockGroup2Header: '',
    mHeader: '',
    mSubItem: 'ALL',
    mMetric: 'VAL',
    mStages: { SI: true, SO: true, TR: true, ST: true }
  };

  var BOSS_CHARTS = [];

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(1) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + 'k';
    return sg + '₹' + Math.round(a);
  }
  function fmtShortQ(v) {
    var n = Math.round(Number(v) || 0), a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 100000) return sg + (a / 100000).toFixed(2) + 'L';
    if (a >= 10000) return sg + (a / 1000).toFixed(1) + 'k';
    return sg + a.toLocaleString('en-IN');
  }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fyStart(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/);
    return m ? parseInt(m[1], 10) : 0;
  }
  function shiftFy(fy, dy) {
    var sy = fyStart(fy); if (!sy) return '';
    var ns = sy + dy;
    return ns + '-' + pad2((ns + 1) % 100);
  }
  function fyMonthsList(fy) {
    var sy = fyStart(fy); if (!sy) return [];
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getCaseEntry(obj, key) {
    if (!obj || !key) return null;
    if (obj[key] !== undefined) return obj[key];
    var ku = normUp(key), ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) if (normUp(ks[i]) === ku) return obj[ks[i]];
    return null;
  }
  function growthBadgeHtml(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function growthPlainTag(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return { txt: '★ NEW', bg: '#e0f2fe', fg: '#0369a1', bd: '#7dd3fc' };
    if (l <= 0 && c <= 0) return { txt: '0%', bg: '#f1f5f9', fg: '#64748b', bd: '#cbd5e1' };
    var p = ((c - l) / Math.abs(l)) * 100;
    return p >= 0
      ? { txt: '▲ +' + p.toFixed(1) + '%', bg: '#dcfce7', fg: '#15803d', bd: '#86efac' }
      : { txt: '▼ ' + p.toFixed(1) + '%', bg: '#fee2e2', fg: '#b91c1c', bd: '#fca5a5' };
  }

  function isBossViewEligible125() {
    if (typeof VIEW_MODE === 'undefined' || VIEW_MODE !== 'GRAPHS') return false;
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
    return !!ALLOWED_DT_125[dt];
  }

  function getDatasetForType(typeKey) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey] && LIVE_PAYLOAD.datasets[typeKey][br]) {
      return LIVE_PAYLOAD.datasets[typeKey][br];
    }
    if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) {
      return LIVE_PAYLOAD.brands[br];
    }
    return {};
  }

  function getAllAvailableFys125() {
    var set = new Set();
    ['TERTIARY', 'SELL_IN', 'SELL_OUT', 'STOCK'].forEach(function(tk) {
      var ds = getDatasetForType(tk);
      Object.keys(ds).forEach(function(pk) {
        if (pk.indexOf('FULL_FY::') === 0) {
          var fy1 = pk.slice(9);
          if (fyStart(fy1) > 0) set.add(fy1);
        } else {
          var fy2 = monToFy(pk);
          if (fy2) set.add(fy2);
        }
      });
    });
    return Array.from(set).sort(function(a, b) { return fyStart(b) - fyStart(a); });
  }

  function getDefaultCurrentFy125(availFys) {
    if (typeof ACTIVE_YEAR2 !== 'undefined' && ACTIVE_YEAR2 && ACTIVE_YEAR2 !== 'ALL' && availFys.indexOf(ACTIVE_YEAR2) !== -1) {
      return ACTIVE_YEAR2;
    }
    var am = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    if (am.indexOf('FULL_FY::') === 0) {
      var f1 = am.slice(9);
      if (availFys.indexOf(f1) !== -1) return f1;
    } else if (parseMon(am)) {
      var f2 = monToFy(am);
      if (availFys.indexOf(f2) !== -1) return f2;
    }
    return availFys[0] || '2026-27';
  }

  function getAvailableHeadersForTypes(typeKeys) {
    var set = new Set();
    typeKeys.forEach(function(tk) {
      var ds = getDatasetForType(tk);
      Object.keys(ds).forEach(function(pk) {
        var p = ds[pk];
        if (p && p.attributes) Object.keys(p.attributes).forEach(function(h) { if (h) set.add(h); });
      });
    });
    var arr = Array.from(set).sort();
    var g5 = arr.find(function(h) { var u = normUp(h); return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5'; });
    var g7 = arr.find(function(h) { var u = normUp(h); return u === 'MASTER_GROUP NAME7' || u.indexOf('GROUP NAME7') !== -1 || u === 'GROUP7'; });
    var ordered = [];
    if (g5) ordered.push(g5);
    if (g7 && g7 !== g5) ordered.push(g7);
    arr.forEach(function(h) { if (ordered.indexOf(h) === -1) ordered.push(h); });
    return { all: ordered, g5: g5 || ordered[0] || '', g7: g7 || ordered[1] || '' };
  }

  function getAllowedSetForHeader(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s41 = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s41 instanceof Set && s41.size > 0) return s41;
    }
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues && Array.isArray(ACTIVE_LINK.allowedHeaderValues[headerName])) {
      var s = new Set();
      ACTIVE_LINK.allowedHeaderValues[headerName].forEach(function(v) { s.add(normUp(v)); });
      if (s.size > 0) return s;
    }
    return null;
  }

  function isSubValOk(valName, allowSet, subCatFilter) {
    var vu = normUp(valName);
    if (subCatFilter && subCatFilter !== 'ALL') return vu === normUp(subCatFilter);
    if (allowSet) return allowSet.has(vu);
    return vu.indexOf('PROMO') === -1;
  }

  function getPeriodMetrics125(pObj, headerName, subCatFilter) {
    var out = { qty: 0, net: 0, hasData: false };
    if (!pObj) return out;
    var hasSub = !!(subCatFilter && subCatFilter !== 'ALL');
    var useFull = (!headerName || headerName === 'ALL_WITH_PROMO') && !hasSub;
    if (useFull) {
      var gt = pObj.grandTotal || pObj.summary;
      if (gt && (Number(gt.qty) || Number(gt.net))) {
        return { qty: Math.round(Number(gt.qty) || 0), net: Math.round(Number(gt.net) || 0), hasData: true };
      }
      if (Array.isArray(pObj.stores)) {
        for (var i = 0; i < pObj.stores.length; i++) {
          out.qty += Number(pObj.stores[i].qty) || 0;
          out.net += Number(pObj.stores[i].net) || 0;
          out.hasData = true;
        }
        out.qty = Math.round(out.qty); out.net = Math.round(out.net);
      }
      return out;
    }

    var aObj = (pObj.attributes && headerName) ? getCaseEntry(pObj.attributes, headerName) : null;
    if (!aObj) return hasSub ? out : getPeriodMetrics125(pObj, 'ALL_WITH_PROMO', 'ALL');

    var allowSet = getAllowedSetForHeader(headerName);
    if (aObj.totalsMetrics) {
      var ks = Object.keys(aObj.totalsMetrics);
      for (var k = 0; k < ks.length; k++) {
        if (!isSubValOk(ks[k], allowSet, subCatFilter)) continue;
        var arr = aObj.totalsMetrics[ks[k]];
        if (!Array.isArray(arr)) continue;
        out.qty += Number(arr[0]) || 0;
        out.net += Number(arr[1]) || 0;
        out.hasData = true;
      }
      out.qty = Math.round(out.qty); out.net = Math.round(out.net);
      return out;
    }
    if (aObj.totals) {
      var full = getPeriodMetrics125(pObj, 'ALL_WITH_PROMO', 'ALL');
      var sumQ = 0, totAllQ = 0;
      Object.keys(aObj.totals).forEach(function(v) {
        var q = Number(aObj.totals[v]) || 0;
        totAllQ += q;
        if (isSubValOk(v, allowSet, subCatFilter)) { sumQ += q; out.hasData = true; }
      });
      out.qty = Math.round(sumQ);
      out.net = (totAllQ > 0 && full.net) ? Math.round(full.net * (sumQ / totAllQ)) : 0;
      return out;
    }
    return hasSub ? out : getPeriodMetrics125(pObj, 'ALL_WITH_PROMO', 'ALL');
  }

  function getCategoryBreakdown125(ds, periodKeys, headerName, isStockPointInTime) {
    var map = {};
    if (!ds || !headerName || headerName === 'ALL_WITH_PROMO') return map;
    var allowSet = getAllowedSetForHeader(headerName);

    var keysToUse = periodKeys.slice();
    if (isStockPointInTime) {
      var latest = '';
      for (var li = periodKeys.length - 1; li >= 0; li--) {
        var p = ds[periodKeys[li]];
        if (p && p.grandTotal && (Number(p.grandTotal.qty) > 0 || Number(p.grandTotal.net) > 0)) {
          latest = periodKeys[li];
          break;
        }
      }
      keysToUse = latest ? [latest] : [];
    }

    for (var i = 0; i < keysToUse.length; i++) {
      var pObj = ds[keysToUse[i]];
      if (!pObj || !pObj.attributes) continue;
      var aObj = getCaseEntry(pObj.attributes, headerName);
      if (!aObj) continue;

      if (aObj.totalsMetrics) {
        Object.keys(aObj.totalsMetrics).forEach(function(v) {
          if (!isSubValOk(v, allowSet, 'ALL')) return;
          var arr = aObj.totalsMetrics[v];
          if (!Array.isArray(arr)) return;
          var vu = normUp(v);
          if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0 };
          map[vu].qty += Number(arr[0]) || 0;
          map[vu].net += Number(arr[1]) || 0;
        });
      } else if (aObj.totals) {
        var full = getPeriodMetrics125(pObj, 'ALL_WITH_PROMO', 'ALL');
        var totQ = 0;
        Object.keys(aObj.totals).forEach(function(v) { totQ += Number(aObj.totals[v]) || 0; });
        Object.keys(aObj.totals).forEach(function(v) {
          if (!isSubValOk(v, allowSet, 'ALL')) return;
          var q = Number(aObj.totals[v]) || 0;
          var vu = normUp(v);
          if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0 };
          map[vu].qty += q;
          if (totQ > 0 && full.net) map[vu].net += full.net * (q / totQ);
        });
      }
    }
    Object.keys(map).forEach(function(k) {
      map[k].qty = Math.round(map[k].qty);
      map[k].net = Math.round(map[k].net);
    });
    return map;
  }

  function getSubItemsAcrossAll4Pipelines125(headerName, fyMs, lyMs) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return [];
    var combined = {};
    var keys = [].concat(fyMs, lyMs);
    ['TERTIARY', 'SELL_OUT', 'SELL_IN', 'STOCK'].forEach(function(tk) {
      var m = getCategoryBreakdown125(getDatasetForType(tk), keys, headerName, false);
      Object.keys(m).forEach(function(k) {
        if (!combined[k]) combined[k] = { name: m[k].name, score: 0 };
        combined[k].score += (m[k].net || 0) + (m[k].qty || 0) * 100;
      });
    });
    return Object.values(combined).sort(function(a, b) { return b.score - a.score; }).map(function(x) { return x.name; });
  }

  function getFyTotals125(ds, fy, headerName, subCatFilter, isStock) {
    var ms = fyMonthsList(fy);
    if (isStock) {
      for (var i = ms.length - 1; i >= 0; i--) {
        var m = getPeriodMetrics125(ds[ms[i]], headerName, subCatFilter);
        if (m.hasData && (m.qty > 0 || m.net > 0)) return { qty: m.qty, net: m.net, hasData: true, monthUsed: ms[i] };
      }
      var foS = ds['FULL_FY::' + fy];
      if (foS) { var fmS = getPeriodMetrics125(foS, headerName, subCatFilter); return { qty: fmS.qty, net: fmS.net, hasData: fmS.hasData, monthUsed: fy }; }
      return { qty: 0, net: 0, hasData: false, monthUsed: '' };
    }
    var fo = ds['FULL_FY::' + fy];
    if (fo && (!subCatFilter || subCatFilter === 'ALL')) {
      var fm = getPeriodMetrics125(fo, headerName, subCatFilter);
      if (fm.hasData && (fm.qty > 0 || fm.net > 0)) return { qty: fm.qty, net: fm.net, hasData: true, activeMonths: ms.filter(function(x) { return !!ds[x]; }).length };
    }
    var q = 0, n = 0, cnt = 0, has = false;
    for (var j = 0; j < ms.length; j++) {
      var p = getPeriodMetrics125(ds[ms[j]], headerName, subCatFilter);
      if (p.hasData && (p.qty !== 0 || p.net !== 0)) { q += p.qty; n += p.net; cnt++; has = true; }
    }
    return { qty: Math.round(q), net: Math.round(n), hasData: has, activeMonths: cnt };
  }

  // =========================================================================
  // HD CANVAS VISUALS: GRADIENTS, MONTH BANDS, GROWTH PILLS & ANTI-COLLISION
  // =========================================================================
  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function makeBarGradient(cStart, cEnd, isHoriz) {
    return function(ctxObj) {
      var chart = ctxObj.chart;
      var area = chart.chartArea;
      if (!area) return cStart;
      var g = isHoriz
        ? chart.ctx.createLinearGradient(area.left, 0, area.right, 0)
        : chart.ctx.createLinearGradient(0, area.bottom, 0, area.top);
      g.addColorStop(0, cStart);
      g.addColorStop(1, cEnd);
      return g;
    };
  }

  var masterBandsPlugin125 = {
    id: 'k125MasterBands',
    beforeDatasetsDraw: function(chart) {
      var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
      if (cid.indexOf('k125Asa_MASTER_') !== 0) return;
      var area = chart.chartArea, xScale = chart.scales && chart.scales.x;
      if (!area || !xScale || !chart.data.labels || !chart.data.labels.length) return;
      var ctx = chart.ctx, cnt = chart.data.labels.length;
      var step = (area.right - area.left) / cnt;

      ctx.save();
      for (var i = 0; i < cnt; i++) {
        var bx = area.left + i * step;
        if (i % 2 === 1) {
          ctx.fillStyle = 'rgba(241, 245, 249, 0.65)';
          ctx.fillRect(bx, area.top, step, area.bottom - area.top);
        }
        if (i > 0) {
          ctx.beginPath();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
          ctx.lineWidth = 1;
          ctx.moveTo(bx, area.top);
          ctx.lineTo(bx, area.bottom);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  };

  function drawHdBossLabels125(chart) {
    try {
      var ctx = chart.ctx;
      var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
      var isValChart = cid.indexOf('_VAL') !== -1;
      var isHoriz = !!(chart.options && chart.options.indexAxis === 'y');
      var isMaster = cid.indexOf('k125Asa_MASTER_') === 0;
      var area = chart.chartArea || { top: 20, bottom: chart.height, left: 0, right: chart.width };

      ctx.save();
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      if (isHoriz) {
        var ds1 = chart.data.datasets[1];
        var m1 = ds1 ? chart.getDatasetMeta(1) : null;

        for (var d = 0; d < chart.data.datasets.length; d++) {
          var meta = chart.getDatasetMeta(d);
          if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
          var vals = chart.data.datasets[d].data || [];
          var isCy = (d === 0);

          for (var i = 0; i < meta.data.length; i++) {
            var v = Number(vals[i]);
            if (!isFinite(v) || v === 0) continue;
            var el = meta.data[i];
            if (!el) continue;

            var txt = isValChart ? fmtShortI(v) : (fmtShortQ(v) + ' pcs');
            ctx.font = isCy ? '800 10.5px "Segoe UI", Inter, Roboto, Arial, sans-serif' : '600 9.5px "Segoe UI", Inter, Roboto, Arial, sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = isCy ? '#0f172a' : '#64748b';
            var lx = el.x + 6;
            ctx.fillText(txt, lx, el.y);

            if (isCy && ds1 && m1 && !m1.hidden) {
              var lyV = Number((ds1.data || [])[i]) || 0;
              var g = growthPlainTag(v, lyV);
              var tw = ctx.measureText(txt).width;
              ctx.font = '800 9px "Segoe UI", Inter, Roboto, Arial, sans-serif';
              var pw = Math.ceil(ctx.measureText(g.txt).width) + 10;
              var ph = 15;
              var px = lx + tw + 6;
              var py = Math.round(el.y - ph / 2);
              if (px + pw <= chart.width - 2) {
                ctx.fillStyle = g.bg;
                ctx.strokeStyle = g.bd;
                ctx.lineWidth = 1;
                roundRectPath(ctx, px, py, pw, ph, 4);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = g.fg;
                ctx.textAlign = 'center';
                ctx.fillText(g.txt, px + pw / 2, el.y + 0.5);
              }
            }
          }
        }
      } else if (isMaster) {
        var visDsCnt = 0;
        for (var vd = 0; vd < chart.data.datasets.length; vd++) {
          var vm = chart.getDatasetMeta(vd);
          if (vm && !vm.hidden) visDsCnt++;
        }
        var mCnt = (chart.data.labels || []).length || 1;
        var slotW = (area.right - area.left) / (mCnt * Math.max(1, visDsCnt));
        var useRotated = (slotW < 30);

        for (var md = 0; md < chart.data.datasets.length; md++) {
          var metaM = chart.getDatasetMeta(md);
          if (!metaM || metaM.hidden || !Array.isArray(metaM.data)) continue;
          var dsM = chart.data.datasets[md];
          if (visDsCnt >= 5 && dsM._isLy) continue;
          var valsM = dsM.data || [];

          ctx.font = (dsM._isLy ? '600 9px ' : '800 9.5px ') + '"Segoe UI", Inter, Roboto, Arial, sans-serif';
          ctx.fillStyle = dsM._lblCol || '#0f172a';

          for (var mi = 0; mi < metaM.data.length; mi++) {
            var vmVal = Number(valsM[mi]);
            if (!isFinite(vmVal) || vmVal <= 0) continue;
            var elM = metaM.data[mi];
            if (!elM) continue;
            var tM = isValChart ? fmtShortI(vmVal) : fmtShortQ(vmVal);

            if (useRotated) {
              ctx.save();
              ctx.translate(elM.x, Math.max(area.top + 38, elM.y - 4));
              ctx.rotate(-Math.PI / 2);
              ctx.textAlign = 'left';
              ctx.textBaseline = 'middle';
              ctx.fillText(tM, 0, 0);
              ctx.restore();
            } else {
              ctx.textAlign = 'center';
              ctx.textBaseline = 'bottom';
              ctx.fillText(tM, elM.x, Math.max(area.top - 3, elM.y - 4));
            }
          }
        }
      } else {
        ctx.font = '700 10px "Segoe UI", Inter, Roboto, Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        var drawn = [];

        for (var dIdx = 0; dIdx < chart.data.datasets.length; dIdx++) {
          var metaT = chart.getDatasetMeta(dIdx);
          if (!metaT || metaT.hidden || !Array.isArray(metaT.data)) continue;
          var valsT = chart.data.datasets[dIdx].data || [];
          var colT = dIdx === 0 ? '#0f172a' : '#64748b';

          for (var ti = 0; ti < metaT.data.length; ti++) {
            var vT = Number(valsT[ti]);
            if (!isFinite(vT) || vT === 0) continue;
            var elT = metaT.data[ti];
            if (!elT) continue;
            var txtT = isValChart ? fmtShortI(vT) : fmtShortQ(vT);
            var twT = ctx.measureText(txtT).width;
            var vx = elT.x, vy = Math.max(area.top - 4, elT.y - 4);
            for (var b = 0; b < drawn.length; b++) {
              if (Math.abs(vx - drawn[b].x) < (twT + drawn[b].w) * 0.5 + 3 && Math.abs(vy - drawn[b].y) < 11) {
                vy = drawn[b].y - 12;
              }
            }
            if (vy < 11) vy = 11;
            drawn.push({ x: vx, y: vy, w: twT });
            ctx.fillStyle = colT;
            ctx.fillText(txtT, vx, vy);
          }
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function hookChartPluginForBossHd125() {
    if (typeof window.Chart === 'undefined') return false;
    var p = null;
    try { if (window.Chart.registry && window.Chart.registry.plugins) p = window.Chart.registry.plugins.get('kritoDataLabelsV1652'); } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; }
    }
    if (!p || typeof p.afterDatasetsDraw !== 'function') return false;
    if (!p.afterDatasetsDraw._v16125) {
      var prev = p.afterDatasetsDraw;
      p.afterDatasetsDraw = function(chart) {
        var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
        if (cid.indexOf('k125Asa_') === 0) {
          drawHdBossLabels125(chart);
          return;
        }
        return prev.apply(this, arguments);
      };
      p.afterDatasetsDraw._v16125 = true;
    }
    return true;
  }

  function destroyBossCharts125() {
    for (var i = 0; i < BOSS_CHARTS.length; i++) {
      try { BOSS_CHARTS[i].destroy(); } catch (e) {}
    }
    BOSS_CHARTS = [];
  }

  function getHdDpr125() {
    return Math.min(3, Math.max(window.devicePixelRatio || 1, 2));
  }

  function makeBossWaveAnim(isHoriz) {
    return {
      duration: 920,
      easing: 'easeOutQuart',
      delay: function(ctx) {
        if (ctx.type === 'data' && ctx.mode === 'default') {
          return ctx.dataIndex * (isHoriz ? 55 : 42) + ctx.datasetIndex * 95;
        }
        return 0;
      }
    };
  }

  function createHdBarChart125(canvasId, labels, cyData, lyData, cyLabel, lyLabel, isVal, cStart, cEnd, isHoriz) {
    var cv = document.getElementById(canvasId);
    if (!cv || typeof window.Chart === 'undefined') return;
    var existing = window.Chart.getChart ? window.Chart.getChart(cv) : null;
    if (existing) { try { existing.destroy(); } catch (e) {} }

    var datasets = [
      {
        label: cyLabel,
        data: cyData,
        backgroundColor: makeBarGradient(cStart, cEnd, isHoriz),
        hoverBackgroundColor: cStart,
        borderColor: cStart,
        borderWidth: 1,
        borderRadius: isHoriz ? 7 : 6,
        borderSkipped: false,
        maxBarThickness: isHoriz ? 18 : 30
      }
    ];
    if (lyData && lyData.length > 0) {
      datasets.push({
        label: lyLabel,
        data: lyData,
        backgroundColor: makeBarGradient('#cbd5e1', '#94a3b8', isHoriz),
        hoverBackgroundColor: '#64748b',
        borderColor: '#94a3b8',
        borderWidth: 1,
        borderRadius: isHoriz ? 6 : 5,
        borderSkipped: false,
        maxBarThickness: isHoriz ? 14 : 26
      });
    }

    var ch = new window.Chart(cv.getContext('2d'), {
      type: 'bar',
      data: { labels: labels, datasets: datasets },
      options: {
        devicePixelRatio: getHdDpr125(),
        indexAxis: isHoriz ? 'y' : 'x',
        responsive: true,
        maintainAspectRatio: false,
        animation: makeBossWaveAnim(isHoriz),
        layout: {
          padding: isHoriz
            ? { top: 6, right: 125, bottom: 4, left: 4 }
            : { top: 30, right: 10, bottom: 2, left: 2 }
        },
        plugins: {
          legend: { position: 'top', labels: { usePointStyle: true, pointStyle: 'rectRounded', boxWidth: 10, padding: 12, font: { size: 11, weight: '700' } } },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            titleFont: { size: 12, weight: '800' },
            bodyFont: { size: 11.5, weight: '600' },
            padding: 10,
            cornerRadius: 8,
            callbacks: {
              label: function(ctx) {
                var v = isHoriz ? ctx.parsed.x : ctx.parsed.y;
                return ' ' + ctx.dataset.label + ': ' + (isVal ? fmtI(v) : (fmtQ(v) + ' Pcs'));
              }
            }
          }
        },
        scales: isHoriz
          ? {
              x: { beginAtZero: true, grid: { color: 'rgba(148,163,184,0.18)', borderDash: [3, 3] }, ticks: { font: { size: 10, weight: '600' }, callback: function(v) { return isVal ? fmtShortI(v) : fmtShortQ(v); } } },
              y: { grid: { display: false }, ticks: { font: { size: 10.5, weight: '800' }, color: '#1e293b' } }
            }
          : {
              x: { grid: { display: false }, ticks: { font: { size: 10.5, weight: '800' }, color: '#1e293b' } },
              y: { beginAtZero: true, grid: { color: 'rgba(148,163,184,0.18)', borderDash: [3, 3] }, ticks: { font: { size: 10, weight: '600' }, callback: function(v) { return isVal ? fmtShortI(v) : fmtShortQ(v); } } }
            }
      }
    });
    BOSS_CHARTS.push(ch);
  }

  // =========================================================================
  // NEW #1 MASTER GRAPH: ALL MONTHS (APR–MAR) LY vs CY (SELL IN/OUT/TERT/STOCK)
  // =========================================================================
  function mountMaster4StageChart125(canvasId, isVal, selFy, lyFy, mHdr, mSubItem, stages) {
    var cv = document.getElementById(canvasId);
    if (!cv || typeof window.Chart === 'undefined') return;
    var existing = window.Chart.getChart ? window.Chart.getChart(cv) : null;
    if (existing) { try { existing.destroy(); } catch (e) {} }

    var dsSI = getDatasetForType('SELL_IN');
    var dsSO = getDatasetForType('SELL_OUT');
    var dsTR = getDatasetForType('TERTIARY');
    var dsST = getDatasetForType('STOCK');

    var fyMs = fyMonthsList(selFy), lyMs = fyMonthsList(lyFy);
    var labels = [], monthPairs = [];
    var arrSI_ly = [], arrSI_cy = [], arrSO_ly = [], arrSO_cy = [];
    var arrTR_ly = [], arrTR_cy = [], arrST_ly = [], arrST_cy = [];

    for (var i = 0; i < fyMs.length; i++) {
      var siC = getPeriodMetrics125(dsSI[fyMs[i]], mHdr, mSubItem), siL = getPeriodMetrics125(dsSI[lyMs[i]], mHdr, mSubItem);
      var soC = getPeriodMetrics125(dsSO[fyMs[i]], mHdr, mSubItem), soL = getPeriodMetrics125(dsSO[lyMs[i]], mHdr, mSubItem);
      var trC = getPeriodMetrics125(dsTR[fyMs[i]], mHdr, mSubItem), trL = getPeriodMetrics125(dsTR[lyMs[i]], mHdr, mSubItem);
      var stC = getPeriodMetrics125(dsST[fyMs[i]], mHdr, mSubItem), stL = getPeriodMetrics125(dsST[lyMs[i]], mHdr, mSubItem);

      var any = (siC.hasData || siL.hasData || soC.hasData || soL.hasData || trC.hasData || trL.hasData || stC.hasData || stL.hasData);
      if (!any) continue;

      labels.push(FY_MON_ORDER[i]);
      monthPairs.push({ mon: FY_MON_ORDER[i], cyK: fyMs[i], lyK: lyMs[i], siC: siC, siL: siL, soC: soC, soL: soL, trC: trC, trL: trL, stC: stC, stL: stL });
      arrSI_ly.push(isVal ? siL.net : siL.qty); arrSI_cy.push(isVal ? siC.net : siC.qty);
      arrSO_ly.push(isVal ? soL.net : soL.qty); arrSO_cy.push(isVal ? soC.net : soC.qty);
      arrTR_ly.push(isVal ? trL.net : trL.qty); arrTR_cy.push(isVal ? trC.net : trC.qty);
      arrST_ly.push(isVal ? stL.net : stL.qty); arrST_cy.push(isVal ? stC.net : stC.qty);
    }

    if (labels.length === 0) {
      cv.parentElement.innerHTML = '<div class="k125-empty-msg">Is Group / Item selection mein FY ' + esc(selFy) + ' / ' + esc(lyFy) + ' ka koi data nahi mila.</div>';
      return;
    }

    var datasets = [];
    if (stages.SI) {
      datasets.push({
        label: 'Sell In (LY)', data: arrSI_ly, _isLy: true, _lblCol: '#6d28d9',
        backgroundColor: 'rgba(167, 139, 250, 0.35)', borderColor: '#7c3aed', borderWidth: 1.2, borderRadius: 4, maxBarThickness: 18
      });
      datasets.push({
        label: 'Sell In (CY)', data: arrSI_cy, _isLy: false, _lblCol: '#5b21b6',
        backgroundColor: makeBarGradient('#6d28d9', '#a855f7', false), borderColor: '#5b21b6', borderWidth: 1, borderRadius: 5, maxBarThickness: 18
      });
    }
    if (stages.SO) {
      datasets.push({
        label: 'Sell Out (LY)', data: arrSO_ly, _isLy: true, _lblCol: '#0369a1',
        backgroundColor: 'rgba(56, 189, 248, 0.35)', borderColor: '#0284c7', borderWidth: 1.2, borderRadius: 4, maxBarThickness: 18
      });
      datasets.push({
        label: 'Sell Out (CY)', data: arrSO_cy, _isLy: false, _lblCol: '#075985',
        backgroundColor: makeBarGradient('#0369a1', '#38bdf8', false), borderColor: '#075985', borderWidth: 1, borderRadius: 5, maxBarThickness: 18
      });
    }
    if (stages.TR) {
      datasets.push({
        label: 'Tertiary (LY)', data: arrTR_ly, _isLy: true, _lblCol: '#047857',
        backgroundColor: 'rgba(52, 211, 153, 0.38)', borderColor: '#059669', borderWidth: 1.2, borderRadius: 4, maxBarThickness: 18
      });
      datasets.push({
        label: 'Tertiary (CY)', data: arrTR_cy, _isLy: false, _lblCol: '#065f46',
        backgroundColor: makeBarGradient('#047857', '#34d399', false), borderColor: '#065f46', borderWidth: 1, borderRadius: 5, maxBarThickness: 18
      });
    }
    if (stages.ST) {
      datasets.push({
        label: 'Stock (LY)', data: arrST_ly, _isLy: true, _lblCol: '#b45309',
        backgroundColor: 'rgba(251, 191, 36, 0.38)', borderColor: '#d97706', borderWidth: 1.2, borderRadius: 4, maxBarThickness: 18
      });
      datasets.push({
        label: 'Stock (CY)', data: arrST_cy, _isLy: false, _lblCol: '#92400e',
        backgroundColor: makeBarGradient('#b45309', '#fbbf24', false), borderColor: '#92400e', borderWidth: 1, borderRadius: 5, maxBarThickness: 18
      });
    }

    var ch = new window.Chart(cv.getContext('2d'), {
      type: 'bar',
      data: { labels: labels, datasets: datasets },
      plugins: [masterBandsPlugin125],
      options: {
        devicePixelRatio: getHdDpr125(),
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        animation: {
          duration: 980,
          easing: 'easeOutCubic',
          delay: function(ctx) {
            return (ctx.type === 'data' && ctx.mode === 'default') ? (ctx.dataIndex * 55 + ctx.datasetIndex * 32) : 0;
          }
        },
        layout: { padding: { top: 44, right: 12, bottom: 4, left: 4 } },
        plugins: {
          legend: {
            position: 'top',
            labels: { usePointStyle: true, pointStyle: 'rectRounded', boxWidth: 10, padding: 11, font: { size: 11, weight: '800' } }
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            titleFont: { size: 13, weight: '900' },
            bodyFont: { size: 11.5, weight: '600' },
            padding: 12,
            cornerRadius: 10,
            callbacks: {
              title: function(items) {
                var idx = items[0] ? items[0].dataIndex : 0;
                var mp = monthPairs[idx];
                return mp ? ('📅 ' + mp.cyK + ' vs LY ' + mp.lyK + ' — All 4 Stages') : '';
              },
              label: function() { return null; },
              afterBody: function(items) {
                var idx = items[0] ? items[0].dataIndex : 0;
                var mp = monthPairs[idx];
                if (!mp) return [];
                function fmtLine(ico, name, c, l) {
                  var cvV = isVal ? c.net : c.qty, lvV = isVal ? l.net : l.qty;
                  var gr = lvV > 0 ? (((cvV - lvV) / lvV) * 100) : (cvV > 0 ? 100 : 0);
                  var grTxt = lvV > 0 ? ((gr >= 0 ? '▲ +' : '▼ ') + gr.toFixed(1) + '%') : (cvV > 0 ? '★ NEW' : '-');
                  return ico + ' ' + name + ':  CY ' + fmtShortI(c.net) + ' (' + fmtQ(c.qty) + ' pcs)  |  LY ' + fmtShortI(l.net) + ' (' + fmtQ(l.qty) + ' pcs)  [' + grTxt + ']';
                }
                var lines = [];
                if (stages.SI) lines.push(fmtLine('📥', 'Sell In ', mp.siC, mp.siL));
                if (stages.SO) lines.push(fmtLine('📤', 'Sell Out', mp.soC, mp.soL));
                if (stages.TR) lines.push(fmtLine('🔥', 'Tertiary', mp.trC, mp.trL));
                if (stages.ST) lines.push(fmtLine('📦', 'Stock   ', mp.stC, mp.stL));
                return lines;
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: 12, weight: '900' }, color: '#0f172a' }
          },
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(148,163,184,0.2)', borderDash: [3, 3] },
            ticks: { font: { size: 10.5, weight: '700' }, color: '#334155', callback: function(v) { return isVal ? fmtShortI(v) : fmtShortQ(v); } }
          }
        }
      }
    });
    BOSS_CHARTS.push(ch);
  }

  function renderOnlyMaster4StageGraph125() {
    var selFy = BOSS_STATE.selectedFy;
    var lyFy = shiftFy(selFy, -1);
    var mHdr = BOSS_STATE.mHeader;
    var mSub = BOSS_STATE.mSubItem;
    var mMet = BOSS_STATE.mMetric;
    var stages = BOSS_STATE.mStages;

    var host = document.getElementById('k125MasterCanvasHost');
    if (!host) return;

    ['k125Asa_MASTER_VAL', 'k125Asa_MASTER_QTY'].forEach(function(id) {
      var c = document.getElementById(id);
      var ex = (c && window.Chart && window.Chart.getChart) ? window.Chart.getChart(c) : null;
      if (ex) { try { ex.destroy(); } catch (e) {} }
    });

    if (mMet === 'BOTH') {
      host.innerHTML =
        '<div style="display:flex;flex-direction:column;gap:12px;">' +
          '<div><div style="font-size:11.5px;font-weight:800;color:#0369a1;margin-bottom:4px;">💰 VALUE COMPARISON (₹) — LY vs CY Across All Months</div><div class="k125-m-canvas-box-dual"><canvas id="k125Asa_MASTER_VAL"></canvas></div></div>' +
          '<div><div style="font-size:11.5px;font-weight:800;color:#6d28d9;margin-bottom:4px;">📦 QUANTITY COMPARISON (Pcs) — LY vs CY Across All Months</div><div class="k125-m-canvas-box-dual"><canvas id="k125Asa_MASTER_QTY"></canvas></div></div>' +
        '</div>';
      mountMaster4StageChart125('k125Asa_MASTER_VAL', true,  selFy, lyFy, mHdr, mSub, stages);
      mountMaster4StageChart125('k125Asa_MASTER_QTY', false, selFy, lyFy, mHdr, mSub, stages);
    } else if (mMet === 'QTY') {
      host.innerHTML = '<div class="k125-m-canvas-box"><canvas id="k125Asa_MASTER_QTY"></canvas></div>';
      mountMaster4StageChart125('k125Asa_MASTER_QTY', false, selFy, lyFy, mHdr, mSub, stages);
    } else {
      host.innerHTML = '<div class="k125-m-canvas-box"><canvas id="k125Asa_MASTER_VAL"></canvas></div>';
      mountMaster4StageChart125('k125Asa_MASTER_VAL', true, selFy, lyFy, mHdr, mSub, stages);
    }
  }

  // =========================================================================
  // FULL HD ANNUAL SUMMARY ANALYSIS DASHBOARD
  // =========================================================================
  function buildPipelineSectionHtml125(code, secCls, title, granTitle, hdrName, subCat, isStock, stockHdr2, dotCol) {
    var fltTag = (hdrName === 'ALL_WITH_PROMO' ? 'All Items' : hdrName) + (subCat !== 'ALL' ? (' → ' + subCat) : '');
    var grpHtml = isStock
      ? '<div class="k125-2col">' +
          '<div class="k125-chart-panel is-grp-hd"><div class="k125-panel-head"><span class="k125-panel-title"><span class="k125-hd-dot" style="background:' + dotCol + ';"></span>🧩 ' + esc(hdrName || 'Group 5') + ' — Market Stock Qty (CY vs LY)</span><span class="k125-panel-tag is-hd">HD • Group 5</span></div><div class="k125-canvas-box-grp"><canvas id="k125Asa_' + code + '_G1_QTY"></canvas></div></div>' +
          '<div class="k125-chart-panel is-grp-hd"><div class="k125-panel-head"><span class="k125-panel-title"><span class="k125-hd-dot" style="background:#f59e0b;"></span>🧩 ' + esc(stockHdr2 || 'Group 7') + ' — Market Stock Qty (CY vs LY)</span><span class="k125-panel-tag is-hd">HD • Group 7</span></div><div class="k125-canvas-box-grp"><canvas id="k125Asa_' + code + '_G2_QTY"></canvas></div></div>' +
        '</div>'
      : '<div class="k125-2col">' +
          '<div class="k125-chart-panel is-grp-hd"><div class="k125-panel-head"><span class="k125-panel-title"><span class="k125-hd-dot" style="background:' + dotCol + ';"></span>🧩 ' + esc(hdrName || 'Group 5') + ' Breakdown — Value (₹) CY vs LY</span><span class="k125-panel-tag is-hd">HD • Value + Gr%</span></div><div class="k125-canvas-box-grp"><canvas id="k125Asa_' + code + '_GRP_VAL"></canvas></div></div>' +
          '<div class="k125-chart-panel is-grp-hd"><div class="k125-panel-head"><span class="k125-panel-title"><span class="k125-hd-dot" style="background:' + dotCol + ';"></span>🧩 ' + esc(hdrName || 'Group 5') + ' Breakdown — Qty (Pcs) CY vs LY</span><span class="k125-panel-tag is-hd">HD • Qty + Gr%</span></div><div class="k125-canvas-box-grp"><canvas id="k125Asa_' + code + '_GRP_QTY"></canvas></div></div>' +
        '</div>';

    return '<div class="k125-sec-card ' + secCls + ' k125-anim-in">' +
      '<div class="k125-sec-head">' +
        '<div class="k125-sec-title"><span>' + esc(title) + '</span><span class="k125-sec-pill">' + esc(fltTag) + '</span></div>' +
        '<div class="k125-sec-meta"><span>' + esc(granTitle) + '</span></div>' +
      '</div>' +
      '<div class="k125-2col">' +
        '<div class="k125-chart-panel"><div class="k125-panel-head"><span class="k125-panel-title"><span class="k125-hd-dot" style="background:' + dotCol + ';"></span>💰 Value Comparison (₹)</span><span class="k125-panel-tag">HD • Value ₹</span></div><div class="k125-canvas-box"><canvas id="k125Asa_' + code + '_TREND_VAL"></canvas></div></div>' +
        '<div class="k125-chart-panel"><div class="k125-panel-head"><span class="k125-panel-title"><span class="k125-hd-dot" style="background:' + dotCol + ';"></span>📦 Quantity Comparison (Pcs)</span><span class="k125-panel-tag is-qty">HD • Qty Pcs</span></div><div class="k125-canvas-box"><canvas id="k125Asa_' + code + '_TREND_QTY"></canvas></div></div>' +
      '</div>' +
      grpHtml +
    '</div>';
  }

  function showEmptyCanvasMsg(canvasId, msg) {
    var cv = document.getElementById(canvasId);
    if (cv && cv.parentElement) cv.parentElement.innerHTML = '<div class="k125-empty-msg">' + esc(msg) + '</div>';
  }

  function mountPipelineCharts125(code, ds, isStock, selFy, lyFy, allFysAsc, isFyMode, hdr1, subCat, cStart, cEnd, stockHdr2) {
    var labels = [], cyV = [], lyV = [], cyQ = [], lyQ = [];

    if (isFyMode) {
      for (var fi = 0; fi < allFysAsc.length; fi++) {
        var fy = allFysAsc[fi];
        var t = getFyTotals125(ds, fy, hdr1, subCat, isStock);
        if (t.hasData && (t.qty !== 0 || t.net !== 0)) {
          labels.push('FY ' + fy);
          cyV.push(t.net); cyQ.push(t.qty);
        }
      }
      if (labels.length === 0) {
        showEmptyCanvasMsg('k125Asa_' + code + '_TREND_VAL', 'No FY Value data available');
        showEmptyCanvasMsg('k125Asa_' + code + '_TREND_QTY', 'No FY Qty data available');
      } else {
        createHdBarChart125('k125Asa_' + code + '_TREND_VAL', labels, cyV, null, 'FY Value (₹)', '', true, cStart, cEnd, false);
        createHdBarChart125('k125Asa_' + code + '_TREND_QTY', labels, cyQ, null, 'FY Qty (Pcs)', '', false, cStart, cEnd, false);
      }
    } else {
      var fyMs = fyMonthsList(selFy), lyMs = fyMonthsList(lyFy);
      for (var i = 0; i < fyMs.length; i++) {
        var cm = getPeriodMetrics125(ds[fyMs[i]], hdr1, subCat);
        var lm = getPeriodMetrics125(ds[lyMs[i]], hdr1, subCat);
        if (cm.hasData || lm.hasData) {
          labels.push(FY_MON_ORDER[i]);
          cyV.push(cm.net); lyV.push(lm.net);
          cyQ.push(cm.qty); lyQ.push(lm.qty);
        }
      }
      if (labels.length === 0) {
        showEmptyCanvasMsg('k125Asa_' + code + '_TREND_VAL', 'No Monthly Value data for FY ' + selFy + ' / ' + lyFy);
        showEmptyCanvasMsg('k125Asa_' + code + '_TREND_QTY', 'No Monthly Qty data for FY ' + selFy + ' / ' + lyFy);
      } else {
        createHdBarChart125('k125Asa_' + code + '_TREND_VAL', labels, cyV, lyV, 'CY ' + selFy + ' (₹)', 'LY ' + lyFy + ' (₹)', true, cStart, cEnd, false);
        createHdBarChart125('k125Asa_' + code + '_TREND_QTY', labels, cyQ, lyQ, 'CY ' + selFy + ' (Pcs)', 'LY ' + lyFy + ' (Pcs)', false, cStart, cEnd, false);
      }
    }

    var cyKeys = fyMonthsList(selFy), lyKeys = fyMonthsList(lyFy);

    function mountHdGroupChart(canvasId, grpHdr, isValChart) {
      if (!grpHdr || grpHdr === 'ALL_WITH_PROMO') {
        showEmptyCanvasMsg(canvasId, 'Select Group 5 or any Header above to view HD Group breakdown');
        return;
      }
      var cyM = getCategoryBreakdown125(ds, cyKeys, grpHdr, isStock);
      var lyM = getCategoryBreakdown125(ds, lyKeys, grpHdr, isStock);
      var ks = Array.from(new Set([].concat(Object.keys(cyM), Object.keys(lyM))));
      var allItems = ks.map(function(k) {
        var c = cyM[k] || { name: '', qty: 0, net: 0 }, l = lyM[k] || { name: '', qty: 0, net: 0 };
        return { name: c.name || l.name || k, cyV: c.net, lyV: l.net, cyQ: c.qty, lyQ: l.qty };
      }).filter(function(x) {
        return (isValChart ? (x.cyV || x.lyV) : (x.cyQ || x.lyQ)) && (subCat === 'ALL' || normUp(x.name) === normUp(subCat) || isStock);
      });

      var totalCyAll = allItems.reduce(function(acc, x) { return acc + (isValChart ? x.cyV : x.cyQ); }, 0) || 1;
      var topItems = allItems.sort(function(a, b) {
        return isValChart ? ((b.cyV - a.cyV) || (b.lyV - a.lyV)) : ((b.cyQ - a.cyQ) || (b.lyQ - a.lyQ));
      }).slice(0, 8);

      if (topItems.length === 0) {
        showEmptyCanvasMsg(canvasId, 'No ' + grpHdr + ' data available');
        return;
      }
      createHdBarChart125(
        canvasId,
        topItems.map(function(x) {
          var v = isValChart ? x.cyV : x.cyQ;
          var sh = totalCyAll > 0 ? Math.round((v / totalCyAll) * 100) : 0;
          var nm = x.name.length > 15 ? (x.name.slice(0, 15) + '…') : x.name;
          return nm + ' (' + sh + '%)';
        }),
        topItems.map(function(x) { return isValChart ? x.cyV : x.cyQ; }),
        topItems.map(function(x) { return isValChart ? x.lyV : x.lyQ; }),
        'CY ' + selFy,
        'LY ' + lyFy,
        isValChart,
        cStart,
        cEnd,
        true
      );
    }

    if (isStock) {
      mountHdGroupChart('k125Asa_' + code + '_G1_QTY', hdr1, false);
      mountHdGroupChart('k125Asa_' + code + '_G2_QTY', stockHdr2, false);
    } else {
      mountHdGroupChart('k125Asa_' + code + '_GRP_VAL', hdr1, true);
      mountHdGroupChart('k125Asa_' + code + '_GRP_QTY', hdr1, false);
    }
  }

  function renderAnnualSummaryDashboard125(anchorEl, availFys) {
    destroyBossCharts125();
    hookChartPluginForBossHd125();

    var root = document.getElementById('kritoAsaRootV16125');
    if (!root) {
      root = document.createElement('div');
      root.id = 'kritoAsaRootV16125';
      anchorEl.insertAdjacentElement('afterend', root);
    }

    var selFy = BOSS_STATE.selectedFy;
    var lyFy = shiftFy(selFy, -1);
    var isFyMode = (BOSS_STATE.granularity === 'FY');

    var dsSI = getDatasetForType('SELL_IN');
    var dsSO = getDatasetForType('SELL_OUT');
    var dsTR = getDatasetForType('TERTIARY');
    var dsST = getDatasetForType('STOCK');

    var allHdrInfo = getAvailableHeadersForTypes(['TERTIARY', 'SELL_OUT', 'SELL_IN', 'STOCK']);
    var salesHdrInfo = getAvailableHeadersForTypes(['TERTIARY', 'SELL_OUT', 'SELL_IN']);
    var stockHdrInfo = getAvailableHeadersForTypes(['STOCK']);

    if (!BOSS_STATE.salesHeader || (BOSS_STATE.salesHeader !== 'ALL_WITH_PROMO' && salesHdrInfo.all.indexOf(BOSS_STATE.salesHeader) === -1)) {
      BOSS_STATE.salesHeader = salesHdrInfo.g5 || 'ALL_WITH_PROMO';
    }
    if (!BOSS_STATE.stockGroup2Header || stockHdrInfo.all.indexOf(BOSS_STATE.stockGroup2Header) === -1) {
      BOSS_STATE.stockGroup2Header = stockHdrInfo.g7 || stockHdrInfo.all.find(function(h) { return h !== salesHdrInfo.g5; }) || salesHdrInfo.g5 || '';
    }
    if (!BOSS_STATE.mHeader || (BOSS_STATE.mHeader !== 'ALL_WITH_PROMO' && allHdrInfo.all.indexOf(BOSS_STATE.mHeader) === -1)) {
      BOSS_STATE.mHeader = allHdrInfo.g5 || 'ALL_WITH_PROMO';
    }

    var salesHdr = BOSS_STATE.salesHeader;
    var stockHdr1 = (salesHdr !== 'ALL_WITH_PROMO' && stockHdrInfo.all.indexOf(salesHdr) !== -1) ? salesHdr : (stockHdrInfo.g5 || salesHdr);
    var stockHdr2 = BOSS_STATE.stockGroup2Header;

    var fyMs = fyMonthsList(selFy), lyMs = fyMonthsList(lyFy);

    var masterSubItems = getSubItemsAcrossAll4Pipelines125(BOSS_STATE.mHeader, fyMs, lyMs);
    if (BOSS_STATE.mSubItem !== 'ALL' && masterSubItems.indexOf(BOSS_STATE.mSubItem) === -1) BOSS_STATE.mSubItem = 'ALL';

    var mHdrOptsHtml = allHdrInfo.all.map(function(h) {
      return '<option value="' + esc(h) + '"' + (BOSS_STATE.mHeader === h ? ' selected' : '') + '>📌 Group: ' + esc(h) + ' (W/o Promo)</option>';
    }).join('') + '<option value="ALL_WITH_PROMO"' + (BOSS_STATE.mHeader === 'ALL_WITH_PROMO' ? ' selected' : '') + '>🌐 All Items (With Promo)</option>';

    var mSubOptsHtml = (BOSS_STATE.mHeader === 'ALL_WITH_PROMO')
      ? '<option value="ALL">All Items (Select a Group left to filter items)</option>'
      : ('<option value="ALL"' + (BOSS_STATE.mSubItem === 'ALL' ? ' selected' : '') + '>📋 All ' + esc(BOSS_STATE.mHeader.replace(/^Master_/i, '')) + ' (' + masterSubItems.length + ')</option>' +
         masterSubItems.map(function(it) {
           return '<option value="' + esc(it) + '"' + (BOSS_STATE.mSubItem === it ? ' selected' : '') + '>🏷️ ' + esc(it) + '</option>';
         }).join(''));

    var subCatMap = getCategoryBreakdown125(dsTR, fyMs, salesHdr, false);
    if (Object.keys(subCatMap).length === 0) subCatMap = getCategoryBreakdown125(dsSO, fyMs, salesHdr, false);
    var subCats = Object.values(subCatMap).sort(function(a, b) { return b.net - a.net; }).map(function(x) { return x.name; });
    if (BOSS_STATE.subCategory !== 'ALL' && subCats.indexOf(BOSS_STATE.subCategory) === -1) BOSS_STATE.subCategory = 'ALL';
    var subCat = BOSS_STATE.subCategory;

    var kSI_cy = getFyTotals125(dsSI, selFy, salesHdr, subCat, false);
    var kSI_ly = getFyTotals125(dsSI, lyFy,  salesHdr, subCat, false);
    var kSO_cy = getFyTotals125(dsSO, selFy, salesHdr, subCat, false);
    var kSO_ly = getFyTotals125(dsSO, lyFy,  salesHdr, subCat, false);
    var kTR_cy = getFyTotals125(dsTR, selFy, salesHdr, subCat, false);
    var kTR_ly = getFyTotals125(dsTR, lyFy,  salesHdr, subCat, false);
    var kST_cy = getFyTotals125(dsST, selFy, stockHdr1, subCat, true);
    var kST_ly = getFyTotals125(dsST, lyFy,  stockHdr1, subCat, true);

    var sellThruQ = kSO_cy.qty > 0 ? ((kTR_cy.qty / kSO_cy.qty) * 100).toFixed(1) + '%' : '-';
    var sellThruV = kSO_cy.net > 0 ? ((kTR_cy.net / kSO_cy.net) * 100).toFixed(1) + '%' : '-';
    var avgMthTrQ = kTR_cy.activeMonths > 0 ? (kTR_cy.qty / kTR_cy.activeMonths) : 0;
    var coverMths = (avgMthTrQ > 0 && kST_cy.qty > 0) ? (kST_cy.qty / avgMthTrQ).toFixed(1) : '-';

    var hdrOptsHtml = salesHdrInfo.all.map(function(h) {
      return '<option value="' + esc(h) + '"' + (salesHdr === h ? ' selected' : '') + '>📌 ' + esc(h) + ' (W/o Promo)</option>';
    }).join('') + '<option value="ALL_WITH_PROMO"' + (salesHdr === 'ALL_WITH_PROMO' ? ' selected' : '') + '>🌐 All Items (With Promo)</option>';

    var subCatOptsHtml = '<option value="ALL"' + (subCat === 'ALL' ? ' selected' : '') + '>All Categories (' + subCats.length + ')</option>' +
      subCats.map(function(c) { return '<option value="' + esc(c) + '"' + (subCat === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('');

    var stk2OptsHtml = stockHdrInfo.all.map(function(h) {
      return '<option value="' + esc(h) + '"' + (stockHdr2 === h ? ' selected' : '') + '>📦 Stock 2nd Group: ' + esc(h) + '</option>';
    }).join('') || '<option value="">No 2nd Stock Header</option>';

    var brName = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    var granTitle = isFyMode ? 'FY-Wise Multi-Year Comparison' : ('FY ' + selFy + ' vs LY FY ' + lyFy + ' (Monthly)');

    var planHdr = (salesHdr !== 'ALL_WITH_PROMO') ? salesHdr : (salesHdrInfo.g5 || '');
    var planSI = getCategoryBreakdown125(dsSI, fyMs, planHdr, false);
    var planSO = getCategoryBreakdown125(dsSO, fyMs, planHdr, false);
    var planTR = getCategoryBreakdown125(dsTR, fyMs, planHdr, false);
    var planST = getCategoryBreakdown125(dsST, fyMs, planHdr, true);
    var planTR_ly = getCategoryBreakdown125(dsTR, lyMs, planHdr, false);

    var catKeysSet = new Set([].concat(Object.keys(planSI), Object.keys(planSO), Object.keys(planTR), Object.keys(planST)));
    var planRows = Array.from(catKeysSet).map(function(k) {
      var si = planSI[k] || { name: '', qty: 0, net: 0 };
      var so = planSO[k] || { name: '', qty: 0, net: 0 };
      var tr = planTR[k] || { name: '', qty: 0, net: 0 };
      var st = planST[k] || { name: '', qty: 0, net: 0 };
      var trL = planTR_ly[k] || { qty: 0, net: 0 };
      return { name: tr.name || so.name || si.name || st.name || k, si: si, so: so, tr: tr, trL: trL, st: st };
    }).filter(function(r) {
      return (r.si.qty || r.so.qty || r.tr.qty || r.st.qty) && (subCat === 'ALL' || normUp(r.name) === normUp(subCat));
    }).sort(function(a, b) { return (b.tr.net - a.tr.net) || (b.so.net - a.so.net) || (b.st.qty - a.st.qty); });

    var pTot = { siQ:0, siV:0, soQ:0, soV:0, trQ:0, trV:0, trLQ:0, trLV:0, stQ:0, stV:0 };
    var planTbodyHtml = planRows.map(function(r) {
      pTot.siQ += r.si.qty; pTot.siV += r.si.net; pTot.soQ += r.so.qty; pTot.soV += r.so.net;
      pTot.trQ += r.tr.qty; pTot.trV += r.tr.net; pTot.trLQ += r.trL.qty; pTot.trLV += r.trL.net;
      pTot.stQ += r.st.qty; pTot.stV += r.st.net;
      var stPct = r.so.qty > 0 ? ((r.tr.qty / r.so.qty) * 100).toFixed(1) + '%' : '-';
      var avgQ = kTR_cy.activeMonths > 0 ? (r.tr.qty / kTR_cy.activeMonths) : 0;
      var cov = (avgQ > 0 && r.st.qty > 0) ? (r.st.qty / avgQ) : -1;
      var covHtml = cov < 0 ? '-' : ('<span class="' + (cov > 4 ? 'k125-cov-hi' : (cov < 1.5 ? 'k125-cov-lo' : 'k125-cov-ok')) + '">' + cov.toFixed(1) + ' M</span>');
      return '<tr>' +
        '<td>' + esc(r.name) + '</td>' +
        '<td><b>' + fmtShortI(r.si.net) + '</b><span class="k125-sub-mini">' + fmtQ(r.si.qty) + ' Pcs</span></td>' +
        '<td><b>' + fmtShortI(r.so.net) + '</b><span class="k125-sub-mini">' + fmtQ(r.so.qty) + ' Pcs</span></td>' +
        '<td style="color:#047857;"><b>' + fmtShortI(r.tr.net) + '</b><span class="k125-sub-mini">' + fmtQ(r.tr.qty) + ' Pcs</span></td>' +
        '<td>' + growthBadgeHtml(r.tr.net, r.trL.net) + '</td>' +
        '<td style="color:#b45309;"><b>' + fmtShortI(r.st.net) + '</b><span class="k125-sub-mini">' + fmtQ(r.st.qty) + ' Pcs</span></td>' +
        '<td><b>' + stPct + '</b></td>' +
        '<td>' + covHtml + '</td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:14px;">No category data available for this selection.</td></tr>';

    var totStPct = pTot.soQ > 0 ? ((pTot.trQ / pTot.soQ) * 100).toFixed(1) + '%' : '-';
    var totAvgQ = kTR_cy.activeMonths > 0 ? (pTot.trQ / kTR_cy.activeMonths) : 0;
    var totCov = (totAvgQ > 0 && pTot.stQ > 0) ? (pTot.stQ / totAvgQ).toFixed(1) + ' M' : '-';
    var planTotHtml = planRows.length > 0 ? (
      '<tr class="k125-tot">' +
        '<td>TOTAL (' + planRows.length + ' Categories)</td>' +
        '<td>' + fmtShortI(pTot.siV) + '<span class="k125-sub-mini">' + fmtQ(pTot.siQ) + ' Pcs</span></td>' +
        '<td>' + fmtShortI(pTot.soV) + '<span class="k125-sub-mini">' + fmtQ(pTot.soQ) + ' Pcs</span></td>' +
        '<td>' + fmtShortI(pTot.trV) + '<span class="k125-sub-mini">' + fmtQ(pTot.trQ) + ' Pcs</span></td>' +
        '<td>' + growthBadgeHtml(pTot.trV, pTot.trLV) + '</td>' +
        '<td>' + fmtShortI(pTot.stV) + '<span class="k125-sub-mini">' + fmtQ(pTot.stQ) + ' Pcs</span></td>' +
        '<td>' + totStPct + '</td>' +
        '<td>' + totCov + '</td>' +
      '</tr>'
    ) : '';

    var stg = BOSS_STATE.mStages;

    root.innerHTML =
      '<div class="k125-flt-card k125-anim-in">' +
        '<div class="k125-flt-row">' +
          '<div style="font-size:15px;font-weight:900;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<span>🏆 ANNUAL SUMMARY ANALYSIS — ' + esc(brName) + '</span>' +
            '<span style="font-size:11px;background:#10b981;color:#fff;padding:2px 9px;border-radius:99px;">' + esc(granTitle) + '</span>' +
          '</div>' +
          '<div class="k125-flt-grp">' +
            '<select id="k125SalesHdrSel" class="k125-flt-sel" title="Filter Group 5 / Other Group for Sections 1–4">' + hdrOptsHtml + '</select>' +
            '<select id="k125SubCatSel" class="k125-flt-sel" title="Drilldown Category for Sections 1–4">' + subCatOptsHtml + '</select>' +
            '<select id="k125StockHdr2Sel" class="k125-flt-sel is-stk" title="Secondary Group for Stock (Default: Group 7)">' + stk2OptsHtml + '</select>' +
          '</div>' +
        '</div>' +
        '<div class="k125-pipe-grid">' +
          '<div class="k125-kpi is-si">' +
            '<div class="k125-kpi-top"><span class="k125-kpi-title">📥 1. SELL IN</span><span class="k125-kpi-role">Purchase Kiya</span></div>' +
            '<div class="k125-kpi-nums">' +
              '<div class="k125-kpi-col"><span class="k125-kpi-sublbl">Value (₹)</span><span class="k125-kpi-big" style="color:#c4b5fd;">' + fmtShortI(kSI_cy.net) + '</span><span class="k125-kpi-ly">LY: ' + fmtShortI(kSI_ly.net) + ' ' + growthBadgeHtml(kSI_cy.net, kSI_ly.net) + '</span></div>' +
              '<div class="k125-kpi-col"><span class="k125-kpi-sublbl">Qty (Pcs)</span><span class="k125-kpi-big" style="color:#fff;">' + fmtQ(kSI_cy.qty) + '</span><span class="k125-kpi-ly">LY: ' + fmtQ(kSI_ly.qty) + ' ' + growthBadgeHtml(kSI_cy.qty, kSI_ly.qty) + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="k125-kpi is-so">' +
            '<div class="k125-kpi-top"><span class="k125-kpi-title">📤 2. SELL OUT</span><span class="k125-kpi-role">Retailers Billed</span></div>' +
            '<div class="k125-kpi-nums">' +
              '<div class="k125-kpi-col"><span class="k125-kpi-sublbl">Value (₹)</span><span class="k125-kpi-big" style="color:#38bdf8;">' + fmtShortI(kSO_cy.net) + '</span><span class="k125-kpi-ly">LY: ' + fmtShortI(kSO_ly.net) + ' ' + growthBadgeHtml(kSO_cy.net, kSO_ly.net) + '</span></div>' +
              '<div class="k125-kpi-col"><span class="k125-kpi-sublbl">Qty (Pcs)</span><span class="k125-kpi-big" style="color:#fff;">' + fmtQ(kSO_cy.qty) + '</span><span class="k125-kpi-ly">LY: ' + fmtQ(kSO_ly.qty) + ' ' + growthBadgeHtml(kSO_cy.qty, kSO_ly.qty) + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="k125-kpi is-tr">' +
            '<div class="k125-kpi-top"><span class="k125-kpi-title">🔥 3. TERTIARY</span><span class="k125-kpi-role">Customer Sale</span></div>' +
            '<div class="k125-kpi-nums">' +
              '<div class="k125-kpi-col"><span class="k125-kpi-sublbl">Value (₹)</span><span class="k125-kpi-big" style="color:#34d399;">' + fmtShortI(kTR_cy.net) + '</span><span class="k125-kpi-ly">LY: ' + fmtShortI(kTR_ly.net) + ' ' + growthBadgeHtml(kTR_cy.net, kTR_ly.net) + '</span></div>' +
              '<div class="k125-kpi-col"><span class="k125-kpi-sublbl">Qty (Pcs)</span><span class="k125-kpi-big" style="color:#fff;">' + fmtQ(kTR_cy.qty) + '</span><span class="k125-kpi-ly">LY: ' + fmtQ(kTR_ly.qty) + ' ' + growthBadgeHtml(kTR_cy.qty, kTR_ly.qty) + '</span></div>' +
            '</div>' +
            '<div class="k125-kpi-foot">⚡ Sell-Thru (Tert/Sell Out): Qty ' + sellThruQ + ' | Val ' + sellThruV + '</div>' +
          '</div>' +
          '<div class="k125-kpi is-st">' +
            '<div class="k125-kpi-top"><span class="k125-kpi-title">📦 4. MARKET STOCK</span><span class="k125-kpi-role">Bacha Hua Stock</span></div>' +
            '<div class="k125-kpi-nums">' +
              '<div class="k125-kpi-col"><span class="k125-kpi-sublbl">Closing Val (' + esc(kST_cy.monthUsed || selFy) + ')</span><span class="k125-kpi-big" style="color:#fbbf24;">' + fmtShortI(kST_cy.net) + '</span><span class="k125-kpi-ly">LY: ' + fmtShortI(kST_ly.net) + ' ' + growthBadgeHtml(kST_cy.net, kST_ly.net) + '</span></div>' +
              '<div class="k125-kpi-col"><span class="k125-kpi-sublbl">Closing Qty</span><span class="k125-kpi-big" style="color:#fff;">' + fmtQ(kST_cy.qty) + '</span><span class="k125-kpi-ly">LY: ' + fmtQ(kST_ly.qty) + ' ' + growthBadgeHtml(kST_cy.qty, kST_ly.qty) + '</span></div>' +
            '</div>' +
            '<div class="k125-kpi-foot">🧭 Stock Cover: <b>' + coverMths + (coverMths !== '-' ? ' Months' : '') + '</b> (at avg monthly Tertiary)</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="k125-master-card k125-anim-in">' +
        '<div class="k125-master-head">' +
          '<div class="k125-master-title">' +
            '<span class="k125-master-badge">⭐ MASTER GRAPH #1</span>' +
            '<span>ALL MONTHS LY vs CY — SELL IN · SELL OUT · TERTIARY · STOCK</span>' +
            '<span class="k125-sec-pill">FY ' + esc(selFy) + ' vs LY ' + esc(lyFy) + '</span>' +
          '</div>' +
          '<div class="k125-gran-wrap">' +
            '<button type="button" class="k125-gran-btn' + (BOSS_STATE.mMetric === 'VAL' ? ' is-active' : '') + '" data-k125-mmet="VAL">💰 Value (₹)</button>' +
            '<button type="button" class="k125-gran-btn' + (BOSS_STATE.mMetric === 'QTY' ? ' is-active' : '') + '" data-k125-mmet="QTY">📦 Qty (Pcs)</button>' +
            '<button type="button" class="k125-gran-btn' + (BOSS_STATE.mMetric === 'BOTH' ? ' is-active' : '') + '" data-k125-mmet="BOTH">🔀 Both</button>' +
          '</div>' +
        '</div>' +
        '<div class="k125-master-bar">' +
          '<div class="k125-master-flts">' +
            '<span style="font-size:11.5px;font-weight:900;color:#312e81;">🎯 Filter (Only This Graph):</span>' +
            '<select id="k125MasterHdrSel" class="k125-m-sel" title="Select Group ONLY for this Master Graph">' + mHdrOptsHtml + '</select>' +
            '<select id="k125MasterSubSel" class="k125-m-sel is-sub" title="Select Item inside selected Group (SHIRTS, TROUSERS, BLAZERS, JACKETS...)">' + mSubOptsHtml + '</select>' +
          '</div>' +
          '<div class="k125-m-toggles">' +
            '<button type="button" class="k125-st-chk' + (stg.SI ? ' on-si' : '') + '" data-k125-mstg="SI">' + (stg.SI ? '☑' : '☐') + ' Sell In</button>' +
            '<button type="button" class="k125-st-chk' + (stg.SO ? ' on-so' : '') + '" data-k125-mstg="SO">' + (stg.SO ? '☑' : '☐') + ' Sell Out</button>' +
            '<button type="button" class="k125-st-chk' + (stg.TR ? ' on-tr' : '') + '" data-k125-mstg="TR">' + (stg.TR ? '☑' : '☐') + ' Tertiary</button>' +
            '<button type="button" class="k125-st-chk' + (stg.ST ? ' on-st' : '') + '" data-k125-mstg="ST">' + (stg.ST ? '☑' : '☐') + ' Stock</button>' +
          '</div>' +
        '</div>' +
        '<div id="k125MasterCanvasHost"></div>' +
        '<div class="k125-m-legend-note">' +
          '<span>💡 Har month mein <b>Light Bar = LY (' + esc(lyFy) + ')</b> aur <b>Dark Gradient Bar = CY (' + esc(selFy) + ')</b> — Kisi bhi month par hover karein full Value + Qty + Growth % dekhne ke liye.</span>' +
          '<span style="color:#4f46e5;">Active: <b>' + esc(BOSS_STATE.mHeader === 'ALL_WITH_PROMO' ? 'All Items' : BOSS_STATE.mHeader) + (BOSS_STATE.mSubItem !== 'ALL' ? (' → ' + BOSS_STATE.mSubItem) : '') + '</b></span>' +
        '</div>' +
      '</div>' +

      buildPipelineSectionHtml125('SI', 'sec-si', '📥 1. SELL IN (Humne Jo Purchase Kiya)', granTitle, salesHdr, subCat, false, '', '#7c3aed') +
      buildPipelineSectionHtml125('SO', 'sec-so', '📤 2. SELL OUT (Retailers Ko Billed Kiya)', granTitle, salesHdr, subCat, false, '', '#0284c7') +
      buildPipelineSectionHtml125('TR', 'sec-tr', '🔥 3. TERTIARY (Retailer Ne Customer Ko Billed Kiya)', granTitle, salesHdr, subCat, false, '', '#059669') +
      buildPipelineSectionHtml125('ST', 'sec-st', '📦 4. MARKET STOCK (Market Mein Bacha Hua Stock)', granTitle, stockHdr1, subCat, true, stockHdr2, '#d97706') +

      '<div class="k125-sec-card k125-anim-in" style="border-top:4px solid #0f172a;">' +
        '<div class="k125-sec-head">' +
          '<div class="k125-sec-title"><span>🎯 NEXT SEASON PURCHASE PLANNING MATRIX (' + esc(planHdr || 'Category') + ')</span><span class="k125-sec-pill">FY ' + esc(selFy) + '</span></div>' +
          '<div class="k125-sec-meta"><span>🟢 1.5–4M = Healthy Cover</span><span>🟡 &lt;1.5M = Re-Order Needed</span><span>🔴 &gt;4M = High Stock</span></div>' +
        '</div>' +
        '<div style="overflow-x:auto;">' +
          '<table class="k125-plan-tbl">' +
            '<thead><tr><th>Category (' + esc(planHdr || 'Group 5') + ')</th><th>📥 Sell In</th><th>📤 Sell Out</th><th>🔥 Tertiary (CY)</th><th>Tert vs LY</th><th>📦 Market Stock</th><th>Sell-Thru %</th><th>Stock Cover</th></tr></thead>' +
            '<tbody>' + planTbodyHtml + planTotHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    renderOnlyMaster4StageGraph125();

    var sortedFysAsc = availFys.slice().sort(function(a, b) { return fyStart(a) - fyStart(b); });
    mountPipelineCharts125('SI', dsSI, false, selFy, lyFy, sortedFysAsc, isFyMode, salesHdr, subCat, '#6d28d9', '#a855f7');
    mountPipelineCharts125('SO', dsSO, false, selFy, lyFy, sortedFysAsc, isFyMode, salesHdr, subCat, '#0369a1', '#38bdf8');
    mountPipelineCharts125('TR', dsTR, false, selFy, lyFy, sortedFysAsc, isFyMode, salesHdr, subCat, '#047857', '#34d399');
    mountPipelineCharts125('ST', dsST, true,  selFy, lyFy, sortedFysAsc, isFyMode, stockHdr1, subCat, '#b45309', '#fbbf24', stockHdr2);
  }

  // =========================================================================
  // STANDARD VISUAL ANALYTICS HD + CY vs LY + ANIMATION UPGRADE
  // =========================================================================
  function findGraphBannerCard125() {
    var cards = document.querySelectorAll('#app .section-card');
    for (var i = 0; i < cards.length; i++) {
      if ((cards[i].textContent || '').indexOf('Visual Analytics Dashboard') !== -1) return cards[i];
    }
    return null;
  }

  function getStandardGraphSiblings125(bannerCard) {
    var out = [];
    if (!bannerCard || !bannerCard.parentElement) return out;
    var cur = bannerCard.nextElementSibling;
    while (cur) {
      if (cur.id !== 'kritoBossFyBarV16125' && cur.id !== 'kritoAsaRootV16125' &&
          cur.id !== 'kritoBossFyBarV16124' && cur.id !== 'kritoAsaRootV16124') {
        out.push(cur);
      }
      cur = cur.nextElementSibling;
    }
    return out;
  }

  function upgradeStandardChartsToHdAndFy125(selFy) {
    if (!selFy || typeof window.Chart === 'undefined') return;
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var ds = getDatasetForType(dt);
    var lyFy = shiftFy(selFy, -1);
    var fyMs = fyMonthsList(selFy), lyMs = fyMonthsList(lyFy);

    var hdrSel = document.getElementById('kritoVgHdrSelV1650');
    var activeHdr = (hdrSel && hdrSel.value) ? hdrSel.value : (getAvailableHeadersForTypes([dt]).g5 || 'ALL_WITH_PROMO');
    var isQty = (typeof GRAPH_METRIC !== 'undefined' && GRAPH_METRIC === 'QTY');

    var keepLabels = [], cyArr = [], lyArr = [], discArr = [], netArr = [];
    for (var i = 0; i < fyMs.length; i++) {
      var cm = getPeriodMetrics125(ds[fyMs[i]], activeHdr, 'ALL');
      var lm = getPeriodMetrics125(ds[lyMs[i]], activeHdr, 'ALL');
      if (cm.hasData || lm.hasData) {
        keepLabels.push(fyMs[i]);
        cyArr.push(isQty ? cm.qty : cm.net);
        lyArr.push(isQty ? lm.qty : lm.net);
        var gt = ds[fyMs[i]] && ds[fyMs[i]].grandTotal;
        discArr.push(gt ? (Number(gt.discPct) || 0) : 0);
        netArr.push(cm.net);
      }
    }

    var hdDpr = getHdDpr125();
    ['chartMonthComparison', 'chartManagerBar', 'chartCategoryDoughnut', 'chartTopStores', 'chartDiscountTrend'].forEach(function(id) {
      var ch = window.Chart.getChart ? window.Chart.getChart(id) : null;
      if (!ch) return;
      ch.options.devicePixelRatio = hdDpr;
      ch.options.animation = { duration: 850, easing: 'easeOutQuart' };

      if (id === 'chartMonthComparison' && keepLabels.length > 0 && ch.data && ch.data.datasets) {
        ch.data.labels = keepLabels;
        if (ch.data.datasets[0]) {
          ch.data.datasets[0].data = cyArr;
          ch.data.datasets[0].backgroundColor = makeBarGradient('#4f46e5', '#818cf8', false);
          ch.data.datasets[0].borderRadius = 6;
        }
        if (ch.data.datasets[1]) {
          ch.data.datasets[1].data = lyArr;
          ch.data.datasets[1].backgroundColor = makeBarGradient('#059669', '#34d399', false);
          ch.data.datasets[1].borderRadius = 6;
        }
        var card1 = ch.canvas && ch.canvas.closest('.chart-card');
        var sub1 = card1 ? card1.querySelector('.chart-card-head span') : null;
        if (sub1) sub1.textContent = 'FY ' + selFy + ' vs LY FY ' + lyFy + ' (HD Animated) • Hover any bar for exact numbers';
      } else if (id === 'chartDiscountTrend' && keepLabels.length > 0 && ch.data && ch.data.datasets) {
        ch.data.labels = keepLabels;
        if (ch.data.datasets[0]) ch.data.datasets[0].data = discArr;
        if (ch.data.datasets[1]) ch.data.datasets[1].data = netArr;
      }
      ch.update();
    });

    if (keepLabels.length > 0) {
      var keepSet = new Set(keepLabels);
      var tables = document.querySelectorAll('#app .section-card table');
      for (var t = 0; t < tables.length; t++) {
        var th0 = tables[t].querySelector('thead th');
        if (!th0 || normUp(th0.textContent) !== 'MONTH') continue;
        var trs = tables[t].querySelectorAll('tbody tr');
        for (var r = 0; r < trs.length; r++) {
          if (trs[r].classList.contains('total-row')) continue;
          var mTxt = normUp(trs[r].children[0] ? trs[r].children[0].textContent : '').replace(/ACTIVE/g, '').trim();
          trs[r].style.display = keepSet.has(mTxt) ? '' : 'none';
        }
      }
    }
  }

  // =========================================================================
  // ORCHESTRATOR & EVENT LISTENERS
  // =========================================================================
  function mountBossViewControlsAndRender125() {
    var oldFy = document.getElementById('kritoBossFyBarV16125');
    var oldAsa = document.getElementById('kritoAsaRootV16125');

    if (!isBossViewEligible125()) {
      destroyBossCharts125();
      if (oldFy) oldFy.remove();
      if (oldAsa) oldAsa.remove();
      var hid = document.querySelectorAll('.k125-std-hidden');
      for (var h = 0; h < hid.length; h++) hid[h].classList.remove('k125-std-hidden');
      return;
    }

    var banner = findGraphBannerCard125();
    if (!banner) return;

    var availFys = getAllAvailableFys125();
    if (!BOSS_STATE.selectedFy || availFys.indexOf(BOSS_STATE.selectedFy) === -1) {
      BOSS_STATE.selectedFy = getDefaultCurrentFy125(availFys);
    }

    var titleEl = banner.firstElementChild;
    var metricWrap = banner.lastElementChild;
    var modeWrap = document.getElementById('kritoBossModeWrapV16125');
    if (!modeWrap) {
      modeWrap = document.createElement('div');
      modeWrap.id = 'kritoBossModeWrapV16125';
      modeWrap.className = 'k125-mode-wrap';
      modeWrap.innerHTML =
        '<span class="k125-mode-lbl">📊 View:</span>' +
        '<select id="kritoBossModeSelV16125" class="k125-mode-sel">' +
          '<option value="ANNUAL_SUMMARY">🏆 ANNUAL SUMMARY ANALYSIS (HD)</option>' +
          '<option value="STANDARD">📈 Visual Analytics (Standard HD)</option>' +
        '</select>';
      if (metricWrap && metricWrap !== titleEl) banner.insertBefore(modeWrap, metricWrap);
      else banner.appendChild(modeWrap);
    }
    var modeSel = document.getElementById('kritoBossModeSelV16125');
    if (modeSel && modeSel.value !== BOSS_STATE.bossSubMode) modeSel.value = BOSS_STATE.bossSubMode;

    var fyBar = document.getElementById('kritoBossFyBarV16125');
    if (!fyBar) {
      fyBar = document.createElement('div');
      fyBar.id = 'kritoBossFyBarV16125';
      fyBar.className = 'k125-fy-bar';
      banner.insertAdjacentElement('afterend', fyBar);
    }
    var fyBtnsHtml = availFys.map(function(fy) {
      var ly = shiftFy(fy, -1);
      var isAct = (fy === BOSS_STATE.selectedFy);
      return '<button type="button" class="k125-fy-tab' + (isAct ? ' is-active' : '') + '" data-k125-fy="' + esc(fy) + '">📅 FY ' + esc(fy) + ' <span style="opacity:0.8;font-size:10px;">(vs ' + esc(ly) + ')</span></button>';
    }).join('');

    var granHtml = (BOSS_STATE.bossSubMode === 'ANNUAL_SUMMARY')
      ? '<div class="k125-gran-wrap">' +
          '<button type="button" class="k125-gran-btn' + (BOSS_STATE.granularity === 'MONTH' ? ' is-active' : '') + '" data-k125-gran="MONTH">🗓️ Month-Wise (CY vs LY)</button>' +
          '<button type="button" class="k125-gran-btn' + (BOSS_STATE.granularity === 'FY' ? ' is-active' : '') + '" data-k125-gran="FY">📊 FY-Wise (All Years)</button>' +
        '</div>'
      : '<span style="font-size:11.5px;font-weight:800;color:#4f46e5;">Showing CY FY ' + esc(BOSS_STATE.selectedFy) + ' vs LY FY ' + esc(shiftFy(BOSS_STATE.selectedFy, -1)) + ' (HD Animated)</span>';

    fyBar.innerHTML =
      '<div class="k125-fy-tabs"><span style="font-size:11.5px;font-weight:900;color:#1e293b;">Select FY:</span>' + fyBtnsHtml + '</div>' +
      granHtml;

    var stdSiblings = getStandardGraphSiblings125(banner);
    if (BOSS_STATE.bossSubMode === 'ANNUAL_SUMMARY') {
      if (metricWrap && metricWrap !== titleEl && metricWrap !== modeWrap) metricWrap.classList.add('k125-std-hidden');
      for (var s = 0; s < stdSiblings.length; s++) stdSiblings[s].classList.add('k125-std-hidden');
      renderAnnualSummaryDashboard125(fyBar, availFys);
    } else {
      destroyBossCharts125();
      if (oldAsa) oldAsa.remove();
      if (metricWrap) metricWrap.classList.remove('k125-std-hidden');
      for (var s2 = 0; s2 < stdSiblings.length; s2++) stdSiblings[s2].classList.remove('k125-std-hidden');
      setTimeout(function() { upgradeStandardChartsToHdAndFy125(BOSS_STATE.selectedFy); }, 60);
      setTimeout(function() { upgradeStandardChartsToHdAndFy125(BOSS_STATE.selectedFy); }, 280);
    }
  }

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoBossModeSelV16125') {
      ev.stopPropagation();
      BOSS_STATE.bossSubMode = el.value || 'ANNUAL_SUMMARY';
      mountBossViewControlsAndRender125();
      return;
    }
    if (el.id === 'k125SalesHdrSel') {
      ev.stopPropagation();
      BOSS_STATE.salesHeader = el.value || 'ALL_WITH_PROMO';
      BOSS_STATE.subCategory = 'ALL';
      mountBossViewControlsAndRender125();
      return;
    }
    if (el.id === 'k125SubCatSel') {
      ev.stopPropagation();
      BOSS_STATE.subCategory = el.value || 'ALL';
      mountBossViewControlsAndRender125();
      return;
    }
    if (el.id === 'k125StockHdr2Sel') {
      ev.stopPropagation();
      BOSS_STATE.stockGroup2Header = el.value || '';
      mountBossViewControlsAndRender125();
      return;
    }
    if (el.id === 'k125MasterHdrSel') {
      ev.stopPropagation();
      BOSS_STATE.mHeader = el.value || 'ALL_WITH_PROMO';
      BOSS_STATE.mSubItem = 'ALL';
      var fyMs = fyMonthsList(BOSS_STATE.selectedFy), lyMs = fyMonthsList(shiftFy(BOSS_STATE.selectedFy, -1));
      var subItems = getSubItemsAcrossAll4Pipelines125(BOSS_STATE.mHeader, fyMs, lyMs);
      var subSel = document.getElementById('k125MasterSubSel');
      if (subSel) {
        subSel.innerHTML = (BOSS_STATE.mHeader === 'ALL_WITH_PROMO')
          ? '<option value="ALL">All Items (Select a Group left to filter items)</option>'
          : ('<option value="ALL" selected>📋 All ' + esc(BOSS_STATE.mHeader.replace(/^Master_/i, '')) + ' (' + subItems.length + ')</option>' +
             subItems.map(function(it) { return '<option value="' + esc(it) + '">🏷️ ' + esc(it) + '</option>'; }).join(''));
      }
      var noteEl = document.querySelector('.k125-m-legend-note span:last-child b');
      if (noteEl) noteEl.textContent = (BOSS_STATE.mHeader === 'ALL_WITH_PROMO' ? 'All Items' : BOSS_STATE.mHeader);
      renderOnlyMaster4StageGraph125();
      return;
    }
    if (el.id === 'k125MasterSubSel') {
      ev.stopPropagation();
      BOSS_STATE.mSubItem = el.value || 'ALL';
      var noteEl2 = document.querySelector('.k125-m-legend-note span:last-child b');
      if (noteEl2) noteEl2.textContent = (BOSS_STATE.mHeader === 'ALL_WITH_PROMO' ? 'All Items' : BOSS_STATE.mHeader) + (BOSS_STATE.mSubItem !== 'ALL' ? (' → ' + BOSS_STATE.mSubItem) : '');
      renderOnlyMaster4StageGraph125();
      return;
    }
    if (el.id === 'kritoVgHdrSelV1650' && isBossViewEligible125() && BOSS_STATE.bossSubMode === 'STANDARD') {
      setTimeout(function() { upgradeStandardChartsToHdAndFy125(BOSS_STATE.selectedFy); }, 120);
    }
  }, true);

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var fyBtn = t.closest('[data-k125-fy]');
    if (fyBtn) {
      ev.preventDefault(); ev.stopPropagation();
      BOSS_STATE.selectedFy = fyBtn.getAttribute('data-k125-fy') || BOSS_STATE.selectedFy;
      mountBossViewControlsAndRender125();
      return;
    }
    var gBtn = t.closest('[data-k125-gran]');
    if (gBtn) {
      ev.preventDefault(); ev.stopPropagation();
      BOSS_STATE.granularity = gBtn.getAttribute('data-k125-gran') || 'MONTH';
      mountBossViewControlsAndRender125();
      return;
    }
    var mMetBtn = t.closest('[data-k125-mmet]');
    if (mMetBtn) {
      ev.preventDefault(); ev.stopPropagation();
      BOSS_STATE.mMetric = mMetBtn.getAttribute('data-k125-mmet') || 'VAL';
      var allM = document.querySelectorAll('[data-k125-mmet]');
      for (var i = 0; i < allM.length; i++) allM[i].classList.toggle('is-active', allM[i] === mMetBtn);
      renderOnlyMaster4StageGraph125();
      return;
    }
    var mStgBtn = t.closest('[data-k125-mstg]');
    if (mStgBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var sk = mStgBtn.getAttribute('data-k125-mstg');
      var curOn = Object.keys(BOSS_STATE.mStages).filter(function(k) { return BOSS_STATE.mStages[k]; }).length;
      if (BOSS_STATE.mStages[sk] && curOn <= 1) return;
      BOSS_STATE.mStages[sk] = !BOSS_STATE.mStages[sk];
      var clsMap = { SI: 'on-si', SO: 'on-so', TR: 'on-tr', ST: 'on-st' };
      var lblMap = { SI: 'Sell In', SO: 'Sell Out', TR: 'Tertiary', ST: 'Stock' };
      mStgBtn.classList.toggle(clsMap[sk], BOSS_STATE.mStages[sk]);
      mStgBtn.textContent = (BOSS_STATE.mStages[sk] ? '☑ ' : '☐ ') + lblMap[sk];
      renderOnlyMaster4StageGraph125();
      return;
    }
  }, true);

  if (typeof window.renderApp === 'function' && !window.renderApp._v16125) {
    var origRender125 = window.renderApp;
    window.renderApp = function() {
      destroyBossCharts125();
      var res = origRender125.apply(this, arguments);
      if (isBossViewEligible125()) {
        hookChartPluginForBossHd125();
        mountBossViewControlsAndRender125();
        if (BOSS_STATE.bossSubMode === 'STANDARD') {
          setTimeout(function() { upgradeStandardChartsToHdAndFy125(BOSS_STATE.selectedFy); }, 280);
          setTimeout(function() { upgradeStandardChartsToHdAndFy125(BOSS_STATE.selectedFy); }, 650);
        }
      }
      return res;
    };
    window.renderApp._v16125 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && isBossViewEligible125()) {
    hookChartPluginForBossHd125();
    setTimeout(mountBossViewControlsAndRender125, 120);
  }

})();

/* ===== BLOCK S090_installBossViewHdBigFontsLyToggleAndTillDateV16126 ===== */
(function installBossViewHdBigFontsLyToggleAndTillDateV16126() {

  if (window._kritoV16126BossViewInstalled) return;
  window._kritoV16126BossViewInstalled = true;
  window._kritoV16124BossViewInstalled = true;
  window._kritoV16125BossViewHdInstalled = true;

  var sp126 = new URLSearchParams(window.location.search || '');
  if (sp126.get('ba') === '1' || sp126.has('ba_unit') || sp126.has('unit_name')) return;

  var ALLOWED_DT_126 = { TERTIARY: true, SELL_IN: true, SELL_OUT: true };
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var FY_MON_ORDER = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];

  if (!document.getElementById('kritoV16126Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16126Css';
    st.textContent = [
      '#kritoBossModeWrapV16124, #kritoBossFyBarV16124, #kritoAsaRootV16124, #kritoBossModeWrapV16125, #kritoBossFyBarV16125, #kritoAsaRootV16125{display:none !important;}',
      '.k126-std-hidden{display:none !important;}',

      '@keyframes k126FadeUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}',
      '.k126-anim-in{animation:k126FadeUp 0.42s cubic-bezier(0.22,1,0.36,1) both;}',

      '.k126-mode-wrap{display:inline-flex;align-items:center;gap:7px;background:linear-gradient(135deg,#fef3c7,#fde68a);border:2px solid #f59e0b;border-radius:10px;padding:3px 8px;box-shadow:0 3px 10px rgba(245,158,11,0.25);}',
      '.k126-mode-lbl{font-size:11px;font-weight:900;color:#92400e;text-transform:uppercase;letter-spacing:0.03em;white-space:nowrap;}',
      '.k126-mode-sel{border:1.5px solid #d97706;border-radius:7px;background:#ffffff;color:#0f172a;font-size:12px;font-weight:800;padding:4px 10px;cursor:pointer;outline:none;}',
      '.k126-mode-sel:focus{border-color:#4f46e5;box-shadow:0 0 0 2px rgba(79,70,229,0.2);}',

      '.k126-fy-bar{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:9px 14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;box-shadow:0 4px 14px rgba(15,23,42,0.05);}',
      '.k126-fy-tabs{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '.k126-fy-tab{padding:5px 12px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11.5px;font-weight:800;cursor:pointer;transition:all 0.18s ease;white-space:nowrap;}',
      '.k126-fy-tab:hover{border-color:#6366f1;background:#eef2ff;color:#312e81;transform:translateY(-1px);}',
      '.k126-fy-tab.is-active{background:linear-gradient(135deg,#4f46e5,#3730a3);color:#ffffff;border-color:#3730a3;box-shadow:0 4px 12px rgba(79,70,229,0.34);}',

      '.k126-gran-wrap{display:inline-flex;align-items:center;background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:9px;padding:2px;gap:3px;}',
      '.k126-gran-btn{border:none;background:transparent;color:#475569;padding:4px 11px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
      '.k126-gran-btn.is-active{background:linear-gradient(135deg,#0f172a,#1e293b);color:#ffffff;box-shadow:0 2px 8px rgba(15,23,42,0.28);}',

      '.k126-ly-toggle-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:9px;border:1.5px solid #94a3b8;background:#ffffff;color:#475569;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:all 0.16s ease;}',
      '.k126-ly-toggle-btn:hover{border-color:#10b981;color:#065f46;background:#ecfdf5;}',
      '.k126-ly-toggle-btn.is-on{background:linear-gradient(135deg,#059669,#10b981);color:#ffffff;border-color:#047857;box-shadow:0 3px 10px rgba(16,185,129,0.32);}',

      '#kritoAsaRootV16126{display:flex;flex-direction:column;gap:14px;width:100%;}',

      '.k126-flt-card{background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 55%,#0f172a 100%);color:#fff;border:1.5px solid #4f46e5;border-radius:15px;padding:13px 16px;display:flex;flex-direction:column;gap:11px;box-shadow:0 12px 30px rgba(15,23,42,0.18);}',
      '.k126-flt-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;}',
      '.k126-flt-grp{display:inline-flex;align-items:center;gap:7px;flex-wrap:wrap;}',
      '.k126-flt-sel{padding:5px 10px;border-radius:8px;border:1.5px solid #818cf8;background:#ffffff;color:#0f172a;font-size:11.5px;font-weight:800;cursor:pointer;max-width:240px;}',
      '.k126-flt-sel.is-stk{border-color:#34d399;}',

      '.k126-pipe-grid{display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:10px;}',
      '@media (max-width: 1120px){.k126-pipe-grid{grid-template-columns:repeat(2, minmax(0, 1fr));}}',
      '@media (max-width: 640px){.k126-pipe-grid{grid-template-columns:1fr;}}',
      '.k126-kpi{background:rgba(255,255,255,0.07);border:1.5px solid rgba(255,255,255,0.16);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:5px;transition:transform 0.18s ease, box-shadow 0.18s ease;}',
      '.k126-kpi:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,0.22);}',
      '.k126-kpi.is-si{border-color:rgba(167,139,250,0.68);}',
      '.k126-kpi.is-so{border-color:rgba(56,189,248,0.68);}',
      '.k126-kpi.is-tr{border-color:rgba(52,211,153,0.68);}',
      '.k126-kpi.is-st{border-color:rgba(251,191,36,0.68);}',
      '.k126-kpi-top{display:flex;align-items:center;justify-content:space-between;gap:6px;}',
      '.k126-kpi-title{font-size:12px;font-weight:900;letter-spacing:0.02em;color:#f8fafc;}',
      '.k126-kpi-role{font-size:9.5px;font-weight:700;padding:1px 7px;border-radius:99px;background:rgba(255,255,255,0.14);color:#e2e8f0;white-space:nowrap;}',
      '.k126-kpi-nums{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:2px;padding-top:5px;border-top:1px dashed rgba(255,255,255,0.18);}',
      '.k126-kpi-col{display:flex;flex-direction:column;gap:2px;min-width:0;}',
      '.k126-kpi-sublbl{font-size:9.5px;color:#94a3b8;font-weight:700;text-transform:uppercase;}',
      '.k126-kpi-big{font-size:15.5px;font-weight:900;line-height:1.15;white-space:nowrap;}',
      '.k126-kpi-ly{font-size:10px;color:#cbd5e1;font-weight:700;display:flex;align-items:center;gap:4px;flex-wrap:wrap;}',
      '.k126-kpi-foot{font-size:10.5px;font-weight:800;color:#fde68a;background:rgba(245,158,11,0.15);border:1px solid rgba(251,191,36,0.34);border-radius:6px;padding:3px 7px;margin-top:2px;}',

      '.k126-master-card{background:linear-gradient(180deg,#ffffff 0%,#f8fafc 100%);border:2px solid #4f46e5;border-radius:16px;padding:14px 16px;box-shadow:0 12px 32px rgba(79,70,229,0.12);display:flex;flex-direction:column;gap:10px;}',
      '.k126-master-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-bottom:10px;border-bottom:1.5px solid #e2e8f0;}',
      '.k126-master-title{font-size:15.5px;font-weight:900;color:#0f172a;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
      '.k126-master-badge{font-size:10.5px;font-weight:900;padding:3px 10px;border-radius:99px;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#ffffff;letter-spacing:0.02em;}',
      '.k126-master-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;background:#eef2ff;border:1.5px solid #c7d2fe;border-radius:11px;padding:8px 11px;}',
      '.k126-master-flts{display:inline-flex;align-items:center;gap:7px;flex-wrap:wrap;}',
      '.k126-m-sel{padding:5px 10px;border-radius:8px;border:1.5px solid #6366f1;background:#ffffff;color:#0f172a;font-size:12px;font-weight:800;cursor:pointer;max-width:255px;box-shadow:0 2px 5px rgba(79,70,229,0.1);}',
      '.k126-m-sel.is-sub{border-color:#059669;background:#ecfdf5;color:#065f46;}',
      '.k126-m-toggles{display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;}',
      '.k126-st-chk{display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:99px;font-size:11px;font-weight:800;cursor:pointer;border:1.5px solid #cbd5e1;background:#ffffff;color:#475569;user-select:none;transition:0.15s;}',
      '.k126-st-chk.on-si{border-color:#7c3aed;background:#f5f3ff;color:#5b21b6;}',
      '.k126-st-chk.on-so{border-color:#0284c7;background:#f0f9ff;color:#0369a1;}',
      '.k126-st-chk.on-tr{border-color:#059669;background:#ecfdf5;color:#047857;}',
      '.k126-st-chk.on-st{border-color:#d97706;background:#fffbeb;color:#b45309;}',
      '.k126-m-canvas-box{position:relative;width:100%;height:405px;}',
      '.k126-m-canvas-box-dual{position:relative;width:100%;height:345px;}',
      '.k126-m-legend-note{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:11px;font-weight:700;color:#475569;padding-top:4px;border-top:1px dashed #cbd5e1;}',

      '.k126-sec-card{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:15px;padding:14px 16px;box-shadow:0 6px 22px rgba(15,23,42,0.06);display:flex;flex-direction:column;gap:12px;}',
      '.k126-sec-card.sec-si{border-top:4px solid #7c3aed;}',
      '.k126-sec-card.sec-so{border-top:4px solid #0284c7;}',
      '.k126-sec-card.sec-tr{border-top:4px solid #059669;}',
      '.k126-sec-card.sec-st{border-top:4px solid #d97706;}',
      '.k126-sec-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding-bottom:8px;border-bottom:1.5px solid #f1f5f9;}',
      '.k126-sec-title{font-size:14.5px;font-weight:900;color:#0f172a;display:flex;align-items:center;gap:7px;flex-wrap:wrap;}',
      '.k126-sec-pill{font-size:10.5px;font-weight:800;padding:2px 9px;border-radius:99px;background:#eef2ff;color:#4338ca;border:1px solid #c7d2fe;}',
      '.k126-sec-meta{font-size:11px;font-weight:700;color:#475569;display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;}',

      '.k126-2col{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:12px;}',
      '@media (max-width: 980px){.k126-2col{grid-template-columns:1fr;}}',
      '.k126-chart-panel{background:linear-gradient(180deg,#ffffff 0%,#f8fafc 100%);border:1.5px solid #e2e8f0;border-radius:12px;padding:11px 13px;display:flex;flex-direction:column;gap:7px;min-width:0;box-shadow:0 3px 10px rgba(15,23,42,0.03);}',
      '.k126-chart-panel.is-grp-hd{background:linear-gradient(180deg,#ffffff 0%,#f5f7ff 100%);border-color:#c7d2fe;box-shadow:0 4px 14px rgba(79,70,229,0.07);}',
      '.k126-panel-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding-bottom:5px;border-bottom:1px dashed #e2e8f0;}',
      '.k126-panel-title{font-size:12.5px;font-weight:800;color:#0f172a;display:inline-flex;align-items:center;gap:6px;}',
      '.k126-hd-dot{width:8px;height:8px;border-radius:50%;display:inline-block;}',
      '.k126-panel-tag{font-size:10px;font-weight:800;padding:2px 8px;border-radius:99px;background:#e0f2fe;color:#0369a1;}',
      '.k126-panel-tag.is-qty{background:#ede9fe;color:#6d28d9;}',
      '.k126-panel-tag.is-hd{background:linear-gradient(135deg,#0f172a,#312e81);color:#e0e7ff;}',
      '.k126-canvas-box{position:relative;width:100%;height:290px;}',
      '.k126-canvas-box-grp{position:relative;width:100%;height:325px;}',
      '.k126-empty-msg{height:100%;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:12px;font-weight:700;text-align:center;padding:16px;}',

      '.k126-plan-tbl{width:100%;border-collapse:collapse;font-size:12px;}',
      '.k126-plan-tbl th{background:#0f172a;color:#f8fafc;padding:8px 9px;font-weight:800;text-align:right;white-space:nowrap;border-bottom:2px solid #4f46e5;}',
      '.k126-plan-tbl th:first-child{text-align:left;}',
      '.k126-plan-tbl td{padding:7px 9px;border-bottom:1px solid #e2e8f0;text-align:right;white-space:nowrap;font-weight:600;color:#0f172a;}',
      '.k126-plan-tbl td:first-child{text-align:left;font-weight:800;color:#1e1b4b;}',
      '.k126-plan-tbl tr:nth-child(even) td{background:#f8fafc;}',
      '.k126-plan-tbl tr.k126-tot td{background:#eef2ff !important;border-top:2px solid #4f46e5;font-weight:900;color:#1e1b4b;}',
      '.k126-sub-mini{display:block;font-size:10px;font-weight:700;color:#64748b;margin-top:1px;}',
      '.k126-cov-hi{background:#fee2e2;color:#b91c1c;padding:2px 7px;border-radius:99px;font-size:10.5px;font-weight:800;}',
      '.k126-cov-ok{background:#dcfce7;color:#15803d;padding:2px 7px;border-radius:99px;font-size:10.5px;font-weight:800;}',
      '.k126-cov-lo{background:#fef3c7;color:#b45309;padding:2px 7px;border-radius:99px;font-size:10.5px;font-weight:800;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var BOSS_STATE = {
    bossSubMode: 'ANNUAL_SUMMARY',
    selectedFy: '',
    granularity: 'MONTH',
    salesHeader: '',
    subCategory: 'ALL',
    stockGroup2Header: '',
    compareLyOn: false,
    mHeader: '',
    mSubItem: 'ALL',
    mMetric: 'VAL',
    mCompareLy: false,
    mStages: { SI: true, SO: true, TR: true, ST: true }
  };

  var BOSS_CHARTS = [];

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(1) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + 'k';
    return sg + '₹' + Math.round(a);
  }
  function fmtShortQ(v) {
    var n = Math.round(Number(v) || 0), a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 100000) return sg + (a / 100000).toFixed(2) + 'L';
    if (a >= 10000) return sg + (a / 1000).toFixed(1) + 'k';
    return sg + a.toLocaleString('en-IN');
  }
  function daysInMon(yr, m1) { return new Date(yr, m1, 0).getDate(); }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fyStart(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/);
    return m ? parseInt(m[1], 10) : 0;
  }
  function shiftFy(fy, dy) {
    var sy = fyStart(fy); if (!sy) return '';
    var ns = sy + dy;
    return ns + '-' + pad2((ns + 1) % 100);
  }
  function fyMonthsList(fy) {
    var sy = fyStart(fy); if (!sy) return [];
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getCaseEntry(obj, key) {
    if (!obj || !key) return null;
    if (obj[key] !== undefined) return obj[key];
    var ku = normUp(key), ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) if (normUp(ks[i]) === ku) return obj[ks[i]];
    return null;
  }
  function growthBadgeHtml(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function growthPlainTag(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return { txt: '★ NEW', bg: '#e0f2fe', fg: '#0369a1', bd: '#7dd3fc' };
    if (l <= 0 && c <= 0) return { txt: '0%', bg: '#f1f5f9', fg: '#64748b', bd: '#cbd5e1' };
    var p = ((c - l) / Math.abs(l)) * 100;
    return p >= 0
      ? { txt: '▲ +' + p.toFixed(1) + '%', bg: '#dcfce7', fg: '#15803d', bd: '#86efac' }
      : { txt: '▼ ' + p.toFixed(1) + '%', bg: '#fee2e2', fg: '#b91c1c', bd: '#fca5a5' };
  }

  function getFyTillDateSpec126(selFy) {
    var now = new Date();
    var ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    var curCalFyStart = (nm <= 3) ? (ny - 1) : ny;
    var curCalFy = curCalFyStart + '-' + pad2((curCalFyStart + 1) % 100);
    var allMs = fyMonthsList(selFy);

    if (selFy !== curCalFy) {
      var selStart = fyStart(selFy);
      if (selStart > curCalFyStart) {
        return { isRunningFy: true, maxIdx: -1, cutDay: 1, tag: 'No Data Yet', months: [] };
      }
      return { isRunningFy: false, maxIdx: 11, cutDay: 31, tag: 'Full FY (Apr–Mar)', months: allMs };
    }

    var fyIdx = (nm >= 4) ? (nm - 4) : (nm + 8);
    var totalD = daysInMon(ny, nm);
    var cutDay = Math.max(1, Math.min(nd - 1, totalD));
    var monShort = SHORT_MON[nm] || '';
    return {
      isRunningFy: true,
      maxIdx: fyIdx,
      cutDay: cutDay,
      curMonthKey: allMs[fyIdx],
      tag: 'Apr – Till ' + cutDay + ' ' + monShort,
      months: allMs.slice(0, fyIdx + 1)
    };
  }

  function isBossViewEligible126() {
    if (typeof VIEW_MODE === 'undefined' || VIEW_MODE !== 'GRAPHS') return false;
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
    return !!ALLOWED_DT_126[dt];
  }

  function getDatasetForType(typeKey) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey] && LIVE_PAYLOAD.datasets[typeKey][br]) {
      return LIVE_PAYLOAD.datasets[typeKey][br];
    }
    if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) {
      return LIVE_PAYLOAD.brands[br];
    }
    return {};
  }

  function getAllAvailableFys126() {
    var set = new Set();
    ['TERTIARY', 'SELL_IN', 'SELL_OUT', 'STOCK'].forEach(function(tk) {
      var ds = getDatasetForType(tk);
      Object.keys(ds).forEach(function(pk) {
        if (pk.indexOf('FULL_FY::') === 0) {
          var fy1 = pk.slice(9);
          if (fyStart(fy1) > 0) set.add(fy1);
        } else {
          var fy2 = monToFy(pk);
          if (fy2) set.add(fy2);
        }
      });
    });
    return Array.from(set).sort(function(a, b) { return fyStart(b) - fyStart(a); });
  }

  function getDefaultCurrentFy126(availFys) {
    if (typeof ACTIVE_YEAR2 !== 'undefined' && ACTIVE_YEAR2 && ACTIVE_YEAR2 !== 'ALL' && availFys.indexOf(ACTIVE_YEAR2) !== -1) {
      return ACTIVE_YEAR2;
    }
    var am = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    if (am.indexOf('FULL_FY::') === 0) {
      var f1 = am.slice(9);
      if (availFys.indexOf(f1) !== -1) return f1;
    } else if (parseMon(am)) {
      var f2 = monToFy(am);
      if (availFys.indexOf(f2) !== -1) return f2;
    }
    return availFys[0] || '2026-27';
  }

  function getAvailableHeadersForTypes(typeKeys) {
    var set = new Set();
    typeKeys.forEach(function(tk) {
      var ds = getDatasetForType(tk);
      Object.keys(ds).forEach(function(pk) {
        var p = ds[pk];
        if (p && p.attributes) Object.keys(p.attributes).forEach(function(h) { if (h) set.add(h); });
      });
    });
    var arr = Array.from(set).sort();
    var g5 = arr.find(function(h) { var u = normUp(h); return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5'; });
    var g7 = arr.find(function(h) { var u = normUp(h); return u === 'MASTER_GROUP NAME7' || u.indexOf('GROUP NAME7') !== -1 || u === 'GROUP7'; });
    var ordered = [];
    if (g5) ordered.push(g5);
    if (g7 && g7 !== g5) ordered.push(g7);
    arr.forEach(function(h) { if (ordered.indexOf(h) === -1) ordered.push(h); });
    return { all: ordered, g5: g5 || ordered[0] || '', g7: g7 || ordered[1] || '' };
  }

  function getAllowedSetForHeader(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s41 = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s41 instanceof Set && s41.size > 0) return s41;
    }
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues && Array.isArray(ACTIVE_LINK.allowedHeaderValues[headerName])) {
      var s = new Set();
      ACTIVE_LINK.allowedHeaderValues[headerName].forEach(function(v) { s.add(normUp(v)); });
      if (s.size > 0) return s;
    }
    return null;
  }

  function isSubValOk(valName, allowSet, subCatFilter) {
    var vu = normUp(valName);
    if (subCatFilter && subCatFilter !== 'ALL') return vu === normUp(subCatFilter);
    if (allowSet) return allowSet.has(vu);
    return vu.indexOf('PROMO') === -1;
  }

  function getPeriodMetrics126(pObj, headerName, subCatFilter) {
    var out = { qty: 0, net: 0, hasData: false };
    if (!pObj) return out;
    var hasSub = !!(subCatFilter && subCatFilter !== 'ALL');
    var useFull = (!headerName || headerName === 'ALL_WITH_PROMO') && !hasSub;
    if (useFull) {
      var gt = pObj.grandTotal || pObj.summary;
      if (gt && (Number(gt.qty) || Number(gt.net))) {
        return { qty: Math.round(Number(gt.qty) || 0), net: Math.round(Number(gt.net) || 0), hasData: true };
      }
      if (Array.isArray(pObj.stores)) {
        for (var i = 0; i < pObj.stores.length; i++) {
          out.qty += Number(pObj.stores[i].qty) || 0;
          out.net += Number(pObj.stores[i].net) || 0;
          out.hasData = true;
        }
        out.qty = Math.round(out.qty); out.net = Math.round(out.net);
      }
      return out;
    }

    var aObj = (pObj.attributes && headerName) ? getCaseEntry(pObj.attributes, headerName) : null;
    if (!aObj) return hasSub ? out : getPeriodMetrics126(pObj, 'ALL_WITH_PROMO', 'ALL');

    var allowSet = getAllowedSetForHeader(headerName);
    if (aObj.totalsMetrics) {
      var ks = Object.keys(aObj.totalsMetrics);
      for (var k = 0; k < ks.length; k++) {
        if (!isSubValOk(ks[k], allowSet, subCatFilter)) continue;
        var arr = aObj.totalsMetrics[ks[k]];
        if (!Array.isArray(arr)) continue;
        out.qty += Number(arr[0]) || 0;
        out.net += Number(arr[1]) || 0;
        out.hasData = true;
      }
      out.qty = Math.round(out.qty); out.net = Math.round(out.net);
      return out;
    }
    if (aObj.totals) {
      var full = getPeriodMetrics126(pObj, 'ALL_WITH_PROMO', 'ALL');
      var sumQ = 0, totAllQ = 0;
      Object.keys(aObj.totals).forEach(function(v) {
        var q = Number(aObj.totals[v]) || 0;
        totAllQ += q;
        if (isSubValOk(v, allowSet, subCatFilter)) { sumQ += q; out.hasData = true; }
      });
      out.qty = Math.round(sumQ);
      out.net = (totAllQ > 0 && full.net) ? Math.round(full.net * (sumQ / totAllQ)) : 0;
      return out;
    }
    return hasSub ? out : getPeriodMetrics126(pObj, 'ALL_WITH_PROMO', 'ALL');
  }

  function getPeriodMetricsTillDay126(pk, pObj, maxDay, headerName, subCatFilter, isStock) {
    if (!pObj) return { qty: 0, net: 0, hasData: false };
    var fullFiltered = getPeriodMetrics126(pObj, headerName, subCatFilter);
    if (isStock || maxDay >= 31 || !pObj.daily || !Array.isArray(pObj.daily.r)) {
      return fullFiltered;
    }
    var p = parseMon(pk);
    if (!p) return fullFiltered;
    var ym = p.year + '-' + pad2(p.monNum) + '-';
    var dQ = 0, dN = 0, hasDaily = false;
    var rows = pObj.daily.r;
    for (var i = 0; i < rows.length; i++) {
      var iso = String(rows[i][0] || '');
      if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
      var dn = parseInt(iso.slice(8, 10), 10);
      if (dn < 1 || dn > maxDay) continue;
      dQ += Number(rows[i][2]) || 0;
      dN += Number(rows[i][3]) || 0;
      hasDaily = true;
    }
    if (!hasDaily) return fullFiltered;

    var fullAll = getPeriodMetrics126(pObj, 'ALL_WITH_PROMO', 'ALL');
    if ((!headerName || headerName === 'ALL_WITH_PROMO') && (!subCatFilter || subCatFilter === 'ALL')) {
      return { qty: Math.round(dQ), net: Math.round(dN), hasData: true };
    }
    return {
      qty: fullAll.qty > 0 ? Math.round(dQ * (fullFiltered.qty / fullAll.qty)) : 0,
      net: fullAll.net > 0 ? Math.round(dN * (fullFiltered.net / fullAll.net)) : 0,
      hasData: fullFiltered.hasData
    };
  }

  function getCategoryBreakdown126(ds, periodKeys, headerName, isStockPointInTime, tillLastMonthDay) {
    var map = {};
    if (!ds || !headerName || headerName === 'ALL_WITH_PROMO') return map;
    var allowSet = getAllowedSetForHeader(headerName);

    var keysToUse = periodKeys.slice();
    if (isStockPointInTime) {
      var latest = '';
      for (var li = periodKeys.length - 1; li >= 0; li--) {
        var p = ds[periodKeys[li]];
        if (p && p.grandTotal && (Number(p.grandTotal.qty) > 0 || Number(p.grandTotal.net) > 0)) {
          latest = periodKeys[li];
          break;
        }
      }
      keysToUse = latest ? [latest] : [];
    }

    for (var i = 0; i < keysToUse.length; i++) {
      var pk = keysToUse[i];
      var pObj = ds[pk];
      if (!pObj || !pObj.attributes) continue;
      var aObj = getCaseEntry(pObj.attributes, headerName);
      if (!aObj) continue;

      var qRatio = 1, nRatio = 1;
      if (!isStockPointInTime && tillLastMonthDay && tillLastMonthDay < 31 && i === keysToUse.length - 1) {
        var fAll = getPeriodMetrics126(pObj, 'ALL_WITH_PROMO', 'ALL');
        var dAll = getPeriodMetricsTillDay126(pk, pObj, tillLastMonthDay, 'ALL_WITH_PROMO', 'ALL', false);
        if (fAll.qty > 0 && dAll.hasData) qRatio = Math.min(1, dAll.qty / fAll.qty);
        if (fAll.net > 0 && dAll.hasData) nRatio = Math.min(1, dAll.net / fAll.net);
      }

      if (aObj.totalsMetrics) {
        Object.keys(aObj.totalsMetrics).forEach(function(v) {
          if (!isSubValOk(v, allowSet, 'ALL')) return;
          var arr = aObj.totalsMetrics[v];
          if (!Array.isArray(arr)) return;
          var vu = normUp(v);
          if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0 };
          map[vu].qty += (Number(arr[0]) || 0) * qRatio;
          map[vu].net += (Number(arr[1]) || 0) * nRatio;
        });
      } else if (aObj.totals) {
        var full = getPeriodMetrics126(pObj, 'ALL_WITH_PROMO', 'ALL');
        var totQ = 0;
        Object.keys(aObj.totals).forEach(function(v) { totQ += Number(aObj.totals[v]) || 0; });
        Object.keys(aObj.totals).forEach(function(v) {
          if (!isSubValOk(v, allowSet, 'ALL')) return;
          var q = Number(aObj.totals[v]) || 0;
          var vu = normUp(v);
          if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0 };
          map[vu].qty += q * qRatio;
          if (totQ > 0 && full.net) map[vu].net += (full.net * (q / totQ)) * nRatio;
        });
      }
    }
    Object.keys(map).forEach(function(k) {
      map[k].qty = Math.round(map[k].qty);
      map[k].net = Math.round(map[k].net);
    });
    return map;
  }

  function getSubItemsAcrossAll4Pipelines126(headerName, fyMs, lyMs) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return [];
    var combined = {};
    var keys = [].concat(fyMs, lyMs);
    ['TERTIARY', 'SELL_OUT', 'SELL_IN', 'STOCK'].forEach(function(tk) {
      var m = getCategoryBreakdown126(getDatasetForType(tk), keys, headerName, false, 0);
      Object.keys(m).forEach(function(k) {
        if (!combined[k]) combined[k] = { name: m[k].name, score: 0 };
        combined[k].score += (m[k].net || 0) + (m[k].qty || 0) * 100;
      });
    });
    return Object.values(combined).sort(function(a, b) { return b.score - a.score; }).map(function(x) { return x.name; });
  }

  function getFyTotalsTillDate126(ds, fy, headerName, subCatFilter, isStock, maxIdxOpt, cutDayOpt) {
    var allMs = fyMonthsList(fy);
    var limitIdx = (maxIdxOpt !== undefined && maxIdxOpt >= 0) ? Math.min(maxIdxOpt, 11) : 11;
    var ms = allMs.slice(0, limitIdx + 1);

    if (isStock) {
      for (var i = ms.length - 1; i >= 0; i--) {
        var m = getPeriodMetrics126(ds[ms[i]], headerName, subCatFilter);
        if (m.hasData && (m.qty > 0 || m.net > 0)) return { qty: m.qty, net: m.net, hasData: true, monthUsed: ms[i] };
      }
      if (limitIdx === 11 && ds['FULL_FY::' + fy]) {
        var fmS = getPeriodMetrics126(ds['FULL_FY::' + fy], headerName, subCatFilter);
        return { qty: fmS.qty, net: fmS.net, hasData: fmS.hasData, monthUsed: fy };
      }
      return { qty: 0, net: 0, hasData: false, monthUsed: '' };
    }

    if (limitIdx === 11 && (!cutDayOpt || cutDayOpt >= 31) && ds['FULL_FY::' + fy] && (!subCatFilter || subCatFilter === 'ALL')) {
      var fm = getPeriodMetrics126(ds['FULL_FY::' + fy], headerName, subCatFilter);
      if (fm.hasData && (fm.qty > 0 || fm.net > 0)) {
        return { qty: fm.qty, net: fm.net, hasData: true, activeMonths: ms.filter(function(x) { return !!ds[x]; }).length };
      }
    }

    var q = 0, n = 0, cnt = 0, has = false;
    for (var j = 0; j < ms.length; j++) {
      var isLastCutoff = (j === limitIdx && cutDayOpt && cutDayOpt < 31);
      var p = isLastCutoff
        ? getPeriodMetricsTillDay126(ms[j], ds[ms[j]], cutDayOpt, headerName, subCatFilter, false)
        : getPeriodMetrics126(ds[ms[j]], headerName, subCatFilter);
      if (p.hasData && (p.qty !== 0 || p.net !== 0)) { q += p.qty; n += p.net; cnt++; has = true; }
    }
    return { qty: Math.round(q), net: Math.round(n), hasData: has, activeMonths: cnt };
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function makeBarGradient(cStart, cEnd, isHoriz) {
    return function(ctxObj) {
      var chart = ctxObj.chart;
      var area = chart.chartArea;
      if (!area) return cStart;
      var g = isHoriz
        ? chart.ctx.createLinearGradient(area.left, 0, area.right, 0)
        : chart.ctx.createLinearGradient(0, area.bottom, 0, area.top);
      g.addColorStop(0, cStart);
      g.addColorStop(1, cEnd);
      return g;
    };
  }

  var masterBandsPlugin126 = {
    id: 'k126MasterBands',
    beforeDatasetsDraw: function(chart) {
      var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
      if (cid.indexOf('k126Asa_MASTER_') !== 0) return;
      var area = chart.chartArea;
      if (!area || !chart.data.labels || !chart.data.labels.length) return;
      var ctx = chart.ctx, cnt = chart.data.labels.length;
      var step = (area.right - area.left) / cnt;

      ctx.save();
      for (var i = 0; i < cnt; i++) {
        var bx = area.left + i * step;
        if (i % 2 === 1) {
          ctx.fillStyle = 'rgba(241, 245, 249, 0.65)';
          ctx.fillRect(bx, area.top, step, area.bottom - area.top);
        }
        if (i > 0) {
          ctx.beginPath();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
          ctx.lineWidth = 1;
          ctx.moveTo(bx, area.top);
          ctx.lineTo(bx, area.bottom);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  };

  function drawHdBigBossLabels126(chart) {
    try {
      var ctx = chart.ctx;
      var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
      var isValChart = cid.indexOf('_VAL') !== -1;
      var isHoriz = !!(chart.options && chart.options.indexAxis === 'y');
      var isMaster = cid.indexOf('k126Asa_MASTER_') === 0;
      var area = chart.chartArea || { top: 24, bottom: chart.height, left: 0, right: chart.width };

      ctx.save();
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      if (isHoriz) {
        var ds1 = chart.data.datasets[1];
        var m1 = ds1 ? chart.getDatasetMeta(1) : null;

        for (var d = 0; d < chart.data.datasets.length; d++) {
          var meta = chart.getDatasetMeta(d);
          if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
          var vals = chart.data.datasets[d].data || [];
          var isCy = (d === 0);

          for (var i = 0; i < meta.data.length; i++) {
            var v = Number(vals[i]);
            if (!isFinite(v) || v === 0) continue;
            var el = meta.data[i];
            if (!el) continue;

            var txt = isValChart ? fmtShortI(v) : (fmtShortQ(v) + ' pcs');
            ctx.font = isCy
              ? '900 15px "Segoe UI", Inter, Roboto, Arial, sans-serif'
              : '700 12px "Segoe UI", Inter, Roboto, Arial, sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = isCy ? '#0f172a' : '#64748b';
            var lx = el.x + 8;
            ctx.fillText(txt, lx, el.y);

            if (isCy && ds1 && m1 && !m1.hidden) {
              var lyV = Number((ds1.data || [])[i]) || 0;
              var g = growthPlainTag(v, lyV);
              var tw = ctx.measureText(txt).width;
              ctx.font = '800 11px "Segoe UI", Inter, Roboto, Arial, sans-serif';
              var pw = Math.ceil(ctx.measureText(g.txt).width) + 12;
              var ph = 18;
              var px = lx + tw + 8;
              var py = Math.round(el.y - ph / 2);
              if (px + pw <= chart.width - 2) {
                ctx.fillStyle = g.bg;
                ctx.strokeStyle = g.bd;
                ctx.lineWidth = 1.2;
                roundRectPath(ctx, px, py, pw, ph, 5);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = g.fg;
                ctx.textAlign = 'center';
                ctx.fillText(g.txt, px + pw / 2, el.y + 0.5);
              }
            }
          }
        }
      } else {
        var visDsCnt = 0;
        for (var vd = 0; vd < chart.data.datasets.length; vd++) {
          var vm = chart.getDatasetMeta(vd);
          if (vm && !vm.hidden) visDsCnt++;
        }
        var mCnt = (chart.data.labels || []).length || 1;
        var slotW = (area.right - area.left) / (mCnt * Math.max(1, visDsCnt));

        var bigPx = slotW >= 95 ? 24 : (slotW >= 68 ? 20 : (slotW >= 48 ? 17 : (slotW >= 34 ? 14 : 13)));
        var useRotated = (slotW < 34);
        var drawn = [];

        for (var dIdx = 0; dIdx < chart.data.datasets.length; dIdx++) {
          var metaV = chart.getDatasetMeta(dIdx);
          if (!metaV || metaV.hidden || !Array.isArray(metaV.data)) continue;
          var dsV = chart.data.datasets[dIdx];
          if (isMaster && visDsCnt >= 5 && dsV._isLy) continue;
          var valsV = dsV.data || [];
          var fPx = dsV._isLy ? Math.max(11, bigPx - 4) : bigPx;
          var lblCol = dsV._lblCol || (dIdx === 0 ? '#1e1b4b' : '#475569');

          ctx.font = (dsV._isLy ? '700 ' : '900 ') + fPx + 'px "Segoe UI", Inter, Roboto, Arial, sans-serif';
          ctx.fillStyle = lblCol;

          for (var i2 = 0; i2 < metaV.data.length; i2++) {
            var v2 = Number(valsV[i2]);
            if (!isFinite(v2) || v2 <= 0) continue;
            var el2 = metaV.data[i2];
            if (!el2) continue;
            var txt2 = isValChart ? fmtShortI(v2) : fmtShortQ(v2);

            if (useRotated) {
              ctx.save();
              ctx.translate(el2.x, Math.max(area.top + 48, el2.y - 5));
              ctx.rotate(-Math.PI / 2);
              ctx.textAlign = 'left';
              ctx.textBaseline = 'middle';
              ctx.fillText(txt2, 0, 0);
              ctx.restore();
            } else {
              var tw2 = ctx.measureText(txt2).width;
              var vx = el2.x;
              var vy = Math.max(fPx + 6, el2.y - 6);
              for (var b = 0; b < drawn.length; b++) {
                if (Math.abs(vx - drawn[b].x) < (tw2 + drawn[b].w) * 0.5 + 4 && Math.abs(vy - drawn[b].y) < fPx + 2) {
                  vy = drawn[b].y - (fPx + 3);
                }
              }
              if (vy < fPx + 2) vy = fPx + 2;
              drawn.push({ x: vx, y: vy, w: tw2 });
              ctx.textAlign = 'center';
              ctx.textBaseline = 'bottom';
              ctx.fillText(txt2, vx, vy);
            }
          }
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function hookChartPluginForBossHd126() {
    if (typeof window.Chart === 'undefined') return false;
    var p = null;
    try { if (window.Chart.registry && window.Chart.registry.plugins) p = window.Chart.registry.plugins.get('kritoDataLabelsV1652'); } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; }
    }
    if (!p || typeof p.afterDatasetsDraw !== 'function') return false;
    if (!p.afterDatasetsDraw._v16126) {
      var prev = p.afterDatasetsDraw;
      p.afterDatasetsDraw = function(chart) {
        var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
        if (cid.indexOf('k126Asa_') === 0) {
          drawHdBigBossLabels126(chart);
          return;
        }
        return prev.apply(this, arguments);
      };
      p.afterDatasetsDraw._v16126 = true;
    }
    return true;
  }

  function destroyBossCharts126() {
    for (var i = 0; i < BOSS_CHARTS.length; i++) {
      try { BOSS_CHARTS[i].destroy(); } catch (e) {}
    }
    BOSS_CHARTS = [];
  }

  function getHdDpr126() {
    return Math.min(3, Math.max(window.devicePixelRatio || 1, 2));
  }

  function makeBossWaveAnim(isHoriz) {
    return {
      duration: 900,
      easing: 'easeOutQuart',
      delay: function(ctx) {
        if (ctx.type === 'data' && ctx.mode === 'default') {
          return ctx.dataIndex * (isHoriz ? 52 : 40) + ctx.datasetIndex * 90;
        }
        return 0;
      }
    };
  }

  function createHdBarChart126(canvasId, labels, cyData, lyData, cyLabel, lyLabel, isVal, cStart, cEnd, isHoriz) {
    var cv = document.getElementById(canvasId);
    if (!cv || typeof window.Chart === 'undefined') return;
    var existing = window.Chart.getChart ? window.Chart.getChart(cv) : null;
    if (existing) { try { existing.destroy(); } catch (e) {} }

    var datasets = [
      {
        label: cyLabel,
        data: cyData,
        _isLy: false,
        _lblCol: cStart,
        backgroundColor: makeBarGradient(cStart, cEnd, isHoriz),
        hoverBackgroundColor: cStart,
        borderColor: cStart,
        borderWidth: 1,
        borderRadius: 7,
        borderSkipped: false,
        maxBarThickness: isHoriz ? 20 : 42
      }
    ];
    if (lyData && lyData.length > 0) {
      datasets.push({
        label: lyLabel,
        data: lyData,
        _isLy: true,
        _lblCol: '#64748b',
        backgroundColor: makeBarGradient('#cbd5e1', '#94a3b8', isHoriz),
        hoverBackgroundColor: '#64748b',
        borderColor: '#94a3b8',
        borderWidth: 1,
        borderRadius: 6,
        borderSkipped: false,
        maxBarThickness: isHoriz ? 15 : 34
      });
    }

    var ch = new window.Chart(cv.getContext('2d'), {
      type: 'bar',
      data: { labels: labels, datasets: datasets },
      options: {
        devicePixelRatio: getHdDpr126(),
        indexAxis: isHoriz ? 'y' : 'x',
        responsive: true,
        maintainAspectRatio: false,
        animation: makeBossWaveAnim(isHoriz),
        layout: {
          padding: isHoriz
            ? { top: 8, right: 175, bottom: 4, left: 4 }
            : { top: 52, right: 12, bottom: 4, left: 4 }
        },
        plugins: {
          legend: { position: 'top', labels: { usePointStyle: true, pointStyle: 'rectRounded', boxWidth: 11, padding: 12, font: { size: 12, weight: '800' } } },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            titleFont: { size: 13, weight: '800' },
            bodyFont: { size: 12, weight: '600' },
            padding: 11,
            cornerRadius: 8,
            callbacks: {
              label: function(ctx) {
                var v = isHoriz ? ctx.parsed.x : ctx.parsed.y;
                return ' ' + ctx.dataset.label + ': ' + (isVal ? fmtI(v) : (fmtQ(v) + ' Pcs'));
              }
            }
          }
        },
        scales: isHoriz
          ? {
              x: { beginAtZero: true, grid: { color: 'rgba(148,163,184,0.18)', borderDash: [3, 3] }, ticks: { font: { size: 11, weight: '700' }, callback: function(v) { return isVal ? fmtShortI(v) : fmtShortQ(v); } } },
              y: { grid: { display: false }, ticks: { font: { size: 12, weight: '800' }, color: '#0f172a' } }
            }
          : {
              x: { grid: { display: false }, ticks: { font: { size: 12.5, weight: '900' }, color: '#0f172a' } },
              y: { beginAtZero: true, grid: { color: 'rgba(148,163,184,0.18)', borderDash: [3, 3] }, ticks: { font: { size: 11, weight: '700' }, callback: function(v) { return isVal ? fmtShortI(v) : fmtShortQ(v); } } }
            }
      }
    });
    BOSS_CHARTS.push(ch);
  }

  function mountMaster4StageChart126(canvasId, isVal, selFy, lyFy, fySpec, mHdr, mSubItem, stages, showLy) {
    var cv = document.getElementById(canvasId);
    if (!cv || typeof window.Chart === 'undefined') return;
    var existing = window.Chart.getChart ? window.Chart.getChart(cv) : null;
    if (existing) { try { existing.destroy(); } catch (e) {} }

    var dsSI = getDatasetForType('SELL_IN');
    var dsSO = getDatasetForType('SELL_OUT');
    var dsTR = getDatasetForType('TERTIARY');
    var dsST = getDatasetForType('STOCK');

    var fyMs = fyMonthsList(selFy), lyMs = fyMonthsList(lyFy);
    var maxIdx = fySpec.maxIdx;
    var labels = [], monthPairs = [];
    var arrSI_ly = [], arrSI_cy = [], arrSO_ly = [], arrSO_cy = [];
    var arrTR_ly = [], arrTR_cy = [], arrST_ly = [], arrST_cy = [];

    for (var i = 0; i <= maxIdx && i < fyMs.length; i++) {
      var isCurRunMth = (fySpec.isRunningFy && i === maxIdx);
      var cutD = isCurRunMth ? fySpec.cutDay : 31;

      var siC = isCurRunMth ? getPeriodMetricsTillDay126(fyMs[i], dsSI[fyMs[i]], cutD, mHdr, mSubItem, false) : getPeriodMetrics126(dsSI[fyMs[i]], mHdr, mSubItem);
      var siL = isCurRunMth ? getPeriodMetricsTillDay126(lyMs[i], dsSI[lyMs[i]], cutD, mHdr, mSubItem, false) : getPeriodMetrics126(dsSI[lyMs[i]], mHdr, mSubItem);

      var soC = isCurRunMth ? getPeriodMetricsTillDay126(fyMs[i], dsSO[fyMs[i]], cutD, mHdr, mSubItem, false) : getPeriodMetrics126(dsSO[fyMs[i]], mHdr, mSubItem);
      var soL = isCurRunMth ? getPeriodMetricsTillDay126(lyMs[i], dsSO[lyMs[i]], cutD, mHdr, mSubItem, false) : getPeriodMetrics126(dsSO[lyMs[i]], mHdr, mSubItem);

      var trC = isCurRunMth ? getPeriodMetricsTillDay126(fyMs[i], dsTR[fyMs[i]], cutD, mHdr, mSubItem, false) : getPeriodMetrics126(dsTR[fyMs[i]], mHdr, mSubItem);
      var trL = isCurRunMth ? getPeriodMetricsTillDay126(lyMs[i], dsTR[lyMs[i]], cutD, mHdr, mSubItem, false) : getPeriodMetrics126(dsTR[lyMs[i]], mHdr, mSubItem);

      var stC = getPeriodMetrics126(dsST[fyMs[i]], mHdr, mSubItem);
      var stL = getPeriodMetrics126(dsST[lyMs[i]], mHdr, mSubItem);

      var mLbl = isCurRunMth ? (FY_MON_ORDER[i] + ' (Till ' + cutD + ')') : FY_MON_ORDER[i];
      labels.push(mLbl);
      monthPairs.push({ mon: mLbl, cyK: fyMs[i], lyK: lyMs[i], isCut: isCurRunMth, cutD: cutD, siC: siC, siL: siL, soC: soC, soL: soL, trC: trC, trL: trL, stC: stC, stL: stL });
      arrSI_ly.push(isVal ? siL.net : siL.qty); arrSI_cy.push(isVal ? siC.net : siC.qty);
      arrSO_ly.push(isVal ? soL.net : soL.qty); arrSO_cy.push(isVal ? soC.net : soC.qty);
      arrTR_ly.push(isVal ? trL.net : trL.qty); arrTR_cy.push(isVal ? trC.net : trC.qty);
      arrST_ly.push(isVal ? stL.net : stL.qty); arrST_cy.push(isVal ? stC.net : stC.qty);
    }

    if (labels.length === 0) {
      cv.parentElement.innerHTML = '<div class="k126-empty-msg">Is Group / Item selection mein FY ' + esc(selFy) + ' ka koi data nahi mila.</div>';
      return;
    }

    var maxThick = showLy ? 22 : 42;
    var datasets = [];
    if (stages.SI) {
      if (showLy) datasets.push({
        label: 'Sell In (LY)', data: arrSI_ly, _isLy: true, _lblCol: '#6d28d9',
        backgroundColor: 'rgba(167, 139, 250, 0.35)', borderColor: '#7c3aed', borderWidth: 1.2, borderRadius: 5, maxBarThickness: maxThick
      });
      datasets.push({
        label: showLy ? 'Sell In (CY)' : 'Sell In', data: arrSI_cy, _isLy: false, _lblCol: '#5b21b6',
        backgroundColor: makeBarGradient('#6d28d9', '#a855f7', false), borderColor: '#5b21b6', borderWidth: 1, borderRadius: 7, maxBarThickness: maxThick
      });
    }
    if (stages.SO) {
      if (showLy) datasets.push({
        label: 'Sell Out (LY)', data: arrSO_ly, _isLy: true, _lblCol: '#0369a1',
        backgroundColor: 'rgba(56, 189, 248, 0.35)', borderColor: '#0284c7', borderWidth: 1.2, borderRadius: 5, maxBarThickness: maxThick
      });
      datasets.push({
        label: showLy ? 'Sell Out (CY)' : 'Sell Out', data: arrSO_cy, _isLy: false, _lblCol: '#075985',
        backgroundColor: makeBarGradient('#0369a1', '#38bdf8', false), borderColor: '#075985', borderWidth: 1, borderRadius: 7, maxBarThickness: maxThick
      });
    }
    if (stages.TR) {
      if (showLy) datasets.push({
        label: 'Tertiary (LY)', data: arrTR_ly, _isLy: true, _lblCol: '#047857',
        backgroundColor: 'rgba(52, 211, 153, 0.38)', borderColor: '#059669', borderWidth: 1.2, borderRadius: 5, maxBarThickness: maxThick
      });
      datasets.push({
        label: showLy ? 'Tertiary (CY)' : 'Tertiary', data: arrTR_cy, _isLy: false, _lblCol: '#065f46',
        backgroundColor: makeBarGradient('#047857', '#34d399', false), borderColor: '#065f46', borderWidth: 1, borderRadius: 7, maxBarThickness: maxThick
      });
    }
    if (stages.ST) {
      if (showLy) datasets.push({
        label: 'Stock (LY)', data: arrST_ly, _isLy: true, _lblCol: '#b45309',
        backgroundColor: 'rgba(251, 191, 36, 0.38)', borderColor: '#d97706', borderWidth: 1.2, borderRadius: 5, maxBarThickness: maxThick
      });
      datasets.push({
        label: showLy ? 'Stock (CY)' : 'Stock', data: arrST_cy, _isLy: false, _lblCol: '#92400e',
        backgroundColor: makeBarGradient('#b45309', '#fbbf24', false), borderColor: '#92400e', borderWidth: 1, borderRadius: 7, maxBarThickness: maxThick
      });
    }

    var ch = new window.Chart(cv.getContext('2d'), {
      type: 'bar',
      data: { labels: labels, datasets: datasets },
      plugins: [masterBandsPlugin126],
      options: {
        devicePixelRatio: getHdDpr126(),
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        animation: {
          duration: 950,
          easing: 'easeOutCubic',
          delay: function(ctx) {
            return (ctx.type === 'data' && ctx.mode === 'default') ? (ctx.dataIndex * 52 + ctx.datasetIndex * 30) : 0;
          }
        },
        layout: { padding: { top: 62, right: 14, bottom: 4, left: 6 } },
        plugins: {
          legend: {
            position: 'top',
            labels: { usePointStyle: true, pointStyle: 'rectRounded', boxWidth: 11, padding: 12, font: { size: 12, weight: '800' } }
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            titleFont: { size: 13.5, weight: '900' },
            bodyFont: { size: 12, weight: '600' },
            padding: 12,
            cornerRadius: 10,
            callbacks: {
              title: function(items) {
                var idx = items[0] ? items[0].dataIndex : 0;
                var mp = monthPairs[idx];
                if (!mp) return '';
                var cutNote = mp.isCut ? (' (Till ' + mp.cutD + 'th)') : '';
                return showLy
                  ? ('📅 ' + mp.cyK + ' vs LY ' + mp.lyK + cutNote)
                  : ('📅 ' + mp.cyK + cutNote);
              },
              label: function() { return null; },
              afterBody: function(items) {
                var idx = items[0] ? items[0].dataIndex : 0;
                var mp = monthPairs[idx];
                if (!mp) return [];
                function fmtLine(ico, name, c, l) {
                  if (!showLy) {
                    return ico + ' ' + name + ':  ' + fmtShortI(c.net) + '  (' + fmtQ(c.qty) + ' pcs)';
                  }
                  var cvV = isVal ? c.net : c.qty, lvV = isVal ? l.net : l.qty;
                  var gr = lvV > 0 ? (((cvV - lvV) / lvV) * 100) : (cvV > 0 ? 100 : 0);
                  var grTxt = lvV > 0 ? ((gr >= 0 ? '▲ +' : '▼ ') + gr.toFixed(1) + '%') : (cvV > 0 ? '★ NEW' : '-');
                  return ico + ' ' + name + ':  CY ' + fmtShortI(c.net) + ' (' + fmtQ(c.qty) + ' pcs)  |  LY ' + fmtShortI(l.net) + ' (' + fmtQ(l.qty) + ' pcs)  [' + grTxt + ']';
                }
                var lines = [];
                if (stages.SI) lines.push(fmtLine('📥', 'Sell In ', mp.siC, mp.siL));
                if (stages.SO) lines.push(fmtLine('📤', 'Sell Out', mp.soC, mp.soL));
                if (stages.TR) lines.push(fmtLine('🔥', 'Tertiary', mp.trC, mp.trL));
                if (stages.ST) lines.push(fmtLine('📦', 'Stock   ', mp.stC, mp.stL));
                return lines;
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: 13.5, weight: '900' }, color: '#0f172a' }
          },
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(148,163,184,0.2)', borderDash: [3, 3] },
            ticks: { font: { size: 11.5, weight: '700' }, color: '#334155', callback: function(v) { return isVal ? fmtShortI(v) : fmtShortQ(v); } }
          }
        }
      }
    });
    BOSS_CHARTS.push(ch);
  }

  function renderOnlyMaster4StageGraph126() {
    var selFy = BOSS_STATE.selectedFy;
    var lyFy = shiftFy(selFy, -1);
    var fySpec = getFyTillDateSpec126(selFy);
    var mHdr = BOSS_STATE.mHeader;
    var mSub = BOSS_STATE.mSubItem;
    var mMet = BOSS_STATE.mMetric;
    var showLy = !!BOSS_STATE.mCompareLy;
    var stages = BOSS_STATE.mStages;

    var mTitle = document.getElementById('k126MasterTitleTxt');
    var mBadge = document.getElementById('k126MasterFyBadge');
    var mTip   = document.getElementById('k126MasterTipTxt');
    if (mTitle) mTitle.textContent = showLy
      ? 'ALL MONTHS LY vs CY — SELL IN · SELL OUT · TERTIARY · STOCK'
      : 'ALL MONTHS (CY) — SELL IN · SELL OUT · TERTIARY · STOCK';
    if (mBadge) mBadge.textContent = (showLy ? ('FY ' + selFy + ' vs LY ' + lyFy) : ('FY ' + selFy)) + ' · ' + fySpec.tag;
    if (mTip) mTip.innerHTML = showLy
      ? ('💡 <b>Till Date (' + esc(fySpec.tag) + '):</b> Light Bar = LY (' + esc(lyFy) + ') &amp; Dark Gradient Bar = CY (' + esc(selFy) + ') — Hover any month for full Value + Qty + Growth %.')
      : ('💡 <b>Till Date (' + esc(fySpec.tag) + '):</b> Showing CY (' + esc(selFy) + ') only — Upar <b>Compare LY</b> tab ON karke LY (' + esc(lyFy) + ') se compare kar sakte hain.');

    var host = document.getElementById('k126MasterCanvasHost');
    if (!host) return;

    ['k126Asa_MASTER_VAL', 'k126Asa_MASTER_QTY'].forEach(function(id) {
      var c = document.getElementById(id);
      var ex = (c && window.Chart && window.Chart.getChart) ? window.Chart.getChart(c) : null;
      if (ex) { try { ex.destroy(); } catch (e) {} }
    });

    if (mMet === 'BOTH') {
      host.innerHTML =
        '<div style="display:flex;flex-direction:column;gap:12px;">' +
          '<div><div style="font-size:12px;font-weight:800;color:#0369a1;margin-bottom:4px;">💰 VALUE COMPARISON (₹) — ' + esc(fySpec.tag) + '</div><div class="k126-m-canvas-box-dual"><canvas id="k126Asa_MASTER_VAL"></canvas></div></div>' +
          '<div><div style="font-size:12px;font-weight:800;color:#6d28d9;margin-bottom:4px;">📦 QUANTITY COMPARISON (Pcs) — ' + esc(fySpec.tag) + '</div><div class="k126-m-canvas-box-dual"><canvas id="k126Asa_MASTER_QTY"></canvas></div></div>' +
        '</div>';
      mountMaster4StageChart126('k126Asa_MASTER_VAL', true,  selFy, lyFy, fySpec, mHdr, mSub, stages, showLy);
      mountMaster4StageChart126('k126Asa_MASTER_QTY', false, selFy, lyFy, fySpec, mHdr, mSub, stages, showLy);
    } else if (mMet === 'QTY') {
      host.innerHTML = '<div class="k126-m-canvas-box"><canvas id="k126Asa_MASTER_QTY"></canvas></div>';
      mountMaster4StageChart126('k126Asa_MASTER_QTY', false, selFy, lyFy, fySpec, mHdr, mSub, stages, showLy);
    } else {
      host.innerHTML = '<div class="k126-m-canvas-box"><canvas id="k126Asa_MASTER_VAL"></canvas></div>';
      mountMaster4StageChart126('k126Asa_MASTER_VAL', true, selFy, lyFy, fySpec, mHdr, mSub, stages, showLy);
    }
  }

  function buildPipelineSectionHtml126(code, secCls, title, granTitle, hdrName, subCat, isStock, stockHdr2, dotCol, showLy) {
    var fltTag = (hdrName === 'ALL_WITH_PROMO' ? 'All Items' : hdrName) + (subCat !== 'ALL' ? (' → ' + subCat) : '');
    var cmpTag = showLy ? 'CY vs LY' : 'CY Only';
    var grpHtml = isStock
      ? '<div class="k126-2col">' +
          '<div class="k126-chart-panel is-grp-hd"><div class="k126-panel-head"><span class="k126-panel-title"><span class="k126-hd-dot" style="background:' + dotCol + ';"></span>🧩 ' + esc(hdrName || 'Group 5') + ' — Market Stock Qty (' + cmpTag + ')</span><span class="k126-panel-tag is-hd">HD • Group 5</span></div><div class="k126-canvas-box-grp"><canvas id="k126Asa_' + code + '_G1_QTY"></canvas></div></div>' +
          '<div class="k126-chart-panel is-grp-hd"><div class="k126-panel-head"><span class="k126-panel-title"><span class="k126-hd-dot" style="background:#f59e0b;"></span>🧩 ' + esc(stockHdr2 || 'Group 7') + ' — Market Stock Qty (' + cmpTag + ')</span><span class="k126-panel-tag is-hd">HD • Group 7</span></div><div class="k126-canvas-box-grp"><canvas id="k126Asa_' + code + '_G2_QTY"></canvas></div></div>' +
        '</div>'
      : '<div class="k126-2col">' +
          '<div class="k126-chart-panel is-grp-hd"><div class="k126-panel-head"><span class="k126-panel-title"><span class="k126-hd-dot" style="background:' + dotCol + ';"></span>🧩 ' + esc(hdrName || 'Group 5') + ' Breakdown — Value (₹) ' + cmpTag + '</span><span class="k126-panel-tag is-hd">HD • Value</span></div><div class="k126-canvas-box-grp"><canvas id="k126Asa_' + code + '_GRP_VAL"></canvas></div></div>' +
          '<div class="k126-chart-panel is-grp-hd"><div class="k126-panel-head"><span class="k126-panel-title"><span class="k126-hd-dot" style="background:' + dotCol + ';"></span>🧩 ' + esc(hdrName || 'Group 5') + ' Breakdown — Qty (Pcs) ' + cmpTag + '</span><span class="k126-panel-tag is-hd">HD • Qty</span></div><div class="k126-canvas-box-grp"><canvas id="k126Asa_' + code + '_GRP_QTY"></canvas></div></div>' +
        '</div>';

    return '<div class="k126-sec-card ' + secCls + ' k126-anim-in">' +
      '<div class="k126-sec-head">' +
        '<div class="k126-sec-title"><span>' + esc(title) + '</span><span class="k126-sec-pill">' + esc(fltTag) + '</span></div>' +
        '<div class="k126-sec-meta"><span>' + esc(granTitle) + '</span></div>' +
      '</div>' +
      '<div class="k126-2col">' +
        '<div class="k126-chart-panel"><div class="k126-panel-head"><span class="k126-panel-title"><span class="k126-hd-dot" style="background:' + dotCol + ';"></span>💰 Value (' + cmpTag + ')</span><span class="k126-panel-tag">HD • Value ₹</span></div><div class="k126-canvas-box"><canvas id="k126Asa_' + code + '_TREND_VAL"></canvas></div></div>' +
        '<div class="k126-chart-panel"><div class="k126-panel-head"><span class="k126-panel-title"><span class="k126-hd-dot" style="background:' + dotCol + ';"></span>📦 Quantity (' + cmpTag + ')</span><span class="k126-panel-tag is-qty">HD • Qty Pcs</span></div><div class="k126-canvas-box"><canvas id="k126Asa_' + code + '_TREND_QTY"></canvas></div></div>' +
      '</div>' +
      grpHtml +
    '</div>';
  }

  function showEmptyCanvasMsg(canvasId, msg) {
    var cv = document.getElementById(canvasId);
    if (cv && cv.parentElement) cv.parentElement.innerHTML = '<div class="k126-empty-msg">' + esc(msg) + '</div>';
  }

  function mountPipelineCharts126(code, ds, isStock, selFy, lyFy, fySpec, allFysAsc, isFyMode, hdr1, subCat, cStart, cEnd, stockHdr2, showLy) {
    var labels = [], cyV = [], lyV = [], cyQ = [], lyQ = [];

    if (isFyMode) {
      for (var fi = 0; fi < allFysAsc.length; fi++) {
        var fy = allFysAsc[fi];
        var t = getFyTotalsTillDate126(ds, fy, hdr1, subCat, isStock, fySpec.isRunningFy ? fySpec.maxIdx : 11, fySpec.isRunningFy ? fySpec.cutDay : 31);
        if (t.hasData && (t.qty !== 0 || t.net !== 0)) {
          labels.push('FY ' + fy);
          cyV.push(t.net); cyQ.push(t.qty);
        }
      }
      if (labels.length === 0) {
        showEmptyCanvasMsg('k126Asa_' + code + '_TREND_VAL', 'No FY Value data available');
        showEmptyCanvasMsg('k126Asa_' + code + '_TREND_QTY', 'No FY Qty data available');
      } else {
        createHdBarChart126('k126Asa_' + code + '_TREND_VAL', labels, cyV, null, 'FY Value (₹)', '', true, cStart, cEnd, false);
        createHdBarChart126('k126Asa_' + code + '_TREND_QTY', labels, cyQ, null, 'FY Qty (Pcs)', '', false, cStart, cEnd, false);
      }
    } else {
      var fyMs = fyMonthsList(selFy), lyMs = fyMonthsList(lyFy);
      var maxIdx = fySpec.maxIdx;
      for (var i = 0; i <= maxIdx && i < fyMs.length; i++) {
        var isCurRun = (fySpec.isRunningFy && i === maxIdx);
        var cutD = isCurRun ? fySpec.cutDay : 31;
        var cm = isCurRun ? getPeriodMetricsTillDay126(fyMs[i], ds[fyMs[i]], cutD, hdr1, subCat, isStock) : getPeriodMetrics126(ds[fyMs[i]], hdr1, subCat);
        var lm = isCurRun ? getPeriodMetricsTillDay126(lyMs[i], ds[lyMs[i]], cutD, hdr1, subCat, isStock) : getPeriodMetrics126(ds[lyMs[i]], hdr1, subCat);
        if (cm.hasData || (showLy && lm.hasData)) {
          labels.push(isCurRun ? (FY_MON_ORDER[i] + ' (' + cutD + 'd)') : FY_MON_ORDER[i]);
          cyV.push(cm.net); lyV.push(lm.net);
          cyQ.push(cm.qty); lyQ.push(lm.qty);
        }
      }
      if (labels.length === 0) {
        showEmptyCanvasMsg('k126Asa_' + code + '_TREND_VAL', 'No Monthly Value data for FY ' + selFy);
        showEmptyCanvasMsg('k126Asa_' + code + '_TREND_QTY', 'No Monthly Qty data for FY ' + selFy);
      } else {
        createHdBarChart126('k126Asa_' + code + '_TREND_VAL', labels, cyV, showLy ? lyV : null, 'CY ' + selFy + ' (₹)', 'LY ' + lyFy + ' (₹)', true, cStart, cEnd, false);
        createHdBarChart126('k126Asa_' + code + '_TREND_QTY', labels, cyQ, showLy ? lyQ : null, 'CY ' + selFy + ' (Pcs)', 'LY ' + lyFy + ' (Pcs)', false, cStart, cEnd, false);
      }
    }

    var cyKeys = fyMonthsList(selFy).slice(0, fySpec.maxIdx + 1);
    var lyKeys = fyMonthsList(lyFy).slice(0, fySpec.maxIdx + 1);
    var cutDForCat = fySpec.isRunningFy ? fySpec.cutDay : 31;

    function mountHdGroupChart(canvasId, grpHdr, isValChart) {
      if (!grpHdr || grpHdr === 'ALL_WITH_PROMO') {
        showEmptyCanvasMsg(canvasId, 'Select Group 5 or any Header above to view HD Group breakdown');
        return;
      }
      var cyM = getCategoryBreakdown126(ds, cyKeys, grpHdr, isStock, cutDForCat);
      var lyM = showLy ? getCategoryBreakdown126(ds, lyKeys, grpHdr, isStock, cutDForCat) : {};
      var ks = Array.from(new Set([].concat(Object.keys(cyM), Object.keys(lyM))));
      var allItems = ks.map(function(k) {
        var c = cyM[k] || { name: '', qty: 0, net: 0 }, l = lyM[k] || { name: '', qty: 0, net: 0 };
        return { name: c.name || l.name || k, cyV: c.net, lyV: l.net, cyQ: c.qty, lyQ: l.qty };
      }).filter(function(x) {
        return (isValChart ? (x.cyV || (showLy && x.lyV)) : (x.cyQ || (showLy && x.lyQ))) && (subCat === 'ALL' || normUp(x.name) === normUp(subCat) || isStock);
      });

      var totalCyAll = allItems.reduce(function(acc, x) { return acc + (isValChart ? x.cyV : x.cyQ); }, 0) || 1;
      var topItems = allItems.sort(function(a, b) {
        return isValChart ? ((b.cyV - a.cyV) || (b.lyV - a.lyV)) : ((b.cyQ - a.cyQ) || (b.lyQ - a.lyQ));
      }).slice(0, 8);

      if (topItems.length === 0) {
        showEmptyCanvasMsg(canvasId, 'No ' + grpHdr + ' data available');
        return;
      }
      createHdBarChart126(
        canvasId,
        topItems.map(function(x) {
          var v = isValChart ? x.cyV : x.cyQ;
          var sh = totalCyAll > 0 ? Math.round((v / totalCyAll) * 100) : 0;
          var nm = x.name.length > 15 ? (x.name.slice(0, 15) + '…') : x.name;
          return nm + ' (' + sh + '%)';
        }),
        topItems.map(function(x) { return isValChart ? x.cyV : x.cyQ; }),
        showLy ? topItems.map(function(x) { return isValChart ? x.lyV : x.lyQ; }) : null,
        'CY ' + selFy,
        'LY ' + lyFy,
        isValChart,
        cStart,
        cEnd,
        true
      );
    }

    if (isStock) {
      mountHdGroupChart('k126Asa_' + code + '_G1_QTY', hdr1, false);
      mountHdGroupChart('k126Asa_' + code + '_G2_QTY', stockHdr2, false);
    } else {
      mountHdGroupChart('k126Asa_' + code + '_GRP_VAL', hdr1, true);
      mountHdGroupChart('k126Asa_' + code + '_GRP_QTY', hdr1, false);
    }
  }

  function renderAnnualSummaryDashboard126(anchorEl, availFys) {
    destroyBossCharts126();
    hookChartPluginForBossHd126();

    var root = document.getElementById('kritoAsaRootV16126');
    if (!root) {
      root = document.createElement('div');
      root.id = 'kritoAsaRootV16126';
      anchorEl.insertAdjacentElement('afterend', root);
    }

    var selFy = BOSS_STATE.selectedFy;
    var lyFy = shiftFy(selFy, -1);
    var fySpec = getFyTillDateSpec126(selFy);
    var isFyMode = (BOSS_STATE.granularity === 'FY');
    var showSecLy = !!BOSS_STATE.compareLyOn;

    var dsSI = getDatasetForType('SELL_IN');
    var dsSO = getDatasetForType('SELL_OUT');
    var dsTR = getDatasetForType('TERTIARY');
    var dsST = getDatasetForType('STOCK');

    var allHdrInfo = getAvailableHeadersForTypes(['TERTIARY', 'SELL_OUT', 'SELL_IN', 'STOCK']);
    var salesHdrInfo = getAvailableHeadersForTypes(['TERTIARY', 'SELL_OUT', 'SELL_IN']);
    var stockHdrInfo = getAvailableHeadersForTypes(['STOCK']);

    if (!BOSS_STATE.salesHeader || (BOSS_STATE.salesHeader !== 'ALL_WITH_PROMO' && salesHdrInfo.all.indexOf(BOSS_STATE.salesHeader) === -1)) {
      BOSS_STATE.salesHeader = salesHdrInfo.g5 || 'ALL_WITH_PROMO';
    }
    if (!BOSS_STATE.stockGroup2Header || stockHdrInfo.all.indexOf(BOSS_STATE.stockGroup2Header) === -1) {
      BOSS_STATE.stockGroup2Header = stockHdrInfo.g7 || stockHdrInfo.all.find(function(h) { return h !== salesHdrInfo.g5; }) || salesHdrInfo.g5 || '';
    }
    if (!BOSS_STATE.mHeader || (BOSS_STATE.mHeader !== 'ALL_WITH_PROMO' && allHdrInfo.all.indexOf(BOSS_STATE.mHeader) === -1)) {
      BOSS_STATE.mHeader = allHdrInfo.g5 || 'ALL_WITH_PROMO';
    }

    var salesHdr = BOSS_STATE.salesHeader;
    var stockHdr1 = (salesHdr !== 'ALL_WITH_PROMO' && stockHdrInfo.all.indexOf(salesHdr) !== -1) ? salesHdr : (stockHdrInfo.g5 || salesHdr);
    var stockHdr2 = BOSS_STATE.stockGroup2Header;

    var fyMs = fyMonthsList(selFy).slice(0, fySpec.maxIdx + 1);
    var lyMs = fyMonthsList(lyFy).slice(0, fySpec.maxIdx + 1);
    var cutD = fySpec.isRunningFy ? fySpec.cutDay : 31;

    var masterSubItems = getSubItemsAcrossAll4Pipelines126(BOSS_STATE.mHeader, fyMs, lyMs);
    if (BOSS_STATE.mSubItem !== 'ALL' && masterSubItems.indexOf(BOSS_STATE.mSubItem) === -1) BOSS_STATE.mSubItem = 'ALL';

    var mHdrOptsHtml = allHdrInfo.all.map(function(h) {
      return '<option value="' + esc(h) + '"' + (BOSS_STATE.mHeader === h ? ' selected' : '') + '>📌 Group: ' + esc(h) + ' (W/o Promo)</option>';
    }).join('') + '<option value="ALL_WITH_PROMO"' + (BOSS_STATE.mHeader === 'ALL_WITH_PROMO' ? ' selected' : '') + '>🌐 All Items (With Promo)</option>';

    var mSubOptsHtml = (BOSS_STATE.mHeader === 'ALL_WITH_PROMO')
      ? '<option value="ALL">All Items (Select a Group left to filter items)</option>'
      : ('<option value="ALL"' + (BOSS_STATE.mSubItem === 'ALL' ? ' selected' : '') + '>📋 All ' + esc(BOSS_STATE.mHeader.replace(/^Master_/i, '')) + ' (' + masterSubItems.length + ')</option>' +
         masterSubItems.map(function(it) {
           return '<option value="' + esc(it) + '"' + (BOSS_STATE.mSubItem === it ? ' selected' : '') + '>🏷️ ' + esc(it) + '</option>';
         }).join(''));

    var subCatMap = getCategoryBreakdown126(dsTR, fyMs, salesHdr, false, cutD);
    if (Object.keys(subCatMap).length === 0) subCatMap = getCategoryBreakdown126(dsSO, fyMs, salesHdr, false, cutD);
    var subCats = Object.values(subCatMap).sort(function(a, b) { return b.net - a.net; }).map(function(x) { return x.name; });
    if (BOSS_STATE.subCategory !== 'ALL' && subCats.indexOf(BOSS_STATE.subCategory) === -1) BOSS_STATE.subCategory = 'ALL';
    var subCat = BOSS_STATE.subCategory;

    var kSI_cy = getFyTotalsTillDate126(dsSI, selFy, salesHdr, subCat, false, fySpec.maxIdx, cutD);
    var kSI_ly = getFyTotalsTillDate126(dsSI, lyFy,  salesHdr, subCat, false, fySpec.maxIdx, cutD);
    var kSO_cy = getFyTotalsTillDate126(dsSO, selFy, salesHdr, subCat, false, fySpec.maxIdx, cutD);
    var kSO_ly = getFyTotalsTillDate126(dsSO, lyFy,  salesHdr, subCat, false, fySpec.maxIdx, cutD);
    var kTR_cy = getFyTotalsTillDate126(dsTR, selFy, salesHdr, subCat, false, fySpec.maxIdx, cutD);
    var kTR_ly = getFyTotalsTillDate126(dsTR, lyFy,  salesHdr, subCat, false, fySpec.maxIdx, cutD);
    var kST_cy = getFyTotalsTillDate126(dsST, selFy, stockHdr1, subCat, true, fySpec.maxIdx, cutD);
    var kST_ly = getFyTotalsTillDate126(dsST, lyFy,  stockHdr1, subCat, true, fySpec.maxIdx, cutD);

    var sellThruQ = kSO_cy.qty > 0 ? ((kTR_cy.qty / kSO_cy.qty) * 100).toFixed(1) + '%' : '-';
    var sellThruV = kSO_cy.net > 0 ? ((kTR_cy.net / kSO_cy.net) * 100).toFixed(1) + '%' : '-';
    var avgMthTrQ = kTR_cy.activeMonths > 0 ? (kTR_cy.qty / kTR_cy.activeMonths) : 0;
    var coverMths = (avgMthTrQ > 0 && kST_cy.qty > 0) ? (kST_cy.qty / avgMthTrQ).toFixed(1) : '-';

    var hdrOptsHtml = salesHdrInfo.all.map(function(h) {
      return '<option value="' + esc(h) + '"' + (salesHdr === h ? ' selected' : '') + '>📌 ' + esc(h) + ' (W/o Promo)</option>';
    }).join('') + '<option value="ALL_WITH_PROMO"' + (salesHdr === 'ALL_WITH_PROMO' ? ' selected' : '') + '>🌐 All Items (With Promo)</option>';

    var subCatOptsHtml = '<option value="ALL"' + (subCat === 'ALL' ? ' selected' : '') + '>All Categories (' + subCats.length + ')</option>' +
      subCats.map(function(c) { return '<option value="' + esc(c) + '"' + (subCat === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('');

    var stk2OptsHtml = stockHdrInfo.all.map(function(h) {
      return '<option value="' + esc(h) + '"' + (stockHdr2 === h ? ' selected' : '') + '>📦 Stock 2nd Group: ' + esc(h) + '</option>';
    }).join('') || '<option value="">No 2nd Stock Header</option>';

    var brName = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    var granTitle = isFyMode
      ? ('FY-Wise Comparison (' + fySpec.tag + ')')
      : (showSecLy ? ('FY ' + selFy + ' vs LY ' + lyFy + ' (' + fySpec.tag + ')') : ('FY ' + selFy + ' (' + fySpec.tag + ')'));

    var planHdr = (salesHdr !== 'ALL_WITH_PROMO') ? salesHdr : (salesHdrInfo.g5 || '');
    var planSI = getCategoryBreakdown126(dsSI, fyMs, planHdr, false, cutD);
    var planSO = getCategoryBreakdown126(dsSO, fyMs, planHdr, false, cutD);
    var planTR = getCategoryBreakdown126(dsTR, fyMs, planHdr, false, cutD);
    var planST = getCategoryBreakdown126(dsST, fyMs, planHdr, true, cutD);
    var planTR_ly = getCategoryBreakdown126(dsTR, lyMs, planHdr, false, cutD);

    var catKeysSet = new Set([].concat(Object.keys(planSI), Object.keys(planSO), Object.keys(planTR), Object.keys(planST)));
    var planRows = Array.from(catKeysSet).map(function(k) {
      var si = planSI[k] || { name: '', qty: 0, net: 0 };
      var so = planSO[k] || { name: '', qty: 0, net: 0 };
      var tr = planTR[k] || { name: '', qty: 0, net: 0 };
      var st = planST[k] || { name: '', qty: 0, net: 0 };
      var trL = planTR_ly[k] || { qty: 0, net: 0 };
      return { name: tr.name || so.name || si.name || st.name || k, si: si, so: so, tr: tr, trL: trL, st: st };
    }).filter(function(r) {
      return (r.si.qty || r.so.qty || r.tr.qty || r.st.qty) && (subCat === 'ALL' || normUp(r.name) === normUp(subCat));
    }).sort(function(a, b) { return (b.tr.net - a.tr.net) || (b.so.net - a.so.net) || (b.st.qty - a.st.qty); });

    var pTot = { siQ:0, siV:0, soQ:0, soV:0, trQ:0, trV:0, trLQ:0, trLV:0, stQ:0, stV:0 };
    var planTbodyHtml = planRows.map(function(r) {
      pTot.siQ += r.si.qty; pTot.siV += r.si.net; pTot.soQ += r.so.qty; pTot.soV += r.so.net;
      pTot.trQ += r.tr.qty; pTot.trV += r.tr.net; pTot.trLQ += r.trL.qty; pTot.trLV += r.trL.net;
      pTot.stQ += r.st.qty; pTot.stV += r.st.net;
      var stPct = r.so.qty > 0 ? ((r.tr.qty / r.so.qty) * 100).toFixed(1) + '%' : '-';
      var avgQ = kTR_cy.activeMonths > 0 ? (r.tr.qty / kTR_cy.activeMonths) : 0;
      var cov = (avgQ > 0 && r.st.qty > 0) ? (r.st.qty / avgQ) : -1;
      var covHtml = cov < 0 ? '-' : ('<span class="' + (cov > 4 ? 'k126-cov-hi' : (cov < 1.5 ? 'k126-cov-lo' : 'k126-cov-ok')) + '">' + cov.toFixed(1) + ' M</span>');
      return '<tr>' +
        '<td>' + esc(r.name) + '</td>' +
        '<td><b>' + fmtShortI(r.si.net) + '</b><span class="k126-sub-mini">' + fmtQ(r.si.qty) + ' Pcs</span></td>' +
        '<td><b>' + fmtShortI(r.so.net) + '</b><span class="k126-sub-mini">' + fmtQ(r.so.qty) + ' Pcs</span></td>' +
        '<td style="color:#047857;"><b>' + fmtShortI(r.tr.net) + '</b><span class="k126-sub-mini">' + fmtQ(r.tr.qty) + ' Pcs</span></td>' +
        '<td>' + growthBadgeHtml(r.tr.net, r.trL.net) + '</td>' +
        '<td style="color:#b45309;"><b>' + fmtShortI(r.st.net) + '</b><span class="k126-sub-mini">' + fmtQ(r.st.qty) + ' Pcs</span></td>' +
        '<td><b>' + stPct + '</b></td>' +
        '<td>' + covHtml + '</td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:14px;">No category data available for this selection.</td></tr>';

    var totStPct = pTot.soQ > 0 ? ((pTot.trQ / pTot.soQ) * 100).toFixed(1) + '%' : '-';
    var totAvgQ = kTR_cy.activeMonths > 0 ? (pTot.trQ / kTR_cy.activeMonths) : 0;
    var totCov = (totAvgQ > 0 && pTot.stQ > 0) ? (pTot.stQ / totAvgQ).toFixed(1) + ' M' : '-';
    var planTotHtml = planRows.length > 0 ? (
      '<tr class="k126-tot">' +
        '<td>TOTAL (' + planRows.length + ' Categories)</td>' +
        '<td>' + fmtShortI(pTot.siV) + '<span class="k126-sub-mini">' + fmtQ(pTot.siQ) + ' Pcs</span></td>' +
        '<td>' + fmtShortI(pTot.soV) + '<span class="k126-sub-mini">' + fmtQ(pTot.soQ) + ' Pcs</span></td>' +
        '<td>' + fmtShortI(pTot.trV) + '<span class="k126-sub-mini">' + fmtQ(pTot.trQ) + ' Pcs</span></td>' +
        '<td>' + growthBadgeHtml(pTot.trV, pTot.trLV) + '</td>' +
        '<td>' + fmtShortI(pTot.stV) + '<span class="k126-sub-mini">' + fmtQ(pTot.stQ) + ' Pcs</span></td>' +
        '<td>' + totStPct + '</td>' +
        '<td>' + totCov + '</td>' +
      '</tr>'
    ) : '';

    var stg = BOSS_STATE.mStages;

    root.innerHTML =
      '<div class="k126-flt-card k126-anim-in">' +
        '<div class="k126-flt-row">' +
          '<div style="font-size:15px;font-weight:900;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<span>🏆 ANNUAL SUMMARY ANALYSIS — ' + esc(brName) + '</span>' +
            '<span style="font-size:11px;background:#10b981;color:#fff;padding:2px 9px;border-radius:99px;">' + esc(granTitle) + '</span>' +
          '</div>' +
          '<div class="k126-flt-grp">' +
            '<select id="k126SalesHdrSel" class="k126-flt-sel" title="Filter Group 5 / Other Group for Sections 1–4">' + hdrOptsHtml + '</select>' +
            '<select id="k126SubCatSel" class="k126-flt-sel" title="Drilldown Category for Sections 1–4">' + subCatOptsHtml + '</select>' +
            '<select id="k126StockHdr2Sel" class="k126-flt-sel is-stk" title="Secondary Group for Stock (Default: Group 7)">' + stk2OptsHtml + '</select>' +
          '</div>' +
        '</div>' +
        '<div class="k126-pipe-grid">' +
          '<div class="k126-kpi is-si">' +
            '<div class="k126-kpi-top"><span class="k126-kpi-title">📥 1. SELL IN</span><span class="k126-kpi-role">Purchase Kiya</span></div>' +
            '<div class="k126-kpi-nums">' +
              '<div class="k126-kpi-col"><span class="k126-kpi-sublbl">Value (₹)</span><span class="k126-kpi-big" style="color:#c4b5fd;">' + fmtShortI(kSI_cy.net) + '</span><span class="k126-kpi-ly">LY: ' + fmtShortI(kSI_ly.net) + ' ' + growthBadgeHtml(kSI_cy.net, kSI_ly.net) + '</span></div>' +
              '<div class="k126-kpi-col"><span class="k126-kpi-sublbl">Qty (Pcs)</span><span class="k126-kpi-big" style="color:#fff;">' + fmtQ(kSI_cy.qty) + '</span><span class="k126-kpi-ly">LY: ' + fmtQ(kSI_ly.qty) + ' ' + growthBadgeHtml(kSI_cy.qty, kSI_ly.qty) + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="k126-kpi is-so">' +
            '<div class="k126-kpi-top"><span class="k126-kpi-title">📤 2. SELL OUT</span><span class="k126-kpi-role">Retailers Billed</span></div>' +
            '<div class="k126-kpi-nums">' +
              '<div class="k126-kpi-col"><span class="k126-kpi-sublbl">Value (₹)</span><span class="k126-kpi-big" style="color:#38bdf8;">' + fmtShortI(kSO_cy.net) + '</span><span class="k126-kpi-ly">LY: ' + fmtShortI(kSO_ly.net) + ' ' + growthBadgeHtml(kSO_cy.net, kSO_ly.net) + '</span></div>' +
              '<div class="k126-kpi-col"><span class="k126-kpi-sublbl">Qty (Pcs)</span><span class="k126-kpi-big" style="color:#fff;">' + fmtQ(kSO_cy.qty) + '</span><span class="k126-kpi-ly">LY: ' + fmtQ(kSO_ly.qty) + ' ' + growthBadgeHtml(kSO_cy.qty, kSO_ly.qty) + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="k126-kpi is-tr">' +
            '<div class="k126-kpi-top"><span class="k126-kpi-title">🔥 3. TERTIARY</span><span class="k126-kpi-role">Customer Sale</span></div>' +
            '<div class="k126-kpi-nums">' +
              '<div class="k126-kpi-col"><span class="k126-kpi-sublbl">Value (₹)</span><span class="k126-kpi-big" style="color:#34d399;">' + fmtShortI(kTR_cy.net) + '</span><span class="k126-kpi-ly">LY: ' + fmtShortI(kTR_ly.net) + ' ' + growthBadgeHtml(kTR_cy.net, kTR_ly.net) + '</span></div>' +
              '<div class="k126-kpi-col"><span class="k126-kpi-sublbl">Qty (Pcs)</span><span class="k126-kpi-big" style="color:#fff;">' + fmtQ(kTR_cy.qty) + '</span><span class="k126-kpi-ly">LY: ' + fmtQ(kTR_ly.qty) + ' ' + growthBadgeHtml(kTR_cy.qty, kTR_ly.qty) + '</span></div>' +
            '</div>' +
            '<div class="k126-kpi-foot">⚡ Sell-Thru (Tert/Sell Out): Qty ' + sellThruQ + ' | Val ' + sellThruV + '</div>' +
          '</div>' +
          '<div class="k126-kpi is-st">' +
            '<div class="k126-kpi-top"><span class="k126-kpi-title">📦 4. MARKET STOCK</span><span class="k126-kpi-role">Bacha Hua Stock</span></div>' +
            '<div class="k126-kpi-nums">' +
              '<div class="k126-kpi-col"><span class="k126-kpi-sublbl">Closing Val (' + esc(kST_cy.monthUsed || selFy) + ')</span><span class="k126-kpi-big" style="color:#fbbf24;">' + fmtShortI(kST_cy.net) + '</span><span class="k126-kpi-ly">LY: ' + fmtShortI(kST_ly.net) + ' ' + growthBadgeHtml(kST_cy.net, kST_ly.net) + '</span></div>' +
              '<div class="k126-kpi-col"><span class="k126-kpi-sublbl">Closing Qty</span><span class="k126-kpi-big" style="color:#fff;">' + fmtQ(kST_cy.qty) + '</span><span class="k126-kpi-ly">LY: ' + fmtQ(kST_ly.qty) + ' ' + growthBadgeHtml(kST_cy.qty, kST_ly.qty) + '</span></div>' +
            '</div>' +
            '<div class="k126-kpi-foot">🧭 Stock Cover: <b>' + coverMths + (coverMths !== '-' ? ' Months' : '') + '</b> (at avg monthly Tertiary)</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="k126-master-card k126-anim-in">' +
        '<div class="k126-master-head">' +
          '<div class="k126-master-title">' +
            '<span class="k126-master-badge">⭐ MASTER GRAPH #1</span>' +
            '<span id="k126MasterTitleTxt">ALL MONTHS (CY) — SELL IN · SELL OUT · TERTIARY · STOCK</span>' +
            '<span id="k126MasterFyBadge" class="k126-sec-pill">FY ' + esc(selFy) + ' · ' + esc(fySpec.tag) + '</span>' +
          '</div>' +
          '<div style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" id="k126MasterLyBtn" class="k126-ly-toggle-btn' + (BOSS_STATE.mCompareLy ? ' is-on' : '') + '">' + (BOSS_STATE.mCompareLy ? '☑️ Compare LY: ON' : '⬜ Compare LY') + '</button>' +
            '<div class="k126-gran-wrap">' +
              '<button type="button" class="k126-gran-btn' + (BOSS_STATE.mMetric === 'VAL' ? ' is-active' : '') + '" data-k126-mmet="VAL">💰 Value (₹)</button>' +
              '<button type="button" class="k126-gran-btn' + (BOSS_STATE.mMetric === 'QTY' ? ' is-active' : '') + '" data-k126-mmet="QTY">📦 Qty (Pcs)</button>' +
              '<button type="button" class="k126-gran-btn' + (BOSS_STATE.mMetric === 'BOTH' ? ' is-active' : '') + '" data-k126-mmet="BOTH">🔀 Both</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="k126-master-bar">' +
          '<div class="k126-master-flts">' +
            '<span style="font-size:11.5px;font-weight:900;color:#312e81;">🎯 Filter (Only This Graph):</span>' +
            '<select id="k126MasterHdrSel" class="k126-m-sel" title="Select Group ONLY for this Master Graph">' + mHdrOptsHtml + '</select>' +
            '<select id="k126MasterSubSel" class="k126-m-sel is-sub" title="Select Item inside selected Group">' + mSubOptsHtml + '</select>' +
          '</div>' +
          '<div class="k126-m-toggles">' +
            '<button type="button" class="k126-st-chk' + (stg.SI ? ' on-si' : '') + '" data-k126-mstg="SI">' + (stg.SI ? '☑' : '☐') + ' Sell In</button>' +
            '<button type="button" class="k126-st-chk' + (stg.SO ? ' on-so' : '') + '" data-k126-mstg="SO">' + (stg.SO ? '☑' : '☐') + ' Sell Out</button>' +
            '<button type="button" class="k126-st-chk' + (stg.TR ? ' on-tr' : '') + '" data-k126-mstg="TR">' + (stg.TR ? '☑' : '☐') + ' Tertiary</button>' +
            '<button type="button" class="k126-st-chk' + (stg.ST ? ' on-st' : '') + '" data-k126-mstg="ST">' + (stg.ST ? '☑' : '☐') + ' Stock</button>' +
          '</div>' +
        '</div>' +
        '<div id="k126MasterCanvasHost"></div>' +
        '<div class="k126-m-legend-note">' +
          '<span id="k126MasterTipTxt"></span>' +
          '<span style="color:#4f46e5;">Active: <b id="k126MasterActLbl">' + esc(BOSS_STATE.mHeader === 'ALL_WITH_PROMO' ? 'All Items' : BOSS_STATE.mHeader) + (BOSS_STATE.mSubItem !== 'ALL' ? (' → ' + BOSS_STATE.mSubItem) : '') + '</b></span>' +
        '</div>' +
      '</div>' +

      buildPipelineSectionHtml126('SI', 'sec-si', '📥 1. SELL IN (Humne Jo Purchase Kiya)', granTitle, salesHdr, subCat, false, '', '#7c3aed', showSecLy) +
      buildPipelineSectionHtml126('SO', 'sec-so', '📤 2. SELL OUT (Retailers Ko Billed Kiya)', granTitle, salesHdr, subCat, false, '', '#0284c7', showSecLy) +
      buildPipelineSectionHtml126('TR', 'sec-tr', '🔥 3. TERTIARY (Retailer Ne Customer Ko Billed Kiya)', granTitle, salesHdr, subCat, false, '', '#059669', showSecLy) +
      buildPipelineSectionHtml126('ST', 'sec-st', '📦 4. MARKET STOCK (Market Mein Bacha Hua Stock)', granTitle, stockHdr1, subCat, true, stockHdr2, '#d97706', showSecLy) +

      '<div class="k126-sec-card k126-anim-in" style="border-top:4px solid #0f172a;">' +
        '<div class="k126-sec-head">' +
          '<div class="k126-sec-title"><span>🎯 NEXT SEASON PURCHASE PLANNING MATRIX (' + esc(planHdr || 'Category') + ')</span><span class="k126-sec-pill">FY ' + esc(selFy) + ' · ' + esc(fySpec.tag) + '</span></div>' +
          '<div class="k126-sec-meta"><span>🟢 1.5–4M = Healthy Cover</span><span>🟡 &lt;1.5M = Re-Order Needed</span><span>🔴 &gt;4M = High Stock</span></div>' +
        '</div>' +
        '<div style="overflow-x:auto;">' +
          '<table class="k126-plan-tbl">' +
            '<thead><tr><th>Category (' + esc(planHdr || 'Group 5') + ')</th><th>📥 Sell In</th><th>📤 Sell Out</th><th>🔥 Tertiary (CY)</th><th>Tert vs LY</th><th>📦 Market Stock</th><th>Sell-Thru %</th><th>Stock Cover</th></tr></thead>' +
            '<tbody>' + planTbodyHtml + planTotHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    renderOnlyMaster4StageGraph126();

    var sortedFysAsc = availFys.slice().sort(function(a, b) { return fyStart(a) - fyStart(b); });
    mountPipelineCharts126('SI', dsSI, false, selFy, lyFy, fySpec, sortedFysAsc, isFyMode, salesHdr, subCat, '#6d28d9', '#a855f7', '', showSecLy);
    mountPipelineCharts126('SO', dsSO, false, selFy, lyFy, fySpec, sortedFysAsc, isFyMode, salesHdr, subCat, '#0369a1', '#38bdf8', '', showSecLy);
    mountPipelineCharts126('TR', dsTR, false, selFy, lyFy, fySpec, sortedFysAsc, isFyMode, salesHdr, subCat, '#047857', '#34d399', '', showSecLy);
    mountPipelineCharts126('ST', dsST, true,  selFy, lyFy, fySpec, sortedFysAsc, isFyMode, stockHdr1, subCat, '#b45309', '#fbbf24', stockHdr2, showSecLy);
  }

  function findGraphBannerCard126() {
    var cards = document.querySelectorAll('#app .section-card');
    for (var i = 0; i < cards.length; i++) {
      if ((cards[i].textContent || '').indexOf('Visual Analytics Dashboard') !== -1) return cards[i];
    }
    return null;
  }

  function getStandardGraphSiblings126(bannerCard) {
    var out = [];
    if (!bannerCard || !bannerCard.parentElement) return out;
    var cur = bannerCard.nextElementSibling;
    while (cur) {
      if (cur.id !== 'kritoBossFyBarV16126' && cur.id !== 'kritoAsaRootV16126' &&
          cur.id !== 'kritoBossFyBarV16125' && cur.id !== 'kritoAsaRootV16125' &&
          cur.id !== 'kritoBossFyBarV16124' && cur.id !== 'kritoAsaRootV16124') {
        out.push(cur);
      }
      cur = cur.nextElementSibling;
    }
    return out;
  }

  function upgradeStandardChartsToHdAndFy126(selFy) {
    if (!selFy || typeof window.Chart === 'undefined') return;
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var ds = getDatasetForType(dt);
    var lyFy = shiftFy(selFy, -1);
    var fySpec = getFyTillDateSpec126(selFy);
    var fyMs = fyMonthsList(selFy), lyMs = fyMonthsList(lyFy);

    var hdrSel = document.getElementById('kritoVgHdrSelV1650');
    var activeHdr = (hdrSel && hdrSel.value) ? hdrSel.value : (getAvailableHeadersForTypes([dt]).g5 || 'ALL_WITH_PROMO');
    var isQty = (typeof GRAPH_METRIC !== 'undefined' && GRAPH_METRIC === 'QTY');
    var showLy = !!BOSS_STATE.compareLyOn;

    var keepLabels = [], cyArr = [], lyArr = [], discArr = [], netArr = [];
    for (var i = 0; i <= fySpec.maxIdx && i < fyMs.length; i++) {
      var isCurRun = (fySpec.isRunningFy && i === fySpec.maxIdx);
      var cutD = isCurRun ? fySpec.cutDay : 31;
      var cm = isCurRun ? getPeriodMetricsTillDay126(fyMs[i], ds[fyMs[i]], cutD, activeHdr, 'ALL', false) : getPeriodMetrics126(ds[fyMs[i]], activeHdr, 'ALL');
      var lm = isCurRun ? getPeriodMetricsTillDay126(lyMs[i], ds[lyMs[i]], cutD, activeHdr, 'ALL', false) : getPeriodMetrics126(ds[lyMs[i]], activeHdr, 'ALL');
      if (cm.hasData || (showLy && lm.hasData)) {
        keepLabels.push(fyMs[i]);
        cyArr.push(isQty ? cm.qty : cm.net);
        lyArr.push(isQty ? lm.qty : lm.net);
        var gt = ds[fyMs[i]] && ds[fyMs[i]].grandTotal;
        discArr.push(gt ? (Number(gt.discPct) || 0) : 0);
        netArr.push(cm.net);
      }
    }

    var hdDpr = getHdDpr126();
    ['chartMonthComparison', 'chartManagerBar', 'chartCategoryDoughnut', 'chartTopStores', 'chartDiscountTrend'].forEach(function(id) {
      var ch = window.Chart.getChart ? window.Chart.getChart(id) : null;
      if (!ch) return;
      ch.options.devicePixelRatio = hdDpr;
      ch.options.animation = { duration: 850, easing: 'easeOutQuart' };

      if (id === 'chartMonthComparison' && keepLabels.length > 0 && ch.data && ch.data.datasets) {
        ch.data.labels = keepLabels;
        if (ch.data.datasets[0]) {
          ch.data.datasets[0].data = cyArr;
          ch.data.datasets[0].backgroundColor = makeBarGradient('#4f46e5', '#818cf8', false);
          ch.data.datasets[0].borderRadius = 6;
        }
        if (ch.data.datasets[1]) {
          ch.data.datasets[1].data = lyArr;
          ch.data.datasets[1].hidden = !showLy;
          ch.data.datasets[1].backgroundColor = makeBarGradient('#059669', '#34d399', false);
          ch.data.datasets[1].borderRadius = 6;
        }
        var card1 = ch.canvas && ch.canvas.closest('.chart-card');
        var sub1 = card1 ? card1.querySelector('.chart-card-head span') : null;
        if (sub1) sub1.textContent = (showLy ? ('FY ' + selFy + ' vs LY FY ' + lyFy) : ('FY ' + selFy + ' (CY Only)')) + ' · ' + fySpec.tag + ' (HD Animated)';
      } else if (id === 'chartDiscountTrend' && keepLabels.length > 0 && ch.data && ch.data.datasets) {
        ch.data.labels = keepLabels;
        if (ch.data.datasets[0]) ch.data.datasets[0].data = discArr;
        if (ch.data.datasets[1]) ch.data.datasets[1].data = netArr;
      }
      ch.update();
    });

    if (keepLabels.length > 0) {
      var keepSet = new Set(keepLabels);
      var tables = document.querySelectorAll('#app .section-card table');
      for (var t = 0; t < tables.length; t++) {
        var th0 = tables[t].querySelector('thead th');
        if (!th0 || normUp(th0.textContent) !== 'MONTH') continue;
        var trs = tables[t].querySelectorAll('tbody tr');
        for (var r = 0; r < trs.length; r++) {
          if (trs[r].classList.contains('total-row')) continue;
          var mTxt = normUp(trs[r].children[0] ? trs[r].children[0].textContent : '').replace(/ACTIVE/g, '').trim();
          trs[r].style.display = keepSet.has(mTxt) ? '' : 'none';
        }
      }
    }
  }

  function mountBossViewControlsAndRender126() {
    var oldFy = document.getElementById('kritoBossFyBarV16126');
    var oldAsa = document.getElementById('kritoAsaRootV16126');

    if (!isBossViewEligible126()) {
      destroyBossCharts126();
      if (oldFy) oldFy.remove();
      if (oldAsa) oldAsa.remove();
      var hid = document.querySelectorAll('.k126-std-hidden');
      for (var h = 0; h < hid.length; h++) hid[h].classList.remove('k126-std-hidden');
      return;
    }

    var banner = findGraphBannerCard126();
    if (!banner) return;

    var availFys = getAllAvailableFys126();
    if (!BOSS_STATE.selectedFy || availFys.indexOf(BOSS_STATE.selectedFy) === -1) {
      BOSS_STATE.selectedFy = getDefaultCurrentFy126(availFys);
    }

    var titleEl = banner.firstElementChild;
    var metricWrap = banner.lastElementChild;
    var modeWrap = document.getElementById('kritoBossModeWrapV16126');
    if (!modeWrap) {
      modeWrap = document.createElement('div');
      modeWrap.id = 'kritoBossModeWrapV16126';
      modeWrap.className = 'k126-mode-wrap';
      modeWrap.innerHTML =
        '<span class="k126-mode-lbl">📊 View:</span>' +
        '<select id="kritoBossModeSelV16126" class="k126-mode-sel">' +
          '<option value="ANNUAL_SUMMARY">🏆 ANNUAL SUMMARY ANALYSIS (HD)</option>' +
          '<option value="STANDARD">📈 Visual Analytics (Standard HD)</option>' +
        '</select>';
      if (metricWrap && metricWrap !== titleEl) banner.insertBefore(modeWrap, metricWrap);
      else banner.appendChild(modeWrap);
    }
    var modeSel = document.getElementById('kritoBossModeSelV16126');
    if (modeSel && modeSel.value !== BOSS_STATE.bossSubMode) modeSel.value = BOSS_STATE.bossSubMode;

    var fyBar = document.getElementById('kritoBossFyBarV16126');
    if (!fyBar) {
      fyBar = document.createElement('div');
      fyBar.id = 'kritoBossFyBarV16126';
      fyBar.className = 'k126-fy-bar';
      banner.insertAdjacentElement('afterend', fyBar);
    }
    var fyBtnsHtml = availFys.map(function(fy) {
      var isAct = (fy === BOSS_STATE.selectedFy);
      return '<button type="button" class="k126-fy-tab' + (isAct ? ' is-active' : '') + '" data-k126-fy="' + esc(fy) + '">📅 FY ' + esc(fy) + '</button>';
    }).join('');

    var secLyBtnHtml = '<button type="button" id="k126GlobalLyBtn" class="k126-ly-toggle-btn' + (BOSS_STATE.compareLyOn ? ' is-on' : '') + '">' + (BOSS_STATE.compareLyOn ? '☑️ Compare LY: ON' : '⬜ Compare LY') + '</button>';

    var rightCtrlHtml = (BOSS_STATE.bossSubMode === 'ANNUAL_SUMMARY')
      ? '<div style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          secLyBtnHtml +
          '<div class="k126-gran-wrap">' +
            '<button type="button" class="k126-gran-btn' + (BOSS_STATE.granularity === 'MONTH' ? ' is-active' : '') + '" data-k126-gran="MONTH">🗓️ Month-Wise</button>' +
            '<button type="button" class="k126-gran-btn' + (BOSS_STATE.granularity === 'FY' ? ' is-active' : '') + '" data-k126-gran="FY">📊 FY-Wise (All Years)</button>' +
          '</div>' +
        '</div>'
      : '<div style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;">' + secLyBtnHtml + '</div>';

    fyBar.innerHTML =
      '<div class="k126-fy-tabs"><span style="font-size:11.5px;font-weight:900;color:#1e293b;">Select FY:</span>' + fyBtnsHtml + '</div>' +
      rightCtrlHtml;

    var stdSiblings = getStandardGraphSiblings126(banner);
    if (BOSS_STATE.bossSubMode === 'ANNUAL_SUMMARY') {
      if (metricWrap && metricWrap !== titleEl && metricWrap !== modeWrap) metricWrap.classList.add('k126-std-hidden');
      for (var s = 0; s < stdSiblings.length; s++) stdSiblings[s].classList.add('k126-std-hidden');
      renderAnnualSummaryDashboard126(fyBar, availFys);
    } else {
      destroyBossCharts126();
      if (oldAsa) oldAsa.remove();
      if (metricWrap) metricWrap.classList.remove('k126-std-hidden');
      for (var s2 = 0; s2 < stdSiblings.length; s2++) stdSiblings[s2].classList.remove('k126-std-hidden');
      setTimeout(function() { upgradeStandardChartsToHdAndFy126(BOSS_STATE.selectedFy); }, 60);
      setTimeout(function() { upgradeStandardChartsToHdAndFy126(BOSS_STATE.selectedFy); }, 280);
    }
  }

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoBossModeSelV16126') {
      ev.stopPropagation();
      BOSS_STATE.bossSubMode = el.value || 'ANNUAL_SUMMARY';
      mountBossViewControlsAndRender126();
      return;
    }
    if (el.id === 'k126SalesHdrSel') {
      ev.stopPropagation();
      BOSS_STATE.salesHeader = el.value || 'ALL_WITH_PROMO';
      BOSS_STATE.subCategory = 'ALL';
      mountBossViewControlsAndRender126();
      return;
    }
    if (el.id === 'k126SubCatSel') {
      ev.stopPropagation();
      BOSS_STATE.subCategory = el.value || 'ALL';
      mountBossViewControlsAndRender126();
      return;
    }
    if (el.id === 'k126StockHdr2Sel') {
      ev.stopPropagation();
      BOSS_STATE.stockGroup2Header = el.value || '';
      mountBossViewControlsAndRender126();
      return;
    }
    if (el.id === 'k126MasterHdrSel') {
      ev.stopPropagation();
      BOSS_STATE.mHeader = el.value || 'ALL_WITH_PROMO';
      BOSS_STATE.mSubItem = 'ALL';
      var fySpec = getFyTillDateSpec126(BOSS_STATE.selectedFy);
      var fyMs = fyMonthsList(BOSS_STATE.selectedFy).slice(0, fySpec.maxIdx + 1);
      var lyMs = fyMonthsList(shiftFy(BOSS_STATE.selectedFy, -1)).slice(0, fySpec.maxIdx + 1);
      var subItems = getSubItemsAcrossAll4Pipelines126(BOSS_STATE.mHeader, fyMs, lyMs);
      var subSel = document.getElementById('k126MasterSubSel');
      if (subSel) {
        subSel.innerHTML = (BOSS_STATE.mHeader === 'ALL_WITH_PROMO')
          ? '<option value="ALL">All Items (Select a Group left to filter items)</option>'
          : ('<option value="ALL" selected>📋 All ' + esc(BOSS_STATE.mHeader.replace(/^Master_/i, '')) + ' (' + subItems.length + ')</option>' +
             subItems.map(function(it) { return '<option value="' + esc(it) + '">🏷️ ' + esc(it) + '</option>'; }).join(''));
      }
      var actLbl = document.getElementById('k126MasterActLbl');
      if (actLbl) actLbl.textContent = (BOSS_STATE.mHeader === 'ALL_WITH_PROMO' ? 'All Items' : BOSS_STATE.mHeader);
      renderOnlyMaster4StageGraph126();
      return;
    }
    if (el.id === 'k126MasterSubSel') {
      ev.stopPropagation();
      BOSS_STATE.mSubItem = el.value || 'ALL';
      var actLbl2 = document.getElementById('k126MasterActLbl');
      if (actLbl2) actLbl2.textContent = (BOSS_STATE.mHeader === 'ALL_WITH_PROMO' ? 'All Items' : BOSS_STATE.mHeader) + (BOSS_STATE.mSubItem !== 'ALL' ? (' → ' + BOSS_STATE.mSubItem) : '');
      renderOnlyMaster4StageGraph126();
      return;
    }
    if (el.id === 'kritoVgHdrSelV1650' && isBossViewEligible126() && BOSS_STATE.bossSubMode === 'STANDARD') {
      setTimeout(function() { upgradeStandardChartsToHdAndFy126(BOSS_STATE.selectedFy); }, 120);
    }
  }, true);

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#k126MasterLyBtn')) {
      ev.preventDefault(); ev.stopPropagation();
      BOSS_STATE.mCompareLy = !BOSS_STATE.mCompareLy;
      var btn = document.getElementById('k126MasterLyBtn');
      if (btn) {
        btn.classList.toggle('is-on', BOSS_STATE.mCompareLy);
        btn.textContent = BOSS_STATE.mCompareLy ? '☑️ Compare LY: ON' : '⬜ Compare LY';
      }
      renderOnlyMaster4StageGraph126();
      return;
    }
    if (t.closest('#k126GlobalLyBtn')) {
      ev.preventDefault(); ev.stopPropagation();
      BOSS_STATE.compareLyOn = !BOSS_STATE.compareLyOn;
      mountBossViewControlsAndRender126();
      return;
    }
    var fyBtn = t.closest('[data-k126-fy]');
    if (fyBtn) {
      ev.preventDefault(); ev.stopPropagation();
      BOSS_STATE.selectedFy = fyBtn.getAttribute('data-k126-fy') || BOSS_STATE.selectedFy;
      mountBossViewControlsAndRender126();
      return;
    }
    var gBtn = t.closest('[data-k126-gran]');
    if (gBtn) {
      ev.preventDefault(); ev.stopPropagation();
      BOSS_STATE.granularity = gBtn.getAttribute('data-k126-gran') || 'MONTH';
      mountBossViewControlsAndRender126();
      return;
    }
    var mMetBtn = t.closest('[data-k126-mmet]');
    if (mMetBtn) {
      ev.preventDefault(); ev.stopPropagation();
      BOSS_STATE.mMetric = mMetBtn.getAttribute('data-k126-mmet') || 'VAL';
      var allM = document.querySelectorAll('[data-k126-mmet]');
      for (var i = 0; i < allM.length; i++) allM[i].classList.toggle('is-active', allM[i] === mMetBtn);
      renderOnlyMaster4StageGraph126();
      return;
    }
    var mStgBtn = t.closest('[data-k126-mstg]');
    if (mStgBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var sk = mStgBtn.getAttribute('data-k126-mstg');
      var curOn = Object.keys(BOSS_STATE.mStages).filter(function(k) { return BOSS_STATE.mStages[k]; }).length;
      if (BOSS_STATE.mStages[sk] && curOn <= 1) return;
      BOSS_STATE.mStages[sk] = !BOSS_STATE.mStages[sk];
      var clsMap = { SI: 'on-si', SO: 'on-so', TR: 'on-tr', ST: 'on-st' };
      var lblMap = { SI: 'Sell In', SO: 'Sell Out', TR: 'Tertiary', ST: 'Stock' };
      mStgBtn.classList.toggle(clsMap[sk], BOSS_STATE.mStages[sk]);
      mStgBtn.textContent = (BOSS_STATE.mStages[sk] ? '☑ ' : '☐ ') + lblMap[sk];
      renderOnlyMaster4StageGraph126();
      return;
    }
  }, true);

  if (typeof window.renderApp === 'function' && !window.renderApp._v16126) {
    var origRender126 = window.renderApp;
    window.renderApp = function() {
      destroyBossCharts126();
      var res = origRender126.apply(this, arguments);
      if (isBossViewEligible126()) {
        hookChartPluginForBossHd126();
        mountBossViewControlsAndRender126();
        if (BOSS_STATE.bossSubMode === 'STANDARD') {
          setTimeout(function() { upgradeStandardChartsToHdAndFy126(BOSS_STATE.selectedFy); }, 280);
          setTimeout(function() { upgradeStandardChartsToHdAndFy126(BOSS_STATE.selectedFy); }, 650);
        }
      }
      return res;
    };
    window.renderApp._v16126 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && isBossViewEligible126()) {
    hookChartPluginForBossHd126();
    setTimeout(mountBossViewControlsAndRender126, 120);
  }

})();

/* ===== BLOCK S091_addPerGraphCompareLyToggleV16127 ===== */
(function addPerGraphCompareLyToggleV16127() {

  if (window._kritoV16127PerGraphLyInstalled) return;
  window._kritoV16127PerGraphLyInstalled = true;

  var sp127 = new URLSearchParams(window.location.search || '');
  if (sp127.get('ba') === '1' || sp127.has('ba_unit') || sp127.has('unit_name')) return;

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var FY_MON_ORDER = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];
  var PANEL_LY_ON = {};

  if (!document.getElementById('kritoV16127Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16127Css';
    st.textContent = [
      '.k127-panel-tools{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '.k127-g-ly-btn{display:inline-flex;align-items:center;gap:4px;padding:2.5px 9px;border-radius:99px;border:1.5px solid #94a3b8;background:#ffffff;color:#475569;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:all 0.15s ease;}',
      '.k127-g-ly-btn:hover{border-color:#10b981;color:#065f46;background:#ecfdf5;}',
      '.k127-g-ly-btn.is-on{background:linear-gradient(135deg,#059669,#10b981);color:#ffffff;border-color:#047857;box-shadow:0 2px 8px rgba(16,185,129,0.3);}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function daysInMon(yr, m1) { return new Date(yr, m1, 0).getDate(); }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function fyStart(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/);
    return m ? parseInt(m[1], 10) : 0;
  }
  function shiftFy(fy, dy) {
    var sy = fyStart(fy); if (!sy) return '';
    var ns = sy + dy;
    return ns + '-' + pad2((ns + 1) % 100);
  }
  function fyMonthsList(fy) {
    var sy = fyStart(fy); if (!sy) return [];
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getCaseEntry(obj, key) {
    if (!obj || !key) return null;
    if (obj[key] !== undefined) return obj[key];
    var ku = normUp(key), ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) if (normUp(ks[i]) === ku) return obj[ks[i]];
    return null;
  }
  function getDatasetForType(typeKey) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey] && LIVE_PAYLOAD.datasets[typeKey][br]) {
      return LIVE_PAYLOAD.datasets[typeKey][br];
    }
    if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    return {};
  }
  function getAllowedSet(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s41 = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s41 instanceof Set && s41.size > 0) return s41;
    }
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues && Array.isArray(ACTIVE_LINK.allowedHeaderValues[headerName])) {
      var s = new Set();
      ACTIVE_LINK.allowedHeaderValues[headerName].forEach(function(v) { s.add(normUp(v)); });
      if (s.size > 0) return s;
    }
    return null;
  }
  function isSubValOk(valName, allowSet, subCatFilter) {
    var vu = normUp(valName);
    if (subCatFilter && subCatFilter !== 'ALL') return vu === normUp(subCatFilter);
    if (allowSet) return allowSet.has(vu);
    return vu.indexOf('PROMO') === -1;
  }

  function getFySpec127(selFy) {
    var now = new Date();
    var ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    var curFyStart = (nm <= 3) ? (ny - 1) : ny;
    var curFy = curFyStart + '-' + pad2((curFyStart + 1) % 100);
    if (selFy !== curFy) {
      return { isRunningFy: false, maxIdx: fyStart(selFy) > curFyStart ? -1 : 11, cutDay: 31 };
    }
    var fyIdx = (nm >= 4) ? (nm - 4) : (nm + 8);
    var cutDay = Math.max(1, Math.min(nd - 1, daysInMon(ny, nm)));
    return { isRunningFy: true, maxIdx: fyIdx, cutDay: cutDay };
  }

  function getPeriodMetrics127(pObj, headerName, subCatFilter) {
    var out = { qty: 0, net: 0, hasData: false };
    if (!pObj) return out;
    var hasSub = !!(subCatFilter && subCatFilter !== 'ALL');
    if ((!headerName || headerName === 'ALL_WITH_PROMO') && !hasSub) {
      var gt = pObj.grandTotal || pObj.summary;
      if (gt && (Number(gt.qty) || Number(gt.net))) return { qty: Math.round(Number(gt.qty) || 0), net: Math.round(Number(gt.net) || 0), hasData: true };
      if (Array.isArray(pObj.stores)) {
        for (var i = 0; i < pObj.stores.length; i++) {
          out.qty += Number(pObj.stores[i].qty) || 0;
          out.net += Number(pObj.stores[i].net) || 0;
          out.hasData = true;
        }
        out.qty = Math.round(out.qty); out.net = Math.round(out.net);
      }
      return out;
    }
    var aObj = (pObj.attributes && headerName) ? getCaseEntry(pObj.attributes, headerName) : null;
    if (!aObj) return hasSub ? out : getPeriodMetrics127(pObj, 'ALL_WITH_PROMO', 'ALL');
    var allowSet = getAllowedSet(headerName);
    if (aObj.totalsMetrics) {
      var ks = Object.keys(aObj.totalsMetrics);
      for (var k = 0; k < ks.length; k++) {
        if (!isSubValOk(ks[k], allowSet, subCatFilter)) continue;
        var arr = aObj.totalsMetrics[ks[k]];
        if (!Array.isArray(arr)) continue;
        out.qty += Number(arr[0]) || 0; out.net += Number(arr[1]) || 0; out.hasData = true;
      }
      out.qty = Math.round(out.qty); out.net = Math.round(out.net);
      return out;
    }
    if (aObj.totals) {
      var full = getPeriodMetrics127(pObj, 'ALL_WITH_PROMO', 'ALL');
      var sumQ = 0, totAllQ = 0;
      Object.keys(aObj.totals).forEach(function(v) {
        var q = Number(aObj.totals[v]) || 0;
        totAllQ += q;
        if (isSubValOk(v, allowSet, subCatFilter)) { sumQ += q; out.hasData = true; }
      });
      out.qty = Math.round(sumQ);
      out.net = (totAllQ > 0 && full.net) ? Math.round(full.net * (sumQ / totAllQ)) : 0;
      return out;
    }
    return hasSub ? out : getPeriodMetrics127(pObj, 'ALL_WITH_PROMO', 'ALL');
  }

  function getPeriodTillDay127(pk, pObj, maxDay, headerName, subCatFilter, isStock) {
    if (!pObj) return { qty: 0, net: 0, hasData: false };
    var fullF = getPeriodMetrics127(pObj, headerName, subCatFilter);
    if (isStock || maxDay >= 31 || !pObj.daily || !Array.isArray(pObj.daily.r)) return fullF;
    var p = parseMon(pk); if (!p) return fullF;
    var ym = p.year + '-' + pad2(p.monNum) + '-', dQ = 0, dN = 0, hasD = false;
    for (var i = 0; i < pObj.daily.r.length; i++) {
      var iso = String(pObj.daily.r[i][0] || '');
      if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
      var dn = parseInt(iso.slice(8, 10), 10);
      if (dn < 1 || dn > maxDay) continue;
      dQ += Number(pObj.daily.r[i][2]) || 0; dN += Number(pObj.daily.r[i][3]) || 0; hasD = true;
    }
    if (!hasD) return fullF;
    var fullA = getPeriodMetrics127(pObj, 'ALL_WITH_PROMO', 'ALL');
    if ((!headerName || headerName === 'ALL_WITH_PROMO') && (!subCatFilter || subCatFilter === 'ALL')) {
      return { qty: Math.round(dQ), net: Math.round(dN), hasData: true };
    }
    return {
      qty: fullA.qty > 0 ? Math.round(dQ * (fullF.qty / fullA.qty)) : 0,
      net: fullA.net > 0 ? Math.round(dN * (fullF.net / fullA.net)) : 0,
      hasData: fullF.hasData
    };
  }

  function getCatBreakdown127(ds, periodKeys, headerName, isStock, tillDay) {
    var map = {};
    if (!ds || !headerName || headerName === 'ALL_WITH_PROMO') return map;
    var allowSet = getAllowedSet(headerName);
    var keys = periodKeys.slice();
    if (isStock) {
      var lat = '';
      for (var li = periodKeys.length - 1; li >= 0; li--) {
        var p = ds[periodKeys[li]];
        if (p && p.grandTotal && (Number(p.grandTotal.qty) > 0 || Number(p.grandTotal.net) > 0)) { lat = periodKeys[li]; break; }
      }
      keys = lat ? [lat] : [];
    }
    for (var i = 0; i < keys.length; i++) {
      var pk = keys[i], pObj = ds[pk];
      if (!pObj || !pObj.attributes) continue;
      var aObj = getCaseEntry(pObj.attributes, headerName);
      if (!aObj) continue;
      var qR = 1, nR = 1;
      if (!isStock && tillDay && tillDay < 31 && i === keys.length - 1) {
        var fA = getPeriodMetrics127(pObj, 'ALL_WITH_PROMO', 'ALL');
        var dA = getPeriodTillDay127(pk, pObj, tillDay, 'ALL_WITH_PROMO', 'ALL', false);
        if (fA.qty > 0 && dA.hasData) qR = Math.min(1, dA.qty / fA.qty);
        if (fA.net > 0 && dA.hasData) nR = Math.min(1, dA.net / fA.net);
      }
      if (aObj.totalsMetrics) {
        Object.keys(aObj.totalsMetrics).forEach(function(v) {
          if (!isSubValOk(v, allowSet, 'ALL')) return;
          var arr = aObj.totalsMetrics[v]; if (!Array.isArray(arr)) return;
          var vu = normUp(v);
          if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0 };
          map[vu].qty += (Number(arr[0]) || 0) * qR;
          map[vu].net += (Number(arr[1]) || 0) * nR;
        });
      } else if (aObj.totals) {
        var full = getPeriodMetrics127(pObj, 'ALL_WITH_PROMO', 'ALL'), totQ = 0;
        Object.keys(aObj.totals).forEach(function(v) { totQ += Number(aObj.totals[v]) || 0; });
        Object.keys(aObj.totals).forEach(function(v) {
          if (!isSubValOk(v, allowSet, 'ALL')) return;
          var q = Number(aObj.totals[v]) || 0, vu = normUp(v);
          if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0 };
          map[vu].qty += q * qR;
          if (totQ > 0 && full.net) map[vu].net += (full.net * (q / totQ)) * nR;
        });
      }
    }
    Object.keys(map).forEach(function(k) { map[k].qty = Math.round(map[k].qty); map[k].net = Math.round(map[k].net); });
    return map;
  }

  function getFyTotal127(ds, fy, headerName, subCat, isStock, maxIdx, cutDay) {
    var ms = fyMonthsList(fy).slice(0, maxIdx + 1);
    if (isStock) {
      for (var i = ms.length - 1; i >= 0; i--) {
        var m = getPeriodMetrics127(ds[ms[i]], headerName, subCat);
        if (m.hasData && (m.qty > 0 || m.net > 0)) return m;
      }
      return { qty: 0, net: 0, hasData: false };
    }
    var q = 0, n = 0, has = false;
    for (var j = 0; j < ms.length; j++) {
      var p = (j === maxIdx && cutDay < 31)
        ? getPeriodTillDay127(ms[j], ds[ms[j]], cutDay, headerName, subCat, false)
        : getPeriodMetrics127(ds[ms[j]], headerName, subCat);
      if (p.hasData && (p.qty !== 0 || p.net !== 0)) { q += p.qty; n += p.net; has = true; }
    }
    return { qty: Math.round(q), net: Math.round(n), hasData: has };
  }

  function makeGreyGrad(isHoriz) {
    return function(ctxObj) {
      var chart = ctxObj.chart, area = chart.chartArea;
      if (!area) return '#94a3b8';
      var g = isHoriz
        ? chart.ctx.createLinearGradient(area.left, 0, area.right, 0)
        : chart.ctx.createLinearGradient(0, area.bottom, 0, area.top);
      g.addColorStop(0, '#cbd5e1');
      g.addColorStop(1, '#94a3b8');
      return g;
    };
  }

  function getUiContext127() {
    var actFyBtn = document.querySelector('#kritoBossFyBarV16126 .k126-fy-tab.is-active');
    var selFy = actFyBtn ? (actFyBtn.getAttribute('data-k126-fy') || '2026-27') : '2026-27';
    var actGranBtn = document.querySelector('#kritoBossFyBarV16126 .k126-gran-btn.is-active');
    var gran = actGranBtn ? (actGranBtn.getAttribute('data-k126-gran') || 'MONTH') : 'MONTH';
    var sHdrEl = document.getElementById('k126SalesHdrSel');
    var sCatEl = document.getElementById('k126SubCatSel');
    var st2El  = document.getElementById('k126StockHdr2Sel');
    var salesHdr = sHdrEl ? (sHdrEl.value || 'ALL_WITH_PROMO') : 'ALL_WITH_PROMO';
    var subCat   = sCatEl ? (sCatEl.value || 'ALL') : 'ALL';
    var stk2Hdr  = st2El  ? (st2El.value || '') : '';
    var globLyBtn = document.getElementById('k126GlobalLyBtn');
    var globalLyOn = !!(globLyBtn && globLyBtn.classList.contains('is-on'));
    return { selFy: selFy, lyFy: shiftFy(selFy, -1), gran: gran, salesHdr: salesHdr, subCat: subCat, stk2Hdr: stk2Hdr, globalLyOn: globalLyOn };
  }

  function applyLyStateToSinglePanel127(canvasId, wantLy) {
    if (typeof window.Chart === 'undefined') return;
    var cv = document.getElementById(canvasId);
    if (!cv) return;
    var ch = window.Chart.getChart ? window.Chart.getChart(cv) : null;
    if (!ch || !ch.data || !ch.data.datasets || !ch.data.datasets[0]) return;

    var panel = cv.closest('.k126-chart-panel');
    if (panel) {
      var titleEl = panel.querySelector('.k126-panel-title');
      if (titleEl) {
        if (wantLy) titleEl.innerHTML = titleEl.innerHTML.replace(/CY Only/g, 'CY vs LY');
        else titleEl.innerHTML = titleEl.innerHTML.replace(/CY vs LY/g, 'CY Only');
      }
      var btn = panel.querySelector('.k127-g-ly-btn');
      if (btn) {
        btn.classList.toggle('is-on', wantLy);
        btn.textContent = wantLy ? '☑️ Compare LY: ON' : '⬜ Compare LY';
      }
    }

    var m = canvasId.match(/^k126Asa_(SI|SO|TR|ST)_(TREND_VAL|TREND_QTY|GRP_VAL|GRP_QTY|G1_QTY|G2_QTY)$/);
    if (!m) return;

    var code = m[1], kind = m[2];
    var typeMap = { SI: 'SELL_IN', SO: 'SELL_OUT', TR: 'TERTIARY', ST: 'STOCK' };
    var ds = getDatasetForType(typeMap[code]);
    var isStock = (code === 'ST');
    var isVal = (kind.indexOf('_VAL') !== -1);
    var isTrend = (kind.indexOf('TREND_') === 0);

    var ctx = getUiContext127();
    var fySpec = getFySpec127(ctx.selFy);
    var cutD = fySpec.isRunningFy ? fySpec.cutDay : 31;

    var hdr = ctx.salesHdr;
    if (code === 'ST' && kind === 'G2_QTY') hdr = ctx.stk2Hdr;

    if (isTrend) {
      if (ctx.gran === 'FY') {
        if (!wantLy) {
          ch.data.datasets = [ch.data.datasets[0]];
          ch.update();
          return;
        }
        var fyLabels = ch.data.labels || [];
        var prevArr = fyLabels.map(function(lbl) {
          var fm = String(lbl || '').match(/(\d{4}-\d{2})/);
          if (!fm) return 0;
          var pFy = shiftFy(fm[1], -1);
          var t = getFyTotal127(ds, pFy, hdr, ctx.subCat, isStock, fySpec.isRunningFy ? fySpec.maxIdx : 11, cutD);
          return isVal ? t.net : t.qty;
        });
        ch.data.datasets = [
          ch.data.datasets[0],
          {
            label: isVal ? 'Prev FY Value (₹)' : 'Prev FY Qty (Pcs)',
            data: prevArr,
            _isLy: true,
            _lblCol: '#64748b',
            backgroundColor: makeGreyGrad(false),
            hoverBackgroundColor: '#64748b',
            borderColor: '#94a3b8',
            borderWidth: 1,
            borderRadius: 6,
            borderSkipped: false,
            maxBarThickness: 34
          }
        ];
        ch.update();
        return;
      }

      var fyMs = fyMonthsList(ctx.selFy), lyMs = fyMonthsList(ctx.lyFy);
      var labels = [], cyArr = [], lyArr = [];
      for (var i = 0; i <= fySpec.maxIdx && i < fyMs.length; i++) {
        var isCurRun = (fySpec.isRunningFy && i === fySpec.maxIdx);
        var dCut = isCurRun ? fySpec.cutDay : 31;
        var cm = isCurRun ? getPeriodTillDay127(fyMs[i], ds[fyMs[i]], dCut, hdr, ctx.subCat, isStock) : getPeriodMetrics127(ds[fyMs[i]], hdr, ctx.subCat);
        var lm = isCurRun ? getPeriodTillDay127(lyMs[i], ds[lyMs[i]], dCut, hdr, ctx.subCat, isStock) : getPeriodMetrics127(ds[lyMs[i]], hdr, ctx.subCat);
        if (cm.hasData || (wantLy && lm.hasData)) {
          labels.push(isCurRun ? (FY_MON_ORDER[i] + ' (' + dCut + 'd)') : FY_MON_ORDER[i]);
          cyArr.push(isVal ? cm.net : cm.qty);
          lyArr.push(isVal ? lm.net : lm.qty);
        }
      }
      ch.data.labels = labels;
      ch.data.datasets[0].data = cyArr;
      if (wantLy) {
        ch.data.datasets = [
          ch.data.datasets[0],
          {
            label: 'LY ' + ctx.lyFy + (isVal ? ' (₹)' : ' (Pcs)'),
            data: lyArr,
            _isLy: true,
            _lblCol: '#64748b',
            backgroundColor: makeGreyGrad(false),
            hoverBackgroundColor: '#64748b',
            borderColor: '#94a3b8',
            borderWidth: 1,
            borderRadius: 6,
            borderSkipped: false,
            maxBarThickness: 34
          }
        ];
      } else {
        ch.data.datasets = [ch.data.datasets[0]];
      }
      ch.update();
      return;
    }

    var cyKeys = fyMonthsList(ctx.selFy).slice(0, fySpec.maxIdx + 1);
    var lyKeys = fyMonthsList(ctx.lyFy).slice(0, fySpec.maxIdx + 1);
    var cyM = getCatBreakdown127(ds, cyKeys, hdr, isStock, cutD);
    var lyM = wantLy ? getCatBreakdown127(ds, lyKeys, hdr, isStock, cutD) : {};

    var ks = Array.from(new Set([].concat(Object.keys(cyM), Object.keys(lyM))));
    var allItems = ks.map(function(k) {
      var c = cyM[k] || { name: '', qty: 0, net: 0 }, l = lyM[k] || { name: '', qty: 0, net: 0 };
      return { name: c.name || l.name || k, cyV: c.net, lyV: l.net, cyQ: c.qty, lyQ: l.qty };
    }).filter(function(x) {
      return (isVal ? (x.cyV || (wantLy && x.lyV)) : (x.cyQ || (wantLy && x.lyQ))) && (ctx.subCat === 'ALL' || normUp(x.name) === normUp(ctx.subCat) || isStock);
    });

    var totCyAll = allItems.reduce(function(acc, x) { return acc + (isVal ? x.cyV : x.cyQ); }, 0) || 1;
    var topItems = allItems.sort(function(a, b) {
      return isVal ? ((b.cyV - a.cyV) || (b.lyV - a.lyV)) : ((b.cyQ - a.cyQ) || (b.lyQ - a.lyQ));
    }).slice(0, 8);

    if (topItems.length === 0) return;

    ch.data.labels = topItems.map(function(x) {
      var v = isVal ? x.cyV : x.cyQ;
      var sh = totCyAll > 0 ? Math.round((v / totCyAll) * 100) : 0;
      var nm = x.name.length > 15 ? (x.name.slice(0, 15) + '…') : x.name;
      return nm + ' (' + sh + '%)';
    });
    ch.data.datasets[0].data = topItems.map(function(x) { return isVal ? x.cyV : x.cyQ; });

    if (wantLy) {
      ch.data.datasets = [
        ch.data.datasets[0],
        {
          label: 'LY ' + ctx.lyFy,
          data: topItems.map(function(x) { return isVal ? x.lyV : x.lyQ; }),
          _isLy: true,
          _lblCol: '#64748b',
          backgroundColor: makeGreyGrad(true),
          hoverBackgroundColor: '#64748b',
          borderColor: '#94a3b8',
          borderWidth: 1,
          borderRadius: 6,
          borderSkipped: false,
          maxBarThickness: 15
        }
      ];
    } else {
      ch.data.datasets = [ch.data.datasets[0]];
    }
    ch.update();
  }

  function mountPerGraphLyButtons127() {
    var root = document.getElementById('kritoAsaRootV16126');
    if (root) {
      var globLyBtn = document.getElementById('k126GlobalLyBtn');
      var globalOn = !!(globLyBtn && globLyBtn.classList.contains('is-on'));
      var panels = root.querySelectorAll('.k126-chart-panel');

      for (var i = 0; i < panels.length; i++) {
        var panel = panels[i];
        var cv = panel.querySelector('canvas[id^="k126Asa_"]');
        var head = panel.querySelector('.k126-panel-head');
        if (!cv || !head) continue;
        var cid = cv.id;
        if (head.querySelector('.k127-g-ly-btn')) continue;

        var isOn = (PANEL_LY_ON[cid] !== undefined) ? !!PANEL_LY_ON[cid] : globalOn;
        var tagEl = head.querySelector('.k126-panel-tag');
        var tools = document.createElement('span');
        tools.className = 'k127-panel-tools';

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'k127-g-ly-btn' + (isOn ? ' is-on' : '');
        btn.setAttribute('data-k127-cid', cid);
        btn.textContent = isOn ? '☑️ Compare LY: ON' : '⬜ Compare LY';
        tools.appendChild(btn);

        if (tagEl) tools.appendChild(tagEl);
        head.appendChild(tools);

        if (isOn !== globalOn) {
          applyLyStateToSinglePanel127(cid, isOn);
        }
      }
    }

    ['chartMonthComparison', 'chartManagerBar'].forEach(function(stdId) {
      var cvS = document.getElementById(stdId);
      if (!cvS || cvS.offsetParent === null) return;
      var card = cvS.closest('.chart-card');
      var head = card ? card.querySelector('.chart-card-head') : null;
      if (!head || head.querySelector('.k127-g-ly-btn')) return;
      var ch = (window.Chart && window.Chart.getChart) ? window.Chart.getChart(cvS) : null;
      var lyVis = !!(ch && ch.data && ch.data.datasets && ch.data.datasets[1] && !ch.data.datasets[1].hidden);
      var btnS = document.createElement('button');
      btnS.type = 'button';
      btnS.className = 'k127-g-ly-btn' + (lyVis ? ' is-on' : '');
      btnS.setAttribute('data-k127-std-cid', stdId);
      btnS.textContent = lyVis ? '☑️ Compare LY: ON' : '⬜ Compare LY';
      head.appendChild(btnS);
    });
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var pBtn = t.closest('[data-k127-cid]');
    if (pBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var cid = pBtn.getAttribute('data-k127-cid');
      var nextOn = !pBtn.classList.contains('is-on');
      PANEL_LY_ON[cid] = nextOn;
      applyLyStateToSinglePanel127(cid, nextOn);
      return;
    }

    var sBtn = t.closest('[data-k127-std-cid]');
    if (sBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var scid = sBtn.getAttribute('data-k127-std-cid');
      var chS = (window.Chart && window.Chart.getChart) ? window.Chart.getChart(scid) : null;
      if (chS && chS.data && chS.data.datasets && chS.data.datasets[1]) {
        var nextS = !sBtn.classList.contains('is-on');
        chS.data.datasets[1].hidden = !nextS;
        chS.update();
        sBtn.classList.toggle('is-on', nextS);
        sBtn.textContent = nextS ? '☑️ Compare LY: ON' : '⬜ Compare LY';
      }
      return;
    }

    if (t.closest('#k126GlobalLyBtn')) {
      PANEL_LY_ON = {};
      setTimeout(mountPerGraphLyButtons127, 45);
      return;
    }

    if (t.closest('[data-k126-fy]') || t.closest('[data-k126-gran]')) {
      setTimeout(mountPerGraphLyButtons127, 50);
    }
  }, true);

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoBossModeSelV16126' || el.id === 'k126SalesHdrSel' || el.id === 'k126SubCatSel' || el.id === 'k126StockHdr2Sel') {
      setTimeout(mountPerGraphLyButtons127, 50);
    }
  }, true);

  if (typeof window.renderApp === 'function' && !window.renderApp._v16127) {
    var origRender127 = window.renderApp;
    window.renderApp = function() {
      var res = origRender127.apply(this, arguments);
      setTimeout(mountPerGraphLyButtons127, 60);
      setTimeout(mountPerGraphLyButtons127, 320);
      return res;
    };
    window.renderApp._v16127 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    setTimeout(mountPerGraphLyButtons127, 180);
    setTimeout(mountPerGraphLyButtons127, 600);
  }

})();

/* ===== BLOCK S092_installCatModalUpgradesAndPermanentZeroBlinkV16129 ===== */
(function installCatModalUpgradesAndPermanentZeroBlinkV16129() {

  if (window._kritoV16129Installed) return;
  window._kritoV16129Installed = true;
  window._kritoV16128CatSaleUpgradeInstalled = true;

  var sp129 = new URLSearchParams(window.location.search || '');
  if (sp129.get('ba') === '1' || sp129.has('ba_unit') || sp129.has('unit_name')) return;

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var ALLOWED_HERO_DT = { TERTIARY: true, SELL_IN: true, SELL_OUT: true };

  // =========================================================================
  // PART 1: PERMANENT ZERO-BLINK & COMPLETE DATA ON FRAME 1
  // =========================================================================
  var IDB_NAME_129 = 'krito_shards_v16185', IDB_STORE_129 = 'shards', idb129 = null;
var fullCacheVer129 = '', fullCachePayload129 = null;

function openIdb129() {
  if (idb129) return Promise.resolve(idb129);
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise(function(resolve) {
    var done = false;
    var t = setTimeout(function() { if (!done) { done = true; resolve(null); } }, 1800);
    try {
      var req = indexedDB.open(IDB_NAME_129, 1);
      req.onupgradeneeded = function(e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE_129)) db.createObjectStore(IDB_STORE_129, { keyPath: 'k' });
      };
      req.onsuccess = function(e) { if (!done) { done = true; clearTimeout(t); idb129 = e.target.result; resolve(idb129); } };
      req.onerror = function() { if (!done) { done = true; clearTimeout(t); resolve(null); } };
    } catch (e) { if (!done) { done = true; clearTimeout(t); resolve(null); } }
  });
}

async function idbReadMeta129() {
  var db = await openIdb129();
  if (!db) return {};
  return new Promise(function(resolve) {
    var done = false, out = {};
    var t = setTimeout(function() { if (!done) { done = true; resolve(out); } }, 4000);
    try {
      var tx = db.transaction(IDB_STORE_129, 'readonly');
      var req = tx.objectStore(IDB_STORE_129).openCursor();
      req.onsuccess = function(ev) {
        var c = ev.target.result;
        if (!c) { if (!done) { done = true; clearTimeout(t); resolve(out); } return; }
        var r = c.value;
        if (r && r.k && r.d) out[r.k] = r;
        c.continue();
      };
      req.onerror = function() { if (!done) { done = true; clearTimeout(t); resolve(out); } };
    } catch (e) { if (!done) { done = true; clearTimeout(t); resolve(out); } }
  });
}

async function idbSaveAll129(items) {
  if (!items || !items.length) return;
  var db = await openIdb129();
  if (!db) return;
  try {
    var tx = db.transaction(IDB_STORE_129, 'readwrite');
    var st = tx.objectStore(IDB_STORE_129);
    for (var i = 0; i < items.length; i++) { st.put(items[i]); }
  } catch (e) {}
}

function xhrText129(url) {
  return new Promise(function(resolve, reject) {
    var x = new XMLHttpRequest();
    x.open('GET', url, true);
    x.timeout = 22000;
    x.onload = function() {
      if (x.status >= 200 && x.status < 300) resolve(x.responseText);
      else reject(new Error('HTTP ' + x.status));
    };
    x.onerror = function() { reject(new Error('Network error')); };
    x.ontimeout = function() { reject(new Error('Timeout')); };
    x.send();
  });
}

function yieldFrame129() {
  return new Promise(function(r) {
    if (typeof requestAnimationFrame === 'function') {
      var done = false;
      var t = setTimeout(function() { if (!done) { done = true; r(); } }, 32);
      requestAnimationFrame(function() { if (!done) { done = true; clearTimeout(t); r(); } });
    } else setTimeout(r, 16);
  });
}

function isGateVisible129() {
  var g = document.getElementById('kritoGateOverlayV16157');
  if (!g || g.classList.contains('is-exiting')) return false;
  var cs = window.getComputedStyle ? window.getComputedStyle(g) : null;
  return !(cs && (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0'));
}

async function waitGateMediaHeadStart129() {
  if (!isGateVisible129()) return;
  var start = Date.now();
  var hasYt = !!document.querySelector('#kritoGateOverlayV16157 iframe[data-k157-yt]');
  while (Date.now() - start < 1600 && isGateVisible129()) {
    var vids = document.querySelectorAll('#kritoGateOverlayV16157 video');
    var allVidReady = true;
    for (var i = 0; i < vids.length; i++) { if (vids[i].readyState < 2) { allVidReady = false; break; } }
    if (allVidReady && (!hasYt || Date.now() - start >= 800)) break;
    await new Promise(function(r) { setTimeout(r, 150); });
  }
}

async function fetchShardSmart129(url, oldRec, verKey) {
  if (typeof fetch === 'function') {
    for (var a = 1; a <= 2; a++) {
      try {
        var hdrs = {};
        if (oldRec && oldRec.e) hdrs['If-None-Match'] = oldRec.e;
        else if (oldRec && oldRec.lm) hdrs['If-Modified-Since'] = oldRec.lm;
        var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        var tm = ctrl ? setTimeout(function() { ctrl.abort(); }, 22000) : null;
        var resp = await fetch(url, { cache: 'no-cache', headers: hdrs, signal: ctrl ? ctrl.signal : undefined });
        if (tm) clearTimeout(tm);
        if (resp.status === 304 && oldRec && oldRec.d) {
          return { datasets: oldRec.d, etag: oldRec.e || '', lm: oldRec.lm || '', reused: true };
        }
        if (resp.ok) {
          var txt = await resp.text();
          await yieldFrame129();
          var parsed = JSON.parse(txt);
          return {
            datasets: parsed && parsed.datasets ? parsed.datasets : null,
            etag: resp.headers.get('etag') || '',
            lm: resp.headers.get('last-modified') || '',
            reused: false
          };
        }
      } catch (e) {
        if (a < 2) await new Promise(function(r) { setTimeout(r, a * 350); });
      }
    }
  }
  try {
    var u2 = new URL(url, window.location.href);
    u2.searchParams.set('_v', verKey || String(Date.now()));
    var t2 = await xhrText129(u2.toString());
    await yieldFrame129();
    var p2 = JSON.parse(t2);
    return { datasets: p2 && p2.datasets ? p2.datasets : null, etag: '', lm: '', reused: false };
  } catch (e) { return null; }
}

function mergeDatasets129(dst, src) {
  if (!src || typeof src !== 'object') return;
  Object.keys(src).forEach(function(tk) {
    var bm = src[tk]; if (!bm || typeof bm !== 'object') return;
    if (!dst[tk]) dst[tk] = {};
    Object.keys(bm).forEach(function(br) {
      var pm = bm[br]; if (!pm || typeof pm !== 'object') return;
      if (!dst[tk][br]) dst[tk][br] = {};
      Object.keys(pm).forEach(function(pk) { dst[tk][br][pk] = pm[pk]; });
    });
  });
}

function shardRank129(fe, maxFy) {
  var fy = String(fe.fy || '');
  var p = String(fe.path || '').toUpperCase();
  var isT = p.indexOf('TERTIARY') >= 0;
  var isStk = p.indexOf('STOCK') >= 0;
  if (fy === maxFy && isT) return 1;
  if (fy < maxFy && isT && fy >= String(parseInt(maxFy, 10) - 1)) return 2;
  if (fy === maxFy && !isStk) return 3;
  if (fy === maxFy) return 4;
  if (isT) return 5;
  if (!isStk) return 6;
  return 7;
}

async function hydrateAllShardsComplete129(manifest, baseUrl) {
  if (!manifest || typeof manifest !== 'object') return manifest;
  var meta = manifest._kritoSplitV1686;
  if (!meta || !Array.isArray(meta.files) || meta.files.length === 0) {
    if (!manifest.brands && manifest.datasets && manifest.datasets.TERTIARY) manifest.brands = manifest.datasets.TERTIARY;
    manifest._kritoAllShardsReady108 = true;
    return manifest;
  }

  var verKey = String(meta.generatedAtIso || manifest.generatedAtIso || '');
  if (verKey && fullCacheVer129 === verKey && fullCachePayload129) return fullCachePayload129;

  var baseObj;
  try { baseObj = new URL(baseUrl || './live_data.json', window.location.href); }
  catch (e) { baseObj = new URL('./live_data.json', window.location.href); }

  var cachedMap = await idbReadMeta129();
  var merged = {};
  if (manifest.datasets) mergeDatasets129(merged, manifest.datasets);

  var allF = meta.files.filter(function(f) { return f && f.path; });
  var maxFy = '';
  for (var fi = 0; fi < allF.length; fi++) {
    var fv = String(allF[fi].fy || '');
    if (fv > maxFy) maxFy = fv;
  }

  var missing = [];
  for (var i = 0; i < allF.length; i++) {
    var fe = allF[i];
    var rec = cachedMap[fe.path];
    if (rec && rec.v === verKey && rec.d) {
      mergeDatasets129(merged, rec.d);
      if (i % 6 === 5) await yieldFrame129();
    } else {
      missing.push(fe);
    }
  }

  if (missing.length > 0) {
    missing.sort(function(a, b) {
      var ra = shardRank129(a, maxFy), rb = shardRank129(b, maxFy);
      if (ra !== rb) return ra - rb;
      return (a.bytes || 0) - (b.bytes || 0);
    });

    var appEl = document.getElementById('app');
    var progSpan = null;
    var doneCnt = 0, totalMiss = missing.length, lastPaint = 0;
    function showLoadProg(force) {
      if (!appEl || appEl.querySelector('table') || document.getElementById('viewerPinInp')) return;
      var now = Date.now();
      if (!force && now - lastPaint < 120) return;
      lastPaint = now;
      var msg = '\u26A1 Loading Live Data (' + doneCnt + ' / ' + totalMiss + ')...';
      if (!progSpan || !appEl.contains(progSpan)) {
        appEl.innerHTML = '<div class="lock-screen" id="kritoV2ProgText">' + msg + '</div>';
        progSpan = document.getElementById('kritoV2ProgText');
      } else {
        progSpan.textContent = msg;
      }
    }
    showLoadProg(true);
    await waitGateMediaHeadStart129();

    var toSave = [], cursor = 0, activeWorkers = 0;
    await new Promise(function(resolveAll) {
      function pump() {
        var limit = isGateVisible129() ? 2 : 4;
        while (cursor < missing.length && activeWorkers < limit) {
          (function(fe) {
            activeWorkers++;
            var u = new URL(fe.path, baseObj).toString();
            var oldRec = cachedMap[fe.path] || null;
            fetchShardSmart129(u, oldRec, verKey).then(function(res) {
              doneCnt++;
              showLoadProg(doneCnt === totalMiss);
              if (res && res.datasets) {
                mergeDatasets129(merged, res.datasets);
                toSave.push({ k: fe.path, p: fe.path, v: verKey, b: fe.bytes || 0, e: res.etag || '', lm: res.lm || '', d: res.datasets });
              } else if (oldRec && oldRec.d) {
                mergeDatasets129(merged, oldRec.d);
              }
              if (toSave.length >= 8) { var batch = toSave.splice(0, toSave.length); idbSaveAll129(batch); }
            }).catch(function() { doneCnt++; }).then(function() {
              activeWorkers--;
              if (cursor >= missing.length && activeWorkers === 0) resolveAll();
              else setTimeout(pump, 16);
            });
          })(missing[cursor++]);
        }
        if (cursor >= missing.length && activeWorkers === 0) resolveAll();
      }
      pump();
    });
    if (toSave.length) await idbSaveAll129(toSave);
  }

  var complete = Object.assign({}, manifest, {
    datasets: merged,
    brands: merged.TERTIARY || {},
    _kritoSplitMergedV1686: true,
    _kritoAllShardsReady108: true,
    _kritoComplete129: true
  });
  fullCacheVer129 = verKey;
  fullCachePayload129 = complete;
  return complete;
}

  window.fetchLiveReportData = async function(isAutoTick) {
    if (typeof IS_FETCHING_NOW !== 'undefined' && IS_FETCHING_NOW) return;
    if (typeof IS_FETCHING_NOW !== 'undefined') IS_FETCHING_NOW = true;
    try {
      var raw = await xhrText129('./live_data.json?_t=' + Date.now());
      var manifest = JSON.parse(raw);
      var prevIso = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) ? LIVE_PAYLOAD.generatedAtIso : '';
      var alreadyComplete = !!(typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD._kritoAllShardsReady108 && LIVE_PAYLOAD._kritoComplete129);
      var changed = (!alreadyComplete || (manifest && manifest.generatedAtIso !== prevIso));
      if (isAutoTick && !changed) return;

      LIVE_PAYLOAD = await hydrateAllShardsComplete129(manifest, './live_data.json');
      if (!isAutoTick || changed) {
        var sy = window.scrollY || 0;
        var tEl = document.getElementById('liveStoreScrollWrap');
        var ty = tEl ? tEl.scrollTop : 0;
        if (typeof window.renderApp === 'function') window.renderApp();
        try { window.scrollTo(0, sy); } catch (e) {}
        var ntEl = document.getElementById('liveStoreScrollWrap');
        if (ntEl) ntEl.scrollTop = ty;
      }
    } catch (err) {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) {
        var appEl = document.getElementById('app');
        if (appEl) {
          appEl.innerHTML = '<div class="lock-screen"><h3>⚠️ Unable to Load Live Data</h3><p style="color:#64748b;font-size:13px;">' +
            String(err && err.message || err) +
            '</p><button onclick="manualRefreshClick()" style="background:#2563eb;color:#fff;border:none;padding:9px 18px;border-radius:8px;font-weight:700;cursor:pointer;">🔄 Retry</button></div>';
        }
      }
    } finally {
      if (typeof IS_FETCHING_NOW !== 'undefined') IS_FETCHING_NOW = false;
      if (typeof TIMER_SECONDS !== 'undefined') TIMER_SECONDS = 30;
      var el = document.getElementById('liveTimerText');
      if (el) el.textContent = '30s';
    }
  };
  window.fetchLiveReportData._v16129 = true;

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD._kritoSplitV1686 && !LIVE_PAYLOAD._kritoAllShardsReady108) {
    hydrateAllShardsComplete129(LIVE_PAYLOAD, './live_data.json').then(function(full) {
      LIVE_PAYLOAD = full;
      if (!document.getElementById('viewerPinInp') && typeof window.renderApp === 'function') {
        window.renderApp();
      }
    });
  }

  function getHeroRenderSig129() {
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? String(ACTIVE_BRAND) : 'ARROW';
    var mo = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    var iso = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) ? String(LIVE_PAYLOAD.generatedAtIso || '') : '';
    var allR = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD._kritoAllShardsReady108) ? '1' : '0';
    var hdr = document.getElementById('kritoHeroHdrSelV1649');
    var cl = document.getElementById('kritoGfClusterSelV1637');
    var pt = document.getElementById('kritoGfPartyInpV1637');
    return [iso, allR, dt, br, mo, hdr ? hdr.value : '', cl ? cl.value : '', pt ? pt.value : ''].join('|');
  }

  function isHeroLockedForCurrentSig129() {
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
    if (!ALLOWED_HERO_DT[dt]) return false;
    var gc = document.querySelector('.grand-card');
    if (!gc) return false;
    var wraps = gc.querySelectorAll('.krito-ly4-wrap-v1648.k120-ly4-reordered');
    if (wraps.length < 2) return false;
    var sig = getHeroRenderSig129();
    return gc.getAttribute('data-k129-hero-sig') === sig;
  }

  function stampHeroLockedSig129() {
    var gc = document.querySelector('.grand-card');
    if (!gc) return;
    var wraps = gc.querySelectorAll('.krito-ly4-wrap-v1648.k120-ly4-reordered');
    if (wraps.length >= 2) {
      gc.setAttribute('data-k129-hero-sig', getHeroRenderSig129());
    }
  }

  ['runAllV1648', 'applyHeroHeaderConnectedLyV1649'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16129Guard) {
      var origFn = window[fn];
      window[fn] = function() {
        if (isHeroLockedForCurrentSig129()) return;
        var res = origFn.apply(this, arguments);
        stampHeroLockedSig129();
        return res;
      };
      window[fn]._v16129Guard = true;
    }
  });

  if (typeof window.renderApp === 'function' && !window.renderApp._v16129Guard) {
    var origRender129 = window.renderApp;
    window.renderApp = function() {
      var gcPrev = document.querySelector('.grand-card');
      if (gcPrev) gcPrev.removeAttribute('data-k129-hero-sig');
      var res = origRender129.apply(this, arguments);
      stampHeroLockedSig129();
      return res;
    };
    window.renderApp._v16129Guard = true;
  }

  // =========================================================================
  // PART 2: CATEGORY SALE ANALYTICS POPUP UPGRADE (WITH TILL DATE + PARTY SWITCHER + GROWTH/DE-GROWTH)
  // =========================================================================
  var TYPE_LABELS_129 = {
    TERTIARY:     '🔥 Tertiary',
    STOCK:        '📦 Stock',
    SELL_IN:      '📥 Sell In',
    SELL_OUT:     '📤 Sell Out',
    BRAND_ORDER:  '📝 Brand Order',
    PAYMENT_COLL: '💳 Payment Coll',
    TARGET_SHEET: '🎯 Target Sheet'
  };
  var TYPE_ORDER_129 = ['TERTIARY', 'STOCK', 'SELL_IN', 'SELL_OUT', 'BRAND_ORDER', 'PAYMENT_COLL', 'TARGET_SHEET'];

  var FIN_HALVES = [
    { id: 'H1', label: 'H1 (Apr – Sep)', months: ['APR','MAY','JUN','JUL','AUG','SEP'] },
    { id: 'H2', label: 'H2 (Oct – Mar)', months: ['OCT','NOV','DEC','JAN','FEB','MAR'] }
  ];
  var FIN_QUARTERS = [
    { id: 'Q1', label: 'Q1 (Apr – Jun)', months: ['APR','MAY','JUN'] },
    { id: 'Q2', label: 'Q2 (Jul – Sep)', months: ['JUL','AUG','SEP'] },
    { id: 'Q3', label: 'Q3 (Oct – Dec)', months: ['OCT','NOV','DEC'] },
    { id: 'Q4', label: 'Q4 (Jan – Mar)', months: ['JAN','FEB','MAR'] }
  ];
  var SEA_HALVES = [
    { id: 'H1', label: 'H1 (Mar – Aug)', months: ['MAR','APR','MAY','JUN','JUL','AUG'] },
    { id: 'H2', label: 'H2 (Sep – Feb)', months: ['SEP','OCT','NOV','DEC','JAN','FEB'] }
  ];
  var SEA_QUARTERS = [
    { id: 'Q1', label: 'Q1 (Feb – Apr)', months: ['FEB','MAR','APR'] },
    { id: 'Q2', label: 'Q2 (May – Jul)', months: ['MAY','JUN','JUL'] },
    { id: 'Q3', label: 'Q3 (Aug – Oct)', months: ['AUG','SEP','OCT'] },
    { id: 'Q4', label: 'Q4 (Nov – Jan)', months: ['NOV','DEC','JAN'] }
  ];
  var SHORT_MON_129 = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  if (!document.getElementById('kritoV16129CatCss')) {
    var st = document.createElement('style');
    st.id = 'kritoV16129CatCss';
    st.textContent = [
      '#kritoCatSaleModalRootV1697 .fs-modal-head{display:flex !important;align-items:center !important;justify-content:space-between !important;gap:12px !important;flex-wrap:wrap !important;padding:11px 18px !important;}',
      '.k129-head-left{min-width:210px;flex:0 1 auto;}',
      '.k129-head-mid{display:flex;align-items:center;gap:8px;flex-wrap:wrap;flex:1 1 auto;justify-content:center;background:rgba(255,255,255,0.08);border:1px solid rgba(148,163,184,0.32);border-radius:10px;padding:6px 10px;}',
      '.k129-pill-grp{display:inline-flex;align-items:center;gap:4px;flex-wrap:wrap;}',
      '.k129-grp-lbl{font-size:10px;font-weight:900;color:#94a3b8;text-transform:uppercase;letter-spacing:0.4px;margin-right:2px;}',
      '.k129-h-btn{padding:4px 9px;border-radius:7px;border:1px solid rgba(255,255,255,0.22);background:rgba(15,23,42,0.55);color:#e2e8f0;font-size:11px;font-weight:800;cursor:pointer;transition:0.15s;white-space:nowrap;}',
      '.k129-h-btn:hover{background:rgba(255,255,255,0.18);color:#ffffff;}',
      '.k129-h-btn.is-brand-on{background:linear-gradient(135deg,#6366f1,#4f46e5);color:#ffffff;border-color:#818cf8;box-shadow:0 2px 8px rgba(99,102,241,0.45);}',
      '.k129-h-btn.is-type-on{background:linear-gradient(135deg,#10b981,#059669);color:#ffffff;border-color:#34d399;box-shadow:0 2px 8px rgba(16,185,129,0.4);}',
      '.k129-vdiv{width:1px;height:22px;background:rgba(148,163,184,0.35);margin:0 2px;}',

      '.k129-ctrl-bar{display:flex;flex-direction:column;gap:8px;padding:10px 18px;background:#ffffff;border-bottom:1.5px solid #cbd5e1;}',
      '.k129-ctrl-row{display:flex;align-items:center;gap:7px;flex-wrap:wrap;}',
      '.k129-ctrl-lbl{font-size:11px;font-weight:900;color:#334155;white-space:nowrap;}',
      '.k129-sel{padding:5px 9px;border-radius:8px;border:1.5px solid #8b5cf6;background:#f5f3ff;color:#4c1d95;font-size:11.5px;font-weight:800;cursor:pointer;outline:none;max-width:215px;}',
      '.k129-sel.is-split{border-color:#0284c7;background:#f0f9ff;color:#075985;}',
      '.k129-sel.is-mode{border-color:#d97706;background:#fffbeb;color:#92400e;}',
      '.k129-sel:focus{box-shadow:0 0 0 2px rgba(99,102,241,0.22);}',

      '.k129-dd-wrap{position:relative;display:inline-block;}',
      '.k129-dd-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#1e293b;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
      '.k129-dd-btn:hover{border-color:#6366f1;background:#eef2ff;}',
      '.k129-dd-btn.is-active{border-color:#059669;background:#ecfdf5;color:#065f46;}',
      '.k129-dd-btn.is-item-on{border-color:#7c3aed;background:#f5f3ff;color:#5b21b6;}',
      '.k129-dd-btn.is-unit-on{border-color:#0284c7;background:#e0f2fe;color:#0369a1;}',
      '.k129-dd-btn.is-party-btn{border-color:#4f46e5;background:#eef2ff;color:#312e81;}',
      '.k129-dd-btn.is-party-grow{border-color:#16a34a !important;background:#dcfce7 !important;color:#14532d !important;}',
      '.k129-dd-btn.is-party-down{border-color:#dc2626 !important;background:#fee2e2 !important;color:#991b1b !important;}',
      '.k129-dd-menu{position:absolute;top:calc(100% + 5px);left:0;z-index:100085;min-width:260px;max-width:380px;background:#ffffff;border:1.5px solid #94a3b8;border-radius:10px;box-shadow:0 14px 36px rgba(15,23,42,0.22);padding:8px;display:flex;flex-direction:column;gap:6px;}',
      '.k129-dd-menu.is-wide{min-width:340px;max-width:440px;}',
      '.k129-dd-top{display:flex;align-items:center;justify-content:space-between;gap:5px;padding-bottom:5px;border-bottom:1px solid #e2e8f0;}',
      '.k129-dd-act{padding:3px 8px;border-radius:5px;border:none;font-size:10.5px;font-weight:800;cursor:pointer;}',
      '.k129-dd-search{width:100%;padding:5px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:11.5px;font-weight:600;box-sizing:border-box;}',
      '.k129-dd-list{max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:2px;padding-right:2px;}',
      '.k129-dd-item{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px 7px;border-radius:6px;font-size:11.5px;font-weight:700;color:#1e293b;cursor:pointer;user-select:none;}',
      '.k129-dd-item:hover{background:#f1f5f9;}',
      '.k129-dd-item.is-chk{background:#eef2ff;color:#312e81;}',
      '.k129-dd-item input{margin:0;width:14px;height:14px;accent-color:#4f46e5;cursor:pointer;flex-shrink:0;}',
      '.k129-dd-qty{font-size:10px;font-weight:800;color:#64748b;background:#f1f5f9;padding:1px 6px;border-radius:99px;flex-shrink:0;}',

      '.k129-till-btn{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#475569;font-size:11.5px;font-weight:800;cursor:pointer;user-select:none;white-space:nowrap;transition:0.15s;}',
      '.k129-till-btn:hover{border-color:#059669;background:#ecfdf5;}',
      '.k129-till-btn.is-on{border-color:#059669;background:linear-gradient(135deg,#059669,#047857);color:#ffffff;box-shadow:0 2px 7px rgba(5,150,105,0.32);}',
      '.k129-till-btn input{margin:0;width:14px;height:14px;accent-color:#ffffff;cursor:pointer;}',

      '.k129-trend-grp{display:inline-flex;align-items:center;background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:8px;padding:2px;gap:2px;}',
      '.k129-trend-btn{border:none;background:transparent;color:#475569;padding:4px 9px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
      '.k129-trend-btn:hover{background:#e2e8f0;color:#0f172a;}',
      '.k129-trend-btn.is-all-on{background:#1e293b;color:#ffffff;}',
      '.k129-trend-btn.is-grow-on{background:#16a34a;color:#ffffff;box-shadow:0 2px 6px rgba(22,163,74,0.35);}',
      '.k129-trend-btn.is-down-on{background:#dc2626;color:#ffffff;box-shadow:0 2px 6px rgba(220,38,38,0.35);}',

      '.k129-trend-pill{display:inline-flex;align-items:center;gap:3px;padding:2px 7px;border-radius:99px;font-size:10.5px;font-weight:800;white-space:nowrap;}',
      '.k129-tp-grow{background:#dcfce7;color:#15803d;border:1px solid #86efac;}',
      '.k129-tp-down{background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;}',
      '.k129-tp-new{background:#e0f2fe;color:#0369a1;border:1px solid #7dd3fc;}',
      '.k129-tp-flat{background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;}',

      '.k129-reset-chip{padding:4px 9px;border-radius:7px;border:1px solid #fca5a5;background:#fef2f2;color:#b91c1c;font-size:11px;font-weight:800;cursor:pointer;}',
      '.k129-reset-chip:hover{background:#fee2e2;}',
      '.k129-period-tag{font-size:11px;font-weight:800;color:#0f766e;background:#f0fdfa;border:1px solid #99f6e4;padding:4px 9px;border-radius:99px;white-space:nowrap;}',
      '.k129-sellin-note{font-size:11.5px;font-weight:800;color:#4c1d95;background:#f5f3ff;border:1px solid #c4b5fd;padding:6px 11px;border-radius:8px;margin-bottom:8px;}',
      '.k129-tbl-card{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var modalRoot = document.getElementById('kritoCatSaleModalRootV1697');
  if (!modalRoot) {
    modalRoot = document.createElement('div');
    modalRoot.id = 'kritoCatSaleModalRootV1697';
    document.body.appendChild(modalRoot);
  }

  var CHARTS_129 = [];
  var M129 = {
    open: false,
    scope: 'PARTY',
    party: '',
    unit: '',
    brand: 'ARROW',
    dataType: 'TERTIARY',
    groupHeader: '',
    selectedItems: [],
    splitHeader: '',
    selectedUnits: [],
    reportMode: 'FINANCIAL',
    selectedFys: [],
    selectedHalves: [],
    selectedQuarters: [],
    selectedMonths: [],
    tillDate: true,       // Default SELECTED (Till Date ON)
    trendFilter: 'ALL',   // 'ALL' | 'GROWTH' | 'DEGROWTH'
    openMenu: '',
    menuSearch: '',
    tableSearch: ''
  };

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrandSuffix(s) {
    return normUp(s)
      .replace(/[-–—]?\s*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)\s*$/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrandSuffix(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(2) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + 'k';
    return sg + '₹' + Math.round(a);
  }
  function growthBadge(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function classifyTrend129(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l > 0) {
      var pct = ((c - l) / Math.abs(l)) * 100;
      if (pct > 0.05) return { kind: 'GROWTH', pct: pct };
      if (pct < -0.05) return { kind: 'DEGROWTH', pct: pct };
      return { kind: 'FLAT', pct: 0 };
    }
    if (c > 0) return { kind: 'GROWTH', pct: 100, isNew: true };
    return { kind: 'FLAT', pct: 0 };
  }
  function trendPillHtml129(cy, ly) {
    var tr = classifyTrend129(cy, ly);
    if (tr.isNew) return '<span class="k129-trend-pill k129-tp-new">★ New / Growth</span>';
    if (tr.kind === 'GROWTH') return '<span class="k129-trend-pill k129-tp-grow">📈 Growth</span>';
    if (tr.kind === 'DEGROWTH') return '<span class="k129-trend-pill k129-tp-down">📉 De-Growth</span>';
    return '<span class="k129-trend-pill k129-tp-flat">➖ Flat</span>';
  }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function daysInMon129(y, m1) { return new Date(y, m1, 0).getDate(); }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftMon(pk, dy) { var p = parseMon(pk); return p ? (p.mon3 + '-' + (p.year + dy)) : ''; }
  function fyStart(fy) { var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); return m ? parseInt(m[1], 10) : 0; }
  function shiftFy(fy, dy) { var s = fyStart(fy); return s ? ((s + dy) + '-' + pad2((s + dy + 1) % 100)) : ''; }

  // Till Date Cutoff Spec (Yesterday = Current Date - 1 Day, matching KRITO Live standard)
  function getTillDateSpec129() {
    var now = new Date();
    var ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    var totalD = daysInMon129(ny, nm);
    var cutDay = Math.max(1, Math.min(nd - 1, totalD));
    var monUp = ['','JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][nm] || 'DEC';
    return {
      year: ny,
      monNum: nm,
      cutDay: cutDay,
      curMonKey: monUp + '-' + ny,
      shortTag: cutDay + ' ' + (SHORT_MON_129[nm] || monUp)
    };
  }

  function getPeriodMonthsForFyAndMode129(fy, reportMode, selHalves, selQuarters) {
    var sy = fyStart(fy);
    if (!sy) return [];

    if (reportMode === 'SEASON') {
      var fullSeason = [
        'FEB-' + sy, 'MAR-' + sy, 'APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy,
        'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1)
      ];
      var hList = [];
      if (selHalves.indexOf('H1') !== -1) hList = hList.concat(['MAR-' + sy, 'APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy]);
      if (selHalves.indexOf('H2') !== -1) hList = hList.concat(['SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1)]);

      var qList = [];
      if (selQuarters.indexOf('Q1') !== -1) qList = qList.concat(['FEB-' + sy, 'MAR-' + sy, 'APR-' + sy]);
      if (selQuarters.indexOf('Q2') !== -1) qList = qList.concat(['MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy]);
      if (selQuarters.indexOf('Q3') !== -1) qList = qList.concat(['AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy]);
      if (selQuarters.indexOf('Q4') !== -1) qList = qList.concat(['NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1)]);

      if (selHalves.length > 0 && selQuarters.length > 0) {
        var hSet = new Set(hList);
        var inter = qList.filter(function(m) { return hSet.has(m); });
        return inter.length > 0 ? inter : qList;
      }
      if (selQuarters.length > 0) return qList;
      if (selHalves.length > 0) return hList;
      return fullSeason.slice(0, 12);
    }

    var finMap = {
      APR: 'APR-' + sy, MAY: 'MAY-' + sy, JUN: 'JUN-' + sy,
      JUL: 'JUL-' + sy, AUG: 'AUG-' + sy, SEP: 'SEP-' + sy,
      OCT: 'OCT-' + sy, NOV: 'NOV-' + sy, DEC: 'DEC-' + sy,
      JAN: 'JAN-' + (sy + 1), FEB: 'FEB-' + (sy + 1), MAR: 'MAR-' + (sy + 1)
    };
    var fAll = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];
    var allowH = null, allowQ = null;
    if (selHalves.length > 0) {
      allowH = new Set();
      FIN_HALVES.forEach(function(h) { if (selHalves.indexOf(h.id) !== -1) h.months.forEach(function(m) { allowH.add(m); }); });
    }
    if (selQuarters.length > 0) {
      allowQ = new Set();
      FIN_QUARTERS.forEach(function(q) { if (selQuarters.indexOf(q.id) !== -1) q.months.forEach(function(m) { allowQ.add(m); }); });
    }
    var picked = fAll.filter(function(m) {
      if (allowH && allowQ) return allowH.has(m) && allowQ.has(m);
      if (allowQ) return allowQ.has(m);
      if (allowH) return allowH.has(m);
      return true;
    });
    if (picked.length === 0 && allowQ) picked = fAll.filter(function(m) { return allowQ.has(m); });
    return picked.map(function(m) { return finMap[m]; });
  }

  function sortMonthsChronoDesc129(arr) {
    return arr.slice().sort(function(a, b) {
      var pa = parseMon(a), pb = parseMon(b);
      if (pa && pb) return (pb.year * 100 + pb.monNum) - (pa.year * 100 + pa.monNum);
      return b.localeCompare(a);
    });
  }

  function destroyCharts129() {
    for (var i = 0; i < CHARTS_129.length; i++) {
      try { CHARTS_129[i].destroy(); } catch (e) {}
    }
    CHARTS_129 = [];
  }

  function getAvailableBrands129() {
    var set = new Set();
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && Array.isArray(ACTIVE_LINK.brands)) {
      ACTIVE_LINK.brands.forEach(function(b) { if (b) set.add(String(b).trim()); });
    }
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
      if (LIVE_PAYLOAD.datasets) {
        Object.keys(LIVE_PAYLOAD.datasets).forEach(function(tk) {
          var bm = LIVE_PAYLOAD.datasets[tk];
          if (bm) Object.keys(bm).forEach(function(b) { if (b) set.add(b); });
        });
      }
      if (LIVE_PAYLOAD.brands) Object.keys(LIVE_PAYLOAD.brands).forEach(function(b) { if (b) set.add(b); });
    }
    var arr = Array.from(set);
    return arr.length ? arr : ['ARROW', 'FLYING MACHINE', 'BENSHERMAN'];
  }

  function getAvailableDataTypes129() {
    var set = new Set();
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && Array.isArray(ACTIVE_LINK.dataTypes)) {
      ACTIVE_LINK.dataTypes.forEach(function(dt) { if (dt) set.add(String(dt).trim().toUpperCase()); });
    }
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets) {
      Object.keys(LIVE_PAYLOAD.datasets).forEach(function(dt) { if (dt) set.add(String(dt).trim().toUpperCase()); });
    }
    var arr = Array.from(set);
    if (arr.length === 0) arr = ['TERTIARY', 'STOCK', 'SELL_IN', 'SELL_OUT'];
    arr.sort(function(a, b) {
      var ia = TYPE_ORDER_129.indexOf(a), ib = TYPE_ORDER_129.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    return arr;
  }

  function getBrandDs129(typeKey, brandName) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey] && LIVE_PAYLOAD.datasets[typeKey][brandName]) {
      return LIVE_PAYLOAD.datasets[typeKey][brandName];
    }
    if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brandName]) {
      return LIVE_PAYLOAD.brands[brandName];
    }
    return {};
  }

  function getAvailableFysAndMonthsForDs129(ds) {
    var monSet = new Set(), fySet = new Set();
    Object.keys(ds || {}).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) {
        var f1 = pk.slice(9);
        if (fyStart(f1) > 0) fySet.add(f1);
      } else if (parseMon(pk)) {
        monSet.add(pk);
        var f2 = monToFy(pk);
        if (f2) fySet.add(f2);
      }
    });
    return {
      months: sortMonthsChronoDesc129(Array.from(monSet)),
      fys: Array.from(fySet).sort(function(a, b) { return fyStart(b) - fyStart(a); })
    };
  }

  // Exact actuals for a period (Full Month)
  function getExactActualsForPeriod129(pObj, partyName, unitSet, brandWideFallback) {
    var o = { qty: 0, net: 0, mrp: 0, disc: 0 };
    if (!pObj) return o;
    if (brandWideFallback) {
      var gt = pObj.grandTotal || pObj.summary;
      if (gt) return { qty: Number(gt.qty) || 0, net: Number(gt.net) || 0, mrp: Number(gt.mrp) || 0, disc: Number(gt.disc) || 0 };
    }
    if (!Array.isArray(pObj.stores)) return o;
    var pUp = normUp(partyName), pCp = comp(partyName);
    var hasUnits = !!(unitSet && unitSet.size > 0);
    for (var s = 0; s < pObj.stores.length; s++) {
      var st = pObj.stores[s]; if (!st || !st.party) continue;
      if (!brandWideFallback && normUp(st.party) !== pUp && comp(st.party) !== pCp) continue;
      if (hasUnits) {
        var subs = (Array.isArray(st.subStores) && st.subStores.length > 0) ? st.subStores : [{ store: st.party, qty: st.qty, net: st.net, mrp: st.mrp, disc: st.disc }];
        for (var j = 0; j < subs.length; j++) {
          var su = subs[j];
          if (su && (unitSet.has(normUp(su.store)) || unitSet.has(comp(su.store)))) {
            o.qty += Number(su.qty) || 0; o.net += Number(su.net) || 0; o.mrp += Number(su.mrp) || 0; o.disc += Number(su.disc) || 0;
          }
        }
      } else {
        o.qty += Number(st.qty) || 0; o.net += Number(st.net) || 0; o.mrp += Number(st.mrp) || 0; o.disc += Number(st.disc) || 0;
      }
    }
    return o;
  }

  // Exact Till-Date actuals for a month pk up to maxDay (using unitDaily / daily)
  function getExactTillDateActualsForPeriod129(pk, pObj, maxDay, partyName, unitSet, brandWideFallback) {
    if (!pObj) return { qty: 0, net: 0, mrp: 0, disc: 0, usedDaily: false };
    var p = parseMon(pk);
    if (!p || !maxDay || maxDay >= 31 || M129.dataType === 'STOCK') {
      var full0 = getExactActualsForPeriod129(pObj, partyName, unitSet, brandWideFallback);
      return { qty: full0.qty, net: full0.net, mrp: full0.mrp, disc: full0.disc, usedDaily: false };
    }

    var ym = p.year + '-' + pad2(p.monNum) + '-';
    var pUp = normUp(partyName), pCp = comp(partyName);
    var hasUnits = !!(unitSet && unitSet.size > 0 && !brandWideFallback);
    var o = { qty: 0, net: 0, mrp: 0, disc: 0, usedDaily: false };

    // 1. Unit-level daily breakdown when specific unit(s) selected
    if (hasUnits && pObj.unitDaily && Array.isArray(pObj.unitDaily.u) && Array.isArray(pObj.unitDaily.r)) {
      var uList = pObj.unitDaily.u, uRows = pObj.unitDaily.r;
      var matchedUIdx = new Set();
      for (var ui = 0; ui < uList.length; ui++) {
        var pts = String(uList[ui] || '').split('||');
        var uP = pts[0] || '', uN = pts[1] || pts[0] || '';
        if (normUp(uP) !== pUp && comp(uP) !== pCp) continue;
        if (unitSet.has(normUp(uN)) || unitSet.has(comp(uN))) matchedUIdx.add(ui);
      }
      var foundYmU = false;
      for (var ri = 0; ri < uRows.length; ri++) {
        var dr = uRows[ri], iso = String(dr[0] || '');
        if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
        foundYmU = true;
        var dd = parseInt(iso.slice(8, 10), 10);
        if (dd < 1 || dd > maxDay) continue;
        var ents = Array.isArray(dr[2]) ? dr[2] : [];
        for (var j = 0; j < ents.length; j++) {
          var t = ents[j];
          if (!matchedUIdx.has(t[0])) continue;
          o.qty  += Number(t[1]) || 0;
          o.net  += Number(t[2]) || 0;
          o.mrp  += Number(t[3]) || 0;
          o.disc += Number(t[4]) || 0;
        }
      }
      if (foundYmU) { o.usedDaily = true; return o; }
    }

    // 2. Party-level (or Brand-wide) daily breakdown
    if (!hasUnits && pObj.daily && Array.isArray(pObj.daily.r)) {
      var pDict = pObj.daily.p || [], dRows = pObj.daily.r;
      var matchedPIdx = new Set();
      if (!brandWideFallback) {
        for (var pi = 0; pi < pDict.length; pi++) {
          if (normUp(pDict[pi]) === pUp || comp(pDict[pi]) === pCp) matchedPIdx.add(pi);
        }
      }
      var foundYmD = false;
      for (var di = 0; di < dRows.length; di++) {
        var r = dRows[di], dIso = String(r[0] || '');
        if (dIso.indexOf(ym) !== 0 || dIso.length < 10) continue;
        foundYmD = true;
        var dayN = parseInt(dIso.slice(8, 10), 10);
        if (dayN < 1 || dayN > maxDay) continue;
        if (brandWideFallback) {
          o.qty  += Number(r[2]) || 0;
          o.net  += Number(r[3]) || 0;
          o.mrp  += Number(r[4]) || 0;
          o.disc += Number(r[5]) || 0;
        } else {
          var pEnts = Array.isArray(r[6]) ? r[6] : [];
          for (var e = 0; e < pEnts.length; e++) {
            var pe = pEnts[e];
            if (!matchedPIdx.has(pe[0])) continue;
            o.qty  += Number(pe[2]) || 0;
            o.net  += Number(pe[3]) || 0;
            o.mrp  += Number(pe[4]) || 0;
            o.disc += Number(pe[5]) || 0;
          }
        }
      }
      if (foundYmD) { o.usedDaily = true; return o; }
    }

    var fallback = getExactActualsForPeriod129(pObj, partyName, unitSet, brandWideFallback);
    return { qty: fallback.qty, net: fallback.net, mrp: fallback.mrp, disc: fallback.disc, usedDaily: false };
  }

  // Collect ALL Parties across selected CY & LY periods with exact CY vs LY & Growth / De-Growth!
  function collectAllPartiesWithGrowth129(ds, cyKeys, lyKeys, cutDayByKey) {
    var pMap = {};
    function addSide(keys, side) {
      for (var i = 0; i < keys.length; i++) {
        var pk = keys[i], pObj = ds[pk];
        if (!pObj) continue;
        var maxDay = (cutDayByKey && cutDayByKey[pk]) ? cutDayByKey[pk] : 0;
        var pMeta = parseMon(pk);
        var useDaily = !!(pMeta && maxDay > 0 && maxDay < 31 && M129.dataType !== 'STOCK' && pObj.daily && Array.isArray(pObj.daily.r) && Array.isArray(pObj.daily.p));

        if (useDaily) {
          var ym = pMeta.year + '-' + pad2(pMeta.monNum) + '-';
          var pDict = pObj.daily.p, dRows = pObj.daily.r;
          var foundYm = false;
          for (var ri = 0; ri < dRows.length; ri++) {
            var dr = dRows[ri], iso = String(dr[0] || '');
            if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
            foundYm = true;
            var dd = parseInt(iso.slice(8, 10), 10);
            if (dd < 1 || dd > maxDay) continue;
            var ents = Array.isArray(dr[6]) ? dr[6] : [];
            for (var e = 0; e < ents.length; e++) {
              var pe = ents[e], rawP = pDict[pe[0]] || '';
              if (!rawP) continue;
              var cp = comp(rawP); if (!cp) continue;
              if (!pMap[cp]) pMap[cp] = { name: rawP, cyQty: 0, cyNet: 0, lyQty: 0, lyNet: 0 };
              if (side === 'CY') { pMap[cp].cyQty += Number(pe[2]) || 0; pMap[cp].cyNet += Number(pe[3]) || 0; }
              else { pMap[cp].lyQty += Number(pe[2]) || 0; pMap[cp].lyNet += Number(pe[3]) || 0; }
            }
          }
          if (foundYm) continue;
        }

        if (Array.isArray(pObj.stores)) {
          for (var s = 0; s < pObj.stores.length; s++) {
            var st = pObj.stores[s]; if (!st || !st.party) continue;
            var cp2 = comp(st.party); if (!cp2) continue;
            if (!pMap[cp2]) pMap[cp2] = { name: st.party, cyQty: 0, cyNet: 0, lyQty: 0, lyNet: 0 };
            if (side === 'CY') { pMap[cp2].cyQty += Number(st.qty) || 0; pMap[cp2].cyNet += Number(st.net) || 0; }
            else { pMap[cp2].lyQty += Number(st.qty) || 0; pMap[cp2].lyNet += Number(st.net) || 0; }
          }
        }
      }
    }
    addSide(cyKeys, 'CY');
    addSide(lyKeys, 'LY');

    return Object.values(pMap).map(function(p) {
      var useNet = (p.cyNet > 0 || p.lyNet > 0);
      var tr = classifyTrend129(useNet ? p.cyNet : p.cyQty, useNet ? p.lyNet : p.lyQty);
      p.trend = tr.kind;
      p.pct = tr.pct;
      p.isNew = !!tr.isNew;
      p.diffVal = Math.round(p.cyNet - p.lyNet);
      return p;
    }).filter(function(p) {
      return p.cyQty !== 0 || p.lyQty !== 0 || p.cyNet !== 0 || p.lyNet !== 0;
    });
  }

  // Collect ALL Units of a Party with exact CY vs LY & Growth / De-Growth (Till Date aware!)
  function collectPartyUnitsWithGrowth129(ds, cyKeys, lyKeys, cutDayByKey, partyName) {
    var pUp = normUp(partyName), pCp = comp(partyName), unitMap = {};

    function addSide(keys, side) {
      for (var i = 0; i < keys.length; i++) {
        var pk = keys[i], pObj = ds[pk];
        if (!pObj) continue;
        var maxDay = (cutDayByKey && cutDayByKey[pk]) ? cutDayByKey[pk] : 0;
        var pMeta = parseMon(pk);
        var useUnitDaily = !!(pMeta && maxDay > 0 && maxDay < 31 && M129.dataType !== 'STOCK' && pObj.unitDaily && Array.isArray(pObj.unitDaily.u) && Array.isArray(pObj.unitDaily.r));

        if (useUnitDaily) {
          var ym = pMeta.year + '-' + pad2(pMeta.monNum) + '-';
          var uList = pObj.unitDaily.u, uRows = pObj.unitDaily.r;
          var idxToName = {};
          for (var ui = 0; ui < uList.length; ui++) {
            var pts = String(uList[ui] || '').split('||');
            var uP = pts[0] || '', uN = pts[1] || pts[0] || '';
            if (normUp(uP) === pUp || comp(uP) === pCp) idxToName[ui] = uN;
          }
          var foundYm = false;
          for (var ri = 0; ri < uRows.length; ri++) {
            var dr = uRows[ri], iso = String(dr[0] || '');
            if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
            foundYm = true;
            var dd = parseInt(iso.slice(8, 10), 10);
            if (dd < 1 || dd > maxDay) continue;
            var ents = Array.isArray(dr[2]) ? dr[2] : [];
            for (var j = 0; j < ents.length; j++) {
              var t = ents[j], uName = idxToName[t[0]];
              if (!uName) continue;
              var uKey = normUp(uName);
              if (!unitMap[uKey]) unitMap[uKey] = { name: uName, cyQty: 0, cyNet: 0, lyQty: 0, lyNet: 0 };
              if (side === 'CY') { unitMap[uKey].cyQty += Number(t[1]) || 0; unitMap[uKey].cyNet += Number(t[2]) || 0; }
              else { unitMap[uKey].lyQty += Number(t[1]) || 0; unitMap[uKey].lyNet += Number(t[2]) || 0; }
            }
          }
          if (foundYm) continue;
        }

        if (Array.isArray(pObj.stores)) {
          for (var s = 0; s < pObj.stores.length; s++) {
            var st = pObj.stores[s]; if (!st || !st.party || comp(st.party) !== pCp) continue;
            var subs = (Array.isArray(st.subStores) && st.subStores.length > 0)
              ? st.subStores
              : [{ store: st.party, qty: st.qty || 0, net: st.net || 0 }];
            for (var k = 0; k < subs.length; k++) {
              var su = subs[k]; if (!su || !su.store) continue;
              var uUp = normUp(su.store);
              if (!unitMap[uUp]) unitMap[uUp] = { name: su.store, cyQty: 0, cyNet: 0, lyQty: 0, lyNet: 0 };
              if (side === 'CY') { unitMap[uUp].cyQty += Number(su.qty) || 0; unitMap[uUp].cyNet += Number(su.net) || 0; }
              else { unitMap[uUp].lyQty += Number(su.qty) || 0; unitMap[uUp].lyNet += Number(su.net) || 0; }
            }
          }
        }
      }
    }
    addSide(cyKeys, 'CY');
    addSide(lyKeys, 'LY');

    return Object.values(unitMap).map(function(u) {
      var useNet = (u.cyNet > 0 || u.lyNet > 0);
      var tr = classifyTrend129(useNet ? u.cyNet : u.cyQty, useNet ? u.lyNet : u.lyQty);
      u.qty = u.cyQty;
      u.net = u.cyNet;
      u.trend = tr.kind;
      u.pct = tr.pct;
      u.isNew = !!tr.isNew;
      u.diffVal = Math.round(u.cyNet - u.lyNet);
      return u;
    }).sort(function(a, b) { return (b.cyNet - a.cyNet) || (b.cyQty - a.cyQty) || a.name.localeCompare(b.name); });
  }

  function isExcludedSeasonSizeFit129(hName) {
    var clean = String(hName || '').replace(/^Master_/i, '').trim();
    return /^(m_)?season$/i.test(clean) || /^size$/i.test(clean) || /^sz$/i.test(clean) || /^fit$/i.test(clean);
  }

  function formatGroupLabel129(hName) {
    var u = normUp(hName);
    if (u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5' || u === 'CATEGORY' || u === 'MASTER_CATEGORY') {
      return '📦 Category Wise (Grp 5)';
    }
    return '📌 ' + String(hName || '').replace(/^Master_/i, '').trim();
  }

  function collectAllowedHeaders129(periodObjs) {
    var set = new Set();
    for (var i = 0; i < periodObjs.length; i++) {
      var p = periodObjs[i]; if (!p) continue;
      if (p.attributes) Object.keys(p.attributes).forEach(function(h) { if (h && !isExcludedSeasonSizeFit129(h)) set.add(h); });
      if (p.cube && Array.isArray(p.cube.h)) p.cube.h.forEach(function(h) { if (h && !isExcludedSeasonSizeFit129(h)) set.add(h); });
      if (Array.isArray(p.stores)) {
        for (var s = 0; s < p.stores.length; s++) {
          var subs = p.stores[s] && p.stores[s].subStores;
          if (Array.isArray(subs)) {
            for (var j = 0; j < subs.length; j++) {
              if (subs[j] && subs[j].attrs) Object.keys(subs[j].attrs).forEach(function(h) { if (h && !isExcludedSeasonSizeFit129(h)) set.add(h); });
            }
          }
        }
      }
    }
    var arr = Array.from(set).sort();
    var g5 = arr.find(function(h) { var u = normUp(h); return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5'; });
    if (g5) arr = [g5].concat(arr.filter(function(x) { return x !== g5; }));
    return arr;
  }

  function extractEntityBreakdownForPeriod129(pObj, primaryHdr, filterItemsSet, splitHdr, partyName, unitSet, brandWideFallback) {
    var out = {};
    if (!pObj || !primaryHdr) return out;

    var pUp = normUp(partyName), pCp = comp(partyName);
    var hasItemFilter = !!(filterItemsSet && filterItemsSet.size > 0);
    var hasSplit = !!(splitHdr && normUp(splitHdr) !== normUp(primaryHdr));
    var hasUnits = !!(unitSet && unitSet.size > 0 && !brandWideFallback);
    var trueActual = getExactActualsForPeriod129(pObj, partyName, unitSet, brandWideFallback);

    if (hasUnits && !hasSplit && Array.isArray(pObj.stores)) {
      var uQtyMap = {};
      var attrObjU = null;
      if (pObj.attributes) {
        var hUpU = normUp(primaryHdr);
        Object.keys(pObj.attributes).forEach(function(k) { if (normUp(k) === hUpU) attrObjU = pObj.attributes[k]; });
      }
      var tmU = (attrObjU && attrObjU.totalsMetrics) ? attrObjU.totalsMetrics : null;

      for (var s = 0; s < pObj.stores.length; s++) {
        var st = pObj.stores[s]; if (!st || (normUp(st.party) !== pUp && comp(st.party) !== pCp)) continue;
        var subs = Array.isArray(st.subStores) ? st.subStores : [];
        for (var j = 0; j < subs.length; j++) {
          var su = subs[j];
          if (!su || (!unitSet.has(normUp(su.store)) && !unitSet.has(comp(su.store)))) continue;
          if (!su.attrs) continue;
          var ak = Object.keys(su.attrs).find(function(k) { return normUp(k) === normUp(primaryHdr); });
          if (!ak || !su.attrs[ak]) continue;
          Object.keys(su.attrs[ak]).forEach(function(vn) {
            uQtyMap[vn] = (uQtyMap[vn] || 0) + (Number(su.attrs[ak][vn]) || 0);
          });
        }
      }

      var uKeys = Object.keys(uQtyMap);
      if (uKeys.length > 0) {
        var sumQU = 0, rNU = 0, rMU = 0, rDU = 0, tmpU = {};
        uKeys.forEach(function(vn) {
          var q = uQtyMap[vn]; if (!q) return;
          sumQU += q;
          var en = 0, em = 0, ed = 0;
          if (tmU && Array.isArray(tmU[vn]) && Number(tmU[vn][0]) > 0) {
            en = q * (Number(tmU[vn][1]) / Number(tmU[vn][0]));
            em = q * (Number(tmU[vn][2]) / Number(tmU[vn][0]));
            ed = q * (Number(tmU[vn][3]) / Number(tmU[vn][0]));
          }
          tmpU[vn] = { qty: q, net: en, mrp: em, disc: ed };
          rNU += en; rMU += em; rDU += ed;
        });
        if (sumQU > 0) {
          Object.keys(tmpU).forEach(function(vn) {
            if (hasItemFilter && !filterItemsSet.has(normUp(vn))) return;
            var o = tmpU[vn];
            out[vn] = {
              qty: o.qty,
              net: trueActual.net > 0 ? (rNU > 0 ? (o.net * (trueActual.net / rNU)) : ((o.qty / sumQU) * trueActual.net)) : o.net,
              mrp: trueActual.mrp > 0 ? (rMU > 0 ? (o.mrp * (trueActual.mrp / rMU)) : ((o.qty / sumQU) * trueActual.mrp)) : o.mrp,
              disc: trueActual.disc > 0 ? (rDU > 0 ? (o.disc * (trueActual.disc / rDU)) : ((o.qty / sumQU) * trueActual.disc)) : o.disc
            };
          });
          return out;
        }
      }
    }

    if (pObj.cube && Array.isArray(pObj.cube.h) && Array.isArray(pObj.cube.r)) {
      var ci1 = pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(primaryHdr); });
      var ci2 = hasSplit ? pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(splitHdr); }) : -1;

      if (ci1 !== -1 && (!hasSplit || ci2 !== -1)) {
        var pIdxSet = new Set(), pDict = pObj.cube.p || [];
        for (var pi = 0; pi < pDict.length; pi++) {
          if (brandWideFallback || normUp(pDict[pi]) === pUp || comp(pDict[pi]) === pCp) pIdxSet.add(pi);
        }

        if (pIdxSet.size > 0) {
          var vDict1 = pObj.cube.v[ci1] || [];
          var vDict2 = ci2 !== -1 ? (pObj.cube.v[ci2] || []) : null;
          var off = 1 + pObj.cube.h.length;

          var rawTotQ = 0, rawTotN = 0, rawTotM = 0, rawTotD = 0, tuples = [];
          for (var ri = 0; ri < pObj.cube.r.length; ri++) {
            var tup = pObj.cube.r[ri];
            if (!pIdxSet.has(tup[0])) continue;
            tuples.push(tup);
            rawTotQ += Number(tup[off]) || 0;
            rawTotN += Number(tup[off + 1]) || 0;
            rawTotM += Number(tup[off + 2]) || 0;
            rawTotD += Number(tup[off + 3]) || 0;
          }

          if (tuples.length > 0) {
            var scQ = (hasUnits && trueActual.qty > 0 && rawTotQ > 0) ? (trueActual.qty / rawTotQ) : 1;
            var scN = (trueActual.net > 0 && rawTotN > 0 && (hasUnits || Math.abs(rawTotN - trueActual.net) > Math.max(50, trueActual.net * 0.02))) ? (trueActual.net / rawTotN) : scQ;
            var scM = (trueActual.mrp > 0 && rawTotM > 0 && (hasUnits || Math.abs(rawTotM - trueActual.mrp) > Math.max(50, trueActual.mrp * 0.02))) ? (trueActual.mrp / rawTotM) : scQ;
            var scD = (trueActual.disc > 0 && rawTotD > 0 && (hasUnits || Math.abs(rawTotD - trueActual.disc) > Math.max(50, trueActual.disc * 0.02))) ? (trueActual.disc / rawTotD) : scQ;

            for (var ti = 0; ti < tuples.length; ti++) {
              var t = tuples[ti];
              var v1 = vDict1[t[1 + ci1]] || '(BLANK)';
              if (hasItemFilter && !filterItemsSet.has(normUp(v1))) continue;

              var rowKey = v1;
              if (hasSplit && vDict2) {
                var v2 = vDict2[t[1 + ci2]] || '(BLANK)';
                rowKey = (hasItemFilter && filterItemsSet.size === 1) ? v2 : (v1 + ' • ' + v2);
              }
              if (!out[rowKey]) out[rowKey] = { qty: 0, net: 0, mrp: 0, disc: 0 };
              out[rowKey].qty  += (Number(t[off]) || 0) * scQ;
              out[rowKey].net  += (Number(t[off + 1]) || 0) * scN;
              out[rowKey].mrp  += (Number(t[off + 2]) || 0) * scM;
              out[rowKey].disc += (Number(t[off + 3]) || 0) * scD;
            }
            return out;
          }
        }
      }
    }

    var targetHdr = (hasSplit && !hasItemFilter) ? splitHdr : primaryHdr;
    var attrObj = null;
    if (pObj.attributes) {
      var hUp = normUp(targetHdr);
      Object.keys(pObj.attributes).forEach(function(k) { if (normUp(k) === hUp) attrObj = pObj.attributes[k]; });
    }
    if (!attrObj) return out;

    if (brandWideFallback && attrObj.totalsMetrics) {
      Object.keys(attrObj.totalsMetrics).forEach(function(vn) {
        if (hasItemFilter && !hasSplit && !filterItemsSet.has(normUp(vn))) return;
        var arr = attrObj.totalsMetrics[vn];
        if (!Array.isArray(arr)) return;
        out[vn] = { qty: Number(arr[0]) || 0, net: Number(arr[1]) || 0, mrp: Number(arr[2]) || 0, disc: Number(arr[3]) || 0 };
      });
      return out;
    }

    var qtyMap = null;
    if (brandWideFallback && attrObj.totals) {
      qtyMap = attrObj.totals;
    } else if (attrObj.byStore) {
      var mk = Object.keys(attrObj.byStore).find(function(k) { return normUp(k) === pUp || comp(k) === pCp; });
      if (mk) qtyMap = attrObj.byStore[mk];
    }
    if (!qtyMap) return out;

    var tm = attrObj.totalsMetrics || null;
    var sumQ = 0, rNet = 0, rMrp = 0, rDisc = 0, tmp = {};
    Object.keys(qtyMap).forEach(function(vn) {
      var q = Number(qtyMap[vn]) || 0; if (!q) return;
      sumQ += q;
      var en = 0, em = 0, ed = 0;
      if (tm && Array.isArray(tm[vn]) && Number(tm[vn][0]) > 0) {
        en = q * (Number(tm[vn][1]) / Number(tm[vn][0]));
        em = q * (Number(tm[vn][2]) / Number(tm[vn][0]));
        ed = q * (Number(tm[vn][3]) / Number(tm[vn][0]));
      }
      tmp[vn] = { qty: q, net: en, mrp: em, disc: ed };
      rNet += en; rMrp += em; rDisc += ed;
    });
    if (sumQ > 0) {
      Object.keys(tmp).forEach(function(vn) {
        if (hasItemFilter && !hasSplit && !filterItemsSet.has(normUp(vn))) return;
        var o = tmp[vn];
        out[vn] = {
          qty: o.qty,
          net: trueActual.net > 0 ? (rNet > 0 ? (o.net * (trueActual.net / rNet)) : ((o.qty / sumQ) * trueActual.net)) : o.net,
          mrp: trueActual.mrp > 0 ? (rMrp > 0 ? (o.mrp * (trueActual.mrp / rMrp)) : ((o.qty / sumQ) * trueActual.mrp)) : o.mrp,
          disc: trueActual.disc > 0 ? (rDisc > 0 ? (o.disc * (trueActual.disc / rDisc)) : ((o.qty / sumQ) * trueActual.disc)) : o.disc
        };
      });
    }
    return out;
  }

  function mergePeriodList129(ds, periodKeys, primaryHdr, filterItemsSet, splitHdr, partyName, unitSet, brandWideFallback, cutDayByKey) {
    var merged = {};
    for (var i = 0; i < periodKeys.length; i++) {
      var pk = periodKeys[i];
      var pObj = ds[pk];
      if (!pObj) continue;
      var part = extractEntityBreakdownForPeriod129(pObj, primaryHdr, filterItemsSet, splitHdr, partyName, unitSet, brandWideFallback);

      var maxDay = (cutDayByKey && cutDayByKey[pk]) ? cutDayByKey[pk] : 0;
      var scQ = 1, scN = 1, scM = 1, scD = 1;
      if (maxDay > 0 && maxDay < 31 && M129.dataType !== 'STOCK') {
        var fullAct = getExactActualsForPeriod129(pObj, partyName, unitSet, brandWideFallback);
        var tillAct = getExactTillDateActualsForPeriod129(pk, pObj, maxDay, partyName, unitSet, brandWideFallback);
        if (tillAct.usedDaily) {
          scQ = (fullAct.qty > 0)  ? (tillAct.qty / fullAct.qty)   : 0;
          scN = (fullAct.net > 0)  ? (tillAct.net / fullAct.net)   : 0;
          scM = (fullAct.mrp > 0)  ? (tillAct.mrp / fullAct.mrp)   : 0;
          scD = (fullAct.disc > 0) ? (tillAct.disc / fullAct.disc) : 0;
        }
      }

      Object.keys(part).forEach(function(vn) {
        if (!merged[vn]) merged[vn] = { qty: 0, net: 0, mrp: 0, disc: 0 };
        merged[vn].qty  += (Number(part[vn].qty) || 0) * scQ;
        merged[vn].net  += (Number(part[vn].net) || 0) * scN;
        merged[vn].mrp  += (Number(part[vn].mrp) || 0) * scM;
        merged[vn].disc += (Number(part[vn].disc) || 0) * scD;
      });
    }
    return merged;
  }

  function computeCascadingPeriods129(ds, avail) {
    var fys = M129.selectedFys.length > 0 ? M129.selectedFys.slice() : (avail.fys[0] ? [avail.fys[0]] : []);
    var candSet = new Set();
    fys.forEach(function(fy) {
      var ms = getPeriodMonthsForFyAndMode129(fy, M129.reportMode, M129.selectedHalves, M129.selectedQuarters);
      ms.forEach(function(m) {
        if (ds[m] || ds[shiftMon(m, -1)]) candSet.add(m);
      });
    });

    var candidateMonths = sortMonthsChronoDesc129(Array.from(candSet));
    M129.selectedMonths = M129.selectedMonths.filter(function(m) { return candSet.has(m); });

    var activeCyKeys = M129.selectedMonths.length > 0 ? M129.selectedMonths.slice() : candidateMonths.slice();
    if (activeCyKeys.length === 0 && fys.length > 0) {
      fys.forEach(function(fy) { if (ds['FULL_FY::' + fy]) activeCyKeys.push('FULL_FY::' + fy); });
    }

    var tdSpec = getTillDateSpec129();
    var cutDayByKey = {};
    var tillDateApplied = false;

    if (M129.tillDate && M129.dataType !== 'STOCK') {
      // Exclude future months beyond current calendar month when Till Date is ON
      var nonFuture = activeCyKeys.filter(function(k) {
        var pm = parseMon(k);
        if (!pm) return true;
        return (pm.year < tdSpec.year) || (pm.year === tdSpec.year && pm.monNum <= tdSpec.monNum);
      });
      if (nonFuture.length > 0) {
        if (nonFuture.length !== activeCyKeys.length) tillDateApplied = true;
        activeCyKeys = nonFuture;
      }

      // Apply exact Till Date cutoff day on current running calendar month (both CY & LY!)
      activeCyKeys.forEach(function(k) {
        var pm = parseMon(k);
        if (pm && pm.year === tdSpec.year && pm.monNum === tdSpec.monNum) {
          cutDayByKey[k] = tdSpec.cutDay;
          var lyK = shiftMon(k, -1);
          if (lyK) cutDayByKey[lyK] = tdSpec.cutDay;
          tillDateApplied = true;
        }
      });
    }

    var lySet = new Set();
    activeCyKeys.forEach(function(k) {
      if (k.indexOf('FULL_FY::') === 0) {
        var lfy = shiftFy(k.slice(9), -1);
        if (lfy) lySet.add('FULL_FY::' + lfy);
      } else {
        var lm = shiftMon(k, -1);
        if (lm) lySet.add(lm);
      }
    });
    var activeLyKeys = Array.from(lySet);

    var modeTag = M129.reportMode === 'SEASON' ? 'Season' : 'FY';
    var parts = [];
    if (fys.length > 0) parts.push(modeTag + ' ' + fys.join(', '));
    if (M129.selectedHalves.length > 0) parts.push(M129.selectedHalves.join('+'));
    if (M129.selectedQuarters.length > 0) parts.push(M129.selectedQuarters.join('+'));
    if (M129.selectedMonths.length > 0) {
      parts.push(M129.selectedMonths.length === 1 ? M129.selectedMonths[0] : (M129.selectedMonths.length + ' Months'));
    }
    var tillTag = M129.tillDate
      ? (tillDateApplied ? (' · Till ' + tdSpec.shortTag) : ' · Till Date')
      : ' · Full Period';
    var title = (parts.join(' · ') || 'Selected Period') + tillTag + ' vs LY';

    return {
      candidateMonths: candidateMonths,
      cyKeys: activeCyKeys,
      lyKeys: activeLyKeys,
      cutDayByKey: cutDayByKey,
      tillDateSpec: tdSpec,
      tillDateApplied: tillDateApplied,
      title: title
    };
  }

  function mountCat4Charts129(rows) {
    destroyCharts129();
    if (typeof Chart === 'undefined' || !rows || rows.length === 0) return;

    var top = rows.slice(0, 10);
    var labels = top.map(function(r) { return r.name.length > 20 ? (r.name.slice(0, 20) + '…') : r.name; });
    var palette = ['#4f46e5', '#10b981', '#0ea5e9', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6', '#f97316', '#06b6d4', '#84cc16'];

    var c1 = document.getElementById('k97ChartValBar');
    if (c1) {
      CHARTS_129.push(new Chart(c1.getContext('2d'), {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [
            { label: 'CY Value (₹)', data: top.map(function(r) { return r.cyNet; }), backgroundColor: 'rgba(79,70,229,0.88)', borderRadius: 5 },
            { label: 'LY Value (₹)', data: top.map(function(r) { return r.lyNet; }), backgroundColor: 'rgba(16,185,129,0.72)', borderRadius: 5 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          layout: { padding: { top: 30, right: 10, bottom: 0, left: 0 } },
          plugins: { legend: { position: 'top', labels: { font: { size: 11, weight: '700' } } }, tooltip: { callbacks: { label: function(ctx) { return ctx.dataset.label + ': ' + fmtI(ctx.parsed.y); } } } },
          scales: { y: { beginAtZero: true, ticks: { callback: function(v) { return fmtShortI(v); } } } }
        }
      }));
    }

    var c2 = document.getElementById('k97ChartQtyBar');
    if (c2) {
      CHARTS_129.push(new Chart(c2.getContext('2d'), {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [
            { label: 'CY Qty', data: top.map(function(r) { return r.cyQty; }), backgroundColor: 'rgba(14,165,233,0.88)', borderRadius: 5 },
            { label: 'LY Qty', data: top.map(function(r) { return r.lyQty; }), backgroundColor: 'rgba(245,158,11,0.75)', borderRadius: 5 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          layout: { padding: { top: 30, right: 10, bottom: 0, left: 0 } },
          plugins: { legend: { position: 'top', labels: { font: { size: 11, weight: '700' } } }, tooltip: { callbacks: { label: function(ctx) { return ctx.dataset.label + ': ' + fmtQ(ctx.parsed.y) + ' Pcs'; } } } },
          scales: { y: { beginAtZero: true, ticks: { callback: function(v) { return fmtQ(v); } } } }
        }
      }));
    }

    var c3 = document.getElementById('k97ChartSharePie');
    if (c3) {
      var pieSrc = rows.filter(function(r) { return r.cyNet > 0 || r.cyQty > 0; });
      var useNet = pieSrc.some(function(r) { return r.cyNet > 0; });
      var topPie = pieSrc.slice(0, 8);
      if (pieSrc.length > 8) {
        var restV = pieSrc.slice(8).reduce(function(a, x) { return a + (useNet ? x.cyNet : x.cyQty); }, 0);
        topPie = topPie.concat([{ name: 'OTHERS', cyNet: restV, cyQty: restV }]);
      }
      var totP = topPie.reduce(function(a, x) { return a + (useNet ? x.cyNet : x.cyQty); }, 0) || 1;
      CHARTS_129.push(new Chart(c3.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: topPie.map(function(x) { var v = useNet ? x.cyNet : x.cyQty; return x.name + ' (' + ((v / totP) * 100).toFixed(1) + '%)'; }),
          datasets: [{ data: topPie.map(function(x) { return useNet ? x.cyNet : x.cyQty; }), backgroundColor: palette, borderColor: '#fff', borderWidth: 2 }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, cutout: '54%',
          plugins: {
            legend: { position: 'right', labels: { boxWidth: 11, font: { size: 10.5, weight: '700' } } },
            tooltip: { callbacks: { label: function(ctx) { return ctx.label + ': ' + (useNet ? fmtI(ctx.parsed) : (fmtQ(ctx.parsed) + ' Pcs')); } } }
          }
        }
      }));
    }

    var c4 = document.getElementById('k97ChartGrowthBar');
    if (c4) {
      var grRows = top.map(function(r) {
        var useV = (r.lyNet > 0 || r.cyNet > 0);
        var cy = useV ? r.cyNet : r.cyQty, ly = useV ? r.lyNet : r.lyQty;
        var pct = ly > 0 ? Number((((cy - ly) / ly) * 100).toFixed(1)) : (cy > 0 ? 100 : 0);
        return { name: r.name.length > 20 ? (r.name.slice(0, 20) + '…') : r.name, pct: pct, isNew: (ly <= 0 && cy > 0) };
      });
      CHARTS_129.push(new Chart(c4.getContext('2d'), {
        type: 'bar',
        data: {
          labels: grRows.map(function(x) { return x.name; }),
          datasets: [{
            label: 'Growth % vs LY',
            data: grRows.map(function(x) { return x.pct; }),
            backgroundColor: grRows.map(function(x) { return x.isNew ? '#0ea5e9' : (x.pct >= 0 ? '#10b981' : '#ef4444'); }),
            borderRadius: 5
          }]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          layout: { padding: { top: 8, bottom: 8, left: 46, right: 56 } },
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: function(ctx) { var it = grRows[ctx.dataIndex]; return it && it.isNew ? '★ NEW (No LY Base)' : ('Growth vs LY: ' + (ctx.parsed.x >= 0 ? '+' : '') + ctx.parsed.x + '%'); } } }
          },
          scales: { x: { ticks: { callback: function(v) { return v + '%'; } } } }
        }
      }));
    }
  }

  function closeModal129() {
    destroyCharts129();
    M129.open = false;
    M129.openMenu = '';
    modalRoot.innerHTML = '';
  }
  window.closeCatSaleModalV1697 = closeModal129;

  function renderCatSaleModal129() {
    if (!M129.open) { closeModal129(); return; }

    var availBrands = getAvailableBrands129();
    var availTypes  = getAvailableDataTypes129();
    if (availBrands.indexOf(M129.brand) === -1) M129.brand = availBrands[0];
    if (availTypes.indexOf(M129.dataType) === -1) M129.dataType = availTypes[0];

    var ds = getBrandDs129(M129.dataType, M129.brand) || {};
    var avail = getAvailableFysAndMonthsForDs129(ds);

    M129.selectedFys = M129.selectedFys.filter(function(f) { return avail.fys.indexOf(f) !== -1; });
    if (M129.selectedFys.length === 0 && avail.fys[0]) M129.selectedFys = [avail.fys[0]];

    var per = computeCascadingPeriods129(ds, avail);
    var sampleObjs = per.cyKeys.concat(per.lyKeys).map(function(pk) { return ds[pk]; }).filter(Boolean);
    var availHeaders = collectAllowedHeaders129(sampleObjs);

    if (!M129.groupHeader || availHeaders.indexOf(M129.groupHeader) === -1) {
      M129.groupHeader = availHeaders[0] || '';
      M129.selectedItems = [];
    }
    if (M129.splitHeader && (availHeaders.indexOf(M129.splitHeader) === -1 || normUp(M129.splitHeader) === normUp(M129.groupHeader))) {
      M129.splitHeader = '';
    }

    // 1. Collect ALL Parties with Till-Date-aware CY vs LY & Growth / De-Growth classification
    var allParties = collectAllPartiesWithGrowth129(ds, per.cyKeys, per.lyKeys, per.cutDayByKey);
    var growParties = allParties.filter(function(p) { return p.trend === 'GROWTH'; })
      .sort(function(a, b) { return (b.diffVal - a.diffVal) || (b.pct - a.pct); });
    var downParties = allParties.filter(function(p) { return p.trend === 'DEGROWTH'; })
      .sort(function(a, b) { return (a.diffVal - b.diffVal) || (a.pct - b.pct); });
    var allPartiesSorted = allParties.slice().sort(function(a, b) { return (b.cyNet - a.cyNet) || (b.cyQty - a.cyQty) || a.name.localeCompare(b.name); });

    var visibleParties = (M129.trendFilter === 'GROWTH') ? growParties
      : (M129.trendFilter === 'DEGROWTH' ? downParties : allPartiesSorted);

    // If user clicked Growth or De-Growth and current party isn't in that filtered list, auto-jump to top matching party
    if (M129.trendFilter !== 'ALL' && visibleParties.length > 0) {
      var curCp = comp(M129.party);
      var inVisible = visibleParties.some(function(p) { return comp(p.name) === curCp; });
      if (!inVisible) {
        M129.party = visibleParties[0].name;
        M129.selectedUnits = [];
      }
    } else if (!M129.party && allPartiesSorted.length > 0) {
      M129.party = allPartiesSorted[0].name;
    }

    // 2. Collect ALL Units of the active party with Till-Date-aware CY vs LY & Growth / De-Growth
    var allPartyUnits = collectPartyUnitsWithGrowth129(ds, per.cyKeys, per.lyKeys, per.cutDayByKey, M129.party);
    var growUnits = allPartyUnits.filter(function(u) { return u.trend === 'GROWTH'; })
      .sort(function(a, b) { return (b.diffVal - a.diffVal) || (b.pct - a.pct); });
    var downUnits = allPartyUnits.filter(function(u) { return u.trend === 'DEGROWTH'; })
      .sort(function(a, b) { return (a.diffVal - b.diffVal) || (a.pct - b.pct); });

    var partyUnits = (M129.trendFilter === 'GROWTH') ? growUnits
      : (M129.trendFilter === 'DEGROWTH' ? downUnits : allPartyUnits);

    var validUnitUps = new Set(partyUnits.map(function(u) { return normUp(u.name); }));
    M129.selectedUnits = M129.selectedUnits.filter(function(u) { return validUnitUps.has(normUp(u)); });
    var unitSet = M129.selectedUnits.length > 0 ? new Set(M129.selectedUnits.map(normUp)) : null;

    var isBrandWideSellIn = false;
    var baseCyItemsMap = M129.groupHeader ? mergePeriodList129(ds, per.cyKeys, M129.groupHeader, null, '', M129.party, unitSet, false, per.cutDayByKey) : {};
    var baseLyItemsMap = M129.groupHeader ? mergePeriodList129(ds, per.lyKeys, M129.groupHeader, null, '', M129.party, unitSet, false, per.cutDayByKey) : {};

    if (M129.dataType === 'SELL_IN' && Object.keys(baseCyItemsMap).length === 0 && Object.keys(baseLyItemsMap).length === 0 && M129.groupHeader) {
      isBrandWideSellIn = true;
      baseCyItemsMap = mergePeriodList129(ds, per.cyKeys, M129.groupHeader, null, '', M129.party, null, true, per.cutDayByKey);
      baseLyItemsMap = mergePeriodList129(ds, per.lyKeys, M129.groupHeader, null, '', M129.party, null, true, per.cutDayByKey);
    }

    var allPrimaryItems = Array.from(new Set(Object.keys(baseCyItemsMap).concat(Object.keys(baseLyItemsMap)))).map(function(vn) {
      return {
        name: vn,
        cyQty: Math.round((baseCyItemsMap[vn] && baseCyItemsMap[vn].qty) || 0),
        cyNet: Math.round((baseCyItemsMap[vn] && baseCyItemsMap[vn].net) || 0)
      };
    }).sort(function(a, b) { return (b.cyNet - a.cyNet) || (b.cyQty - a.cyQty) || a.name.localeCompare(b.name); });

    var validItemUpSet = new Set(allPrimaryItems.map(function(x) { return normUp(x.name); }));
    M129.selectedItems = M129.selectedItems.filter(function(v) { return validItemUpSet.has(normUp(v)); });
    var filterSet = M129.selectedItems.length > 0 ? new Set(M129.selectedItems.map(normUp)) : null;

    var cyMap = M129.groupHeader ? mergePeriodList129(ds, per.cyKeys, M129.groupHeader, filterSet, M129.splitHeader, M129.party, unitSet, isBrandWideSellIn, per.cutDayByKey) : {};
    var lyMap = M129.groupHeader ? mergePeriodList129(ds, per.lyKeys, M129.groupHeader, filterSet, M129.splitHeader, M129.party, unitSet, isBrandWideSellIn, per.cutDayByKey) : {};

    var rows = Array.from(new Set(Object.keys(cyMap).concat(Object.keys(lyMap)))).map(function(vn) {
      var c = cyMap[vn] || { qty: 0, net: 0, mrp: 0, disc: 0 };
      var l = lyMap[vn] || { qty: 0, net: 0, mrp: 0, disc: 0 };
      var cyNetR = Math.round(c.net), lyNetR = Math.round(l.net);
      var cyQtyR = Math.round(c.qty), lyQtyR = Math.round(l.qty);
      var tr = classifyTrend129((cyNetR > 0 || lyNetR > 0) ? cyNetR : cyQtyR, (cyNetR > 0 || lyNetR > 0) ? lyNetR : lyQtyR);
      return {
        name: vn,
        cyQty: cyQtyR, lyQty: lyQtyR,
        cyNet: cyNetR, lyNet: lyNetR,
        cyMrp: Math.round(c.mrp), lyMrp: Math.round(l.mrp),
        cyDisc: Math.round(c.disc),
        trend: tr.kind
      };
    }).filter(function(r) {
      return r.cyQty !== 0 || r.lyQty !== 0 || r.cyNet !== 0 || r.lyNet !== 0;
    }).sort(function(a, b) {
      return (b.cyNet - a.cyNet) || (b.cyQty - a.cyQty) || (b.lyNet - a.lyNet);
    });

    var qTbl = String(M129.tableSearch || '').trim().toLowerCase();
    var visRows = qTbl ? rows.filter(function(r) { return r.name.toLowerCase().indexOf(qTbl) !== -1; }) : rows;

    var tot = { cyQty: 0, lyQty: 0, cyNet: 0, lyNet: 0, cyMrp: 0, lyMrp: 0, cyDisc: 0 };
    visRows.forEach(function(r) {
      tot.cyQty += r.cyQty; tot.lyQty += r.lyQty;
      tot.cyNet += r.cyNet; tot.lyNet += r.lyNet;
      tot.cyMrp += r.cyMrp; tot.lyMrp += r.lyMrp;
      tot.cyDisc += r.cyDisc;
    });
    var totDisPct = tot.cyMrp > 0 ? ((tot.cyDisc / tot.cyMrp) * 100).toFixed(2) : '0.00';

    var displayParty = stripBrandSuffix(M129.party) + ' - (' + M129.brand + ')';
    var entityTitle = isBrandWideSellIn
      ? ('📥 ' + M129.brand + ' — Brand Sell In')
      : (M129.selectedUnits.length === 1
        ? ('🏪 ' + M129.selectedUnits[0] + ' [' + displayParty + ']')
        : ('🏢 ' + displayParty + (M129.selectedUnits.length > 1 ? (' · ' + M129.selectedUnits.length + ' Units') : '')));

    var grpNice = M129.groupHeader ? formatGroupLabel129(M129.groupHeader) : 'Category';
    var splitNice = M129.splitHeader ? formatGroupLabel129(M129.splitHeader) : '';
    var chartHeadingLbl = grpNice;
    if (M129.selectedItems.length > 0 && M129.splitHeader) {
      chartHeadingLbl = M129.selectedItems.slice(0, 2).join(', ') + (M129.selectedItems.length > 2 ? '…' : '') + ' ➔ ' + splitNice;
    } else if (M129.splitHeader) {
      chartHeadingLbl = grpNice + ' × ' + splitNice;
    } else if (M129.selectedItems.length > 0) {
      chartHeadingLbl = grpNice + ' (' + M129.selectedItems.slice(0, 2).join(', ') + (M129.selectedItems.length > 2 ? '…' : '') + ')';
    }
    var tblColHdr = (M129.splitHeader && M129.selectedItems.length === 1)
      ? M129.splitHeader
      : (M129.splitHeader ? (M129.groupHeader + ' • ' + M129.splitHeader) : (M129.groupHeader || 'Item'));

    var valMetricTitle = M129.dataType === 'STOCK' ? 'STOCK VALUE' : (M129.dataType === 'SELL_IN' ? 'SELL-IN VALUE' : (M129.dataType === 'SELL_OUT' ? 'SELL-OUT VALUE' : 'NET SALE VALUE'));
    var qtyMetricTitle = M129.dataType === 'STOCK' ? 'STOCK QTY' : (M129.dataType === 'SELL_IN' ? 'SELL-IN QTY' : (M129.dataType === 'SELL_OUT' ? 'SELL-OUT QTY' : 'SALE QTY'));

    var brandBtnsHtml = availBrands.map(function(b) {
      return '<button type="button" class="k129-h-btn' + (b === M129.brand ? ' is-brand-on' : '') + '" data-k129-brand="' + esc(b) + '">' + esc(b) + '</button>';
    }).join('');
    var typeBtnsHtml = availTypes.map(function(dt) {
      return '<button type="button" class="k129-h-btn' + (dt === M129.dataType ? ' is-type-on' : '') + '" data-k129-dtype="' + esc(dt) + '">' + esc(TYPE_LABELS_129[dt] || dt) + '</button>';
    }).join('');

    var grpOptsHtml = availHeaders.map(function(h) {
      return '<option value="' + esc(h) + '"' + (h === M129.groupHeader ? ' selected' : '') + '>' + esc(formatGroupLabel129(h)) + '</option>';
    }).join('') || '<option value="">No Headers</option>';

    var splitOptsHtml = '<option value="">— None (Same Group) —</option>' +
      availHeaders.filter(function(h) { return normUp(h) !== normUp(M129.groupHeader); }).map(function(h) {
        return '<option value="' + esc(h) + '"' + (h === M129.splitHeader ? ' selected' : '') + '>' + esc(formatGroupLabel129(h)) + '</option>';
      }).join('');

    var itemBtnTxt = (M129.selectedItems.length === 0)
      ? ('🏷️ All Items (' + allPrimaryItems.length + ') ▾')
      : ('🏷️ ' + M129.selectedItems.slice(0, 2).join(', ') + (M129.selectedItems.length > 2 ? (' +' + (M129.selectedItems.length - 2)) : '') + ' ▾');

    var itemMenuHtml = '';
    if (M129.openMenu === 'ITEM') {
      var qI = String(M129.menuSearch || '').trim().toLowerCase();
      var iList = allPrimaryItems.filter(function(x) { return !qI || x.name.toLowerCase().indexOf(qI) !== -1; }).map(function(x) {
        var chk = M129.selectedItems.some(function(v) { return normUp(v) === normUp(x.name); });
        return '<label class="k129-dd-item' + (chk ? ' is-chk' : '') + '">' +
          '<span style="display:inline-flex;align-items:center;gap:6px;min-width:0;overflow:hidden;"><input type="checkbox" data-k129-itemchk="' + esc(x.name) + '"' + (chk ? ' checked' : '') + '><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(x.name) + '</span></span>' +
          '<span class="k129-dd-qty">' + fmtQ(x.cyQty) + '</span></label>';
      }).join('') || '<div style="padding:10px;font-size:11px;color:#64748b;text-align:center;">No items</div>';
      itemMenuHtml = '<div class="k129-dd-menu" data-k129-menu-box="1">' +
        '<div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#4c1d95;">Select Items (' + M129.selectedItems.length + ')</span>' +
        '<button type="button" class="k129-dd-act" data-k129-item-clr="1" style="background:#e2e8f0;color:#334155;">All / Clear</button></div>' +
        '<input type="text" id="k129MenuSearchInp" class="k129-dd-search" value="' + esc(M129.menuSearch) + '" placeholder="🔍 Search SHIRTS, TROUSERS...">' +
        '<div class="k129-dd-list">' + iList + '</div></div>';
    }

    // PARTY NAME DROPDOWN (Right alongside Unit / Location — filtered by Growth / De-Growth!)
    var shortPartyLbl = stripBrandSuffix(M129.party) || 'Select Party';
    if (shortPartyLbl.length > 20) shortPartyLbl = shortPartyLbl.slice(0, 20) + '…';
    var partyCountSuffix = M129.trendFilter === 'GROWTH'
      ? (' · ' + visibleParties.length + ' Growth')
      : (M129.trendFilter === 'DEGROWTH' ? (' · ' + visibleParties.length + ' Down') : (' (' + visibleParties.length + ')'));
    var partyBtnCls = 'k129-dd-btn is-party-btn' + (M129.trendFilter === 'GROWTH' ? ' is-party-grow' : (M129.trendFilter === 'DEGROWTH' ? ' is-party-down' : ''));
    var partyBtnTxt = '🏢 ' + shortPartyLbl + partyCountSuffix + ' ▾';

    var partyMenuHtml = '';
    if (M129.openMenu === 'PARTY') {
      var qP = String(M129.menuSearch || '').trim().toLowerCase();
      var pHdrTitle = M129.trendFilter === 'GROWTH'
        ? ('📈 Growth Parties (' + visibleParties.length + ')')
        : (M129.trendFilter === 'DEGROWTH' ? ('📉 De-Growth Parties (' + visibleParties.length + ')') : ('🏢 All Parties (' + visibleParties.length + ')'));
      var pList = visibleParties.filter(function(p) { return !qP || p.name.toLowerCase().indexOf(qP) !== -1; }).map(function(p) {
        var isCur = comp(p.name) === comp(M129.party);
        var useV = (p.cyNet > 0 || p.lyNet > 0);
        return '<div class="k129-dd-item' + (isCur ? ' is-chk' : '') + '" data-k129-pick-party="' + esc(p.name) + '">' +
          '<span style="display:flex;flex-direction:column;min-width:0;overflow:hidden;flex:1;">' +
            '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;" title="' + esc(p.name) + '">' + (isCur ? '✓ ' : '') + esc(stripBrandSuffix(p.name)) + '</span>' +
            '<span style="font-size:10px;color:#64748b;font-weight:600;">CY: ' + (useV ? fmtShortI(p.cyNet) : fmtQ(p.cyQty)) + ' | LY: ' + (useV ? fmtShortI(p.lyNet) : fmtQ(p.lyQty)) + '</span>' +
          '</span>' +
          '<span style="flex-shrink:0;">' + growthBadge(useV ? p.cyNet : p.cyQty, useV ? p.lyNet : p.lyQty) + '</span>' +
        '</div>';
      }).join('') || '<div style="padding:12px;font-size:11.5px;color:#64748b;text-align:center;font-weight:700;">Is filter mein koi party nahi mili.</div>';
      partyMenuHtml = '<div class="k129-dd-menu is-wide" data-k129-menu-box="1">' +
        '<div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#312e81;">' + pHdrTitle + '</span>' +
        (M129.trendFilter !== 'ALL' ? '<button type="button" class="k129-dd-act" data-k129-trend="ALL" style="background:#e2e8f0;color:#334155;">Show All (' + allPartiesSorted.length + ')</button>' : '') + '</div>' +
        '<input type="text" id="k129MenuSearchInp" class="k129-dd-search" value="' + esc(M129.menuSearch) + '" placeholder="🔍 Search Party Name...">' +
        '<div class="k129-dd-list">' + pList + '</div></div>';
    }

    // UNIT / LOCATION DROPDOWN (Filtered by Growth / De-Growth + shows exact % badge!)
    var unitTrendLbl = M129.trendFilter === 'GROWTH'
      ? ('📍 Growth Units (' + partyUnits.length + '/' + allPartyUnits.length + ') ▾')
      : (M129.trendFilter === 'DEGROWTH' ? ('📍 Down Units (' + partyUnits.length + '/' + allPartyUnits.length + ') ▾') : ('📍 All Units (' + partyUnits.length + ') ▾'));
    var unitBtnTxt = (M129.selectedUnits.length === 0)
      ? unitTrendLbl
      : ('📍 ' + (M129.selectedUnits.length === 1 ? (M129.selectedUnits[0].length > 22 ? M129.selectedUnits[0].slice(0, 22) + '…' : M129.selectedUnits[0]) : (M129.selectedUnits.length + ' Units Ticked')) + ' ▾');
    var unitBtnCls = 'k129-dd-btn' + (M129.selectedUnits.length > 0 ? ' is-unit-on' : (M129.trendFilter === 'GROWTH' ? ' is-party-grow' : (M129.trendFilter === 'DEGROWTH' ? ' is-party-down' : '')));

    var unitMenuHtml = '';
    if (M129.openMenu === 'UNIT') {
      var qU = String(M129.menuSearch || '').trim().toLowerCase();
      var uHdrTitle = M129.trendFilter === 'GROWTH'
        ? ('📈 Growth Units (' + partyUnits.length + '/' + allPartyUnits.length + ')')
        : (M129.trendFilter === 'DEGROWTH' ? ('📉 De-Growth Units (' + partyUnits.length + '/' + allPartyUnits.length + ')') : ('Unit / Location (' + M129.selectedUnits.length + '/' + partyUnits.length + ')'));
      var uList = partyUnits.filter(function(u) { return !qU || u.name.toLowerCase().indexOf(qU) !== -1; }).map(function(u) {
        var chk = M129.selectedUnits.some(function(v) { return normUp(v) === normUp(u.name); });
        var useV = (u.cyNet > 0 || u.lyNet > 0);
        return '<label class="k129-dd-item' + (chk ? ' is-chk' : '') + '">' +
          '<span style="display:inline-flex;align-items:center;gap:6px;min-width:0;overflow:hidden;flex:1;">' +
            '<input type="checkbox" data-k129-unitchk="' + esc(u.name) + '"' + (chk ? ' checked' : '') + '>' +
            '<span style="display:flex;flex-direction:column;min-width:0;overflow:hidden;">' +
              '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="' + esc(u.name) + '">' + esc(u.name) + '</span>' +
              '<span style="font-size:9.5px;color:#64748b;font-weight:600;">CY: ' + (useV ? fmtShortI(u.cyNet) : fmtQ(u.cyQty)) + ' | LY: ' + (useV ? fmtShortI(u.lyNet) : fmtQ(u.lyQty)) + '</span>' +
            '</span>' +
          '</span>' +
          '<span style="flex-shrink:0;">' + growthBadge(useV ? u.cyNet : u.cyQty, useV ? u.lyNet : u.lyQty) + '</span>' +
        '</label>';
      }).join('') || '<div style="padding:10px;font-size:11px;color:#64748b;text-align:center;">Is filter mein koi unit nahi mili.</div>';
      unitMenuHtml = '<div class="k129-dd-menu is-wide" data-k129-menu-box="1">' +
        '<div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#0369a1;">' + uHdrTitle + '</span>' +
        '<button type="button" class="k129-dd-act" data-k129-unit-clr="1" style="background:#e2e8f0;color:#334155;">All Units</button></div>' +
        '<input type="text" id="k129MenuSearchInp" class="k129-dd-search" value="' + esc(M129.menuSearch) + '" placeholder="🔍 Search Unit / Location...">' +
        '<div class="k129-dd-list">' + uList + '</div></div>';
    }

    var halfDefs = (M129.reportMode === 'SEASON') ? SEA_HALVES : FIN_HALVES;
    var qtrDefs  = (M129.reportMode === 'SEASON') ? SEA_QUARTERS : FIN_QUARTERS;

    var fyBtnTxt = (M129.selectedFys.length === 1)
      ? ('🗓️ FY: ' + M129.selectedFys[0] + ' ▾')
      : ('🗓️ FY: ' + M129.selectedFys.length + ' Ticked ▾');

    var halfBtnTxt = (M129.selectedHalves.length === 0)
      ? '🌗 Half Yearly: All ▾'
      : ('🌗 ' + M129.selectedHalves.join(', ') + ' ▾');

    var qtrBtnTxt = (M129.selectedQuarters.length === 0)
      ? '📆 Quarter: All ▾'
      : ('📆 ' + M129.selectedQuarters.join(', ') + ' ▾');

    var monBtnTxt = (M129.selectedMonths.length === 0)
      ? ('📅 Month: All (' + per.candidateMonths.length + ') ▾')
      : ('📅 ' + (M129.selectedMonths.length === 1 ? M129.selectedMonths[0] : (M129.selectedMonths.length + ' Months Ticked')) + ' ▾');

    var fyMenuHtml = '';
    if (M129.openMenu === 'FY') {
      var fList = avail.fys.map(function(fy) {
        var chk = M129.selectedFys.indexOf(fy) !== -1;
        return '<label class="k129-dd-item' + (chk ? ' is-chk' : '') + '">' +
          '<span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-k129-fychk="' + esc(fy) + '"' + (chk ? ' checked' : '') + '><span>' + (M129.reportMode === 'SEASON' ? 'Season ' : 'FY ') + esc(fy) + '</span></span>' +
          '<span class="k129-dd-qty">vs ' + esc(shiftFy(fy, -1)) + '</span></label>';
      }).join('') || '<div style="padding:10px;font-size:11px;color:#64748b;">No FYs</div>';
      fyMenuHtml = '<div class="k129-dd-menu" data-k129-menu-box="1">' +
        '<div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#065f46;">Multi-Tick FY</span>' +
        '<span style="display:inline-flex;gap:4px;"><button type="button" class="k129-dd-act" data-k129-fy-act="ALL" style="background:#059669;color:#fff;">All</button>' +
        '<button type="button" class="k129-dd-act" data-k129-fy-act="CUR" style="background:#e2e8f0;color:#334155;">Latest</button></span></div>' +
        '<div class="k129-dd-list">' + fList + '</div></div>';
    }

    var halfMenuHtml = '';
    if (M129.openMenu === 'HALF') {
      var hList = halfDefs.map(function(h) {
        var chk = M129.selectedHalves.indexOf(h.id) !== -1;
        return '<label class="k129-dd-item' + (chk ? ' is-chk' : '') + '">' +
          '<span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-k129-halfchk="' + esc(h.id) + '"' + (chk ? ' checked' : '') + '><span>' + esc(h.label) + '</span></span>' +
          '</label>';
      }).join('');
      halfMenuHtml = '<div class="k129-dd-menu" data-k129-menu-box="1">' +
        '<div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#065f46;">Half Yearly (' + (M129.reportMode === 'SEASON' ? 'Season' : 'Financial') + ')</span>' +
        '<button type="button" class="k129-dd-act" data-k129-half-clr="1" style="background:#e2e8f0;color:#334155;">Clear</button></div>' +
        '<div class="k129-dd-list">' + hList + '</div></div>';
    }

    var qtrMenuHtml = '';
    if (M129.openMenu === 'QTR') {
      var qList = qtrDefs.map(function(q) {
        var chk = M129.selectedQuarters.indexOf(q.id) !== -1;
        return '<label class="k129-dd-item' + (chk ? ' is-chk' : '') + '">' +
          '<span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-k129-qtrchk="' + esc(q.id) + '"' + (chk ? ' checked' : '') + '><span>' + esc(q.label) + '</span></span>' +
          '</label>';
      }).join('');
      qtrMenuHtml = '<div class="k129-dd-menu" data-k129-menu-box="1">' +
        '<div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#065f46;">Quarter (' + (M129.reportMode === 'SEASON' ? 'Season' : 'Financial') + ')</span>' +
        '<button type="button" class="k129-dd-act" data-k129-qtr-clr="1" style="background:#e2e8f0;color:#334155;">Clear</button></div>' +
        '<div class="k129-dd-list">' + qList + '</div></div>';
    }

    var monMenuHtml = '';
    if (M129.openMenu === 'MONTH') {
      var qM = String(M129.menuSearch || '').trim().toLowerCase();
      var mList = per.candidateMonths.filter(function(m) { return !qM || m.toLowerCase().indexOf(qM) !== -1; }).map(function(m) {
        var chk = M129.selectedMonths.indexOf(m) !== -1;
        return '<label class="k129-dd-item' + (chk ? ' is-chk' : '') + '">' +
          '<span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-k129-monchk="' + esc(m) + '"' + (chk ? ' checked' : '') + '><span>' + esc(m) + '</span></span>' +
          '<span class="k129-dd-qty">vs ' + esc(shiftMon(m, -1)) + '</span></label>';
      }).join('') || '<div style="padding:10px;font-size:11px;color:#64748b;text-align:center;">No months in this filter</div>';
      monMenuHtml = '<div class="k129-dd-menu" data-k129-menu-box="1">' +
        '<div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#065f46;">Months (' + per.candidateMonths.length + ' matching)</span>' +
        '<button type="button" class="k129-dd-act" data-k129-mon-clr="1" style="background:#059669;color:#fff;">All Matching</button></div>' +
        '<input type="text" id="k129MenuSearchInp" class="k129-dd-search" value="' + esc(M129.menuSearch) + '" placeholder="🔍 Search Month...">' +
        '<div class="k129-dd-list">' + mList + '</div></div>';
    }

    var bodyHtml = '';
    if (!M129.groupHeader) {
      bodyHtml = '<div style="background:#fffbeb;border:2px dashed #f59e0b;border-radius:12px;padding:28px;text-align:center;color:#92400e;font-weight:800;">Is Brand / Data Type / Period ke liye koi header data available nahi hai.</div>';
    } else if (visRows.length === 0) {
      bodyHtml = '<div style="background:#fff;border:1.5px solid #cbd5e1;border-radius:12px;padding:28px;text-align:center;color:#64748b;font-weight:800;">' +
        esc(displayParty) + ' (' + esc(M129.brand) + ' • ' + esc(TYPE_LABELS_129[M129.dataType] || M129.dataType) + ') mein is period/filter ke liye koi record nahi mila.</div>';
    } else {
      var tblRowsHtml = visRows.map(function(r, idx) {
        var qSh = tot.cyQty > 0 ? ((r.cyQty / tot.cyQty) * 100) : 0;
        var vSh = tot.cyNet > 0 ? ((r.cyNet / tot.cyNet) * 100) : 0;
        var dp = r.cyMrp > 0 ? ((r.cyDisc / r.cyMrp) * 100).toFixed(2) : '0.00';
        var useV = (r.cyNet > 0 || r.lyNet > 0);
        return '<tr>' +
          '<td>' + (idx + 1) + '</td><td><b>' + esc(r.name) + '</b></td>' +
          '<td class="num" style="color:#0284c7;font-weight:800;">' + fmtI(r.cyNet) + '</td>' +
          '<td class="ly-td">' + fmtI(r.lyNet) + '</td>' +
          '<td class="num">' + growthBadge(r.cyNet, r.lyNet) + '</td>' +
          '<td style="text-align:center;">' + trendPillHtml129(useV ? r.cyNet : r.cyQty, useV ? r.lyNet : r.lyQty) + '</td>' +
          '<td class="num" style="font-weight:700;color:#4f46e5;">' + vSh.toFixed(1) + '%<span class="k97-share-bar"><span class="k97-share-fill" style="width:' + Math.min(100, vSh).toFixed(1) + '%;"></span></span></td>' +
          '<td class="num"><b>' + fmtQ(r.cyQty) + '</b></td>' +
          '<td class="ly-td">' + fmtQ(r.lyQty) + '</td>' +
          '<td class="num">' + growthBadge(r.cyQty, r.lyQty) + '</td>' +
          '<td class="num" style="color:#059669;font-weight:700;">' + qSh.toFixed(1) + '%</td>' +
          '<td class="num">' + fmtI(r.cyMrp) + '</td><td class="ly-td">' + fmtI(r.lyMrp) + '</td>' +
          '<td class="num" style="color:#dc2626;font-weight:700;">' + dp + '%</td>' +
        '</tr>';
      }).join('');

      var totUseV = (tot.cyNet > 0 || tot.lyNet > 0);
      var totRowHtml =
        '<tr class="total-row">' +
          '<td>Σ</td><td>TOTAL (' + visRows.length + ' Items)</td>' +
          '<td class="num" style="color:#0369a1;">' + fmtI(tot.cyNet) + '</td>' +
          '<td class="num">' + fmtI(tot.lyNet) + '</td>' +
          '<td class="num">' + growthBadge(tot.cyNet, tot.lyNet) + '</td>' +
          '<td style="text-align:center;">' + trendPillHtml129(totUseV ? tot.cyNet : tot.cyQty, totUseV ? tot.lyNet : tot.lyQty) + '</td>' +
          '<td class="num">100.0%</td>' +
          '<td class="num">' + fmtQ(tot.cyQty) + '</td>' +
          '<td class="num">' + fmtQ(tot.lyQty) + '</td>' +
          '<td class="num">' + growthBadge(tot.cyQty, tot.lyQty) + '</td>' +
          '<td class="num">100.0%</td>' +
          '<td class="num">' + fmtI(tot.cyMrp) + '</td><td class="num">' + fmtI(tot.lyMrp) + '</td>' +
          '<td class="num" style="color:#dc2626;">' + totDisPct + '%</td>' +
        '</tr>';

      function chartCardHtml(titleTxt, canvasId) {
        return '<div class="k97-chart-box">' +
          '<div class="k103-chart-head">' +
            '<div class="k97-chart-title">' + titleTxt + '</div>' +
            '<button type="button" class="k103-exp-btn" data-k103-exp-canvas="' + canvasId + '" data-k103-exp-title="' + esc(titleTxt.replace(/<[^>]+>/g, '')) + '" title="Expand Graph to Full Screen">⛶ Expand</button>' +
          '</div>' +
          '<div class="k97-canvas-wrap"><canvas id="' + canvasId + '"></canvas></div>' +
        '</div>';
      }

      bodyHtml =
        (isBrandWideSellIn ? '<div class="k129-sellin-note">📥 Note: Sell In (Company Purchase) distributor level par hota hai — isliye <b>' + esc(M129.brand) + '</b> ka complete Sell In Category breakdown dikhaya ja raha hai.</div>' : '') +
        '<div class="k97-kpi-strip">' +
          '<div class="k97-kpi-card"><div class="k97-kpi-lbl">💰 CY ' + valMetricTitle + '</div><div class="k97-kpi-val" style="color:#38bdf8;">' + fmtI(tot.cyNet) + '</div><div class="k97-kpi-sub"><span>LY: ' + fmtI(tot.lyNet) + '</span>' + growthBadge(tot.cyNet, tot.lyNet) + '</div></div>' +
          '<div class="k97-kpi-card"><div class="k97-kpi-lbl">📦 CY ' + qtyMetricTitle + '</div><div class="k97-kpi-val" style="color:#34d399;">' + fmtQ(tot.cyQty) + ' Pcs</div><div class="k97-kpi-sub"><span>LY: ' + fmtQ(tot.lyQty) + '</span>' + growthBadge(tot.cyQty, tot.lyQty) + '</div></div>' +
          '<div class="k97-kpi-card"><div class="k97-kpi-lbl">🏷️ CY MRP &amp; DISCOUNT</div><div class="k97-kpi-val" style="color:#fbbf24;">' + fmtI(tot.cyMrp) + '</div><div class="k97-kpi-sub"><span>Disc: ' + fmtI(tot.cyDisc) + ' (' + totDisPct + '%)</span></div></div>' +
          '<div class="k97-kpi-card"><div class="k97-kpi-lbl">🧩 ACTIVE ITEMS</div><div class="k97-kpi-val" style="color:#c4b5fd;">' + visRows.filter(function(x) { return x.cyQty > 0; }).length + ' / ' + visRows.length + '</div><div class="k97-kpi-sub">View: ' + esc(tblColHdr) + '</div></div>' +
        '</div>' +
        '<div class="k97-charts-grid">' +
          chartCardHtml('📊 1. ' + esc(chartHeadingLbl) + ' — CY vs LY Value (₹)', 'k97ChartValBar') +
          chartCardHtml('📦 2. ' + esc(chartHeadingLbl) + ' — CY vs LY Quantity (Pcs)', 'k97ChartQtyBar') +
          chartCardHtml('🍩 3. ' + esc(chartHeadingLbl) + ' — Share % (Top Selling)', 'k97ChartSharePie') +
          chartCardHtml('📈 4. ' + esc(chartHeadingLbl) + ' — Growth % vs Last Year', 'k97ChartGrowthBar') +
        '</div>' +
        '<div class="k129-tbl-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
            '<div style="font-size:13.5px;font-weight:900;color:#0f172a;">📋 Detailed ' + esc(chartHeadingLbl) + ' Breakdown (' + visRows.length + ' Rows)</div>' +
            '<input type="text" id="k129CatSearchInp" value="' + esc(M129.tableSearch) + '" placeholder="🔍 Search in table..." style="padding:6px 10px;border:1.5px solid #94a3b8;border-radius:7px;font-size:12px;width:230px;">' +
          '</div>' +
          '<div class="table-scroll" style="max-height:420px;">' +
            '<table><thead><tr>' +
              '<th>#</th><th>' + esc(tblColHdr) + '</th>' +
              '<th class="num">CY Value (₹)</th><th class="ly-th">LY Value (₹)</th><th class="ly-th">Val Gr %</th><th style="text-align:center;">Growth / De-Growth</th><th class="num">Val Share %</th>' +
              '<th class="num">CY Qty</th><th class="ly-th">LY Qty</th><th class="ly-th">Qty Gr %</th><th class="num">Qty Share %</th>' +
              '<th class="num">CY MRP</th><th class="ly-th">LY MRP</th><th class="num">CY Dis %</th>' +
            '</tr></thead><tbody>' + totRowHtml + tblRowsHtml + '</tbody></table>' +
          '</div>' +
        '</div>';
    }

    var activeId = document.activeElement ? document.activeElement.id : '';
    var caret = (activeId === 'k129CatSearchInp' || activeId === 'k129MenuSearchInp') ? (document.activeElement.selectionStart || 0) : -1;
    var hasDrill = (M129.selectedItems.length > 0 || !!M129.splitHeader || M129.selectedUnits.length > 0 || M129.trendFilter !== 'ALL');

    var tillBtnLabel = M129.tillDate
      ? ('Till Date (' + per.tillDateSpec.shortTag + ')')
      : 'Till Date (Full Data)';

    modalRoot.innerHTML =
      '<div class="fs-modal-backdrop" data-k129-backdrop="1">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div class="k129-head-left">' +
              '<div style="font-size:17px;font-weight:900;">📊 Category Sale Analytics — ' + esc(entityTitle) + '</div>' +
              '<div style="font-size:11.5px;color:#cbd5e1;margin-top:3px;">Brand: <b style="color:#fff;">' + esc(M129.brand) + '</b> | Data: <b style="color:#fde68a;">' + esc(TYPE_LABELS_129[M129.dataType] || M129.dataType) + '</b> | Period: <b style="color:#6ee7b7;">' + esc(per.title) + '</b></div>' +
            '</div>' +
            '<div class="k129-head-mid">' +
              '<div class="k129-pill-grp"><span class="k129-grp-lbl">Brand:</span>' + brandBtnsHtml + '</div>' +
              '<span class="k129-vdiv"></span>' +
              '<div class="k129-pill-grp"><span class="k129-grp-lbl">Type:</span>' + typeBtnsHtml + '</div>' +
            '</div>' +
            '<button type="button" data-k129-close="1" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;flex-shrink:0;">✖ Close</button>' +
          '</div>' +
          '<div class="k129-ctrl-bar">' +
            '<div class="k129-ctrl-row">' +
              '<span class="k129-ctrl-lbl">📊 Group:</span>' +
              '<select id="k129GroupSel" class="k129-sel">' + grpOptsHtml + '</select>' +
              '<div class="k129-dd-wrap">' +
                '<button type="button" class="k129-dd-btn' + (M129.selectedItems.length > 0 ? ' is-item-on' : '') + '" data-k129-toggle-menu="ITEM">' + esc(itemBtnTxt) + '</button>' +
                itemMenuHtml +
              '</div>' +
              '<span class="k129-ctrl-lbl">🔀 Detail / Split By:</span>' +
              '<select id="k129SplitSel" class="k129-sel is-split">' + splitOptsHtml + '</select>' +
              (!isBrandWideSellIn && allPartiesSorted.length > 0
                ? '<div class="k129-dd-wrap"><button type="button" class="' + partyBtnCls + '" data-k129-toggle-menu="PARTY" title="Switch Party directly from here">' + esc(partyBtnTxt) + '</button>' + partyMenuHtml + '</div>'
                : '') +
              (allPartyUnits.length > 0 && !isBrandWideSellIn
                ? '<div class="k129-dd-wrap"><button type="button" class="' + unitBtnCls + '" data-k129-toggle-menu="UNIT">' + esc(unitBtnTxt) + '</button>' + unitMenuHtml + '</div>'
                : '') +
              (!isBrandWideSellIn
                ? '<div class="k129-trend-grp" title="Filter Party Name & Unit/Location by Growth or De-Growth">' +
                    '<button type="button" class="k129-trend-btn' + (M129.trendFilter === 'ALL' ? ' is-all-on' : '') + '" data-k129-trend="ALL">All (' + allPartiesSorted.length + ')</button>' +
                    '<button type="button" class="k129-trend-btn' + (M129.trendFilter === 'GROWTH' ? ' is-grow-on' : '') + '" data-k129-trend="GROWTH">📈 Growth (' + growParties.length + ')</button>' +
                    '<button type="button" class="k129-trend-btn' + (M129.trendFilter === 'DEGROWTH' ? ' is-down-on' : '') + '" data-k129-trend="DEGROWTH">📉 De-Growth (' + downParties.length + ')</button>' +
                  '</div>'
                : '') +
              (hasDrill ? '<button type="button" class="k129-reset-chip" data-k129-reset-drill="1">✖ Reset Filter</button>' : '') +
            '</div>' +
            '<div class="k129-ctrl-row">' +
              '<span class="k129-ctrl-lbl">🗓️ Period:</span>' +
              '<select id="k129ReportModeSel" class="k129-sel is-mode" title="Switch between Financial Report & Season Report">' +
                '<option value="FINANCIAL"' + (M129.reportMode === 'FINANCIAL' ? ' selected' : '') + '>📊 Financial Report</option>' +
                '<option value="SEASON"' + (M129.reportMode === 'SEASON' ? ' selected' : '') + '>🌤️ Season Report</option>' +
              '</select>' +
              '<div class="k129-dd-wrap">' +
                '<button type="button" class="k129-dd-btn is-active" data-k129-toggle-menu="FY">' + esc(fyBtnTxt) + '</button>' +
                fyMenuHtml +
              '</div>' +
              '<div class="k129-dd-wrap">' +
                '<button type="button" class="k129-dd-btn' + (M129.selectedHalves.length > 0 ? ' is-active' : '') + '" data-k129-toggle-menu="HALF">' + esc(halfBtnTxt) + '</button>' +
                halfMenuHtml +
              '</div>' +
              '<div class="k129-dd-wrap">' +
                '<button type="button" class="k129-dd-btn' + (M129.selectedQuarters.length > 0 ? ' is-active' : '') + '" data-k129-toggle-menu="QTR">' + esc(qtrBtnTxt) + '</button>' +
                qtrMenuHtml +
              '</div>' +
              '<div class="k129-dd-wrap">' +
                '<button type="button" class="k129-dd-btn' + (M129.selectedMonths.length > 0 ? ' is-active' : '') + '" data-k129-toggle-menu="MONTH">' + esc(monBtnTxt) + '</button>' +
                monMenuHtml +
              '</div>' +
              '<label class="k129-till-btn' + (M129.tillDate ? ' is-on' : '') + '" title="Ticked = Till Date calculation (CY vs LY same days). Untick = Full Period Data">' +
                '<input type="checkbox" id="k129TillDateChk"' + (M129.tillDate ? ' checked' : '') + '>' +
                '<span>' + esc(tillBtnLabel) + '</span>' +
              '</label>' +
              '<span class="k129-period-tag">Active: ' + esc(per.title) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' + bodyHtml + '</div>' +
        '</div>' +
      '</div>';

    if (M129.groupHeader && visRows.length > 0) {
      setTimeout(function() { mountCat4Charts129(visRows); }, 20);
    }
    if (caret >= 0 && activeId) {
      var elF = document.getElementById(activeId);
      if (elF) { elF.focus(); try { elF.setSelectionRange(caret, caret); } catch (e) {} }
    }
  }

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var openBtn = t.closest('[data-k97-open-cat="1"]');
    if (openBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();

      var initBrand = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
      var initType  = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
      var initMonth = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';

      var sc = openBtn.getAttribute('data-scope') || 'PARTY';
      var pt = openBtn.getAttribute('data-party') || '';
      var un = openBtn.getAttribute('data-unit') || '';

      M129.open = true;
      M129.scope = sc;
      M129.party = pt;
      M129.unit  = un;
      M129.brand = initBrand;
      M129.dataType = initType;
      M129.groupHeader = '';
      M129.selectedItems = [];
      M129.splitHeader = '';
      M129.selectedUnits = (sc === 'UNIT' && un) ? [un] : [];
      M129.reportMode = 'FINANCIAL';
      M129.selectedHalves = [];
      M129.selectedQuarters = [];
      M129.tillDate = true;     // Always default SELECTED (Ticked) on open
      M129.trendFilter = 'ALL';
      M129.openMenu = '';
      M129.menuSearch = '';
      M129.tableSearch = '';

      if (initMonth.indexOf('FULL_FY::') === 0) {
        M129.selectedFys = [initMonth.slice(9)];
        M129.selectedMonths = [];
      } else if (parseMon(initMonth)) {
        M129.selectedFys = [monToFy(initMonth)];
        M129.selectedMonths = [initMonth];
      } else {
        M129.selectedFys = [];
        M129.selectedMonths = [];
      }

      renderCatSaleModal129();
      return;
    }

    if (!M129.open) return;
    if (t.closest('[data-k103-exp-canvas]')) return;

    if (t.closest('[data-k129-close="1"]') || t.getAttribute('data-k129-backdrop') === '1') {
      ev.preventDefault(); ev.stopPropagation();
      closeModal129();
      return;
    }

    var brandBtn = t.closest('[data-k129-brand]');
    if (brandBtn) {
      ev.preventDefault(); ev.stopPropagation();
      M129.brand = brandBtn.getAttribute('data-k129-brand') || M129.brand;
      M129.selectedUnits = [];
      M129.openMenu = '';
      renderCatSaleModal129();
      return;
    }

    var typeBtn = t.closest('[data-k129-dtype]');
    if (typeBtn) {
      ev.preventDefault(); ev.stopPropagation();
      M129.dataType = typeBtn.getAttribute('data-k129-dtype') || 'TERTIARY';
      M129.openMenu = '';
      renderCatSaleModal129();
      return;
    }

    var trendBtn = t.closest('[data-k129-trend]');
    if (trendBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var nextTr = trendBtn.getAttribute('data-k129-trend') || 'ALL';
      M129.trendFilter = (M129.trendFilter === nextTr && nextTr !== 'ALL') ? 'ALL' : nextTr;
      M129.selectedUnits = [];
      M129.openMenu = '';
      renderCatSaleModal129();
      return;
    }

    var pickPartyEl = t.closest('[data-k129-pick-party]');
    if (pickPartyEl) {
      ev.preventDefault(); ev.stopPropagation();
      var nextParty = pickPartyEl.getAttribute('data-k129-pick-party') || '';
      if (nextParty) {
        M129.party = nextParty;
        M129.scope = 'PARTY';
        M129.unit = '';
        M129.selectedUnits = [];
      }
      M129.openMenu = '';
      M129.menuSearch = '';
      renderCatSaleModal129();
      return;
    }

    var menuTog = t.closest('[data-k129-toggle-menu]');
    if (menuTog) {
      ev.preventDefault(); ev.stopPropagation();
      var mk = menuTog.getAttribute('data-k129-toggle-menu');
      M129.openMenu = (M129.openMenu === mk) ? '' : mk;
      M129.menuSearch = '';
      renderCatSaleModal129();
      return;
    }

    if (t.closest('[data-k129-reset-drill="1"]')) {
      ev.preventDefault(); ev.stopPropagation();
      M129.selectedItems = [];
      M129.splitHeader = '';
      M129.selectedUnits = [];
      M129.trendFilter = 'ALL';
      M129.openMenu = '';
      renderCatSaleModal129();
      return;
    }

    if (t.closest('[data-k129-item-clr="1"]')) { ev.preventDefault(); ev.stopPropagation(); M129.selectedItems = []; renderCatSaleModal129(); return; }
    if (t.closest('[data-k129-unit-clr="1"]')) { ev.preventDefault(); ev.stopPropagation(); M129.selectedUnits = []; renderCatSaleModal129(); return; }
    if (t.closest('[data-k129-half-clr="1"]')) { ev.preventDefault(); ev.stopPropagation(); M129.selectedHalves = []; M129.selectedMonths = []; renderCatSaleModal129(); return; }
    if (t.closest('[data-k129-qtr-clr="1"]'))  { ev.preventDefault(); ev.stopPropagation(); M129.selectedQuarters = []; M129.selectedMonths = []; renderCatSaleModal129(); return; }
    if (t.closest('[data-k129-mon-clr="1"]'))  { ev.preventDefault(); ev.stopPropagation(); M129.selectedMonths = []; renderCatSaleModal129(); return; }

    var fyAct = t.closest('[data-k129-fy-act]');
    if (fyAct) {
      ev.preventDefault(); ev.stopPropagation();
      var ds = getBrandDs129(M129.dataType, M129.brand);
      var av = getAvailableFysAndMonthsForDs129(ds);
      M129.selectedFys = (fyAct.getAttribute('data-k129-fy-act') === 'ALL') ? av.fys.slice() : (av.fys[0] ? [av.fys[0]] : []);
      M129.selectedMonths = [];
      renderCatSaleModal129();
      return;
    }

    if (M129.openMenu && !t.closest('[data-k129-menu-box="1"]')) {
      M129.openMenu = '';
      renderCatSaleModal129();
    }
  }, true);

  document.addEventListener('change', function(ev) {
    if (!M129.open) return;
    var el = ev.target;
    if (!el) return;

    if (el.id === 'k129TillDateChk') {
      ev.stopPropagation();
      M129.tillDate = !!el.checked;
      M129.openMenu = '';
      renderCatSaleModal129();
      return;
    }

    if (el.id === 'k129GroupSel') {
      ev.stopPropagation();
      M129.groupHeader = el.value || '';
      M129.selectedItems = [];
      if (normUp(M129.splitHeader) === normUp(M129.groupHeader)) M129.splitHeader = '';
      M129.openMenu = '';
      renderCatSaleModal129();
      return;
    }

    if (el.id === 'k129SplitSel') {
      ev.stopPropagation();
      M129.splitHeader = el.value || '';
      M129.openMenu = '';
      renderCatSaleModal129();
      return;
    }

    if (el.id === 'k129ReportModeSel') {
      ev.stopPropagation();
      M129.reportMode = el.value || 'FINANCIAL';
      M129.selectedHalves = [];
      M129.selectedQuarters = [];
      M129.selectedMonths = [];
      M129.openMenu = '';
      renderCatSaleModal129();
      return;
    }

    var itemVal = el.getAttribute('data-k129-itemchk');
    if (itemVal !== null) {
      ev.stopPropagation();
      var s1 = new Set(M129.selectedItems);
      if (el.checked) s1.add(itemVal); else s1.delete(itemVal);
      M129.selectedItems = Array.from(s1);
      renderCatSaleModal129();
      return;
    }

    var unitVal = el.getAttribute('data-k129-unitchk');
    if (unitVal !== null) {
      ev.stopPropagation();
      var sU = new Set(M129.selectedUnits);
      if (el.checked) sU.add(unitVal); else sU.delete(unitVal);
      M129.selectedUnits = Array.from(sU);
      renderCatSaleModal129();
      return;
    }

    var fyVal = el.getAttribute('data-k129-fychk');
    if (fyVal !== null) {
      ev.stopPropagation();
      var sF = new Set(M129.selectedFys);
      if (el.checked) sF.add(fyVal); else if (sF.size > 1) sF.delete(fyVal);
      M129.selectedFys = Array.from(sF);
      M129.selectedMonths = [];
      renderCatSaleModal129();
      return;
    }

    var halfVal = el.getAttribute('data-k129-halfchk');
    if (halfVal !== null) {
      ev.stopPropagation();
      var sH = new Set(M129.selectedHalves);
      if (el.checked) sH.add(halfVal); else sH.delete(halfVal);
      M129.selectedHalves = Array.from(sH);
      M129.selectedQuarters = [];
      M129.selectedMonths = [];
      renderCatSaleModal129();
      return;
    }

    var qtrVal = el.getAttribute('data-k129-qtrchk');
    if (qtrVal !== null) {
      ev.stopPropagation();
      var sQ = new Set(M129.selectedQuarters);
      if (el.checked) sQ.add(qtrVal); else sQ.delete(qtrVal);
      M129.selectedQuarters = Array.from(sQ);
      M129.selectedMonths = [];
      renderCatSaleModal129();
      return;
    }

    var monVal = el.getAttribute('data-k129-monchk');
    if (monVal !== null) {
      ev.stopPropagation();
      var sM = new Set(M129.selectedMonths);
      if (el.checked) sM.add(monVal); else sM.delete(monVal);
      M129.selectedMonths = Array.from(sM);
      renderCatSaleModal129();
      return;
    }
  }, true);

  document.addEventListener('input', function(ev) {
    if (!M129.open || !ev.target) return;
    if (ev.target.id === 'k129CatSearchInp') {
      ev.stopPropagation();
      M129.tableSearch = ev.target.value || '';
      renderCatSaleModal129();
    } else if (ev.target.id === 'k129MenuSearchInp') {
      ev.stopPropagation();
      M129.menuSearch = ev.target.value || '';
      renderCatSaleModal129();
    }
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && M129.open) {
      var exp = document.getElementById('kritoCatChartExpandRootV16103');
      if (exp && exp.classList.contains('is-open')) return;
      if (M129.openMenu) {
        M129.openMenu = '';
        renderCatSaleModal129();
      } else {
        closeModal129();
      }
    }
  });
})();

/* ===== BLOCK S093_installZeroBlinkAndFullPageHeaderSyncV16133 ===== */
(function installZeroBlinkAndFullPageHeaderSyncV16133() {

  if (window._kritoV16133Installed) return;
  window._kritoV16133Installed = true;
  window._kritoV16132Installed = true;
  window._kritoV16131Installed = true;
  window._kritoV16130FySyncInstalled = true;

  var sp133 = new URLSearchParams(window.location.search || '');
  if (sp133.get('ba') === '1' || sp133.has('ba_unit') || sp133.has('unit_name')) return;

  // =========================================================================
  // 1. PERMANENT ZERO-BLINK: STOP 1-SEC #liveTimerText CHILDLIST MUTATION STORM
  //    + GPU-LOCK STICKY SUBTOTAL ROW SO CHROME NEVER BLANKS CELLS!
  // =========================================================================
  if (!document.getElementById('kritoV16133Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16133Css';
    st.textContent = [
      'table.k117-excel-tbl > thead > tr.k117-excel-sub-row > td{transform:translateZ(0);-webkit-transform:translateZ(0);backface-visibility:hidden;will-change:transform;}',
      'table.k117-excel-tbl > tbody > tr.k133-fyonly-row > td{background:#f8fafc !important;}',
      'table.k117-excel-tbl > tbody > tr.k133-fyonly-row > td.k117-frz-col{background:#f1f5f9 !important;}',
      '.k133-fy-badge{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:5px;font-size:9.5px;font-weight:800;background:#e0e7ff;color:#3730a3;border:1px solid #a5b4fc;vertical-align:middle;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function installSilentCountdownTimer133() {
    try {
      if (typeof TIMER_INTERVAL !== 'undefined' && TIMER_INTERVAL) {
        clearInterval(TIMER_INTERVAL);
        TIMER_INTERVAL = null;
      }
      window.start30SecCountdownLoop = function() {
        if (typeof TIMER_INTERVAL !== 'undefined' && TIMER_INTERVAL) clearInterval(TIMER_INTERVAL);
        TIMER_INTERVAL = setInterval(function() {
          if (typeof IS_FETCHING_NOW !== 'undefined' && IS_FETCHING_NOW) return;
          if (typeof TIMER_SECONDS === 'undefined') return;
          TIMER_SECONDS--;
          var el = document.getElementById('liveTimerText');
          var txt = (TIMER_SECONDS <= 0) ? '🔄 Syncing...' : (TIMER_SECONDS + 's');
          if (el) {
            if (el.firstChild && el.firstChild.nodeType === 3 && el.childNodes.length === 1) {
              if (el.firstChild.nodeValue !== txt) el.firstChild.nodeValue = txt;
            } else {
              el.textContent = txt;
            }
          }
          if (TIMER_SECONDS <= 0) {
            TIMER_SECONDS = 30;
            if (typeof fetchLiveReportData === 'function') fetchLiveReportData(true);
          }
        }, 1000);
      };
      window.start30SecCountdownLoop();
    } catch (e) {}
  }
  installSilentCountdownTimer133();

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var MON_SHORT = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var ALLOWED_HERO_DT = { TERTIARY: true, SELL_IN: true, SELL_OUT: true };
  var SHORT_STATE = {
    'Jammu & Kashmir': 'J&K', 'Himachal Pradesh': 'Himachal', 'Uttar Pradesh': 'UP',
    'Uttarakhand': 'UK', 'Madhya Pradesh': 'MP', 'West Bengal': 'WB',
    'Delhi / NCR': 'Delhi', 'Other / Unmapped': 'Other'
  };

  var isSyncing133 = false;
  var bundleCacheKey133 = '', bundleCacheVal133 = null;

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s).replace(/[-–—]?\s*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)\s*$/g, '').replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function parseNum(str) {
    var m = String(str || '').replace(/[₹,%\s]/g, '').trim().match(/-?\d+(?:\.\d+)?/);
    return m ? (parseFloat(m[0]) || 0) : 0;
  }
  function daysInMon(yr, m1) { return new Date(yr, m1, 0).getDate(); }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftMon(pk, dy) { var p = parseMon(pk); return p ? (p.mon3 + '-' + (p.year + dy)) : ''; }
  function fyStartYr(fy) { var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); return m ? parseInt(m[1], 10) : 0; }
  function shiftFy(fy, dy) { var s = fyStartYr(fy); return s ? ((s + dy) + '-' + pad2((s + dy + 1) % 100)) : ''; }
  function fyMonths(fy) {
    var s = fyStartYr(fy); if (!s) return [];
    return ['APR-' + s, 'MAY-' + s, 'JUN-' + s, 'JUL-' + s, 'AUG-' + s, 'SEP-' + s, 'OCT-' + s, 'NOV-' + s, 'DEC-' + s, 'JAN-' + (s + 1), 'FEB-' + (s + 1), 'MAR-' + (s + 1)];
  }
  function getYesterdayCut(refMonth) {
    var p = parseMon(refMonth);
    if (!p) return { day: 31, totalDays: 31, isClosed: true, monShort: '' };
    var totD = daysInMon(p.year, p.monNum);
    var now = new Date(), ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    if (p.year < ny || (p.year === ny && p.monNum < nm)) {
      return { day: totD, totalDays: totD, isClosed: true, monShort: MON_SHORT[p.monNum] };
    }
    var day = (p.year === ny && p.monNum === nm) ? Math.max(1, Math.min(nd - 1, totD)) : 1;
    return { day: day, totalDays: totD, isClosed: false, monShort: MON_SHORT[p.monNum] };
  }
  function getCaseEntry(obj, key) {
    if (!obj || !key) return null;
    if (obj[key] !== undefined) return obj[key];
    var ku = normUp(key), ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) if (normUp(ks[i]) === ku) return obj[ks[i]];
    return null;
  }
  function getCleanTh(th) {
    if (!th) return '';
    var raw = th.getAttribute('data-k105-label') || th.getAttribute('data-orig-title-v1624') || th.getAttribute('data-orig-title-v1626') || th.textContent || '';
    return raw.replace(/❄️|Frozen|Freeze|📌/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
  }
  function growthBadgeHtml(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function heroPctBadgeHtml(cy, ly, hasLy) {
    if (!hasLy) return '';
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="krito-ly4-pct-v1648 is-pos">NEW</span>';
    if (l <= 0) return '<span class="krito-ly4-pct-v1648 is-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    var cls = p > 0.05 ? 'is-pos' : (p < -0.05 ? 'is-neg' : 'is-flat');
    return '<span class="krito-ly4-pct-v1648 ' + cls + '">' + (p > 0.05 ? '▲ +' : (p < -0.05 ? '▼ ' : '')) + p.toFixed(1) + '%</span>';
  }
  function setCellValQuiet(td, txt, isZero, colorCss) {
    if (!td) return;
    var wantHtml = isZero
      ? ('<span style="color:#94a3b8;">' + txt + '</span>')
      : (colorCss ? ('<b style="color:' + colorCss + ';">' + txt + '</b>') : ('<b>' + txt + '</b>'));
    if (td.innerHTML !== wantHtml) td.innerHTML = wantHtml;
  }

  function getActiveDt133() {
    return (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
  }
  function getBrandDs133() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = getActiveDt133();
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? String(ACTIVE_BRAND) : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    return null;
  }

  function getActiveHeroHeader133(ds) {
    var sel = document.getElementById('kritoHeroHdrSelV1649');
    if (sel && sel.value) return sel.value;
    try {
      var saved = localStorage.getItem('krito_hero_ly_header_v1649');
      if (saved) return saved;
    } catch (e) {}
    if (ds) {
      var ks = Object.keys(ds);
      for (var i = 0; i < ks.length; i++) {
        var p = ds[ks[i]];
        if (p && p.attributes) {
          var g5 = Object.keys(p.attributes).find(function(h) {
            var u = normUp(h);
            return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5';
          });
          if (g5) return g5;
        }
      }
    }
    return 'ALL_WITH_PROMO';
  }

  function getAllowedSet133(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s41 = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s41 instanceof Set && s41.size > 0) return s41;
    }
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues) {
      var arr = getCaseEntry(ACTIVE_LINK.allowedHeaderValues, headerName);
      if (Array.isArray(arr) && arr.length > 0) {
        var unchk = (typeof UNCHECKED_ATTR_VALS !== 'undefined' && UNCHECKED_ATTR_VALS)
          ? getCaseEntry(UNCHECKED_ATTR_VALS, headerName) : null;
        var s = new Set();
        arr.forEach(function(v) {
          if (!(unchk instanceof Set) || !unchk.has(v)) s.add(normUp(v));
        });
        if (s.size > 0) return s;
      }
    }
    return null;
  }

  function isSubValAllowed133(v, allowSet) {
    var vu = normUp(v);
    if (allowSet instanceof Set) return allowSet.has(vu);
    return vu.indexOf('PROMO') === -1;
  }

  function getActiveGlobalFilter133() {
    var cl = document.getElementById('kritoGfClusterSelV1637');
    var pt = document.getElementById('kritoGfPartyInpV1637');
    var clUp = cl ? String(cl.value || '').trim().toUpperCase() : '';
    var ptLow = pt ? String(pt.value || '').trim().toLowerCase() : '';
    return { clusterUp: clUp, partyLow: ptLow, active: !!(clUp || ptLow) };
  }

  function passesGlobalFilter133(party, mgr, flt) {
    if (!flt || !flt.active) return true;
    if (flt.clusterUp && String(mgr || '').trim().toUpperCase() !== flt.clusterUp) return false;
    if (flt.partyLow && String(party || '').toLowerCase().indexOf(flt.partyLow) === -1) return false;
    return true;
  }

  // Exact period sum { qty, net, mrp, disc, hasData } strictly matching the selected Hero Header!
  function sumPeriodByHeader133(pObj, headerName, flt) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!pObj) return out;
    var hasFlt = !!(flt && flt.active);
    var isFull = (!headerName || headerName === 'ALL_WITH_PROMO');

    if (isFull) {
      if (!hasFlt) {
        var gt = pObj.grandTotal || pObj.summary;
        if (gt) return { qty: Number(gt.qty) || 0, net: Number(gt.net) || 0, mrp: Number(gt.mrp) || 0, disc: Number(gt.disc) || 0, hasData: true };
      }
      if (Array.isArray(pObj.stores)) {
        for (var i = 0; i < pObj.stores.length; i++) {
          var st = pObj.stores[i];
          if (!st || !passesGlobalFilter133(st.party, st.manager, flt)) continue;
          out.qty += Number(st.qty) || 0; out.net += Number(st.net) || 0;
          out.mrp += Number(st.mrp) || 0; out.disc += Number(st.disc) || 0;
          out.hasData = true;
        }
      }
      return out;
    }

    var allowSet = getAllowedSet133(headerName);
    if (!hasFlt) {
      var aObj = pObj.attributes ? getCaseEntry(pObj.attributes, headerName) : null;
      if (aObj && aObj.totalsMetrics) {
        Object.keys(aObj.totalsMetrics).forEach(function(v) {
          if (!isSubValAllowed133(v, allowSet)) return;
          var arr = aObj.totalsMetrics[v];
          if (!Array.isArray(arr)) return;
          out.qty += Number(arr[0]) || 0; out.net += Number(arr[1]) || 0;
          out.mrp += Number(arr[2]) || 0; out.disc += Number(arr[3]) || 0;
          out.hasData = true;
        });
        if (out.hasData) return out;
      }
    }

    // Filtered or fallback via per-party map
    var pMap = indexPeriodByParty133(pObj, headerName);
    Object.keys(pMap).forEach(function(cp) {
      var r = pMap[cp];
      if (!passesGlobalFilter133(r.party, r.manager, flt)) return;
      out.qty += r.qty; out.net += r.net; out.mrp += r.mrp; out.disc += r.disc;
      out.hasData = true;
    });
    return out;
  }

  function sumPeriodDailyTill133(pk, pObj, maxDay, headerName, flt) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    var p = parseMon(pk); if (!p || !pObj) return out;
    if (!pObj.daily || !Array.isArray(pObj.daily.r)) return sumPeriodByHeader133(pObj, headerName, flt);

    var ym = p.year + '-' + pad2(p.monNum) + '-';
    var pDict = pObj.daily.p || [], cDict = pObj.daily.c || [];
    var hasFlt = !!(flt && flt.active);

    for (var ri = 0; ri < pObj.daily.r.length; ri++) {
      var dr = pObj.daily.r[ri], iso = String(dr[0] || '');
      if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
      var dd = parseInt(iso.slice(8, 10), 10);
      if (dd < 1 || dd > maxDay) continue;
      if (!hasFlt) {
        out.qty += Number(dr[2]) || 0; out.net += Number(dr[3]) || 0;
        out.mrp += Number(dr[4]) || 0; out.disc += Number(dr[5]) || 0;
        out.hasData = true;
      } else {
        var ents = Array.isArray(dr[6]) ? dr[6] : [];
        for (var e = 0; e < ents.length; e++) {
          var pn = pDict[ents[e][0]] || '', cn = cDict[ents[e][1]] || 'Unassigned';
          if (!passesGlobalFilter133(pn, cn, flt)) continue;
          out.qty += Number(ents[e][2]) || 0; out.net += Number(ents[e][3]) || 0;
          out.mrp += Number(ents[e][4]) || 0; out.disc += Number(ents[e][5]) || 0;
          out.hasData = true;
        }
      }
    }

    if (out.hasData && headerName && headerName !== 'ALL_WITH_PROMO') {
      var fullAll = sumPeriodByHeader133(pObj, 'ALL_WITH_PROMO', flt);
      var fullHdr = sumPeriodByHeader133(pObj, headerName, flt);
      if (fullAll.hasData && fullHdr.hasData) {
        if (fullAll.qty > 0) out.qty = out.qty * (fullHdr.qty / fullAll.qty);
        if (fullAll.net > 0) out.net = out.net * (fullHdr.net / fullAll.net);
        if (fullAll.mrp > 0) out.mrp = out.mrp * (fullHdr.mrp / fullAll.mrp);
        if (fullAll.disc > 0) out.disc = out.disc * (fullHdr.disc / fullAll.disc);
      }
    }
    return out;
  }

  function indexPeriodByParty133(pObj, headerName) {
    var byComp = {};
    if (!pObj) return byComp;

    var metaByComp = {};
    if (Array.isArray(pObj.stores)) {
      for (var s = 0; s < pObj.stores.length; s++) {
        var st = pObj.stores[s]; if (!st || !st.party) continue;
        var c0 = comp(st.party);
        if (!metaByComp[c0]) metaByComp[c0] = { party: st.party, manager: st.manager || 'Unassigned', qty: 0, net: 0, mrp: 0, disc: 0 };
        metaByComp[c0].qty += Number(st.qty) || 0;
        metaByComp[c0].net += Number(st.net) || 0;
        metaByComp[c0].mrp += Number(st.mrp) || 0;
        metaByComp[c0].disc += Number(st.disc) || 0;
      }
    }

    if (!headerName || headerName === 'ALL_WITH_PROMO') {
      Object.keys(metaByComp).forEach(function(c) {
        var m = metaByComp[c];
        byComp[c] = { party: m.party, manager: m.manager, qty: m.qty, net: m.net, mrp: m.mrp, disc: m.disc };
      });
      return byComp;
    }

    var allowSet = getAllowedSet133(headerName);

    if (pObj.cube && Array.isArray(pObj.cube.h) && Array.isArray(pObj.cube.r)) {
      var ci = pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(headerName); });
      if (ci !== -1) {
        var pDict = pObj.cube.p || [], vDict = pObj.cube.v[ci] || [], off = 1 + pObj.cube.h.length;
        var allowedIdx = new Set();
        for (var vi = 0; vi < vDict.length; vi++) if (isSubValAllowed133(vDict[vi], allowSet)) allowedIdx.add(vi);
        for (var ri = 0; ri < pObj.cube.r.length; ri++) {
          var tup = pObj.cube.r[ri];
          if (!allowedIdx.has(tup[1 + ci])) continue;
          var pNm = pDict[tup[0]] || ''; if (!pNm) continue;
          var cp = comp(pNm);
          if (!byComp[cp]) {
            var mm = metaByComp[cp];
            byComp[cp] = { party: mm ? mm.party : pNm, manager: mm ? mm.manager : 'Unassigned', qty: 0, net: 0, mrp: 0, disc: 0 };
          }
          byComp[cp].qty += Number(tup[off]) || 0;
          byComp[cp].net += Number(tup[off + 1]) || 0;
          byComp[cp].mrp += Number(tup[off + 2]) || 0;
          byComp[cp].disc += Number(tup[off + 3]) || 0;
        }
        if (Object.keys(byComp).length > 0) return byComp;
      }
    }

    var aObj = pObj.attributes ? getCaseEntry(pObj.attributes, headerName) : null;
    if (aObj && aObj.byStore) {
      Object.keys(metaByComp).forEach(function(cp) {
        var mm = metaByComp[cp];
        var stAttr = getCaseEntry(aObj.byStore, mm.party);
        if (!stAttr) {
          var bsKs = Object.keys(aObj.byStore);
          for (var bk = 0; bk < bsKs.length; bk++) {
            if (comp(bsKs[bk]) === cp) { stAttr = aObj.byStore[bsKs[bk]]; break; }
          }
        }
        if (!stAttr) return;
        var pq = 0;
        Object.keys(stAttr).forEach(function(v) { if (isSubValAllowed133(v, allowSet)) pq += Number(stAttr[v]) || 0; });
        var ratio = mm.qty > 0 ? Math.min(1, Math.max(0, pq / mm.qty)) : 0;
        byComp[cp] = { party: mm.party, manager: mm.manager, qty: pq, net: mm.net * ratio, mrp: mm.mrp * ratio, disc: mm.disc * ratio };
      });
      if (Object.keys(byComp).length > 0) return byComp;
    }

    Object.keys(metaByComp).forEach(function(c) {
      var m = metaByComp[c];
      byComp[c] = { party: m.party, manager: m.manager, qty: m.qty, net: m.net, mrp: m.mrp, disc: m.disc };
    });
    return byComp;
  }

  function indexDailyTillByParty133(pk, pObj, maxDay, headerName) {
    var byComp = {};
    var p = parseMon(pk); if (!p || !pObj) return byComp;
    if (!pObj.daily || !Array.isArray(pObj.daily.p) || !Array.isArray(pObj.daily.r)) {
      return indexPeriodByParty133(pObj, headerName);
    }
    var ym = p.year + '-' + pad2(p.monNum) + '-';
    var pDict = pObj.daily.p, cDict = pObj.daily.c || [];
    for (var ri = 0; ri < pObj.daily.r.length; ri++) {
      var dr = pObj.daily.r[ri], iso = String(dr[0] || '');
      if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
      var dd = parseInt(iso.slice(8, 10), 10);
      if (dd < 1 || dd > maxDay) continue;
      var ents = Array.isArray(dr[6]) ? dr[6] : [];
      for (var e = 0; e < ents.length; e++) {
        var pNm = pDict[ents[e][0]] || ''; if (!pNm) continue;
        var cp = comp(pNm);
        if (!byComp[cp]) byComp[cp] = { party: pNm, manager: cDict[ents[e][1]] || 'Unassigned', qty: 0, net: 0, mrp: 0, disc: 0 };
        byComp[cp].qty += Number(ents[e][2]) || 0;
        byComp[cp].net += Number(ents[e][3]) || 0;
        byComp[cp].mrp += Number(ents[e][4]) || 0;
        byComp[cp].disc += Number(ents[e][5]) || 0;
      }
    }
    if (headerName && headerName !== 'ALL_WITH_PROMO') {
      var fullAll = indexPeriodByParty133(pObj, 'ALL_WITH_PROMO');
      var fullHdr = indexPeriodByParty133(pObj, headerName);
      Object.keys(byComp).forEach(function(cp) {
        var fa = fullAll[cp], fh = fullHdr[cp];
        if (fa && fh) {
          if (fa.qty > 0) byComp[cp].qty = byComp[cp].qty * (fh.qty / fa.qty);
          if (fa.net > 0) byComp[cp].net = byComp[cp].net * (fh.net / fa.net);
          if (fa.mrp > 0) byComp[cp].mrp = byComp[cp].mrp * (fh.mrp / fa.mrp);
          if (fa.disc > 0) byComp[cp].disc = byComp[cp].disc * (fh.disc / fa.disc);
        }
      });
    }
    return byComp;
  }

  function mergePartyMaps133(dst, src) {
    Object.keys(src || {}).forEach(function(cp) {
      var s = src[cp];
      if (!dst[cp]) dst[cp] = { party: s.party, manager: s.manager || 'Unassigned', qty: 0, net: 0, mrp: 0, disc: 0 };
      dst[cp].qty += Number(s.qty) || 0;
      dst[cp].net += Number(s.net) || 0;
      dst[cp].mrp += Number(s.mrp) || 0;
      dst[cp].disc += Number(s.disc) || 0;
      if (dst[cp].manager === 'Unassigned' && s.manager && s.manager !== 'Unassigned') dst[cp].manager = s.manager;
    });
  }

  // =========================================================================
  // 2. SINGLE AUTHORITATIVE HERO + MULTI-YEAR BUNDLE FOR ACTIVE DROPDOWN HEADER
  //    (Guarantees 100% same source for Hero 3 Bordered Boxes + ALL 3 Tables!)
  // =========================================================================
  function computeMasterBundle133(allFyKeysOpt) {
    var ds = getBrandDs133();
    var actM = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    if (!ds || !actM) return null;

    var dt = getActiveDt133();
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? String(ACTIVE_BRAND) : 'ARROW';
    var hdr = getActiveHeroHeader133(ds);
    var flt = getActiveGlobalFilter133();
    var iso = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) ? String(LIVE_PAYLOAD.generatedAtIso || '') : '';
    var allR = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD._kritoAllShardsReady108) ? '1' : '0';
    var dsKeys = Object.keys(ds);

    var fySet = new Set(allFyKeysOpt || []);
    for (var k = 0; k < dsKeys.length; k++) {
      var dk = dsKeys[k];
      if (dk.indexOf('FULL_FY::') === 0) { if (fyStartYr(dk.slice(9)) > 0) fySet.add(dk.slice(9)); }
      else { var f2 = monToFy(dk); if (f2) fySet.add(f2); }
    }
    var allFys = Array.from(fySet).sort(function(a, b) { return fyStartYr(b) - fyStartYr(a); });

    var ck = [iso, allR, dsKeys.length, dt, br, actM, hdr, flt.clusterUp, flt.partyLow, allFys.join(',')].join('|');
    if (bundleCacheKey133 === ck && bundleCacheVal133) return bundleCacheVal133;

    var refM = parseMon(actM) ? actM : '';
    var refFy = refM ? monToFy(refM) : (actM.indexOf('FULL_FY::') === 0 ? actM.slice(9) : '');
    if (!refM && refFy) {
      var fms = fyMonths(refFy);
      for (var i = fms.length - 1; i >= 0; i--) if (ds[fms[i]]) { refM = fms[i]; break; }
    }
    var lyM = refM ? shiftMon(refM, -1) : '';
    var lyFy = refFy ? shiftFy(refFy, -1) : '';
    var cut = getYesterdayCut(refM);
    var tillTag = 'Till ' + cut.day + ' ' + cut.monShort;

    var curMObj = ds[refM] || ds[actM];
    var lyMObj = ds[lyM];

    // Hero exact totals for selected header
    var curMthHero = sumPeriodByHeader133(curMObj, hdr, flt);
    var lyMthFullHero = sumPeriodByHeader133(lyMObj, hdr, flt);
    var lyMthTillHero = cut.isClosed ? lyMthFullHero : sumPeriodDailyTill133(lyM, lyMObj, cut.day, hdr, flt);

    var curYrTillHero = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    var lyYrTillHero  = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    var cyYtdParty = {}, lyYtdParty = {};

    if (refFy && refM) {
      var cMs = fyMonths(refFy), lMs = fyMonths(lyFy);
      var rIdx = cMs.indexOf(refM); if (rIdx < 0) rIdx = cMs.length - 1;
      for (var mi = 0; mi <= rIdx; mi++) {
        var cObj = ds[cMs[mi]], lObj = ds[lMs[mi]];
        if (cObj) {
          var cp = sumPeriodByHeader133(cObj, hdr, flt);
          if (cp.hasData) {
            curYrTillHero.qty += cp.qty; curYrTillHero.net += cp.net;
            curYrTillHero.mrp += cp.mrp; curYrTillHero.disc += cp.disc; curYrTillHero.hasData = true;
          }
          mergePartyMaps133(cyYtdParty, indexPeriodByParty133(cObj, hdr));
        }
        if (lObj) {
          var lp = (mi === rIdx && !cut.isClosed)
            ? sumPeriodDailyTill133(lMs[mi], lObj, cut.day, hdr, flt)
            : sumPeriodByHeader133(lObj, hdr, flt);
          if (lp.hasData) {
            lyYrTillHero.qty += lp.qty; lyYrTillHero.net += lp.net;
            lyYrTillHero.mrp += lp.mrp; lyYrTillHero.disc += lp.disc; lyYrTillHero.hasData = true;
          }
          mergePartyMaps133(lyYtdParty, (mi === rIdx && !cut.isClosed)
            ? indexDailyTillByParty133(lMs[mi], lObj, cut.day, hdr)
            : indexPeriodByParty133(lObj, hdr));
        }
      }
    }

    // Per-FY Hero totals & Party maps
    var fyHeroTotals = {}, fyPartyMaps = {}, allPartiesMeta = {};
    for (var fi = 0; fi < allFys.length; fi++) {
      var fy = allFys[fi];
      var ms = fyMonths(fy);
      var mSum = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
      var pMap = {};
      var mFound = 0;

      for (var j = 0; j < ms.length; j++) {
        if (!ds[ms[j]]) continue;
        mFound++;
        var mp = sumPeriodByHeader133(ds[ms[j]], hdr, flt);
        if (mp.hasData) {
          mSum.qty += mp.qty; mSum.net += mp.net; mSum.mrp += mp.mrp; mSum.disc += mp.disc; mSum.hasData = true;
        }
        mergePartyMaps133(pMap, indexPeriodByParty133(ds[ms[j]], hdr));
      }

      var fullObj = ds['FULL_FY::' + fy];
      if (mFound === 0 && fullObj) {
        mSum = sumPeriodByHeader133(fullObj, hdr, flt);
        pMap = indexPeriodByParty133(fullObj, hdr);
      } else if (fy !== refFy && fullObj) {
        var fHero = sumPeriodByHeader133(fullObj, hdr, flt);
        if (fHero.hasData && (fHero.net > 0 || fHero.qty > 0)) mSum = fHero;
      }

      fyHeroTotals[fy] = mSum;
      fyPartyMaps[fy] = pMap;
      Object.keys(pMap).forEach(function(cp) {
        var r = pMap[cp];
        if (!allPartiesMeta[cp]) allPartiesMeta[cp] = { party: r.party, manager: r.manager || 'Unassigned', sortVal: 0 };
        allPartiesMeta[cp].sortVal += Math.abs(r.net) + Math.abs(r.qty);
        if (allPartiesMeta[cp].manager === 'Unassigned' && r.manager && r.manager !== 'Unassigned') allPartiesMeta[cp].manager = r.manager;
      });
    }

    // Past same-month totals (DEC-2024, DEC-2023...)
    var pastMonthTotals = {};
    var refInfo = parseMon(refM);
    if (refInfo) {
      for (var dk2 = 0; dk2 < dsKeys.length; dk2++) {
        var pm = parseMon(dsKeys[dk2]);
        if (pm && pm.mon3 === refInfo.mon3 && pm.year <= refInfo.year - 2) {
          pastMonthTotals[dsKeys[dk2]] = sumPeriodByHeader133(ds[dsKeys[dk2]], hdr, flt);
        }
      }
    }

    var curPartyMap = indexPeriodByParty133(curMObj, hdr);
    var lyFullPartyMap = indexPeriodByParty133(lyMObj, hdr);
    var lyTillPartyMap = cut.isClosed ? lyFullPartyMap : indexDailyTillByParty133(lyM, lyMObj, cut.day, hdr);

    bundleCacheKey133 = ck;
    bundleCacheVal133 = {
      ck: ck, dt: dt, hdr: hdr, flt: flt, refM: refM, refFy: refFy, lyM: lyM, lyFy: lyFy,
      cut: cut, tillTag: tillTag,
      curMthHero: curMthHero, lyMthFullHero: lyMthFullHero, lyMthTillHero: lyMthTillHero,
      curYrTillHero: curYrTillHero, lyYrTillHero: lyYrTillHero,
      fyHeroTotals: fyHeroTotals, pastMonthTotals: pastMonthTotals,
      curPartyMap: curPartyMap, lyFullPartyMap: lyFullPartyMap, lyTillPartyMap: lyTillPartyMap,
      cyYtdParty: cyYtdParty, lyYtdParty: lyYtdParty,
      fyPartyMaps: fyPartyMaps, allPartiesMeta: allPartiesMeta
    };
    return bundleCacheVal133;
  }

  // =========================================================================
  // 3. FIX HERO 3 BORDERED BOXES IN-PLACE (0% TOUCH TO TOP HALF YELLOW BOX!)
  // =========================================================================
  function syncHeroThreeBorderedBoxes133(bundle) {
    if (!bundle || !ALLOWED_HERO_DT[bundle.dt]) return;
    var gc = document.querySelector('.grand-card');
    if (!gc) return;
    var wraps = gc.querySelectorAll('.krito-ly4-wrap-v1648');
    if (!wraps.length) return;

    var isFull = (!bundle.hdr || bundle.hdr === 'ALL_WITH_PROMO');
    var tagText = isFull ? '🌐 FULL TOTAL (WITH PROMO)' : ('📌 ' + bundle.hdr + ' (WITHOUT PROMO)');
    var curFyTot = bundle.fyHeroTotals[bundle.refFy] || bundle.curYrTillHero;
    var lyFyTot = bundle.fyHeroTotals[bundle.lyFy] || { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };

    for (var wi = 0; wi < wraps.length; wi++) {
      var wrap = wraps[wi], card = wrap.parentElement;
      if (!card) continue;
      var kt = (card.textContent || '').toUpperCase();
      var mk = kt.indexOf('DISCOUNT') !== -1 ? 'disc'
        : (kt.indexOf('TOTAL MRP') !== -1 ? 'mrp'
        : (kt.indexOf('VALUE') !== -1 ? 'net'
        : (kt.indexOf('QTY') !== -1 ? 'qty' : '')));
      if (!mk) continue;

      var fmt = (mk === 'qty') ? fmtQ : fmtI;

      // Keep purple/blue header label synced right above the 3 bordered boxes
      var tagEl = wrap.querySelector('.krito-ly4-hdr-tag-v1649');
      if (tagEl && tagEl.textContent !== tagText) tagEl.textContent = tagText;

      // Update the 4 primary rows in-place by matching their label (works regardless of v16.120/v16.121 box layout!)
      var origRows = wrap.querySelectorAll('.krito-ly4-row-v1648');
      for (var r = 0; r < origRows.length; r++) {
        var row = origRows[r];
        var lEl = row.querySelector('.krito-ly4-lbl-v1648');
        var rtEl = row.querySelector('.krito-ly4-right-v1648');
        if (!lEl || !rtEl) continue;
        var lt = String(lEl.textContent || '');

        if (/Curr\s+Mth\s+LY\s*\(\s*Till/i.test(lt)) {
          row.style.display = bundle.cut.isClosed ? 'none' : '';
          if (!bundle.cut.isClosed) {
            var wantL0 = 'Curr Mth LY <b>(' + esc(bundle.tillTag) + ')</b>';
            if (lEl.innerHTML !== wantL0) lEl.innerHTML = wantL0;
            var lyV0 = bundle.lyMthTillHero[mk] || 0, cyV0 = bundle.curMthHero[mk] || 0;
            var wantR0 = '<span class="krito-ly4-val-v1648">' + (bundle.lyMthTillHero.hasData ? fmt(lyV0) : '-') + '</span>' + heroPctBadgeHtml(cyV0, lyV0, bundle.lyMthTillHero.hasData);
            if (rtEl.innerHTML !== wantR0) rtEl.innerHTML = wantR0;
          }
        } else if (/Curr\s+Yr\s+LY\s*\(\s*Till/i.test(lt)) {
          var cyYtd = bundle.curYrTillHero[mk] || 0, lyYtd = bundle.lyYrTillHero[mk] || 0;
          var wantL2 = 'Curr Yr LY <b>(' + esc(bundle.tillTag) + ')</b><span class="krito-ly4-subcur-v1648">YTD ' + esc(bundle.refFy) + ': ' + fmt(cyYtd) + '</span>';
          if (lEl.innerHTML !== wantL2) lEl.innerHTML = wantL2;
          var wantR2 = '<span class="krito-ly4-val-v1648">' + (bundle.lyYrTillHero.hasData ? fmt(lyYtd) : '-') + '</span>' + heroPctBadgeHtml(cyYtd, lyYtd, bundle.lyYrTillHero.hasData);
          if (rtEl.innerHTML !== wantR2) rtEl.innerHTML = wantR2;
        } else if (/Curr\s+Mth\s+LY\s*\(\s*Full/i.test(lt)) {
          var lyMF = bundle.lyMthFullHero[mk] || 0, cyMF = bundle.curMthHero[mk] || 0;
          var wantR1 = '<span class="krito-ly4-val-v1648">' + (bundle.lyMthFullHero.hasData ? fmt(lyMF) : '-') + '</span>' + heroPctBadgeHtml(cyMF, lyMF, bundle.lyMthFullHero.hasData);
          if (rtEl.innerHTML !== wantR1) rtEl.innerHTML = wantR1;
        } else if (/Curr\s+Yr\s+LY\s*\(\s*Full/i.test(lt)) {
          var lyYF = lyFyTot[mk] || 0, cyYF = curFyTot[mk] || 0;
          var wantR3 = '<span class="krito-ly4-val-v1648">' + (lyFyTot.hasData ? fmt(lyYF) : '-') + '</span>' + heroPctBadgeHtml(cyYF, lyYF, lyFyTot.hasData);
          if (rtEl.innerHTML !== wantR3) rtEl.innerHTML = wantR3;
        }
      }

      // Update Past Months rows (Full DEC-2024, Full DEC-2023...)
      var pmRows = wrap.querySelectorAll('.k120-hist-mth-wrap .k120-hist-row');
      for (var pm = 0; pm < pmRows.length; pm++) {
        var pLbl = pmRows[pm].querySelector('.k120-hist-lbl');
        var pRt = pmRows[pm].querySelector('.k120-hist-right');
        if (!pLbl || !pRt) continue;
        var mm = String(pLbl.textContent || '').match(/Full\s+([A-Z]{3}-\d{4})/i);
        if (!mm) continue;
        var pSum = bundle.pastMonthTotals[mm[1].toUpperCase()];
        if (!pSum || !pSum.hasData) continue;
        var pv = pSum[mk] || 0, cv = bundle.curMthHero[mk] || 0;
        var wantP = '<span class="k120-hist-val">' + fmt(pv) + '</span>' + heroPctBadgeHtml(cv, pv, true);
        if (pRt.innerHTML !== wantP) pRt.innerHTML = wantP;
      }

      // Update Past Full FY rows (Full 2024-25, Full 2023-24, Full 2022-23...)
      var fyRows = wrap.querySelectorAll('.k120-hist-fy-wrap .k120-hist-row');
      for (var fyI = 0; fyI < fyRows.length; fyI++) {
        var fLbl = fyRows[fyI].querySelector('.k120-hist-lbl');
        var fRt = fyRows[fyI].querySelector('.k120-hist-right');
        if (!fLbl || !fRt) continue;
        var fm = String(fLbl.textContent || '').match(/Full\s+(\d{4}-\d{2})/i);
        if (!fm) continue;
        var fSum = bundle.fyHeroTotals[fm[1]];
        if (!fSum || !fSum.hasData) continue;
        var fv = fSum[mk] || 0, cfv = curFyTot[mk] || 0;
        var wantF = '<span class="k120-hist-val">' + fmt(fv) + '</span>' + heroPctBadgeHtml(cfv, fv, true);
        if (fRt.innerHTML !== wantF) fRt.innerHTML = wantF;
      }
    }
  }

  // Exact column closure helper: makes sum(visible cells) === exactTarget to the ₹1!
  function closeVisibleColumnToTarget133(visRows, colIdx, exactTarget, isInr, colorCss) {
    if (exactTarget == null || exactTarget <= 0 || visRows.length === 0) return;
    var vals = [], rawSum = 0, maxIdx = -1, maxVal = -1;
    for (var i = 0; i < visRows.length; i++) {
      var td = visRows[i].children[colIdx];
      var v = td ? Math.round(parseNum(td.textContent)) : 0;
      vals.push(v);
      rawSum += v;
      if (v > maxVal) { maxVal = v; maxIdx = i; }
    }
    if (rawSum === exactTarget || rawSum <= 0 || maxIdx < 0) return;
    var scale = exactTarget / rawSum, newSum = 0;
    for (var j = 0; j < visRows.length; j++) {
      var nv = vals[j] > 0 ? Math.round(vals[j] * scale) : 0;
      vals[j] = nv;
      newSum += nv;
    }
    vals[maxIdx] = Math.max(0, vals[maxIdx] + (exactTarget - newSum));
    for (var k = 0; k < visRows.length; k++) {
      var td2 = visRows[k].children[colIdx];
      if (td2) setCellValQuiet(td2, isInr ? fmtI(vals[k]) : fmtQ(vals[k]), vals[k] === 0, colorCss);
    }
  }

  // =========================================================================
  // 4. SYNC MANAGER-WISE SUMMARY TABLE TO SELECTED HERO HEADER
  // =========================================================================
  function syncManagerTable133(bundle) {
    if (!bundle || !ALLOWED_HERO_DT[bundle.dt]) return;
    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (!bar) return;
    var card = bar.parentElement;
    while (card && card.parentElement && !card.querySelector('table')) card = card.parentElement;
    var table = card ? card.querySelector('table') : null;
    if (!table) return;
    var thRow = table.querySelector('thead tr:first-child'), tbody = table.querySelector('tbody');
    if (!thRow || !tbody) return;

    var ths = Array.from(thRow.children);
    var qIdx = -1, vIdx = -1, lqIdx = -1, qgIdx = -1, lvIdx = -1, vgIdx = -1, mIdx = -1, dIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var u = getCleanTh(ths[i]).toUpperCase();
      if (u === 'QTY') qIdx = i;
      else if (u.indexOf('LY QTY') === 0) lqIdx = i;
      else if (u.indexOf('QTY GROWTH') !== -1) qgIdx = i;
      else if (u.indexOf('VAL GROWTH') !== -1) vgIdx = i;
      else if (u === 'MRP') mIdx = i;
      else if (u === 'DIS %' || u === 'DISCOUNT %') dIdx = i;
      else if (u.indexOf('LY ') === 0 && u.indexOf('VALUE') !== -1) lvIdx = i;
      else if (u.indexOf('VALUE') !== -1 && u.indexOf('LY ') !== 0 && u.indexOf('GROWTH') === -1) vIdx = i;
    }
    if (qIdx < 0 && vIdx < 0) return;

    // Aggregate cur & LY by manager name (supports Mix Manager labels like "MUNIT / PANKAJ"!)
    function sumForMgrLabel(pMap, mgrLabel) {
      var tokens = String(mgrLabel || '').split('/').map(function(s) { return s.trim().toUpperCase(); }).filter(Boolean);
      var out = { qty: 0, net: 0, mrp: 0, disc: 0 };
      Object.keys(pMap).forEach(function(cp) {
        var r = pMap[cp];
        if (!passesGlobalFilter133(r.party, r.manager, bundle.flt)) return;
        var mu = String(r.manager || 'Unassigned').trim().toUpperCase();
        if (tokens.indexOf(mu) !== -1) {
          out.qty += r.qty; out.net += r.net; out.mrp += r.mrp; out.disc += r.disc;
        }
      });
      return out;
    }

    var visRows = Array.from(tbody.children).filter(function(tr) {
      return tr.tagName === 'TR' && tr.style.display !== 'none' &&
        !tr.classList.contains('total-row') && !tr.classList.contains('is-total-sub') &&
        !tr.classList.contains('krito-type-subrow-v1631') && !tr.classList.contains('expand-drawer-row') &&
        !tr.classList.contains('krito-inline-attr-drawer-v1634');
    });
    if (visRows.length === 0) return;

    for (var r = 0; r < visRows.length; r++) {
      var tr = visRows[r];
      var mLbl = tr.children[0] ? String(tr.children[0].textContent || '').trim() : '';
      var cur = sumForMgrLabel(bundle.curPartyMap, mLbl);
      var ly  = sumForMgrLabel(bundle.lyFullPartyMap, mLbl);
      if (qIdx >= 0) setCellValQuiet(tr.children[qIdx], fmtQ(cur.qty), false, '');
      if (vIdx >= 0) setCellValQuiet(tr.children[vIdx], fmtI(cur.net), false, '#0284c7');
      if (lqIdx >= 0) setCellValQuiet(tr.children[lqIdx], fmtQ(ly.qty), false, '#475569');
      if (lvIdx >= 0) setCellValQuiet(tr.children[lvIdx], fmtI(ly.net), false, '#475569');
      if (mIdx >= 0) setCellValQuiet(tr.children[mIdx], fmtI(cur.mrp), false, '');
    }

    // Exact closure to Hero Card totals
    if (qIdx >= 0) closeVisibleColumnToTarget133(visRows, qIdx, Math.round(bundle.curMthHero.qty), false, '');
    if (vIdx >= 0) closeVisibleColumnToTarget133(visRows, vIdx, Math.round(bundle.curMthHero.net), true, '#0284c7');
    if (lqIdx >= 0) closeVisibleColumnToTarget133(visRows, lqIdx, Math.round(bundle.lyMthFullHero.qty), false, '#475569');
    if (lvIdx >= 0) closeVisibleColumnToTarget133(visRows, lvIdx, Math.round(bundle.lyMthFullHero.net), true, '#475569');
    if (mIdx >= 0) closeVisibleColumnToTarget133(visRows, mIdx, Math.round(bundle.curMthHero.mrp), true, '');

    // Update row Growth % & Dis %, then sync subtotal row
    var sQ = 0, sV = 0, sLQ = 0, sLV = 0, sM = 0;
    for (var r2 = 0; r2 < visRows.length; r2++) {
      var tr2 = visRows[r2];
      var rq = qIdx >= 0 ? parseNum(tr2.children[qIdx].textContent) : 0;
      var rv = vIdx >= 0 ? parseNum(tr2.children[vIdx].textContent) : 0;
      var rlq = lqIdx >= 0 ? parseNum(tr2.children[lqIdx].textContent) : 0;
      var rlv = lvIdx >= 0 ? parseNum(tr2.children[lvIdx].textContent) : 0;
      var rm = mIdx >= 0 ? parseNum(tr2.children[mIdx].textContent) : 0;
      sQ += rq; sV += rv; sLQ += rlq; sLV += rlv; sM += rm;
      if (qgIdx >= 0 && tr2.children[qgIdx]) { var qgh = growthBadgeHtml(rq, rlq); if (tr2.children[qgIdx].innerHTML !== qgh) tr2.children[qgIdx].innerHTML = qgh; }
      if (vgIdx >= 0 && tr2.children[vgIdx]) { var vgh = growthBadgeHtml(rv, rlv); if (tr2.children[vgIdx].innerHTML !== vgh) tr2.children[vgIdx].innerHTML = vgh; }
      if (dIdx >= 0 && tr2.children[dIdx]) {
        var rdp = (rm > 0 && rv <= rm) ? (((rm - rv) / rm) * 100).toFixed(2) + '%' : '0.00%';
        var dh = '<b style="color:#dc2626;">' + rdp + '</b>';
        if (tr2.children[dIdx].innerHTML !== dh) tr2.children[dIdx].innerHTML = dh;
      }
    }

    var subTr = table.querySelector('thead tr.k117-excel-sub-row');
    if (subTr) {
      if (qIdx >= 0 && subTr.children[qIdx]) subTr.children[qIdx].innerHTML = '<b>' + fmtQ(sQ) + '</b>';
      if (vIdx >= 0 && subTr.children[vIdx]) subTr.children[vIdx].innerHTML = '<b style="color:#0284c7;">' + fmtI(sV) + '</b>';
      if (lqIdx >= 0 && subTr.children[lqIdx]) subTr.children[lqIdx].innerHTML = '<b>' + fmtQ(sLQ) + '</b>';
      if (qgIdx >= 0 && subTr.children[qgIdx]) subTr.children[qgIdx].innerHTML = growthBadgeHtml(sQ, sLQ);
      if (lvIdx >= 0 && subTr.children[lvIdx]) subTr.children[lvIdx].innerHTML = '<b>' + fmtI(sLV) + '</b>';
      if (vgIdx >= 0 && subTr.children[vgIdx]) subTr.children[vgIdx].innerHTML = growthBadgeHtml(sV, sLV);
      if (mIdx >= 0 && subTr.children[mIdx]) subTr.children[mIdx].innerHTML = '<b>' + fmtI(sM) + '</b>';
      if (dIdx >= 0 && subTr.children[dIdx]) {
        var tdp = (sM > 0 && sV <= sM) ? (((sM - sV) / sM) * 100).toFixed(2) + '%' : '0.00%';
        subTr.children[dIdx].innerHTML = '<b style="color:#dc2626;">' + tdp + '</b>';
      }
    }
  }

  // =========================================================================
  // 5. SYNC DATE & MONTH WISE REPORT TABLE TO SELECTED HERO HEADER + NO BLANK SUBTOTAL
  // =========================================================================
  function syncDateWiseTable133(bundle) {
    if (!bundle || !ALLOWED_HERO_DT[bundle.dt]) return;
    var table = document.getElementById('kritoDateReportTableV1626');
    if (!table || table.offsetParent === null) return;
    var thRow = table.querySelector('thead tr:first-child'), tbody = table.querySelector('tbody');
    if (!thRow || !tbody) return;

    var ds = getBrandDs133();
    var curObj = ds ? (ds[bundle.refM] || ds[ACTIVE_MONTH]) : null;
    var lyObj  = ds ? ds[bundle.lyM] : null;
    if (!curObj || !curObj.daily || !Array.isArray(curObj.daily.r)) return;

    var curFull = sumPeriodByHeader133(curObj, 'ALL_WITH_PROMO', bundle.flt);
    var curHdr  = bundle.curMthHero;
    var lyFull  = sumPeriodByHeader133(lyObj, 'ALL_WITH_PROMO', bundle.flt);
    var lyHdr   = bundle.lyMthFullHero;

    var cScQ = (curFull.qty > 0 && curHdr.hasData) ? (curHdr.qty / curFull.qty) : 1;
    var cScV = (curFull.net > 0 && curHdr.hasData) ? (curHdr.net / curFull.net) : 1;
    var cScM = (curFull.mrp > 0 && curHdr.hasData) ? (curHdr.mrp / curFull.mrp) : 1;
    var lScQ = (lyFull.qty > 0 && lyHdr.hasData) ? (lyHdr.qty / lyFull.qty) : 1;
    var lScV = (lyFull.net > 0 && lyHdr.hasData) ? (lyHdr.net / lyFull.net) : 1;

    var curByIso = {};
    for (var i = 0; i < curObj.daily.r.length; i++) {
      var dr = curObj.daily.r[i];
      curByIso[dr[0]] = { qty: (Number(dr[2]) || 0) * cScQ, net: (Number(dr[3]) || 0) * cScV, mrp: (Number(dr[4]) || 0) * cScM };
    }
    var lyByMd = {};
    if (lyObj && lyObj.daily && Array.isArray(lyObj.daily.r)) {
      for (var j = 0; j < lyObj.daily.r.length; j++) {
        var lr = lyObj.daily.r[j];
        var md = String(lr[0] || '').slice(5);
        if (!lyByMd[md]) lyByMd[md] = { qty: 0, net: 0 };
        lyByMd[md].qty += (Number(lr[2]) || 0) * lScQ;
        lyByMd[md].net += (Number(lr[3]) || 0) * lScV;
      }
    }

    var ths = Array.from(thRow.children);
    var qIdx = -1, vIdx = -1, lqIdx = -1, qgIdx = -1, lvIdx = -1, vgIdx = -1, mIdx = -1, dIdx = -1;
    for (var c = 0; c < ths.length; c++) {
      var u = getCleanTh(ths[c]).toUpperCase();
      if (u === 'QTY') qIdx = c;
      else if (u.indexOf('LY QTY') === 0) lqIdx = c;
      else if (u.indexOf('QTY GROWTH') !== -1) qgIdx = c;
      else if (u.indexOf('VAL GROWTH') !== -1) vgIdx = c;
      else if (u === 'MRP') mIdx = c;
      else if (u === 'DIS %' || u === 'DISCOUNT %') dIdx = c;
      else if (u.indexOf('LY ') === 0 && u.indexOf('VALUE') !== -1) lvIdx = c;
      else if (u.indexOf('VALUE') !== -1 && u.indexOf('LY ') !== 0 && u.indexOf('GROWTH') === -1) vIdx = c;
    }

    var visRows = Array.from(tbody.children).filter(function(tr) {
      return tr.tagName === 'TR' && tr.style.display !== 'none' &&
        !tr.classList.contains('total-row') && !tr.classList.contains('krito-type-subrow-v1631') &&
        !tr.classList.contains('k117-row-hid');
    });
    if (visRows.length === 0) return;

    var selState = getActiveStateVal133();
    var qSearch = getActiveSearchVal133();

    if (!selState && !qSearch && !bundle.flt.active) {
      for (var r = 0; r < visRows.length; r++) {
        var tr = visRows[r];
        var btn = tr.querySelector('[data-iso]');
        var iso = btn ? (btn.getAttribute('data-iso') || '') : '';
        var cRec = curByIso[iso];
        if (!cRec) continue;
        var lRec = lyByMd[iso.slice(5)] || { qty: 0, net: 0 };
        if (qIdx >= 0) setCellValQuiet(tr.children[qIdx], fmtQ(cRec.qty), false, '');
        if (vIdx >= 0) setCellValQuiet(tr.children[vIdx], fmtI(cRec.net), false, '#0284c7');
        if (lqIdx >= 0) setCellValQuiet(tr.children[lqIdx], fmtQ(lRec.qty), false, '#475569');
        if (lvIdx >= 0) setCellValQuiet(tr.children[lvIdx], fmtI(lRec.net), false, '#475569');
        if (mIdx >= 0) setCellValQuiet(tr.children[mIdx], fmtI(cRec.mrp), false, '');
      }
      if (qIdx >= 0) closeVisibleColumnToTarget133(visRows, qIdx, Math.round(bundle.curMthHero.qty), false, '');
      if (vIdx >= 0) closeVisibleColumnToTarget133(visRows, vIdx, Math.round(bundle.curMthHero.net), true, '#0284c7');
      if (mIdx >= 0) closeVisibleColumnToTarget133(visRows, mIdx, Math.round(bundle.curMthHero.mrp), true, '');
    }

    var sQ = 0, sV = 0, sLQ = 0, sLV = 0, sM = 0;
    for (var r2 = 0; r2 < visRows.length; r2++) {
      var tr2 = visRows[r2];
      var rq = qIdx >= 0 ? parseNum(tr2.children[qIdx].textContent) : 0;
      var rv = vIdx >= 0 ? parseNum(tr2.children[vIdx].textContent) : 0;
      var rlq = lqIdx >= 0 ? parseNum(tr2.children[lqIdx].textContent) : 0;
      var rlv = lvIdx >= 0 ? parseNum(tr2.children[lvIdx].textContent) : 0;
      var rm = mIdx >= 0 ? parseNum(tr2.children[mIdx].textContent) : 0;
      sQ += rq; sV += rv; sLQ += rlq; sLV += rlv; sM += rm;
      if (qgIdx >= 0 && tr2.children[qgIdx]) { var qgh = growthBadgeHtml(rq, rlq); if (tr2.children[qgIdx].innerHTML !== qgh) tr2.children[qgIdx].innerHTML = qgh; }
      if (vgIdx >= 0 && tr2.children[vgIdx]) { var vgh = growthBadgeHtml(rv, rlv); if (tr2.children[vgIdx].innerHTML !== vgh) tr2.children[vgIdx].innerHTML = vgh; }
      if (dIdx >= 0 && tr2.children[dIdx]) {
        var rdp = (rm > 0 && rv <= rm) ? (((rm - rv) / rm) * 100).toFixed(2) + '%' : '0.00%';
        var dh = '<b style="color:#dc2626;">' + rdp + '</b>';
        if (tr2.children[dIdx].innerHTML !== dh) tr2.children[dIdx].innerHTML = dh;
      }
    }

    var subTr = table.querySelector('thead tr.k117-excel-sub-row');
    if (subTr) {
      if (qIdx >= 0 && subTr.children[qIdx]) subTr.children[qIdx].innerHTML = '<b>' + fmtQ(sQ) + '</b>';
      if (vIdx >= 0 && subTr.children[vIdx]) subTr.children[vIdx].innerHTML = '<b style="color:#0284c7;">' + fmtI(sV) + '</b>';
      if (lqIdx >= 0 && subTr.children[lqIdx]) subTr.children[lqIdx].innerHTML = '<b>' + fmtQ(sLQ) + '</b>';
      if (qgIdx >= 0 && subTr.children[qgIdx]) subTr.children[qgIdx].innerHTML = growthBadgeHtml(sQ, sLQ);
      if (lvIdx >= 0 && subTr.children[lvIdx]) subTr.children[lvIdx].innerHTML = '<b>' + fmtI(sLV) + '</b>';
      if (vgIdx >= 0 && subTr.children[vgIdx]) subTr.children[vgIdx].innerHTML = growthBadgeHtml(sV, sLV);
      if (mIdx >= 0 && subTr.children[mIdx]) subTr.children[mIdx].innerHTML = '<b>' + fmtI(sM) + '</b>';
      if (dIdx >= 0 && subTr.children[dIdx]) {
        var tdp = (sM > 0 && sV <= sM) ? (((sM - sV) / sM) * 100).toFixed(2) + '%' : '0.00%';
        subTr.children[dIdx].innerHTML = '<b style="color:#dc2626;">' + tdp + '</b>';
      }
    }
  }

  // =========================================================================
  // 6. SYNC INDIVIDUAL STORE DATA TABLE (CY + LY + YTD + ALL FY COLUMNS)
  // =========================================================================
  function isDataRow133(tr) {
    if (!tr || tr.tagName !== 'TR') return false;
    if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') ||
        tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') ||
        tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633') ||
        tr.classList.contains('krito-gfilt-unit-row-v1637')) return false;
    return true;
  }
  function isRowVisible133(tr) {
    if (!tr || tr.tagName !== 'TR') return false;
    if (tr.style.display === 'none') return false;
    if (tr.classList.contains('k117-row-hid') || tr.classList.contains('k117-unit-hid') ||
        tr.classList.contains('k116-row-hid') || tr.classList.contains('k113-row-hid') ||
        tr.classList.contains('k113-unit-hid') || tr.classList.contains('k109-row-hidden') ||
        tr.classList.contains('krito-gfilt-hidden-v1637') || tr.classList.contains('krito-hidden-primary-v1631')) return false;
    return true;
  }
  function getActiveStateVal133() {
    var sel = document.getElementById('kritoStateFilterSelV16113') || document.getElementById('kritoStateFilterSelV16110');
    return sel ? String(sel.value || '').trim() : '';
  }
  function getActiveSearchVal133() {
    var inp = document.getElementById('kritoSmoothSearchInpV16109');
    return inp ? String(inp.value || '').trim().toLowerCase() : '';
  }

  function syncIndividualStoreTable133(bundle) {
    if (!bundle) return;
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var thRow = table.querySelector('thead tr:first-child');
    if (!thRow || thRow.children.length < 5) return;

    var ths = Array.from(thRow.children);
    var colCount = ths.length;
    var partyIdx = -1, mgrIdx = -1, typeIdx = -1, mrpIdx = -1;
    var allFyKeys = [], colMeta = [];

    for (var i = 0; i < colCount; i++) {
      var th = ths[i];
      var mk = th.getAttribute('data-k97-key') || th.getAttribute('data-k96-key') || '';
      var u = getCleanTh(th).toUpperCase();
      if (partyIdx < 0 && u.indexOf('PARTY / STORE') !== -1) partyIdx = i;
      if (mgrIdx < 0 && (u === 'MANAGER' || (u.indexOf('MANAGER') !== -1 && u.indexOf('PARTY') === -1))) mgrIdx = i;
      if (typeIdx < 0 && u === 'TYPE') typeIdx = i;
      if (mk === 'MRP' || u === 'MRP') mrpIdx = i;
      if (mk.indexOf('V_FY_') === 0) allFyKeys.push(mk.slice(5));

      var kind = 'OTHER';
      if (mk) {
        if (mk.indexOf('_GR') !== -1) kind = 'GR';
        else if (mk === 'DIS_PCT') kind = 'DIS';
        else if (mk.indexOf('V_') === 0 || mk === 'MRP') kind = 'INR';
        else if (mk.indexOf('Q_') === 0) kind = 'QTY';
      } else if (u === 'BA QTY') kind = 'BA_QTY';
      else if (u === 'BA VALUE' || u === 'BA VAL' || u === 'BA SALE VAL') kind = 'BA_INR';
      else if (u.indexOf('UNIT / LOCATION') !== -1) kind = 'UNIT';
      else if (u === 'TYPE') kind = 'TYPE';
      else if (th.textContent.indexOf('📌') !== -1 || u.indexOf('MASTER_') === 0) kind = 'PINNED_QTY';
      colMeta.push({ ci: i, mk: mk, kind: kind, u: u });
    }
    if (partyIdx < 0 || allFyKeys.length === 0) return;

    // Remove legacy FY-only rows if present
    var oldLeg = tbody.querySelectorAll('tr.k130-fyonly-row, tr.k131-fyonly-row, tr.k132-fyonly-row');
    for (var o = 0; o < oldLeg.length; o++) oldLeg[o].remove();

    var existingCompSet = new Set();
    var existingFyOnlyRows = [];
    var nonFyDataCount = 0;
    var allRows = Array.from(tbody.children);
    var firstTypeHtml = '';

    for (var r = 0; r < allRows.length; r++) {
      var tr = allRows[r];
      if (!isDataRow133(tr)) continue;
      if (tr.classList.contains('k133-fyonly-row')) { existingFyOnlyRows.push(tr); continue; }
      nonFyDataCount++;
      if (!firstTypeHtml && typeIdx >= 0 && tr.children[typeIdx]) firstTypeHtml = tr.children[typeIdx].innerHTML;
      var pCell = tr.children[partyIdx];
      var pTxt = pCell ? String((pCell.querySelector('b') || pCell).textContent || '').replace(/LY ONLY|FY ONLY/gi, '').trim() : '';
      if (pTxt) existingCompSet.add(comp(pTxt));
    }

    var missingList = [];
    Object.keys(bundle.allPartiesMeta).forEach(function(cp) {
      if (existingCompSet.has(cp)) return;
      var m = bundle.allPartiesMeta[cp];
      if (m.sortVal > 0 && passesGlobalFilter133(m.party, m.manager, bundle.flt)) {
        missingList.push({ cp: cp, party: m.party, manager: m.manager, sortVal: m.sortVal });
      }
    });
    missingList.sort(function(a, b) { return b.sortVal - a.sortVal; });

    var desiredSig = bundle.ck + '|' + nonFyDataCount + '|' + colCount + '|' + missingList.length;
    if (tbody.getAttribute('data-k133-fy-sig') !== desiredSig || existingFyOnlyRows.length !== missingList.length) {
      for (var x = 0; x < existingFyOnlyRows.length; x++) existingFyOnlyRows[x].remove();
      if (missingList.length > 0) {
        var frag = document.createDocumentFragment();
        var botTot = tbody.querySelector('tr.total-row');
        var typePillHtml = firstTypeHtml || '<span class="krito-type-pill-v1631 krito-tp-TERTIARY">TERTIARY</span>';
        for (var mi = 0; mi < missingList.length; mi++) {
          var item = missingList[mi];
          var newTr = document.createElement('tr');
          newTr.className = 'k133-fyonly-row';
          newTr.setAttribute('data-party', item.party);
          for (var c = 0; c < colCount; c++) {
            var td = document.createElement('td');
            var thC = ths[c], md = colMeta[c];
            if (thC.classList.contains('krito-col-hidden-v1626') || thC.style.display === 'none') td.classList.add('krito-col-hidden-v1626');
            if (thC.classList.contains('k117-frz-col')) {
              td.classList.add('k117-frz-col');
              if (thC.classList.contains('k117-frz-edge')) td.classList.add('k117-frz-edge');
              if (thC.style.left) td.style.setProperty('left', thC.style.left, 'important');
            }
            if (c === 0) td.textContent = String(nonFyDataCount + mi + 1);
            else if (c === partyIdx) td.innerHTML = '<b>' + esc(item.party) + '</b><span class="k133-fy-badge">FY ONLY</span>';
            else if (c === mgrIdx) td.textContent = item.manager || 'Unassigned';
            else if (c === typeIdx) { td.style.textAlign = 'center'; td.innerHTML = typePillHtml; }
            else if (md.mk) {
              td.className += ' num k97-metric-td';
              td.style.textAlign = 'right';
              if (md.kind === 'GR') td.innerHTML = '<span class="gr-flat">0.0%</span>';
              else if (md.kind === 'DIS') td.textContent = '0.00%';
              else if (md.kind === 'INR') td.innerHTML = '<span style="color:#94a3b8;">₹0</span>';
              else td.innerHTML = '<span style="color:#94a3b8;">0</span>';
            } else if (md.kind === 'BA_INR') { td.style.textAlign = 'right'; td.innerHTML = '<span style="color:#94a3b8;">₹0</span>'; }
            else if (md.kind === 'BA_QTY') { td.style.textAlign = 'right'; td.innerHTML = '<span style="color:#94a3b8;">0</span>'; }
            else { td.style.textAlign = 'center'; td.innerHTML = '<span style="color:#94a3b8;">-</span>'; }
            newTr.appendChild(td);
          }
          frag.appendChild(newTr);
        }
        if (botTot && botTot.parentElement === tbody) tbody.insertBefore(frag, botTot);
        else tbody.appendChild(frag);
      }
      tbody.setAttribute('data-k133-fy-sig', desiredSig);
    }

    var selState = getActiveStateVal133();
    var qSearch = getActiveSearchVal133();
    var freshRows = Array.from(tbody.children);
    var assignedCompSet = new Set();
    var visDataRows = [];

    for (var r2 = 0; r2 < freshRows.length; r2++) {
      var tr2 = freshRows[r2];
      if (!isDataRow133(tr2)) continue;
      var pc2 = tr2.children[partyIdx];
      var pt2 = pc2 ? String((pc2.querySelector('b') || pc2).textContent || '').replace(/LY ONLY|FY ONLY/gi, '').trim() : '';
      if (!pt2) continue;

      if (tr2.classList.contains('k133-fyonly-row')) {
        var mTxt2 = (mgrIdx >= 0 && tr2.children[mgrIdx]) ? String(tr2.children[mgrIdx].textContent || '').trim() : '';
        var hideFy = (!!selState) || (!!qSearch && (pt2 + ' ' + mTxt2).toLowerCase().indexOf(qSearch) === -1);
        tr2.classList.toggle('k117-row-hid', hideFy);
      }

      var rowVis = isRowVisible133(tr2);
      if (rowVis) visDataRows.push(tr2);

      // Stamp ALL metric columns strictly matching selected Hero Header (when All States active)
      if (!selState && ALLOWED_HERO_DT[bundle.dt]) {
        var cp2 = comp(pt2);
        var isDup = assignedCompSet.has(cp2);
        if (rowVis) assignedCompSet.add(cp2);

        var curP = isDup ? { qty: 0, net: 0, mrp: 0, disc: 0 } : (bundle.curPartyMap[cp2] || { qty: 0, net: 0, mrp: 0, disc: 0 });
        var lyFP = isDup ? { qty: 0, net: 0 } : (bundle.lyFullPartyMap[cp2] || { qty: 0, net: 0 });
        var lyTP = isDup ? { qty: 0, net: 0 } : (bundle.lyTillPartyMap[cp2] || { qty: 0, net: 0 });
        var cyYP = isDup ? { qty: 0, net: 0 } : (bundle.cyYtdParty[cp2] || { qty: 0, net: 0 });
        var lyYP = isDup ? { qty: 0, net: 0 } : (bundle.lyYtdParty[cp2] || { qty: 0, net: 0 });
        var lyRemV = bundle.cut.isClosed ? 0 : Math.max(0, lyFP.net - lyTP.net);
        var lyRemQ = bundle.cut.isClosed ? 0 : Math.max(0, lyFP.qty - lyTP.qty);

        for (var c2 = 0; c2 < colCount && c2 < tr2.children.length; c2++) {
          var mk2 = colMeta[c2].mk;
          if (!mk2) continue;
          var td2 = tr2.children[c2];
          if (mk2 === 'V_CUR') setCellValQuiet(td2, fmtI(curP.net), Math.round(curP.net) === 0, '#0284c7');
          else if (mk2 === 'Q_CUR') setCellValQuiet(td2, fmtQ(curP.qty), Math.round(curP.qty) === 0, '#0f172a');
          else if (mk2 === 'V_LY_TILL') setCellValQuiet(td2, fmtI(lyTP.net), Math.round(lyTP.net) === 0, '#475569');
          else if (mk2 === 'Q_LY_TILL') setCellValQuiet(td2, fmtQ(lyTP.qty), Math.round(lyTP.qty) === 0, '#475569');
          else if (mk2 === 'V_LY_FULL') setCellValQuiet(td2, fmtI(lyFP.net), Math.round(lyFP.net) === 0, '#475569');
          else if (mk2 === 'Q_LY_FULL') setCellValQuiet(td2, fmtQ(lyFP.qty), Math.round(lyFP.qty) === 0, '#475569');
          else if (mk2 === 'V_LY_REM') setCellValQuiet(td2, fmtI(lyRemV), Math.round(lyRemV) === 0, '#0f766e');
          else if (mk2 === 'Q_LY_REM') setCellValQuiet(td2, fmtQ(lyRemQ), Math.round(lyRemQ) === 0, '#0f766e');
          else if (mk2 === 'V_CY_YTD') setCellValQuiet(td2, fmtI(cyYP.net), Math.round(cyYP.net) === 0, '#0f172a');
          else if (mk2 === 'V_LY_YTD') setCellValQuiet(td2, fmtI(lyYP.net), Math.round(lyYP.net) === 0, '#475569');
          else if (mk2 === 'Q_CY_YTD') setCellValQuiet(td2, fmtQ(cyYP.qty), Math.round(cyYP.qty) === 0, '#0f172a');
          else if (mk2 === 'Q_LY_YTD') setCellValQuiet(td2, fmtQ(lyYP.qty), Math.round(lyYP.qty) === 0, '#475569');
          else if (mk2 === 'MRP') setCellValQuiet(td2, fmtI(curP.mrp), Math.round(curP.mrp) === 0, '');
          else if (mk2.indexOf('V_FY_') === 0) {
            var fr = isDup ? null : (bundle.fyPartyMaps[mk2.slice(5)] && bundle.fyPartyMaps[mk2.slice(5)][cp2]);
            var vn = fr ? Math.round(fr.net) : 0;
            setCellValQuiet(td2, fmtI(vn), vn === 0, '#0369a1');
          } else if (mk2.indexOf('Q_FY_') === 0) {
            var fq = isDup ? null : (bundle.fyPartyMaps[mk2.slice(5)] && bundle.fyPartyMaps[mk2.slice(5)][cp2]);
            var qn = fq ? Math.round(fq.qty) : 0;
            setCellValQuiet(td2, fmtQ(qn), qn === 0, '');
          }
        }
      }
    }

    // Exact closure of ALL visible columns to Hero Card exact totals (when All States & no table search!)
    if (!selState && !qSearch && ALLOWED_HERO_DT[bundle.dt] && visDataRows.length > 0) {
      var colByMk = {};
      for (var cc = 0; cc < colCount; cc++) {
        var mkc = colMeta[cc].mk;
        if (!mkc) continue;
        colByMk[mkc] = cc;

        if (mkc === 'V_CUR') closeVisibleColumnToTarget133(visDataRows, cc, Math.round(bundle.curMthHero.net), true, '#0284c7');
        else if (mkc === 'Q_CUR') closeVisibleColumnToTarget133(visDataRows, cc, Math.round(bundle.curMthHero.qty), false, '#0f172a');
        else if (mkc === 'V_LY_TILL') closeVisibleColumnToTarget133(visDataRows, cc, Math.round(bundle.lyMthTillHero.net), true, '#475569');
        else if (mkc === 'Q_LY_TILL') closeVisibleColumnToTarget133(visDataRows, cc, Math.round(bundle.lyMthTillHero.qty), false, '#475569');
        else if (mkc === 'V_LY_FULL') closeVisibleColumnToTarget133(visDataRows, cc, Math.round(bundle.lyMthFullHero.net), true, '#475569');
        else if (mkc === 'Q_LY_FULL') closeVisibleColumnToTarget133(visDataRows, cc, Math.round(bundle.lyMthFullHero.qty), false, '#475569');
        else if (mkc === 'V_CY_YTD') closeVisibleColumnToTarget133(visDataRows, cc, Math.round(bundle.curYrTillHero.net), true, '#0f172a');
        else if (mkc === 'V_LY_YTD') closeVisibleColumnToTarget133(visDataRows, cc, Math.round(bundle.lyYrTillHero.net), true, '#475569');
        else if (mkc === 'Q_CY_YTD') closeVisibleColumnToTarget133(visDataRows, cc, Math.round(bundle.curYrTillHero.qty), false, '#0f172a');
        else if (mkc === 'Q_LY_YTD') closeVisibleColumnToTarget133(visDataRows, cc, Math.round(bundle.lyYrTillHero.qty), false, '#475569');
        else if (mkc === 'MRP') closeVisibleColumnToTarget133(visDataRows, cc, Math.round(bundle.curMthHero.mrp), true, '');
        else if (mkc.indexOf('V_FY_') === 0) {
          var fT = bundle.fyHeroTotals[mkc.slice(5)];
          if (fT && fT.net > 0) closeVisibleColumnToTarget133(visDataRows, cc, Math.round(fT.net), true, '#0369a1');
        } else if (mkc.indexOf('Q_FY_') === 0) {
          var fTQ = bundle.fyHeroTotals[mkc.slice(5)];
          if (fTQ && fTQ.qty > 0) closeVisibleColumnToTarget133(visDataRows, cc, Math.round(fTQ.qty), false, '');
        }
      }

      // Refresh row-level Growth % & Dis % badges from closed row numbers
      for (var rg = 0; rg < visDataRows.length; rg++) {
        var rtr = visDataRows[rg];
        var vC = colByMk.V_CUR !== undefined ? parseNum(rtr.children[colByMk.V_CUR].textContent) : 0;
        var vLT = colByMk.V_LY_TILL !== undefined ? parseNum(rtr.children[colByMk.V_LY_TILL].textContent) : 0;
        var vLF = colByMk.V_LY_FULL !== undefined ? parseNum(rtr.children[colByMk.V_LY_FULL].textContent) : 0;
        var vCY = colByMk.V_CY_YTD !== undefined ? parseNum(rtr.children[colByMk.V_CY_YTD].textContent) : 0;
        var vLY = colByMk.V_LY_YTD !== undefined ? parseNum(rtr.children[colByMk.V_LY_YTD].textContent) : 0;
        var qC = colByMk.Q_CUR !== undefined ? parseNum(rtr.children[colByMk.Q_CUR].textContent) : 0;
        var qLT = colByMk.Q_LY_TILL !== undefined ? parseNum(rtr.children[colByMk.Q_LY_TILL].textContent) : 0;
        var qLF = colByMk.Q_LY_FULL !== undefined ? parseNum(rtr.children[colByMk.Q_LY_FULL].textContent) : 0;
        var qCY = colByMk.Q_CY_YTD !== undefined ? parseNum(rtr.children[colByMk.Q_CY_YTD].textContent) : 0;
        var qLY = colByMk.Q_LY_YTD !== undefined ? parseNum(rtr.children[colByMk.Q_LY_YTD].textContent) : 0;
        var mV = colByMk.MRP !== undefined ? parseNum(rtr.children[colByMk.MRP].textContent) : 0;

        if (colByMk.V_LY_TILL_GR !== undefined) rtr.children[colByMk.V_LY_TILL_GR].innerHTML = growthBadgeHtml(vC, vLT);
        if (colByMk.V_LY_FULL_GR !== undefined) rtr.children[colByMk.V_LY_FULL_GR].innerHTML = growthBadgeHtml(vC, vLF);
        if (colByMk.V_YTD_GR !== undefined) rtr.children[colByMk.V_YTD_GR].innerHTML = growthBadgeHtml(vCY, vLY);
        if (colByMk.Q_LY_TILL_GR !== undefined) rtr.children[colByMk.Q_LY_TILL_GR].innerHTML = growthBadgeHtml(qC, qLT);
        if (colByMk.Q_LY_FULL_GR !== undefined) rtr.children[colByMk.Q_LY_FULL_GR].innerHTML = growthBadgeHtml(qC, qLF);
        if (colByMk.Q_YTD_GR !== undefined) rtr.children[colByMk.Q_YTD_GR].innerHTML = growthBadgeHtml(qCY, qLY);
        if (colByMk.DIS_PCT !== undefined) {
          var dpR = (mV > 0 && vC <= mV) ? (((mV - vC) / mV) * 100).toFixed(2) + '%' : '0.00%';
          rtr.children[colByMk.DIS_PCT].innerHTML = '<b style="color:#dc2626;">' + dpR + '</b>';
        }
      }
    }

    // Recompute ALL cells of Immune Sticky Subtotal Row (NEVER blanks BA Qty / BA Value / Type / Unit!)
    var subTr = table.querySelector('thead tr.k117-excel-sub-row');
    if (!subTr) return;

    var sums = new Array(colCount).fill(0);
    var cyCnt = 0, lyCnt = 0, fyCnt = 0;

    for (var r3 = 0; r3 < visDataRows.length; r3++) {
      var tr3 = visDataRows[r3];
      if (tr3.classList.contains('k133-fyonly-row')) fyCnt++;
      else if (tr3.classList.contains('krito-lyonly-row-v1660')) lyCnt++;
      else cyCnt++;

      for (var c3 = 0; c3 < colCount && c3 < tr3.children.length; c3++) {
        var md3 = colMeta[c3], td3 = tr3.children[c3];
        if (!td3) continue;
        if (md3.kind === 'INR' || md3.kind === 'QTY') sums[c3] += parseNum(td3.textContent);
        else if (md3.kind === 'BA_INR' || md3.kind === 'BA_QTY') sums[c3] += Math.max(0, parseNum(td3.textContent));
        else if (md3.kind === 'UNIT') {
          var uBtn = td3.querySelector('button[data-k117-u], button[data-k113-u]');
          var uStr = uBtn ? (uBtn.getAttribute('data-k117-u') || uBtn.getAttribute('data-k113-u')) : td3.textContent;
          var um = String(uStr || '').match(/\d+/);
          if (um) sums[c3] += parseInt(um[0], 10) || 0;
        } else if (md3.kind === 'PINNED_QTY') {
          var pm = String(td3.textContent || '').replace(/,/g, '').match(/(\d+)\s*Qty/i);
          if (pm) sums[c3] += parseInt(pm[1], 10) || 0;
        }
      }
    }

    var byKey = {};
    for (var k = 0; k < colCount; k++) if (colMeta[k].mk) byKey[colMeta[k].mk] = sums[k];

    var shSt = selState ? (SHORT_STATE[selState] || selState) : '';
    var suf = (shSt && qSearch) ? (' · ' + shSt + ' · Filtered') : (shSt ? (' · ' + shSt) : (qSearch ? ' · Filtered' : ''));
    var cntTail = '(' + cyCnt + (lyCnt > 0 ? (' + ' + lyCnt + ' LY') : '') + (fyCnt > 0 ? (' + ' + fyCnt + ' FY') : '') + ')' + suf;

    if (subTr.children[partyIdx]) {
      var lblH = '<span class="k117-tot-lbl"><b>' + esc(cntTail) + '</b></span>';
      if (subTr.children[partyIdx].innerHTML !== lblH) subTr.children[partyIdx].innerHTML = lblH;
    }

    for (var sc = 0; sc < colCount && sc < subTr.children.length; sc++) {
      var md4 = colMeta[sc], sTd = subTr.children[sc];
      if (!sTd) continue;
      if (md4.kind === 'BA_INR') {
        var bhV = '<b style="color:#047857;">' + fmtI(sums[sc]) + '</b>';
        if (sTd.innerHTML !== bhV) sTd.innerHTML = bhV;
      } else if (md4.kind === 'BA_QTY') {
        var bhQ = '<b style="color:#065f46;">' + fmtQ(sums[sc]) + '</b>';
        if (sTd.innerHTML !== bhQ) sTd.innerHTML = bhQ;
      } else if (md4.kind === 'UNIT') {
        var uh = '<b style="color:#1d4ed8;">' + fmtQ(sums[sc]) + '</b>';
        if (sTd.innerHTML !== uh) sTd.innerHTML = uh;
      } else if (md4.kind === 'TYPE') {
        var thP = firstTypeHtml || '<span class="krito-type-pill-v1631 krito-tp-TERTIARY">TERTIARY</span>';
        if (sTd.innerHTML !== thP) sTd.innerHTML = thP;
      } else if (md4.kind === 'INR') {
        var hV = (md4.mk === 'V_CUR') ? ('<b style="color:#0284c7;">' + fmtI(sums[sc]) + '</b>') : ('<b>' + fmtI(sums[sc]) + '</b>');
        if (sTd.innerHTML !== hV) sTd.innerHTML = hV;
      } else if (md4.kind === 'QTY') {
        var hQ = '<b>' + fmtQ(sums[sc]) + '</b>';
        if (sTd.innerHTML !== hQ) sTd.innerHTML = hQ;
      } else if (md4.kind === 'GR') {
        var cVal = 0, lVal = 0;
        if (md4.mk === 'V_LY_TILL_GR') { cVal = byKey.V_CUR || 0; lVal = byKey.V_LY_TILL || 0; }
        else if (md4.mk === 'V_LY_FULL_GR') { cVal = byKey.V_CUR || 0; lVal = byKey.V_LY_FULL || 0; }
        else if (md4.mk === 'V_YTD_GR') { cVal = byKey.V_CY_YTD || 0; lVal = byKey.V_LY_YTD || 0; }
        else if (md4.mk === 'Q_LY_TILL_GR') { cVal = byKey.Q_CUR || 0; lVal = byKey.Q_LY_TILL || 0; }
        else if (md4.mk === 'Q_LY_FULL_GR') { cVal = byKey.Q_CUR || 0; lVal = byKey.Q_LY_FULL || 0; }
        else if (md4.mk === 'Q_YTD_GR') { cVal = byKey.Q_CY_YTD || 0; lVal = byKey.Q_LY_YTD || 0; }
        var hG = growthBadgeHtml(cVal, lVal);
        if (sTd.innerHTML !== hG) sTd.innerHTML = hG;
      } else if (md4.kind === 'DIS') {
        var mS = byKey.MRP !== undefined ? byKey.MRP : (mrpIdx >= 0 ? sums[mrpIdx] : 0);
        var vS = byKey.V_CUR !== undefined ? byKey.V_CUR : 0;
        var hD = '<b style="color:#dc2626;">' + ((mS > 0 && vS <= mS) ? (((mS - vS) / mS) * 100).toFixed(2) + '%' : '0.00%') + '</b>';
        if (sTd.innerHTML !== hD) sTd.innerHTML = hD;
      }
    }
  }

  // =========================================================================
  // 7. MASTER ORCHESTRATOR (ZERO setInterval / ZERO MutationObserver!)
  // =========================================================================
  function runFullPageSync133() {
    if (isSyncing133 || document.getElementById('viewerPinInp')) return;
    var updBanner = document.getElementById('kritoPendingUpdateBannerV16113');
    if (updBanner && typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD._kritoAllShardsReady108) {
      updBanner.style.display = 'none';
    }
    var cal = window._kritoTopCalendarStateV1648 || { active: false };
    if (cal.active && cal.fromIso && cal.toIso) return;

    var bundle = computeMasterBundle133();
    if (!bundle) return;

    isSyncing133 = true;
    try {
      syncHeroThreeBorderedBoxes133(bundle);
      syncManagerTable133(bundle);
      syncIndividualStoreTable133(bundle);
      syncDateWiseTable133(bundle);
    } catch (e) {} finally {
      isSyncing133 = false;
    }
  }

  // Shield v16.60 so it NEVER fights FY-ONLY rows or turns TOTAL into (56 + 30 LY)!
  if (typeof window.runFullLyPartiesAndSingleTotalV1660 === 'function' && !window.runFullLyPartiesAndSingleTotalV1660._v16133) {
    var orig60 = window.runFullLyPartiesAndSingleTotalV1660;
    window.runFullLyPartiesAndSingleTotalV1660 = function() {
      if (isSyncing133) return;
      var tb = document.getElementById('liveStoreTbody');
      var fyRows = tb ? Array.from(tb.querySelectorAll('tr.k133-fyonly-row')) : [];
      for (var i = 0; i < fyRows.length; i++) fyRows[i].classList.add('total-row');
      try {
        return orig60.apply(this, arguments);
      } finally {
        for (var j = 0; j < fyRows.length; j++) fyRows[j].classList.remove('total-row');
      }
    };
    window.runFullLyPartiesAndSingleTotalV1660._v16133 = true;
  }

  // Hook v16.97A synchronously so ZERO intermediate With-Promo flash happens!
  if (window._kritoV1697AHelpers && typeof window._kritoV1697AHelpers.runAll === 'function' && !window._kritoV1697AHelpers.runAll._v16133) {
    var orig97 = window._kritoV1697AHelpers.runAll;
    window._kritoV1697AHelpers.runAll = function() {
      var res = orig97.apply(this, arguments);
      runFullPageSync133();
      return res;
    };
    window._kritoV1697AHelpers.runAll._v16133 = true;
  }

  var tmr133 = 0;
  function schedule133(ms) {
    if (tmr133) clearTimeout(tmr133);
    tmr133 = setTimeout(function() {
      tmr133 = 0;
      runFullPageSync133();
    }, ms || 45);
  }

  // Listen to Hero Header Dropdown, State, Cluster, Report Tab & Search changes
  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoHeroHdrSelV1649') {
      var gc = document.querySelector('.grand-card');
      if (gc) gc.removeAttribute('data-k129-hero-sig');
      bundleCacheKey133 = '';
      schedule133(20);
      setTimeout(runFullPageSync133, 180);
      setTimeout(runFullPageSync133, 520);
      return;
    }
    if (el.id === 'kritoStateFilterSelV16113' || el.id === 'kritoStateFilterSelV16110' ||
        el.id === 'kritoGfClusterSelV1637' || el.id === 'kritoGfUnitSelV1637' || el.id === 'kritoGfHdrSelV1637' ||
        el.id === 'kritoReportDropSelV16109' || el.closest('.attr-bar')) {
      schedule133(45);
      setTimeout(runFullPageSync133, 240);
    }
  }, true);

  document.addEventListener('input', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoSmoothSearchInpV16109' || el.id === 'kritoGfPartyInpV1637') {
      schedule133(45);
      setTimeout(runFullPageSync133, 220);
    }
  }, true);

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('#kritoSmoothSearchClrV16109') || t.closest('#kritoGfClearBtnV1637') ||
        t.closest('.k105-frz-btn') || t.closest('[data-k105-unfrz]') ||
        t.closest('[data-krito-tab-v1626]') || t.closest('#kritoHeaderDataModeBtnV1647')) {
      schedule133(50);
      setTimeout(runFullPageSync133, 280);
    }
  }, true);

  window.addEventListener('resize', function() { schedule133(95); });

  ['renderApp', 'updateStoreTableBodyOnly', 'applyHeroHeaderConnectedLyV1649', 'applyGlobalFilterEverywhereV1637'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16133) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        schedule133(180);
        setTimeout(runFullPageSync133, 620);
        setTimeout(runFullPageSync133, 1300);
        return res;
      };
      window[fn]._v16133 = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    schedule133(200);
    setTimeout(runFullPageSync133, 900);
    setTimeout(runFullPageSync133, 1500);
  }

})();

/* ===== BLOCK S094_includeEnterAttributesEverywhereV16134 ===== */
(function includeEnterAttributesEverywhereV16134() {

  if (window._kritoV16134EnterAttrInstalled) return;
  window._kritoV16134EnterAttrInstalled = true;

  var sp134 = new URLSearchParams(window.location.search || '');
  if (sp134.get('ba') === '1' || sp134.has('ba_unit') || sp134.has('unit_name')) return;

  var BLANK_ALIASES = [
    '__BLANK_ATTR__',
    '(ENTER ATTRIBUTES)',
    'ENTER ATTRIBUTES',
    '⚠️ (ENTER ATTRIBUTES)',
    '(BLANK)',
    'BLANK',
    ''
  ];

  function isBlankAlias134(v) {
    var s = String(v == null ? '' : v).trim().toUpperCase().replace(/\s+/g, ' ');
    return s === '' || s === '__BLANK_ATTR__' || s === '(BLANK)' || s === 'BLANK' ||
      s === '(ENTER ATTRIBUTES)' || s === 'ENTER ATTRIBUTES' || s === '⚠️ (ENTER ATTRIBUTES)';
  }

  function isEnterAttrExplicitlyUnchecked134(headerName) {
    if (!headerName) return false;
    var hUp = String(headerName).trim().toUpperCase();

    try {
      if (typeof UNCHECKED_ATTR_VALS !== 'undefined' && UNCHECKED_ATTR_VALS) {
        var uKeys = Object.keys(UNCHECKED_ATTR_VALS);
        for (var i = 0; i < uKeys.length; i++) {
          if (uKeys[i].trim().toUpperCase() !== hUp) continue;
          var uSet = UNCHECKED_ATTR_VALS[uKeys[i]];
          if (uSet instanceof Set) {
            var foundUnchk = false;
            uSet.forEach(function(v) { if (isBlankAlias134(v)) foundUnchk = true; });
            if (foundUnchk) return true;
          }
        }
      }
    } catch (e) {}

    try {
      var bar = document.querySelector('.attr-bar');
      if (bar) {
        var cards = bar.querySelectorAll('.hdr-subbox-card, .krito-attr-vcol-v1623');
        for (var c = 0; c < cards.length; c++) {
          var txt = (cards[c].firstElementChild ? cards[c].firstElementChild.textContent : '').toUpperCase();
          if (txt.indexOf(hUp) === -1) continue;
          var chks = cards[c].querySelectorAll('input[type="checkbox"]');
          for (var j = 0; j < chks.length; j++) {
            var lbl = chks[j].closest('label');
            var oc = chks[j].getAttribute('onchange') || '';
            var lblTxt = lbl ? String(lbl.textContent || '') : '';
            if (oc.toUpperCase().indexOf('ENTER ATTRIBUTES') !== -1 || lblTxt.toUpperCase().indexOf('ENTER ATTRIBUTES') !== -1) {
              if (!chks[j].checked) return true;
            }
          }
        }
      }
    } catch (e) {}

    return false;
  }

  if (typeof window.getStrictAllowedHeaderSetV1641 === 'function' && !window.getStrictAllowedHeaderSetV1641._v16134) {
    var origGetStrict134 = window.getStrictAllowedHeaderSetV1641;
    window.getStrictAllowedHeaderSetV1641 = function(headerName) {
      var res = origGetStrict134.apply(this, arguments);
      if (!(res instanceof Set) || res.size === 0) return res;
      if (isEnterAttrExplicitlyUnchecked134(headerName)) return res;

      var out = new Set(res);
      for (var i = 0; i < BLANK_ALIASES.length; i++) {
        out.add(BLANK_ALIASES[i]);
      }
      return out;
    };
    window.getStrictAllowedHeaderSetV1641._v16134 = true;
  }

  if (typeof window.getAdminPermittedSubValues === 'function' && !window.getAdminPermittedSubValues._v16134) {
    var origPerm134 = window.getAdminPermittedSubValues;
    window.getAdminPermittedSubValues = function(mData, headerName) {
      var list = origPerm134.apply(this, arguments);
      try {
        var aObj = (mData && mData.attributes && mData.attributes[headerName]) ? mData.attributes[headerName] : null;
        if (aObj && Array.isArray(aObj.values)) {
          for (var i = 0; i < aObj.values.length; i++) {
            var v = aObj.values[i];
            if (isBlankAlias134(v) && list.indexOf(v) === -1) {
              list = list.concat([v]);
            }
          }
        }
      } catch (e) {}
      return list;
    };
    window.getAdminPermittedSubValues._v16134 = true;
  }

})();

/* ===== BLOCK S095_installExactFourPartyUnitMergesV16135 ===== */
(function installExactFourPartyUnitMergesV16135() {

  if (window._kritoV16135PartyMergeInstalled) return;
  window._kritoV16135PartyMergeInstalled = true;

  function normUp(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
  }
  function stripBrand(s) {
    return normUp(s)
      .replace(/[-–—]?\s*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)\s*$/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function comp(s) {
    return stripBrand(s).replace(/[^A-Z0-9]/g, '');
  }
  function compAmp(s) {
    return stripBrand(s).replace(/&/g, ' AND ').replace(/[^A-Z0-9]/g, '');
  }

  var RULES_135 = [
    {
      id: 'YS_KANGRA',
      matchSourceParty: function(name) { return comp(name) === 'YOUGALSONSKANGRA'; },
      matchSourceUnit:  function(name) { return comp(name) === 'YOUGALSONSKANGRA' && normUp(name) !== 'YOUGAL SONS - KANGRA'; },
      matchTargetParty: function(name) { return comp(name) === 'YOUGALSONS'; },
      matchTargetUnit:  function(name) { return comp(name) === 'YOUGALSONSKANGRA'; },
      defaultTargetParty: function(br) { return 'YOUGALSONS - (' + (br || 'ARROW') + ')'; },
      defaultTargetUnit:  'YOUGAL SONS - KANGRA',
      forceMultiSub: true
    },
    {
      id: 'YS_JP2',
      matchSourceParty: function(name) {
        var c = comp(name);
        return c === 'YOUGALSONSJAMMUJP2' || c === 'YOUGALSONSJP2';
      },
      matchSourceUnit:  function(name) {
        var c = comp(name);
        return (c === 'YOUGALSONSJAMMUJP2' || c === 'YOUGALSONSJP2') && normUp(name) !== 'YOUGAL SONS JAMMU - JP 2';
      },
      matchTargetParty: function(name) { return comp(name) === 'YOUGALSONS'; },
      matchTargetUnit:  function(name) {
        var c = comp(name);
        return c === 'YOUGALSONSJAMMUJP2' || c === 'YOUGALSONSJP2';
      },
      defaultTargetParty: function(br) { return 'YOUGALSONS - (' + (br || 'ARROW') + ')'; },
      defaultTargetUnit:  'YOUGAL SONS JAMMU - JP 2',
      forceMultiSub: true
    },
    {
      id: 'YS_JAMMU_GN',
      matchSourceParty: function(name) { return comp(name) === 'YOUGALSONSJAMMU'; },
      matchSourceUnit:  function(name) { return comp(name) === 'YOUGALSONSJAMMU'; },
      matchTargetParty: function(name) { return comp(name) === 'YOUGALSONS'; },
      matchTargetUnit:  function(name) { return comp(name) === 'YOUGALSONSJAMMUGN'; },
      defaultTargetParty: function(br) { return 'YOUGALSONS - (' + (br || 'ARROW') + ')'; },
      defaultTargetUnit:  'YOUGAL SONS JAMMU - GN',
      forceMultiSub: true
    },
    {
      id: 'LAL_SHIMLA',
      matchSourceParty: function(name) { return compAmp(name) === 'LALANDSONSSHIMLA'; },
      matchSourceUnit:  function(name) { return compAmp(name) === 'LALANDSONSSHIMLA'; },
      matchTargetParty: function(name) { return compAmp(name) === 'LALANDSONSREADYMADESHIMLA'; },
      matchTargetUnit:  function(name) { return compAmp(name) === 'LALANDSONSREADYMADESHIMLA'; },
      defaultTargetParty: function() { return 'LAL AND SONS READYMADE -SHIMLA'; },
      defaultTargetUnit:  'LAL AND SONS READYMADE -SHIMLA',
      forceMultiSub: false
    }
  ];

  function mergeAttrsMap135(dst, src) {
    if (!src || typeof src !== 'object') return dst || {};
    if (!dst || typeof dst !== 'object') dst = {};
    Object.keys(src).forEach(function(h) {
      var sm = src[h]; if (!sm || typeof sm !== 'object') return;
      if (!dst[h]) dst[h] = {};
      Object.keys(sm).forEach(function(v) {
        dst[h][v] = (Number(dst[h][v]) || 0) + (Number(sm[v]) || 0);
      });
    });
    return dst;
  }

  function applyRuleOnPeriod135(pObj, br, rule) {
    var changed = false;
    var tParty = rule.defaultTargetParty(br);
    var tUnit  = rule.defaultTargetUnit;

    if (Array.isArray(pObj.stores)) {
      var dst = null;
      for (var i = 0; i < pObj.stores.length; i++) {
        if (pObj.stores[i] && rule.matchTargetParty(pObj.stores[i].party)) {
          dst = pObj.stores[i];
          tParty = dst.party;
          break;
        }
      }
      if (dst && Array.isArray(dst.subStores)) {
        for (var u0 = 0; u0 < dst.subStores.length; u0++) {
          if (dst.subStores[u0] && rule.matchTargetUnit(dst.subStores[u0].store) && !rule.matchSourceUnit(dst.subStores[u0].store)) {
            tUnit = dst.subStores[u0].store;
            break;
          }
        }
      }

      var kept = [], srcs = [];
      for (var s = 0; s < pObj.stores.length; s++) {
        var st = pObj.stores[s];
        if (st && rule.matchSourceParty(st.party)) srcs.push(st);
        else kept.push(st);
      }

      if (srcs.length > 0) {
        changed = true;
        if (!dst) {
          dst = {
            party: tParty,
            manager: srcs[0].manager || 'Unassigned',
            qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0,
            lastUpd: srcs[0].lastUpd || '',
            subStores: rule.forceMultiSub ? [] : undefined
          };
          kept.push(dst);
        }

        var needSub = rule.forceMultiSub || (Array.isArray(dst.subStores) && dst.subStores.length > 0);
        var uDst = null;
        if (needSub) {
          if (!Array.isArray(dst.subStores)) {
            dst.subStores = [{
              store: dst.party,
              manager: dst.manager || 'Unassigned',
              qty: Number(dst.qty) || 0,
              net: Number(dst.net) || 0,
              mrp: Number(dst.mrp) || 0,
              disc: Number(dst.disc) || 0,
              discPct: Number(dst.discPct) || 0,
              attrs: {}
            }];
          }
          uDst = dst.subStores.find(function(x) { return x && rule.matchTargetUnit(x.store) && !rule.matchSourceUnit(x.store); });
          if (!uDst) {
            uDst = {
              store: tUnit,
              manager: dst.manager || srcs[0].manager || 'Unassigned',
              qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0,
              attrs: {}
            };
            dst.subStores.push(uDst);
          }
        }

        for (var k = 0; k < srcs.length; k++) {
          var sr = srcs[k];
          var sq = Number(sr.qty) || 0, sn = Number(sr.net) || 0, sm = Number(sr.mrp) || 0, sd = Number(sr.disc) || 0;
          dst.qty  = (Number(dst.qty) || 0) + sq;
          dst.net  = (Number(dst.net) || 0) + sn;
          dst.mrp  = (Number(dst.mrp) || 0) + sm;
          dst.disc = (Number(dst.disc) || 0) + sd;
          dst.discPct = dst.mrp > 0 ? Number(((dst.disc / dst.mrp) * 100).toFixed(2)) : 0;
          if (!dst.lastUpd && sr.lastUpd) dst.lastUpd = sr.lastUpd;

          if (uDst) {
            uDst.qty  = (Number(uDst.qty) || 0) + sq;
            uDst.net  = (Number(uDst.net) || 0) + sn;
            uDst.mrp  = (Number(uDst.mrp) || 0) + sm;
            uDst.disc = (Number(uDst.disc) || 0) + sd;
            uDst.discPct = uDst.mrp > 0 ? Number(((uDst.disc / uDst.mrp) * 100).toFixed(2)) : 0;
            if (Array.isArray(sr.subStores)) {
              sr.subStores.forEach(function(su) { if (su && su.attrs) uDst.attrs = mergeAttrsMap135(uDst.attrs, su.attrs); });
            }
          }
        }
        pObj.stores = kept;
      }

      if (dst && Array.isArray(dst.subStores) && dst.subStores.length > 0) {
        var keepSubs = [], srcSubs = [];
        for (var u2 = 0; u2 < dst.subStores.length; u2++) {
          var su2 = dst.subStores[u2];
          if (!su2) continue;
          if (rule.matchSourceUnit(su2.store)) srcSubs.push(su2);
          else keepSubs.push(su2);
        }
        if (srcSubs.length > 0) {
          changed = true;
          var targetSub = keepSubs.find(function(x) { return x && rule.matchTargetUnit(x.store); });
          if (!targetSub) {
            targetSub = {
              store: tUnit,
              manager: dst.manager || srcSubs[0].manager || 'Unassigned',
              qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0,
              attrs: {}
            };
            keepSubs.push(targetSub);
          }
          for (var ss = 0; ss < srcSubs.length; ss++) {
            targetSub.qty  = (Number(targetSub.qty) || 0) + (Number(srcSubs[ss].qty) || 0);
            targetSub.net  = (Number(targetSub.net) || 0) + (Number(srcSubs[ss].net) || 0);
            targetSub.mrp  = (Number(targetSub.mrp) || 0) + (Number(srcSubs[ss].mrp) || 0);
            targetSub.disc = (Number(targetSub.disc) || 0) + (Number(srcSubs[ss].disc) || 0);
            targetSub.discPct = targetSub.mrp > 0 ? Number(((targetSub.disc / targetSub.mrp) * 100).toFixed(2)) : 0;
            if (srcSubs[ss].attrs) targetSub.attrs = mergeAttrsMap135(targetSub.attrs, srcSubs[ss].attrs);
          }
          dst.subStores = keepSubs;
        }
      }
    }

    var tPartyUp = normUp(tParty);

    if (Array.isArray(pObj.pending)) {
      var oLen = pObj.pending.length;
      pObj.pending = pObj.pending.filter(function(p) { return !(p && rule.matchSourceParty(p.party)); });
      if (pObj.pending.length !== oLen) changed = true;
    }

    if (pObj.daily && Array.isArray(pObj.daily.p) && Array.isArray(pObj.daily.r)) {
      var pd = pObj.daily.p, srcP = {}, dstP = -1;
      for (var pi = 0; pi < pd.length; pi++) {
        if (rule.matchTargetParty(pd[pi]) && !rule.matchSourceParty(pd[pi])) dstP = pi;
        else if (rule.matchSourceParty(pd[pi])) srcP[pi] = true;
      }
      if (Object.keys(srcP).length > 0) {
        changed = true;
        if (dstP < 0) { dstP = pd.length; pd.push(tParty); }
        for (var di = 0; di < pObj.daily.r.length; di++) {
          var ents = pObj.daily.r[di][6];
          if (!Array.isArray(ents)) continue;
          var dEnt = null, nEnts = [];
          for (var ei = 0; ei < ents.length; ei++) {
            var e = ents[ei];
            if (e[0] === dstP) { dEnt = e; nEnts.push(e); }
            else if (srcP[e[0]]) {
              if (!dEnt) {
                dEnt = [dstP, e[1], Number(e[2]) || 0, Number(e[3]) || 0, Number(e[4]) || 0, Number(e[5]) || 0];
                nEnts.push(dEnt);
              } else {
                for (var z = 2; z <= 5; z++) dEnt[z] = (Number(dEnt[z]) || 0) + (Number(e[z]) || 0);
              }
            } else {
              nEnts.push(e);
            }
          }
          pObj.daily.r[di][6] = nEnts;
        }
      }
    }

    if (pObj.unitDaily && Array.isArray(pObj.unitDaily.u) && Array.isArray(pObj.unitDaily.r)) {
      var ud = pObj.unitDaily.u, srcU = {}, dstU = -1;
      for (var ui = 0; ui < ud.length; ui++) {
        var pts = String(ud[ui] || '').split('||');
        var pp = pts[0] || '', up = pts[1] || pts[0] || '';
        if (rule.matchTargetParty(pp) && rule.matchTargetUnit(up) && !rule.matchSourceUnit(up)) {
          dstU = ui;
        } else if (rule.matchSourceParty(pp) || rule.matchSourceUnit(up)) {
          srcU[ui] = true;
        }
      }
      if (Object.keys(srcU).length > 0) {
        changed = true;
        if (dstU < 0) { dstU = ud.length; ud.push(tParty + '||' + tUnit); }
        for (var udi = 0; udi < pObj.unitDaily.r.length; udi++) {
          var uEnts = pObj.unitDaily.r[udi][2];
          if (!Array.isArray(uEnts)) continue;
          var du = null, nu = [];
          for (var ue = 0; ue < uEnts.length; ue++) {
            var tup = uEnts[ue];
            if (tup[0] === dstU) { du = tup; nu.push(tup); }
            else if (srcU[tup[0]]) {
              if (!du) {
                du = [dstU, Number(tup[1]) || 0, Number(tup[2]) || 0, Number(tup[3]) || 0, Number(tup[4]) || 0];
                nu.push(du);
              } else {
                for (var z2 = 1; z2 <= 4; z2++) du[z2] = (Number(du[z2]) || 0) + (Number(tup[z2]) || 0);
              }
            } else {
              nu.push(tup);
            }
          }
          pObj.unitDaily.r[udi][2] = nu;
        }
      }
    }

    if (pObj.attributes && typeof pObj.attributes === 'object') {
      Object.keys(pObj.attributes).forEach(function(h) {
        var byS = pObj.attributes[h] && pObj.attributes[h].byStore;
        if (!byS) return;
        var ks = Object.keys(byS);
        var dk = ks.find(function(k) { return rule.matchTargetParty(k) && !rule.matchSourceParty(k); }) || tPartyUp;
        for (var i = 0; i < ks.length; i++) {
          if (!rule.matchSourceParty(ks[i])) continue;
          changed = true;
          if (!byS[dk]) byS[dk] = {};
          Object.keys(byS[ks[i]] || {}).forEach(function(v) {
            byS[dk][v] = (Number(byS[dk][v]) || 0) + (Number(byS[ks[i]][v]) || 0);
          });
          delete byS[ks[i]];
        }
      });
    }

    if (pObj.cube && Array.isArray(pObj.cube.p)) {
      for (var ci = 0; ci < pObj.cube.p.length; ci++) {
        if (rule.matchSourceParty(pObj.cube.p[ci])) {
          pObj.cube.p[ci] = tPartyUp;
          changed = true;
        }
      }
    }

    if (pObj.bills && pObj.bills.byStore && typeof pObj.bills.byStore === 'object') {
      var bS = pObj.bills.byStore, bKs = Object.keys(bS);
      var bDk = bKs.find(function(k) { return rule.matchTargetParty(k) && !rule.matchSourceParty(k); }) || tPartyUp;
      for (var bi = 0; bi < bKs.length; bi++) {
        if (!rule.matchSourceParty(bKs[bi])) continue;
        changed = true;
        bS[bDk] = (Number(bS[bDk]) || 0) + (Number(bS[bKs[bi]]) || 0);
        delete bS[bKs[bi]];
      }
    }
    if (pObj.sellOutSplit && pObj.sellOutSplit.byStore && typeof pObj.sellOutSplit.byStore === 'object') {
      var sS = pObj.sellOutSplit.byStore, sKs = Object.keys(sS);
      var sDk = sKs.find(function(k) { return rule.matchTargetParty(k) && !rule.matchSourceParty(k); }) || tPartyUp;
      for (var si = 0; si < sKs.length; si++) {
        if (!rule.matchSourceParty(sKs[si])) continue;
        changed = true;
        var srcArr = sS[sKs[si]] || [0, 0, 0, 0];
        if (!Array.isArray(sS[sDk])) sS[sDk] = [0, 0, 0, 0];
        for (var idx = 0; idx < 4; idx++) sS[sDk][idx] = (Number(sS[sDk][idx]) || 0) + (Number(srcArr[idx]) || 0);
        delete sS[sKs[si]];
      }
    }

    return changed;
  }

  function mergeAllFourRulesPeriod135(pObj, br) {
    if (!pObj || typeof pObj !== 'object' || pObj._k135MergeDone) return false;
    pObj._k135MergeDone = true;
    var any = false;
    for (var i = 0; i < RULES_135.length; i++) {
      if (applyRuleOnPeriod135(pObj, br, RULES_135[i])) any = true;
    }
    return any;
  }

  function mergeAllFourRulesPayload135() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return false;
    var any = false;
    if (LIVE_PAYLOAD.datasets) {
      Object.keys(LIVE_PAYLOAD.datasets).forEach(function(tk) {
        var t = LIVE_PAYLOAD.datasets[tk]; if (!t) return;
        Object.keys(t).forEach(function(br) {
          var b = t[br]; if (!b) return;
          Object.keys(b).forEach(function(pk) {
            if (mergeAllFourRulesPeriod135(b[pk], br)) any = true;
          });
        });
      });
    }
    if (LIVE_PAYLOAD.brands) {
      Object.keys(LIVE_PAYLOAD.brands).forEach(function(br) {
        var b = LIVE_PAYLOAD.brands[br]; if (!b) return;
        Object.keys(b).forEach(function(pk) {
          if (mergeAllFourRulesPeriod135(b[pk], br)) any = true;
        });
      });
    }
    return any;
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'renderPartySubStoresModal'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16135) {
      var orig = window[fn];
      window[fn] = function() {
        try { mergeAllFourRulesPayload135(); } catch (e) {}
        return orig.apply(this, arguments);
      };
      window[fn]._v16135 = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    var didMerge = mergeAllFourRulesPayload135();
    if (didMerge && !document.getElementById('viewerPinInp') && typeof window.renderApp === 'function') {
      window.renderApp();
    }
  }

})();

/* ===== BLOCK S096_BASE_OR_INLINE ===== */
window._kritoV16106TillDatePermanentFixInstalled = true;
window._kritoV16107TillDateLyAvgHeaderYearInstalled = true;
window._kritoV16115ExcelSubtotalFreezeInstalled = true;

/* ===== BLOCK S097_permanentZeroBlinkAndCleanSubtotalFixV16136 ===== */
(function permanentZeroBlinkAndCleanSubtotalFixV16136() {

  if (window._kritoV16136ZeroBlinkInstalled) return;
  window._kritoV16136ZeroBlinkInstalled = true;

  var sp136 = new URLSearchParams(window.location.search || '');
  if (sp136.get('ba') === '1' || sp136.has('ba_unit') || sp136.has('unit_name')) return;

  if (!document.getElementById('kritoV16136FixCss')) {
    var st = document.createElement('style');
    st.id = 'kritoV16136FixCss';
    st.textContent = 'table.k117-excel-tbl > thead > tr.k117-excel-sub-row > td{transform:none !important;-webkit-transform:none !important;will-change:auto !important;backface-visibility:visible !important;}';
    document.head.appendChild(st);
  }

  function patchSubtotalLabelClean136() {
    if (document.getElementById('viewerPinInp')) return;
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var thRow = table.querySelector('thead tr:first-child');
    var subTr = table.querySelector('thead tr.k117-excel-sub-row');
    if (!thRow || !subTr) return;

    var ths = Array.from(thRow.children);
    var partyIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var u = String(ths[i].getAttribute('data-k105-label') || ths[i].getAttribute('data-orig-title-v1624') || ths[i].textContent || '').toUpperCase();
      if (u.indexOf('PARTY / STORE') !== -1) { partyIdx = i; break; }
    }
    if (partyIdx < 0 || !subTr.children[partyIdx]) return;

    var rows = Array.from(tbody.children);
    var cyCnt = 0, lyCnt = 0, fyCnt = 0;
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') ||
          tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') ||
          tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633') ||
          tr.classList.contains('krito-gfilt-unit-row-v1637')) continue;
      if (tr.style.display === 'none' || tr.classList.contains('k117-row-hid') || tr.classList.contains('k117-unit-hid') ||
          tr.classList.contains('k116-row-hid') || tr.classList.contains('k113-row-hid') ||
          tr.classList.contains('k109-row-hidden') || tr.classList.contains('krito-gfilt-hidden-v1637') ||
          tr.classList.contains('krito-hidden-primary-v1631')) continue;

      if (tr.classList.contains('k133-fyonly-row') || tr.classList.contains('k132-fyonly-row') ||
          tr.classList.contains('k131-fyonly-row') || tr.classList.contains('k130-fyonly-row')) fyCnt++;
      else if (tr.classList.contains('krito-lyonly-row-v1660')) lyCnt++;
      else cyCnt++;
    }

    var selSt = document.getElementById('kritoStateFilterSelV16113') || document.getElementById('kritoStateFilterSelV16110');
    var qInp = document.getElementById('kritoSmoothSearchInpV16109');
    var stV = selSt ? String(selSt.value || '').trim() : '';
    var qV = qInp ? String(qInp.value || '').trim() : '';
    var shortMap = { 'Jammu & Kashmir':'J&K', 'Himachal Pradesh':'Himachal', 'Uttar Pradesh':'UP', 'Uttarakhand':'UK', 'Madhya Pradesh':'MP', 'West Bengal':'WB', 'Delhi / NCR':'Delhi', 'Other / Unmapped':'Other' };
    var sh = stV ? (shortMap[stV] || stV) : '';
    var suf = (sh && qV) ? (' · ' + sh + ' · Filtered') : (sh ? (' · ' + sh) : (qV ? ' · Filtered' : ''));
    var tail = '(' + cyCnt + (lyCnt > 0 ? (' + ' + lyCnt + ' LY') : '') + (fyCnt > 0 ? (' + ' + fyCnt + ' FY') : '') + ')' + suf;
    var wantHtml = '<span class="k117-tot-lbl"><b>' + tail + '</b></span>';
    if (subTr.children[partyIdx].innerHTML !== wantHtml) {
      subTr.children[partyIdx].innerHTML = wantHtml;
    }
  }

  var t136 = 0;
  function sched136(ms) {
    if (t136) clearTimeout(t136);
    t136 = setTimeout(function() { t136 = 0; try { patchSubtotalLabelClean136(); } catch (e) {} }, ms || 80);
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'applyGlobalFilterEverywhereV1637', 'applyHeroHeaderConnectedLyV1649'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16136) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        sched136(220);
        setTimeout(patchSubtotalLabelClean136, 700);
        setTimeout(patchSubtotalLabelClean136, 1380);
        return res;
      };
      window[fn]._v16136 = true;
    }
  });

  document.addEventListener('change', function(ev) {
    if (ev.target && (ev.target.id === 'kritoStateFilterSelV16113' || ev.target.id === 'kritoStateFilterSelV16110' || ev.target.id === 'kritoHeroHdrSelV1649')) {
      sched136(200);
    }
  }, true);
  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'kritoSmoothSearchInpV16109') sched136(200);
  }, true);
  window.addEventListener('resize', function() { sched136(140); });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    sched136(300);
    setTimeout(patchSubtotalLabelClean136, 1100);
  }

})();

/* ===== BLOCK S098_installPermanentZeroBlinkAndAllBoxExactSyncV16137 ===== */
(function installPermanentZeroBlinkAndAllBoxExactSyncV16137() {

  if (window._kritoV16137Installed) return;
  window._kritoV16137Installed = true;

  var sp137 = new URLSearchParams(window.location.search || '');
  if (sp137.get('ba') === '1' || sp137.has('ba_unit') || sp137.has('unit_name')) return;

  var isOwnWrite137 = false;
  var ALLOWED_DT = { TERTIARY: true, SELL_IN: true, SELL_OUT: true };
  var SHORT_STATE = {
    'Jammu & Kashmir': 'J&K', 'Himachal Pradesh': 'Himachal', 'Uttar Pradesh': 'UP',
    'Uttarakhand': 'UK', 'Madhya Pradesh': 'MP', 'West Bengal': 'WB',
    'Delhi / NCR': 'Delhi', 'Other / Unmapped': 'Other'
  };

  var innerDesc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
  if (innerDesc && innerDesc.get && innerDesc.set && !Element.prototype._k137InnerPatched) {
    Object.defineProperty(Element.prototype, 'innerHTML', {
      configurable: true,
      enumerable: innerDesc.enumerable,
      get: function() { return innerDesc.get.call(this); },
      set: function(val) {
        try {
          if (!isOwnWrite137) {
            if (this.getAttribute && this.getAttribute('data-k137-lock') === '1') {
              return;
            }
            var tag = this.tagName;
            if (tag === 'TD' || tag === 'TH') {
              if (!this.querySelector('input, select, textarea') && innerDesc.get.call(this) === String(val)) {
                return;
              }
            }
          }
        } catch (e) {}
        return innerDesc.set.call(this, val);
      }
    });
    Element.prototype._k137InnerPatched = true;
  }

  var textDesc = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
  if (textDesc && textDesc.get && textDesc.set && !Node.prototype._k137TextPatched) {
    Object.defineProperty(Node.prototype, 'textContent', {
      configurable: true,
      enumerable: textDesc.enumerable,
      get: function() { return textDesc.get.call(this); },
      set: function(val) {
        try {
          if (!isOwnWrite137 && this.nodeType === 1) {
            if (this.getAttribute && this.getAttribute('data-k137-lock') === '1') {
              return;
            }
            if ((this.tagName === 'TD' || this.tagName === 'TH') && textDesc.get.call(this) === String(val)) {
              return;
            }
          }
        } catch (e) {}
        return textDesc.set.call(this, val);
      }
    });
    Node.prototype._k137TextPatched = true;
  }

  function writeLockedHtml137(el, html) {
    if (!el) return;
    el.setAttribute('data-k137-lock', '1');
    if (el.innerHTML === html) return;
    isOwnWrite137 = true;
    try { el.innerHTML = html; } finally { isOwnWrite137 = false; }
  }

  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s).replace(/[-–—]?\s*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)\s*$/g, '').replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function getCaseEntry(obj, key) {
    if (!obj || !key) return null;
    if (obj[key] !== undefined) return obj[key];
    var ku = normUp(key), ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) if (normUp(ks[i]) === ku) return obj[ks[i]];
    return null;
  }
  function getCleanTh(th) {
    if (!th) return '';
    var raw = th.getAttribute('data-k105-label') || th.getAttribute('data-orig-title-v1624') || th.getAttribute('data-orig-title-v1626') || th.textContent || '';
    return raw.replace(/❄️|Frozen|Freeze|📌/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
  }
  function growthBadgeHtml(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }

  function getActiveDt() {
    return (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
  }
  function getBrandDs() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = getActiveDt();
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? String(ACTIVE_BRAND) : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    return null;
  }
  function findGrp5Header(ds) {
    if (!ds) return '';
    var ks = Object.keys(ds);
    for (var i = 0; i < ks.length; i++) {
      var p = ds[ks[i]];
      if (p && p.attributes) {
        var g5 = Object.keys(p.attributes).find(function(h) {
          var u = normUp(h);
          return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5';
        });
        if (g5) return g5;
      }
    }
    return '';
  }
  function getActiveHeroHdr(ds) {
    var sel = document.getElementById('kritoHeroHdrSelV1649');
    if (sel && sel.value) return sel.value;
    try {
      var sv = localStorage.getItem('krito_hero_ly_header_v1649');
      if (sv) return sv;
    } catch (e) {}
    return findGrp5Header(ds) || 'ALL_WITH_PROMO';
  }
  function getAllowedSet137(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s41 = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s41 instanceof Set && s41.size > 0) return s41;
    }
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues) {
      var arr = getCaseEntry(ACTIVE_LINK.allowedHeaderValues, headerName);
      if (Array.isArray(arr) && arr.length > 0) {
        var s = new Set();
        arr.forEach(function(v) { s.add(normUp(v)); });
        s.add('(ENTER ATTRIBUTES)');
        s.add('__BLANK_ATTR__');
        return s;
      }
    }
    return null;
  }
  function isSubValOk137(v, allowSet) {
    var vu = normUp(v);
    if (allowSet instanceof Set) {
      if (allowSet.has(vu)) return true;
      if ((vu === '' || vu === '(BLANK)' || vu === 'BLANK' || vu.indexOf('ENTER ATTRIBUTES') !== -1) &&
          (allowSet.has('(ENTER ATTRIBUTES)') || allowSet.has('__BLANK_ATTR__'))) return true;
      return false;
    }
    return vu.indexOf('PROMO') === -1;
  }
  function getGlobalFlt137() {
    var cl = document.getElementById('kritoGfClusterSelV1637');
    var pt = document.getElementById('kritoGfPartyInpV1637');
    var clUp = cl ? String(cl.value || '').trim().toUpperCase() : '';
    var ptLow = pt ? String(pt.value || '').trim().toLowerCase() : '';
    return { clusterUp: clUp, partyLow: ptLow, active: !!(clUp || ptLow) };
  }
  function passesFlt137(party, mgr, flt) {
    if (!flt || !flt.active) return true;
    if (flt.clusterUp && String(mgr || '').trim().toUpperCase() !== flt.clusterUp) return false;
    if (flt.partyLow && String(party || '').toLowerCase().indexOf(flt.partyLow) === -1) return false;
    return true;
  }

  function indexPeriodByParty137(pObj, headerName) {
    var byComp = {};
    if (!pObj) return byComp;

    var metaByComp = {};
    if (Array.isArray(pObj.stores)) {
      for (var s = 0; s < pObj.stores.length; s++) {
        var st = pObj.stores[s]; if (!st || !st.party) continue;
        var c0 = comp(st.party);
        if (!metaByComp[c0]) metaByComp[c0] = { party: st.party, manager: st.manager || 'Unassigned', qty: 0, net: 0, mrp: 0, disc: 0 };
        metaByComp[c0].qty += Number(st.qty) || 0;
        metaByComp[c0].net += Number(st.net) || 0;
        metaByComp[c0].mrp += Number(st.mrp) || 0;
        metaByComp[c0].disc += Number(st.disc) || 0;
      }
    }

    if (!headerName || headerName === 'ALL_WITH_PROMO') {
      Object.keys(metaByComp).forEach(function(c) {
        var m = metaByComp[c];
        byComp[c] = { party: m.party, manager: m.manager, qty: m.qty, net: m.net, mrp: m.mrp, disc: m.disc };
      });
      return byComp;
    }

    var allowSet = getAllowedSet137(headerName);
    if (pObj.cube && Array.isArray(pObj.cube.h) && Array.isArray(pObj.cube.r)) {
      var ci = pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(headerName); });
      if (ci !== -1) {
        var pDict = pObj.cube.p || [], vDict = pObj.cube.v[ci] || [], off = 1 + pObj.cube.h.length;
        var allowedIdx = new Set();
        for (var vi = 0; vi < vDict.length; vi++) if (isSubValOk137(vDict[vi], allowSet)) allowedIdx.add(vi);
        for (var ri = 0; ri < pObj.cube.r.length; ri++) {
          var tup = pObj.cube.r[ri];
          if (!allowedIdx.has(tup[1 + ci])) continue;
          var pNm = pDict[tup[0]] || ''; if (!pNm) continue;
          var cp = comp(pNm);
          if (!byComp[cp]) {
            var mm = metaByComp[cp];
            byComp[cp] = { party: mm ? mm.party : pNm, manager: mm ? mm.manager : 'Unassigned', qty: 0, net: 0, mrp: 0, disc: 0 };
          }
          byComp[cp].qty += Number(tup[off]) || 0;
          byComp[cp].net += Number(tup[off + 1]) || 0;
          byComp[cp].mrp += Number(tup[off + 2]) || 0;
          byComp[cp].disc += Number(tup[off + 3]) || 0;
        }
        if (Object.keys(byComp).length > 0) return byComp;
      }
    }

    var aObj = pObj.attributes ? getCaseEntry(pObj.attributes, headerName) : null;
    if (aObj && aObj.byStore) {
      Object.keys(metaByComp).forEach(function(cp) {
        var mm = metaByComp[cp];
        var stAttr = getCaseEntry(aObj.byStore, mm.party);
        if (!stAttr) {
          var bsKs = Object.keys(aObj.byStore);
          for (var bk = 0; bk < bsKs.length; bk++) {
            if (comp(bsKs[bk]) === cp) { stAttr = aObj.byStore[bsKs[bk]]; break; }
          }
        }
        if (!stAttr) return;
        var pq = 0;
        Object.keys(stAttr).forEach(function(v) { if (isSubValOk137(v, allowSet)) pq += Number(stAttr[v]) || 0; });
        var ratio = mm.qty > 0 ? Math.min(1, Math.max(0, pq / mm.qty)) : 0;
        byComp[cp] = { party: mm.party, manager: mm.manager, qty: pq, net: mm.net * ratio, mrp: mm.mrp * ratio, disc: mm.disc * ratio };
      });
      if (Object.keys(byComp).length > 0) return byComp;
    }

    Object.keys(metaByComp).forEach(function(c) {
      var m = metaByComp[c];
      byComp[c] = { party: m.party, manager: m.manager, qty: m.qty, net: m.net, mrp: m.mrp, disc: m.disc };
    });
    return byComp;
  }

  function sumPeriodHeader137(pObj, headerName, flt) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!pObj) return out;
    var hasFlt = !!(flt && flt.active);
    var isFull = (!headerName || headerName === 'ALL_WITH_PROMO');

    if (isFull) {
      if (!hasFlt) {
        var gt = pObj.grandTotal || pObj.summary;
        if (gt) return { qty: Number(gt.qty) || 0, net: Number(gt.net) || 0, mrp: Number(gt.mrp) || 0, disc: Number(gt.disc) || 0, hasData: true };
      }
      if (Array.isArray(pObj.stores)) {
        for (var i = 0; i < pObj.stores.length; i++) {
          var s = pObj.stores[i];
          if (!s || !passesFlt137(s.party, s.manager, flt)) continue;
          out.qty += Number(s.qty) || 0; out.net += Number(s.net) || 0;
          out.mrp += Number(s.mrp) || 0; out.disc += Number(s.disc) || 0;
          out.hasData = true;
        }
      }
      return out;
    }

    var allowSet = getAllowedSet137(headerName);
    if (!hasFlt) {
      var aObj = pObj.attributes ? getCaseEntry(pObj.attributes, headerName) : null;
      if (aObj && aObj.totalsMetrics) {
        Object.keys(aObj.totalsMetrics).forEach(function(v) {
          if (!isSubValOk137(v, allowSet)) return;
          var arr = aObj.totalsMetrics[v];
          if (!Array.isArray(arr)) return;
          out.qty += Number(arr[0]) || 0; out.net += Number(arr[1]) || 0;
          out.mrp += Number(arr[2]) || 0; out.disc += Number(arr[3]) || 0;
          out.hasData = true;
        });
        if (out.hasData) return out;
      }
    }

    var pMap = indexPeriodByParty137(pObj, headerName);
    Object.keys(pMap).forEach(function(cp) {
      var r = pMap[cp];
      if (!passesFlt137(r.party, r.manager, flt)) return;
      out.qty += r.qty; out.net += r.net; out.mrp += r.mrp; out.disc += r.disc;
      out.hasData = true;
    });
    return out;
  }

  function fixHeroTopLeftGrp5Ly137() {
    if (!ALLOWED_DT[getActiveDt()]) return;
    var cal = window._kritoTopCalendarStateV1648 || { active: false };
    if (cal.active && cal.fromIso && cal.toIso) return;

    var ds = getBrandDs();
    var actM = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    var lyM = (typeof getLastYearPeriodKey === 'function' && actM) ? getLastYearPeriodKey(actM) : '';
    if (!ds || !actM || !lyM || !ds[lyM]) return;

    var g5Hdr = findGrp5Header(ds);
    if (!g5Hdr) return;
    var flt = getGlobalFlt137();
    var cyG5 = sumPeriodHeader137(ds[actM], g5Hdr, flt);
    var lyG5 = sumPeriodHeader137(ds[lyM], g5Hdr, flt);
    if (!lyG5.hasData) return;

    var gc = document.querySelector('.grand-card');
    if (!gc) return;
    var boxes = gc.querySelectorAll('.kpi-box');

    for (var i = 0; i < boxes.length; i++) {
      var left = boxes[i].querySelector('.kpi-split > .kpi-left');
      if (!left) continue;
      var lblEl = left.querySelector('.kpi-lbl');
      var subEl = left.querySelector('.kpi-sub');
      if (!lblEl || !subEl) continue;

      var u = String(lblEl.textContent || '').toUpperCase();
      if (u.indexOf('GRP 5') === -1 && u.indexOf('GROUP 5') === -1) continue;

      var mk = u.indexOf('DISCOUNT') !== -1 ? 'disc'
        : (u.indexOf('MRP') !== -1 ? 'mrp'
        : (u.indexOf('VALUE') !== -1 ? 'net'
        : (u.indexOf('QTY') !== -1 ? 'qty' : '')));
      if (!mk) continue;

      var fmt = (mk === 'qty') ? fmtQ : fmtI;
      var cyV = Math.round(cyG5[mk] || 0);
      var lyV = Math.round(lyG5[mk] || 0);
      writeLockedHtml137(subEl, '<span>LY: ' + fmt(lyV) + '</span> ' + growthBadgeHtml(cyV, lyV));
    }
  }

  function fixAndLockManagerSummary137() {
    if (!ALLOWED_DT[getActiveDt()]) return;
    var cal = window._kritoTopCalendarStateV1648 || { active: false };
    if (cal.active && cal.fromIso && cal.toIso) return;

    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (!bar) return;
    var card = bar.parentElement;
    while (card && card.parentElement && !card.querySelector('table')) card = card.parentElement;
    var table = card ? card.querySelector('table') : null;
    if (!table) return;
    var thRow = table.querySelector('thead tr:first-child'), tbody = table.querySelector('tbody');
    if (!thRow || !tbody) return;

    var ds = getBrandDs();
    var actM = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    var lyM = (typeof getLastYearPeriodKey === 'function' && actM) ? getLastYearPeriodKey(actM) : '';
    if (!ds || !actM) return;

    var hdr = getActiveHeroHdr(ds);
    var flt = getGlobalFlt137();
    var curHero = sumPeriodHeader137(ds[actM], hdr, flt);
    var lyHero  = lyM ? sumPeriodHeader137(ds[lyM], hdr, flt) : { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    var curMap  = indexPeriodByParty137(ds[actM], hdr);
    var lyMap   = lyM ? indexPeriodByParty137(ds[lyM], hdr) : {};

    var allTrs = Array.from(tbody.children);
    var mergedTokens = new Set();
    for (var m0 = 0; m0 < allTrs.length; m0++) {
      var t0 = allTrs[m0];
      if (!t0 || t0.classList.contains('total-row') || t0.classList.contains('krito-lymgr-row-v1650') ||
          t0.classList.contains('krito-type-subrow-v1631') || t0.classList.contains('expand-drawer-row')) continue;
      var lb0 = String(t0.children[0] ? t0.children[0].textContent : '').replace(/LY ONLY/gi, '').trim();
      lb0.split('/').forEach(function(tok) { var u = normUp(tok); if (u) mergedTokens.add(u); });
    }
    for (var m1 = 0; m1 < allTrs.length; m1++) {
      var t1 = allTrs[m1];
      if (t1 && t1.classList.contains('krito-lymgr-row-v1650')) {
        var nm1 = normUp(String(t1.children[0] ? t1.children[0].textContent : '').replace(/LY ONLY/gi, ''));
        if (nm1 && mergedTokens.has(nm1)) t1.remove();
      }
    }

    var ths = Array.from(thRow.children);
    var qIdx = -1, vIdx = -1, lqIdx = -1, qgIdx = -1, lvIdx = -1, vgIdx = -1, mIdx = -1, dIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var u = getCleanTh(ths[i]).toUpperCase();
      if (u === 'QTY') qIdx = i;
      else if (u.indexOf('LY QTY') === 0) lqIdx = i;
      else if (u.indexOf('QTY GROWTH') !== -1) qgIdx = i;
      else if (u.indexOf('VAL GROWTH') !== -1) vgIdx = i;
      else if (u === 'MRP') mIdx = i;
      else if (u === 'DIS %' || u === 'DISCOUNT %') dIdx = i;
      else if (u.indexOf('LY ') === 0 && u.indexOf('VALUE') !== -1) lvIdx = i;
      else if (u.indexOf('VALUE') !== -1 && u.indexOf('LY ') !== 0 && u.indexOf('GROWTH') === -1) vIdx = i;
    }
    if (qIdx < 0 && vIdx < 0) return;

    var visRows = Array.from(tbody.children).filter(function(tr) {
      return tr.tagName === 'TR' && tr.style.display !== 'none' &&
        !tr.classList.contains('total-row') && !tr.classList.contains('is-total-sub') &&
        !tr.classList.contains('krito-type-subrow-v1631') && !tr.classList.contains('expand-drawer-row') &&
        !tr.classList.contains('krito-inline-attr-drawer-v1634');
    });
    if (visRows.length === 0) return;

    function sumMgr(pMap, mgrLbl) {
      var toks = String(mgrLbl || '').replace(/LY ONLY/gi, '').split('/').map(normUp).filter(Boolean);
      var out = { qty: 0, net: 0, mrp: 0, disc: 0 };
      Object.keys(pMap).forEach(function(cp) {
        var r = pMap[cp];
        if (!passesFlt137(r.party, r.manager, flt)) return;
        var mu = normUp(r.manager || 'Unassigned');
        var matched = (toks.indexOf(mu) !== -1);
        if (!matched && mu.indexOf('/') !== -1) {
          var subT = mu.split('/').map(normUp);
          matched = subT.some(function(st) { return toks.indexOf(st) !== -1; });
        }
        if (matched) {
          out.qty += r.qty; out.net += r.net; out.mrp += r.mrp; out.disc += r.disc;
        }
      });
      return out;
    }

    var rowVals = visRows.map(function(tr) {
      var lbl = tr.children[0] ? String(tr.children[0].textContent || '').trim() : '';
      return { tr: tr, c: sumMgr(curMap, lbl), l: sumMgr(lyMap, lbl) };
    });

    function closeField(field, isLy, exactTgt) {
      if (exactTgt <= 0) return;
      var rawS = 0, topI = -1, topV = -1;
      for (var k = 0; k < rowVals.length; k++) {
        var v = Math.round((isLy ? rowVals[k].l : rowVals[k].c)[field] || 0);
        (isLy ? rowVals[k].l : rowVals[k].c)[field] = v;
        rawS += v;
        if (v > topV) { topV = v; topI = k; }
      }
      if (rawS <= 0 || rawS === exactTgt || topI < 0) return;
      var sc = exactTgt / rawS, nS = 0;
      for (var k2 = 0; k2 < rowVals.length; k2++) {
        var b = isLy ? rowVals[k2].l : rowVals[k2].c;
        b[field] = b[field] > 0 ? Math.round(b[field] * sc) : 0;
        nS += b[field];
      }
      (isLy ? rowVals[topI].l : rowVals[topI].c)[field] += (exactTgt - nS);
    }

    closeField('qty', false, Math.round(curHero.qty));
    closeField('net', false, Math.round(curHero.net));
    closeField('mrp', false, Math.round(curHero.mrp));
    if (lyHero.hasData) {
      closeField('qty', true, Math.round(lyHero.qty));
      closeField('net', true, Math.round(lyHero.net));
    }

    var sQ = 0, sV = 0, sLQ = 0, sLV = 0, sM = 0;
    for (var r = 0; r < rowVals.length; r++) {
      var rv = rowVals[r], tr = rv.tr;
      var cq = Math.round(rv.c.qty), cv = Math.round(rv.c.net), cm = Math.round(rv.c.mrp);
      var lq = Math.round(rv.l.qty), lv = Math.round(rv.l.net);
      sQ += cq; sV += cv; sM += cm; sLQ += lq; sLV += lv;

      if (qIdx >= 0 && tr.children[qIdx]) writeLockedHtml137(tr.children[qIdx], '<b>' + fmtQ(cq) + '</b>');
      if (vIdx >= 0 && tr.children[vIdx]) writeLockedHtml137(tr.children[vIdx], '<b style="color:#0284c7;">' + fmtI(cv) + '</b>');
      if (lqIdx >= 0 && tr.children[lqIdx]) writeLockedHtml137(tr.children[lqIdx], fmtQ(lq));
      if (qgIdx >= 0 && tr.children[qgIdx]) writeLockedHtml137(tr.children[qgIdx], growthBadgeHtml(cq, lq));
      if (lvIdx >= 0 && tr.children[lvIdx]) writeLockedHtml137(tr.children[lvIdx], fmtI(lv));
      if (vgIdx >= 0 && tr.children[vgIdx]) writeLockedHtml137(tr.children[vgIdx], growthBadgeHtml(cv, lv));
      if (mIdx >= 0 && tr.children[mIdx]) writeLockedHtml137(tr.children[mIdx], fmtI(cm));
      if (dIdx >= 0 && tr.children[dIdx]) {
        var rdp = (cm > 0 && cv <= cm) ? (((cm - cv) / cm) * 100).toFixed(2) + '%' : '0.00%';
        writeLockedHtml137(tr.children[dIdx], '<b style="color:#dc2626;">' + rdp + '</b>');
      }
    }

    var subTr = table.querySelector('thead tr.k117-excel-sub-row');
    if (subTr) {
      if (qIdx >= 0 && subTr.children[qIdx]) writeLockedHtml137(subTr.children[qIdx], '<b>' + fmtQ(sQ) + '</b>');
      if (vIdx >= 0 && subTr.children[vIdx]) writeLockedHtml137(subTr.children[vIdx], '<b style="color:#0284c7;">' + fmtI(sV) + '</b>');
      if (lqIdx >= 0 && subTr.children[lqIdx]) writeLockedHtml137(subTr.children[lqIdx], '<b>' + fmtQ(sLQ) + '</b>');
      if (qgIdx >= 0 && subTr.children[qgIdx]) writeLockedHtml137(subTr.children[qgIdx], growthBadgeHtml(sQ, sLQ));
      if (lvIdx >= 0 && subTr.children[lvIdx]) writeLockedHtml137(subTr.children[lvIdx], '<b>' + fmtI(sLV) + '</b>');
      if (vgIdx >= 0 && subTr.children[vgIdx]) writeLockedHtml137(subTr.children[vgIdx], growthBadgeHtml(sV, sLV));
      if (mIdx >= 0 && subTr.children[mIdx]) writeLockedHtml137(subTr.children[mIdx], '<b>' + fmtI(sM) + '</b>');
      if (dIdx >= 0 && subTr.children[dIdx]) {
        var tdp = (sM > 0 && sV <= sM) ? (((sM - sV) / sM) * 100).toFixed(2) + '%' : '0.00%';
        writeLockedHtml137(subTr.children[dIdx], '<b style="color:#dc2626;">' + tdp + '</b>');
      }
    }
  }

  function lockStoreSubtotalCountLabel137() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var thRow = table.querySelector('thead tr:first-child');
    var subTr = table.querySelector('thead tr.k117-excel-sub-row');
    if (!thRow || !subTr) return;

    var ths = Array.from(thRow.children);
    var partyIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      if (getCleanTh(ths[i]).toUpperCase().indexOf('PARTY / STORE') !== -1) { partyIdx = i; break; }
    }
    if (partyIdx < 0 || !subTr.children[partyIdx]) return;

    var rows = Array.from(tbody.children);
    var cyCnt = 0, lyCnt = 0, fyCnt = 0;
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') ||
          tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') ||
          tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633') ||
          tr.classList.contains('krito-gfilt-unit-row-v1637')) continue;
      if (tr.style.display === 'none' || tr.classList.contains('k117-row-hid') || tr.classList.contains('k117-unit-hid') ||
          tr.classList.contains('k116-row-hid') || tr.classList.contains('k113-row-hid') ||
          tr.classList.contains('k109-row-hidden') || tr.classList.contains('krito-gfilt-hidden-v1637') ||
          tr.classList.contains('krito-hidden-primary-v1631')) continue;

      if (tr.classList.contains('k133-fyonly-row') || tr.classList.contains('k132-fyonly-row') ||
          tr.classList.contains('k131-fyonly-row') || tr.classList.contains('k130-fyonly-row')) fyCnt++;
      else if (tr.classList.contains('krito-lyonly-row-v1660')) lyCnt++;
      else cyCnt++;
    }

    var selSt = document.getElementById('kritoStateFilterSelV16113') || document.getElementById('kritoStateFilterSelV16110');
    var qInp = document.getElementById('kritoSmoothSearchInpV16109');
    var stV = selSt ? String(selSt.value || '').trim() : '';
    var qV = qInp ? String(qInp.value || '').trim() : '';
    var sh = stV ? (SHORT_STATE[stV] || stV) : '';
    var suf = (sh && qV) ? (' · ' + sh + ' · Filtered') : (sh ? (' · ' + sh) : (qV ? ' · Filtered' : ''));
    var tail = '(' + cyCnt + (lyCnt > 0 ? (' + ' + lyCnt + ' LY') : '') + (fyCnt > 0 ? (' + ' + fyCnt + ' FY') : '') + ')' + suf;
    writeLockedHtml137(subTr.children[partyIdx], '<span class="k117-tot-lbl"><b>' + tail + '</b></span>');
  }

  function runAll137() {
    if (document.getElementById('viewerPinInp')) return;
    try { fixHeroTopLeftGrp5Ly137(); } catch (e) {}
    try { fixAndLockManagerSummary137(); } catch (e) {}
    try { lockStoreSubtotalCountLabel137(); } catch (e) {}
  }

  var t137 = 0;
  function sched137(ms) {
    if (t137) clearTimeout(t137);
    t137 = setTimeout(function() { t137 = 0; runAll137(); }, ms || 50);
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'applyHeroHeaderConnectedLyV1649', 'applyGlobalFilterEverywhereV1637', 'applyAllMultiTypeTablesV1631'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16137) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        runAll137();
        sched137(220);
        setTimeout(runAll137, 720);
        setTimeout(runAll137, 1400);
        return res;
      };
      window[fn]._v16137 = true;
    }
  });

  if (window._kritoV1697AHelpers && typeof window._kritoV1697AHelpers.runAll === 'function' && !window._kritoV1697AHelpers.runAll._v16137) {
    var orig97 = window._kritoV1697AHelpers.runAll;
    window._kritoV1697AHelpers.runAll = function() {
      var res = orig97.apply(this, arguments);
      runAll137();
      return res;
    };
    window._kritoV1697AHelpers.runAll._v16137 = true;
  }

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoHeroHdrSelV1649' || el.id === 'kritoStateFilterSelV16113' || el.id === 'kritoStateFilterSelV16110' ||
        el.id === 'kritoGfClusterSelV1637' || el.id === 'kritoGfUnitSelV1637' || el.id === 'kritoGfHdrSelV1637' ||
        (el.closest && el.closest('.attr-bar'))) {
      sched137(45);
      setTimeout(runAll137, 260);
    }
  }, true);

  document.addEventListener('input', function(ev) {
    var el = ev.target;
    if (el && (el.id === 'kritoSmoothSearchInpV16109' || el.id === 'kritoGfPartyInpV1637')) {
      sched137(45);
      setTimeout(runAll137, 240);
    }
  }, true);

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('#kritoSmoothSearchClrV16109') || t.closest('#kritoGfClearBtnV1637') ||
        t.closest('.k105-frz-btn') || t.closest('[data-k105-unfrz]') ||
        t.closest('#kritoHeaderDataModeBtnV1647')) {
      sched137(60);
      setTimeout(runAll137, 300);
    }
  }, true);

  window.addEventListener('resize', function() { sched137(120); });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    runAll137();
    setTimeout(runAll137, 350);
    setTimeout(runAll137, 1100);
  }

})();

/* ===== BLOCK S099_stopSubtotalDashFlashAndHeroBootBlinkV16138 ===== */
(function stopSubtotalDashFlashAndHeroBootBlinkV16138() {

  if (window._kritoV16138Installed) return;
  window._kritoV16138Installed = true;

  var sp138 = new URLSearchParams(window.location.search || '');
  if (sp138.get('ba') === '1' || sp138.has('ba_unit') || sp138.has('unit_name')) return;

  if (!document.getElementById('kritoV16138Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16138Css';
    st.textContent = [
      'table.k117-excel-tbl > thead > tr.k117-excel-sub-row > td{font-variant-numeric:tabular-nums !important;}',
      'table.k117-excel-tbl > thead > tr.k117-excel-sub-row > td.k138-al-l{text-align:left !important;}',
      'table.k117-excel-tbl > thead > tr.k117-excel-sub-row > td.k138-al-r{text-align:right !important;}',
      'table.k117-excel-tbl > thead > tr.k117-excel-sub-row > td.k138-al-c{text-align:center !important;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function getCtxKey138() {
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE) : 'TERTIARY';
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? String(ACTIVE_BRAND) : 'ARROW';
    var mo = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    var hdr = document.getElementById('kritoHeroHdrSelV1649');
    var stSel = document.getElementById('kritoStateFilterSelV16113') || document.getElementById('kritoStateFilterSelV16110');
    var qInp = document.getElementById('kritoSmoothSearchInpV16109');
    var clSel = document.getElementById('kritoGfClusterSelV1637');
    var ptInp = document.getElementById('kritoGfPartyInpV1637');
    return [
      dt, br, mo,
      hdr ? hdr.value : '',
      stSel ? stSel.value : '',
      qInp ? qInp.value : '',
      clSel ? clSel.value : '',
      ptInp ? ptInp.value : ''
    ].join('|');
  }

  function stripTags138(s) {
    return String(s == null ? '' : s).replace(/<[^>]+>/g, '').trim();
  }

  // 1. STOP TRANSIENT "-" WIPE ON SUBTOTAL CELLS (BA Qty, BA Value, Type, Unit / Location, etc.)
  var prevInner138 = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
  if (prevInner138 && prevInner138.get && prevInner138.set && !Element.prototype._k138SubShield) {
    Object.defineProperty(Element.prototype, 'innerHTML', {
      configurable: true,
      enumerable: prevInner138.enumerable,
      get: function() { return prevInner138.get.call(this); },
      set: function(val) {
        try {
          if (this.tagName === 'TD' && this.parentElement && this.parentElement.classList &&
              this.parentElement.classList.contains('k117-excel-sub-row')) {
            var newStr = String(val == null ? '' : val);
            var curHtml = prevInner138.get.call(this);
            if (curHtml === newStr) return;

            var ctxNow = getCtxKey138();
            var newPlain = stripTags138(newStr);
            var curPlain = stripTags138(curHtml);

            // If same Brand/Month/Filter and cell already has real data, block transient "-" wipe!
            if ((newPlain === '-' || newPlain === '') && curPlain !== '' && curPlain !== '-' &&
                this.getAttribute('data-k138-ctx') === ctxNow) {
              return;
            }
            prevInner138.set.call(this, val);
            if (newPlain !== '' && newPlain !== '-') {
              this.setAttribute('data-k138-ctx', ctxNow);
            }
            return;
          }
        } catch (e) {}
        return prevInner138.set.call(this, val);
      }
    });
    Element.prototype._k138SubShield = true;
  }

  // 2. LOCK FIXED COLUMN ALIGNMENT ON SUBTOTAL ROW (STOPS BA Qty / BA Value CENTER <-> RIGHT JUMP)
  function getCleanTh138(th) {
    if (!th) return '';
    var raw = th.getAttribute('data-k105-label') || th.getAttribute('data-orig-title-v1624') || th.getAttribute('data-orig-title-v1626') || th.textContent || '';
    return raw.replace(/❄️|Frozen|Freeze|📌/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim().toUpperCase();
  }

  function lockSubtotalAlignOnTable138(table) {
    if (!table) return;
    var thRow = table.querySelector('thead tr:first-child');
    var subTr = table.querySelector('thead tr.k117-excel-sub-row');
    if (!thRow || !subTr) return;

    var ths = thRow.children;
    var n = Math.min(ths.length, subTr.children.length);
    for (var i = 0; i < n; i++) {
      var u = getCleanTh138(ths[i]);
      var mk = ths[i].getAttribute('data-k97-key') || ths[i].getAttribute('data-k96-key') || '';
      var td = subTr.children[i];
      var cls = 'k138-al-c';
      if (u.indexOf('PARTY / STORE') !== -1 || u.indexOf('CUSTOMER NAME') !== -1 || u === 'MANAGER' || u === 'DATE' || u === 'MONTH') {
        cls = 'k138-al-l';
      } else if (mk || u === 'BA QTY' || u === 'BA VALUE' || u === 'BA VAL' || u === 'BA SALE VAL' ||
                 u === 'QTY' || u === 'STORES' || u === 'MRP' || u === 'DIS %' || u === 'DISCOUNT %' ||
                 u.indexOf('VALUE') !== -1 || u.indexOf('LY ') === 0 || u.indexOf('GROWTH') !== -1) {
        cls = 'k138-al-r';
      }
      if (!td.classList.contains(cls)) {
        td.classList.remove('k138-al-l', 'k138-al-r', 'k138-al-c');
        td.classList.add(cls);
      }
    }
  }

  function lockAllSubtables138() {
    var sTb = document.getElementById('liveStoreTbody');
    if (sTb && sTb.closest('table')) lockSubtotalAlignOnTable138(sTb.closest('table'));
    var dTbl = document.getElementById('kritoDateReportTableV1626');
    if (dTbl) lockSubtotalAlignOnTable138(dTbl);
    var mgrBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (mgrBar) {
      var card = mgrBar.parentElement;
      while (card && card.parentElement && !card.querySelector('table')) card = card.parentElement;
      if (card && card.querySelector('table')) lockSubtotalAlignOnTable138(card.querySelector('table'));
    }
  }

  // 3. SYNCHRONOUS ZERO-DELAY HERO TILL-DATE SYNC (STOPS 200ms "Till 9 Dec" -> "Till 11 Dec" FLASH!)
  function syncHeroImmediately138() {
    try {
      var hdrSel = document.getElementById('kritoHeroHdrSelV1649');
      if (hdrSel && typeof window._kritoV1697AHelpers !== 'undefined') {
        // Trigger v16.109-FIX2 / v16.133 hero text lock immediately in the same frame
        var gc = document.querySelector('.grand-card');
        if (gc) {
          var wraps = gc.querySelectorAll('.krito-ly4-wrap-v1648');
          if (wraps.length > 0 && typeof ACTIVE_MONTH === 'string' && /^[A-Z]{3}-\d{4}$/.test(ACTIVE_MONTH)) {
            var monMap = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
            var monShort = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            var m = ACTIVE_MONTH.match(/^([A-Z]{3})-(\d{4})$/);
            var now = new Date();
            if (m && parseInt(m[2], 10) === now.getFullYear() && monMap[m[1]] === (now.getMonth() + 1)) {
              var yDay = Math.max(1, now.getDate() - 1);
              var yTag = 'Till ' + yDay + ' ' + monShort[monMap[m[1]]];
              var lbls = gc.querySelectorAll('.krito-ly4-lbl-v1648 b');
              for (var i = 0; i < lbls.length; i++) {
                var txt = String(lbls[i].textContent || '');
                if (/^\(Till\s+\d+\s+[A-Za-z]+\)$/.test(txt) && txt !== '(' + yTag + ')') {
                  lbls[i].textContent = '(' + yTag + ')';
                }
              }
            }
          }
        }
      }
    } catch (e) {}
    try { lockAllSubtables138(); } catch (e) {}
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'applyHeroHeaderConnectedLyV1649', 'applyGlobalFilterEverywhereV1637', 'runAllV1648'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16138) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        syncHeroImmediately138();
        return res;
      };
      window[fn]._v16138 = true;
    }
  });

  if (window._kritoV1697AHelpers && typeof window._kritoV1697AHelpers.runAll === 'function' && !window._kritoV1697AHelpers.runAll._v16138) {
    var orig97 = window._kritoV1697AHelpers.runAll;
    window._kritoV1697AHelpers.runAll = function() {
      var res = orig97.apply(this, arguments);
      lockAllSubtables138();
      return res;
    };
    window._kritoV1697AHelpers.runAll._v16138 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    syncHeroImmediately138();
    setTimeout(lockAllSubtables138, 300);
    setTimeout(lockAllSubtables138, 1000);
  }

})();

/* ===== BLOCK S100_installExcludedPartiesManagerV16140 ===== */
(function installExcludedPartiesManagerV16140() {

  if (window._kritoV16140ExcludePartiesInstalled) return;
  window._kritoV16140ExcludePartiesInstalled = true;

  var sp140 = new URLSearchParams(window.location.search || '');
  if (sp140.get('ba') === '1' || sp140.has('ba_unit') || sp140.has('unit_name')) return;

  var FB_PROJECT = 'krito-8feb5';
  var FB_KEY     = 'AIzaSyA6mTlRGDuCcAYhxe10XzfXhv3JzETAxSw';
  var FS_COL     = 'krito_ba_sales';
  var DOC_ID     = 'CFG_EXCLUDED_PARTIES_V16140';
  var LS_KEY     = 'krito_excluded_parties_v16140';

  var DEFAULT_EXCLUDED_140 = [
    'ARVIND FASHIONS LIMITED(ARROW) -BANGALORE',
    'ARVIND YOUTH BRANDS PRIVATE LIMITED -BANGALORE',
    'ARVIND YOUTH BRANDS PVT LTD   -BANGALORE'
  ];

  function esc140(s) {
    return String(s == null ? '' : s)
      .split('&').join('&amp;').split('<').join('&lt;')
      .split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp140(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
  }
  function compParty140(s) {
    return normUp140(s).replace(/[^A-Z0-9]/g, '');
  }

  if (!document.getElementById('kritoV16140Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16140Css';
    st.textContent = [
      '#kritoExclPartiesModalRootV16140{position:fixed;inset:0;z-index:100080;display:none;align-items:center;justify-content:center;background:rgba(15,23,42,0.75);backdrop-filter:blur(3px);padding:14px;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;}',
      '#kritoExclPartiesModalRootV16140.is-open{display:flex;}',
      '.k140-card{width:100%;max-width:740px;max-height:90vh;background:#ffffff;border:2px solid #dc2626;border-radius:16px;overflow:hidden;box-shadow:0 24px 60px rgba(15,23,42,0.45);display:flex;flex-direction:column;}',
      '.k140-head{background:linear-gradient(135deg,#0f172a 0%,#450a0a 100%);color:#ffffff;padding:13px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}',
      '.k140-body{padding:14px 18px;display:flex;flex-direction:column;gap:12px;overflow-y:auto;flex:1;}',
      '.k140-sec{border:1.5px solid #e2e8f0;border-radius:11px;padding:10px 12px;background:#f8fafc;display:flex;flex-direction:column;gap:8px;}',
      '.k140-sec.is-hid{border-color:#fca5a5;background:#fef2f2;}',
      '.k140-list{display:flex;flex-direction:column;gap:5px;max-height:220px;overflow-y:auto;padding-right:2px;}',
      '.k140-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:8px;background:#ffffff;border:1px solid #cbd5e1;font-size:12px;font-weight:700;color:#0f172a;}',
      '.k140-sec.is-hid .k140-row{border-color:#fecaca;}',
      '.k140-btn{border:none;border-radius:7px;padding:5px 10px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
      '.k140-btn-hide{background:#dc2626;color:#ffffff;}',
      '.k140-btn-hide:hover{background:#b91c1c;}',
      '.k140-btn-rest{background:#059669;color:#ffffff;}',
      '.k140-btn-rest:hover{background:#047857;}',
      '.k140-btn-soft{background:#e2e8f0;color:#1e293b;}',
      '.k140-btn-soft:hover{background:#cbd5e1;}',
      '.k140-tag-def{font-size:9.5px;background:#fee2e2;color:#991b1b;border:1px solid #fca5a5;padding:1px 6px;border-radius:99px;font-weight:800;margin-left:6px;}',
      '.k140-foot{padding:10px 18px;background:#f8fafc;border-top:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:11.5px;color:#475569;font-weight:700;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var modalRoot140 = document.getElementById('kritoExclPartiesModalRootV16140');
  if (!modalRoot140) {
    modalRoot140 = document.createElement('div');
    modalRoot140.id = 'kritoExclPartiesModalRootV16140';
    modalRoot140.addEventListener('click', function(ev) {
      if (ev.target === modalRoot140) closeModal140();
    });
    document.body.appendChild(modalRoot140);
  }

  var STATE140 = {
    excludedList: DEFAULT_EXCLUDED_140.slice(),
    updatedAtMs: 0,
    modalOpen: false,
    searchQ: '',
    manualInput: '',
    statusMsg: '',
    cacheVer: 0
  };

  var DEFAULT_COMP_SET = new Set(DEFAULT_EXCLUDED_140.map(compParty140));

  function dedupeList140(arr) {
    var seen = new Set(), out = [];
    for (var i = 0; i < (arr || []).length; i++) {
      var nm = String(arr[i] || '').trim();
      var cp = compParty140(nm);
      if (!cp || seen.has(cp)) continue;
      seen.add(cp);
      out.push(nm);
    }
    return out;
  }

  function getExcludedCompSet140() {
    var s = new Set();
    for (var i = 0; i < STATE140.excludedList.length; i++) {
      var cp = compParty140(STATE140.excludedList[i]);
      if (cp) s.add(cp);
    }
    return s;
  }

  function getExcludedSig140() {
    return Array.from(getExcludedCompSet140()).sort().join('|');
  }

  function loadLocal140() {
    try {
      var raw = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (raw && Array.isArray(raw.excludedList)) {
        STATE140.excludedList = dedupeList140(raw.excludedList);
        STATE140.updatedAtMs = Number(raw.updatedAtMs) || 0;
        return;
      }
    } catch (e) {}
    STATE140.excludedList = DEFAULT_EXCLUDED_140.slice();
    STATE140.updatedAtMs = 0;
  }

  function saveLocal140() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({
        excludedList: STATE140.excludedList,
        updatedAtMs: STATE140.updatedAtMs
      }));
    } catch (e) {}
  }

  async function saveCloud140() {
    var payloadStr = JSON.stringify({
      excludedList: STATE140.excludedList,
      updatedAtMs: STATE140.updatedAtMs
    });
    var body = JSON.stringify({
      fields: {
        payloadJson: { stringValue: payloadStr },
        updatedAtMs: { integerValue: String(STATE140.updatedAtMs) }
      }
    });
    var base = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT +
      '/databases/(default)/documents/' + FS_COL + '/' + DOC_ID;
    try {
      var r1 = await fetch(base, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: body
      });
      if (r1 && r1.ok) return true;
      var r2 = await fetch(base + '?key=' + encodeURIComponent(FB_KEY), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: body
      });
      return !!(r2 && r2.ok);
    } catch (e) {
      return false;
    }
  }

  async function fetchCloud140() {
    var base = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT +
      '/databases/(default)/documents/' + FS_COL + '/' + DOC_ID;
    try {
      var res = await fetch(base + '?_t=' + Date.now(), { cache: 'no-store' });
      if (!res || !res.ok) {
        res = await fetch(base + '?key=' + encodeURIComponent(FB_KEY) + '&_t=' + Date.now(), { cache: 'no-store' });
      }
      if (!res || !res.ok) return false;
      var doc = await res.json();
      if (!doc || !doc.fields || !doc.fields.payloadJson || !doc.fields.payloadJson.stringValue) return false;
      var parsed = JSON.parse(doc.fields.payloadJson.stringValue);
      if (!parsed || !Array.isArray(parsed.excludedList)) return false;
      var cloudTs = Number(parsed.updatedAtMs) || 0;
      if (cloudTs > STATE140.updatedAtMs) {
        var prevSig = getExcludedSig140();
        STATE140.excludedList = dedupeList140(parsed.excludedList);
        STATE140.updatedAtMs = cloudTs;
        saveLocal140();
        return getExcludedSig140() !== prevSig;
      }
    } catch (e) {}
    return false;
  }

  loadLocal140();

  function collectPeriodObjects140(payload) {
    var list = [];
    var seen = typeof WeakSet === 'function' ? new WeakSet() : null;
    function visitBrandMap(bMap) {
      if (!bMap || typeof bMap !== 'object') return;
      Object.keys(bMap).forEach(function(br) {
        var pMap = bMap[br];
        if (!pMap || typeof pMap !== 'object') return;
        Object.keys(pMap).forEach(function(pk) {
          var pObj = pMap[pk];
          if (!pObj || typeof pObj !== 'object') return;
          if (seen) { if (seen.has(pObj)) return; seen.add(pObj); }
          list.push(pObj);
        });
      });
    }
    if (payload && payload.datasets) {
      Object.keys(payload.datasets).forEach(function(tk) { visitBrandMap(payload.datasets[tk]); });
    }
    if (payload && payload.brands) visitBrandMap(payload.brands);
    return list;
  }

  function backupPeriodSnap140(pObj) {
    if (!pObj || pObj._k140OrigSnap) return;
    pObj._k140OrigSnap = {
      stores: Array.isArray(pObj.stores) ? pObj.stores.slice() : null,
      pending: Array.isArray(pObj.pending) ? pObj.pending.slice() : null,
      managers: Array.isArray(pObj.managers) ? pObj.managers.map(function(m) { return Object.assign({}, m); }) : null,
      grandTotal: pObj.grandTotal ? Object.assign({}, pObj.grandTotal) : null,
      summary: pObj.summary ? Object.assign({}, pObj.summary) : null,
      daily: pObj.daily || null,
      unitDaily: pObj.unitDaily || null,
      cube: pObj.cube || null,
      attributes: pObj._rawAttrsV1617 || pObj.attributes || null,
      bills: pObj.bills || null,
      sellOutSplit: pObj.sellOutSplit || null
    };
  }

  function periodHasAnyExcluded140(snap, exclSet) {
    if (exclSet.size === 0) return false;
    if (snap.stores) {
      for (var i = 0; i < snap.stores.length; i++) {
        if (snap.stores[i] && exclSet.has(compParty140(snap.stores[i].party))) return true;
      }
    }
    if (snap.pending) {
      for (var p = 0; p < snap.pending.length; p++) {
        if (snap.pending[p] && exclSet.has(compParty140(snap.pending[p].party))) return true;
      }
    }
    if (snap.daily && Array.isArray(snap.daily.p)) {
      for (var d = 0; d < snap.daily.p.length; d++) {
        if (exclSet.has(compParty140(snap.daily.p[d]))) return true;
      }
    }
    if (snap.cube && Array.isArray(snap.cube.p)) {
      for (var c = 0; c < snap.cube.p.length; c++) {
        if (exclSet.has(compParty140(snap.cube.p[c]))) return true;
      }
    }
    if (snap.sellOutSplit && snap.sellOutSplit.byStore) {
      var ks = Object.keys(snap.sellOutSplit.byStore);
      for (var s = 0; s < ks.length; s++) {
        if (exclSet.has(compParty140(ks[s]))) return true;
      }
    }
    return false;
  }

  function restorePeriodFromSnap140(pObj) {
    var snap = pObj && pObj._k140OrigSnap;
    if (!snap) return;
    if (snap.stores) pObj.stores = snap.stores.slice();
    if (snap.pending) pObj.pending = snap.pending.slice();
    if (snap.managers) pObj.managers = snap.managers.map(function(m) { return Object.assign({}, m); });
    if (snap.grandTotal) pObj.grandTotal = Object.assign({}, snap.grandTotal);
    if (snap.summary) pObj.summary = Object.assign({}, snap.summary);
    if (snap.daily) pObj.daily = snap.daily;
    if (snap.unitDaily) pObj.unitDaily = snap.unitDaily;
    if (snap.cube) pObj.cube = snap.cube;
    if (snap.attributes) {
      pObj.attributes = snap.attributes;
      pObj._rawAttrsV1617 = snap.attributes;
    }
    if (snap.bills) pObj.bills = snap.bills;
    if (snap.sellOutSplit) pObj.sellOutSplit = snap.sellOutSplit;
    pObj._k140WasFiltered = false;
  }

  function projectPeriodExcluding140(pObj, exclSet) {
    backupPeriodSnap140(pObj);
    var snap = pObj._k140OrigSnap;
    if (!snap) return false;

    if (!periodHasAnyExcluded140(snap, exclSet)) {
      if (pObj._k140WasFiltered) {
        restorePeriodFromSnap140(pObj);
        return true;
      }
      return false;
    }

    var keptStores = [];
    var keptMgrByComp = {};
    if (snap.stores) {
      for (var i = 0; i < snap.stores.length; i++) {
        var st = snap.stores[i];
        if (!st) continue;
        var cp = compParty140(st.party);
        if (!exclSet.has(cp)) {
          keptStores.push(st);
          keptMgrByComp[cp] = st.manager || 'Unassigned';
        }
      }
      pObj.stores = keptStores;
    }

    var keptPending = [];
    if (snap.pending) {
      for (var p = 0; p < snap.pending.length; p++) {
        var pe = snap.pending[p];
        if (pe && !exclSet.has(compParty140(pe.party))) keptPending.push(pe);
      }
      pObj.pending = keptPending;
    }

    var gtQty = 0, gtNet = 0, gtMrp = 0, gtDisc = 0;
    var mgrAgg = {};
    for (var s = 0; s < keptStores.length; s++) {
      var ks = keptStores[s];
      var q = Number(ks.qty) || 0, n = Number(ks.net) || 0, m = Number(ks.mrp) || 0, d = Number(ks.disc) || 0;
      gtQty += q; gtNet += n; gtMrp += m; gtDisc += d;
      var mNm = ks.manager || 'Unassigned';
      var mKey = normUp140(mNm);
      if (!mgrAgg[mKey]) mgrAgg[mKey] = { manager: mNm, stores: 0, qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0 };
      mgrAgg[mKey].stores += 1;
      mgrAgg[mKey].qty += q; mgrAgg[mKey].net += n; mgrAgg[mKey].mrp += m; mgrAgg[mKey].disc += d;
    }
    var gtDiscPct = gtMrp > 0 ? Number(((gtDisc / gtMrp) * 100).toFixed(2)) : 0;

    if (snap.grandTotal) {
      pObj.grandTotal = Object.assign({}, snap.grandTotal, {
        stores: keptStores.length,
        pendingStores: keptPending.length,
        qty: Math.round(gtQty),
        net: Math.round(gtNet),
        mrp: Math.round(gtMrp),
        disc: Math.round(gtDisc),
        discPct: gtDiscPct
      });
    }
    if (snap.summary) {
      pObj.summary = Object.assign({}, snap.summary, {
        stores: keptStores.length,
        qty: Math.round(gtQty),
        net: Math.round(gtNet),
        mrp: Math.round(gtMrp),
        disc: Math.round(gtDisc),
        discPct: gtDiscPct
      });
    }
    if (snap.managers) {
      pObj.managers = Object.values(mgrAgg).map(function(x) {
        x.qty = Math.round(x.qty); x.net = Math.round(x.net); x.mrp = Math.round(x.mrp); x.disc = Math.round(x.disc);
        x.discPct = x.mrp > 0 ? Number(((x.disc / x.mrp) * 100).toFixed(2)) : 0;
        return x;
      }).sort(function(a, b) { return (b.net || b.mrp) - (a.net || a.mrp); });
    }

    if (snap.daily && Array.isArray(snap.daily.p) && Array.isArray(snap.daily.r)) {
      var exclDP = new Set();
      for (var dpi = 0; dpi < snap.daily.p.length; dpi++) {
        if (exclSet.has(compParty140(snap.daily.p[dpi]))) exclDP.add(dpi);
      }
      if (exclDP.size > 0) {
        var newDR = [];
        for (var dri = 0; dri < snap.daily.r.length; dri++) {
          var dr = snap.daily.r[dri];
          var ents = Array.isArray(dr[6]) ? dr[6] : [];
          var keptE = [], dq = 0, dn = 0, dm = 0, dd = 0;
          for (var ei = 0; ei < ents.length; ei++) {
            var e = ents[ei];
            if (exclDP.has(e[0])) continue;
            keptE.push(e);
            dq += Number(e[2]) || 0; dn += Number(e[3]) || 0;
            dm += Number(e[4]) || 0; dd += Number(e[5]) || 0;
          }
          if (keptE.length > 0) {
            newDR.push([dr[0], dr[1], Math.round(dq), Math.round(dn), Math.round(dm), Math.round(dd), keptE]);
          }
        }
        pObj.daily = { mode: snap.daily.mode, p: snap.daily.p, c: snap.daily.c, r: newDR };
      } else {
        pObj.daily = snap.daily;
      }
    }

    if (snap.unitDaily && Array.isArray(snap.unitDaily.u) && Array.isArray(snap.unitDaily.r)) {
      var exclDU = new Set();
      for (var dui = 0; dui < snap.unitDaily.u.length; dui++) {
        var uParts = String(snap.unitDaily.u[dui] || '').split('||');
        if (exclSet.has(compParty140(uParts[0]))) exclDU.add(dui);
      }
      if (exclDU.size > 0) {
        var newUR = [];
        for (var uri = 0; uri < snap.unitDaily.r.length; uri++) {
          var ur = snap.unitDaily.r[uri];
          var uEnts = Array.isArray(ur[2]) ? ur[2] : [];
          var keptU = uEnts.filter(function(tup) { return !exclDU.has(tup[0]); });
          if (keptU.length > 0) newUR.push([ur[0], ur[1], keptU]);
        }
        pObj.unitDaily = { u: snap.unitDaily.u, r: newUR };
      } else {
        pObj.unitDaily = snap.unitDaily;
      }
    }

    var filtCube = snap.cube;
    if (snap.cube && Array.isArray(snap.cube.p) && Array.isArray(snap.cube.r)) {
      var exclCP = new Set();
      for (var cpi = 0; cpi < snap.cube.p.length; cpi++) {
        if (exclSet.has(compParty140(snap.cube.p[cpi]))) exclCP.add(cpi);
      }
      if (exclCP.size > 0) {
        var newCR = [];
        for (var cri = 0; cri < snap.cube.r.length; cri++) {
          if (!exclCP.has(snap.cube.r[cri][0])) newCR.push(snap.cube.r[cri]);
        }
        filtCube = { h: snap.cube.h, p: snap.cube.p, v: snap.cube.v, r: newCR };
      }
      pObj.cube = filtCube;
    }

    if (snap.attributes && typeof snap.attributes === 'object') {
      var newAttrs = {};
      var cubeHdrIdx = {};
      if (filtCube && Array.isArray(filtCube.h)) {
        for (var hi = 0; hi < filtCube.h.length; hi++) cubeHdrIdx[normUp140(filtCube.h[hi])] = hi;
      }
      var cubeOff = (filtCube && Array.isArray(filtCube.h)) ? (1 + filtCube.h.length) : 0;

      Object.keys(snap.attributes).forEach(function(hName) {
        var origA = snap.attributes[hName];
        if (!origA || typeof origA !== 'object') return;

        var newByStore = {};
        if (origA.byStore && typeof origA.byStore === 'object') {
          Object.keys(origA.byStore).forEach(function(pKey) {
            if (!exclSet.has(compParty140(pKey))) newByStore[pKey] = origA.byStore[pKey];
          });
        }

        var ci = cubeHdrIdx[normUp140(hName)];
        var newTotals = {}, newMetrics = {}, newByMgr = {};

        if (ci !== undefined && filtCube && Array.isArray(filtCube.r) && filtCube.v && filtCube.v[ci]) {
          var vDict = filtCube.v[ci];
          for (var ri = 0; ri < filtCube.r.length; ri++) {
            var tup = filtCube.r[ri];
            var vName = vDict[tup[1 + ci]];
            if (vName === undefined) continue;
            var q = Number(tup[cubeOff]) || 0;
            var n = Number(tup[cubeOff + 1]) || 0;
            var m = Number(tup[cubeOff + 2]) || 0;
            var d = Number(tup[cubeOff + 3]) || 0;
            newTotals[vName] = (newTotals[vName] || 0) + q;
            if (!newMetrics[vName]) newMetrics[vName] = [0, 0, 0, 0];
            newMetrics[vName][0] += q; newMetrics[vName][1] += n;
            newMetrics[vName][2] += m; newMetrics[vName][3] += d;

            var pNm = filtCube.p[tup[0]] || '';
            var mgrN = keptMgrByComp[compParty140(pNm)] || 'Unassigned';
            if (!newByMgr[mgrN]) newByMgr[mgrN] = {};
            newByMgr[mgrN][vName] = (newByMgr[mgrN][vName] || 0) + q;
          }
          Object.keys(newMetrics).forEach(function(vn) {
            newMetrics[vn] = [
              Math.round(newMetrics[vn][0]), Math.round(newMetrics[vn][1]),
              Math.round(newMetrics[vn][2]), Math.round(newMetrics[vn][3])
            ];
            newTotals[vn] = newMetrics[vn][0];
          });
        } else {
          Object.keys(newByStore).forEach(function(pKey) {
            var mp = newByStore[pKey] || {};
            var mgrN = keptMgrByComp[compParty140(pKey)] || 'Unassigned';
            Object.keys(mp).forEach(function(vName) {
              var qv = Number(mp[vName]) || 0;
              if (!qv) return;
              newTotals[vName] = (newTotals[vName] || 0) + qv;
              if (!newByMgr[mgrN]) newByMgr[mgrN] = {};
              newByMgr[mgrN][vName] = (newByMgr[mgrN][vName] || 0) + qv;
            });
          });
          if (origA.totalsMetrics) {
            Object.keys(origA.totalsMetrics).forEach(function(vName) {
              var oldArr = origA.totalsMetrics[vName];
              if (!Array.isArray(oldArr)) return;
              var oldQ = Number(oldArr[0]) || 0;
              var newQ = Number(newTotals[vName]) || 0;
              if (newQ === 0) return;
              var ratio = oldQ !== 0 ? (newQ / oldQ) : 0;
              newMetrics[vName] = [
                Math.round(newQ),
                Math.round((Number(oldArr[1]) || 0) * ratio),
                Math.round((Number(oldArr[2]) || 0) * ratio),
                Math.round((Number(oldArr[3]) || 0) * ratio)
              ];
            });
          }
        }

        var origVals = Array.isArray(origA.values) ? origA.values : Object.keys(newTotals);
        var keptVals = origVals.filter(function(v) { return (Number(newTotals[v]) || 0) !== 0; });
        Object.keys(newTotals).forEach(function(v) {
          if ((Number(newTotals[v]) || 0) !== 0 && keptVals.indexOf(v) === -1) keptVals.push(v);
        });

        newAttrs[hName] = {
          values: keptVals,
          totals: newTotals,
          totalsMetrics: origA.totalsMetrics ? newMetrics : undefined,
          byManager: newByMgr,
          byStore: newByStore
        };
      });

      pObj.attributes = newAttrs;
      pObj._rawAttrsV1617 = newAttrs;
    }

    if (snap.bills && snap.bills.byStore) {
      var bStore = {}, bMgr = {}, bTot = 0;
      Object.keys(snap.bills.byStore).forEach(function(pk) {
        var cp = compParty140(pk);
        if (exclSet.has(cp)) return;
        var bv = Number(snap.bills.byStore[pk]) || 0;
        bStore[pk] = bv;
        bTot += bv;
        var mn = keptMgrByComp[cp] || 'Unassigned';
        bMgr[mn] = (bMgr[mn] || 0) + bv;
      });
      pObj.bills = { total: bTot, byStore: bStore, byMgr: bMgr };
    }

    if (snap.sellOutSplit && snap.sellOutSplit.byStore) {
      var soStore = {}, soMgr = {};
      Object.keys(snap.sellOutSplit.byStore).forEach(function(pk) {
        var cp = compParty140(pk);
        if (exclSet.has(cp)) return;
        var tup = snap.sellOutSplit.byStore[pk] || [0, 0, 0, 0];
        soStore[pk] = tup.slice();
        var mn = keptMgrByComp[cp] || 'Unassigned';
        if (!soMgr[mn]) soMgr[mn] = [0, 0, 0, 0];
        for (var idx = 0; idx < 4; idx++) soMgr[mn][idx] += Number(tup[idx]) || 0;
      });
      pObj.sellOutSplit = { byStore: soStore, byMgr: soMgr };
    }

    pObj._k140WasFiltered = true;
    return true;
  }

  function applyExcludedPartiesToPayload140(forceAll) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return false;
    var sig = getExcludedSig140();
    var pList = collectPeriodObjects140(LIVE_PAYLOAD);
    var exclSet = getExcludedCompSet140();
    var anyChanged = false;

    for (var i = 0; i < pList.length; i++) {
      var pObj = pList[i];
      if (!forceAll && pObj._k140AppliedSig === sig) continue;
      if (projectPeriodExcluding140(pObj, exclSet)) anyChanged = true;
      pObj._k140AppliedSig = sig;
    }
    return anyChanged;
  }

  function clearAllDownstreamCachesAndRerender140() {
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
      if (!LIVE_PAYLOAD._k140RealIso) LIVE_PAYLOAD._k140RealIso = LIVE_PAYLOAD.generatedAtIso || '';
      STATE140.cacheVer++;
      LIVE_PAYLOAD.generatedAtIso = LIVE_PAYLOAD._k140RealIso + '#ex' + STATE140.cacheVer;
      LIVE_PAYLOAD._v1663MergeAppliedSig = '';
      collectPeriodObjects140(LIVE_PAYLOAD).forEach(function(po) { delete po._kritoOrigMgrSnapV1663; });
    }
    var gc = document.querySelector('.grand-card');
    if (gc) gc.removeAttribute('data-k129-hero-sig');
    var tb = document.getElementById('liveStoreTbody');
    if (tb) tb.removeAttribute('data-k133-fy-sig');
    var locked = document.querySelectorAll('[data-k137-lock]');
    for (var i = 0; i < locked.length; i++) locked[i].removeAttribute('data-k137-lock');

    applyExcludedPartiesToPayload140(true);
    if (!document.getElementById('viewerPinInp') && typeof window.renderApp === 'function') {
      window.renderApp();
    }
  }

  function collectAllKnownParties140() {
    var byComp = {};
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return [];
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';

    function ingestBrandMap(bMap, prio) {
      if (!bMap || typeof bMap !== 'object') return;
      Object.keys(bMap).forEach(function(pk) {
        var pObj = bMap[pk];
        if (!pObj) return;
        var snap = pObj._k140OrigSnap;
        var stArr = (snap && snap.stores) ? snap.stores : (Array.isArray(pObj.stores) ? pObj.stores : []);
        for (var i = 0; i < stArr.length; i++) {
          var st = stArr[i];
          if (!st || !st.party) continue;
          var cp = compParty140(st.party);
          if (!byComp[cp]) {
            byComp[cp] = { party: st.party, manager: st.manager || 'Unassigned', prio: prio };
          } else if (prio > byComp[cp].prio) {
            byComp[cp].party = st.party;
            byComp[cp].manager = st.manager || byComp[cp].manager;
            byComp[cp].prio = prio;
          }
        }
      });
    }

    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[dt] && LIVE_PAYLOAD.datasets[dt][br]) {
      ingestBrandMap(LIVE_PAYLOAD.datasets[dt][br], 2);
    }
    if (LIVE_PAYLOAD.datasets) {
      Object.keys(LIVE_PAYLOAD.datasets).forEach(function(tk) {
        var tObj = LIVE_PAYLOAD.datasets[tk];
        if (tObj && tObj[br]) ingestBrandMap(tObj[br], 1);
      });
    }
    return Object.values(byComp).sort(function(a, b) {
      return (b.prio - a.prio) || a.party.localeCompare(b.party);
    });
  }

  function openModal140() {
    STATE140.modalOpen = true;
    STATE140.searchQ = '';
    STATE140.statusMsg = '';
    renderModal140();
  }
  function closeModal140() {
    STATE140.modalOpen = false;
    modalRoot140.classList.remove('is-open');
    modalRoot140.innerHTML = '';
  }

  function mutateExcludedAndSave140(newList, msg) {
    STATE140.excludedList = dedupeList140(newList);
    STATE140.updatedAtMs = Date.now();
    STATE140.statusMsg = msg || '✅ Updated & syncing to cloud...';
    saveLocal140();
    clearAllDownstreamCachesAndRerender140();
    renderModal140();
    saveCloud140().then(function(ok) {
      if (STATE140.modalOpen) {
        STATE140.statusMsg = ok ? '☁️ Saved permanently (All devices synced!)' : '💾 Saved on this device (Cloud sync pending)';
        var stEl = document.getElementById('k140StatusTxt');
        if (stEl) stEl.textContent = STATE140.statusMsg;
      }
    });
  }

  function renderModal140() {
    if (!STATE140.modalOpen) { closeModal140(); return; }
    modalRoot140.classList.add('is-open');

    var exclSet = getExcludedCompSet140();
    var allKnown = collectAllKnownParties140();
    var q = STATE140.searchQ.trim().toLowerCase();

    var activeParties = allKnown.filter(function(x) {
      if (exclSet.has(compParty140(x.party))) return false;
      if (!q) return true;
      return x.party.toLowerCase().indexOf(q) !== -1 || x.manager.toLowerCase().indexOf(q) !== -1;
    });

    var hiddenHtml = STATE140.excludedList.map(function(nm, idx) {
      var isDef = DEFAULT_COMP_SET.has(compParty140(nm));
      return '<div class="k140-row">' +
        '<div style="min-width:0;overflow:hidden;text-overflow:ellipsis;">🚫 ' + esc140(nm) +
          (isDef ? '<span class="k140-tag-def">DEFAULT</span>' : '') +
        '</div>' +
        '<button type="button" class="k140-btn k140-btn-rest" data-k140-restore="' + idx + '">↩ Restore</button>' +
      '</div>';
    }).join('') || '<div style="font-size:12px;color:#64748b;padding:8px;text-align:center;">Abhi koi party hidden nahi hai.</div>';

    var activeHtml = activeParties.slice(0, 120).map(function(x) {
      return '<div class="k140-row">' +
        '<div style="min-width:0;overflow:hidden;text-overflow:ellipsis;">🏢 ' + esc140(x.party) +
          ' <span style="font-size:10.5px;color:#64748b;font-weight:600;">(' + esc140(x.manager) + ')</span>' +
        '</div>' +
        '<button type="button" class="k140-btn k140-btn-hide" data-k140-hide="' + esc140(x.party) + '">🚫 Hide</button>' +
      '</div>';
    }).join('') || '<div style="font-size:12px;color:#64748b;padding:8px;text-align:center;">Koi matching active party nahi mili.</div>';

    var curFocusId = document.activeElement ? document.activeElement.id : '';
    var caret = (curFocusId === 'k140SearchInp' || curFocusId === 'k140ManualInp') ? (document.activeElement.selectionStart || 0) : -1;

    modalRoot140.innerHTML =
      '<div class="k140-card">' +
        '<div class="k140-head">' +
          '<div>' +
            '<div style="font-size:16px;font-weight:900;">🚫 Excluded / Hidden Parties Manager</div>' +
            '<div style="font-size:11.5px;color:#fecaca;margin-top:2px;">Hidden parties ka data Hero, Manager, Store, Date, Pending, Sell Thru &amp; Boss View kahin bhi count nahi hoga</div>' +
          '</div>' +
          '<button type="button" class="k140-btn" data-k140-close="1" style="background:#ef4444;color:#fff;padding:6px 12px;">✖ Close</button>' +
        '</div>' +
        '<div class="k140-body">' +
          '<div class="k140-sec is-hid">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span style="font-size:12.5px;font-weight:900;color:#991b1b;">🚫 Currently Hidden Parties (' + STATE140.excludedList.length + ')</span>' +
              '<button type="button" class="k140-btn k140-btn-soft" data-k140-reset-def="1" title="Default 3 Arvind Bangalore parties ko wapis set karein">🔄 Reset Default 3</button>' +
            '</div>' +
            '<div class="k140-list">' + hiddenHtml + '</div>' +
          '</div>' +
          '<div class="k140-sec">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span style="font-size:12.5px;font-weight:900;color:#0f172a;">➕ Future Mein Kisi Aur Party Ko Hide Karein (' + activeParties.length + ' Active)</span>' +
              '<input type="text" id="k140SearchInp" value="' + esc140(STATE140.searchQ) + '" placeholder="🔍 Search active party..." style="padding:5px 10px;border:1.5px solid #cbd5e1;border-radius:7px;font-size:12px;width:230px;font-weight:600;">' +
            '</div>' +
            '<div style="display:flex;gap:6px;">' +
              '<input type="text" id="k140ManualInp" value="' + esc140(STATE140.manualInput) + '" placeholder="Ya exact party name paste karke Hide karein..." style="flex:1;padding:6px 10px;border:1.5px solid #cbd5e1;border-radius:7px;font-size:12px;font-weight:600;">' +
              '<button type="button" class="k140-btn k140-btn-hide" data-k140-add-manual="1">➕ Hide Party</button>' +
            '</div>' +
            '<div class="k140-list">' + activeHtml + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="k140-foot">' +
          '<span id="k140StatusTxt">' + esc140(STATE140.statusMsg || '✅ Default 3 Arvind Bangalore parties page open hote hi auto-hidden rehti hain.') + '</span>' +
          '<button type="button" class="k140-btn k140-btn-soft" data-k140-close="1">Done</button>' +
        '</div>' +
      '</div>';

    if (caret >= 0) {
      var el = document.getElementById(curFocusId);
      if (el) { el.focus(); try { el.setSelectionRange(caret, caret); } catch (e) {} }
    }
  }

  modalRoot140.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('[data-k140-close]')) { closeModal140(); return; }

    var rBtn = t.closest('[data-k140-restore]');
    if (rBtn) {
      var idx = parseInt(rBtn.getAttribute('data-k140-restore'), 10);
      var nm = STATE140.excludedList[idx];
      var next = STATE140.excludedList.filter(function(_, i) { return i !== idx; });
      mutateExcludedAndSave140(next, '↩ Restored: ' + (nm || ''));
      return;
    }

    var hBtn = t.closest('[data-k140-hide]');
    if (hBtn) {
      var pNm = hBtn.getAttribute('data-k140-hide') || '';
      if (pNm) mutateExcludedAndSave140(STATE140.excludedList.concat([pNm]), '🚫 Hidden: ' + pNm);
      return;
    }

    if (t.closest('[data-k140-add-manual]')) {
      var inp = document.getElementById('k140ManualInp');
      var val = inp ? String(inp.value || '').trim() : '';
      if (!val) return;
      STATE140.manualInput = '';
      mutateExcludedAndSave140(STATE140.excludedList.concat([val]), '🚫 Hidden: ' + val);
      return;
    }

    if (t.closest('[data-k140-reset-def]')) {
      mutateExcludedAndSave140(DEFAULT_EXCLUDED_140.slice(), '🔄 Reset to Default 3 Arvind Bangalore parties');
      return;
    }
  });

  modalRoot140.addEventListener('input', function(ev) {
    if (!ev.target) return;
    if (ev.target.id === 'k140SearchInp') {
      STATE140.searchQ = ev.target.value || '';
      renderModal140();
    } else if (ev.target.id === 'k140ManualInp') {
      STATE140.manualInput = ev.target.value || '';
    }
  });

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && STATE140.modalOpen) {
      ev.stopPropagation();
      closeModal140();
    }
  }, true);

  function injectExcludeMenuItem140() {
    var menu = document.getElementById('kritoMoreOptsMenuV16109');
    if (!menu) return;
    var old = menu.querySelector('#k140OptExclBtn');
    if (old) old.remove();

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'k140OptExclBtn';
    btn.className = 'k109-opt-item';
    btn.style.cssText = 'background:#fef2f2;border-color:#fca5a5;color:#991b1b;';
    btn.innerHTML = '<span>🚫 Hide / Restore Parties</span><span class="k109-opt-badge" style="background:#dc2626;">' + STATE140.excludedList.length + '</span>';
    btn.addEventListener('click', function(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var oBtn = document.getElementById('kritoMoreOptsBtnV16109');
      if (oBtn && oBtn.classList.contains('is-open')) oBtn.click();
      else menu.classList.remove('is-open');
      openModal140();
    });
    menu.appendChild(btn);
  }

  document.addEventListener('click', function(ev) {
    if (ev.target && ev.target.closest && (ev.target.closest('#kritoMoreOptsBtnV16109') || ev.target.closest('#kritoMoreOptsMenuV16109'))) {
      setTimeout(injectExcludeMenuItem140, 10);
    }
  }, true);

  if (typeof window.fetchLiveReportData === 'function' && !window.fetchLiveReportData._v16140) {
    var origFetch140 = window.fetchLiveReportData;
    window.fetchLiveReportData = async function() {
      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD._k140RealIso) {
        LIVE_PAYLOAD.generatedAtIso = LIVE_PAYLOAD._k140RealIso;
      }
      var res = await origFetch140.apply(this, arguments);
      try { applyExcludedPartiesToPayload140(false); } catch (e) {}
      return res;
    };
    window.fetchLiveReportData._v16140 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v16140) {
    var origRender140 = window.renderApp;
    window.renderApp = renderApp = function() {
      try { applyExcludedPartiesToPayload140(false); } catch (e) {}
      return origRender140.apply(this, arguments);
    };
    window.renderApp._v16140 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    var changedNow = applyExcludedPartiesToPayload140(false);
    if (changedNow && !document.getElementById('viewerPinInp') && typeof window.renderApp === 'function') {
      window.renderApp();
    }
  }

  fetchCloud140().then(function(cloudChanged) {
    if (cloudChanged && typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
      clearAllDownstreamCachesAndRerender140();
    }
  });

})();

/* ===== BLOCK S101_installSellOutUnitMatcherAndAdminLockV16142 ===== */
(function installSellOutUnitMatcherAndAdminLockV16142() {
  if (window._kritoV16142SellOutMatcherInstalled) return;
  window._kritoV16142SellOutMatcherInstalled = true;

  var sp142 = new URLSearchParams(window.location.search || '');
  if (sp142.get('ba') === '1' || sp142.has('ba_unit') || sp142.has('unit_name')) return;

  var LS_EMAIL_142   = 'krito_gate_admin_email_v16158';
  var FB_PROJECT     = 'krito-8feb5';
  var FB_KEY         = 'AIzaSyA6mTlRGDuCcAYhxe10XzfXhv3JzETAxSw';
  var FS_COL         = 'krito_ba_sales';
  var DOC_ID_142     = 'CFG_SELLOUT_UNIT_MAP_V16142';
  var LS_KEY_142     = 'krito_sellout_unit_map_v16142';

  function esc142(s) {
    return String(s == null ? '' : s)
      .split('&').join('&amp;').split('<').join('&lt;')
      .split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp142(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
  }
  function stripBrand142(s) {
    return normUp142(s)
      .replace(/[-–—]?\s*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)\s*$/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function comp142(s) {
    return stripBrand142(s).replace(/[^A-Z0-9]/g, '');
  }
  function compAmp142(s) {
    return stripBrand142(s).replace(/&/g, ' AND ').replace(/[^A-Z0-9]/g, '');
  }
  function fmtQ142(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI142(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }

  function isSellOutContainerName142(name) {
    var c = comp142(name);
    return c === 'SELLOUT' || c.indexOf('SELLOUT') === 0 || c === 'SECONDARY';
  }

  // =========================================================================
  // 1. FIREBASE ADMIN AUTH LOCK MODAL (ZERO HARDCODED PASSWORD) FOR HIDE/RESTORE & SELL OUT MATCHER
  // =========================================================================
  var pwdModal = document.getElementById('kritoAdminPwdModalV16142');
  if (!pwdModal) {
    pwdModal = document.createElement('div');
    pwdModal.id = 'kritoAdminPwdModalV16142';
    document.body.appendChild(pwdModal);
  }
  var pwdCallback142 = null;

  function closePwdModal142() {
    pwdCallback142 = null;
    pwdModal.classList.remove('is-open');
    pwdModal.innerHTML = '';
  }

  function hasAdminSession142() {
    var s = window._kritoFbAdminSession;
    return !!(s && s.idToken && Date.now() < s.expiresAtMs);
  }

  function promptAdminPassword142(featureTitle, onSuccess) {
    if (hasAdminSession142()) {
      if (typeof onSuccess === 'function') onSuccess();
      return;
    }
    pwdCallback142 = onSuccess;
    var savedEm = '';
    try { savedEm = localStorage.getItem(LS_EMAIL_142) || ''; } catch (e) {}
    pwdModal.innerHTML =
      '<div class="k142-pwd-box">' +
        '<div class="k142-pwd-head">' +
          '<div style="font-size:15px;font-weight:900;">🔐 Firebase Admin Sign-In</div>' +
          '<button type="button" id="k142PwdCloseX" style="background:rgba(255,255,255,0.18);color:#fff;border:none;border-radius:6px;padding:3px 9px;font-weight:800;cursor:pointer;">✖</button>' +
        '</div>' +
        '<div class="k142-pwd-body">' +
          '<div style="font-size:12px;font-weight:700;color:#334155;text-align:center;"><b>' + esc142(featureTitle) + '</b> open karne ke liye Firebase Admin Email &amp; Password daalein:</div>' +
          '<input type="email" id="k142EmailInp" class="k142-pwd-inp" value="' + esc142(savedEm) + '" placeholder="Admin Email" autocomplete="username" style="margin-bottom:6px;text-align:left;letter-spacing:normal;">' +
          '<input type="password" id="k142PwdInp" class="k142-pwd-inp" placeholder="Firebase Password" autocomplete="current-password">' +
          '<div id="k142PwdErr" class="k142-pwd-err"></div>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" id="k142PwdCancel" class="k142-btn k142-btn-soft" style="flex:1;padding:9px;">Cancel</button>' +
            '<button type="button" id="k142PwdSubmit" class="k142-btn k142-btn-pri" style="flex:1.4;padding:9px;background:#4f46e5;">🔓 Verify &amp; Unlock</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    pwdModal.classList.add('is-open');

    var eInp = document.getElementById('k142EmailInp');
    var inp = document.getElementById('k142PwdInp');
    var err = document.getElementById('k142PwdErr');
    var subBtn = document.getElementById('k142PwdSubmit');
    var busy142 = false;

    async function tryVerify() {
      if (busy142) return;
      var em = eInp ? String(eInp.value || '').trim() : '';
      var pw = inp ? String(inp.value || '') : '';
      if (!em || !pw) {
        if (err) err.textContent = '❌ Email aur Password dono daalein.';
        return;
      }
      busy142 = true;
      if (err) err.textContent = '';
      if (subBtn) { subBtn.disabled = true; subBtn.textContent = '⏳ Verifying...'; }
      try {
        var res = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + encodeURIComponent(FB_KEY), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: em, password: pw, returnSecureToken: true })
        });
        var data = null;
        try { data = await res.json(); } catch (e) {}
        if (!res.ok || !data || !data.idToken) {
          throw new Error((data && data.error && data.error.message) ? 'Wrong Email or Password.' : ('HTTP ' + res.status));
        }
        var expSec = parseInt(data.expiresIn || '3600', 10) || 3600;
        window._kritoFbAdminSession = {
          idToken: data.idToken,
          email: data.email || em,
          expiresAtMs: Date.now() + Math.max(300, expSec - 120) * 1000
        };
        try { localStorage.setItem(LS_EMAIL_142, window._kritoFbAdminSession.email); } catch (e) {}
        var cb = pwdCallback142;
        closePwdModal142();
        if (typeof cb === 'function') cb();
      } catch (ex) {
        busy142 = false;
        if (subBtn) { subBtn.disabled = false; subBtn.textContent = '🔓 Verify & Unlock'; }
        if (err) err.textContent = '❌ ' + (ex && ex.message ? ex.message : 'Access Denied.');
        if (inp) { inp.value = ''; inp.focus(); }
      }
    }
    document.getElementById('k142PwdCloseX').onclick = closePwdModal142;
    document.getElementById('k142PwdCancel').onclick = closePwdModal142;
    if (subBtn) subBtn.onclick = tryVerify;
    [eInp, inp].forEach(function(el) {
      if (!el) return;
      el.onkeydown = function(ev) {
        if (ev.key === 'Enter') { ev.preventDefault(); tryVerify(); }
        else if (ev.key === 'Escape') { ev.preventDefault(); closePwdModal142(); }
      };
    });
    setTimeout(function() { try { (savedEm ? inp : eInp).focus(); } catch (e) {} }, 40);
  }

  pwdModal.addEventListener('click', function(ev) {
    if (ev.target === pwdModal) closePwdModal142();
  });

  // Intercept #k140OptExclBtn (Hide / Restore Parties) in capture phase with Firebase Admin Auth!
  var allowExclClickOnce142 = false;
  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var exclBtn = t.closest('#k140OptExclBtn');
    if (!exclBtn) return;
    if (allowExclClickOnce142) {
      allowExclClickOnce142 = false;
      return;
    }
    ev.preventDefault();
    ev.stopPropagation();
    ev.stopImmediatePropagation();

    var menu = document.getElementById('kritoMoreOptsMenuV16109');
    var oBtn = document.getElementById('kritoMoreOptsBtnV16109');
    if (oBtn && oBtn.classList.contains('is-open')) oBtn.click();
    else if (menu) menu.classList.remove('is-open');

    promptAdminPassword142('🚫 Hide / Restore Parties', function() {
      var curBtn = document.getElementById('k140OptExclBtn') || exclBtn;
      if (curBtn) {
        allowExclClickOnce142 = true;
        try { curBtn.click(); } finally { allowExclClickOnce142 = false; }
      }
    });
  }, true);

  // =========================================================================
  // 2. PERSISTENT MAPPING STORAGE (LOCAL + FIREBASE CLOUD SYNC)
  //    manualMap structure: { [BRAND]: { [compSrcKey]: { party, unit, srcLabel } | { unmapped: true } } }
  // =========================================================================
  var STATE142 = {
    manualMap: {},
    updatedAtMs: 0,
    modalOpen: false,
    brand: 'ARROW',
    tab: 'UNMATCHED', // 'UNMATCHED' | 'MATCHED' | 'ALL'
    searchQ: '',
    statusMsg: '',
    cacheVer: 0
  };

  function getMapSig142() {
    var keys = [];
    Object.keys(STATE142.manualMap || {}).sort().forEach(function(br) {
      var bm = STATE142.manualMap[br] || {};
      Object.keys(bm).sort().forEach(function(sk) {
        var v = bm[sk];
        if (!v) return;
        keys.push(br + '|' + sk + '=>' + (v.unmapped ? '__UNM__' : (comp142(v.party) + '::' + comp142(v.unit))));
      });
    });
    return keys.join(';');
  }

  function loadLocal142() {
    try {
      var raw = JSON.parse(localStorage.getItem(LS_KEY_142) || 'null');
      if (raw && raw.manualMap && typeof raw.manualMap === 'object') {
        STATE142.manualMap = raw.manualMap;
        STATE142.updatedAtMs = Number(raw.updatedAtMs) || 0;
      }
    } catch (e) {}
  }

  function saveLocal142() {
    try {
      localStorage.setItem(LS_KEY_142, JSON.stringify({
        manualMap: STATE142.manualMap,
        updatedAtMs: STATE142.updatedAtMs
      }));
    } catch (e) {}
  }

  async function saveCloud142() {
    var payloadStr = JSON.stringify({
      manualMap: STATE142.manualMap,
      updatedAtMs: STATE142.updatedAtMs
    });
    var body = JSON.stringify({
      fields: {
        payloadJson: { stringValue: payloadStr },
        updatedAtMs: { integerValue: String(STATE142.updatedAtMs) }
      }
    });
    var base = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT +
      '/databases/(default)/documents/' + FS_COL + '/' + DOC_ID_142;
    try {
      var r1 = await fetch(base, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: body
      });
      if (r1 && r1.ok) return true;
      var r2 = await fetch(base + '?key=' + encodeURIComponent(FB_KEY), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: body
      });
      return !!(r2 && r2.ok);
    } catch (e) {
      return false;
    }
  }

  async function fetchCloud142() {
    var base = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT +
      '/databases/(default)/documents/' + FS_COL + '/' + DOC_ID_142;
    try {
      var res = await fetch(base + '?_t=' + Date.now(), { cache: 'no-store' });
      if (!res || !res.ok) {
        res = await fetch(base + '?key=' + encodeURIComponent(FB_KEY) + '&_t=' + Date.now(), { cache: 'no-store' });
      }
      if (!res || !res.ok) return false;
      var doc = await res.json();
      if (!doc || !doc.fields || !doc.fields.payloadJson || !doc.fields.payloadJson.stringValue) return false;
      var parsed = JSON.parse(doc.fields.payloadJson.stringValue);
      if (!parsed || typeof parsed.manualMap !== 'object') return false;
      var cloudTs = Number(parsed.updatedAtMs) || 0;
      if (cloudTs > STATE142.updatedAtMs) {
        var prevSig = getMapSig142();
        STATE142.manualMap = parsed.manualMap;
        STATE142.updatedAtMs = cloudTs;
        saveLocal142();
        return getMapSig142() !== prevSig;
      }
    } catch (e) {}
    return false;
  }

  loadLocal142();

  // =========================================================================
  // 3. REFERENCE CATALOG (TERTIARY PARTY -> UNIT/LOCATION) & FUZZY MATCHER
  // =========================================================================
  function getAvailBrands142() {
    var set = new Set();
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets) {
      ['TERTIARY', 'SELL_OUT', 'STOCK'].forEach(function(tk) {
        var bm = LIVE_PAYLOAD.datasets[tk];
        if (bm) Object.keys(bm).forEach(function(b) { if (b) set.add(b); });
      });
    }
    var arr = Array.from(set);
    return arr.length ? arr : ['ARROW', 'FLYING MACHINE', 'BENSHERMAN'];
  }

  function buildTertiaryUnitCatalog142(brand) {
    var units = [];
    var seenKey = new Set();
    var byUnitComp = {};
    var byUnitAmp = {};
    var byPartyComp = {};
    var partyMgrMap = {};

    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) {
      return { units: units, byUnitComp: byUnitComp, byUnitAmp: byUnitAmp, byPartyComp: byPartyComp, partyMgrMap: partyMgrMap };
    }

    function ingestBucket(bMap) {
      if (!bMap || typeof bMap !== 'object') return;
      Object.keys(bMap).forEach(function(pk) {
        var pObj = bMap[pk];
        if (!pObj || !Array.isArray(pObj.stores)) return;
        for (var i = 0; i < pObj.stores.length; i++) {
          var st = pObj.stores[i];
          if (!st || !st.party) continue;
          var pName = st.party;
          var pCp = comp142(pName);
          var mgr = st.manager || 'Unassigned';
          if (pCp && (!partyMgrMap[pCp] || partyMgrMap[pCp] === 'Unassigned')) partyMgrMap[pCp] = mgr;

          var subs = (Array.isArray(st.subStores) && st.subStores.length > 0)
            ? st.subStores
            : [{ store: pName, manager: mgr }];

          for (var j = 0; j < subs.length; j++) {
            var su = subs[j];
            if (!su || !su.store) continue;
            var uName = su.store;
            var uMgr = su.manager || mgr || 'Unassigned';
            var uCp = comp142(uName);
            var uAmp = compAmp142(uName);
            var fk = pCp + '||' + uCp;
            if (!uCp || seenKey.has(fk)) continue;
            seenKey.add(fk);
            var entry = {
              party: pName,
              unit: uName,
              manager: uMgr,
              partyComp: pCp,
              unitComp: uCp,
              label: stripBrand142(pName) + '  ➔  ' + uName
            };
            units.push(entry);
            if (!byUnitComp[uCp]) byUnitComp[uCp] = entry;
            if (uAmp && !byUnitAmp[uAmp]) byUnitAmp[uAmp] = entry;
            if (!byPartyComp[pCp]) byPartyComp[pCp] = [];
            byPartyComp[pCp].push(entry);
          }
        }
      });
    }

    var ds = LIVE_PAYLOAD.datasets || {};
    if (ds.TERTIARY && ds.TERTIARY[brand]) ingestBucket(ds.TERTIARY[brand]);
    else if (LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brand]) ingestBucket(LIVE_PAYLOAD.brands[brand]);
    if (ds.STOCK && ds.STOCK[brand]) ingestBucket(ds.STOCK[brand]);

    units.sort(function(a, b) {
      return a.party.localeCompare(b.party) || a.unit.localeCompare(b.unit);
    });
    return { units: units, byUnitComp: byUnitComp, byUnitAmp: byUnitAmp, byPartyComp: byPartyComp, partyMgrMap: partyMgrMap };
  }

  function tokenizeName142(s) {
    var stop = { THE:1, AND:1, PVT:1, LTD:1, PRIVATE:1, LIMITED:1, CO:1, RETAIL:1, STORE:1, STORES:1, ARROW:1, FM:1, FLYING:1, MACHINE:1, BENSHERMAN:1 };
    return stripBrand142(s).replace(/[^A-Z0-9]+/g, ' ').trim().split(/\s+/).filter(function(w) {
      return w.length >= 2 && !stop[w];
    });
  }

  function findBestSuggestion142(srcName, catalog) {
    var srcTokens = tokenizeName142(srcName);
    if (srcTokens.length === 0 || !catalog.units.length) return null;
    var srcSet = new Set(srcTokens);
    var srcCp = comp142(srcName);
    var best = null, bestScore = 0;

    for (var i = 0; i < catalog.units.length; i++) {
      var u = catalog.units[i];
      var score = 0;
      if (srcCp && u.unitComp && (u.unitComp.indexOf(srcCp) !== -1 || srcCp.indexOf(u.unitComp) !== -1)) {
        score = 0.85;
      } else {
        var uTokens = tokenizeName142(u.unit + ' ' + u.party);
        if (uTokens.length === 0) continue;
        var uSet = new Set(uTokens);
        var inter = 0;
        srcSet.forEach(function(tk) { if (uSet.has(tk)) inter++; });
        if (inter === 0) continue;
        score = inter / Math.max(srcSet.size, uSet.size);
        if (inter >= 2) score += 0.12;
      }
      if (score > bestScore) {
        bestScore = score;
        best = u;
      }
    }
    return bestScore >= 0.42 ? { target: best, score: Math.min(0.99, bestScore) } : null;
  }

  function resolveSellOutTarget142(brand, srcParty, srcUnit, catalog) {
    var bMap = (STATE142.manualMap && STATE142.manualMap[brand]) ? STATE142.manualMap[brand] : {};
    var uKey = comp142(srcUnit || srcParty);
    var pKey = comp142(srcParty || srcUnit);

    // 1. Check Explicit Manual Mapping (by unit key first, then party key)
    var man = bMap[uKey] || bMap[pKey];
    if (man) {
      if (man.unmapped) return null;
      var tParty = man.party, tUnit = man.unit || man.party;
      var tMgr = (catalog.byUnitComp[comp142(tUnit)] && catalog.byUnitComp[comp142(tUnit)].manager)
        || catalog.partyMgrMap[comp142(tParty)] || 'Unassigned';
      return { party: tParty, unit: tUnit, manager: tMgr, matchType: 'MANUAL' };
    }

    // 2. Auto-Match directly against Tertiary Unit/Location
    var uAmp = compAmp142(srcUnit || srcParty);
    var pAmp = compAmp142(srcParty || srcUnit);
    var hit = catalog.byUnitComp[uKey] || catalog.byUnitAmp[uAmp] || catalog.byUnitComp[pKey] || catalog.byUnitAmp[pAmp];
    if (hit) {
      return { party: hit.party, unit: hit.unit, manager: hit.manager, matchType: 'AUTO' };
    }

    // 3. Auto-Match against Tertiary Party Name (if exact match to a single-unit party or known party)
    var pHits = catalog.byPartyComp[uKey] || catalog.byPartyComp[pKey];
    if (pHits && pHits.length === 1) {
      return { party: pHits[0].party, unit: pHits[0].unit, manager: pHits[0].manager, matchType: 'AUTO' };
    }
    if (pHits && pHits.length > 1) {
      return { party: pHits[0].party, unit: srcUnit || pHits[0].unit, manager: pHits[0].manager, matchType: 'AUTO' };
    }

    return null;
  }

  // =========================================================================
  // 4. TRANSFORM LIVE_PAYLOAD.datasets.SELL_OUT PERMANENTLY ACROSS ALL PERIODS
  // =========================================================================
  function mergeAttrsObj142(dst, src) {
    if (!src || typeof src !== 'object') return dst || {};
    if (!dst || typeof dst !== 'object') dst = {};
    Object.keys(src).forEach(function(h) {
      var sm = src[h];
      if (!sm || typeof sm !== 'object') return;
      if (!dst[h]) dst[h] = {};
      Object.keys(sm).forEach(function(v) {
        dst[h][v] = (Number(dst[h][v]) || 0) + (Number(sm[v]) || 0);
      });
    });
    return dst;
  }

  function backupSellOutSnap142(pObj) {
    if (!pObj || pObj._k142OrigSoSnap) return;
    var base = pObj._k140OrigSnap || pObj;
    pObj._k142OrigSoSnap = {
      stores: Array.isArray(base.stores) ? base.stores.map(function(st) {
        if (!st) return st;
        var cp = Object.assign({}, st);
        if (Array.isArray(st.subStores)) {
          cp.subStores = st.subStores.map(function(su) { return su ? Object.assign({}, su) : su; });
        }
        return cp;
      }) : null,
      managers: Array.isArray(base.managers) ? base.managers.map(function(m) { return Object.assign({}, m); }) : null,
      grandTotal: base.grandTotal ? Object.assign({}, base.grandTotal) : null,
      summary: base.summary ? Object.assign({}, base.summary) : null,
      daily: base.daily || null,
      unitDaily: base.unitDaily || null,
      cube: base.cube || null,
      attributes: base.attributes || pObj._rawAttrsV1617 || pObj.attributes || null,
      sellOutSplit: base.sellOutSplit || null
    };
  }

  function projectSellOutPeriod142(pObj, brand, catalog) {
    backupSellOutSnap142(pObj);
    var snap = pObj._k142OrigSoSnap;
    if (!snap || !Array.isArray(snap.stores)) return false;

    var partyGroups = {}; // targetPartyComp -> storeObj
    var srcPartyToTargets = {}; // comp(srcParty) -> Map(targetPartyComp -> { party, manager, qty, net })
    var anyMapped = false;

    for (var i = 0; i < snap.stores.length; i++) {
      var st = snap.stores[i];
      if (!st || !st.party) continue;
      var srcP = st.party;
      var srcPCp = comp142(srcP);
      var isContainer = isSellOutContainerName142(srcP);
      var hasSubs = Array.isArray(st.subStores) && st.subStores.length > 0;
      var leaves = [];

      if (hasSubs && (st.subStores.length > 1 || isContainer)) {
        for (var j = 0; j < st.subStores.length; j++) {
          var su = st.subStores[j];
          if (!su || !su.store) continue;
          leaves.push({
            srcParty: srcP,
            srcUnit: su.store,
            manager: su.manager || st.manager || 'Unassigned',
            qty: Number(su.qty) || 0,
            net: Number(su.net) || 0,
            mrp: Number(su.mrp) || 0,
            disc: Number(su.disc) || 0,
            lastUpd: st.lastUpd || '',
            attrs: su.attrs || null
          });
        }
      } else {
        var singleSub = hasSubs ? st.subStores[0] : null;
        leaves.push({
          srcParty: srcP,
          srcUnit: (singleSub && singleSub.store) ? singleSub.store : srcP,
          manager: st.manager || (singleSub && singleSub.manager) || 'Unassigned',
          qty: Number(st.qty) || 0,
          net: Number(st.net) || 0,
          mrp: Number(st.mrp) || 0,
          disc: Number(st.disc) || 0,
          lastUpd: st.lastUpd || '',
          attrs: (singleSub && singleSub.attrs) ? singleSub.attrs : null
        });
      }

      for (var li = 0; li < leaves.length; li++) {
        var lf = leaves[li];
        var hit = resolveSellOutTarget142(brand, lf.srcParty, lf.srcUnit, catalog);
        var tgtParty = hit ? hit.party : (isContainer ? lf.srcUnit : lf.srcParty);
        var tgtUnit  = hit ? hit.unit  : lf.srcUnit;
        var tgtMgr   = hit ? hit.manager : lf.manager;

        if (hit && (comp142(tgtParty) !== srcPCp || comp142(tgtUnit) !== comp142(lf.srcUnit) || normUp142(tgtMgr) !== normUp142(lf.manager))) {
          anyMapped = true;
        } else if (isContainer) {
          anyMapped = true;
        }

        var tpCp = comp142(tgtParty);
        var tuUp = normUp142(tgtUnit);
        if (!partyGroups[tpCp]) {
          partyGroups[tpCp] = {
            party: tgtParty,
            manager: tgtMgr || 'Unassigned',
            qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0,
            lastUpd: lf.lastUpd || '',
            subMap: {}
          };
        }
        var pg = partyGroups[tpCp];
        if ((pg.manager === 'Unassigned' || !pg.manager) && tgtMgr) pg.manager = tgtMgr;
        if (!pg.lastUpd && lf.lastUpd) pg.lastUpd = lf.lastUpd;
        pg.qty  += lf.qty;
        pg.net  += lf.net;
        pg.mrp  += lf.mrp;
        pg.disc += lf.disc;

        if (!pg.subMap[tuUp]) {
          pg.subMap[tuUp] = {
            store: tgtUnit,
            manager: tgtMgr || pg.manager || 'Unassigned',
            qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0,
            attrs: {}
          };
        }
        var sb = pg.subMap[tuUp];
        sb.qty  += lf.qty;
        sb.net  += lf.net;
        sb.mrp  += lf.mrp;
        sb.disc += lf.disc;
        if (lf.attrs) sb.attrs = mergeAttrsObj142(sb.attrs, lf.attrs);

        if (!srcPartyToTargets[srcPCp]) srcPartyToTargets[srcPCp] = {};
        if (!srcPartyToTargets[srcPCp][tpCp]) {
          srcPartyToTargets[srcPCp][tpCp] = { party: tgtParty, manager: tgtMgr, qty: 0, net: 0 };
        }
        srcPartyToTargets[srcPCp][tpCp].qty += Math.abs(lf.qty);
        srcPartyToTargets[srcPCp][tpCp].net += Math.abs(lf.net);
      }
    }

    // 1. Rebuild pObj.stores & pObj.managers
    var newStores = [];
    var mgrAgg = {};
    var targetMgrByPartyComp = {};

    Object.keys(partyGroups).forEach(function(tpCp) {
      var pg = partyGroups[tpCp];
      var subArr = Object.values(pg.subMap).map(function(s) {
        s.qty = Math.round(s.qty);
        s.net = Math.round(s.net);
        s.mrp = Math.round(s.mrp);
        s.disc = Math.round(s.disc);
        s.discPct = s.mrp > 0 ? Number(((s.disc / s.mrp) * 100).toFixed(2)) : 0;
        return s;
      }).sort(function(a, b) { return (b.net - a.net) || (b.qty - a.qty); });

      var stObj = {
        party: pg.party,
        manager: pg.manager || 'Unassigned',
        qty: Math.round(pg.qty),
        net: Math.round(pg.net),
        mrp: Math.round(pg.mrp),
        disc: Math.round(pg.disc),
        discPct: pg.mrp > 0 ? Number(((pg.disc / pg.mrp) * 100).toFixed(2)) : 0,
        lastUpd: pg.lastUpd || '',
        subStores: subArr
      };
      newStores.push(stObj);
      targetMgrByPartyComp[tpCp] = stObj.manager;

      var mk = normUp142(stObj.manager);
      if (!mgrAgg[mk]) mgrAgg[mk] = { manager: stObj.manager, stores: 0, qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0 };
      mgrAgg[mk].stores += 1;
      mgrAgg[mk].qty += stObj.qty;
      mgrAgg[mk].net += stObj.net;
      mgrAgg[mk].mrp += stObj.mrp;
      mgrAgg[mk].disc += stObj.disc;
    });

    newStores.sort(function(a, b) { return (b.net - a.net) || (b.qty - a.qty); });
    pObj.stores = newStores;

    pObj.managers = Object.values(mgrAgg).map(function(m) {
      m.discPct = m.mrp > 0 ? Number(((m.disc / m.mrp) * 100).toFixed(2)) : 0;
      return m;
    }).sort(function(a, b) { return (b.net || b.mrp) - (a.net || a.mrp); });

    if (snap.grandTotal) {
      pObj.grandTotal = Object.assign({}, snap.grandTotal, { stores: newStores.length });
    }
    if (snap.summary) {
      pObj.summary = Object.assign({}, snap.summary, { stores: newStores.length });
    }

    // 2. Rebuild pObj.unitDaily & pObj.daily (so Till Date works accurately for Party & Unit!)
    var newUnitDaily = snap.unitDaily;
    if (snap.unitDaily && Array.isArray(snap.unitDaily.u) && Array.isArray(snap.unitDaily.r)) {
      var uListOut = [], uMapOut = {}, oldToNewU = {};
      for (var ui = 0; ui < snap.unitDaily.u.length; ui++) {
        var pts = String(snap.unitDaily.u[ui] || '').split('||');
        var uSrcP = pts[0] || '', uSrcU = pts[1] || pts[0] || '';
        var uHit = resolveSellOutTarget142(brand, uSrcP, uSrcU, catalog);
        var uTgtP = uHit ? uHit.party : (isSellOutContainerName142(uSrcP) ? uSrcU : uSrcP);
        var uTgtU = uHit ? uHit.unit  : uSrcU;
        var fk = uTgtP + '||' + uTgtU;
        var nIdx = uMapOut[fk];
        if (nIdx === undefined) {
          nIdx = uListOut.length;
          uListOut.push(fk);
          uMapOut[fk] = nIdx;
        }
        oldToNewU[ui] = nIdx;
      }

      var newURows = [];
      for (var uri = 0; uri < snap.unitDaily.r.length; uri++) {
        var ur = snap.unitDaily.r[uri];
        var ents = Array.isArray(ur[2]) ? ur[2] : [];
        var mergedDayU = {};
        for (var k = 0; k < ents.length; k++) {
          var tup = ents[k];
          var ni = oldToNewU[tup[0]];
          if (ni === undefined) continue;
          if (!mergedDayU[ni]) mergedDayU[ni] = [ni, 0, 0, 0, 0];
          mergedDayU[ni][1] += Number(tup[1]) || 0;
          mergedDayU[ni][2] += Number(tup[2]) || 0;
          mergedDayU[ni][3] += Number(tup[3]) || 0;
          mergedDayU[ni][4] += Number(tup[4]) || 0;
        }
        var outEnts = Object.values(mergedDayU).map(function(a) {
          return [a[0], Math.round(a[1]), Math.round(a[2]), Math.round(a[3]), Math.round(a[4])];
        });
        if (outEnts.length > 0) newURows.push([ur[0], ur[1], outEnts]);
      }
      newUnitDaily = { u: uListOut, r: newURows };
      pObj.unitDaily = newUnitDaily;

      // Rebuild pObj.daily from remapped unitDaily so Party-level Till Date matches 100%!
      if (snap.daily && Array.isArray(snap.daily.r)) {
        var dPDict = [], dPMap = {}, dCDict = [], dCMap = {}, newDRows = [];
        function getPIdx(pn) {
          var k = comp142(pn);
          if (dPMap[k] === undefined) { dPMap[k] = dPDict.length; dPDict.push(pn); }
          return dPMap[k];
        }
        function getCIdx(cn) {
          var k = normUp142(cn || 'Unassigned');
          if (dCMap[k] === undefined) { dCMap[k] = dCDict.length; dCDict.push(cn || 'Unassigned'); }
          return dCMap[k];
        }
        for (var dri = 0; dri < newURows.length; dri++) {
          var dr = newURows[dri];
          var byP = {}, dq = 0, dn = 0, dm = 0, dd = 0;
          var uEnts = dr[2] || [];
          for (var e = 0; e < uEnts.length; e++) {
            var ut = uEnts[e];
            var uFull = String(uListOut[ut[0]] || '').split('||');
            var pn = uFull[0] || 'UNKNOWN';
            var pIdx = getPIdx(pn);
            var mgr = targetMgrByPartyComp[comp142(pn)] || 'Unassigned';
            var cIdx = getCIdx(mgr);
            if (!byP[pIdx]) byP[pIdx] = [pIdx, cIdx, 0, 0, 0, 0];
            byP[pIdx][2] += ut[1]; byP[pIdx][3] += ut[2]; byP[pIdx][4] += ut[3]; byP[pIdx][5] += ut[4];
            dq += ut[1]; dn += ut[2]; dm += ut[3]; dd += ut[4];
          }
          newDRows.push([dr[0], dr[1], Math.round(dq), Math.round(dn), Math.round(dm), Math.round(dd), Object.values(byP)]);
        }
        pObj.daily = { mode: snap.daily.mode || 'DATE', p: dPDict, c: dCDict, r: newDRows };
      }
    }

    // 3. Rebuild pObj.attributes (byStore & byManager) so Category Analytics & Drawers work!
    if (snap.attributes && typeof snap.attributes === 'object') {
      var newAttrs = {};
      Object.keys(snap.attributes).forEach(function(hName) {
        var origA = snap.attributes[hName];
        if (!origA || typeof origA !== 'object') return;
        var newByStore = {};
        var newByMgr = {};

        // First populate from mapped subStores[].attrs (exact unit-level category data!)
        var coveredPartyComps = new Set();
        for (var si = 0; si < newStores.length; si++) {
          var stN = newStores[si];
          var subsN = stN.subStores || [];
          var pAttrSum = {};
          var hasAny = false;
          for (var sj = 0; sj < subsN.length; sj++) {
            var aMap = subsN[sj] && subsN[sj].attrs;
            if (!aMap) continue;
            var ak = Object.keys(aMap).find(function(k) { return normUp142(k) === normUp142(hName); });
            if (!ak || !aMap[ak]) continue;
            Object.keys(aMap[ak]).forEach(function(vn) {
              var qv = Number(aMap[ak][vn]) || 0;
              if (!qv) return;
              hasAny = true;
              pAttrSum[vn] = (pAttrSum[vn] || 0) + qv;
            });
          }
          if (hasAny) {
            coveredPartyComps.add(comp142(stN.party));
            newByStore[stN.party] = pAttrSum;
            var mN = stN.manager || 'Unassigned';
            if (!newByMgr[mN]) newByMgr[mN] = {};
            Object.keys(pAttrSum).forEach(function(vn) {
              newByMgr[mN][vn] = (newByMgr[mN][vn] || 0) + pAttrSum[vn];
            });
          }
        }

        // Fallback: remap any 1-to-1 parties from origA.byStore not already covered by subStores[].attrs
        if (origA.byStore && typeof origA.byStore === 'object') {
          Object.keys(origA.byStore).forEach(function(oldP) {
            var oldPCp = comp142(oldP);
            var tgts = srcPartyToTargets[oldPCp];
            var tgtList = tgts ? Object.values(tgts) : [];
            if (tgtList.length === 1) {
              var tp = tgtList[0].party;
              var tpCp = comp142(tp);
              if (coveredPartyComps.has(tpCp)) return;
              var mp = origA.byStore[oldP] || {};
              if (!newByStore[tp]) newByStore[tp] = {};
              var mN2 = targetMgrByPartyComp[tpCp] || tgtList[0].manager || 'Unassigned';
              if (!newByMgr[mN2]) newByMgr[mN2] = {};
              Object.keys(mp).forEach(function(vn) {
                var qv = Number(mp[vn]) || 0;
                if (!qv) return;
                newByStore[tp][vn] = (newByStore[tp][vn] || 0) + qv;
                newByMgr[mN2][vn] = (newByMgr[mN2][vn] || 0) + qv;
              });
            }
          });
        }

        newAttrs[hName] = {
          values: origA.values,
          totals: origA.totals,
          totalsMetrics: origA.totalsMetrics,
          byManager: newByMgr,
          byStore: newByStore
        };
      });
      pObj.attributes = newAttrs;
      pObj._rawAttrsV1617 = newAttrs;
    }

    // 4. Rebuild pObj.cube (remap 1-to-1 parties; drop split-container rows so v16.141 uses exact unit/party attributes!)
    if (snap.cube && Array.isArray(snap.cube.p) && Array.isArray(snap.cube.r)) {
      var newCubeP = [], cPMap = {}, oldToNewCP = {};
      for (var cpi = 0; cpi < snap.cube.p.length; cpi++) {
        var oldCpName = snap.cube.p[cpi];
        var oldCp = comp142(oldCpName);
        var tgtsMap = srcPartyToTargets[oldCp];
        var tgtArr = tgtsMap ? Object.values(tgtsMap) : [];
        if (tgtArr.length === 1) {
          var mappedP = tgtArr[0].party;
          var mpCp = comp142(mappedP);
          if (cPMap[mpCp] === undefined) { cPMap[mpCp] = newCubeP.length; newCubeP.push(mappedP); }
          oldToNewCP[cpi] = cPMap[mpCp];
        } else if (tgtArr.length > 1) {
          // Container party split into multiple parties -> omit from cube so subStores/attributes handle exact per-party split!
          oldToNewCP[cpi] = -1;
        } else {
          if (cPMap[oldCp] === undefined) { cPMap[oldCp] = newCubeP.length; newCubeP.push(oldCpName); }
          oldToNewCP[cpi] = cPMap[oldCp];
        }
      }
      var newCR = [];
      for (var cri = 0; cri < snap.cube.r.length; cri++) {
        var rowC = snap.cube.r[cri];
        var npi = oldToNewCP[rowC[0]];
        if (npi === undefined || npi < 0) continue;
        var cpRow = rowC.slice();
        cpRow[0] = npi;
        newCR.push(cpRow);
      }
      pObj.cube = (newCR.length < snap.cube.r.length || newCR.length === 0) ? null : { h: snap.cube.h, p: newCubeP, v: snap.cube.v, r: newCR };
    }

    // 5. Rebuild pObj.sellOutSplit (for Sell Thru Report!)
    if (snap.sellOutSplit && snap.sellOutSplit.byStore) {
      var newSoStore = {}, newSoMgr = {};
      Object.keys(snap.sellOutSplit.byStore).forEach(function(oldP) {
        var tup = snap.sellOutSplit.byStore[oldP] || [0, 0, 0, 0];
        var oldCp = comp142(oldP);
        var tgtsMap = srcPartyToTargets[oldCp];
        var tgtArr = tgtsMap ? Object.values(tgtsMap) : [];
        if (tgtArr.length === 0) {
          newSoStore[oldP] = tup.slice();
          var m0 = targetMgrByPartyComp[oldCp] || 'Unassigned';
          if (!newSoMgr[m0]) newSoMgr[m0] = [0, 0, 0, 0];
          for (var z = 0; z < 4; z++) newSoMgr[m0][z] += Number(tup[z]) || 0;
        } else {
          var sumW = tgtArr.reduce(function(acc, x) { return acc + (x.net || x.qty || 1); }, 0) || 1;
          tgtArr.forEach(function(tg) {
            var w = (tg.net || tg.qty || 1) / sumW;
            if (!newSoStore[tg.party]) newSoStore[tg.party] = [0, 0, 0, 0];
            var mn = targetMgrByPartyComp[comp142(tg.party)] || tg.manager || 'Unassigned';
            if (!newSoMgr[mn]) newSoMgr[mn] = [0, 0, 0, 0];
            for (var z = 0; z < 4; z++) {
              var partV = (Number(tup[z]) || 0) * w;
              newSoStore[tg.party][z] += partV;
              newSoMgr[mn][z] += partV;
            }
          });
        }
      });
      Object.keys(newSoStore).forEach(function(k) { newSoStore[k] = newSoStore[k].map(Math.round); });
      Object.keys(newSoMgr).forEach(function(k) { newSoMgr[k] = newSoMgr[k].map(Math.round); });
      pObj.sellOutSplit = { byStore: newSoStore, byMgr: newSoMgr };
    }

    // Keep v16.140 snapshot synchronized so Hide/Restore works cleanly ON TOP of matched Sell Out!
    if (pObj._k140OrigSnap) {
      pObj._k140OrigSnap = {
        stores: pObj.stores.slice(),
        pending: pObj._k140OrigSnap.pending,
        managers: pObj.managers.map(function(m) { return Object.assign({}, m); }),
        grandTotal: pObj.grandTotal ? Object.assign({}, pObj.grandTotal) : null,
        summary: pObj.summary ? Object.assign({}, pObj.summary) : null,
        daily: pObj.daily || null,
        unitDaily: pObj.unitDaily || null,
        cube: pObj.cube || null,
        attributes: pObj.attributes || null,
        bills: pObj._k140OrigSnap.bills || null,
        sellOutSplit: pObj.sellOutSplit || null
      };
      delete pObj._k140AppliedSig;
    }

    return anyMapped;
  }

  function applySellOutMatchingToPayload142(forceAll) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD || !LIVE_PAYLOAD.datasets || !LIVE_PAYLOAD.datasets.SELL_OUT) {
      return false;
    }
    var sig = getMapSig142();
    var soDs = LIVE_PAYLOAD.datasets.SELL_OUT;
    var anyChanged = false;

    Object.keys(soDs).forEach(function(brand) {
      var bMap = soDs[brand];
      if (!bMap || typeof bMap !== 'object') return;
      var catalog = buildTertiaryUnitCatalog142(brand);
      Object.keys(bMap).forEach(function(pk) {
        var pObj = bMap[pk];
        if (!pObj || typeof pObj !== 'object') return;
        if (!forceAll && pObj._k142AppliedSig === sig) return;
        if (projectSellOutPeriod142(pObj, brand, catalog)) anyChanged = true;
        pObj._k142AppliedSig = sig;
      });
    });
    return anyChanged;
  }

  function clearCachesAndRerenderAll142() {
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
      if (!LIVE_PAYLOAD._k142RealIso) LIVE_PAYLOAD._k142RealIso = LIVE_PAYLOAD.generatedAtIso || '';
      STATE142.cacheVer++;
      LIVE_PAYLOAD.generatedAtIso = LIVE_PAYLOAD._k142RealIso + '#so' + STATE142.cacheVer;
      LIVE_PAYLOAD._v1663MergeAppliedSig = '';
    }
    var gc = document.querySelector('.grand-card');
    if (gc) gc.removeAttribute('data-k129-hero-sig');
    var tb = document.getElementById('liveStoreTbody');
    if (tb) tb.removeAttribute('data-k133-fy-sig');
    var locked = document.querySelectorAll('[data-k137-lock]');
    for (var i = 0; i < locked.length; i++) locked[i].removeAttribute('data-k137-lock');

    applySellOutMatchingToPayload142(true);
    if (!document.getElementById('viewerPinInp') && typeof window.renderApp === 'function') {
      window.renderApp();
    }
  }

  // =========================================================================
  // 5. COLLECT SELL OUT SOURCES FOR MATCHER MODAL (UNMATCHED / MATCHED / ALL)
  // =========================================================================
  function analyzeSellOutSourcesForBrand142(brand) {
    var catalog = buildTertiaryUnitCatalog142(brand);
    var srcMap = {};
    var soBrandMap = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.SELL_OUT && LIVE_PAYLOAD.datasets.SELL_OUT[brand])
      ? LIVE_PAYLOAD.datasets.SELL_OUT[brand] : {};

    Object.keys(soBrandMap).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) return; // avoid double counting FY vs months
      var pObj = soBrandMap[pk];
      if (!pObj) return;
      backupSellOutSnap142(pObj);
      var snap = pObj._k142OrigSoSnap;
      if (!snap || !Array.isArray(snap.stores)) return;

      for (var i = 0; i < snap.stores.length; i++) {
        var st = snap.stores[i];
        if (!st || !st.party) continue;
        var srcP = st.party;
        var isCont = isSellOutContainerName142(srcP);
        var hasSubs = Array.isArray(st.subStores) && st.subStores.length > 0;
        var leaves = (hasSubs && (st.subStores.length > 1 || isCont))
          ? st.subStores.map(function(su) { return { p: srcP, u: su.store, q: Number(su.qty) || 0, n: Number(su.net) || 0 }; })
          : [{ p: srcP, u: (hasSubs && st.subStores[0] && st.subStores[0].store) ? st.subStores[0].store : srcP, q: Number(st.qty) || 0, n: Number(st.net) || 0 }];

        for (var j = 0; j < leaves.length; j++) {
          var lf = leaves[j];
          var key = comp142(lf.u || lf.p);
          if (!key) continue;
          if (!srcMap[key]) {
            srcMap[key] = { key: key, srcParty: lf.p, srcUnit: lf.u || lf.p, qty: 0, net: 0, months: new Set() };
          }
          srcMap[key].qty += lf.q;
          srcMap[key].net += lf.n;
          srcMap[key].months.add(pk);
        }
      }
    });

    var items = Object.values(srcMap).map(function(it) {
      var hit = resolveSellOutTarget142(brand, it.srcParty, it.srcUnit, catalog);
      var sug = !hit ? findBestSuggestion142(it.srcUnit, catalog) : null;
      return {
        key: it.key,
        srcParty: it.srcParty,
        srcUnit: it.srcUnit,
        qty: Math.round(it.qty),
        net: Math.round(it.net),
        monthCount: it.months.size,
        matched: !!hit,
        matchType: hit ? hit.matchType : 'UNMATCHED',
        targetParty: hit ? hit.party : '',
        targetUnit: hit ? hit.unit : '',
        targetMgr: hit ? hit.manager : '',
        suggestion: sug
      };
    }).sort(function(a, b) {
      if (a.matched !== b.matched) return a.matched ? 1 : -1;
      return (Math.abs(b.net) - Math.abs(a.net)) || (Math.abs(b.qty) - Math.abs(a.qty)) || a.srcUnit.localeCompare(b.srcUnit);
    });

    return { catalog: catalog, items: items };
  }

  function getUnmatchedCountForActiveBrand142() {
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    var info = analyzeSellOutSourcesForBrand142(br);
    return info.items.filter(function(x) { return !x.matched; }).length;
  }

  // =========================================================================
  // 6. SELL OUT UNIT / PARTY MATCHER MODAL UI
  // =========================================================================
  var modalRoot142 = document.getElementById('kritoSoMatchModalRootV16142');
  if (!modalRoot142) {
    modalRoot142 = document.createElement('div');
    modalRoot142.id = 'kritoSoMatchModalRootV16142';
    modalRoot142.addEventListener('click', function(ev) {
      if (ev.target === modalRoot142) closeMatcherModal142();
    });
    document.body.appendChild(modalRoot142);
  }

  function openMatcherModal142() {
    STATE142.modalOpen = true;
    STATE142.brand = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    STATE142.searchQ = '';
    STATE142.statusMsg = '';
    var info = analyzeSellOutSourcesForBrand142(STATE142.brand);
    var unmCnt = info.items.filter(function(x) { return !x.matched; }).length;
    STATE142.tab = unmCnt > 0 ? 'UNMATCHED' : 'ALL';
    renderMatcherModal142();
  }

  function closeMatcherModal142() {
    STATE142.modalOpen = false;
    modalRoot142.classList.remove('is-open');
    modalRoot142.innerHTML = '';
  }

  function persistMappingChange142(msg) {
    STATE142.updatedAtMs = Date.now();
    STATE142.statusMsg = msg || '✅ Mapping updated & syncing to Cloud...';
    saveLocal142();
    clearCachesAndRerenderAll142();
    renderMatcherModal142();
    saveCloud142().then(function(ok) {
      if (STATE142.modalOpen) {
        STATE142.statusMsg = ok
          ? '☁️ Permanently Saved to Cloud — Pure page par sabhi viewers ko ab yahi matched Sell Out dikhega!'
          : '💾 Saved locally on this device (Cloud sync retry pending)';
        var el = document.getElementById('k142FootStatus');
        if (el) el.textContent = STATE142.statusMsg;
      }
    });
  }

  function renderMatcherModal142() {
    if (!STATE142.modalOpen) { closeMatcherModal142(); return; }
    modalRoot142.classList.add('is-open');

    var brands = getAvailBrands142();
    if (brands.indexOf(STATE142.brand) === -1) STATE142.brand = brands[0];

    var analysis = analyzeSellOutSourcesForBrand142(STATE142.brand);
    var catalog = analysis.catalog;
    var items = analysis.items;

    var unmList = items.filter(function(x) { return !x.matched; });
    var autoCnt = items.filter(function(x) { return x.matchType === 'AUTO'; }).length;
    var manCnt  = items.filter(function(x) { return x.matchType === 'MANUAL'; }).length;
    var matList = items.filter(function(x) { return x.matched; });

    var baseList = STATE142.tab === 'UNMATCHED' ? unmList : (STATE142.tab === 'MATCHED' ? matList : items);
    var q = String(STATE142.searchQ || '').trim().toLowerCase();
    var vis = q ? baseList.filter(function(x) {
      return x.srcUnit.toLowerCase().indexOf(q) !== -1 ||
             x.srcParty.toLowerCase().indexOf(q) !== -1 ||
             x.targetParty.toLowerCase().indexOf(q) !== -1 ||
             x.targetUnit.toLowerCase().indexOf(q) !== -1;
    }) : baseList;

    // Build options HTML once for all Target Tertiary Party -> Unit/Location rows
    var unitOptionsArr = catalog.units.map(function(u) {
      return { val: u.party + '|||' + u.unit, text: stripBrand142(u.party) + ' ➔ ' + u.unit + ' (' + u.manager + ')' };
    });

    var rowsHtml = vis.map(function(it, idx) {
      var curVal = it.matched ? (it.targetParty + '|||' + it.targetUnit) : '';
      var sugVal = (!it.matched && it.suggestion && it.suggestion.target)
        ? (it.suggestion.target.party + '|||' + it.suggestion.target.unit) : '';

      var optsHtml = '<option value="">-- Select Tertiary Party ➔ Unit / Location --</option>';
      for (var oi = 0; oi < unitOptionsArr.length; oi++) {
        var o = unitOptionsArr[oi];
        var isSel = (curVal && curVal === o.val);
        var isSug = (!curVal && sugVal && sugVal === o.val);
        optsHtml += '<option value="' + esc142(o.val) + '"' + (isSel ? ' selected' : '') + '>' + (isSug ? '★ [Suggested] ' : '') + esc142(o.text) + '</option>';
      }

      var statusBadge = it.matchType === 'MANUAL'
        ? '<span class="k142-badge k142-bg-man">🔧 Manual</span>'
        : (it.matchType === 'AUTO'
          ? '<span class="k142-badge k142-bg-auto">✅ Auto</span>'
          : '<span class="k142-badge k142-bg-unm">⚠️ Unmatched</span>');

      var sugHintHtml = (!it.matched && it.suggestion && it.suggestion.target)
        ? '<div class="k142-sug-pill">💡 Suggested: ' + esc142(stripBrand142(it.suggestion.target.party)) + ' ➔ ' + esc142(it.suggestion.target.unit) + '</div>'
        : '';

      var showSubParent = comp142(it.srcParty) !== comp142(it.srcUnit);

      return '<tr class="' + (it.matched ? '' : 'is-unm') + '">' +
        '<td>' + (idx + 1) + '</td>' +
        '<td>' +
          '<div style="font-weight:800;color:#0f172a;">' + esc142(it.srcUnit) + '</div>' +
          (showSubParent ? '<div style="font-size:10px;color:#64748b;font-weight:700;">Raw Party: ' + esc142(it.srcParty) + '</div>' : '') +
          sugHintHtml +
        '</td>' +
        '<td style="text-align:right;white-space:nowrap;font-weight:800;">' + fmtQ142(it.qty) + ' Qty<div style="font-size:10.5px;color:#0284c7;">' + fmtI142(it.net) + '</div></td>' +
        '<td>' + statusBadge + '</td>' +
        '<td>' +
          '<select class="k142-sel" data-k142-sel-key="' + esc142(it.key) + '" data-k142-src-label="' + esc142(it.srcUnit) + '">' + optsHtml + '</select>' +
        '</td>' +
        '<td style="white-space:nowrap;">' +
          (it.matched
            ? '<button type="button" class="k142-btn k142-btn-del" data-k142-unmap="' + esc142(it.key) + '" title="Unmap / Clear Match">✖ Unmap</button>'
            : (sugVal
              ? '<button type="button" class="k142-btn k142-btn-ok" data-k142-apply-sug="' + esc142(it.key) + '" data-k142-sug-val="' + esc142(sugVal) + '" data-k142-src-label="' + esc142(it.srcUnit) + '">✓ Apply</button>'
              : '<span style="font-size:10.5px;color:#94a3b8;font-weight:700;">Select dropdown</span>')) +
        '</td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="6" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">' + (STATE142.tab === 'UNMATCHED' ? '🎉 Badhai ho! Is brand ke sabhi Sell Out units matched hain!' : 'Is filter mein koi Sell Out record nahi mila.') + '</td></tr>';

    var brandPillsHtml = brands.map(function(b) {
      return '<button type="button" class="k142-b-pill' + (b === STATE142.brand ? ' is-on' : '') + '" data-k142-brand="' + esc142(b) + '">' + esc142(b) + '</button>';
    }).join('');

    var sugAvailCnt = unmList.filter(function(x) { return !!(x.suggestion && x.suggestion.target); }).length;
    var activeId = document.activeElement ? document.activeElement.id : '';
    var caret = (activeId === 'k142SearchInp') ? (document.activeElement.selectionStart || 0) : -1;

    modalRoot142.innerHTML =
      '<div class="k142-card">' +
        '<div class="k142-head">' +
          '<div>' +
            '<div style="font-size:16.5px;font-weight:900;">🔗 Sell Out ➔ Party &amp; Unit/Location Permanent Matcher (Admin Only)</div>' +
            '<div style="font-size:11.5px;color:#bae6fd;margin-top:2px;">Sell Out party/unit names ko Tertiary Party + Unit/Location ke saath permanent match karein (Pure page + Category Analytics + Sell Thru par apply hoga)</div>' +
          '</div>' +
          '<button type="button" class="k142-btn" data-k142-close="1" style="background:#ef4444;color:#fff;padding:7px 14px;">✖ Close</button>' +
        '</div>' +
        '<div class="k142-kpis">' +
          '<div class="k142-kpi is-blu"><div class="k142-kpi-l">Total Sell Out Units</div><div class="k142-kpi-v">' + items.length + '</div></div>' +
          '<div class="k142-kpi is-grn"><div class="k142-kpi-l">Matched (Auto + Manual)</div><div class="k142-kpi-v">' + matList.length + ' <span style="font-size:11px;font-weight:700;color:#475569;">(' + autoCnt + ' Auto, ' + manCnt + ' Manual)</span></div></div>' +
          '<div class="k142-kpi ' + (unmList.length > 0 ? 'is-red' : 'is-grn') + '"><div class="k142-kpi-l">Unmatched Sell Out</div><div class="k142-kpi-v">' + unmList.length + '</div></div>' +
          '<div class="k142-kpi"><div class="k142-kpi-l">Tertiary Units Available</div><div class="k142-kpi-v">' + catalog.units.length + '</div></div>' +
        '</div>' +
        '<div class="k142-subbar">' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<div style="display:inline-flex;gap:4px;">' + brandPillsHtml + '</div>' +
            '<div class="k142-tabs">' +
              '<button type="button" class="k142-tab is-warn' + (STATE142.tab === 'UNMATCHED' ? ' is-on' : '') + '" data-k142-tab="UNMATCHED">⚠️ Unmatched (' + unmList.length + ')</button>' +
              '<button type="button" class="k142-tab is-ok' + (STATE142.tab === 'MATCHED' ? ' is-on' : '') + '" data-k142-tab="MATCHED">✅ Matched (' + matList.length + ')</button>' +
              '<button type="button" class="k142-tab' + (STATE142.tab === 'ALL' ? ' is-on' : '') + '" data-k142-tab="ALL">📋 All (' + items.length + ')</button>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">' +
            (sugAvailCnt > 0 ? '<button type="button" class="k142-btn k142-btn-warn" data-k142-apply-all-sug="1">💡 Auto-Match ' + sugAvailCnt + ' Suggested</button>' : '') +
            '<input type="text" id="k142SearchInp" value="' + esc142(STATE142.searchQ) + '" placeholder="🔍 Search Sell Out / Party / Unit..." style="padding:5px 10px;border:1.5px solid #cbd5e1;border-radius:7px;font-size:12px;width:230px;font-weight:600;">' +
          '</div>' +
        '</div>' +
        '<div class="k142-body">' +
          '<table class="k142-tbl">' +
            '<thead><tr>' +
              '<th style="width:36px;">#</th>' +
              '<th>Sell Out Party / Unit Name</th>' +
              '<th style="text-align:right;">Sell Out Total</th>' +
              '<th>Status</th>' +
              '<th>Map To Tertiary Party ➔ Unit / Location</th>' +
              '<th>Action</th>' +
            '</tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="k142-foot">' +
          '<span id="k142FootStatus">' + esc142(STATE142.statusMsg || '💡 Dropdown se Party ➔ Unit select karte hi permanent Cloud save ho jata hai.') + '</span>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" class="k142-btn k142-btn-soft" data-k142-close="1">Done</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (caret >= 0) {
      var sEl = document.getElementById('k142SearchInp');
      if (sEl) { sEl.focus(); try { sEl.setSelectionRange(caret, caret); } catch (e) {} }
    }
  }

  modalRoot142.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('[data-k142-close]')) { closeMatcherModal142(); return; }

    var bBtn = t.closest('[data-k142-brand]');
    if (bBtn) {
      STATE142.brand = bBtn.getAttribute('data-k142-brand') || STATE142.brand;
      STATE142.searchQ = '';
      renderMatcherModal142();
      return;
    }

    var tabBtn = t.closest('[data-k142-tab]');
    if (tabBtn) {
      STATE142.tab = tabBtn.getAttribute('data-k142-tab') || 'ALL';
      renderMatcherModal142();
      return;
    }

    var sugBtn = t.closest('[data-k142-apply-sug]');
    if (sugBtn) {
      var key = sugBtn.getAttribute('data-k142-apply-sug');
      var val = sugBtn.getAttribute('data-k142-sug-val') || '';
      var lbl = sugBtn.getAttribute('data-k142-src-label') || key;
      var pts = val.split('|||');
      if (key && pts.length === 2) {
        if (!STATE142.manualMap[STATE142.brand]) STATE142.manualMap[STATE142.brand] = {};
        STATE142.manualMap[STATE142.brand][key] = { party: pts[0], unit: pts[1], srcLabel: lbl };
        persistMappingChange142('✅ Matched: ' + lbl + ' ➔ ' + pts[1]);
      }
      return;
    }

    if (t.closest('[data-k142-apply-all-sug]')) {
      var an = analyzeSellOutSourcesForBrand142(STATE142.brand);
      if (!STATE142.manualMap[STATE142.brand]) STATE142.manualMap[STATE142.brand] = {};
      var cnt = 0;
      an.items.forEach(function(it) {
        if (!it.matched && it.suggestion && it.suggestion.target) {
          STATE142.manualMap[STATE142.brand][it.key] = {
            party: it.suggestion.target.party,
            unit: it.suggestion.target.unit,
            srcLabel: it.srcUnit
          };
          cnt++;
        }
      });
      if (cnt > 0) persistMappingChange142('💡 Auto-Matched ' + cnt + ' suggested Sell Out units!');
      return;
    }

    var unmBtn = t.closest('[data-k142-unmap]');
    if (unmBtn) {
      var uk = unmBtn.getAttribute('data-k142-unmap');
      if (uk) {
        if (!STATE142.manualMap[STATE142.brand]) STATE142.manualMap[STATE142.brand] = {};
        STATE142.manualMap[STATE142.brand][uk] = { unmapped: true };
        persistMappingChange142('✖ Unmapped Sell Out entry');
      }
      return;
    }
  });

  modalRoot142.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el || !el.getAttribute) return;
    var sk = el.getAttribute('data-k142-sel-key');
    if (!sk) return;
    var val = String(el.value || '');
    var lbl = el.getAttribute('data-k142-src-label') || sk;
    if (!STATE142.manualMap[STATE142.brand]) STATE142.manualMap[STATE142.brand] = {};
    if (!val) {
      STATE142.manualMap[STATE142.brand][sk] = { unmapped: true };
      persistMappingChange142('✖ Unmapped: ' + lbl);
    } else {
      var pts = val.split('|||');
      if (pts.length === 2) {
        STATE142.manualMap[STATE142.brand][sk] = { party: pts[0], unit: pts[1], srcLabel: lbl };
        persistMappingChange142('✅ Permanently Matched: ' + lbl + ' ➔ ' + stripBrand142(pts[0]) + ' / ' + pts[1]);
      }
    }
  });

  modalRoot142.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'k142SearchInp') {
      STATE142.searchQ = ev.target.value || '';
      renderMatcherModal142();
    }
  });

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape') {
      if (pwdModal.classList.contains('is-open')) { ev.stopPropagation(); closePwdModal142(); }
      else if (STATE142.modalOpen) { ev.stopPropagation(); closeMatcherModal142(); }
    }
  }, true);

  // =========================================================================
  // 7. MOUNT BUTTON IN OPTIONS MENU (#kritoMoreOptsMenuV16109) + LOCK BADGE
  // =========================================================================
  function injectSellOutMatcherOption142() {
    var menu = document.getElementById('kritoMoreOptsMenuV16109');
    if (!menu) return;

    // Add visible 🔒 icon on Hide/Restore button so everyone knows it is password protected
    var exclBtn = menu.querySelector('#k140OptExclBtn');
    if (exclBtn) {
      var sp = exclBtn.querySelector('span');
      if (sp && sp.textContent.indexOf('🔒') === -1) {
        sp.textContent = '🔒 ' + sp.textContent;
      }
    }

    var old = menu.querySelector('#k142OptSoMatchBtn');
    if (old) old.remove();

    var unmCnt = getUnmatchedCountForActiveBrand142();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'k142OptSoMatchBtn';
    btn.className = 'k109-opt-item';
    btn.style.cssText = 'background:#f0f9ff;border-color:#7dd3fc;color:#075985;';
    btn.innerHTML =
      '<span>🔒 🔗 Sell Out Unit Matcher</span>' +
      '<span class="k109-opt-badge" style="background:' + (unmCnt > 0 ? '#dc2626' : '#059669') + ';">' + (unmCnt > 0 ? (unmCnt + ' Unm') : '✓ OK') + '</span>';

    btn.addEventListener('click', function(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var oBtn = document.getElementById('kritoMoreOptsBtnV16109');
      if (oBtn && oBtn.classList.contains('is-open')) oBtn.click();
      else menu.classList.remove('is-open');

      promptAdminPassword142('🔗 Sell Out Unit / Party Matcher', openMatcherModal142);
    });
    menu.appendChild(btn);
  }

  document.addEventListener('click', function(ev) {
    if (ev.target && ev.target.closest && (ev.target.closest('#kritoMoreOptsBtnV16109') || ev.target.closest('#kritoMoreOptsMenuV16109'))) {
      setTimeout(injectSellOutMatcherOption142, 22);
    }
  }, true);

  // =========================================================================
  // 8. HOOK LIVE DATA FETCH & RENDER SO SELL OUT MATCHES PERMANENTLY ON EVERY LOAD
  // =========================================================================
  if (typeof window.fetchLiveReportData === 'function' && !window.fetchLiveReportData._v16142) {
    var origFetch142 = window.fetchLiveReportData;
    window.fetchLiveReportData = async function() {
      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD._k142RealIso) {
        LIVE_PAYLOAD.generatedAtIso = LIVE_PAYLOAD._k142RealIso;
      }
      var res = await origFetch142.apply(this, arguments);
      try { applySellOutMatchingToPayload142(false); } catch (e) {}
      return res;
    };
    window.fetchLiveReportData._v16142 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v16142) {
    var origRender142 = window.renderApp;
    window.renderApp = renderApp = function() {
      try { applySellOutMatchingToPayload142(false); } catch (e) {}
      return origRender142.apply(this, arguments);
    };
    window.renderApp._v16142 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    var chNow = applySellOutMatchingToPayload142(false);
    if (chNow && !document.getElementById('viewerPinInp') && typeof window.renderApp === 'function') {
      window.renderApp();
    }
  }

  fetchCloud142().then(function(cloudChanged) {
    if (cloudChanged && typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
      clearCachesAndRerenderAll142();
    }
  });
})();

/* ===== BLOCK S102_installMixManagerAndSellOutAnalyticsFixV16143 ===== */
(function installMixManagerAndSellOutAnalyticsFixV16143() {
  if (window._kritoV16143MixAndSellOutFixInstalled) return;
  window._kritoV16143MixAndSellOutFixInstalled = true;

  function normUp143(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
  }
  function comp143(s) {
    return String(s == null ? '' : s)
      .replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/gi, '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
  }

  // =========================================================================
  // FIX 1: MIX MANAGER — KEEP CY + LY + byManager 100% SYNCED (ZERO DUPLICATES)
  // =========================================================================
  function parseActiveMergeRules143() {
    var sig = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD._v1663MergeAppliedSig)
      ? String(LIVE_PAYLOAD._v1663MergeAppliedSig) : '';
    var rules = [];

    if (sig.indexOf('ON|') === 0) {
      var parts = sig.slice(3).split(';');
      for (var i = 0; i < parts.length; i++) {
        var seg = parts[i];
        var eq = seg.indexOf('=');
        if (eq === -1) continue;
        var left = seg.slice(0, eq);
        var disp = seg.slice(eq + 1).trim();
        var plus = left.indexOf('+');
        if (plus === -1) continue;
        var tUp = normUp143(left.slice(0, plus));
        var sUp = normUp143(left.slice(plus + 1));
        if (tUp && sUp && tUp !== sUp) {
          rules.push({ tUp: tUp, sUp: sUp, display: disp || (tUp + ' / ' + sUp) });
        }
      }
      if (rules.length > 0) return { active: true, rules: rules };
    }

    var mixBtn = document.querySelector('.kmg63-btn');
    var btnIsOn = !!(mixBtn && mixBtn.classList.contains('is-on'));
    if (!btnIsOn && sig === 'OFF') return { active: false, rules: [] };

    try {
      var raw = JSON.parse(localStorage.getItem('krito_mgr_merge_v1663') || 'null');
      if (raw && Array.isArray(raw.rules) && (btnIsOn || raw.isDefaultOn)) {
        for (var j = 0; j < raw.rules.length; j++) {
          var r = raw.rules[j];
          if (!r || !r.target || !r.source) continue;
          var tu = normUp143(r.target), su = normUp143(r.source);
          if (tu && su && tu !== su) {
            rules.push({ tUp: tu, sUp: su, display: String(r.display || (r.target + ' / ' + r.source)).trim() });
          }
        }
        if (rules.length > 0) return { active: true, rules: rules };
      }
    } catch (e) {}

    return { active: false, rules: [] };
  }

  function collectAllPeriods143(payload) {
    var list = [];
    var seen = (typeof WeakSet === 'function') ? new WeakSet() : null;
    function visit(bMap) {
      if (!bMap || typeof bMap !== 'object') return;
      Object.keys(bMap).forEach(function(br) {
        var ps = bMap[br];
        if (!ps || typeof ps !== 'object') return;
        Object.keys(ps).forEach(function(pk) {
          var po = ps[pk];
          if (!po || typeof po !== 'object') return;
          if (seen) {
            if (seen.has(po)) return;
            seen.add(po);
          }
          list.push(po);
        });
      });
    }
    if (payload && payload.datasets) {
      Object.keys(payload.datasets).forEach(function(tk) { visit(payload.datasets[tk]); });
    }
    if (payload && payload.brands) visit(payload.brands);
    return list;
  }

  // Ensures v16.63B NEVER skips re-projecting periods whose managers were reset by v16.140 / v16.142
  function syncPeriodSnapshotsBeforeRender143() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return;
    var state = parseActiveMergeRules143();
    var periods = collectAllPeriods143(LIVE_PAYLOAD);

    // Build rename map for checking consistency
    var renameMap = {};
    if (state.active) {
      state.rules.forEach(function(r) {
        renameMap[r.tUp] = r.display;
        renameMap[r.sUp] = r.display;
      });
    }

    var needsReapply = false;
    for (var i = 0; i < periods.length; i++) {
      var po = periods[i];
      if (!po || !Array.isArray(po.managers)) continue;

      // If v16.140 excluded parties, refresh v16.63B's original manager snapshot from clean unmerged stores
      if (po._k140WasFiltered && po._k140AppliedSig && po._v16143SnapExSig !== po._k140AppliedSig) {
        var hasUnmerged = po.managers.some(function(m) {
          return m && m.manager && String(m.manager).indexOf('/') === -1 && renameMap[normUp143(m.manager)];
        });
        if (hasUnmerged || !state.active) {
          delete po._kritoOrigMgrSnapV1663;
          po._v16143SnapExSig = po._k140AppliedSig;
          needsReapply = true;
        }
      }

      if (state.active) {
        for (var j = 0; j < po.managers.length; j++) {
          var m = po.managers[j];
          if (m && m.manager && renameMap[normUp143(m.manager)] && normUp143(m.manager) !== normUp143(renameMap[normUp143(m.manager)])) {
            needsReapply = true;
            break;
          }
        }
      }
    }

    if (needsReapply) {
      LIVE_PAYLOAD._v1663MergeAppliedSig = '';
    }
  }

  function findManagerTable143() {
    var tables = document.querySelectorAll('table');
    for (var i = 0; i < tables.length; i++) {
      var tbl = tables[i];
      if (tbl.id === 'kritoDateReportTableV1626' || tbl.querySelector('#liveStoreTbody')) continue;
      if (tbl.closest('.fs-modal-backdrop, #kritoCatSaleModalRootV1697')) continue;
      var th0 = tbl.querySelector('thead tr th');
      if (th0 && normUp143(th0.textContent).indexOf('MANAGER') === 0) {
        return tbl;
      }
    }
    return null;
  }

  // Post-render guard: removes any duplicate MUNIT / Pankaj [LY ONLY] row & stops v16.137 halving!
  function cleanDuplicateMergedManagerRows143() {
    var state = parseActiveMergeRules143();
    if (!state.active || state.rules.length === 0) return;

    var tbl = findManagerTable143();
    if (!tbl) return;
    var tbody = tbl.querySelector('tbody');
    if (!tbody) return;

    var renameMap = {};
    var displayByUp = {};
    state.rules.forEach(function(r) {
      renameMap[r.tUp] = r.display;
      renameMap[r.sUp] = r.display;
      displayByUp[normUp143(r.display)] = r.display;
    });

    function canonicalMgrUp(rawTxt) {
      var clean = normUp143(String(rawTxt || '').replace(/LY ONLY/gi, ''));
      if (!clean) return '';
      if (displayByUp[clean]) return clean;
      if (renameMap[clean]) return normUp143(renameMap[clean]);
      if (clean.indexOf('/') !== -1) {
        var toks = clean.split('/').map(normUp143).filter(Boolean);
        for (var t = 0; t < toks.length; t++) {
          if (renameMap[toks[t]]) return normUp143(renameMap[toks[t]]);
        }
      }
      return clean;
    }

    var allTrs = Array.from(tbody.children);
    var groupsByCanon = {};
    var removedAny = false;

    for (var i = 0; i < allTrs.length; i++) {
      var tr = allTrs[i];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') ||
          tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') ||
          tr.classList.contains('krito-inline-attr-drawer-v1634')) continue;

      var rawLbl = tr.children[0] ? String(tr.children[0].textContent || '') : '';
      var cUp = canonicalMgrUp(rawLbl);
      if (!cUp || !displayByUp[cUp]) continue;

      if (!groupsByCanon[cUp]) groupsByCanon[cUp] = [];
      groupsByCanon[cUp].push(tr);
    }

    Object.keys(groupsByCanon).forEach(function(cUp) {
      var arr = groupsByCanon[cUp];
      var targetDisplay = displayByUp[cUp];
      // Prefer primary (non-LY-ONLY) row; drop duplicate LY-ONLY or unmerged twin rows
      var keeper = arr.find(function(r) { return !r.classList.contains('krito-lymgr-row-v1650'); }) || arr[0];

      // Ensure keeper's first cell shows clean merged display name (without stale LY ONLY badge if active)
      if (keeper && keeper.children[0]) {
        var curClean = normUp143(String(keeper.children[0].textContent || '').replace(/LY ONLY/gi, ''));
        if (curClean !== cUp || (!keeper.classList.contains('krito-lymgr-row-v1650') && keeper.children[0].querySelector('.krito-lymgr-badge-v1650'))) {
          keeper.children[0].innerHTML = '<b>' + targetDisplay.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</b>';
        }
      }

      for (var k = 0; k < arr.length; k++) {
        if (arr[k] !== keeper) {
          // Also remove any attached sub-rows directly after the duplicate row
          var nxt = arr[k].nextElementSibling;
          while (nxt && nxt.classList.contains('krito-type-subrow-v1631')) {
            var toDel = nxt;
            nxt = nxt.nextElementSibling;
            toDel.remove();
          }
          arr[k].remove();
          removedAny = true;
        }
      }
    });

    // If duplicates were removed or payload needed re-projection, trigger clean single re-sync
    if (removedAny) {
      var lockCells = tbl.querySelectorAll('[data-k137-lock]');
      for (var li = 0; li < lockCells.length; li++) lockCells[li].removeAttribute('data-k137-lock');

      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
        LIVE_PAYLOAD._v1663MergeAppliedSig = '';
      }
      if (!window._k143RerenderingNow && typeof window.renderApp === 'function') {
        window._k143RerenderingNow = true;
        setTimeout(function() {
          try { window.renderApp(); } finally {
            setTimeout(function() { window._k143RerenderingNow = false; }, 120);
          }
        }, 0);
      }
    }
  }

  // Wrap window.renderApp cleanly (sits ON TOP of v16.142 & v16.140)
  if (typeof window.renderApp === 'function' && !window.renderApp._v16143Fix) {
    var origRender143 = window.renderApp;
    window.renderApp = renderApp = function() {
      syncPeriodSnapshotsBeforeRender143();
      var res = origRender143.apply(this, arguments);
      cleanDuplicateMergedManagerRows143();
      setTimeout(cleanDuplicateMergedManagerRows143, 90);
      setTimeout(cleanDuplicateMergedManagerRows143, 280);
      return res;
    };
    window.renderApp._v16143Fix = true;
  }

  // Also ensure clicking Mix Manager / Save & Set by Default refreshes cleanly
  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('.kmg63-btn, .kmg63-def-btn, #kritoMgrMergeModalRootV1663 button')) {
      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
        LIVE_PAYLOAD._v1663MergeAppliedSig = '';
      }
      setTimeout(cleanDuplicateMergedManagerRows143, 120);
      setTimeout(cleanDuplicateMergedManagerRows143, 320);
    }
  }, true);

  // =========================================================================
  // FIX 2: CATEGORY SALE ANALYTICS -> SELL OUT AUTO-LOAD + HIDE ZERO GHOSTS
  // =========================================================================
  var lastAutoSwitchSig143 = '';
  var autoSwitchingNow143 = false;

  function isZeroGhostPartyItem143(el) {
    var txt = String(el ? el.textContent : '');
    return /CY:\s*₹?0\s*\|\s*LY:\s*₹?0\b/i.test(txt);
  }

  function hasCyDataPartyItem143(el) {
    var txt = String(el ? el.textContent : '');
    return !/CY:\s*₹?0\s*\|/i.test(txt);
  }

  function getModalContextSig143(root) {
    var bEl = root.querySelector('[data-k129-brand].is-on, [data-k129-brand].active');
    var tEl = root.querySelector('[data-k129-dtype].is-on, [data-k129-dtype].active');
    var pEl = root.querySelector('.k129-period-tag');
    var trEl = root.querySelector('[data-k129-trend].is-all-on, [data-k129-trend].is-grow-on, [data-k129-trend].is-down-on');
    return [
      bEl ? bEl.getAttribute('data-k129-brand') : '',
      tEl ? tEl.getAttribute('data-k129-dtype') : '',
      pEl ? pEl.textContent.trim() : '',
      trEl ? trEl.getAttribute('data-k129-trend') : ''
    ].join('|');
  }

  function pruneZeroGhostPartiesInOpenMenu143(root) {
    var menu = root.querySelector('.k129-dd-menu');
    if (!menu) return;
    var items = menu.querySelectorAll('[data-k129-pick-party]');
    if (!items || items.length === 0) return;

    var realVisible = 0;
    for (var i = 0; i < items.length; i++) {
      if (isZeroGhostPartyItem143(items[i])) {
        items[i].style.display = 'none';
      } else {
        realVisible++;
      }
    }
    var hdrSpan = menu.querySelector('.k129-dd-top span');
    if (hdrSpan && realVisible < items.length) {
      hdrSpan.textContent = hdrSpan.textContent.replace(/\(\d+\)/, '(' + realVisible + ')');
    }
  }

  function fixSellOutEmptyStateInCatModal143() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.innerHTML) return;

    pruneZeroGhostPartiesInOpenMenu143(root);

    if (autoSwitchingNow143) return;
    var body = root.querySelector('.fs-modal-body');
    if (!body) return;

    var bodyTxt = String(body.textContent || '');
    if (bodyTxt.indexOf('koi record nahi mila') === -1) return;

    var partyBtn = root.querySelector('[data-k129-toggle-menu="PARTY"]');
    if (!partyBtn) return;

    // Extract count from button e.g. "🏢 MONALISA (64) ▾"
    var cntM = String(partyBtn.textContent || '').match(/\((\d+)\)|·\s*(\d+)/);
    var availCnt = cntM ? parseInt(cntM[1] || cntM[2] || '0', 10) : 0;
    if (availCnt <= 0) return;

    var ctxSig = getModalContextSig143(root);
    if (!ctxSig || ctxSig === lastAutoSwitchSig143) return;
    lastAutoSwitchSig143 = ctxSig;
    autoSwitchingNow143 = true;

    // Read current party core name so we prefer matching party (e.g. MONALISA -> MONALISA STORES)
    var curPartyRaw = String(partyBtn.textContent || '').replace(/🏢|\(\d+\)|·.*|▾/g, '').trim();
    var curComp = comp143(curPartyRaw);

    // Temporarily hide dropdown menu during instant pick (0 flicker)
    var hideStyle = document.getElementById('k143HideMenuTmp');
    if (!hideStyle) {
      hideStyle = document.createElement('style');
      hideStyle.id = 'k143HideMenuTmp';
      hideStyle.textContent = '#kritoCatSaleModalRootV1697 .k129-dd-menu{visibility:hidden !important;pointer-events:none !important;}';
      document.head.appendChild(hideStyle);
    }

    try {
      partyBtn.click();

      setTimeout(function() {
        try {
          var freshRoot = document.getElementById('kritoCatSaleModalRootV1697');
          var items = freshRoot ? Array.from(freshRoot.querySelectorAll('[data-k129-pick-party]')) : [];
          var nonZero = items.filter(function(el) { return !isZeroGhostPartyItem143(el); });

          var bestEl = null;
          if (curComp && curComp.length >= 4 && nonZero.length > 0) {
            bestEl = nonZero.find(function(el) {
              var pc = comp143(el.getAttribute('data-k129-pick-party') || '');
              return pc && (pc.indexOf(curComp) !== -1 || curComp.indexOf(pc) !== -1) && hasCyDataPartyItem143(el);
            }) || nonZero.find(function(el) {
              var pc = comp143(el.getAttribute('data-k129-pick-party') || '');
              return pc && (pc.indexOf(curComp) !== -1 || curComp.indexOf(pc) !== -1);
            });
          }
          if (!bestEl && nonZero.length > 0) {
            bestEl = nonZero.find(hasCyDataPartyItem143) || nonZero[0];
          }

          if (bestEl) {
            bestEl.click();
          } else {
            // Close menu if genuinely all parties are 0
            var closePBtn = freshRoot ? freshRoot.querySelector('[data-k129-toggle-menu="PARTY"]') : null;
            if (closePBtn) closePBtn.click();
          }
        } finally {
          var hs = document.getElementById('k143HideMenuTmp');
          if (hs) hs.remove();
          setTimeout(function() { autoSwitchingNow143 = false; }, 120);
        }
      }, 0);
    } catch (e) {
      var hs2 = document.getElementById('k143HideMenuTmp');
      if (hs2) hs2.remove();
      autoSwitchingNow143 = false;
    }
  }

  // Watch ONLY #kritoCatSaleModalRootV1697 for Sell Out / Type / Period changes
  function attachCatModalObserver143() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || root._v16143CatObs) return;
    root._v16143CatObs = true;
    var obs = new MutationObserver(function() {
      fixSellOutEmptyStateInCatModal143();
    });
    obs.observe(root, { childList: true, subtree: true });
  }

  // Reset auto-pick signature whenever user switches Data Type, Brand, or opens Modal
  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('[data-k129-dtype], [data-k129-brand], [data-k129-fy-act], [data-k129-mon-clr], [data-k129-close], .krito-catsale-btn-v1697')) {
      lastAutoSwitchSig143 = '';
    }
    setTimeout(attachCatModalObserver143, 50);
  }, true);

  attachCatModalObserver143();
  setTimeout(attachCatModalObserver143, 1200);
  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    setTimeout(cleanDuplicateMergedManagerRows143, 300);
  }
})();

/* ===== BLOCK S103_installStrictPartyUnitSellOutAndMixManagerV16147 ===== */
(function installStrictPartyUnitSellOutAndMixManagerV16147() {
  if (window._kritoV16147StrictSellOutInstalled) return;
  window._kritoV16147StrictSellOutInstalled = true;

  var MON_NUM_147 = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var TYPE_LABELS_147 = {
    TERTIARY: '🔥 Tertiary', STOCK: '📦 Stock', SELL_IN: '📥 Sell In', SELL_OUT: '📤 Sell Out',
    BRAND_ORDER: '📝 Brand Order', PAYMENT_COLL: '💳 Payment Coll', TARGET_SHEET: '🎯 Target Sheet'
  };

  function normUp147(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
  }
  function stripBrand147(s) {
    return normUp147(s)
      .replace(/[-–—]?\s*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)\s*$/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function comp147(s) {
    return stripBrand147(s).replace(/[^A-Z0-9]/g, '');
  }
  function esc147(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function pad2_147(n) { return n < 10 ? ('0' + n) : String(n); }
  function parseMon147(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM_147[m[1]]) ? { mon3: m[1], monNum: MON_NUM_147[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function shiftMon147(pk, dy) {
    var p = parseMon147(pk);
    return p ? (p.mon3 + '-' + (p.year + dy)) : '';
  }

  // =========================================================================
  // PART 1: KEEP SELL OUT PARTY-WISE WITH UNIT / LOCATION (+N) ON MAIN TAB
  // =========================================================================
  var css147 = document.createElement('style');
  css147.id = 'kritoV16147SellOutUnitColCss';
  css147.textContent = '.krito-sellout-hide-unit-v1640:not(.krito-col-hidden-v1626){display:table-cell !important;}';
  document.head.appendChild(css147);

  function blockLegacySellOutFlatten147() {
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
      LIVE_PAYLOAD._sellOutFlattenedV1640 = true;
    }
    if (typeof window.normalizeSellOutDatasetInPlaceV1640 === 'function' && !window.normalizeSellOutDatasetInPlaceV1640._v16147Disabled) {
      window.normalizeSellOutDatasetInPlaceV1640 = function() {};
      window.normalizeSellOutDatasetInPlaceV1640._v16147Disabled = true;
    }
  }

  function unhideSellOutUnitColumn147() {
    var hiddenEls = document.querySelectorAll('.krito-sellout-hide-unit-v1640');
    var removedAny = false;
    for (var i = 0; i < hiddenEls.length; i++) {
      hiddenEls[i].classList.remove('krito-sellout-hide-unit-v1640');
      removedAny = true;
    }
    var multiBtn = document.getElementById('kritoMultiUnitBtnV1634');
    if (multiBtn && multiBtn.style.display === 'none') {
      multiBtn.style.display = '';
    }
    if (removedAny) {
      requestAnimationFrame(function() {
        try { window.dispatchEvent(new Event('resize')); } catch (e) {}
      });
    }
  }

  function ensureSellOutNotFlattened147() {
    blockLegacySellOutFlatten147();
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD || !LIVE_PAYLOAD.datasets || !LIVE_PAYLOAD.datasets.SELL_OUT) return;
    var soDs = LIVE_PAYLOAD.datasets.SELL_OUT;
    Object.keys(soDs).forEach(function(br) {
      var bMap = soDs[br];
      if (!bMap || typeof bMap !== 'object') return;
      Object.keys(bMap).forEach(function(pk) {
        var po = bMap[pk];
        if (!po || typeof po !== 'object' || !po._k142OrigSoSnap || !Array.isArray(po.stores)) return;
        var anySub = po.stores.some(function(s) { return s && Array.isArray(s.subStores) && s.subStores.length > 0; });
        if (!anySub && po.stores.length > 0) {
          delete po._k142AppliedSig;
        }
      });
    });
  }

  blockLegacySellOutFlatten147();

  // =========================================================================
  // PART 2: MIX MANAGER FIX (MUNIT / Pankaj SINGLE ROW + EXACT GROUP 5 QTY)
  // =========================================================================
  function parseActiveMergeRules147() {
    var sig = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD._v1663MergeAppliedSig)
      ? String(LIVE_PAYLOAD._v1663MergeAppliedSig) : '';
    var rules = [];

    if (sig.indexOf('ON|') === 0) {
      var parts = sig.slice(3).split(';');
      for (var i = 0; i < parts.length; i++) {
        var seg = parts[i];
        var eq = seg.indexOf('=');
        if (eq === -1) continue;
        var left = seg.slice(0, eq);
        var disp = seg.slice(eq + 1).trim();
        var plus = left.indexOf('+');
        if (plus === -1) continue;
        var tUp = normUp147(left.slice(0, plus));
        var sUp = normUp147(left.slice(plus + 1));
        if (tUp && sUp && tUp !== sUp) {
          rules.push({ tUp: tUp, sUp: sUp, display: disp || (tUp + ' / ' + sUp) });
        }
      }
      if (rules.length > 0) return { active: true, rules: rules };
    }

    var mixBtn = document.querySelector('.kmg63-btn');
    var btnIsOn = !!(mixBtn && mixBtn.classList.contains('is-on'));
    if (!btnIsOn && sig === 'OFF') return { active: false, rules: [] };

    try {
      var raw = JSON.parse(localStorage.getItem('krito_mgr_merge_v1663') || 'null');
      if (raw && Array.isArray(raw.rules) && (btnIsOn || raw.isDefaultOn)) {
        for (var j = 0; j < raw.rules.length; j++) {
          var r = raw.rules[j];
          if (!r || !r.target || !r.source) continue;
          var tu = normUp147(r.target), su = normUp147(r.source);
          if (tu && su && tu !== su) {
            rules.push({ tUp: tu, sUp: su, display: String(r.display || (r.target + ' / ' + r.source)).trim() });
          }
        }
        if (rules.length > 0) return { active: true, rules: rules };
      }
    } catch (e) {}
    return { active: false, rules: [] };
  }

  function collectAllPeriods147(payload) {
    var list = [];
    var seen = (typeof WeakSet === 'function') ? new WeakSet() : null;
    function visit(bMap) {
      if (!bMap || typeof bMap !== 'object') return;
      Object.keys(bMap).forEach(function(br) {
        var ps = bMap[br];
        if (!ps || typeof ps !== 'object') return;
        Object.keys(ps).forEach(function(pk) {
          var po = ps[pk];
          if (!po || typeof po !== 'object') return;
          if (seen) { if (seen.has(po)) return; seen.add(po); }
          list.push(po);
        });
      });
    }
    if (payload && payload.datasets) Object.keys(payload.datasets).forEach(function(tk) { visit(payload.datasets[tk]); });
    if (payload && payload.brands) visit(payload.brands);
    return list;
  }

  function syncPeriodSnapshotsBeforeRender147() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return;
    var state = parseActiveMergeRules147();
    var periods = collectAllPeriods147(LIVE_PAYLOAD);

    var renameMap = {};
    if (state.active) {
      state.rules.forEach(function(r) { renameMap[r.tUp] = r.display; renameMap[r.sUp] = r.display; });
    }

    var needsReapply = false;
    for (var i = 0; i < periods.length; i++) {
      var po = periods[i];
      if (!po || !Array.isArray(po.managers)) continue;

      if (po._k140WasFiltered && po._k140AppliedSig && po._v16147SnapExSig !== po._k140AppliedSig) {
        var hasUnmerged = po.managers.some(function(m) {
          return m && m.manager && String(m.manager).indexOf('/') === -1 && renameMap[normUp147(m.manager)];
        });
        if (hasUnmerged || !state.active) {
          delete po._kritoOrigMgrSnapV1663;
          po._v16147SnapExSig = po._k140AppliedSig;
          needsReapply = true;
        }
      }

      if (state.active) {
        for (var j = 0; j < po.managers.length; j++) {
          var m = po.managers[j];
          if (m && m.manager && renameMap[normUp147(m.manager)] && normUp147(m.manager) !== normUp147(renameMap[normUp147(m.manager)])) {
            needsReapply = true;
            break;
          }
        }
      }
    }
    if (needsReapply) LIVE_PAYLOAD._v1663MergeAppliedSig = '';
  }

  function findManagerTable147() {
    var tables = document.querySelectorAll('table');
    for (var i = 0; i < tables.length; i++) {
      var tbl = tables[i];
      if (tbl.id === 'kritoDateReportTableV1626' || tbl.querySelector('#liveStoreTbody')) continue;
      if (tbl.closest('.fs-modal-backdrop, #kritoCatSaleModalRootV1697')) continue;
      var th0 = tbl.querySelector('thead tr th');
      if (th0 && normUp147(th0.textContent).indexOf('MANAGER') === 0) return tbl;
    }
    return null;
  }

  function cleanDuplicateMergedManagerRows147() {
    var state = parseActiveMergeRules147();
    if (!state.active || state.rules.length === 0) return;

    var tbl = findManagerTable147();
    if (!tbl) return;
    var tbody = tbl.querySelector('tbody');
    if (!tbody) return;

    var renameMap = {}, displayByUp = {};
    state.rules.forEach(function(r) {
      renameMap[r.tUp] = r.display;
      renameMap[r.sUp] = r.display;
      displayByUp[normUp147(r.display)] = r.display;
    });

    function canonicalMgrUp(rawTxt) {
      var clean = normUp147(String(rawTxt || '').replace(/LY ONLY/gi, ''));
      if (!clean) return '';
      if (displayByUp[clean]) return clean;
      if (renameMap[clean]) return normUp147(renameMap[clean]);
      if (clean.indexOf('/') !== -1) {
        var toks = clean.split('/').map(normUp147).filter(Boolean);
        for (var t = 0; t < toks.length; t++) {
          if (renameMap[toks[t]]) return normUp147(renameMap[toks[t]]);
        }
      }
      return clean;
    }

    var allTrs = Array.from(tbody.children);
    var groupsByCanon = {};
    var removedAny = false;

    for (var i = 0; i < allTrs.length; i++) {
      var tr = allTrs[i];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') ||
          tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') ||
          tr.classList.contains('krito-inline-attr-drawer-v1634')) continue;

      var rawLbl = tr.children[0] ? String(tr.children[0].textContent || '') : '';
      var cUp = canonicalMgrUp(rawLbl);
      if (!cUp || !displayByUp[cUp]) continue;

      if (!groupsByCanon[cUp]) groupsByCanon[cUp] = [];
      groupsByCanon[cUp].push(tr);
    }

    Object.keys(groupsByCanon).forEach(function(cUp) {
      var arr = groupsByCanon[cUp];
      var targetDisplay = displayByUp[cUp];
      var keeper = arr.find(function(r) { return !r.classList.contains('krito-lymgr-row-v1650'); }) || arr[0];

      if (keeper && keeper.children[0]) {
        var curClean = normUp147(String(keeper.children[0].textContent || '').replace(/LY ONLY/gi, ''));
        if (curClean !== cUp || (!keeper.classList.contains('krito-lymgr-row-v1650') && keeper.children[0].querySelector('.krito-lymgr-badge-v1650'))) {
          keeper.children[0].innerHTML = '<b>' + esc147(targetDisplay) + '</b>';
        }
      }

      for (var k = 0; k < arr.length; k++) {
        if (arr[k] !== keeper) {
          var nxt = arr[k].nextElementSibling;
          while (nxt && nxt.classList.contains('krito-type-subrow-v1631')) {
            var toDel = nxt;
            nxt = nxt.nextElementSibling;
            toDel.remove();
          }
          arr[k].remove();
          removedAny = true;
        }
      }
    });

    if (removedAny) {
      var lockCells = tbl.querySelectorAll('[data-k137-lock]');
      for (var li = 0; li < lockCells.length; li++) lockCells[li].removeAttribute('data-k137-lock');
      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) LIVE_PAYLOAD._v1663MergeAppliedSig = '';
      if (!window._k147RerenderingNow && typeof window.renderApp === 'function') {
        window._k147RerenderingNow = true;
        setTimeout(function() {
          try { window.renderApp(); } finally {
            setTimeout(function() { window._k147RerenderingNow = false; }, 120);
          }
        }, 0);
      }
    }
  }

  if (typeof window.fetchLiveReportData === 'function' && !window.fetchLiveReportData._v16147) {
    var origFetch147 = window.fetchLiveReportData;
    window.fetchLiveReportData = async function() {
      blockLegacySellOutFlatten147();
      var res = await origFetch147.apply(this, arguments);
      ensureSellOutNotFlattened147();
      return res;
    };
    window.fetchLiveReportData._v16147 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v16147) {
    var origRender147 = window.renderApp;
    window.renderApp = renderApp = function() {
      ensureSellOutNotFlattened147();
      syncPeriodSnapshotsBeforeRender147();
      var res = origRender147.apply(this, arguments);
      unhideSellOutUnitColumn147();
      cleanDuplicateMergedManagerRows147();
      setTimeout(unhideSellOutUnitColumn147, 40);
      setTimeout(cleanDuplicateMergedManagerRows147, 90);
      setTimeout(cleanDuplicateMergedManagerRows147, 280);
      return res;
    };
    window.renderApp._v16147 = true;
  }

  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v16147) {
    var origUpd147 = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      blockLegacySellOutFlatten147();
      var res = origUpd147.apply(this, arguments);
      unhideSellOutUnitColumn147();
      return res;
    };
    window.updateStoreTableBodyOnly._v16147 = true;
  }

  // =========================================================================
  // PART 3: STRICT PARTY & STRICT UNIT LOCK IN CATEGORY SALE ANALYTICS MODAL
  //   - ZERO auto-switching of Month or Party
  //   - Opening from UNIT 4 inside +N popup strictly locks UNIT 4 across tabs
  //     (never silently shows All Units when UNIT 4 has no Sell Out data!)
  // =========================================================================
  var LOCKED_PARTY_147 = '';
  var LOCKED_UNITS_147 = [];
  var IN_UNIT_SYNC_147 = false;

  function getBrandDs147(dt, br) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[dt] && LIVE_PAYLOAD.datasets[dt][br]) {
      return LIVE_PAYLOAD.datasets[dt][br];
    }
    if (dt === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) {
      return LIVE_PAYLOAD.brands[br];
    }
    return {};
  }

  function dispatchV129UnitToggleSync147(unitName, isChecked) {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root) return;
    var inp = document.createElement('input');
    inp.type = 'checkbox';
    inp.checked = !!isChecked;
    inp.style.display = 'none';
    inp.setAttribute('data-k129-unitchk', String(unitName));
    root.appendChild(inp);
    try {
      inp.dispatchEvent(new Event('change', { bubbles: true }));
    } catch (e) {} finally {
      if (inp.parentNode) inp.parentNode.removeChild(inp);
    }
  }

  function getActiveMonthsFromModal147(root, ds) {
    var monBtn = root.querySelector('[data-k129-toggle-menu="MONTH"]');
    var fyBtn = root.querySelector('[data-k129-toggle-menu="FY"]');
    var monTxt = monBtn ? monBtn.textContent.trim() : '';
    var fyTxt = fyBtn ? fyBtn.textContent.trim() : '';

    var singleM = monTxt.match(/([A-Z]{3}-\d{4})/);
    if (singleM && singleM[1]) return [singleM[1]];

    var fyM = fyTxt.match(/(\d{4}-\d{2})/);
    var targetFy = fyM ? fyM[1] : '';
    var out = [];
    Object.keys(ds || {}).forEach(function(pk) {
      var pm = parseMon147(pk);
      if (!pm) return;
      if (targetFy) {
        var sy = pm.monNum <= 3 ? (pm.year - 1) : pm.year;
        var fy = sy + '-' + pad2_147((sy + 1) % 100);
        if (fy !== targetFy) return;
      }
      out.push(pk);
    });
    return out;
  }

  function findMatchingUnitsInCurrentModalPeriod147(ds, dtype, partyName, activeCyMonths, tillDateOn, wantedUnits) {
    var pUp = normUp147(partyName), pCp = comp147(partyName);
    var now = new Date();
    var ny = now.getFullYear(), nm = now.getMonth() + 1;
    var cutDay = Math.max(1, Math.min(now.getDate() - 1, new Date(ny, nm, 0).getDate()));

    var foundByComp = {};

    function scanPeriod(pk, applyCutDay) {
      var po = ds[pk];
      if (!po) return;
      var pm = parseMon147(pk);
      var maxD = (applyCutDay && dtype !== 'STOCK' && pm && pm.monNum === nm) ? cutDay : 0;

      if (maxD > 0 && po.unitDaily && Array.isArray(po.unitDaily.u) && Array.isArray(po.unitDaily.r)) {
        var ym = pm.year + '-' + pad2_147(pm.monNum) + '-';
        var uList = po.unitDaily.u, uRows = po.unitDaily.r;
        var idxToUnit = {};
        for (var ui = 0; ui < uList.length; ui++) {
          var pts = String(uList[ui] || '').split('||');
          var uP = pts[0] || '', uN = pts[1] || pts[0] || '';
          if (normUp147(uP) === pUp || comp147(uP) === pCp) idxToUnit[ui] = uN;
        }
        var foundYm = false;
        for (var ri = 0; ri < uRows.length; ri++) {
          var dr = uRows[ri], iso = String(dr[0] || '');
          if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
          foundYm = true;
          var dd = parseInt(iso.slice(8, 10), 10);
          if (dd < 1 || dd > maxD) continue;
          var ents = Array.isArray(dr[2]) ? dr[2] : [];
          for (var e = 0; e < ents.length; e++) {
            var tup = ents[e], uName = idxToUnit[tup[0]];
            if (!uName) continue;
            if ((Number(tup[1]) || 0) !== 0 || (Number(tup[2]) || 0) !== 0) {
              var uc = comp147(uName);
              if (uc && !foundByComp[uc]) foundByComp[uc] = uName;
            }
          }
        }
        if (foundYm) return;
      }

      if (Array.isArray(po.stores)) {
        for (var s = 0; s < po.stores.length; s++) {
          var st = po.stores[s];
          if (!st || !st.party || (normUp147(st.party) !== pUp && comp147(st.party) !== pCp)) continue;
          var subs = (Array.isArray(st.subStores) && st.subStores.length > 0)
            ? st.subStores
            : [{ store: st.party, qty: st.qty || 0, net: st.net || 0 }];
          for (var j = 0; j < subs.length; j++) {
            var su = subs[j];
            if (!su || !su.store) continue;
            if ((Number(su.qty) || 0) !== 0 || (Number(su.net) || 0) !== 0) {
              var ucp = comp147(su.store);
              if (ucp && !foundByComp[ucp]) foundByComp[ucp] = su.store;
            }
          }
        }
      }
    }

    for (var i = 0; i < activeCyMonths.length; i++) {
      var pk = activeCyMonths[i];
      scanPeriod(pk, tillDateOn);
      var ly = shiftMon147(pk, -1);
      if (ly) scanPeriod(ly, tillDateOn);
    }

    var matchedNames = [];
    for (var w = 0; w < wantedUnits.length; w++) {
      var wCp = comp147(wantedUnits[w]);
      if (wCp && foundByComp[wCp]) {
        matchedNames.push(foundByComp[wCp]);
      }
    }
    return matchedNames;
  }

  function enforceStrictLockedUnitInModal147() {
    if (IN_UNIT_SYNC_147) return;
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.innerHTML) return;

    var menu = root.querySelector('.k129-dd-menu');
    if (menu) {
      var pItems = menu.querySelectorAll('[data-k129-pick-party]');
      if (pItems && pItems.length > 0) {
        var vis = 0;
        for (var i = 0; i < pItems.length; i++) {
          if (/CY:\s*₹?0\s*\|\s*LY:\s*₹?0\b/i.test(String(pItems[i].textContent || ''))) {
            pItems[i].style.display = 'none';
          } else {
            vis++;
          }
        }
        var hdr = menu.querySelector('.k129-dd-top span');
        if (hdr && vis < pItems.length) hdr.textContent = hdr.textContent.replace(/\(\d+\)/, '(' + vis + ')');
      }
    }

    if (LOCKED_UNITS_147.length === 0) return;

    var bEl = root.querySelector('[data-k129-brand].is-brand-on');
    var tEl = root.querySelector('[data-k129-dtype].is-type-on');
    var brand = bEl ? (bEl.getAttribute('data-k129-brand') || '') : '';
    var dtype = tEl ? (tEl.getAttribute('data-k129-dtype') || '') : '';
    if (!brand || !dtype || dtype === 'SELL_IN') return;

    var unitBtn = root.querySelector('[data-k129-toggle-menu="UNIT"]');
    var isUnitActiveInV129 = !!(unitBtn && unitBtn.classList.contains('is-unit-on'));
    if (isUnitActiveInV129) return;

    var ds = getBrandDs147(dtype, brand);
    var activeMonths = getActiveMonthsFromModal147(root, ds);
    var tillChk = document.getElementById('k129TillDateChk');
    var tillOn = !!(tillChk && tillChk.checked);
    var partyName = LOCKED_PARTY_147;

    var presentUnits = findMatchingUnitsInCurrentModalPeriod147(ds, dtype, partyName, activeMonths, tillOn, LOCKED_UNITS_147);

    // Case A: Locked unit exists in this tab/period (e.g. unticked Till Date or returned to Tertiary) -> restore synchronously
    if (presentUnits.length > 0) {
      IN_UNIT_SYNC_147 = true;
      try {
        for (var u = 0; u < presentUnits.length; u++) {
          dispatchV129UnitToggleSync147(presentUnits[u], true);
        }
      } finally {
        IN_UNIT_SYNC_147 = false;
      }
      return;
    }

    // Case B: Locked unit genuinely has NO data here -> show clean empty state for that unit (NEVER show All Units!)
    var headTitleEl = root.querySelector('.k129-head-left > div');
    var body = root.querySelector('.fs-modal-body');
    var perTag = root.querySelector('.k129-period-tag');
    var perTxt = perTag ? perTag.textContent.replace(/^Active:\s*/i, '').trim() : '';
    var uLabel = LOCKED_UNITS_147.length === 1 ? LOCKED_UNITS_147[0] : (LOCKED_UNITS_147.length + ' Selected Units');
    var shortU = uLabel.length > 22 ? (uLabel.slice(0, 22) + '…') : uLabel;
    var dispParty = stripBrand147(partyName) + ' - (' + brand + ')';

    if (headTitleEl) {
      headTitleEl.textContent = '📊 Category Sale Analytics — 🏪 ' + uLabel + ' [' + dispParty + ']';
    }
    if (unitBtn && !unitBtn.classList.contains('is-unit-on')) {
      unitBtn.classList.add('is-unit-on');
      unitBtn.textContent = '📍 ' + shortU + ' ▾';
    }
    if (body && body.getAttribute('data-k147-empty-unit') !== (dtype + '|' + uLabel + '|' + perTxt)) {
      body.setAttribute('data-k147-empty-unit', dtype + '|' + uLabel + '|' + perTxt);
      body.innerHTML =
        '<div style="background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:30px 20px;text-align:center;color:#475569;font-weight:800;display:flex;flex-direction:column;gap:8px;align-items:center;">' +
          '<div style="font-size:14.5px;color:#0f172a;">🏪 ' + esc147(uLabel) + ' [' + esc147(dispParty) + ']</div>' +
          '<div style="font-size:13px;color:#64748b;">(' + esc147(brand) + ' • ' + esc147(TYPE_LABELS_147[dtype] || dtype) + (perTxt ? (' • ' + esc147(perTxt)) : '') + ') mein is unit ke liye koi record nahi mila.</div>' +
          (tillOn ? '<div style="font-size:11.5px;color:#0f766e;background:#f0fdfa;border:1px solid #99f6e4;padding:5px 12px;border-radius:99px;">💡 Full month CY &amp; LY dekhne ke liye upar <b>Till Date</b> untick karein.</div>' : '') +
        '</div>';
    }
  }

  window.addEventListener('pointerdown', function(ev) {
    if (!ev || !ev.isTrusted) return;
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('.kmg63-btn, .kmg63-def-btn, #kritoMgrMergeModalRootV1663 button')) {
      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) LIVE_PAYLOAD._v1663MergeAppliedSig = '';
      setTimeout(cleanDuplicateMergedManagerRows147, 120);
      setTimeout(cleanDuplicateMergedManagerRows147, 320);
      return;
    }

    var openBtn = t.closest('[data-k97-open-cat="1"]');
    if (openBtn) {
      var sc = openBtn.getAttribute('data-scope') || 'PARTY';
      var pt = openBtn.getAttribute('data-party') || '';
      var un = openBtn.getAttribute('data-unit') || '';
      LOCKED_PARTY_147 = pt;
      LOCKED_UNITS_147 = (sc === 'UNIT' && un) ? [un] : [];
      return;
    }

    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.contains(t)) return;

    var pickP = t.closest('[data-k129-pick-party]');
    if (pickP) {
      LOCKED_PARTY_147 = pickP.getAttribute('data-k129-pick-party') || LOCKED_PARTY_147;
      LOCKED_UNITS_147 = [];
      return;
    }

    if (t.closest('[data-k129-unit-clr="1"], [data-k129-reset-drill="1"], [data-k129-brand], [data-k129-trend]')) {
      LOCKED_UNITS_147 = [];
      return;
    }

    if (t.closest('[data-k129-close="1"]') || t.getAttribute('data-k129-backdrop') === '1') {
      LOCKED_PARTY_147 = '';
      LOCKED_UNITS_147 = [];
    }
  }, true);

  document.addEventListener('change', function(ev) {
    if (!ev || !ev.isTrusted || !ev.target) return;
    var uVal = ev.target.getAttribute('data-k129-unitchk');
    if (uVal !== null) {
      var s = new Set(LOCKED_UNITS_147);
      if (ev.target.checked) s.add(uVal); else s.delete(uVal);
      LOCKED_UNITS_147 = Array.from(s);
    }
  }, true);

  function attachModalObs147() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || root._v16147Obs) return;
    root._v16147Obs = true;
    var obs = new MutationObserver(function() {
      enforceStrictLockedUnitInModal147();
    });
    obs.observe(root, { childList: true, subtree: true });
  }

  attachModalObs147();
  setTimeout(attachModalObs147, 700);
  setTimeout(attachModalObs147, 2000);

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    ensureSellOutNotFlattened147();
    unhideSellOutUnitColumn147();
    setTimeout(cleanDuplicateMergedManagerRows147, 300);
  }
})();
