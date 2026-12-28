
/* ===== BLOCK S063_installStoreReportDropdownValueQtyLayoutAndBulletproofFreezeV1696 ===== */
(function installStoreReportDropdownValueQtyLayoutAndBulletproofFreezeV1696() {

  if (window._kritoV1696StoreLayoutAndFreezeInstalled) return;
  window._kritoV1696StoreLayoutAndFreezeInstalled = true;

  var sp96 = new URLSearchParams(window.location.search || '');
  if (sp96.get('ba') === '1' || sp96.has('ba_unit') || sp96.has('unit_name')) return;

  var MON_NUM96 = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON96 = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var css96 = [
    '.krito-store-tabs-v1626.k96-has-dd > button.krito-store-tab-btn-v1626{display:none !important;}',
    '.k96-report-dd-wrap{display:inline-flex;align-items:center;gap:6px;background:#0f172a;border:1.5px solid #334155;border-radius:8px;padding:2px 4px 2px 9px;vertical-align:middle;}',
    '.k96-report-dd-lbl{font-size:11px;font-weight:800;color:#94a3b8;white-space:nowrap;}',
    '.k96-report-dd-sel{border:none;outline:none;background:#1e293b;color:#ffffff;font-size:12px;font-weight:800;padding:4px 8px;border-radius:6px;cursor:pointer;max-width:255px;}',
    '.k96-report-dd-sel option{background:#ffffff;color:#0f172a;font-weight:700;}',
    '#liveStoreCountBadge.k96-hide-dup-cnt{display:none !important;}',
    '#kritoFreezeStatusBadgeV1624, #kritoDateFreezeStatusV1626{margin-left:6px !important;margin-top:0 !important;vertical-align:middle !important;}',

    'th.k96-th-val{background:#eff6ff !important;color:#1e3a8a !important;border-left:1px solid #bfdbfe !important;text-align:right !important;}',
    'th.k96-th-val-sec{border-left:2.5px solid #2563eb !important;}',
    'th.k96-th-val-fy{background:#e0f2fe !important;color:#0369a1 !important;border-left:1px solid #7dd3fc !important;text-align:right !important;}',
    'th.k96-th-qty{background:#ecfdf5 !important;color:#065f46 !important;border-left:1px solid #a7f3d0 !important;text-align:right !important;}',
    'th.k96-th-qty-sec{border-left:2.5px solid #059669 !important;}',
    'th.k96-th-qty-fy{background:#dcfce7 !important;color:#166534 !important;border-left:1px solid #86efac !important;text-align:right !important;}',
    'td.k96-td-val{text-align:right !important;background:#f8fbff;border-left:1px solid #e2e8f0;font-weight:700;color:#0f172a;}',
    'td.k96-td-val-sec{border-left:2.5px solid #93c5fd !important;}',
    'td.k96-td-val-fy{text-align:right !important;background:#f0f9ff;border-left:1px solid #dbeafe;font-weight:700;color:#0369a1;}',
    'td.k96-td-qty{text-align:right !important;background:#f7fefb;border-left:1px solid #e2e8f0;font-weight:700;color:#0f172a;}',
    'td.k96-td-qty-sec{border-left:2.5px solid #6ee7b7 !important;}',
    'td.k96-td-qty-fy{text-align:right !important;background:#f0fdf4;border-left:1px solid #dcfce7;font-weight:700;color:#166534;}',
    'td.k96-td-gr{text-align:right !important;border-left:1px solid #e2e8f0;white-space:nowrap;}',

    '#liveStoreScrollWrap{overflow:auto !important;max-width:100% !important;position:relative !important;}',
    '#liveStoreScrollWrap table{border-collapse:separate !important;border-spacing:0 !important;width:max-content !important;min-width:100% !important;}',

    'table.k96-frz-tbl > tfoot.krito-top-total-tfoot-v1639{display:table-header-group !important;}',
    'table.k96-frz-tbl > tfoot.krito-top-total-tfoot-v1639 > tr > td{position:sticky !important;z-index:60 !important;background:#eef2ff !important;background-clip:padding-box !important;}',
    'table.k96-frz-tbl > tfoot.krito-top-total-tfoot-v1639 > tr.is-sub-tot-v1639 > td{background:#f1f5f9 !important;}',
    'table.k96-frz-tbl > tfoot.krito-top-total-tfoot-v1639 > tr > td.k96-frz-col{z-index:80 !important;background:#e0e7ff !important;}',
    'table.k96-frz-tbl > tfoot.krito-top-total-tfoot-v1639 > tr.is-sub-tot-v1639 > td.k96-frz-col{background:#e2e8f0 !important;}',

    'table.k96-frz-tbl > thead > tr > th{position:sticky !important;z-index:55 !important;background-clip:padding-box !important;}',
    'table.k96-frz-tbl > thead > tr > th.k96-frz-col{z-index:75 !important;background:#f8fafc !important;}',

    'table.k96-frz-tbl > tbody > tr > td.k96-frz-col{position:sticky !important;z-index:25 !important;background:#ffffff !important;background-clip:padding-box !important;}',
    'table.k96-frz-tbl > tbody > tr.krito-lyonly-row-v1660 > td.k96-frz-col{background:#fffbeb !important;}',
    'table.k96-frz-tbl > tbody > tr.krito-type-subrow-v1631 > td.k96-frz-col{background:#f8fafc !important;}',

    'table.k96-frz-tbl > tbody > tr.k96-frz-row > td{position:sticky !important;z-index:35 !important;background:#f0f9ff !important;background-clip:padding-box !important;}',
    'table.k96-frz-tbl > tbody > tr.k96-frz-row > td.k96-frz-col{z-index:45 !important;background:#e0f2fe !important;}',
    'table.k96-frz-tbl > tbody > tr.k96-frz-row-edge > td{border-bottom:2px solid #0284c7 !important;box-shadow:0 3px 6px -2px rgba(2,132,199,0.28) !important;}',

    '.k96-frz-edge{border-right:2.5px solid #0284c7 !important;box-shadow:4px 0 7px -3px rgba(2,132,199,0.35) !important;}',
    'tr.k96-frz-row-edge > td.k96-frz-edge{box-shadow:4px 3px 7px -2px rgba(2,132,199,0.4) !important;}'
  ].join('\n');

  var stEl96 = document.createElement('style');
  stEl96.id = 'kritoV1696StoreLayoutAndFreezeCss';
  stEl96.textContent = css96;
  document.head.appendChild(stEl96);

  function pad2_96(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc96(s) {
    return String(s == null ? '' : s)
      .split('&').join('&amp;').split('<').join('&lt;')
      .split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp96(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand96(s) {
    return normUp96(s)
      .replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function comp96(s) { return stripBrand96(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ96(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI96(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function daysInMonth96(yr, mon1) { return new Date(yr, mon1, 0).getDate(); }

  function parseMon96(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m || !MON_NUM96[m[1]]) return null;
    return { mon3: m[1], monNum: MON_NUM96[m[1]], year: parseInt(m[2], 10) };
  }
  function monToFy96(pk) {
    var p = parseMon96(pk);
    if (!p) return '';
    var sy = (p.monNum <= 3) ? (p.year - 1) : p.year;
    return sy + '-' + pad2_96((sy + 1) % 100);
  }
  function shiftMon96(pk, dy) {
    var p = parseMon96(pk);
    return p ? (p.mon3 + '-' + (p.year + dy)) : '';
  }
  function shiftFy96(fy, dy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return '';
    var sy = parseInt(m[1], 10) + dy;
    return sy + '-' + pad2_96((sy + 1) % 100);
  }
  function fyMonths96(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return [];
    var sy = parseInt(m[1], 10);
    return [
      'APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy,
      'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy,
      'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)
    ];
  }
  function growthBadge96(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }

  function getBrandBucket96(typeKeyOpt) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = typeKeyOpt || (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE ? ACTIVE_DATA_TYPE : 'TERTIARY');
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) {
      return LIVE_PAYLOAD.datasets[tk][br];
    }
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) {
      return LIVE_PAYLOAD.brands[br];
    }
    return null;
  }

  function getStrictCutoff96(refMonth, curMObj) {
    var p = parseMon96(refMonth);
    if (!p) return { day: 31, totalDays: 31, isClosed: true, shortLabel: '' };
    var totalDays = daysInMonth96(p.year, p.monNum);
    var now = new Date();
    var nowY = now.getFullYear(), nowM = now.getMonth() + 1, nowD = now.getDate();
    var isPast = (p.year < nowY) || (p.year === nowY && p.monNum < nowM);
    var monShort = SHORT_MON96[p.monNum] || p.mon3;
    var yr2 = String(p.year).slice(-2);

    if (isPast) {
      return { day: totalDays, totalDays: totalDays, isClosed: true, shortLabel: totalDays + '-' + monShort + '-' + yr2 };
    }

    var ymPrefix = p.year + '-' + pad2_96(p.monNum) + '-';
    var maxDay = 0;
    if (curMObj && curMObj.daily && Array.isArray(curMObj.daily.r)) {
      var dr = curMObj.daily.r;
      for (var i = 0; i < dr.length; i++) {
        var iso = String(dr[i][0] || '');
        if (iso.indexOf(ymPrefix) === 0 && iso.length >= 10) {
          var dd = parseInt(iso.slice(8, 10), 10);
          if (dd >= 1 && dd <= totalDays && dd > maxDay) maxDay = dd;
        }
      }
    }
    var isCurr = (p.year === nowY && p.monNum === nowM);
    var finalDay = maxDay > 0 ? Math.min(maxDay, totalDays) : (isCurr ? Math.min(nowD, totalDays) : totalDays);
    finalDay = Math.max(1, finalDay);
    return {
      day: finalDay,
      totalDays: totalDays,
      isClosed: (finalDay >= totalDays),
      shortLabel: finalDay + '-' + monShort + '-' + yr2
    };
  }

  function indexStoresFull96(pObj) {
    var byUp = {}, byStrip = {}, byComp = {};
    if (!pObj || !Array.isArray(pObj.stores)) return { byUp: byUp, byStrip: byStrip, byComp: byComp };
    for (var i = 0; i < pObj.stores.length; i++) {
      var st = pObj.stores[i];
      if (!st || !st.party) continue;
      var u = normUp96(st.party), s = stripBrand96(st.party), c = comp96(st.party);
      if (!byUp[u]) {
        byUp[u] = { qty: 0, net: 0, mrp: 0, disc: 0, lastUpd: st.lastUpd || '', manager: st.manager || '', subStores: st.subStores || null };
      }
      byUp[u].qty  += Number(st.qty) || 0;
      byUp[u].net  += Number(st.net) || 0;
      byUp[u].mrp  += Number(st.mrp) || 0;
      byUp[u].disc += Number(st.disc) || 0;
      if (s && !byStrip[s]) byStrip[s] = byUp[u];
      if (c && !byComp[c]) byComp[c] = byUp[u];
    }
    return { byUp: byUp, byStrip: byStrip, byComp: byComp };
  }

  function indexStoresDailyTill96(pk, pObj, maxDay) {
    var byUp = {}, byStrip = {}, byComp = {};
    var p = parseMon96(pk);
    if (!p || !pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return { byUp: byUp, byStrip: byStrip, byComp: byComp };
    var ymPrefix = p.year + '-' + pad2_96(p.monNum) + '-';
    var pDict = pObj.daily.p || [];
    var rows = pObj.daily.r;

    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var iso = String(row[0] || '');
      if (iso.indexOf(ymPrefix) !== 0 || iso.length < 10) continue;
      var dd = parseInt(iso.slice(8, 10), 10);
      if (dd < 1 || dd > maxDay) continue;

      var ents = Array.isArray(row[6]) ? row[6] : [];
      for (var j = 0; j < ents.length; j++) {
        var e = ents[j];
        var pName = pDict[e[0]] || '';
        if (!pName) continue;
        var u = normUp96(pName), s = stripBrand96(pName), c = comp96(pName);
        if (!byUp[u]) byUp[u] = { qty: 0, net: 0, mrp: 0, disc: 0 };
        byUp[u].qty  += Number(e[2]) || 0;
        byUp[u].net  += Number(e[3]) || 0;
        byUp[u].mrp  += Number(e[4]) || 0;
        byUp[u].disc += Number(e[5]) || 0;
        if (s && !byStrip[s]) byStrip[s] = byUp[u];
        if (c && !byComp[c]) byComp[c] = byUp[u];
      }
    }
    return { byUp: byUp, byStrip: byStrip, byComp: byComp };
  }

  function lookupPartyRec96(idxObj, partyName) {
    if (!idxObj || !partyName) return { qty: 0, net: 0, mrp: 0, disc: 0 };
    var u = normUp96(partyName);
    if (idxObj.byUp[u]) return idxObj.byUp[u];
    var s = stripBrand96(partyName);
    if (s && idxObj.byStrip[s]) return idxObj.byStrip[s];
    var c = comp96(partyName);
    if (c && idxObj.byComp[c]) return idxObj.byComp[c];
    return { qty: 0, net: 0, mrp: 0, disc: 0 };
  }

  function addIntoPartyMap96(target, pName, rec) {
    if (!pName || !rec) return;
    var u = normUp96(pName), s = stripBrand96(pName), c = comp96(pName);
    if (!target.byUp[u]) target.byUp[u] = { qty: 0, net: 0, mrp: 0, disc: 0 };
    target.byUp[u].qty  += Number(rec.qty) || 0;
    target.byUp[u].net  += Number(rec.net) || 0;
    target.byUp[u].mrp  += Number(rec.mrp) || 0;
    target.byUp[u].disc += Number(rec.disc) || 0;
    if (s && !target.byStrip[s]) target.byStrip[s] = target.byUp[u];
    if (c && !target.byComp[c]) target.byComp[c] = target.byUp[u];
  }

  function buildTypeAnalytics96(typeKey, activePeriod, allFysDesc) {
    var ds = getBrandBucket96(typeKey) || {};
    var refMonth = '', refFy = '';
    if (parseMon96(activePeriod)) {
      refMonth = activePeriod;
      refFy = monToFy96(activePeriod);
    } else if (String(activePeriod).indexOf('FULL_FY::') === 0) {
      refFy = String(activePeriod).slice(9);
      var fms = fyMonths96(refFy);
      for (var i = fms.length - 1; i >= 0; i--) {
        if (ds[fms[i]]) { refMonth = fms[i]; break; }
      }
      if (!refMonth) refMonth = fms[0] || '';
    }

    var lyMonth = refMonth ? shiftMon96(refMonth, -1) : '';
    var lyFy = refFy ? shiftFy96(refFy, -1) : '';

    var curMObj = ds[activePeriod] || (refMonth ? ds[refMonth] : null);
    var lyMObj = lyMonth ? ds[lyMonth] : null;
    var cut = getStrictCutoff96(refMonth, ds[refMonth] || curMObj);

    var curFullIdx = indexStoresFull96(curMObj);
    var lyFullIdx  = indexStoresFull96(String(activePeriod).indexOf('FULL_FY::') === 0 ? ds['FULL_FY::' + lyFy] : lyMObj);
    var lyTillIdx  = cut.isClosed ? lyFullIdx : indexStoresDailyTill96(lyMonth, lyMObj, cut.day);

    var cyYtdIdx = { byUp: {}, byStrip: {}, byComp: {} };
    var lyYtdIdx = { byUp: {}, byStrip: {}, byComp: {} };
    var cMs = fyMonths96(refFy);
    var lMs = fyMonths96(lyFy);
    var refIdx = cMs.indexOf(refMonth);
    if (refIdx < 0) refIdx = cMs.length - 1;

    for (var mi = 0; mi <= refIdx; mi++) {
      var cmObj = ds[cMs[mi]];
      if (cmObj && Array.isArray(cmObj.stores)) {
        for (var si = 0; si < cmObj.stores.length; si++) {
          addIntoPartyMap96(cyYtdIdx, cmObj.stores[si].party, cmObj.stores[si]);
        }
      }
      var lmKey = lMs[mi];
      var lmObj = ds[lmKey];
      if (mi === refIdx && !cut.isClosed) {
        var dIdx = indexStoresDailyTill96(lmKey, lmObj, cut.day);
        Object.keys(dIdx.byUp).forEach(function(pk) { addIntoPartyMap96(lyYtdIdx, pk, dIdx.byUp[pk]); });
      } else if (lmObj && Array.isArray(lmObj.stores)) {
        for (var lsi = 0; lsi < lmObj.stores.length; lsi++) {
          addIntoPartyMap96(lyYtdIdx, lmObj.stores[lsi].party, lmObj.stores[lsi]);
        }
      }
    }

    var fyIndices = {};
    for (var fi = 0; fi < allFysDesc.length; fi++) {
      var fy = allFysDesc[fi];
      var fyObj = ds['FULL_FY::' + fy];
      if (fyObj && Array.isArray(fyObj.stores) && fyObj.stores.length > 0) {
        fyIndices[fy] = indexStoresFull96(fyObj);
      } else {
        var acc = { byUp: {}, byStrip: {}, byComp: {} };
        var ms = fyMonths96(fy);
        for (var m2 = 0; m2 < ms.length; m2++) {
          var mo = ds[ms[m2]];
          if (mo && Array.isArray(mo.stores)) {
            for (var s2 = 0; s2 < mo.stores.length; s2++) addIntoPartyMap96(acc, mo.stores[s2].party, mo.stores[s2]);
          }
        }
        fyIndices[fy] = acc;
      }
    }

    return {
      typeKey: typeKey, refMonth: refMonth, lyMonth: lyMonth, refFy: refFy, lyFy: lyFy, cut: cut,
      curFullIdx: curFullIdx, lyFullIdx: lyFullIdx, lyTillIdx: lyTillIdx,
      cyYtdIdx: cyYtdIdx, lyYtdIdx: lyYtdIdx, fyIndices: fyIndices, periodObj: curMObj
    };
  }

  function getAllBrandFysDesc96(typeKey) {
    var ds = getBrandBucket96(typeKey) || {};
    var fySet = new Set();
    Object.keys(ds).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) {
        var f1 = pk.slice(9).trim();
        if (/^\d{4}-\d{2}$/.test(f1)) fySet.add(f1);
      } else if (parseMon96(pk)) {
        var f2 = monToFy96(pk);
        if (f2) fySet.add(f2);
      }
    });
    return Array.from(fySet).sort().reverse();
  }

  // =========================================================================
  // 1. REPORT TABS -> SINGLE COMPACT DROPDOWN
  // =========================================================================
  function upgradeReportTabsToSingleDropdown96() {
    var tabWrap = document.querySelector('.krito-store-tabs-v1626');
    if (!tabWrap) return;

    var btnStore = tabWrap.querySelector('button[data-krito-tab-v1626="STORE"]');
    var btnDate  = tabWrap.querySelector('button[data-krito-tab-v1626="DATE"]');
    if (!btnStore || !btnDate) return;

    tabWrap.classList.add('k96-has-dd');

    var storeCntEl = btnStore.querySelector('.tab-cnt');
    var dateCntEl  = btnDate.querySelector('.tab-cnt');
    var storeCnt = storeCntEl ? storeCntEl.textContent.trim() : '0';
    var dateCnt  = dateCntEl ? dateCntEl.textContent.trim() : '0';
    var activeVal = btnDate.classList.contains('is-active') ? 'DATE' : 'STORE';

    var ddWrap = tabWrap.querySelector('.k96-report-dd-wrap');
    if (!ddWrap) {
      ddWrap = document.createElement('span');
      ddWrap.className = 'k96-report-dd-wrap';
      ddWrap.innerHTML =
        '<span class="k96-report-dd-lbl">📊 Report:</span>' +
        '<select id="kritoReportModeSelV1696" class="k96-report-dd-sel"></select>';
      tabWrap.appendChild(ddWrap);

      var selInit = ddWrap.querySelector('select');
      selInit.addEventListener('change', function(ev) {
        ev.stopPropagation();
        var v = this.value;
        var targetBtn = tabWrap.querySelector('button[data-krito-tab-v1626="' + v + '"]');
        if (targetBtn) targetBtn.click();
      });
    }

    var sel = ddWrap.querySelector('select');
    if (sel) {
      var optsHtml =
        '<option value="STORE"' + (activeVal === 'STORE' ? ' selected' : '') + '>🏪 Individual Store Data (' + esc96(storeCnt) + ')</option>' +
        '<option value="DATE"' + (activeVal === 'DATE' ? ' selected' : '') + '>📅 Date &amp; Month Wise Report (' + esc96(dateCnt) + ')</option>';
      if (sel.innerHTML !== optsHtml) sel.innerHTML = optsHtml;
      if (sel.value !== activeVal) sel.value = activeVal;
    }

    var dupCnt = document.getElementById('liveStoreCountBadge');
    if (dupCnt) dupCnt.classList.add('k96-hide-dup-cnt');
  }

  // =========================================================================
  // 2 & 3. VALUE-FIRST -> QTY-NEXT COLUMNS + ZERO SUB-ROW OVERFLOW
  // =========================================================================
  var FROZEN_COL_KEY_96 = 'PARTY / STORE NAME';
  var FROZEN_ROW_IDX_96 = -1;
  var USER_UNFROZE_96 = false;
  var HIDDEN_COL_KEYS_96 = {};

  function getHeaderCleanTitle96(th) {
    if (!th) return '';
    var raw = th.getAttribute('data-k96-key') || th.getAttribute('data-orig-title-v1624') || th.getAttribute('data-orig-title-v1626') || th.textContent || '';
    return raw.replace(/❄️|Frozen|Freeze|📌/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
  }

  function isMetricTailCol96(th) {
    if (!th) return false;
    if (th.classList.contains('k96-metric-th')) return true;
    var u = getHeaderCleanTitle96(th).toUpperCase();
    if (u.indexOf('BA ') === 0) return false;
    if (u === 'QTY' || u === 'MRP' || u.indexOf('DIS %') !== -1 || u === 'DISCOUNT %') return true;
    if (u.indexOf('LY ') === 0 || u.indexOf('GROWTH %') !== -1) return true;
    if (u.indexOf('NET VALUE') !== -1 || u.indexOf('STOCK VALUE') !== -1 || u.indexOf('SELL-IN VALUE') !== -1 ||
        u.indexOf('SELL-OUT VALUE') !== -1 || u.indexOf('ORDER VALUE') !== -1 || u.indexOf('COLLECTION VALUE') !== -1 ||
        u.indexOf('TARGET VALUE') !== -1) return true;
    return false;
  }

  function buildMetricColumnSpecs96(analytics, allFysDesc, dtValTitle, showLy, showMrp) {
    var cutLbl = analytics.cut.shortLabel || 'Till Date';
    var lyMthLbl = analytics.lyMonth || 'LY';
    var specs = [];

    // A. ALL VALUE COLUMNS FIRST (RIGHT AFTER GROUP 5)
    specs.push({ key: 'V_CUR', label: dtValTitle || 'Tertiary Net Value', cls: 'k96-th-val k96-th-val-sec', tdCls: 'k96-td-val k96-td-val-sec' });
    if (showLy) {
      specs.push({ key: 'V_LY_TILL',    label: 'LY Val (Till ' + cutLbl + ')', cls: 'k96-th-val', tdCls: 'k96-td-val' });
      specs.push({ key: 'V_LY_TILL_GR', label: 'Till Date Val Gr%', cls: 'k96-th-val', tdCls: 'k96-td-gr' });
      specs.push({ key: 'V_LY_FULL',    label: 'LY Full Val (' + lyMthLbl + ')', cls: 'k96-th-val', tdCls: 'k96-td-val' });
      specs.push({ key: 'V_LY_FULL_GR', label: 'Full Mth Val Gr%', cls: 'k96-th-val', tdCls: 'k96-td-gr' });
      specs.push({ key: 'V_CY_YTD',     label: 'CY Val (01 Apr–' + cutLbl + ')', cls: 'k96-th-val', tdCls: 'k96-td-val' });
      specs.push({ key: 'V_LY_YTD',     label: 'LY Val (01 Apr–' + cutLbl + ')', cls: 'k96-th-val', tdCls: 'k96-td-val' });
      specs.push({ key: 'V_YTD_GR',     label: 'YTD Val Gr%', cls: 'k96-th-val', tdCls: 'k96-td-gr' });
      specs.push({ key: 'V_LY_REM',     label: 'LY Rem Mth Val', cls: 'k96-th-val', tdCls: 'k96-td-val' });
    }
    for (var fi = 0; fi < allFysDesc.length; fi++) {
      specs.push({ key: 'V_FY_' + allFysDesc[fi], fy: allFysDesc[fi], label: 'FY ' + allFysDesc[fi] + ' Val', cls: 'k96-th-val-fy', tdCls: 'k96-td-val-fy' });
    }

    // B. ALL QTY COLUMNS NEXT (EXACT SAME ORDER)
    specs.push({ key: 'Q_CUR', label: 'Qty (This Mth)', cls: 'k96-th-qty k96-th-qty-sec', tdCls: 'k96-td-qty k96-td-qty-sec' });
    if (showLy) {
      specs.push({ key: 'Q_LY_TILL',    label: 'LY Qty (Till ' + cutLbl + ')', cls: 'k96-th-qty', tdCls: 'k96-td-qty' });
      specs.push({ key: 'Q_LY_TILL_GR', label: 'Till Date Qty Gr%', cls: 'k96-th-qty', tdCls: 'k96-td-gr' });
      specs.push({ key: 'Q_LY_FULL',    label: 'LY Full Qty (' + lyMthLbl + ')', cls: 'k96-th-qty', tdCls: 'k96-td-qty' });
      specs.push({ key: 'Q_LY_FULL_GR', label: 'Full Mth Qty Gr%', cls: 'k96-th-qty', tdCls: 'k96-td-gr' });
      specs.push({ key: 'Q_CY_YTD',     label: 'CY Qty (01 Apr–' + cutLbl + ')', cls: 'k96-th-qty', tdCls: 'k96-td-qty' });
      specs.push({ key: 'Q_LY_YTD',     label: 'LY Qty (01 Apr–' + cutLbl + ')', cls: 'k96-th-qty', tdCls: 'k96-td-qty' });
      specs.push({ key: 'Q_YTD_GR',     label: 'YTD Qty Gr%', cls: 'k96-th-qty', tdCls: 'k96-td-gr' });
      specs.push({ key: 'Q_LY_REM',     label: 'LY Rem Mth Qty', cls: 'k96-th-qty', tdCls: 'k96-td-qty' });
    }
    for (var fi2 = 0; fi2 < allFysDesc.length; fi2++) {
      specs.push({ key: 'Q_FY_' + allFysDesc[fi2], fy: allFysDesc[fi2], label: 'FY ' + allFysDesc[fi2] + ' Qty', cls: 'k96-th-qty-fy', tdCls: 'k96-td-qty-fy' });
    }

    // C. MRP & DIS % AT THE END
    if (showMrp) {
      specs.push({ key: 'MRP',     label: 'MRP',   cls: 'num', tdCls: 'num' });
      specs.push({ key: 'DIS_PCT', label: 'Dis %', cls: 'num', tdCls: 'num' });
    }
    return specs;
  }

  function computePartyMetricValues96(analytics, partyName) {
    var cur = lookupPartyRec96(analytics.curFullIdx, partyName);
    var lyT = lookupPartyRec96(analytics.lyTillIdx, partyName);
    var lyF = lookupPartyRec96(analytics.lyFullIdx, partyName);
    var cyY = lookupPartyRec96(analytics.cyYtdIdx, partyName);
    var lyY = lookupPartyRec96(analytics.lyYtdIdx, partyName);
    var lyRemVal = analytics.cut.isClosed ? 0 : Math.max(0, lyF.net - lyT.net);
    var lyRemQty = analytics.cut.isClosed ? 0 : Math.max(0, lyF.qty - lyT.qty);

    var fyMap = {};
    Object.keys(analytics.fyIndices).forEach(function(fy) {
      fyMap[fy] = lookupPartyRec96(analytics.fyIndices[fy], partyName);
    });

    return {
      vCur: cur.net, vLyTill: lyT.net, vLyFull: lyF.net, vCyYtd: cyY.net, vLyYtd: lyY.net, vLyRem: lyRemVal,
      qCur: cur.qty, qLyTill: lyT.qty, qLyFull: lyF.qty, qCyYtd: cyY.qty, qLyYtd: lyY.qty, qLyRem: lyRemQty,
      mrp: cur.mrp, disc: cur.disc, fyMap: fyMap
    };
  }

  function renderMetricCellHtml96(spec, vals, isPrimaryRow) {
    var k = spec.key;
    var muted0 = '<span style="color:#94a3b8;font-weight:600;">0</span>';
    var mutedR0 = '<span style="color:#94a3b8;font-weight:600;">₹0</span>';
    function fv(n, boldBlue) {
      if (!n) return mutedR0;
      return boldBlue ? ('<b style="color:#0284c7;">' + fmtI96(n) + '</b>') : fmtI96(n);
    }
    function fq(n, boldDark) {
      if (!n) return muted0;
      return boldDark ? ('<b>' + fmtQ96(n) + '</b>') : fmtQ96(n);
    }

    if (k === 'V_CUR')        return fv(vals.vCur, isPrimaryRow);
    if (k === 'V_LY_TILL')    return fv(vals.vLyTill, false);
    if (k === 'V_LY_TILL_GR') return growthBadge96(vals.vCur, vals.vLyTill);
    if (k === 'V_LY_FULL')    return fv(vals.vLyFull, false);
    if (k === 'V_LY_FULL_GR') return growthBadge96(vals.vCur, vals.vLyFull);
    if (k === 'V_CY_YTD')     return fv(vals.vCyYtd, false);
    if (k === 'V_LY_YTD')     return fv(vals.vLyYtd, false);
    if (k === 'V_YTD_GR')     return growthBadge96(vals.vCyYtd, vals.vLyYtd);
    if (k === 'V_LY_REM')     return fv(vals.vLyRem, false);
    if (k.indexOf('V_FY_') === 0) return fv((vals.fyMap[spec.fy] || {}).net || 0, false);

    if (k === 'Q_CUR')        return fq(vals.qCur, isPrimaryRow);
    if (k === 'Q_LY_TILL')    return fq(vals.qLyTill, false);
    if (k === 'Q_LY_TILL_GR') return growthBadge96(vals.qCur, vals.qLyTill);
    if (k === 'Q_LY_FULL')    return fq(vals.qLyFull, false);
    if (k === 'Q_LY_FULL_GR') return growthBadge96(vals.qCur, vals.qLyFull);
    if (k === 'Q_CY_YTD')     return fq(vals.qCyYtd, false);
    if (k === 'Q_LY_YTD')     return fq(vals.qLyYtd, false);
    if (k === 'Q_YTD_GR')     return growthBadge96(vals.qCyYtd, vals.qLyYtd);
    if (k === 'Q_LY_REM')     return fq(vals.qLyRem, false);
    if (k.indexOf('Q_FY_') === 0) return fq((vals.fyMap[spec.fy] || {}).qty || 0, false);

    if (k === 'MRP') return fv(vals.mrp, false);
    if (k === 'DIS_PCT') {
      var dp = vals.mrp > 0 ? ((vals.disc / vals.mrp) * 100).toFixed(2) : '0.00';
      return '<span style="color:#dc2626;font-weight:700;">' + dp + '%</span>';
    }
    return '-';
  }

  function extractSubRowType96(tr) {
    var pill = tr ? tr.querySelector('.krito-type-pill-v1631') : null;
    if (!pill) return '';
    var parts = String(pill.className || '').split(/\s+/);
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].indexOf('krito-tp-') === 0) return parts[i].slice(9);
    }
    return '';
  }

  function buildSubRowPrefixCells96(prefixCols, rowType, partyName, analyticsByType) {
    var an = analyticsByType[rowType];
    var pObj = an ? an.periodObj : null;
    var rec = an ? lookupPartyRec96(an.curFullIdx, partyName) : null;
    var typeLabels = {
      TERTIARY: 'TERTIARY', STOCK: 'STOCK', SELL_OUT: 'SELL OUT',
      BRAND_ORDER: 'BRAND ORDER', PAYMENT_COLL: 'PAYMENT COLL', TARGET_SHEET: 'TARGET SHEET'
    };
    var outHtml = [];

    for (var i = 0; i < prefixCols.length; i++) {
      var pc = prefixCols[i];
      var u = pc.titleUp;
      if (u === '#' || u === 'VAL RANK' || u === 'QTY RANK') {
        outHtml.push('<td class="krito-td-rank-v1624" style="color:#cbd5e1;text-align:center;">-</td>');
      } else if (u.indexOf('PARTY / STORE') !== -1) {
        outHtml.push('<td><span class="krito-sub-entity-muted-v1631">↳</span></td>');
      } else if (u === 'BA QTY' || u === 'BA VALUE') {
        outHtml.push('<td class="num krito-ba-td-v1641" style="color:#94a3b8;">-</td>');
      } else if (u === 'TYPE') {
        outHtml.push('<td class="krito-td-type-v1631"><span class="krito-type-pill-v1631 krito-tp-' + esc96(rowType) + '">' + esc96(typeLabels[rowType] || rowType) + '</span></td>');
      } else if (u.indexOf('UNIT / LOCATION') !== -1) {
        if (rec && (rec.qty !== 0 || rec.net !== 0 || (Array.isArray(rec.subStores) && rec.subStores.length > 0))) {
          var uCnt = (Array.isArray(rec.subStores) && rec.subStores.length > 0) ? rec.subStores.length : 1;
          outHtml.push('<td class="krito-td-unit-v1623"><button type="button" class="krito-sub-unit-btn-v1633" data-toggle-sub-unit-v1633="1" data-type="' + esc96(rowType) + '" data-party="' + esc96(partyName) + '">+ ' + uCnt + '</button></td>');
        } else {
          outHtml.push('<td class="krito-td-unit-v1623" style="color:#94a3b8;">-</td>');
        }
      } else if (u === 'DATE WISE') {
        var dCnt = 0;
        if (pObj && pObj.daily && Array.isArray(pObj.daily.r)) {
          var pDict = pObj.daily.p || [];
          var pUp = normUp96(partyName), pCp = comp96(partyName);
          var pIdxSet = new Set();
          for (var di = 0; di < pDict.length; di++) {
            if (normUp96(pDict[di]) === pUp || comp96(pDict[di]) === pCp) pIdxSet.add(di);
          }
          if (pIdxSet.size > 0) {
            for (var dr = 0; dr < pObj.daily.r.length; dr++) {
              var ents = Array.isArray(pObj.daily.r[dr][6]) ? pObj.daily.r[dr][6] : [];
              for (var ej = 0; ej < ents.length; ej++) {
                if (pIdxSet.has(ents[ej][0])) { dCnt++; break; }
              }
            }
          }
        }
        if (dCnt > 0) {
          outHtml.push('<td class="krito-td-dw-v1637" style="text-align:center;"><button type="button" class="krito-dw-btn-v1637" data-open-dw-v1637="1" data-mode="STANDARD" data-scope="PARTY" data-party="' + esc96(partyName) + '" data-type="' + esc96(rowType) + '"><span class="krito-dw-ico-v1637">+</span> ' + dCnt + '</button></td>');
        } else {
          outHtml.push('<td class="krito-td-dw-v1637" style="text-align:center;color:#94a3b8;">-</td>');
        }
      } else if (u.indexOf('LAST REPORT DATE') !== -1) {
        if (rec && rec.lastUpd) {
          outHtml.push('<td class="krito-td-date-v1623"><span class="party-upd-badge-v1617" style="margin-left:0;">🕒 ' + esc96(rec.lastUpd) + '</span></td>');
        } else {
          outHtml.push('<td class="krito-td-date-v1623" style="color:#94a3b8;">-</td>');
        }
      } else if (u === 'MANAGER') {
        outHtml.push('<td>' + (rec && rec.manager ? esc96(rec.manager) : '<span style="color:#94a3b8;">-</span>') + '</td>');
      } else if (pc.isPinnedAttr) {
        var attrSum = 0, attrCnt = 0;
        if (pObj && pObj.attributes) {
          var attrObj = pObj.attributes[pc.cleanTitle];
          if (!attrObj) {
            var ks = Object.keys(pObj.attributes);
            for (var ak = 0; ak < ks.length; ak++) {
              if (normUp96(ks[ak]) === u) { attrObj = pObj.attributes[ks[ak]]; break; }
            }
          }
          if (attrObj && attrObj.byStore) {
            var pUp2 = normUp96(partyName), pCp2 = comp96(partyName);
            var sMap = attrObj.byStore[pUp2] || attrObj.byStore[partyName];
            if (!sMap) {
              var sks = Object.keys(attrObj.byStore);
              for (var sk = 0; sk < sks.length; sk++) {
                if (normUp96(sks[sk]) === pUp2 || comp96(sks[sk]) === pCp2) { sMap = attrObj.byStore[sks[sk]]; break; }
              }
            }
            if (sMap) {
              Object.keys(sMap).forEach(function(vk) {
                var qv = Number(sMap[vk]) || 0;
                if (qv > 0) { attrSum += qv; attrCnt++; }
              });
            }
          }
        }
        if (attrCnt > 0) {
          outHtml.push('<td style="text-align:center;"><button type="button" class="krito-sub-attr-btn-v1633" data-open-sub-attr-v1633="1" data-type="' + esc96(rowType) + '" data-scope="STORE" data-entity="' + esc96(partyName) + '" data-hdr="' + esc96(pc.cleanTitle) + '"><span class="krito-sub-attr-ico-v1633">+</span><span>' + fmtQ96(attrSum) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + attrCnt + ')</span></button></td>');
        } else {
          outHtml.push('<td style="text-align:center;color:#94a3b8;">-</td>');
        }
      } else {
        outHtml.push('<td style="color:#94a3b8;">-</td>');
      }
    }
    return outHtml.join('');
  }

  function rebuildStoreTableColumnsAndSubrows96() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;

    var cal = window._kritoTopCalendarStateV1648 || { active: false };
    if (cal.active && cal.fromIso && cal.toIso) {
      applyBulletproofFreezeOnTable96(table);
      return;
    }

    var activeType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var activeMonth = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
    if (!activeMonth) return;

    var rights = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights) ? ACTIVE_LINK.rights : {};
    var showLy = !!(rights.allowCompareLY && typeof COMPARE_LY_ENABLED !== 'undefined' && COMPARE_LY_ENABLED);
    var showMrp = !!rights.showMrpAndDisc;
    var dtValTitle = (typeof TYPE_META !== 'undefined' && TYPE_META[activeType] && TYPE_META[activeType].valTitle) ? TYPE_META[activeType].valTitle : 'Tertiary Net Value';

    var origThs = Array.from(theadRow.children);
    var firstMetricIdx = -1;
    for (var i = 0; i < origThs.length; i++) {
      if (isMetricTailCol96(origThs[i])) { firstMetricIdx = i; break; }
    }
    if (firstMetricIdx < 0) firstMetricIdx = origThs.length;

    var prefixThs = origThs.slice(0, firstMetricIdx);
    var prefixCount = prefixThs.length;
    var partyColIdx = -1;
    var prefixCols = prefixThs.map(function(th, idx) {
      var clean = getHeaderCleanTitle96(th);
      var u = clean.toUpperCase();
      if (u.indexOf('PARTY / STORE') !== -1) partyColIdx = idx;
      var isPin = (th.textContent || '').indexOf('📌') !== -1 || u.indexOf('MASTER_') === 0 || u.indexOf('GROUP NAME') !== -1;
      th.setAttribute('data-k96-key', clean);
      return { idx: idx, cleanTitle: clean, titleUp: u, isPinnedAttr: isPin };
    });
    if (partyColIdx < 0) return;

    var allFysDesc = getAllBrandFysDesc96(activeType);
    var primaryAn = buildTypeAnalytics96(activeType, activeMonth, allFysDesc);
    var metricSpecs = buildMetricColumnSpecs96(primaryAn, allFysDesc, dtValTitle, showLy, showMrp);

    var analyticsByType = {};
    analyticsByType[activeType] = primaryAn;

    for (var rm = origThs.length - 1; rm >= firstMetricIdx; rm--) origThs[rm].remove();
    for (var ms = 0; ms < metricSpecs.length; ms++) {
      var sp = metricSpecs[ms];
      var th = document.createElement('th');
      th.className = 'k96-metric-th ' + sp.cls;
      th.setAttribute('data-k96-key', sp.key);
      th.setAttribute('data-orig-title-v1624', sp.label);
      th.setAttribute('data-orig-title-v1626', sp.label);
      th.textContent = sp.label;
      theadRow.appendChild(th);
    }

    var finalColCount = prefixCount + metricSpecs.length;
    var bodyRows = Array.from(tbody.children);
    var lastPartyName = '';

    var grandAcc = {
      vCur: 0, vLyTill: 0, vLyFull: 0, vCyYtd: 0, vLyYtd: 0, vLyRem: 0,
      qCur: 0, qLyTill: 0, qLyFull: 0, qCyYtd: 0, qLyYtd: 0, qLyRem: 0,
      mrp: 0, disc: 0, fyMap: {}
    };
    allFysDesc.forEach(function(fy) { grandAcc.fyMap[fy] = { qty: 0, net: 0 }; });

    for (var r = 0; r < bodyRows.length; r++) {
      var tr = bodyRows[r];
      if (!tr || tr.tagName !== 'TR') continue;

      if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633') || tr.classList.contains('krito-gfilt-unit-row-v1637')) {
        var dTd = tr.querySelector('td');
        if (dTd) dTd.setAttribute('colspan', String(finalColCount));
        continue;
      }
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub')) continue;

      var isSub = tr.classList.contains('krito-type-subrow-v1631');
      if (!isSub) {
        var pCell = tr.children[partyColIdx];
        if (!pCell) continue;
        var bEl = pCell.querySelector('b');
        lastPartyName = String(bEl ? bEl.textContent : pCell.textContent || '').replace(/LY ONLY/i, '').trim();

        while (tr.children.length > prefixCount) tr.lastElementChild.remove();
        while (tr.children.length < prefixCount) {
          var padTd = document.createElement('td');
          padTd.innerHTML = '<span style="color:#94a3b8;">-</span>';
          tr.appendChild(padTd);
        }

        var vals = computePartyMetricValues96(primaryAn, lastPartyName);
        var isVisibleRow = (tr.style.display !== 'none' && !tr.classList.contains('krito-gfilt-hidden-v1637'));
        if (isVisibleRow) {
          grandAcc.vCur += vals.vCur; grandAcc.vLyTill += vals.vLyTill; grandAcc.vLyFull += vals.vLyFull;
          grandAcc.vCyYtd += vals.vCyYtd; grandAcc.vLyYtd += vals.vLyYtd; grandAcc.vLyRem += vals.vLyRem;
          grandAcc.qCur += vals.qCur; grandAcc.qLyTill += vals.qLyTill; grandAcc.qLyFull += vals.qLyFull;
          grandAcc.qCyYtd += vals.qCyYtd; grandAcc.qLyYtd += vals.qLyYtd; grandAcc.qLyRem += vals.qLyRem;
          grandAcc.mrp += vals.mrp; grandAcc.disc += vals.disc;
          allFysDesc.forEach(function(fy) {
            var fv = vals.fyMap[fy];
            if (fv) { grandAcc.fyMap[fy].qty += fv.qty; grandAcc.fyMap[fy].net += fv.net; }
          });
        }

        for (var m = 0; m < metricSpecs.length; m++) {
          var td = document.createElement('td');
          td.className = 'k96-metric-td ' + metricSpecs[m].tdCls;
          td.innerHTML = renderMetricCellHtml96(metricSpecs[m], vals, true);
          tr.appendChild(td);
        }
      } else {
        var subType = extractSubRowType96(tr);
        if (!subType) continue;
        if (!analyticsByType[subType]) {
          analyticsByType[subType] = buildTypeAnalytics96(subType, activeMonth, allFysDesc);
        }
        var subVals = computePartyMetricValues96(analyticsByType[subType], lastPartyName);
        var preHtml = buildSubRowPrefixCells96(prefixCols, subType, lastPartyName, analyticsByType);
        var metHtml = metricSpecs.map(function(spItem) {
          return '<td class="k96-metric-td ' + spItem.tdCls + '">' + renderMetricCellHtml96(spItem, subVals, false) + '</td>';
        }).join('');
        tr.innerHTML = preHtml + metHtml;
      }
    }

    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (tfoot && tfoot.children.length > 0) {
      var totTr = tfoot.children[0];
      while (totTr.children.length > prefixCount) totTr.lastElementChild.remove();
      while (totTr.children.length < prefixCount) {
        var pt = document.createElement('td');
        pt.textContent = '-';
        totTr.appendChild(pt);
      }
      for (var tm = 0; tm < metricSpecs.length; tm++) {
        var tTd = document.createElement('td');
        tTd.className = 'k96-metric-td ' + metricSpecs[tm].tdCls;
        tTd.innerHTML = renderMetricCellHtml96(metricSpecs[tm], grandAcc, true);
        totTr.appendChild(tTd);
      }
      while (tfoot.children.length > 1) tfoot.lastElementChild.remove();
    }

    fixManagerTableSubrowParity96();
    applyHiddenColumnsOnStoreTable96(table);
    applyBulletproofFreezeOnTable96(table);
  }

  function fixManagerTableSubrowParity96() {
    var btnBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (!btnBar) return;
    var card = btnBar.parentElement;
    while (card && card.parentElement && !card.querySelector('table')) card = card.parentElement;
    if (!card) return;
    var tbl = card.querySelector('table');
    if (!tbl) return;
    var thRow = tbl.querySelector('thead tr');
    var tb = tbl.querySelector('tbody');
    if (!thRow || !tb) return;
    var colCnt = thRow.children.length;
    var rows = tb.children;
    for (var i = 0; i < rows.length; i++) {
      var tr = rows[i];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634')) continue;
      while (tr.children.length > colCnt) tr.lastElementChild.remove();
      while (tr.children.length < colCnt) {
        var td = document.createElement('td');
        td.style.color = '#94a3b8';
        td.textContent = '-';
        tr.appendChild(td);
      }
    }
  }

  function applyHiddenColumnsOnStoreTable96(table) {
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;
    var ths = Array.from(theadRow.children);
    var hiddenFlags = ths.map(function(th) {
      var k = getHeaderCleanTitle96(th);
      var lbl = (th.getAttribute('data-orig-title-v1624') || k).trim();
      var isH = !!HIDDEN_COL_KEYS_96[k] || !!HIDDEN_COL_KEYS_96[lbl] || th.classList.contains('krito-col-hidden-v1626');
      th.classList.toggle('krito-col-hidden-v1626', isH);
      return isH;
    });
    var visCnt = hiddenFlags.filter(function(x) { return !x; }).length || ths.length;

    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (tfoot) {
      Array.from(tfoot.children).forEach(function(tr) {
        for (var c = 0; c < hiddenFlags.length && c < tr.children.length; c++) {
          tr.children[c].classList.toggle('krito-col-hidden-v1626', hiddenFlags[c]);
        }
      });
    }
    var tbody = table.querySelector('tbody');
    if (tbody) {
      Array.from(tbody.children).forEach(function(tr) {
        if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633')) {
          var d = tr.querySelector('td');
          if (d) d.setAttribute('colspan', String(visCnt));
          return;
        }
        for (var c = 0; c < hiddenFlags.length && c < tr.children.length; c++) {
          tr.children[c].classList.toggle('krito-col-hidden-v1626', hiddenFlags[c]);
        }
      });
    }
  }

  // =========================================================================
  // 4. BULLETPROOF EXCEL FREEZE PANES (ZERO CUT-OFF, ZERO PIXEL DRIFT)
  // =========================================================================
  function mountCleanFreezeButtons96(table) {
    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;
    var ths = Array.from(theadRow.children);

    for (var i = 0; i < ths.length; i++) {
      var th = ths[i];
      var clean = getHeaderCleanTitle96(th);
      var cleanUp = clean.toUpperCase();
      var isParty = (cleanUp.indexOf('PARTY / STORE') !== -1);

      var oldBtns = th.querySelectorAll('.krito-freeze-th-btn-v1624');
      for (var ob = 0; ob < oldBtns.length; ob++) oldBtns[ob].remove();

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'krito-freeze-th-btn-v1624' + (isParty ? ' is-primary' : '');
      btn.setAttribute('data-k96-freeze-key', cleanUp);
      var isActive = (!USER_UNFROZE_96 && FROZEN_COL_KEY_96 && cleanUp === FROZEN_COL_KEY_96);
      btn.classList.toggle('is-frozen', isActive);
      btn.textContent = isParty ? (isActive ? '❄️ Frozen' : '❄️ Freeze') : (isActive ? '❄️ Frozen' : '❄️');
      btn.title = isActive ? ('Unfreeze ' + clean) : ('Freeze Panes up to ' + clean);
      th.appendChild(btn);
    }
  }

  function applyBulletproofFreezeOnTable96(table) {
    if (!table || table.tagName !== 'TABLE') return;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    mountCleanFreezeButtons96(table);
    table.classList.add('k96-frz-tbl');

    var ths = Array.from(theadRow.children);
    var colCount = ths.length;
    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    var allBodyRows = Array.from(tbody.children);

    var frozenIdx = -1;
    if (!USER_UNFROZE_96 && FROZEN_COL_KEY_96) {
      for (var i = 0; i < colCount; i++) {
        if (getHeaderCleanTitle96(ths[i]).toUpperCase() === FROZEN_COL_KEY_96) {
          frozenIdx = i;
          break;
        }
      }
    }

    var clearCls = ['krito-frozen-col-cell-v1624', 'krito-frozen-col-edge-v1624', 'krito-xfrz-hdr-v1640', 'krito-xfrz-body-v1640', 'krito-xfrz-tot-v1640', 'krito-xfrz-edge-v1640', 'krito-top-tot-frozen-v1639', 'krito-top-tot-frozen-edge-v1639', 'k96-frz-col', 'k96-frz-edge'];

    for (var c = 0; c < colCount; c++) {
      ths[c].classList.remove.apply(ths[c].classList, clearCls);
      ths[c].style.removeProperty('left');
      ths[c].style.removeProperty('z-index');
    }
    if (tfoot) {
      Array.from(tfoot.children).forEach(function(tr) {
        for (var tc = 0; tc < tr.children.length; tc++) {
          tr.children[tc].classList.remove.apply(tr.children[tc].classList, clearCls);
          tr.children[tc].style.removeProperty('left');
          tr.children[tc].style.removeProperty('z-index');
        }
      });
    }
    for (var r = 0; r < allBodyRows.length; r++) {
      var tr = allBodyRows[r];
      tr.classList.remove('krito-frozen-row-v1624', 'krito-frozen-row-edge-v1624', 'k96-frz-row', 'k96-frz-row-edge');
      for (var j = 0; j < tr.children.length; j++) {
        tr.children[j].classList.remove.apply(tr.children[j].classList, clearCls);
        tr.children[j].style.removeProperty('left');
        tr.children[j].style.removeProperty('top');
        tr.children[j].style.removeProperty('z-index');
      }
    }

    var leftOffsets = new Array(colCount).fill(-1);
    var lastVisFrozen = -1;
    if (frozenIdx >= 0) {
      var cumLeft = 0;
      for (var fc = 0; fc <= frozenIdx; fc++) {
        var thC = ths[fc];
        if (thC.classList.contains('krito-col-hidden-v1626') || thC.style.display === 'none') continue;
        leftOffsets[fc] = cumLeft;
        lastVisFrozen = fc;
        var rectW = thC.getBoundingClientRect().width;
        cumLeft += (rectW > 0 ? rectW : (thC.offsetWidth || 0));
      }
    }

    var cumTop = 0;
    if (tfoot) {
      var tRows = Array.from(tfoot.children);
      for (var ti = 0; ti < tRows.length; ti++) {
        var tTr = tRows[ti];
        var tH = tTr.getBoundingClientRect().height || tTr.offsetHeight || 33;
        for (var tc2 = 0; tc2 < colCount && tc2 < tTr.children.length; tc2++) {
          var tCell = tTr.children[tc2];
          tCell.style.setProperty('top', cumTop + 'px', 'important');
          if (leftOffsets[tc2] >= 0) {
            tCell.classList.add('k96-frz-col');
            if (tc2 === lastVisFrozen) tCell.classList.add('k96-frz-edge');
            tCell.style.setProperty('left', leftOffsets[tc2].toFixed(2) + 'px', 'important');
          }
        }
        cumTop += tH;
      }
      table.style.setProperty('--krito-top-tot-h-v1639', cumTop.toFixed(1) + 'px');
    }

    for (var hc = 0; hc < colCount; hc++) {
      ths[hc].style.setProperty('top', cumTop.toFixed(1) + 'px', 'important');
      if (leftOffsets[hc] >= 0) {
        ths[hc].classList.add('k96-frz-col');
        if (hc === lastVisFrozen) ths[hc].classList.add('k96-frz-edge');
        ths[hc].style.setProperty('left', leftOffsets[hc].toFixed(2) + 'px', 'important');
      }
    }

    var theadH = (theadRow.getBoundingClientRect().height || theadRow.offsetHeight || 34);
    var bodyTopStart = cumTop + theadH;
    var dataRows = allBodyRows.filter(function(tr) {
      return tr.tagName === 'TR' && !tr.classList.contains('expand-drawer-row') && !tr.classList.contains('krito-inline-attr-drawer-v1634') && !tr.classList.contains('krito-sub-unit-drawer-v1633') && !tr.classList.contains('total-row');
    });

    for (var br = 0; br < dataRows.length; br++) {
      var bTr = dataRows[br];
      if (frozenIdx >= 0) {
        for (var bc = 0; bc <= frozenIdx && bc < bTr.children.length; bc++) {
          if (leftOffsets[bc] < 0) continue;
          var bCell = bTr.children[bc];
          bCell.classList.add('k96-frz-col');
          if (bc === lastVisFrozen) bCell.classList.add('k96-frz-edge');
          bCell.style.setProperty('left', leftOffsets[bc].toFixed(2) + 'px', 'important');
        }
      }
    }

    if (FROZEN_ROW_IDX_96 >= 0) {
      var effRow = Math.min(FROZEN_ROW_IDX_96, dataRows.length - 1);
      var rTop = bodyTopStart;
      for (var fr = 0; fr <= effRow; fr++) {
        var fTr = dataRows[fr];
        if (fTr.style.display === 'none') continue;
        fTr.classList.add('k96-frz-row');
        if (fr === effRow) fTr.classList.add('k96-frz-row-edge');
        for (var fc2 = 0; fc2 < fTr.children.length; fc2++) {
          fTr.children[fc2].style.setProperty('top', rTop.toFixed(1) + 'px', 'important');
        }
        rTop += (fTr.getBoundingClientRect().height || fTr.offsetHeight || 32);
      }
    }

    var badge = document.getElementById('kritoFreezeStatusBadgeV1624');
    if (frozenIdx < 0 && FROZEN_ROW_IDX_96 < 0) {
      if (badge) badge.remove();
    } else {
      var parts = [];
      if (frozenIdx >= 0) parts.push('Col: ' + (ths[frozenIdx].getAttribute('data-orig-title-v1624') || getHeaderCleanTitle96(ths[frozenIdx])));
      if (FROZEN_ROW_IDX_96 >= 0) parts.push('Rows: 1–' + (FROZEN_ROW_IDX_96 + 1));
      if (!badge) {
        var hideWrap = document.getElementById('kritoHideColWrapV1626');
        badge = document.createElement('span');
        badge.id = 'kritoFreezeStatusBadgeV1624';
        badge.className = 'krito-freeze-status-v1624';
        if (hideWrap && hideWrap.parentElement) hideWrap.insertAdjacentElement('afterend', badge);
      }
      if (badge) {
        badge.innerHTML = '<span>❄️ ' + esc96(parts.join(' | ')) + '</span><button type="button" id="kritoUnfreezeAllBtnV1696">✖ Unfreeze</button>';
      }
    }
  }

  var rafId96 = 0;
  function scheduleRun96() {
    if (rafId96) cancelAnimationFrame(rafId96);
    rafId96 = requestAnimationFrame(function() {
      rafId96 = 0;
      try { upgradeReportTabsToSingleDropdown96(); } catch (e) {}
      try { rebuildStoreTableColumnsAndSubrows96(); } catch (e) {}
    });
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var frzBtn = t.closest('[data-k96-freeze-key]');
    if (frzBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      var k = frzBtn.getAttribute('data-k96-freeze-key') || '';
      if (!USER_UNFROZE_96 && FROZEN_COL_KEY_96 === k) {
        USER_UNFROZE_96 = true;
        FROZEN_COL_KEY_96 = '';
      } else {
        USER_UNFROZE_96 = false;
        FROZEN_COL_KEY_96 = k;
      }
      var tb = document.getElementById('liveStoreTbody');
      if (tb) applyBulletproofFreezeOnTable96(tb.closest('table'));
      return;
    }

    if (t.id === 'kritoUnfreezeAllBtnV1696' || t.id === 'kritoUnfreezeAllBtnV1624') {
      ev.preventDefault();
      ev.stopPropagation();
      USER_UNFROZE_96 = true;
      FROZEN_COL_KEY_96 = '';
      FROZEN_ROW_IDX_96 = -1;
      var tb2 = document.getElementById('liveStoreTbody');
      if (tb2) applyBulletproofFreezeOnTable96(tb2.closest('table'));
      return;
    }

    var rFrzBtn = t.closest('.krito-freeze-row-btn-v1624');
    if (rFrzBtn && rFrzBtn.closest('#liveStoreTbody')) {
      ev.preventDefault();
      ev.stopPropagation();
      var ri = parseInt(rFrzBtn.getAttribute('data-freeze-row-v1624') || '-1', 10);
      FROZEN_ROW_IDX_96 = (FROZEN_ROW_IDX_96 === ri) ? -1 : ri;
      var tb3 = document.getElementById('liveStoreTbody');
      if (tb3) applyBulletproofFreezeOnTable96(tb3.closest('table'));
      return;
    }

    if (t.closest('#kritoMultiTypeBtnBarV1631') || t.closest('#kritoStoreExpandFsBtnV1624') || t.closest('#kritoShowAllColsBtnV1626') || t.closest('.krito-store-tab-btn-v1626')) {
      if (t.closest('#kritoShowAllColsBtnV1626')) HIDDEN_COL_KEYS_96 = {};
      setTimeout(scheduleRun96, 80);
      setTimeout(scheduleRun96, 220);
      setTimeout(scheduleRun96, 420);
    }
  }, true);

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    var hKey = el.getAttribute('data-hide-col-key-v1626');
    if (hKey) {
      var tb = document.getElementById('liveStoreTbody');
      var tbl = tb ? tb.closest('table') : null;
      if (tbl) {
        var cleanK = hKey.replace(/❄️|Frozen|Freeze|📌/g, '').replace(/\s+/g, ' ').trim();
        if (el.checked) delete HIDDEN_COL_KEYS_96[cleanK];
        else HIDDEN_COL_KEYS_96[cleanK] = true;
        setTimeout(function() {
          applyHiddenColumnsOnStoreTable96(tbl);
          applyBulletproofFreezeOnTable96(tbl);
        }, 40);
      }
      return;
    }
    setTimeout(scheduleRun96, 180);
  }, true);

  document.addEventListener('input', function(ev) {
    if (ev.target && (ev.target.id === 'liveStoreSearch' || (ev.target.placeholder || '').toUpperCase().indexOf('SEARCH PARTY') !== -1)) {
      setTimeout(scheduleRun96, 180);
    }
  }, true);

  window.addEventListener('resize', function() {
    var tb = document.getElementById('liveStoreTbody');
    if (tb) applyBulletproofFreezeOnTable96(tb.closest('table'));
  });

  if (typeof window.syncExcelFreezeAllTablesV1640 === 'function' && !window.syncExcelFreezeAllTablesV1640._v1696) {
    var origFrz40 = window.syncExcelFreezeAllTablesV1640;
    window.syncExcelFreezeAllTablesV1640 = function() {
      var res = origFrz40.apply(this, arguments);
      var tb = document.getElementById('liveStoreTbody');
      if (tb) applyBulletproofFreezeOnTable96(tb.closest('table'));
      return res;
    };
    window.syncExcelFreezeAllTablesV1640._v1696 = true;
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1696) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(scheduleRun96, 110);
        setTimeout(scheduleRun96, 300);
        setTimeout(scheduleRun96, 560);
        return res;
      };
      window[fn]._v1696 = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    setTimeout(scheduleRun96, 160);
    setTimeout(scheduleRun96, 520);
  }

})();

/* ===== BLOCK S064_installYesterdayCutoffTotalFixAndUnitColsV1697A ===== */
(function installYesterdayCutoffTotalFixAndUnitColsV1697A() {

  if (window._kritoV1697ACutoffTotalAndUnitInstalled) return;
  window._kritoV1697ACutoffTotalAndUnitInstalled = true;

  var sp97 = new URLSearchParams(window.location.search || '');
  if (sp97.get('ba') === '1' || sp97.has('ba_unit') || sp97.has('unit_name')) return;

  var MON_NUM97 = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON97 = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var css97A = [
    '.k97-th-val{background:#eff6ff !important;color:#1e3a8a !important;border-left:1px solid #bfdbfe !important;text-align:right !important;}',
    '.k97-th-val-sec{border-left:2.5px solid #2563eb !important;}',
    '.k97-th-val-fy{background:#e0f2fe !important;color:#0369a1 !important;border-left:1px solid #7dd3fc !important;text-align:right !important;}',
    '.k97-th-qty{background:#ecfdf5 !important;color:#065f46 !important;border-left:1px solid #a7f3d0 !important;text-align:right !important;}',
    '.k97-th-qty-sec{border-left:2.5px solid #059669 !important;}',
    '.k97-th-qty-fy{background:#dcfce7 !important;color:#166534 !important;border-left:1px solid #86efac !important;text-align:right !important;}',
    '.k97-td-val{text-align:right !important;background:#f8fbff;border-left:1px solid #e2e8f0;font-weight:700;color:#0f172a;}',
    '.k97-td-val-sec{border-left:2.5px solid #93c5fd !important;}',
    '.k97-td-val-fy{text-align:right !important;background:#f0f9ff;border-left:1px solid #dbeafe;font-weight:700;color:#0369a1;}',
    '.k97-td-qty{text-align:right !important;background:#f7fefb;border-left:1px solid #e2e8f0;font-weight:700;color:#0f172a;}',
    '.k97-td-qty-sec{border-left:2.5px solid #6ee7b7 !important;}',
    '.k97-td-qty-fy{text-align:right !important;background:#f0fdf4;border-left:1px solid #dcfce7;font-weight:700;color:#166534;}',
    '.k97-td-gr{text-align:right !important;border-left:1px solid #e2e8f0;white-space:nowrap;}',
    '#subStoreModalRoot .table-scroll table, #kritoUnitFsModalRootV1634 .table-scroll table{width:max-content !important;min-width:100% !important;border-collapse:separate !important;border-spacing:0 !important;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV1697ACss';
  stEl.textContent = css97A;
  document.head.appendChild(stEl);

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s)
      .replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function daysInMonth(yr, mon1) { return new Date(yr, mon1, 0).getDate(); }

  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m || !MON_NUM97[m[1]]) return null;
    return { mon3: m[1], monNum: MON_NUM97[m[1]], year: parseInt(m[2], 10) };
  }
  function monToFy(pk) {
    var p = parseMon(pk);
    if (!p) return '';
    var sy = (p.monNum <= 3) ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftMon(pk, dy) {
    var p = parseMon(pk);
    return p ? (p.mon3 + '-' + (p.year + dy)) : '';
  }
  function shiftFy(fy, dy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return '';
    var sy = parseInt(m[1], 10) + dy;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fyMonths(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return [];
    var sy = parseInt(m[1], 10);
    return [
      'APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy,
      'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy,
      'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)
    ];
  }
  function growthBadge(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }

  // STRICT CUTOFF: Always Yesterday (Current Date - 1 Day) for current running month!
  function getYesterdayCutoff97(refMonth) {
    var p = parseMon(refMonth);
    if (!p) return { day: 31, totalDays: 31, isClosed: true, shortLabel: '' };
    var totalDays = daysInMonth(p.year, p.monNum);
    var now = new Date();
    var nowY = now.getFullYear(), nowM = now.getMonth() + 1, nowD = now.getDate();
    var monShort = SHORT_MON97[p.monNum] || p.mon3;
    var yr2 = String(p.year).slice(-2);

    var isPast = (p.year < nowY) || (p.year === nowY && p.monNum < nowM);
    if (isPast) {
      return { day: totalDays, totalDays: totalDays, isClosed: true, shortLabel: totalDays + '-' + monShort + '-' + yr2 };
    }
    var isCurrent = (p.year === nowY && p.monNum === nowM);
    var day = isCurrent ? Math.max(1, Math.min(nowD - 1, totalDays)) : 1;
    return {
      day: day,
      totalDays: totalDays,
      isClosed: false,
      shortLabel: day + '-' + monShort + '-' + yr2
    };
  }

  function getBrandBucket97(typeKeyOpt) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = typeKeyOpt || (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE ? ACTIVE_DATA_TYPE : 'TERTIARY');
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) {
      return LIVE_PAYLOAD.datasets[tk][br];
    }
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) {
      return LIVE_PAYLOAD.brands[br];
    }
    return null;
  }

  function getAllBrandFysDesc97(typeKey) {
    var ds = getBrandBucket97(typeKey) || {};
    var fySet = new Set();
    Object.keys(ds).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) {
        var f1 = pk.slice(9).trim();
        if (/^\d{4}-\d{2}$/.test(f1)) fySet.add(f1);
      } else if (parseMon(pk)) {
        var f2 = monToFy(pk);
        if (f2) fySet.add(f2);
      }
    });
    return Array.from(fySet).sort().reverse();
  }

  function getCleanTitle97(th) {
    if (!th) return '';
    var raw = th.getAttribute('data-k97-key') || th.getAttribute('data-k96-key') || th.getAttribute('data-orig-title-v1624') || th.getAttribute('data-orig-title-v1626') || th.textContent || '';
    return raw.replace(/❄️|Frozen|Freeze|📌/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
  }

  function isMetricTailCol97(th) {
    if (!th) return false;
    if (th.classList.contains('k96-metric-th') || th.classList.contains('k97-metric-th')) return true;
    var u = getCleanTitle97(th).toUpperCase();
    if (u.indexOf('BA ') === 0 || u === 'CATEGORY SALE') return false;
    if (u === 'QTY' || u === 'MRP' || u.indexOf('DIS %') !== -1 || u === 'DISCOUNT %') return true;
    if (u.indexOf('LY ') === 0 || u.indexOf('CY ') === 0 || u.indexOf('FY ') === 0 || u.indexOf('GROWTH %') !== -1 || u.indexOf(' GR%') !== -1) return true;
    if (u.indexOf('NET VALUE') !== -1 || u.indexOf('STOCK VALUE') !== -1 || u.indexOf('SELL-IN VALUE') !== -1 ||
        u.indexOf('SELL-OUT VALUE') !== -1 || u.indexOf('ORDER VALUE') !== -1 || u.indexOf('COLLECTION VALUE') !== -1 ||
        u.indexOf('TARGET VALUE') !== -1) return true;
    return false;
  }

  function buildMetricSpecs97(cutLabel, lyMonth, allFysDesc, dtValTitle, showLy, showMrp) {
    var specs = [];
    // A. VALUE SECTION FIRST
    specs.push({ key: 'V_CUR', label: dtValTitle || 'Tertiary Net Value', cls: 'k97-th-val k97-th-val-sec num', tdCls: 'k97-td-val k97-td-val-sec' });
    if (showLy) {
      specs.push({ key: 'V_LY_TILL',    label: 'LY Val (Till ' + cutLabel + ')', cls: 'k97-th-val num', tdCls: 'k97-td-val' });
      specs.push({ key: 'V_LY_TILL_GR', label: 'Till Date Val Gr%', cls: 'k97-th-val num', tdCls: 'k97-td-gr' });
      specs.push({ key: 'V_LY_FULL',    label: 'LY Full Val (' + (lyMonth || 'LY') + ')', cls: 'k97-th-val num', tdCls: 'k97-td-val' });
      specs.push({ key: 'V_LY_FULL_GR', label: 'Full Mth Val Gr%', cls: 'k97-th-val num', tdCls: 'k97-td-gr' });
      specs.push({ key: 'V_CY_YTD',     label: 'CY Val (01 Apr–' + cutLabel + ')', cls: 'k97-th-val num', tdCls: 'k97-td-val' });
      specs.push({ key: 'V_LY_YTD',     label: 'LY Val (01 Apr–' + cutLabel + ')', cls: 'k97-th-val num', tdCls: 'k97-td-val' });
      specs.push({ key: 'V_YTD_GR',     label: 'YTD Val Gr%', cls: 'k97-th-val num', tdCls: 'k97-td-gr' });
      specs.push({ key: 'V_LY_REM',     label: 'LY Rem Mth Val', cls: 'k97-th-val num', tdCls: 'k97-td-val' });
    }
    for (var fi = 0; fi < allFysDesc.length; fi++) {
      specs.push({ key: 'V_FY_' + allFysDesc[fi], fy: allFysDesc[fi], label: 'FY ' + allFysDesc[fi] + ' Val', cls: 'k97-th-val-fy num', tdCls: 'k97-td-val-fy' });
    }

    // B. QTY SECTION NEXT (EXACT SAME ORDER)
    specs.push({ key: 'Q_CUR', label: 'Qty (This Mth)', cls: 'k97-th-qty k97-th-qty-sec num', tdCls: 'k97-td-qty k97-td-qty-sec' });
    if (showLy) {
      specs.push({ key: 'Q_LY_TILL',    label: 'LY Qty (Till ' + cutLabel + ')', cls: 'k97-th-qty num', tdCls: 'k97-td-qty' });
      specs.push({ key: 'Q_LY_TILL_GR', label: 'Till Date Qty Gr%', cls: 'k97-th-qty num', tdCls: 'k97-td-gr' });
      specs.push({ key: 'Q_LY_FULL',    label: 'LY Full Qty (' + (lyMonth || 'LY') + ')', cls: 'k97-th-qty num', tdCls: 'k97-td-qty' });
      specs.push({ key: 'Q_LY_FULL_GR', label: 'Full Mth Qty Gr%', cls: 'k97-th-qty num', tdCls: 'k97-td-gr' });
      specs.push({ key: 'Q_CY_YTD',     label: 'CY Qty (01 Apr–' + cutLabel + ')', cls: 'k97-th-qty num', tdCls: 'k97-td-qty' });
      specs.push({ key: 'Q_LY_YTD',     label: 'LY Qty (01 Apr–' + cutLabel + ')', cls: 'k97-th-qty num', tdCls: 'k97-td-qty' });
      specs.push({ key: 'Q_YTD_GR',     label: 'YTD Qty Gr%', cls: 'k97-th-qty num', tdCls: 'k97-td-gr' });
      specs.push({ key: 'Q_LY_REM',     label: 'LY Rem Mth Qty', cls: 'k97-th-qty num', tdCls: 'k97-td-qty' });
    }
    for (var fi2 = 0; fi2 < allFysDesc.length; fi2++) {
      specs.push({ key: 'Q_FY_' + allFysDesc[fi2], fy: allFysDesc[fi2], label: 'FY ' + allFysDesc[fi2] + ' Qty', cls: 'k97-th-qty-fy num', tdCls: 'k97-td-qty-fy' });
    }

    if (showMrp) {
      specs.push({ key: 'MRP',     label: 'MRP',   cls: 'num', tdCls: 'num' });
      specs.push({ key: 'DIS_PCT', label: 'Dis %', cls: 'num', tdCls: 'num' });
    }
    return specs;
  }

  function renderMetricCellHtml97(spec, vals, boldPrimary) {
    var k = spec.key;
    var zQ = '<span style="color:#94a3b8;font-weight:600;">0</span>';
    var zV = '<span style="color:#94a3b8;font-weight:600;">₹0</span>';
    function fv(n, b) { return !n ? zV : (b ? ('<b style="color:#0284c7;">' + fmtI(n) + '</b>') : fmtI(n)); }
    function fq(n, b) { return !n ? zQ : (b ? ('<b>' + fmtQ(n) + '</b>') : fmtQ(n)); }

    if (k === 'V_CUR')        return fv(vals.vCur, boldPrimary);
    if (k === 'V_LY_TILL')    return fv(vals.vLyTill, false);
    if (k === 'V_LY_TILL_GR') return growthBadge(vals.vCur, vals.vLyTill);
    if (k === 'V_LY_FULL')    return fv(vals.vLyFull, false);
    if (k === 'V_LY_FULL_GR') return growthBadge(vals.vCur, vals.vLyFull);
    if (k === 'V_CY_YTD')     return fv(vals.vCyYtd, false);
    if (k === 'V_LY_YTD')     return fv(vals.vLyYtd, false);
    if (k === 'V_YTD_GR')     return growthBadge(vals.vCyYtd, vals.vLyYtd);
    if (k === 'V_LY_REM')     return fv(vals.vLyRem, false);
    if (k.indexOf('V_FY_') === 0) return fv((vals.fyMap[spec.fy] || {}).net || 0, false);

    if (k === 'Q_CUR')        return fq(vals.qCur, boldPrimary);
    if (k === 'Q_LY_TILL')    return fq(vals.qLyTill, false);
    if (k === 'Q_LY_TILL_GR') return growthBadge(vals.qCur, vals.qLyTill);
    if (k === 'Q_LY_FULL')    return fq(vals.qLyFull, false);
    if (k === 'Q_LY_FULL_GR') return growthBadge(vals.qCur, vals.qLyFull);
    if (k === 'Q_CY_YTD')     return fq(vals.qCyYtd, false);
    if (k === 'Q_LY_YTD')     return fq(vals.qLyYtd, false);
    if (k === 'Q_YTD_GR')     return growthBadge(vals.qCyYtd, vals.qLyYtd);
    if (k === 'Q_LY_REM')     return fq(vals.qLyRem, false);
    if (k.indexOf('Q_FY_') === 0) return fq((vals.fyMap[spec.fy] || {}).qty || 0, false);

    if (k === 'MRP') return fv(vals.mrp, false);
    if (k === 'DIS_PCT') {
      var dp = vals.mrp > 0 ? ((vals.disc / vals.mrp) * 100).toFixed(2) : '0.00';
      return '<span style="color:#dc2626;font-weight:700;">' + dp + '%</span>';
    }
    return '-';
  }

  // --- PARTY ANALYTICS ---
  function idxPartyFull97(pObj) {
    var byUp = {}, bySt = {}, byCp = {};
    if (!pObj || !Array.isArray(pObj.stores)) return { byUp: byUp, bySt: bySt, byCp: byCp };
    for (var i = 0; i < pObj.stores.length; i++) {
      var s = pObj.stores[i];
      if (!s || !s.party) continue;
      var u = normUp(s.party), st = stripBrand(s.party), cp = comp(s.party);
      if (!byUp[u]) byUp[u] = { qty: 0, net: 0, mrp: 0, disc: 0 };
      byUp[u].qty += Number(s.qty) || 0; byUp[u].net += Number(s.net) || 0;
      byUp[u].mrp += Number(s.mrp) || 0; byUp[u].disc += Number(s.disc) || 0;
      if (st && !bySt[st]) bySt[st] = byUp[u];
      if (cp && !byCp[cp]) byCp[cp] = byUp[u];
    }
    return { byUp: byUp, bySt: bySt, byCp: byCp };
  }

  function idxPartyDailyTill97(pk, pObj, maxDay) {
    var byUp = {}, bySt = {}, byCp = {};
    var p = parseMon(pk);
    if (!p || !pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return { byUp: byUp, bySt: bySt, byCp: byCp };
    var ym = p.year + '-' + pad2(p.monNum) + '-';
    var pDict = pObj.daily.p || [];
    for (var i = 0; i < pObj.daily.r.length; i++) {
      var r = pObj.daily.r[i];
      var iso = String(r[0] || '');
      if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
      var dd = parseInt(iso.slice(8, 10), 10);
      if (dd < 1 || dd > maxDay) continue;
      var ents = Array.isArray(r[6]) ? r[6] : [];
      for (var j = 0; j < ents.length; j++) {
        var e = ents[j], pn = pDict[e[0]] || '';
        if (!pn) continue;
        var u = normUp(pn), st = stripBrand(pn), cp = comp(pn);
        if (!byUp[u]) byUp[u] = { qty: 0, net: 0, mrp: 0, disc: 0 };
        byUp[u].qty += Number(e[2]) || 0; byUp[u].net += Number(e[3]) || 0;
        byUp[u].mrp += Number(e[4]) || 0; byUp[u].disc += Number(e[5]) || 0;
        if (st && !bySt[st]) bySt[st] = byUp[u];
        if (cp && !byCp[cp]) byCp[cp] = byUp[u];
      }
    }
    return { byUp: byUp, bySt: bySt, byCp: byCp };
  }

  function addMap97(t, name, rec) {
    if (!name || !rec) return;
    var u = normUp(name), st = stripBrand(name), cp = comp(name);
    if (!t.byUp[u]) t.byUp[u] = { qty: 0, net: 0, mrp: 0, disc: 0 };
    t.byUp[u].qty += Number(rec.qty) || 0; t.byUp[u].net += Number(rec.net) || 0;
    t.byUp[u].mrp += Number(rec.mrp) || 0; t.byUp[u].disc += Number(rec.disc) || 0;
    if (st && !t.bySt[st]) t.bySt[st] = t.byUp[u];
    if (cp && !t.byCp[cp]) t.byCp[cp] = t.byUp[u];
  }

  function lookupMap97(idx, name) {
    if (!idx || !name) return { qty: 0, net: 0, mrp: 0, disc: 0 };
    var u = normUp(name);
    if (idx.byUp[u]) return idx.byUp[u];
    var st = stripBrand(name);
    if (st && idx.bySt[st]) return idx.bySt[st];
    var cp = comp(name);
    if (cp && idx.byCp[cp]) return idx.byCp[cp];
    return { qty: 0, net: 0, mrp: 0, disc: 0 };
  }

  function buildPartyAnalytics97(typeKey, activePeriod, allFysDesc) {
    var ds = getBrandBucket97(typeKey) || {};
    var refMonth = '', refFy = '';
    if (parseMon(activePeriod)) { refMonth = activePeriod; refFy = monToFy(activePeriod); }
    else if (String(activePeriod).indexOf('FULL_FY::') === 0) {
      refFy = String(activePeriod).slice(9);
      var fms = fyMonths(refFy);
      for (var i = fms.length - 1; i >= 0; i--) { if (ds[fms[i]]) { refMonth = fms[i]; break; } }
      if (!refMonth) refMonth = fms[0] || '';
    }
    var lyMonth = refMonth ? shiftMon(refMonth, -1) : '';
    var lyFy = refFy ? shiftFy(refFy, -1) : '';
    var cut = getYesterdayCutoff97(refMonth);

    var curFull = idxPartyFull97(ds[activePeriod] || ds[refMonth]);
    var lyFull  = idxPartyFull97(String(activePeriod).indexOf('FULL_FY::') === 0 ? ds['FULL_FY::' + lyFy] : ds[lyMonth]);
    var lyTill  = cut.isClosed ? lyFull : idxPartyDailyTill97(lyMonth, ds[lyMonth], cut.day);

    var cyYtd = { byUp: {}, bySt: {}, byCp: {} };
    var lyYtd = { byUp: {}, bySt: {}, byCp: {} };
    var cMs = fyMonths(refFy), lMs = fyMonths(lyFy);
    var rIdx = cMs.indexOf(refMonth); if (rIdx < 0) rIdx = cMs.length - 1;

    for (var mi = 0; mi <= rIdx; mi++) {
      var cm = ds[cMs[mi]];
      if (cm && Array.isArray(cm.stores)) {
        for (var si = 0; si < cm.stores.length; si++) addMap97(cyYtd, cm.stores[si].party, cm.stores[si]);
      }
      var lmKey = lMs[mi], lm = ds[lmKey];
      if (mi === rIdx && !cut.isClosed) {
        var dt = idxPartyDailyTill97(lmKey, lm, cut.day);
        Object.keys(dt.byUp).forEach(function(k) { addMap97(lyYtd, k, dt.byUp[k]); });
      } else if (lm && Array.isArray(lm.stores)) {
        for (var ls = 0; ls < lm.stores.length; ls++) addMap97(lyYtd, lm.stores[ls].party, lm.stores[ls]);
      }
    }

    var fyIdx = {};
    for (var fi = 0; fi < allFysDesc.length; fi++) {
      var fy = allFysDesc[fi];
      var fo = ds['FULL_FY::' + fy];
      if (fo && Array.isArray(fo.stores) && fo.stores.length > 0) {
        fyIdx[fy] = idxPartyFull97(fo);
      } else {
        var acc = { byUp: {}, bySt: {}, byCp: {} };
        var ms = fyMonths(fy);
        for (var m2 = 0; m2 < ms.length; m2++) {
          var mo = ds[ms[m2]];
          if (mo && Array.isArray(mo.stores)) {
            for (var s2 = 0; s2 < mo.stores.length; s2++) addMap97(acc, mo.stores[s2].party, mo.stores[s2]);
          }
        }
        fyIdx[fy] = acc;
      }
    }

    return { cut: cut, lyMonth: lyMonth, refMonth: refMonth, refFy: refFy, lyFy: lyFy, curFull: curFull, lyFull: lyFull, lyTill: lyTill, cyYtd: cyYtd, lyYtd: lyYtd, fyIdx: fyIdx };
  }

  function getPartyVals97(an, partyName) {
    var cur = lookupMap97(an.curFull, partyName);
    var lyT = lookupMap97(an.lyTill, partyName);
    var lyF = lookupMap97(an.lyFull, partyName);
    var cyY = lookupMap97(an.cyYtd, partyName);
    var lyY = lookupMap97(an.lyYtd, partyName);
    var fyMap = {};
    Object.keys(an.fyIdx).forEach(function(fy) { fyMap[fy] = lookupMap97(an.fyIdx[fy], partyName); });
    return {
      vCur: cur.net, vLyTill: lyT.net, vLyFull: lyF.net, vCyYtd: cyY.net, vLyYtd: lyY.net,
      vLyRem: an.cut.isClosed ? 0 : Math.max(0, lyF.net - lyT.net),
      qCur: cur.qty, qLyTill: lyT.qty, qLyFull: lyF.qty, qCyYtd: cyY.qty, qLyYtd: lyY.qty,
      qLyRem: an.cut.isClosed ? 0 : Math.max(0, lyF.qty - lyT.qty),
      mrp: cur.mrp, disc: cur.disc, fyMap: fyMap
    };
  }

  // --- UNIT / LOCATION ANALYTICS ---
  function idxUnitsFull97(pObj) {
    var byKey = {}, byUnit = {}, byComp = {};
    if (!pObj || !Array.isArray(pObj.stores)) return { byKey: byKey, byUnit: byUnit, byComp: byComp };
    for (var i = 0; i < pObj.stores.length; i++) {
      var st = pObj.stores[i];
      if (!st || !st.party) continue;
      var pUp = normUp(st.party);
      var subs = (Array.isArray(st.subStores) && st.subStores.length > 0)
        ? st.subStores
        : [{ store: st.party, qty: st.qty, net: st.net, mrp: st.mrp, disc: st.disc }];
      for (var j = 0; j < subs.length; j++) {
        var su = subs[j];
        if (!su || !su.store) continue;
        var uUp = normUp(su.store), cp = comp(su.store), fullK = pUp + '||' + uUp;
        if (!byKey[fullK]) byKey[fullK] = { qty: 0, net: 0, mrp: 0, disc: 0 };
        byKey[fullK].qty  += Number(su.qty) || 0;
        byKey[fullK].net  += Number(su.net) || 0;
        byKey[fullK].mrp  += Number(su.mrp) || 0;
        byKey[fullK].disc += Number(su.disc) || 0;
        if (!byUnit[uUp]) byUnit[uUp] = byKey[fullK];
        if (cp && !byComp[cp]) byComp[cp] = byKey[fullK];
      }
    }
    return { byKey: byKey, byUnit: byUnit, byComp: byComp };
  }

  function idxUnitsDailyTill97(pk, pObj, maxDay) {
    var byKey = {}, byUnit = {}, byComp = {};
    var p = parseMon(pk);
    if (!p || !pObj) return { byKey: byKey, byUnit: byUnit, byComp: byComp };
    var ym = p.year + '-' + pad2(p.monNum) + '-';

    if (pObj.unitDaily && Array.isArray(pObj.unitDaily.u) && Array.isArray(pObj.unitDaily.r)) {
      var uList = pObj.unitDaily.u, rows = pObj.unitDaily.r;
      for (var i = 0; i < rows.length; i++) {
        var dr = rows[i], iso = String(dr[0] || '');
        if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
        var dd = parseInt(iso.slice(8, 10), 10);
        if (dd < 1 || dd > maxDay) continue;
        var ents = Array.isArray(dr[2]) ? dr[2] : [];
        for (var j = 0; j < ents.length; j++) {
          var t = ents[j], uFull = String(uList[t[0]] || '');
          if (!uFull) continue;
          var parts = uFull.split('||');
          var pUp = normUp(parts[0] || ''), uUp = normUp(parts[1] || parts[0] || '');
          var cp = comp(uUp), fullK = pUp + '||' + uUp;
          if (!byKey[fullK]) byKey[fullK] = { qty: 0, net: 0, mrp: 0, disc: 0 };
          byKey[fullK].qty  += Number(t[1]) || 0;
          byKey[fullK].net  += Number(t[2]) || 0;
          byKey[fullK].mrp  += Number(t[3]) || 0;
          byKey[fullK].disc += Number(t[4]) || 0;
          if (!byUnit[uUp]) byUnit[uUp] = byKey[fullK];
          if (cp && !byComp[cp]) byComp[cp] = byKey[fullK];
        }
      }
      return { byKey: byKey, byUnit: byUnit, byComp: byComp };
    }

    var pDay = idxPartyDailyTill97(pk, pObj, maxDay);
    Object.keys(pDay.byUp).forEach(function(pk2) {
      var fullK = pk2 + '||' + pk2;
      byKey[fullK] = pDay.byUp[pk2];
      byUnit[pk2] = pDay.byUp[pk2];
      var cp = comp(pk2);
      if (cp) byComp[cp] = pDay.byUp[pk2];
    });
    return { byKey: byKey, byUnit: byUnit, byComp: byComp };
  }

  function addUnitMap97(target, partyName, unitName, rec) {
    if (!unitName || !rec) return;
    var pUp = normUp(partyName || unitName), uUp = normUp(unitName), cp = comp(unitName);
    var fullK = pUp + '||' + uUp;
    if (!target.byKey[fullK]) target.byKey[fullK] = { qty: 0, net: 0, mrp: 0, disc: 0 };
    target.byKey[fullK].qty  += Number(rec.qty) || 0;
    target.byKey[fullK].net  += Number(rec.net) || 0;
    target.byKey[fullK].mrp  += Number(rec.mrp) || 0;
    target.byKey[fullK].disc += Number(rec.disc) || 0;
    if (!target.byUnit[uUp]) target.byUnit[uUp] = target.byKey[fullK];
    if (cp && !target.byComp[cp]) target.byComp[cp] = target.byKey[fullK];
  }

  function lookupUnitMap97(idx, partyName, unitName) {
    if (!idx || !unitName) return { qty: 0, net: 0, mrp: 0, disc: 0 };
    var pUp = normUp(partyName || ''), uUp = normUp(unitName);
    if (pUp && idx.byKey[pUp + '||' + uUp]) return idx.byKey[pUp + '||' + uUp];
    if (idx.byUnit[uUp]) return idx.byUnit[uUp];
    var cp = comp(unitName);
    if (cp && idx.byComp[cp]) return idx.byComp[cp];
    return { qty: 0, net: 0, mrp: 0, disc: 0 };
  }

  function buildUnitAnalytics97(typeKey, activePeriod, allFysDesc) {
    var ds = getBrandBucket97(typeKey) || {};
    var refMonth = '', refFy = '';
    if (parseMon(activePeriod)) { refMonth = activePeriod; refFy = monToFy(activePeriod); }
    else if (String(activePeriod).indexOf('FULL_FY::') === 0) {
      refFy = String(activePeriod).slice(9);
      var fms = fyMonths(refFy);
      for (var i = fms.length - 1; i >= 0; i--) { if (ds[fms[i]]) { refMonth = fms[i]; break; } }
      if (!refMonth) refMonth = fms[0] || '';
    }
    var lyMonth = refMonth ? shiftMon(refMonth, -1) : '';
    var lyFy = refFy ? shiftFy(refFy, -1) : '';
    var cut = getYesterdayCutoff97(refMonth);

    var curFull = idxUnitsFull97(ds[activePeriod] || ds[refMonth]);
    var lyFull  = idxUnitsFull97(String(activePeriod).indexOf('FULL_FY::') === 0 ? ds['FULL_FY::' + lyFy] : ds[lyMonth]);
    var lyTill  = cut.isClosed ? lyFull : idxUnitsDailyTill97(lyMonth, ds[lyMonth], cut.day);

    var cyYtd = { byKey: {}, byUnit: {}, byComp: {} };
    var lyYtd = { byKey: {}, byUnit: {}, byComp: {} };
    var cMs = fyMonths(refFy), lMs = fyMonths(lyFy);
    var rIdx = cMs.indexOf(refMonth); if (rIdx < 0) rIdx = cMs.length - 1;

    function mergeFullInto(tgt, pObj) {
      var uIdx = idxUnitsFull97(pObj);
      Object.keys(uIdx.byKey).forEach(function(fk) {
        var pts = fk.split('||');
        addUnitMap97(tgt, pts[0], pts[1], uIdx.byKey[fk]);
      });
    }

    for (var mi = 0; mi <= rIdx; mi++) {
      if (ds[cMs[mi]]) mergeFullInto(cyYtd, ds[cMs[mi]]);
      var lmKey = lMs[mi], lm = ds[lmKey];
      if (mi === rIdx && !cut.isClosed) {
        var ud = idxUnitsDailyTill97(lmKey, lm, cut.day);
        Object.keys(ud.byKey).forEach(function(fk) {
          var pts = fk.split('||');
          addUnitMap97(lyYtd, pts[0], pts[1], ud.byKey[fk]);
        });
      } else if (lm) {
        mergeFullInto(lyYtd, lm);
      }
    }

    var fyIdx = {};
    for (var fi = 0; fi < allFysDesc.length; fi++) {
      var fy = allFysDesc[fi];
      var fo = ds['FULL_FY::' + fy];
      if (fo && Array.isArray(fo.stores) && fo.stores.length > 0) {
        fyIdx[fy] = idxUnitsFull97(fo);
      } else {
        var acc = { byKey: {}, byUnit: {}, byComp: {} };
        var ms = fyMonths(fy);
        for (var m2 = 0; m2 < ms.length; m2++) { if (ds[ms[m2]]) mergeFullInto(acc, ds[ms[m2]]); }
        fyIdx[fy] = acc;
      }
    }

    return { cut: cut, lyMonth: lyMonth, refMonth: refMonth, refFy: refFy, lyFy: lyFy, curFull: curFull, lyFull: lyFull, lyTill: lyTill, cyYtd: cyYtd, lyYtd: lyYtd, fyIdx: fyIdx };
  }

  function getUnitVals97(an, partyName, unitName) {
    var cur = lookupUnitMap97(an.curFull, partyName, unitName);
    var lyT = lookupUnitMap97(an.lyTill, partyName, unitName);
    var lyF = lookupUnitMap97(an.lyFull, partyName, unitName);
    var cyY = lookupUnitMap97(an.cyYtd, partyName, unitName);
    var lyY = lookupUnitMap97(an.lyYtd, partyName, unitName);
    var fyMap = {};
    Object.keys(an.fyIdx).forEach(function(fy) { fyMap[fy] = lookupUnitMap97(an.fyIdx[fy], partyName, unitName); });
    return {
      vCur: cur.net, vLyTill: lyT.net, vLyFull: lyF.net, vCyYtd: cyY.net, vLyYtd: lyY.net,
      vLyRem: an.cut.isClosed ? 0 : Math.max(0, lyF.net - lyT.net),
      qCur: cur.qty, qLyTill: lyT.qty, qLyFull: lyF.qty, qCyYtd: cyY.qty, qLyYtd: lyY.qty,
      qLyRem: an.cut.isClosed ? 0 : Math.max(0, lyF.qty - lyT.qty),
      mrp: cur.mrp, disc: cur.disc, fyMap: fyMap
    };
  }

  // --- LOCK TOP TOTAL ROW AGAINST v16.39 OVERWRITES ---
  function stampExactTopTotalRow97(table) {
    if (!table || !table._k97GrandState) return;
    var st = table._k97GrandState;
    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    var theadRow = table.querySelector('thead tr');
    if (!tfoot || !theadRow || tfoot.children.length === 0) return;

    var totTr = tfoot.children[0];
    var ths = Array.from(theadRow.children);
    var metricStartIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      if (ths[i].classList.contains('k97-metric-th') || ths[i].classList.contains('k96-metric-th')) {
        metricStartIdx = i;
        break;
      }
    }
    if (metricStartIdx < 0) return;

    while (totTr.children.length > ths.length) totTr.lastElementChild.remove();
    while (totTr.children.length < ths.length) {
      var pad = document.createElement('td'); pad.textContent = '-'; totTr.appendChild(pad);
    }

    for (var m = 0; m < st.specs.length; m++) {
      var colI = metricStartIdx + m;
      var td = totTr.children[colI];
      if (!td) continue;
      var desired = renderMetricCellHtml97(st.specs[m], st.grandAcc, true);
      if (td.innerHTML !== desired) td.innerHTML = desired;
      td.style.textAlign = 'right';
      if (ths[colI]) td.classList.toggle('krito-col-hidden-v1626', ths[colI].classList.contains('krito-col-hidden-v1626'));
    }

    var tbody = table.querySelector('tbody');
    if (tbody) {
      var botTot = tbody.querySelector('tr.total-row');
      if (botTot) {
        while (botTot.children.length > ths.length) botTot.lastElementChild.remove();
        while (botTot.children.length < ths.length) {
          var bp = document.createElement('td'); bp.textContent = '-'; botTot.appendChild(bp);
        }
        for (var bm = 0; bm < st.specs.length; bm++) {
          var bTd = botTot.children[metricStartIdx + bm];
          if (bTd) bTd.innerHTML = renderMetricCellHtml97(st.specs[bm], st.grandAcc, true);
        }
      }
    }
  }

  function watchTfootLock97(table) {
    if (!table || table._k97FootWatched) return;
    table._k97FootWatched = true;
    var obs = new MutationObserver(function() {
      if (table._k97ApplyingFoot) return;
      table._k97ApplyingFoot = true;
      try { stampExactTopTotalRow97(table); } finally { table._k97ApplyingFoot = false; }
    });
    obs.observe(table, { childList: true, subtree: true });
  }

  function upgradeIndividualStoreTable97() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;

    var cal = window._kritoTopCalendarStateV1648 || { active: false };
    if (cal.active && cal.fromIso && cal.toIso) return;

    var activeType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var activeMonth = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
    if (!activeMonth) return;

    var rights = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights) ? ACTIVE_LINK.rights : {};
    var showLy = !!(rights.allowCompareLY && typeof COMPARE_LY_ENABLED !== 'undefined' && COMPARE_LY_ENABLED);
    var showMrp = !!rights.showMrpAndDisc;
    var dtValTitle = (typeof TYPE_META !== 'undefined' && TYPE_META[activeType] && TYPE_META[activeType].valTitle) ? TYPE_META[activeType].valTitle : 'Tertiary Net Value';

    var ths = Array.from(theadRow.children);
    var firstMetIdx = -1, partyIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var u = getCleanTitle97(ths[i]).toUpperCase();
      if (partyIdx < 0 && u.indexOf('PARTY / STORE') !== -1) partyIdx = i;
      if (firstMetIdx < 0 && isMetricTailCol97(ths[i])) firstMetIdx = i;
    }
    if (partyIdx < 0 || firstMetIdx < 0) return;

    var allFysDesc = getAllBrandFysDesc97(activeType);
    var an = buildPartyAnalytics97(activeType, activeMonth, allFysDesc);
    var specs = buildMetricSpecs97(an.cut.shortLabel, an.lyMonth, allFysDesc, dtValTitle, showLy, showMrp);

    var hiddenByKey = {};
    for (var h = firstMetIdx; h < ths.length; h++) {
      var hk = ths[h].getAttribute('data-k97-key') || ths[h].getAttribute('data-k96-key') || '';
      if (hk && ths[h].classList.contains('krito-col-hidden-v1626')) hiddenByKey[hk] = true;
    }

    for (var rm = ths.length - 1; rm >= firstMetIdx; rm--) ths[rm].remove();
    for (var s = 0; s < specs.length; s++) {
      var th = document.createElement('th');
      th.className = 'k97-metric-th k96-metric-th ' + specs[s].cls + (hiddenByKey[specs[s].key] ? ' krito-col-hidden-v1626' : '');
      th.setAttribute('data-k97-key', specs[s].key);
      th.setAttribute('data-k96-key', specs[s].key);
      th.setAttribute('data-orig-title-v1624', specs[s].label);
      th.setAttribute('data-orig-title-v1626', specs[s].label);
      th.textContent = specs[s].label;
      theadRow.appendChild(th);
    }

    var finalColCount = firstMetIdx + specs.length;
    var grandAcc = {
      vCur: 0, vLyTill: 0, vLyFull: 0, vCyYtd: 0, vLyYtd: 0, vLyRem: 0,
      qCur: 0, qLyTill: 0, qLyFull: 0, qCyYtd: 0, qLyYtd: 0, qLyRem: 0,
      mrp: 0, disc: 0, fyMap: {}
    };
    allFysDesc.forEach(function(fy) { grandAcc.fyMap[fy] = { qty: 0, net: 0 }; });

    var subAnCache = {};
    var lastParty = '';
    var rows = Array.from(tbody.children);

    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633') || tr.classList.contains('krito-gfilt-unit-row-v1637')) {
        var dTd = tr.querySelector('td');
        if (dTd) dTd.setAttribute('colspan', String(finalColCount));
        continue;
      }
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub')) continue;

      var isSub = tr.classList.contains('krito-type-subrow-v1631');
      var useAn = an;
      if (!isSub) {
        var pCell = tr.children[partyIdx];
        if (!pCell) continue;
        var bEl = pCell.querySelector('b');
        lastParty = String(bEl ? bEl.textContent : pCell.textContent || '').replace(/LY ONLY/i, '').trim();
      } else {
        var pill = tr.querySelector('.krito-type-pill-v1631');
        var subTk = '';
        if (pill) {
          var clsP = String(pill.className || '').split(/\s+/).find(function(x) { return x.indexOf('krito-tp-') === 0; });
          if (clsP) subTk = clsP.slice(9);
        }
        if (!subTk) continue;
        if (!subAnCache[subTk]) subAnCache[subTk] = buildPartyAnalytics97(subTk, activeMonth, allFysDesc);
        useAn = subAnCache[subTk];
      }

      while (tr.children.length > firstMetIdx) tr.lastElementChild.remove();
      while (tr.children.length < firstMetIdx) {
        var pad = document.createElement('td'); pad.innerHTML = '<span style="color:#94a3b8;">-</span>'; tr.appendChild(pad);
      }

      var vals = getPartyVals97(useAn, lastParty);
      if (!isSub && tr.style.display !== 'none' && !tr.classList.contains('krito-gfilt-hidden-v1637')) {
        grandAcc.vCur += vals.vCur; grandAcc.vLyTill += vals.vLyTill; grandAcc.vLyFull += vals.vLyFull;
        grandAcc.vCyYtd += vals.vCyYtd; grandAcc.vLyYtd += vals.vLyYtd; grandAcc.vLyRem += vals.vLyRem;
        grandAcc.qCur += vals.qCur; grandAcc.qLyTill += vals.qLyTill; grandAcc.qLyFull += vals.qLyFull;
        grandAcc.qCyYtd += vals.qCyYtd; grandAcc.qLyYtd += vals.qLyYtd; grandAcc.qLyRem += vals.qLyRem;
        grandAcc.mrp += vals.mrp; grandAcc.disc += vals.disc;
        allFysDesc.forEach(function(fy) {
          var fv = vals.fyMap[fy];
          if (fv) { grandAcc.fyMap[fy].qty += fv.qty; grandAcc.fyMap[fy].net += fv.net; }
        });
      }

      for (var m = 0; m < specs.length; m++) {
        var td = document.createElement('td');
        td.className = 'k97-metric-td ' + specs[m].tdCls + (hiddenByKey[specs[m].key] ? ' krito-col-hidden-v1626' : '');
        td.innerHTML = renderMetricCellHtml97(specs[m], vals, !isSub);
        tr.appendChild(td);
      }
    }

    table._k97GrandState = { specs: specs, grandAcc: grandAcc };
    watchTfootLock97(table);
    table._k97ApplyingFoot = true;
    try { stampExactTopTotalRow97(table); } finally { table._k97ApplyingFoot = false; }
  }

  function upgradeUnitModalTable97(rootEl) {
    if (!rootEl) return;
    var table = rootEl.querySelector('.fs-modal-card table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var activeType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var activeMonth = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
    if (!activeMonth) return;

    var rights = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights) ? ACTIVE_LINK.rights : {};
    var showLy = !!(rights.allowCompareLY && typeof COMPARE_LY_ENABLED !== 'undefined' && COMPARE_LY_ENABLED);
    var showMrp = !!rights.showMrpAndDisc;
    var dtValTitle = (typeof TYPE_META !== 'undefined' && TYPE_META[activeType] && TYPE_META[activeType].valTitle) ? TYPE_META[activeType].valTitle : 'Tertiary Net Value';

    var headEl = rootEl.querySelector('.fs-modal-head');
    var headTxt = headEl ? String(headEl.textContent || '') : '';
    var titleParty = '';
    var tm = headTxt.match(/🏢\s*(.+?)\s*[—–-]\s*Active Stores Breakdown/);
    if (tm) titleParty = tm[1].trim();

    var ths = Array.from(theadRow.children);
    var firstMetIdx = -1, unitColIdx = -1, partyColIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var u = getCleanTitle97(ths[i]).toUpperCase();
      if (unitColIdx < 0 && (u.indexOf('CUSTOMER NAME') !== -1 || u.indexOf('UNIT / LOCATION') !== -1 || u.indexOf('ACTIVE STORE') !== -1)) unitColIdx = i;
      if (partyColIdx < 0 && u.indexOf('PARTY / STORE') !== -1) partyColIdx = i;
      if (firstMetIdx < 0 && isMetricTailCol97(ths[i])) firstMetIdx = i;
    }
    if (unitColIdx < 0 || firstMetIdx < 0) return;

    var allFysDesc = getAllBrandFysDesc97(activeType);
    var uAn = buildUnitAnalytics97(activeType, activeMonth, allFysDesc);
    var specs = buildMetricSpecs97(uAn.cut.shortLabel, uAn.lyMonth, allFysDesc, dtValTitle, showLy, showMrp);

    for (var rm = ths.length - 1; rm >= firstMetIdx; rm--) ths[rm].remove();
    for (var s = 0; s < specs.length; s++) {
      var th = document.createElement('th');
      th.className = 'k97-metric-th k96-metric-th ' + specs[s].cls;
      th.setAttribute('data-k97-key', specs[s].key);
      th.setAttribute('data-orig-title-v1624', specs[s].label);
      th.setAttribute('data-orig-title-v1626', specs[s].label);
      th.textContent = specs[s].label;
      theadRow.appendChild(th);
    }

    var finalColCount = firstMetIdx + specs.length;
    var grandAcc = {
      vCur: 0, vLyTill: 0, vLyFull: 0, vCyYtd: 0, vLyYtd: 0, vLyRem: 0,
      qCur: 0, qLyTill: 0, qLyFull: 0, qCyYtd: 0, qLyYtd: 0, qLyRem: 0,
      mrp: 0, disc: 0, fyMap: {}
    };
    allFysDesc.forEach(function(fy) { grandAcc.fyMap[fy] = { qty: 0, net: 0 }; });

    var subUAnCache = {};
    var lastParty = titleParty;
    var lastUnit = '';
    var rows = Array.from(tbody.children);

    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633')) {
        var dTd = tr.querySelector('td');
        if (dTd) dTd.setAttribute('colspan', String(finalColCount));
        continue;
      }
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub')) continue;

      var isSub = tr.classList.contains('krito-type-subrow-v1631');
      var useAn = uAn;
      if (!isSub) {
        if (partyColIdx >= 0 && tr.children[partyColIdx]) {
          lastParty = String(tr.children[partyColIdx].textContent || '').trim() || titleParty;
        }
        if (tr.children[unitColIdx]) {
          var bEl = tr.children[unitColIdx].querySelector('b');
          lastUnit = String(bEl ? bEl.textContent : tr.children[unitColIdx].textContent || '').replace(/LY ONLY/i, '').trim();
        }
      } else {
        var pill = tr.querySelector('.krito-type-pill-v1631');
        var subTk = '';
        if (pill) {
          var clsP = String(pill.className || '').split(/\s+/).find(function(x) { return x.indexOf('krito-tp-') === 0; });
          if (clsP) subTk = clsP.slice(9);
        }
        if (!subTk) continue;
        if (!subUAnCache[subTk]) subUAnCache[subTk] = buildUnitAnalytics97(subTk, activeMonth, allFysDesc);
        useAn = subUAnCache[subTk];
      }

      while (tr.children.length > firstMetIdx) tr.lastElementChild.remove();
      while (tr.children.length < firstMetIdx) {
        var pad = document.createElement('td'); pad.innerHTML = '<span style="color:#94a3b8;">-</span>'; tr.appendChild(pad);
      }

      var vals = getUnitVals97(useAn, lastParty, lastUnit);
      if (!isSub && tr.style.display !== 'none') {
        grandAcc.vCur += vals.vCur; grandAcc.vLyTill += vals.vLyTill; grandAcc.vLyFull += vals.vLyFull;
        grandAcc.vCyYtd += vals.vCyYtd; grandAcc.vLyYtd += vals.vLyYtd; grandAcc.vLyRem += vals.vLyRem;
        grandAcc.qCur += vals.qCur; grandAcc.qLyTill += vals.qLyTill; grandAcc.qLyFull += vals.qLyFull;
        grandAcc.qCyYtd += vals.qCyYtd; grandAcc.qLyYtd += vals.qLyYtd; grandAcc.qLyRem += vals.qLyRem;
        grandAcc.mrp += vals.mrp; grandAcc.disc += vals.disc;
        allFysDesc.forEach(function(fy) {
          var fv = vals.fyMap[fy];
          if (fv) { grandAcc.fyMap[fy].qty += fv.qty; grandAcc.fyMap[fy].net += fv.net; }
        });
      }

      for (var m = 0; m < specs.length; m++) {
        var td = document.createElement('td');
        td.className = 'k97-metric-td ' + specs[m].tdCls;
        td.innerHTML = renderMetricCellHtml97(specs[m], vals, !isSub);
        tr.appendChild(td);
      }
    }

    table._k97GrandState = { specs: specs, grandAcc: grandAcc };
    watchTfootLock97(table);
    table._k97ApplyingFoot = true;
    try { stampExactTopTotalRow97(table); } finally { table._k97ApplyingFoot = false; }
  }

  function runAll97A() {
    try { upgradeIndividualStoreTable97(); } catch (e) {}
    try { upgradeUnitModalTable97(document.getElementById('subStoreModalRoot')); } catch (e) {}
    try { upgradeUnitModalTable97(document.getElementById('kritoUnitFsModalRootV1634')); } catch (e) {}
  }

  window._kritoV1697AHelpers = {
    getYesterdayCutoff: getYesterdayCutoff97,
    getBrandBucket: getBrandBucket97,
    runAll: runAll97A
  };

  function attachUnitModalObservers97() {
    ['subStoreModalRoot', 'kritoUnitFsModalRootV1634'].forEach(function(id) {
      var el = document.getElementById(id);
      if (!el || el._k97Obs) return;
      el._k97Obs = true;
      var obs = new MutationObserver(function() {
        if (el._k97Busy) return;
        el._k97Busy = true;
        setTimeout(function() {
          try { upgradeUnitModalTable97(el); } catch (e) {} finally { el._k97Busy = false; }
        }, 140);
      });
      obs.observe(el, { childList: true });
    });
  }
  attachUnitModalObservers97();
  setTimeout(attachUnitModalObservers97, 800);

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637', 'renderPartySubStoresModal'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1697A) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(runAll97A, 160);
        setTimeout(runAll97A, 420);
        setTimeout(runAll97A, 720);
        return res;
      };
      window[fn]._v1697A = true;
    }
  });

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (t && t.closest && (t.closest('#kritoMultiTypeBtnBarV1631') || t.closest('#kritoStoreExpandFsBtnV1624') || t.closest('.krito-ufm-typebar-v1634') || t.closest('.party-plus-btn') || t.closest('.krito-sub-unit-btn-v1633'))) {
      setTimeout(runAll97A, 200);
      setTimeout(runAll97A, 500);
    }
  }, true);

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    setTimeout(runAll97A, 240);
    setTimeout(runAll97A, 680);
  }

})();

/* ===== BLOCK S065_installCategorySaleColumnAndAnalyticsPopupV1697B ===== */
(function installCategorySaleColumnAndAnalyticsPopupV1697B() {

  if (window._kritoV1697BCatSalePopupInstalled) return;
  window._kritoV1697BCatSalePopupInstalled = true;

  var sp97B = new URLSearchParams(window.location.search || '');
  if (sp97B.get('ba') === '1' || sp97B.has('ba_unit') || sp97B.has('unit_name')) return;

  var MON_NUM97B = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var CAT_CHARTS_97 = [];

  var css97B = [
    '.k97-th-catsale{text-align:center !important;background:#f5f3ff !important;color:#5b21b6 !important;border-left:1px solid #ddd6fe !important;white-space:nowrap !important;}',
    '.k97-td-catsale{text-align:center !important;border-left:1px solid #ede9fe !important;white-space:nowrap !important;vertical-align:middle !important;}',
    '.k97-catsale-btn{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:7px;border:1.5px solid #8b5cf6;background:linear-gradient(135deg,#f5f3ff,#ede9fe);color:#5b21b6;font-size:11px;font-weight:900;cursor:pointer;transition:0.15s;white-space:nowrap;}',
    '.k97-catsale-btn:hover{background:linear-gradient(135deg,#7c3aed,#6d28d9);color:#ffffff;border-color:#5b21b6;transform:translateY(-1px);box-shadow:0 3px 8px rgba(124,58,237,0.3);}',
    '.k97-catsale-ico{display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;border-radius:4px;background:#7c3aed;color:#ffffff;font-size:12px;font-weight:900;line-height:1;}',
    '.k97-catsale-btn:hover .k97-catsale-ico{background:#ffffff;color:#6d28d9;}',

    '#kritoCatSaleModalRootV1697 .fs-modal-backdrop{z-index:100060 !important;}',
    '.k97-tabs-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:10px 18px;background:#ffffff;border-bottom:1.5px solid #cbd5e1;}',
    '.k97-dim-tabs{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
    '.k97-dim-tab{padding:6px 13px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:12px;font-weight:800;cursor:pointer;transition:0.15s;}',
    '.k97-dim-tab:hover{border-color:#7c3aed;background:#f5f3ff;color:#5b21b6;}',
    '.k97-dim-tab.is-active{background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#ffffff;border-color:#4f46e5;box-shadow:0 3px 10px rgba(79,70,229,0.3);}',
    '.k97-per-pills{display:inline-flex;gap:5px;align-items:center;}',
    '.k97-per-btn{padding:5px 11px;border-radius:7px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11.5px;font-weight:800;cursor:pointer;}',
    '.k97-per-btn.is-active{background:#059669;color:#ffffff;border-color:#047857;}',

    '.k97-kpi-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;}',
    '.k97-kpi-card{background:linear-gradient(135deg,#0f172a,#1e293b);color:#ffffff;border-radius:11px;padding:11px 14px;border:1px solid #334155;}',
    '.k97-kpi-lbl{font-size:10px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.4px;}',
    '.k97-kpi-val{font-size:18px;font-weight:900;margin-top:3px;}',
    '.k97-kpi-sub{font-size:11px;color:#cbd5e1;font-weight:700;margin-top:3px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',

    '.k97-charts-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;}',
    '@media (max-width:900px){.k97-charts-grid{grid-template-columns:1fr;}}',
    '.k97-chart-box{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;}',
    '.k97-chart-title{font-size:12.5px;font-weight:900;color:#1e293b;}',
    '.k97-canvas-wrap{position:relative;width:100%;height:235px;}',

    '.k97-tbl-card{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;}',
    '.k97-share-bar{display:inline-block;width:54px;height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;vertical-align:middle;margin-left:5px;}',
    '.k97-share-fill{height:100%;background:linear-gradient(90deg,#6366f1,#10b981);border-radius:99px;}'
  ].join('\n');

  var stElB = document.createElement('style');
  stElB.id = 'kritoV1697BCatSaleCss';
  stElB.textContent = css97B;
  document.head.appendChild(stElB);

  var modalRoot97 = document.getElementById('kritoCatSaleModalRootV1697');
  if (!modalRoot97) {
    modalRoot97 = document.createElement('div');
    modalRoot97.id = 'kritoCatSaleModalRootV1697';
    document.body.appendChild(modalRoot97);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .split('&').join('&amp;').split('<').join('&lt;')
      .split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s).replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/g, '').replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(2) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + 'K';
    return sg + '₹' + Math.round(a);
  }
  function growthBadge(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM97B[m[1]]) ? { mon3: m[1], monNum: MON_NUM97B[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function shiftMon(pk, dy) { var p = parseMon(pk); return p ? (p.mon3 + '-' + (p.year + dy)) : ''; }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    var ey = (sy + 1) % 100;
    return sy + '-' + (ey < 10 ? ('0' + ey) : String(ey));
  }
  function shiftFy(fy, dy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return '';
    var sy = parseInt(m[1], 10) + dy, ey = (sy + 1) % 100;
    return sy + '-' + (ey < 10 ? ('0' + ey) : String(ey));
  }
  function fyMonths(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return [];
    var sy = parseInt(m[1], 10);
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getBrandBucket(typeKeyOpt) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = typeKeyOpt || (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE ? ACTIVE_DATA_TYPE : 'TERTIARY');
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    return null;
  }
  function getCleanTh(th) {
    if (!th) return '';
    var raw = th.getAttribute('data-orig-title-v1624') || th.getAttribute('data-orig-title-v1626') || th.textContent || '';
    return raw.replace(/❄️|Frozen|Freeze|📌/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
  }

  function countEntityCategories97(pObj, scope, partyName, unitName) {
    if (!pObj) return 0;
    var attrs = pObj.attributes || {};
    var hKeys = Object.keys(attrs);
    var g5 = hKeys.find(function(k) { var u = k.toUpperCase(); return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'CATEGORY' || u === 'MASTER_CATEGORY'; }) || hKeys[0];
    if (!g5) return 0;

    if (scope === 'UNIT' && Array.isArray(pObj.stores)) {
      var uUp = normUp(unitName), uCp = comp(unitName);
      for (var i = 0; i < pObj.stores.length; i++) {
        var st = pObj.stores[i];
        if (st && Array.isArray(st.subStores)) {
          for (var j = 0; j < st.subStores.length; j++) {
            var su = st.subStores[j];
            if (su && (normUp(su.store) === uUp || comp(su.store) === uCp) && su.attrs && su.attrs[g5]) {
              return Object.keys(su.attrs[g5]).filter(function(v) { return (Number(su.attrs[g5][v]) || 0) > 0; }).length;
            }
          }
        }
      }
    }
    var byStore = attrs[g5] && attrs[g5].byStore ? attrs[g5].byStore : {};
    var pUp = normUp(partyName), pCp = comp(partyName);
    var sMap = byStore[pUp] || byStore[partyName];
    if (!sMap) {
      var ks = Object.keys(byStore);
      for (var k = 0; k < ks.length; k++) {
        if (normUp(ks[k]) === pUp || comp(ks[k]) === pCp) { sMap = byStore[ks[k]]; break; }
      }
    }
    return sMap ? Object.keys(sMap).filter(function(v) { return (Number(sMap[v]) || 0) > 0; }).length : 0;
  }

  function injectCategorySaleColumnOnTable97(table, scope, modalTitleParty) {
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var ths = Array.from(theadRow.children);
    var existingIdx = -1, anchorIdx = -1, partyIdx = -1, unitIdx = -1;

    for (var i = 0; i < ths.length; i++) {
      var u = getCleanTh(ths[i]).toUpperCase();
      if (ths[i].classList.contains('k97-th-catsale') || u === 'CATEGORY SALE') existingIdx = i;
      if (partyIdx < 0 && u.indexOf('PARTY / STORE') !== -1) partyIdx = i;
      if (unitIdx < 0 && (u.indexOf('CUSTOMER NAME') !== -1 || u.indexOf('UNIT / LOCATION') !== -1 || u.indexOf('ACTIVE STORE') !== -1)) unitIdx = i;
      if (u === 'DATE WISE') anchorIdx = i;
      else if (anchorIdx < 0 && u.indexOf('UNIT / LOCATION') !== -1) anchorIdx = i;
    }
    if (anchorIdx < 0) anchorIdx = (scope === 'UNIT' ? unitIdx : partyIdx);
    if (anchorIdx < 0) return;

    var ds = getBrandBucket();
    var activeM = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    var pObj = (ds && activeM) ? ds[activeM] : null;
    var insertedNew = false;

    if (existingIdx < 0) {
      var thCat = document.createElement('th');
      thCat.className = 'k97-th-catsale';
      thCat.setAttribute('data-orig-title-v1624', 'Category Sale');
      thCat.setAttribute('data-orig-title-v1626', 'Category Sale');
      thCat.setAttribute('data-k96-key', 'Category Sale');
      thCat.textContent = 'Category Sale';
      theadRow.children[anchorIdx].insertAdjacentElement('afterend', thCat);
      existingIdx = anchorIdx + 1;
      insertedNew = true;
    }

    var isHidden = theadRow.children[existingIdx].classList.contains('krito-col-hidden-v1626');
    var totalColsNow = theadRow.children.length;

    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (tfoot) {
      Array.from(tfoot.children).forEach(function(tTr) {
        var cCell = tTr.querySelector('.k97-td-catsale');
        if (!cCell && tTr.children[anchorIdx]) {
          cCell = document.createElement('td');
          cCell.className = 'k97-td-catsale';
          cCell.textContent = '-';
          tTr.children[anchorIdx].insertAdjacentElement('afterend', cCell);
        }
        if (cCell) cCell.classList.toggle('krito-col-hidden-v1626', isHidden);
      });
    }

    var rows = Array.from(tbody.children);
    var lastParty = modalTitleParty || '';
    var lastUnit = '';

    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;

      if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633') || tr.classList.contains('krito-gfilt-unit-row-v1637')) {
        var dTd = tr.querySelector('td');
        if (dTd) dTd.setAttribute('colspan', String(totalColsNow));
        continue;
      }

      var isTot = tr.classList.contains('total-row') || tr.classList.contains('is-total-sub');
      var isSub = tr.classList.contains('krito-type-subrow-v1631');

      if (!isSub && !isTot) {
        if (partyIdx >= 0 && tr.children[partyIdx]) {
          var bp = tr.children[partyIdx].querySelector('b');
          lastParty = String(bp ? bp.textContent : tr.children[partyIdx].textContent || '').replace(/LY ONLY/i, '').trim() || modalTitleParty || '';
        }
        if (scope === 'UNIT' && unitIdx >= 0 && tr.children[unitIdx]) {
          var bu = tr.children[unitIdx].querySelector('b');
          lastUnit = String(bu ? bu.textContent : tr.children[unitIdx].textContent || '').replace(/LY ONLY/i, '').trim();
        }
      }

      var tdCat = tr.querySelector('.k97-td-catsale');
      if (!tdCat) {
        if (!tr.children[anchorIdx]) continue;
        tdCat = document.createElement('td');
        tdCat.className = 'k97-td-catsale';
        tr.children[anchorIdx].insertAdjacentElement('afterend', tdCat);
      }
      tdCat.classList.toggle('krito-col-hidden-v1626', isHidden);

      if (isTot || isSub) {
        tdCat.innerHTML = '<span style="color:#94a3b8;">-</span>';
      } else {
        var cnt = countEntityCategories97(pObj, scope, lastParty, lastUnit);
        var btnHtml =
          '<button type="button" class="k97-catsale-btn"' +
            ' data-k97-open-cat="1"' +
            ' data-scope="' + esc(scope) + '"' +
            ' data-party="' + esc(lastParty) + '"' +
            ' data-unit="' + esc(lastUnit) + '"' +
            ' title="Open Full-Screen Category, Season, Size & Fit Sale Analytics with 4 Graphs">' +
            '<span class="k97-catsale-ico">+</span>' +
            '<span>' + (cnt > 0 ? (cnt + ' Cat') : 'View') + '</span>' +
          '</button>';
        if (tdCat.innerHTML !== btnHtml) tdCat.innerHTML = btnHtml;
      }
    }

    if (insertedNew && window._kritoV1697AHelpers && typeof window._kritoV1697AHelpers.runAll === 'function') {
      setTimeout(window._kritoV1697AHelpers.runAll, 30);
    }
  }

  // --- FULL-SCREEN CATEGORY SALE MODAL ---
  var MODAL97 = { open: false, scope: 'PARTY', party: '', unit: '', activeTabId: 'CAT', periodMode: 'MONTH', search: '' };

  function destroyCatCharts97() {
    for (var i = 0; i < CAT_CHARTS_97.length; i++) {
      try { CAT_CHARTS_97[i].destroy(); } catch (e) {}
    }
    CAT_CHARTS_97 = [];
  }

  function findMatchingHeaderName97(availHeaders, patterns) {
    for (var p = 0; p < patterns.length; p++) {
      var rx = patterns[p];
      for (var i = 0; i < availHeaders.length; i++) {
        if (rx.test(availHeaders[i])) return availHeaders[i];
      }
    }
    return '';
  }

  function buildDimensionTabsList97(availHeaders) {
    var used = new Set(), tabs = [];
    var fixedDefs = [
      { id: 'CAT',    label: '📦 Category Wise (Grp 5)', patterns: [/^MASTER_GROUP\s*NAME\s*5$/i, /GROUP\s*NAME\s*5/i, /^GROUP\s*5$/i, /^CATEGORY$/i, /^MASTER_CATEGORY$/i] },
      { id: 'SEASON', label: '🌤️ Season Wise',          patterns: [/^SEASON$/i, /^MASTER_SEASON$/i, /^M_SEASON$/i, /SEASON/i] },
      { id: 'SIZE',   label: '📏 Size Wise',            patterns: [/^SIZE$/i, /^MASTER_SIZE$/i, /^SZ$/i] },
      { id: 'FIT',    label: '👔 Fit Wise',             patterns: [/^FIT$/i, /^MASTER_FIT$/i, /\bFIT\b/i] }
    ];
    for (var f = 0; f < fixedDefs.length; f++) {
      var def = fixedDefs[f];
      var matchH = findMatchingHeaderName97(availHeaders, def.patterns);
      if (matchH) used.add(matchH);
      tabs.push({ id: def.id, label: def.label, headerName: matchH });
    }
    for (var i = 0; i < availHeaders.length; i++) {
      var h = availHeaders[i];
      if (used.has(h)) continue;
      used.add(h);
      tabs.push({ id: 'HDR_' + i, label: '📌 ' + h.replace(/^Master_/i, '').trim(), headerName: h });
    }
    return tabs;
  }

  function collectAvailableHeadersForPeriods97(periodObjs) {
    var set = new Set();
    for (var i = 0; i < periodObjs.length; i++) {
      var p = periodObjs[i];
      if (!p) continue;
      if (p.attributes) Object.keys(p.attributes).forEach(function(h) { if (h) set.add(h); });
      if (p.cube && Array.isArray(p.cube.h)) p.cube.h.forEach(function(h) { if (h) set.add(h); });
      if (Array.isArray(p.stores)) {
        for (var s = 0; s < p.stores.length; s++) {
          var subs = p.stores[s] && p.stores[s].subStores;
          if (Array.isArray(subs)) {
            for (var j = 0; j < subs.length; j++) {
              if (subs[j] && subs[j].attrs) Object.keys(subs[j].attrs).forEach(function(h) { if (h) set.add(h); });
            }
          }
        }
      }
    }
    return Array.from(set);
  }

  function extractEntityHeaderMapForPeriod97(pObj, headerName, scope, partyName, unitName) {
    var out = {};
    if (!pObj || !headerName) return out;

    var pUp = normUp(partyName), pCp = comp(partyName);
    var uUp = normUp(unitName), uCp = comp(unitName);

    var attrObj = (pObj.attributes && pObj.attributes[headerName]) ? pObj.attributes[headerName] : null;
    if (!attrObj && pObj.attributes) {
      var hUp = normUp(headerName);
      var aks = Object.keys(pObj.attributes);
      for (var ak = 0; ak < aks.length; ak++) {
        if (normUp(aks[ak]) === hUp) { attrObj = pObj.attributes[aks[ak]]; break; }
      }
    }
    var tm = (attrObj && attrObj.totalsMetrics) ? attrObj.totalsMetrics : null;

    if (scope === 'PARTY' && pObj.cube && Array.isArray(pObj.cube.h) && Array.isArray(pObj.cube.r)) {
      var ci = pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(headerName); });
      if (ci !== -1) {
        var pIdxSet = new Set(), pDict = pObj.cube.p || [];
        for (var pi = 0; pi < pDict.length; pi++) {
          if (normUp(pDict[pi]) === pUp || comp(pDict[pi]) === pCp) pIdxSet.add(pi);
        }
        if (pIdxSet.size > 0) {
          var vDict = pObj.cube.v[ci] || [], off = 1 + pObj.cube.h.length;
          for (var ri = 0; ri < pObj.cube.r.length; ri++) {
            var tup = pObj.cube.r[ri];
            if (!pIdxSet.has(tup[0])) continue;
            var vn = vDict[tup[1 + ci]] || '(BLANK)';
            if (!out[vn]) out[vn] = { qty: 0, net: 0, mrp: 0, disc: 0 };
            out[vn].qty  += Number(tup[off]) || 0;
            out[vn].net  += Number(tup[off + 1]) || 0;
            out[vn].mrp  += Number(tup[off + 2]) || 0;
            out[vn].disc += Number(tup[off + 3]) || 0;
          }
          if (Object.keys(out).length > 0) return out;
        }
      }
    }

    var qtyMap = null, entityNet = 0, entityMrp = 0, entityDisc = 0;
    if (scope === 'UNIT' && Array.isArray(pObj.stores)) {
      for (var si = 0; si < pObj.stores.length; si++) {
        var st = pObj.stores[si];
        if (!st) continue;
        if (Array.isArray(st.subStores) && st.subStores.length > 0) {
          for (var j = 0; j < st.subStores.length; j++) {
            var su = st.subStores[j];
            if (su && (normUp(su.store) === uUp || comp(su.store) === uCp)) {
              entityNet = Number(su.net) || 0; entityMrp = Number(su.mrp) || 0; entityDisc = Number(su.disc) || 0;
              if (su.attrs) {
                var ak2 = Object.keys(su.attrs).find(function(k) { return normUp(k) === normUp(headerName); });
                if (ak2) qtyMap = su.attrs[ak2];
              }
              break;
            }
          }
        } else if (normUp(st.party) === uUp || comp(st.party) === uCp || normUp(st.party) === pUp) {
          entityNet = Number(st.net) || 0; entityMrp = Number(st.mrp) || 0; entityDisc = Number(st.disc) || 0;
        }
        if (qtyMap) break;
      }
    }

    if (!qtyMap && attrObj && attrObj.byStore) {
      var bs = attrObj.byStore;
      var matchK = Object.keys(bs).find(function(k) {
        var ku = normUp(k), kc = comp(k);
        return (scope === 'PARTY') ? (ku === pUp || kc === pCp) : (ku === uUp || kc === uCp || ku === pUp || kc === pCp);
      });
      if (matchK) qtyMap = bs[matchK];

      if (entityNet === 0 && Array.isArray(pObj.stores)) {
        var stMatch = pObj.stores.find(function(s) { return s && (normUp(s.party) === pUp || comp(s.party) === pCp); });
        if (stMatch) { entityNet = Number(stMatch.net) || 0; entityMrp = Number(stMatch.mrp) || 0; entityDisc = Number(stMatch.disc) || 0; }
      }
    }

    if (!qtyMap) return out;

    var sumQ = 0, rawNetSum = 0, rawMrpSum = 0, rawDiscSum = 0;
    Object.keys(qtyMap).forEach(function(vn) {
      var q = Number(qtyMap[vn]) || 0;
      if (q === 0) return;
      sumQ += q;
      var en = 0, em = 0, ed = 0;
      if (tm && Array.isArray(tm[vn]) && Number(tm[vn][0]) > 0) {
        en = q * (Number(tm[vn][1]) / Number(tm[vn][0]));
        em = q * (Number(tm[vn][2]) / Number(tm[vn][0]));
        ed = q * (Number(tm[vn][3]) / Number(tm[vn][0]));
      }
      out[vn] = { qty: q, net: en, mrp: em, disc: ed };
      rawNetSum += en; rawMrpSum += em; rawDiscSum += ed;
    });

    if (sumQ > 0) {
      Object.keys(out).forEach(function(vn) {
        var o = out[vn];
        if (entityNet > 0) o.net = rawNetSum > 0 ? Math.round(o.net * (entityNet / rawNetSum)) : Math.round((o.qty / sumQ) * entityNet);
        if (entityMrp > 0) o.mrp = rawMrpSum > 0 ? Math.round(o.mrp * (entityMrp / rawMrpSum)) : Math.round((o.qty / sumQ) * entityMrp);
        if (entityDisc > 0) o.disc = rawDiscSum > 0 ? Math.round(o.disc * (entityDisc / rawDiscSum)) : Math.round((o.qty / sumQ) * entityDisc);
      });
    }
    return out;
  }

  function mergeCategoryPeriodList97(ds, periodKeys, headerName, scope, partyName, unitName) {
    var merged = {};
    for (var i = 0; i < periodKeys.length; i++) {
      var pObj = ds[periodKeys[i]];
      if (!pObj) continue;
      var part = extractEntityHeaderMapForPeriod97(pObj, headerName, scope, partyName, unitName);
      Object.keys(part).forEach(function(vn) {
        if (!merged[vn]) merged[vn] = { qty: 0, net: 0, mrp: 0, disc: 0 };
        merged[vn].qty  += Number(part[vn].qty) || 0;
        merged[vn].net  += Number(part[vn].net) || 0;
        merged[vn].mrp  += Number(part[vn].mrp) || 0;
        merged[vn].disc += Number(part[vn].disc) || 0;
      });
    }
    return merged;
  }

  window.closeCatSaleModalV1697 = function() {
    destroyCatCharts97();
    MODAL97.open = false;
    modalRoot97.innerHTML = '';
  };

  function mountCatSale4Charts97(rows) {
    destroyCatCharts97();
    if (typeof Chart === 'undefined' || !rows || rows.length === 0) return;

    var top = rows.slice(0, 10);
    var labels = top.map(function(r) { return r.name.length > 18 ? (r.name.slice(0, 18) + '…') : r.name; });
    var palette = ['#4f46e5', '#10b981', '#0ea5e9', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6', '#f97316', '#06b6d4', '#84cc16'];

    var c1 = document.getElementById('k97ChartValBar');
    if (c1) {
      CAT_CHARTS_97.push(new Chart(c1.getContext('2d'), {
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
          plugins: { legend: { position: 'top', labels: { font: { size: 11, weight: '700' } } }, tooltip: { callbacks: { label: function(ctx) { return ctx.dataset.label + ': ' + fmtI(ctx.parsed.y); } } } },
          scales: { y: { beginAtZero: true, ticks: { callback: function(v) { return fmtShortI(v); } } } }
        }
      }));
    }

    var c2 = document.getElementById('k97ChartQtyBar');
    if (c2) {
      CAT_CHARTS_97.push(new Chart(c2.getContext('2d'), {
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
      CAT_CHARTS_97.push(new Chart(c3.getContext('2d'), {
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
        return { name: r.name.length > 18 ? (r.name.slice(0, 18) + '…') : r.name, pct: pct, isNew: (ly <= 0 && cy > 0) };
      });
      CAT_CHARTS_97.push(new Chart(c4.getContext('2d'), {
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
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: function(ctx) { var it = grRows[ctx.dataIndex]; return it && it.isNew ? '★ NEW (No LY Base)' : ('Growth vs LY: ' + (ctx.parsed.x >= 0 ? '+' : '') + ctx.parsed.x + '%'); } } }
          },
          scales: { x: { ticks: { callback: function(v) { return v + '%'; } } } }
        }
      }));
    }
  }

  function renderCatSaleModal97() {
    if (!MODAL97.open) { destroyCatCharts97(); modalRoot97.innerHTML = ''; return; }

    var activeType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var activeBrand = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    var activeMonth = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
    var ds = getBrandBucket(activeType) || {};

    var refMonth = parseMon(activeMonth) ? activeMonth : '';
    var refFy = refMonth ? monToFy(refMonth) : (String(activeMonth).indexOf('FULL_FY::') === 0 ? String(activeMonth).slice(9) : '');
    if (!refMonth && refFy) {
      var fms = fyMonths(refFy);
      for (var fi = fms.length - 1; fi >= 0; fi--) { if (ds[fms[fi]]) { refMonth = fms[fi]; break; } }
    }
    var lyMonth = refMonth ? shiftMon(refMonth, -1) : '';
    var lyFy = refFy ? shiftFy(refFy, -1) : '';

    var cyPeriodKeys = [], lyPeriodKeys = [], periodTitle = '';
    if (MODAL97.periodMode === 'YTD' && refFy) {
      var cMs = fyMonths(refFy), lMs = fyMonths(lyFy);
      var rIdx = cMs.indexOf(refMonth); if (rIdx < 0) rIdx = cMs.length - 1;
      cyPeriodKeys = cMs.slice(0, rIdx + 1);
      lyPeriodKeys = lMs.slice(0, rIdx + 1);
      periodTitle = 'FY ' + refFy + ' YTD (Apr–' + (refMonth || '') + ') vs LY FY ' + lyFy;
    } else {
      if (activeMonth) cyPeriodKeys = [activeMonth];
      var lyP = (String(activeMonth).indexOf('FULL_FY::') === 0) ? ('FULL_FY::' + lyFy) : lyMonth;
      if (lyP) lyPeriodKeys = [lyP];
      periodTitle = (activeMonth || '-') + ' vs LY (' + (lyP || '-') + ')';
    }

    var sampleObjs = cyPeriodKeys.concat(lyPeriodKeys).map(function(pk) { return ds[pk]; }).filter(Boolean);
    var availHeaders = collectAvailableHeadersForPeriods97(sampleObjs);
    var dimTabs = buildDimensionTabsList97(availHeaders);

    var curTab = dimTabs.find(function(t) { return t.id === MODAL97.activeTabId; }) || dimTabs[0];
    MODAL97.activeTabId = curTab.id;

    var cyMap = curTab.headerName ? mergeCategoryPeriodList97(ds, cyPeriodKeys, curTab.headerName, MODAL97.scope, MODAL97.party, MODAL97.unit) : {};
    var lyMap = curTab.headerName ? mergeCategoryPeriodList97(ds, lyPeriodKeys, curTab.headerName, MODAL97.scope, MODAL97.party, MODAL97.unit) : {};

    var allValsSet = new Set(Object.keys(cyMap).concat(Object.keys(lyMap)));
    var rows = Array.from(allValsSet).map(function(vn) {
      var c = cyMap[vn] || { qty: 0, net: 0, mrp: 0, disc: 0 };
      var l = lyMap[vn] || { qty: 0, net: 0, mrp: 0, disc: 0 };
      return {
        name: vn, cyQty: Math.round(c.qty), lyQty: Math.round(l.qty),
        cyNet: Math.round(c.net), lyNet: Math.round(l.net),
        cyMrp: Math.round(c.mrp), lyMrp: Math.round(l.mrp),
        cyDisc: Math.round(c.disc)
      };
    }).filter(function(r) {
      return r.cyQty !== 0 || r.lyQty !== 0 || r.cyNet !== 0 || r.lyNet !== 0;
    }).sort(function(a, b) {
      return (b.cyNet - a.cyNet) || (b.cyQty - a.cyQty) || (b.lyNet - a.lyNet);
    });

    var q = String(MODAL97.search || '').trim().toLowerCase();
    var visRows = q ? rows.filter(function(r) { return r.name.toLowerCase().indexOf(q) !== -1; }) : rows;

    var tot = { cyQty: 0, lyQty: 0, cyNet: 0, lyNet: 0, cyMrp: 0, lyMrp: 0, cyDisc: 0 };
    visRows.forEach(function(r) {
      tot.cyQty += r.cyQty; tot.lyQty += r.lyQty; tot.cyNet += r.cyNet; tot.lyNet += r.lyNet;
      tot.cyMrp += r.cyMrp; tot.lyMrp += r.lyMrp; tot.cyDisc += r.cyDisc;
    });
    var totDisPct = tot.cyMrp > 0 ? ((tot.cyDisc / tot.cyMrp) * 100).toFixed(2) : '0.00';

    var entityTitle = (MODAL97.scope === 'UNIT')
      ? ('🏪 ' + MODAL97.unit + (MODAL97.party && normUp(MODAL97.party) !== normUp(MODAL97.unit) ? (' [' + MODAL97.party + ']') : ''))
      : ('🏢 ' + MODAL97.party);

    var tabsHtml = dimTabs.map(function(t) {
      return '<button type="button" class="k97-dim-tab' + (t.id === curTab.id ? ' is-active' : '') + '" data-k97-dimtab="' + esc(t.id) + '">' + esc(t.label) + '</button>';
    }).join('');

    var bodyHtml = '';
    if (!curTab.headerName) {
      bodyHtml =
        '<div style="background:#fffbeb;border:2px dashed #f59e0b;border-radius:12px;padding:30px;text-align:center;color:#92400e;font-weight:800;font-size:13.5px;">' +
          '⚠️ <b>' + esc(curTab.label) + '</b> ka header abhi Live Link ke active headers mein exported nahi hai.<br>' +
          '<span style="font-size:12px;color:#78350f;font-weight:600;">Software ke Live Link Manager mein is header ko tick karke Push karne par yahan poora LY comparison aur 4 Graphs automatically dikhne lagenge.</span>' +
        '</div>';
    } else if (visRows.length === 0) {
      bodyHtml = '<div style="background:#fff;border:1.5px solid #cbd5e1;border-radius:12px;padding:28px;text-align:center;color:#64748b;font-weight:800;">Is period / search ke liye koi ' + esc(curTab.label) + ' sale record nahi mila.</div>';
    } else {
      var tblRowsHtml = visRows.map(function(r, idx) {
        var qSh = tot.cyQty > 0 ? ((r.cyQty / tot.cyQty) * 100) : 0;
        var vSh = tot.cyNet > 0 ? ((r.cyNet / tot.cyNet) * 100) : 0;
        var dp = r.cyMrp > 0 ? ((r.cyDisc / r.cyMrp) * 100).toFixed(2) : '0.00';
        return '<tr>' +
          '<td>' + (idx + 1) + '</td><td><b>' + esc(r.name) + '</b></td>' +
          '<td class="num" style="color:#0284c7;font-weight:800;">' + fmtI(r.cyNet) + '</td>' +
          '<td class="ly-td">' + fmtI(r.lyNet) + '</td>' +
          '<td class="num">' + growthBadge(r.cyNet, r.lyNet) + '</td>' +
          '<td class="num" style="font-weight:700;color:#4f46e5;">' + vSh.toFixed(1) + '%<span class="k97-share-bar"><span class="k97-share-fill" style="width:' + Math.min(100, vSh).toFixed(1) + '%;"></span></span></td>' +
          '<td class="num"><b>' + fmtQ(r.cyQty) + '</b></td>' +
          '<td class="ly-td">' + fmtQ(r.lyQty) + '</td>' +
          '<td class="num">' + growthBadge(r.cyQty, r.lyQty) + '</td>' +
          '<td class="num" style="color:#059669;font-weight:700;">' + qSh.toFixed(1) + '%</td>' +
          '<td class="num">' + fmtI(r.cyMrp) + '</td><td class="ly-td">' + fmtI(r.lyMrp) + '</td>' +
          '<td class="num" style="color:#dc2626;font-weight:700;">' + dp + '%</td>' +
        '</tr>';
      }).join('');

      var totRowHtml =
        '<tr class="total-row">' +
          '<td>Σ</td><td>TOTAL (' + visRows.length + ' Items)</td>' +
          '<td class="num" style="color:#0369a1;">' + fmtI(tot.cyNet) + '</td>' +
          '<td class="num">' + fmtI(tot.lyNet) + '</td>' +
          '<td class="num">' + growthBadge(tot.cyNet, tot.lyNet) + '</td>' +
          '<td class="num">100.0%</td>' +
          '<td class="num">' + fmtQ(tot.cyQty) + '</td>' +
          '<td class="num">' + fmtQ(tot.lyQty) + '</td>' +
          '<td class="num">' + growthBadge(tot.cyQty, tot.lyQty) + '</td>' +
          '<td class="num">100.0%</td>' +
          '<td class="num">' + fmtI(tot.cyMrp) + '</td><td class="num">' + fmtI(tot.lyMrp) + '</td>' +
          '<td class="num" style="color:#dc2626;">' + totDisPct + '%</td>' +
        '</tr>';

      bodyHtml =
        '<div class="k97-kpi-strip">' +
          '<div class="k97-kpi-card"><div class="k97-kpi-lbl">💰 CY NET SALE VALUE</div><div class="k97-kpi-val" style="color:#38bdf8;">' + fmtI(tot.cyNet) + '</div><div class="k97-kpi-sub"><span>LY: ' + fmtI(tot.lyNet) + '</span>' + growthBadge(tot.cyNet, tot.lyNet) + '</div></div>' +
          '<div class="k97-kpi-card"><div class="k97-kpi-lbl">📦 CY SALE QTY</div><div class="k97-kpi-val" style="color:#34d399;">' + fmtQ(tot.cyQty) + ' Pcs</div><div class="k97-kpi-sub"><span>LY: ' + fmtQ(tot.lyQty) + '</span>' + growthBadge(tot.cyQty, tot.lyQty) + '</div></div>' +
          '<div class="k97-kpi-card"><div class="k97-kpi-lbl">🏷️ CY MRP &amp; DISCOUNT</div><div class="k97-kpi-val" style="color:#fbbf24;">' + fmtI(tot.cyMrp) + '</div><div class="k97-kpi-sub"><span>Disc: ' + fmtI(tot.cyDisc) + ' (' + totDisPct + '%)</span></div></div>' +
          '<div class="k97-kpi-card"><div class="k97-kpi-lbl">🧩 ACTIVE ITEMS SOLD</div><div class="k97-kpi-val" style="color:#c4b5fd;">' + visRows.filter(function(x) { return x.cyQty > 0; }).length + ' / ' + visRows.length + '</div><div class="k97-kpi-sub">Header: ' + esc(curTab.headerName) + '</div></div>' +
        '</div>' +
        '<div class="k97-charts-grid">' +
          '<div class="k97-chart-box"><div class="k97-chart-title">📊 1. ' + esc(curTab.label) + ' — CY vs LY Sale Value (₹)</div><div class="k97-canvas-wrap"><canvas id="k97ChartValBar"></canvas></div></div>' +
          '<div class="k97-chart-box"><div class="k97-chart-title">📦 2. ' + esc(curTab.label) + ' — CY vs LY Quantity (Pcs)</div><div class="k97-canvas-wrap"><canvas id="k97ChartQtyBar"></canvas></div></div>' +
          '<div class="k97-chart-box"><div class="k97-chart-title">🍩 3. ' + esc(curTab.label) + ' — Sales Share % (Top Selling)</div><div class="k97-canvas-wrap"><canvas id="k97ChartSharePie"></canvas></div></div>' +
          '<div class="k97-chart-box"><div class="k97-chart-title">📈 4. ' + esc(curTab.label) + ' — Growth % vs Last Year</div><div class="k97-canvas-wrap"><canvas id="k97ChartGrowthBar"></canvas></div></div>' +
        '</div>' +
        '<div class="k97-tbl-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
            '<div style="font-size:13.5px;font-weight:900;color:#0f172a;">📋 Detailed ' + esc(curTab.label) + ' Breakdown (' + visRows.length + ' Rows)</div>' +
            '<input type="text" id="k97CatSearchInp" value="' + esc(MODAL97.search) + '" placeholder="🔍 Search inside ' + esc(curTab.label) + '..." style="padding:6px 10px;border:1.5px solid #94a3b8;border-radius:7px;font-size:12px;width:230px;">' +
          '</div>' +
          '<div class="table-scroll" style="max-height:420px;">' +
            '<table><thead><tr>' +
              '<th>#</th><th>' + esc(curTab.headerName) + '</th>' +
              '<th class="num">CY Value (₹)</th><th class="ly-th">LY Value (₹)</th><th class="ly-th">Val Gr %</th><th class="num">Val Share %</th>' +
              '<th class="num">CY Qty</th><th class="ly-th">LY Qty</th><th class="ly-th">Qty Gr %</th><th class="num">Qty Share %</th>' +
              '<th class="num">CY MRP</th><th class="ly-th">LY MRP</th><th class="num">CY Dis %</th>' +
            '</tr></thead><tbody>' + totRowHtml + tblRowsHtml + '</tbody></table>' +
          '</div>' +
        '</div>';
    }

    var focusCaret = (document.activeElement && document.activeElement.id === 'k97CatSearchInp') ? (document.activeElement.selectionStart || 0) : -1;

    modalRoot97.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeCatSaleModalV1697();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:18px;font-weight:900;">📊 Category Sale Analytics — ' + esc(entityTitle) + '</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;">Brand: <b style="color:#fff;">' + esc(activeBrand) + '</b> | Period: <b style="color:#6ee7b7;">' + esc(periodTitle) + '</b></div>' +
            '</div>' +
            '<button type="button" onclick="window.closeCatSaleModalV1697()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
          '</div>' +
          '<div class="k97-tabs-bar">' +
            '<div class="k97-dim-tabs">' + tabsHtml + '</div>' +
            '<div class="k97-per-pills">' +
              '<button type="button" class="k97-per-btn' + (MODAL97.periodMode === 'MONTH' ? ' is-active' : '') + '" data-k97-per="MONTH">📅 Current Month vs LY</button>' +
              '<button type="button" class="k97-per-btn' + (MODAL97.periodMode === 'YTD' ? ' is-active' : '') + '" data-k97-per="YTD">🗓️ Full FY YTD vs LY</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' + bodyHtml + '</div>' +
        '</div>' +
      '</div>';

    if (curTab.headerName && visRows.length > 0) {
      setTimeout(function() { mountCatSale4Charts97(visRows); }, 20);
    }
    if (focusCaret >= 0) {
      var sInp = document.getElementById('k97CatSearchInp');
      if (sInp) { sInp.focus(); try { sInp.setSelectionRange(focusCaret, focusCaret); } catch (e) {} }
    }
  }

  function injectAllCategorySaleCols97() {
    var storeTb = document.getElementById('liveStoreTbody');
    if (storeTb) injectCategorySaleColumnOnTable97(storeTb.closest('table'), 'PARTY', '');

    ['subStoreModalRoot', 'kritoUnitFsModalRootV1634'].forEach(function(id) {
      var root = document.getElementById(id);
      if (!root) return;
      var tbl = root.querySelector('.fs-modal-card table');
      if (!tbl) return;
      var head = root.querySelector('.fs-modal-head');
      var m = (head ? String(head.textContent || '') : '').match(/🏢\s*(.+?)\s*[—–-]\s*Active Stores Breakdown/);
      injectCategorySaleColumnOnTable97(tbl, 'UNIT', m ? m[1].trim() : '');
    });
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var openBtn = t.closest('[data-k97-open-cat="1"]');
    if (openBtn) {
      ev.preventDefault(); ev.stopPropagation();
      MODAL97.open = true;
      MODAL97.scope = openBtn.getAttribute('data-scope') || 'PARTY';
      MODAL97.party = openBtn.getAttribute('data-party') || '';
      MODAL97.unit  = openBtn.getAttribute('data-unit') || '';
      MODAL97.activeTabId = 'CAT';
      MODAL97.periodMode = 'MONTH';
      MODAL97.search = '';
      renderCatSaleModal97();
      return;
    }

    var tabBtn = t.closest('[data-k97-dimtab]');
    if (tabBtn) {
      ev.preventDefault(); ev.stopPropagation();
      MODAL97.activeTabId = tabBtn.getAttribute('data-k97-dimtab') || 'CAT';
      MODAL97.search = '';
      renderCatSaleModal97();
      return;
    }

    var perBtn = t.closest('[data-k97-per]');
    if (perBtn) {
      ev.preventDefault(); ev.stopPropagation();
      MODAL97.periodMode = perBtn.getAttribute('data-k97-per') || 'MONTH';
      renderCatSaleModal97();
      return;
    }

    if (t.closest('#kritoMultiTypeBtnBarV1631') || t.closest('.krito-ufm-typebar-v1634') || t.closest('.party-plus-btn') || t.closest('.krito-sub-unit-btn-v1633')) {
      setTimeout(injectAllCategorySaleCols97, 220);
      setTimeout(injectAllCategorySaleCols97, 520);
    }
  }, true);

  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'k97CatSearchInp') {
      MODAL97.search = ev.target.value || '';
      renderCatSaleModal97();
    }
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && MODAL97.open) window.closeCatSaleModalV1697();
  });

  function attachUnitCatObs97() {
    ['subStoreModalRoot', 'kritoUnitFsModalRootV1634'].forEach(function(id) {
      var el = document.getElementById(id);
      if (!el || el._k97CatObs) return;
      el._k97CatObs = true;
      var obs = new MutationObserver(function() {
        setTimeout(injectAllCategorySaleCols97, 160);
      });
      obs.observe(el, { childList: true });
    });
  }
  attachUnitCatObs97();
  setTimeout(attachUnitCatObs97, 800);

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637', 'renderPartySubStoresModal'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1697B) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(injectAllCategorySaleCols97, 200);
        setTimeout(injectAllCategorySaleCols97, 500);
        return res;
      };
      window[fn]._v1697B = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    setTimeout(injectAllCategorySaleCols97, 280);
    setTimeout(injectAllCategorySaleCols97, 720);
  }

})();

/* ===== BLOCK S066_fixV1697PageHangAndSafeTopTotalsV1698 ===== */
(function fixV1697PageHangAndSafeTopTotalsV1698() {

  if (window._kritoV1698HangFixInstalled) return;
  window._kritoV1698HangFixInstalled = true;

  // 1. Disarm v16.97A's watchTfootLock97 infinite MutationObserver before it can attach
  try {
    if (typeof HTMLTableElement !== 'undefined' && HTMLTableElement.prototype) {
      HTMLTableElement.prototype._k97FootWatched = true;
    }
  } catch (e) {}

  var sp98 = new URLSearchParams(window.location.search || '');
  if (sp98.get('ba') === '1' || sp98.has('ba_unit') || sp98.has('unit_name')) return;

  function fmtQ98(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI98(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function growthBadge98(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }

  function renderTotCell98(spec, vals) {
    var k = spec.key;
    var zQ = '<span style="color:#94a3b8;font-weight:600;">0</span>';
    var zV = '<span style="color:#94a3b8;font-weight:600;">₹0</span>';
    function fv(n, b) { return !n ? zV : (b ? ('<b style="color:#0284c7;">' + fmtI98(n) + '</b>') : fmtI98(n)); }
    function fq(n, b) { return !n ? zQ : (b ? ('<b>' + fmtQ98(n) + '</b>') : fmtQ98(n)); }

    if (k === 'V_CUR')        return fv(vals.vCur, true);
    if (k === 'V_LY_TILL')    return fv(vals.vLyTill, false);
    if (k === 'V_LY_TILL_GR') return growthBadge98(vals.vCur, vals.vLyTill);
    if (k === 'V_LY_FULL')    return fv(vals.vLyFull, false);
    if (k === 'V_LY_FULL_GR') return growthBadge98(vals.vCur, vals.vLyFull);
    if (k === 'V_CY_YTD')     return fv(vals.vCyYtd, false);
    if (k === 'V_LY_YTD')     return fv(vals.vLyYtd, false);
    if (k === 'V_YTD_GR')     return growthBadge98(vals.vCyYtd, vals.vLyYtd);
    if (k === 'V_LY_REM')     return fv(vals.vLyRem, false);
    if (k.indexOf('V_FY_') === 0) return fv((vals.fyMap && vals.fyMap[spec.fy] ? vals.fyMap[spec.fy].net : 0) || 0, false);

    if (k === 'Q_CUR')        return fq(vals.qCur, true);
    if (k === 'Q_LY_TILL')    return fq(vals.qLyTill, false);
    if (k === 'Q_LY_TILL_GR') return growthBadge98(vals.qCur, vals.qLyTill);
    if (k === 'Q_LY_FULL')    return fq(vals.qLyFull, false);
    if (k === 'Q_LY_FULL_GR') return growthBadge98(vals.qCur, vals.qLyFull);
    if (k === 'Q_CY_YTD')     return fq(vals.qCyYtd, false);
    if (k === 'Q_LY_YTD')     return fq(vals.qLyYtd, false);
    if (k === 'Q_YTD_GR')     return growthBadge98(vals.qCyYtd, vals.qLyYtd);
    if (k === 'Q_LY_REM')     return fq(vals.qLyRem, false);
    if (k.indexOf('Q_FY_') === 0) return fq((vals.fyMap && vals.fyMap[spec.fy] ? vals.fyMap[spec.fy].qty : 0) || 0, false);

    if (k === 'MRP') return fv(vals.mrp, false);
    if (k === 'DIS_PCT') {
      var dp = vals.mrp > 0 ? ((vals.disc / vals.mrp) * 100).toFixed(2) : '0.00';
      return '<span style="color:#dc2626;font-weight:700;">' + dp + '%</span>';
    }
    return '-';
  }

  // 2. Zero-loop safe Top TOTAL sync (no MutationObserver — updates only when changed)
  function syncTableTopTotalSafe98(table) {
    if (!table || !table._k97GrandState) return;
    var st = table._k97GrandState;
    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    var theadRow = table.querySelector('thead tr');
    if (!tfoot || !theadRow || tfoot.children.length === 0) return;

    var totTr = tfoot.children[0];
    var ths = Array.from(theadRow.children);
    var metricStartIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      if (ths[i].classList.contains('k97-metric-th') || ths[i].classList.contains('k96-metric-th')) {
        metricStartIdx = i;
        break;
      }
    }
    if (metricStartIdx < 0) return;

    while (totTr.children.length > ths.length) totTr.lastElementChild.remove();
    while (totTr.children.length < ths.length) {
      var pad = document.createElement('td'); pad.textContent = '-'; totTr.appendChild(pad);
    }

    for (var m = 0; m < st.specs.length; m++) {
      var colI = metricStartIdx + m;
      var td = totTr.children[colI];
      if (!td) continue;
      var html = renderTotCell98(st.specs[m], st.grandAcc);
      if (td.getAttribute('data-k98-val') !== html) {
        td.innerHTML = html;
        td.setAttribute('data-k98-val', html);
        td.style.textAlign = 'right';
      }
      if (ths[colI]) td.classList.toggle('krito-col-hidden-v1626', ths[colI].classList.contains('krito-col-hidden-v1626'));
    }
  }

  var timer98 = null;
  function scheduleSafeTotalsSync98(delayMs) {
    if (timer98) clearTimeout(timer98);
    timer98 = setTimeout(function() {
      timer98 = null;
      var storeTb = document.getElementById('liveStoreTbody');
      if (storeTb) syncTableTopTotalSafe98(storeTb.closest('table'));
      ['subStoreModalRoot', 'kritoUnitFsModalRootV1634'].forEach(function(id) {
        var r = document.getElementById(id);
        var t = r ? r.querySelector('.fs-modal-card table') : null;
        if (t) syncTableTopTotalSafe98(t);
      });
    }, delayMs || 260);
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1698) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        scheduleSafeTotalsSync98(850);
        return res;
      };
      window[fn]._v1698 = true;
    }
  });

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (t && t.closest && (t.closest('#kritoMultiTypeBtnBarV1631') || t.closest('.party-plus-btn') || t.closest('.krito-sub-unit-btn-v1633') || t.closest('.krito-ufm-typebar-v1634') || t.closest('#kritoHideColWrapV1626'))) {
      scheduleSafeTotalsSync98(650);
    }
  }, true);

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    scheduleSafeTotalsSync98(850);
  }

})();

/* ===== BLOCK S067_fixCatSaleQtyChartPlainNumbersOnlyV1699 ===== */
(function fixCatSaleQtyChartPlainNumbersOnlyV1699() {

  if (window._kritoV1699QtyChartNumberFixInstalled) return;
  window._kritoV1699QtyChartNumberFixInstalled = true;

  function drawPlainQtyLabelsOnBarChart99(chart) {
    try {
      var ctx = chart.ctx;
      if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;
      var area = chart.chartArea || { left: 0, right: chart.width, top: 0, bottom: chart.height };
      var BAR_FONT = '600 11.5px "Segoe UI", Roboto, -apple-system, BlinkMacSystemFont, Arial, sans-serif';

      ctx.save();
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.font = BAR_FONT;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0f172a';

      for (var dIdx = 0; dIdx < chart.data.datasets.length; dIdx++) {
        var meta = chart.getDatasetMeta(dIdx);
        if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
        var vals = chart.data.datasets[dIdx].data || [];
        for (var i = 0; i < meta.data.length; i++) {
          var rawV = Number(vals[i]);
          if (!isFinite(rawV) || rawV === 0) continue;
          var el = meta.data[i];
          if (!el) continue;
          var bx = Math.round(el.x !== undefined ? el.x : (el._model ? el._model.x : 0));
          var by = Math.round(el.y !== undefined ? el.y : (el._model ? el._model.y : 0));
          var lbl = Math.round(rawV).toLocaleString('en-IN');
          ctx.textBaseline = rawV >= 0 ? 'bottom' : 'top';
          var drawY = rawV >= 0
            ? Math.max(Math.round(area.top) - 6, by - 4)
            : Math.min(Math.round(area.bottom) + 6, by + 4);
          ctx.fillText(lbl, bx, drawY);
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function patchChartLabelPlugin99() {
    if (typeof window.Chart === 'undefined') return false;
    var p = null;
    try {
      if (window.Chart.registry && window.Chart.registry.plugins) {
        p = window.Chart.registry.plugins.get('kritoDataLabelsV1652');
      }
    } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) {
        if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; }
      }
    }
    if (!p || typeof p.afterDatasetsDraw !== 'function' || p.afterDatasetsDraw._v1699) return !!p;

    var origDraw99 = p.afterDatasetsDraw;
    p.afterDatasetsDraw = function(chart) {
      if (chart && chart.canvas && chart.canvas.id === 'k97ChartQtyBar') {
        drawPlainQtyLabelsOnBarChart99(chart);
        return;
      }
      return origDraw99.apply(this, arguments);
    };
    p.afterDatasetsDraw._v1699 = true;
    return true;
  }

  if (!patchChartLabelPlugin99()) {
    setTimeout(patchChartLabelPlugin99, 400);
    window.addEventListener('load', patchChartLabelPlugin99);
  }

})();

/* ===== BLOCK S068_installSmoothGraphsAndGrowthPctFixV16100 ===== */
(function installSmoothGraphsAndGrowthPctFixV16100() {

  if (window._kritoV16100SmoothGraphsInstalled) return;
  window._kritoV16100SmoothGraphsInstalled = true;

  var sp100 = new URLSearchParams(window.location.search || '');
  if (sp100.get('ba') === '1' || sp100.has('ba_unit') || sp100.has('unit_name')) return;

  // 1. GPU Compositing for Chart Canvases
  if (!document.getElementById('kritoV16100SmoothChartCss')) {
    var st = document.createElement('style');
    st.id = 'kritoV16100SmoothChartCss';
    st.textContent =
      '.chart-box canvas, .chart-box-tall canvas, .k97-canvas-wrap canvas{transform:translateZ(0);will-change:transform;}' +
      '.chart-card, .k97-chart-box{contain:layout style;}';
    document.head.appendChild(st);
  }

  function isCatPopupCanvas100(chart) {
    var id = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
    return id.indexOf('k97Chart') === 0;
  }

  function getChartDataSig100(chart) {
    try {
      if (!chart || !chart.data) return '';
      var lbls = Array.isArray(chart.data.labels) ? chart.data.labels.join('|') : '';
      var ds = Array.isArray(chart.data.datasets) ? chart.data.datasets : [];
      var dParts = [];
      for (var i = 0; i < ds.length; i++) {
        var arr = Array.isArray(ds[i].data) ? ds[i].data : [];
        dParts.push((ds[i].label || '') + ':' + arr.join(','));
      }
      return lbls + '##' + dParts.join(';;');
    } catch (e) {
      return '';
    }
  }

  function drawCustomCatChartLabels100(chart, mode) {
    try {
      var ctx = chart.ctx;
      if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;
      var area = chart.chartArea || { left: 0, right: chart.width, top: 0, bottom: chart.height };
      var BAR_FONT = '600 11.5px "Segoe UI", Roboto, -apple-system, BlinkMacSystemFont, Arial, sans-serif';

      ctx.save();
      ctx.font = BAR_FONT;

      for (var dIdx = 0; dIdx < chart.data.datasets.length; dIdx++) {
        var meta = chart.getDatasetMeta(dIdx);
        if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
        var vals = chart.data.datasets[dIdx].data || [];

        for (var i = 0; i < meta.data.length; i++) {
          var rawV = Number(vals[i]);
          if (!isFinite(rawV) || rawV === 0) continue;
          var el = meta.data[i];
          if (!el) continue;

          if (mode === 'QTY_VERT') {
            var bx = Math.round(el.x !== undefined ? el.x : (el._model ? el._model.x : 0));
            var by = Math.round(el.y !== undefined ? el.y : (el._model ? el._model.y : 0));
            var lblQ = Math.round(rawV).toLocaleString('en-IN');
            ctx.textAlign = 'center';
            ctx.textBaseline = rawV >= 0 ? 'bottom' : 'top';
            var drawY = rawV >= 0
              ? Math.max(Math.round(area.top) - 6, by - 4)
              : Math.min(Math.round(area.bottom) + 6, by + 4);
            ctx.fillStyle = '#0f172a';
            ctx.fillText(lblQ, bx, drawY);
          } else if (mode === 'PCT_HORIZ') {
            var hx = Math.round(el.x !== undefined ? el.x : (el._model ? el._model.x : 0));
            var hy = Math.round(el.y !== undefined ? el.y : (el._model ? el._model.y : 0));
            var lblP = (rawV > 0 ? '+' : '') + Number(rawV.toFixed(1)) + '%';
            ctx.textBaseline = 'middle';
            var tw = ctx.measureText(lblP).width;
            if (rawV < 0) {
              if (hx - tw - 10 < Math.round(area.left) + 2) {
                ctx.textAlign = 'left';
                ctx.fillStyle = '#0f172a';
                ctx.fillText(lblP, hx + 6, hy);
              } else {
                ctx.textAlign = 'right';
                ctx.fillStyle = '#b91c1c';
                ctx.fillText(lblP, hx - 6, hy);
              }
            } else if (hx + tw + 10 > chart.width - 4) {
              ctx.textAlign = 'right';
              ctx.fillStyle = '#ffffff';
              ctx.fillText(lblP, hx - 7, hy);
            } else {
              ctx.textAlign = 'left';
              ctx.fillStyle = '#0f172a';
              ctx.fillText(lblP, hx + 7, hy);
            }
          }
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function applySmoothChartEngine100() {
    if (typeof window.Chart === 'undefined') return false;

    // 2. Crisp 250ms easeOutQuart animation & zero resize lag
    try {
      if (window.Chart.defaults) {
        window.Chart.defaults.animation = { duration: 250, easing: 'easeOutQuart' };
        if (window.Chart.defaults.transitions) {
          window.Chart.defaults.transitions.resize = { animation: { duration: 0 } };
          window.Chart.defaults.transitions.active = { animation: { duration: 100 } };
        }
      }
    } catch (e) {}

    // 3. Deduplicate rapid update('none') & resize() storms that interrupt animations
    var proto = window.Chart.prototype;
    if (proto && typeof proto.update === 'function' && !proto.update._v16100) {
      var origUpdate100 = proto.update;
      proto.update = function(mode) {
        var now = Date.now();
        var sig = getChartDataSig100(this);

        if (mode === 'none' && isCatPopupCanvas100(this)) {
          if (this._k100LastSig === sig) return;
        }
        if (mode === 'none' && this._k100LastSig === sig && this._k100LastUpdMs && (now - this._k100LastUpdMs) < 900) {
          return;
        }

        this._k100LastSig = sig;
        this._k100LastUpdMs = now;
        return origUpdate100.apply(this, arguments);
      };
      proto.update._v16100 = true;
    }

    if (proto && typeof proto.resize === 'function' && !proto.resize._v16100) {
      var origResize100 = proto.resize;
      proto.resize = function(w, h) {
        try {
          if (w === undefined && h === undefined && this.canvas && this.canvas.parentElement) {
            var pw = this.canvas.parentElement.clientWidth || 0;
            var ph = this.canvas.parentElement.clientHeight || 0;
            if (pw > 0 && ph > 0 && this._k100LastW === pw && this._k100LastH === ph) {
              return;
            }
            this._k100LastW = pw;
            this._k100LastH = ph;
          }
        } catch (e) {}
        return origResize100.apply(this, arguments);
      };
      proto.resize._v16100 = true;
    }

    // 4. Clean Graph 2 (plain Qty) & Graph 4 (+/- %) labels inside kritoDataLabelsV1652
    var p = null;
    try {
      if (window.Chart.registry && window.Chart.registry.plugins) {
        p = window.Chart.registry.plugins.get('kritoDataLabelsV1652');
      }
    } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) {
        if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; }
      }
    }

    if (p && typeof p.afterDatasetsDraw === 'function' && !p.afterDatasetsDraw._v16100) {
      var prevDraw100 = p.afterDatasetsDraw;
      p.afterDatasetsDraw = function(chart) {
        if (chart && chart.canvas) {
          var cid = chart.canvas.id || '';
          if (cid === 'k97ChartQtyBar') {
            drawCustomCatChartLabels100(chart, 'QTY_VERT');
            return;
          }
          if (cid === 'k97ChartGrowthBar') {
            drawCustomCatChartLabels100(chart, 'PCT_HORIZ');
            return;
          }
        }
        return prevDraw100.apply(this, arguments);
      };
      p.afterDatasetsDraw._v16100 = true;
    }

    return true;
  }

  // 5. Pause heavy background table reconcilers while Graphs or Category Sale Modal are active
  function isGraphOrCatModalActive100() {
    if (typeof VIEW_MODE !== 'undefined' && VIEW_MODE === 'GRAPHS') return true;
    var catMod = document.getElementById('kritoCatSaleModalRootV1697');
    if (catMod && catMod.children.length > 0) return true;
    return false;
  }

  ['runFullLyPartiesAndSingleTotalV1660', 'syncExcelFreezeAllTablesV1640'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16100) {
      var origFn = window[fn];
      window[fn] = function() {
        if (isGraphOrCatModalActive100()) return;
        return origFn.apply(this, arguments);
      };
      window[fn]._v16100 = true;
    }
  });

  // Coalesce duplicate runAllV1650 & syncVisualGraphsTrueQtyAndHdV1652 calls into 1 animation frame
  ['runAllV1650', 'syncVisualGraphsTrueQtyAndHdV1652'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16100) {
      var origFn = window[fn];
      var rafId = 0;
      window[fn] = function() {
        var catMod = document.getElementById('kritoCatSaleModalRootV1697');
        if (catMod && catMod.children.length > 0) return;
        var ctx = this, args = arguments;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(function() {
          rafId = 0;
          origFn.apply(ctx, args);
        });
      };
      window[fn]._v16100 = true;
    }
  });

  if (!applySmoothChartEngine100()) {
    setTimeout(applySmoothChartEngine100, 350);
    window.addEventListener('load', applySmoothChartEngine100);
  }

})();

/* ===== BLOCK S069_fixAllFiveVideoObservedBugsV16101 ===== */
(function fixAllFiveVideoObservedBugsV16101() {

  if (window._kritoV16101VideoBugsFixInstalled) return;
  window._kritoV16101VideoBugsFixInstalled = true;

  var sp101 = new URLSearchParams(window.location.search || '');
  if (sp101.get('ba') === '1' || sp101.has('ba_unit') || sp101.has('unit_name')) return;

  var MON_NUM101 = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s).replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/g, '').replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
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
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM101[m[1]]) ? { mon3: m[1], monNum: MON_NUM101[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function shiftMon(pk, dy) { var p = parseMon(pk); return p ? (p.mon3 + '-' + (p.year + dy)) : ''; }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year, ey = (sy + 1) % 100;
    return sy + '-' + (ey < 10 ? ('0' + ey) : String(ey));
  }
  function shiftFy(fy, dy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return '';
    var sy = parseInt(m[1], 10) + dy, ey = (sy + 1) % 100;
    return sy + '-' + (ey < 10 ? ('0' + ey) : String(ey));
  }
  function fyMonths(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return [];
    var sy = parseInt(m[1], 10);
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getBrandBucket(typeKeyOpt) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = typeKeyOpt || (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE ? ACTIVE_DATA_TYPE : 'TERTIARY');
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    return null;
  }
  function getCleanTh(th) {
    if (!th) return '';
    var raw = th.getAttribute('data-orig-title-v1624') || th.getAttribute('data-orig-title-v1626') || th.textContent || '';
    return raw.replace(/❄️|Frozen|Freeze|📌/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
  }
  function parseNumTxt(txt) {
    var s = String(txt || '').replace(/[₹,\s]/g, '');
    var n = parseFloat(s);
    return isNaN(n) ? 0 : n;
  }

  // =========================================================================
  // FIX 1: EXACT TOP Σ TOTAL ROW (ZERO v16.39 OVERWRITE, ZERO INFINITE LOOP)
  // =========================================================================
  function renderExactTotalCell101(spec, vals) {
    var k = spec.key;
    var zQ = '<span style="color:#94a3b8;font-weight:600;">0</span>';
    var zV = '<span style="color:#94a3b8;font-weight:600;">₹0</span>';
    function fv(n, b) { return !n ? zV : (b ? ('<b style="color:#0284c7;">' + fmtI(n) + '</b>') : ('<b>' + fmtI(n) + '</b>')); }
    function fq(n) { return !n ? zQ : ('<b>' + fmtQ(n) + '</b>'); }

    if (k === 'V_CUR')        return fv(vals.vCur, true);
    if (k === 'V_LY_TILL')    return fv(vals.vLyTill, false);
    if (k === 'V_LY_TILL_GR') return growthBadge(vals.vCur, vals.vLyTill);
    if (k === 'V_LY_FULL')    return fv(vals.vLyFull, false);
    if (k === 'V_LY_FULL_GR') return growthBadge(vals.vCur, vals.vLyFull);
    if (k === 'V_CY_YTD')     return fv(vals.vCyYtd, false);
    if (k === 'V_LY_YTD')     return fv(vals.vLyYtd, false);
    if (k === 'V_YTD_GR')     return growthBadge(vals.vCyYtd, vals.vLyYtd);
    if (k === 'V_LY_REM')     return fv(vals.vLyRem, false);
    if (k.indexOf('V_FY_') === 0) return fv((vals.fyMap && vals.fyMap[spec.fy] ? vals.fyMap[spec.fy].net : 0) || 0, false);

    if (k === 'Q_CUR')        return fq(vals.qCur);
    if (k === 'Q_LY_TILL')    return fq(vals.qLyTill);
    if (k === 'Q_LY_TILL_GR') return growthBadge(vals.qCur, vals.qLyTill);
    if (k === 'Q_LY_FULL')    return fq(vals.qLyFull);
    if (k === 'Q_LY_FULL_GR') return growthBadge(vals.qCur, vals.qLyFull);
    if (k === 'Q_CY_YTD')     return fq(vals.qCyYtd);
    if (k === 'Q_LY_YTD')     return fq(vals.qLyYtd);
    if (k === 'Q_YTD_GR')     return growthBadge(vals.qCyYtd, vals.qLyYtd);
    if (k === 'Q_LY_REM')     return fq(vals.qLyRem);
    if (k.indexOf('Q_FY_') === 0) return fq((vals.fyMap && vals.fyMap[spec.fy] ? vals.fyMap[spec.fy].qty : 0) || 0);

    if (k === 'MRP') return fv(vals.mrp, false);
    if (k === 'DIS_PCT') {
      var dp = vals.mrp > 0 ? ((vals.disc / vals.mrp) * 100).toFixed(2) : '0.00';
      return '<b style="color:#dc2626;">' + dp + '%</b>';
    }
    return '-';
  }

  function enforceExactTopTotalOnTable101(table) {
    if (!table || !table._k97GrandState) return;
    var st = table._k97GrandState;
    var theadRow = table.querySelector('thead tr');
    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tfoot || tfoot.children.length === 0) return;

    // Keep single clean primary TOTAL row (prevent 2nd total row / jump)
    while (tfoot.children.length > 1) tfoot.lastElementChild.remove();

    var ths = Array.from(theadRow.children);
    var totTr = tfoot.children[0];
    while (totTr.children.length > ths.length) totTr.lastElementChild.remove();
    while (totTr.children.length < ths.length) {
      var pad = document.createElement('td'); pad.textContent = '-'; totTr.appendChild(pad);
    }

    var metricStartIdx = -1, baQIdx = -1, baVIdx = -1, unitIdx = -1, dwIdx = -1, catIdx = -1, typeIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var u = getCleanTh(ths[i]).toUpperCase();
      if (metricStartIdx < 0 && (ths[i].classList.contains('k97-metric-th') || ths[i].classList.contains('k96-metric-th'))) metricStartIdx = i;
      if (u === 'BA QTY') baQIdx = i;
      else if (u === 'BA VALUE' || u === 'BA VAL') baVIdx = i;
      else if (u === 'TYPE') typeIdx = i;
      else if (u.indexOf('UNIT / LOCATION') !== -1) unitIdx = i;
      else if (u === 'DATE WISE') dwIdx = i;
      else if (u === 'CATEGORY SALE') catIdx = i;
    }

    // Recompute exact BA Qty, BA Value & Unit count from visible primary tbody rows so tfoot never drifts
    if (tbody && (baQIdx >= 0 || baVIdx >= 0 || unitIdx >= 0)) {
      var sumBaQ = 0, sumBaV = 0, sumUnits = 0;
      var bRows = tbody.children;
      for (var r = 0; r < bRows.length; r++) {
        var tr = bRows[r];
        if (!tr || tr.tagName !== 'TR' || tr.style.display === 'none') continue;
        if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') || tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-gfilt-hidden-v1637')) continue;
        if (baQIdx >= 0 && tr.children[baQIdx]) sumBaQ += parseNumTxt(tr.children[baQIdx].textContent);
        if (baVIdx >= 0 && tr.children[baVIdx]) sumBaV += parseNumTxt(tr.children[baVIdx].textContent);
        if (unitIdx >= 0 && tr.children[unitIdx]) {
          var um = String(tr.children[unitIdx].textContent || '').match(/\d+/);
          if (um) sumUnits += parseInt(um[0], 10) || 0;
        }
      }
      if (baQIdx >= 0 && totTr.children[baQIdx]) {
        var qHtml = '<b style="color:#065f46;">' + fmtQ(sumBaQ) + '</b>';
        if (totTr.children[baQIdx].innerHTML !== qHtml) totTr.children[baQIdx].innerHTML = qHtml;
        totTr.children[baQIdx].style.textAlign = 'right';
      }
      if (baVIdx >= 0 && totTr.children[baVIdx]) {
        var vHtml = '<b style="color:#047857;">' + fmtI(sumBaV) + '</b>';
        if (totTr.children[baVIdx].innerHTML !== vHtml) totTr.children[baVIdx].innerHTML = vHtml;
        totTr.children[baVIdx].style.textAlign = 'right';
      }
      if (unitIdx >= 0 && totTr.children[unitIdx] && sumUnits > 0) {
        var uHtml = '<b style="color:#1d4ed8;">' + fmtQ(sumUnits) + '</b>';
        if (totTr.children[unitIdx].innerHTML !== uHtml) totTr.children[unitIdx].innerHTML = uHtml;
        totTr.children[unitIdx].style.textAlign = 'center';
      }
      if (dwIdx >= 0 && totTr.children[dwIdx] && totTr.children[dwIdx].textContent !== '-') {
        totTr.children[dwIdx].textContent = '-';
        totTr.children[dwIdx].style.textAlign = 'center';
      }
      if (catIdx >= 0 && totTr.children[catIdx] && totTr.children[catIdx].textContent !== '-') {
        totTr.children[catIdx].textContent = '-';
        totTr.children[catIdx].style.textAlign = 'center';
      }
      if (typeIdx >= 0 && totTr.children[typeIdx]) {
        totTr.children[typeIdx].style.textAlign = 'center';
      }
    }

    // Stamp ALL Value, Growth %, FY Val, Qty, FY Qty, MRP & Dis % cells accurately
    if (metricStartIdx >= 0) {
      for (var m = 0; m < st.specs.length; m++) {
        var colI = metricStartIdx + m;
        var td = totTr.children[colI];
        if (!td) continue;
        var desired = renderExactTotalCell101(st.specs[m], st.grandAcc);
        if (td.innerHTML !== desired) td.innerHTML = desired;
        td.style.textAlign = 'right';
        if (ths[colI]) td.classList.toggle('krito-col-hidden-v1626', ths[colI].classList.contains('krito-col-hidden-v1626'));
      }
    }
  }

  // Observe ONLY tfoot direct childList (NOT subtree!) -> fires ONLY when v16.39 replaces totTr, 0% loop!
  function watchTfootChildListOnly101(table) {
    if (!table) return;
    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (!tfoot || tfoot._k101Watched) return;
    tfoot._k101Watched = true;
    var obs = new MutationObserver(function() {
      if (tfoot._k101Busy) return;
      tfoot._k101Busy = true;
      try { enforceExactTopTotalOnTable101(table); } finally { tfoot._k101Busy = false; }
    });
    obs.observe(tfoot, { childList: true });
  }

  // =========================================================================
  // FIX 2: PRESERVE HORIZONTAL SCROLL (STOPS TABLE SNAPPING BACK TO LEFT)
  // =========================================================================
  var savedScrollLeft101 = 0;
  var lastUserInteractMs101 = 0;

  function markUserInteract101() { lastUserInteractMs101 = Date.now(); }
  ['pointerdown', 'mousedown', 'wheel', 'touchstart', 'keydown'].forEach(function(evName) {
    window.addEventListener(evName, markUserInteract101, { capture: true, passive: true });
  });

  function attachScrollPreserver101() {
    var wrap = document.getElementById('liveStoreScrollWrap');
    if (!wrap || wrap._k101ScrollHooked) return;
    wrap._k101ScrollHooked = true;
    wrap.addEventListener('scroll', function() {
      var curL = wrap.scrollLeft;
      if (curL > 0) {
        savedScrollLeft101 = curL;
      } else if (curL === 0 && savedScrollLeft101 > 30 && (Date.now() - lastUserInteractMs101) > 450) {
        wrap.scrollLeft = savedScrollLeft101;
      } else if (curL === 0) {
        savedScrollLeft101 = 0;
      }
    }, { passive: true });
  }

  // =========================================================================
  // FIX 3: PROTECT "Unit / Location" BADGES FROM CORRUPTING TO "+ 5" ON ALL ROWS
  // =========================================================================
  function protectExactUnitBadges101() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;

    var ds = getBrandBucket();
    var activeM = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    var pObj = (ds && activeM) ? ds[activeM] : null;
    if (!pObj || !Array.isArray(pObj.stores)) return;

    var ths = Array.from(theadRow.children);
    var partyIdx = -1, unitIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var u = getCleanTh(ths[i]).toUpperCase();
      if (partyIdx < 0 && u.indexOf('PARTY / STORE') !== -1) partyIdx = i;
      if (unitIdx < 0 && u.indexOf('UNIT / LOCATION') !== -1) unitIdx = i;
    }
    if (partyIdx < 0 || unitIdx < 0) return;

    var unitsByUp = {}, unitsByCp = {};
    for (var s = 0; s < pObj.stores.length; s++) {
      var st = pObj.stores[s];
      if (!st || !st.party) continue;
      var cnt = (Array.isArray(st.subStores) && st.subStores.length > 0) ? st.subStores.length : 1;
      unitsByUp[normUp(st.party)] = cnt;
      unitsByCp[comp(st.party)] = cnt;
    }

    var rows = tbody.children;
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') || tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('krito-lyonly-row-v1660') || tr.classList.contains('expand-drawer-row')) continue;
      if (tr.children.length <= Math.max(partyIdx, unitIdx)) continue;

      var bEl = tr.children[partyIdx].querySelector('b');
      var pName = String(bEl ? bEl.textContent : tr.children[partyIdx].textContent || '').replace(/LY ONLY/i, '').trim();
      var trueCnt = unitsByUp[normUp(pName)];
      if (trueCnt === undefined) trueCnt = unitsByCp[comp(pName)];
      if (trueCnt === undefined) continue;

      var btn = tr.children[unitIdx].querySelector('button');
      if (btn) {
        var wantTxt = '+ ' + trueCnt;
        if (String(btn.textContent || '').trim() !== wantTxt) {
          btn.textContent = wantTxt;
        }
      }
    }
  }

  function runTableFixes101() {
    attachScrollPreserver101();
    protectExactUnitBadges101();
    var storeTb = document.getElementById('liveStoreTbody');
    if (storeTb) {
      var sTbl = storeTb.closest('table');
      watchTfootChildListOnly101(sTbl);
      enforceExactTopTotalOnTable101(sTbl);
    }
    ['subStoreModalRoot', 'kritoUnitFsModalRootV1634'].forEach(function(id) {
      var r = document.getElementById(id);
      var t = r ? r.querySelector('.fs-modal-card table') : null;
      if (t) {
        watchTfootChildListOnly101(t);
        enforceExactTopTotalOnTable101(t);
      }
    });
  }

  // =========================================================================
  // FIX 4: RECONCILE CATEGORY SALE POPUP LY VALUE TO EXACT PARTY/UNIT ACTUALS
  // =========================================================================
  var lastOpenedCatCtx101 = { scope: 'PARTY', party: '', unit: '' };

  function sumExactEntityActuals101(ds, periodKeys, scope, partyName, unitName) {
    var net = 0, mrp = 0, disc = 0, qty = 0;
    var pUp = normUp(partyName), pCp = comp(partyName), uUp = normUp(unitName), uCp = comp(unitName);

    for (var i = 0; i < periodKeys.length; i++) {
      var pObj = ds[periodKeys[i]];
      if (!pObj || !Array.isArray(pObj.stores)) continue;
      for (var s = 0; s < pObj.stores.length; s++) {
        var st = pObj.stores[s];
        if (!st || !st.party) continue;
        if (scope === 'UNIT') {
          if (Array.isArray(st.subStores) && st.subStores.length > 0) {
            for (var j = 0; j < st.subStores.length; j++) {
              var su = st.subStores[j];
              if (su && (normUp(su.store) === uUp || comp(su.store) === uCp)) {
                qty += Number(su.qty) || 0; net += Number(su.net) || 0; mrp += Number(su.mrp) || 0; disc += Number(su.disc) || 0;
              }
            }
          } else if (normUp(st.party) === uUp || comp(st.party) === uCp || normUp(st.party) === pUp) {
            qty += Number(st.qty) || 0; net += Number(st.net) || 0; mrp += Number(st.mrp) || 0; disc += Number(st.disc) || 0;
          }
        } else {
          if (normUp(st.party) === pUp || comp(st.party) === pCp) {
            qty += Number(st.qty) || 0; net += Number(st.net) || 0; mrp += Number(st.mrp) || 0; disc += Number(st.disc) || 0;
          }
        }
      }
    }
    return { qty: Math.round(qty), net: Math.round(net), mrp: Math.round(mrp), disc: Math.round(disc) };
  }

  function reconcileCatSaleModalValuesAndCharts101() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.firstElementChild) return;

    var tbl = root.querySelector('.k97-tbl-card table');
    var tbody = tbl ? tbl.querySelector('tbody') : null;
    if (!tbody) return;

    var activeType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var activeMonth = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
    var ds = getBrandBucket(activeType) || {};

    var isYtd = !!root.querySelector('.k97-per-btn.is-active[data-k97-per="YTD"]');
    var refMonth = parseMon(activeMonth) ? activeMonth : '';
    var refFy = refMonth ? monToFy(refMonth) : (String(activeMonth).indexOf('FULL_FY::') === 0 ? String(activeMonth).slice(9) : '');
    if (!refMonth && refFy) {
      var fms = fyMonths(refFy);
      for (var fi = fms.length - 1; fi >= 0; fi--) { if (ds[fms[fi]]) { refMonth = fms[fi]; break; } }
    }
    var lyMonth = refMonth ? shiftMon(refMonth, -1) : '', lyFy = refFy ? shiftFy(refFy, -1) : '';
    var cyKeys = [], lyKeys = [];
    if (isYtd && refFy) {
      var cMs = fyMonths(refFy), lMs = fyMonths(lyFy);
      var rIdx = cMs.indexOf(refMonth); if (rIdx < 0) rIdx = cMs.length - 1;
      cyKeys = cMs.slice(0, rIdx + 1); lyKeys = lMs.slice(0, rIdx + 1);
    } else {
      if (activeMonth) cyKeys = [activeMonth];
      var lyP = (String(activeMonth).indexOf('FULL_FY::') === 0) ? ('FULL_FY::' + lyFy) : lyMonth;
      if (lyP) lyKeys = [lyP];
    }

    var searchInp = document.getElementById('k97CatSearchInp');
    var isFiltered = !!(searchInp && String(searchInp.value || '').trim() !== '');

    var trueCy = sumExactEntityActuals101(ds, cyKeys, lastOpenedCatCtx101.scope, lastOpenedCatCtx101.party, lastOpenedCatCtx101.unit);
    var trueLy = sumExactEntityActuals101(ds, lyKeys, lastOpenedCatCtx101.scope, lastOpenedCatCtx101.party, lastOpenedCatCtx101.unit);

    var trs = Array.from(tbody.children);
    var totTr = null;
    var dataRows = [];
    var sumCyNet = 0, sumLyNet = 0, sumCyMrp = 0, sumLyMrp = 0;

    for (var i = 0; i < trs.length; i++) {
      var tr = trs[i];
      if (tr.classList.contains('total-row')) { totTr = tr; continue; }
      if (tr.children.length < 13) continue;
      var rec = {
        tr: tr,
        name: String(tr.children[1].textContent || '').trim(),
        cyNet: parseNumTxt(tr.children[2].textContent),
        lyNet: parseNumTxt(tr.children[3].textContent),
        cyQty: parseNumTxt(tr.children[6].textContent),
        lyQty: parseNumTxt(tr.children[7].textContent),
        cyMrp: parseNumTxt(tr.children[10].textContent),
        lyMrp: parseNumTxt(tr.children[11].textContent)
      };
      sumCyNet += rec.cyNet; sumLyNet += rec.lyNet;
      sumCyMrp += rec.cyMrp; sumLyMrp += rec.lyMrp;
      dataRows.push(rec);
    }
    if (dataRows.length === 0) return;

    var scaleCyNet = (!isFiltered && trueCy.net > 0 && sumCyNet > 0 && Math.abs(sumCyNet - trueCy.net) > Math.max(50, trueCy.net * 0.02)) ? (trueCy.net / sumCyNet) : 1;
    var scaleLyNet = (!isFiltered && trueLy.net > 0 && sumLyNet > 0 && Math.abs(sumLyNet - trueLy.net) > Math.max(50, trueLy.net * 0.02)) ? (trueLy.net / sumLyNet) : 1;
    var scaleCyMrp = (!isFiltered && trueCy.mrp > 0 && sumCyMrp > 0 && Math.abs(sumCyMrp - trueCy.mrp) > Math.max(50, trueCy.mrp * 0.02)) ? (trueCy.mrp / sumCyMrp) : 1;
    var scaleLyMrp = (!isFiltered && trueLy.mrp > 0 && sumLyMrp > 0 && Math.abs(sumLyMrp - trueLy.mrp) > Math.max(50, trueLy.mrp * 0.02)) ? (trueLy.mrp / sumLyMrp) : 1;

    var fixedCyNetTot = 0, fixedLyNetTot = 0, fixedCyMrpTot = 0, fixedLyMrpTot = 0;

    if (scaleCyNet !== 1 || scaleLyNet !== 1 || scaleCyMrp !== 1 || scaleLyMrp !== 1) {
      for (var r = 0; r < dataRows.length; r++) {
        var d = dataRows[r];
        d.cyNet = Math.round(d.cyNet * scaleCyNet);
        d.lyNet = Math.round(d.lyNet * scaleLyNet);
        d.cyMrp = Math.round(d.cyMrp * scaleCyMrp);
        d.lyMrp = Math.round(d.lyMrp * scaleLyMrp);
        fixedCyNetTot += d.cyNet; fixedLyNetTot += d.lyNet;
        fixedCyMrpTot += d.cyMrp; fixedLyMrpTot += d.lyMrp;

        d.tr.children[2].textContent = fmtI(d.cyNet);
        d.tr.children[3].textContent = fmtI(d.lyNet);
        d.tr.children[4].innerHTML = growthBadge(d.cyNet, d.lyNet);
        d.tr.children[10].textContent = fmtI(d.cyMrp);
        d.tr.children[11].textContent = fmtI(d.lyMrp);
      }

      if (totTr && totTr.children.length >= 13) {
        totTr.children[2].textContent = fmtI(fixedCyNetTot);
        totTr.children[3].textContent = fmtI(fixedLyNetTot);
        totTr.children[4].innerHTML = growthBadge(fixedCyNetTot, fixedLyNetTot);
        totTr.children[10].textContent = fmtI(fixedCyMrpTot);
        totTr.children[11].textContent = fmtI(fixedLyMrpTot);
      }

      // Fix Top KPI Card #1 (CY & LY Net Sale Value + Growth %)
      var kpiCards = root.querySelectorAll('.k97-kpi-card');
      if (kpiCards[0]) {
        var kv = kpiCards[0].querySelector('.k97-kpi-val');
        var ks = kpiCards[0].querySelector('.k97-kpi-sub');
        if (kv) kv.textContent = fmtI(fixedCyNetTot);
        if (ks) ks.innerHTML = '<span>LY: ' + fmtI(fixedLyNetTot) + '</span>' + growthBadge(fixedCyNetTot, fixedLyNetTot);
      }

      // Update Chart 1 (Value Bar) & Chart 4 (Growth % Bar) directly with reconciled exact numbers!
      if (typeof window.Chart !== 'undefined' && typeof window.Chart.getChart === 'function') {
        var top10 = dataRows.slice(0, 10);
        var ch1 = window.Chart.getChart('k97ChartValBar');
        if (ch1 && ch1.data && ch1.data.datasets && ch1.data.datasets.length >= 2) {
          ch1.data.datasets[0].data = top10.map(function(x) { return x.cyNet; });
          ch1.data.datasets[1].data = top10.map(function(x) { return x.lyNet; });
          ch1.update();
        }
        var ch4 = window.Chart.getChart('k97ChartGrowthBar');
        if (ch4 && ch4.data && ch4.data.datasets && ch4.data.datasets[0]) {
          var grArr = top10.map(function(x) {
            var useV = (x.lyNet > 0 || x.cyNet > 0), cy = useV ? x.cyNet : x.cyQty, ly = useV ? x.lyNet : x.lyQty;
            var pct = ly > 0 ? Number((((cy - ly) / ly) * 100).toFixed(1)) : (cy > 0 ? 100 : 0);
            return { pct: pct, isNew: (ly <= 0 && cy > 0) };
          });
          ch4.data.datasets[0].data = grArr.map(function(g) { return g.pct; });
          ch4.data.datasets[0].backgroundColor = grArr.map(function(g) { return g.isNew ? '#0ea5e9' : (g.pct >= 0 ? '#10b981' : '#ef4444'); });
          if (!ch4.options.layout) ch4.options.layout = {};
          ch4.options.layout.padding = { top: 8, bottom: 8, left: 46, right: 56 };
          ch4.update();
        }
      }
    } else {
      // Still ensure Graph 4 has generous left/right padding so negative % labels never clip
      if (typeof window.Chart !== 'undefined' && typeof window.Chart.getChart === 'function') {
        var ch4b = window.Chart.getChart('k97ChartGrowthBar');
        if (ch4b && ch4b.options) {
          if (!ch4b.options.layout) ch4b.options.layout = {};
          ch4b.options.layout.padding = { top: 8, bottom: 8, left: 46, right: 56 };
          ch4b.update('none');
        }
      }
    }
  }

  // =========================================================================
  // FIX 5: NON-OVERLAPPING SMART LABELS ON ALL 4 CATEGORY SALE GRAPHS
  // =========================================================================
  function drawRoundedPill101(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawSmartCatChart101(chart, cid) {
    try {
      var ctx = chart.ctx;
      if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;
      var area = chart.chartArea || { left: 0, right: chart.width, top: 0, bottom: chart.height };

      ctx.save();
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      // Graph 1 (Value) & Graph 2 (Qty): Non-overlapping vertical bar labels
      if (cid === 'k97ChartValBar' || cid === 'k97ChartQtyBar') {
        var isVal = (cid === 'k97ChartValBar');
        ctx.font = '600 10.5px "Segoe UI", Roboto, -apple-system, Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#0f172a';
        var placed = [];

        for (var dIdx = 0; dIdx < chart.data.datasets.length; dIdx++) {
          var meta = chart.getDatasetMeta(dIdx);
          if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
          var vals = chart.data.datasets[dIdx].data || [];
          for (var i = 0; i < meta.data.length; i++) {
            var rawV = Number(vals[i]);
            if (!isFinite(rawV) || rawV <= 0) continue;
            var el = meta.data[i];
            if (!el) continue;
            var bx = Math.round(el.x !== undefined ? el.x : 0);
            var by = Math.round(el.y !== undefined ? el.y : 0);
            var lbl = isVal ? fmtShortI(rawV) : fmtQ(rawV);
            var tw = ctx.measureText(lbl).width + 4;
            var drawY = Math.max(Math.round(area.top) + 10, by - 4);
            var x1 = bx - tw / 2, x2 = bx + tw / 2;

            // Stagger up if overlapping a previously drawn adjacent bar label; skip if still colliding
            var hits = function(yTest) {
              for (var p = 0; p < placed.length; p++) {
                var b = placed[p];
                if (x1 < b.x2 && x2 > b.x1 && Math.abs(yTest - b.y) < 12) return true;
              }
              return false;
            };
            if (hits(drawY)) drawY -= 12;
            if (drawY < Math.round(area.top) + 8 || hits(drawY)) continue;

            placed.push({ x1: x1, x2: x2, y: drawY });
            ctx.textBaseline = 'bottom';
            ctx.fillText(lbl, bx, drawY);
          }
        }
        ctx.restore();
        return;
      }

      // Graph 3 (Sales Share Doughnut): Compact ₹14.48L + % pill only on slices >= 5%
      if (cid === 'k97ChartSharePie') {
        var metaP = chart.getDatasetMeta(0);
        var valsP = (chart.data.datasets[0] && chart.data.datasets[0].data) || [];
        var totalP = valsP.reduce(function(a, x) { return a + Math.abs(Number(x) || 0); }, 0) || 1;
        if (metaP && Array.isArray(metaP.data)) {
          for (var pi = 0; pi < metaP.data.length; pi++) {
            var vP = Number(valsP[pi]) || 0;
            var elP = metaP.data[pi];
            if (!elP || vP <= 0) continue;
            var sweep = Math.abs((elP.endAngle || 0) - (elP.startAngle || 0));
            if (sweep < 0.34) continue; // skip tiny slices to prevent edge clutter
            var pos = (typeof elP.tooltipPosition === 'function') ? elP.tooltipPosition() : { x: elP.x, y: elP.y };
            var px = Math.round(pos.x), py = Math.round(pos.y);
            var mainT = fmtShortI(vP);
            var subT = ((vP / totalP) * 100).toFixed(1) + '%';

            ctx.font = '700 10.5px "Segoe UI", Roboto, Arial, sans-serif';
            var w1 = ctx.measureText(mainT).width;
            ctx.font = '600 9.5px "Segoe UI", Roboto, Arial, sans-serif';
            var w2 = ctx.measureText(subT).width;
            var pw = Math.ceil(Math.max(w1, w2)) + 10, ph = 25;

            ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
            drawRoundedPill101(ctx, Math.round(px - pw / 2), Math.round(py - ph / 2), pw, ph, 5);
            ctx.fill();
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillStyle = '#ffffff'; ctx.font = '700 10.5px "Segoe UI", Roboto, Arial, sans-serif';
            ctx.fillText(mainT, px, py - 5);
            ctx.fillStyle = '#e2e8f0'; ctx.font = '600 9.5px "Segoe UI", Roboto, Arial, sans-serif';
            ctx.fillText(subT, px, py + 7);
          }
        }
        ctx.restore();
        return;
      }

      // Graph 4 (Growth % Horizontal Bar): Unclipped +/- % labels inside chart bounds
      if (cid === 'k97ChartGrowthBar') {
        var metaG = chart.getDatasetMeta(0);
        var valsG = (chart.data.datasets[0] && chart.data.datasets[0].data) || [];
        ctx.font = '700 11px "Segoe UI", Roboto, Arial, sans-serif';
        ctx.textBaseline = 'middle';
        if (metaG && Array.isArray(metaG.data)) {
          for (var gi = 0; gi < metaG.data.length; gi++) {
            var vG = Number(valsG[gi]);
            if (!isFinite(vG) || vG === 0) continue;
            var elG = metaG.data[gi];
            if (!elG) continue;
            var hx = Math.round(elG.x !== undefined ? elG.x : 0);
            var hy = Math.round(elG.y !== undefined ? elG.y : 0);
            var lblG = (vG > 0 ? '+' : '') + Number(vG.toFixed(1)) + '%';
            var twG = ctx.measureText(lblG).width;

            if (vG < 0) {
              var leftPos = hx - 6;
              if (leftPos - twG < 4) {
                ctx.textAlign = 'left'; ctx.fillStyle = '#b91c1c';
                ctx.fillText(lblG, Math.max(4, hx + 6), hy);
              } else {
                ctx.textAlign = 'right'; ctx.fillStyle = '#b91c1c';
                ctx.fillText(lblG, leftPos, hy);
              }
            } else {
              if (hx + twG + 8 > chart.width - 4) {
                ctx.textAlign = 'right'; ctx.fillStyle = '#ffffff';
                ctx.fillText(lblG, hx - 6, hy);
              } else {
                ctx.textAlign = 'left'; ctx.fillStyle = '#065f46';
                ctx.fillText(lblG, hx + 6, hy);
              }
            }
          }
        }
        ctx.restore();
        return;
      }

      ctx.restore();
    } catch (e) {}
  }

  function patchChartLabelsForCatPopup101() {
    if (typeof window.Chart === 'undefined') return false;
    var p = null;
    try { if (window.Chart.registry && window.Chart.registry.plugins) p = window.Chart.registry.plugins.get('kritoDataLabelsV1652'); } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) { if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; } }
    }
    if (!p || typeof p.afterDatasetsDraw !== 'function' || p.afterDatasetsDraw._v16101) return !!p;

    var prevDraw101 = p.afterDatasetsDraw;
    p.afterDatasetsDraw = function(chart) {
      var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
      if (cid === 'k97ChartValBar' || cid === 'k97ChartQtyBar' || cid === 'k97ChartSharePie' || cid === 'k97ChartGrowthBar') {
        drawSmartCatChart101(chart, cid);
        return;
      }
      return prevDraw101.apply(this, arguments);
    };
    p.afterDatasetsDraw._v16101 = true;
    return true;
  }

  // Capture opened Category Sale context (party / unit / scope) & trigger reconciliation
  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var openBtn = t.closest('[data-k97-open-cat="1"]');
    if (openBtn) {
      lastOpenedCatCtx101 = {
        scope: openBtn.getAttribute('data-scope') || 'PARTY',
        party: openBtn.getAttribute('data-party') || '',
        unit:  openBtn.getAttribute('data-unit') || ''
      };
      setTimeout(reconcileCatSaleModalValuesAndCharts101, 70);
      setTimeout(reconcileCatSaleModalValuesAndCharts101, 240);
      return;
    }
    if (t.closest('[data-k97-dimtab]') || t.closest('[data-k97-per]')) {
      setTimeout(reconcileCatSaleModalValuesAndCharts101, 70);
      setTimeout(reconcileCatSaleModalValuesAndCharts101, 240);
      return;
    }
    setTimeout(runTableFixes101, 180);
    setTimeout(runTableFixes101, 520);
  }, true);

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637', 'renderPartySubStoresModal'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16101) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(runTableFixes101, 220);
        setTimeout(runTableFixes101, 780);
        return res;
      };
      window[fn]._v16101 = true;
    }
  });

  if (!patchChartLabelsForCatPopup101()) {
    setTimeout(patchChartLabelsForCatPopup101, 400);
    window.addEventListener('load', patchChartLabelsForCatPopup101);
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    setTimeout(runTableFixes101, 300);
    setTimeout(runTableFixes101, 950);
  }

})();

/* ===== BLOCK S070_fixCatLabelsHeroLyFullGraphBarAndBlankChartsV16102 ===== */
(function fixCatLabelsHeroLyFullGraphBarAndBlankChartsV16102() {

  if (window._kritoV16102FourFixesInstalled) return;
  window._kritoV16102FourFixesInstalled = true;

  var sp102 = new URLSearchParams(window.location.search || '');
  if (sp102.get('ba') === '1' || sp102.has('ba_unit') || sp102.has('unit_name')) return;

  var MON_NUM102 = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  if (!document.getElementById('kritoV16102Css')) {
    var stCss = document.createElement('style');
    stCss.id = 'kritoV16102Css';
    stCss.textContent = '#kritoVgHdrBarV1650.k102-hide-vgbar{display:none !important;}';
    document.head.appendChild(stCss);
  }

  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(2) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + 'k';
    return sg + '₹' + Math.round(a);
  }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM102[m[1]]) ? { mon3: m[1], monNum: MON_NUM102[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function shiftMon(pk, dy) { var p = parseMon(pk); return p ? (p.mon3 + '-' + (p.year + dy)) : ''; }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year, ey = (sy + 1) % 100;
    return sy + '-' + (ey < 10 ? ('0' + ey) : String(ey));
  }
  function shiftFy(fy, dy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return '';
    var sy = parseInt(m[1], 10) + dy, ey = (sy + 1) % 100;
    return sy + '-' + (ey < 10 ? ('0' + ey) : String(ey));
  }
  function fyMonths(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return [];
    var sy = parseInt(m[1], 10);
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getCaseEntry102(obj, key) {
    if (!obj || !key) return null;
    if (obj[key] !== undefined) return obj[key];
    var ku = normUp(key), ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) { if (normUp(ks[i]) === ku) return obj[ks[i]]; }
    return null;
  }
  function getBrandBucket102() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    return null;
  }

  // =========================================================================
  // FIX 1: SHOW 100% OF CY + LY LABELS ON GRAPH 1 & GRAPH 2 (NEVER SKIP ANY!)
  // =========================================================================
  function drawAllCatBarLabelsNoSkip102(chart, isVal) {
    try {
      var ctx = chart.ctx;
      if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;

      ctx.save();
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.font = isVal
        ? '700 9.5px "Segoe UI", Roboto, -apple-system, Arial, sans-serif'
        : '700 10.5px "Segoe UI", Roboto, -apple-system, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';

      var placed = [];
      for (var dIdx = 0; dIdx < chart.data.datasets.length; dIdx++) {
        var meta = chart.getDatasetMeta(dIdx);
        if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
        var vals = chart.data.datasets[dIdx].data || [];
        var xNudge = (chart.data.datasets.length >= 2) ? (dIdx === 0 ? -2 : 2) : 0;

        for (var i = 0; i < meta.data.length; i++) {
          var rawV = Number(vals[i]);
          if (!isFinite(rawV) || rawV <= 0) continue;
          var el = meta.data[i];
          if (!el) continue;

          var bx = Math.round((el.x !== undefined ? el.x : 0) + xNudge);
          var by = Math.round(el.y !== undefined ? el.y : 0);
          var lbl = isVal ? fmtShortI(rawV) : fmtQ(rawV);
          var tw = ctx.measureText(lbl).width + 3;
          var drawY = Math.max(12, by - 4);
          var x1 = bx - tw / 2, x2 = bx + tw / 2;

          var tries = 0;
          while (tries < 3) {
            var hit = false;
            for (var p = 0; p < placed.length; p++) {
              var b = placed[p];
              if (x1 < b.x2 && x2 > b.x1 && Math.abs(drawY - b.y) < 11) { hit = true; break; }
            }
            if (!hit) break;
            drawY = Math.max(10, drawY - 12);
            tries++;
          }

          placed.push({ x1: x1, x2: x2, y: drawY });
          ctx.fillStyle = (dIdx === 1 && isVal) ? '#047857' : '#0f172a';
          ctx.fillText(lbl, bx, drawY);
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function patchCatBarLabelsAndPadding102() {
    if (typeof window.Chart === 'undefined') return false;
    var p = null;
    try { if (window.Chart.registry && window.Chart.registry.plugins) p = window.Chart.registry.plugins.get('kritoDataLabelsV1652'); } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) { if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; } }
    }
    if (!p || typeof p.afterDatasetsDraw !== 'function') return false;

    if (!p.beforeLayout || !p.beforeLayout._v16102) {
      var prevLayout102 = p.beforeLayout;
      p.beforeLayout = function(chart) {
        if (typeof prevLayout102 === 'function') prevLayout102.apply(this, arguments);
        try {
          var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
          if (cid === 'k97ChartValBar' || cid === 'k97ChartQtyBar') {
            if (!chart.options.layout) chart.options.layout = {};
            if (!chart.options.layout.padding || typeof chart.options.layout.padding !== 'object') {
              chart.options.layout.padding = { top: 34, right: 10, bottom: 0, left: 0 };
            } else if ((chart.options.layout.padding.top || 0) < 34) {
              chart.options.layout.padding.top = 34;
            }
          }
        } catch (e) {}
      };
      p.beforeLayout._v16102 = true;
    }

    if (!p.afterDatasetsDraw._v16102) {
      var prevDraw102 = p.afterDatasetsDraw;
      p.afterDatasetsDraw = function(chart) {
        var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
        if (cid === 'k97ChartValBar') {
          drawAllCatBarLabelsNoSkip102(chart, true);
          return;
        }
        if (cid === 'k97ChartQtyBar') {
          drawAllCatBarLabelsNoSkip102(chart, false);
          return;
        }
        return prevDraw102.apply(this, arguments);
      };
      p.afterDatasetsDraw._v16102 = true;
    }
    return true;
  }

  // =========================================================================
  // FIX 2: HERO 4 KPI CARDS — POPULATE "Curr Mth LY (Full ...)" & "Curr Yr LY (Full ...)"
  // =========================================================================
  function getActiveFilters102() {
    var clusterUp = '', partyLow = '';
    try {
      var gf = window._kritoGlobalFilterV1637;
      if (gf) {
        if (gf.cluster) clusterUp = String(gf.cluster).trim().toUpperCase();
        if (gf.party) partyLow = String(gf.party).trim().toLowerCase();
      }
    } catch (e) {}
    return { clusterUp: clusterUp, partyLow: partyLow };
  }

  function getAllowedSetForHeroHdr102(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s instanceof Set && s.size > 0) return s;
    }
    try {
      if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues) {
        var arr = getCaseEntry102(ACTIVE_LINK.allowedHeaderValues, headerName);
        if (Array.isArray(arr) && arr.length > 0) {
          var out = new Set();
          arr.forEach(function(v) { out.add(normUp(v)); });
          return out;
        }
      }
    } catch (e) {}
    return null;
  }

  function isValAllowed102(valStr, allowSet) {
    var u = normUp(valStr);
    if (allowSet instanceof Set) return allowSet.has(u);
    return u.indexOf('PROMO') === -1;
  }

  function sumPeriodHero102(pObj, headerName, flt) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!pObj) return out;
    var hasFilter = !!(flt && (flt.clusterUp || flt.partyLow));

    function sumFull() {
      var f = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
      if (!hasFilter && pObj.grandTotal) {
        f.qty = Number(pObj.grandTotal.qty) || 0; f.net = Number(pObj.grandTotal.net) || 0;
        f.mrp = Number(pObj.grandTotal.mrp) || 0; f.disc = Number(pObj.grandTotal.disc) || 0;
        f.hasData = (f.qty > 0 || f.net > 0 || f.mrp > 0);
        return f;
      }
      if (Array.isArray(pObj.stores)) {
        for (var i = 0; i < pObj.stores.length; i++) {
          var s = pObj.stores[i];
          if (!s) continue;
          if (flt.clusterUp && normUp(s.manager) !== flt.clusterUp) continue;
          if (flt.partyLow && String(s.party || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
          f.qty += Number(s.qty) || 0; f.net += Number(s.net) || 0;
          f.mrp += Number(s.mrp) || 0; f.disc += Number(s.disc) || 0;
          f.hasData = true;
        }
      }
      return f;
    }

    if (!headerName || headerName === 'ALL_WITH_PROMO') return sumFull();
    var aObj = pObj.attributes ? getCaseEntry102(pObj.attributes, headerName) : null;
    if (!aObj) return sumFull();

    var allowSet = getAllowedSetForHeroHdr102(headerName);
    if (!hasFilter && aObj.totalsMetrics) {
      var ks = Object.keys(aObj.totalsMetrics);
      for (var i = 0; i < ks.length; i++) {
        var v = ks[i];
        if (!isValAllowed102(v, allowSet)) continue;
        var m = aObj.totalsMetrics[v];
        if (!Array.isArray(m)) continue;
        out.qty += Number(m[0]) || 0; out.net += Number(m[1]) || 0;
        out.mrp += Number(m[2]) || 0; out.disc += Number(m[3]) || 0;
        if (out.qty > 0 || out.net > 0) out.hasData = true;
      }
      if (out.hasData) return out;
    }

    if (Array.isArray(pObj.stores) && aObj.byStore) {
      for (var si = 0; si < pObj.stores.length; si++) {
        var st = pObj.stores[si];
        if (!st) continue;
        if (flt.clusterUp && normUp(st.manager) !== flt.clusterUp) continue;
        if (flt.partyLow && String(st.party || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
        var sMap = getCaseEntry102(aObj.byStore, st.party);
        if (!sMap) continue;
        var pq = 0, vks = Object.keys(sMap);
        for (var j = 0; j < vks.length; j++) {
          if (isValAllowed102(vks[j], allowSet)) pq += Number(sMap[vks[j]]) || 0;
        }
        var totQ = Number(st.qty) || 0;
        if (pq > 0 && totQ > 0) {
          var ratio = Math.min(1, pq / totQ);
          out.qty += pq; out.net += (Number(st.net) || 0) * ratio;
          out.mrp += (Number(st.mrp) || 0) * ratio; out.disc += (Number(st.disc) || 0) * ratio;
          out.hasData = true;
        }
      }
      if (out.hasData) {
        out.qty = Math.round(out.qty); out.net = Math.round(out.net);
        out.mrp = Math.round(out.mrp); out.disc = Math.round(out.disc);
        return out;
      }
    }
    return sumFull();
  }

  function sumFyAllMonthsHero102(ds, fyKey, headerName, flt) {
    var acc = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!ds || !fyKey) return acc;
    var ms = fyMonths(fyKey);
    for (var i = 0; i < ms.length; i++) {
      if (!ds[ms[i]]) continue;
      var part = sumPeriodHero102(ds[ms[i]], headerName, flt);
      if (part.hasData) {
        acc.qty += part.qty; acc.net += part.net; acc.mrp += part.mrp; acc.disc += part.disc;
        acc.hasData = true;
      }
    }
    if (!acc.hasData && ds['FULL_FY::' + fyKey]) {
      return sumPeriodHero102(ds['FULL_FY::' + fyKey], headerName, flt);
    }
    return acc;
  }

  function pctBadgeHero102(curV, lyV) {
    if (!lyV) {
      return curV > 0
        ? '<span class="krito-ly4-pct-v1648 is-new">★ NEW</span>'
        : '<span class="krito-ly4-pct-v1648 is-na">-</span>';
    }
    var p = ((curV - lyV) / Math.abs(lyV)) * 100;
    return '<span class="krito-ly4-pct-v1648 ' + (p >= 0 ? 'is-up' : 'is-dn') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }

  function fixHeroBlankFullLyRows102() {
    var wraps = document.querySelectorAll('.krito-ly4-wrap-v1648');
    if (wraps.length === 0) return;

    var ds = getBrandBucket102();
    var activeM = (typeof ACTIVE_MONTH !== 'undefined') ? String(ACTIVE_MONTH || '') : '';
    if (!ds || !activeM) return;

    var refMonth = parseMon(activeM) ? activeM : '';
    var refFy = refMonth ? monToFy(refMonth) : (activeM.indexOf('FULL_FY::') === 0 ? activeM.slice(9) : '');
    if (!refMonth && refFy) {
      var fms = fyMonths(refFy);
      for (var i = fms.length - 1; i >= 0; i--) { if (ds[fms[i]]) { refMonth = fms[i]; break; } }
    }
    if (!refMonth || !refFy) return;

    var lyMonth = shiftMon(refMonth, -1);
    var lyFy = shiftFy(refFy, -1);
    var hdrSel = document.getElementById('kritoHeroHdrSelV1649');
    var headerName = (hdrSel && hdrSel.value) ? hdrSel.value : 'Master_GROUP NAME5';
    var flt = getActiveFilters102();

    var curMthFull = sumPeriodHero102(ds[refMonth], headerName, flt);
    var lyMthFull  = sumPeriodHero102(ds[lyMonth], headerName, flt);
    var curYrFull  = sumFyAllMonthsHero102(ds, refFy, headerName, flt);
    var lyYrFull   = sumFyAllMonthsHero102(ds, lyFy, headerName, flt);

    for (var w = 0; w < wraps.length; w++) {
      var card = wraps[w].parentElement;
      if (!card) continue;
      var kt = (card.textContent || '').toUpperCase();
      var mKey = card.getAttribute('data-khm55-metric') || '';
      if (!mKey) {
        if (kt.indexOf('DISCOUNT') !== -1) mKey = 'disc';
        else if (kt.indexOf('TOTAL MRP') !== -1) mKey = 'mrp';
        else if (kt.indexOf('VALUE') !== -1) mKey = 'net';
        else if (kt.indexOf('QTY') !== -1) mKey = 'qty';
      }
      if (!mKey) continue;
      var fmt = (mKey === 'qty') ? fmtQ : fmtI;

      var rows = wraps[w].querySelectorAll('.krito-ly4-row-v1648');
      for (var r = 0; r < rows.length; r++) {
        var lblEl = rows[r].querySelector('.krito-ly4-lbl-v1648');
        var rightEl = rows[r].querySelector('.krito-ly4-right-v1648');
        if (!lblEl || !rightEl) continue;
        var lTxt = (lblEl.textContent || '').toUpperCase();

        if (lTxt.indexOf('CURR MTH LY') !== -1 && lTxt.indexOf('FULL') !== -1 && lyMthFull.hasData) {
          var wantM = '<span class="krito-ly4-val-v1648">' + fmt(lyMthFull[mKey]) + '</span>' + pctBadgeHero102(curMthFull[mKey], lyMthFull[mKey]);
          if (rightEl.innerHTML !== wantM) rightEl.innerHTML = wantM;
        } else if (lTxt.indexOf('CURR YR LY') !== -1 && lTxt.indexOf('FULL') !== -1 && lyYrFull.hasData) {
          var wantY = '<span class="krito-ly4-val-v1648">' + fmt(lyYrFull[mKey]) + '</span>' + pctBadgeHero102(curYrFull[mKey], lyYrFull[mKey]);
          if (rightEl.innerHTML !== wantY) rightEl.innerHTML = wantY;
        }
      }
    }
  }

  // =========================================================================
  // FIX 3: KEEP "📊 Graph Header Filter" STRICTLY INSIDE VISUAL GRAPH VIEW ONLY
  // =========================================================================
  function fixMisplacedGraphHeaderBar102() {
    var bar = document.getElementById('kritoVgHdrBarV1650');
    if (!bar) return;

    var isGraphMode = (typeof VIEW_MODE !== 'undefined' && VIEW_MODE === 'GRAPHS');
    var mainChart = document.getElementById('chartMonthComparison') || document.querySelector('#appRoot .charts-grid canvas');

    if (!isGraphMode || !mainChart) {
      bar.classList.add('k102-hide-vgbar');
      return;
    }

    var chartsGrid = mainChart.closest('.charts-grid') || mainChart.closest('.chart-card');
    if (chartsGrid && chartsGrid.parentElement) {
      if (bar.nextElementSibling !== chartsGrid) {
        chartsGrid.parentElement.insertBefore(bar, chartsGrid);
      }
      bar.classList.remove('k102-hide-vgbar');
    } else {
      bar.classList.add('k102-hide-vgbar');
    }
  }

  // =========================================================================
  // FIX 4: ANTI-BLANK CHART GUARD (PREVENTS CHARTS GOING BLANK ON TAB/MODAL SWITCH)
  // =========================================================================
  function installAntiBlankChartProtectors102() {
    if (typeof window.Chart === 'undefined' || !window.Chart.prototype) return false;
    var proto = window.Chart.prototype;

    if (typeof proto.update === 'function' && !proto.update._v16102) {
      var prevUpd102 = proto.update;
      proto.update = function() {
        if (this && this.canvas && (this.canvas.width === 0 || this.canvas.height === 0)) {
          this._k100LastSig = '';
          this._k100LastUpdMs = 0;
          this._k100LastW = 0;
          this._k100LastH = 0;
        }
        return prevUpd102.apply(this, arguments);
      };
      proto.update._v16102 = true;
    }
    return true;
  }

  function isCanvasCompletelyBlank102(cv) {
    try {
      if (!cv || cv.width < 10 || cv.height < 10) return true;
      var ctx = cv.getContext('2d');
      if (!ctx) return false;
      var w = cv.width, h = cv.height;
      var pts = [
        [Math.floor(w * 0.25), Math.floor(h * 0.5)],
        [Math.floor(w * 0.5),  Math.floor(h * 0.5)],
        [Math.floor(w * 0.75), Math.floor(h * 0.5)],
        [Math.floor(w * 0.5),  Math.floor(h * 0.25)],
        [Math.floor(w * 0.5),  Math.floor(h * 0.75)]
      ];
      for (var i = 0; i < pts.length; i++) {
        var d = ctx.getImageData(pts[i][0], pts[i][1], 1, 1).data;
        if (d[3] > 0) return false;
      }
      var strip = ctx.getImageData(0, Math.floor(h * 0.5), w, 1).data;
      for (var j = 3; j < strip.length; j += 16) {
        if (strip[j] > 0) return false;
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function healAnyBlankVisibleCharts102() {
    if (typeof window.Chart === 'undefined' || typeof window.Chart.getChart !== 'function') return;
    var canvases = document.querySelectorAll('canvas');
    for (var i = 0; i < canvases.length; i++) {
      var cv = canvases[i];
      if (!cv || cv.offsetParent === null) continue;
      var ch = window.Chart.getChart(cv);
      if (!ch || !ch.data || !Array.isArray(ch.data.datasets) || ch.data.datasets.length === 0) continue;

      var hasAnyNonZero = ch.data.datasets.some(function(ds) {
        return Array.isArray(ds.data) && ds.data.some(function(v) { return Number(v) !== 0 && isFinite(Number(v)); });
      });
      if (!hasAnyNonZero) continue;

      var rect = cv.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) continue;

      if (cv.width < 10 || cv.height < 10 || isCanvasCompletelyBlank102(cv)) {
        try {
          ch._k100LastSig = '';
          ch._k100LastUpdMs = 0;
          ch._k100LastW = 0;
          ch._k100LastH = 0;
          ch.resize();
          ch.update('none');
          if (typeof ch.draw === 'function') ch.draw();
        } catch (e) {}
      }
    }
  }

  function runAll102() {
    patchCatBarLabelsAndPadding102();
    installAntiBlankChartProtectors102();
    fixMisplacedGraphHeaderBar102();
    fixHeroBlankFullLyRows102();
    healAnyBlankVisibleCharts102();
  }

  document.addEventListener('click', function() {
    setTimeout(runAll102, 120);
    setTimeout(runAll102, 420);
  }, true);

  document.addEventListener('change', function() {
    setTimeout(runAll102, 140);
    setTimeout(runAll102, 450);
  }, true);

  window.addEventListener('resize', function() {
    setTimeout(healAnyBlankVisibleCharts102, 180);
  });

  ['renderApp', 'applyHeroHeaderConnectedLyV1649', 'runAllV1650', 'syncVisualGraphsTrueQtyAndHdV1652', 'mountLiveDashboardCharts'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16102) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(runAll102, 110);
        setTimeout(runAll102, 380);
        return res;
      };
      window[fn]._v16102 = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    setTimeout(runAll102, 180);
    setTimeout(runAll102, 650);
  }
  window.addEventListener('load', function() { setTimeout(runAll102, 300); });

})();

/* ===== BLOCK S071_installCatSaleGraphExpandButtonV16103A ===== */
(function installCatSaleGraphExpandButtonV16103A() {

  if (window._kritoV16103AGraphExpandInstalled) return;
  window._kritoV16103AGraphExpandInstalled = true;

  var sp103 = new URLSearchParams(window.location.search || '');
  if (sp103.get('ba') === '1' || sp103.has('ba_unit') || sp103.has('unit_name')) return;

  if (!document.getElementById('kritoV16103AGraphExpandCss')) {
    var st = document.createElement('style');
    st.id = 'kritoV16103AGraphExpandCss';
    st.textContent = [
      '.k103-chart-head{display:flex;align-items:center;justify-content:space-between;gap:8px;}',
      '.k103-exp-btn{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:7px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11px;font-weight:800;cursor:pointer;transition:0.15s;flex-shrink:0;white-space:nowrap;}',
      '.k103-exp-btn:hover{background:#4f46e5;color:#ffffff;border-color:#4338ca;box-shadow:0 3px 8px rgba(79,70,229,0.28);}',
      '#kritoCatChartExpandRootV16103{position:fixed;inset:0;z-index:100120;display:none;align-items:center;justify-content:center;background:rgba(15,23,42,0.78);backdrop-filter:blur(3px);padding:18px;}',
      '#kritoCatChartExpandRootV16103.is-open{display:flex;}',
      '.k103-exp-card{width:95vw;height:88vh;max-width:1540px;background:#ffffff;border-radius:16px;border:2px solid #cbd5e1;box-shadow:0 24px 60px rgba(0,0,0,0.45);display:flex;flex-direction:column;overflow:hidden;}',
      '.k103-exp-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;background:linear-gradient(135deg,#0f172a,#1e293b);color:#ffffff;flex-shrink:0;}',
      '.k103-exp-title{font-size:16px;font-weight:900;color:#ffffff;}',
      '.k103-exp-sub{font-size:11.5px;color:#cbd5e1;margin-top:2px;font-weight:700;}',
      '.k103-exp-close{background:#ef4444;color:#ffffff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:900;cursor:pointer;flex-shrink:0;}',
      '.k103-exp-close:hover{background:#dc2626;}',
      '.k103-exp-body{flex:1;min-height:0;padding:18px 22px 20px 22px;background:#ffffff;position:relative;}',
      '.k103-exp-canvas-wrap{position:relative;width:100%;height:100%;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var expRoot = document.getElementById('kritoCatChartExpandRootV16103');
  if (!expRoot) {
    expRoot = document.createElement('div');
    expRoot.id = 'kritoCatChartExpandRootV16103';
    document.body.appendChild(expRoot);
  }

  var EXPANDED_CHART_103 = null;
  var EXPANDED_SRC_ID_103 = '';

  function esc103(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function fmtQ103(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI103(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShortI103(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(2) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + 'k';
    return sg + '₹' + Math.round(a);
  }

  function drawRoundedPill103(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawExpandedChartLabels103(chart, srcId) {
    try {
      var ctx = chart.ctx;
      if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;
      ctx.save();
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      if (srcId === 'k97ChartValBar' || srcId === 'k97ChartQtyBar') {
        var isVal = (srcId === 'k97ChartValBar');
        ctx.font = '700 12.5px "Segoe UI", Roboto, -apple-system, Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        var placed = [];

        for (var dIdx = 0; dIdx < chart.data.datasets.length; dIdx++) {
          var meta = chart.getDatasetMeta(dIdx);
          if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
          var vals = chart.data.datasets[dIdx].data || [];
          var xNudge = (chart.data.datasets.length >= 2) ? (dIdx === 0 ? -2 : 2) : 0;

          for (var i = 0; i < meta.data.length; i++) {
            var rawV = Number(vals[i]);
            if (!isFinite(rawV) || rawV <= 0) continue;
            var el = meta.data[i];
            if (!el) continue;
            var bx = Math.round((el.x !== undefined ? el.x : 0) + xNudge);
            var by = Math.round(el.y !== undefined ? el.y : 0);
            var lbl = isVal ? fmtShortI103(rawV) : fmtQ103(rawV);
            var tw = ctx.measureText(lbl).width + 4;
            var drawY = Math.max(14, by - 5);
            var x1 = bx - tw / 2, x2 = bx + tw / 2;

            var tries = 0;
            while (tries < 3) {
              var hit = false;
              for (var p = 0; p < placed.length; p++) {
                var b = placed[p];
                if (x1 < b.x2 && x2 > b.x1 && Math.abs(drawY - b.y) < 14) { hit = true; break; }
              }
              if (!hit) break;
              drawY = Math.max(12, drawY - 15);
              tries++;
            }
            placed.push({ x1: x1, x2: x2, y: drawY });
            ctx.fillStyle = (dIdx === 1 && isVal) ? '#047857' : '#0f172a';
            ctx.fillText(lbl, bx, drawY);
          }
        }
        ctx.restore();
        return;
      }

      if (srcId === 'k97ChartSharePie') {
        var metaP = chart.getDatasetMeta(0);
        var valsP = (chart.data.datasets[0] && chart.data.datasets[0].data) || [];
        var totalP = valsP.reduce(function(a, x) { return a + Math.abs(Number(x) || 0); }, 0) || 1;
        if (metaP && Array.isArray(metaP.data)) {
          for (var pi = 0; pi < metaP.data.length; pi++) {
            var vP = Number(valsP[pi]) || 0, elP = metaP.data[pi];
            if (!elP || vP <= 0) continue;
            var sweep = Math.abs((elP.endAngle || 0) - (elP.startAngle || 0));
            if (sweep < 0.22) continue;
            var pos = (typeof elP.tooltipPosition === 'function') ? elP.tooltipPosition() : { x: elP.x, y: elP.y };
            var px = Math.round(pos.x), py = Math.round(pos.y);
            var mainT = fmtShortI103(vP), subT = ((vP / totalP) * 100).toFixed(1) + '%';
            ctx.font = '700 13px "Segoe UI", Roboto, Arial, sans-serif';
            var w1 = ctx.measureText(mainT).width;
            ctx.font = '600 11.5px "Segoe UI", Roboto, Arial, sans-serif';
            var w2 = ctx.measureText(subT).width;
            var pw = Math.ceil(Math.max(w1, w2)) + 14, ph = 34;

            ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
            drawRoundedPill103(ctx, Math.round(px - pw / 2), Math.round(py - ph / 2), pw, ph, 6);
            ctx.fill();
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillStyle = '#ffffff'; ctx.font = '700 13px "Segoe UI", Roboto, Arial, sans-serif';
            ctx.fillText(mainT, px, py - 7);
            ctx.fillStyle = '#e2e8f0'; ctx.font = '600 11.5px "Segoe UI", Roboto, Arial, sans-serif';
            ctx.fillText(subT, px, py + 8);
          }
        }
        ctx.restore();
        return;
      }

      if (srcId === 'k97ChartGrowthBar') {
        var metaG = chart.getDatasetMeta(0);
        var valsG = (chart.data.datasets[0] && chart.data.datasets[0].data) || [];
        ctx.font = '700 13px "Segoe UI", Roboto, Arial, sans-serif';
        ctx.textBaseline = 'middle';
        if (metaG && Array.isArray(metaG.data)) {
          for (var gi = 0; gi < metaG.data.length; gi++) {
            var vG = Number(valsG[gi]);
            if (!isFinite(vG) || vG === 0) continue;
            var elG = metaG.data[gi];
            if (!elG) continue;
            var hx = Math.round(elG.x !== undefined ? elG.x : 0);
            var hy = Math.round(elG.y !== undefined ? elG.y : 0);
            var lblG = (vG > 0 ? '+' : '') + Number(vG.toFixed(1)) + '%';
            var twG = ctx.measureText(lblG).width;
            if (vG < 0) {
              var lp = hx - 8;
              if (lp - twG < 6) { ctx.textAlign = 'left'; ctx.fillStyle = '#b91c1c'; ctx.fillText(lblG, Math.max(6, hx + 8), hy); }
              else { ctx.textAlign = 'right'; ctx.fillStyle = '#b91c1c'; ctx.fillText(lblG, lp, hy); }
            } else if (hx + twG + 10 > chart.width - 6) {
              ctx.textAlign = 'right'; ctx.fillStyle = '#ffffff'; ctx.fillText(lblG, hx - 8, hy);
            } else {
              ctx.textAlign = 'left'; ctx.fillStyle = '#065f46'; ctx.fillText(lblG, hx + 8, hy);
            }
          }
        }
        ctx.restore();
        return;
      }

      ctx.restore();
    } catch (e) {}
  }

  function patchPluginForExpandedCanvas103() {
    if (typeof window.Chart === 'undefined') return;
    var p = null;
    try { if (window.Chart.registry && window.Chart.registry.plugins) p = window.Chart.registry.plugins.get('kritoDataLabelsV1652'); } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) { if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; } }
    }
    if (!p || typeof p.afterDatasetsDraw !== 'function' || p.afterDatasetsDraw._v16103A) return;
    var prevDraw = p.afterDatasetsDraw;
    p.afterDatasetsDraw = function(chart) {
      if (chart && chart.canvas && chart.canvas.id === 'k103ExpandedChartCanvas') {
        drawExpandedChartLabels103(chart, EXPANDED_SRC_ID_103);
        return;
      }
      return prevDraw.apply(this, arguments);
    };
    p.afterDatasetsDraw._v16103A = true;
  }

  window.closeCatChartExpandV16103 = function() {
    if (EXPANDED_CHART_103) { try { EXPANDED_CHART_103.destroy(); } catch (e) {} EXPANDED_CHART_103 = null; }
    EXPANDED_SRC_ID_103 = '';
    expRoot.classList.remove('is-open');
    expRoot.innerHTML = '';
  };

  function openExpandedCatChart103(canvasId, chartTitle) {
    if (typeof window.Chart === 'undefined' || typeof window.Chart.getChart !== 'function') return;
    var srcChart = window.Chart.getChart(canvasId);
    if (!srcChart || !srcChart.data) return;

    patchPluginForExpandedCanvas103();
    if (EXPANDED_CHART_103) { try { EXPANDED_CHART_103.destroy(); } catch (e) {} EXPANDED_CHART_103 = null; }
    EXPANDED_SRC_ID_103 = canvasId;

    var catHead = document.querySelector('#kritoCatSaleModalRootV1697 .fs-modal-head');
    var subText = '';
    if (catHead) {
      var divs = catHead.querySelectorAll('div');
      var parts = [];
      for (var i = 0; i < divs.length; i++) {
        if (divs[i].children.length <= 2 && divs[i].textContent) {
          var tx = divs[i].textContent.trim();
          if (tx && parts.indexOf(tx) === -1) parts.push(tx);
        }
      }
      subText = parts.slice(0, 2).join('  •  ');
    }

    expRoot.innerHTML =
      '<div class="k103-exp-card">' +
        '<div class="k103-exp-top">' +
          '<div>' +
            '<div class="k103-exp-title">' + esc103(chartTitle || 'Expanded Graph') + '</div>' +
            (subText ? ('<div class="k103-exp-sub">' + esc103(subText) + '</div>') : '') +
          '</div>' +
          '<button type="button" class="k103-exp-close" onclick="window.closeCatChartExpandV16103()">✖ Close</button>' +
        '</div>' +
        '<div class="k103-exp-body">' +
          '<div class="k103-exp-canvas-wrap"><canvas id="k103ExpandedChartCanvas"></canvas></div>' +
        '</div>' +
      '</div>';
    expRoot.classList.add('is-open');

    var srcType = (srcChart.config && srcChart.config.type) ? srcChart.config.type : 'bar';
    var clonedData = {
      labels: Array.isArray(srcChart.data.labels) ? srcChart.data.labels.slice() : [],
      datasets: (srcChart.data.datasets || []).map(function(ds) {
        return {
          label: ds.label,
          data: Array.isArray(ds.data) ? ds.data.slice() : [],
          backgroundColor: Array.isArray(ds.backgroundColor) ? ds.backgroundColor.slice() : ds.backgroundColor,
          borderColor: ds.borderColor,
          borderWidth: ds.borderWidth,
          borderRadius: ds.borderRadius || 6
        };
      })
    };

    var opts = {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 220, easing: 'easeOutQuart' },
      layout: { padding: { top: 38, right: 64, bottom: 10, left: (canvasId === 'k97ChartGrowthBar' ? 54 : 12) } },
      plugins: {
        legend: {
          display: canvasId !== 'k97ChartGrowthBar',
          position: srcType === 'doughnut' ? 'right' : 'top',
          labels: { font: { size: 13, weight: '700' }, boxWidth: 16, padding: 14 }
        },
        tooltip: {
          titleFont: { size: 13 },
          bodyFont: { size: 13 },
          callbacks: {
            label: function(ctx) {
              if (canvasId === 'k97ChartValBar') return (ctx.dataset.label || '') + ': ' + fmtI103(ctx.parsed.y);
              if (canvasId === 'k97ChartQtyBar') return (ctx.dataset.label || '') + ': ' + fmtQ103(ctx.parsed.y) + ' Pcs';
              if (canvasId === 'k97ChartSharePie') return (ctx.label || '') + ': ' + fmtI103(ctx.parsed);
              if (canvasId === 'k97ChartGrowthBar') return 'Growth vs LY: ' + (ctx.parsed.x >= 0 ? '+' : '') + ctx.parsed.x + '%';
              return (ctx.dataset.label || '') + ': ' + ctx.parsed;
            }
          }
        }
      }
    };

    if (srcType === 'doughnut') {
      opts.cutout = '52%';
    } else if (canvasId === 'k97ChartGrowthBar') {
      opts.indexAxis = 'y';
      opts.scales = {
        x: { ticks: { font: { size: 12, weight: '700' }, callback: function(v) { return v + '%'; } } },
        y: { ticks: { font: { size: 12.5, weight: '700' } } }
      };
    } else {
      opts.scales = {
        x: { ticks: { font: { size: 12, weight: '700' } } },
        y: {
          beginAtZero: true,
          ticks: {
            font: { size: 12, weight: '700' },
            callback: function(v) { return (canvasId === 'k97ChartValBar') ? fmtShortI103(v) : fmtQ103(v); }
          }
        }
      };
    }

    var cv = document.getElementById('k103ExpandedChartCanvas');
    if (cv) {
      EXPANDED_CHART_103 = new window.Chart(cv.getContext('2d'), {
        type: srcType,
        data: clonedData,
        options: opts
      });
    }
  }

  function mountExpandButtonsOnCatCharts103() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.firstElementChild) return;
    var boxes = root.querySelectorAll('.k97-chart-box');
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      if (box.querySelector('.k103-exp-btn')) continue;
      var titleEl = box.querySelector('.k97-chart-title');
      var cv = box.querySelector('canvas');
      if (!titleEl || !cv || !cv.id) continue;

      var head = document.createElement('div');
      head.className = 'k103-chart-head';
      titleEl.parentElement.insertBefore(head, titleEl);
      head.appendChild(titleEl);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'k103-exp-btn';
      btn.setAttribute('data-k103-exp-canvas', cv.id);
      btn.setAttribute('data-k103-exp-title', titleEl.textContent || '');
      btn.title = 'Expand Graph to Full Screen';
      btn.textContent = '⛶ Expand';
      head.appendChild(btn);
    }
  }

  expRoot.addEventListener('click', function(ev) {
    if (ev.target === expRoot) window.closeCatChartExpandV16103();
  });

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var expBtn = t.closest('[data-k103-exp-canvas]');
    if (expBtn) {
      ev.preventDefault(); ev.stopPropagation();
      openExpandedCatChart103(expBtn.getAttribute('data-k103-exp-canvas'), expBtn.getAttribute('data-k103-exp-title'));
      return;
    }
    if (t.closest('[data-k97-open-cat="1"]') || t.closest('[data-k97-dimtab]') || t.closest('[data-k97-per]')) {
      setTimeout(mountExpandButtonsOnCatCharts103, 50);
      setTimeout(mountExpandButtonsOnCatCharts103, 200);
    }
  }, true);

  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'k97CatSearchInp') {
      setTimeout(mountExpandButtonsOnCatCharts103, 50);
    }
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && expRoot.classList.contains('is-open')) {
      ev.stopImmediatePropagation();
      window.closeCatChartExpandV16103();
    }
  }, true);

})();

/* ===== BLOCK S072_fixMultiTypeSubrowAlignmentSellOutRollupAndTopTotalV16103B ===== */
(function fixMultiTypeSubrowAlignmentSellOutRollupAndTopTotalV16103B() {

  if (window._kritoV16103BMultiTypeAlignInstalled) return;
  window._kritoV16103BMultiTypeAlignInstalled = true;

  var sp103B = new URLSearchParams(window.location.search || '');
  if (sp103B.get('ba') === '1' || sp103B.has('ba_unit') || sp103B.has('unit_name')) return;

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var TYPE_LABELS = {
    TERTIARY: 'TERTIARY', STOCK: 'STOCK', SELL_OUT: 'SELL OUT',
    BRAND_ORDER: 'BRAND ORDER', PAYMENT_COLL: 'PAYMENT COLL', TARGET_SHEET: 'TARGET SHEET'
  };

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s).replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/g, '').replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function daysInMonth(yr, mon1) { return new Date(yr, mon1, 0).getDate(); }
  function parseNumTxt(txt) {
    var s = String(txt || '').replace(/[₹,\s]/g, '');
    var n = parseFloat(s);
    return isNaN(n) ? 0 : n;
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
  function shiftMon(pk, dy) { var p = parseMon(pk); return p ? (p.mon3 + '-' + (p.year + dy)) : ''; }
  function shiftFy(fy, dy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return '';
    var sy = parseInt(m[1], 10) + dy;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fyMonths(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return [];
    var sy = parseInt(m[1], 10);
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function growthBadge(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function getYesterdayCutoff(refMonth) {
    var p = parseMon(refMonth);
    if (!p) return { day: 31, totalDays: 31, isClosed: true };
    var totalDays = daysInMonth(p.year, p.monNum);
    var now = new Date();
    var nowY = now.getFullYear(), nowM = now.getMonth() + 1, nowD = now.getDate();
    if (p.year < nowY || (p.year === nowY && p.monNum < nowM)) return { day: totalDays, totalDays: totalDays, isClosed: true };
    var day = (p.year === nowY && p.monNum === nowM) ? Math.max(1, Math.min(nowD - 1, totalDays)) : 1;
    return { day: day, totalDays: totalDays, isClosed: false };
  }
  function getBrandBucket(typeKey) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = typeKey || (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE ? ACTIVE_DATA_TYPE : 'TERTIARY');
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    return null;
  }
  function getCleanTh(th) {
    if (!th) return '';
    var raw = th.getAttribute('data-k97-key') || th.getAttribute('data-k96-key') || th.getAttribute('data-orig-title-v1624') || th.getAttribute('data-orig-title-v1626') || th.textContent || '';
    return raw.replace(/❄️|Frozen|Freeze|📌/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
  }

  function buildUnitToParentPartyMap103() {
    var byUp = {}, byCp = {};
    var tertDs = getBrandBucket('TERTIARY');
    if (!tertDs) return { byUp: byUp, byCp: byCp };
    Object.keys(tertDs).forEach(function(pk) {
      var pObj = tertDs[pk];
      if (!pObj || !Array.isArray(pObj.stores)) return;
      for (var i = 0; i < pObj.stores.length; i++) {
        var st = pObj.stores[i];
        if (!st || !st.party) continue;
        var pName = st.party, pUp = normUp(pName), pCp = comp(pName);
        if (!byUp[pUp]) byUp[pUp] = pName;
        if (pCp && !byCp[pCp]) byCp[pCp] = pName;
        if (Array.isArray(st.subStores)) {
          for (var j = 0; j < st.subStores.length; j++) {
            var su = st.subStores[j];
            if (!su || !su.store) continue;
            var uUp = normUp(su.store), uCp = comp(su.store);
            if (!byUp[uUp]) byUp[uUp] = pName;
            if (uCp && !byCp[uCp]) byCp[uCp] = pName;
          }
        }
      }
    });
    return { byUp: byUp, byCp: byCp };
  }

  function resolveParentName103(rawName, unitMap, doRollup) {
    if (!rawName) return '';
    if (!doRollup || !unitMap) return rawName;
    var u = normUp(rawName);
    if (unitMap.byUp[u]) return unitMap.byUp[u];
    var c = comp(rawName);
    if (c && unitMap.byCp[c]) return unitMap.byCp[c];
    return rawName;
  }

  function addIntoMap103(target, pName, rec) {
    if (!pName || !rec) return;
    var u = normUp(pName), st = stripBrand(pName), cp = comp(pName);
    if (!target.byUp[u]) {
      target.byUp[u] = { qty: 0, net: 0, mrp: 0, disc: 0, lastUpd: '', manager: '', unitCount: 0, hasData: false };
    }
    var dst = target.byUp[u];
    dst.qty += Number(rec.qty) || 0;
    dst.net += Number(rec.net) || 0;
    dst.mrp += Number(rec.mrp) || 0;
    dst.disc += Number(rec.disc) || 0;
    if (rec.lastUpd && !dst.lastUpd) dst.lastUpd = rec.lastUpd;
    if (rec.manager && (!dst.manager || dst.manager === 'Unassigned')) dst.manager = rec.manager;
    var uCnt = (Array.isArray(rec.subStores) && rec.subStores.length > 0) ? rec.subStores.length : 1;
    dst.unitCount = Math.max(dst.unitCount, uCnt);
    if (dst.qty !== 0 || dst.net !== 0 || dst.mrp !== 0) dst.hasData = true;
    if (st && !target.bySt[st]) target.bySt[st] = dst;
    if (cp && !target.byCp[cp]) target.byCp[cp] = dst;
  }

  function indexPeriodStores103(pObj, unitMap, isSellOut) {
    var map = { byUp: {}, bySt: {}, byCp: {} };
    if (!pObj || !Array.isArray(pObj.stores)) return map;
    for (var i = 0; i < pObj.stores.length; i++) {
      var s = pObj.stores[i];
      if (!s || !s.party) continue;
      addIntoMap103(map, s.party, s);
      if (isSellOut) {
        var par = resolveParentName103(s.party, unitMap, true);
        if (par && normUp(par) !== normUp(s.party)) addIntoMap103(map, par, s);
      }
    }
    return map;
  }

  function indexPeriodDailyTill103(pk, pObj, maxDay, unitMap, isSellOut) {
    var map = { byUp: {}, bySt: {}, byCp: {} };
    var p = parseMon(pk);
    if (!p || !pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return map;
    var ym = p.year + '-' + pad2(p.monNum) + '-';
    var pDict = pObj.daily.p || [];
    for (var i = 0; i < pObj.daily.r.length; i++) {
      var dr = pObj.daily.r[i], iso = String(dr[0] || '');
      if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
      var dd = parseInt(iso.slice(8, 10), 10);
      if (dd < 1 || dd > maxDay) continue;
      var ents = Array.isArray(dr[6]) ? dr[6] : [];
      for (var j = 0; j < ents.length; j++) {
        var e = ents[j], pn = pDict[e[0]] || '';
        if (!pn) continue;
        var rec = { qty: Number(e[2]) || 0, net: Number(e[3]) || 0, mrp: Number(e[4]) || 0, disc: Number(e[5]) || 0 };
        addIntoMap103(map, pn, rec);
        if (isSellOut) {
          var par = resolveParentName103(pn, unitMap, true);
          if (par && normUp(par) !== normUp(pn)) addIntoMap103(map, par, rec);
        }
      }
    }
    return map;
  }

  function lookupInMap103(map, partyName) {
    if (!map || !partyName) return { qty: 0, net: 0, mrp: 0, disc: 0, lastUpd: '', manager: '', unitCount: 0, hasData: false };
    var u = normUp(partyName);
    if (map.byUp[u]) return map.byUp[u];
    var st = stripBrand(partyName);
    if (st && map.bySt[st]) return map.bySt[st];
    var cp = comp(partyName);
    if (cp && map.byCp[cp]) return map.byCp[cp];
    return { qty: 0, net: 0, mrp: 0, disc: 0, lastUpd: '', manager: '', unitCount: 0, hasData: false };
  }

  function buildSubTypeFullBundle103(subType, activePeriod, allFysDesc, unitMap) {
    var ds = getBrandBucket(subType) || {};
    var isSellOut = (subType === 'SELL_OUT');
    var isStock = (subType === 'STOCK');

    var curPeriodObj = (typeof window.getAggregatedDataForTypeV1640 === 'function')
      ? (window.getAggregatedDataForTypeV1640(subType) || ds[activePeriod])
      : ds[activePeriod];

    var refMonth = parseMon(activePeriod) ? activePeriod : '';
    var refFy = refMonth ? monToFy(refMonth) : (String(activePeriod).indexOf('FULL_FY::') === 0 ? String(activePeriod).slice(9) : '');
    if (!refMonth && refFy) {
      var fms = fyMonths(refFy);
      for (var i = fms.length - 1; i >= 0; i--) { if (ds[fms[i]]) { refMonth = fms[i]; break; } }
    }
    var lyMonth = refMonth ? shiftMon(refMonth, -1) : '';
    var lyFy = refFy ? shiftFy(refFy, -1) : '';
    var cut = getYesterdayCutoff(refMonth);

    var curFull = indexPeriodStores103(curPeriodObj, unitMap, isSellOut);
    var lyFull  = indexPeriodStores103(String(activePeriod).indexOf('FULL_FY::') === 0 ? ds['FULL_FY::' + lyFy] : ds[lyMonth], unitMap, isSellOut);
    var lyTill  = cut.isClosed ? lyFull : indexPeriodDailyTill103(lyMonth, ds[lyMonth], cut.day, unitMap, isSellOut);

    var cyYtd = { byUp: {}, bySt: {}, byCp: {} };
    var lyYtd = { byUp: {}, bySt: {}, byCp: {} };
    if (isStock) {
      cyYtd = curFull;
      lyYtd = lyFull;
    } else {
      var cMs = fyMonths(refFy), lMs = fyMonths(lyFy);
      var rIdx = cMs.indexOf(refMonth); if (rIdx < 0) rIdx = cMs.length - 1;
      for (var mi = 0; mi <= rIdx; mi++) {
        var cm = ds[cMs[mi]];
        if (cm) {
          var ci = indexPeriodStores103(cm, unitMap, isSellOut);
          Object.keys(ci.byUp).forEach(function(k) { addIntoMap103(cyYtd, k, ci.byUp[k]); });
        }
        var lmKey = lMs[mi], lm = ds[lmKey];
        if (mi === rIdx && !cut.isClosed) {
          var dt = indexPeriodDailyTill103(lmKey, lm, cut.day, unitMap, isSellOut);
          Object.keys(dt.byUp).forEach(function(k) { addIntoMap103(lyYtd, k, dt.byUp[k]); });
        } else if (lm) {
          var li = indexPeriodStores103(lm, unitMap, isSellOut);
          Object.keys(li.byUp).forEach(function(k) { addIntoMap103(lyYtd, k, li.byUp[k]); });
        }
      }
    }

    var fyIdx = {};
    for (var fi = 0; fi < allFysDesc.length; fi++) {
      var fy = allFysDesc[fi];
      if (isStock) {
        var sms = fyMonths(fy), picked = null;
        for (var sm = sms.length - 1; sm >= 0; sm--) { if (ds[sms[sm]]) { picked = ds[sms[sm]]; break; } }
        fyIdx[fy] = indexPeriodStores103(picked || ds['FULL_FY::' + fy], unitMap, false);
      } else {
        var fo = ds['FULL_FY::' + fy];
        if (fo && Array.isArray(fo.stores) && fo.stores.length > 0) {
          fyIdx[fy] = indexPeriodStores103(fo, unitMap, isSellOut);
        } else {
          var acc = { byUp: {}, bySt: {}, byCp: {} };
          var ms = fyMonths(fy);
          for (var m2 = 0; m2 < ms.length; m2++) {
            if (!ds[ms[m2]]) continue;
            var pi2 = indexPeriodStores103(ds[ms[m2]], unitMap, isSellOut);
            Object.keys(pi2.byUp).forEach(function(k) { addIntoMap103(acc, k, pi2.byUp[k]); });
          }
          fyIdx[fy] = acc;
        }
      }
    }

    return {
      subType: subType, periodObj: curPeriodObj, cut: cut, isSellOut: isSellOut, isStock: isStock,
      curFull: curFull, lyFull: lyFull, lyTill: lyTill, cyYtd: cyYtd, lyYtd: lyYtd, fyIdx: fyIdx
    };
  }

  function renderMetricHtml103(mKey, fyKey, vals, isPrimary) {
    var zQ = '<span style="color:#94a3b8;font-weight:600;">0</span>';
    var zV = '<span style="color:#94a3b8;font-weight:600;">₹0</span>';
    function fv(n, b) { return !n ? zV : (b ? ('<b style="color:#0284c7;">' + fmtI(n) + '</b>') : fmtI(n)); }
    function fq(n, b) { return !n ? zQ : (b ? ('<b>' + fmtQ(n) + '</b>') : fmtQ(n)); }

    if (mKey === 'V_CUR')        return fv(vals.vCur, isPrimary);
    if (mKey === 'V_LY_TILL')    return fv(vals.vLyTill, false);
    if (mKey === 'V_LY_TILL_GR') return growthBadge(vals.vCur, vals.vLyTill);
    if (mKey === 'V_LY_FULL')    return fv(vals.vLyFull, false);
    if (mKey === 'V_LY_FULL_GR') return growthBadge(vals.vCur, vals.vLyFull);
    if (mKey === 'V_CY_YTD')     return fv(vals.vCyYtd, false);
    if (mKey === 'V_LY_YTD')     return fv(vals.vLyYtd, false);
    if (mKey === 'V_YTD_GR')     return growthBadge(vals.vCyYtd, vals.vLyYtd);
    if (mKey === 'V_LY_REM')     return fv(vals.vLyRem, false);
    if (mKey.indexOf('V_FY_') === 0) return fv((vals.fyMap[fyKey] || {}).net || 0, false);

    if (mKey === 'Q_CUR')        return fq(vals.qCur, isPrimary);
    if (mKey === 'Q_LY_TILL')    return fq(vals.qLyTill, false);
    if (mKey === 'Q_LY_TILL_GR') return growthBadge(vals.qCur, vals.qLyTill);
    if (mKey === 'Q_LY_FULL')    return fq(vals.qLyFull, false);
    if (mKey === 'Q_LY_FULL_GR') return growthBadge(vals.qCur, vals.qLyFull);
    if (mKey === 'Q_CY_YTD')     return fq(vals.qCyYtd, false);
    if (mKey === 'Q_LY_YTD')     return fq(vals.qLyYtd, false);
    if (mKey === 'Q_YTD_GR')     return growthBadge(vals.qCyYtd, vals.qLyYtd);
    if (mKey === 'Q_LY_REM')     return fq(vals.qLyRem, false);
    if (mKey.indexOf('Q_FY_') === 0) return fq((vals.fyMap[fyKey] || {}).qty || 0, false);

    if (mKey === 'MRP') return fv(vals.mrp, false);
    if (mKey === 'DIS_PCT') {
      var dp = vals.mrp > 0 ? ((vals.disc / vals.mrp) * 100).toFixed(2) : '0.00';
      return '<span style="color:#dc2626;font-weight:700;">' + dp + '%</span>';
    }
    return '-';
  }

  function sumPinnedForSubType103(pObj, hdrClean, partyName, unitMap, isSellOut) {
    if (!pObj || !pObj.attributes) return { qty: 0, cnt: 0 };
    var attrObj = pObj.attributes[hdrClean];
    if (!attrObj) {
      var hu = normUp(hdrClean), ks = Object.keys(pObj.attributes);
      for (var i = 0; i < ks.length; i++) { if (normUp(ks[i]) === hu) { attrObj = pObj.attributes[ks[i]]; break; } }
    }
    if (!attrObj || !attrObj.byStore) return { qty: 0, cnt: 0 };

    var pUp = normUp(partyName), pCp = comp(partyName);
    var combined = {};
    var bsKeys = Object.keys(attrObj.byStore);
    for (var j = 0; j < bsKeys.length; j++) {
      var bk = bsKeys[j];
      var match = (normUp(bk) === pUp || comp(bk) === pCp);
      if (!match && isSellOut) {
        var par = resolveParentName103(bk, unitMap, true);
        if (par && (normUp(par) === pUp || comp(par) === pCp)) match = true;
      }
      if (!match) continue;
      var sm = attrObj.byStore[bk];
      if (!sm) continue;
      Object.keys(sm).forEach(function(v) {
        var q = Number(sm[v]) || 0;
        if (q !== 0) combined[v] = (combined[v] || 0) + q;
      });
    }
    var sumQ = 0, cnt = 0;
    Object.keys(combined).forEach(function(v) {
      if (combined[v] > 0) { sumQ += combined[v]; cnt++; }
    });
    return { qty: sumQ, cnt: cnt };
  }

  function alignAllMultiTypeSubRowsAndTopTotal103() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;

    var ths = Array.from(theadRow.children);
    var colCount = ths.length;
    if (colCount < 5) return;

    var colDefs = [];
    var partyIdx = -1, baQIdx = -1, baVIdx = -1, unitIdx = -1, catIdx = -1;
    var pinnedIdxs = [], allFysDesc = [];

    for (var c = 0; c < colCount; c++) {
      var th = ths[c];
      var mKey = th.getAttribute('data-k97-key') || th.getAttribute('data-k96-key') || '';
      var clean = getCleanTh(th);
      var u = clean.toUpperCase();
      var isHidden = th.classList.contains('krito-col-hidden-v1626');
      var kind = 'OTHER', fyKey = '';

      if (mKey && (mKey.indexOf('V_') === 0 || mKey.indexOf('Q_') === 0 || mKey === 'MRP' || mKey === 'DIS_PCT')) {
        kind = 'METRIC';
        if (mKey.indexOf('V_FY_') === 0) { fyKey = mKey.slice(5); if (allFysDesc.indexOf(fyKey) === -1) allFysDesc.push(fyKey); }
        else if (mKey.indexOf('Q_FY_') === 0) { fyKey = mKey.slice(5); }
      } else if (u === '#') kind = 'HASH';
      else if (u === 'VAL RANK' || u === 'QTY RANK') kind = 'RANK';
      else if (u.indexOf('PARTY / STORE') !== -1) { kind = 'PARTY'; partyIdx = c; }
      else if (th.classList.contains('krito-th-type-v1631') || u === 'TYPE') kind = 'TYPE';
      else if (u === 'BA QTY') { kind = 'BA_QTY'; baQIdx = c; }
      else if (u === 'BA VALUE' || u === 'BA VAL') { kind = 'BA_VAL'; baVIdx = c; }
      else if (u.indexOf('UNIT / LOCATION') !== -1) { kind = 'UNIT'; unitIdx = c; }
      else if (u === 'DATE WISE') kind = 'DATE_WISE';
      else if (u === 'CATEGORY SALE' || th.classList.contains('k97-th-catsale')) { kind = 'CAT_SALE'; catIdx = c; }
      else if (u.indexOf('LAST REPORT DATE') !== -1) kind = 'LAST_UPD';
      else if (u === 'MANAGER') kind = 'MANAGER';
      else if ((th.textContent || '').indexOf('📌') !== -1 || u.indexOf('MASTER_') === 0 || u.indexOf('GROUP NAME') !== -1) {
        kind = 'PINNED';
        pinnedIdxs.push(c);
      }

      var tdCls = '';
      if (kind === 'METRIC') {
        if (mKey === 'V_CUR') tdCls = 'k97-td-val k97-td-val-sec';
        else if (mKey.indexOf('V_FY_') === 0) tdCls = 'k97-td-val-fy';
        else if (mKey.indexOf('_GR') !== -1) tdCls = 'k97-td-gr';
        else if (mKey.indexOf('V_') === 0) tdCls = 'k97-td-val';
        else if (mKey === 'Q_CUR') tdCls = 'k97-td-qty k97-td-qty-sec';
        else if (mKey.indexOf('Q_FY_') === 0) tdCls = 'k97-td-qty-fy';
        else if (mKey.indexOf('Q_') === 0) tdCls = 'k97-td-qty';
        else tdCls = 'num';
      }

      colDefs.push({ idx: c, kind: kind, mKey: mKey, fyKey: fyKey, clean: clean, hidden: isHidden, tdCls: tdCls });
    }
    if (partyIdx < 0) return;

    var activePeriod = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
    var unitMap = null, subBundles = {};
    var rows = Array.from(tbody.children), lastParty = '';

    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;

      if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633') || tr.classList.contains('krito-gfilt-unit-row-v1637')) {
        var dTd = tr.querySelector('td');
        if (dTd) dTd.setAttribute('colspan', String(colCount));
        continue;
      }
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub')) continue;

      var isSub = tr.classList.contains('krito-type-subrow-v1631');
      if (!isSub) {
        if (tr.children[partyIdx]) {
          var bEl = tr.children[partyIdx].querySelector('b');
          lastParty = String(bEl ? bEl.textContent : tr.children[partyIdx].textContent || '').replace(/LY ONLY/i, '').trim();
        }
        if (catIdx >= 0 && tr.children[catIdx] && !tr.children[catIdx].classList.contains('k97-td-catsale')) {
          tr.children[catIdx].classList.add('k97-td-catsale');
        }
        continue;
      }

      var pill = tr.querySelector('.krito-type-pill-v1631');
      var subType = '';
      if (pill) {
        var cp = String(pill.className || '').split(/\s+/).find(function(x) { return x.indexOf('krito-tp-') === 0; });
        if (cp) subType = cp.slice(9);
      }
      if (!subType) continue;

      if (!unitMap) unitMap = buildUnitToParentPartyMap103();
      if (!subBundles[subType]) {
        subBundles[subType] = buildSubTypeFullBundle103(subType, activePeriod, allFysDesc, unitMap);
      }
      var bun = subBundles[subType];
      var cur = lookupInMap103(bun.curFull, lastParty);
      var lyT = lookupInMap103(bun.lyTill, lastParty);
      var lyF = lookupInMap103(bun.lyFull, lastParty);
      var cyY = lookupInMap103(bun.cyYtd, lastParty);
      var lyY = lookupInMap103(bun.lyYtd, lastParty);
      var fyMap = {};
      for (var fk = 0; fk < allFysDesc.length; fk++) {
        fyMap[allFysDesc[fk]] = lookupInMap103(bun.fyIdx[allFysDesc[fk]], lastParty);
      }
      var vals = {
        vCur: cur.net, vLyTill: lyT.net, vLyFull: lyF.net, vCyYtd: cyY.net, vLyYtd: lyY.net,
        vLyRem: (bun.isStock || bun.cut.isClosed) ? 0 : Math.max(0, lyF.net - lyT.net),
        qCur: cur.qty, qLyTill: lyT.qty, qLyFull: lyF.qty, qCyYtd: cyY.qty, qLyYtd: lyY.qty,
        qLyRem: (bun.isStock || bun.cut.isClosed) ? 0 : Math.max(0, lyF.qty - lyT.qty),
        mrp: cur.mrp, disc: cur.disc, fyMap: fyMap
      };

      var pillText = pill ? String(pill.textContent || TYPE_LABELS[subType] || subType) : (TYPE_LABELS[subType] || subType);
      var cellsHtml = [];

      for (var ci = 0; ci < colCount; ci++) {
        var cd = colDefs[ci];
        var hCls = cd.hidden ? ' krito-col-hidden-v1626' : '';

        if (cd.kind === 'HASH' || cd.kind === 'RANK') {
          cellsHtml.push('<td class="krito-td-rank-v1624' + hCls + '" style="color:#cbd5e1;text-align:center;">-</td>');
        } else if (cd.kind === 'PARTY') {
          cellsHtml.push('<td class="' + hCls + '"><span class="krito-sub-entity-muted-v1631">↳</span></td>');
        } else if (cd.kind === 'TYPE') {
          cellsHtml.push('<td class="krito-td-type-v1631' + hCls + '"><span class="krito-type-pill-v1631 krito-tp-' + esc(subType) + '">' + esc(pillText) + '</span></td>');
        } else if (cd.kind === 'BA_QTY' || cd.kind === 'BA_VAL') {
          cellsHtml.push('<td class="num krito-ba-td-v1641' + hCls + '" style="color:#94a3b8;">-</td>');
        } else if (cd.kind === 'UNIT') {
          if (!bun.isSellOut && cur.hasData && cur.unitCount > 0) {
            cellsHtml.push('<td class="krito-td-unit-v1623' + hCls + '"><button type="button" class="krito-sub-unit-btn-v1633" data-toggle-sub-unit-v1633="1" data-type="' + esc(subType) + '" data-party="' + esc(lastParty) + '">+ ' + cur.unitCount + '</button></td>');
          } else {
            cellsHtml.push('<td class="krito-td-unit-v1623' + hCls + '" style="color:#94a3b8;">-</td>');
          }
        } else if (cd.kind === 'DATE_WISE') {
          if (cur.hasData) {
            cellsHtml.push('<td class="krito-td-dw-v1637' + hCls + '" style="text-align:center;"><button type="button" class="krito-dw-btn-v1637" data-open-dw-v1637="1" data-mode="STANDARD" data-scope="PARTY" data-party="' + esc(lastParty) + '" data-type="' + esc(subType) + '"><span class="krito-dw-ico-v1637">+</span></button></td>');
          } else {
            cellsHtml.push('<td class="krito-td-dw-v1637' + hCls + '" style="text-align:center;color:#94a3b8;">-</td>');
          }
        } else if (cd.kind === 'CAT_SALE') {
          cellsHtml.push('<td class="k97-td-catsale' + hCls + '" style="text-align:center;color:#94a3b8;">-</td>');
        } else if (cd.kind === 'LAST_UPD') {
          cellsHtml.push('<td class="krito-td-date-v1623' + hCls + '">' + (cur.lastUpd ? ('<span class="party-upd-badge-v1617" style="margin-left:0;">🕒 ' + esc(cur.lastUpd) + '</span>') : '<span style="color:#94a3b8;">-</span>') + '</td>');
        } else if (cd.kind === 'MANAGER') {
          cellsHtml.push('<td class="' + hCls + '">' + (cur.manager ? esc(cur.manager) : '<span style="color:#94a3b8;">-</span>') + '</td>');
        } else if (cd.kind === 'PINNED') {
          var pinInfo = sumPinnedForSubType103(bun.periodObj, cd.clean, lastParty, unitMap, bun.isSellOut);
          if (pinInfo.cnt > 0) {
            cellsHtml.push('<td class="' + hCls + '" style="text-align:center;"><button type="button" class="krito-sub-attr-btn-v1633" data-open-sub-attr-v1633="1" data-type="' + esc(subType) + '" data-scope="STORE" data-entity="' + esc(lastParty) + '" data-hdr="' + esc(cd.clean) + '"><span class="krito-sub-attr-ico-v1633">+</span><span>' + fmtQ(pinInfo.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + pinInfo.cnt + ')</span></button></td>');
          } else {
            cellsHtml.push('<td class="' + hCls + '" style="text-align:center;color:#94a3b8;">-</td>');
          }
        } else if (cd.kind === 'METRIC') {
          cellsHtml.push('<td class="k97-metric-td ' + cd.tdCls + hCls + '">' + renderMetricHtml103(cd.mKey, cd.fyKey, vals, false) + '</td>');
        } else {
          cellsHtml.push('<td class="' + hCls + '" style="color:#94a3b8;">-</td>');
        }
      }

      var finalRowHtml = cellsHtml.join('');
      if (tr.innerHTML !== finalRowHtml) tr.innerHTML = finalRowHtml;
    }

    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (tfoot && tfoot.children.length > 0 && table._k97GrandState) {
      while (tfoot.children.length > 1) tfoot.lastElementChild.remove();
      var totTr = tfoot.children[0];
      var grand = table._k97GrandState.grandAcc;

      var sumBaQ = 0, sumBaV = 0, sumUnits = 0, cyPartyCnt = 0, lyOnlyCnt = 0;
      var pinSums = {};
      pinnedIdxs.forEach(function(pi) { pinSums[pi] = 0; });

      for (var br = 0; br < rows.length; br++) {
        var bTr = rows[br];
        if (!bTr || bTr.tagName !== 'TR' || bTr.style.display === 'none') continue;
        if (bTr.classList.contains('total-row') || bTr.classList.contains('is-total-sub') || bTr.classList.contains('krito-type-subrow-v1631') || bTr.classList.contains('expand-drawer-row') || bTr.classList.contains('krito-inline-attr-drawer-v1634') || bTr.classList.contains('krito-gfilt-hidden-v1637')) continue;
        if (bTr.classList.contains('krito-lyonly-row-v1660')) lyOnlyCnt++; else cyPartyCnt++;
        if (baQIdx >= 0 && bTr.children[baQIdx]) sumBaQ += parseNumTxt(bTr.children[baQIdx].textContent);
        if (baVIdx >= 0 && bTr.children[baVIdx]) sumBaV += parseNumTxt(bTr.children[baVIdx].textContent);
        if (unitIdx >= 0 && bTr.children[unitIdx]) {
          var um = String(bTr.children[unitIdx].textContent || '').match(/\d+/);
          if (um) sumUnits += parseInt(um[0], 10) || 0;
        }
        pinnedIdxs.forEach(function(pi) {
          if (bTr.children[pi]) {
            var qm = String(bTr.children[pi].textContent || '').match(/([\d,]+)\s*Qty/i);
            if (qm) pinSums[pi] += parseInt(qm[1].replace(/,/g, ''), 10) || 0;
          }
        });
      }

      var totLabel = 'TOTAL (' + cyPartyCnt + (lyOnlyCnt > 0 ? (' + ' + lyOnlyCnt + ' LY') : '') + ')';
      var activeTypeKey = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
      var totCells = [];

      for (var tc = 0; tc < colCount; tc++) {
        var cd2 = colDefs[tc];
        var hCls2 = cd2.hidden ? ' krito-col-hidden-v1626' : '';

        if (cd2.kind === 'HASH') {
          totCells.push('<td class="' + hCls2 + '" style="text-align:center;"><b>Σ</b></td>');
        } else if (cd2.kind === 'RANK' || cd2.kind === 'LAST_UPD' || cd2.kind === 'MANAGER') {
          totCells.push('<td class="' + hCls2 + '" style="text-align:center;">-</td>');
        } else if (cd2.kind === 'PARTY') {
          totCells.push('<td class="' + hCls2 + '"><b>' + esc(totLabel) + '</b></td>');
        } else if (cd2.kind === 'TYPE') {
          totCells.push('<td class="krito-td-type-v1631' + hCls2 + '" style="text-align:center;"><span class="krito-type-pill-v1631 krito-tp-' + esc(activeTypeKey) + '">' + esc(TYPE_LABELS[activeTypeKey] || activeTypeKey) + '</span></td>');
        } else if (cd2.kind === 'BA_QTY') {
          totCells.push('<td class="num krito-ba-td-v1641' + hCls2 + '" style="text-align:right;"><b style="color:#065f46;">' + fmtQ(sumBaQ) + '</b></td>');
        } else if (cd2.kind === 'BA_VAL') {
          totCells.push('<td class="num krito-ba-td-v1641' + hCls2 + '" style="text-align:right;"><b style="color:#047857;">' + fmtI(sumBaV) + '</b></td>');
        } else if (cd2.kind === 'UNIT') {
          totCells.push('<td class="krito-td-unit-v1623' + hCls2 + '" style="text-align:center;"><b style="color:#1d4ed8;">' + fmtQ(sumUnits) + '</b></td>');
        } else if (cd2.kind === 'DATE_WISE') {
          totCells.push('<td class="krito-td-dw-v1637' + hCls2 + '" style="text-align:center;">-</td>');
        } else if (cd2.kind === 'CAT_SALE') {
          totCells.push('<td class="k97-td-catsale' + hCls2 + '" style="text-align:center;">-</td>');
        } else if (cd2.kind === 'PINNED') {
          totCells.push('<td class="' + hCls2 + '" style="text-align:center;"><b>' + (pinSums[tc] > 0 ? (fmtQ(pinSums[tc]) + ' Qty') : '-') + '</b></td>');
        } else if (cd2.kind === 'METRIC') {
          totCells.push('<td class="k97-metric-td ' + cd2.tdCls + hCls2 + '" style="text-align:right;">' + renderMetricHtml103(cd2.mKey, cd2.fyKey, grand, true) + '</td>');
        } else {
          totCells.push('<td class="' + hCls2 + '" style="text-align:center;">-</td>');
        }
      }

      var wantTotHtml = totCells.join('');
      if (totTr.innerHTML !== wantTotHtml) totTr.innerHTML = wantTotHtml;
    }

    if (typeof window.syncExcelFreezeAllTablesV1640 === 'function') {
      try { window.syncExcelFreezeAllTablesV1640(); } catch (e) {}
    }
  }

  var timer103 = null;
  function scheduleAlign103(ms) {
    if (timer103) clearTimeout(timer103);
    timer103 = setTimeout(function() {
      timer103 = null;
      try { alignAllMultiTypeSubRowsAndTopTotal103(); } catch (e) {}
    }, ms || 260);
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('#kritoMultiTypeBtnBarV1631') || t.closest('.krito-mtmon-wrap-v1640') || t.closest('#kritoStoreExpandFsBtnV1624') || t.closest('#kritoHideColWrapV1626')) {
      scheduleAlign103(260);
      setTimeout(alignAllMultiTypeSubRowsAndTopTotal103, 620);
      setTimeout(alignAllMultiTypeSubRowsAndTopTotal103, 1050);
    }
  }, true);

  document.addEventListener('change', function(ev) {
    if (ev.target && (ev.target.hasAttribute('data-mtmon-chk-v1640') || ev.target.hasAttribute('data-hide-col-key-v1626'))) {
      scheduleAlign103(240);
      setTimeout(alignAllMultiTypeSubRowsAndTopTotal103, 680);
    }
  }, true);

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16103B) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        scheduleAlign103(320);
        setTimeout(alignAllMultiTypeSubRowsAndTopTotal103, 860);
        return res;
      };
      window[fn]._v16103B = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    setTimeout(alignAllMultiTypeSubRowsAndTopTotal103, 450);
    setTimeout(alignAllMultiTypeSubRowsAndTopTotal103, 1050);
  }

})();

/* ===== BLOCK S073_installZeroBlinkTillDateFixAndBulletproofFreezeV16105A ===== */
(function installZeroBlinkTillDateFixAndBulletproofFreezeV16105A() {

  if (window._kritoV16105AZeroBlinkTillDateInstalled) return;
  window._kritoV16105AZeroBlinkTillDateInstalled = true;

  var sp105 = new URLSearchParams(window.location.search || '');
  if (sp105.get('ba') === '1' || sp105.has('ba_unit') || sp105.has('unit_name')) return;

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  if (!document.getElementById('kritoV16105AFreezeCss')) {
    var st = document.createElement('style');
    st.id = 'kritoV16105AFreezeCss';
    st.textContent = [
      'table.k105-frz-tbl{border-collapse:separate !important;border-spacing:0 !important;width:max-content !important;min-width:100% !important;}',
      'table.k105-frz-tbl > tfoot.krito-top-total-tfoot-v1639{display:table-header-group !important;}',
      'table.k105-frz-tbl > tfoot.krito-top-total-tfoot-v1639 > tr > td{position:sticky !important;z-index:62 !important;background:#eef2ff !important;background-clip:padding-box !important;border-bottom:1.5px solid #c7d2fe !important;}',
      'table.k105-frz-tbl > tfoot.krito-top-total-tfoot-v1639 > tr > td.k105-frz-col{z-index:84 !important;background:#e0e7ff !important;}',
      'table.k105-frz-tbl > thead > tr > th{position:sticky !important;z-index:56 !important;background-clip:padding-box !important;}',
      'table.k105-frz-tbl > thead > tr > th.k105-frz-col{z-index:78 !important;background:#f8fafc !important;}',
      'table.k105-frz-tbl > tbody > tr > td.k105-frz-col{position:sticky !important;z-index:28 !important;background:#ffffff !important;background-clip:padding-box !important;}',
      'table.k105-frz-tbl > tbody > tr.krito-lyonly-row-v1660 > td.k105-frz-col{background:#fffbeb !important;}',
      'table.k105-frz-tbl > tbody > tr.krito-type-subrow-v1631 > td.k105-frz-col{background:#f8fafc !important;}',
      'table.k105-frz-tbl > tbody > tr.k105-frz-row > td{position:sticky !important;z-index:38 !important;background:#f0f9ff !important;background-clip:padding-box !important;}',
      'table.k105-frz-tbl > tbody > tr.k105-frz-row > td.k105-frz-col{z-index:48 !important;background:#e0f2fe !important;}',
      'table.k105-frz-tbl > tbody > tr.k105-frz-row-edge > td{border-bottom:2px solid #0284c7 !important;box-shadow:0 3px 6px -2px rgba(2,132,199,0.28) !important;}',
      '.k105-frz-edge{border-right:2.5px solid #0284c7 !important;box-shadow:4px 0 8px -3px rgba(2,132,199,0.36) !important;}',
      'tr.k105-frz-row-edge > td.k105-frz-edge{box-shadow:4px 3px 8px -2px rgba(2,132,199,0.42) !important;}',
      '.k105-frz-btn{margin-left:5px;padding:1px 5px;border-radius:4px;border:1px solid #cbd5e1;background:#ffffff;color:#475569;font-size:10px;font-weight:800;cursor:pointer;vertical-align:middle;line-height:1.3;}',
      '.k105-frz-btn:hover{border-color:#0284c7;color:#0284c7;background:#e0f2fe;}',
      '.k105-frz-btn.is-frozen{background:#0284c7;color:#ffffff;border-color:#0369a1;}',
      '.k105-frz-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:7px;background:#e0f2fe;border:1.5px solid #38bdf8;color:#0369a1;font-size:11.5px;font-weight:800;white-space:nowrap;}',
      '.k105-frz-pill button{background:#0284c7;color:#ffffff;border:none;border-radius:5px;padding:2px 7px;font-size:10.5px;font-weight:800;cursor:pointer;}',
      '.k105-frz-pill button:hover{background:#0369a1;}',
      'tr.krito-type-subrow-v1631{transition:none !important;animation:none !important;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s).replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/g, '').replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function daysInMonth(yr, mon1) { return new Date(yr, mon1, 0).getDate(); }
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
  function shiftFy(fy, dy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return '';
    var sy = parseInt(m[1], 10) + dy;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fyMonths(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return [];
    var sy = parseInt(m[1], 10);
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function growthBadge(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function getYesterdayCutoff105(refMonth) {
    var p = parseMon(refMonth);
    if (!p) return { day: 31, totalDays: 31, isClosed: true, shortLabel: '' };
    var totalDays = daysInMonth(p.year, p.monNum);
    var now = new Date();
    var nowY = now.getFullYear(), nowM = now.getMonth() + 1, nowD = now.getDate();
    var monShort = SHORT_MON[p.monNum] || p.mon3;
    var yr2 = String(p.year).slice(-2);
    if (p.year < nowY || (p.year === nowY && p.monNum < nowM)) {
      return { day: totalDays, totalDays: totalDays, isClosed: true, shortLabel: totalDays + '-' + monShort + '-' + yr2 };
    }
    var day = (p.year === nowY && p.monNum === nowM) ? Math.max(1, Math.min(nowD - 1, totalDays)) : 1;
    return { day: day, totalDays: totalDays, isClosed: false, shortLabel: day + '-' + monShort + '-' + yr2 };
  }
  function getBrandBucket(typeKey) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = typeKey || (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE ? ACTIVE_DATA_TYPE : 'TERTIARY');
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    return null;
  }
  function getCleanTh105(th) {
    if (!th) return '';
    var raw = th.getAttribute('data-k105-label') || th.getAttribute('data-orig-title-v1624') || th.getAttribute('data-orig-title-v1626') || th.textContent || '';
    return raw.replace(/❄️|Frozen|Freeze|📌/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
  }

  // =========================================================================
  // 1. SINGLE-AUTHORITY BULLETPROOF FREEZE ENGINE (MAIN TABLE + UNIT POPUPS)
  // =========================================================================
  var FREEZE_STATE_105 = {
    STORE: { colKey: 'PARTY / STORE NAME', rowIdx: -1, unfroze: false },
    UNIT:  { colKey: 'CUSTOMER NAME (AS PER ACTIVE)', rowIdx: -1, unfroze: false }
  };

  function getTableScope105(table) {
    if (!table) return '';
    if (table.querySelector('#liveStoreTbody')) return 'STORE';
    if (table.closest('#subStoreModalRoot') || table.closest('#kritoUnitFsModalRootV1634')) return 'UNIT';
    return '';
  }

  function applyBulletproofFreeze105(table) {
    var scope = getTableScope105(table);
    if (!scope) return;
    var fState = FREEZE_STATE_105[scope];
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var ths = Array.from(theadRow.children);
    var colCount = ths.length;
    if (colCount < 2) return;

    table.classList.add('k105-frz-tbl');

    var frozenIdx = -1;
    if (!fState.unfroze && fState.colKey) {
      for (var i = 0; i < colCount; i++) {
        var u = getCleanTh105(ths[i]).toUpperCase();
        if (u === fState.colKey || (scope === 'UNIT' && fState.colKey === 'CUSTOMER NAME (AS PER ACTIVE)' && (u.indexOf('CUSTOMER NAME') !== -1 || u.indexOf('ACTIVE STORE') !== -1))) {
          frozenIdx = i;
          break;
        }
      }
      if (frozenIdx < 0 && scope === 'UNIT') {
        for (var j = 0; j < colCount; j++) {
          var u2 = getCleanTh105(ths[j]).toUpperCase();
          if (u2.indexOf('PARTY / STORE') !== -1 || u2.indexOf('UNIT / LOCATION') !== -1) { frozenIdx = j; break; }
        }
      }
    }

    for (var b = 0; b < colCount; b++) {
      var thB = ths[b];
      var lbl = getCleanTh105(thB);
      var lblUp = lbl.toUpperCase();
      thB.setAttribute('data-k105-label', lbl);

      var oldBtns = thB.querySelectorAll('.krito-freeze-th-btn-v1624, .k105-frz-btn');
      var existing = (oldBtns.length === 1 && oldBtns[0].classList.contains('k105-frz-btn')) ? oldBtns[0] : null;
      if (!existing) {
        for (var ob = 0; ob < oldBtns.length; ob++) oldBtns[ob].remove();
        existing = document.createElement('button');
        existing.type = 'button';
        existing.className = 'k105-frz-btn';
        thB.appendChild(existing);
      }
      var isAct = (b === frozenIdx);
      var isDefCol = (scope === 'STORE' ? (lblUp.indexOf('PARTY / STORE') !== -1) : (lblUp.indexOf('CUSTOMER NAME') !== -1 || lblUp.indexOf('ACTIVE STORE') !== -1));
      existing.setAttribute('data-k105-frz-scope', scope);
      existing.setAttribute('data-k105-frz-key', lblUp);
      existing.classList.toggle('is-frozen', isAct);
      var wantTxt = isDefCol ? (isAct ? '❄️ Frozen' : '❄️ Freeze') : (isAct ? '❄️ Frozen' : '❄️');
      if (existing.textContent !== wantTxt) existing.textContent = wantTxt;
    }

    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    var allBodyRows = Array.from(tbody.children);
    var oldCls = [
      'krito-frozen-col-cell-v1624', 'krito-frozen-col-edge-v1624',
      'krito-xfrz-hdr-v1640', 'krito-xfrz-body-v1640', 'krito-xfrz-tot-v1640', 'krito-xfrz-edge-v1640',
      'krito-top-tot-frozen-v1639', 'krito-top-tot-frozen-edge-v1639',
      'k96-frz-col', 'k96-frz-edge', 'k105-frz-col', 'k105-frz-edge'
    ];

    var leftOffsets = new Array(colCount).fill(-1);
    var lastVisFrozen = -1;
    if (frozenIdx >= 0) {
      var cumLeft = 0;
      for (var fc = 0; fc <= frozenIdx; fc++) {
        var thC = ths[fc];
        if (thC.classList.contains('krito-col-hidden-v1626') || thC.style.display === 'none') continue;
        leftOffsets[fc] = cumLeft;
        lastVisFrozen = fc;
        var rw = thC.getBoundingClientRect().width || thC.offsetWidth || 0;
        cumLeft += rw;
      }
    }

    var cumTop = 0;
    if (tfoot) {
      var tRows = Array.from(tfoot.children);
      for (var ti = 0; ti < tRows.length; ti++) {
        var tTr = tRows[ti];
        var tH = Math.round(tTr.getBoundingClientRect().height || tTr.offsetHeight || 34);
        for (var tc = 0; tc < colCount && tc < tTr.children.length; tc++) {
          var tCell = tTr.children[tc];
          tCell.classList.remove.apply(tCell.classList, oldCls);
          tCell.style.setProperty('top', cumTop + 'px', 'important');
          if (leftOffsets[tc] >= 0) {
            tCell.classList.add('k105-frz-col');
            if (tc === lastVisFrozen) tCell.classList.add('k105-frz-edge');
            tCell.style.setProperty('left', leftOffsets[tc].toFixed(2) + 'px', 'important');
          } else {
            tCell.style.removeProperty('left');
          }
        }
        cumTop += tH;
      }
      table.style.setProperty('--krito-top-tot-h-v1639', cumTop + 'px');
    }

    for (var hc = 0; hc < colCount; hc++) {
      var thH = ths[hc];
      thH.classList.remove.apply(thH.classList, oldCls);
      thH.style.setProperty('top', cumTop + 'px', 'important');
      if (leftOffsets[hc] >= 0) {
        thH.classList.add('k105-frz-col');
        if (hc === lastVisFrozen) thH.classList.add('k105-frz-edge');
        thH.style.setProperty('left', leftOffsets[hc].toFixed(2) + 'px', 'important');
      } else {
        thH.style.removeProperty('left');
      }
    }

    var theadH = Math.round(theadRow.getBoundingClientRect().height || theadRow.offsetHeight || 35);
    var bodyTopStart = cumTop + theadH;

    var dataRows = [];
    for (var br = 0; br < allBodyRows.length; br++) {
      var bTr = allBodyRows[br];
      if (!bTr || bTr.tagName !== 'TR') continue;
      if (bTr.classList.contains('expand-drawer-row') || bTr.classList.contains('krito-inline-attr-drawer-v1634') || bTr.classList.contains('krito-sub-unit-drawer-v1633') || bTr.classList.contains('total-row') || bTr.classList.contains('is-total-sub')) continue;
      dataRows.push(bTr);
      bTr.classList.remove('krito-frozen-row-v1624', 'krito-frozen-row-edge-v1624', 'k96-frz-row', 'k96-frz-row-edge', 'k105-frz-row', 'k105-frz-row-edge');

      for (var bc = 0; bc < bTr.children.length; bc++) {
        var bCell = bTr.children[bc];
        bCell.classList.remove.apply(bCell.classList, oldCls);
        bCell.style.removeProperty('top');
        if (bc <= frozenIdx && leftOffsets[bc] >= 0) {
          bCell.classList.add('k105-frz-col');
          if (bc === lastVisFrozen) bCell.classList.add('k105-frz-edge');
          bCell.style.setProperty('left', leftOffsets[bc].toFixed(2) + 'px', 'important');
        } else {
          bCell.style.removeProperty('left');
        }
      }
    }

    if (fState.rowIdx >= 0 && dataRows.length > 0) {
      var effRow = Math.min(fState.rowIdx, dataRows.length - 1);
      var rTop = bodyTopStart;
      for (var fr = 0; fr <= effRow; fr++) {
        var fTr = dataRows[fr];
        if (fTr.style.display === 'none') continue;
        fTr.classList.add('k105-frz-row');
        if (fr === effRow) fTr.classList.add('k105-frz-row-edge');
        for (var fc2 = 0; fc2 < fTr.children.length; fc2++) {
          fTr.children[fc2].style.setProperty('top', rTop + 'px', 'important');
        }
        rTop += Math.round(fTr.getBoundingClientRect().height || fTr.offsetHeight || 32);
      }
    }

    if (scope === 'STORE') {
      var badge = document.getElementById('kritoFreezeStatusBadgeV1624');
      if (frozenIdx < 0 && fState.rowIdx < 0) {
        if (badge) badge.remove();
      } else {
        var parts = [];
        if (frozenIdx >= 0) parts.push('Col: ' + getCleanTh105(ths[frozenIdx]));
        if (fState.rowIdx >= 0) parts.push('Rows: 1–' + (fState.rowIdx + 1));
        if (!badge) {
          var anchor = document.getElementById('kritoHideColWrapV1626');
          badge = document.createElement('span');
          badge.id = 'kritoFreezeStatusBadgeV1624';
          badge.className = 'krito-freeze-status-v1624';
          if (anchor && anchor.parentElement) anchor.insertAdjacentElement('afterend', badge);
        }
        if (badge) {
          var bHtml = '<span>❄️ ' + esc(parts.join(' | ')) + '</span><button type="button" data-k105-unfrz="STORE">✖ Unfreeze</button>';
          if (badge.innerHTML !== bHtml) badge.innerHTML = bHtml;
        }
      }
    } else if (scope === 'UNIT') {
      var modalCard = table.closest('.fs-modal-card');
      var typeBar = modalCard ? (modalCard.querySelector('.krito-ufm-typebar-v1634') || modalCard.querySelector('.fs-modal-head')) : null;
      if (typeBar) {
        var uBadge = modalCard.querySelector('#kritoUnitFreezePillV16105');
        if (frozenIdx < 0) {
          if (uBadge) uBadge.remove();
        } else {
          if (!uBadge) {
            uBadge = document.createElement('span');
            uBadge.id = 'kritoUnitFreezePillV16105';
            uBadge.className = 'k105-frz-pill';
            uBadge.style.marginLeft = 'auto';
            typeBar.appendChild(uBadge);
          }
          var uHtml = '<span>❄️ Frozen: ' + esc(getCleanTh105(ths[frozenIdx])) + '</span><button type="button" data-k105-unfrz="UNIT">✖ Unfreeze</button>';
          if (uBadge.innerHTML !== uHtml) uBadge.innerHTML = uHtml;
        }
      }
    }
  }

  window.syncExcelFreezeAllTablesV1640 = function() {
    var sTb = document.getElementById('liveStoreTbody');
    if (sTb) applyBulletproofFreeze105(sTb.closest('table'));
    ['subStoreModalRoot', 'kritoUnitFsModalRootV1634'].forEach(function(id) {
      var r = document.getElementById(id);
      var t = r ? r.querySelector('.fs-modal-card table') : null;
      if (t) applyBulletproofFreeze105(t);
    });
  };
  window.syncExcelFreezeAllTablesV1640._v16105A = true;

  // =========================================================================
  // 2. SHIELD LY HEADERS FROM v16.60 OVERWRITE + EXACT TILL-DATE + BA PRESERVE
  // =========================================================================
  var cachedBaHtmlByParty105 = {};

  function idxPartyDailyTill105(pk, pObj, maxDay) {
    var byUp = {}, bySt = {}, byCp = {};
    var p = parseMon(pk);
    if (!p || !pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return { byUp: byUp, bySt: bySt, byCp: byCp };
    var ym = p.year + '-' + pad2(p.monNum) + '-';
    var pDict = pObj.daily.p || [];
    for (var i = 0; i < pObj.daily.r.length; i++) {
      var dr = pObj.daily.r[i], iso = String(dr[0] || '');
      if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
      var dd = parseInt(iso.slice(8, 10), 10);
      if (dd < 1 || dd > maxDay) continue;
      var ents = Array.isArray(dr[6]) ? dr[6] : [];
      for (var j = 0; j < ents.length; j++) {
        var e = ents[j], pn = pDict[e[0]] || '';
        if (!pn) continue;
        var u = normUp(pn), st = stripBrand(pn), cp = comp(pn);
        if (!byUp[u]) byUp[u] = { qty: 0, net: 0 };
        byUp[u].qty += Number(e[2]) || 0;
        byUp[u].net += Number(e[3]) || 0;
        if (st && !bySt[st]) bySt[st] = byUp[u];
        if (cp && !byCp[cp]) byCp[cp] = byUp[u];
      }
    }
    return { byUp: byUp, bySt: bySt, byCp: byCp };
  }

  function idxPartyFull105(pObj) {
    var byUp = {}, bySt = {}, byCp = {};
    if (!pObj || !Array.isArray(pObj.stores)) return { byUp: byUp, bySt: bySt, byCp: byCp };
    for (var i = 0; i < pObj.stores.length; i++) {
      var s = pObj.stores[i];
      if (!s || !s.party) continue;
      var u = normUp(s.party), st = stripBrand(s.party), cp = comp(s.party);
      if (!byUp[u]) byUp[u] = { qty: 0, net: 0 };
      byUp[u].qty += Number(s.qty) || 0;
      byUp[u].net += Number(s.net) || 0;
      if (st && !bySt[st]) bySt[st] = byUp[u];
      if (cp && !byCp[cp]) byCp[cp] = byUp[u];
    }
    return { byUp: byUp, bySt: bySt, byCp: byCp };
  }

  function lookupParty105(idx, name) {
    if (!idx || !name) return { qty: 0, net: 0 };
    var u = normUp(name);
    if (idx.byUp[u]) return idx.byUp[u];
    var st = stripBrand(name);
    if (st && idx.bySt[st]) return idx.bySt[st];
    var cp = comp(name);
    if (cp && idx.byCp[cp]) return idx.byCp[cp];
    return { qty: 0, net: 0 };
  }

  function fixStoreTillDateShieldV1660AndZeroBlink105() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;

    var cal = window._kritoTopCalendarStateV1648 || { active: false };
    if (cal.active && cal.fromIso && cal.toIso) {
      applyBulletproofFreeze105(table);
      return;
    }

    var activeType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var activeMonth = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
    var ds = getBrandBucket(activeType);
    if (!ds || !activeMonth) return;

    var refMonth = parseMon(activeMonth) ? activeMonth : '';
    var refFy = refMonth ? monToFy(refMonth) : (String(activeMonth).indexOf('FULL_FY::') === 0 ? String(activeMonth).slice(9) : '');
    if (!refMonth && refFy) {
      var fms = fyMonths(refFy);
      for (var fi = fms.length - 1; fi >= 0; fi--) { if (ds[fms[fi]]) { refMonth = fms[fi]; break; } }
    }
    var lyMonth = refMonth ? shiftMon(refMonth, -1) : '';
    var lyFy = refFy ? shiftFy(refFy, -1) : '';
    var cut = getYesterdayCutoff105(refMonth);

    var ths = Array.from(theadRow.children);
    var partyIdx = -1, baQIdx = -1, baVIdx = -1;
    var vLyTillIdx = -1, vLyTillGrIdx = -1, vLyRemIdx = -1;
    var qLyTillIdx = -1, qLyTillGrIdx = -1, qLyRemIdx = -1;

    for (var i = 0; i < ths.length; i++) {
      var th = ths[i];
      var mKey = th.getAttribute('data-k97-key') || th.getAttribute('data-k96-key') || '';
      var lbl = getCleanTh105(th);
      var u = lbl.toUpperCase();

      if (partyIdx < 0 && u.indexOf('PARTY / STORE') !== -1) partyIdx = i;
      if (u === 'BA QTY') baQIdx = i;
      else if (u === 'BA VALUE' || u === 'BA VAL') baVIdx = i;

      // Shield LY columns so v16.60's 1-second observer NEVER overwrites Till-Date with Full Month!
      if (mKey === 'V_LY_TILL') {
        vLyTillIdx = i;
        th.setAttribute('data-orig-title-v1626', 'Till ' + cut.shortLabel + ' LY Val');
      } else if (mKey === 'V_LY_TILL_GR') vLyTillGrIdx = i;
      else if (mKey === 'V_LY_FULL') {
        th.setAttribute('data-orig-title-v1626', 'Full Mth LY Val (' + (lyMonth || 'LY') + ')');
      } else if (mKey === 'V_LY_YTD') {
        th.setAttribute('data-orig-title-v1626', 'YTD LY Val (01 Apr–' + cut.shortLabel + ')');
      } else if (mKey === 'V_LY_REM') {
        vLyRemIdx = i;
        th.setAttribute('data-orig-title-v1626', 'Rem Mth LY Val');
      } else if (mKey === 'Q_LY_TILL') {
        qLyTillIdx = i;
        th.setAttribute('data-orig-title-v1626', 'Till ' + cut.shortLabel + ' LY Qty');
      } else if (mKey === 'Q_LY_TILL_GR') qLyTillGrIdx = i;
      else if (mKey === 'Q_LY_FULL') {
        th.setAttribute('data-orig-title-v1626', 'Full Mth LY Qty (' + (lyMonth || 'LY') + ')');
      } else if (mKey === 'Q_LY_YTD') {
        th.setAttribute('data-orig-title-v1626', 'YTD LY Qty (01 Apr–' + cut.shortLabel + ')');
      } else if (mKey === 'Q_LY_REM') {
        qLyRemIdx = i;
        th.setAttribute('data-orig-title-v1626', 'Rem Mth LY Qty');
      }
    }

    if (partyIdx < 0 || (vLyTillIdx < 0 && qLyTillIdx < 0)) {
      applyBulletproofFreeze105(table);
      return;
    }

    var curFullIdx = idxPartyFull105(ds[activeMonth] || ds[refMonth]);
    var lyFullIdx  = idxPartyFull105(String(activeMonth).indexOf('FULL_FY::') === 0 ? ds['FULL_FY::' + lyFy] : ds[lyMonth]);
    var lyTillIdx  = cut.isClosed ? lyFullIdx : idxPartyDailyTill105(lyMonth, ds[lyMonth], cut.day);

    var totCurV = 0, totLyTillV = 0, totLyFullV = 0, totLyRemV = 0;
    var totCurQ = 0, totLyTillQ = 0, totLyFullQ = 0, totLyRemQ = 0;

    var rows = Array.from(tbody.children);
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') || tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633')) continue;
      if (!tr.children[partyIdx]) continue;

      var bEl = tr.children[partyIdx].querySelector('b');
      var pName = String(bEl ? bEl.textContent : tr.children[partyIdx].textContent || '').replace(/LY ONLY/i, '').trim();
      var pKey = normUp(pName);

      if (baQIdx >= 0 && baVIdx >= 0 && tr.children[baQIdx] && tr.children[baVIdx]) {
        var qTxt = String(tr.children[baQIdx].textContent || '').trim();
        if (qTxt !== '' && qTxt !== '0' && qTxt !== '-') {
          cachedBaHtmlByParty105[pKey] = { q: tr.children[baQIdx].innerHTML, v: tr.children[baVIdx].innerHTML };
        } else if (cachedBaHtmlByParty105[pKey] && !tr.classList.contains('krito-lyonly-row-v1660')) {
          if (tr.children[baQIdx].innerHTML !== cachedBaHtmlByParty105[pKey].q) tr.children[baQIdx].innerHTML = cachedBaHtmlByParty105[pKey].q;
          if (tr.children[baVIdx].innerHTML !== cachedBaHtmlByParty105[pKey].v) tr.children[baVIdx].innerHTML = cachedBaHtmlByParty105[pKey].v;
        }
      }

      var cur = lookupParty105(curFullIdx, pName);
      var lyT = lookupParty105(lyTillIdx, pName);
      var lyF = lookupParty105(lyFullIdx, pName);
      var remV = cut.isClosed ? 0 : Math.max(0, lyF.net - lyT.net);
      var remQ = cut.isClosed ? 0 : Math.max(0, lyF.qty - lyT.qty);

      var isVis = (tr.style.display !== 'none' && !tr.classList.contains('krito-gfilt-hidden-v1637'));
      if (isVis) {
        totCurV += cur.net; totLyTillV += lyT.net; totLyFullV += lyF.net; totLyRemV += remV;
        totCurQ += cur.qty; totLyTillQ += lyT.qty; totLyFullQ += lyF.qty; totLyRemQ += remQ;
      }

      var zV = '<span style="color:#94a3b8;font-weight:600;">₹0</span>';
      var zQ = '<span style="color:#94a3b8;font-weight:600;">0</span>';

      if (vLyTillIdx >= 0 && tr.children[vLyTillIdx]) {
        var wantVT = lyT.net ? fmtI(lyT.net) : zV;
        if (tr.children[vLyTillIdx].innerHTML !== wantVT) tr.children[vLyTillIdx].innerHTML = wantVT;
      }
      if (vLyTillGrIdx >= 0 && tr.children[vLyTillGrIdx]) {
        var wantVG = growthBadge(cur.net, lyT.net);
        if (tr.children[vLyTillGrIdx].innerHTML !== wantVG) tr.children[vLyTillGrIdx].innerHTML = wantVG;
      }
      if (vLyRemIdx >= 0 && tr.children[vLyRemIdx]) {
        var wantRV = remV ? fmtI(remV) : zV;
        if (tr.children[vLyRemIdx].innerHTML !== wantRV) tr.children[vLyRemIdx].innerHTML = wantRV;
      }
      if (qLyTillIdx >= 0 && tr.children[qLyTillIdx]) {
        var wantQT = lyT.qty ? fmtQ(lyT.qty) : zQ;
        if (tr.children[qLyTillIdx].innerHTML !== wantQT) tr.children[qLyTillIdx].innerHTML = wantQT;
      }
      if (qLyTillGrIdx >= 0 && tr.children[qLyTillGrIdx]) {
        var wantQG = growthBadge(cur.qty, lyT.qty);
        if (tr.children[qLyTillGrIdx].innerHTML !== wantQG) tr.children[qLyTillGrIdx].innerHTML = wantQG;
      }
      if (qLyRemIdx >= 0 && tr.children[qLyRemIdx]) {
        var wantRQ = remQ ? fmtQ(remQ) : zQ;
        if (tr.children[qLyRemIdx].innerHTML !== wantRQ) tr.children[qLyRemIdx].innerHTML = wantRQ;
      }
    }

    if (table._k97GrandState && table._k97GrandState.grandAcc) {
      var ga = table._k97GrandState.grandAcc;
      ga.vLyTill = totLyTillV; ga.vLyFull = totLyFullV; ga.vLyRem = totLyRemV;
      ga.qLyTill = totLyTillQ; ga.qLyFull = totLyFullQ; ga.qLyRem = totLyRemQ;
    }

    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    var totTr = (tfoot && tfoot.children[0]) ? tfoot.children[0] : null;
    if (totTr) {
      if (vLyTillIdx >= 0 && totTr.children[vLyTillIdx]) {
        var tv = '<b>' + fmtI(totLyTillV) + '</b>';
        if (totTr.children[vLyTillIdx].innerHTML !== tv) totTr.children[vLyTillIdx].innerHTML = tv;
      }
      if (vLyTillGrIdx >= 0 && totTr.children[vLyTillGrIdx]) {
        var tvg = growthBadge(totCurV, totLyTillV);
        if (totTr.children[vLyTillGrIdx].innerHTML !== tvg) totTr.children[vLyTillGrIdx].innerHTML = tvg;
      }
      if (vLyRemIdx >= 0 && totTr.children[vLyRemIdx]) {
        var trv = '<b>' + fmtI(totLyRemV) + '</b>';
        if (totTr.children[vLyRemIdx].innerHTML !== trv) totTr.children[vLyRemIdx].innerHTML = trv;
      }
      if (qLyTillIdx >= 0 && totTr.children[qLyTillIdx]) {
        var tq = '<b>' + fmtQ(totLyTillQ) + '</b>';
        if (totTr.children[qLyTillIdx].innerHTML !== tq) totTr.children[qLyTillIdx].innerHTML = tq;
      }
      if (qLyTillGrIdx >= 0 && totTr.children[qLyTillGrIdx]) {
        var tqg = growthBadge(totCurQ, totLyTillQ);
        if (totTr.children[qLyTillGrIdx].innerHTML !== tqg) totTr.children[qLyTillGrIdx].innerHTML = tqg;
      }
      if (qLyRemIdx >= 0 && totTr.children[qLyRemIdx]) {
        var trq = '<b>' + fmtQ(totLyRemQ) + '</b>';
        if (totTr.children[qLyRemIdx].innerHTML !== trq) totTr.children[qLyRemIdx].innerHTML = trq;
      }

      // Sync hidden bottom tr.total-row to exact totTr HTML so v16.39 clone NEVER blinks!
      var botTot = tbody.querySelector('tr.total-row');
      if (botTot && botTot.innerHTML !== totTr.innerHTML) {
        botTot.innerHTML = totTr.innerHTML;
      }
    }

    applyBulletproofFreeze105(table);
  }

  window._kritoV16105Shared = {
    applyBulletproofFreeze: applyBulletproofFreeze105,
    freezeState: FREEZE_STATE_105,
    getYesterdayCutoff: getYesterdayCutoff105,
    fixStoreTillDateAndFreeze: fixStoreTillDateShieldV1660AndZeroBlink105
  };

  var raf105 = 0;
  function schedule105() {
    if (raf105) cancelAnimationFrame(raf105);
    raf105 = requestAnimationFrame(function() {
      raf105 = 0;
      try { fixStoreTillDateShieldV1660AndZeroBlink105(); } catch (e) {}
    });
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var frzBtn = t.closest('[data-k105-frz-key]');
    if (frzBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var sc = frzBtn.getAttribute('data-k105-frz-scope') || 'STORE';
      var ky = frzBtn.getAttribute('data-k105-frz-key') || '';
      var fs = FREEZE_STATE_105[sc];
      if (!fs.unfroze && fs.colKey === ky) { fs.unfroze = true; fs.colKey = ''; }
      else { fs.unfroze = false; fs.colKey = ky; }
      var tbl = frzBtn.closest('table');
      if (tbl) applyBulletproofFreeze105(tbl);
      return;
    }

    var unBtn = t.closest('[data-k105-unfrz]');
    if (unBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var sc2 = unBtn.getAttribute('data-k105-unfrz') || 'STORE';
      FREEZE_STATE_105[sc2].unfroze = true;
      FREEZE_STATE_105[sc2].colKey = '';
      FREEZE_STATE_105[sc2].rowIdx = -1;
      if (sc2 === 'STORE') {
        var sTb = document.getElementById('liveStoreTbody');
        if (sTb) applyBulletproofFreeze105(sTb.closest('table'));
      } else {
        ['subStoreModalRoot', 'kritoUnitFsModalRootV1634'].forEach(function(id) {
          var r = document.getElementById(id), tbl2 = r ? r.querySelector('.fs-modal-card table') : null;
          if (tbl2) applyBulletproofFreeze105(tbl2);
        });
      }
      return;
    }

    var rFrzBtn = t.closest('.krito-freeze-row-btn-v1624');
    if (rFrzBtn && rFrzBtn.closest('#liveStoreTbody')) {
      ev.preventDefault(); ev.stopPropagation();
      var ri = parseInt(rFrzBtn.getAttribute('data-freeze-row-v1624') || '-1', 10);
      FREEZE_STATE_105.STORE.rowIdx = (FREEZE_STATE_105.STORE.rowIdx === ri) ? -1 : ri;
      var sTb2 = document.getElementById('liveStoreTbody');
      if (sTb2) applyBulletproofFreeze105(sTb2.closest('table'));
      return;
    }

    if (t.closest('#kritoMultiTypeBtnBarV1631') || t.closest('.krito-mtmon-wrap-v1640') || t.closest('#kritoStoreExpandFsBtnV1624') || t.closest('#kritoHideColWrapV1626')) {
      var wrap = document.getElementById('liveStoreScrollWrap');
      var savedL = wrap ? wrap.scrollLeft : 0;
      setTimeout(function() {
        schedule105();
        if (wrap && savedL > 0 && wrap.scrollLeft === 0) wrap.scrollLeft = savedL;
      }, 160);
      setTimeout(function() {
        schedule105();
        if (wrap && savedL > 0 && wrap.scrollLeft === 0) wrap.scrollLeft = savedL;
      }, 480);
      setTimeout(schedule105, 920);
    }
  }, true);

  window.addEventListener('resize', function() {
    window.syncExcelFreezeAllTablesV1640();
  });

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16105A) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(schedule105, 220);
        setTimeout(schedule105, 680);
        setTimeout(schedule105, 1150);
        return res;
      };
      window[fn]._v16105A = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    setTimeout(schedule105, 320);
    setTimeout(schedule105, 900);
    setTimeout(schedule105, 1450);
  }

})();

/* ===== BLOCK S074_installUnitModalFreezeAndPermanentColLockV16105B ===== */
(function installUnitModalFreezeAndPermanentColLockV16105B() {

  if (window._kritoV16105BUnitFreezeInstalled) return;
  window._kritoV16105BUnitFreezeInstalled = true;

  var sp105B = new URLSearchParams(window.location.search || '');
  if (sp105B.get('ba') === '1' || sp105B.has('ba_unit') || sp105B.has('unit_name')) return;

  var S = window._kritoV16105Shared;
  if (!S) return;

  function ensureUnitModalFullLayoutAndFreeze105(rootEl) {
    if (!rootEl || !rootEl.firstElementChild) return;
    var table = rootEl.querySelector('.fs-modal-card table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    // 1. Keep upgraded Value/Qty/Till-Date/FY + Category Sale columns locked (fixes 04:12 revert!)
    var hasMetricCols = !!theadRow.querySelector('th.k97-metric-th, th.k96-metric-th');
    var hasCatSaleCol = !!theadRow.querySelector('th.k97-th-catsale');

    if (!hasMetricCols && window._kritoV1697AHelpers && typeof window._kritoV1697AHelpers.runAll === 'function') {
      try { window._kritoV1697AHelpers.runAll(); } catch (e) {}
    }
    if (!hasCatSaleCol && window._kritoV1697BShared && typeof window._kritoV1697BShared.injectAllCategorySaleCols === 'function') {
      try { window._kritoV1697BShared.injectAllCategorySaleCols(); } catch (e) {}
    }

    // 2. Shield Unit modal LY headers & sync hidden bottom tr.total-row (zero blink!)
    var ths = Array.from(theadRow.children);
    for (var i = 0; i < ths.length; i++) {
      var mKey = ths[i].getAttribute('data-k97-key') || ths[i].getAttribute('data-k96-key') || '';
      if (mKey === 'V_LY_TILL' || mKey === 'V_LY_FULL' || mKey === 'Q_LY_TILL' || mKey === 'Q_LY_FULL' || mKey === 'V_LY_YTD' || mKey === 'Q_LY_YTD' || mKey === 'V_LY_REM' || mKey === 'Q_LY_REM') {
        var cur26 = ths[i].getAttribute('data-orig-title-v1626') || '';
        if (cur26.toUpperCase().indexOf('LY ') === 0) {
          ths[i].setAttribute('data-orig-title-v1626', 'Unit_' + mKey);
        }
      }
    }

    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (tfoot && tfoot.children[0]) {
      while (tfoot.children.length > 1) tfoot.lastElementChild.remove();
      var botTot = tbody.querySelector('tr.total-row');
      if (botTot && botTot.innerHTML !== tfoot.children[0].innerHTML) {
        botTot.innerHTML = tfoot.children[0].innerHTML;
      }
    }

    // 3. Clean sticky overflow container + Default Freeze right after Party / Active Store Name
    var scrollWrap = table.closest('.table-scroll');
    if (scrollWrap) {
      scrollWrap.style.position = 'relative';
      scrollWrap.style.overflow = 'auto';
    }

    S.applyBulletproofFreeze(table);
  }

  function runAllUnitModals105() {
    ensureUnitModalFullLayoutAndFreeze105(document.getElementById('subStoreModalRoot'));
    ensureUnitModalFullLayoutAndFreeze105(document.getElementById('kritoUnitFsModalRootV1634'));
  }

  // Re-lock Unit/Location layout & Freeze Panes whenever Category Sale popup closes
  if (typeof window.closeCatSaleModalV1697 === 'function' && !window.closeCatSaleModalV1697._v16105B) {
    var origCloseCat = window.closeCatSaleModalV1697;
    window.closeCatSaleModalV1697 = function() {
      var res = origCloseCat.apply(this, arguments);
      setTimeout(runAllUnitModals105, 60);
      setTimeout(runAllUnitModals105, 220);
      return res;
    };
    window.closeCatSaleModalV1697._v16105B = true;
  }

  function attachUnitObservers105() {
    ['subStoreModalRoot', 'kritoUnitFsModalRootV1634'].forEach(function(id) {
      var el = document.getElementById(id);
      if (!el || el._k105UnitObs) return;
      el._k105UnitObs = true;
      var obs = new MutationObserver(function() {
        if (!el.firstElementChild) return;
        setTimeout(function() { ensureUnitModalFullLayoutAndFreeze105(el); }, 180);
        setTimeout(function() { ensureUnitModalFullLayoutAndFreeze105(el); }, 420);
      });
      obs.observe(el, { childList: true });
    });
  }
  attachUnitObservers105();
  setTimeout(attachUnitObservers105, 900);

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('.party-plus-btn') || t.closest('#kritoMultiUnitBtnV1634') || t.closest('.krito-ufm-typebar-v1634') || t.closest('#kritoUnitFsModalRootV1634') || t.closest('#subStoreModalRoot')) {
      setTimeout(runAllUnitModals105, 200);
      setTimeout(runAllUnitModals105, 480);
    }
  }, true);

  document.addEventListener('input', function(ev) {
    if (ev.target && (ev.target.id === 'kritoUfmSearchV1634' || ev.target.id === 'subStoreSearchInp')) {
      setTimeout(runAllUnitModals105, 200);
    }
  }, true);

})();

/* ===== BLOCK S077_installKritoSafeFastAndToolbarV16109Fix2 ===== */
(function installKritoSafeFastAndToolbarV16109Fix2() {

  if (window._kritoV16109Fix2Installed) return;
  window._kritoV16109Fix2Installed = true;
  window._kritoV16109FixInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  var isBaPortal = (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name'));

  // =========================================================================
  // PART 1: SAFE FAST REFRESH (INDEXEDDB CACHE + 2-STAGE PRIORITY LOAD)
  // =========================================================================
  var IDB_NAME = 'KritoLiveShardCacheV108';
  var IDB_STORE = 'shards';
  var idbConn = null;
  var memVer = '', memAssembled = null, memAllComplete = false, memJsonStr = '';
  var bgStage2Ver = '', earlyHydrating = false;
  var prevFetch = (typeof window.fetch === 'function') ? window.fetch.bind(window) : null;

  function openDb() {
    if (idbConn) return Promise.resolve(idbConn);
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    return new Promise(function(resolve) {
      var done = false;
      var t = setTimeout(function() { if (!done) { done = true; resolve(null); } }, 1800);
      try {
        var req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function(ev) {
          var db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE, { keyPath: 'k' });
        };
        req.onsuccess = function(ev) {
          if (done) return; done = true; clearTimeout(t);
          idbConn = ev.target.result; resolve(idbConn);
        };
        req.onerror = function() { if (!done) { done = true; clearTimeout(t); resolve(null); } };
      } catch (e) { if (!done) { done = true; clearTimeout(t); resolve(null); } }
    });
  }

  function idbReadAll(verKey) {
    if (!verKey) return Promise.resolve({});
    return openDb().then(function(db) {
      if (!db) return {};
      return new Promise(function(resolve) {
        var done = false;
        var t = setTimeout(function() { if (!done) { done = true; resolve({}); } }, 2200);
        try {
          var req = db.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).getAll();
          req.onsuccess = function() {
            if (done) return; done = true; clearTimeout(t);
            var map = {}, arr = req.result || [];
            for (var i = 0; i < arr.length; i++) {
              if (arr[i] && arr[i].v === verKey && arr[i].p && arr[i].d) map[arr[i].p] = arr[i].d;
            }
            resolve(map);
          };
          req.onerror = function() { if (!done) { done = true; clearTimeout(t); resolve({}); } };
        } catch (e) { if (!done) { done = true; clearTimeout(t); resolve({}); } }
      });
    });
  }

  function idbSave(verKey, entries, pruneOld) {
    if (!verKey || !Array.isArray(entries) || entries.length === 0) return;
    openDb().then(function(db) {
      if (!db) return;
      try {
        var store = db.transaction(IDB_STORE, 'readwrite').objectStore(IDB_STORE);
        for (var i = 0; i < entries.length; i++) {
          var e = entries[i];
          if (e && e.path && e.data) store.put({ k: verKey + '::' + e.path, v: verKey, p: e.path, d: e.data });
        }
        if (pruneOld) {
          var cur = store.openCursor();
          cur.onsuccess = function(ev) {
            var c = ev.target.result; if (!c) return;
            if (c.value && c.value.v !== verKey) c.delete();
            c.continue();
          };
        }
      } catch (e) {}
    });
  }

  function xhrText(urlStr) {
    return new Promise(function(resolve, reject) {
      try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', urlStr, true);
        xhr.timeout = 25000;
        xhr.onload = function() {
          if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.responseText);
          else reject(new Error('HTTP ' + xhr.status));
        };
        xhr.onerror = function() { reject(new Error('Network error')); };
        xhr.ontimeout = function() { reject(new Error('Timeout')); };
        xhr.send();
      } catch (e) { reject(e); }
    });
  }

  async function fetchShardRetry(urlStr) {
    var f = prevFetch || window.fetch.bind(window);
    for (var att = 1; att <= 3; att++) {
      try {
        var res = await f(urlStr, { cache: att === 1 ? 'default' : 'no-store' });
        if (res && res.ok) {
          var j = await res.json();
          if (j && typeof j === 'object') return j;
        }
      } catch (e) {}
      if (att < 3) await new Promise(function(r) { setTimeout(r, att * 450); });
    }
    return null;
  }

  function mergeDatasets(target, src) {
    if (!src || typeof src !== 'object') return;
    Object.keys(src).forEach(function(tk) {
      var tObj = src[tk]; if (!tObj || typeof tObj !== 'object') return;
      if (!target[tk]) target[tk] = {};
      Object.keys(tObj).forEach(function(br) {
        var bObj = tObj[br]; if (!bObj || typeof bObj !== 'object') return;
        if (!target[tk][br]) target[tk][br] = {};
        Object.keys(bObj).forEach(function(pk) { target[tk][br][pk] = bObj[pk]; });
      });
    });
  }

  async function runPool(items, limit, fn) {
    var idx = 0, workers = [];
    for (var w = 0; w < Math.min(limit, items.length); w++) {
      workers.push((async function() {
        while (idx < items.length) {
          var cur = idx++;
          await fn(items[cur]);
        }
      })());
    }
    await Promise.all(workers);
  }

  function splitPriority(manifest, files) {
    var lid = sp.get('id') || '';
    var lm = (manifest && manifest.links) || {};
    var lo = lid ? lm[lid] : Object.values(lm)[0];
    var pType = (lo && Array.isArray(lo.dataTypes) && lo.dataTypes[0]) ? String(lo.dataTypes[0]).toUpperCase() : 'TERTIARY';
    var fyMap = {};
    for (var i = 0; i < files.length; i++) if (files[i] && files[i].fy) fyMap[String(files[i].fy)] = true;
    var top2 = new Set(Object.keys(fyMap).sort().reverse().slice(0, 2));
    var otherTypes = ['STOCK', 'SELL_IN', 'SELL_OUT', 'BRAND_ORDER', 'PAYMENT_COLL', 'TARGET_SHEET', 'TERTIARY'].filter(function(k) { return k !== pType; });
    var pri = [], rest = [];
    for (var j = 0; j < files.length; j++) {
      var f = files[j]; if (!f || !f.path) continue;
      var u = String(f.path).toUpperCase();
      if (top2.has(String(f.fy || '')) && !otherTypes.some(function(nt) { return u.indexOf('_' + nt) !== -1; })) pri.push(f);
      else rest.push(f);
    }
    return pri.length ? { priority: pri, rest: rest } : { priority: files.slice(), rest: [] };
  }

  function isTypingOrPin() {
    if (document.getElementById('viewerPinInp')) return true;
    var ae = document.activeElement;
    if (!ae) return false;
    var tag = String(ae.tagName || '').toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  }

  async function hydrateFast(manifest, baseUrl, waitAll) {
    if (!manifest || typeof manifest !== 'object') return manifest;
    var meta = manifest._kritoSplitV1686;
    if (!meta || !Array.isArray(meta.files) || meta.files.length === 0) {
      if (!manifest.brands && manifest.datasets && manifest.datasets.TERTIARY) manifest.brands = manifest.datasets.TERTIARY;
      return manifest;
    }
    var verKey = String(meta.generatedAtIso || manifest.generatedAtIso || '');
    if (verKey && memVer === verKey && memAssembled && (!waitAll || memAllComplete)) return memAssembled;

    var baseObj;
    try { baseObj = new URL(baseUrl || './live_data.json', window.location.href); }
    catch (e) { baseObj = new URL('./live_data.json', window.location.href); }

    var cached = await idbReadAll(verKey);
    var merged = {};
    if (manifest.datasets) mergeDatasets(merged, manifest.datasets);

    var allF = meta.files.filter(function(f) { return f && f.path; });
    var missing = [];
    for (var i = 0; i < allF.length; i++) {
      if (cached[allF[i].path]) mergeDatasets(merged, cached[allF[i].path]);
      else missing.push(allF[i]);
    }

    if (missing.length === 0) {
      var outC = Object.assign({}, manifest, { datasets: merged, brands: merged.TERTIARY || {}, _kritoSplitMergedV1686: true, _kritoAllShardsReady108: true });
      memVer = verKey; memAssembled = outC; memAllComplete = true; memJsonStr = '';
      return outC;
    }

    var lists = waitAll ? { priority: missing, rest: [] } : splitPriority(manifest, missing);
    var appEl = document.getElementById('app');
    var doneCnt = 0, priLen = lists.priority.length;
    function showProg() {
      if (!appEl || appEl.querySelector('table') || document.getElementById('viewerPinInp')) return;
      appEl.innerHTML = '<div class="lock-screen">⚡ Fast Loading Live Data (' + doneCnt + ' / ' + priLen + ' Files)...</div>';
    }
    if (!waitAll && priLen > 0) showProg();

    var fetchedPri = [];
    await runPool(lists.priority, 6, async function(fe) {
      var u = new URL(fe.path, baseObj);
      u.searchParams.set('_v', verKey || String(Date.now()));
      var sh = await fetchShardRetry(u.toString());
      doneCnt++;
      if (!waitAll) showProg();
      if (sh && sh.datasets) {
        mergeDatasets(merged, sh.datasets);
        fetchedPri.push({ path: fe.path, data: sh.datasets });
      }
    });
    if (fetchedPri.length) idbSave(verKey, fetchedPri, lists.rest.length === 0);

    var assembled = Object.assign({}, manifest, {
      datasets: merged, brands: merged.TERTIARY || {},
      _kritoSplitMergedV1686: true, _kritoAllShardsReady108: (lists.rest.length === 0)
    });
    memVer = verKey; memAssembled = assembled; memAllComplete = (lists.rest.length === 0); memJsonStr = '';

    if (lists.rest.length > 0 && bgStage2Ver !== verKey) {
      bgStage2Ver = verKey;
      (async function() {
        try {
          var fetchedBg = [];
          await runPool(lists.rest, 4, async function(fe) {
            var u = new URL(fe.path, baseObj);
            u.searchParams.set('_v', verKey || String(Date.now()));
            var sh = await fetchShardRetry(u.toString());
            if (sh && sh.datasets) {
              mergeDatasets(merged, sh.datasets);
              fetchedBg.push({ path: fe.path, data: sh.datasets });
            }
          });
          if (fetchedBg.length) idbSave(verKey, fetchedBg, true);
          assembled.brands = merged.TERTIARY || {};
          assembled._kritoAllShardsReady108 = true;
          if (memVer === verKey) { memAllComplete = true; memJsonStr = ''; }
          if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD === assembled && !isTypingOrPin() && typeof window.renderApp === 'function') {
            var sy = window.scrollY || 0;
            window.renderApp();
            try { window.scrollTo(0, sy); } catch (e) {}
          }
        } catch (e) {} finally { if (bgStage2Ver === verKey) bgStage2Ver = ''; }
      })();
    }
    return assembled;
  }

  function isLiveJsonUrl(urlStr, method) {
    if (String(method || 'GET').toUpperCase() !== 'GET') return false;
    var c = String(urlStr || '').split('?')[0].split('#')[0].toLowerCase();
    return c === 'live_data.json' || c === './live_data.json' || c.slice(-15) === '/live_data.json';
  }

  if (prevFetch && !window.fetch._v16109Fix2) {
    window.fetch = async function(input, init) {
      var u = (typeof input === 'string') ? input : (input && input.url ? String(input.url) : '');
      var m = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      if (isLiveJsonUrl(u, m)) {
        try {
          var txt = await xhrText(u);
          var p = null; try { p = JSON.parse(txt); } catch (e) {}
          if (!p || !p._kritoSplitV1686 || !Array.isArray(p._kritoSplitV1686.files)) {
            return new Response(txt, { status: 200, headers: { 'Content-Type': 'application/json' } });
          }
          var a = await hydrateFast(p, u, isBaPortal);
          var vk = String((p._kritoSplitV1686 && p._kritoSplitV1686.generatedAtIso) || p.generatedAtIso || '');
          var outS = (vk && memVer === vk && memJsonStr) ? memJsonStr : JSON.stringify(a);
          if (vk && memVer === vk && !memJsonStr) memJsonStr = outS;
          return new Response(outS, { status: 200, headers: { 'Content-Type': 'application/json' } });
        } catch (e) { return prevFetch(input, init); }
      }
      return prevFetch(input, init);
    };
    window.fetch._v16109Fix2 = true;
  }

  if (typeof window.fetchLiveReportData === 'function' && !window.fetchLiveReportData._v16109Fix2) {
    window.fetchLiveReportData = async function(isAutoTick) {
      if (typeof IS_FETCHING_NOW !== 'undefined' && IS_FETCHING_NOW) return;
      if (typeof IS_FETCHING_NOW !== 'undefined') IS_FETCHING_NOW = true;
      try {
        var raw = await xhrText('./live_data.json?_t=' + Date.now());
        var manifest = JSON.parse(raw);
        var prevIso = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) ? LIVE_PAYLOAD.generatedAtIso : '';
        var changed = (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD || !LIVE_PAYLOAD._kritoSplitMergedV1686 || (manifest && manifest.generatedAtIso !== prevIso));
        if (isAutoTick && !changed) return;
        LIVE_PAYLOAD = await hydrateFast(manifest, './live_data.json', false);
        if (!isAutoTick || changed) {
          var sy = window.scrollY || 0;
          var tEl = document.getElementById('liveStoreScrollWrap');
          var ty = tEl ? tEl.scrollTop : 0;
          if (typeof window.renderApp === 'function') window.renderApp();
          window.scrollTo(0, sy);
          var ntEl = document.getElementById('liveStoreScrollWrap');
          if (ntEl) ntEl.scrollTop = ty;
        }
      } catch (err) {
        if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) {
          var appEl = document.getElementById('app');
          if (appEl) appEl.innerHTML = '<div class="lock-screen"><h3>⚠️ Unable to Load Live Data</h3><p style="color:#64748b;font-size:13px;">' + String(err && err.message || err) + '</p><button onclick="manualRefreshClick()" style="background:#2563eb;color:#fff;border:none;padding:9px 18px;border-radius:8px;font-weight:700;cursor:pointer;">🔄 Retry</button></div>';
        }
      } finally {
        if (typeof IS_FETCHING_NOW !== 'undefined') IS_FETCHING_NOW = false;
        if (typeof TIMER_SECONDS !== 'undefined') TIMER_SECONDS = 30;
        var el = document.getElementById('liveTimerText');
        if (el) el.textContent = '30s';
      }
    };
    window.fetchLiveReportData._v16109Fix2 = true;
  }

  function interceptEarlyManifest() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return false;
    if (!LIVE_PAYLOAD._kritoSplitV1686 || LIVE_PAYLOAD._kritoSplitMergedV1686) {
      earlyHydrating = false;
      return false;
    }
    if (earlyHydrating) return true;
    earlyHydrating = true;
    var mCopy = LIVE_PAYLOAD;
    var appEl = document.getElementById('app');
    if (appEl && !appEl.querySelector('table') && !document.getElementById('viewerPinInp')) {
      appEl.innerHTML = '<div class="lock-screen">⚡ Loading Live Data...</div>';
    }
    hydrateFast(mCopy, './live_data.json', false).then(function(assembled) {
      LIVE_PAYLOAD = assembled;
      if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = '';
      earlyHydrating = false;
      if (typeof window.renderApp === 'function') window.renderApp();
    }).catch(function() { earlyHydrating = false; });
    return true;
  }

  if (isBaPortal) return;

  // =========================================================================
  // PART 2: SAFE ZERO-BLINK TILL-DATE LOCK (takeRecords() -> 0% LOOP)
  // =========================================================================
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) { return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;'); }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + ' Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(2) + ' L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + ' K';
    return sg + '₹' + Math.round(a);
  }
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
  function shiftFy(fy, dy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return '';
    var sy = parseInt(m[1], 10) + dy;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fyMonths(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return [];
    var sy = parseInt(m[1], 10);
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getYesterdayCut(refMonth) {
    var p = parseMon(refMonth);
    if (!p) return { day: 31, totalDays: 31, isClosed: true, monShort: '', lyShort: '' };
    var totalDays = daysInMon(p.year, p.monNum);
    var now = new Date();
    var ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    var ms = SHORT_MON[p.monNum] || p.mon3;
    var lyYr2 = String(p.year - 1).slice(-2);
    if (p.year < ny || (p.year === ny && p.monNum < nm)) {
      return { day: totalDays, totalDays: totalDays, isClosed: true, monShort: ms, lyShort: totalDays + '-' + ms + '-' + lyYr2 };
    }
    var day = (p.year === ny && p.monNum === nm) ? Math.max(1, Math.min(nd - 1, totalDays)) : 1;
    return { day: day, totalDays: totalDays, isClosed: false, monShort: ms, lyShort: day + '-' + ms + '-' + lyYr2 };
  }
  function getBrandDs(typeOpt) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = typeOpt || (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE ? ACTIVE_DATA_TYPE : 'TERTIARY');
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    return null;
  }
  function getPeriod(pk, typeOpt) { var d = getBrandDs(typeOpt); return (d && pk && d[pk]) ? d[pk] : null; }
  function getFlt() {
    var cl = '', pl = '';
    try {
      var gf = window._kritoGlobalFilterV1637 || window._kritoGlobalFilterStateV1637;
      if (gf) { if (gf.cluster) cl = normUp(gf.cluster); if (gf.party) pl = String(gf.party).trim().toLowerCase(); }
    } catch (e) {}
    return { clusterUp: cl, partyLow: pl, hasFilter: !!(cl || pl) };
  }
  function pctBadge(cur, ly, hasLy) {
    if (!hasLy || Number(ly) === 0) return Number(cur) > 0 ? '<span class="krito-ly4-badge-v1648 is-new">★ NEW</span>' : '<span class="krito-ly4-badge-v1648 is-flat">0.0%</span>';
    var p = ((Number(cur) - Number(ly)) / Math.abs(Number(ly))) * 100;
    if (!isFinite(p)) return '<span class="krito-ly4-badge-v1648 is-flat">0.0%</span>';
    return '<span class="krito-ly4-badge-v1648 ' + (p >= 0 ? 'is-pos' : 'is-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function sumFull(pObj, flt) {
    var o = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!pObj) return o;
    if (!flt || !flt.hasFilter) {
      var gt = pObj.grandTotal || pObj.summary;
      if (gt && (Number(gt.qty) || Number(gt.net) || Number(gt.mrp))) {
        return { qty: Number(gt.qty) || 0, net: Number(gt.net) || 0, mrp: Number(gt.mrp) || 0, disc: Number(gt.disc) || 0, hasData: true };
      }
    }
    if (Array.isArray(pObj.stores)) {
      for (var i = 0; i < pObj.stores.length; i++) {
        var s = pObj.stores[i]; if (!s) continue;
        if (flt && flt.clusterUp && normUp(s.manager || 'Unassigned') !== flt.clusterUp) continue;
        if (flt && flt.partyLow && String(s.party || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
        o.qty += Number(s.qty) || 0; o.net += Number(s.net) || 0; o.mrp += Number(s.mrp) || 0; o.disc += Number(s.disc) || 0; o.hasData = true;
      }
    }
    return o;
  }
  function sumDaily(pk, pObj, d1, d2, flt) {
    var o = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    var p = parseMon(pk); if (!p || !pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return o;
    var ym = p.year + '-' + pad2(p.monNum) + '-';
    var pL = pObj.daily.p || [], cL = pObj.daily.c || [], rows = pObj.daily.r;
    for (var i = 0; i < rows.length; i++) {
      var dr = rows[i], iso = String(dr[0] || '');
      if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
      var dn = parseInt(iso.slice(8, 10), 10);
      if (dn < d1 || dn > d2) continue;
      if (!flt || !flt.hasFilter) {
        o.qty += Number(dr[2]) || 0; o.net += Number(dr[3]) || 0; o.mrp += Number(dr[4]) || 0; o.disc += Number(dr[5]) || 0; o.hasData = true;
        continue;
      }
      var ents = Array.isArray(dr[6]) ? dr[6] : [];
      for (var j = 0; j < ents.length; j++) {
        var e = ents[j];
        if (flt.clusterUp && normUp(cL[e[1]] || 'Unassigned') !== flt.clusterUp) continue;
        if (flt.partyLow && String(pL[e[0]] || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
        o.qty += Number(e[2]) || 0; o.net += Number(e[3]) || 0; o.mrp += Number(e[4]) || 0; o.disc += Number(e[5]) || 0; o.hasData = true;
      }
    }
    return o;
  }
  function sumHdr(pObj, hName, flt) {
    if (!pObj) return { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!hName || hName === 'ALL_WITH_PROMO') return sumFull(pObj, flt);
    var allow = null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s41 = window.getStrictAllowedHeaderSetV1641(hName);
      if (s41 instanceof Set && s41.size > 0) allow = s41;
    }
    if (!allow && typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues && Array.isArray(ACTIVE_LINK.allowedHeaderValues[hName])) {
      allow = new Set(ACTIVE_LINK.allowedHeaderValues[hName].map(normUp));
    }
    var attrs = pObj.attributes || {}, aObj = attrs[hName];
    if (!aObj) {
      var hu = normUp(hName), ks = Object.keys(attrs);
      for (var k = 0; k < ks.length; k++) if (normUp(ks[k]) === hu) { aObj = attrs[ks[k]]; break; }
    }
    if (!aObj) return sumFull(pObj, flt);
    if ((!flt || !flt.hasFilter) && aObj.totalsMetrics) {
      var o = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
      var vals = Array.isArray(aObj.values) ? aObj.values : Object.keys(aObj.totalsMetrics);
      for (var i = 0; i < vals.length; i++) {
        var v = vals[i], vu = normUp(v);
        if (allow) { if (!allow.has(vu)) continue; }
        else if (vu.indexOf('PROMO') !== -1) continue;
        var arr = aObj.totalsMetrics[v];
        if (Array.isArray(arr)) { o.qty += Number(arr[0]) || 0; o.net += Number(arr[1]) || 0; o.mrp += Number(arr[2]) || 0; o.disc += Number(arr[3]) || 0; o.hasData = true; }
      }
      return o;
    }
    var fUnf = sumFull(pObj, null), hUnf = sumHdr(pObj, hName, null), fFlt = sumFull(pObj, flt);
    if (!fFlt.hasData || !hUnf.hasData || !fUnf.hasData) return fFlt;
    return {
      qty: fUnf.qty > 0 ? Math.round(fFlt.qty * (hUnf.qty / fUnf.qty)) : 0,
      net: fUnf.net > 0 ? Math.round(fFlt.net * (hUnf.net / fUnf.net)) : 0,
      mrp: fUnf.mrp > 0 ? Math.round(fFlt.mrp * (hUnf.mrp / fUnf.mrp)) : 0,
      disc: fUnf.disc > 0 ? Math.round(fFlt.disc * (hUnf.disc / fUnf.disc)) : 0,
      hasData: true
    };
  }
  function scaleDaily(dSum, pObj, hName, flt) {
    if (!dSum || !dSum.hasData || !hName || hName === 'ALL_WITH_PROMO') return dSum;
    var fA = sumFull(pObj, flt), fH = sumHdr(pObj, hName, flt);
    if (!fA.hasData || !fH.hasData) return dSum;
    return {
      qty: fA.qty > 0 ? Math.round(dSum.qty * (fH.qty / fA.qty)) : 0,
      net: fA.net > 0 ? Math.round(dSum.net * (fH.net / fA.net)) : 0,
      mrp: fA.mrp > 0 ? Math.round(dSum.mrp * (fH.mrp / fA.mrp)) : 0,
      disc: fA.disc > 0 ? Math.round(dSum.disc * (fH.disc / fA.disc)) : 0,
      hasData: true
    };
  }

  var snapKey = '', snapVal = null;
  function getSnap() {
    if (document.getElementById('viewerPinInp')) return null;
    var cal = window._kritoTopCalendarStateV1648 || { active: false };
    if (cal.active && cal.fromIso && cal.toIso) return null;
    var activeP = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    if (!activeP || typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var activeType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE) : 'TERTIARY';
    var activeBrand = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? String(ACTIVE_BRAND) : 'ARROW';
    var hdrSel = document.getElementById('kritoHeroHdrSelV1649');
    var activeHdr = (hdrSel && hdrSel.value) ? hdrSel.value : '';
    var flt = getFlt();
    var k = [LIVE_PAYLOAD.generatedAtIso || '', LIVE_PAYLOAD._kritoAllShardsReady108 ? '1' : '0', (new Date()).toISOString().slice(0, 10), activeType, activeBrand, activeP, activeHdr, flt.clusterUp, flt.partyLow].join('|');
    if (snapKey === k && snapVal) return snapVal;

    var refMonth = parseMon(activeP) ? activeP : '';
    var refFy = refMonth ? monToFy(refMonth) : (activeP.indexOf('FULL_FY::') === 0 ? activeP.slice(9) : '');
    if (!refMonth && refFy) {
      var fms = fyMonths(refFy);
      for (var fi = fms.length - 1; fi >= 0; fi--) if (getPeriod(fms[fi])) { refMonth = fms[fi]; break; }
    }
    if (!refMonth) return null;

    var curMObj = getPeriod(refMonth), lyMonth = shiftMon(refMonth, -1), lyMObj = getPeriod(lyMonth), lyFy = shiftFy(refFy, -1);
    var cut = getYesterdayCut(refMonth), tillTag = 'Till ' + cut.day + ' ' + cut.monShort;
    var curMthFull = sumHdr(curMObj, activeHdr, flt), lyMthFull = sumHdr(lyMObj, activeHdr, flt);
    var lyMthTill = cut.isClosed ? lyMthFull : scaleDaily(sumDaily(lyMonth, lyMObj, 1, cut.day, flt), lyMObj, activeHdr, flt);

    var curFyMs = fyMonths(refFy), lyFyMs = fyMonths(lyFy);
    var refIdx = curFyMs.indexOf(refMonth); if (refIdx < 0) refIdx = curFyMs.length - 1;
    var curYrTill = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false }, lyYrTill = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    for (var i = 0; i <= refIdx; i++) {
      var cp = sumHdr(getPeriod(curFyMs[i]), activeHdr, flt);
      if (cp.hasData) { curYrTill.qty += cp.qty; curYrTill.net += cp.net; curYrTill.mrp += cp.mrp; curYrTill.disc += cp.disc; curYrTill.hasData = true; }
      var lp = (i === refIdx && !cut.isClosed) ? scaleDaily(sumDaily(lyFyMs[i], getPeriod(lyFyMs[i]), 1, cut.day, flt), getPeriod(lyFyMs[i]), activeHdr, flt) : sumHdr(getPeriod(lyFyMs[i]), activeHdr, flt);
      if (lp.hasData) { lyYrTill.qty += lp.qty; lyYrTill.net += lp.net; lyYrTill.mrp += lp.mrp; lyYrTill.disc += lp.disc; lyYrTill.hasData = true; }
    }

    var hero = {};
    ['qty', 'net', 'mrp', 'disc'].forEach(function(mk) {
      var fmt = mk === 'qty' ? fmtQ : fmtI;
      hero[mk] = {
        hideR0: cut.isClosed,
        l0: 'Curr Mth LY <b>(' + esc(tillTag) + ')</b>',
        rt0: '<span class="krito-ly4-val-v1648">' + (lyMthTill.hasData ? fmt(lyMthTill[mk] || 0) : '-') + '</span>' + pctBadge(curMthFull[mk] || 0, lyMthTill[mk] || 0, lyMthTill.hasData),
        l2: 'Curr Yr LY <b>(' + esc(tillTag) + ')</b><span class="krito-ly4-subcur-v1648">YTD ' + esc(refFy) + ': ' + fmt(curYrTill[mk] || 0) + '</span>',
        rt2: '<span class="krito-ly4-val-v1648">' + (lyYrTill.hasData ? fmt(lyYrTill[mk] || 0) : '-') + '</span>' + pctBadge(curYrTill[mk] || 0, lyYrTill[mk] || 0, lyYrTill.hasData)
      };
    });

    var pace = null;
    if (activeType === 'TERTIARY' && activeP.indexOf('FULL_FY::') !== 0) {
      var curTot = sumFull(curMObj, flt), lyTot = sumFull(lyMObj, flt);
      var pdQ = curTot.qty / Math.max(1, cut.day), pdV = curTot.net / Math.max(1, cut.day);
      var lyValH = '<span style="color:#94a3b8;font-size:12px;">No LY Data</span>', lySubT = 'No LY Data (' + lyMonth + ')', lyAvgH = '';
      if (lyTot.hasData && (lyTot.qty !== 0 || lyTot.net !== 0)) {
        if (cut.isClosed) {
          var gr = lyTot.net > 0 ? (((curTot.net - lyTot.net) / lyTot.net) * 100).toFixed(1) : '0.0';
          lyValH = '<span class="pv-qty">' + fmtQ(lyTot.qty) + ' Qty</span><span class="pv-amt">' + fmtI(lyTot.net) + '</span>';
          lySubT = 'LY ' + lyMonth + ' Actual Closing | Cur vs LY: ' + (Number(gr) >= 0 ? '+' : '') + gr + '%';
          lyAvgH = 'LY ' + esc(lyMonth) + ' Avg/Day: <b style="color:#fff;">' + fmtQ(lyTot.qty / Math.max(1, cut.totalDays)) + ' Qty</b> | <b style="color:#38bdf8;">' + fmtI(lyTot.net / Math.max(1, cut.totalDays)) + '</b>';
        } else {
          var remD = Math.max(0, cut.totalDays - cut.day);
          var lyT = sumDaily(lyMonth, lyMObj, 1, cut.day, flt);
          var hasLT = lyT.hasData && (lyT.qty > 0 || lyT.net > 0);
          var remQ = hasLT ? Math.max(0, lyTot.qty - lyT.qty) : ((lyTot.qty / cut.totalDays) * remD);
          var remV = hasLT ? Math.max(0, lyTot.net - lyT.net) : ((lyTot.net / cut.totalDays) * remD);
          var avgQ = hasLT ? (lyT.qty / Math.max(1, cut.day)) : (lyTot.qty / Math.max(1, cut.totalDays));
          var avgV = hasLT ? (lyT.net / Math.max(1, cut.day)) : (lyTot.net / Math.max(1, cut.totalDays));
          lyValH = '<span class="pv-qty">' + fmtQ(curTot.qty + remQ) + ' Qty</span><span class="pv-amt">' + fmtI(curTot.net + remV) + '</span>';
          lySubT = 'Cur (' + cut.day + 'd) + LY Rem (' + remD + 'd) | LY Full: ' + fmtI(lyTot.net);
          lyAvgH = 'LY Till ' + cut.day + ' ' + esc(cut.monShort) + ' Avg/Day: <b style="color:#fff;">' + fmtQ(avgQ) + ' Qty</b> | <b style="color:#38bdf8;">' + fmtI(avgV) + '</b>';
        }
      }
      pace = {
        hasCur: curTot.hasData,
        dayVal: '<span class="pv-qty">' + fmtQ(pdQ) + ' Qty</span><span class="pv-amt">' + fmtI(pdV) + '</span>',
        daySub: 'Avg of ' + cut.day + ' / ' + cut.totalDays + ' Days',
        avgVal: '<span class="pv-qty">' + fmtQ(pdQ * cut.totalDays) + ' Qty</span><span class="pv-amt">' + fmtI(pdV * cut.totalDays) + '</span>',
        avgSub: cut.isClosed ? ('Closed Month (' + cut.totalDays + 'd)') : ('At Current Daily Avg × ' + cut.totalDays + 'd'),
        lyVal: lyValH, lySub: lySubT, lyAvg: lyAvgH
      };
    }
    snapKey = k; snapVal = { sig: k, hero: hero, pace: pace, lyShort: cut.lyShort };
    return snapVal;
  }

  var grandObs = null, watchedGrand = null, theadObs = null, watchedThead = null, isSyncingBlink = false;

  function applyZeroBlinkSafe() {
    if (isSyncingBlink) return;
    var snap = getSnap();
    if (!snap) return;
    isSyncingBlink = true;
    try {
      var wraps = document.querySelectorAll('.krito-ly4-wrap-v1648');
      for (var wi = 0; wi < wraps.length; wi++) {
        var wrap = wraps[wi], card = wrap.parentElement; if (!card) continue;
        var kt = (card.textContent || '').toUpperCase();
        var mk = kt.indexOf('DISCOUNT') !== -1 ? 'disc' : (kt.indexOf('TOTAL MRP') !== -1 ? 'mrp' : (kt.indexOf('VALUE') !== -1 ? 'net' : (kt.indexOf('QTY') !== -1 ? 'qty' : '')));
        var spM = mk ? snap.hero[mk] : null; if (!spM) continue;
        var rows = wrap.querySelectorAll('.krito-ly4-row-v1648');
        if (rows.length >= 1) {
          var r0 = rows[0];
          r0.style.display = spM.hideR0 ? 'none' : '';
          if (!spM.hideR0) {
            var l0 = r0.querySelector('.krito-ly4-lbl-v1648'), rt0 = r0.querySelector('.krito-ly4-right-v1648');
            if (l0 && l0.getAttribute('data-k109s') !== snap.sig) { l0.innerHTML = spM.l0; l0.setAttribute('data-k109s', snap.sig); }
            if (rt0 && rt0.getAttribute('data-k109s') !== snap.sig) { rt0.innerHTML = spM.rt0; rt0.setAttribute('data-k109s', snap.sig); }
          }
        }
        if (rows.length >= 3) {
          var r2 = rows[2], l2 = r2.querySelector('.krito-ly4-lbl-v1648'), rt2 = r2.querySelector('.krito-ly4-right-v1648');
          if (l2 && l2.getAttribute('data-k109s') !== snap.sig) { l2.innerHTML = spM.l2; l2.setAttribute('data-k109s', snap.sig); }
          if (rt2 && rt2.getAttribute('data-k109s') !== snap.sig) { rt2.innerHTML = spM.rt2; rt2.setAttribute('data-k109s', snap.sig); }
        }
      }

      if (snap.pace) {
        var pb = document.getElementById('kritoPaceClosingBarV1632') || document.getElementById('kritoPaceClosingBarV1631');
        var cards = pb ? pb.querySelectorAll('.krito-pace-card-v1631') : null;
        if (cards && cards.length >= 4) {
          var ps = snap.pace;
          if (ps.hasCur) {
            var dV = cards[0].querySelector('.krito-pace-val-v1631'), dS = cards[0].querySelector('.krito-pace-sub-v1631');
            var aV = cards[2].querySelector('.krito-pace-val-v1631'), aS = cards[2].querySelector('.krito-pace-sub-v1631');
            if (dV && dV.getAttribute('data-k109s') !== snap.sig) { dV.innerHTML = ps.dayVal; dV.setAttribute('data-k109s', snap.sig); }
            if (dS && dS.textContent !== ps.daySub) dS.textContent = ps.daySub;
            if (aV && aV.getAttribute('data-k109s') !== snap.sig) { aV.innerHTML = ps.avgVal; aV.setAttribute('data-k109s', snap.sig); }
            if (aS && aS.textContent !== ps.avgSub) aS.textContent = ps.avgSub;
          }
          var lyCard = cards[3];
          var lV = lyCard.querySelector('.krito-pace-val-v1631'), lS = lyCard.querySelector('.krito-pace-sub-v1631');
          if (lV && lV.getAttribute('data-k109s') !== snap.sig) { lV.innerHTML = ps.lyVal; lV.setAttribute('data-k109s', snap.sig); }
          if (lS && lS.textContent !== ps.lySub) lS.textContent = ps.lySub;
          var avgEl = lyCard.querySelector('.krito-ly-avg-line-v16107');
          if (!ps.lyAvg) { if (avgEl) avgEl.remove(); }
          else {
            if (!avgEl) {
              avgEl = document.createElement('div');
              avgEl.className = 'krito-ly-avg-line-v16107';
              avgEl.style.cssText = 'font-size:10px;font-weight:700;color:#fde68a;margin-top:3px;padding-top:3px;border-top:1px dashed rgba(253,230,138,0.28);line-height:1.3;';
              lyCard.appendChild(avgEl);
            }
            if (avgEl.getAttribute('data-k109s') !== snap.sig) { avgEl.innerHTML = ps.lyAvg; avgEl.setAttribute('data-k109s', snap.sig); }
          }
        }
      }

      if (snap.lyShort) {
        var tables = [];
        var sTb = document.getElementById('liveStoreTbody');
        if (sTb && sTb.closest('table')) tables.push(sTb.closest('table'));
        ['subStoreModalRoot', 'kritoUnitFsModalRootV1634'].forEach(function(id) {
          var r = document.getElementById(id), t = (r && r.firstElementChild) ? r.querySelector('.fs-modal-card table') : null;
          if (t) tables.push(t);
        });
        for (var ti = 0; ti < tables.length; ti++) {
          var tr = tables[ti].querySelector('thead tr'); if (!tr) continue;
          var ths = tr.children;
          for (var ci = 0; ci < ths.length; ci++) {
            var th = ths[ci], mKey = th.getAttribute('data-k97-key') || th.getAttribute('data-k96-key') || '';
            var lbl = mKey === 'V_LY_TILL' ? ('Till ' + snap.lyShort + ' LY Val')
              : (mKey === 'Q_LY_TILL' ? ('Till ' + snap.lyShort + ' LY Qty')
              : (mKey === 'V_LY_YTD' ? ('YTD LY Val (01 Apr–' + snap.lyShort + ')')
              : (mKey === 'Q_LY_YTD' ? ('YTD LY Qty (01 Apr–' + snap.lyShort + ')') : '')));
            if (!lbl) continue;
            th.setAttribute('data-orig-title-v1624', lbl);
            th.setAttribute('data-orig-title-v1626', lbl);
            th.setAttribute('data-k105-label', lbl);
            var tn = null;
            for (var ni = 0; ni < th.childNodes.length; ni++) if (th.childNodes[ni].nodeType === 3) { tn = th.childNodes[ni]; break; }
            if (tn) { if (tn.nodeValue !== lbl) tn.nodeValue = lbl; }
            else th.insertBefore(document.createTextNode(lbl), th.firstChild);
          }
        }
      }
    } catch (e) {} finally {
      if (grandObs) grandObs.takeRecords();
      if (theadObs) theadObs.takeRecords();
      isSyncingBlink = false;
    }
  }

  function attachSafeBlinkObservers() {
    if (typeof MutationObserver !== 'function' || document.getElementById('viewerPinInp')) return;
    var gc = document.querySelector('.grand-card');
    if (gc && gc !== watchedGrand) {
      if (grandObs) { try { grandObs.disconnect(); } catch (e) {} }
      watchedGrand = gc;
      grandObs = new MutationObserver(function() {
        if (isSyncingBlink) return;
        var els = gc.querySelectorAll('[data-k109s]');
        for (var i = 0; i < els.length; i++) els[i].removeAttribute('data-k109s');
        applyZeroBlinkSafe();
      });
      grandObs.observe(gc, { childList: true, subtree: true });
    }
    var sTb = document.getElementById('liveStoreTbody');
    var tr = (sTb && sTb.closest('table')) ? sTb.closest('table').querySelector('thead tr') : null;
    if (tr && tr !== watchedThead) {
      if (theadObs) { try { theadObs.disconnect(); } catch (e) {} }
      watchedThead = tr;
      theadObs = new MutationObserver(function() {
        if (!isSyncingBlink) applyZeroBlinkSafe();
      });
      theadObs.observe(tr, { childList: true, subtree: true });
    }
  }

  // =========================================================================
  // PART 3: EXACT TOOLBAR LAYOUT (ZERO CONFLICT WITH v16.24 / v16.26 / v16.96)
  //   LEFT CORNER : [ 📊 Report: Individual Store Data (24) ▾ ]  [ 📍 State: ... ▾ ]
  //   RIGHT CORNER: [ 🔍 Search Party or Manager... ]  [ ⚙️ Options ▾ ]  [ ⛶ ]
  // =========================================================================
  if (!document.getElementById('kritoV16109Fix2Css')) {
    var css = document.createElement('style');
    css.id = 'kritoV16109Fix2Css';
    css.textContent = [
      'tr.k109-row-hidden{display:none !important;}',
      'body.k109f2-on #kritoStoreExpandFsBtnV1624, body.k109f2-on #kritoHideColWrapV1626, body.k109f2-on #kritoFreezeStatusBadgeV1624, body.k109f2-on #kritoDateFreezeStatusV1626, body.k109f2-on #kritoMultiUnitBtnV1634, body.k109f2-on #kritoBaLinksBtnV1641{display:none !important;}',
      '.k109-hb-row{display:flex !important;align-items:center !important;justify-content:space-between !important;flex-wrap:wrap !important;gap:8px !important;width:100% !important;}',
      '.k109-hb-left{display:inline-flex !important;align-items:center !important;flex-wrap:wrap !important;gap:6px !important;justify-content:flex-start !important;order:1 !important;}',
      '.k109-hb-right{display:inline-flex !important;align-items:center !important;flex-wrap:wrap !important;gap:6px !important;justify-content:flex-end !important;margin-left:auto !important;order:2 !important;}',
      '.k109-state-wrap{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:9px;border:1.5px solid #cbd5e1;background:#f8fafc;vertical-align:middle;height:32px;}',
      '.k109-state-wrap.is-active{border-color:#059669;background:#ecfdf5;}',
      '.k109-state-lbl{font-size:11.5px;font-weight:800;color:#334155;white-space:nowrap;}',
      '.k109-state-wrap.is-active .k109-state-lbl{color:#065f46;}',
      '.k109-state-sel{border:none;outline:none;background:transparent;font-size:12px;font-weight:800;color:#0f172a;cursor:pointer;max-width:255px;padding:2px;}',
      '.k109-state-wrap.is-active .k109-state-sel{color:#047857;}',
      '.k109-search-wrap{position:relative;display:inline-flex;align-items:center;vertical-align:middle;}',
      '.k109-search-inp{padding:6px 26px 6px 11px !important;border:1.5px solid #cbd5e1 !important;border-radius:8px !important;font-size:12.5px !important;font-weight:600 !important;width:230px !important;max-width:100% !important;height:32px !important;background:#fff !important;color:#0f172a !important;outline:none !important;}',
      '.k109-search-inp:focus{border-color:#4f46e5 !important;box-shadow:0 0 0 2px rgba(79,70,229,0.14);}',
      '.k109-search-ph{position:absolute;left:11px;top:50%;transform:translateY(-50%);font-size:12px;font-weight:600;color:#64748b;pointer-events:none;white-space:nowrap;}',
      '.k109-search-wrap.has-val .k109-search-ph{display:none;}',
      '.k109-search-clr{position:absolute;right:6px;top:50%;transform:translateY(-50%);border:none;background:#e2e8f0;color:#475569;width:17px;height:17px;border-radius:99px;font-size:10px;font-weight:900;cursor:pointer;display:none;align-items:center;justify-content:center;padding:0;}',
      '.k109-search-wrap.has-val .k109-search-clr{display:inline-flex;}',
      '.k109-opts-wrap{position:relative;display:inline-flex;align-items:center;vertical-align:middle;}',
      '.k109-opts-btn{display:inline-flex;align-items:center;gap:5px;padding:0 11px;height:32px;border-radius:8px;border:1.5px solid #6366f1;background:#eef2ff;color:#312e81;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;}',
      '.k109-opts-btn.is-open{background:#4f46e5;color:#fff;border-color:#4338ca;}',
      '.k109-opts-menu{position:absolute;top:calc(100% + 6px);right:0;min-width:255px;background:#fff;border:1.5px solid #c7d2fe;border-radius:12px;box-shadow:0 14px 34px rgba(15,23,42,0.2);padding:10px;z-index:100025;display:none;flex-direction:column;gap:7px;}',
      '.k109-opts-menu.is-open{display:flex;}',
      '.k109-opt-item{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:7px 10px;border-radius:8px;border:1px solid #e2e8f0;background:#f8fafc;color:#0f172a;font-size:12px;font-weight:800;cursor:pointer;text-align:left;}',
      '.k109-opt-item:hover{background:#eef2ff;border-color:#a5b4fc;}',
      '.k109-opt-badge{background:#4f46e5;color:#fff;padding:1px 7px;border-radius:99px;font-size:10.5px;font-weight:800;}',
      '.k109-hcol-box{max-height:220px;overflow-y:auto;border:1px solid #ddd6fe;border-radius:8px;padding:6px;background:#faf5ff;display:none;flex-direction:column;gap:4px;}',
      '.k109-hcol-box.is-open{display:flex;}',
      '.k109-hcol-row{display:flex;align-items:center;gap:7px;font-size:11.5px;font-weight:700;color:#334155;cursor:pointer;padding:2px 4px;border-radius:5px;}',
      '.k109-hcol-row:hover{background:#ede9fe;}',
      '.k109-fs-proxy{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;min-width:32px;padding:0;border-radius:8px;border:1.5px solid #0284c7;background:#f0f9ff;color:#0369a1;font-size:16px;font-weight:800;line-height:1;cursor:pointer;flex-shrink:0;transition:0.15s;}',
      '.k109-fs-proxy:hover{background:#e0f2fe;}',
      '.k109-fs-proxy.is-expanded{background:#dc2626;border-color:#b91c1c;color:#fff;font-size:14px;}'
    ].join('\n');
    document.head.appendChild(css);
  }

  var SEL_STATE = '', SMOOTH_Q = '', OPTS_OPEN = false, HCOL_SUB_OPEN = false;
  var stateCtxKey = '', partyStateMap = {}, stateSummary = [];

  var STATE_RULES = [
    { state: 'Jammu & Kashmir', kws: ['JAMMU', 'SRINAGAR', 'UDHAMPUR', 'GANGYAL', 'JANIPUR', 'KATRA', 'ANANTNAG', 'BARAMULLA', 'KATHUA', 'SAMBA', 'RAJOURI', 'POONCH', 'SOPORE', 'PULWAMA', 'KUPWARA', 'REASI', 'DODA', 'AKHNOOR', 'J&K', 'JK'] },
    { state: 'Ladakh', kws: ['LEH', 'KARGIL', 'LADAKH'] },
    { state: 'Chandigarh', kws: ['CHANDIGARH', 'CHD', 'ELANTE', 'MANIMAJRA', 'SEC 17', 'SEC-17', 'SECTOR 17', 'SEC 22', 'SEC-22', 'SECTOR 22', 'SEC 35', 'SEC-35', 'SECTOR 35', 'SEC 8', 'SEC-8', 'SEC 9', 'SEC-9'] },
    { state: 'Punjab', kws: ['PUNJAB', 'MOHALI', 'PH7', 'PH-7', 'PH 7', 'PHASE 7', 'PHASE-7', 'VR PUNJAB', 'KHARAR', 'ZIRAKPUR', 'DERABASSI', 'KHANNA', 'PATIALA', 'LUDHIANA', 'LDH', 'AMRITSAR', 'ASR', 'JALANDHAR', 'JLD', 'BATHINDA', 'BHATINDA', 'PATHANKOT', 'BATALA', 'NAWANSHAR', 'NAWANSHAHR', 'MALOUT', 'MANSA', 'MOGA', 'FIROZPUR', 'HOSHIARPUR', 'PHAGWARA', 'SANGRUR', 'BARNALA', 'KAPURTHALA', 'ABOHAR', 'MUKTSAR', 'FARIDKOT', 'ROPAR', 'RUPNAGAR', 'GURDASPUR', 'SIRHIND', 'SUNAM', 'DHURI', 'NABHA', 'RAJPURA', 'JAGRAON', 'TARN TARAN', 'FAZILKA', 'SAMANA', 'MALERKOTLA', 'GOBINDGARH', 'NANGAL', 'PB'] },
    { state: 'Himachal Pradesh', kws: ['HIMACHAL', 'SHIMLA', 'SOLAN', 'MANDI', 'KANGRA', 'HAMIRPUR', 'UNA', 'BADDI', 'DHARAMSHALA', 'KULLU', 'MANALI', 'BILASPUR', 'CHAMBA', 'PALAMPUR', 'NAHAN', 'PAONTA', 'SUNDERNAGAR', 'PARWANOO', 'NALAGARH', 'HP'] },
    { state: 'Haryana', kws: ['HARYANA', 'PANCHKULA', 'PKL', 'AMBALA', 'KARNAL', 'PANIPAT', 'SONIPAT', 'ROHTAK', 'HISAR', 'HISSAR', 'SIRSA', 'KURUKSHETRA', 'YAMUNANAGAR', 'YAMUNA NAGAR', 'JAGADHRI', 'KAITHAL', 'JIND', 'BHIWANI', 'REWARI', 'FARIDABAD', 'GURUGRAM', 'GURGAON', 'BAHADURGARH', 'PALWAL', 'FATEHABAD', 'PINJORE', 'KALKA', 'HR'] },
    { state: 'Delhi / NCR', kws: ['DELHI', 'NEW DELHI', 'NOIDA', 'GHAZIABAD', 'NCR'] },
    { state: 'Uttarakhand', kws: ['UTTARAKHAND', 'DEHRADUN', 'HARIDWAR', 'ROORKEE', 'HALDWANI', 'RISHIKESH', 'NAINITAL', 'RUDRAPUR'] },
    { state: 'Uttar Pradesh', kws: ['UTTAR PRADESH', 'LUCKNOW', 'KANPUR', 'AGRA', 'MEERUT', 'VARANASI', 'MORADABAD', 'BAREILLY', 'SAHARANPUR', 'MUZAFFARNAGAR', 'ALIGARH', 'MATHURA'] },
    { state: 'Rajasthan', kws: ['RAJASTHAN', 'JAIPUR', 'JODHPUR', 'UDAIPUR', 'KOTA', 'AJMER', 'BIKANER', 'GANGANAGAR', 'ALWAR'] }
  ].map(function(r) {
    return {
      state: r.state,
      rxs: r.kws.map(function(kw) {
        return new RegExp('(?:^|[^A-Z0-9])' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s\\-]+') + '(?:$|[^A-Z0-9])', 'i');
      })
    };
  });

  function detectState(txt) {
    if (!txt) return '';
    var u = String(txt).toUpperCase();
    for (var i = 0; i < STATE_RULES.length; i++) {
      for (var j = 0; j < STATE_RULES[i].rxs.length; j++) {
        if (STATE_RULES[i].rxs[j].test(u)) return STATE_RULES[i].state;
      }
    }
    return '';
  }

  function buildStates() {
    var tk = (typeof ACTIVE_DATA_TYPE !== 'undefined') ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var mo = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    var iso = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) ? String(LIVE_PAYLOAD.generatedAtIso || '') : '';
    var k = [iso, tk, br, mo].join('|');
    if (k === stateCtxKey && stateSummary.length) return { map: partyStateMap, summary: stateSummary };

    var ds = getBrandDs(tk);
    var cur = (ds && mo) ? ds[mo] : null;
    var lyKey = (typeof getLastYearPeriodKey === 'function' && mo) ? getLastYearPeriodKey(mo) : '';
    var ly = (ds && lyKey) ? ds[lyKey] : null;

    var pMap = {}, agg = {}, curSet = {};
    function findStateAttr(po) {
      if (!po || !po.attributes) return null;
      var ks = Object.keys(po.attributes);
      for (var i = 0; i < ks.length; i++) {
        var u = ks[i].trim().toUpperCase();
        if (u === 'STATE' || u === 'MASTER_STATE' || (u.indexOf('STATE') !== -1 && u.indexOf('STATUS') === -1)) return po.attributes[ks[i]];
      }
      return null;
    }
    var curAttr = findStateAttr(cur), lyAttr = findStateAttr(ly);
    function resolveSt(s, attr) {
      if (!s) return 'Other / Unmapped';
      if (s.state && String(s.state).trim()) return String(s.state).trim();
      if (attr && attr.byStore) {
        var am = attr.byStore[normUp(s.party)] || attr.byStore[s.party];
        if (am) {
          var bv = '', bq = -1;
          Object.keys(am).forEach(function(v) {
            if (v && v !== '(ENTER ATTRIBUTES)' && (Number(am[v]) || 0) > bq) { bq = Number(am[v]) || 0; bv = v.trim(); }
          });
          if (bv) return bv;
        }
      }
      var subs = Array.isArray(s.subStores) ? s.subStores.map(function(x) { return x && x.store ? x.store : ''; }).join(' ') : '';
      return detectState(s.party) || detectState(subs) || detectState(s.manager) || 'Other / Unmapped';
    }
    if (cur && Array.isArray(cur.stores)) {
      for (var i = 0; i < cur.stores.length; i++) {
        var s = cur.stores[i]; if (!s || !s.party) continue;
        var pu = normUp(s.party), sn = resolveSt(s, curAttr);
        pMap[pu] = sn; curSet[pu] = true;
        if (!agg[sn]) agg[sn] = { state: sn, curStores: 0, lyOnly: 0, curNet: 0 };
        agg[sn].curStores++; agg[sn].curNet += Number(s.net) || 0;
      }
    }
    if (ly && Array.isArray(ly.stores)) {
      for (var j = 0; j < ly.stores.length; j++) {
        var ls = ly.stores[j]; if (!ls || !ls.party) continue;
        var lpu = normUp(ls.party); if (pMap[lpu]) continue;
        var lsn = resolveSt(ls, lyAttr);
        pMap[lpu] = lsn;
        if (!curSet[lpu]) {
          if (!agg[lsn]) agg[lsn] = { state: lsn, curStores: 0, lyOnly: 0, curNet: 0 };
          agg[lsn].lyOnly++;
        }
      }
    }
    var sum = Object.values(agg).sort(function(a, b) {
      if (a.state === 'Other / Unmapped') return 1;
      if (b.state === 'Other / Unmapped') return -1;
      return (b.curNet - a.curNet) || (b.curStores - a.curStores) || a.state.localeCompare(b.state);
    });
    if (SEL_STATE && !agg[SEL_STATE]) SEL_STATE = '';
    stateCtxKey = k; partyStateMap = pMap; stateSummary = sum;
    return { map: pMap, summary: sum };
  }

  function recomputeTopTotalQuiet(table) {
    if (!table) return;
    var thRow = table.querySelector('thead tr'), tb = table.querySelector('tbody');
    var tf = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (!thRow || !tb || !tf || !tf.children[0]) return;
    var ths = Array.from(thRow.children), totTr = tf.children[0], rows = Array.from(tb.children);
    var partyIdx = -1, unitIdx = -1, baQIdx = -1, baVIdx = -1, mrpIdx = -1;
    var meta = ths.map(function(th, ci) {
      var mk = th.getAttribute('data-k97-key') || th.getAttribute('data-k96-key') || '';
      var u = String(th.getAttribute('data-k105-label') || th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '').replace(/❄️|Frozen|Freeze|📌/g, '').trim().toUpperCase();
      if (partyIdx < 0 && u.indexOf('PARTY / STORE') !== -1) partyIdx = ci;
      if (u.indexOf('UNIT / LOCATION') !== -1) unitIdx = ci;
      if (u === 'BA QTY') baQIdx = ci;
      if (u === 'BA VALUE' || u === 'BA VAL') baVIdx = ci;
      if (mk === 'MRP' || u === 'MRP') mrpIdx = ci;
      var kind = 'OTHER';
      if (mk) { kind = mk.indexOf('_GR') !== -1 ? 'GR' : (mk === 'DIS_PCT' ? 'DIS' : (mk.indexOf('V_') === 0 || mk === 'MRP' ? 'INR' : (mk.indexOf('Q_') === 0 ? 'QTY' : 'OTHER'))); }
      else if (ci === baVIdx) kind = 'INR';
      else if (ci === baQIdx) kind = 'QTY';
      else if (ci === unitIdx) kind = 'UNIT';
      return { ci: ci, mk: mk, kind: kind };
    });
    var sums = new Array(ths.length).fill(0), cyCnt = 0, lyCnt = 0;
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r]; if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('k109-row-hidden') || tr.classList.contains('krito-gfilt-hidden-v1637') || tr.style.display === 'none') continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') || tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633')) continue;
      if (tr.classList.contains('krito-lyonly-row-v1660')) lyCnt++; else cyCnt++;
      for (var c = 0; c < meta.length && c < tr.children.length; c++) {
        if (meta[c].kind === 'INR' || meta[c].kind === 'QTY') sums[c] += parseNum(tr.children[c].textContent);
        else if (meta[c].kind === 'UNIT') { var m = String(tr.children[c].textContent || '').match(/\d+/); if (m) sums[c] += parseInt(m[0], 10) || 0; }
      }
    }
    var byK = {}; for (var k = 0; k < meta.length; k++) if (meta[k].mk) byK[meta[k].mk] = sums[k];
    function setTxt(td, t) { if (!td) return; var b = td.querySelector('b'); if (b) b.textContent = t; else td.textContent = t; }
    if (partyIdx >= 0 && totTr.children[partyIdx]) setTxt(totTr.children[partyIdx], 'TOTAL (' + cyCnt + (lyCnt ? (' + ' + lyCnt + ' LY') : '') + ')' + (SEL_STATE ? (' • ' + SEL_STATE) : ''));
    for (var ci = 0; ci < meta.length && ci < totTr.children.length; ci++) {
      var td = totTr.children[ci], md = meta[ci];
      if (md.kind === 'INR') setTxt(td, fmtI(sums[ci]));
      else if (md.kind === 'QTY' || md.kind === 'UNIT') setTxt(td, fmtQ(sums[ci]));
      else if (md.kind === 'GR') {
        var cy = 0, ly = 0;
        if (md.mk === 'V_LY_TILL_GR') { cy = byK.V_CUR || 0; ly = byK.V_LY_TILL || 0; }
        else if (md.mk === 'V_LY_FULL_GR') { cy = byK.V_CUR || 0; ly = byK.V_LY_FULL || 0; }
        else if (md.mk === 'V_YTD_GR') { cy = byK.V_CY_YTD || 0; ly = byK.V_LY_YTD || 0; }
        else if (md.mk === 'Q_LY_TILL_GR') { cy = byK.Q_CUR || 0; ly = byK.Q_LY_TILL || 0; }
        else if (md.mk === 'Q_LY_FULL_GR') { cy = byK.Q_CUR || 0; ly = byK.Q_LY_FULL || 0; }
        else if (md.mk === 'Q_YTD_GR') { cy = byK.Q_CY_YTD || 0; ly = byK.Q_LY_YTD || 0; }
        var cls = 'gr-flat', tx = '0.0%';
        if (ly <= 0 && cy > 0) { cls = 'gr-new'; tx = '★ NEW'; }
        else if (ly > 0) { var p = ((cy - ly) / Math.abs(ly)) * 100; cls = p >= 0 ? 'gr-pos' : 'gr-neg'; tx = (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%'; }
        var spn = td.querySelector('span');
        if (spn) { spn.className = cls; spn.textContent = tx; } else td.innerHTML = '<span class="' + cls + '">' + tx + '</span>';
      } else if (md.kind === 'DIS') {
        var mrpS = byK.MRP || (mrpIdx >= 0 ? sums[mrpIdx] : 0), valS = byK.V_CUR || 0;
        setTxt(td, (mrpS > 0 && valS <= mrpS) ? (((mrpS - valS) / mrpS) * 100).toFixed(2) + '%' : '0.00%');
      }
    }
  }

  function applySmoothFilter() {
    var q = SMOOTH_Q.trim().toLowerCase(), selSt = SEL_STATE;
    var info = buildStates(), pMap = info.map;
    var tb = document.getElementById('liveStoreTbody'), tbl = tb ? tb.closest('table') : null;
    if (tb && tbl) {
      var thRow = tbl.querySelector('thead tr'), pIdx = -1, mIdx = -1;
      if (thRow) {
        for (var i = 0; i < thRow.children.length; i++) {
          var u = String(thRow.children[i].getAttribute('data-k105-label') || thRow.children[i].getAttribute('data-orig-title-v1624') || thRow.children[i].textContent || '').toUpperCase();
          if (pIdx < 0 && u.indexOf('PARTY / STORE') !== -1) pIdx = i;
          if (mIdx < 0 && (u === 'MANAGER' || (u.indexOf('MANAGER') !== -1 && u.indexOf('PARTY') === -1))) mIdx = i;
        }
      }
      var rows = tb.children, lastVis = true;
      for (var r = 0; r < rows.length; r++) {
        var tr = rows[r]; if (!tr || tr.tagName !== 'TR') continue;
        if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub')) continue;
        if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633')) {
          tr.classList.toggle('k109-row-hidden', !lastVis); continue;
        }
        var show = true;
        if (q || selSt) {
          var pTxt = (pIdx >= 0 && tr.children[pIdx]) ? String((tr.children[pIdx].querySelector('b') || tr.children[pIdx]).textContent || '').replace(/LY ONLY/i, '').trim() : '';
          var mTxt = (mIdx >= 0 && tr.children[mIdx]) ? String(tr.children[mIdx].textContent || '').trim() : '';
          if (selSt) {
            var stN = pMap[normUp(pTxt)] || detectState(pTxt + ' ' + mTxt) || 'Other / Unmapped';
            if (stN !== selSt) show = false;
          }
          if (show && q && (pTxt + ' ' + mTxt).toLowerCase().indexOf(q) === -1) show = false;
        }
        lastVis = show;
        tr.classList.toggle('k109-row-hidden', !show);
      }
      recomputeTopTotalQuiet(tbl);
    }
    var dTbl = document.getElementById('kritoDateReportTableV1626');
    if (dTbl) {
      var dRows = dTbl.querySelectorAll('tbody tr'), lastDV = true;
      for (var d = 0; d < dRows.length; d++) {
        var dr = dRows[d];
        if (dr.classList.contains('total-row') || dr.classList.contains('is-total-sub')) continue;
        if (dr.classList.contains('krito-type-subrow-v1631')) { dr.classList.toggle('k109-row-hidden', !lastDV); continue; }
        var ok = !q || String(dr.textContent || '').toLowerCase().indexOf(q) !== -1;
        lastDV = ok; dr.classList.toggle('k109-row-hidden', !ok);
      }
    }
  }

  function syncFsProxyIcon() {
    var realFs = document.getElementById('kritoStoreExpandFsBtnV1624');
    var proxyFs = document.getElementById('kritoFsProxyBtnV16109');
    if (!proxyFs) return;
    var isExp = !!(realFs && realFs.classList.contains('is-expanded'));
    proxyFs.classList.toggle('is-expanded', isExp);
    proxyFs.textContent = isExp ? '✖' : '⛶';
    proxyFs.title = isExp ? 'Exit Full Screen (Esc)' : 'Full Screen';
  }

  function renderOptionsMenuContent() {
    var menu = document.getElementById('kritoMoreOptsMenuV16109');
    if (!menu || !OPTS_OPEN) return;
    var hideBtn = document.querySelector('#kritoHideColWrapV1626 .krito-hide-col-btn-v1626');
    var frzBadge = document.getElementById('kritoFreezeStatusBadgeV1624') || document.getElementById('kritoDateFreezeStatusV1626');
    var multiBtn = document.getElementById('kritoMultiUnitBtnV1634');
    var baBtn = document.getElementById('kritoBaLinksBtnV1641');

    var hideTxt = hideBtn ? hideBtn.textContent.trim() : '👁️ Hide Columns';
    var frzSpan = frzBadge ? frzBadge.querySelector('span') : null;
    var multiCnt = multiBtn ? (multiBtn.querySelector('.krito-multiunit-cnt-v1634') ? multiBtn.querySelector('.krito-multiunit-cnt-v1634').textContent : '') : '';
    var baCnt = baBtn ? (baBtn.querySelector('.krito-ba-mgr-cnt-v1641') ? baBtn.querySelector('.krito-ba-mgr-cnt-v1641').textContent : '') : '';

    var html = '<div style="font-size:11px;font-weight:800;color:#475569;padding-bottom:5px;border-bottom:1px solid #e2e8f0;">⚙️ TABLE OPTIONS</div>';
    if (hideBtn) {
      html += '<button type="button" class="k109-opt-item" data-k109-act="HCOL"><span>' + esc(hideTxt) + '</span><span>' + (HCOL_SUB_OPEN ? '▴' : '▾') + '</span></button>' +
              '<div id="k109HcolSubBox" class="k109-hcol-box' + (HCOL_SUB_OPEN ? ' is-open' : '') + '"></div>';
    }
    if (frzBadge && frzSpan) {
      html += '<button type="button" class="k109-opt-item" data-k109-act="UNFRZ" style="background:#e0f2fe;border-color:#38bdf8;color:#0369a1;"><span>' + esc(frzSpan.textContent) + '</span><span class="k109-opt-badge" style="background:#0284c7;">✖ Unfreeze</span></button>';
    }
    if (multiBtn) {
      html += '<button type="button" class="k109-opt-item" data-k109-act="MULTI"><span>🏢 Multi-Unit (&gt;1)</span>' + (multiCnt ? '<span class="k109-opt-badge">' + esc(multiCnt) + '</span>' : '') + '</button>';
    }
    if (baBtn) {
      html += '<button type="button" class="k109-opt-item" data-k109-act="BA"><span>🧑‍💼 BA Staff Links</span>' + (baCnt ? '<span class="k109-opt-badge" style="background:#059669;">' + esc(baCnt) + '</span>' : '') + '</button>';
    }
    menu.innerHTML = html;
    if (HCOL_SUB_OPEN) populateHideColsMirror();
  }

  function populateHideColsMirror() {
    var box = document.getElementById('k109HcolSubBox');
    var realMenu = document.querySelector('#kritoHideColWrapV1626 .krito-hide-col-menu-v1626');
    var realBtn = document.querySelector('#kritoHideColWrapV1626 .krito-hide-col-btn-v1626');
    if (!box || !realMenu) return;
    if (!realMenu.classList.contains('is-open') && realBtn) realBtn.click();
    var chks = realMenu.querySelectorAll('input[type="checkbox"]');
    var showAllReal = realMenu.querySelector('#kritoShowAllColsBtnV1626');
    var h = '<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:4px;border-bottom:1px solid #ddd6fe;margin-bottom:3px;"><span style="font-size:10.5px;font-weight:800;color:#4c1d95;">Untick to Hide</span>' +
            (showAllReal ? '<button type="button" data-k109-hcol-all="1" style="background:#4f46e5;color:#fff;border:none;border-radius:5px;padding:2px 7px;font-size:10px;font-weight:800;cursor:pointer;">Show All</button>' : '') + '</div>';
    for (var i = 0; i < chks.length; i++) {
      var lbl = chks[i].closest('label');
      var txt = lbl ? lbl.textContent.trim() : ('Col ' + (i + 1));
      h += '<label class="k109-hcol-row"><input type="checkbox" data-k109-hcol-idx="' + i + '"' + (chks[i].checked ? ' checked' : '') + '><span>' + esc(txt) + '</span></label>';
    }
    box.innerHTML = h;
  }

  function findTitleDivSafe(headBar) {
    if (!headBar) return null;
    var kids = Array.from(headBar.children);
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.id === 'kritoRightToolsV16109' || el.tagName === 'INPUT' || el.tagName === 'BUTTON') continue;
      if (el.querySelector('.krito-store-tabs-v1626') || el.querySelector('#liveStoreCountBadge') || (el.textContent || '').toUpperCase().indexOf('INDIVIDUAL STORE DATA') !== -1) {
        return el;
      }
    }
    return null;
  }

  function syncToolbarSafe() {
    if (document.getElementById('viewerPinInp')) return;
    var tb = document.getElementById('liveStoreTbody');
    var tbl = tb ? tb.closest('table') : null;
    var scroll = tbl ? (tbl.closest('.table-scroll') || tbl.parentElement) : null;
    var headBar = scroll ? scroll.previousElementSibling : null;
    var titleEl = findTitleDivSafe(headBar);
    if (!headBar || !titleEl) return;

    document.body.classList.add('k109f2-on');
    headBar.classList.add('k109-hb-row');
    titleEl.classList.add('k109-hb-left');

    var directInps = headBar.querySelectorAll(':scope > input[type="text"]');
    for (var oi = 0; oi < directInps.length; oi++) {
      directInps[oi].style.display = 'none';
      directInps[oi].removeAttribute('oninput');
    }

    // 1. LEFT CORNER: Report Dropdown stays intact (NO <input> in titleEl) + State Dropdown right beside it
    var tabWrap = titleEl.querySelector('.krito-store-tabs-v1626');
    var stInfo = buildStates();
    var sWrap = document.getElementById('kritoStateFilterWrapV16109');
    if (!sWrap) {
      sWrap = document.createElement('span');
      sWrap.id = 'kritoStateFilterWrapV16109';
      sWrap.className = 'k109-state-wrap';
      sWrap.innerHTML = '<span class="k109-state-lbl">📍 State:</span><select id="kritoStateFilterSelV16109" class="k109-state-sel" title="Filter by State & view State-wise Sale"></select>';
      sWrap.querySelector('select').addEventListener('change', function(ev) {
        ev.stopPropagation();
        SEL_STATE = this.value || '';
        sWrap.classList.toggle('is-active', !!SEL_STATE);
        applySmoothFilter();
      });
    }
    if (tabWrap) {
      if (sWrap.previousElementSibling !== tabWrap) tabWrap.insertAdjacentElement('afterend', sWrap);
    } else if (sWrap.parentElement !== titleEl) {
      titleEl.appendChild(sWrap);
    }

    var sel = document.getElementById('kritoStateFilterSelV16109');
    if (sel) {
      var totS = 0, totN = 0;
      for (var i = 0; i < stInfo.summary.length; i++) { totS += stInfo.summary[i].curStores; totN += stInfo.summary[i].curNet; }
      var sig = stateCtxKey + '|' + totS + '|' + Math.round(totN);
      if (sel.getAttribute('data-sig') !== sig) {
        sel.innerHTML = '';
        var o0 = document.createElement('option');
        o0.value = ''; o0.textContent = 'All States (' + totS + ') — ' + fmtShortI(totN);
        sel.appendChild(o0);
        for (var j = 0; j < stInfo.summary.length; j++) {
          var st = stInfo.summary[j], o = document.createElement('option');
          o.value = st.state;
          o.textContent = st.state + ' (' + (st.curStores > 0 ? st.curStores : (st.lyOnly + ' LY')) + ')' + (st.curNet > 0 ? (' — ' + fmtShortI(st.curNet)) : '');
          sel.appendChild(o);
        }
        sel.setAttribute('data-sig', sig);
      }
      sel.value = SEL_STATE;
      sWrap.classList.toggle('is-active', !!SEL_STATE);
    }

    // 2. RIGHT CORNER CONTAINER: Search + Options + Icon-Only Full Screen
    var rightBox = document.getElementById('kritoRightToolsV16109');
    if (!rightBox) {
      rightBox = document.createElement('div');
      rightBox.id = 'kritoRightToolsV16109';
      rightBox.className = 'k109-hb-right';
      rightBox.innerHTML =
        '<span id="kritoSmoothSearchWrapV16109" class="k109-search-wrap">' +
          '<input type="text" id="kritoSmoothSearchInpV16109" class="k109-search-inp" placeholder="" autocomplete="off">' +
          '<span class="k109-search-ph">🔍 Search Party or Manager...</span>' +
          '<button type="button" id="kritoSmoothSearchClrV16109" class="k109-search-clr" title="Clear Search">✖</button>' +
        '</span>' +
        '<span id="kritoMoreOptsWrapV16109" class="k109-opts-wrap">' +
          '<button type="button" id="kritoMoreOptsBtnV16109" class="k109-opts-btn">⚙️ Options ▾</button>' +
          '<div id="kritoMoreOptsMenuV16109" class="k109-opts-menu"></div>' +
        '</span>' +
        '<button type="button" id="kritoFsProxyBtnV16109" class="k109-fs-proxy" title="Full Screen">⛶</button>';

      headBar.appendChild(rightBox);

      var qWrap = rightBox.querySelector('#kritoSmoothSearchWrapV16109');
      var qInp = rightBox.querySelector('#kritoSmoothSearchInpV16109');
      var qClr = rightBox.querySelector('#kritoSmoothSearchClrV16109');
      var raf = 0;
      qInp.addEventListener('input', function(ev) {
        ev.stopPropagation();
        SMOOTH_Q = String(this.value || '');
        qWrap.classList.toggle('has-val', SMOOTH_Q.length > 0);
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function() { raf = 0; applySmoothFilter(); });
      });
      qClr.addEventListener('click', function(ev) {
        ev.preventDefault(); ev.stopPropagation();
        SMOOTH_Q = ''; qInp.value = ''; qWrap.classList.remove('has-val');
        applySmoothFilter(); qInp.focus();
      });

      var oBtn = rightBox.querySelector('#kritoMoreOptsBtnV16109');
      var oMenu = rightBox.querySelector('#kritoMoreOptsMenuV16109');
      oBtn.addEventListener('click', function(ev) {
        ev.preventDefault(); ev.stopPropagation();
        OPTS_OPEN = !OPTS_OPEN;
        oBtn.classList.toggle('is-open', OPTS_OPEN);
        oMenu.classList.toggle('is-open', OPTS_OPEN);
        if (OPTS_OPEN) renderOptionsMenuContent();
      });
      oMenu.addEventListener('click', function(ev) {
        ev.stopPropagation();
        var actBtn = ev.target && ev.target.closest ? ev.target.closest('[data-k109-act]') : null;
        if (actBtn) {
          var act = actBtn.getAttribute('data-k109-act');
          if (act === 'HCOL') { HCOL_SUB_OPEN = !HCOL_SUB_OPEN; renderOptionsMenuContent(); }
          else if (act === 'UNFRZ') {
            var ub = document.querySelector('#kritoFreezeStatusBadgeV1624 button, #kritoDateFreezeStatusV1626 button');
            if (ub) ub.click();
            OPTS_OPEN = false; oBtn.classList.remove('is-open'); oMenu.classList.remove('is-open');
          } else if (act === 'MULTI') {
            var mb = document.getElementById('kritoMultiUnitBtnV1634');
            if (mb) mb.click();
            OPTS_OPEN = false; oBtn.classList.remove('is-open'); oMenu.classList.remove('is-open');
          } else if (act === 'BA') {
            var bb = document.getElementById('kritoBaLinksBtnV1641');
            if (bb) bb.click();
            OPTS_OPEN = false; oBtn.classList.remove('is-open'); oMenu.classList.remove('is-open');
          }
          return;
        }
        var allBtn = ev.target && ev.target.closest ? ev.target.closest('[data-k109-hcol-all]') : null;
        if (allBtn) {
          var rAll = document.querySelector('#kritoHideColWrapV1626 #kritoShowAllColsBtnV1626');
          if (rAll) rAll.click();
          setTimeout(renderOptionsMenuContent, 40);
        }
      });
      oMenu.addEventListener('change', function(ev) {
        var idx = ev.target ? ev.target.getAttribute('data-k109-hcol-idx') : null;
        if (idx === null) return;
        var realChks = document.querySelectorAll('#kritoHideColWrapV1626 .krito-hide-col-menu-v1626 input[type="checkbox"]');
        var target = realChks[parseInt(idx, 10)];
        if (target) target.click();
        setTimeout(renderOptionsMenuContent, 40);
      });

      var fsProxy = rightBox.querySelector('#kritoFsProxyBtnV16109');
      fsProxy.addEventListener('click', function(ev) {
        ev.preventDefault(); ev.stopPropagation();
        var realFs = document.getElementById('kritoStoreExpandFsBtnV1624');
        if (realFs) realFs.click();
        setTimeout(syncFsProxyIcon, 30);
      });
    } else if (rightBox.parentElement !== headBar) {
      headBar.appendChild(rightBox);
    }

    var curQInp = document.getElementById('kritoSmoothSearchInpV16109');
    var curQWrap = document.getElementById('kritoSmoothSearchWrapV16109');
    if (curQInp && document.activeElement !== curQInp) curQInp.value = SMOOTH_Q;
    if (curQWrap) curQWrap.classList.toggle('has-val', SMOOTH_Q.length > 0);
    syncFsProxyIcon();

    var topInp = document.getElementById('kritoGfPartyInpV1637');
    if (topInp && !topInp._k109Smooth && typeof topInp.oninput === 'function') {
      topInp._k109Smooth = true;
      var origOn = topInp.oninput, tid = 0;
      topInp.oninput = function() {
        var self = this, args = arguments;
        if (tid) clearTimeout(tid);
        tid = setTimeout(function() { tid = 0; origOn.apply(self, args); }, 210);
      };
    }

    if (SMOOTH_Q || SEL_STATE) applySmoothFilter();
  }

  document.addEventListener('click', function(ev) {
    if (!OPTS_OPEN) return;
    if (!ev.target || !ev.target.closest || !ev.target.closest('#kritoMoreOptsWrapV16109')) {
      OPTS_OPEN = false;
      var b = document.getElementById('kritoMoreOptsBtnV16109'), m = document.getElementById('kritoMoreOptsMenuV16109');
      if (b) b.classList.remove('is-open');
      if (m) m.classList.remove('is-open');
    }
  });

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape') {
      setTimeout(syncFsProxyIcon, 50);
    }
  });

  function runAllSafe() {
    try { attachSafeBlinkObservers(); applyZeroBlinkSafe(); } catch (e) {}
    try { syncToolbarSafe(); } catch (e) {}
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v16109Fix2) {
    var origRender = window.renderApp;
    window.renderApp = renderApp = function() {
      if (interceptEarlyManifest()) return;
      var res = origRender.apply(this, arguments);
      runAllSafe();
      setTimeout(runAllSafe, 180);
      setTimeout(runAllSafe, 520);
      return res;
    };
    window.renderApp._v16109Fix2 = true;
  }

  ['updateStoreTableBodyOnly', 'applyHeroHeaderConnectedLyV1649', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637', 'runAllV1648', 'renderPartySubStoresModal'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16109Fix2) {
      var orig = window[fn];
      window[fn] = function() {
        if (fn === 'updateStoreTableBodyOnly' && typeof SEARCH_Q !== 'undefined') SEARCH_Q = '';
        var res = orig.apply(this, arguments);
        runAllSafe();
        return res;
      };
      window[fn]._v16109Fix2 = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    if (!interceptEarlyManifest()) runAllSafe();
  }

})();

/* ===== BLOCK S078_installPermanentZeroBlinkSmoothScrollAndStateFixV16113 ===== */
(function installPermanentZeroBlinkSmoothScrollAndStateFixV16113() {

  if (window._kritoV16113Installed) return;
  window._kritoV16113Installed = true;
  window._kritoV16110Installed = true;
  window._kritoV16110FixInstalled = true;
  window._kritoV16111AllSixVideoBugsFixed = true;
  window._kritoV16112MasterFixInstalled = true;

  var sp113 = new URLSearchParams(window.location.search || '');
  if (sp113.get('ba') === '1' || sp113.has('ba_unit') || sp113.has('unit_name')) return;

  if (!document.getElementById('kritoV16113Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16113Css';
    st.textContent = [
      '#kritoStateFilterWrapV16109{display:none !important;}',
      'tr.k113-row-hid, tr.k113-unit-hid{display:none !important;}',
      'th:has(.k105-frz-btn) .krito-freeze-th-btn-v1624{display:none !important;}',
      'button.k113-u-override{font-size:0 !important;line-height:1 !important;}',
      'button.k113-u-override::after{content:attr(data-k113-u);font-size:11px !important;font-weight:800 !important;line-height:1.35 !important;}',
      '.k113-state-wrap{display:inline-flex;align-items:center;gap:3px;padding:0 6px;height:30px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f8fafc;vertical-align:middle;max-width:175px;}',
      '.k113-state-wrap.is-active{border-color:#059669;background:#ecfdf5;}',
      '.k113-state-ico{font-size:11px;line-height:1;flex-shrink:0;}',
      '.k113-state-sel{border:none;outline:none;background:transparent;font-size:11.5px;font-weight:800;color:#0f172a;cursor:pointer;max-width:152px;width:auto;padding:1px 0;text-overflow:ellipsis;}',
      '.k113-state-wrap.is-active .k113-state-sel{color:#047857;}',
      'table.k105-frz-tbl > tfoot.krito-top-total-tfoot-v1639 > tr > td{position:sticky !important;top:0px !important;z-index:62 !important;background:#eef2ff !important;background-clip:padding-box !important;overflow:hidden !important;text-overflow:ellipsis !important;}',
      'table.k105-frz-tbl > tfoot.krito-top-total-tfoot-v1639 > tr > td.k105-frz-col{z-index:92 !important;background:#e0e7ff !important;}',
      'table.k105-frz-tbl > tfoot.krito-top-total-tfoot-v1639 > tr > td.k105-frz-edge{border-right:2.5px solid #0284c7 !important;box-shadow:4px 0 8px -3px rgba(2,132,199,0.36) !important;}',
      '#liveStoreScrollWrap, #liveStoreTbody{scroll-behavior:auto !important;overflow-anchor:none !important;}',
      '.k113-modal-st-pill{display:inline-flex;align-items:center;gap:6px;padding:3px 9px;border-radius:99px;background:rgba(16,185,129,0.22);border:1px solid #34d399;color:#a7f3d0;font-size:11px;font-weight:800;margin-left:8px;vertical-align:middle;}',
      '.k113-modal-st-pill button{background:#10b981;color:#fff;border:none;border-radius:99px;padding:1px 7px;font-size:10px;font-weight:800;cursor:pointer;}',
      '#kritoPendingUpdateBannerV16113{position:fixed;bottom:14px;right:18px;z-index:100090;background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;border:1.5px solid #38bdf8;border-radius:10px;padding:8px 13px;font-size:12px;font-weight:800;box-shadow:0 10px 28px rgba(15,23,42,0.35);display:none;align-items:center;gap:10px;}',
      '#kritoPendingUpdateBannerV16113 button{background:#10b981;color:#fff;border:none;border-radius:7px;padding:4px 10px;font-size:11.5px;font-weight:800;cursor:pointer;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_STATE_LABEL = {
    'Jammu & Kashmir': 'J&K',
    'Himachal Pradesh': 'Himachal',
    'Uttar Pradesh': 'UP',
    'Uttarakhand': 'UK',
    'Madhya Pradesh': 'MP',
    'West Bengal': 'WB',
    'Delhi / NCR': 'Delhi',
    'Other / Unmapped': 'Other'
  };

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s).replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/g, '').replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function esc(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(1) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(1) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(0) + 'K';
    return sg + '₹' + Math.round(a);
  }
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
  function shiftFy(fy, dy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return '';
    var sy = parseInt(m[1], 10) + dy;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fyMonths(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return [];
    var sy = parseInt(m[1], 10);
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getYesterdayCut(refMonth) {
    var p = parseMon(refMonth);
    if (!p) return { day: 31, totalDays: 31, isClosed: true };
    var totalDays = daysInMon(p.year, p.monNum);
    var now = new Date();
    var ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    if (p.year < ny || (p.year === ny && p.monNum < nm)) return { day: totalDays, totalDays: totalDays, isClosed: true };
    var day = (p.year === ny && p.monNum === nm) ? Math.max(1, Math.min(nd - 1, totalDays)) : 1;
    return { day: day, totalDays: totalDays, isClosed: false };
  }
  function getBrandDs(typeOpt) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = typeOpt || (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE ? ACTIVE_DATA_TYPE : 'TERTIARY');
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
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

  function setTextQuiet(el, txt) {
    if (!el) return;
    if (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3) {
      if (el.childNodes[0].nodeValue !== txt) el.childNodes[0].nodeValue = txt;
      return;
    }
    var inner = el.querySelector('b, span, button');
    if (inner && inner.childNodes.length === 1 && inner.childNodes[0].nodeType === 3) {
      if (inner.childNodes[0].nodeValue !== txt) inner.childNodes[0].nodeValue = txt;
      return;
    }
    if (el.textContent !== txt) el.textContent = txt;
  }

  function setGrowthQuiet(td, cy, ly) {
    if (!td) return;
    var c = Number(cy) || 0, l = Number(ly) || 0;
    var cls = 'gr-flat', txt = '0.0%';
    if (l <= 0 && c > 0) { cls = 'gr-new'; txt = '★ NEW'; }
    else if (l > 0) {
      var p = ((c - l) / Math.abs(l)) * 100;
      cls = p >= 0 ? 'gr-pos' : 'gr-neg';
      txt = (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%';
    }
    var sp = td.querySelector('span');
    if (sp) {
      if (sp.className !== cls) sp.className = cls;
      if (sp.childNodes.length === 1 && sp.childNodes[0].nodeType === 3) {
        if (sp.childNodes[0].nodeValue !== txt) sp.childNodes[0].nodeValue = txt;
      } else if (sp.textContent !== txt) {
        sp.textContent = txt;
      }
      return;
    }
    td.innerHTML = '<span class="' + cls + '">' + txt + '</span>';
  }

  // =========================================================================
  // PART 1: PERMANENT MERGE — "YOUGAL SONS - JANIPUR" -> "YOUGALSONS" / "JP 2"
  // =========================================================================
  function isJanipurName(name) {
    var u = stripBrand(name);
    return u.indexOf('YOUGAL') !== -1 && u.indexOf('JANIPUR') !== -1;
  }
  function isMainYougalName(name) {
    var u = stripBrand(name);
    return (u.indexOf('YOUGALSONS') !== -1 || u.indexOf('YOUGAL SONS') !== -1) && u.indexOf('JANIPUR') === -1;
  }
  function isJp2Name(name) {
    var u = normUp(name);
    return u.indexOf('YOUGAL') !== -1 && /(?:^|[^A-Z0-9])JP[\s\-]*2(?:$|[^A-Z0-9])/.test(u);
  }
  function mergeAttrsMap(dst, src) {
    if (!src || typeof src !== 'object') return dst || {};
    if (!dst || typeof dst !== 'object') dst = {};
    Object.keys(src).forEach(function(h) {
      var sm = src[h]; if (!sm || typeof sm !== 'object') return;
      if (!dst[h]) dst[h] = {};
      Object.keys(sm).forEach(function(v) { dst[h][v] = (Number(dst[h][v]) || 0) + (Number(sm[v]) || 0); });
    });
    return dst;
  }

  function mergeJanipurPeriod(pObj, br) {
    if (!pObj || typeof pObj !== 'object' || pObj._k113JanDone) return false;
    pObj._k113JanDone = true;
    var changed = false;
    var tParty = 'YOUGALSONS - (' + (br || 'ARROW') + ')', tJp2 = 'YOUGAL SONS JAMMU - JP 2';

    if (Array.isArray(pObj.stores)) {
      var dst = null;
      for (var i = 0; i < pObj.stores.length; i++) {
        if (pObj.stores[i] && isMainYougalName(pObj.stores[i].party)) { dst = pObj.stores[i]; tParty = dst.party; break; }
      }
      if (dst && Array.isArray(dst.subStores)) {
        for (var u0 = 0; u0 < dst.subStores.length; u0++) {
          if (dst.subStores[u0] && isJp2Name(dst.subStores[u0].store)) { tJp2 = dst.subStores[u0].store; break; }
        }
      }
      var kept = [], srcs = [];
      for (var s = 0; s < pObj.stores.length; s++) {
        if (pObj.stores[s] && isJanipurName(pObj.stores[s].party)) srcs.push(pObj.stores[s]);
        else kept.push(pObj.stores[s]);
      }
      if (srcs.length > 0) {
        changed = true;
        if (!dst) {
          dst = { party: tParty, manager: srcs[0].manager || 'Ajay', qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0, lastUpd: srcs[0].lastUpd || '', subStores: [] };
          kept.push(dst);
        }
        if (!Array.isArray(dst.subStores)) {
          dst.subStores = [{ store: dst.party, manager: dst.manager || 'Ajay', qty: Number(dst.qty) || 0, net: Number(dst.net) || 0, mrp: Number(dst.mrp) || 0, disc: Number(dst.disc) || 0, discPct: Number(dst.discPct) || 0 }];
        }
        var jp2 = dst.subStores.find(function(x) { return x && isJp2Name(x.store); });
        if (!jp2) { jp2 = { store: tJp2, manager: dst.manager || 'Ajay', qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0, attrs: {} }; dst.subStores.push(jp2); }
        for (var k = 0; k < srcs.length; k++) {
          var sr = srcs[k], sq = Number(sr.qty) || 0, sn = Number(sr.net) || 0, sm = Number(sr.mrp) || 0, sd = Number(sr.disc) || 0;
          dst.qty = (Number(dst.qty) || 0) + sq; dst.net = (Number(dst.net) || 0) + sn; dst.mrp = (Number(dst.mrp) || 0) + sm; dst.disc = (Number(dst.disc) || 0) + sd;
          dst.discPct = dst.mrp > 0 ? Number(((dst.disc / dst.mrp) * 100).toFixed(2)) : 0;
          jp2.qty = (Number(jp2.qty) || 0) + sq; jp2.net = (Number(jp2.net) || 0) + sn; jp2.mrp = (Number(jp2.mrp) || 0) + sm; jp2.disc = (Number(jp2.disc) || 0) + sd;
          jp2.discPct = jp2.mrp > 0 ? Number(((jp2.disc / jp2.mrp) * 100).toFixed(2)) : 0;
          if (Array.isArray(sr.subStores)) sr.subStores.forEach(function(su) { if (su && su.attrs) jp2.attrs = mergeAttrsMap(jp2.attrs, su.attrs); });
        }
        pObj.stores = kept;
      }
      if (dst && Array.isArray(dst.subStores)) {
        var jp2s = dst.subStores.find(function(x) { return x && isJp2Name(x.store); });
        var kSubs = [], jSubs = [];
        for (var u2 = 0; u2 < dst.subStores.length; u2++) {
          var su2 = dst.subStores[u2]; if (!su2) continue;
          if (isJanipurName(su2.store) && !isJp2Name(su2.store)) jSubs.push(su2);
          else kSubs.push(su2);
        }
        if (jSubs.length > 0) {
          changed = true;
          if (!jp2s) { jp2s = { store: tJp2, manager: dst.manager || 'Ajay', qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0, attrs: {} }; kSubs.push(jp2s); }
          for (var jj = 0; jj < jSubs.length; jj++) {
            jp2s.qty = (Number(jp2s.qty) || 0) + (Number(jSubs[jj].qty) || 0);
            jp2s.net = (Number(jp2s.net) || 0) + (Number(jSubs[jj].net) || 0);
            jp2s.mrp = (Number(jp2s.mrp) || 0) + (Number(jSubs[jj].mrp) || 0);
            jp2s.disc = (Number(jp2s.disc) || 0) + (Number(jSubs[jj].disc) || 0);
            jp2s.discPct = jp2s.mrp > 0 ? Number(((jp2s.disc / jp2s.mrp) * 100).toFixed(2)) : 0;
            if (jSubs[jj].attrs) jp2s.attrs = mergeAttrsMap(jp2s.attrs, jSubs[jj].attrs);
          }
          dst.subStores = kSubs;
        }
      }
    }

    var tPartyUp = normUp(tParty);
    if (Array.isArray(pObj.pending)) {
      var oL = pObj.pending.length;
      pObj.pending = pObj.pending.filter(function(p) { return !(p && isJanipurName(p.party)); });
      if (pObj.pending.length !== oL) changed = true;
    }
    if (pObj.daily && Array.isArray(pObj.daily.p) && Array.isArray(pObj.daily.r)) {
      var pd = pObj.daily.p, srcP = {}, dstP = -1;
      for (var pi = 0; pi < pd.length; pi++) { if (isMainYougalName(pd[pi])) dstP = pi; else if (isJanipurName(pd[pi])) srcP[pi] = true; }
      if (Object.keys(srcP).length > 0) {
        changed = true;
        if (dstP < 0) { dstP = pd.length; pd.push(tParty); }
        for (var di = 0; di < pObj.daily.r.length; di++) {
          var ents = pObj.daily.r[di][6]; if (!Array.isArray(ents)) continue;
          var dEnt = null, nEnts = [];
          for (var ei = 0; ei < ents.length; ei++) {
            var e = ents[ei];
            if (e[0] === dstP) { dEnt = e; nEnts.push(e); }
            else if (srcP[e[0]]) {
              if (!dEnt) { dEnt = [dstP, e[1], Number(e[2]) || 0, Number(e[3]) || 0, Number(e[4]) || 0, Number(e[5]) || 0]; nEnts.push(dEnt); }
              else { for (var z = 2; z <= 5; z++) dEnt[z] = (Number(dEnt[z]) || 0) + (Number(e[z]) || 0); }
            } else nEnts.push(e);
          }
          pObj.daily.r[di][6] = nEnts;
        }
      }
    }
    if (pObj.unitDaily && Array.isArray(pObj.unitDaily.u) && Array.isArray(pObj.unitDaily.r)) {
      var ud = pObj.unitDaily.u, srcU = {}, dstU = -1;
      for (var ui = 0; ui < ud.length; ui++) {
        var pts = String(ud[ui] || '').split('||'), pp = pts[0] || '', up = pts[1] || pts[0] || '';
        if (isMainYougalName(pp) && isJp2Name(up)) dstU = ui;
        else if (isJanipurName(pp) || (isJanipurName(up) && !isJp2Name(up))) srcU[ui] = true;
      }
      if (Object.keys(srcU).length > 0) {
        changed = true;
        if (dstU < 0) { dstU = ud.length; ud.push(tParty + '||' + tJp2); }
        for (var udi = 0; udi < pObj.unitDaily.r.length; udi++) {
          var uEnts = pObj.unitDaily.r[udi][2]; if (!Array.isArray(uEnts)) continue;
          var du = null, nu = [];
          for (var ue = 0; ue < uEnts.length; ue++) {
            var t = uEnts[ue];
            if (t[0] === dstU) { du = t; nu.push(t); }
            else if (srcU[t[0]]) {
              if (!du) { du = [dstU, Number(t[1]) || 0, Number(t[2]) || 0, Number(t[3]) || 0, Number(t[4]) || 0]; nu.push(du); }
              else { for (var z2 = 1; z2 <= 4; z2++) du[z2] = (Number(du[z2]) || 0) + (Number(t[z2]) || 0); }
            } else nu.push(t);
          }
          pObj.unitDaily.r[udi][2] = nu;
        }
      }
    }
    if (pObj.attributes && typeof pObj.attributes === 'object') {
      Object.keys(pObj.attributes).forEach(function(h) {
        var byS = pObj.attributes[h] && pObj.attributes[h].byStore; if (!byS) return;
        var ks = Object.keys(byS), dk = ks.find(isMainYougalName) || tPartyUp;
        for (var i = 0; i < ks.length; i++) {
          if (!isJanipurName(ks[i])) continue;
          changed = true;
          if (!byS[dk]) byS[dk] = {};
          Object.keys(byS[ks[i]] || {}).forEach(function(v) { byS[dk][v] = (Number(byS[dk][v]) || 0) + (Number(byS[ks[i]][v]) || 0); });
          delete byS[ks[i]];
        }
      });
    }
    if (pObj.cube && Array.isArray(pObj.cube.p)) {
      for (var ci = 0; ci < pObj.cube.p.length; ci++) if (isJanipurName(pObj.cube.p[ci])) { pObj.cube.p[ci] = tPartyUp; changed = true; }
    }
    return changed;
  }

  function mergeJanipurAll() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return false;
    var any = false;
    if (LIVE_PAYLOAD.datasets) {
      Object.keys(LIVE_PAYLOAD.datasets).forEach(function(tk) {
        var t = LIVE_PAYLOAD.datasets[tk]; if (!t) return;
        Object.keys(t).forEach(function(br) {
          var b = t[br]; if (!b) return;
          Object.keys(b).forEach(function(pk) { if (mergeJanipurPeriod(b[pk], br)) any = true; });
        });
      });
    }
    if (LIVE_PAYLOAD.brands) {
      Object.keys(LIVE_PAYLOAD.brands).forEach(function(br) {
        var b = LIVE_PAYLOAD.brands[br]; if (!b) return;
        Object.keys(b).forEach(function(pk) { if (mergeJanipurPeriod(b[pk], br)) any = true; });
      });
    }
    return any;
  }

  // =========================================================================
  // PART 2: SILENCE LEGACY BLINK & SCROLL-JUMP SOURCES PERMANENTLY
  // =========================================================================
  function disarmScrollJumperOnce() {
    var wrap = document.getElementById('liveStoreScrollWrap');
    if (!wrap) return;
    wrap._k101ScrollHooked = true;
    if (!wrap._k113ScrollClean) {
      wrap._k113ScrollClean = true;
      var sL = wrap.scrollLeft, sT = wrap.scrollTop;
      var clone = wrap.cloneNode(false);
      while (wrap.firstChild) clone.appendChild(wrap.firstChild);
      clone._k101ScrollHooked = true;
      clone._k113ScrollClean = true;
      wrap.parentNode.replaceChild(clone, wrap);
      clone.scrollLeft = sL;
      clone.scrollTop = sT;
    }
  }

  function silenceV1666FourSecBlinkLoop(table) {
    if (!table) return;
    var thRow = table.querySelector('thead tr'), tb = table.querySelector('tbody');
    if (!thRow || !tb) return;
    var ths = thRow.children, baVIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var u = getCleanTh(ths[i]).toUpperCase();
      if (u === 'BA VALUE' || u === 'BA VAL') { baVIdx = i; break; }
    }
    if (baVIdx < 0) return;

    var hasPosBa = false, rows = tb.children;
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR' || tr.children.length <= baVIdx) continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('krito-type-subrow-v1631')) continue;
      var td = tr.children[baVIdx], v = parseNum(td.textContent);
      if (v > 0) hasPosBa = true;
      else if (v < 0) setTextQuiet(td, '₹0');
    }
    if (hasPosBa && ths[baVIdx].getAttribute('data-orig-title-v1626') !== 'BA Sale Val') {
      ths[baVIdx].setAttribute('data-orig-title-v1626', 'BA Sale Val');
    }
  }

  if (typeof window.runAllV1641C === 'function' && !window.runAllV1641C._v16113) {
    var orig41C = window.runAllV1641C;
    window.runAllV1641C = function() {
      var tb = document.getElementById('liveStoreTbody'), tbl = tb ? tb.closest('table') : null;
      if (tbl && tbl.querySelector('thead th.krito-ba-th-v1641')) return;
      return orig41C.apply(this, arguments);
    };
    window.runAllV1641C._v16113 = true;
  }

  var allowNextRender = false, lastUserMs = 0;
  ['click', 'change', 'keydown'].forEach(function(ev) {
    document.addEventListener(ev, function(e) { if (e && e.isTrusted) lastUserMs = Date.now(); }, true);
  });

  function showUpdatePill(show) {
    var el = document.getElementById('kritoPendingUpdateBannerV16113');
    if (!show) { if (el) el.style.display = 'none'; return; }
    if (!el) {
      el = document.createElement('div');
      el.id = 'kritoPendingUpdateBannerV16113';
      el.innerHTML = '<span>✨ New Live Data Ready</span><button type="button" id="k113ApplyBtn">🔄 Update Now</button>';
      document.body.appendChild(el);
      el.querySelector('#k113ApplyBtn').addEventListener('click', function(e) {
        e.stopPropagation();
        showUpdatePill(false);
        allowNextRender = true;
        if (typeof window.renderApp === 'function') window.renderApp();
      });
    }
    el.style.display = 'inline-flex';
  }

  function isUserViewing() {
    if (document.getElementById('viewerPinInp')) return false;
    if (document.querySelector('.krito-store-fullscreen-v1624')) return true;
    var mids = ['kritoCatSaleModalRootV1697', 'subStoreModalRoot', 'kritoUnitFsModalRootV1634', 'kritoDateWiseDrillModalRootV1637', 'kritoBaLinksModalRootV1641'];
    for (var i = 0; i < mids.length; i++) { var m = document.getElementById(mids[i]); if (m && m.firstElementChild) return true; }
    if (SEL_STATE) return true;
    var qInp = document.getElementById('kritoSmoothSearchInpV16109');
    if (qInp && qInp.value && qInp.value.trim()) return true;
    var wrap = document.getElementById('liveStoreScrollWrap');
    if (wrap && (wrap.scrollLeft > 30 || wrap.scrollTop > 30)) return true;
    return false;
  }

  // =========================================================================
  // PART 3: UNIT-LEVEL STATE ENGINE + STATE-AWARE BA & MULTI-STATE METRICS
  // =========================================================================
  var STATE_RULES = [
    { state: 'Jammu & Kashmir', kws: ['JAMMU', 'SRINAGAR', 'UDHAMPUR', 'GANGYAL', 'JANIPUR', 'SUNDERBANI', 'VIJAYPUR', 'RS PURA', 'R S PURA', 'TALAB TILLO', 'CHANNI HIMMAT', 'CHANNI', 'PURANI MANDI', 'RAGHUNATH BAZAR', 'RESIDENCY ROAD', 'GANDHI NAGAR', 'BAHU PLAZA', 'TRIKUTA', 'SATWARI', 'NAGROTA', 'KATRA', 'ANANTNAG', 'BARAMULLA', 'KATHUA', 'SAMBA', 'RAJOURI', 'POONCH', 'SOPORE', 'PULWAMA', 'KUPWARA', 'REASI', 'DODA', 'KISHTWAR', 'AKHNOOR', 'BISHNAH', 'J&K', 'J & K', 'JK'] },
    { state: 'Ladakh', kws: ['LEH', 'KARGIL', 'LADAKH'] },
    { state: 'Chandigarh', kws: ['CHANDIGARH', 'CHD', 'ELANTE', 'MANIMAJRA', 'MANI MAJRA', 'SEC 17', 'SEC-17', 'SECTOR 17', 'SEC 22', 'SEC-22', 'SECTOR 22', 'SEC 35', 'SEC-35', 'SECTOR 35', 'SEC 8', 'SEC-8', 'SEC 9', 'SEC-9', 'SEC 19', 'SEC 34'] },
    { state: 'Punjab', kws: ['PUNJAB', 'MOHALI', 'PH7', 'PH-7', 'PH 7', 'PHASE 7', 'PHASE-7', 'PHASE 3', 'PHASE 5', 'PHASE 10', 'PHASE 11', 'VR PUNJAB', 'KHARAR', 'ZIRAKPUR', 'DERABASSI', 'DERA BASSI', 'KHANNA', 'PATIALA', 'LUDHIANA', 'LDH', 'AMRITSAR', 'ASR', 'JALANDHAR', 'JLD', 'BATHINDA', 'BHATINDA', 'PATHANKOT', 'BATALA', 'NAWANSHAR', 'NAWANSHAHR', 'SBS NAGAR', 'MALOUT', 'MANSA', 'MOGA', 'FIROZPUR', 'FEROZEPUR', 'HOSHIARPUR', 'PHAGWARA', 'SANGRUR', 'BARNALA', 'KAPURTHALA', 'ABOHAR', 'MUKTSAR', 'FARIDKOT', 'ROPAR', 'RUPNAGAR', 'GURDASPUR', 'FATEHGARH', 'SIRHIND', 'SUNAM', 'DHURI', 'NABHA', 'RAJPURA', 'JAGRAON', 'TARN TARAN', 'KOTKAPURA', 'FAZILKA', 'SAMANA', 'MALERKOTLA', 'MANDI GOBINDGARH', 'GOBINDGARH', 'NANGAL', 'ANANDPUR', 'KURALI', 'MORINDA', 'BANUR', 'LALRU', 'DASUYA', 'MUKERIAN', 'GARHSHANKAR', 'NAKODAR', 'PHILLAUR', 'DORAHA', 'RAIKOT', 'MACHHIWARA', 'PB'] },
    { state: 'Himachal Pradesh', kws: ['HIMACHAL', 'SHIMLA', 'SOLAN', 'MANDI', 'KANGRA', 'HAMIRPUR', 'UNA', 'BADDI', 'DHARAMSHALA', 'DHARAMSALA', 'KULLU', 'MANALI', 'BILASPUR', 'CHAMBA', 'PALAMPUR', 'NAHAN', 'PAONTA', 'SUNDERNAGAR', 'SUNDER NAGAR', 'SANJAULI', 'PARWANOO', 'NALAGARH', 'DALHOUSIE', 'KASAULI', 'NURPUR', 'DEHRA', 'HP'] },
    { state: 'Haryana', kws: ['HARYANA', 'PANCHKULA', 'PKL', 'AMBALA', 'KARNAL', 'PANIPAT', 'SONIPAT', 'ROHTAK', 'HISAR', 'HISSAR', 'SIRSA', 'KURUKSHETRA', 'YAMUNANAGAR', 'YAMUNA NAGAR', 'JAGADHRI', 'KAITHAL', 'JIND', 'BHIWANI', 'REWARI', 'FARIDABAD', 'GURUGRAM', 'GURGAON', 'BAHADURGARH', 'PALWAL', 'FATEHABAD', 'PINJORE', 'KALKA', 'SHAHABAD', 'PEHOWA', 'THANESAR', 'TOHANA', 'HANSI', 'GOHANA', 'HR'] },
    { state: 'Delhi / NCR', kws: ['DELHI', 'NEW DELHI', 'NOIDA', 'GHAZIABAD', 'NCR'] },
    { state: 'Uttarakhand', kws: ['UTTARAKHAND', 'DEHRADUN', 'HARIDWAR', 'ROORKEE', 'HALDWANI', 'RISHIKESH', 'NAINITAL', 'RUDRAPUR', 'KASHIPUR', 'UK'] },
    { state: 'Uttar Pradesh', kws: ['UTTAR PRADESH', 'LUCKNOW', 'KANPUR', 'AGRA', 'MEERUT', 'VARANASI', 'MORADABAD', 'BAREILLY', 'SAHARANPUR', 'MUZAFFARNAGAR', 'ALIGARH', 'MATHURA'] },
    { state: 'Rajasthan', kws: ['RAJASTHAN', 'JAIPUR', 'JODHPUR', 'UDAIPUR', 'KOTA', 'AJMER', 'BIKANER', 'GANGANAGAR', 'ALWAR'] }
  ].map(function(r) {
    return {
      state: r.state,
      rxs: r.kws.map(function(kw) {
        return new RegExp('(?:^|[^A-Z0-9])' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s\\-]+') + '(?:$|[^A-Z0-9])', 'i');
      })
    };
  });

  function detectState(txt) {
    if (!txt) return '';
    var u = String(txt).toUpperCase();
    for (var i = 0; i < STATE_RULES.length; i++) {
      var rxs = STATE_RULES[i].rxs;
      for (var j = 0; j < rxs.length; j++) if (rxs[j].test(u)) return STATE_RULES[i].state;
    }
    return '';
  }

  function getUnitState(uName, pName, mName, expSt) {
    if (expSt && String(expSt).trim()) return String(expSt).trim();
    return detectState(uName) || detectState(pName) || detectState(mName) || 'Other / Unmapped';
  }

  function getUnitsList(st) {
    if (!st) return [];
    if (Array.isArray(st.subStores) && st.subStores.length > 0) return st.subStores;
    return [{ store: st.party, manager: st.manager || '', state: st.state || '', qty: Number(st.qty) || 0, net: Number(st.net) || 0, mrp: Number(st.mrp) || 0, disc: Number(st.disc) || 0 }];
  }

  function getPartyStateBaMetrics(partyComp, selState) {
    var raw = [];
    try {
      if (window._kritoBaBoxV1654State && Array.isArray(window._kritoBaBoxV1654State.entries)) raw = raw.concat(window._kritoBaBoxV1654State.entries);
      if (window._kritoBaStoreV1641 && Array.isArray(window._kritoBaStoreV1641.entries)) raw = raw.concat(window._kritoBaStoreV1641.entries);
    } catch (e) {}
    if (raw.length === 0) return null;

    var br = normUp(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW');
    var actM = normUp(typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '');
    var dedup = {};
    for (var i = 0; i < raw.length; i++) {
      var e = raw[i]; if (!e) continue;
      var eBr = normUp(e.brand || '');
      if (eBr && eBr !== br && !(br === 'FLYING MACHINE' && eBr === 'FM')) continue;
      var eM = normUp(e.monthKey || e.month || '');
      if (actM && eM && eM !== actM) continue;
      var uName = String(e.unit || e.unitName || e.store || '').trim();
      var pName = String(e.party || e.partyName || '').trim();
      if (comp(pName) !== partyComp && comp(uName).indexOf(partyComp) !== 0) continue;
      if (getUnitState(uName, pName, '', '') !== selState) continue;
      var dk = comp(uName || pName) + '||' + String(e.dateIso || e.date || i);
      var ts = Number(e.updatedAtMs || e.ts || 0) || 0;
      if (!dedup[dk] || ts >= dedup[dk].ts) {
        dedup[dk] = {
          uC: comp(uName || pName),
          dq: Math.max(0, Math.round(Number(e.dayQty) || 0)),
          dv: Math.max(0, Math.round(Number(e.daySale) || 0)),
          mq: Math.max(0, Math.round(Number(e.mtdQty) || 0)),
          mv: Math.max(0, Math.round(Number(e.mtdSale) || 0)),
          iso: String(e.dateIso || ''), ts: ts
        };
      }
    }
    var byU = {};
    Object.values(dedup).forEach(function(r) {
      if (!byU[r.uC]) byU[r.uC] = { sq: 0, sv: 0, mq: 0, mv: 0, iso: '' };
      byU[r.uC].sq += r.dq; byU[r.uC].sv += r.dv;
      if ((r.mq > 0 || r.mv > 0) && r.iso >= byU[r.uC].iso) { byU[r.uC].iso = r.iso; byU[r.uC].mq = r.mq; byU[r.uC].mv = r.mv; }
    });
    var q = 0, v = 0;
    Object.values(byU).forEach(function(u) { q += (u.sq > 0 ? u.sq : u.mq); v += (u.sv > 0 ? u.sv : u.mv); });
    return { qty: q, val: v };
  }

  var stateCacheKey = '', stateCacheVal = null, multiCache = {};

  function getStateSummary() {
    var tk = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    var mo = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
    var iso = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) ? String(LIVE_PAYLOAD.generatedAtIso || '') : '';
    var k = [iso, tk, br, mo].join('|');
    if (stateCacheKey === k && stateCacheVal) return stateCacheVal;

    var ds = getBrandDs(tk);
    var cur = (ds && mo) ? ds[mo] : null;
    var lyKey = (typeof getLastYearPeriodKey === 'function' && mo) ? getLastYearPeriodKey(mo) : '';
    var ly = (ds && lyKey) ? ds[lyKey] : null;

    var stateAgg = {}, partyStates = {}, curPartiesSet = new Set();
    function ensureSt(sn) {
      if (!stateAgg[sn]) stateAgg[sn] = { state: sn, curParties: new Set(), lyOnlyParties: new Set(), curNet: 0 };
      return stateAgg[sn];
    }
    function recordStore(st, isCur) {
      if (!st || !st.party) return;
      var pc = comp(st.party);
      if (isCur) curPartiesSet.add(pc);
      if (!partyStates[pc]) partyStates[pc] = { states: new Set() };
      var units = getUnitsList(st);
      for (var u = 0; u < units.length; u++) {
        var su = units[u]; if (!su) continue;
        var sn = getUnitState(su.store, st.party, su.manager || st.manager, su.state || st.state);
        partyStates[pc].states.add(sn);
        if (isCur) {
          var ag = ensureSt(sn);
          ag.curParties.add(pc);
          ag.curNet += Number(su.net) || 0;
        } else if (!curPartiesSet.has(pc)) {
          ensureSt(sn).lyOnlyParties.add(pc);
        }
      }
    }
    if (cur && Array.isArray(cur.stores)) for (var i = 0; i < cur.stores.length; i++) recordStore(cur.stores[i], true);
    if (ly && Array.isArray(ly.stores)) for (var j = 0; j < ly.stores.length; j++) recordStore(ly.stores[j], false);
    Object.keys(partyStates).forEach(function(pc) { partyStates[pc].isMultiState = partyStates[pc].states.size > 1; });

    var summary = Object.values(stateAgg).map(function(a) {
      return { state: a.state, shortName: SHORT_STATE_LABEL[a.state] || a.state, curStores: a.curParties.size, lyOnly: a.lyOnlyParties.size, curNet: a.curNet };
    }).sort(function(a, b) {
      if (a.state === 'Other / Unmapped') return 1;
      if (b.state === 'Other / Unmapped') return -1;
      return (b.curNet - a.curNet) || (b.curStores - a.curStores) || a.state.localeCompare(b.state);
    });

    stateCacheKey = k;
    multiCache = {};
    stateCacheVal = { summary: summary, partyStates: partyStates, stateMap: stateAgg, totalCurParties: curPartiesSet.size };
    return stateCacheVal;
  }

  function sumPartyStateFull(pObj, pComp, selState) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, units: 0, g5Qty: 0, g5Cats: 0 };
    if (!pObj || !Array.isArray(pObj.stores)) return out;
    var g5Key = pObj.attributes ? (Object.keys(pObj.attributes).find(function(k) { var u = k.toUpperCase(); return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1; }) || '') : '';
    var catSet = new Set();
    for (var i = 0; i < pObj.stores.length; i++) {
      var st = pObj.stores[i];
      if (!st || !st.party || comp(st.party) !== pComp) continue;
      var units = getUnitsList(st);
      for (var u = 0; u < units.length; u++) {
        var su = units[u]; if (!su) continue;
        if (getUnitState(su.store, st.party, su.manager || st.manager, su.state || st.state) !== selState) continue;
        out.qty += Number(su.qty) || 0; out.net += Number(su.net) || 0;
        out.mrp += Number(su.mrp) || 0; out.disc += Number(su.disc) || 0;
        out.units += 1;
        if (g5Key && su.attrs && su.attrs[g5Key]) {
          Object.keys(su.attrs[g5Key]).forEach(function(v) {
            var qv = Number(su.attrs[g5Key][v]) || 0;
            if (qv > 0) { out.g5Qty += qv; catSet.add(v); }
          });
        }
      }
    }
    out.g5Cats = catSet.size;
    return out;
  }

  function sumPartyStateDaily(pk, pObj, pComp, selState, maxDay) {
    var out = { qty: 0, net: 0 };
    var p = parseMon(pk); if (!p || !pObj) return out;
    var ym = p.year + '-' + pad2(p.monNum) + '-';
    if (pObj.unitDaily && Array.isArray(pObj.unitDaily.u) && Array.isArray(pObj.unitDaily.r)) {
      var uL = pObj.unitDaily.u, hitU = {};
      for (var ui = 0; ui < uL.length; ui++) {
        var pts = String(uL[ui] || '').split('||');
        if (comp(pts[0] || '') !== pComp) continue;
        if (getUnitState(pts[1] || pts[0] || '', pts[0] || '', '', '') === selState) hitU[ui] = true;
      }
      if (Object.keys(hitU).length > 0) {
        for (var r = 0; r < pObj.unitDaily.r.length; r++) {
          var dr = pObj.unitDaily.r[r], iso = String(dr[0] || '');
          if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
          var dd = parseInt(iso.slice(8, 10), 10);
          if (dd < 1 || dd > maxDay) continue;
          var ents = Array.isArray(dr[2]) ? dr[2] : [];
          for (var e = 0; e < ents.length; e++) if (hitU[ents[e][0]]) { out.qty += Number(ents[e][1]) || 0; out.net += Number(ents[e][2]) || 0; }
        }
        return out;
      }
    }
    var stF = sumPartyStateFull(pObj, pComp, selState), tQ = 0, tN = 0;
    if (Array.isArray(pObj.stores)) {
      for (var s = 0; s < pObj.stores.length; s++) if (pObj.stores[s] && comp(pObj.stores[s].party) === pComp) { tQ += Number(pObj.stores[s].qty) || 0; tN += Number(pObj.stores[s].net) || 0; }
    }
    if (pObj.daily && Array.isArray(pObj.daily.p) && Array.isArray(pObj.daily.r) && (tQ > 0 || tN > 0)) {
      var pm = {};
      for (var pi = 0; pi < pObj.daily.p.length; pi++) if (comp(pObj.daily.p[pi]) === pComp) pm[pi] = true;
      var dQ = 0, dN = 0;
      for (var ri = 0; ri < pObj.daily.r.length; ri++) {
        var dr2 = pObj.daily.r[ri], iso2 = String(dr2[0] || '');
        if (iso2.indexOf(ym) !== 0 || iso2.length < 10) continue;
        var dd2 = parseInt(iso2.slice(8, 10), 10);
        if (dd2 < 1 || dd2 > maxDay) continue;
        var ents2 = Array.isArray(dr2[6]) ? dr2[6] : [];
        for (var e2 = 0; e2 < ents2.length; e2++) if (pm[ents2[e2][0]]) { dQ += Number(ents2[e2][2]) || 0; dN += Number(ents2[e2][3]) || 0; }
      }
      out.qty = tQ > 0 ? Math.round(dQ * (stF.qty / tQ)) : 0;
      out.net = tN > 0 ? Math.round(dN * (stF.net / tN)) : 0;
    }
    return out;
  }

  function getMultiStateMetrics(partyName, selState, allFyKeys) {
    var pComp = comp(partyName);
    var ck = stateCacheKey + '|' + pComp + '|' + selState + '|' + allFyKeys.join(',');
    if (multiCache[ck]) return multiCache[ck];
    var ds = getBrandDs();
    var actM = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    if (!ds || !actM) return null;

    var refM = parseMon(actM) ? actM : '';
    var refFy = refM ? monToFy(refM) : (actM.indexOf('FULL_FY::') === 0 ? actM.slice(9) : '');
    if (!refM && refFy) { var fms = fyMonths(refFy); for (var fi = fms.length - 1; fi >= 0; fi--) if (ds[fms[fi]]) { refM = fms[fi]; break; } }
    var lyM = refM ? shiftMon(refM, -1) : '', lyFy = refFy ? shiftFy(refFy, -1) : '';
    var cut = getYesterdayCut(refM);

    var curF = sumPartyStateFull(ds[actM] || ds[refM], pComp, selState);
    var lyF  = sumPartyStateFull(actM.indexOf('FULL_FY::') === 0 ? ds['FULL_FY::' + lyFy] : ds[lyM], pComp, selState);
    var lyT  = cut.isClosed ? { qty: lyF.qty, net: lyF.net } : sumPartyStateDaily(lyM, ds[lyM], pComp, selState, cut.day);

    var cyYtdQ = 0, cyYtdV = 0, lyYtdQ = 0, lyYtdV = 0;
    if (refFy && refM) {
      var cMs = fyMonths(refFy), lMs = fyMonths(lyFy), rIdx = cMs.indexOf(refM);
      if (rIdx < 0) rIdx = cMs.length - 1;
      for (var mi = 0; mi <= rIdx; mi++) {
        var cm = sumPartyStateFull(ds[cMs[mi]], pComp, selState);
        cyYtdQ += cm.qty; cyYtdV += cm.net;
        if (mi === rIdx && !cut.isClosed) { var lt = sumPartyStateDaily(lMs[mi], ds[lMs[mi]], pComp, selState, cut.day); lyYtdQ += lt.qty; lyYtdV += lt.net; }
        else { var lm = sumPartyStateFull(ds[lMs[mi]], pComp, selState); lyYtdQ += lm.qty; lyYtdV += lm.net; }
      }
    }
    var fyMap = {};
    for (var fi2 = 0; fi2 < allFyKeys.length; fi2++) {
      var fy = allFyKeys[fi2], fo = ds['FULL_FY::' + fy];
      if (fo) { var s = sumPartyStateFull(fo, pComp, selState); fyMap[fy] = { qty: s.qty, net: s.net }; }
      else { var ms = fyMonths(fy), fq = 0, fn = 0; for (var j = 0; j < ms.length; j++) { var sm = sumPartyStateFull(ds[ms[j]], pComp, selState); fq += sm.qty; fn += sm.net; } fyMap[fy] = { qty: fq, net: fn }; }
    }
    var baSt = getPartyStateBaMetrics(pComp, selState);
    var res = {
      units: curF.units, g5Qty: curF.g5Qty, g5Cats: curF.g5Cats,
      baQty: baSt ? baSt.qty : null, baVal: baSt ? baSt.val : null,
      vCur: curF.net, vLyTill: lyT.net, vLyFull: lyF.net, vCyYtd: cyYtdV, vLyYtd: lyYtdV,
      vLyRem: cut.isClosed ? 0 : Math.max(0, lyF.net - lyT.net),
      qCur: curF.qty, qLyTill: lyT.qty, qLyFull: lyF.qty, qCyYtd: cyYtdQ, qLyYtd: lyYtdQ,
      qLyRem: cut.isClosed ? 0 : Math.max(0, lyF.qty - lyT.qty),
      mrp: curF.mrp, disc: curF.disc, fyMap: fyMap
    };
    multiCache[ck] = res;
    return res;
  }

  // =========================================================================
  // PART 4: ZERO-BLINK STATE + SEARCH FILTER & PIXEL-LOCKED TFOOT FREEZE
  // =========================================================================
  var SEL_STATE = '';
  var origRowSnap = new WeakMap();

  function stampMetricQuiet(td, mk, v) {
    if (!td) return;
    if (mk === 'V_CUR') setTextQuiet(td, fmtI(v.vCur));
    else if (mk === 'V_LY_TILL') setTextQuiet(td, fmtI(v.vLyTill));
    else if (mk === 'V_LY_TILL_GR') setGrowthQuiet(td, v.vCur, v.vLyTill);
    else if (mk === 'V_LY_FULL') setTextQuiet(td, fmtI(v.vLyFull));
    else if (mk === 'V_LY_FULL_GR') setGrowthQuiet(td, v.vCur, v.vLyFull);
    else if (mk === 'V_CY_YTD') setTextQuiet(td, fmtI(v.vCyYtd));
    else if (mk === 'V_LY_YTD') setTextQuiet(td, fmtI(v.vLyYtd));
    else if (mk === 'V_YTD_GR') setGrowthQuiet(td, v.vCyYtd, v.vLyYtd);
    else if (mk === 'V_LY_REM') setTextQuiet(td, fmtI(v.vLyRem));
    else if (mk.indexOf('V_FY_') === 0) { var fv = v.fyMap[mk.slice(5)]; setTextQuiet(td, fmtI(fv ? fv.net : 0)); }
    else if (mk === 'Q_CUR') setTextQuiet(td, fmtQ(v.qCur));
    else if (mk === 'Q_LY_TILL') setTextQuiet(td, fmtQ(v.qLyTill));
    else if (mk === 'Q_LY_TILL_GR') setGrowthQuiet(td, v.qCur, v.qLyTill);
    else if (mk === 'Q_LY_FULL') setTextQuiet(td, fmtQ(v.qLyFull));
    else if (mk === 'Q_LY_FULL_GR') setGrowthQuiet(td, v.qCur, v.qLyFull);
    else if (mk === 'Q_CY_YTD') setTextQuiet(td, fmtQ(v.qCyYtd));
    else if (mk === 'Q_LY_YTD') setTextQuiet(td, fmtQ(v.qLyYtd));
    else if (mk === 'Q_YTD_GR') setGrowthQuiet(td, v.qCyYtd, v.qLyYtd);
    else if (mk === 'Q_LY_REM') setTextQuiet(td, fmtQ(v.qLyRem));
    else if (mk.indexOf('Q_FY_') === 0) { var fq = v.fyMap[mk.slice(5)]; setTextQuiet(td, fmtQ(fq ? fq.qty : 0)); }
    else if (mk === 'MRP') setTextQuiet(td, fmtI(v.mrp));
    else if (mk === 'DIS_PCT') setTextQuiet(td, (v.mrp > 0 ? ((v.disc / v.mrp) * 100).toFixed(2) : '0.00') + '%');
  }

  function restoreRowSnap(tr, unitIdx) {
    if (unitIdx >= 0 && tr.children[unitIdx]) {
      var uBtn = tr.children[unitIdx].querySelector('button');
      if (uBtn) { uBtn.classList.remove('k113-u-override'); uBtn.removeAttribute('data-k113-u'); }
    }
    var saved = origRowSnap.get(tr);
    if (!saved) return;
    Object.keys(saved).forEach(function(k) {
      var ci = parseInt(k, 10), td = tr.children[ci], rec = saved[k];
      if (!td) return;
      if (rec.grCls !== undefined) {
        var sp = td.querySelector('span');
        if (sp) { sp.className = rec.grCls; setTextQuiet(sp, rec.txt); }
      } else setTextQuiet(td, rec.txt);
    });
    origRowSnap.delete(tr);
  }

  function lockTfootFromThead(table) {
    if (!table) return;
    var thRow = table.querySelector('thead tr'), tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (!thRow || !tfoot) return;

    var ths = Array.from(thRow.children), cumT = 0;
    for (var r = 0; r < tfoot.children.length; r++) {
      var tTr = tfoot.children[r];
      if (!tTr || tTr.tagName !== 'TR') continue;
      for (var c = 0; c < ths.length && c < tTr.children.length; c++) {
        var th = ths[c], td = tTr.children[c];
        var isHid = th.classList.contains('krito-col-hidden-v1626') || th.style.display === 'none';
        td.classList.toggle('krito-col-hidden-v1626', isHid);
        td.style.setProperty('top', cumT + 'px', 'important');
        var isFrz = th.classList.contains('k105-frz-col');
        var isEdge = th.classList.contains('k105-frz-edge');
        td.classList.toggle('k105-frz-col', isFrz);
        td.classList.toggle('k105-frz-edge', isEdge);
        if (isFrz) {
          td.style.setProperty('left', th.style.left || '0px', 'important');
          td.style.setProperty('z-index', '92', 'important');
        } else {
          td.style.removeProperty('left');
          td.style.setProperty('z-index', '62', 'important');
        }
      }
      cumT += Math.round(tTr.getBoundingClientRect().height || tTr.offsetHeight || 34);
    }
  }

  function applyStateSearchAndTotals() {
    var tbody = document.getElementById('liveStoreTbody');
    var table = tbody ? tbody.closest('table') : null;
    if (!tbody || !table) return;
    var thRow = table.querySelector('thead tr'), tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (!thRow || !tfoot || !tfoot.children[0]) return;

    silenceV1666FourSecBlinkLoop(table);

    var qInp = document.getElementById('kritoSmoothSearchInpV16109');
    var qSearch = qInp ? String(qInp.value || '').trim().toLowerCase() : '';
    var selState = SEL_STATE;
    var info = getStateSummary();
    var pStatesMap = info.partyStates;

    var ths = Array.from(thRow.children);
    var partyIdx = -1, mgrIdx = -1, unitIdx = -1, baQIdx = -1, baVIdx = -1, mrpIdx = -1, g5Idx = -1;
    var metricCols = [], allFyKeys = [];
    var colMeta = ths.map(function(th, ci) {
      var mk = th.getAttribute('data-k97-key') || th.getAttribute('data-k96-key') || '';
      var u = getCleanTh(th).toUpperCase();
      if (partyIdx < 0 && u.indexOf('PARTY / STORE') !== -1) partyIdx = ci;
      if (mgrIdx < 0 && (u === 'MANAGER' || (u.indexOf('MANAGER') !== -1 && u.indexOf('PARTY') === -1))) mgrIdx = ci;
      if (unitIdx < 0 && u.indexOf('UNIT / LOCATION') !== -1) unitIdx = ci;
      if (u === 'BA QTY') baQIdx = ci;
      if (u === 'BA VALUE' || u === 'BA VAL' || u === 'BA SALE VAL') baVIdx = ci;
      if (mk === 'MRP' || u === 'MRP') mrpIdx = ci;
      if (g5Idx < 0 && (u.indexOf('GROUP NAME5') !== -1 || u.indexOf('GROUP5') !== -1)) g5Idx = ci;
      if (mk) {
        metricCols.push({ ci: ci, mk: mk });
        if (mk.indexOf('V_FY_') === 0) allFyKeys.push(mk.slice(5));
      }
      var kind = 'OTHER';
      if (mk) {
        if (mk.indexOf('_GR') !== -1) kind = 'GR';
        else if (mk === 'DIS_PCT') kind = 'DIS';
        else if (mk.indexOf('V_') === 0 || mk === 'MRP') kind = 'INR';
        else if (mk.indexOf('Q_') === 0) kind = 'QTY';
      } else if (ci === baVIdx) kind = 'BA_INR';
      else if (ci === baQIdx) kind = 'BA_QTY';
      else if (ci === unitIdx) kind = 'UNIT';
      else if (th.textContent.indexOf('📌') !== -1 || u.indexOf('MASTER_') === 0) kind = 'PINNED_QTY';
      return { ci: ci, mk: mk, kind: kind };
    });

    var sums = new Array(ths.length).fill(0), cyCnt = 0, lyCnt = 0;
    var rows = Array.from(tbody.children), lastVis = true;

    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub')) continue;

      if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633')) {
        tr.classList.toggle('k113-row-hid', !lastVis);
        tr.classList.toggle('krito-gfilt-hidden-v1637', !lastVis);
        continue;
      }

      if (tr.style.display === 'none' && !tr.classList.contains('krito-hidden-primary-v1631')) {
        tr.style.display = '';
      }

      var pTxt = (partyIdx >= 0 && tr.children[partyIdx])
        ? String((tr.children[partyIdx].querySelector('b') || tr.children[partyIdx]).textContent || '').replace(/LY ONLY/i, '').trim()
        : '';
      var mTxt = (mgrIdx >= 0 && tr.children[mgrIdx]) ? String(tr.children[mgrIdx].textContent || '').trim() : '';
      var pInfo = pStatesMap[comp(pTxt)];

      var show = true;
      if (selState) {
        show = (pInfo && pInfo.states instanceof Set) ? pInfo.states.has(selState) : (getUnitState('', pTxt, mTxt, '') === selState);
      }
      if (show && qSearch) show = ((pTxt + ' ' + mTxt).toLowerCase().indexOf(qSearch) !== -1);

      var stateUnitOverrideNum = null, uMet = null;
      if (!selState || !show || !(pInfo && pInfo.isMultiState)) {
        restoreRowSnap(tr, unitIdx);
      } else {
        if (!origRowSnap.has(tr)) {
          var snap = {};
          for (var mc = 0; mc < metricCols.length; mc++) {
            var idxC = metricCols[mc].ci, td0 = tr.children[idxC];
            if (!td0) continue;
            var sp0 = metricCols[mc].mk.indexOf('_GR') !== -1 ? td0.querySelector('span') : null;
            snap[idxC] = sp0 ? { txt: sp0.textContent, grCls: sp0.className } : { txt: td0.textContent.trim() };
          }
          if (baQIdx >= 0 && tr.children[baQIdx]) snap[baQIdx] = { txt: tr.children[baQIdx].textContent.trim() };
          if (baVIdx >= 0 && tr.children[baVIdx]) snap[baVIdx] = { txt: tr.children[baVIdx].textContent.trim() };
          origRowSnap.set(tr, snap);
        }
        uMet = getMultiStateMetrics(pTxt, selState, allFyKeys);
        if (uMet) {
          if (unitIdx >= 0 && tr.children[unitIdx] && uMet.units > 0) {
            stateUnitOverrideNum = uMet.units;
            var uBtn = tr.children[unitIdx].querySelector('button');
            if (uBtn) {
              uBtn.setAttribute('data-k113-u', '+ ' + uMet.units);
              uBtn.classList.add('k113-u-override');
            }
          }
          if (uMet.baQty !== null && baQIdx >= 0 && tr.children[baQIdx]) setTextQuiet(tr.children[baQIdx], fmtQ(uMet.baQty));
          if (uMet.baVal !== null && baVIdx >= 0 && tr.children[baVIdx]) setTextQuiet(tr.children[baVIdx], fmtI(uMet.baVal));
          for (var mci = 0; mci < metricCols.length; mci++) {
            stampMetricQuiet(tr.children[metricCols[mci].ci], metricCols[mci].mk, uMet);
          }
        }
      }

      lastVis = show;
      tr.classList.toggle('k113-row-hid', !show);
      tr.classList.toggle('k109-row-hidden', !show);
      if (!show) {
        tr.classList.add('krito-gfilt-hidden-v1637');
        tr.setAttribute('data-k113-h', '1');
      } else if (tr.getAttribute('data-k113-h') === '1') {
        tr.classList.remove('krito-gfilt-hidden-v1637');
        tr.removeAttribute('data-k113-h');
      }

      if (!show || tr.classList.contains('krito-gfilt-hidden-v1637')) continue;

      if (tr.classList.contains('krito-lyonly-row-v1660')) lyCnt++; else cyCnt++;

      for (var c = 0; c < colMeta.length && c < tr.children.length; c++) {
        var md = colMeta[c], td = tr.children[c];
        if (!td) continue;
        if (md.kind === 'INR' || md.kind === 'QTY') sums[c] += parseNum(td.textContent);
        else if (md.kind === 'BA_INR' || md.kind === 'BA_QTY') sums[c] += Math.max(0, parseNum(td.textContent));
        else if (md.kind === 'UNIT') {
          if (stateUnitOverrideNum !== null) sums[c] += stateUnitOverrideNum;
          else { var um = String(td.textContent || '').match(/\d+/); if (um) sums[c] += parseInt(um[0], 10) || 0; }
        } else if (md.kind === 'PINNED_QTY') {
          if (selState && pInfo && pInfo.isMultiState && c === g5Idx && uMet && uMet.g5Qty > 0) sums[c] += uMet.g5Qty;
          else { var pm = String(td.textContent || '').replace(/,/g, '').match(/(\d+)\s*Qty/i); if (pm) sums[c] += parseInt(pm[1], 10) || 0; }
        }
      }
    }

    var byKey = {};
    for (var i = 0; i < colMeta.length; i++) if (colMeta[i].mk) byKey[colMeta[i].mk] = sums[i];

    if (table._k97GrandState && table._k97GrandState.grandAcc) {
      var ga = table._k97GrandState.grandAcc;
      if (byKey.V_CUR !== undefined) ga.vCur = byKey.V_CUR;
      if (byKey.V_LY_TILL !== undefined) ga.vLyTill = byKey.V_LY_TILL;
      if (byKey.V_LY_FULL !== undefined) ga.vLyFull = byKey.V_LY_FULL;
      if (byKey.V_CY_YTD !== undefined) ga.vCyYtd = byKey.V_CY_YTD;
      if (byKey.V_LY_YTD !== undefined) ga.vLyYtd = byKey.V_LY_YTD;
      if (byKey.V_LY_REM !== undefined) ga.vLyRem = byKey.V_LY_REM;
      if (byKey.Q_CUR !== undefined) ga.qCur = byKey.Q_CUR;
      if (byKey.Q_LY_TILL !== undefined) ga.qLyTill = byKey.Q_LY_TILL;
      if (byKey.Q_LY_FULL !== undefined) ga.qLyFull = byKey.Q_LY_FULL;
      if (byKey.Q_CY_YTD !== undefined) ga.qCyYtd = byKey.Q_CY_YTD;
      if (byKey.Q_LY_YTD !== undefined) ga.qLyYtd = byKey.Q_LY_YTD;
      if (byKey.Q_LY_REM !== undefined) ga.qLyRem = byKey.Q_LY_REM;
      if (byKey.MRP !== undefined) ga.mrp = byKey.MRP;
      if (byKey.MRP !== undefined && byKey.V_CUR !== undefined) ga.disc = Math.max(0, byKey.MRP - byKey.V_CUR);
      if (ga.fyMap) {
        Object.keys(byKey).forEach(function(mk) {
          if (mk.indexOf('V_FY_') === 0) { var fy = mk.slice(5); if (!ga.fyMap[fy]) ga.fyMap[fy] = { qty: 0, net: 0 }; ga.fyMap[fy].net = byKey[mk]; }
          else if (mk.indexOf('Q_FY_') === 0) { var fy2 = mk.slice(5); if (!ga.fyMap[fy2]) ga.fyMap[fy2] = { qty: 0, net: 0 }; ga.fyMap[fy2].qty = byKey[mk]; }
        });
      }
    }

    var totRows = [tfoot.children[0]];
    var botTot = tbody.querySelector('tr.total-row');
    if (botTot) totRows.push(botTot);

    var shortSt = selState ? (SHORT_STATE_LABEL[selState] || selState) : '';
    var suffix = shortSt ? (' · ' + shortSt) : (qSearch ? ' · Filtered' : '');
    var totLbl = 'TOTAL (' + cyCnt + (lyCnt > 0 ? (' + ' + lyCnt + ' LY') : '') + ')' + suffix;

    for (var ti = 0; ti < totRows.length; ti++) {
      var totTr = totRows[ti]; if (!totTr) continue;
      if (partyIdx >= 0 && totTr.children[partyIdx]) setTextQuiet(totTr.children[partyIdx], totLbl);
      for (var ci = 0; ci < colMeta.length && ci < totTr.children.length; ci++) {
        var md2 = colMeta[ci], td2 = totTr.children[ci]; if (!td2) continue;
        if (md2.kind === 'INR' || md2.kind === 'BA_INR') setTextQuiet(td2, fmtI(sums[ci]));
        else if (md2.kind === 'QTY' || md2.kind === 'BA_QTY' || md2.kind === 'UNIT') setTextQuiet(td2, fmtQ(sums[ci]));
        else if (md2.kind === 'PINNED_QTY') setTextQuiet(td2, fmtQ(sums[ci]) + ' Qty');
        else if (md2.kind === 'GR') {
          var cyV = 0, lyV = 0;
          if (md2.mk === 'V_LY_TILL_GR') { cyV = byKey.V_CUR || 0; lyV = byKey.V_LY_TILL || 0; }
          else if (md2.mk === 'V_LY_FULL_GR') { cyV = byKey.V_CUR || 0; lyV = byKey.V_LY_FULL || 0; }
          else if (md2.mk === 'V_YTD_GR') { cyV = byKey.V_CY_YTD || 0; lyV = byKey.V_LY_YTD || 0; }
          else if (md2.mk === 'Q_LY_TILL_GR') { cyV = byKey.Q_CUR || 0; lyV = byKey.Q_LY_TILL || 0; }
          else if (md2.mk === 'Q_LY_FULL_GR') { cyV = byKey.Q_CUR || 0; lyV = byKey.Q_LY_FULL || 0; }
          else if (md2.mk === 'Q_YTD_GR') { cyV = byKey.Q_CY_YTD || 0; lyV = byKey.Q_LY_YTD || 0; }
          setGrowthQuiet(td2, cyV, lyV);
        } else if (md2.kind === 'DIS') {
          var mSum = byKey.MRP !== undefined ? byKey.MRP : (mrpIdx >= 0 ? sums[mrpIdx] : 0);
          var vSum = byKey.V_CUR !== undefined ? byKey.V_CUR : 0;
          setTextQuiet(td2, (mSum > 0 && vSum <= mSum) ? (((mSum - vSum) / mSum) * 100).toFixed(2) + '%' : '0.00%');
        }
      }
    }

    lockTfootFromThead(table);
  }

  // =========================================================================
  // PART 5: COMPACT STATE DROPDOWN + UNIT POPUP FILTER + DATE WISE CLEAN
  // =========================================================================
  var modalShowAllOverride = false;

  function mountCompactStateDropdown() {
    if (document.getElementById('viewerPinInp')) return;
    var tb = document.getElementById('liveStoreTbody');
    var tbl = tb ? tb.closest('table') : null;
    var scroll = tbl ? (tbl.closest('.table-scroll') || tbl.parentElement) : null;
    var headBar = scroll ? scroll.previousElementSibling : null;
    if (!headBar) return;

    var tabWrap = headBar.querySelector('.krito-store-tabs-v1626');
    var leftDiv = tabWrap ? tabWrap.parentElement : headBar.firstElementChild;
    if (!leftDiv) return;

    var info = getStateSummary();
    if (SEL_STATE && !info.stateMap[SEL_STATE]) SEL_STATE = '';

    var wrap = document.getElementById('kritoStateFilterWrapV16113');
    if (!wrap) {
      wrap = document.createElement('span');
      wrap.id = 'kritoStateFilterWrapV16113';
      wrap.className = 'k113-state-wrap';
      wrap.innerHTML =
        '<span class="k113-state-ico">📍</span>' +
        '<select id="kritoStateFilterSelV16113" class="k113-state-sel" title="State Filter (Updates Table & Unit/Location)"></select>';

      wrap.querySelector('select').addEventListener('change', function(ev) {
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        SEL_STATE = this.value || '';
        modalShowAllOverride = false;
        wrap.classList.toggle('is-active', !!SEL_STATE);
        requestAnimationFrame(function() {
          applyStateSearchAndTotals();
          syncOpenUnitModals();
        });
      }, true);
    }

    if (tabWrap) {
      if (wrap.previousElementSibling !== tabWrap) tabWrap.insertAdjacentElement('afterend', wrap);
    } else if (wrap.parentElement !== leftDiv) {
      leftDiv.appendChild(wrap);
    }

    var sel = document.getElementById('kritoStateFilterSelV16113');
    if (sel) {
      var sig = stateCacheKey + '|' + info.totalCurParties + '|' + info.summary.length;
      if (sel.getAttribute('data-sig') !== sig) {
        sel.innerHTML = '';
        var o0 = document.createElement('option');
        o0.value = ''; o0.textContent = 'All States (' + info.totalCurParties + ')';
        sel.appendChild(o0);
        for (var j = 0; j < info.summary.length; j++) {
          var s = info.summary[j], o = document.createElement('option');
          o.value = s.state;
          var cStr = s.curStores > 0 ? String(s.curStores) : (s.lyOnly + ' LY');
          o.textContent = s.shortName + ' (' + cStr + ')' + (s.curNet > 0 ? (' · ' + fmtShortI(s.curNet)) : '');
          sel.appendChild(o);
        }
        sel.setAttribute('data-sig', sig);
      }
      if (sel.value !== SEL_STATE) sel.value = SEL_STATE;
      wrap.classList.toggle('is-active', !!SEL_STATE);
    }
  }

  function fixDateWiseAndUnitModals() {
    var tbody = document.getElementById('liveStoreTbody');
    if (tbody) {
      var btns = tbody.querySelectorAll('button.krito-dw-btn-v1637');
      for (var i = 0; i < btns.length; i++) {
        var txt = String(btns[i].textContent || '').replace(/\s+/g, ' ').trim();
        var m = txt.match(/^\+\s*(\d+)(?:\s+\d+)+$/);
        if (m) btns[i].innerHTML = '<span class="krito-dw-ico-v1637">+</span> ' + m[1];
      }
    }
    syncOpenUnitModals();
  }

  function syncOpenUnitModals() {
    var ds = getBrandDs(), actM = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    var pObj = (ds && actM) ? ds[actM] : null;
    var activeState = modalShowAllOverride ? '' : SEL_STATE;

    ['subStoreModalRoot', 'kritoUnitFsModalRootV1634'].forEach(function(id) {
      var r = document.getElementById(id);
      if (!r || !r.firstElementChild) return;
      var card = r.querySelector('.fs-modal-card'), tbl = card ? card.querySelector('table') : null;
      if (!card || !tbl) return;
      var thRow = tbl.querySelector('thead tr'), tb = tbl.querySelector('tbody');
      if (!thRow || !tb) return;

      var head = card.querySelector('.fs-modal-head');
      var headTitle = head ? head.querySelector('div > div') : null;
      var pm = (head ? String(head.textContent || '') : '').match(/🏢\s*(.+?)\s*[—–-]\s*Active Stores Breakdown/);
      var modalParty = pm ? pm[1].trim() : '';

      var ths = Array.from(thRow.children);
      var unitIdx = -1, partyColIdx = -1, mgrIdx = -1, dwIdx = -1, catIdx = -1, g5Idx = -1, qtyIdx = -1, netIdx = -1, mrpIdx = -1;
      for (var c = 0; c < ths.length; c++) {
        var mk = ths[c].getAttribute('data-k97-key') || ths[c].getAttribute('data-k96-key') || '';
        var u = getCleanTh(ths[c]).toUpperCase();
        if (unitIdx < 0 && (u.indexOf('CUSTOMER NAME') !== -1 || u.indexOf('ACTIVE STORE') !== -1)) unitIdx = c;
        if (partyColIdx < 0 && u.indexOf('PARTY / STORE') !== -1) partyColIdx = c;
        if (mgrIdx < 0 && u === 'MANAGER') mgrIdx = c;
        if (u === 'DATE WISE') dwIdx = c;
        if (u === 'CATEGORY SALE') catIdx = c;
        if (g5Idx < 0 && (u.indexOf('GROUP NAME5') !== -1 || u.indexOf('GROUP5') !== -1)) g5Idx = c;
        if (qtyIdx < 0 && (mk === 'Q_CUR' || u === 'QTY' || u === 'QTY (THIS MTH)')) qtyIdx = c;
        if (netIdx < 0 && (mk === 'V_CUR' || u.indexOf('NET VALUE') !== -1 || u === 'VALUE')) netIdx = c;
        if (mrpIdx < 0 && (mk === 'MRP' || u === 'MRP')) mrpIdx = c;
      }
      if (unitIdx < 0) return;

      var rows = Array.from(tb.children), totalCnt = 0, visCnt = 0, kQ = 0, kN = 0, kM = 0, lastVis = true, lastP = modalParty;
      for (var ri = 0; ri < rows.length; ri++) {
        var tr = rows[ri];
        if (!tr || tr.tagName !== 'TR' || tr.classList.contains('total-row') || tr.classList.contains('is-total-sub')) continue;
        if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-type-subrow-v1631')) {
          tr.classList.toggle('k113-unit-hid', !lastVis); continue;
        }
        if (partyColIdx >= 0 && tr.children[partyColIdx]) { var pt = String(tr.children[partyColIdx].textContent || '').trim(); if (pt && pt !== '↳') lastP = pt; }
        if (!tr.children[unitIdx]) continue;
        totalCnt++;
        var uName = String((tr.children[unitIdx].querySelector('b') || tr.children[unitIdx]).textContent || '').replace(/LY ONLY/i, '').trim();
        var mTxt = (mgrIdx >= 0 && tr.children[mgrIdx]) ? String(tr.children[mgrIdx].textContent || '').trim() : '';
        var show = !activeState || (getUnitState(uName, lastP, mTxt, '') === activeState);
        lastVis = show;
        tr.classList.toggle('k113-unit-hid', !show);

        if (dwIdx >= 0 && tr.children[dwIdx] && pObj && pObj.unitDaily && Array.isArray(pObj.unitDaily.u) && Array.isArray(pObj.unitDaily.r)) {
          var dwBtn = tr.children[dwIdx].querySelector('button.krito-dw-btn-v1637');
          if (dwBtn && String(dwBtn.textContent || '').trim() === '+') {
            var pC = comp(lastP), uC = comp(uName), uUp = normUp(uName), hitIdx = {};
            for (var ui = 0; ui < pObj.unitDaily.u.length; ui++) {
              var pts = String(pObj.unitDaily.u[ui] || '').split('||'), uP = pts[1] || pts[0] || '';
              if ((normUp(uP) === uUp || comp(uP) === uC) && (!pC || !pts[1] || comp(pts[0]) === pC)) hitIdx[ui] = true;
            }
            var dCnt = 0;
            if (Object.keys(hitIdx).length > 0) {
              for (var dr = 0; dr < pObj.unitDaily.r.length; dr++) {
                var ents = Array.isArray(pObj.unitDaily.r[dr][2]) ? pObj.unitDaily.r[dr][2] : [];
                for (var e = 0; e < ents.length; e++) if (hitIdx[ents[e][0]]) { dCnt++; break; }
              }
            }
            if (dCnt > 0) dwBtn.innerHTML = '<span class="krito-dw-ico-v1637">+</span> ' + dCnt;
          }
        }
        if (catIdx >= 0 && g5Idx >= 0 && tr.children[catIdx] && tr.children[g5Idx]) {
          var gm = String(tr.children[g5Idx].textContent || '').match(/\((\d+)\)/);
          var catBtn = tr.children[catIdx].querySelector('button[data-k97-open-cat="1"]');
          if (gm && catBtn) {
            var tc = parseInt(gm[1], 10), cm = String(catBtn.textContent || '').match(/(\d+)\s*Cat/i);
            if (tc > 0 && (!cm || parseInt(cm[1], 10) !== tc)) {
              var spC = catBtn.querySelector('span:last-child');
              if (spC && spC.textContent.indexOf('Cat') !== -1) setTextQuiet(spC, tc + ' Cat');
            }
          }
        }
        if (show) {
          visCnt++;
          if (tr.children[0]) setTextQuiet(tr.children[0], String(visCnt));
          if (qtyIdx >= 0 && tr.children[qtyIdx]) kQ += parseNum(tr.children[qtyIdx].textContent);
          if (netIdx >= 0 && tr.children[netIdx]) kN += parseNum(tr.children[netIdx].textContent);
          if (mrpIdx >= 0 && tr.children[mrpIdx]) kM += parseNum(tr.children[mrpIdx].textContent);
        }
      }

      if (headTitle) {
        var pill = headTitle.querySelector('.k113-modal-st-pill');
        if (!SEL_STATE) { if (pill) pill.remove(); }
        else {
          if (!pill) { pill = document.createElement('span'); pill.className = 'k113-modal-st-pill'; headTitle.appendChild(pill); }
          var sh = SHORT_STATE_LABEL[SEL_STATE] || SEL_STATE;
          var sig = (activeState ? 'F' : 'A') + '|' + sh + '|' + visCnt + '|' + totalCnt;
          if (pill.getAttribute('data-sig') !== sig) {
            pill.innerHTML = activeState
              ? ('<span>📍 ' + esc(sh) + ': ' + visCnt + '/' + totalCnt + '</span><button type="button" data-k113-mall="1">Show All</button>')
              : ('<span>All ' + totalCnt + ' Units</span><button type="button" data-k113-mall="0">Filter ' + esc(sh) + '</button>');
            pill.setAttribute('data-sig', sig);
          }
        }
      }
      if (SEL_STATE) {
        var body = card.querySelector('.fs-modal-body'), kpiRow = body ? body.firstElementChild : null;
        if (kpiRow && kpiRow.children.length >= 2) {
          var dA = Math.max(0, kM - kN), dP = kM > 0 ? ((dA / kM) * 100).toFixed(2) : '0.00';
          for (var bi = 0; bi < kpiRow.children.length; bi++) {
            var lb = String(kpiRow.children[bi].children[0] ? kpiRow.children[bi].children[0].textContent : '').toUpperCase();
            var vd = kpiRow.children[bi].children[1]; if (!vd) continue;
            if (lb.indexOf('QTY') !== -1) setTextQuiet(vd, fmtQ(kQ));
            else if (lb.indexOf('VALUE') !== -1) setTextQuiet(vd, fmtI(kN));
            else if (lb.indexOf('MRP') !== -1) setTextQuiet(vd, fmtI(kM));
            else if (lb.indexOf('DISCOUNT') !== -1) setTextQuiet(vd, fmtI(dA) + ' (' + dP + '%)');
          }
        }
      }
      lockTfootFromThead(tbl);
    });
  }

  // =========================================================================
  // PART 6: CATEGORY SALE ANALYTICS — EXACT LY RECONCILIATION
  // =========================================================================
  function sumTrueEntity113(ds, keys, scope, partyName, unitName) {
    var qty = 0, net = 0, mrp = 0, disc = 0;
    var pUp = normUp(partyName), pCp = comp(partyName), uUp = normUp(unitName), uCp = comp(unitName);
    for (var i = 0; i < keys.length; i++) {
      var pObj = ds[keys[i]]; if (!pObj || !Array.isArray(pObj.stores)) continue;
      for (var s = 0; s < pObj.stores.length; s++) {
        var st = pObj.stores[s]; if (!st || !st.party) continue;
        if (scope === 'UNIT') {
          if (Array.isArray(st.subStores) && st.subStores.length > 0) {
            for (var j = 0; j < st.subStores.length; j++) {
              var su = st.subStores[j];
              if (su && (normUp(su.store) === uUp || comp(su.store) === uCp)) { qty += Number(su.qty) || 0; net += Number(su.net) || 0; mrp += Number(su.mrp) || 0; disc += Number(su.disc) || 0; }
            }
          } else if (normUp(st.party) === uUp || comp(st.party) === uCp || normUp(st.party) === pUp) { qty += Number(st.qty) || 0; net += Number(st.net) || 0; mrp += Number(st.mrp) || 0; disc += Number(st.disc) || 0; }
        } else if (normUp(st.party) === pUp || comp(st.party) === pCp) {
          qty += Number(st.qty) || 0; net += Number(st.net) || 0; mrp += Number(st.mrp) || 0; disc += Number(st.disc) || 0;
        }
      }
    }
    return { qty: Math.round(qty), net: Math.round(net), mrp: Math.round(mrp), disc: Math.round(disc) };
  }

  function reconcileCatModal113() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.firstElementChild) return;
    var searchInp = document.getElementById('k97CatSearchInp');
    if (searchInp && String(searchInp.value || '').trim() !== '') return;

    var head = root.querySelector('.fs-modal-head');
    var tEl = head ? head.querySelector('div > div') : null;
    var tTxt = tEl ? String(tEl.textContent || '') : '';
    var scope = 'PARTY', partyName = '', unitName = '';
    var uPos = tTxt.indexOf('🏪'), pPos = tTxt.indexOf('🏢');
    if (uPos >= 0) {
      scope = 'UNIT';
      var rest = tTxt.slice(uPos + 2).trim(), bo = rest.lastIndexOf('['), bc = rest.lastIndexOf(']');
      if (bo >= 0 && bc > bo) { unitName = rest.slice(0, bo).trim(); partyName = rest.slice(bo + 1, bc).trim(); }
      else { unitName = rest; partyName = rest; }
    } else if (pPos >= 0) { scope = 'PARTY'; partyName = tTxt.slice(pPos + 2).trim(); }
    else return;

    var tbl = root.querySelector('.k97-tbl-card table'), tb = tbl ? tbl.querySelector('tbody') : null;
    if (!tb) return;

    var ds = getBrandDs() || {}, actM = (typeof ACTIVE_MONTH !== 'undefined') ? String(ACTIVE_MONTH || '') : '';
    var isYtd = !!root.querySelector('.k97-per-btn.is-active[data-k97-per="YTD"]');
    var refM = parseMon(actM) ? actM : '', refFy = refM ? monToFy(refM) : (actM.indexOf('FULL_FY::') === 0 ? actM.slice(9) : '');
    if (!refM && refFy) { var fms = fyMonths(refFy); for (var fi = fms.length - 1; fi >= 0; fi--) if (ds[fms[fi]]) { refM = fms[fi]; break; } }
    var lyM = refM ? shiftMon(refM, -1) : '', lyFy = refFy ? shiftFy(refFy, -1) : '';
    var cyKs = [], lyKs = [];
    if (isYtd && refFy) {
      var cMs = fyMonths(refFy), lMs = fyMonths(lyFy), ri = cMs.indexOf(refM); if (ri < 0) ri = cMs.length - 1;
      cyKs = cMs.slice(0, ri + 1); lyKs = lMs.slice(0, ri + 1);
    } else {
      if (actM) cyKs = [actM];
      var lp = actM.indexOf('FULL_FY::') === 0 ? ('FULL_FY::' + lyFy) : lyM;
      if (lp) lyKs = [lp];
    }

    var tCy = sumTrueEntity113(ds, cyKs, scope, partyName, unitName);
    var tLy = sumTrueEntity113(ds, lyKs, scope, partyName, unitName);

    var trs = Array.from(tb.children), totTr = null, dRows = [];
    var sCyN = 0, sLyN = 0, sCyM = 0, sLyM = 0;
    for (var i = 0; i < trs.length; i++) {
      var tr = trs[i];
      if (tr.classList.contains('total-row')) { totTr = tr; continue; }
      if (tr.children.length < 13) continue;
      var r = { tr: tr, cyN: parseNum(tr.children[2].textContent), lyN: parseNum(tr.children[3].textContent), cyQ: parseNum(tr.children[6].textContent), lyQ: parseNum(tr.children[7].textContent), cyM: parseNum(tr.children[10].textContent), lyM: parseNum(tr.children[11].textContent) };
      sCyN += r.cyN; sLyN += r.lyN; sCyM += r.cyM; sLyM += r.lyM; dRows.push(r);
    }
    if (!dRows.length) return;

    var scCyN = (tCy.net > 0 && sCyN > 0 && Math.abs(sCyN - tCy.net) > Math.max(50, tCy.net * 0.02)) ? (tCy.net / sCyN) : 1;
    var scLyN = (tLy.net > 0 && sLyN > 0 && Math.abs(sLyN - tLy.net) > Math.max(50, tLy.net * 0.02)) ? (tLy.net / sLyN) : 1;
    var scCyM = (tCy.mrp > 0 && sCyM > 0 && Math.abs(sCyM - tCy.mrp) > Math.max(50, tCy.mrp * 0.02)) ? (tCy.mrp / sCyM) : 1;
    var scLyM = (tLy.mrp > 0 && sLyM > 0 && Math.abs(sLyM - tLy.mrp) > Math.max(50, tLy.mrp * 0.02)) ? (tLy.mrp / sLyM) : 1;

    if (scCyN !== 1 || scLyN !== 1 || scCyM !== 1 || scLyM !== 1) {
      var fCyN = 0, fLyN = 0, fCyM = 0, fLyM = 0;
      for (var j = 0; j < dRows.length; j++) {
        var d = dRows[j];
        d.cyN = Math.round(d.cyN * scCyN); d.lyN = Math.round(d.lyN * scLyN);
        d.cyM = Math.round(d.cyM * scCyM); d.lyM = Math.round(d.lyM * scLyM);
        fCyN += d.cyN; fLyN += d.lyN; fCyM += d.cyM; fLyM += d.lyM;
        setTextQuiet(d.tr.children[2], fmtI(d.cyN)); setTextQuiet(d.tr.children[3], fmtI(d.lyN));
        setGrowthQuiet(d.tr.children[4], d.cyN, d.lyN);
        setTextQuiet(d.tr.children[10], fmtI(d.cyM)); setTextQuiet(d.tr.children[11], fmtI(d.lyM));
      }
      var tots = []; if (totTr) tots.push(totTr);
      var tf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639'); if (tf && tf.children[0]) tots.push(tf.children[0]);
      for (var ti = 0; ti < tots.length; ti++) {
        if (tots[ti].children.length < 13) continue;
        setTextQuiet(tots[ti].children[2], fmtI(fCyN)); setTextQuiet(tots[ti].children[3], fmtI(fLyN));
        setGrowthQuiet(tots[ti].children[4], fCyN, fLyN);
        setTextQuiet(tots[ti].children[10], fmtI(fCyM)); setTextQuiet(tots[ti].children[11], fmtI(fLyM));
      }
      var kCards = root.querySelectorAll('.k97-kpi-card');
      if (kCards[0]) {
        var kv = kCards[0].querySelector('.k97-kpi-val'), ks = kCards[0].querySelector('.k97-kpi-sub');
        if (kv) setTextQuiet(kv, fmtI(fCyN));
        if (ks) ks.innerHTML = '<span>LY: ' + fmtI(fLyN) + '</span>' + growthBadgeHtml(fCyN, fLyN);
      }
      if (typeof window.Chart !== 'undefined' && typeof window.Chart.getChart === 'function') {
        var top10 = dRows.slice(0, 10);
        var ch1 = window.Chart.getChart('k97ChartValBar');
        if (ch1 && ch1.data && ch1.data.datasets && ch1.data.datasets.length >= 2) {
          ch1._k100LastSig = ''; ch1.data.datasets[0].data = top10.map(function(x) { return x.cyN; }); ch1.data.datasets[1].data = top10.map(function(x) { return x.lyN; }); ch1.update();
        }
        var ch4 = window.Chart.getChart('k97ChartGrowthBar');
        if (ch4 && ch4.data && ch4.data.datasets && ch4.data.datasets[0]) {
          var gA = top10.map(function(x) {
            var uV = (x.lyN > 0 || x.cyN > 0), c = uV ? x.cyN : x.cyQ, l = uV ? x.lyN : x.lyQ;
            return { p: l > 0 ? Number((((c - l) / l) * 100).toFixed(1)) : (c > 0 ? 100 : 0), isN: (l <= 0 && c > 0) };
          });
          ch4._k100LastSig = '';
          ch4.data.datasets[0].data = gA.map(function(g) { return g.p; });
          ch4.data.datasets[0].backgroundColor = gA.map(function(g) { return g.isN ? '#0ea5e9' : (g.p >= 0 ? '#10b981' : '#ef4444'); });
          ch4.update();
        }
      }
    }
  }

  // =========================================================================
  // ORCHESTRATOR (ZERO setInterval! ZERO MutationObserver!)
  // =========================================================================
  function runAll113() {
    try { mergeJanipurAll(); } catch (e) {}
    try { disarmScrollJumperOnce(); } catch (e) {}
    try { mountCompactStateDropdown(); } catch (e) {}
    try { fixDateWiseAndUnitModals(); } catch (e) {}
    try { applyStateSearchAndTotals(); } catch (e) {}
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v16113) {
    var origRender = window.renderApp;
    window.renderApp = renderApp = function() {
      var isUser = allowNextRender || ((Date.now() - lastUserMs) < 1600);
      allowNextRender = false;
      if (!isUser && isUserViewing()) {
        showUpdatePill(true);
        return;
      }
      try { mergeJanipurAll(); } catch (e) {}
      var res = origRender.apply(this, arguments);
      showUpdatePill(false);
      runAll113();
      setTimeout(runAll113, 280);
      setTimeout(runAll113, 950);
      return res;
    };
    window.renderApp._v16113 = true;
  }

  if (window._kritoV1697AHelpers && typeof window._kritoV1697AHelpers.runAll === 'function' && !window._kritoV1697AHelpers.runAll._v16113) {
    var orig97 = window._kritoV1697AHelpers.runAll;
    window._kritoV1697AHelpers.runAll = function() {
      var res = orig97.apply(this, arguments);
      setTimeout(applyStateSearchAndTotals, 60);
      return res;
    };
    window._kritoV1697AHelpers.runAll._v16113 = true;
  }

  ['updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637', 'renderPartySubStoresModal', 'syncExcelFreezeAllTablesV1640'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16113) {
      var orig = window[fn];
      window[fn] = function() {
        try { mergeJanipurAll(); } catch (e) {}
        var res = orig.apply(this, arguments);
        setTimeout(runAll113, 90);
        return res;
      };
      window[fn]._v16113 = true;
    }
  });

  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'kritoSmoothSearchInpV16109') {
      requestAnimationFrame(applyStateSearchAndTotals);
    }
  }, false);

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('#kritoSmoothSearchClrV16109')) { requestAnimationFrame(applyStateSearchAndTotals); return; }
    var mAll = t.closest('[data-k113-mall]');
    if (mAll) { ev.preventDefault(); ev.stopPropagation(); modalShowAllOverride = (mAll.getAttribute('data-k113-mall') === '1'); syncOpenUnitModals(); return; }
    if (t.closest('[data-k97-open-cat="1"]') || t.closest('[data-k97-dimtab]') || t.closest('[data-k97-per]')) {
      setTimeout(reconcileCatModal113, 90); setTimeout(reconcileCatModal113, 300); setTimeout(reconcileCatModal113, 620); return;
    }
    if (t.closest('.party-plus-btn') || t.closest('#kritoMultiUnitBtnV1634') || t.closest('[data-toggle-sub-unit-v1633]')) {
      modalShowAllOverride = false;
      setTimeout(syncOpenUnitModals, 160); setTimeout(syncOpenUnitModals, 480); return;
    }
    if (t.closest('.k105-frz-btn') || t.closest('[data-k105-unfrz]')) {
      setTimeout(function() {
        var tb = document.getElementById('liveStoreTbody');
        if (tb) lockTfootFromThead(tb.closest('table'));
        syncOpenUnitModals();
      }, 60);
    }
  }, true);

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    var didMerge = mergeJanipurAll();
    if (didMerge && typeof window.renderApp === 'function' && !document.getElementById('viewerPinInp')) {
      allowNextRender = true;
      window.renderApp();
    } else {
      setTimeout(runAll113, 200);
      setTimeout(runAll113, 850);
    }
  }

})();

/* ===== BLOCK S079_stopHeroFullLyBlinkV16114 ===== */
(function stopHeroFullLyBlinkV16114() {
  if (window._kritoV16114HeroBlinkFixInstalled) return;
  window._kritoV16114HeroBlinkFixInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  // Hide v16.48 raw With-Promo flash for 120ms ONLY during brand switch while v16.49B writes exact Without-Promo
  function syncHeroWithoutPromoImmediate114() {
    if (typeof window.applyHeroHeaderConnectedLyV1649 === 'function') {
      try { window.applyHeroHeaderConnectedLyV1649(); } catch (e) {}
    }
  }

  // Wrap renderApp & runAllV1648 so v16.49B (Without Promo) runs synchronously BEFORE paint -> ZERO jump!
  ['renderApp', 'runAllV1648'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16114) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        syncHeroWithoutPromoImmediate114();
        return res;
      };
      window[fn]._v16114 = true;
    }
  });

  // Neutralize v16.102's delayed overwrite when Curr Mth/Yr LY (Full) already has a valid number
  var _origDesc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
  if (_origDesc && _origDesc.set && !Element.prototype._k114Patched) {
    Object.defineProperty(Element.prototype, 'innerHTML', {
      configurable: true,
      get: _origDesc.get,
      set: function(val) {
        try {
          if (this.classList && this.classList.contains('krito-ly4-right-v1648')) {
            var curTxt = String(this.textContent || '').trim();
            var newStr = String(val || '');
            // Block v16.102's is-up/is-dn overwrite if a valid Without-Promo value is already rendered
            if (newStr.indexOf('krito-ly4-pct-v1648') !== -1 && curTxt && curTxt !== '-' && curTxt !== '- -') {
              return;
            }
          }
        } catch (e) {}
        return _origDesc.set.call(this, val);
      }
    });
    Element.prototype._k114Patched = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    syncHeroWithoutPromoImmediate114();
  }
})();

/* ===== BLOCK S081_installSelfContainedStateSearchAndV60ImmuneSubtotalV16117 ===== */
(function installSelfContainedStateSearchAndV60ImmuneSubtotalV16117() {

  if (window._kritoV16117Installed) return;
  window._kritoV16117Installed = true;
  window._kritoV16116ImmuneSubtotalInstalled = true;

  var sp117 = new URLSearchParams(window.location.search || '');
  if (sp117.get('ba') === '1' || sp117.has('ba_unit') || sp117.has('unit_name')) return;

  if (!document.getElementById('kritoV16117Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16117Css';
    st.textContent = [
      'table.k117-excel-tbl{border-collapse:separate !important;border-spacing:0 !important;width:max-content !important;min-width:100% !important;font-size:12.5px !important;}',
      'table.k117-excel-tbl > tfoot.krito-top-total-tfoot-v1639{display:none !important;height:0 !important;overflow:hidden !important;}',
      'table.k117-excel-tbl > thead > tr.k116-excel-sub-row{display:none !important;}',
      'table.k117-excel-tbl > tbody > tr.total-row, table.k117-excel-tbl > tbody > tr.is-total-sub{display:none !important;}',

      'table.k117-excel-tbl > thead{display:table-header-group !important;}',
      'table.k117-excel-tbl > thead > tr:first-child > th{position:sticky !important;top:0px !important;z-index:72 !important;background:#f8fafc !important;background-clip:padding-box !important;border-bottom:1.5px solid #cbd5e1 !important;white-space:nowrap !important;}',
      'table.k117-excel-tbl > thead > tr:first-child > th.k117-frz-col{z-index:98 !important;background:#f1f5f9 !important;}',
      'table.k117-excel-tbl > thead > tr:first-child > th.k117-frz-edge{border-right:2.5px solid #0284c7 !important;box-shadow:4px 0 8px -3px rgba(2,132,199,0.42) !important;}',

      'table.k117-excel-tbl > thead > tr.k117-excel-sub-row > td{position:sticky !important;z-index:68 !important;background:#eef2ff !important;color:#0f172a !important;font-weight:900 !important;font-size:12px !important;padding:7px 9px !important;white-space:nowrap !important;border-top:1.5px solid #6366f1 !important;border-bottom:2px solid #4f46e5 !important;background-clip:padding-box !important;box-sizing:border-box !important;}',
      'table.k117-excel-tbl > thead > tr.k117-excel-sub-row > td.k117-frz-col{z-index:95 !important;background:#e0e7ff !important;}',
      'table.k117-excel-tbl > thead > tr.k117-excel-sub-row > td.k117-frz-edge{border-right:2.5px solid #0284c7 !important;box-shadow:4px 0 8px -3px rgba(2,132,199,0.42) !important;}',

      '.k117-sig-ico::before{content:"\\03A3";font-weight:900;color:#0f172a;}',
      '.k117-tot-lbl::before{content:"TOTAL ";font-weight:900;color:#0f172a;}',

      'table.k117-excel-tbl > tbody > tr > td.k117-frz-col{position:sticky !important;z-index:30 !important;background:#ffffff !important;background-clip:padding-box !important;}',
      'table.k117-excel-tbl > tbody > tr.krito-lyonly-row-v1660 > td.k117-frz-col{background:#fffbeb !important;}',
      'table.k117-excel-tbl > tbody > tr.krito-type-subrow-v1631 > td.k117-frz-col{background:#f8fafc !important;}',
      'table.k117-excel-tbl > tbody > tr > td.k117-frz-edge{border-right:2.5px solid #0284c7 !important;box-shadow:4px 0 8px -3px rgba(2,132,199,0.36) !important;}',

      'tr.k117-row-hid, tr.k117-unit-hid{display:none !important;}',
      'button.k117-u-override{font-size:0 !important;line-height:1 !important;}',
      'button.k117-u-override::after{content:attr(data-k117-u);font-size:11px !important;font-weight:800 !important;line-height:1.35 !important;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_STATE_LABEL = {
    'Jammu & Kashmir': 'J&K',
    'Himachal Pradesh': 'Himachal',
    'Uttar Pradesh': 'UP',
    'Uttarakhand': 'UK',
    'Madhya Pradesh': 'MP',
    'West Bengal': 'WB',
    'Delhi / NCR': 'Delhi',
    'Other / Unmapped': 'Other'
  };

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s).replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/g, '').replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function esc(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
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
  function shiftFy(fy, dy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return '';
    var sy = parseInt(m[1], 10) + dy;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fyMonths(fy) {
    var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); if (!m) return [];
    var sy = parseInt(m[1], 10);
    return ['APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)];
  }
  function getYesterdayCut(refMonth) {
    var p = parseMon(refMonth);
    if (!p) return { day: 31, totalDays: 31, isClosed: true };
    var totalDays = daysInMon(p.year, p.monNum);
    var now = new Date();
    var ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    if (p.year < ny || (p.year === ny && p.monNum < nm)) return { day: totalDays, totalDays: totalDays, isClosed: true };
    var day = (p.year === ny && p.monNum === nm) ? Math.max(1, Math.min(nd - 1, totalDays)) : 1;
    return { day: day, totalDays: totalDays, isClosed: false };
  }
  function getBrandDs(typeOpt) {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
    var tk = typeOpt || (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE ? ACTIVE_DATA_TYPE : 'TERTIARY');
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
    if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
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
  function setTextQuiet(el, txt) {
    if (!el) return;
    if (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3) {
      if (el.childNodes[0].nodeValue !== txt) el.childNodes[0].nodeValue = txt;
      return;
    }
    var inner = el.querySelector('b, span, button');
    if (inner && inner.childNodes.length === 1 && inner.childNodes[0].nodeType === 3) {
      if (inner.childNodes[0].nodeValue !== txt) inner.childNodes[0].nodeValue = txt;
      return;
    }
    if (el.textContent !== txt) el.textContent = txt;
  }
  function setGrowthQuiet(td, cy, ly) {
    if (!td) return;
    var c = Number(cy) || 0, l = Number(ly) || 0;
    var cls = 'gr-flat', txt = '0.0%';
    if (l <= 0 && c > 0) { cls = 'gr-new'; txt = '★ NEW'; }
    else if (l > 0) {
      var p = ((c - l) / Math.abs(l)) * 100;
      cls = p >= 0 ? 'gr-pos' : 'gr-neg';
      txt = (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%';
    }
    var sp = td.querySelector('span');
    if (sp) {
      if (sp.className !== cls) sp.className = cls;
      if (sp.childNodes.length === 1 && sp.childNodes[0].nodeType === 3) {
        if (sp.childNodes[0].nodeValue !== txt) sp.childNodes[0].nodeValue = txt;
      } else if (sp.textContent !== txt) sp.textContent = txt;
      return;
    }
    td.innerHTML = '<span class="' + cls + '">' + txt + '</span>';
  }

  // =========================================================================
  // PART 1: SELF-CONTAINED UNIT-LEVEL STATE ENGINE
  // =========================================================================
  var STATE_RULES = [
    { state: 'Jammu & Kashmir', kws: ['JAMMU', 'SRINAGAR', 'UDHAMPUR', 'GANGYAL', 'JANIPUR', 'SUNDERBANI', 'VIJAYPUR', 'RS PURA', 'R S PURA', 'TALAB TILLO', 'CHANNI HIMMAT', 'CHANNI', 'PURANI MANDI', 'RAGHUNATH BAZAR', 'RESIDENCY ROAD', 'GANDHI NAGAR', 'BAHU PLAZA', 'TRIKUTA', 'SATWARI', 'NAGROTA', 'KATRA', 'ANANTNAG', 'BARAMULLA', 'KATHUA', 'SAMBA', 'RAJOURI', 'POONCH', 'SOPORE', 'PULWAMA', 'KUPWARA', 'REASI', 'DODA', 'KISHTWAR', 'AKHNOOR', 'BISHNAH', 'J&K', 'J & K', 'JK'] },
    { state: 'Ladakh', kws: ['LEH', 'KARGIL', 'LADAKH'] },
    { state: 'Chandigarh', kws: ['CHANDIGARH', 'CHD', 'ELANTE', 'MANIMAJRA', 'MANI MAJRA', 'SEC 17', 'SEC-17', 'SECTOR 17', 'SEC 22', 'SEC-22', 'SECTOR 22', 'SEC 35', 'SEC-35', 'SECTOR 35', 'SEC 8', 'SEC-8', 'SEC 9', 'SEC-9', 'SEC 19', 'SEC 34'] },
    { state: 'Punjab', kws: ['PUNJAB', 'MOHALI', 'PH7', 'PH-7', 'PH 7', 'PHASE 7', 'PHASE-7', 'PHASE 3', 'PHASE 5', 'PHASE 10', 'PHASE 11', 'VR PUNJAB', 'KHARAR', 'ZIRAKPUR', 'DERABASSI', 'DERA BASSI', 'KHANNA', 'PATIALA', 'LUDHIANA', 'LDH', 'AMRITSAR', 'ASR', 'JALANDHAR', 'JLD', 'BATHINDA', 'BHATINDA', 'PATHANKOT', 'BATALA', 'NAWANSHAR', 'NAWANSHAHR', 'SBS NAGAR', 'MALOUT', 'MANSA', 'MOGA', 'FIROZPUR', 'FEROZEPUR', 'HOSHIARPUR', 'PHAGWARA', 'SANGRUR', 'BARNALA', 'KAPURTHALA', 'ABOHAR', 'MUKTSAR', 'FARIDKOT', 'ROPAR', 'RUPNAGAR', 'GURDASPUR', 'FATEHGARH', 'SIRHIND', 'SUNAM', 'DHURI', 'NABHA', 'RAJPURA', 'JAGRAON', 'TARN TARAN', 'KOTKAPURA', 'FAZILKA', 'SAMANA', 'MALERKOTLA', 'MANDI GOBINDGARH', 'GOBINDGARH', 'NANGAL', 'ANANDPUR', 'KURALI', 'MORINDA', 'BANUR', 'LALRU', 'DASUYA', 'MUKERIAN', 'GARHSHANKAR', 'NAKODAR', 'PHILLAUR', 'DORAHA', 'RAIKOT', 'MACHHIWARA', 'PB'] },
    { state: 'Himachal Pradesh', kws: ['HIMACHAL', 'SHIMLA', 'SOLAN', 'MANDI', 'KANGRA', 'HAMIRPUR', 'UNA', 'BADDI', 'DHARAMSHALA', 'DHARAMSALA', 'KULLU', 'MANALI', 'BILASPUR', 'CHAMBA', 'PALAMPUR', 'NAHAN', 'PAONTA', 'SUNDERNAGAR', 'SUNDER NAGAR', 'SANJAULI', 'PARWANOO', 'NALAGARH', 'DALHOUSIE', 'KASAULI', 'NURPUR', 'DEHRA', 'HP'] },
    { state: 'Haryana', kws: ['HARYANA', 'PANCHKULA', 'PKL', 'AMBALA', 'KARNAL', 'PANIPAT', 'SONIPAT', 'ROHTAK', 'HISAR', 'HISSAR', 'SIRSA', 'KURUKSHETRA', 'YAMUNANAGAR', 'YAMUNA NAGAR', 'JAGADHRI', 'KAITHAL', 'JIND', 'BHIWANI', 'REWARI', 'FARIDABAD', 'GURUGRAM', 'GURGAON', 'BAHADURGARH', 'PALWAL', 'FATEHABAD', 'PINJORE', 'KALKA', 'SHAHABAD', 'PEHOWA', 'THANESAR', 'TOHANA', 'HANSI', 'GOHANA', 'HR'] },
    { state: 'Delhi / NCR', kws: ['DELHI', 'NEW DELHI', 'NOIDA', 'GHAZIABAD', 'NCR'] },
    { state: 'Uttarakhand', kws: ['UTTARAKHAND', 'DEHRADUN', 'HARIDWAR', 'ROORKEE', 'HALDWANI', 'RISHIKESH', 'NAINITAL', 'RUDRAPUR', 'KASHIPUR', 'UK'] },
    { state: 'Uttar Pradesh', kws: ['UTTAR PRADESH', 'LUCKNOW', 'KANPUR', 'AGRA', 'MEERUT', 'VARANASI', 'MORADABAD', 'BAREILLY', 'SAHARANPUR', 'MUZAFFARNAGAR', 'ALIGARH', 'MATHURA'] },
    { state: 'Rajasthan', kws: ['RAJASTHAN', 'JAIPUR', 'JODHPUR', 'UDAIPUR', 'KOTA', 'AJMER', 'BIKANER', 'GANGANAGAR', 'ALWAR'] }
  ].map(function(r) {
    return {
      state: r.state,
      rxs: r.kws.map(function(kw) {
        return new RegExp('(?:^|[^A-Z0-9])' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s\\-]+') + '(?:$|[^A-Z0-9])', 'i');
      })
    };
  });

  function detectState(txt) {
    if (!txt) return '';
    var u = String(txt).toUpperCase();
    for (var i = 0; i < STATE_RULES.length; i++) {
      var rxs = STATE_RULES[i].rxs;
      for (var j = 0; j < rxs.length; j++) if (rxs[j].test(u)) return STATE_RULES[i].state;
    }
    return '';
  }

  function getUnitState(uName, pName, mName, expSt) {
    if (expSt && String(expSt).trim()) return String(expSt).trim();
    return detectState(uName) || detectState(pName) || detectState(mName) || 'Other / Unmapped';
  }

  function getUnitsList(st) {
    if (!st) return [];
    if (Array.isArray(st.subStores) && st.subStores.length > 0) return st.subStores;
    return [{ store: st.party, manager: st.manager || '', state: st.state || '', qty: Number(st.qty) || 0, net: Number(st.net) || 0, mrp: Number(st.mrp) || 0, disc: Number(st.disc) || 0 }];
  }

  var stateIdxKey = '', partyStatesMap = {}, multiMetricsCache = {};
  var origRowSnap = new WeakMap();

  function getPartyStatesIndex() {
    var tk = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    var mo = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
    var iso = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) ? String(LIVE_PAYLOAD.generatedAtIso || '') : '';
    var k = [iso, tk, br, mo].join('|');
    if (stateIdxKey === k) return partyStatesMap;

    var ds = getBrandDs(tk);
    var cur = (ds && mo) ? ds[mo] : null;
    var lyKey = (typeof getLastYearPeriodKey === 'function' && mo) ? getLastYearPeriodKey(mo) : '';
    var ly = (ds && lyKey) ? ds[lyKey] : null;
    var map = {};

    function addFrom(pObj) {
      if (!pObj || !Array.isArray(pObj.stores)) return;
      for (var i = 0; i < pObj.stores.length; i++) {
        var st = pObj.stores[i]; if (!st || !st.party) continue;
        var pc = comp(st.party);
        if (!map[pc]) map[pc] = { states: new Set() };
        var units = getUnitsList(st);
        for (var u = 0; u < units.length; u++) {
          var su = units[u]; if (!su) continue;
          map[pc].states.add(getUnitState(su.store, st.party, su.manager || st.manager, su.state || st.state));
        }
      }
    }
    addFrom(cur);
    addFrom(ly);
    Object.keys(map).forEach(function(pc) { map[pc].isMultiState = map[pc].states.size > 1; });

    stateIdxKey = k;
    partyStatesMap = map;
    multiMetricsCache = {};
    return map;
  }

  function getPartyStateBaMetrics(partyComp, selState) {
    var raw = [];
    try {
      if (window._kritoBaBoxV1654State && Array.isArray(window._kritoBaBoxV1654State.entries)) raw = raw.concat(window._kritoBaBoxV1654State.entries);
      if (window._kritoBaStoreV1641 && Array.isArray(window._kritoBaStoreV1641.entries)) raw = raw.concat(window._kritoBaStoreV1641.entries);
    } catch (e) {}
    if (!raw.length) return null;

    var br = normUp(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW');
    var actM = normUp(typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '');
    var dedup = {};
    for (var i = 0; i < raw.length; i++) {
      var e = raw[i]; if (!e) continue;
      var eBr = normUp(e.brand || '');
      if (eBr && eBr !== br && !(br === 'FLYING MACHINE' && eBr === 'FM')) continue;
      var eM = normUp(e.monthKey || e.month || '');
      if (actM && eM && eM !== actM) continue;
      var uName = String(e.unit || e.unitName || e.store || '').trim();
      var pName = String(e.party || e.partyName || '').trim();
      if (comp(pName) !== partyComp && comp(uName).indexOf(partyComp) !== 0) continue;
      if (getUnitState(uName, pName, '', '') !== selState) continue;
      var dk = comp(uName || pName) + '||' + String(e.dateIso || e.date || i);
      var ts = Number(e.updatedAtMs || e.ts || 0) || 0;
      if (!dedup[dk] || ts >= dedup[dk].ts) {
        dedup[dk] = {
          uC: comp(uName || pName),
          dq: Math.max(0, Math.round(Number(e.dayQty) || 0)),
          dv: Math.max(0, Math.round(Number(e.daySale) || 0)),
          mq: Math.max(0, Math.round(Number(e.mtdQty) || 0)),
          mv: Math.max(0, Math.round(Number(e.mtdSale) || 0)),
          iso: String(e.dateIso || ''), ts: ts
        };
      }
    }
    var byU = {};
    Object.values(dedup).forEach(function(r) {
      if (!byU[r.uC]) byU[r.uC] = { sq: 0, sv: 0, mq: 0, mv: 0, iso: '' };
      byU[r.uC].sq += r.dq; byU[r.uC].sv += r.dv;
      if ((r.mq > 0 || r.mv > 0) && r.iso >= byU[r.uC].iso) { byU[r.uC].iso = r.iso; byU[r.uC].mq = r.mq; byU[r.uC].mv = r.mv; }
    });
    var q = 0, v = 0;
    Object.values(byU).forEach(function(u) { q += (u.sq > 0 ? u.sq : u.mq); v += (u.sv > 0 ? u.sv : u.mv); });
    return { qty: q, val: v };
  }

  function sumPartyStateFull(pObj, pComp, selState) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, units: 0, g5Qty: 0 };
    if (!pObj || !Array.isArray(pObj.stores)) return out;
    var g5Key = pObj.attributes ? (Object.keys(pObj.attributes).find(function(k) { var u = k.toUpperCase(); return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1; }) || '') : '';
    for (var i = 0; i < pObj.stores.length; i++) {
      var st = pObj.stores[i];
      if (!st || !st.party || comp(st.party) !== pComp) continue;
      var units = getUnitsList(st);
      for (var u = 0; u < units.length; u++) {
        var su = units[u]; if (!su) continue;
        if (getUnitState(su.store, st.party, su.manager || st.manager, su.state || st.state) !== selState) continue;
        out.qty += Number(su.qty) || 0; out.net += Number(su.net) || 0;
        out.mrp += Number(su.mrp) || 0; out.disc += Number(su.disc) || 0;
        out.units += 1;
        if (g5Key && su.attrs && su.attrs[g5Key]) {
          Object.keys(su.attrs[g5Key]).forEach(function(v) { var qv = Number(su.attrs[g5Key][v]) || 0; if (qv > 0) out.g5Qty += qv; });
        }
      }
    }
    return out;
  }

  function sumPartyStateDaily(pk, pObj, pComp, selState, maxDay) {
    var out = { qty: 0, net: 0 };
    var p = parseMon(pk); if (!p || !pObj) return out;
    var ym = p.year + '-' + pad2(p.monNum) + '-';
    if (pObj.unitDaily && Array.isArray(pObj.unitDaily.u) && Array.isArray(pObj.unitDaily.r)) {
      var uL = pObj.unitDaily.u, hitU = {};
      for (var ui = 0; ui < uL.length; ui++) {
        var pts = String(uL[ui] || '').split('||');
        if (comp(pts[0] || '') !== pComp) continue;
        if (getUnitState(pts[1] || pts[0] || '', pts[0] || '', '', '') === selState) hitU[ui] = true;
      }
      if (Object.keys(hitU).length > 0) {
        for (var r = 0; r < pObj.unitDaily.r.length; r++) {
          var dr = pObj.unitDaily.r[r], iso = String(dr[0] || '');
          if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
          var dd = parseInt(iso.slice(8, 10), 10);
          if (dd < 1 || dd > maxDay) continue;
          var ents = Array.isArray(dr[2]) ? dr[2] : [];
          for (var e = 0; e < ents.length; e++) if (hitU[ents[e][0]]) { out.qty += Number(ents[e][1]) || 0; out.net += Number(ents[e][2]) || 0; }
        }
        return out;
      }
    }
    var stF = sumPartyStateFull(pObj, pComp, selState), tQ = 0, tN = 0;
    if (Array.isArray(pObj.stores)) {
      for (var s = 0; s < pObj.stores.length; s++) if (pObj.stores[s] && comp(pObj.stores[s].party) === pComp) { tQ += Number(pObj.stores[s].qty) || 0; tN += Number(pObj.stores[s].net) || 0; }
    }
    if (pObj.daily && Array.isArray(pObj.daily.p) && Array.isArray(pObj.daily.r) && (tQ > 0 || tN > 0)) {
      var pm = {};
      for (var pi = 0; pi < pObj.daily.p.length; pi++) if (comp(pObj.daily.p[pi]) === pComp) pm[pi] = true;
      var dQ = 0, dN = 0;
      for (var ri = 0; ri < pObj.daily.r.length; ri++) {
        var dr2 = pObj.daily.r[ri], iso2 = String(dr2[0] || '');
        if (iso2.indexOf(ym) !== 0 || iso2.length < 10) continue;
        var dd2 = parseInt(iso2.slice(8, 10), 10);
        if (dd2 < 1 || dd2 > maxDay) continue;
        var ents2 = Array.isArray(dr2[6]) ? dr2[6] : [];
        for (var e2 = 0; e2 < ents2.length; e2++) if (pm[ents2[e2][0]]) { dQ += Number(ents2[e2][2]) || 0; dN += Number(ents2[e2][3]) || 0; }
      }
      out.qty = tQ > 0 ? Math.round(dQ * (stF.qty / tQ)) : 0;
      out.net = tN > 0 ? Math.round(dN * (stF.net / tN)) : 0;
    }
    return out;
  }

  function getMultiStateMetrics(partyName, selState, allFyKeys) {
    var pComp = comp(partyName);
    var ck = stateIdxKey + '|' + pComp + '|' + selState + '|' + allFyKeys.join(',');
    if (multiMetricsCache[ck]) return multiMetricsCache[ck];
    var ds = getBrandDs();
    var actM = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    if (!ds || !actM) return null;

    var refM = parseMon(actM) ? actM : '';
    var refFy = refM ? monToFy(refM) : (actM.indexOf('FULL_FY::') === 0 ? actM.slice(9) : '');
    if (!refM && refFy) { var fms = fyMonths(refFy); for (var fi = fms.length - 1; fi >= 0; fi--) if (ds[fms[fi]]) { refM = fms[fi]; break; } }
    var lyM = refM ? shiftMon(refM, -1) : '', lyFy = refFy ? shiftFy(refFy, -1) : '';
    var cut = getYesterdayCut(refM);

    var curF = sumPartyStateFull(ds[actM] || ds[refM], pComp, selState);
    var lyF  = sumPartyStateFull(actM.indexOf('FULL_FY::') === 0 ? ds['FULL_FY::' + lyFy] : ds[lyM], pComp, selState);
    var lyT  = cut.isClosed ? { qty: lyF.qty, net: lyF.net } : sumPartyStateDaily(lyM, ds[lyM], pComp, selState, cut.day);

    var cyYtdQ = 0, cyYtdV = 0, lyYtdQ = 0, lyYtdV = 0;
    if (refFy && refM) {
      var cMs = fyMonths(refFy), lMs = fyMonths(lyFy), rIdx = cMs.indexOf(refM);
      if (rIdx < 0) rIdx = cMs.length - 1;
      for (var mi = 0; mi <= rIdx; mi++) {
        var cm = sumPartyStateFull(ds[cMs[mi]], pComp, selState);
        cyYtdQ += cm.qty; cyYtdV += cm.net;
        if (mi === rIdx && !cut.isClosed) { var lt = sumPartyStateDaily(lMs[mi], ds[lMs[mi]], pComp, selState, cut.day); lyYtdQ += lt.qty; lyYtdV += lt.net; }
        else { var lm = sumPartyStateFull(ds[lMs[mi]], pComp, selState); lyYtdQ += lm.qty; lyYtdV += lm.net; }
      }
    }
    var fyMap = {};
    for (var fi2 = 0; fi2 < allFyKeys.length; fi2++) {
      var fy = allFyKeys[fi2], fo = ds['FULL_FY::' + fy];
      if (fo) { var s = sumPartyStateFull(fo, pComp, selState); fyMap[fy] = { qty: s.qty, net: s.net }; }
      else { var ms = fyMonths(fy), fq = 0, fn = 0; for (var j = 0; j < ms.length; j++) { var sm = sumPartyStateFull(ds[ms[j]], pComp, selState); fq += sm.qty; fn += sm.net; } fyMap[fy] = { qty: fq, net: fn }; }
    }
    var baSt = getPartyStateBaMetrics(pComp, selState);
    var res = {
      units: curF.units, g5Qty: curF.g5Qty,
      baQty: baSt ? baSt.qty : null, baVal: baSt ? baSt.val : null,
      vCur: curF.net, vLyTill: lyT.net, vLyFull: lyF.net, vCyYtd: cyYtdV, vLyYtd: lyYtdV,
      vLyRem: cut.isClosed ? 0 : Math.max(0, lyF.net - lyT.net),
      qCur: curF.qty, qLyTill: lyT.qty, qLyFull: lyF.qty, qCyYtd: cyYtdQ, qLyYtd: lyYtdQ,
      qLyRem: cut.isClosed ? 0 : Math.max(0, lyF.qty - lyT.qty),
      mrp: curF.mrp, disc: curF.disc, fyMap: fyMap
    };
    multiMetricsCache[ck] = res;
    return res;
  }

  function stampMetricQuiet(td, mk, v) {
    if (!td) return;
    if (mk === 'V_CUR') setTextQuiet(td, fmtI(v.vCur));
    else if (mk === 'V_LY_TILL') setTextQuiet(td, fmtI(v.vLyTill));
    else if (mk === 'V_LY_TILL_GR') setGrowthQuiet(td, v.vCur, v.vLyTill);
    else if (mk === 'V_LY_FULL') setTextQuiet(td, fmtI(v.vLyFull));
    else if (mk === 'V_LY_FULL_GR') setGrowthQuiet(td, v.vCur, v.vLyFull);
    else if (mk === 'V_CY_YTD') setTextQuiet(td, fmtI(v.vCyYtd));
    else if (mk === 'V_LY_YTD') setTextQuiet(td, fmtI(v.vLyYtd));
    else if (mk === 'V_YTD_GR') setGrowthQuiet(td, v.vCyYtd, v.vLyYtd);
    else if (mk === 'V_LY_REM') setTextQuiet(td, fmtI(v.vLyRem));
    else if (mk.indexOf('V_FY_') === 0) { var fv = v.fyMap[mk.slice(5)]; setTextQuiet(td, fmtI(fv ? fv.net : 0)); }
    else if (mk === 'Q_CUR') setTextQuiet(td, fmtQ(v.qCur));
    else if (mk === 'Q_LY_TILL') setTextQuiet(td, fmtQ(v.qLyTill));
    else if (mk === 'Q_LY_TILL_GR') setGrowthQuiet(td, v.qCur, v.qLyTill);
    else if (mk === 'Q_LY_FULL') setTextQuiet(td, fmtQ(v.qLyFull));
    else if (mk === 'Q_LY_FULL_GR') setGrowthQuiet(td, v.qCur, v.qLyFull);
    else if (mk === 'Q_CY_YTD') setTextQuiet(td, fmtQ(v.qCyYtd));
    else if (mk === 'Q_LY_YTD') setTextQuiet(td, fmtQ(v.qLyYtd));
    else if (mk === 'Q_YTD_GR') setGrowthQuiet(td, v.qCyYtd, v.qLyYtd);
    else if (mk === 'Q_LY_REM') setTextQuiet(td, fmtQ(v.qLyRem));
    else if (mk.indexOf('Q_FY_') === 0) { var fq = v.fyMap[mk.slice(5)]; setTextQuiet(td, fmtQ(fq ? fq.qty : 0)); }
    else if (mk === 'MRP') setTextQuiet(td, fmtI(v.mrp));
    else if (mk === 'DIS_PCT') setTextQuiet(td, (v.mrp > 0 ? ((v.disc / v.mrp) * 100).toFixed(2) : '0.00') + '%');
  }

  function restoreRowSnap(tr, unitIdx) {
    if (unitIdx >= 0 && tr.children[unitIdx]) {
      var uBtn = tr.children[unitIdx].querySelector('button');
      if (uBtn) {
        uBtn.classList.remove('k117-u-override', 'k113-u-override');
        uBtn.removeAttribute('data-k117-u');
        uBtn.removeAttribute('data-k113-u');
      }
    }
    var saved = origRowSnap.get(tr);
    if (!saved) return;
    Object.keys(saved).forEach(function(k) {
      var ci = parseInt(k, 10), td = tr.children[ci], rec = saved[k];
      if (!td) return;
      if (rec.grCls !== undefined) {
        var sp = td.querySelector('span');
        if (sp) { sp.className = rec.grCls; setTextQuiet(sp, rec.txt); }
      } else setTextQuiet(td, rec.txt);
    });
    origRowSnap.delete(tr);
  }

  // =========================================================================
  // PART 2: DIRECT STATE + SEARCH FILTERING ON INDIVIDUAL STORE DATA
  // =========================================================================
  function getActiveStateVal() {
    var sel = document.getElementById('kritoStateFilterSelV16113') || document.getElementById('kritoStateFilterSelV16110');
    return sel ? String(sel.value || '').trim() : '';
  }

  function getActiveSearchVal() {
    var inp = document.getElementById('kritoSmoothSearchInpV16109');
    return inp ? String(inp.value || '').trim().toLowerCase() : '';
  }

  function isDataRow(tr) {
    if (!tr || tr.tagName !== 'TR') return false;
    if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') ||
        tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') ||
        tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-sub-unit-drawer-v1633') ||
        tr.classList.contains('krito-gfilt-unit-row-v1637')) return false;
    return true;
  }

  function isRowVisible(tr) {
    if (!tr || tr.tagName !== 'TR') return false;
    if (tr.style.display === 'none') return false;
    if (tr.classList.contains('k117-row-hid') || tr.classList.contains('k117-unit-hid') ||
        tr.classList.contains('k116-row-hid') || tr.classList.contains('k113-row-hid') ||
        tr.classList.contains('k113-unit-hid') || tr.classList.contains('k109-row-hidden') ||
        tr.classList.contains('krito-gfilt-hidden-v1637') || tr.classList.contains('krito-hidden-primary-v1631')) return false;
    return true;
  }

  function applyDirectStateAndSearchOnMainTable117() {
    var tbody = document.getElementById('liveStoreTbody');
    var table = tbody ? tbody.closest('table') : null;
    if (!tbody || !table) return;
    var thRow = table.querySelector('thead tr:first-child');
    if (!thRow) return;

    var selState = getActiveStateVal();
    var qSearch = getActiveSearchVal();
    var pStatesMap = getPartyStatesIndex();

    var ths = Array.from(thRow.children);
    var partyIdx = -1, mgrIdx = -1, unitIdx = -1, baQIdx = -1, baVIdx = -1;
    var metricCols = [], allFyKeys = [];
    for (var i = 0; i < ths.length; i++) {
      var mk = ths[i].getAttribute('data-k97-key') || ths[i].getAttribute('data-k96-key') || '';
      var u = getCleanTh(ths[i]).toUpperCase();
      if (partyIdx < 0 && u.indexOf('PARTY / STORE') !== -1) partyIdx = i;
      if (mgrIdx < 0 && (u === 'MANAGER' || (u.indexOf('MANAGER') !== -1 && u.indexOf('PARTY') === -1))) mgrIdx = i;
      if (unitIdx < 0 && u.indexOf('UNIT / LOCATION') !== -1) unitIdx = i;
      if (u === 'BA QTY') baQIdx = i;
      if (u === 'BA VALUE' || u === 'BA VAL' || u === 'BA SALE VAL') baVIdx = i;
      if (mk) {
        metricCols.push({ ci: i, mk: mk });
        if (mk.indexOf('V_FY_') === 0) allFyKeys.push(mk.slice(5));
      }
    }

    var rows = Array.from(tbody.children), lastVis = true;
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub')) continue;

      if (!isDataRow(tr)) {
        tr.classList.toggle('k117-row-hid', !lastVis);
        tr.classList.remove('k109-row-hidden', 'k113-row-hid', 'k116-row-hid');
        continue;
      }

      if (tr.style.display === 'none' && !tr.classList.contains('krito-hidden-primary-v1631')) tr.style.display = '';
      tr.classList.remove('k109-row-hidden', 'k110-st-hidden', 'k113-row-hid', 'k116-row-hid');
      if (tr.getAttribute('data-k117-h') === '1' || tr.getAttribute('data-k116-h') === '1' || tr.getAttribute('data-k113-h') === '1') {
        tr.classList.remove('krito-gfilt-hidden-v1637');
        tr.removeAttribute('data-k117-h');
        tr.removeAttribute('data-k116-h');
        tr.removeAttribute('data-k113-h');
      }

      var pTxt = (partyIdx >= 0 && tr.children[partyIdx])
        ? String((tr.children[partyIdx].querySelector('b') || tr.children[partyIdx]).textContent || '').replace(/LY ONLY/i, '').trim()
        : '';
      var mTxt = (mgrIdx >= 0 && tr.children[mgrIdx]) ? String(tr.children[mgrIdx].textContent || '').trim() : '';
      var pInfo = pStatesMap[comp(pTxt)];

      var show = true;
      if (selState) {
        show = (pInfo && pInfo.states instanceof Set) ? pInfo.states.has(selState) : (getUnitState('', pTxt, mTxt, '') === selState);
      }
      if (show && qSearch) {
        show = ((pTxt + ' ' + mTxt).toLowerCase().indexOf(qSearch) !== -1);
      }

      if (!selState || !show || !(pInfo && pInfo.isMultiState)) {
        restoreRowSnap(tr, unitIdx);
      } else {
        if (!origRowSnap.has(tr)) {
          var snap = {};
          for (var mc = 0; mc < metricCols.length; mc++) {
            var idxC = metricCols[mc].ci, td0 = tr.children[idxC];
            if (!td0) continue;
            var sp0 = metricCols[mc].mk.indexOf('_GR') !== -1 ? td0.querySelector('span') : null;
            snap[idxC] = sp0 ? { txt: sp0.textContent, grCls: sp0.className } : { txt: td0.textContent.trim() };
          }
          if (baQIdx >= 0 && tr.children[baQIdx]) snap[baQIdx] = { txt: tr.children[baQIdx].textContent.trim() };
          if (baVIdx >= 0 && tr.children[baVIdx]) snap[baVIdx] = { txt: tr.children[baVIdx].textContent.trim() };
          origRowSnap.set(tr, snap);
        }
        var uMet = getMultiStateMetrics(pTxt, selState, allFyKeys);
        if (uMet) {
          if (unitIdx >= 0 && tr.children[unitIdx] && uMet.units > 0) {
            var uBtn = tr.children[unitIdx].querySelector('button');
            if (uBtn) {
              uBtn.setAttribute('data-k117-u', '+ ' + uMet.units);
              uBtn.classList.add('k117-u-override');
            }
          }
          if (uMet.baQty !== null && baQIdx >= 0 && tr.children[baQIdx]) setTextQuiet(tr.children[baQIdx], fmtQ(uMet.baQty));
          if (uMet.baVal !== null && baVIdx >= 0 && tr.children[baVIdx]) setTextQuiet(tr.children[baVIdx], fmtI(uMet.baVal));
          for (var mci = 0; mci < metricCols.length; mci++) {
            stampMetricQuiet(tr.children[metricCols[mci].ci], metricCols[mci].mk, uMet);
          }
        }
      }

      lastVis = show;
      tr.classList.toggle('k117-row-hid', !show);
      if (!show) {
        tr.classList.add('krito-gfilt-hidden-v1637');
        tr.setAttribute('data-k117-h', '1');
      }
    }
  }

  // =========================================================================
  // PART 3: v16.60-INVISIBLE IMMUNE EXCEL SUBTOTAL ROW + ROCK-SOLID FREEZE
  // =========================================================================
  function buildV60ImmuneSubtotalTable117(table, opts) {
    if (!table) return;
    var thead = table.querySelector('thead');
    var tbody = table.querySelector('tbody');
    if (!thead || !tbody) return;
    var thRow = thead.querySelector('tr:first-child');
    if (!thRow || thRow.children.length < 3) return;

    table.classList.add('k117-excel-tbl', 'krito-sub-unit-tbl-v1633');
    var old116 = thead.querySelector('tr.k116-excel-sub-row');
    if (old116) old116.remove();

    var ths = Array.from(thRow.children);
    var colCount = ths.length;

    var frzIdx = -1;
    for (var fi = 0; fi < colCount; fi++) {
      if (ths[fi].querySelector('.k105-frz-btn.is-frozen, .krito-freeze-th-btn-v1624.is-frozen')) { frzIdx = fi; break; }
    }
    if (frzIdx < 0) {
      for (var fi2 = 0; fi2 < colCount; fi2++) {
        if (ths[fi2].classList.contains('k105-frz-col') || ths[fi2].classList.contains('k117-frz-col')) frzIdx = fi2;
      }
    }

    var labelIdx = -1, unitIdx = -1, baQIdx = -1, baVIdx = -1, mrpIdx = -1, typeIdx = -1;
    var colMeta = ths.map(function(th, ci) {
      var mk = th.getAttribute('data-k97-key') || th.getAttribute('data-k96-key') || '';
      var u = getCleanTh(th).toUpperCase();
      if (labelIdx < 0 && (u.indexOf('PARTY / STORE') !== -1 || u.indexOf('CUSTOMER NAME') !== -1 || u === 'MANAGER' || u === 'DATE' || u === 'MONTH')) labelIdx = ci;
      if (u.indexOf('UNIT / LOCATION') !== -1) unitIdx = ci;
      if (u === 'BA QTY') baQIdx = ci;
      if (u === 'BA VALUE' || u === 'BA VAL' || u === 'BA SALE VAL') baVIdx = ci;
      if (u === 'TYPE') typeIdx = ci;
      if (mk === 'MRP' || u === 'MRP') mrpIdx = ci;

      var kind = 'OTHER';
      if (mk) {
        if (mk.indexOf('_GR') !== -1) kind = 'GR';
        else if (mk === 'DIS_PCT') kind = 'DIS';
        else if (mk.indexOf('V_') === 0 || mk === 'MRP') kind = 'INR';
        else if (mk.indexOf('Q_') === 0) kind = 'QTY';
      } else if (ci === baVIdx) kind = 'BA_INR';
      else if (ci === baQIdx) kind = 'BA_QTY';
      else if (ci === unitIdx) kind = 'UNIT';
      else if (ci === typeIdx) kind = 'TYPE';
      else if (u === 'STORES') kind = 'QTY';
      else if (u === 'QTY' || u === 'LY QTY' || u.indexOf('LY QTY (') === 0) kind = 'QTY';
      else if (u.indexOf('NET VALUE') !== -1 || u.indexOf('VALUE') !== -1 || u === 'MRP' || u.indexOf('LY TERTIARY') === 0 || u.indexOf('LY STOCK') === 0) kind = 'INR';
      else if (u.indexOf('QTY GROWTH') !== -1) kind = 'MGR_QTY_GR';
      else if (u.indexOf('VAL GROWTH') !== -1) kind = 'MGR_VAL_GR';
      else if (u === 'DIS %' || u === 'DISCOUNT %') kind = 'DIS';
      else if (th.textContent.indexOf('📌') !== -1 || u.indexOf('MASTER_') === 0) kind = 'PINNED_QTY';
      return { ci: ci, mk: mk, kind: kind, u: u };
    });

    var sums = new Array(colCount).fill(0);
    var cyCnt = 0, lyCnt = 0, firstTypeHtml = '';
    var rows = Array.from(tbody.children);

    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!isDataRow(tr) || !isRowVisible(tr)) continue;
      if (tr.classList.contains('krito-lyonly-row-v1660')) lyCnt++; else cyCnt++;
      if (!firstTypeHtml && typeIdx >= 0 && tr.children[typeIdx]) firstTypeHtml = tr.children[typeIdx].innerHTML;

      for (var c = 0; c < colCount && c < tr.children.length; c++) {
        var md = colMeta[c], td = tr.children[c];
        if (!td) continue;
        if (md.kind === 'INR' || md.kind === 'QTY') sums[c] += parseNum(td.textContent);
        else if (md.kind === 'BA_INR' || md.kind === 'BA_QTY') sums[c] += Math.max(0, parseNum(td.textContent));
        else if (md.kind === 'UNIT') {
          var uBtn = td.querySelector('button[data-k117-u], button[data-k113-u]');
          var uStr = uBtn ? (uBtn.getAttribute('data-k117-u') || uBtn.getAttribute('data-k113-u')) : td.textContent;
          var um = String(uStr || '').match(/\d+/);
          if (um) sums[c] += parseInt(um[0], 10) || 0;
        } else if (md.kind === 'PINNED_QTY') {
          var pm = String(td.textContent || '').replace(/,/g, '').match(/(\d+)\s*Qty/i);
          if (pm) sums[c] += parseInt(pm[1], 10) || 0;
        }
      }
    }

    var byKey = {}, mgrCyQ = 0, mgrLyQ = 0, mgrCyV = 0, mgrLyV = 0;
    for (var i = 0; i < colCount; i++) {
      if (colMeta[i].mk) byKey[colMeta[i].mk] = sums[i];
      if (colMeta[i].u === 'QTY') mgrCyQ = sums[i];
      else if (colMeta[i].u === 'LY QTY' || colMeta[i].u.indexOf('LY QTY (') === 0) mgrLyQ = sums[i];
      else if (colMeta[i].u.indexOf('TERTIARY NET VALUE') === 0 || colMeta[i].u === 'STOCK VALUE') mgrCyV = sums[i];
      else if (colMeta[i].u.indexOf('LY TERTIARY') === 0 || colMeta[i].u.indexOf('LY STOCK') === 0) mgrLyV = sums[i];
    }

    var subTr = thead.querySelector('tr.k117-excel-sub-row');
    if (!subTr) {
      subTr = document.createElement('tr');
      subTr.className = 'k117-excel-sub-row';
      thead.appendChild(subTr);
    } else if (subTr.previousElementSibling !== thRow) {
      thRow.insertAdjacentElement('afterend', subTr);
    }

    while (subTr.children.length > colCount) subTr.lastElementChild.remove();
    while (subTr.children.length < colCount) subTr.appendChild(document.createElement('td'));

    var suffix = (opts && opts.suffix) ? opts.suffix : '';
    var countTail = (opts && opts.isUnitModal)
      ? ('(' + cyCnt + ' Active Stores' + suffix + ')')
      : ((opts && opts.isManagerTbl)
        ? ('(' + cyCnt + ')')
        : ('(' + cyCnt + (lyCnt > 0 ? (' + ' + lyCnt + ' LY') : '') + ')' + suffix));

    for (var ci = 0; ci < colCount; ci++) {
      var td2 = subTr.children[ci], md2 = colMeta[ci];
      var isHid = ths[ci].classList.contains('krito-col-hidden-v1626') || ths[ci].style.display === 'none';
      td2.classList.toggle('krito-col-hidden-v1626', isHid);

      var html = '<span style="color:#94a3b8;">-</span>';
      var align = 'center';

      if (ci === 0 && labelIdx !== 0) {
        html = '<span class="k117-sig-ico"></span>'; align = 'center';
      } else if (ci === labelIdx) {
        html = '<span class="k117-tot-lbl"><b>' + esc(countTail) + '</b></span>'; align = 'left';
      } else if (md2.kind === 'TYPE') {
        html = firstTypeHtml || '<span class="krito-type-pill-v1631 krito-tp-TERTIARY">TERTIARY</span>'; align = 'center';
      } else if (md2.kind === 'BA_INR') {
        html = '<b style="color:#047857;">' + fmtI(sums[ci]) + '</b>'; align = 'right';
      } else if (md2.kind === 'BA_QTY') {
        html = '<b style="color:#065f46;">' + fmtQ(sums[ci]) + '</b>'; align = 'right';
      } else if (md2.kind === 'UNIT') {
        html = '<b style="color:#1d4ed8;">' + fmtQ(sums[ci]) + '</b>'; align = 'center';
      } else if (md2.kind === 'PINNED_QTY') {
        html = '<b style="color:#4c1d95;">' + fmtQ(sums[ci]) + ' Qty</b>'; align = 'center';
      } else if (md2.kind === 'INR') {
        html = (md2.mk === 'V_CUR') ? ('<b style="color:#0284c7;">' + fmtI(sums[ci]) + '</b>') : ('<b>' + fmtI(sums[ci]) + '</b>');
        align = 'right';
      } else if (md2.kind === 'QTY') {
        html = '<b>' + fmtQ(sums[ci]) + '</b>'; align = 'right';
      } else if (md2.kind === 'GR') {
        var cyV = 0, lyV = 0;
        if (md2.mk === 'V_LY_TILL_GR') { cyV = byKey.V_CUR || 0; lyV = byKey.V_LY_TILL || 0; }
        else if (md2.mk === 'V_LY_FULL_GR') { cyV = byKey.V_CUR || 0; lyV = byKey.V_LY_FULL || 0; }
        else if (md2.mk === 'V_YTD_GR') { cyV = byKey.V_CY_YTD || 0; lyV = byKey.V_LY_YTD || 0; }
        else if (md2.mk === 'Q_LY_TILL_GR') { cyV = byKey.Q_CUR || 0; lyV = byKey.Q_LY_TILL || 0; }
        else if (md2.mk === 'Q_LY_FULL_GR') { cyV = byKey.Q_CUR || 0; lyV = byKey.Q_LY_FULL || 0; }
        else if (md2.mk === 'Q_YTD_GR') { cyV = byKey.Q_CY_YTD || 0; lyV = byKey.Q_LY_YTD || 0; }
        html = growthBadgeHtml(cyV, lyV); align = 'right';
      } else if (md2.kind === 'MGR_QTY_GR') {
        html = growthBadgeHtml(mgrCyQ, mgrLyQ); align = 'right';
      } else if (md2.kind === 'MGR_VAL_GR') {
        html = growthBadgeHtml(mgrCyV, mgrLyV); align = 'right';
      } else if (md2.kind === 'DIS') {
        var mSum = byKey.MRP !== undefined ? byKey.MRP : (mrpIdx >= 0 ? sums[mrpIdx] : 0);
        var vSum = byKey.V_CUR !== undefined ? byKey.V_CUR : mgrCyV;
        var dp = (mSum > 0 && vSum <= mSum) ? (((mSum - vSum) / mSum) * 100).toFixed(2) + '%' : '0.00%';
        html = '<b style="color:#dc2626;">' + dp + '</b>'; align = 'right';
      }

      if (td2.innerHTML !== html) td2.innerHTML = html;
      td2.style.textAlign = align;
    }

    var lefts = new Array(colCount).fill(-1), lastVisFrz = -1;
    if (frzIdx >= 0) {
      var cumL = 0;
      for (var fc = 0; fc <= frzIdx; fc++) {
        var thF = ths[fc];
        if (thF.classList.contains('krito-col-hidden-v1626') || thF.style.display === 'none') continue;
        lefts[fc] = cumL; lastVisFrz = fc;
        cumL += thF.getBoundingClientRect().width || thF.offsetWidth || 0;
      }
    }

    for (var hc = 0; hc < colCount; hc++) {
      var thH = ths[hc];
      thH.style.setProperty('top', '0px', 'important');
      if (lefts[hc] >= 0) {
        thH.classList.add('k117-frz-col');
        thH.classList.toggle('k117-frz-edge', hc === lastVisFrz);
        thH.style.setProperty('left', lefts[hc].toFixed(2) + 'px', 'important');
        thH.style.setProperty('z-index', '98', 'important');
      } else {
        thH.classList.remove('k117-frz-col', 'k117-frz-edge');
        thH.style.removeProperty('left');
        thH.style.setProperty('z-index', '72', 'important');
      }
    }

    var headerH = Math.round(thRow.getBoundingClientRect().height || thRow.offsetHeight || 35);
    for (var sc = 0; sc < colCount; sc++) {
      var sTd = subTr.children[sc];
      sTd.style.setProperty('top', headerH + 'px', 'important');
      if (lefts[sc] >= 0) {
        sTd.classList.add('k117-frz-col');
        sTd.classList.toggle('k117-frz-edge', sc === lastVisFrz);
        sTd.style.setProperty('left', lefts[sc].toFixed(2) + 'px', 'important');
        sTd.style.setProperty('z-index', '95', 'important');
      } else {
        sTd.classList.remove('k117-frz-col', 'k117-frz-edge');
        sTd.style.removeProperty('left');
        sTd.style.setProperty('z-index', '68', 'important');
      }
    }

    for (var br = 0; br < rows.length; br++) {
      var bTr = rows[br];
      if (!isDataRow(bTr)) continue;
      for (var bc = 0; bc < colCount && bc < bTr.children.length; bc++) {
        var bTd = bTr.children[bc];
        if (lefts[bc] >= 0) {
          bTd.classList.add('k117-frz-col');
          bTd.classList.toggle('k117-frz-edge', bc === lastVisFrz);
          bTd.style.setProperty('left', lefts[bc].toFixed(2) + 'px', 'important');
        } else if (bTd.classList.contains('k117-frz-col')) {
          bTd.classList.remove('k117-frz-col', 'k117-frz-edge');
          bTd.style.removeProperty('left');
        }
      }
    }
  }

  function getSuffix117() {
    var st = getActiveStateVal(), q = getActiveSearchVal();
    var sh = st ? (SHORT_STATE_LABEL[st] || st) : '';
    if (sh && q) return ' · ' + sh + ' · Filtered';
    if (sh) return ' · ' + sh;
    if (q) return ' · Filtered';
    return '';
  }

  function runAll117() {
    if (document.getElementById('viewerPinInp')) return;
    try { applyDirectStateAndSearchOnMainTable117(); } catch (e) {}

    var suf = getSuffix117();
    var sTb = document.getElementById('liveStoreTbody');
    if (sTb && sTb.closest('table')) {
      try { buildV60ImmuneSubtotalTable117(sTb.closest('table'), { suffix: suf, isUnitModal: false, isManagerTbl: false }); } catch (e) {}
    }

    var dTbl = document.getElementById('kritoDateReportTableV1626');
    if (dTbl && dTbl.offsetParent !== null) {
      try { buildV60ImmuneSubtotalTable117(dTbl, { suffix: suf, isUnitModal: false, isManagerTbl: false }); } catch (e) {}
    }

    var mgrBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (mgrBar) {
      var card = mgrBar.parentElement;
      while (card && card.parentElement && !card.querySelector('table')) card = card.parentElement;
      var mTbl = card ? card.querySelector('table') : null;
      if (mTbl) try { buildV60ImmuneSubtotalTable117(mTbl, { suffix: '', isUnitModal: false, isManagerTbl: true }); } catch (e) {}
    }

    ['subStoreModalRoot', 'kritoUnitFsModalRootV1634'].forEach(function(id) {
      var r = document.getElementById(id);
      var t = (r && r.firstElementChild) ? r.querySelector('.fs-modal-card table') : null;
      if (t) try { buildV60ImmuneSubtotalTable117(t, { suffix: suf, isUnitModal: true, isManagerTbl: false }); } catch (e) {}
    });
  }

  var tmr117 = 0;
  function schedule117(delay) {
    if (tmr117) clearTimeout(tmr117);
    tmr117 = setTimeout(function() { tmr117 = 0; runAll117(); }, delay || 25);
  }

  document.addEventListener('input', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoSmoothSearchInpV16109' || el.id === 'kritoGfPartyInpV1637' || el.id === 'kritoGfHdrValInpV1637') {
      setTimeout(runAll117, 15);
      setTimeout(runAll117, 160);
    }
  }, true);

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoStateFilterSelV16113' || el.id === 'kritoStateFilterSelV16110' ||
        el.id === 'kritoGfClusterSelV1637' || el.id === 'kritoGfUnitSelV1637' || el.id === 'kritoGfHdrSelV1637') {
      setTimeout(runAll117, 15);
      setTimeout(runAll117, 160);
    }
  }, true);

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('#kritoSmoothSearchClrV16109') || t.closest('#kritoGfClearBtnV1637') ||
        t.closest('.k105-frz-btn') || t.closest('[data-k105-unfrz]') ||
        t.closest('#kritoMoreOptsMenuV16109') || t.closest('.party-plus-btn') ||
        t.closest('#kritoMultiUnitBtnV1634') || t.closest('[data-k113-mall]') ||
        t.closest('#kritoFsProxyBtnV16109')) {
      setTimeout(runAll117, 20);
      setTimeout(runAll117, 260);
    }
  }, true);

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637', 'syncExcelFreezeAllTablesV1640', 'renderPartySubStoresModal'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16117) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        runAll117();
        schedule117(140);
        setTimeout(runAll117, 560);
        setTimeout(runAll117, 1200);
        return res;
      };
      window[fn]._v16117 = true;
    }
  });

  if (window._kritoV1697AHelpers && typeof window._kritoV1697AHelpers.runAll === 'function' && !window._kritoV1697AHelpers.runAll._v16117) {
    var orig97 = window._kritoV1697AHelpers.runAll;
    window._kritoV1697AHelpers.runAll = function() {
      var res = orig97.apply(this, arguments);
      runAll117();
      schedule117(140);
      return res;
    };
    window._kritoV1697AHelpers.runAll._v16117 = true;
  }

  window.addEventListener('resize', function() { schedule117(40); });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    setTimeout(runAll117, 180);
    setTimeout(runAll117, 900);
  }

})();

/* ===== BLOCK S082_fixDuplicateSnowflakeFreezeColV16118 ===== */
(function fixDuplicateSnowflakeFreezeColV16118() {
  if (window._kritoV16118FreezeColCleanInstalled) return;
  window._kritoV16118FreezeColCleanInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  function isRealMetricKey118(k) {
    if (!k) return false;
    return k.indexOf('V_') === 0 || k.indexOf('Q_') === 0 || k === 'MRP' || k === 'DIS_PCT';
  }

  function cleanNonMetricKeysAndSerialCol118() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var thRow = table.querySelector('thead tr:first-child');
    if (!thRow) return;

    var ths = thRow.children;
    for (var i = 0; i < ths.length; i++) {
      var k96 = ths[i].getAttribute('data-k96-key') || '';
      if (k96 && !isRealMetricKey118(k96)) {
        ths[i].removeAttribute('data-k96-key');
      }
    }

    var rows = tbody.children;
    var shrunkAny = false;
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') ||
          tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row')) continue;

      var td0 = tr.children[0];
      if (!td0) continue;

      var sp0 = td0.querySelector('span');
      if (sp0 && /\u2744/.test(sp0.textContent || '')) {
        sp0.textContent = (sp0.textContent || '').replace(/[\u2744\uFE0F]/g, '').trim();
        shrunkAny = true;
      }

      var btns = td0.querySelectorAll('.krito-freeze-row-btn-v1624');
      for (var b = 1; b < btns.length; b++) {
        btns[b].remove();
        shrunkAny = true;
      }
      if (btns.length === 1 && btns[0].textContent !== '❄️') {
        btns[0].textContent = '❄️';
        shrunkAny = true;
      }
    }

    if (shrunkAny) {
      requestAnimationFrame(function() {
        try { window.dispatchEvent(new Event('resize')); } catch (e) {}
      });
    }
  }

  document.addEventListener('change', function(ev) {
    if (ev.target && (ev.target.id === 'kritoStateFilterSelV16113' || ev.target.id === 'kritoStateFilterSelV16110')) {
      setTimeout(cleanNonMetricKeysAndSerialCol118, 25);
      setTimeout(cleanNonMetricKeysAndSerialCol118, 200);
    }
  }, true);

  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'kritoSmoothSearchInpV16109') {
      setTimeout(cleanNonMetricKeysAndSerialCol118, 25);
    }
  }, true);

  document.addEventListener('click', function(ev) {
    if (ev.target && ev.target.closest && (ev.target.closest('#kritoSmoothSearchClrV16109') || ev.target.closest('.k105-frz-btn') || ev.target.closest('.krito-freeze-row-btn-v1624'))) {
      setTimeout(cleanNonMetricKeysAndSerialCol118, 30);
      setTimeout(cleanNonMetricKeysAndSerialCol118, 220);
    }
  }, true);

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v16118) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        cleanNonMetricKeysAndSerialCol118();
        setTimeout(cleanNonMetricKeysAndSerialCol118, 220);
        setTimeout(cleanNonMetricKeysAndSerialCol118, 950);
        return res;
      };
      window[fn]._v16118 = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    setTimeout(cleanNonMetricKeysAndSerialCol118, 150);
    setTimeout(cleanNonMetricKeysAndSerialCol118, 950);
  }
})();

/* ===== BLOCK S083_lockStateFilteredLyFullCellsV16119 ===== */
(function lockStateFilteredLyFullCellsV16119() {
  if (window._kritoV16119StateLyLockInstalled) return;
  window._kritoV16119StateLyLockInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  function isStateFilterActive119() {
    var sel = document.getElementById('kritoStateFilterSelV16113') || document.getElementById('kritoStateFilterSelV16110');
    return !!(sel && String(sel.value || '').trim());
  }

  function isProtectedStoreMetricTd119(el) {
    if (!el || el.tagName !== 'TD' || !el.childNodes || el.childNodes.length === 0) return false;
    if (!el.classList || (!el.classList.contains('k97-metric-td') && !el.classList.contains('k96-td-val') && !el.classList.contains('k96-td-qty') && !el.classList.contains('k96-td-gr'))) return false;
    var tb = el.parentElement && el.parentElement.parentElement;
    return !!(tb && tb.id === 'liveStoreTbody');
  }

  var origHtmlDesc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
  if (origHtmlDesc && origHtmlDesc.set && !Element.prototype._k119HtmlPatched) {
    Object.defineProperty(Element.prototype, 'innerHTML', {
      configurable: true,
      get: origHtmlDesc.get,
      set: function(val) {
        try {
          if (isStateFilterActive119() && isProtectedStoreMetricTd119(this)) return;
        } catch (e) {}
        return origHtmlDesc.set.call(this, val);
      }
    });
    Element.prototype._k119HtmlPatched = true;
  }

  var origTextDesc = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
  if (origTextDesc && origTextDesc.set && !Node.prototype._k119TextPatched) {
    Object.defineProperty(Node.prototype, 'textContent', {
      configurable: true,
      get: origTextDesc.get,
      set: function(val) {
        try {
          if (isStateFilterActive119() && isProtectedStoreMetricTd119(this)) return;
        } catch (e) {}
        return origTextDesc.set.call(this, val);
      }
    });
    Node.prototype._k119TextPatched = true;
  }
})();
