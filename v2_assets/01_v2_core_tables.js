
/* ===== BLOCK S004_BASE_OR_INLINE ===== */
var TYPE_META = {
  TERTIARY:     { label: '🔥 Tertiary Data', valTitle: 'Tertiary Net Value' },
  STOCK:        { label: '📦 Stock Data',    valTitle: 'Stock Value' },
  SELL_IN:      { label: '📥 Sell In',       valTitle: 'Sell-In Value' },
  SELL_OUT:     { label: '📤 Sell Out',      valTitle: 'Sell-Out Value' },
  BRAND_ORDER:  { label: '📝 Brand Order',   valTitle: 'Order Value' },
  PAYMENT_COLL: { label: '💳 Payment Coll',  valTitle: 'Collection Value' },
  TARGET_SHEET: { label: '🎯 Target Sheet',  valTitle: 'Target Value' }
};

var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
var FY_MON_ORDER = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];

var LIVE_PAYLOAD = null;
var ACTIVE_LINK = null;
var ACTIVE_DATA_TYPE = '';
var ACTIVE_BRAND = '';
var ACTIVE_YEAR2 = 'ALL';
var ACTIVE_MONTH = '';
var COMPARE_LY_ENABLED = true;

// View Mode: 'TABLE' or 'GRAPHS' (Point 5)
var VIEW_MODE = 'TABLE';
var GRAPH_METRIC = 'NET'; // 'NET' or 'QTY'
var ACTIVE_CHARTS = [];

// Multi-Header State (Point 2: Show ALL selected headers simultaneously!)
var ACTIVE_HEADERS_LIST = [];
var HEADER_DEFAULT_INIT = false;
var UNCHECKED_ATTR_VALS = {}; // headerName -> Set of unchecked sub-values
var ATTR_VAL_SEARCH_MAP = {}; // headerName -> search string

// Expand states
var EXPANDED_MGR_KEYS = new Set();
var EXPANDED_STORE_KEYS = new Set();

// Point 4: Full-Screen Multi-Store Popup State
var SUBSTORE_MODAL_PARTY = '';
var SUBSTORE_MODAL_SEARCH = '';
var EXPANDED_SUBSTORE_KEYS = new Set();

var PIN_UNLOCKED = false;
var SEARCH_Q = '';
var SEARCH_TIMER = null;

var TIMER_SECONDS = 30;
var TIMER_INTERVAL = null;
var IS_FETCHING_NOW = false;

function fmtINR(n) { return '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN'); }
function fmtNum(n) { return Math.round(Number(n) || 0).toLocaleString('en-IN'); }
function fmtShortINR(n) {
  var v = Number(n) || 0, a = Math.abs(v), sign = v < 0 ? '-' : '';
  if (a >= 10000000) return sign + '₹' + (a / 10000000).toFixed(2) + ' Cr';
  if (a >= 100000) return sign + '₹' + (a / 100000).toFixed(2) + ' L';
  if (a >= 1000) return sign + '₹' + (a / 1000).toFixed(1) + ' K';
  return sign + '₹' + Math.round(a);
}
function escHtml(s) { return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function escJs(s) { return String(s || '').replace(/\\/g,'\\\\').replace(/'/g,"\\'"); }

function getQueryId() {
  return new URLSearchParams(window.location.search).get('id') || '';
}

function getLastYearPeriodKey(periodKey) {
  if (!periodKey) return '';
  if (periodKey.startsWith('FULL_FY::')) {
    var fm = periodKey.slice(9).match(/^(\d{4})-(\d{2})$/);
    if (fm) {
      var prevStart = parseInt(fm[1], 10) - 1;
      return 'FULL_FY::' + prevStart + '-' + String((prevStart + 1) % 100).padStart(2, '0');
    }
    return '';
  }
  var mm = periodKey.match(/^([A-Z]{3})-(\d{4})$/);
  return mm ? (mm[1] + '-' + (parseInt(mm[2], 10) - 1)) : '';
}

function getPeriodDisplayLabel(periodKey) {
  if (!periodKey) return '-';
  if (periodKey.startsWith('FULL_FY::')) return '📅 FULL FY (' + periodKey.slice(9) + ')';
  return '🗓️ ' + periodKey;
}

function calcGrowthBadgeHtml(cyVal, lyVal) {
  var cy = Number(cyVal) || 0, ly = Number(lyVal) || 0;
  if (ly <= 0 && cy > 0) return '<span class="gr-new">★ NEW</span>';
  if (ly <= 0 && cy <= 0) return '<span class="gr-flat">0.0%</span>';
  var pct = ((cy - ly) / ly) * 100;
  return '<span class="' + (pct >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (pct >= 0 ? '▲ +' : '▼ ') + pct.toFixed(1) + '%</span>';
}

function calcGrowthPlainText(cyVal, lyVal) {
  var cy = Number(cyVal) || 0, ly = Number(lyVal) || 0;
  if (ly <= 0 && cy > 0) return 'NEW';
  if (ly <= 0 && cy <= 0) return '0.0%';
  var pct = ((cy - ly) / ly) * 100;
  return (pct >= 0 ? '+' : '') + pct.toFixed(1) + '%';
}

function sortMonthKeysDesc(keysArr) {
  return keysArr.slice().sort(function(a, b) {
    var aIsFy = a.startsWith('FULL_FY::'), bIsFy = b.startsWith('FULL_FY::');
    if (aIsFy && !bIsFy) return 1;
    if (!aIsFy && bIsFy) return -1;
    if (aIsFy && bIsFy) return b.localeCompare(a);
    var ma = a.match(/^([A-Z]{3})-(\d{4})$/), mb = b.match(/^([A-Z]{3})-(\d{4})$/);
    if (ma && mb) {
      return (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) - (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0));
    }
    return b.localeCompare(a);
  });
}

function sortMonthKeysAsc(keysArr) {
  return keysArr.slice().sort(function(a, b) {
    var ma = a.match(/^([A-Z]{3})-(\d{4})$/), mb = b.match(/^([A-Z]{3})-(\d{4})$/);
    if (ma && mb) {
      return (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) - (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0));
    }
    return a.localeCompare(b);
  });
}

function start30SecCountdownLoop() {
  if (TIMER_INTERVAL) clearInterval(TIMER_INTERVAL);
  TIMER_INTERVAL = setInterval(function() {
    if (IS_FETCHING_NOW) return;
    TIMER_SECONDS--;
    var el = document.getElementById('liveTimerText');
    if (TIMER_SECONDS <= 0) {
      TIMER_SECONDS = 30;
      if (el) el.textContent = '🔄 Syncing...';
      fetchLiveReportData(true);
    } else if (el) {
      el.textContent = TIMER_SECONDS + 's';
    }
  }, 1000);
}

function manualRefreshClick() {
  TIMER_SECONDS = 30;
  var el = document.getElementById('liveTimerText');
  if (el) el.textContent = '🔄 Syncing...';
  fetchLiveReportData(false);
}

async function fetchLiveReportData(isAutoTick) {
  if (IS_FETCHING_NOW) return;
  IS_FETCHING_NOW = true;
  try {
    var res = await fetch('./live_data.json?_t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) throw new Error('Live data file not found yet.');
    var freshPayload = await res.json();
    var prevIso = LIVE_PAYLOAD ? LIVE_PAYLOAD.generatedAtIso : '';
    var changed = !LIVE_PAYLOAD || (freshPayload.generatedAtIso !== prevIso);
    LIVE_PAYLOAD = freshPayload;

    if (!isAutoTick || changed) {
      var winY = window.scrollY || 0;
      var tblEl = document.getElementById('liveStoreScrollWrap');
      var tblY = tblEl ? tblEl.scrollTop : 0;
      renderApp();
      window.scrollTo(0, winY);
      var newTblEl = document.getElementById('liveStoreScrollWrap');
      if (newTblEl) newTblEl.scrollTop = tblY;
    }
  } catch (err) {
    if (!LIVE_PAYLOAD) {
      document.getElementById('app').innerHTML = '<div class="lock-screen"><h3>⚠️ Unable to Load Live Data</h3><p style="color:#64748b;font-size:13px;">' + escHtml(err.message) + '</p><button onclick="manualRefreshClick()" style="background:#2563eb;color:#fff;border:none;padding:9px 18px;border-radius:8px;font-weight:700;cursor:pointer;">🔄 Retry</button></div>';
    }
  } finally {
    IS_FETCHING_NOW = false;
    TIMER_SECONDS = 30;
    var el = document.getElementById('liveTimerText');
    if (el) el.textContent = '30s';
  }
}

function verifyPin() {
  var inp = document.getElementById('viewerPinInp')?.value.trim();
  if (inp === String(ACTIVE_LINK.pin)) {
    PIN_UNLOCKED = true;
    renderApp();
  } else {
    alert('❌ Wrong Access PIN!');
  }
}

function getActiveDatasetBucket() {
  if (!LIVE_PAYLOAD) return {};
  if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[ACTIVE_DATA_TYPE]) return LIVE_PAYLOAD.datasets[ACTIVE_DATA_TYPE];
  if (ACTIVE_DATA_TYPE === 'TERTIARY' && LIVE_PAYLOAD.brands) return LIVE_PAYLOAD.brands;
  return {};
}

function findGroup5HeaderName(mData) {
  var attrs = (mData && mData.attributes) ? Object.keys(mData.attributes) : [];
  return attrs.find(function(k) { return k.toUpperCase() === 'MASTER_GROUP NAME5'; }) ||
         attrs.find(function(k) { var u = k.toUpperCase(); return u.includes('GROUP NAME5') || u === 'GROUP5' || u === 'MASTER_GROUP5'; }) || '';
}

function getAdminPermittedSubValues(mData, headerName) {
  var aObj = (mData && mData.attributes && mData.attributes[headerName]) ? mData.attributes[headerName] : null;
  if (!aObj || !Array.isArray(aObj.values)) return [];
  var adminAllowedMap = ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues;
  if (adminAllowedMap && Array.isArray(adminAllowedMap[headerName])) {
    var allowSet = new Set(adminAllowedMap[headerName]);
    return aObj.values.filter(function(v) { return allowSet.has(v); });
  }
  return aObj.values;
}

function getSelectedSubValuesForHeader(mData, headerName) {
  var permitted = getAdminPermittedSubValues(mData, headerName);
  var unchk = UNCHECKED_ATTR_VALS[headerName] || new Set();
  return permitted.filter(function(v) { return !unchk.has(v); });
}

// Compute exact { qty, net, mrp, disc, discPct, hasFullMetrics } for any Header's currently ticked sub-values
function computeSelectedHeaderMetrics(periodData, headerName, selectedValsList) {
  if (!periodData || !headerName || !periodData.attributes || !periodData.attributes[headerName]) {
    return null;
  }
  var aObj = periodData.attributes[headerName];
  var valsToUse = selectedValsList || getSelectedSubValuesForHeader(periodData, headerName);
  var hasMetrics = !!(aObj.totalsMetrics && typeof aObj.totalsMetrics === 'object');
  var q = 0, n = 0, m = 0, d = 0;

  for (var i = 0; i < valsToUse.length; i++) {
    var v = valsToUse[i];
    if (hasMetrics && Array.isArray(aObj.totalsMetrics[v])) {
      var arr = aObj.totalsMetrics[v];
      q += Number(arr[0]) || 0;
      n += Number(arr[1]) || 0;
      m += Number(arr[2]) || 0;
      d += Number(arr[3]) || 0;
    } else if (aObj.totals && aObj.totals[v] !== undefined) {
      q += Number(aObj.totals[v]) || 0;
    }
  }
  return {
    qty: Math.round(q),
    net: Math.round(n),
    mrp: Math.round(m),
    disc: Math.round(d),
    discPct: m > 0 ? Number(((d / m) * 100).toFixed(2)) : 0,
    hasFullMetrics: hasMetrics
  };
}

function onSelectPrimaryHeader(val) {
  if (!val) {
    ACTIVE_HEADERS_LIST = [];
  } else if (!ACTIVE_HEADERS_LIST.includes(val)) {
    ACTIVE_HEADERS_LIST.push(val);
  }
  renderApp();
}

function toggleAdditionalHeaderColumn(hName, checked) {
  if (checked) {
    if (!ACTIVE_HEADERS_LIST.includes(hName)) ACTIVE_HEADERS_LIST.push(hName);
  } else {
    ACTIVE_HEADERS_LIST = ACTIVE_HEADERS_LIST.filter(function(x) { return x !== hName; });
  }
  renderApp();
}

function toggleAttrSubVal(headerName, valName, checked) {
  if (!UNCHECKED_ATTR_VALS[headerName]) UNCHECKED_ATTR_VALS[headerName] = new Set();
  if (checked) UNCHECKED_ATTR_VALS[headerName].delete(valName);
  else UNCHECKED_ATTR_VALS[headerName].add(valName);
  renderApp();
}

function setAllAttrSubVals(headerName, shouldSelectAll) {
  var bucket = getActiveDatasetBucket();
  var mData = (bucket[ACTIVE_BRAND] || {})[ACTIVE_MONTH];
  var permitted = getAdminPermittedSubValues(mData, headerName);
  UNCHECKED_ATTR_VALS[headerName] = shouldSelectAll ? new Set() : new Set(permitted);
  renderApp();
}

function showOnlyMissingAttrVal(headerName) {
  var bucket = getActiveDatasetBucket();
  var mData = (bucket[ACTIVE_BRAND] || {})[ACTIVE_MONTH];
  var permitted = getAdminPermittedSubValues(mData, headerName);
  UNCHECKED_ATTR_VALS[headerName] = new Set(permitted.filter(function(v) { return v !== '(ENTER ATTRIBUTES)'; }));
  renderApp();
}

function onHeaderSubSearchTyped(headerName, val) {
  ATTR_VAL_SEARCH_MAP[headerName] = val;
  renderApp();
  var inp = document.querySelector('input[data-subsearch-hdr="' + headerName.replace(/"/g, '\\"') + '"]');
  if (inp) { inp.focus(); var len = inp.value.length; inp.setSelectionRange(len, len); }
}

function toggleMgrExpand(hName, mgrName) {
  var key = hName + '||' + mgrName;
  if (EXPANDED_MGR_KEYS.has(key)) EXPANDED_MGR_KEYS.delete(key);
  else EXPANDED_MGR_KEYS.add(key);
  renderApp();
}

function toggleAllMgrExpandForHeader(hName) {
  var bucket = getActiveDatasetBucket();
  var mData = (bucket[ACTIVE_BRAND] || {})[ACTIVE_MONTH] || { managers: [] };
  var mgrs = mData.managers || [];
  var allOpen = mgrs.length > 0 && mgrs.every(function(m) { return EXPANDED_MGR_KEYS.has(hName + '||' + m.manager); });
  mgrs.forEach(function(m) {
    var k = hName + '||' + m.manager;
    if (allOpen) EXPANDED_MGR_KEYS.delete(k);
    else EXPANDED_MGR_KEYS.add(k);
  });
  renderApp();
}

function toggleStoreExpand(hName, partyName) {
  var key = hName + '||' + partyName;
  if (EXPANDED_STORE_KEYS.has(key)) EXPANDED_STORE_KEYS.delete(key);
  else EXPANDED_STORE_KEYS.add(key);
  updateStoreTableBodyOnly();
}

function toggleAllStoreExpandForHeader(hName) {
  var bucket = getActiveDatasetBucket();
  var mData = (bucket[ACTIVE_BRAND] || {})[ACTIVE_MONTH] || { stores: [] };
  var filtered = (mData.stores || []).filter(function(s) {
    return !SEARCH_Q || s.party.toLowerCase().includes(SEARCH_Q) || s.manager.toLowerCase().includes(SEARCH_Q);
  });
  var allOpen = filtered.length > 0 && filtered.every(function(s) { return EXPANDED_STORE_KEYS.has(hName + '||' + s.party); });
  filtered.forEach(function(s) {
    var k = hName + '||' + s.party;
    if (allOpen) EXPANDED_STORE_KEYS.delete(k);
    else EXPANDED_STORE_KEYS.add(k);
  });
  renderApp();
}

function buildCompactDrawerHtml(titleLeftHtml, hName, subValsList, rowAttrMap, totalSelectedQty, closeFnCall) {
  var itemsHtml = subValsList.map(function(v) {
    var q = Number(rowAttrMap[v] || 0);
    if (q <= 0) return '';
    var isMiss = (v === '(ENTER ATTRIBUTES)');
    var pct = totalSelectedQty > 0 ? ((q / totalSelectedQty) * 100).toFixed(1) : '0.0';
    return '<div class="drawer-item ' + (isMiss ? 'missing' : '') + '">' +
      '<span class="drawer-item-name" title="' + escHtml(v) + '">' + (isMiss ? '⚠️ ' + escHtml(v) : escHtml(v)) + '</span>' +
      '<div style="display:inline-flex; align-items:center; gap:5px; flex-shrink:0;">' +
        '<span class="drawer-qty">' + fmtNum(q) + '</span>' +
        '<span style="font-size:10.5px; color:#64748b; font-weight:600;">(' + pct + '%)</span>' +
      '</div>' +
    '</div>';
  }).filter(Boolean).join('') || '<span style="font-size:12px; color:#64748b; font-weight:600;">Is selection mein koi Qty nahi hai.</span>';

  return '<div class="drawer-box">' +
    '<div class="drawer-head">' +
      '<div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; font-size:12.5px; font-weight:700; color:#1e1b4b;">' +
        titleLeftHtml +
        '<span style="background:#ede9fe; color:#5b21b6; padding:2px 8px; border-radius:6px; font-size:11.5px;">📌 ' + escHtml(hName) + '</span>' +
        '<span style="background:#dcfce7; color:#15803d; padding:2px 8px; border-radius:6px; font-size:11.5px;">Total Qty: ' + fmtNum(totalSelectedQty) + '</span>' +
      '</div>' +
      '<button type="button" onclick="' + closeFnCall + '" style="background:#f1f5f9; color:#334155; border:1px solid #cbd5e1; padding:3px 9px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer;">− Hide</button>' +
    '</div>' +
    '<div class="drawer-grid">' + itemsHtml + '</div>' +
  '</div>';
}

// =========================================================================
// POINT 4: FULL-SCREEN MULTI-STORE (CustomerNameActive) POPUP MODAL
// =========================================================================
function openPartySubStoresModal(partyName) {
  SUBSTORE_MODAL_PARTY = partyName;
  SUBSTORE_MODAL_SEARCH = '';
  EXPANDED_SUBSTORE_KEYS = new Set();
  renderPartySubStoresModal();
}

function closePartySubStoresModal() {
  SUBSTORE_MODAL_PARTY = '';
  var root = document.getElementById('subStoreModalRoot');
  if (root) root.innerHTML = '';
}

function toggleSubStoreAttrExpand(hName, activeStoreName) {
  var k = hName + '||' + activeStoreName;
  if (EXPANDED_SUBSTORE_KEYS.has(k)) EXPANDED_SUBSTORE_KEYS.delete(k);
  else EXPANDED_SUBSTORE_KEYS.add(k);
  renderPartySubStoresModal();
}

function toggleAllSubStoreAttrExpand(hName) {
  var bucket = getActiveDatasetBucket();
  var mData = (bucket[ACTIVE_BRAND] || {})[ACTIVE_MONTH] || { stores: [] };
  var partyObj = (mData.stores || []).find(function(s) { return s.party === SUBSTORE_MODAL_PARTY; });
  if (!partyObj || !Array.isArray(partyObj.subStores)) return;
  var q = SUBSTORE_MODAL_SEARCH.trim().toLowerCase();
  var list = partyObj.subStores.filter(function(ss) {
    return !q || ss.store.toLowerCase().includes(q) || ss.manager.toLowerCase().includes(q);
  });
  var allOpen = list.length > 0 && list.every(function(ss) { return EXPANDED_SUBSTORE_KEYS.has(hName + '||' + ss.store); });
  list.forEach(function(ss) {
    var k = hName + '||' + ss.store;
    if (allOpen) EXPANDED_SUBSTORE_KEYS.delete(k);
    else EXPANDED_SUBSTORE_KEYS.add(k);
  });
  renderPartySubStoresModal();
}

function renderPartySubStoresModal() {
  var root = document.getElementById('subStoreModalRoot');
  if (!root || !SUBSTORE_MODAL_PARTY || !ACTIVE_LINK || !LIVE_PAYLOAD) return;

  var bucket = getActiveDatasetBucket();
  var brandPeriods = bucket[ACTIVE_BRAND] || {};
  var mData = brandPeriods[ACTIVE_MONTH] || { stores: [], attributes: {} };
  var partyObj = (mData.stores || []).find(function(s) { return s.party === SUBSTORE_MODAL_PARTY; });
  if (!partyObj || !Array.isArray(partyObj.subStores)) {
    closePartySubStoresModal();
    return;
  }

  var rights = ACTIVE_LINK.rights || {};
  var dtMeta = TYPE_META[ACTIVE_DATA_TYPE] || { label: ACTIVE_DATA_TYPE, valTitle: 'Net Value' };
  var compareOn = !!(rights.allowCompareLY && COMPARE_LY_ENABLED);
  var lyKey = compareOn ? getLastYearPeriodKey(ACTIVE_MONTH) : '';
  var lyData = (compareOn && lyKey && brandPeriods[lyKey]) ? brandPeriods[lyKey] : null;
  var lySubMap = {};
  if (lyData && Array.isArray(lyData.stores)) {
    var lyPartyObj = lyData.stores.find(function(x) { return String(x.party || '').trim().toUpperCase() === String(partyObj.party || '').trim().toUpperCase(); });
    if (lyPartyObj && Array.isArray(lyPartyObj.subStores)) {
      lyPartyObj.subStores.forEach(function(ss) {
        lySubMap[String(ss.store || '').trim().toUpperCase()] = ss;
      });
    }
  }

  var activeHeaders = rights.showHeaderBreakdown ? ACTIVE_HEADERS_LIST : [];
  var q = SUBSTORE_MODAL_SEARCH.trim().toLowerCase();
  var filteredSubs = partyObj.subStores.filter(function(ss) {
    return !q || ss.store.toLowerCase().includes(q) || ss.manager.toLowerCase().includes(q);
  });

  var totalCols = 5 + activeHeaders.length + (compareOn ? 4 : 0) + (rights.showMrpAndDisc ? 2 : 0);

  var subHeaderThs = activeHeaders.map(function(hName) {
    var allOpen = filteredSubs.length > 0 && filteredSubs.every(function(ss) { return EXPANDED_SUBSTORE_KEYS.has(hName + '||' + ss.store); });
    return '<th class="attr-compact-th">' +
      '<span>📌 ' + escHtml(hName) + '</span>' +
      '<button type="button" class="plus-hdr-btn" onclick="toggleAllSubStoreAttrExpand(\'' + escJs(hName) + '\')">' + (allOpen ? '−' : '+') + '</button>' +
    '</th>';
  }).join('');

  var lyThs = compareOn
    ? '<th class="ly-th">LY Qty (' + escHtml(lyKey.replace('FULL_FY::','FY ')) + ')</th><th class="ly-th">Qty Growth %</th><th class="ly-th">LY ' + escHtml(dtMeta.valTitle) + '</th><th class="ly-th">Val Growth %</th>'
    : '';

  var sumQty = 0, sumNet = 0, sumMrp = 0, sumDisc = 0, sumLyQty = 0, sumLyNet = 0;
  var sumHdrQty = {};
  activeHeaders.forEach(function(h) { sumHdrQty[h] = 0; });

  var rowsHtml = filteredSubs.map(function(ss, idx) {
    var lyS = lySubMap[String(ss.store || '').trim().toUpperCase()] || { qty: 0, net: 0 };
    sumQty += ss.qty; sumNet += ss.net; sumMrp += ss.mrp; sumDisc += ss.disc;
    sumLyQty += lyS.qty; sumLyNet += lyS.net;

    var compactTds = '';
    var drawersHtml = [];

    activeHeaders.forEach(function(hName) {
      var subVals = getSelectedSubValuesForHeader(mData, hName);
      var sAttrMap = (ss.attrs && ss.attrs[hName]) ? ss.attrs[hName] : {};
      var qSum = 0, nz = 0;
      subVals.forEach(function(sv) {
        var qv = Number(sAttrMap[sv] || 0);
        if (qv > 0) { qSum += qv; nz++; }
      });
      sumHdrQty[hName] += qSum;

      var expKey = hName + '||' + ss.store;
      var isOpen = EXPANDED_SUBSTORE_KEYS.has(expKey);
      var clickJs = "toggleSubStoreAttrExpand('" + escJs(hName) + "','" + escJs(ss.store) + "')";

      compactTds += '<td style="text-align:center; border-left:1px solid #ede9fe; border-right:1px solid #ede9fe; background:#fcfaff;">' +
        '<button type="button" class="plus-cell-btn ' + (isOpen ? 'open' : '') + '" onclick="' + clickJs + '">' +
          '<span class="plus-icon-badge">' + (isOpen ? '−' : '+') + '</span>' +
          '<span>' + fmtNum(qSum) + ' Qty</span>' +
          '<span style="font-size:10.5px; opacity:0.8;">(' + nz + ')</span>' +
        '</button>' +
      '</td>';

      if (isOpen) {
        var tLeft = '<span>🏪 Store: <b>' + escHtml(ss.store) + '</b></span><span style="color:#475569;">|</span><span>👨‍💼 Manager: <b>' + escHtml(ss.manager) + '</b></span>';
        drawersHtml.push(buildCompactDrawerHtml(tLeft, hName, subVals, sAttrMap, qSum, clickJs));
      }
    });

    var mainTr = '<tr>' +
      '<td>' + (idx + 1) + '</td>' +
      '<td><b>' + escHtml(ss.store) + '</b></td>' +
      '<td>' + escHtml(ss.manager) + '</td>' +
      compactTds +
      '<td class="num"><b>' + fmtNum(ss.qty) + '</b></td>' +
      '<td class="num" style="color:#0284c7;"><b>' + fmtINR(ss.net) + '</b></td>' +
      (compareOn ? '<td class="ly-td">' + fmtNum(lyS.qty) + '</td><td class="num">' + calcGrowthBadgeHtml(ss.qty, lyS.qty) + '</td><td class="ly-td">' + fmtINR(lyS.net) + '</td><td class="num">' + calcGrowthBadgeHtml(ss.net, lyS.net) + '</td>' : '') +
      (rights.showMrpAndDisc ? '<td class="num">' + fmtINR(ss.mrp) + '</td><td class="num" style="color:#dc2626; font-weight:700;">' + ss.discPct + '%</td>' : '') +
    '</tr>';

    if (drawersHtml.length > 0) {
      return mainTr + '<tr class="expand-drawer-row"><td colspan="' + totalCols + '"><div style="display:flex; flex-direction:column; gap:8px;">' + drawersHtml.join('') + '</div></td></tr>';
    }
    return mainTr;
  }).join('') || '<tr><td colspan="' + totalCols + '" style="text-align:center; padding:24px; color:#64748b;">No matching stores found.</td></tr>';

  var sumDiscPct = sumMrp > 0 ? ((sumDisc / sumMrp) * 100).toFixed(2) : '0.00';
  var totalRowHtml = filteredSubs.length > 0 ? (
    '<tr class="total-row">' +
      '<td></td>' +
      '<td>TOTAL (' + filteredSubs.length + ' Active Stores)</td>' +
      '<td>-</td>' +
      activeHeaders.map(function(h) { return '<td style="text-align:center;">' + fmtNum(sumHdrQty[h]) + ' Qty</td>'; }).join('') +
      '<td class="num">' + fmtNum(sumQty) + '</td>' +
      '<td class="num" style="color:#0369a1;">' + fmtINR(sumNet) + '</td>' +
      (compareOn ? '<td class="num">' + fmtNum(sumLyQty) + '</td><td class="num">' + calcGrowthBadgeHtml(sumQty, sumLyQty) + '</td><td class="num">' + fmtINR(sumLyNet) + '</td><td class="num">' + calcGrowthBadgeHtml(sumNet, sumLyNet) + '</td>' : '') +
      (rights.showMrpAndDisc ? '<td class="num">' + fmtINR(sumMrp) + '</td><td class="num" style="color:#dc2626;">' + sumDiscPct + '%</td>' : '') +
    '</tr>'
  ) : '';

  root.innerHTML = `
    <div class="fs-modal-backdrop" onclick="if(event.target===this) closePartySubStoresModal();">
      <div class="fs-modal-card">
        <div class="fs-modal-head">
          <div>
            <div style="font-size:18px; font-weight:800;">🏢 ${escHtml(partyObj.party)} — Active Stores Breakdown (${partyObj.subStores.length} Stores)</div>
            <div style="font-size:12px; color:#cbd5e1; margin-top:3px;">${dtMeta.label} | Brand: <b style="color:#fff;">${escHtml(ACTIVE_BRAND)}</b> | Period: <b style="color:#6ee7b7;">${getPeriodDisplayLabel(ACTIVE_MONTH)}</b> | Manager: <b style="color:#fde68a;">${escHtml(partyObj.manager)}</b></div>
          </div>
          <div style="display:flex; gap:10px; align-items:center;">
            <input type="text" id="subStoreSearchInp" value="${escHtml(SUBSTORE_MODAL_SEARCH)}" oninput="SUBSTORE_MODAL_SEARCH=this.value; renderPartySubStoresModal();" placeholder="🔍 Search Active Store..." style="padding:7px 12px; border-radius:8px; border:1px solid #6366f1; font-size:12.5px; width:240px; background:#fff; color:#0f172a;">
            <button type="button" onclick="closePartySubStoresModal()" style="background:#ef4444; color:#fff; border:none; padding:8px 16px; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer;">✖ Close</button>
          </div>
        </div>
        <div class="fs-modal-body">
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px;">
            <div style="background:#0f172a; color:#fff; padding:11px 14px; border-radius:10px;"><div style="font-size:10px; color:#94a3b8; font-weight:700;">PARTY TOTAL QTY</div><div style="font-size:19px; font-weight:800; margin-top:2px;">${fmtNum(sumQty)}</div></div>
            <div style="background:#0f172a; color:#fff; padding:11px 14px; border-radius:10px;"><div style="font-size:10px; color:#94a3b8; font-weight:700;">${escHtml(dtMeta.valTitle).toUpperCase()}</div><div style="font-size:19px; font-weight:800; color:#38bdf8; margin-top:2px;">${fmtINR(sumNet)}</div></div>
            ${rights.showMrpAndDisc ? `
              <div style="background:#0f172a; color:#fff; padding:11px 14px; border-radius:10px;"><div style="font-size:10px; color:#94a3b8; font-weight:700;">TOTAL MRP</div><div style="font-size:19px; font-weight:800; color:#fbbf24; margin-top:2px;">${fmtINR(sumMrp)}</div></div>
              <div style="background:#0f172a; color:#fff; padding:11px 14px; border-radius:10px;"><div style="font-size:10px; color:#94a3b8; font-weight:700;">DISCOUNT</div><div style="font-size:19px; font-weight:800; color:#fb7185; margin-top:2px;">${fmtINR(sumDisc)} <span style="font-size:13px;">(${sumDiscPct}%)</span></div></div>
            ` : ''}
          </div>
          <div class="table-scroll" style="flex:1; max-height:none; background:#fff;">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Customer Name (As Per Active)</th>
                  <th>Manager</th>
                  ${subHeaderThs}
                  <th class="num">Qty</th>
                  <th class="num">${escHtml(dtMeta.valTitle)}</th>
                  ${lyThs}
                  ${rights.showMrpAndDisc ? '<th class="num">MRP</th><th class="num">Dis %</th>' : ''}
                </tr>
              </thead>
              <tbody>${rowsHtml}${totalRowHtml}</tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;

  if (SUBSTORE_MODAL_SEARCH) {
    var inp = document.getElementById('subStoreSearchInp');
    if (inp) { inp.focus(); var len = inp.value.length; inp.setSelectionRange(len, len); }
  }
}

document.addEventListener('keydown', function(ev) {
  if (ev.key === 'Escape' && SUBSTORE_MODAL_PARTY) closePartySubStoresModal();
});

function onStoreSearchTyped(val) {
  SEARCH_Q = String(val || '').toLowerCase();
  if (SEARCH_TIMER) clearTimeout(SEARCH_TIMER);
  SEARCH_TIMER = setTimeout(updateStoreTableBodyOnly, 90);
}

function updateStoreTableBodyOnly() {
  var tbody = document.getElementById('liveStoreTbody');
  var cntBadge = document.getElementById('liveStoreCountBadge');
  if (!tbody || !ACTIVE_LINK || !LIVE_PAYLOAD) return;

  var bucket = getActiveDatasetBucket();
  var brandPeriods = bucket[ACTIVE_BRAND] || {};
  var mData = brandPeriods[ACTIVE_MONTH] || { stores: [], attributes: {} };
  var rights = ACTIVE_LINK.rights || {};
  var compareOn = !!(rights.allowCompareLY && COMPARE_LY_ENABLED);
  var lyKey = compareOn ? getLastYearPeriodKey(ACTIVE_MONTH) : '';
  var lyData = (compareOn && lyKey && brandPeriods[lyKey]) ? brandPeriods[lyKey] : null;
  var lyStoreMap = {};
  if (lyData && Array.isArray(lyData.stores)) {
    lyData.stores.forEach(function(s) { lyStoreMap[String(s.party || '').trim().toUpperCase()] = s; });
  }

  var activeHeaders = rights.showHeaderBreakdown ? ACTIVE_HEADERS_LIST : [];
  var totalColsCount = 5 + activeHeaders.length + (compareOn ? 4 : 0) + (rights.showMrpAndDisc ? 2 : 0);

  var filtered = (mData.stores || []).filter(function(s) {
    return !SEARCH_Q || s.party.toLowerCase().includes(SEARCH_Q) || s.manager.toLowerCase().includes(SEARCH_Q);
  });

  if (cntBadge) cntBadge.textContent = '(' + filtered.length + ' Stores)';
  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="' + totalColsCount + '" style="text-align:center;color:#64748b;padding:24px;">No store data found for this filter.</td></tr>';
    return;
  }

  var htmlRows = [];
  for (var i = 0; i < filtered.length; i++) {
    var s = filtered[i];
    var pKey = String(s.party || '').trim().toUpperCase();
    var lyS = lyStoreMap[pKey] || { qty: 0, net: 0 };

    var compactHeaderTds = '';
    var expandedDrawersHtml = [];

    for (var h = 0; h < activeHeaders.length; h++) {
      var hName = activeHeaders[h];
      var subVals = getSelectedSubValuesForHeader(mData, hName);
      var byStore = (mData.attributes && mData.attributes[hName]) ? (mData.attributes[hName].byStore || {}) : {};
      var sAttrMap = byStore[pKey] || byStore[s.party] || {};

      var sumQty = 0, nonZeroCount = 0;
      for (var sv = 0; sv < subVals.length; sv++) {
        var qv = Number(sAttrMap[subVals[sv]] || 0);
        if (qv > 0) { sumQty += qv; nonZeroCount++; }
      }

      var expKey = hName + '||' + s.party;
      var isOpen = EXPANDED_STORE_KEYS.has(expKey);
      var clickJs = "toggleStoreExpand('" + escJs(hName) + "','" + escJs(s.party) + "')";

      compactHeaderTds += '<td style="text-align:center; border-left:1px solid #ede9fe; border-right:1px solid #ede9fe; background:#fcfaff;">' +
        '<button type="button" class="plus-cell-btn ' + (isOpen ? 'open' : '') + '" onclick="' + clickJs + '" title="Click to view ' + escHtml(hName) + ' breakdown">' +
          '<span class="plus-icon-badge">' + (isOpen ? '−' : '+') + '</span>' +
          '<span>' + fmtNum(sumQty) + ' Qty</span>' +
          '<span style="font-size:10.5px; opacity:0.8;">(' + nonZeroCount + ')</span>' +
        '</button>' +
      '</td>';

      if (isOpen) {
        var titleLeft = '<span>🏢 <b>' + escHtml(s.party) + '</b></span>' +
                        '<span style="color:#475569;">|</span>' +
                        '<span>👨‍💼 Manager: <b>' + escHtml(s.manager) + '</b></span>';
        expandedDrawersHtml.push(buildCompactDrawerHtml(titleLeft, hName, subVals, sAttrMap, sumQty, clickJs));
      }
    }

    // Point 4: [ + ] button right next to Party Name when multiple CustomerNameActive stores exist!
    var hasMultiSub = Array.isArray(s.subStores) && s.subStores.length > 0;
    var subStoreBtnHtml = hasMultiSub
      ? '<button type="button" class="party-plus-btn" onclick="openPartySubStoresModal(\'' + escJs(s.party) + '\')" title="Click to view all ' + s.subStores.length + ' Active Stores in Full Screen">+ ' + s.subStores.length + '</button>'
      : '';

    var lyTds = compareOn
      ? '<td class="ly-td">' + fmtNum(lyS.qty) + '</td><td class="num">' + calcGrowthBadgeHtml(s.qty, lyS.qty) + '</td><td class="ly-td">' + fmtINR(lyS.net) + '</td><td class="num">' + calcGrowthBadgeHtml(s.net, lyS.net) + '</td>'
      : '';

    var mrpDiscTds = rights.showMrpAndDisc
      ? '<td class="num">' + fmtINR(s.mrp) + '</td><td class="num" style="color:#dc2626; font-weight:700;">' + s.discPct + '%</td>'
      : '';

    htmlRows.push(
      '<tr>' +
        '<td>' + (i + 1) + '</td>' +
        '<td><b>' + escHtml(s.party) + '</b>' + subStoreBtnHtml + '</td>' +
        '<td>' + escHtml(s.manager) + '</td>' +
        compactHeaderTds +
        '<td class="num"><b>' + fmtNum(s.qty) + '</b></td>' +
        '<td class="num" style="color:#0284c7;"><b>' + fmtINR(s.net) + '</b></td>' +
        lyTds +
        mrpDiscTds +
      '</tr>'
    );

    if (expandedDrawersHtml.length > 0) {
      htmlRows.push(
        '<tr class="expand-drawer-row"><td colspan="' + totalColsCount + '">' +
          '<div style="display:flex; flex-direction:column; gap:8px;">' + expandedDrawersHtml.join('') + '</div>' +
        '</td></tr>'
      );
    }
  }
  tbody.innerHTML = htmlRows.join('');
}

function downloadLiveCsv() {
  var bucket = getActiveDatasetBucket();
  var brandPeriods = bucket[ACTIVE_BRAND] || {};
  var mData = brandPeriods[ACTIVE_MONTH];
  if (!mData || !mData.stores) return;

  var r = ACTIVE_LINK.rights || {};
  var compareOn = !!(r.allowCompareLY && COMPARE_LY_ENABLED);
  var lyKey = compareOn ? getLastYearPeriodKey(ACTIVE_MONTH) : '';
  var lyData = (compareOn && lyKey && brandPeriods[lyKey]) ? brandPeriods[lyKey] : null;
  var lyStoreMap = {};
  if (lyData && Array.isArray(lyData.stores)) {
    lyData.stores.forEach(function(s) { lyStoreMap[String(s.party || '').trim().toUpperCase()] = s; });
  }

  var activeHeaders = r.showHeaderBreakdown ? ACTIVE_HEADERS_LIST : [];
  var flatAttrSpecs = [];
  activeHeaders.forEach(function(hName) {
    getSelectedSubValuesForHeader(mData, hName).forEach(function(v) {
      flatAttrSpecs.push({ hName: hName, val: v, colTitle: activeHeaders.length > 1 ? (hName + ': ' + v) : v });
    });
  });

  var vTitle = (TYPE_META[ACTIVE_DATA_TYPE] && TYPE_META[ACTIVE_DATA_TYPE].valTitle) || 'Net Value';
  var hdr = ['S.No', 'Party Name', 'Manager'].concat(flatAttrSpecs.map(function(x) { return x.colTitle; })).concat(['Qty', vTitle]);
  if (compareOn) hdr = hdr.concat(['LY Qty', 'Qty Growth %', 'LY ' + vTitle, 'Val Growth %']);
  if (r.showMrpAndDisc) hdr = hdr.concat(['MRP Value', 'Discount', 'Disc %']);

  var lines = [hdr.map(function(h) { return '"' + String(h).replace(/"/g,'""') + '"'; }).join(',')];
  mData.stores.forEach(function(s, i) {
    var pKey = String(s.party || '').trim().toUpperCase();
    var lyS = lyStoreMap[pKey] || { qty: 0, net: 0 };
    var row = [i + 1, '"' + s.party.replace(/"/g,'""') + '"', '"' + s.manager.replace(/"/g,'""') + '"'];
    flatAttrSpecs.forEach(function(sp) {
      var byS = (mData.attributes && mData.attributes[sp.hName]) ? (mData.attributes[sp.hName].byStore || {}) : {};
      var mp = byS[pKey] || byS[s.party] || {};
      row.push(mp[sp.val] || 0);
    });
    row.push(s.qty, s.net);
    if (compareOn) row.push(lyS.qty, '"' + calcGrowthPlainText(s.qty, lyS.qty) + '"', lyS.net, '"' + calcGrowthPlainText(s.net, lyS.net) + '"');
    if (r.showMrpAndDisc) row.push(s.mrp, s.disc, s.discPct + '%');
    lines.push(row.join(','));
  });

  var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = ACTIVE_DATA_TYPE + '_' + ACTIVE_BRAND + '_' + ACTIVE_MONTH.replace(/:/g,'_') + '_Live.csv';
  a.click();
}

// =========================================================================
// POINT 5: VISUAL GRAPHS DASHBOARD (CONNECTED TO BRAND, DATA TYPE, FY & MONTH)
// =========================================================================
function destroyActiveCharts() {
  ACTIVE_CHARTS.forEach(function(ch) { try { ch.destroy(); } catch (e) {} });
  ACTIVE_CHARTS = [];
}

function buildGraphDashboardHtml(brandPeriods, mData, dtMeta, rights, compareOn) {
  // Collect all month keys for the selected FY (or all months sorted chronologically)
  var monthKeys = sortMonthKeysAsc(Object.keys(brandPeriods).filter(function(pk) {
    if (pk.startsWith('FULL_FY::')) return false;
    if (ACTIVE_YEAR2 !== 'ALL') {
      return (brandPeriods[pk] && brandPeriods[pk].year2 === ACTIVE_YEAR2);
    }
    return true;
  }));

  var g5Hdr = findGroup5HeaderName(mData);
  var chartAttrHdr = ACTIVE_HEADERS_LIST[0] || g5Hdr || (mData.attributes ? Object.keys(mData.attributes)[0] : '');

  // Build Month-wise verification table rows
  var tQty = 0, tLyQty = 0, tNet = 0, tLyNet = 0, tMrp = 0, tDisc = 0;
  var monthTableRows = monthKeys.map(function(mk) {
    var cur = brandPeriods[mk] ? brandPeriods[mk].grandTotal : { stores: 0, qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0 };
    var lyk = getLastYearPeriodKey(mk);
    var ly = (lyk && brandPeriods[lyk]) ? brandPeriods[lyk].grandTotal : { qty: 0, net: 0 };
    tQty += cur.qty; tLyQty += ly.qty; tNet += cur.net; tLyNet += ly.net; tMrp += cur.mrp; tDisc += cur.disc;
    var isCurrent = (mk === ACTIVE_MONTH);
    return '<tr style="' + (isCurrent ? 'background:#eef2ff; font-weight:700;' : '') + '">' +
      '<td><b>' + escHtml(mk) + '</b>' + (isCurrent ? ' <span style="background:#4f46e5;color:#fff;padding:1px 5px;border-radius:4px;font-size:9.5px;">ACTIVE</span>' : '') + '</td>' +
      '<td class="num">' + cur.stores + '</td>' +
      '<td class="num"><b>' + fmtNum(cur.qty) + '</b></td>' +
      (compareOn ? '<td class="ly-td">' + fmtNum(ly.qty) + '</td><td class="num">' + calcGrowthBadgeHtml(cur.qty, ly.qty) + '</td>' : '') +
      '<td class="num" style="color:#0284c7;"><b>' + fmtINR(cur.net) + '</b></td>' +
      (compareOn ? '<td class="ly-td">' + fmtINR(ly.net) + '</td><td class="num">' + calcGrowthBadgeHtml(cur.net, ly.net) + '</td>' : '') +
      (rights.showMrpAndDisc ? '<td class="num">' + fmtINR(cur.mrp) + '</td><td class="num" style="color:#dc2626; font-weight:700;">' + cur.discPct + '%</td>' : '') +
    '</tr>';
  }).join('') || '<tr><td colspan="10" style="text-align:center;color:#64748b;padding:20px;">No monthly data available.</td></tr>';

  var tDiscPct = tMrp > 0 ? ((tDisc / tMrp) * 100).toFixed(2) : '0.00';
  var monthTotalRow = monthKeys.length > 0 ? (
    '<tr class="total-row">' +
      '<td>TOTAL (' + monthKeys.length + ' Months)</td>' +
      '<td class="num">-</td>' +
      '<td class="num">' + fmtNum(tQty) + '</td>' +
      (compareOn ? '<td class="num">' + fmtNum(tLyQty) + '</td><td class="num">' + calcGrowthBadgeHtml(tQty, tLyQty) + '</td>' : '') +
      '<td class="num" style="color:#0369a1;">' + fmtINR(tNet) + '</td>' +
      (compareOn ? '<td class="num">' + fmtINR(tLyNet) + '</td><td class="num">' + calcGrowthBadgeHtml(tNet, tLyNet) + '</td>' : '') +
      (rights.showMrpAndDisc ? '<td class="num">' + fmtINR(tMrp) + '</td><td class="num" style="color:#dc2626;">' + tDiscPct + '%</td>' : '') +
    '</tr>'
  ) : '';

  return `
    <div class="section-card" style="background:linear-gradient(135deg,#eef2ff 0%,#f8fafc 100%); border-color:#a5b4fc; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:11px 16px;">
      <div style="font-size:14px; font-weight:800; color:#1e1b4b;">📊 Visual Analytics Dashboard — ${dtMeta.label} | ${escHtml(ACTIVE_BRAND)} (${getPeriodDisplayLabel(ACTIVE_MONTH)})</div>
      <div style="display:flex; gap:6px; align-items:center;">
        <span style="font-size:11.5px; font-weight:700; color:#475569;">Chart Metric:</span>
        <button onclick="GRAPH_METRIC='NET'; renderApp();" style="padding:5px 12px; border-radius:7px; border:1.5px solid #4f46e5; font-size:11.5px; font-weight:700; cursor:pointer; background:${GRAPH_METRIC==='NET' ? '#4f46e5' : '#fff'}; color:${GRAPH_METRIC==='NET' ? '#fff' : '#4f46e5'};">💰 ${escHtml(dtMeta.valTitle)} (₹)</button>
        <button onclick="GRAPH_METRIC='QTY'; renderApp();" style="padding:5px 12px; border-radius:7px; border:1.5px solid #059669; font-size:11.5px; font-weight:700; cursor:pointer; background:${GRAPH_METRIC==='QTY' ? '#059669' : '#fff'}; color:${GRAPH_METRIC==='QTY' ? '#fff' : '#059669'};">📦 Quantity (Pcs)</button>
      </div>
    </div>

    <div class="chart-card">
      <div class="chart-card-head">
        <div style="font-size:14px; font-weight:800; color:#0f172a;">📈 Month-Wise Performance Comparison (${compareOn ? 'Current Year vs Last Year' : 'Current Year'} — ${GRAPH_METRIC === 'NET' ? escHtml(dtMeta.valTitle) : 'Qty'})</div>
        <span style="font-size:11px; color:#64748b; font-weight:600;">${ACTIVE_YEAR2 === 'ALL' ? 'All FY Months' : ('FY ' + escHtml(ACTIVE_YEAR2))} • Hover any bar for exact numbers</span>
      </div>
      <div class="chart-box-tall"><canvas id="chartMonthComparison"></canvas></div>
    </div>

    <div class="dash-grid-2">
      <div class="chart-card">
        <div class="chart-card-head">
          <div style="font-size:13.5px; font-weight:800; color:#1e1b4b;">👨‍💼 Manager-Wise Performance (${getPeriodDisplayLabel(ACTIVE_MONTH)})</div>
        </div>
        <div class="chart-box"><canvas id="chartManagerBar"></canvas></div>
      </div>

      <div class="chart-card">
        <div class="chart-card-head">
          <div style="font-size:13.5px; font-weight:800; color:#4c1d95;">🧩 ${chartAttrHdr ? escHtml(chartAttrHdr) : 'Category'} Share Breakdown (${getPeriodDisplayLabel(ACTIVE_MONTH)})</div>
        </div>
        <div class="chart-box"><canvas id="chartCategoryDoughnut"></canvas></div>
      </div>

      <div class="chart-card">
        <div class="chart-card-head">
          <div style="font-size:13.5px; font-weight:800; color:#0369a1;">🏆 Top 10 Stores / Parties (${getPeriodDisplayLabel(ACTIVE_MONTH)})</div>
        </div>
        <div class="chart-box"><canvas id="chartTopStores"></canvas></div>
      </div>

      <div class="chart-card">
        <div class="chart-card-head">
          <div style="font-size:13.5px; font-weight:800; color:#b91c1c;">📉 Monthly Discount % & Value Trend</div>
        </div>
        <div class="chart-box"><canvas id="chartDiscountTrend"></canvas></div>
      </div>
    </div>

    <div class="section-card">
      <div style="font-size:14px; font-weight:800; color:#0f172a; margin-bottom:10px;">🗓️ Month-Wise Comparison Data Table (${escHtml(ACTIVE_BRAND)} — ${dtMeta.label})</div>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Month</th>
              <th class="num">Stores</th>
              <th class="num">Qty</th>
              ${compareOn ? '<th class="ly-th">LY Qty</th><th class="ly-th">Qty Growth %</th>' : ''}
              <th class="num">${escHtml(dtMeta.valTitle)}</th>
              ${compareOn ? '<th class="ly-th">LY ' + escHtml(dtMeta.valTitle) + '</th><th class="ly-th">Val Growth %</th>' : ''}
              ${rights.showMrpAndDisc ? '<th class="num">MRP</th><th class="num">Dis %</th>' : ''}
            </tr>
          </thead>
          <tbody>${monthTableRows}${monthTotalRow}</tbody>
        </table>
      </div>
    </div>
  `;
}

function mountLiveDashboardCharts(brandPeriods, mData, lyData, dtMeta, compareOn) {
  destroyActiveCharts();
  if (typeof Chart === 'undefined') return;

  var isNet = (GRAPH_METRIC === 'NET');
  var palette = ['#4f46e5','#10b981','#0ea5e9','#f59e0b','#ec4899','#8b5cf6','#14b8a6','#f97316','#06b6d4','#84cc16','#e11d48','#6366f1'];

  var monthKeys = sortMonthKeysAsc(Object.keys(brandPeriods).filter(function(pk) {
    if (pk.startsWith('FULL_FY::')) return false;
    if (ACTIVE_YEAR2 !== 'ALL') return (brandPeriods[pk] && brandPeriods[pk].year2 === ACTIVE_YEAR2);
    return true;
  }));

  // 1. Month-Wise CY vs LY Comparison
  var c1 = document.getElementById('chartMonthComparison');
  if (c1) {
    var cyVals = monthKeys.map(function(mk) { var g = brandPeriods[mk].grandTotal; return isNet ? g.net : g.qty; });
    var lyVals = monthKeys.map(function(mk) {
      var lk = getLastYearPeriodKey(mk);
      var g = (lk && brandPeriods[lk]) ? brandPeriods[lk].grandTotal : { net: 0, qty: 0 };
      return isNet ? g.net : g.qty;
    });
    var datasets1 = [{
      label: 'Current Year ' + (isNet ? dtMeta.valTitle : 'Qty'),
      data: cyVals,
      backgroundColor: 'rgba(79,70,229,0.85)',
      borderColor: '#4338ca',
      borderWidth: 1.5,
      borderRadius: 6
    }];
    if (compareOn) {
      datasets1.push({
        label: 'Last Year ' + (isNet ? dtMeta.valTitle : 'Qty'),
        data: lyVals,
        backgroundColor: 'rgba(16,185,129,0.75)',
        borderColor: '#059669',
        borderWidth: 1.5,
        borderRadius: 6
      });
    }
    ACTIVE_CHARTS.push(new Chart(c1.getContext('2d'), {
      type: 'bar',
      data: { labels: monthKeys, datasets: datasets1 },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { weight: '700' } } },
          tooltip: {
            callbacks: {
              label: function(ctx) {
                return ctx.dataset.label + ': ' + (isNet ? fmtINR(ctx.parsed.y) : fmtNum(ctx.parsed.y) + ' Qty');
              }
            }
          }
        },
        scales: {
          y: { beginAtZero: true, ticks: { callback: function(v) { return isNet ? fmtShortINR(v) : fmtNum(v); } } }
        }
      }
    }));
  }

  // 2. Manager-Wise Bar Chart
  var c2 = document.getElementById('chartManagerBar');
  if (c2) {
    var mgrs = mData.managers || [];
    var lyMgrMap = {};
    if (lyData && Array.isArray(lyData.managers)) {
      lyData.managers.forEach(function(m) { lyMgrMap[String(m.manager || '').trim().toUpperCase()] = m; });
    }
    var mLabels = mgrs.map(function(m) { return m.manager; });
    var mCy = mgrs.map(function(m) { return isNet ? m.net : m.qty; });
    var mLy = mgrs.map(function(m) {
      var lm = lyMgrMap[String(m.manager || '').trim().toUpperCase()] || { net: 0, qty: 0 };
      return isNet ? lm.net : lm.qty;
    });
    var ds2 = [{ label: 'CY ' + (isNet ? 'Value' : 'Qty'), data: mCy, backgroundColor: '#6366f1', borderRadius: 6 }];
    if (compareOn) ds2.push({ label: 'LY ' + (isNet ? 'Value' : 'Qty'), data: mLy, backgroundColor: '#10b981', borderRadius: 6 });

    ACTIVE_CHARTS.push(new Chart(c2.getContext('2d'), {
      type: 'bar',
      data: { labels: mLabels, datasets: ds2 },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top' },
          tooltip: { callbacks: { label: function(ctx) { return ctx.dataset.label + ': ' + (isNet ? fmtINR(ctx.parsed.y) : fmtNum(ctx.parsed.y) + ' Qty'); } } }
        },
        scales: { y: { beginAtZero: true, ticks: { callback: function(v) { return isNet ? fmtShortINR(v) : fmtNum(v); } } } }
      }
    }));
  }

  // 3. Category / Group 5 Doughnut Chart
  var c3 = document.getElementById('chartCategoryDoughnut');
  if (c3) {
    var g5Hdr = findGroup5HeaderName(mData);
    var chartHdr = ACTIVE_HEADERS_LIST[0] || g5Hdr || (mData.attributes ? Object.keys(mData.attributes)[0] : '');
    var aObj = (chartHdr && mData.attributes && mData.attributes[chartHdr]) ? mData.attributes[chartHdr] : null;
    if (aObj) {
      var selVals = getSelectedSubValuesForHeader(mData, chartHdr);
      var rowsCat = selVals.map(function(v) {
        var mArr = (aObj.totalsMetrics && aObj.totalsMetrics[v]) ? aObj.totalsMetrics[v] : null;
        var val = (isNet && mArr) ? mArr[1] : (aObj.totals[v] || 0);
        return { label: v, val: val };
      }).filter(function(x) { return x.val > 0; }).sort(function(a, b) { return b.val - a.val; });

      var topCats = rowsCat.slice(0, 8);
      if (rowsCat.length > 8) {
        var restSum = rowsCat.slice(8).reduce(function(acc, x) { return acc + x.val; }, 0);
        topCats.push({ label: 'OTHERS', val: restSum });
      }
      var totCat = topCats.reduce(function(acc, x) { return acc + x.val; }, 0) || 1;

      ACTIVE_CHARTS.push(new Chart(c3.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: topCats.map(function(x) { return x.label + ' (' + ((x.val / totCat) * 100).toFixed(1) + '%)'; }),
          datasets: [{ data: topCats.map(function(x) { return x.val; }), backgroundColor: palette, borderWidth: 2, borderColor: '#fff' }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, cutout: '55%',
          plugins: {
            legend: { position: 'right', labels: { boxWidth: 12, font: { size: 11, weight: '600' } } },
            tooltip: {
              callbacks: {
                label: function(ctx) {
                  var useVal = (isNet && aObj.totalsMetrics) ? fmtINR(ctx.parsed) : (fmtNum(ctx.parsed) + ' Qty');
                  return ctx.label + ': ' + useVal;
                }
              }
            }
          }
        }
      }));
    }
  }

  // 4. Top 10 Stores Horizontal Bar Chart
  var c4 = document.getElementById('chartTopStores');
  if (c4) {
    var top10 = (mData.stores || []).slice().sort(function(a, b) { return (isNet ? b.net - a.net : b.qty - a.qty); }).slice(0, 10);
    ACTIVE_CHARTS.push(new Chart(c4.getContext('2d'), {
      type: 'bar',
      data: {
        labels: top10.map(function(s) { return s.party.length > 26 ? s.party.slice(0, 26) + '…' : s.party; }),
        datasets: [{
          label: isNet ? dtMeta.valTitle : 'Qty',
          data: top10.map(function(s) { return isNet ? s.net : s.qty; }),
          backgroundColor: 'rgba(14,165,233,0.85)',
          borderColor: '#0284c7',
          borderWidth: 1,
          borderRadius: 5
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: function(items) { var idx = items[0].dataIndex; return top10[idx] ? top10[idx].party : ''; },
              label: function(ctx) { return (isNet ? fmtINR(ctx.parsed.x) : fmtNum(ctx.parsed.x) + ' Qty'); }
            }
          }
        },
        scales: { x: { beginAtZero: true, ticks: { callback: function(v) { return isNet ? fmtShortINR(v) : fmtNum(v); } } } }
      }
    }));
  }

  // 5. Monthly Discount % & Value Trend Area Chart
  var c5 = document.getElementById('chartDiscountTrend');
  if (c5) {
    var discPcts = monthKeys.map(function(mk) { return brandPeriods[mk].grandTotal.discPct || 0; });
    var netVals = monthKeys.map(function(mk) { return brandPeriods[mk].grandTotal.net || 0; });
    ACTIVE_CHARTS.push(new Chart(c5.getContext('2d'), {
      type: 'line',
      data: {
        labels: monthKeys,
        datasets: [
          {
            label: 'Discount %',
            data: discPcts,
            yAxisID: 'yPct',
            borderColor: '#e11d48',
            backgroundColor: 'rgba(225,29,72,0.12)',
            fill: true,
            tension: 0.35,
            borderWidth: 2.5,
            pointRadius: 4
          },
          {
            label: dtMeta.valTitle + ' (₹)',
            data: netVals,
            yAxisID: 'yVal',
            borderColor: '#4f46e5',
            backgroundColor: 'rgba(79,70,229,0.08)',
            fill: false,
            tension: 0.35,
            borderWidth: 2,
            borderDash: [5, 4],
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top' },
          tooltip: {
            callbacks: {
              label: function(ctx) {
                return ctx.datasetIndex === 0 ? ('Discount %: ' + ctx.parsed.y + '%') : (ctx.dataset.label + ': ' + fmtINR(ctx.parsed.y));
              }
            }
          }
        },
        scales: {
          yPct: { type: 'linear', position: 'left', beginAtZero: true, ticks: { callback: function(v) { return v + '%'; } } },
          yVal: { type: 'linear', position: 'right', beginAtZero: true, grid: { drawOnChartArea: false }, ticks: { callback: function(v) { return fmtShortINR(v); } } }
        }
      }
    }));
  }
}

function renderApp() {
  var app = document.getElementById('app');
  var linkId = getQueryId();
  var linksMap = (LIVE_PAYLOAD && LIVE_PAYLOAD.links) || {};
  ACTIVE_LINK = linkId ? linksMap[linkId] : Object.values(linksMap)[0];

  if (!ACTIVE_LINK) {
    app.innerHTML = '<div class="lock-screen"><h2>🔒 Invalid Link</h2><p style="color:#64748b;font-size:13px;">Yeh Live Report Link valid nahi hai ya delete ho chuka hai.</p></div>';
    return;
  }
  if (!ACTIVE_LINK.active) {
    app.innerHTML = '<div class="lock-screen"><h2>🚫 Access Disabled</h2><p style="color:#dc2626;font-weight:700;font-size:13px;">Admin ne is Live Report Link ka access band (Revoke) kar diya hai.</p></div>';
    return;
  }
  if (ACTIVE_LINK.expiresAt && new Date(ACTIVE_LINK.expiresAt).getTime() < Date.now()) {
    app.innerHTML = '<div class="lock-screen"><h2>⏰ Link Expired</h2><p style="color:#b91c1c;font-weight:700;font-size:13px;">Is Live Report Link ka valid time (' + escHtml(ACTIVE_LINK.validityLabel) + ') khatam ho chuka hai.</p></div>';
    return;
  }
  if (ACTIVE_LINK.pin && !PIN_UNLOCKED) {
    app.innerHTML = '<div class="lock-screen"><h2>🔐 PIN Protected Report</h2><p style="color:#475569;font-size:13px;"><b>' + escHtml(ACTIVE_LINK.title) + '</b> dekhne ke liye Access PIN daalein:</p><input id="viewerPinInp" type="password" placeholder="Enter PIN" style="padding:10px;width:180px;text-align:center;font-size:16px;font-weight:800;border:2px solid #4f46e5;border-radius:8px;margin:10px 0;"><br><button onclick="verifyPin()" style="background:#4f46e5;color:#fff;border:none;padding:10px 22px;border-radius:8px;font-weight:700;cursor:pointer;">🔓 Unlock Report</button></div>';
    return;
  }

  var rights = ACTIVE_LINK.rights || {
    showGrandTotal: true, showManagers: true, showStores: true, showPending: true,
    showMrpAndDisc: true, showYear2: false, allowCompareLY: false, showHeaderBreakdown: false
  };

  var allowedHeaders = (rights.showHeaderBreakdown && Array.isArray(ACTIVE_LINK.allowedHeaders)) ? ACTIVE_LINK.allowedHeaders : [];
  if (!HEADER_DEFAULT_INIT) {
    HEADER_DEFAULT_INIT = true;
    if (ACTIVE_LINK.defaultHeader && allowedHeaders.includes(ACTIVE_LINK.defaultHeader)) {
      ACTIVE_HEADERS_LIST = [ACTIVE_LINK.defaultHeader];
    }
  }
  ACTIVE_HEADERS_LIST = ACTIVE_HEADERS_LIST.filter(function(h) { return allowedHeaders.includes(h); });

  var allowedDataTypes = (Array.isArray(ACTIVE_LINK.dataTypes) && ACTIVE_LINK.dataTypes.length > 0) ? ACTIVE_LINK.dataTypes : ['TERTIARY'];
  if (!ACTIVE_DATA_TYPE || !allowedDataTypes.includes(ACTIVE_DATA_TYPE)) ACTIVE_DATA_TYPE = allowedDataTypes[0];

  var activeBucket = getActiveDatasetBucket();
  var allowedBrands = (Array.isArray(ACTIVE_LINK.brands) && ACTIVE_LINK.brands.length > 0) ? ACTIVE_LINK.brands : Object.keys(activeBucket);
  if (!ACTIVE_BRAND || !allowedBrands.includes(ACTIVE_BRAND)) ACTIVE_BRAND = allowedBrands[0] || 'ARROW';

  var brandPeriods = activeBucket[ACTIVE_BRAND] || {};
  var allPeriodKeys = Object.keys(brandPeriods);

  var fySet = new Set();
  allPeriodKeys.forEach(function(pk) {
    var y2 = brandPeriods[pk] && brandPeriods[pk].year2;
    if (y2) fySet.add(y2);
  });
  var availYear2 = Array.from(fySet).sort().reverse();
  if (!rights.showYear2) ACTIVE_YEAR2 = 'ALL';
  else if (ACTIVE_YEAR2 !== 'ALL' && !fySet.has(ACTIVE_YEAR2)) ACTIVE_YEAR2 = availYear2[0] || 'ALL';

  var availMonths = sortMonthKeysDesc(allPeriodKeys.filter(function(pk) {
    if (ACTIVE_YEAR2 === 'ALL') return !pk.startsWith('FULL_FY::');
    var y2 = brandPeriods[pk] && brandPeriods[pk].year2;
    return y2 === ACTIVE_YEAR2;
  }));

  if (!ACTIVE_MONTH || !availMonths.includes(ACTIVE_MONTH)) {
    ACTIVE_MONTH = (ACTIVE_LINK.defaultMonth && availMonths.includes(ACTIVE_LINK.defaultMonth)) ? ACTIVE_LINK.defaultMonth : (availMonths[0] || '');
  }

  var dtMeta = TYPE_META[ACTIVE_DATA_TYPE] || { label: ACTIVE_DATA_TYPE, valTitle: 'Net Value' };
  var gStatus = LIVE_PAYLOAD.globalStatus || { status: 'UPDATING', statusNote: '' };
  var effStatus = (ACTIVE_LINK.statusOverride && ACTIVE_LINK.statusOverride !== 'GLOBAL') ? ACTIVE_LINK.statusOverride : gStatus.status;
  var stClass = effStatus === 'COMPLETED' ? 'st-completed' : (effStatus === 'PARTIAL' ? 'st-partial' : 'st-updating');
  var stText  = effStatus === 'COMPLETED' ? '✅ STATUS: COMPLETED & UPDATED' : (effStatus === 'PARTIAL' ? '🟠 STATUS: PARTIALLY UPDATED' : '🟡 STATUS: LIVE UPDATING IN PROGRESS');

  var mData = brandPeriods[ACTIVE_MONTH] || { grandTotal: { stores: 0, pendingStores: 0, qty: 0, mrp: 0, net: 0, disc: 0, discPct: 0 }, managers: [], stores: [], pending: [], attributes: {} };
  var gt = mData.grandTotal;

  var compareOn = !!(rights.allowCompareLY && COMPARE_LY_ENABLED);
  var lyPeriodKey = compareOn ? getLastYearPeriodKey(ACTIVE_MONTH) : '';
  var lyData = (compareOn && lyPeriodKey && brandPeriods[lyPeriodKey]) ? brandPeriods[lyPeriodKey] : null;
  var lyGt = lyData ? lyData.grandTotal : { qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0 };
  var lyMgrMap = {};
  if (lyData && Array.isArray(lyData.managers)) {
    lyData.managers.forEach(function(m) { lyMgrMap[String(m.manager || '').trim().toUpperCase()] = m; });
  }

  // =========================================================================
  // POINT 1 & POINT 2: COMPUTE GROUP 5 SELECTED + (PROMO) DIFF + MANUAL HEADERS
  // =========================================================================
  var g5Header = findGroup5HeaderName(mData);
  var g5SelectedVals = g5Header ? getSelectedSubValuesForHeader(mData, g5Header) : [];
  var g5Cy = g5Header ? computeSelectedHeaderMetrics(mData, g5Header, g5SelectedVals) : null;
  var g5Ly = (g5Header && lyData) ? computeSelectedHeaderMetrics(lyData, g5Header, g5SelectedVals) : { qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0 };
  if (!g5Ly) g5Ly = { qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0 };

  var mainQty  = g5Cy ? g5Cy.qty : gt.qty;
  var mainNet  = (g5Cy && g5Cy.hasFullMetrics) ? g5Cy.net : gt.net;
  var mainMrp  = (g5Cy && g5Cy.hasFullMetrics) ? g5Cy.mrp : gt.mrp;
  var mainDisc = (g5Cy && g5Cy.hasFullMetrics) ? g5Cy.disc : gt.disc;
  var mainDiscPct = (g5Cy && g5Cy.hasFullMetrics) ? g5Cy.discPct : gt.discPct;

  var promoQty  = gt.qty - mainQty;
  var promoNet  = gt.net - mainNet;
  var promoMrp  = gt.mrp - mainMrp;
  var promoDisc = gt.disc - mainDisc;

  var mainLyQty  = g5Header ? g5Ly.qty : lyGt.qty;
  var mainLyNet  = (g5Header && g5Ly.hasFullMetrics) ? g5Ly.net : (g5Header ? 0 : lyGt.net);
  var mainLyMrp  = (g5Header && g5Ly.hasFullMetrics) ? g5Ly.mrp : (g5Header ? 0 : lyGt.mrp);
  var mainLyDisc = (g5Header && g5Ly.hasFullMetrics) ? g5Ly.disc : (g5Header ? 0 : lyGt.disc);

  // Manual selected headers (other than Group 5) shown separately inside the 4 KPI boxes!
  var manualHeaderMetricsList = [];
  if (rights.showHeaderBreakdown && ACTIVE_HEADERS_LIST.length > 0) {
    ACTIVE_HEADERS_LIST.forEach(function(hName) {
      if (hName === g5Header) return;
      var selV = getSelectedSubValuesForHeader(mData, hName);
      var met = computeSelectedHeaderMetrics(mData, hName, selV);
      if (met) manualHeaderMetricsList.push({ header: hName, count: selV.length, met: met });
    });
  }

  function buildManualStripHtml(metricKey) {
    if (manualHeaderMetricsList.length === 0) return '';
    return '<div class="kpi-manual-strip">' + manualHeaderMetricsList.map(function(item) {
      var valTxt = '';
      if (metricKey === 'qty') valTxt = fmtNum(item.met.qty);
      else if (metricKey === 'net') valTxt = item.met.hasFullMetrics ? fmtINR(item.met.net) : '-';
      else if (metricKey === 'mrp') valTxt = item.met.hasFullMetrics ? fmtINR(item.met.mrp) : '-';
      else if (metricKey === 'disc') valTxt = item.met.hasFullMetrics ? (fmtINR(item.met.disc) + ' (' + item.met.discPct + '%)') : '-';
      return '<div class="kpi-manual-row"><span style="color:#ddd6fe; font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="' + escHtml(item.header) + '">📌 ' + escHtml(item.header) + '</span><b style="color:#ffffff; flex-shrink:0;">' + valTxt + '</b></div>';
    }).join('') + '</div>';
  }

  // =========================================================================
  // POINT 2: MULTI-HEADER GRID VIEW (RENDER ALL TICKED HEADERS SIMULTANEOUSLY!)
  // =========================================================================
  var headerBreakdownBarHtml = '';
  if (rights.showHeaderBreakdown && allowedHeaders.length > 0) {
    var multiHeaderPillsHtml = `
      <div class="multi-hdr-grid">
        ${allowedHeaders.map(function(h) {
          var isAdded = ACTIVE_HEADERS_LIST.includes(h);
          return `<label style="display:flex; align-items:center; gap:6px; width:100%; min-width:0; padding:5px 9px; border-radius:7px; font-size:11px; font-weight:700; cursor:pointer; border:1.5px solid ${isAdded ? '#6d28d9' : '#cbd5e1'}; background:${isAdded ? '#ede9fe' : '#ffffff'}; color:${isAdded ? '#4c1d95' : '#475569'};">
            <input type="checkbox" ${isAdded ? 'checked' : ''} onchange="toggleAdditionalHeaderColumn('${escJs(h)}', this.checked)" style="margin:0; flex-shrink:0; accent-color:#6d28d9;">
            <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escHtml(h)}">📌 ${escHtml(h)}</span>
          </label>`;
        }).join('')}
      </div>
    `;

    // Render sub-option grid for EVERY ticked header in ACTIVE_HEADERS_LIST!
    var allSelectedHeadersBoxesHtml = ACTIVE_HEADERS_LIST.map(function(hName) {
      var attrObj = (mData.attributes && mData.attributes[hName]) ? mData.attributes[hName] : null;
      var permittedVals = getAdminPermittedSubValues(mData, hName);
      if (!attrObj || permittedVals.length === 0) {
        return `<div class="hdr-subbox-card"><div style="font-size:12px; font-weight:800; color:#4c1d95;">📌 ${escHtml(hName)} <span style="color:#b45309; font-weight:600; font-size:11px;">(Is period mein data available nahi hai)</span></div></div>`;
      }
      var unchk = UNCHECKED_ATTR_VALS[hName] || new Set();
      var qAttr = (ATTR_VAL_SEARCH_MAP[hName] || '').trim().toLowerCase();
      var missQty = permittedVals.includes('(ENTER ATTRIBUTES)') ? (attrObj.totals['(ENTER ATTRIBUTES)'] || 0) : 0;
      var tickedCount = permittedVals.filter(function(v) { return !unchk.has(v); }).length;

      return `
        <div class="hdr-subbox-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span style="font-size:12px; font-weight:800; color:#4c1d95;">📌 ${escHtml(hName)} <span style="background:#ede9fe; color:#6d28d9; padding:2px 7px; border-radius:99px; font-size:10.5px;">${tickedCount}/${permittedVals.length} Ticked</span></span>
              <input type="text" data-subsearch-hdr="${escHtml(hName)}" value="${escHtml(ATTR_VAL_SEARCH_MAP[hName] || '')}" oninput="onHeaderSubSearchTyped('${escJs(hName)}', this.value)" placeholder="🔍 Search inside ${escHtml(hName)}..." style="padding:5px 9px; border:1px solid #a78bfa; border-radius:6px; font-size:11.5px; font-weight:600; width:230px; max-width:100%; background:#faf5ff;">
            </div>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <button onclick="setAllAttrSubVals('${escJs(hName)}', true)" style="background:#7c3aed;color:#fff;border:none;padding:4px 9px;border-radius:6px;font-size:10.5px;font-weight:700;cursor:pointer;">☑️ Tick All (${permittedVals.length})</button>
              <button onclick="setAllAttrSubVals('${escJs(hName)}', false)" style="background:#64748b;color:#fff;border:none;padding:4px 9px;border-radius:6px;font-size:10.5px;font-weight:700;cursor:pointer;">⬜ Untick All</button>
              ${missQty > 0 ? `<button onclick="showOnlyMissingAttrVal('${escJs(hName)}')" style="background:#dc2626;color:#fff;border:none;padding:4px 9px;border-radius:6px;font-size:10.5px;font-weight:700;cursor:pointer;">⚠️ Only (ENTER ATTRIBUTES): ${fmtNum(missQty)}</button>` : ''}
            </div>
          </div>
          <div class="attr-chips-grid">
            ${permittedVals.filter(function(v) { return !qAttr || v.toLowerCase().includes(qAttr); }).map(function(v) {
              var isChk = !unchk.has(v);
              var isMiss = (v === '(ENTER ATTRIBUTES)');
              var tQty = attrObj.totals[v] || 0;
              return `<label class="attr-chip ${isMiss ? 'missing' : (isChk ? 'checked' : '')}">
                <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                  <input type="checkbox" ${isChk ? 'checked' : ''} onchange="toggleAttrSubVal('${escJs(hName)}', '${escJs(v)}', this.checked)" style="margin:0; flex-shrink:0; accent-color:${isMiss ? '#dc2626' : '#7c3aed'};">
                  <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escHtml(v)}">${isMiss ? '⚠️ ' + escHtml(v) : escHtml(v)}</span>
                </div>
                <span style="background:${isMiss ? '#dc2626' : '#6d28d9'}; color:#fff; padding:1px 6px; border-radius:4px; font-size:10.5px; font-weight:700; flex-shrink:0;">${fmtNum(tQty)}</span>
              </label>`;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');

    headerBreakdownBarHtml = `
      <div class="attr-bar">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span style="font-size:13px; font-weight:800; color:#4c1d95;">🧩 Header Qty Breakdown (Multi-Header Grid View):</span>
            <select class="ctrl-select" style="border-color:#7c3aed; color:#4c1d95;" onchange="onSelectPrimaryHeader(this.value)">
              <option value="">-- Clear / Add Header --</option>
              ${allowedHeaders.map(function(h) {
                return `<option value="${escHtml(h)}">➕ ${escHtml(h)}</option>`;
              }).join('')}
            </select>
          </div>
          <span style="font-size:11.5px; font-weight:600; color:#6d28d9;">
            ${ACTIVE_HEADERS_LIST.length > 0 ? ('Showing <b>' + ACTIVE_HEADERS_LIST.length + '</b> Selected Header(s) simultaneously • Table mein <b>[ + ]</b> par click karke details dekhein') : 'Koi bhi 1 ya zyada Headers tick karein'}
          </span>
        </div>
        ${multiHeaderPillsHtml}
        ${allSelectedHeadersBoxesHtml}
      </div>
    `;
  }

  // =========================================================================
  // POINT 3: MANAGER-WISE SUMMARY (WITH TOTAL ROW + BOTH QTY & VALUE GROWTH %)
  // =========================================================================
  var activeHeaders = rights.showHeaderBreakdown ? ACTIVE_HEADERS_LIST : [];
  var mgrCompactThs = activeHeaders.map(function(hName) {
    var mgrs = mData.managers || [];
    var allOpen = mgrs.length > 0 && mgrs.every(function(m) { return EXPANDED_MGR_KEYS.has(hName + '||' + m.manager); });
    return '<th class="attr-compact-th">' +
      '<span>📌 ' + escHtml(hName) + '</span>' +
      '<button type="button" class="plus-hdr-btn" onclick="toggleAllMgrExpandForHeader(\'' + escJs(hName) + '\')" title="' + (allOpen ? 'Collapse All Managers' : 'Expand All Managers') + '">' + (allOpen ? '−' : '+') + '</button>' +
    '</th>';
  }).join('');

  var storeCompactThs = activeHeaders.map(function(hName) {
    var filteredS = (mData.stores || []).filter(function(s) {
      return !SEARCH_Q || s.party.toLowerCase().includes(SEARCH_Q) || s.manager.toLowerCase().includes(SEARCH_Q);
    });
    var allOpen = filteredS.length > 0 && filteredS.every(function(s) { return EXPANDED_STORE_KEYS.has(hName + '||' + s.party); });
    return '<th class="attr-compact-th">' +
      '<span>📌 ' + escHtml(hName) + '</span>' +
      '<button type="button" class="plus-hdr-btn" onclick="toggleAllStoreExpandForHeader(\'' + escJs(hName) + '\')" title="' + (allOpen ? 'Collapse All Stores' : 'Expand All Stores') + '">' + (allOpen ? '−' : '+') + '</button>' +
    '</th>';
  }).join('');

  var lyHeaderThs = compareOn
    ? '<th class="ly-th">LY Qty (' + escHtml(lyPeriodKey.replace('FULL_FY::','FY ')) + ')</th><th class="ly-th">Qty Growth %</th><th class="ly-th">LY ' + escHtml(dtMeta.valTitle) + '</th><th class="ly-th">Val Growth %</th>'
    : '';

  var mgrTotalCols = 4 + activeHeaders.length + (compareOn ? 4 : 0) + (rights.showMrpAndDisc ? 2 : 0);
  var mgrSumStores = 0, mgrSumQty = 0, mgrSumNet = 0, mgrSumMrp = 0, mgrSumDisc = 0, mgrSumLyQty = 0, mgrSumLyNet = 0;
  var mgrSumHdrs = {};
  activeHeaders.forEach(function(h) { mgrSumHdrs[h] = 0; });

  var managerRowsHtml = (mData.managers || []).map(function(m) {
    var lyM = lyMgrMap[String(m.manager || '').trim().toUpperCase()] || { qty: 0, net: 0 };
    mgrSumStores += m.stores; mgrSumQty += m.qty; mgrSumNet += m.net;
    mgrSumMrp += m.mrp; mgrSumDisc += m.disc; mgrSumLyQty += lyM.qty; mgrSumLyNet += lyM.net;

    var compactTds = '';
    var drawersHtml = [];

    activeHeaders.forEach(function(hName) {
      var subVals = getSelectedSubValuesForHeader(mData, hName);
      var byMgr = (mData.attributes && mData.attributes[hName]) ? (mData.attributes[hName].byManager || {}) : {};
      var mAttrMap = byMgr[m.manager] || {};

      var sumQty = 0, nonZeroCnt = 0;
      subVals.forEach(function(sv) {
        var qv = Number(mAttrMap[sv] || 0);
        if (qv > 0) { sumQty += qv; nonZeroCnt++; }
      });
      mgrSumHdrs[hName] += sumQty;

      var expKey = hName + '||' + m.manager;
      var isOpen = EXPANDED_MGR_KEYS.has(expKey);
      var clickJs = "toggleMgrExpand('" + escJs(hName) + "','" + escJs(m.manager) + "')";

      compactTds += '<td style="text-align:center; border-left:1px solid #ede9fe; border-right:1px solid #ede9fe; background:#fcfaff;">' +
        '<button type="button" class="plus-cell-btn ' + (isOpen ? 'open' : '') + '" onclick="' + clickJs + '">' +
          '<span class="plus-icon-badge">' + (isOpen ? '−' : '+') + '</span>' +
          '<span>' + fmtNum(sumQty) + ' Qty</span>' +
          '<span style="font-size:10.5px; opacity:0.8;">(' + nonZeroCnt + ')</span>' +
        '</button>' +
      '</td>';

      if (isOpen) {
        var titleLeft = '<span>👨‍💼 Manager: <b>' + escHtml(m.manager) + '</b></span><span style="color:#475569;">|</span><span style="font-size:11.5px; color:#475569;">Stores: <b>' + m.stores + '</b></span>';
        drawersHtml.push(buildCompactDrawerHtml(titleLeft, hName, subVals, mAttrMap, sumQty, clickJs));
      }
    });

    var mainRow = `<tr>
      <td><b>${escHtml(m.manager)}</b></td>
      <td class="num">${m.stores}</td>
      ${compactTds}
      <td class="num"><b>${fmtNum(m.qty)}</b></td>
      <td class="num" style="color:#0284c7;"><b>${fmtINR(m.net)}</b></td>
      ${compareOn ? `<td class="ly-td">${fmtNum(lyM.qty)}</td><td class="num">${calcGrowthBadgeHtml(m.qty, lyM.qty)}</td><td class="ly-td">${fmtINR(lyM.net)}</td><td class="num">${calcGrowthBadgeHtml(m.net, lyM.net)}</td>` : ''}
      ${rights.showMrpAndDisc ? `<td class="num">${fmtINR(m.mrp)}</td><td class="num" style="color:#dc2626; font-weight:700;">${m.discPct}%</td>` : ''}
    </tr>`;

    if (drawersHtml.length > 0) {
      return mainRow + '<tr class="expand-drawer-row"><td colspan="' + mgrTotalCols + '"><div style="display:flex; flex-direction:column; gap:8px;">' + drawersHtml.join('') + '</div></td></tr>';
    }
    return mainRow;
  }).join('') || '<tr><td colspan="' + mgrTotalCols + '" style="text-align:center;color:#64748b;padding:18px;">No manager data available for this selection.</td></tr>';

  var mgrTotalDiscPct = mgrSumMrp > 0 ? ((mgrSumDisc / mgrSumMrp) * 100).toFixed(2) : '0.00';
  var managerTotalRowHtml = (mData.managers && mData.managers.length > 0) ? `
    <tr class="total-row">
      <td>TOTAL</td>
      <td class="num">${mgrSumStores}</td>
      ${activeHeaders.map(function(h) { return '<td style="text-align:center;">' + fmtNum(mgrSumHdrs[h]) + ' Qty</td>'; }).join('')}
      <td class="num">${fmtNum(mgrSumQty)}</td>
      <td class="num" style="color:#0369a1;">${fmtINR(mgrSumNet)}</td>
      ${compareOn ? `<td class="num">${fmtNum(mgrSumLyQty)}</td><td class="num">${calcGrowthBadgeHtml(mgrSumQty, mgrSumLyQty)}</td><td class="num">${fmtINR(mgrSumLyNet)}</td><td class="num">${calcGrowthBadgeHtml(mgrSumNet, mgrSumLyNet)}</td>` : ''}
      ${rights.showMrpAndDisc ? `<td class="num">${fmtINR(mgrSumMrp)}</td><td class="num" style="color:#dc2626;">${mgrTotalDiscPct}%</td>` : ''}
    </tr>
  ` : '';

  // =========================================================================
  // RENDER FULL PAGE
  // =========================================================================
  app.innerHTML = `
    <div class="top-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">
        <div>
          <div style="font-size:19px; font-weight:800; letter-spacing:-0.02em;">📊 ${escHtml(ACTIVE_LINK.title)}</div>
          <div style="font-size:12px; color:#cbd5e1; margin-top:4px; font-weight:500;">🕒 Last Live Update: <b style="color:#ffffff;">${escHtml(LIVE_PAYLOAD.generatedAtHuman)}</b> ${ACTIVE_LINK.validityLabel ? (' | ⏳ Valid Till: <b style="color:#ffffff;">' + escHtml(ACTIVE_LINK.validityLabel) + '</b>') : ''}</div>
        </div>
        <div style="display:flex; flex-direction:column; align-items:flex-end; gap:8px;">
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="status-pill ${stClass}">${stText}</span>
            <button onclick="manualRefreshClick()" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.3);padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;">🔄 Refresh Live</button>
            <span class="timer-pill" title="Auto-refreshes every 30 seconds">⏱️ <span id="liveTimerText">${TIMER_SECONDS}s</span></span>
          </div>
          <!-- POINT 5: GRAPH / TABLE VIEW SWITCHER (IN RED BOX SPOT) -->
          <div class="view-switch-bar">
            <button type="button" class="view-switch-btn ${VIEW_MODE === 'TABLE' ? 'active' : ''}" onclick="VIEW_MODE='TABLE'; destroyActiveCharts(); renderApp();">📋 Data Table View</button>
            <button type="button" class="view-switch-btn ${VIEW_MODE === 'GRAPHS' ? 'active' : ''}" onclick="VIEW_MODE='GRAPHS'; renderApp();">📊 Visual Graph Dashboard</button>
          </div>
        </div>
      </div>
      ${gStatus.statusNote ? `<div style="margin-top:6px; font-size:12.5px; color:#fde68a; font-weight:600;">💬 Note: ${escHtml(gStatus.statusNote)}</div>` : ''}

      <div class="tab-row" style="margin-top:11px; padding-top:10px; border-top:1px solid rgba(255,255,255,0.14);">
        ${allowedDataTypes.map(function(dk) {
          var lbl = (TYPE_META[dk] && TYPE_META[dk].label) || dk;
          return `<button class="dtype-btn ${dk === ACTIVE_DATA_TYPE ? 'active' : ''}" onclick="ACTIVE_DATA_TYPE='${dk}'; ACTIVE_MONTH=''; renderApp();">${lbl}</button>`;
        }).join('')}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:10px;">
        <div class="tab-row">
          ${allowedBrands.map(function(b) {
            return `<button class="brand-btn ${b === ACTIVE_BRAND ? 'active' : ''}" onclick="ACTIVE_BRAND='${b}'; ACTIVE_MONTH=''; renderApp();">${escHtml(b)}</button>`;
          }).join('')}
        </div>

        <div class="tab-row">
          ${rights.showYear2 ? `
            <select class="ctrl-select" style="border-color:#f59e0b; background:#fffbeb; color:#92400e;" onchange="ACTIVE_YEAR2=this.value; ACTIVE_MONTH=''; renderApp();">
              <option value="ALL" ${ACTIVE_YEAR2 === 'ALL' ? 'selected' : ''}>📅 Year 2: All FY</option>
              ${availYear2.map(function(y) { return `<option value="${escHtml(y)}" ${y === ACTIVE_YEAR2 ? 'selected' : ''}>📅 FY ${escHtml(y)}</option>`; }).join('')}
            </select>
          ` : ''}

          <select class="ctrl-select" onchange="ACTIVE_MONTH=this.value; renderApp();">
            ${availMonths.map(function(m) {
              return `<option value="${escHtml(m)}" ${m === ACTIVE_MONTH ? 'selected' : ''}>${getPeriodDisplayLabel(m)}</option>`;
            }).join('') || '<option>No Data</option>'}
          </select>

          ${rights.allowCompareLY ? `
            <label class="compare-pill ${COMPARE_LY_ENABLED ? '' : 'off'}" title="Compare with Last Year Same Month (${escHtml(getLastYearPeriodKey(ACTIVE_MONTH))}) & Growth %">
              <input type="checkbox" ${COMPARE_LY_ENABLED ? 'checked' : ''} onchange="COMPARE_LY_ENABLED=this.checked; renderApp();" style="margin:0; width:14px; height:14px; accent-color:#10b981; cursor:pointer;">
              <span>📊 Compare LY</span>
            </label>
          ` : ''}

          ${rights.allowDownload ? `<button onclick="downloadLiveCsv()" style="background:#10b981;color:#fff;border:none;padding:7px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;">📥 CSV</button>` : ''}
        </div>
      </div>
    </div>

    ${rights.showGrandTotal ? `
      <div class="grand-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="font-size:15.5px; font-weight:800; letter-spacing:-0.01em;">🏆 ${dtMeta.label} — ${escHtml(ACTIVE_BRAND)} (${gt.stores} Updated Stores${gt.pendingStores > 0 ? ' | ' + gt.pendingStores + ' Pending' : ''})</div>
          <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
            <span style="background:#10b981; color:#fff; padding:4px 10px; border-radius:8px; font-size:11.5px; font-weight:700;">${getPeriodDisplayLabel(ACTIVE_MONTH)}</span>
            ${compareOn ? `<span style="background:rgba(255,255,255,0.14); color:#fde68a; padding:4px 10px; border-radius:8px; font-size:11.5px; font-weight:700;">vs LY: ${escHtml(lyPeriodKey.replace('FULL_FY::','FY ') || '-')}</span>` : ''}
          </div>
        </div>

        <!-- POINT 1: 4 SPLIT KPI BOXES (LEFT = GROUP 5 + PROMO, RIGHT WHITE BOX = FULL TOTAL + LY) -->
        <div class="kpi-grid">
          <!-- BOX 1: TOTAL QTY -->
          <div class="kpi-box">
            <div class="kpi-split">
              <div class="kpi-left">
                <div>
                  <div class="kpi-lbl">TOTAL QTY ${g5Header ? '(GRP 5)' : ''}</div>
                  <div class="kpi-val" style="color:#ffffff;">${fmtNum(mainQty)}</div>
                  <div class="kpi-promo">(PROMO): ${fmtNum(promoQty)}</div>
                </div>
                ${compareOn ? `<div class="kpi-sub"><span>LY: ${fmtNum(mainLyQty)}</span> ${calcGrowthBadgeHtml(mainQty, mainLyQty)}</div>` : ''}
              </div>
              <div class="kpi-white-box">
                <div>
                  <div class="kpi-lbl" style="color:#e2e8f0;">FULL TOTAL QTY</div>
                  <div class="kpi-val-sm" style="color:#ffffff;">${fmtNum(gt.qty)}</div>
                </div>
                ${compareOn ? `<div class="kpi-sub"><span>LY: ${fmtNum(lyGt.qty)}</span> ${calcGrowthBadgeHtml(gt.qty, lyGt.qty)}</div>` : ''}
              </div>
            </div>
            ${buildManualStripHtml('qty')}
          </div>

          <!-- BOX 2: TERTIARY NET VALUE -->
          <div class="kpi-box">
            <div class="kpi-split">
              <div class="kpi-left">
                <div>
                  <div class="kpi-lbl">${escHtml(dtMeta.valTitle)} ${g5Header ? '(GRP 5)' : ''}</div>
                  <div class="kpi-val" style="color:#38bdf8;">${fmtINR(mainNet)}</div>
                  <div class="kpi-promo">(PROMO): ${fmtINR(promoNet)}</div>
                </div>
                ${compareOn ? `<div class="kpi-sub"><span>LY: ${fmtINR(mainLyNet)}</span> ${calcGrowthBadgeHtml(mainNet, mainLyNet)}</div>` : ''}
              </div>
              <div class="kpi-white-box">
                <div>
                  <div class="kpi-lbl" style="color:#e2e8f0;">FULL NET VALUE</div>
                  <div class="kpi-val-sm" style="color:#38bdf8;">${fmtINR(gt.net)}</div>
                </div>
                ${compareOn ? `<div class="kpi-sub"><span>LY: ${fmtINR(lyGt.net)}</span> ${calcGrowthBadgeHtml(gt.net, lyGt.net)}</div>` : ''}
              </div>
            </div>
            ${buildManualStripHtml('net')}
          </div>

          ${rights.showMrpAndDisc ? `
            <!-- BOX 3: TOTAL MRP -->
            <div class="kpi-box">
              <div class="kpi-split">
                <div class="kpi-left">
                  <div>
                    <div class="kpi-lbl">TOTAL MRP ${g5Header ? '(GRP 5)' : ''}</div>
                    <div class="kpi-val" style="color:#fbbf24;">${fmtINR(mainMrp)}</div>
                    <div class="kpi-promo">(PROMO): ${fmtINR(promoMrp)}</div>
                  </div>
                  ${compareOn ? `<div class="kpi-sub"><span>LY: ${fmtINR(mainLyMrp)}</span> ${calcGrowthBadgeHtml(mainMrp, mainLyMrp)}</div>` : ''}
                </div>
                <div class="kpi-white-box">
                  <div>
                    <div class="kpi-lbl" style="color:#e2e8f0;">FULL TOTAL MRP</div>
                    <div class="kpi-val-sm" style="color:#fbbf24;">${fmtINR(gt.mrp)}</div>
                  </div>
                  ${compareOn ? `<div class="kpi-sub"><span>LY: ${fmtINR(lyGt.mrp)}</span> ${calcGrowthBadgeHtml(gt.mrp, lyGt.mrp)}</div>` : ''}
                </div>
              </div>
              ${buildManualStripHtml('mrp')}
            </div>

            <!-- BOX 4: DISCOUNT -->
            <div class="kpi-box">
              <div class="kpi-split">
                <div class="kpi-left">
                  <div>
                    <div class="kpi-lbl">DISCOUNT ${g5Header ? '(GRP 5)' : ''}</div>
                    <div class="kpi-val" style="color:#fb7185;">${fmtINR(mainDisc)} <span style="font-size:12.5px; font-weight:700;">(${mainDiscPct}%)</span></div>
                    <div class="kpi-promo">(PROMO): ${fmtINR(promoDisc)}</div>
                  </div>
                  ${compareOn ? `<div class="kpi-sub"><span>LY: ${fmtINR(mainLyDisc)}</span> ${calcGrowthBadgeHtml(mainDisc, mainLyDisc)}</div>` : ''}
                </div>
                <div class="kpi-white-box">
                  <div>
                    <div class="kpi-lbl" style="color:#e2e8f0;">FULL DISCOUNT</div>
                    <div class="kpi-val-sm" style="color:#fb7185;">${fmtINR(gt.disc)} <span style="font-size:11.5px; font-weight:700;">(${gt.discPct}%)</span></div>
                  </div>
                  ${compareOn ? `<div class="kpi-sub"><span>LY: ${fmtINR(lyGt.disc)}</span> ${calcGrowthBadgeHtml(gt.disc, lyGt.disc)}</div>` : ''}
                </div>
              </div>
              ${buildManualStripHtml('disc')}
            </div>
          ` : ''}
        </div>
      </div>
    ` : ''}

    ${VIEW_MODE === 'GRAPHS' ? buildGraphDashboardHtml(brandPeriods, mData, dtMeta, rights, compareOn) : `
      ${headerBreakdownBarHtml}

      ${rights.showManagers ? `
        <div class="section-card">
          <div style="font-size:14.5px; font-weight:800; color:#1e1b4b; margin-bottom:10px; letter-spacing:-0.01em;">👨‍💼 MANAGER-WISE SUMMARY (${(mData.managers || []).length})</div>
          <div class="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Manager</th>
                  <th class="num">Stores</th>
                  ${mgrCompactThs}
                  <th class="num">Qty</th>
                  <th class="num">${escHtml(dtMeta.valTitle)}</th>
                  ${lyHeaderThs}
                  ${rights.showMrpAndDisc ? '<th class="num">MRP</th><th class="num">Dis %</th>' : ''}
                </tr>
              </thead>
              <tbody>${managerRowsHtml}${managerTotalRowHtml}</tbody>
            </table>
          </div>
        </div>
      ` : ''}

      ${rights.showStores ? `
        <div class="section-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <div style="font-size:14.5px; font-weight:800; color:#0f172a; letter-spacing:-0.01em;">🏪 INDIVIDUAL STORE DATA <span id="liveStoreCountBadge">(${(mData.stores || []).length} Stores)</span></div>
            <input id="liveStoreSearch" type="text" value="${escHtml(SEARCH_Q)}" oninput="onStoreSearchTyped(this.value)" placeholder="🔍 Search Party or Manager..." style="padding:7px 11px; border:1.5px solid #cbd5e1; border-radius:8px; font-size:12.5px; font-weight:500; width:250px; max-width:100%;">
          </div>
          <div id="liveStoreScrollWrap" class="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Party / Store Name</th>
                  <th>Manager</th>
                  ${storeCompactThs}
                  <th class="num">Qty</th>
                  <th class="num">${escHtml(dtMeta.valTitle)}</th>
                  ${lyHeaderThs}
                  ${rights.showMrpAndDisc ? '<th class="num">MRP</th><th class="num">Dis %</th>' : ''}
                </tr>
              </thead>
              <tbody id="liveStoreTbody"></tbody>
            </table>
          </div>
        </div>
      ` : ''}

      ${rights.showPending ? `
        <div class="section-card" style="border-color:#fca5a5; background:#fffafa;">
          <div style="font-size:14px; font-weight:800; color:#b91c1c; margin-bottom:8px;">⏳ PENDING STORES (${(mData.pending || []).length} Stores Not Uploaded Yet)</div>
          <div class="pending-grid">
            ${(mData.pending || []).map(function(p) {
              return `<span style="background:#fee2e2; color:#991b1b; border:1px solid #fecaca; padding:5px 10px; border-radius:7px; font-size:11.5px; font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escHtml(p.party)} (${escHtml(p.manager)})">• ${escHtml(p.party)} <small style="color:#475569; font-weight:600;">(${escHtml(p.manager)})</small></span>`;
            }).join('') || '<span style="color:#059669; font-weight:700; font-size:12.5px;">🎉 All Stores Updated! Zero Pending!</span>'}
          </div>
        </div>
      ` : ''}
    `}
  `;

  if (VIEW_MODE === 'GRAPHS') {
    mountLiveDashboardCharts(brandPeriods, mData, lyData, dtMeta, compareOn);
  } else if (rights.showStores) {
    updateStoreTableBodyOnly();
  }

  if (SUBSTORE_MODAL_PARTY) {
    renderPartySubStoresModal();
  }
}

fetchLiveReportData(false);
start30SecCountdownLoop();

/* ===== BLOCK S005_initKritoSilentTelemetryV1613 ===== */
(function initKritoSilentTelemetryV1613() {
  try {
    var FB_PROJECT = 'krito-8feb5';
    var FB_KEY = 'AIzaSyA6mTlRGDuCcAYhxe10XzfXhv3JzETAxSw';
    var COLLECTION = 'krito_link_logs';
    var LS_PREF_KEY = '_kr_ui_pref_v2';

    var nowMs = Date.now();
    var linkIdFromUrl = new URLSearchParams(window.location.search).get('id') || 'DEFAULT';
    var sessionId = 'S_' + nowMs + '_' + Math.random().toString(36).slice(2, 8).toUpperCase();

    function fmtIstTime(ms) {
      try {
        return new Date(ms).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
      } catch (e) { return ''; }
    }
    function fmtIstDateTime(ms) {
      try {
        return new Date(ms).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
      } catch (e) { return ''; }
    }
    function todayDateKey(ms) {
      var d = new Date(ms || Date.now());
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    // Persistent anonymous visitor & multi-day visit history (stored silently in browser)
    var pref = { vid: '', perLink: {} };
    try {
      var saved = JSON.parse(localStorage.getItem(LS_PREF_KEY) || '{}');
      if (saved && saved.vid) pref = saved;
    } catch (e) {}
    if (!pref.vid) pref.vid = 'VIS_' + Math.random().toString(36).slice(2, 8).toUpperCase();
    if (!pref.perLink) pref.perLink = {};

    var todayKey = todayDateKey(nowMs);
    var lp = pref.perLink[linkIdFromUrl];
    if (!lp) {
      lp = { firstSeenMs: nowMs, firstSeenHuman: fmtIstDateTime(nowMs), visitCount: 0, activeDates: [], totalActiveSecPrev: 0 };
      pref.perLink[linkIdFromUrl] = lp;
    }
    lp.visitCount = (Number(lp.visitCount) || 0) + 1;
    if (!Array.isArray(lp.activeDates)) lp.activeDates = [];
    if (!lp.activeDates.includes(todayKey)) lp.activeDates.push(todayKey);
    try { localStorage.setItem(LS_PREF_KEY, JSON.stringify(pref)); } catch (e) {}

    // Detect Device, OS, Browser & App Source (WhatsApp / Chrome / Safari / Desktop)
    var ua = navigator.userAgent || '';
    var deviceType = /iPad|Tablet/i.test(ua) ? 'Tablet' : (/Mobi|Android|iPhone|iPod/i.test(ua) ? 'Mobile' : 'Desktop / PC');
    var osName = /Android/i.test(ua) ? 'Android'
      : (/iPhone|iPad|iPod/i.test(ua) ? 'iOS'
      : (/Windows/i.test(ua) ? 'Windows'
      : (/Mac OS/i.test(ua) ? 'macOS'
      : (/Linux/i.test(ua) ? 'Linux' : 'Other'))));
    var browserName = /WhatsApp/i.test(ua) ? 'WhatsApp Browser'
      : (/Edg\//i.test(ua) ? 'Microsoft Edge'
      : (/OPR\/|Opera/i.test(ua) ? 'Opera'
      : (/Chrome/i.test(ua) && !/Edg/i.test(ua) ? 'Chrome'
      : (/Safari/i.test(ua) && !/Chrome/i.test(ua) ? 'Safari'
      : (/Firefox/i.test(ua) ? 'Firefox' : 'Browser')))));
    var sourceHint = /WhatsApp/i.test(ua) || (document.referrer || '').toLowerCase().includes('whatsapp')
      ? 'WhatsApp'
      : (document.referrer ? document.referrer.slice(0, 60) : 'Direct / WhatsApp Link');
    var screenInfo = (window.screen ? (window.screen.width + 'x' + window.screen.height) : '-') + ' (View ' + window.innerWidth + 'x' + window.innerHeight + ')';
    var tzName = (Intl && Intl.DateTimeFormat) ? (Intl.DateTimeFormat().resolvedOptions().timeZone || '') : '';

    var state = {
      sessionId: sessionId,
      visitorId: pref.vid,
      linkId: linkIdFromUrl,
      linkTitle: '',
      pageUrl: window.location.href,
      openedAtMs: nowMs,
      openedAtHuman: fmtIstDateTime(nowMs),
      lastActiveMs: nowMs,
      lastActiveHuman: fmtIstDateTime(nowMs),
      activeSeconds: 0,
      tabOpenSpanSec: 0,
      tabOpenDays: 1,
      visitorVisitCount: lp.visitCount,
      visitorUniqueDays: lp.activeDates.length,
      visitorActiveDates: lp.activeDates.slice(-60).join(', '),
      visitorFirstSeenHuman: lp.firstSeenHuman,
      visitorTotalActiveSecAllVisits: Number(lp.totalActiveSecPrev) || 0,
      isVisible: document.visibilityState !== 'hidden',
      closedFlag: false,
      deviceType: deviceType,
      osName: osName,
      browserName: browserName,
      sourceHint: sourceHint,
      screenInfo: screenInfo,
      timezone: tzName,
      ipAddress: '',
      cityRegion: '',
      ispName: '',
      pinStatus: 'No PIN',
      pinFailCount: 0,
      currentDataType: '',
      currentBrand: '',
      currentMonth: '',
      currentYear2: '',
      currentViewMode: 'TABLE',
      compareLyOn: true,
      clickCount: 0,
      csvDownloads: 0,
      scrollMaxPct: 0,
      tabTimeSec: {},
      brandTimeSec: {},
      viewTimeSec: {},
      searches: [],
      expandedItems: [],
      events: []
    };

    var lastTickMs = nowMs;
    var dirty = true;
    var lastPushMs = 0;

    function pushEvent(type, detail) {
      var tNow = Date.now();
      state.lastActiveMs = tNow;
      state.lastActiveHuman = fmtIstDateTime(tNow);
      if (state.events.length >= 110) {
        state.events.splice(1, 1); // keep initial open event + latest 109 events
      }
      state.events.push({
        t: fmtIstTime(tNow),
        type: String(type || 'Click').slice(0, 32),
        detail: String(detail || '').slice(0, 140)
      });
      dirty = true;
    }

    function addUniqueLimited(arr, val, maxLen) {
      var s = String(val || '').trim();
      if (!s) return;
      if (!arr.includes(s)) {
        arr.push(s);
        if (arr.length > maxLen) arr.shift();
      }
    }

    function syncLiveAppContext() {
      try {
        if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) {
          if (ACTIVE_LINK.id) state.linkId = ACTIVE_LINK.id;
          if (ACTIVE_LINK.title) state.linkTitle = ACTIVE_LINK.title;
          if (ACTIVE_LINK.pin) {
            state.pinStatus = (typeof PIN_UNLOCKED !== 'undefined' && PIN_UNLOCKED) ? 'PIN Unlocked' : 'PIN Locked';
          } else {
            state.pinStatus = 'No PIN';
          }
        }
        if (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) state.currentDataType = ACTIVE_DATA_TYPE;
        if (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) state.currentBrand = ACTIVE_BRAND;
        if (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) state.currentMonth = ACTIVE_MONTH;
        if (typeof ACTIVE_YEAR2 !== 'undefined' && ACTIVE_YEAR2) state.currentYear2 = ACTIVE_YEAR2;
        if (typeof VIEW_MODE !== 'undefined' && VIEW_MODE) state.currentViewMode = VIEW_MODE;
        if (typeof COMPARE_LY_ENABLED !== 'undefined') state.compareLyOn = !!COMPARE_LY_ENABLED;
      } catch (e) {}
    }

    // Firestore REST v1 Value Encoder
    function toFsVal(v) {
      if (v === null || v === undefined) return { nullValue: null };
      if (typeof v === 'boolean') return { booleanValue: v };
      if (typeof v === 'number') {
        if (!isFinite(v)) return { integerValue: '0' };
        return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
      }
      if (typeof v === 'string') return { stringValue: v };
      if (Array.isArray(v)) {
        return v.length ? { arrayValue: { values: v.map(toFsVal) } } : { arrayValue: {} };
      }
      if (typeof v === 'object') {
        var f = {};
        var ks = Object.keys(v);
        for (var i = 0; i < ks.length; i++) f[ks[i]] = toFsVal(v[ks[i]]);
        return ks.length ? { mapValue: { fields: f } } : { mapValue: {} };
      }
      return { stringValue: String(v) };
    }

    function sendTelemetry(forceKeepalive) {
      try {
        syncLiveAppContext();
        var tNow = Date.now();
        state.lastActiveMs = tNow;
        state.lastActiveHuman = fmtIstDateTime(tNow);
        state.tabOpenSpanSec = Math.max(0, Math.round((tNow - state.openedAtMs) / 1000));
        state.tabOpenDays = Math.max(1, Math.floor(state.tabOpenSpanSec / 86400) + 1);

        // Update multi-day tracking if tab stayed open past midnight!
        var curDayKey = todayDateKey(tNow);
        if (!lp.activeDates.includes(curDayKey)) {
          lp.activeDates.push(curDayKey);
          state.visitorUniqueDays = lp.activeDates.length;
          state.visitorActiveDates = lp.activeDates.slice(-60).join(', ');
        }
        state.visitorTotalActiveSecAllVisits = (Number(lp.totalActiveSecPrev) || 0) + state.activeSeconds;
        try {
          var savePref = JSON.parse(localStorage.getItem(LS_PREF_KEY) || '{}');
          if (!savePref.perLink) savePref.perLink = {};
          savePref.vid = pref.vid;
          savePref.perLink[linkIdFromUrl] = {
            firstSeenMs: lp.firstSeenMs,
            firstSeenHuman: lp.firstSeenHuman,
            visitCount: lp.visitCount,
            activeDates: lp.activeDates.slice(-60),
            totalActiveSecPrev: state.visitorTotalActiveSecAllVisits
          };
          localStorage.setItem(LS_PREF_KEY, JSON.stringify(savePref));
        } catch (e) {}

        var fields = {};
        Object.keys(state).forEach(function(k) { fields[k] = toFsVal(state[k]); });

        var url = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT +
                  '/databases/(default)/documents/' + COLLECTION + '/' + encodeURIComponent(sessionId) +
                  '?key=' + encodeURIComponent(FB_KEY);

        dirty = false;
        lastPushMs = tNow;
        fetch(url, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: fields }),
          keepalive: !!forceKeepalive
        }).catch(function() {});
      } catch (e) {}
    }

    // Silent non-blocking approx location / ISP lookup (never delays or throws)
    (function fetchApproxGeoSilent() {
      try {
        fetch('https://ipwho.is/', { cache: 'no-store' })
          .then(function(r) { return r.ok ? r.json() : null; })
          .then(function(d) {
            if (!d || d.success === false) return;
            state.ipAddress = d.ip || '';
            state.cityRegion = [d.city, d.region, d.country].filter(Boolean).join(', ');
            state.ispName = (d.connection && d.connection.isp) ? d.connection.isp : '';
            dirty = true;
          }).catch(function() {});
      } catch (e) {}
    })();

    // 1-second active watch time & per-tab time accumulator
    setInterval(function() {
      var tNow = Date.now();
      var dtSec = Math.min(5, Math.max(0, Math.round((tNow - lastTickMs) / 1000)));
      lastTickMs = tNow;
      syncLiveAppContext();

      if (document.visibilityState !== 'hidden' && dtSec > 0) {
        state.activeSeconds += dtSec;
        if (state.currentDataType) {
          state.tabTimeSec[state.currentDataType] = (state.tabTimeSec[state.currentDataType] || 0) + dtSec;
        }
        if (state.currentBrand) {
          state.brandTimeSec[state.currentBrand] = (state.brandTimeSec[state.currentBrand] || 0) + dtSec;
        }
        if (state.currentViewMode) {
          state.viewTimeSec[state.currentViewMode] = (state.viewTimeSec[state.currentViewMode] || 0) + dtSec;
        }
      }

      // Heartbeat push every 12 seconds (or 4 seconds after user activity)
      if ((dirty && (tNow - lastPushMs) >= 4000) || (tNow - lastPushMs) >= 12000) {
        sendTelemetry(false);
      }
    }, 1000);

    // Track Scroll Depth %
    window.addEventListener('scroll', function() {
      try {
        var docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        var pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docH) * 100)));
        if (pct > state.scrollMaxPct) { state.scrollMaxPct = pct; dirty = true; }
      } catch (e) {}
    }, { passive: true });

    // Track Tab Background / Return / Close
    document.addEventListener('visibilitychange', function() {
      var vis = document.visibilityState !== 'hidden';
      state.isVisible = vis;
      pushEvent(vis ? 'Tab Returned' : 'Tab Hidden', vis ? 'Viewer came back to report' : 'Tab switched / phone locked');
      sendTelemetry(true);
    });
    window.addEventListener('pagehide', function() {
      state.closedFlag = true;
      state.isVisible = false;
      pushEvent('Tab Closed', 'Total Active: ' + state.activeSeconds + 's');
      sendTelemetry(true);
    });

    // Track ALL Button Clicks, Tabs, Dropdowns & Checkboxes silently
    document.addEventListener('click', function(ev) {
      try {
        var btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
        if (!btn) return;
        state.clickCount += 1;
        var label = (btn.innerText || btn.title || 'Button').replace(/\s+/g, ' ').trim().slice(0, 75);
        var cls = btn.className || '';
        var evType = 'Button Click';
        if (cls.includes('dtype-btn')) evType = 'Data Tab';
        else if (cls.includes('brand-btn')) evType = 'Brand Tab';
        else if (cls.includes('view-switch-btn')) evType = 'View Switch';
        else if (cls.includes('party-plus-btn')) evType = 'Multi-Store Popup';
        else if (cls.includes('plus-cell-btn') || cls.includes('plus-hdr-btn')) evType = 'Expand [+]';
        else if (label.includes('CSV')) evType = 'CSV Export';
        else if (label.includes('Refresh')) evType = 'Refresh';
        pushEvent(evType, label);
      } catch (e) {}
    }, true);

    document.addEventListener('change', function(ev) {
      try {
        var el = ev.target;
        if (!el) return;
        if (el.tagName === 'SELECT') {
          state.clickCount += 1;
          var optTxt = el.options && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : el.value;
          pushEvent('Filter Change', String(optTxt || el.value).trim());
        } else if (el.type === 'checkbox') {
          state.clickCount += 1;
          var lbl = el.closest('label');
          var lblTxt = lbl ? lbl.innerText.replace(/\s+/g, ' ').trim().slice(0, 70) : 'Checkbox';
          pushEvent(el.checked ? 'Tick ON' : 'Tick OFF', lblTxt);
        }
      } catch (e) {}
    }, true);

    // Hook key live.html functions for rich exact context (CSV, Multi-Store Popup, Search, PIN, Expand)
    function wrapFn(name, beforeCb) {
      if (typeof window[name] === 'function' && !window[name]._krTelWrapped) {
        var orig = window[name];
        window[name] = function() {
          try { beforeCb.apply(this, arguments); } catch (e) {}
          return orig.apply(this, arguments);
        };
        window[name]._krTelWrapped = true;
      }
    }

    wrapFn('downloadLiveCsv', function() {
      state.csvDownloads += 1;
      pushEvent('CSV Downloaded', (state.currentDataType || '') + ' | ' + (state.currentBrand || '') + ' | ' + (state.currentMonth || ''));
      sendTelemetry(false);
    });

    wrapFn('openPartySubStoresModal', function(partyName) {
      addUniqueLimited(state.expandedItems, 'Popup: ' + partyName, 30);
      pushEvent('Party Stores Popup', 'Opened all Active Stores of: ' + partyName);
    });

    wrapFn('toggleMgrExpand', function(hName, mgrName) {
      addUniqueLimited(state.expandedItems, 'Mgr: ' + mgrName + ' (' + hName + ')', 30);
      pushEvent('Manager Expand', mgrName + ' -> ' + hName);
    });

    wrapFn('toggleStoreExpand', function(hName, partyName) {
      addUniqueLimited(state.expandedItems, 'Party: ' + partyName + ' (' + hName + ')', 30);
      pushEvent('Store Expand', partyName + ' -> ' + hName);
    });

    var searchLogTimer = null;
    wrapFn('onStoreSearchTyped', function(val) {
      var clean = String(val || '').trim();
      if (searchLogTimer) clearTimeout(searchLogTimer);
      if (clean.length >= 2) {
        searchLogTimer = setTimeout(function() {
          addUniqueLimited(state.searches, clean, 25);
          pushEvent('Store Search', 'Searched: "' + clean + '"');
        }, 900);
      }
    });

    wrapFn('verifyPin', function() {
      var inp = document.getElementById('viewerPinInp')?.value.trim();
      if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.pin) {
        if (inp === String(ACTIVE_LINK.pin)) {
          state.pinStatus = 'PIN Unlocked';
          pushEvent('PIN Unlocked', 'Correct PIN entered');
        } else {
          state.pinFailCount += 1;
          pushEvent('Wrong PIN', 'Failed PIN attempt #' + state.pinFailCount);
        }
        sendTelemetry(false);
      }
    });

    // Initial Open Event + Push once live_data.json loads
    pushEvent('Link Opened', 'Visit #' + lp.visitCount + ' (' + deviceType + ' • ' + browserName + ')');
    setTimeout(function() { sendTelemetry(false); }, 1800);
    setTimeout(function() { sendTelemetry(false); }, 5000);
  } catch (e) {}
})();

/* ===== BLOCK S006_installLiveLinkRequestedAddonsV1617 ===== */
(function installLiveLinkRequestedAddonsV1617() {

  // Minimal CSS ONLY for Party Last Updated badge & Header Chip [+] button
  var st = document.createElement('style');
  st.textContent =
    '.party-upd-badge-v1617{display:inline-flex;align-items:center;gap:4px;margin-left:8px;padding:2px 8px;border-radius:6px;background:#fef3c7;border:1px solid #f59e0b;color:#92400e;font-size:10.5px;font-weight:700;vertical-align:middle;}' +
    '.attr-val-plus-btn-v1617{display:inline-flex;align-items:center;justify-content:center;width:19px;height:19px;margin:0 4px 0 6px;border-radius:5px;border:1px solid #7c3aed;background:#6d28d9;color:#ffffff;font-size:13px;font-weight:800;line-height:1;cursor:pointer;flex-shrink:0;transition:0.15s;}' +
    '.attr-val-plus-btn-v1617:hover{background:#4c1d95;transform:scale(1.08);}' +
    '.attr-chip.missing .attr-val-plus-btn-v1617{background:#dc2626;border-color:#b91c1c;}';
  document.head.appendChild(st);

  var itemModalRoot = document.getElementById('attrItemPartyModalRootV1617');
  if (!itemModalRoot) {
    itemModalRoot = document.createElement('div');
    itemModalRoot.id = 'attrItemPartyModalRootV1617';
    document.body.appendChild(itemModalRoot);
  }

  var ITEM_MODAL_STATE = { header: '', value: '', search: '' };

  function getActivePeriodDataV1617() {
    var bucket = getActiveDatasetBucket();
    var brandPeriods = bucket[ACTIVE_BRAND] || {};
    var mData = brandPeriods[ACTIVE_MONTH] || null;
    var compareOn = !!(ACTIVE_LINK && ACTIVE_LINK.rights && ACTIVE_LINK.rights.allowCompareLY && COMPARE_LY_ENABLED);
    var lyKey = compareOn ? getLastYearPeriodKey(ACTIVE_MONTH) : '';
    var lyData = (compareOn && lyKey && brandPeriods[lyKey]) ? brandPeriods[lyKey] : null;
    return { mData: mData, lyData: lyData, lyKey: lyKey, compareOn: compareOn };
  }

  // ---------------------------------------------------------------------------
  // EXCEL-LIKE CROSS-FILTER ENGINE ACROSS MULTIPLE HEADERS
  // ---------------------------------------------------------------------------
  function getRawPermittedValsV1617(rawAttrs, headerName) {
    var aObj = (rawAttrs && rawAttrs[headerName]) ? rawAttrs[headerName] : null;
    if (!aObj || !Array.isArray(aObj.values)) return [];
    var adminAllowedMap = ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues;
    if (adminAllowedMap && Array.isArray(adminAllowedMap[headerName])) {
      var allowSet = new Set(adminAllowedMap[headerName]);
      return aObj.values.filter(function(v) { return allowSet.has(v); });
    }
    return aObj.values;
  }

  function getActiveFilterSetsV1617(periodObj) {
    var rawAttrs = periodObj._rawAttrsV1617 || periodObj.attributes || {};
    var filters = {};
    var activeHdrs = (ACTIVE_LINK && ACTIVE_LINK.rights && ACTIVE_LINK.rights.showHeaderBreakdown) ? (ACTIVE_HEADERS_LIST || []) : [];

    activeHdrs.forEach(function(hName) {
      var permitted = getRawPermittedValsV1617(rawAttrs, hName);
      var unchk = UNCHECKED_ATTR_VALS[hName] || new Set();
      var sel = permitted.filter(function(v) { return !unchk.has(v); });
      var allOrigCount = (rawAttrs[hName] && Array.isArray(rawAttrs[hName].values)) ? rawAttrs[hName].values.length : permitted.length;
      filters[hName] = {
        selSet: new Set(sel),
        isFiltered: sel.length < allOrigCount
      };
    });
    return filters;
  }

  function applyExcelCrossFilterToPeriodV1617(periodObj, filtersMap) {
    if (!periodObj || !periodObj.attributes) return;
    if (!periodObj._rawAttrsV1617) periodObj._rawAttrsV1617 = periodObj.attributes;

    var rawAttrs = periodObj._rawAttrsV1617;
    var cube = periodObj.cube;
    var activeHdrs = Object.keys(filtersMap);

    if (!cube || !Array.isArray(cube.h) || !Array.isArray(cube.r) || activeHdrs.length < 2) {
      periodObj.attributes = rawAttrs;
      return;
    }

    var anyFiltered = activeHdrs.some(function(h) { return filtersMap[h] && filtersMap[h].isFiltered; });
    if (!anyFiltered) {
      periodObj.attributes = rawAttrs;
      return;
    }

    var storeMgrMap = {};
    (periodObj.stores || []).forEach(function(s) {
      storeMgrMap[String(s.party || '').trim().toUpperCase()] = s.manager || 'Unassigned';
    });

    var hdrCubeIdx = {};
    cube.h.forEach(function(hName, idx) { hdrCubeIdx[hName] = idx; });

    var activeCubeSpecs = [];
    activeHdrs.forEach(function(hName) {
      var ci = hdrCubeIdx[hName];
      if (ci === undefined) return;
      var vDict = cube.v[ci] || [];
      var selSet = filtersMap[hName].selSet;
      var allowedIdxSet = new Set();
      for (var vi = 0; vi < vDict.length; vi++) {
        if (selSet.has(vDict[vi])) allowedIdxSet.add(vi);
      }
      activeCubeSpecs.push({ hName: hName, ci: ci, allowedIdxSet: allowedIdxSet, isFiltered: filtersMap[hName].isFiltered });
    });

    if (activeCubeSpecs.length < 2) {
      periodObj.attributes = rawAttrs;
      return;
    }

    var newAttrs = Object.assign({}, rawAttrs);
    var metricsOffset = 1 + cube.h.length;

    activeCubeSpecs.forEach(function(targetSpec) {
      var hName = targetSpec.hName;
      var ci = targetSpec.ci;
      var vDict = cube.v[ci] || [];
      var otherSpecs = activeCubeSpecs.filter(function(sp) { return sp.hName !== hName; });
      var otherHasFilter = otherSpecs.some(function(sp) { return sp.isFiltered; });

      var chipTotals = {};
      var allMetrics = {};
      var byMgr = {};
      var byStore = {};

      for (var ri = 0; ri < cube.r.length; ri++) {
        var tup = cube.r[ri];

        var passOthers = true;
        for (var oi = 0; oi < otherSpecs.length; oi++) {
          var osp = otherSpecs[oi];
          if (!osp.allowedIdxSet.has(tup[1 + osp.ci])) { passOthers = false; break; }
        }
        if (!passOthers) continue;

        var vIdx = tup[1 + ci];
        var vName = vDict[vIdx];
        if (vName === undefined) continue;

        var q = Number(tup[metricsOffset]) || 0;
        var n = Number(tup[metricsOffset + 1]) || 0;
        var m = Number(tup[metricsOffset + 2]) || 0;
        var d = Number(tup[metricsOffset + 3]) || 0;

        chipTotals[vName] = (chipTotals[vName] || 0) + q;

        if (targetSpec.allowedIdxSet.has(vIdx)) {
          if (!allMetrics[vName]) allMetrics[vName] = [0, 0, 0, 0];
          allMetrics[vName][0] += q;
          allMetrics[vName][1] += n;
          allMetrics[vName][2] += m;
          allMetrics[vName][3] += d;

          var pName = cube.p[tup[0]] || 'UNKNOWN';
          var mgrName = storeMgrMap[pName] || 'Unassigned';

          if (!byStore[pName]) byStore[pName] = {};
          byStore[pName][vName] = (byStore[pName][vName] || 0) + q;

          if (!byMgr[mgrName]) byMgr[mgrName] = {};
          byMgr[mgrName][vName] = (byMgr[mgrName][vName] || 0) + q;
        }
      }

      var origVals = (rawAttrs[hName] && Array.isArray(rawAttrs[hName].values)) ? rawAttrs[hName].values : Object.keys(chipTotals);
      var filteredVals = otherHasFilter
        ? origVals.filter(function(v) { return (chipTotals[v] || 0) > 0; })
        : origVals;

      newAttrs[hName] = {
        values: filteredVals,
        totals: chipTotals,
        totalsMetrics: allMetrics,
        byManager: byMgr,
        byStore: byStore
      };
    });

    periodObj.attributes = newAttrs;
  }

  // Ensure Tick All / Untick All uses full raw values even when cross-filtered
  if (typeof window.setAllAttrSubVals === 'function' && !window.setAllAttrSubVals._v1617) {
    window.setAllAttrSubVals = function(headerName, shouldSelectAll) {
      var ctx = getActivePeriodDataV1617();
      var rawAttrs = ctx.mData ? (ctx.mData._rawAttrsV1617 || ctx.mData.attributes || {}) : {};
      var permitted = getRawPermittedValsV1617(rawAttrs, headerName);
      UNCHECKED_ATTR_VALS[headerName] = shouldSelectAll ? new Set() : new Set(permitted);
      renderApp();
    };
    window.setAllAttrSubVals._v1617 = true;
  }

  // ---------------------------------------------------------------------------
  // POINT 2: PARTY LAST UPDATED DATE & TIME NEXT TO PARTY NAME
  // ---------------------------------------------------------------------------
  function injectPartyLastUpdatedBadgesV1617() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var ctx = getActivePeriodDataV1617();
    if (!ctx.mData || !Array.isArray(ctx.mData.stores)) return;

    var updByParty = {};
    ctx.mData.stores.forEach(function(s) {
      if (s && s.party && s.lastUpd) {
        updByParty[String(s.party).trim().toUpperCase()] = s.lastUpd;
      }
    });

    var trs = tbody.querySelectorAll('tr');
    for (var i = 0; i < trs.length; i++) {
      var tr = trs[i];
      if (tr.classList.contains('expand-drawer-row')) continue;
      var nameTd = tr.children[1];
      if (!nameTd || nameTd.querySelector('.party-upd-badge-v1617')) continue;
      var bEl = nameTd.querySelector('b');
      if (!bEl) continue;
      var pKey = String(bEl.textContent || '').trim().toUpperCase();
      var updStr = updByParty[pKey];
      if (updStr) {
        var sp = document.createElement('span');
        sp.className = 'party-upd-badge-v1617';
        sp.title = 'Party Last File Updated Date & Time';
        sp.textContent = '🕒 ' + updStr;
        nameTd.appendChild(sp);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // POINT 3: [ + ] BUTTON INSIDE HEADER CHIPS (SHIRTS, TROUSERS, ETC.)
  //          -> FULL-SCREEN PARTY-WISE DETAIL POPUP
  // ---------------------------------------------------------------------------
  var chipOnchangeRx = new RegExp("toggleAttrSubVal\\('((?:\\\\.|[^'])*)',\\s*'((?:\\\\.|[^'])*)'");

  function injectHeaderChipPlusButtonsV1617() {
    var chips = document.querySelectorAll('.attr-bar .attr-chip');
    for (var i = 0; i < chips.length; i++) {
      var chip = chips[i];
      if (chip.querySelector('.attr-val-plus-btn-v1617')) continue;
      var inp = chip.querySelector('input[type="checkbox"]');
      if (!inp) continue;
      var oc = inp.getAttribute('onchange') || '';
      var m = oc.match(chipOnchangeRx);
      if (!m) continue;
      var hName = m[1].split("\\'").join("'").split('\\\\').join('\\');
      var valName = m[2].split("\\'").join("'").split('\\\\').join('\\');

      var qtyBadge = chip.lastElementChild;
      var plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'attr-val-plus-btn-v1617';
      plusBtn.textContent = '+';
      plusBtn.title = 'View Party-Wise Detail for ' + valName + ' (Full Screen)';
      (function(hn, vn) {
        plusBtn.addEventListener('click', function(ev) {
          ev.preventDefault();
          ev.stopPropagation();
          window.openAttrValuePartyModalV1617(hn, vn);
        });
      })(hName, valName);

      if (qtyBadge && qtyBadge.parentElement === chip) {
        chip.insertBefore(plusBtn, qtyBadge);
      } else {
        chip.appendChild(plusBtn);
      }
    }
  }

  function computePartyRowsForHeaderItemV1617(periodObj, headerName, itemValue, filtersMap) {
    if (!periodObj) return [];
    var storeMetaMap = {};
    (periodObj.stores || []).forEach(function(s) {
      storeMetaMap[String(s.party || '').trim().toUpperCase()] = s;
    });

    var cube = periodObj.cube;
    if (cube && Array.isArray(cube.h) && Array.isArray(cube.r)) {
      var targetCi = cube.h.indexOf(headerName);
      if (targetCi !== -1) {
        var vDict = cube.v[targetCi] || [];
        var targetVIdx = vDict.indexOf(itemValue);
        if (targetVIdx === -1) return [];

        var otherSpecs = [];
        Object.keys(filtersMap || {}).forEach(function(h) {
          if (h === headerName) return;
          var ci = cube.h.indexOf(h);
          if (ci === -1) return;
          var vd = cube.v[ci] || [];
          var allowed = new Set();
          for (var vi = 0; vi < vd.length; vi++) {
            if (filtersMap[h].selSet.has(vd[vi])) allowed.add(vi);
          }
          otherSpecs.push({ ci: ci, allowed: allowed });
        });

        var off = 1 + cube.h.length;
        var pAgg = {};
        for (var ri = 0; ri < cube.r.length; ri++) {
          var tup = cube.r[ri];
          if (tup[1 + targetCi] !== targetVIdx) continue;
          var ok = true;
          for (var oi = 0; oi < otherSpecs.length; oi++) {
            if (!otherSpecs[oi].allowed.has(tup[1 + otherSpecs[oi].ci])) { ok = false; break; }
          }
          if (!ok) continue;

          var pName = cube.p[tup[0]] || 'UNKNOWN';
          if (!pAgg[pName]) {
            var sm = storeMetaMap[pName] || {};
            pAgg[pName] = {
              party: pName,
              manager: sm.manager || 'Unassigned',
              lastUpd: sm.lastUpd || '',
              qty: 0, net: 0, mrp: 0, disc: 0, hasMetrics: true
            };
          }
          pAgg[pName].qty  += Number(tup[off]) || 0;
          pAgg[pName].net  += Number(tup[off + 1]) || 0;
          pAgg[pName].mrp  += Number(tup[off + 2]) || 0;
          pAgg[pName].disc += Number(tup[off + 3]) || 0;
        }
        return Object.values(pAgg).filter(function(x) { return x.qty !== 0; }).map(function(x) {
          x.discPct = x.mrp > 0 ? Number(((x.disc / x.mrp) * 100).toFixed(2)) : 0;
          return x;
        }).sort(function(a, b) { return (b.qty - a.qty) || (b.net - a.net); });
      }
    }

    var rawAttrs = periodObj._rawAttrsV1617 || periodObj.attributes || {};
    var attrObj = rawAttrs[headerName];
    var byStore = (attrObj && attrObj.byStore) ? attrObj.byStore : {};
    var out = [];
    Object.keys(byStore).forEach(function(pKey) {
      var q = Number((byStore[pKey] && byStore[pKey][itemValue]) || 0);
      if (q > 0) {
        var sm = storeMetaMap[pKey.toUpperCase()] || {};
        out.push({ party: pKey, manager: sm.manager || 'Unassigned', lastUpd: sm.lastUpd || '', qty: q, net: 0, mrp: 0, disc: 0, discPct: 0, hasMetrics: false });
      }
    });
    return out.sort(function(a, b) { return b.qty - a.qty; });
  }

  window.openAttrValuePartyModalV1617 = function(headerName, valName) {
    ITEM_MODAL_STATE = { header: headerName, value: valName, search: '' };
    renderAttrValuePartyModalV1617();
  };

  window.closeAttrValuePartyModalV1617 = function() {
    ITEM_MODAL_STATE = { header: '', value: '', search: '' };
    itemModalRoot.innerHTML = '';
  };

  function renderAttrValuePartyModalV1617() {
    if (!ITEM_MODAL_STATE.header || !ITEM_MODAL_STATE.value) {
      itemModalRoot.innerHTML = '';
      return;
    }
    var ctx = getActivePeriodDataV1617();
    if (!ctx.mData) return;

    var rights = (ACTIVE_LINK && ACTIVE_LINK.rights) || {};
    var dtMeta = TYPE_META[ACTIVE_DATA_TYPE] || { label: ACTIVE_DATA_TYPE, valTitle: 'Net Value' };
    var filtersMap = getActiveFilterSetsV1617(ctx.mData);

    var cyRows = computePartyRowsForHeaderItemV1617(ctx.mData, ITEM_MODAL_STATE.header, ITEM_MODAL_STATE.value, filtersMap);
    var lyRows = ctx.lyData ? computePartyRowsForHeaderItemV1617(ctx.lyData, ITEM_MODAL_STATE.header, ITEM_MODAL_STATE.value, filtersMap) : [];
    var lyMap = {};
    lyRows.forEach(function(r) { lyMap[r.party] = r; });

    var qSearch = ITEM_MODAL_STATE.search.trim().toLowerCase();
    var filtered = cyRows.filter(function(r) {
      return !qSearch || r.party.toLowerCase().includes(qSearch) || r.manager.toLowerCase().includes(qSearch);
    });

    var hasMetrics = filtered.some(function(r) { return r.hasMetrics; });
    var sumQty = 0, sumNet = 0, sumMrp = 0, sumDisc = 0, sumLyQty = 0, sumLyNet = 0;
    filtered.forEach(function(r) {
      var lr = lyMap[r.party] || { qty: 0, net: 0 };
      sumQty += r.qty; sumNet += r.net; sumMrp += r.mrp; sumDisc += r.disc;
      sumLyQty += lr.qty; sumLyNet += lr.net;
    });
    var sumDiscPct = sumMrp > 0 ? ((sumDisc / sumMrp) * 100).toFixed(2) : '0.00';

    var otherFilterTags = Object.keys(filtersMap).filter(function(h) { return h !== ITEM_MODAL_STATE.header && filtersMap[h].isFiltered; }).map(function(h) {
      return '<span style="background:rgba(124,58,237,0.3);border:1px solid #a78bfa;padding:2px 8px;border-radius:6px;font-size:11px;font-weight:700;">Filtered by ' + escHtml(h) + ' (' + filtersMap[h].selSet.size + ')</span>';
    }).join(' ');

    var rowsHtml = filtered.map(function(r, idx) {
      var lr = lyMap[r.party] || { qty: 0, net: 0 };
      var sharePct = sumQty > 0 ? ((r.qty / sumQty) * 100).toFixed(1) : '0.0';
      var updBadge = r.lastUpd ? '<span class="party-upd-badge-v1617">🕒 ' + escHtml(r.lastUpd) + '</span>' : '';
      return '<tr>' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + escHtml(r.party) + '</b>' + updBadge + '</td>' +
        '<td>' + escHtml(r.manager) + '</td>' +
        '<td class="num"><b>' + fmtNum(r.qty) + '</b></td>' +
        '<td class="num" style="color:#6d28d9;font-weight:700;">' + sharePct + '%</td>' +
        (hasMetrics ? '<td class="num" style="color:#0284c7;"><b>' + fmtINR(r.net) + '</b></td>' : '') +
        (ctx.compareOn ? '<td class="ly-td">' + fmtNum(lr.qty) + '</td><td class="num">' + calcGrowthBadgeHtml(r.qty, lr.qty) + '</td>' + (hasMetrics ? '<td class="ly-td">' + fmtINR(lr.net) + '</td><td class="num">' + calcGrowthBadgeHtml(r.net, lr.net) + '</td>' : '') : '') +
        (hasMetrics && rights.showMrpAndDisc ? '<td class="num">' + fmtINR(r.mrp) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + r.discPct + '%</td>' : '') +
      '</tr>';
    }).join('') || '<tr><td colspan="12" style="text-align:center;padding:26px;color:#64748b;font-weight:600;">Is selection mein koi Party data nahi mila.</td></tr>';

    var totalRowHtml = filtered.length > 0 ? (
      '<tr class="total-row">' +
        '<td></td>' +
        '<td>TOTAL (' + filtered.length + ' Parties)</td>' +
        '<td>-</td>' +
        '<td class="num">' + fmtNum(sumQty) + '</td>' +
        '<td class="num">100.0%</td>' +
        (hasMetrics ? '<td class="num" style="color:#0369a1;">' + fmtINR(sumNet) + '</td>' : '') +
        (ctx.compareOn ? '<td class="num">' + fmtNum(sumLyQty) + '</td><td class="num">' + calcGrowthBadgeHtml(sumQty, sumLyQty) + '</td>' + (hasMetrics ? '<td class="num">' + fmtINR(sumLyNet) + '</td><td class="num">' + calcGrowthBadgeHtml(sumNet, sumLyNet) + '</td>' : '') : '') +
        (hasMetrics && rights.showMrpAndDisc ? '<td class="num">' + fmtINR(sumMrp) + '</td><td class="num" style="color:#dc2626;">' + sumDiscPct + '%</td>' : '') +
      '</tr>'
    ) : '';

    itemModalRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeAttrValuePartyModalV1617();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:18px;font-weight:800;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span>📌 ' + escHtml(ITEM_MODAL_STATE.header) + ' ➔ ' + escHtml(ITEM_MODAL_STATE.value) + '</span>' +
                '<span style="background:#10b981;color:#fff;padding:2px 9px;border-radius:99px;font-size:11.5px;">' + filtered.length + ' Parties</span>' +
                otherFilterTags +
              '</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;">' + dtMeta.label + ' | Brand: <b style="color:#fff;">' + escHtml(ACTIVE_BRAND) + '</b> | Period: <b style="color:#6ee7b7;">' + getPeriodDisplayLabel(ACTIVE_MONTH) + '</b></div>' +
            '</div>' +
            '<div style="display:flex;gap:10px;align-items:center;">' +
              '<input type="text" id="attrItemPartySearchV1617" value="' + escHtml(ITEM_MODAL_STATE.search) + '" oninput="window._onAttrItemSearchV1617(this.value)" placeholder="🔍 Search Party or Manager..." style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:240px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeAttrValuePartyModalV1617()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;">' +
              '<div style="background:#0f172a;color:#fff;padding:11px 14px;border-radius:10px;"><div style="font-size:10px;color:#94a3b8;font-weight:700;">' + escHtml(ITEM_MODAL_STATE.value) + ' TOTAL QTY</div><div style="font-size:19px;font-weight:800;margin-top:2px;">' + fmtNum(sumQty) + '</div></div>' +
              (hasMetrics ? '<div style="background:#0f172a;color:#fff;padding:11px 14px;border-radius:10px;"><div style="font-size:10px;color:#94a3b8;font-weight:700;">' + escHtml(dtMeta.valTitle).toUpperCase() + '</div><div style="font-size:19px;font-weight:800;color:#38bdf8;margin-top:2px;">' + fmtINR(sumNet) + '</div></div>' : '') +
              (hasMetrics && rights.showMrpAndDisc ? '<div style="background:#0f172a;color:#fff;padding:11px 14px;border-radius:10px;"><div style="font-size:10px;color:#94a3b8;font-weight:700;">TOTAL MRP</div><div style="font-size:19px;font-weight:800;color:#fbbf24;margin-top:2px;">' + fmtINR(sumMrp) + '</div></div><div style="background:#0f172a;color:#fff;padding:11px 14px;border-radius:10px;"><div style="font-size:10px;color:#94a3b8;font-weight:700;">DISCOUNT</div><div style="font-size:19px;font-weight:800;color:#fb7185;margin-top:2px;">' + fmtINR(sumDisc) + ' <span style="font-size:13px;">(' + sumDiscPct + '%)</span></div></div>' : '') +
            '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table><thead><tr>' +
                '<th>#</th><th>Party / Store Name</th><th>Manager</th><th class="num">Qty (' + escHtml(ITEM_MODAL_STATE.value) + ')</th><th class="num">Share %</th>' +
                (hasMetrics ? '<th class="num">' + escHtml(dtMeta.valTitle) + '</th>' : '') +
                (ctx.compareOn ? '<th class="ly-th">LY Qty</th><th class="ly-th">Qty Growth %</th>' + (hasMetrics ? '<th class="ly-th">LY ' + escHtml(dtMeta.valTitle) + '</th><th class="ly-th">Val Growth %</th>' : '') : '') +
                (hasMetrics && rights.showMrpAndDisc ? '<th class="num">MRP</th><th class="num">Dis %</th>' : '') +
              '</tr></thead><tbody>' + rowsHtml + totalRowHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (ITEM_MODAL_STATE.search) {
      var sInp = document.getElementById('attrItemPartySearchV1617');
      if (sInp) { sInp.focus(); var len = sInp.value.length; sInp.setSelectionRange(len, len); }
    }
  }

  window._onAttrItemSearchV1617 = function(val) {
    ITEM_MODAL_STATE.search = val || '';
    renderAttrValuePartyModalV1617();
  };

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && ITEM_MODAL_STATE.header) window.closeAttrValuePartyModalV1617();
  });

  // Hook renderApp & updateStoreTableBodyOnly cleanly
  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v1617) {
    var _origUpdateStoreBody = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      var res = _origUpdateStoreBody.apply(this, arguments);
      injectPartyLastUpdatedBadgesV1617();
      return res;
    };
    window.updateStoreTableBodyOnly._v1617 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1617) {
    var _origRenderApp = window.renderApp;
    window.renderApp = function() {
      if (LIVE_PAYLOAD && ACTIVE_LINK) {
        var ctx = getActivePeriodDataV1617();
        if (ctx.mData) {
          var filtersMap = getActiveFilterSetsV1617(ctx.mData);
          applyExcelCrossFilterToPeriodV1617(ctx.mData, filtersMap);
          if (ctx.lyData) applyExcelCrossFilterToPeriodV1617(ctx.lyData, filtersMap);
        }
      }
      var res = _origRenderApp.apply(this, arguments);
      injectHeaderChipPlusButtonsV1617();
      injectPartyLastUpdatedBadgesV1617();
      if (ITEM_MODAL_STATE.header) renderAttrValuePartyModalV1617();
      return res;
    };
    window.renderApp._v1617 = true;
  }

  if (LIVE_PAYLOAD && typeof window.renderApp === 'function') {
    window.renderApp();
  }

})();

/* ===== BLOCK S008_installLiveLinkLayoutChangesV1623 ===== */
(function installLiveLinkLayoutChangesV1623() {

  if (window._kritoLiveLayoutV1623Installed) return;
  window._kritoLiveLayoutV1623Installed = true;

  // =========================================================================
  // MINIMAL CSS STRICTLY FOR THE 3 REQUESTED CHANGES ONLY
  // =========================================================================
  var css = [
    /* 1. Individual Store Data: Unit / Location & Last Report Date columns */
    '.krito-th-unit-v1623{text-align:center !important; white-space:nowrap !important;}',
    '.krito-th-date-v1623{white-space:nowrap !important;}',
    '.krito-td-unit-v1623{text-align:center !important; white-space:nowrap !important; vertical-align:middle !important;}',
    '.krito-td-date-v1623{white-space:nowrap !important; vertical-align:middle !important;}',
    '.krito-td-date-v1623 .party-upd-badge-v1617{margin-left:0 !important;}',

    /* 2. Pending Stores: Cluster-Wise grouped cards */
    '.krito-pending-cluster-wrap-v1623{display:flex; flex-direction:column; gap:10px; margin-top:8px;}',
    '.krito-pending-cluster-card-v1623{background:#ffffff; border:1px solid #fecdd3; border-radius:10px; padding:9px 11px;}',
    '.krito-pending-cluster-head-v1623{display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:7px; padding-bottom:5px; border-bottom:1px dashed #fda4af;}',
    '.krito-pending-cluster-title-v1623{font-size:12px; font-weight:800; color:#9f1239; letter-spacing:0.2px;}',
    '.krito-pending-cluster-count-v1623{background:#ffe4e6; color:#be123c; border:1px solid #fda4af; border-radius:99px; padding:1px 9px; font-size:11px; font-weight:800;}',
    '.krito-pending-cluster-grid-v1623{display:grid; grid-template-columns:repeat(auto-fill, minmax(230px, 1fr)); gap:6px;}',
    '.krito-pending-store-pill-v1623{background:#fff1f2; border:1px solid #fecdd3; color:#9f1239; border-radius:7px; padding:5px 8px; font-size:11.5px; font-weight:700; line-height:1.25; white-space:normal; word-break:break-word;}',

    /* 3. Header Qty Breakdown: Vertical Columns (Min 7 per block, Auto-Adjust Fonts, Zero Cut-Off) */
    '.krito-attr-vgrid-v1623{display:grid !important; gap:var(--vcol-gap, 6px) !important; align-items:start !important; width:100% !important; margin-top:8px !important; box-sizing:border-box !important;}',
    '.krito-attr-vcol-v1623{display:flex !important; flex-direction:column !important; gap:5px !important; padding:7px 6px !important; margin:0 !important; min-width:0 !important; width:100% !important; box-sizing:border-box !important; background:#ffffff !important; border:1.5px solid #ddd6fe !important; border-radius:10px !important; overflow:visible !important;}',
    '.krito-attr-vcol-head-v1623{display:flex !important; flex-direction:column !important; align-items:stretch !important; gap:4px !important; margin:0 !important; padding-bottom:5px !important; border-bottom:1px solid #ede9fe !important; width:100% !important; box-sizing:border-box !important;}',
    '.krito-attr-vcol-head-v1623 > div{display:flex !important; flex-wrap:wrap !important; align-items:center !important; gap:4px !important; width:100% !important; min-width:0 !important;}',
    '.krito-attr-vcol-head-v1623 span, .krito-attr-vcol-head-v1623 b, .krito-attr-vcol-head-v1623 strong{font-size:var(--vcol-hdr-font, 11px) !important; white-space:normal !important; word-break:break-word !important; overflow:visible !important; text-overflow:clip !important; max-width:none !important; line-height:1.2 !important;}',
    '.krito-attr-vcol-head-v1623 input[type="text"], .krito-attr-vcol-head-v1623 input[type="search"], .krito-attr-vcol-head-v1623 input:not([type="checkbox"]){width:100% !important; min-width:0 !important; max-width:100% !important; box-sizing:border-box !important; font-size:var(--vcol-chip-font, 10px) !important; padding:3px 6px !important; margin:0 !important;}',
    '.krito-attr-vcol-head-v1623 button{font-size:var(--vcol-btn-font, 9.5px) !important; padding:2px 5px !important; white-space:normal !important; line-height:1.15 !important; margin:0 !important;}',
    '.krito-attr-vcol-list-v1623{display:flex !important; flex-direction:column !important; gap:4px !important; max-height:270px !important; overflow-y:auto !important; overflow-x:hidden !important; padding-right:2px !important; width:100% !important; box-sizing:border-box !important;}',
    '.krito-attr-vcol-list-v1623::-webkit-scrollbar{width:5px;}',
    '.krito-attr-vcol-list-v1623::-webkit-scrollbar-thumb{background:#c4b5fd; border-radius:99px;}',
    '.krito-attr-vcol-list-v1623 .attr-chip{display:flex; width:100% !important; min-width:0 !important; max-width:100% !important; box-sizing:border-box !important; align-items:center !important; justify-content:space-between !important; gap:3px !important; padding:var(--vcol-pad, 4px 5px) !important; margin:0 !important; height:auto !important; flex-wrap:nowrap !important; font-size:var(--vcol-chip-font, 10.5px) !important; white-space:normal !important; word-break:break-word !important;}',
    '.krito-attr-vcol-list-v1623 .attr-chip input[type="checkbox"]{width:var(--vcol-chk, 13px) !important; height:var(--vcol-chk, 13px) !important; min-width:var(--vcol-chk, 13px) !important; flex-shrink:0 !important; margin:0 !important;}',
    '.krito-attr-vcol-list-v1623 .attr-chip > span:not(:last-child), .krito-attr-vcol-list-v1623 .attr-chip label{flex:1 1 auto !important; min-width:0 !important; max-width:none !important; font-size:var(--vcol-chip-font, 10.5px) !important; line-height:1.15 !important; white-space:normal !important; overflow:visible !important; text-overflow:clip !important; word-break:break-word !important; overflow-wrap:anywhere !important; text-align:left !important;}',
    '.krito-attr-vcol-list-v1623 .attr-chip .attr-val-plus-btn-v1617{width:var(--vcol-plus, 17px) !important; height:var(--vcol-plus, 17px) !important; min-width:var(--vcol-plus, 17px) !important; font-size:var(--vcol-badge-font, 10px) !important; margin:0 2px !important; flex-shrink:0 !important;}',
    '.krito-attr-vcol-list-v1623 .attr-chip > *:last-child{font-size:var(--vcol-badge-font, 10px) !important; padding:1px 5px !important; white-space:nowrap !important; flex-shrink:0 !important; max-width:none !important; overflow:visible !important;}',
    '@media (max-width: 768px){.krito-attr-vgrid-v1623{grid-template-columns:repeat(2, minmax(0, 1fr)) !important;}}'
  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.id = 'kritoLiveLayoutCssV1623';
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  function getActiveMonthDataV1623() {
    try {
      if (typeof getActiveDatasetBucket === 'function' && typeof ACTIVE_BRAND !== 'undefined' && typeof ACTIVE_MONTH !== 'undefined') {
        var bucket = getActiveDatasetBucket();
        return (bucket && bucket[ACTIVE_BRAND] && bucket[ACTIVE_BRAND][ACTIVE_MONTH]) ? bucket[ACTIVE_BRAND][ACTIVE_MONTH] : null;
      }
    } catch (e) {}
    return null;
  }

  // =========================================================================
  // CHANGE 1: INDIVIDUAL STORE DATA -> 2 DEDICATED COLUMNS:
  //           "Unit / Location" (+7 pill) & "Last Report Date" (🕒 date badge)
  // =========================================================================
  var storeTbodyObserver = null;

  function patchExpandDrawerRowsV1623(tbody) {
    if (!tbody) return;
    var drawers = tbody.querySelectorAll('tr.expand-drawer-row');
    for (var i = 0; i < drawers.length; i++) {
      var td = drawers[i].querySelector('td');
      if (td && td.getAttribute('data-v1623-cs') !== '1') {
        var cs = parseInt(td.getAttribute('colspan') || '1', 10);
        td.setAttribute('colspan', String(cs + 2));
        td.setAttribute('data-v1623-cs', '1');
      }
    }
  }

  function applyStoreTableTwoColumnsV1623() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;

    // 1. Add the 2 column headers right after "Party / Store Name" (once)
    var theadRow = table.querySelector('thead tr');
    if (theadRow && !theadRow.querySelector('.krito-th-unit-v1623') && theadRow.children.length >= 2) {
      var partyTh = theadRow.children[1];
      var thUnit = document.createElement('th');
      thUnit.className = 'krito-th-unit-v1623';
      thUnit.textContent = 'Unit / Location';

      var thDate = document.createElement('th');
      thDate.className = 'krito-th-date-v1623';
      thDate.textContent = 'Last Report Date';

      partyTh.insertAdjacentElement('afterend', thDate);
      partyTh.insertAdjacentElement('afterend', thUnit);
    }

    var mData = getActiveMonthDataV1623();
    var updByParty = {};
    if (mData && Array.isArray(mData.stores)) {
      for (var s = 0; s < mData.stores.length; s++) {
        var st = mData.stores[s];
        if (st && st.party && st.lastUpd) {
          updByParty[String(st.party).trim().toUpperCase()] = st.lastUpd;
        }
      }
    }

    // 2. Patch every row in tbody
    var rows = tbody.children;
    for (var i = 0; i < rows.length; i++) {
      var tr = rows[i];
      if (!tr || tr.tagName !== 'TR') continue;

      if (tr.classList.contains('expand-drawer-row')) {
        var dTd = tr.querySelector('td');
        if (dTd && dTd.getAttribute('data-v1623-cs') !== '1') {
          var cs = parseInt(dTd.getAttribute('colspan') || '1', 10);
          dTd.setAttribute('colspan', String(cs + 2));
          dTd.setAttribute('data-v1623-cs', '1');
        }
        continue;
      }

      if (tr.classList.contains('total-row')) {
        if (!tr.querySelector('.krito-td-unit-v1623') && tr.children.length >= 2) {
          var tUnit = document.createElement('td');
          tUnit.className = 'krito-td-unit-v1623';
          tUnit.textContent = '-';
          var tDate = document.createElement('td');
          tDate.className = 'krito-td-date-v1623';
          tDate.textContent = '-';
          tr.children[1].insertAdjacentElement('afterend', tDate);
          tr.children[1].insertAdjacentElement('afterend', tUnit);
        }
        continue;
      }

      var nameTd = tr.children[1];
      if (!nameTd) continue;

      // If already patched, clean up any duplicate date badge v16.17 might re-append to nameTd
      var existingDateTd = tr.querySelector('.krito-td-date-v1623');
      if (tr.querySelector('.krito-td-unit-v1623') && existingDateTd) {
        var strayBadge = nameTd.querySelector('.party-upd-badge-v1617');
        if (strayBadge) {
          if (!existingDateTd.querySelector('.party-upd-badge-v1617')) {
            existingDateTd.innerHTML = '';
            strayBadge.style.marginLeft = '0';
            existingDateTd.appendChild(strayBadge);
          } else {
            strayBadge.remove();
          }
        }
        continue;
      }

      // Extract the "+ 7" / "+ 16" / "+ 1" button from nameTd (preserving its exact click handler!)
      var unitEl = null;
      var kids = Array.from(nameTd.children);
      for (var k = 0; k < kids.length; k++) {
        var el = kids[k];
        if (el.classList && el.classList.contains('party-upd-badge-v1617')) continue;
        if (el.tagName === 'B' || el.tagName === 'STRONG') continue;
        var txt = (el.textContent || '').trim();
        if (/^\+\s*\d+/.test(txt) || el.tagName === 'BUTTON' || el.hasAttribute('onclick')) {
          unitEl = el;
          break;
        }
      }

      // Extract the Last Report Date badge from nameTd (or build from dataset fallback)
      var dateEl = nameTd.querySelector('.party-upd-badge-v1617');
      if (!dateEl) {
        var bEl = nameTd.querySelector('b');
        var pKey = bEl ? String(bEl.textContent || '').trim().toUpperCase() : '';
        var updStr = updByParty[pKey] || '';
        if (updStr) {
          dateEl = document.createElement('span');
          dateEl.className = 'party-upd-badge-v1617';
          dateEl.title = 'Party Last File Updated Date & Time';
          dateEl.textContent = '🕒 ' + updStr;
        }
      }

      var unitTd = document.createElement('td');
      unitTd.className = 'krito-td-unit-v1623';
      if (unitEl) {
        unitEl.style.marginLeft = '0';
        unitTd.appendChild(unitEl);
      } else {
        unitTd.innerHTML = '<span style="color:#94a3b8;">-</span>';
      }

      var dateTd = document.createElement('td');
      dateTd.className = 'krito-td-date-v1623';
      if (dateEl) {
        dateEl.style.marginLeft = '0';
        dateTd.appendChild(dateEl);
      } else {
        dateTd.innerHTML = '<span style="color:#94a3b8;">-</span>';
      }

      nameTd.insertAdjacentElement('afterend', dateTd);
      nameTd.insertAdjacentElement('afterend', unitTd);
    }

    // Observe dynamic "+7" drawer insertions so their colspan always matches the 2 new columns
    if (storeTbodyObserver) {
      try { storeTbodyObserver.disconnect(); } catch (e) {}
    }
    if (typeof MutationObserver === 'function') {
      storeTbodyObserver = new MutationObserver(function() {
        patchExpandDrawerRowsV1623(document.getElementById('liveStoreTbody'));
      });
      storeTbodyObserver.observe(tbody, { childList: true });
    }
  }

  // =========================================================================
  // CHANGE 2: PENDING STORES -> GROUPED CLUSTER WISE
  // =========================================================================
  function findPendingCardElementsV1623() {
    var divs = document.querySelectorAll('div, section');
    for (var i = 0; i < divs.length; i++) {
      var box = divs[i];
      if (box.classList.contains('krito-pending-cluster-wrap-v1623')) continue;
      if (box.children.length < 2 || box.children.length > 4) continue;
      if (box.querySelector('table')) continue;
      var head = box.firstElementChild;
      if (!head) continue;
      var hTxt = (head.textContent || '').toUpperCase();
      if (hTxt.includes('PENDING STORES')) {
        return { card: box, head: head, listBox: box.children[1] };
      }
    }
    return null;
  }

  function applyPendingStoresClusterWiseV1623() {
    var found = findPendingCardElementsV1623();
    if (!found || !found.listBox) return;
    if (found.listBox.classList.contains('krito-pending-cluster-wrap-v1623')) return;

    var mData = getActiveMonthDataV1623();
    var pendingArr = (mData && Array.isArray(mData.pending)) ? mData.pending : [];

    // Fallback: parse from existing DOM chips if payload pending array isn't accessible
    if (pendingArr.length === 0) {
      var pills = found.listBox.children;
      for (var p = 0; p < pills.length; p++) {
        var raw = (pills[p].getAttribute('title') || pills[p].textContent || '').replace(/^[•\s]+/, '').trim();
        if (!raw) continue;
        var m = raw.match(/\(([^()]+)\)\s*$/);
        var mgr = m ? m[1].trim() : 'Unassigned';
        var pName = m ? raw.slice(0, m.index).trim() : raw;
        pendingArr.push({ party: pName, manager: mgr });
      }
    }

    if (pendingArr.length === 0) return;

    // Group by Cluster (uses cluster / subCluster if present, otherwise manager)
    var clustersMap = {};
    for (var i = 0; i < pendingArr.length; i++) {
      var item = pendingArr[i];
      if (!item) continue;
      var cName = String(item.cluster || item.subCluster || item.manager || 'Unassigned').trim() || 'Unassigned';
      var cKey = cName.toUpperCase();
      if (!clustersMap[cKey]) clustersMap[cKey] = { label: cName.toUpperCase(), stores: [] };
      clustersMap[cKey].stores.push(String(item.party || '').trim());
    }

    var clusterKeys = Object.keys(clustersMap).sort(function(a, b) {
      if (a === 'UNASSIGNED') return 1;
      if (b === 'UNASSIGNED') return -1;
      return a.localeCompare(b);
    });

    var wrap = document.createElement('div');
    wrap.className = 'krito-pending-cluster-wrap-v1623';

    for (var ci = 0; ci < clusterKeys.length; ci++) {
      var grp = clustersMap[clusterKeys[ci]];
      grp.stores.sort(function(a, b) { return a.localeCompare(b); });

      var cCard = document.createElement('div');
      cCard.className = 'krito-pending-cluster-card-v1623';

      var cHead = document.createElement('div');
      cHead.className = 'krito-pending-cluster-head-v1623';

      var cTitle = document.createElement('span');
      cTitle.className = 'krito-pending-cluster-title-v1623';
      cTitle.textContent = '📍 CLUSTER: ' + grp.label;

      var cCnt = document.createElement('span');
      cCnt.className = 'krito-pending-cluster-count-v1623';
      cCnt.textContent = grp.stores.length + ' Pending';

      cHead.appendChild(cTitle);
      cHead.appendChild(cCnt);

      var cGrid = document.createElement('div');
      cGrid.className = 'krito-pending-cluster-grid-v1623';

      for (var si = 0; si < grp.stores.length; si++) {
        var pill = document.createElement('div');
        pill.className = 'krito-pending-store-pill-v1623';
        pill.title = grp.stores[si] + ' (' + grp.label + ')';
        pill.textContent = '• ' + grp.stores[si];
        cGrid.appendChild(pill);
      }

      cCard.appendChild(cHead);
      cCard.appendChild(cGrid);
      wrap.appendChild(cCard);
    }

    found.listBox.replaceWith(wrap);
  }

  // =========================================================================
  // CHANGE 3: HEADER QTY BREAKDOWN -> VERTICAL COLUMNS (MIN 7 PER BLOCK,
  //           AUTO-ADJUSTS COLUMNS & FONTS ON SCREEN, ZERO FONT CUT-OFF)
  // =========================================================================
  function scaleVerticalHeaderGridFontsV1623(gridEl, colCount) {
    if (!gridEl) return;
    var w = gridEl.clientWidth || window.innerWidth || 1280;
    var gap = (colCount >= 9) ? 4 : 6;
    var colPx = Math.floor((w - (colCount - 1) * gap) / colCount);

    var hdrFont = '11px', chipFont = '10.5px', badgeFont = '9.5px', btnFont = '9.5px', pad = '4px 5px', plus = '17px', chk = '13px';
    if (colPx < 130) {
      hdrFont = '9px'; chipFont = '8.5px'; badgeFont = '8px'; btnFont = '8px'; pad = '2.5px 3px'; plus = '14px'; chk = '11px';
    } else if (colPx < 165) {
      hdrFont = '10px'; chipFont = '9.5px'; badgeFont = '8.5px'; btnFont = '8.5px'; pad = '3px 4px'; plus = '15px'; chk = '12px';
    } else if (colPx < 195) {
      hdrFont = '10.5px'; chipFont = '10px'; badgeFont = '9px'; btnFont = '9px'; pad = '3.5px 5px'; plus = '16px'; chk = '12.5px';
    }

    gridEl.style.setProperty('--vcol-gap', gap + 'px');
    gridEl.style.setProperty('--vcol-hdr-font', hdrFont);
    gridEl.style.setProperty('--vcol-chip-font', chipFont);
    gridEl.style.setProperty('--vcol-badge-font', badgeFont);
    gridEl.style.setProperty('--vcol-btn-font', btnFont);
    gridEl.style.setProperty('--vcol-pad', pad);
    gridEl.style.setProperty('--vcol-plus', plus);
    gridEl.style.setProperty('--vcol-chk', chk);
  }

  function applyVerticalHeaderBreakdownV1623() {
    var attrBar = document.querySelector('.attr-bar');
    if (!attrBar) return;

    // Locate each selected header's panel box via its "Tick All" button
    var panels = [];
    var seen = new Set();
    var btns = attrBar.querySelectorAll('button');

    for (var i = 0; i < btns.length; i++) {
      if (!(btns[i].textContent || '').includes('Tick All')) continue;
      var node = btns[i];
      while (node && node.parentElement && node.parentElement !== attrBar) {
        var p = node.parentElement;
        if (p.classList && p.classList.contains('krito-attr-vgrid-v1623')) break;
        var pBtns = p.querySelectorAll('button');
        var tickCnt = 0;
        for (var t = 0; t < pBtns.length; t++) {
          if ((pBtns[t].textContent || '').includes('Tick All')) tickCnt++;
        }
        if (tickCnt > 1) break;
        node = p;
      }
      if (node && node !== attrBar && !seen.has(node)) {
        if (node.children.length === 1 && node.firstElementChild && node.firstElementChild.querySelector('.attr-chip')) {
          node = node.firstElementChild;
        }
        if (!seen.has(node)) {
          seen.add(node);
          panels.push(node);
        }
      }
    }

    if (panels.length === 0 || panels.length < 5) return;

    var gridEl = attrBar.querySelector('.krito-attr-vgrid-v1623');
    if (!gridEl) {
      gridEl = document.createElement('div');
      gridEl.className = 'krito-attr-vgrid-v1623';
      panels[0].parentElement.insertBefore(gridEl, panels[0]);
    }

    // Minimum 7 columns side-by-side in one block; auto-adjusts cleanly if > 7 headers are selected!
    var colCount = Math.max(7, panels.length);
    gridEl.style.setProperty('grid-template-columns', 'repeat(' + colCount + ', minmax(0, 1fr))', 'important');

    for (var pi = 0; pi < panels.length; pi++) {
      var panel = panels[pi];
      panel.classList.add('krito-attr-vcol-v1623');

      var kids = Array.from(panel.children);
      for (var ki = 0; ki < kids.length; ki++) {
        var kid = kids[ki];
        if (kid.querySelector('.attr-chip') && !kid.querySelector('input[type="text"]') && !kid.querySelector('button[onclick*="setAllAttrSubVals"]')) {
          kid.classList.add('krito-attr-vcol-list-v1623');
        } else if (kid.querySelector('button') || kid.querySelector('input')) {
          kid.classList.add('krito-attr-vcol-head-v1623');
        }
      }

      if (panel.parentElement !== gridEl) {
        gridEl.appendChild(panel);
      }
    }

    scaleVerticalHeaderGridFontsV1623(gridEl, colCount);
  }

  function applyAllThreeChangesV1623() {
    applyStoreTableTwoColumnsV1623();
    applyPendingStoresClusterWiseV1623();
    applyVerticalHeaderBreakdownV1623();
  }

  window.addEventListener('resize', function() {
    var gridEl = document.querySelector('.krito-attr-vgrid-v1623');
    if (gridEl) {
      var cnt = Math.max(7, gridEl.children.length);
      scaleVerticalHeaderGridFontsV1623(gridEl, cnt);
    }
  });

  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v1623) {
    var _origUpdateStoreV1623 = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      var res = _origUpdateStoreV1623.apply(this, arguments);
      applyStoreTableTwoColumnsV1623();
      return res;
    };
    window.updateStoreTableBodyOnly._v1623 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1623) {
    var _origRenderAppV1623 = window.renderApp;
    window.renderApp = function() {
      var res = _origRenderAppV1623.apply(this, arguments);
      applyAllThreeChangesV1623();
      return res;
    };
    window.renderApp._v1623 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    applyAllThreeChangesV1623();
  }

})();

/* ===== BLOCK S009_installLiveLinkFourUpgradesV1624 ===== */
(function installLiveLinkFourUpgradesV1624() {

  if (window._kritoLiveFourUpgradesV1624Installed) return;
  window._kritoLiveFourUpgradesV1624Installed = true;

  // =========================================================================
  // MINIMAL CSS STRICTLY FOR THE 4 REQUESTED FEATURES ONLY
  // =========================================================================
  var css = [
    /* 1. Header Breakdown Horizontal / Vertical Toggle */
    '.krito-hdr-view-btn-v1624{display:inline-flex;align-items:center;gap:6px;margin-left:8px;padding:6px 12px;border-radius:8px;border:1.5px solid #6366f1;background:#eef2ff;color:#312e81;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;vertical-align:middle;}',
    '.krito-hdr-view-btn-v1624:hover{background:#e0e7ff;}',
    '.krito-hdr-view-btn-v1624.is-vertical{background:#4f46e5;color:#ffffff;border-color:#4338ca;}',
    '.krito-hdr-view-btn-v1624 .krito-mode-tag-v1624{font-size:10px;padding:1px 6px;border-radius:99px;background:rgba(255,255,255,0.85);color:#312e81;font-weight:800;}',
    '.krito-hdr-view-btn-v1624.is-vertical .krito-mode-tag-v1624{background:rgba(255,255,255,0.22);color:#ffffff;}',
    '.krito-attr-vgrid-v1623.krito-hdr-horiz-v1624{display:flex !important;flex-direction:column !important;gap:10px !important;grid-template-columns:none !important;}',

    /* 2. Val Rank & Qty Rank Columns */
    '.krito-th-rank-v1624{text-align:center !important;white-space:nowrap !important;}',
    '.krito-td-rank-v1624{text-align:center !important;white-space:nowrap !important;vertical-align:middle !important;}',
    '.krito-rank-pill-v1624{display:inline-flex;align-items:center;justify-content:center;min-width:30px;padding:2px 7px;border-radius:99px;font-size:11px;font-weight:800;line-height:1.2;}',
    '.krito-rank-val-v1624{background:#e0f2fe;color:#0369a1;border:1px solid #7dd3fc;}',
    '.krito-rank-qty-v1624{background:#f3e8ff;color:#6d28d9;border:1px solid #d8b4fe;}',
    '.krito-rank-top1-v1624{background:#fef3c7 !important;color:#92400e !important;border-color:#f59e0b !important;}',
    '.krito-rank-top2-v1624{background:#f1f5f9 !important;color:#334155 !important;border-color:#94a3b8 !important;}',
    '.krito-rank-top3-v1624{background:#ffedd5 !important;color:#9a3412 !important;border-color:#fb923c !important;}',

    /* 3. Excel-Like Freeze Panes (Columns + Rows) */
    '.krito-freeze-th-btn-v1624{display:inline-flex;align-items:center;gap:3px;margin-left:6px;padding:2px 6px;border-radius:5px;border:1px solid #cbd5e1;background:#ffffff;color:#475569;font-size:10px;font-weight:800;cursor:pointer;vertical-align:middle;line-height:1.15;transition:0.15s;}',
    '.krito-freeze-th-btn-v1624:hover{background:#e0f2fe;border-color:#0284c7;color:#0369a1;}',
    '.krito-freeze-th-btn-v1624.is-primary{border-color:#10b981;background:#ecfdf5;color:#047857;}',
    '.krito-freeze-th-btn-v1624.is-frozen{background:#0284c7 !important;color:#ffffff !important;border-color:#0369a1 !important;}',
    '.krito-freeze-row-btn-v1624{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;margin-left:4px;border-radius:4px;border:1px solid transparent;background:transparent;color:#94a3b8;font-size:10px;cursor:pointer;vertical-align:middle;padding:0;transition:0.15s;}',
    'tr:hover .krito-freeze-row-btn-v1624{border-color:#cbd5e1;background:#f8fafc;color:#475569;}',
    '.krito-freeze-row-btn-v1624.is-frozen{border-color:#0284c7 !important;background:#0284c7 !important;color:#ffffff !important;}',
    '.krito-freeze-status-v1624{display:inline-flex;align-items:center;gap:6px;margin-left:8px;padding:4px 9px;border-radius:8px;background:#e0f2fe;border:1px solid #38bdf8;color:#0369a1;font-size:11px;font-weight:800;white-space:nowrap;}',
    '.krito-freeze-status-v1624 button{background:#0284c7;color:#ffffff;border:none;border-radius:5px;padding:2px 7px;font-size:10px;font-weight:800;cursor:pointer;}',
    'table.krito-has-freeze-v1624{border-collapse:separate !important;border-spacing:0 !important;}',
    '.krito-frozen-col-cell-v1624{position:sticky !important;background:#ffffff !important;}',
    'thead th.krito-frozen-col-cell-v1624{background:#f8fafc !important;}',
    'tr.total-row td.krito-frozen-col-cell-v1624{background:#f1f5f9 !important;}',
    '.krito-frozen-col-edge-v1624{box-shadow:3px 0 6px -2px rgba(2,132,199,0.32) !important;border-right:2px solid #0284c7 !important;}',
    'tr.krito-frozen-row-v1624 > td{position:sticky !important;background:#f0f9ff !important;}',
    'tr.krito-frozen-row-edge-v1624 > td{border-bottom:2px solid #0284c7 !important;box-shadow:0 3px 6px -2px rgba(2,132,199,0.28) !important;}',
    'tr.krito-frozen-row-edge-v1624 > td.krito-frozen-col-edge-v1624{box-shadow:3px 3px 6px -2px rgba(2,132,199,0.38) !important;}',

    /* 4. Individual Store Data Full-Screen Expand */
    '.krito-expand-fs-btn-v1624{display:inline-flex;align-items:center;gap:5px;margin-left:10px;padding:5px 11px;border-radius:8px;border:1.5px solid #0284c7;background:#f0f9ff;color:#0369a1;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;vertical-align:middle;}',
    '.krito-expand-fs-btn-v1624:hover{background:#e0f2fe;}',
    '.krito-expand-fs-btn-v1624.is-expanded{background:#dc2626;border-color:#b91c1c;color:#ffffff;}',
    '.krito-store-fullscreen-v1624{position:fixed !important;inset:0 !important;width:100vw !important;height:100vh !important;max-width:none !important;max-height:none !important;margin:0 !important;border-radius:0 !important;z-index:99990 !important;background:#ffffff !important;display:flex !important;flex-direction:column !important;padding:12px 16px !important;box-sizing:border-box !important;overflow:hidden !important;box-shadow:none !important;}',
    '.krito-store-fullscreen-v1624 .table-scroll{flex:1 1 auto !important;max-height:none !important;height:auto !important;overflow:auto !important;}',
    '.fs-modal-backdrop{z-index:100005 !important;}'
  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.id = 'kritoLiveFourUpgradesCssV1624';
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  // =========================================================================
  // STATE
  // =========================================================================
  var HEADER_LAYOUT_MODE = 'HORIZONTAL'; // Default = HORIZONTAL; auto-switches to VERTICAL when >= 5 headers selected
  var LAST_HEADER_COUNT  = 0;

  var FROZEN_COL_IDX = -1; // 0-based column index frozen from left (-1 = none)
  var FROZEN_ROW_IDX = -1; // 0-based data row index frozen from top (-1 = none)

  var IS_STORE_FULLSCREEN = false;
  var FULL_RANKS_CACHE = {};
  var storeDrawerObsV1624 = null;

  function getActiveContextKeyV1624() {
    var dt = (typeof ACTIVE_DATA_TYPE !== 'undefined') ? ACTIVE_DATA_TYPE : '';
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var mo = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    return dt + '|' + br + '|' + mo;
  }

  function parseTableNumV1624(str) {
    var clean = String(str || '').replace(/[₹,%\s]/g, '').trim();
    var n = parseFloat(clean);
    return isNaN(n) ? 0 : n;
  }

  // =========================================================================
  // FEATURE 1: HEADER BREAKDOWN HORIZONTAL / VERTICAL TOGGLE + AUTO >= 5
  // =========================================================================
  function scaleVerticalGridFontsV1624(gridEl, colCount) {
    if (!gridEl) return;
    var w = gridEl.clientWidth || window.innerWidth || 1280;
    var gap = (colCount >= 9) ? 4 : 6;
    var colPx = Math.floor((w - (colCount - 1) * gap) / colCount);

    var hdrFont = '11px', chipFont = '10.5px', badgeFont = '9.5px', btnFont = '9.5px', pad = '4px 5px', plus = '17px', chk = '13px';
    if (colPx < 130) {
      hdrFont = '9px'; chipFont = '8.5px'; badgeFont = '8px'; btnFont = '8px'; pad = '2.5px 3px'; plus = '14px'; chk = '11px';
    } else if (colPx < 165) {
      hdrFont = '10px'; chipFont = '9.5px'; badgeFont = '8.5px'; btnFont = '8.5px'; pad = '3px 4px'; plus = '15px'; chk = '12px';
    } else if (colPx < 195) {
      hdrFont = '10.5px'; chipFont = '10px'; badgeFont = '9px'; btnFont = '9px'; pad = '3.5px 5px'; plus = '16px'; chk = '12.5px';
    }

    gridEl.style.setProperty('--vcol-gap', gap + 'px');
    gridEl.style.setProperty('--vcol-hdr-font', hdrFont);
    gridEl.style.setProperty('--vcol-chip-font', chipFont);
    gridEl.style.setProperty('--vcol-badge-font', badgeFont);
    gridEl.style.setProperty('--vcol-btn-font', btnFont);
    gridEl.style.setProperty('--vcol-pad', pad);
    gridEl.style.setProperty('--vcol-plus', plus);
    gridEl.style.setProperty('--vcol-chk', chk);
  }

  function findHeaderPanelsV1624(attrBar) {
    var gridEl = attrBar.querySelector('.krito-attr-vgrid-v1623');
    if (gridEl && gridEl.children.length > 0) {
      return { gridEl: gridEl, panels: Array.from(gridEl.children) };
    }
    var panels = [];
    var seen = new Set();
    var btns = attrBar.querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      if (!(btns[i].textContent || '').includes('Tick All')) continue;
      var node = btns[i];
      while (node && node.parentElement && node.parentElement !== attrBar) {
        var p = node.parentElement;
        var pBtns = p.querySelectorAll('button');
        var tc = 0;
        for (var t = 0; t < pBtns.length; t++) {
          if ((pBtns[t].textContent || '').includes('Tick All')) tc++;
        }
        if (tc > 1) break;
        node = p;
      }
      if (node && node !== attrBar && !seen.has(node)) {
        if (node.children.length === 1 && node.firstElementChild && node.firstElementChild.querySelector('.attr-chip')) {
          node = node.firstElementChild;
        }
        if (!seen.has(node)) {
          seen.add(node);
          panels.push(node);
        }
      }
    }
    return { gridEl: gridEl, panels: panels };
  }

  function applyHeaderLayoutModeV1624(skipAutoCheck) {
    var attrBar = document.querySelector('.attr-bar');
    if (!attrBar) return;

    var found = findHeaderPanelsV1624(attrBar);
    var panels = found.panels;
    var gridEl = found.gridEl;

    // Auto-convert to VERTICAL when 5 or more headers are selected; default HORIZONTAL when < 5
    if (!skipAutoCheck && panels.length !== LAST_HEADER_COUNT) {
      if (panels.length >= 5 && LAST_HEADER_COUNT < 5) {
        HEADER_LAYOUT_MODE = 'VERTICAL';
      } else if (panels.length < 5 && LAST_HEADER_COUNT >= 5) {
        HEADER_LAYOUT_MODE = 'HORIZONTAL';
      }
      LAST_HEADER_COUNT = panels.length;
    }

    // Mount Toggle Button right next to "-- Clear / Add Header --" select box
    var sel = attrBar.querySelector('select');
    if (sel) {
      var btn = document.getElementById('kritoHeaderLayoutToggleBtnV1624');
      if (!btn) {
        btn = document.createElement('button');
        btn.id = 'kritoHeaderLayoutToggleBtnV1624';
        btn.type = 'button';
        btn.className = 'krito-hdr-view-btn-v1624';
        btn.addEventListener('click', function(ev) {
          ev.preventDefault();
          ev.stopPropagation();
          HEADER_LAYOUT_MODE = (HEADER_LAYOUT_MODE === 'VERTICAL') ? 'HORIZONTAL' : 'VERTICAL';
          applyHeaderLayoutModeV1624(true);
        });
      }
      if (btn.previousElementSibling !== sel) {
        sel.insertAdjacentElement('afterend', btn);
      }
      var isVert = (HEADER_LAYOUT_MODE === 'VERTICAL');
      btn.classList.toggle('is-vertical', isVert);
      btn.title = isVert
        ? 'Currently Vertical View (Click to switch to Horizontal)'
        : 'Currently Horizontal View (Click to switch to Vertical | Auto-Vertical on 5+ Headers)';
      btn.innerHTML = isVert
        ? '<span>↕️ Vertical</span><span class="krito-mode-tag-v1624">⇄ Horizontal</span>'
        : '<span>↔️ Horizontal</span><span class="krito-mode-tag-v1624">⇄ Vertical</span>';
    }

    if (panels.length === 0) return;

    if (!gridEl) {
      gridEl = document.createElement('div');
      gridEl.className = 'krito-attr-vgrid-v1623';
      panels[0].parentElement.insertBefore(gridEl, panels[0]);
      for (var m = 0; m < panels.length; m++) gridEl.appendChild(panels[m]);
    }

    if (HEADER_LAYOUT_MODE === 'HORIZONTAL') {
      gridEl.classList.add('krito-hdr-horiz-v1624');
      gridEl.style.removeProperty('grid-template-columns');
      for (var i = 0; i < panels.length; i++) {
        var panel = panels[i];
        panel.classList.remove('krito-attr-vcol-v1623');
        var kids = Array.from(panel.children);
        for (var k = 0; k < kids.length; k++) {
          kids[k].classList.remove('krito-attr-vcol-head-v1623', 'krito-attr-vcol-list-v1623');
        }
      }
    } else {
      gridEl.classList.remove('krito-hdr-horiz-v1624');
      var colCount = Math.max(7, panels.length);
      gridEl.style.setProperty('grid-template-columns', 'repeat(' + colCount + ', minmax(0, 1fr))', 'important');
      for (var pi = 0; pi < panels.length; pi++) {
        var pEl = panels[pi];
        pEl.classList.add('krito-attr-vcol-v1623');
        var pKids = Array.from(pEl.children);
        for (var ki = 0; ki < pKids.length; ki++) {
          var kid = pKids[ki];
          if (kid.querySelector('.attr-chip') && !kid.querySelector('input[type="text"]') && !kid.querySelector('button[onclick*="setAllAttrSubVals"]')) {
            kid.classList.add('krito-attr-vcol-list-v1623');
          } else if (kid.querySelector('button') || kid.querySelector('input')) {
            kid.classList.add('krito-attr-vcol-head-v1623');
          }
        }
      }
      scaleVerticalGridFontsV1624(gridEl, colCount);
    }
  }

  // =========================================================================
  // FEATURE 2: TWO RANK COLUMNS (Val Rank & Qty Rank) + SORT BY HIGHEST VALUE
  // =========================================================================
  function getQtyAndValColIndicesV1624(theadRow) {
    var qtyIdx = -1, valIdx = -1;
    if (!theadRow) return { qtyIdx: -1, valIdx: -1 };
    var ths = theadRow.children;
    for (var i = 0; i < ths.length; i++) {
      var raw = (ths[i].getAttribute('data-orig-title-v1624') || ths[i].textContent || '').replace(/❄️|Freeze|Frozen/g, '').trim().toUpperCase();
      if (qtyIdx === -1 && raw === 'QTY') {
        qtyIdx = i;
        if (i + 1 < ths.length) {
          var nxt = (ths[i + 1].getAttribute('data-orig-title-v1624') || ths[i + 1].textContent || '').toUpperCase();
          if (!nxt.startsWith('LY ')) valIdx = i + 1;
        }
        break;
      }
    }
    if (valIdx === -1) {
      for (var j = 0; j < ths.length; j++) {
        var t = (ths[j].getAttribute('data-orig-title-v1624') || ths[j].textContent || '').toUpperCase();
        if (!t.startsWith('LY ') && (t.includes('NET VALUE') || t.includes('VALUE') || t.includes('COLLECTION') || t.includes('TARGET'))) {
          valIdx = j;
          break;
        }
      }
    }
    return { qtyIdx: qtyIdx, valIdx: valIdx };
  }

  function makeRankBadgeHtmlV1624(rankNum, kind) {
    if (!rankNum || rankNum <= 0) return '<span style="color:#94a3b8;">-</span>';
    var topCls = rankNum === 1 ? ' krito-rank-top1-v1624' : (rankNum === 2 ? ' krito-rank-top2-v1624' : (rankNum === 3 ? ' krito-rank-top3-v1624' : ''));
    var baseCls = (kind === 'VAL') ? 'krito-rank-val-v1624' : 'krito-rank-qty-v1624';
    return '<span class="krito-rank-pill-v1624 ' + baseCls + topCls + '">#' + rankNum + '</span>';
  }

  function patchExpandDrawerColspanV1624(tbody) {
    if (!tbody) return;
    var drawers = tbody.querySelectorAll('tr.expand-drawer-row');
    for (var i = 0; i < drawers.length; i++) {
      var td = drawers[i].querySelector('td');
      if (td && td.getAttribute('data-v1624-cs') !== '1') {
        var cs = parseInt(td.getAttribute('colspan') || '1', 10);
        td.setAttribute('colspan', String(cs + 2));
        td.setAttribute('data-v1624-cs', '1');
      }
    }
  }

  function applyRankColumnsAndValueSortV1624() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    if (!theadRow || theadRow.children.length < 2) return;

    // 1. Add "Val Rank" and "Qty Rank" headers right after "#" (once)
    var hadRankHeaders = !!theadRow.querySelector('.krito-th-valrank-v1624');
    if (!hadRankHeaders) {
      var hashTh = theadRow.children[0];
      var thValRank = document.createElement('th');
      thValRank.className = 'krito-th-rank-v1624 krito-th-valrank-v1624';
      thValRank.textContent = 'Val Rank';
      thValRank.setAttribute('data-orig-title-v1624', 'Val Rank');

      var thQtyRank = document.createElement('th');
      thQtyRank.className = 'krito-th-rank-v1624 krito-th-qtyrank-v1624';
      thQtyRank.textContent = 'Qty Rank';
      thQtyRank.setAttribute('data-orig-title-v1624', 'Qty Rank');

      hashTh.insertAdjacentElement('afterend', thQtyRank);
      hashTh.insertAdjacentElement('afterend', thValRank);
    }

    var cols = getQtyAndValColIndicesV1624(theadRow);

    // 2. Collect rows (grouping any expand-drawer-row with its parent row)
    var rawRows = Array.from(tbody.children);
    var dataItems = [];
    var totalRows = [];

    for (var i = 0; i < rawRows.length; i++) {
      var tr = rawRows[i];
      if (!tr || tr.tagName !== 'TR') continue;

      if (tr.classList.contains('expand-drawer-row')) {
        if (dataItems.length > 0) dataItems[dataItems.length - 1].drawers.push(tr);
        continue;
      }
      if (tr.classList.contains('total-row')) {
        totalRows.push(tr);
        continue;
      }

      var alreadyHasRankCells = !!tr.querySelector('.krito-td-valrank-v1624');
      var idxShift = alreadyHasRankCells ? 0 : 2;
      var qCellIdx = (cols.qtyIdx >= 0) ? (cols.qtyIdx - idxShift) : -1;
      var vCellIdx = (cols.valIdx >= 0) ? (cols.valIdx - idxShift) : -1;

      var qtyNum = (qCellIdx >= 0 && tr.children[qCellIdx]) ? parseTableNumV1624(tr.children[qCellIdx].textContent) : 0;
      var valNum = (vCellIdx >= 0 && tr.children[vCellIdx]) ? parseTableNumV1624(tr.children[vCellIdx].textContent) : 0;

      var bEl = tr.querySelector('td b');
      var partyUp = bEl ? String(bEl.textContent || '').trim().toUpperCase() : ('ROW_' + i);

      dataItems.push({ tr: tr, drawers: [], partyUp: partyUp, qtyNum: qtyNum, valNum: valNum, hasRankCells: alreadyHasRankCells });
    }

    // 3. Sort rows by Highest Value first (tie-breaker: Highest Qty)
    dataItems.sort(function(a, b) {
      return (b.valNum - a.valNum) || (b.qtyNum - a.qtyNum);
    });

    // 4. Compute Excel RANK.EQ for Value and Qty
    var searchEl = document.getElementById('liveStoreSearch');
    var isSearching = !!(searchEl && searchEl.value && searchEl.value.trim().length > 0);
    var ctxKey = getActiveContextKeyV1624();

    var rankLookup = {};
    if (!isSearching || !FULL_RANKS_CACHE[ctxKey]) {
      var byVal = dataItems.slice().sort(function(a, b) { return b.valNum - a.valNum; });
      var valRankMap = {};
      for (var vi = 0; vi < byVal.length; vi++) {
        var vRank = (vi > 0 && byVal[vi].valNum === byVal[vi - 1].valNum) ? valRankMap[byVal[vi - 1].partyUp] : (vi + 1);
        valRankMap[byVal[vi].partyUp] = vRank;
      }

      var byQty = dataItems.slice().sort(function(a, b) { return b.qtyNum - a.qtyNum; });
      var qtyRankMap = {};
      for (var qi = 0; qi < byQty.length; qi++) {
        var qRank = (qi > 0 && byQty[qi].qtyNum === byQty[qi - 1].qtyNum) ? qtyRankMap[byQty[qi - 1].partyUp] : (qi + 1);
        qtyRankMap[byQty[qi].partyUp] = qRank;
      }

      for (var ri = 0; ri < dataItems.length; ri++) {
        var it = dataItems[ri];
        rankLookup[it.partyUp] = {
          valRank: (cols.valIdx >= 0) ? (valRankMap[it.partyUp] || 0) : 0,
          qtyRank: (cols.qtyIdx >= 0) ? (qtyRankMap[it.partyUp] || 0) : 0
        };
      }
      if (!isSearching && dataItems.length > 0) {
        FULL_RANKS_CACHE[ctxKey] = rankLookup;
      }
    } else {
      rankLookup = FULL_RANKS_CACHE[ctxKey];
    }

    // 5. Re-append sorted rows & populate Val Rank / Qty Rank cells + serial #
    var frag = document.createDocumentFragment();
    for (var d = 0; d < dataItems.length; d++) {
      var item = dataItems[d];
      var tr = item.tr;
      var rInfo = rankLookup[item.partyUp] || { valRank: d + 1, qtyRank: d + 1 };

      var numTd = tr.children[0];
      if (numTd) {
        numTd.setAttribute('data-row-idx-v1624', String(d));
        numTd.innerHTML = '<span>' + (d + 1) + '</span>' +
          '<button type="button" class="krito-freeze-row-btn-v1624' + (FROZEN_ROW_IDX === d ? ' is-frozen' : '') + '" data-freeze-row-v1624="' + d + '" title="Freeze top rows up to Row ' + (d + 1) + ' (Excel Freeze Panes)">❄️</button>';
      }

      if (!item.hasRankCells) {
        var tdValR = document.createElement('td');
        tdValR.className = 'krito-td-rank-v1624 krito-td-valrank-v1624';
        tdValR.innerHTML = makeRankBadgeHtmlV1624(rInfo.valRank, 'VAL');

        var tdQtyR = document.createElement('td');
        tdQtyR.className = 'krito-td-rank-v1624 krito-td-qtyrank-v1624';
        tdQtyR.innerHTML = makeRankBadgeHtmlV1624(rInfo.qtyRank, 'QTY');

        tr.children[0].insertAdjacentElement('afterend', tdQtyR);
        tr.children[0].insertAdjacentElement('afterend', tdValR);
      } else {
        var vrTd = tr.querySelector('.krito-td-valrank-v1624');
        var qrTd = tr.querySelector('.krito-td-qtyrank-v1624');
        if (vrTd) vrTd.innerHTML = makeRankBadgeHtmlV1624(rInfo.valRank, 'VAL');
        if (qrTd) qrTd.innerHTML = makeRankBadgeHtmlV1624(rInfo.qtyRank, 'QTY');
      }

      frag.appendChild(tr);
      for (var dr = 0; dr < item.drawers.length; dr++) {
        frag.appendChild(item.drawers[dr]);
      }
    }

    for (var ti = 0; ti < totalRows.length; ti++) {
      var tRow = totalRows[ti];
      if (!tRow.querySelector('.krito-td-valrank-v1624') && tRow.children.length >= 1) {
        var tVR = document.createElement('td');
        tVR.className = 'krito-td-rank-v1624 krito-td-valrank-v1624';
        tVR.textContent = '-';
        var tQR = document.createElement('td');
        tQR.className = 'krito-td-rank-v1624 krito-td-qtyrank-v1624';
        tQR.textContent = '-';
        tRow.children[0].insertAdjacentElement('afterend', tQR);
        tRow.children[0].insertAdjacentElement('afterend', tVR);
      }
      frag.appendChild(tRow);
    }

    tbody.appendChild(frag);
    patchExpandDrawerColspanV1624(tbody);

    if (storeDrawerObsV1624) {
      try { storeDrawerObsV1624.disconnect(); } catch (e) {}
    }
    if (typeof MutationObserver === 'function') {
      storeDrawerObsV1624 = new MutationObserver(function() {
        patchExpandDrawerColspanV1624(document.getElementById('liveStoreTbody'));
      });
      storeDrawerObsV1624.observe(tbody, { childList: true });
    }
  }

  // =========================================================================
  // FEATURE 3: EXCEL-LIKE FREEZE PANES (ANY COLUMN HEADER + ANY ROW / LINE)
  // =========================================================================
  function mountFreezeButtonsOnHeadersV1624(table) {
    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;
    var ths = theadRow.children;

    for (var i = 0; i < ths.length; i++) {
      var th = ths[i];
      if (!th.getAttribute('data-orig-title-v1624')) {
        th.setAttribute('data-orig-title-v1624', (th.textContent || '').trim());
      }
      var origLabel = (th.getAttribute('data-orig-title-v1624') || '').trim();
      var isPartyCol = origLabel.toUpperCase().includes('PARTY / STORE NAME');

      var fBtn = th.querySelector('.krito-freeze-th-btn-v1624');
      if (!fBtn) {
        fBtn = document.createElement('button');
        fBtn.type = 'button';
        fBtn.className = 'krito-freeze-th-btn-v1624' + (isPartyCol ? ' is-primary' : '');
        fBtn.addEventListener('click', function(ev) {
          ev.preventDefault();
          ev.stopPropagation();
          var colIdx = parseInt(this.getAttribute('data-freeze-col-v1624') || '-1', 10);
          FROZEN_COL_IDX = (FROZEN_COL_IDX === colIdx) ? -1 : colIdx;
          applyExcelFreezePanesV1624();
        });
        th.appendChild(fBtn);
      }
      fBtn.setAttribute('data-freeze-col-v1624', String(i));
      var isActive = (FROZEN_COL_IDX === i);
      fBtn.classList.toggle('is-frozen', isActive);
      if (isPartyCol) {
        fBtn.textContent = isActive ? '❄️ Frozen' : '❄️ Freeze';
        fBtn.title = isActive ? 'Click to Unfreeze columns' : 'Freeze Panes up to Party / Store Name (Excel Freeze)';
      } else {
        fBtn.textContent = '❄️';
        fBtn.title = isActive ? ('Unfreeze ' + origLabel) : ('Freeze Panes up to ' + origLabel);
      }
    }
  }

  function applyExcelFreezePanesV1624() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;

    mountFreezeButtonsOnHeadersV1624(table);

    var thead = table.querySelector('thead');
    var theadRow = thead ? thead.querySelector('tr') : null;
    if (!theadRow) return;

    var ths = Array.from(theadRow.children);
    var allBodyRows = Array.from(tbody.children);
    var dataRows = allBodyRows.filter(function(r) {
      return r.tagName === 'TR' && !r.classList.contains('expand-drawer-row') && !r.classList.contains('total-row');
    });

    if (FROZEN_COL_IDX >= ths.length) FROZEN_COL_IDX = ths.length - 1;
    var effectiveRowFreeze = Math.min(FROZEN_ROW_IDX, dataRows.length - 1);

    // 1. Reset previous freeze styles cleanly
    var hasAnyFreeze = (FROZEN_COL_IDX >= 0 || effectiveRowFreeze >= 0);
    table.classList.toggle('krito-has-freeze-v1624', hasAnyFreeze);

    for (var c = 0; c < ths.length; c++) {
      ths[c].classList.remove('krito-frozen-col-cell-v1624', 'krito-frozen-col-edge-v1624');
      ths[c].style.left = '';
      ths[c].style.zIndex = '40';
      ths[c].style.top = '0px';
      ths[c].style.position = 'sticky';
    }
    for (var r = 0; r < allBodyRows.length; r++) {
      var tr = allBodyRows[r];
      tr.classList.remove('krito-frozen-row-v1624', 'krito-frozen-row-edge-v1624');
      var tds = tr.children;
      for (var j = 0; j < tds.length; j++) {
        tds[j].classList.remove('krito-frozen-col-cell-v1624', 'krito-frozen-col-edge-v1624');
        tds[j].style.left = '';
        tds[j].style.top = '';
        tds[j].style.zIndex = '';
      }
    }

    // 2. Compute exact column widths for sticky left offsets
    var colLefts = [];
    if (FROZEN_COL_IDX >= 0) {
      var cumLeft = 0;
      for (var ci = 0; ci <= FROZEN_COL_IDX; ci++) {
        colLefts.push(cumLeft);
        cumLeft += ths[ci].getBoundingClientRect().width;
      }

      for (var hc = 0; hc <= FROZEN_COL_IDX; hc++) {
        ths[hc].classList.add('krito-frozen-col-cell-v1624');
        if (hc === FROZEN_COL_IDX) ths[hc].classList.add('krito-frozen-col-edge-v1624');
        ths[hc].style.left = colLefts[hc] + 'px';
        ths[hc].style.zIndex = '55';
      }

      for (var br = 0; br < allBodyRows.length; br++) {
        var bTr = allBodyRows[br];
        if (bTr.classList.contains('expand-drawer-row')) continue;
        for (var bc = 0; bc <= FROZEN_COL_IDX && bc < bTr.children.length; bc++) {
          var td = bTr.children[bc];
          td.classList.add('krito-frozen-col-cell-v1624');
          if (bc === FROZEN_COL_IDX) td.classList.add('krito-frozen-col-edge-v1624');
          td.style.left = colLefts[bc] + 'px';
          td.style.zIndex = '20';
        }
      }
    }

    // 3. Apply row freeze (rows 0..effectiveRowFreeze locked right below sticky <thead>)
    if (effectiveRowFreeze >= 0) {
      var cumTop = thead ? thead.getBoundingClientRect().height : 36;
      for (var ri = 0; ri <= effectiveRowFreeze; ri++) {
        var fRow = dataRows[ri];
        fRow.classList.add('krito-frozen-row-v1624');
        if (ri === effectiveRowFreeze) fRow.classList.add('krito-frozen-row-edge-v1624');
        var fCells = fRow.children;
        for (var fc = 0; fc < fCells.length; fc++) {
          fCells[fc].style.top = cumTop + 'px';
          fCells[fc].style.zIndex = (FROZEN_COL_IDX >= 0 && fc <= FROZEN_COL_IDX) ? '42' : '30';
        }
        cumTop += fRow.getBoundingClientRect().height;
      }
    }

    for (var dr = 0; dr < dataRows.length; dr++) {
      var rBtn = dataRows[dr].querySelector('.krito-freeze-row-btn-v1624');
      if (rBtn) rBtn.classList.toggle('is-frozen', dr === FROZEN_ROW_IDX);
    }

    updateFreezeStatusBadgeV1624(ths, effectiveRowFreeze);
  }

  document.addEventListener('click', function(ev) {
    var rBtn = ev.target && ev.target.closest ? ev.target.closest('.krito-freeze-row-btn-v1624') : null;
    if (!rBtn) return;
    ev.preventDefault();
    ev.stopPropagation();
    var rIdx = parseInt(rBtn.getAttribute('data-freeze-row-v1624') || '-1', 10);
    FROZEN_ROW_IDX = (FROZEN_ROW_IDX === rIdx) ? -1 : rIdx;
    applyExcelFreezePanesV1624();
  });

  // =========================================================================
  // FEATURE 4: EXPAND "INDIVIDUAL STORE DATA" TO FULL SCREEN
  // =========================================================================
  function getStoreCardAndHeaderV1624() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return null;
    var table = tbody.closest('table');
    if (!table) return null;
    var scrollBox = table.closest('.table-scroll') || table.parentElement;
    var card = scrollBox ? scrollBox.parentElement : null;
    if (!card) return null;
    var headBar = scrollBox.previousElementSibling;
    return { card: card, scrollBox: scrollBox, headBar: headBar };
  }

  function updateFreezeStatusBadgeV1624(ths, effectiveRowFreeze) {
    var info = getStoreCardAndHeaderV1624();
    if (!info || !info.headBar) return;
    var old = document.getElementById('kritoFreezeStatusBadgeV1624');

    if (FROZEN_COL_IDX < 0 && effectiveRowFreeze < 0) {
      if (old) old.remove();
      return;
    }

    var parts = [];
    if (FROZEN_COL_IDX >= 0 && ths && ths[FROZEN_COL_IDX]) {
      var colTitle = (ths[FROZEN_COL_IDX].getAttribute('data-orig-title-v1624') || '').trim();
      parts.push('Col: ' + colTitle);
    }
    if (effectiveRowFreeze >= 0) {
      parts.push('Rows: 1–' + (effectiveRowFreeze + 1));
    }

    if (!old) {
      old = document.createElement('span');
      old.id = 'kritoFreezeStatusBadgeV1624';
      old.className = 'krito-freeze-status-v1624';
      var fsBtn = document.getElementById('kritoStoreExpandFsBtnV1624');
      if (fsBtn && fsBtn.parentElement) {
        fsBtn.insertAdjacentElement('afterend', old);
      } else {
        info.headBar.insertBefore(old, info.headBar.lastElementChild || null);
      }
    }
    old.innerHTML = '<span>❄️ ' + parts.join(' | ') + '</span><button type="button" id="kritoUnfreezeAllBtnV1624">✖ Unfreeze</button>';
    var uBtn = document.getElementById('kritoUnfreezeAllBtnV1624');
    if (uBtn) {
      uBtn.onclick = function(ev) {
        ev.stopPropagation();
        FROZEN_COL_IDX = -1;
        FROZEN_ROW_IDX = -1;
        applyExcelFreezePanesV1624();
      };
    }
  }

  function syncStoreFullScreenStateV1624() {
    var info = getStoreCardAndHeaderV1624();
    if (!info || !info.card) return;

    info.card.classList.toggle('krito-store-fullscreen-v1624', IS_STORE_FULLSCREEN);
    document.body.style.overflow = IS_STORE_FULLSCREEN ? 'hidden' : '';

    var btn = document.getElementById('kritoStoreExpandFsBtnV1624');
    if (btn) {
      btn.classList.toggle('is-expanded', IS_STORE_FULLSCREEN);
      btn.textContent = IS_STORE_FULLSCREEN ? '✖ Exit Full Screen' : '⛶ Full Screen';
      btn.title = IS_STORE_FULLSCREEN ? 'Exit Full Screen (Esc)' : 'Expand Individual Store Data to Full Screen';
    }
  }

  function mountStoreExpandButtonV1624() {
    var info = getStoreCardAndHeaderV1624();
    if (!info || !info.headBar) return;

    var titleEl = null;
    var kids = Array.from(info.headBar.children);
    for (var i = 0; i < kids.length; i++) {
      if ((kids[i].textContent || '').toUpperCase().includes('INDIVIDUAL STORE DATA') && !kids[i].querySelector('input')) {
        titleEl = kids[i];
        break;
      }
    }

    var btn = document.getElementById('kritoStoreExpandFsBtnV1624');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'kritoStoreExpandFsBtnV1624';
      btn.type = 'button';
      btn.className = 'krito-expand-fs-btn-v1624';
      btn.addEventListener('click', function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        IS_STORE_FULLSCREEN = !IS_STORE_FULLSCREEN;
        syncStoreFullScreenStateV1624();
        setTimeout(applyExcelFreezePanesV1624, 30);
      });
    }

    if (titleEl) {
      if (btn.parentElement !== titleEl) {
        titleEl.style.display = 'inline-flex';
        titleEl.style.alignItems = 'center';
        titleEl.style.flexWrap = 'wrap';
        titleEl.appendChild(btn);
      }
    } else if (btn.parentElement !== info.headBar) {
      info.headBar.insertBefore(btn, info.headBar.firstChild);
    }

    syncStoreFullScreenStateV1624();
  }

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && IS_STORE_FULLSCREEN) {
      if (document.querySelector('.fs-modal-backdrop')) return;
      IS_STORE_FULLSCREEN = false;
      syncStoreFullScreenStateV1624();
      setTimeout(applyExcelFreezePanesV1624, 30);
    }
  });

  // =========================================================================
  // ORCHESTRATOR + CLEAN HOOKS ON TOP OF EXISTING SCRIPTS
  // =========================================================================
  function applyAllFourUpgradesV1624() {
    applyHeaderLayoutModeV1624(false);
    applyRankColumnsAndValueSortV1624();
    mountStoreExpandButtonV1624();
    applyExcelFreezePanesV1624();
  }

  window.addEventListener('resize', function() {
    if (HEADER_LAYOUT_MODE === 'VERTICAL') {
      var g = document.querySelector('.krito-attr-vgrid-v1623');
      if (g && !g.classList.contains('krito-hdr-horiz-v1624')) {
        scaleVerticalGridFontsV1624(g, Math.max(7, g.children.length));
      }
    }
    if (FROZEN_COL_IDX >= 0 || FROZEN_ROW_IDX >= 0) {
      applyExcelFreezePanesV1624();
    }
  });

  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v1624) {
    var _origUpdateStoreV1624 = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      var res = _origUpdateStoreV1624.apply(this, arguments);
      applyRankColumnsAndValueSortV1624();
      mountStoreExpandButtonV1624();
      applyExcelFreezePanesV1624();
      return res;
    };
    window.updateStoreTableBodyOnly._v1624 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1624) {
    var _origRenderAppV1624 = window.renderApp;
    window.renderApp = function() {
      var res = _origRenderAppV1624.apply(this, arguments);
      applyAllFourUpgradesV1624();
      return res;
    };
    window.renderApp._v1624 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    applyAllFourUpgradesV1624();
  }

})();

/* ===== BLOCK S010_installLiveLinkHorizExpandAndAutoFitV1625 ===== */
(function installLiveLinkHorizExpandAndAutoFitV1625() {

  if (window._kritoLiveHorizAutoFitV1625Installed) return;
  window._kritoLiveHorizAutoFitV1625Installed = true;

  // =========================================================================
  // MINIMAL CSS STRICTLY FOR THE 2 REQUESTED CHANGES ONLY
  // =========================================================================
  var css = [
    /* 1. Horizontal Header Breakdown: Full 100% Width Expand (like original Horizontal view) */
    '.krito-attr-vgrid-v1623.krito-hdr-horiz-v1624{display:flex !important; flex-direction:column !important; align-items:stretch !important; width:100% !important; max-width:100% !important; gap:10px !important; box-sizing:border-box !important;}',
    '.krito-attr-vgrid-v1623.krito-hdr-horiz-v1624 > *{width:100% !important; max-width:100% !important; min-width:0 !important; box-sizing:border-box !important;}',

    /* 2. Individual Store Data: Excel AutoFit Column Width (Tight Distance, Zero Data Cut-Off) */
    'table.krito-autofit-table-v1625, table:has(#liveStoreTbody){width:max-content !important; min-width:0 !important; table-layout:auto !important;}',
    'table.krito-autofit-table-v1625 thead th, table:has(#liveStoreTbody) thead th{padding:6px 7px !important; white-space:nowrap !important; width:auto !important; min-width:0 !important;}',
    'table.krito-autofit-table-v1625 tbody td, table:has(#liveStoreTbody) tbody td{padding:5px 7px !important; white-space:nowrap !important; width:auto !important; min-width:0 !important;}',
    'table.krito-autofit-table-v1625 tbody tr.expand-drawer-row td, table:has(#liveStoreTbody) tbody tr.expand-drawer-row td{white-space:normal !important; padding:8px 10px !important;}',
    'table.krito-autofit-table-v1625 thead th .krito-freeze-th-btn-v1624, table:has(#liveStoreTbody) thead th .krito-freeze-th-btn-v1624{margin-left:3px !important; padding:1px 4px !important; font-size:9px !important;}',
    'table.krito-autofit-table-v1625 thead th .krito-freeze-th-btn-v1624.is-primary, table:has(#liveStoreTbody) thead th .krito-freeze-th-btn-v1624.is-primary{padding:1px 6px !important; font-size:9.5px !important;}',
    'table.krito-autofit-table-v1625 tbody td .krito-freeze-row-btn-v1624, table:has(#liveStoreTbody) tbody td .krito-freeze-row-btn-v1624{width:15px !important; height:15px !important; margin-left:2px !important; font-size:9px !important;}',
    'table.krito-autofit-table-v1625 .krito-rank-pill-v1624, table:has(#liveStoreTbody) .krito-rank-pill-v1624{min-width:24px !important; padding:1px 6px !important; font-size:10.5px !important;}'
  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.id = 'kritoLiveHorizAutoFitCssV1625';
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  var defaultPartyFreezeDone = false;
  var userChangedFreezeManually = false;

  // Respect manual user Freeze / Unfreeze actions (never override user's choice once clicked)
  document.addEventListener('click', function(ev) {
    if (!ev.isTrusted) return;
    if (ev.target && ev.target.closest) {
      if (ev.target.closest('.krito-freeze-th-btn-v1624') || ev.target.closest('#kritoUnfreezeAllBtnV1624')) {
        userChangedFreezeManually = true;
      }
    }
  }, true);

  function applyAutoFitAndDefaultPartyFreezeV1625() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;

    var addedAutoFitNow = !table.classList.contains('krito-autofit-table-v1625');
    if (addedAutoFitNow) {
      table.classList.add('krito-autofit-table-v1625');
    }

    // By default, auto-freeze up to "Party / Store Name" on first load
    if (!defaultPartyFreezeDone && !userChangedFreezeManually) {
      var anyFrozen = table.querySelector('thead .krito-freeze-th-btn-v1624.is-frozen');
      if (anyFrozen) {
        defaultPartyFreezeDone = true;
      } else {
        var partyFreezeBtn = table.querySelector('thead .krito-freeze-th-btn-v1624.is-primary');
        if (partyFreezeBtn) {
          defaultPartyFreezeDone = true;
          requestAnimationFrame(function() {
            if (userChangedFreezeManually) return;
            var curTb = document.getElementById('liveStoreTbody');
            var curTbl = curTb ? curTb.closest('table') : null;
            var freshBtn = curTbl ? curTbl.querySelector('thead .krito-freeze-th-btn-v1624.is-primary') : null;
            if (freshBtn && !freshBtn.classList.contains('is-frozen') && !curTbl.querySelector('thead .krito-freeze-th-btn-v1624.is-frozen')) {
              freshBtn.click();
            }
          });
          return;
        }
      }
    }

    // Recalculate frozen sticky column offsets cleanly whenever AutoFit class is applied
    if (addedAutoFitNow && table.querySelector('thead .krito-freeze-th-btn-v1624.is-frozen')) {
      requestAnimationFrame(function() {
        try { window.dispatchEvent(new Event('resize')); } catch (e) {}
      });
    }
  }

  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v1625) {
    var _origUpdateStoreV1625 = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      var res = _origUpdateStoreV1625.apply(this, arguments);
      applyAutoFitAndDefaultPartyFreezeV1625();
      return res;
    };
    window.updateStoreTableBodyOnly._v1625 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1625) {
    var _origRenderAppV1625 = window.renderApp;
    window.renderApp = function() {
      var res = _origRenderAppV1625.apply(this, arguments);
      applyAutoFitAndDefaultPartyFreezeV1625();
      return res;
    };
    window.renderApp._v1625 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    applyAutoFitAndDefaultPartyFreezeV1625();
  }

})();

/* ===== BLOCK S011_installDateReportTabsAndHideColsV1626 ===== */
(function installDateReportTabsAndHideColsV1626() {

  if (window._kritoDateTabsHideColsV1626Installed) return;
  window._kritoDateTabsHideColsV1626Installed = true;

  // =========================================================================
  // MINIMAL CSS STRICTLY FOR: (1) TABS, (2) DATE & MONTH REPORT + POPUPS, (3) HIDE COLUMNS
  // =========================================================================
  var css = [
    /* Tab Switcher Buttons */
    '.krito-store-tabs-v1626{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;vertical-align:middle;}',
    '.krito-store-tab-btn-v1626{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
    '.krito-store-tab-btn-v1626:hover{background:#eef2ff;border-color:#818cf8;color:#312e81;}',
    '.krito-store-tab-btn-v1626.is-active{background:#1e293b;color:#ffffff;border-color:#0f172a;box-shadow:0 2px 6px rgba(15,23,42,0.18);}',
    '.krito-store-tab-btn-v1626 .tab-cnt{font-size:10.5px;padding:1px 6px;border-radius:99px;background:rgba(148,163,184,0.22);font-weight:800;}',
    '.krito-store-tab-btn-v1626.is-active .tab-cnt{background:rgba(255,255,255,0.2);color:#f8fafc;}',

    /* Hide Columns Button + Popover Menu */
    '.krito-hide-col-wrap-v1626{position:relative;display:inline-flex;align-items:center;margin-left:8px;vertical-align:middle;}',
    '.krito-hide-col-btn-v1626{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:8px;border:1.5px solid #7c3aed;background:#f5f3ff;color:#5b21b6;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
    '.krito-hide-col-btn-v1626:hover{background:#ede9fe;}',
    '.krito-hide-col-btn-v1626.has-hidden{background:#6d28d9;color:#ffffff;border-color:#5b21b6;}',
    '.krito-hide-col-menu-v1626{position:absolute;top:calc(100% + 6px);left:0;min-width:235px;max-width:300px;max-height:360px;overflow-y:auto;background:#ffffff;border:1.5px solid #c4b5fd;border-radius:10px;box-shadow:0 12px 30px rgba(15,23,42,0.18);padding:8px;z-index:100020;display:none;}',
    '.krito-hide-col-menu-v1626.is-open{display:block;}',
    '.krito-hide-col-menu-head-v1626{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid #e2e8f0;font-size:11px;font-weight:800;color:#1e293b;}',
    '.krito-hide-col-menu-head-v1626 button{background:#4f46e5;color:#ffffff;border:none;border-radius:5px;padding:2px 8px;font-size:10px;font-weight:800;cursor:pointer;}',
    '.krito-hide-col-item-v1626{display:flex;align-items:center;gap:7px;padding:4px 6px;border-radius:6px;font-size:11.5px;font-weight:700;color:#334155;cursor:pointer;user-select:none;}',
    '.krito-hide-col-item-v1626:hover{background:#f1f5f9;}',
    '.krito-hide-col-item-v1626 input{margin:0;cursor:pointer;width:14px;height:14px;}',
    '.krito-col-hidden-v1626{display:none !important;}',

    /* Date & Month Wise Report Table Buttons & AutoFit */
    '#kritoDateReportTableV1626{width:max-content !important;min-width:0 !important;table-layout:auto !important;border-collapse:separate !important;border-spacing:0 !important;}',
    '#kritoDateReportTableV1626 thead th{padding:6px 8px !important;white-space:nowrap !important;position:sticky;top:0;background:#f8fafc;z-index:40;}',
    '#kritoDateReportTableV1626 tbody td{padding:5px 8px !important;white-space:nowrap !important;vertical-align:middle !important;}',
    '#kritoDateReportTableV1626 tbody tr.total-row td{background:#f1f5f9 !important;font-weight:800 !important;}',
    '.krito-date-plus-btn-v1626{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:7px;font-size:11px;font-weight:800;cursor:pointer;transition:0.15s;white-space:nowrap;}',
    '.krito-date-plus-party-v1626{background:#eff6ff;color:#1d4ed8;border:1px solid #93c5fd;}',
    '.krito-date-plus-party-v1626:hover{background:#dbeafe;border-color:#2563eb;}',
    '.krito-date-plus-cluster-v1626{background:#f5f3ff;color:#6d28d9;border:1px solid #c4b5fd;}',
    '.krito-date-plus-cluster-v1626:hover{background:#ede9fe;border-color:#7c3aed;}',
    '.krito-date-plus-ico-v1626{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:4px;font-size:12px;font-weight:900;line-height:1;color:#ffffff;}',
    '.krito-date-plus-party-v1626 .krito-date-plus-ico-v1626{background:#2563eb;}',
    '.krito-date-plus-cluster-v1626 .krito-date-plus-ico-v1626{background:#7c3aed;}'
  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.id = 'kritoDateTabsHideColsCssV1626';
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  var popupRoot = document.getElementById('kritoDateDetailModalRootV1626');
  if (!popupRoot) {
    popupRoot = document.createElement('div');
    popupRoot.id = 'kritoDateDetailModalRootV1626';
    document.body.appendChild(popupRoot);
  }

  // =========================================================================
  // STATE
  // =========================================================================
  var ACTIVE_TAB = 'STORE'; // 'STORE' | 'DATE'
  var HIDDEN_COLS = { STORE: {}, DATE: {} };
  var HIDE_MENU_OPEN = false;

  // Date Table Freeze State (Default frozen up to "Date" column = index 3)
  var DATE_FROZEN_COL = 3;
  var DATE_FROZEN_ROW = -1;
  var DATE_USER_UNFROZE = false;

  var DATE_MODAL_STATE = { kind: '', iso: '', label: '', search: '' };

  function escV1626(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s)
      .split('&').join('&amp;')
      .split('<').join('&lt;')
      .split('>').join('&gt;')
      .split('"').join('&quot;')
      .split("'").join('&#39;');
  }

  function getActivePeriodPairV1626() {
    try {
      var bucket = (typeof getActiveDatasetBucket === 'function') ? getActiveDatasetBucket() : {};
      var brandPeriods = (typeof ACTIVE_BRAND !== 'undefined' && bucket[ACTIVE_BRAND]) ? bucket[ACTIVE_BRAND] : {};
      var mData = (typeof ACTIVE_MONTH !== 'undefined') ? (brandPeriods[ACTIVE_MONTH] || null) : null;
      var compareOn = !!(typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights && ACTIVE_LINK.rights.allowCompareLY && typeof COMPARE_LY_ENABLED !== 'undefined' && COMPARE_LY_ENABLED);
      var lyKey = (compareOn && typeof getLastYearPeriodKey === 'function') ? getLastYearPeriodKey(ACTIVE_MONTH) : '';
      var lyData = (compareOn && lyKey && brandPeriods[lyKey]) ? brandPeriods[lyKey] : null;
      return { mData: mData, lyData: lyData, lyKey: lyKey, compareOn: compareOn };
    } catch (e) {
      return { mData: null, lyData: null, lyKey: '', compareOn: false };
    }
  }

  function getStoreCardRefsV1626() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return null;
    var storeTable = tbody.closest('table');
    if (!storeTable) return null;
    var storeScroll = storeTable.closest('.table-scroll') || storeTable.parentElement;
    var card = storeScroll ? storeScroll.parentElement : null;
    var headBar = storeScroll ? storeScroll.previousElementSibling : null;
    return { tbody: tbody, storeTable: storeTable, storeScroll: storeScroll, card: card, headBar: headBar };
  }

  // =========================================================================
  // 1. TAB SWITCHER ("Individual Store Data" | "Date & Month Wise Report")
  // =========================================================================
  function mountTabButtonsAndContainersV1626() {
    var refs = getStoreCardRefsV1626();
    if (!refs || !refs.headBar || !refs.card) return null;

    var ctx = getActivePeriodPairV1626();
    var storeCount = (ctx.mData && Array.isArray(ctx.mData.stores)) ? ctx.mData.stores.length : 0;
    var dailyObj = (ctx.mData && ctx.mData.daily && Array.isArray(ctx.mData.daily.r)) ? ctx.mData.daily : null;
    var dateCount = dailyObj ? dailyObj.r.length : 0;

    var titleEl = null;
    var kids = Array.from(refs.headBar.children);
    for (var i = 0; i < kids.length; i++) {
      if ((kids[i].textContent || '').toUpperCase().includes('INDIVIDUAL STORE DATA') && !kids[i].querySelector('input')) {
        titleEl = kids[i];
        break;
      }
    }
    if (!titleEl) return refs;

    var tabWrap = titleEl.querySelector('.krito-store-tabs-v1626');
    if (!tabWrap) {
      var nodes = Array.from(titleEl.childNodes);
      for (var n = 0; n < nodes.length; n++) {
        if (nodes[n].nodeType === 3) {
          nodes[n].remove();
        } else if (nodes[n].nodeType === 1 && !nodes[n].id && (nodes[n].textContent || '').toUpperCase().includes('INDIVIDUAL STORE DATA')) {
          nodes[n].remove();
        }
      }
      tabWrap = document.createElement('span');
      tabWrap.className = 'krito-store-tabs-v1626';
      titleEl.insertBefore(tabWrap, titleEl.firstChild);
    }

    tabWrap.innerHTML =
      '<button type="button" class="krito-store-tab-btn-v1626' + (ACTIVE_TAB === 'STORE' ? ' is-active' : '') + '" data-krito-tab-v1626="STORE">' +
        '<span>🏪 Individual Store Data</span><span class="tab-cnt">' + storeCount + '</span>' +
      '</button>' +
      '<button type="button" class="krito-store-tab-btn-v1626' + (ACTIVE_TAB === 'DATE' ? ' is-active' : '') + '" data-krito-tab-v1626="DATE">' +
        '<span>📅 Date &amp; Month Wise Report</span><span class="tab-cnt">' + dateCount + '</span>' +
      '</button>';

    var tBtns = tabWrap.querySelectorAll('button');
    for (var b = 0; b < tBtns.length; b++) {
      tBtns[b].onclick = function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var nextTab = this.getAttribute('data-krito-tab-v1626');
        if (nextTab && nextTab !== ACTIVE_TAB) {
          ACTIVE_TAB = nextTab;
          HIDE_MENU_OPEN = false;
          syncTabVisibilityAndRenderV1626();
        }
      };
    }

    var dateScroll = document.getElementById('kritoDateReportScrollV1626');
    if (!dateScroll) {
      dateScroll = document.createElement('div');
      dateScroll.id = 'kritoDateReportScrollV1626';
      dateScroll.className = 'table-scroll';
      dateScroll.style.display = 'none';
      refs.storeScroll.insertAdjacentElement('afterend', dateScroll);
    }

    return refs;
  }

  // =========================================================================
  // 2. DATE & MONTH WISE REPORT TABLE + FULL-SCREEN PARTY / CLUSTER POPUPS
  // =========================================================================
  function getDateMatchKeyForLyV1626(iso, mode) {
    if (mode === 'MONTH') {
      var m = String(iso || '').match(/^\d{4}-(\d{2})$/);
      return m ? m[1] : iso;
    }
    var d = String(iso || '').match(/^\d{4}-(\d{2}-\d{2})$/);
    return d ? d[1] : iso;
  }

  function makeRankPillV1626(rankNum, kind) {
    if (!rankNum || rankNum <= 0) return '<span style="color:#94a3b8;">-</span>';
    var topCls = rankNum === 1 ? ' krito-rank-top1-v1624' : (rankNum === 2 ? ' krito-rank-top2-v1624' : (rankNum === 3 ? ' krito-rank-top3-v1624' : ''));
    var baseCls = (kind === 'VAL') ? 'krito-rank-val-v1624' : 'krito-rank-qty-v1624';
    return '<span class="krito-rank-pill-v1624 ' + baseCls + topCls + '">#' + rankNum + '</span>';
  }

  function renderDateWiseReportTableV1626() {
    var dateScroll = document.getElementById('kritoDateReportScrollV1626');
    if (!dateScroll) return;

    var ctx = getActivePeriodPairV1626();
    var mData = ctx.mData;
    var daily = (mData && mData.daily && Array.isArray(mData.daily.r)) ? mData.daily : null;

    if (!daily || daily.r.length === 0) {
      dateScroll.innerHTML =
        '<div style="padding:28px 16px;text-align:center;color:#475569;font-size:13px;font-weight:700;">' +
          '📅 Is period ka Date &amp; Month Wise data abhi available nahi hai.<br>' +
          '<span style="font-size:11.5px;color:#64748b;font-weight:600;">Software (index.html) mein v16.26 paste karke ek baar <b>Push Live Data / Save</b> kar dein, fir yahan per-date data dikhne lagega.</span>' +
        '</div>';
      return;
    }

    var rights = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights) ? ACTIVE_LINK.rights : {};
    var dtMeta = (typeof TYPE_META !== 'undefined' && typeof ACTIVE_DATA_TYPE !== 'undefined' && TYPE_META[ACTIVE_DATA_TYPE])
      ? TYPE_META[ACTIVE_DATA_TYPE]
      : { label: 'Tertiary', valTitle: 'Net Value' };

    var pDict = daily.p || [];
    var cDict = daily.c || [];
    var mode = daily.mode || 'DATE';
    var firstColTitle = (mode === 'MONTH') ? 'Month' : 'Date';

    var lyByKey = {};
    if (ctx.compareOn && ctx.lyData && ctx.lyData.daily && Array.isArray(ctx.lyData.daily.r)) {
      var lyRows = ctx.lyData.daily.r;
      for (var li = 0; li < lyRows.length; li++) {
        var lr = lyRows[li];
        var lk = getDateMatchKeyForLyV1626(lr[0], mode);
        if (!lyByKey[lk]) lyByKey[lk] = { qty: 0, net: 0 };
        lyByKey[lk].qty += Number(lr[2]) || 0;
        lyByKey[lk].net += Number(lr[3]) || 0;
      }
    }

    var allItems = daily.r.map(function(row) {
      var iso = row[0];
      var lbl = row[1];
      var qty = Number(row[2]) || 0;
      var net = Number(row[3]) || 0;
      var mrp = Number(row[4]) || 0;
      var disc = Number(row[5]) || 0;
      var pEntries = Array.isArray(row[6]) ? row[6] : [];

      var pSet = new Set();
      var cSet = new Set();
      var searchTokens = [String(lbl || '').toLowerCase()];

      for (var j = 0; j < pEntries.length; j++) {
        var pe = pEntries[j];
        var pName = pDict[pe[0]] || 'UNKNOWN';
        var cName = cDict[pe[1]] || 'UNASSIGNED';
        pSet.add(pName);
        cSet.add(cName);
        searchTokens.push(pName.toLowerCase(), cName.toLowerCase());
      }

      var lyMatch = lyByKey[getDateMatchKeyForLyV1626(iso, mode)] || { qty: 0, net: 0 };
      return {
        iso: iso,
        label: lbl,
        qty: qty,
        net: net,
        mrp: mrp,
        disc: disc,
        discPct: mrp > 0 ? ((disc / mrp) * 100).toFixed(2) : '0.00',
        partyCount: pSet.size,
        clusterCount: cSet.size,
        lyQty: lyMatch.qty,
        lyNet: lyMatch.net,
        searchBlob: searchTokens.join(' ')
      };
    });

    var byVal = allItems.slice().sort(function(a, b) { return b.net - a.net; });
    var valRankMap = {};
    for (var vi = 0; vi < byVal.length; vi++) {
      valRankMap[byVal[vi].iso] = (vi > 0 && byVal[vi].net === byVal[vi - 1].net) ? valRankMap[byVal[vi - 1].iso] : (vi + 1);
    }
    var byQty = allItems.slice().sort(function(a, b) { return b.qty - a.qty; });
    var qtyRankMap = {};
    for (var qi = 0; qi < byQty.length; qi++) {
      qtyRankMap[byQty[qi].iso] = (qi > 0 && byQty[qi].qty === byQty[qi - 1].qty) ? qtyRankMap[byQty[qi - 1].iso] : (qi + 1);
    }

    var searchEl = document.getElementById('liveStoreSearch');
    var qSearch = (searchEl && searchEl.value) ? searchEl.value.trim().toLowerCase() : '';
    var visible = qSearch ? allItems.filter(function(it) { return it.searchBlob.includes(qSearch); }) : allItems;

    var sumQty = 0, sumNet = 0, sumMrp = 0, sumDisc = 0, sumLyQty = 0, sumLyNet = 0;
    visible.forEach(function(it) {
      sumQty += it.qty; sumNet += it.net; sumMrp += it.mrp; sumDisc += it.disc;
      sumLyQty += it.lyQty; sumLyNet += it.lyNet;
    });
    var sumDiscPct = sumMrp > 0 ? ((sumDisc / sumMrp) * 100).toFixed(2) : '0.00';

    var lyLabel = ctx.lyKey ? (' (' + ctx.lyKey.replace('FULL_FY::', 'FY ') + ')') : '';
    var showMrp = !!rights.showMrpAndDisc;

    var headCells = [
      { key: '#', title: '#' },
      { key: 'Val Rank', title: 'Val Rank', cls: 'krito-th-rank-v1624' },
      { key: 'Qty Rank', title: 'Qty Rank', cls: 'krito-th-rank-v1624' },
      { key: 'Date', title: firstColTitle, primaryFreeze: true },
      { key: 'Party Name', title: 'Party Name', cls: 'krito-th-unit-v1623' },
      { key: 'Cluster', title: 'Cluster', cls: 'krito-th-unit-v1623' },
      { key: 'Qty', title: 'Qty', cls: 'num' },
      { key: 'Value', title: dtMeta.valTitle || 'Net Value', cls: 'num' }
    ];
    if (ctx.compareOn) {
      headCells.push(
        { key: 'LY Qty', title: 'LY Qty' + lyLabel, cls: 'ly-th' },
        { key: 'Qty Growth %', title: 'Qty Growth %', cls: 'ly-th' },
        { key: 'LY Value', title: 'LY ' + (dtMeta.valTitle || 'Net Value'), cls: 'ly-th' },
        { key: 'Val Growth %', title: 'Val Growth %', cls: 'ly-th' }
      );
    }
    if (showMrp) {
      headCells.push(
        { key: 'MRP', title: 'MRP', cls: 'num' },
        { key: 'Dis %', title: 'Dis %', cls: 'num' }
      );
    }

    var theadHtml = '<tr>' + headCells.map(function(hc, idx) {
      var isFrz = (DATE_FROZEN_COL === idx);
      var btnCls = 'krito-freeze-th-btn-v1624' + (hc.primaryFreeze ? ' is-primary' : '') + (isFrz ? ' is-frozen' : '');
      var btnTxt = hc.primaryFreeze ? (isFrz ? '❄️ Frozen' : '❄️ Freeze') : '❄️';
      return '<th class="' + (hc.cls || '') + '" data-col-key-v1626="' + escV1626(hc.key) + '" data-orig-title-v1626="' + escV1626(hc.title) + '">' +
        escV1626(hc.title) +
        '<button type="button" class="' + btnCls + '" data-date-freeze-col-v1626="' + idx + '" title="Freeze Panes up to ' + escV1626(hc.title) + '">' + btnTxt + '</button>' +
      '</th>';
    }).join('') + '</tr>';

    var bodyHtml = visible.map(function(it, idx) {
      var vRank = valRankMap[it.iso] || (idx + 1);
      var qRank = qtyRankMap[it.iso] || (idx + 1);
      var isoEsc = escV1626(it.iso);
      var lblEsc = escV1626(it.label);

      return '<tr>' +
        '<td><span>' + (idx + 1) + '</span><button type="button" class="krito-freeze-row-btn-v1624' + (DATE_FROZEN_ROW === idx ? ' is-frozen' : '') + '" data-date-freeze-row-v1626="' + idx + '" title="Freeze top rows up to Row ' + (idx + 1) + '">❄️</button></td>' +
        '<td class="krito-td-rank-v1624">' + makeRankPillV1626(vRank, 'VAL') + '</td>' +
        '<td class="krito-td-rank-v1624">' + makeRankPillV1626(qRank, 'QTY') + '</td>' +
        '<td><b>' + lblEsc + '</b></td>' +
        '<td style="text-align:center;"><button type="button" class="krito-date-plus-btn-v1626 krito-date-plus-party-v1626" data-open-date-modal-v1626="PARTY" data-iso="' + isoEsc + '" data-lbl="' + lblEsc + '" title="View Party-Wise Sale for ' + lblEsc + ' (Full Screen)"><span class="krito-date-plus-ico-v1626">+</span><span>' + it.partyCount + ' ' + (it.partyCount === 1 ? 'Party' : 'Parties') + '</span></button></td>' +
        '<td style="text-align:center;"><button type="button" class="krito-date-plus-btn-v1626 krito-date-plus-cluster-v1626" data-open-date-modal-v1626="CLUSTER" data-iso="' + isoEsc + '" data-lbl="' + lblEsc + '" title="View Cluster-Wise Sale for ' + lblEsc + ' (Full Screen)"><span class="krito-date-plus-ico-v1626">+</span><span>' + it.clusterCount + ' ' + (it.clusterCount === 1 ? 'Cluster' : 'Clusters') + '</span></button></td>' +
        '<td class="num"><b>' + fmtNum(it.qty) + '</b></td>' +
        '<td class="num" style="color:#0284c7;"><b>' + fmtINR(it.net) + '</b></td>' +
        (ctx.compareOn
          ? '<td class="ly-td">' + fmtNum(it.lyQty) + '</td><td class="num">' + calcGrowthBadgeHtml(it.qty, it.lyQty) + '</td><td class="ly-td">' + fmtINR(it.lyNet) + '</td><td class="num">' + calcGrowthBadgeHtml(it.net, it.lyNet) + '</td>'
          : '') +
        (showMrp
          ? '<td class="num">' + fmtINR(it.mrp) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + it.discPct + '%</td>'
          : '') +
      '</tr>';
    }).join('') || '<tr><td colspan="' + headCells.length + '" style="text-align:center;padding:24px;color:#64748b;font-weight:600;">Koi matching date record nahi mila.</td></tr>';

    var totalRowHtml = visible.length > 0 ? (
      '<tr class="total-row">' +
        '<td></td>' +
        '<td class="krito-td-rank-v1624">-</td>' +
        '<td class="krito-td-rank-v1624">-</td>' +
        '<td>TOTAL (' + visible.length + ' ' + (mode === 'MONTH' ? 'Months' : 'Days') + ')</td>' +
        '<td style="text-align:center;">-</td>' +
        '<td style="text-align:center;">-</td>' +
        '<td class="num">' + fmtNum(sumQty) + '</td>' +
        '<td class="num" style="color:#0369a1;">' + fmtINR(sumNet) + '</td>' +
        (ctx.compareOn
          ? '<td class="num">' + fmtNum(sumLyQty) + '</td><td class="num">' + calcGrowthBadgeHtml(sumQty, sumLyQty) + '</td><td class="num">' + fmtINR(sumLyNet) + '</td><td class="num">' + calcGrowthBadgeHtml(sumNet, sumLyNet) + '</td>'
          : '') +
        (showMrp
          ? '<td class="num">' + fmtINR(sumMrp) + '</td><td class="num" style="color:#dc2626;">' + sumDiscPct + '%</td>'
          : '') +
      '</tr>'
    ) : '';

    dateScroll.innerHTML =
      '<table id="kritoDateReportTableV1626">' +
        '<thead>' + theadHtml + '</thead>' +
        '<tbody>' + bodyHtml + totalRowHtml + '</tbody>' +
      '</table>';

    if (!DATE_USER_UNFROZE && DATE_FROZEN_COL < 0) DATE_FROZEN_COL = 3;

    applyHiddenColumnsToTableV1626(document.getElementById('kritoDateReportTableV1626'), 'DATE');
    applyDateTableFreezePanesV1626();
  }

  function applyDateTableFreezePanesV1626() {
    var table = document.getElementById('kritoDateReportTableV1626');
    if (!table) return;
    var thead = table.querySelector('thead');
    var theadRow = thead ? thead.querySelector('tr') : null;
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var ths = Array.from(theadRow.children);
    var allBodyRows = Array.from(tbody.children);
    var dataRows = allBodyRows.filter(function(r) { return r.tagName === 'TR' && !r.classList.contains('total-row'); });

    if (DATE_FROZEN_COL >= ths.length) DATE_FROZEN_COL = ths.length - 1;
    var effRow = Math.min(DATE_FROZEN_ROW, dataRows.length - 1);

    for (var c = 0; c < ths.length; c++) {
      ths[c].classList.remove('krito-frozen-col-cell-v1624', 'krito-frozen-col-edge-v1624');
      ths[c].style.left = '';
      ths[c].style.zIndex = '40';
      ths[c].style.top = '0px';
      ths[c].style.position = 'sticky';
      var fb = ths[c].querySelector('[data-date-freeze-col-v1626]');
      if (fb) {
        var isA = (DATE_FROZEN_COL === c);
        fb.classList.toggle('is-frozen', isA);
        if (fb.classList.contains('is-primary')) fb.textContent = isA ? '❄️ Frozen' : '❄️ Freeze';
      }
    }
    for (var r = 0; r < allBodyRows.length; r++) {
      var tr = allBodyRows[r];
      tr.classList.remove('krito-frozen-row-v1624', 'krito-frozen-row-edge-v1624');
      for (var j = 0; j < tr.children.length; j++) {
        tr.children[j].classList.remove('krito-frozen-col-cell-v1624', 'krito-frozen-col-edge-v1624');
        tr.children[j].style.left = '';
        tr.children[j].style.top = '';
        tr.children[j].style.zIndex = '';
      }
    }

    if (DATE_FROZEN_COL >= 0) {
      var cumLeft = 0;
      var colLefts = [];
      var lastVisibleFrozen = -1;
      for (var ci = 0; ci <= DATE_FROZEN_COL; ci++) {
        colLefts.push(cumLeft);
        if (!ths[ci].classList.contains('krito-col-hidden-v1626')) {
          lastVisibleFrozen = ci;
          cumLeft += ths[ci].getBoundingClientRect().width;
        }
      }
      for (var hc = 0; hc <= DATE_FROZEN_COL; hc++) {
        ths[hc].classList.add('krito-frozen-col-cell-v1624');
        if (hc === lastVisibleFrozen) ths[hc].classList.add('krito-frozen-col-edge-v1624');
        ths[hc].style.left = colLefts[hc] + 'px';
        ths[hc].style.zIndex = '55';
      }
      for (var br = 0; br < allBodyRows.length; br++) {
        var bTr = allBodyRows[br];
        for (var bc = 0; bc <= DATE_FROZEN_COL && bc < bTr.children.length; bc++) {
          var td = bTr.children[bc];
          td.classList.add('krito-frozen-col-cell-v1624');
          if (bc === lastVisibleFrozen) td.classList.add('krito-frozen-col-edge-v1624');
          td.style.left = colLefts[bc] + 'px';
          td.style.zIndex = '20';
        }
      }
    }

    if (effRow >= 0) {
      var cumTop = thead ? thead.getBoundingClientRect().height : 34;
      for (var ri = 0; ri <= effRow; ri++) {
        var fRow = dataRows[ri];
        fRow.classList.add('krito-frozen-row-v1624');
        if (ri === effRow) fRow.classList.add('krito-frozen-row-edge-v1624');
        for (var fc = 0; fc < fRow.children.length; fc++) {
          fRow.children[fc].style.top = cumTop + 'px';
          fRow.children[fc].style.zIndex = (DATE_FROZEN_COL >= 0 && fc <= DATE_FROZEN_COL) ? '42' : '30';
        }
        cumTop += fRow.getBoundingClientRect().height;
      }
    }

    for (var dr = 0; dr < dataRows.length; dr++) {
      var rb = dataRows[dr].querySelector('[data-date-freeze-row-v1626]');
      if (rb) rb.classList.toggle('is-frozen', dr === DATE_FROZEN_ROW);
    }

    updateDateFreezeBadgeV1626(ths, effRow);
  }

  function updateDateFreezeBadgeV1626(ths, effRow) {
    var refs = getStoreCardRefsV1626();
    if (!refs || !refs.headBar) return;
    var old = document.getElementById('kritoDateFreezeStatusV1626');
    var storeBadge = document.getElementById('kritoFreezeStatusBadgeV1624');

    if (ACTIVE_TAB !== 'DATE') {
      if (old) old.style.display = 'none';
      if (storeBadge) storeBadge.style.display = '';
      return;
    }

    if (storeBadge) storeBadge.style.display = 'none';

    if (DATE_FROZEN_COL < 0 && effRow < 0) {
      if (old) old.remove();
      return;
    }

    var parts = [];
    if (DATE_FROZEN_COL >= 0 && ths && ths[DATE_FROZEN_COL]) {
      parts.push('Col: ' + (ths[DATE_FROZEN_COL].getAttribute('data-orig-title-v1626') || '').trim());
    }
    if (effRow >= 0) {
      parts.push('Rows: 1–' + (effRow + 1));
    }

    if (!old) {
      old = document.createElement('span');
      old.id = 'kritoDateFreezeStatusV1626';
      old.className = 'krito-freeze-status-v1624';
      var fsBtn = document.getElementById('kritoStoreExpandFsBtnV1624');
      if (fsBtn && fsBtn.parentElement) {
        fsBtn.insertAdjacentElement('afterend', old);
      } else {
        refs.headBar.insertBefore(old, refs.headBar.lastElementChild || null);
      }
    }
    old.style.display = 'inline-flex';
    old.innerHTML = '<span>❄️ ' + parts.join(' | ') + '</span><button type="button" id="kritoDateUnfreezeAllBtnV1626">✖ Unfreeze</button>';
    var ub = document.getElementById('kritoDateUnfreezeAllBtnV1626');
    if (ub) {
      ub.onclick = function(ev) {
        ev.stopPropagation();
        DATE_USER_UNFROZE = true;
        DATE_FROZEN_COL = -1;
        DATE_FROZEN_ROW = -1;
        applyDateTableFreezePanesV1626();
      };
    }
  }

  // Full-Screen Popup Window for Date -> Party-Wise OR Date -> Cluster-Wise
  window.closeDateDetailModalV1626 = function() {
    DATE_MODAL_STATE = { kind: '', iso: '', label: '', search: '' };
    popupRoot.innerHTML = '';
  };

  window._onDateModalSearchV1626 = function(val) {
    DATE_MODAL_STATE.search = val || '';
    renderDateDetailModalV1626();
  };

  function renderDateDetailModalV1626() {
    if (!DATE_MODAL_STATE.kind || !DATE_MODAL_STATE.iso) {
      popupRoot.innerHTML = '';
      return;
    }

    var ctx = getActivePeriodPairV1626();
    var daily = (ctx.mData && ctx.mData.daily && Array.isArray(ctx.mData.daily.r)) ? ctx.mData.daily : null;
    if (!daily) return;

    var row = null;
    for (var i = 0; i < daily.r.length; i++) {
      if (daily.r[i][0] === DATE_MODAL_STATE.iso) { row = daily.r[i]; break; }
    }
    if (!row) {
      window.closeDateDetailModalV1626();
      return;
    }

    var pDict = daily.p || [];
    var cDict = daily.c || [];
    var pEntries = Array.isArray(row[6]) ? row[6] : [];
    var rights = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights) ? ACTIVE_LINK.rights : {};
    var dtMeta = (typeof TYPE_META !== 'undefined' && typeof ACTIVE_DATA_TYPE !== 'undefined' && TYPE_META[ACTIVE_DATA_TYPE])
      ? TYPE_META[ACTIVE_DATA_TYPE]
      : { label: 'Tertiary', valTitle: 'Net Value' };
    var showMrp = !!rights.showMrpAndDisc;
    var qSearch = DATE_MODAL_STATE.search.trim().toLowerCase();

    var listRows = [];
    if (DATE_MODAL_STATE.kind === 'PARTY') {
      var pAgg = {};
      for (var k = 0; k < pEntries.length; k++) {
        var pe = pEntries[k];
        var pName = pDict[pe[0]] || 'UNKNOWN';
        var cName = cDict[pe[1]] || 'UNASSIGNED';
        if (!pAgg[pName]) pAgg[pName] = { name: pName, cluster: cName, qty: 0, net: 0, mrp: 0, disc: 0 };
        pAgg[pName].qty += Number(pe[2]) || 0;
        pAgg[pName].net += Number(pe[3]) || 0;
        pAgg[pName].mrp += Number(pe[4]) || 0;
        pAgg[pName].disc += Number(pe[5]) || 0;
      }
      listRows = Object.values(pAgg).sort(function(a, b) { return (b.net - a.net) || (b.qty - a.qty); });
      if (qSearch) {
        listRows = listRows.filter(function(x) {
          return x.name.toLowerCase().includes(qSearch) || x.cluster.toLowerCase().includes(qSearch);
        });
      }
    } else {
      var cAgg = {};
      for (var c = 0; c < pEntries.length; c++) {
        var ce = pEntries[c];
        var pN = pDict[ce[0]] || 'UNKNOWN';
        var cN = cDict[ce[1]] || 'UNASSIGNED';
        if (!cAgg[cN]) cAgg[cN] = { name: cN, parties: new Set(), qty: 0, net: 0, mrp: 0, disc: 0 };
        cAgg[cN].parties.add(pN);
        cAgg[cN].qty += Number(ce[2]) || 0;
        cAgg[cN].net += Number(ce[3]) || 0;
        cAgg[cN].mrp += Number(ce[4]) || 0;
        cAgg[cN].disc += Number(ce[5]) || 0;
      }
      listRows = Object.values(cAgg).map(function(x) {
        return { name: x.name, partyCount: x.parties.size, qty: x.qty, net: x.net, mrp: x.mrp, disc: x.disc };
      }).sort(function(a, b) { return (b.net - a.net) || (b.qty - a.qty); });
      if (qSearch) {
        listRows = listRows.filter(function(x) { return x.name.toLowerCase().includes(qSearch); });
      }
    }

    var sumQty = 0, sumNet = 0, sumMrp = 0, sumDisc = 0, sumParties = 0;
    listRows.forEach(function(x) {
      sumQty += x.qty; sumNet += x.net; sumMrp += x.mrp; sumDisc += x.disc;
      if (x.partyCount) sumParties += x.partyCount;
    });
    var sumDiscPct = sumMrp > 0 ? ((sumDisc / sumMrp) * 100).toFixed(2) : '0.00';

    var isParty = (DATE_MODAL_STATE.kind === 'PARTY');
    var tableRowsHtml = listRows.map(function(r, idx) {
      var sharePct = sumNet > 0 ? ((r.net / sumNet) * 100).toFixed(1) : (sumQty > 0 ? ((r.qty / sumQty) * 100).toFixed(1) : '0.0');
      var dPct = r.mrp > 0 ? ((r.disc / r.mrp) * 100).toFixed(2) : '0.00';
      return '<tr>' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + escV1626(r.name) + '</b></td>' +
        (isParty
          ? '<td>' + escV1626(r.cluster) + '</td>'
          : '<td class="num"><b>' + r.partyCount + '</b></td>') +
        '<td class="num"><b>' + fmtNum(r.qty) + '</b></td>' +
        '<td class="num" style="color:#0284c7;"><b>' + fmtINR(r.net) + '</b></td>' +
        '<td class="num" style="color:#6d28d9;font-weight:700;">' + sharePct + '%</td>' +
        (showMrp ? '<td class="num">' + fmtINR(r.mrp) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + dPct + '%</td>' : '') +
      '</tr>';
    }).join('') || '<tr><td colspan="10" style="text-align:center;padding:26px;color:#64748b;font-weight:600;">Koi data nahi mila.</td></tr>';

    var totalRowHtml = listRows.length > 0 ? (
      '<tr class="total-row">' +
        '<td></td>' +
        '<td>TOTAL (' + listRows.length + ' ' + (isParty ? 'Parties' : 'Clusters') + ')</td>' +
        (isParty ? '<td>-</td>' : '<td class="num">' + sumParties + '</td>') +
        '<td class="num">' + fmtNum(sumQty) + '</td>' +
        '<td class="num" style="color:#0369a1;">' + fmtINR(sumNet) + '</td>' +
        '<td class="num">100.0%</td>' +
        (showMrp ? '<td class="num">' + fmtINR(sumMrp) + '</td><td class="num" style="color:#dc2626;">' + sumDiscPct + '%</td>' : '') +
      '</tr>'
    ) : '';

    popupRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeDateDetailModalV1626();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:18px;font-weight:800;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span>' + (isParty ? '🏪 Party-Wise Sale' : '📍 Cluster-Wise Sale') + ' — ' + escV1626(DATE_MODAL_STATE.label) + '</span>' +
                '<span style="background:#10b981;color:#fff;padding:2px 9px;border-radius:99px;font-size:11.5px;">' + listRows.length + ' ' + (isParty ? 'Parties' : 'Clusters') + '</span>' +
              '</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;">' + escV1626(dtMeta.label) + ' | Brand: <b style="color:#fff;">' + escV1626(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : '') + '</b> | Period: <b style="color:#6ee7b7;">' + escV1626(typeof getPeriodDisplayLabel === 'function' ? getPeriodDisplayLabel(ACTIVE_MONTH) : '') + '</b></div>' +
            '</div>' +
            '<div style="display:flex;gap:10px;align-items:center;">' +
              '<input type="text" id="kritoDateModalSearchV1626" value="' + escV1626(DATE_MODAL_STATE.search) + '" oninput="window._onDateModalSearchV1626(this.value)" placeholder="🔍 Search ' + (isParty ? 'Party or Cluster...' : 'Cluster...') + '" style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:240px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeDateDetailModalV1626()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;">' +
              '<div style="background:#0f172a;color:#fff;padding:11px 14px;border-radius:10px;"><div style="font-size:10px;color:#94a3b8;font-weight:700;">TOTAL QTY (' + escV1626(DATE_MODAL_STATE.label) + ')</div><div style="font-size:19px;font-weight:800;margin-top:2px;">' + fmtNum(sumQty) + '</div></div>' +
              '<div style="background:#0f172a;color:#fff;padding:11px 14px;border-radius:10px;"><div style="font-size:10px;color:#94a3b8;font-weight:700;">' + escV1626(dtMeta.valTitle || 'NET VALUE').toUpperCase() + '</div><div style="font-size:19px;font-weight:800;color:#38bdf8;margin-top:2px;">' + fmtINR(sumNet) + '</div></div>' +
              (showMrp ? '<div style="background:#0f172a;color:#fff;padding:11px 14px;border-radius:10px;"><div style="font-size:10px;color:#94a3b8;font-weight:700;">TOTAL MRP</div><div style="font-size:19px;font-weight:800;color:#fbbf24;margin-top:2px;">' + fmtINR(sumMrp) + '</div></div><div style="background:#0f172a;color:#fff;padding:11px 14px;border-radius:10px;"><div style="font-size:10px;color:#94a3b8;font-weight:700;">DISCOUNT</div><div style="font-size:19px;font-weight:800;color:#fb7185;margin-top:2px;">' + fmtINR(sumDisc) + ' <span style="font-size:13px;">(' + sumDiscPct + '%)</span></div></div>' : '') +
            '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table><thead><tr>' +
                '<th>#</th>' +
                '<th>' + (isParty ? 'Party / Store Name' : 'Cluster Name') + '</th>' +
                (isParty ? '<th>Cluster</th>' : '<th class="num">Parties</th>') +
                '<th class="num">Qty</th>' +
                '<th class="num">' + escV1626(dtMeta.valTitle || 'Net Value') + '</th>' +
                '<th class="num">Share %</th>' +
                (showMrp ? '<th class="num">MRP</th><th class="num">Dis %</th>' : '') +
              '</tr></thead><tbody>' + tableRowsHtml + totalRowHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (DATE_MODAL_STATE.search) {
      var sInp = document.getElementById('kritoDateModalSearchV1626');
      if (sInp) { sInp.focus(); var len = sInp.value.length; sInp.setSelectionRange(len, len); }
    }
  }

  // =========================================================================
  // 3. HIDE COLUMN BUTTON / DROPDOWN (WORKS ON BOTH STORE & DATE TABLES!)
  // =========================================================================
  function getColumnSpecsForTableV1626(table) {
    if (!table) return [];
    var tr = table.querySelector('thead tr');
    if (!tr) return [];
    var specs = [];
    var ths = tr.children;
    for (var i = 0; i < ths.length; i++) {
      var th = ths[i];
      var raw = th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '';
      var clean = raw.replace(/❄️|Frozen|Freeze|\+/g, '').replace(/\s+/g, ' ').trim();
      var key = th.getAttribute('data-col-key-v1626') || clean || ('COL_' + i);
      specs.push({ idx: i, key: key, label: clean || ('Col ' + (i + 1)) });
    }
    return specs;
  }

  function applyHiddenColumnsToTableV1626(table, tabKey) {
    if (!table) return;
    var hiddenMap = HIDDEN_COLS[tabKey] || {};
    var specs = getColumnSpecsForTableV1626(table);
    var visibleCount = 0;

    var theadRow = table.querySelector('thead tr');
    if (theadRow) {
      for (var c = 0; c < specs.length && c < theadRow.children.length; c++) {
        var isHid = !!hiddenMap[specs[c].key];
        theadRow.children[c].classList.toggle('krito-col-hidden-v1626', isHid);
        if (!isHid) visibleCount++;
      }
    }

    var tbody = table.querySelector('tbody');
    if (tbody) {
      var rows = tbody.children;
      for (var r = 0; r < rows.length; r++) {
        var tr = rows[r];
        if (!tr || tr.tagName !== 'TR') continue;
        if (tr.classList.contains('expand-drawer-row')) {
          var dTd = tr.querySelector('td');
          if (dTd && visibleCount > 0) dTd.setAttribute('colspan', String(visibleCount));
          continue;
        }
        for (var j = 0; j < specs.length && j < tr.children.length; j++) {
          tr.children[j].classList.toggle('krito-col-hidden-v1626', !!hiddenMap[specs[j].key]);
        }
      }
    }
  }

  function getActiveTableElV1626() {
    if (ACTIVE_TAB === 'DATE') return document.getElementById('kritoDateReportTableV1626');
    var tb = document.getElementById('liveStoreTbody');
    return tb ? tb.closest('table') : null;
  }

  function renderHideColumnsMenuV1626() {
    var wrap = document.getElementById('kritoHideColWrapV1626');
    if (!wrap) return;
    var btn = wrap.querySelector('.krito-hide-col-btn-v1626');
    var menu = wrap.querySelector('.krito-hide-col-menu-v1626');
    if (!btn || !menu) return;

    var table = getActiveTableElV1626();
    var specs = getColumnSpecsForTableV1626(table);
    var hiddenMap = HIDDEN_COLS[ACTIVE_TAB] || {};
    var hiddenCount = specs.filter(function(sp) { return !!hiddenMap[sp.key]; }).length;

    btn.classList.toggle('has-hidden', hiddenCount > 0);
    btn.innerHTML = hiddenCount > 0
      ? ('<span>👁️ Hide Columns (' + hiddenCount + ' Hidden)</span>')
      : '<span>👁️ Hide Columns</span>';

    menu.classList.toggle('is-open', HIDE_MENU_OPEN);
    if (!HIDE_MENU_OPEN) return;

    var itemsHtml = specs.map(function(sp) {
      var isHidden = !!hiddenMap[sp.key];
      return '<label class="krito-hide-col-item-v1626">' +
        '<input type="checkbox" data-hide-col-key-v1626="' + escV1626(sp.key) + '"' + (isHidden ? '' : ' checked') + '>' +
        '<span>' + escV1626(sp.label) + (isHidden ? ' <small style="color:#dc2626;">(Hidden)</small>' : '') + '</span>' +
      '</label>';
    }).join('');

    menu.innerHTML =
      '<div class="krito-hide-col-menu-head-v1626">' +
        '<span>Untick to Hide Column</span>' +
        '<button type="button" id="kritoShowAllColsBtnV1626">Show All</button>' +
      '</div>' +
      (itemsHtml || '<div style="padding:8px;font-size:11px;color:#64748b;">No columns found.</div>');

    var showAllBtn = menu.querySelector('#kritoShowAllColsBtnV1626');
    if (showAllBtn) {
      showAllBtn.onclick = function(ev) {
        ev.stopPropagation();
        HIDDEN_COLS[ACTIVE_TAB] = {};
        applyHiddenColumnsToTableV1626(getActiveTableElV1626(), ACTIVE_TAB);
        recalcActiveFreezeOffsetsV1626();
        renderHideColumnsMenuV1626();
      };
    }

    var chks = menu.querySelectorAll('input[data-hide-col-key-v1626]');
    for (var i = 0; i < chks.length; i++) {
      chks[i].onchange = function(ev) {
        ev.stopPropagation();
        var k = this.getAttribute('data-hide-col-key-v1626');
        if (this.checked) {
          delete HIDDEN_COLS[ACTIVE_TAB][k];
        } else {
          HIDDEN_COLS[ACTIVE_TAB][k] = true;
        }
        applyHiddenColumnsToTableV1626(getActiveTableElV1626(), ACTIVE_TAB);
        recalcActiveFreezeOffsetsV1626();
        renderHideColumnsMenuV1626();
      };
    }
  }

  function recalcActiveFreezeOffsetsV1626() {
    requestAnimationFrame(function() {
      if (ACTIVE_TAB === 'DATE') {
        applyDateTableFreezePanesV1626();
      } else {
        try { window.dispatchEvent(new Event('resize')); } catch (e) {}
      }
    });
  }

  function mountHideColumnsControlV1626() {
    var refs = getStoreCardRefsV1626();
    if (!refs || !refs.headBar) return;

    var wrap = document.getElementById('kritoHideColWrapV1626');
    if (!wrap) {
      wrap = document.createElement('span');
      wrap.id = 'kritoHideColWrapV1626';
      wrap.className = 'krito-hide-col-wrap-v1626';
      wrap.innerHTML =
        '<button type="button" class="krito-hide-col-btn-v1626">👁️ Hide Columns</button>' +
        '<div class="krito-hide-col-menu-v1626"></div>';

      wrap.querySelector('.krito-hide-col-btn-v1626').addEventListener('click', function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        HIDE_MENU_OPEN = !HIDE_MENU_OPEN;
        renderHideColumnsMenuV1626();
      });
      wrap.querySelector('.krito-hide-col-menu-v1626').addEventListener('click', function(ev) {
        ev.stopPropagation();
      });
    }

    var anchor = document.getElementById('kritoStoreExpandFsBtnV1624');
    if (anchor && anchor.parentElement) {
      if (wrap.parentElement !== anchor.parentElement) {
        anchor.insertAdjacentElement('afterend', wrap);
      }
    } else if (wrap.parentElement !== refs.headBar) {
      refs.headBar.insertBefore(wrap, refs.headBar.lastElementChild || null);
    }

    renderHideColumnsMenuV1626();
  }

  // =========================================================================
  // ORCHESTRATION & EVENT LISTENERS
  // =========================================================================
  function syncTabVisibilityAndRenderV1626() {
    var refs = mountTabButtonsAndContainersV1626();
    if (!refs) return;
    var dateScroll = document.getElementById('kritoDateReportScrollV1626');

    if (ACTIVE_TAB === 'DATE') {
      refs.storeScroll.style.display = 'none';
      if (dateScroll) dateScroll.style.display = '';
      renderDateWiseReportTableV1626();
    } else {
      refs.storeScroll.style.display = '';
      if (dateScroll) dateScroll.style.display = 'none';
      applyHiddenColumnsToTableV1626(refs.storeTable, 'STORE');
      updateDateFreezeBadgeV1626(null, -1);
      recalcActiveFreezeOffsetsV1626();
    }

    mountHideColumnsControlV1626();
  }

  document.addEventListener('click', function(ev) {
    var target = ev.target;

    var modalBtn = target && target.closest ? target.closest('[data-open-date-modal-v1626]') : null;
    if (modalBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      DATE_MODAL_STATE = {
        kind: modalBtn.getAttribute('data-open-date-modal-v1626') || 'PARTY',
        iso: modalBtn.getAttribute('data-iso') || '',
        label: modalBtn.getAttribute('data-lbl') || '',
        search: ''
      };
      renderDateDetailModalV1626();
      return;
    }

    var fColBtn = target && target.closest ? target.closest('[data-date-freeze-col-v1626]') : null;
    if (fColBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      var ci = parseInt(fColBtn.getAttribute('data-date-freeze-col-v1626') || '-1', 10);
      DATE_USER_UNFROZE = true;
      DATE_FROZEN_COL = (DATE_FROZEN_COL === ci) ? -1 : ci;
      applyDateTableFreezePanesV1626();
      return;
    }

    var fRowBtn = target && target.closest ? target.closest('[data-date-freeze-row-v1626]') : null;
    if (fRowBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      var ri = parseInt(fRowBtn.getAttribute('data-date-freeze-row-v1626') || '-1', 10);
      DATE_FROZEN_ROW = (DATE_FROZEN_ROW === ri) ? -1 : ri;
      applyDateTableFreezePanesV1626();
      return;
    }

    if (HIDE_MENU_OPEN && (!target || !target.closest || !target.closest('#kritoHideColWrapV1626'))) {
      HIDE_MENU_OPEN = false;
      renderHideColumnsMenuV1626();
    }
  });

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape') {
      if (DATE_MODAL_STATE.kind) {
        window.closeDateDetailModalV1626();
      } else if (HIDE_MENU_OPEN) {
        HIDE_MENU_OPEN = false;
        renderHideColumnsMenuV1626();
      }
    }
  });

  window.addEventListener('resize', function() {
    if (ACTIVE_TAB === 'DATE') {
      applyDateTableFreezePanesV1626();
    }
  });

  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'liveStoreSearch' && ACTIVE_TAB === 'DATE') {
      renderDateWiseReportTableV1626();
    }
  });

  document.addEventListener('click', function(ev) {
    if (ev.target && ev.target.closest && ev.target.closest('#kritoStoreExpandFsBtnV1624')) {
      setTimeout(function() {
        if (ACTIVE_TAB === 'DATE') applyDateTableFreezePanesV1626();
      }, 40);
    }
  });

  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v1626) {
    var _origUpdateStoreV1626 = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      var res = _origUpdateStoreV1626.apply(this, arguments);
      if (ACTIVE_TAB === 'DATE') {
        renderDateWiseReportTableV1626();
      } else {
        var refs = getStoreCardRefsV1626();
        if (refs) applyHiddenColumnsToTableV1626(refs.storeTable, 'STORE');
      }
      mountHideColumnsControlV1626();
      return res;
    };
    window.updateStoreTableBodyOnly._v1626 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1626) {
    var _origRenderAppV1626 = window.renderApp;
    window.renderApp = function() {
      var res = _origRenderAppV1626.apply(this, arguments);
      syncTabVisibilityAndRenderV1626();
      if (DATE_MODAL_STATE.kind) renderDateDetailModalV1626();
      return res;
    };
    window.renderApp._v1626 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    syncTabVisibilityAndRenderV1626();
  }

})();

/* ===== BLOCK S012_installMultiTypeComparisonAndPaceBarV1631 ===== */
(function installMultiTypeComparisonAndPaceBarV1631() {

  if (window._kritoMultiTypePaceV1631Installed) return;
  window._kritoMultiTypePaceV1631Installed = true;

  var css = [
    '.krito-mtype-bar-v1631{display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;margin-left:10px;vertical-align:middle;}',
    '.krito-mtype-btn-v1631{display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:7px;border:1.5px solid #cbd5e1;background:#ffffff;color:#334155;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;line-height:1.2;}',
    '.krito-mtype-btn-v1631:hover{border-color:#059669;background:#ecfdf5;color:#065f46;}',
    '.krito-mtype-btn-v1631.is-on{background:#059669;color:#ffffff;border-color:#047857;box-shadow:0 2px 5px rgba(5,150,105,0.25);}',
    '.krito-mtype-btn-v1631.is-report{border-color:#6366f1;background:#eef2ff;color:#3730a3;}',
    '.krito-mtype-btn-v1631.is-report:hover{background:#e0e7ff;}',
    '.krito-mtype-btn-v1631.is-report.is-on{background:#4f46e5;color:#ffffff;border-color:#3730a3;box-shadow:0 2px 6px rgba(79,70,229,0.3);}',

    '.krito-th-type-v1631{text-align:center !important;white-space:nowrap !important;}',
    '.krito-td-type-v1631{text-align:center !important;white-space:nowrap !important;vertical-align:middle !important;}',
    '.krito-type-pill-v1631{display:inline-block;padding:2px 7px;border-radius:5px;font-size:10px;font-weight:800;letter-spacing:0.2px;white-space:nowrap;border:1px solid transparent;}',
    '.krito-tp-TERTIARY{background:#dcfce7;color:#166534;border-color:#86efac;}',
    '.krito-tp-STOCK{background:#e0f2fe;color:#075985;border-color:#7dd3fc;}',
    '.krito-tp-SELL_OUT{background:#f3e8ff;color:#6b21a8;border-color:#d8b4fe;}',
    '.krito-tp-BRAND_ORDER{background:#fef3c7;color:#92400e;border-color:#fcd34d;}',
    '.krito-tp-PAYMENT_COLL{background:#fce7f3;color:#9d174d;border-color:#f9a8d4;}',
    '.krito-tp-TARGET_SHEET{background:#ffedd5;color:#9a3412;border-color:#fdba74;}',
    'tr.krito-type-subrow-v1631 > td{background:#f8fafc !important;border-top:1px dashed #e2e8f0 !important;font-size:11.5px !important;}',
    'tr.krito-type-subrow-v1631.is-total-sub > td{background:#f1f5f9 !important;font-weight:800 !important;}',
    'tr.krito-type-group-last-v1631 > td{border-bottom:1.5px solid #cbd5e1 !important;}',
    'tr.krito-hidden-primary-v1631{display:none !important;}',
    '.krito-sub-entity-muted-v1631{color:#94a3b8;font-size:10.5px;font-weight:700;padding-left:8px;}',

    '.krito-pace-bar-v1631{margin-top:10px;padding:9px 12px;border-radius:10px;background:rgba(15,23,42,0.58);border:1.5px solid rgba(52,211,153,0.48);display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;align-items:stretch;}',
    '.krito-pace-card-v1631{background:rgba(255,255,255,0.06);border:1px solid rgba(148,163,184,0.22);border-radius:8px;padding:7px 10px;display:flex;flex-direction:column;justify-content:center;gap:2px;}',
    '.krito-pace-lbl-v1631{font-size:10px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.3px;display:flex;align-items:center;justify-content:space-between;gap:4px;}',
    '.krito-pace-val-v1631{font-size:13px;font-weight:900;color:#f8fafc;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;}',
    '.krito-pace-val-v1631 .pv-qty{color:#ffffff;}',
    '.krito-pace-val-v1631 .pv-amt{color:#38bdf8;}',
    '.krito-pace-sub-v1631{font-size:9.5px;color:#cbd5e1;font-weight:600;}',
    '.krito-pace-tag-v1631{font-size:9px;padding:1px 6px;border-radius:99px;font-weight:800;}',
    '.krito-pace-tag-avg{background:rgba(16,185,129,0.22);color:#6ee7b7;border:1px solid rgba(16,185,129,0.45);}',
    '.krito-pace-tag-ly{background:rgba(245,158,11,0.22);color:#fde68a;border:1px solid rgba(245,158,11,0.45);}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoMultiTypePaceCssV1631';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var TYPE_ORDER = [
    { key: 'TERTIARY',     label: 'Tertiary' },
    { key: 'STOCK',        label: 'Stock' },
    { key: 'SELL_OUT',     label: 'Sell Out' },
    { key: 'BRAND_ORDER',  label: 'Brand Order' },
    { key: 'PAYMENT_COLL', label: 'Payment Coll' },
    { key: 'TARGET_SHEET', label: 'Target Sheet' }
  ];

  var TYPE_LABEL_MAP = {};
  TYPE_ORDER.forEach(function(t) { TYPE_LABEL_MAP[t.key] = t.label.toUpperCase(); });

  window._kritoMultiTypeStateV1631 = window._kritoMultiTypeStateV1631 || {
    selectedTypes: ['TERTIARY'],
    activeReport: ''
  };

  var STATE = window._kritoMultiTypeStateV1631;
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  function escV1631(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function isTertiaryTabActiveV1631() {
    return (typeof ACTIVE_DATA_TYPE === 'undefined' || ACTIVE_DATA_TYPE === 'TERTIARY');
  }

  function getSelectedOrderedTypesV1631() {
    var selSet = new Set(STATE.selectedTypes || ['TERTIARY']);
    var out = TYPE_ORDER.filter(function(t) { return selSet.has(t.key); }).map(function(t) { return t.key; });
    return out.length > 0 ? out : ['TERTIARY'];
  }

  function getPeriodDataForTypeV1631(typeKey, periodKeyOpt) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD || !LIVE_PAYLOAD.datasets) return null;
      var brand = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      var pKey = periodKeyOpt || (typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '');
      var ds = LIVE_PAYLOAD.datasets[typeKey];
      return (ds && ds[brand] && ds[brand][pKey]) ? ds[brand][pKey] : null;
    } catch (e) { return null; }
  }

  function getCompareLyInfoV1631() {
    try {
      var compareOn = !!(typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights && ACTIVE_LINK.rights.allowCompareLY && typeof COMPARE_LY_ENABLED !== 'undefined' && COMPARE_LY_ENABLED);
      var lyKey = (typeof getLastYearPeriodKey === 'function' && typeof ACTIVE_MONTH !== 'undefined') ? getLastYearPeriodKey(ACTIVE_MONTH) : '';
      return { compareOn: compareOn, lyKey: lyKey };
    } catch (e) { return { compareOn: false, lyKey: '' }; }
  }

  function makeTypeBadgeHtmlV1631(typeKey) {
    var lbl = TYPE_LABEL_MAP[typeKey] || typeKey;
    return '<span class="krito-type-pill-v1631 krito-tp-' + escV1631(typeKey) + '">' + escV1631(lbl) + '</span>';
  }

  function fmtQtySafe(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtInrSafe(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function growthBadgeSafe(cur, ly) {
    if (typeof calcGrowthBadgeHtml === 'function') return calcGrowthBadgeHtml(cur, ly);
    if (!ly) return cur > 0 ? '<span style="color:#0284c7;font-weight:800;">★ NEW</span>' : '-';
    var pct = (((cur - ly) / Math.abs(ly)) * 100).toFixed(1);
    return (Number(pct) >= 0 ? '+' : '') + pct + '%';
  }

  function classifyHeadersListV1631(theadRow) {
    var ths = Array.from(theadRow.children);
    return ths.map(function(th, idx) {
      var raw = (th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '')
        .replace(/❄️|Frozen|Freeze|\+/g, '').replace(/\s+/g, ' ').trim();
      var u = raw.toUpperCase();
      var kind = 'OTHER';
      if (th.classList.contains('krito-th-type-v1631') || u === 'TYPE') kind = 'TYPE';
      else if (u === '#') kind = 'HASH';
      else if (u === 'VAL RANK') kind = 'VAL_RANK';
      else if (u === 'QTY RANK') kind = 'QTY_RANK';
      else if (u.indexOf('PARTY / STORE') !== -1) kind = 'PARTY';
      else if (u === 'MANAGER' || u === 'CLUSTER') kind = 'MANAGER';
      else if (u === 'DATE' || u === 'MONTH') kind = 'DATE';
      else if (u === 'STORES') kind = 'STORES';
      else if (u.indexOf('UNIT / LOCATION') !== -1) kind = 'UNIT';
      else if (u.indexOf('LAST REPORT DATE') !== -1) kind = 'LAST_UPD';
      else if (u === 'PARTY NAME') kind = 'DATE_PARTY';
      else if (u.indexOf('LY QTY') === 0) kind = 'LY_QTY';
      else if (u.indexOf('QTY GROWTH') !== -1) kind = 'QTY_GR';
      else if (u.indexOf('LY ') === 0) kind = 'LY_VAL';
      else if (u.indexOf('VAL GROWTH') !== -1) kind = 'VAL_GR';
      else if (u === 'QTY') kind = 'QTY';
      else if (u === 'MRP') kind = 'MRP';
      else if (u.indexOf('DIS %') !== -1 || u === 'DISCOUNT %') kind = 'DIS_PCT';
      else if (u.indexOf('NET VALUE') !== -1 || u.indexOf('VALUE') !== -1 || u.indexOf('COLLECTION') !== -1 || u.indexOf('TARGET') !== -1 || u.indexOf('ORDER') !== -1) kind = 'VALUE';
      else if (th.textContent.indexOf('📌') !== -1 || raw.indexOf('Master_') === 0) kind = 'PINNED_ATTR';

      return { idx: idx, kind: kind, raw: raw, hidden: th.classList.contains('krito-col-hidden-v1626') };
    });
  }

  function buildSubRowCellsHtmlV1631(colSpecs, opts) {
    var rec = opts.rec;
    var lyRec = opts.lyRec || { qty: 0, net: 0 };
    var tKey = opts.typeKey;
    var showEntityName = opts.showEntityName;
    var entityText = opts.entityText || '';
    var isTotal = !!opts.isTotal;

    return colSpecs.map(function(cs) {
      var hidCls = cs.hidden ? ' krito-col-hidden-v1626' : '';
      var k = cs.kind;
      if (k === 'TYPE') return '<td class="krito-td-type-v1631' + hidCls + '">' + makeTypeBadgeHtmlV1631(tKey) + '</td>';
      if (k === 'HASH' || k === 'VAL_RANK' || k === 'QTY_RANK') return '<td class="krito-td-rank-v1624' + hidCls + '" style="color:#cbd5e1;text-align:center;">-</td>';
      if (k === 'MANAGER' || k === 'PARTY' || k === 'DATE') {
        if (isTotal) return '<td class="' + hidCls + '">TOTAL</td>';
        if (showEntityName) return '<td class="' + hidCls + '"><b>' + escV1631(entityText) + '</b></td>';
        return '<td class="' + hidCls + '"><span class="krito-sub-entity-muted-v1631">↳</span></td>';
      }
      if (k === 'STORES') {
        var stCnt = rec && rec.stores !== undefined ? rec.stores : '-';
        return '<td class="' + hidCls + '" style="text-align:center;color:#475569;font-weight:700;">' + stCnt + '</td>';
      }
      if (k === 'UNIT' || k === 'LAST_UPD' || k === 'DATE_PARTY' || k === 'PINNED_ATTR') {
        if (k === 'UNIT' && rec && Array.isArray(rec.subStores) && rec.subStores.length > 0) {
          return '<td class="' + hidCls + '" style="text-align:center;color:#64748b;font-weight:700;">' + rec.subStores.length + '</td>';
        }
        if (k === 'LAST_UPD' && rec && rec.lastUpd) {
          return '<td class="' + hidCls + '" style="color:#64748b;font-size:10.5px;">🕒 ' + escV1631(rec.lastUpd) + '</td>';
        }
        if (k === 'DATE_PARTY' && rec && rec.partyCount !== undefined) {
          return '<td class="' + hidCls + '" style="text-align:center;color:#475569;font-weight:700;">' + rec.partyCount + '</td>';
        }
        return '<td class="' + hidCls + '" style="text-align:center;color:#94a3b8;">-</td>';
      }
      if (k === 'QTY') return '<td class="num' + hidCls + '"><b>' + fmtQtySafe(rec ? rec.qty : 0) + '</b></td>';
      if (k === 'VALUE') return '<td class="num' + hidCls + '" style="color:#0284c7;"><b>' + fmtInrSafe(rec ? rec.net : 0) + '</b></td>';
      if (k === 'LY_QTY') return '<td class="ly-td' + hidCls + '">' + fmtQtySafe(lyRec.qty) + '</td>';
      if (k === 'QTY_GR') return '<td class="num' + hidCls + '">' + growthBadgeSafe(rec ? rec.qty : 0, lyRec.qty) + '</td>';
      if (k === 'LY_VAL') return '<td class="ly-td' + hidCls + '">' + fmtInrSafe(lyRec.net) + '</td>';
      if (k === 'VAL_GR') return '<td class="num' + hidCls + '">' + growthBadgeSafe(rec ? rec.net : 0, lyRec.net) + '</td>';
      if (k === 'MRP') return '<td class="num' + hidCls + '">' + fmtInrSafe(rec ? rec.mrp : 0) + '</td>';
      if (k === 'DIS_PCT') {
        var dp = (rec && rec.mrp > 0) ? ((rec.disc / rec.mrp) * 100).toFixed(2) : (rec && rec.discPct !== undefined ? Number(rec.discPct).toFixed(2) : '0.00');
        return '<td class="num' + hidCls + '" style="color:#dc2626;font-weight:700;">' + dp + '%</td>';
      }
      return '<td class="' + hidCls + '" style="color:#94a3b8;">-</td>';
    }).join('');
  }

  function findManagerCardInfoV1631() {
    var tables = document.querySelectorAll('table');
    for (var i = 0; i < tables.length; i++) {
      var tbl = tables[i];
      if (tbl.id === 'kritoDateReportTableV1626') continue;
      if (tbl.querySelector('#liveStoreTbody')) continue;
      var firstTh = tbl.querySelector('thead tr th');
      if (!firstTh) continue;
      if ((firstTh.textContent || '').trim().toUpperCase().indexOf('MANAGER') === 0) {
        var scrollBox = tbl.closest('.table-scroll') || tbl.parentElement;
        var card = scrollBox ? scrollBox.parentElement : null;
        var headBar = scrollBox ? scrollBox.previousElementSibling : null;
        if (card && headBar && (headBar.textContent || '').toUpperCase().indexOf('MANAGER-WISE') !== -1) {
          return { card: card, headBar: headBar, table: tbl };
        }
      }
    }
    return null;
  }

  function mountRedBoxButtonsV1631(mgrInfo) {
    if (!mgrInfo || !mgrInfo.headBar) return;
    var existingBar = document.getElementById('kritoMultiTypeBtnBarV1631');

    if (!isTertiaryTabActiveV1631()) {
      if (existingBar) existingBar.remove();
      return;
    }

    if (!existingBar) {
      existingBar = document.createElement('span');
      existingBar.id = 'kritoMultiTypeBtnBarV1631';
      existingBar.className = 'krito-mtype-bar-v1631';
      mgrInfo.headBar.style.display = 'flex';
      mgrInfo.headBar.style.alignItems = 'center';
      mgrInfo.headBar.style.flexWrap = 'wrap';
      mgrInfo.headBar.style.gap = '6px';
      mgrInfo.headBar.appendChild(existingBar);
    }

    var selSet = new Set(getSelectedOrderedTypesV1631());
    var html = TYPE_ORDER.map(function(t) {
      var on = selSet.has(t.key);
      return '<button type="button" class="krito-mtype-btn-v1631' + (on ? ' is-on' : '') + '" data-mtype-key-v1631="' + t.key + '">' +
        (on ? '☑️ ' : '⬜ ') + escV1631(t.label) +
      '</button>';
    }).join('');

    html +=
      '<button type="button" class="krito-mtype-btn-v1631 is-report' + (STATE.activeReport === 'SELL_THRU' ? ' is-on' : '') + '" data-mtype-report-v1631="SELL_THRU">📊 Sell Thru</button>' +
      '<button type="button" class="krito-mtype-btn-v1631 is-report' + (STATE.activeReport === 'KPIS' ? ' is-on' : '') + '" data-mtype-report-v1631="KPIS">📈 KPI\'s</button>';

    existingBar.innerHTML = html;

    var typeBtns = existingBar.querySelectorAll('[data-mtype-key-v1631]');
    for (var i = 0; i < typeBtns.length; i++) {
      typeBtns[i].onclick = function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var key = this.getAttribute('data-mtype-key-v1631');
        var cur = new Set(STATE.selectedTypes || ['TERTIARY']);
        if (cur.has(key)) {
          if (cur.size > 1) cur.delete(key);
        } else {
          cur.add(key);
        }
        STATE.selectedTypes = Array.from(cur);
        applyAllMultiTypeTablesV1631();
      };
    }

    var repBtns = existingBar.querySelectorAll('[data-mtype-report-v1631]');
    for (var j = 0; j < repBtns.length; j++) {
      repBtns[j].onclick = function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var rk = this.getAttribute('data-mtype-report-v1631');
        STATE.activeReport = (STATE.activeReport === rk) ? '' : rk;
        mountRedBoxButtonsV1631(findManagerCardInfoV1631());
        if (typeof window.renderKritoReportsPanelV1631 === 'function') {
          window.renderKritoReportsPanelV1631();
        }
      };
    }
  }

  function buildTypeLookupByManagerV1631(typeKey, periodKeyOpt) {
    var pData = getPeriodDataForTypeV1631(typeKey, periodKeyOpt);
    var map = {};
    var tot = { stores: 0, qty: 0, net: 0, mrp: 0, disc: 0 };
    if (pData && Array.isArray(pData.managers)) {
      for (var i = 0; i < pData.managers.length; i++) {
        var m = pData.managers[i];
        if (!m) continue;
        var mk = String(m.manager || 'Unassigned').trim().toUpperCase();
        map[mk] = m;
        tot.stores += Number(m.stores) || 0;
        tot.qty += Number(m.qty) || 0;
        tot.net += Number(m.net) || 0;
        tot.mrp += Number(m.mrp) || 0;
        tot.disc += Number(m.disc) || 0;
      }
    }
    return { map: map, total: tot };
  }

  function applyManagerTableTypeRowsV1631(mgrInfo) {
    if (!mgrInfo || !mgrInfo.table) return;
    var table = mgrInfo.table;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var oldSubs = tbody.querySelectorAll('tr.krito-type-subrow-v1631');
    for (var s = 0; s < oldSubs.length; s++) oldSubs[s].remove();
    var allTrs = Array.from(tbody.children);
    for (var r = 0; r < allTrs.length; r++) {
      allTrs[r].classList.remove('krito-hidden-primary-v1631', 'krito-type-group-last-v1631');
    }

    if (!isTertiaryTabActiveV1631()) return;

    if (!theadRow.querySelector('.krito-th-type-v1631') && theadRow.children.length >= 1) {
      var thType = document.createElement('th');
      thType.className = 'krito-th-type-v1631';
      thType.textContent = 'Type';
      theadRow.children[0].insertAdjacentElement('afterend', thType);
    }

    var selTypes = getSelectedOrderedTypesV1631();
    var hasTertiary = selTypes.indexOf('TERTIARY') !== -1;
    var extraTypes = selTypes.filter(function(t) { return t !== 'TERTIARY'; });
    var lyInfo = getCompareLyInfoV1631();

    var curByType = {}, lyByType = {};
    extraTypes.forEach(function(tk) {
      curByType[tk] = buildTypeLookupByManagerV1631(tk);
      if (lyInfo.compareOn && lyInfo.lyKey) lyByType[tk] = buildTypeLookupByManagerV1631(tk, lyInfo.lyKey);
    });

    var colSpecs = classifyHeadersListV1631(theadRow);
    var primaryRows = Array.from(tbody.children).filter(function(tr) {
      return tr.tagName === 'TR' && !tr.classList.contains('krito-type-subrow-v1631');
    });

    for (var i = 0; i < primaryRows.length; i++) {
      var tr = primaryRows[i];
      var isTotal = tr.classList.contains('total-row') || (tr.children[0] && String(tr.children[0].textContent || '').trim().toUpperCase() === 'TOTAL');
      var mgrName = tr.children[0] ? String(tr.children[0].textContent || '').trim() : '';
      var mgrUp = mgrName.toUpperCase();

      var tdType = tr.querySelector('.krito-td-type-v1631');
      if (!tdType && tr.children.length >= 1) {
        tdType = document.createElement('td');
        tdType.className = 'krito-td-type-v1631';
        tr.children[0].insertAdjacentElement('afterend', tdType);
      }
      if (tdType) tdType.innerHTML = makeTypeBadgeHtmlV1631('TERTIARY');

      if (!hasTertiary) tr.classList.add('krito-hidden-primary-v1631');

      var insertAfter = tr;
      var lastVisibleRow = hasTertiary ? tr : null;

      for (var ei = 0; ei < extraTypes.length; ei++) {
        var tk = extraTypes[ei];
        var rec = isTotal ? curByType[tk].total : (curByType[tk].map[mgrUp] || { stores: 0, qty: 0, net: 0, mrp: 0, disc: 0 });
        var lyRec = (lyByType[tk]) ? (isTotal ? lyByType[tk].total : (lyByType[tk].map[mgrUp] || { qty: 0, net: 0 })) : { qty: 0, net: 0 };

        var subTr = document.createElement('tr');
        subTr.className = 'krito-type-subrow-v1631' + (isTotal ? ' is-total-sub' : '');
        subTr.innerHTML = buildSubRowCellsHtmlV1631(colSpecs, {
          rec: rec, lyRec: lyRec, typeKey: tk,
          showEntityName: (!hasTertiary && ei === 0), entityText: mgrName, isTotal: isTotal
        });
        insertAfter.insertAdjacentElement('afterend', subTr);
        insertAfter = subTr;
        lastVisibleRow = subTr;
      }

      if (selTypes.length > 1 && lastVisibleRow && !isTotal) {
        lastVisibleRow.classList.add('krito-type-group-last-v1631');
      }
    }
  }

  function buildTypeLookupByStoreV1631(typeKey, periodKeyOpt) {
    var pData = getPeriodDataForTypeV1631(typeKey, periodKeyOpt);
    var map = {};
    var tot = { qty: 0, net: 0, mrp: 0, disc: 0 };
    if (pData && Array.isArray(pData.stores)) {
      for (var i = 0; i < pData.stores.length; i++) {
        var st = pData.stores[i];
        if (!st || !st.party) continue;
        var pk = String(st.party).trim().toUpperCase();
        map[pk] = st;
        tot.qty += Number(st.qty) || 0;
        tot.net += Number(st.net) || 0;
        tot.mrp += Number(st.mrp) || 0;
        tot.disc += Number(st.disc) || 0;
      }
    }
    return { map: map, total: tot };
  }

  var storeTypeColWasHiddenV1631 = false;

  function cleanStoreSubRowsBeforeSortV1631() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (table) {
      var oldTh = table.querySelector('thead th.krito-th-type-v1631');
      if (oldTh) {
        storeTypeColWasHiddenV1631 = oldTh.classList.contains('krito-col-hidden-v1626');
        oldTh.remove();
      }
    }
    var oldSubs = tbody.querySelectorAll('tr.krito-type-subrow-v1631');
    for (var i = 0; i < oldSubs.length; i++) oldSubs[i].remove();
    var oldTds = tbody.querySelectorAll('td.krito-td-type-v1631');
    for (var t = 0; t < oldTds.length; t++) oldTds[t].remove();
    var hid = tbody.querySelectorAll('tr.krito-hidden-primary-v1631');
    for (var j = 0; j < hid.length; j++) hid[j].classList.remove('krito-hidden-primary-v1631');
  }

  function applyStoreTableTypeRowsV1631() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;

    cleanStoreSubRowsBeforeSortV1631();
    if (!isTertiaryTabActiveV1631()) return;

    var partyColIdx = -1;
    for (var c = 0; c < theadRow.children.length; c++) {
      var lbl = (theadRow.children[c].getAttribute('data-orig-title-v1624') || theadRow.children[c].textContent || '').toUpperCase();
      if (lbl.indexOf('PARTY / STORE NAME') !== -1) { partyColIdx = c; break; }
    }
    if (partyColIdx < 0) return;

    if (!theadRow.querySelector('.krito-th-type-v1631')) {
      var thType = document.createElement('th');
      thType.className = 'krito-th-type-v1631' + (storeTypeColWasHiddenV1631 ? ' krito-col-hidden-v1626' : '');
      thType.textContent = 'Type';
      thType.setAttribute('data-orig-title-v1624', 'Type');
      theadRow.children[partyColIdx].insertAdjacentElement('afterend', thType);
    }

    var selTypes = getSelectedOrderedTypesV1631();
    var hasTertiary = selTypes.indexOf('TERTIARY') !== -1;
    var extraTypes = selTypes.filter(function(t) { return t !== 'TERTIARY'; });
    var lyInfo = getCompareLyInfoV1631();

    var curByType = {}, lyByType = {};
    extraTypes.forEach(function(tk) {
      curByType[tk] = buildTypeLookupByStoreV1631(tk);
      if (lyInfo.compareOn && lyInfo.lyKey) lyByType[tk] = buildTypeLookupByStoreV1631(tk, lyInfo.lyKey);
    });

    var colSpecs = classifyHeadersListV1631(theadRow);
    var typeColHidden = theadRow.querySelector('.krito-th-type-v1631').classList.contains('krito-col-hidden-v1626');
    var primaryRows = Array.from(tbody.children);

    for (var i = 0; i < primaryRows.length; i++) {
      var tr = primaryRows[i];
      if (!tr || tr.tagName !== 'TR') continue;

      if (tr.classList.contains('expand-drawer-row')) {
        var dTd = tr.querySelector('td');
        if (dTd && dTd.getAttribute('data-v1631-cs') !== '1') {
          var cs = parseInt(dTd.getAttribute('colspan') || '1', 10);
          dTd.setAttribute('colspan', String(cs + 1));
          dTd.setAttribute('data-v1631-cs', '1');
        }
        continue;
      }

      tr.classList.remove('krito-type-group-last-v1631');
      var isTotal = tr.classList.contains('total-row');
      var partyCell = tr.children[partyColIdx];
      var bEl = partyCell ? partyCell.querySelector('b') : null;
      var partyName = bEl ? String(bEl.textContent || '').trim() : (partyCell ? String(partyCell.textContent || '').trim() : '');
      var partyUp = partyName.toUpperCase();

      var tdType = tr.querySelector('.krito-td-type-v1631');
      if (!tdType && partyCell) {
        tdType = document.createElement('td');
        tdType.className = 'krito-td-type-v1631' + (typeColHidden ? ' krito-col-hidden-v1626' : '');
        partyCell.insertAdjacentElement('afterend', tdType);
      }
      if (tdType) {
        tdType.innerHTML = makeTypeBadgeHtmlV1631('TERTIARY');
        tdType.classList.toggle('krito-col-hidden-v1626', typeColHidden);
      }

      if (!hasTertiary) tr.classList.add('krito-hidden-primary-v1631');

      var insertAfter = tr;
      var lastVisibleRow = hasTertiary ? tr : null;

      for (var ei = 0; ei < extraTypes.length; ei++) {
        var tk = extraTypes[ei];
        var rec = isTotal ? curByType[tk].total : (curByType[tk].map[partyUp] || { qty: 0, net: 0, mrp: 0, disc: 0 });
        var lyRec = (lyByType[tk]) ? (isTotal ? lyByType[tk].total : (lyByType[tk].map[partyUp] || { qty: 0, net: 0 })) : { qty: 0, net: 0 };

        var subTr = document.createElement('tr');
        subTr.className = 'krito-type-subrow-v1631' + (isTotal ? ' is-total-sub' : '');
        subTr.innerHTML = buildSubRowCellsHtmlV1631(colSpecs, {
          rec: rec, lyRec: lyRec, typeKey: tk,
          showEntityName: (!hasTertiary && ei === 0), entityText: partyName, isTotal: isTotal
        });
        insertAfter.insertAdjacentElement('afterend', subTr);
        insertAfter = subTr;
        lastVisibleRow = subTr;
      }

      if (selTypes.length > 1 && lastVisibleRow && !isTotal) {
        lastVisibleRow.classList.add('krito-type-group-last-v1631');
      }
    }

    requestAnimationFrame(function() {
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    });
  }

  function buildTypeLookupByDateV1631(typeKey, periodKeyOpt) {
    var pData = getPeriodDataForTypeV1631(typeKey, periodKeyOpt);
    var map = {};
    var tot = { qty: 0, net: 0, mrp: 0, disc: 0 };
    if (pData && pData.daily && Array.isArray(pData.daily.r)) {
      var rows = pData.daily.r;
      for (var i = 0; i < rows.length; i++) {
        var rw = rows[i];
        var iso = rw[0];
        var lbl = String(rw[1] || '').trim().toUpperCase();
        var pEntries = Array.isArray(rw[6]) ? rw[6] : [];
        var pSet = new Set();
        for (var j = 0; j < pEntries.length; j++) pSet.add(pEntries[j][0]);
        var obj = {
          iso: iso, qty: Number(rw[2]) || 0, net: Number(rw[3]) || 0,
          mrp: Number(rw[4]) || 0, disc: Number(rw[5]) || 0, partyCount: pSet.size
        };
        map[lbl] = obj;
        map[iso] = obj;
        tot.qty += obj.qty; tot.net += obj.net; tot.mrp += obj.mrp; tot.disc += obj.disc;
      }
    }
    return { map: map, total: tot };
  }

  function applyDateTableTypeRowsV1631() {
    var table = document.getElementById('kritoDateReportTableV1626');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var oldSubs = tbody.querySelectorAll('tr.krito-type-subrow-v1631');
    for (var s = 0; s < oldSubs.length; s++) oldSubs[s].remove();
    var allTrs = Array.from(tbody.children);
    for (var r = 0; r < allTrs.length; r++) {
      allTrs[r].classList.remove('krito-hidden-primary-v1631', 'krito-type-group-last-v1631');
    }

    if (!isTertiaryTabActiveV1631()) return;

    var dateColIdx = -1;
    for (var c = 0; c < theadRow.children.length; c++) {
      var kAttr = theadRow.children[c].getAttribute('data-col-key-v1626') || '';
      if (kAttr === 'Date') { dateColIdx = c; break; }
    }
    if (dateColIdx < 0) return;

    if (!theadRow.querySelector('.krito-th-type-v1631')) {
      var thType = document.createElement('th');
      thType.className = 'krito-th-type-v1631';
      thType.setAttribute('data-col-key-v1626', 'Type');
      thType.setAttribute('data-orig-title-v1626', 'Type');
      thType.textContent = 'Type';
      theadRow.children[dateColIdx].insertAdjacentElement('afterend', thType);
    }

    var selTypes = getSelectedOrderedTypesV1631();
    var hasTertiary = selTypes.indexOf('TERTIARY') !== -1;
    var extraTypes = selTypes.filter(function(t) { return t !== 'TERTIARY'; });
    var lyInfo = getCompareLyInfoV1631();

    var curByType = {}, lyByType = {};
    extraTypes.forEach(function(tk) {
      curByType[tk] = buildTypeLookupByDateV1631(tk);
      if (lyInfo.compareOn && lyInfo.lyKey) lyByType[tk] = buildTypeLookupByDateV1631(tk, lyInfo.lyKey);
    });

    var colSpecs = classifyHeadersListV1631(theadRow);
    var typeColHidden = theadRow.querySelector('.krito-th-type-v1631').classList.contains('krito-col-hidden-v1626');
    var primaryRows = Array.from(tbody.children).filter(function(tr) {
      return tr.tagName === 'TR' && !tr.classList.contains('krito-type-subrow-v1631');
    });

    for (var i = 0; i < primaryRows.length; i++) {
      var tr = primaryRows[i];
      if (tr.children.length <= dateColIdx) continue;
      var isTotal = tr.classList.contains('total-row');
      var dateCell = tr.children[dateColIdx];
      var dateLbl = String(dateCell.textContent || '').trim();
      var dateUp = dateLbl.toUpperCase();
      var modalBtn = tr.querySelector('[data-iso]');
      var rowIso = modalBtn ? (modalBtn.getAttribute('data-iso') || '') : '';

      var tdType = tr.querySelector('.krito-td-type-v1631');
      if (!tdType) {
        tdType = document.createElement('td');
        tdType.className = 'krito-td-type-v1631' + (typeColHidden ? ' krito-col-hidden-v1626' : '');
        dateCell.insertAdjacentElement('afterend', tdType);
      }
      tdType.innerHTML = makeTypeBadgeHtmlV1631('TERTIARY');
      tdType.classList.toggle('krito-col-hidden-v1626', typeColHidden);

      if (!hasTertiary) tr.classList.add('krito-hidden-primary-v1631');

      var insertAfter = tr;
      var lastVisibleRow = hasTertiary ? tr : null;

      for (var ei = 0; ei < extraTypes.length; ei++) {
        var tk = extraTypes[ei];
        var rec = isTotal ? curByType[tk].total : (curByType[tk].map[rowIso] || curByType[tk].map[dateUp] || { qty: 0, net: 0, mrp: 0, disc: 0, partyCount: 0 });
        var lyRec = { qty: 0, net: 0 };
        if (lyByType[tk]) {
          if (isTotal) lyRec = lyByType[tk].total;
          else if (rowIso) {
            var mdSuffix = rowIso.slice(4);
            var lyKeys = Object.keys(lyByType[tk].map);
            for (var lk = 0; lk < lyKeys.length; lk++) {
              if (lyKeys[lk].indexOf(mdSuffix) !== -1 && lyKeys[lk].length === rowIso.length) {
                lyRec = lyByType[tk].map[lyKeys[lk]];
                break;
              }
            }
          }
        }

        var subTr = document.createElement('tr');
        subTr.className = 'krito-type-subrow-v1631' + (isTotal ? ' is-total-sub' : '');
        subTr.innerHTML = buildSubRowCellsHtmlV1631(colSpecs, {
          rec: rec, lyRec: lyRec, typeKey: tk,
          showEntityName: (!hasTertiary && ei === 0), entityText: dateLbl, isTotal: isTotal
        });
        insertAfter.insertAdjacentElement('afterend', subTr);
        insertAfter = subTr;
        lastVisibleRow = subTr;
      }

      if (selTypes.length > 1 && lastVisibleRow && !isTotal) {
        lastVisibleRow.classList.add('krito-type-group-last-v1631');
      }
    }

    requestAnimationFrame(function() {
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    });
  }

  // =========================================================================
  // 5. TOP BANNER GREEN BOX: PER DAY / PER MONTH / EXPECTED CLOSING (AVG + LY)
  // =========================================================================
  function daysInCalendarMonthV1631(year, mon1to12) {
    return new Date(year, mon1to12, 0).getDate();
  }

  function findTopKpiBannerCardV1631() {
    var divs = document.querySelectorAll('div, section');
    var best = null;
    for (var i = 0; i < divs.length; i++) {
      var el = divs[i];
      if (el.id === 'kritoPaceClosingBarV1631') continue;
      if (el.querySelector('table')) continue;
      var txt = (el.textContent || '').toUpperCase();
      if (txt.indexOf('UPDATED STORES') !== -1 && (txt.indexOf('TOTAL QTY') !== -1 || txt.indexOf('NET VALUE') !== -1)) {
        if (!best || best.contains(el)) best = el;
      }
    }
    return best;
  }

  function computePaceAndExpectedClosingV1631() {
    var tKey = (typeof ACTIVE_DATA_TYPE !== 'undefined') ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var brand = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var pKey = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    var mData = getPeriodDataForTypeV1631(tKey, pKey);
    if (!mData || !mData.summary) return null;

    var curQty = Number(mData.summary.qty) || 0;
    var curVal = Number(mData.summary.net) || 0;
    var lyKey = (typeof getLastYearPeriodKey === 'function') ? getLastYearPeriodKey(pKey) : '';
    var lyData = lyKey ? getPeriodDataForTypeV1631(tKey, lyKey) : null;
    var lyFullQty = (lyData && lyData.summary) ? (Number(lyData.summary.qty) || 0) : 0;
    var lyFullVal = (lyData && lyData.summary) ? (Number(lyData.summary.net) || 0) : 0;

    var now = new Date();
    var isFullFy = String(pKey).indexOf('FULL_FY::') === 0;

    if (!isFullFy) {
      var mm = String(pKey).match(/^([A-Z]{3})-(\d{4})$/);
      var mNum = mm ? (MON_NUM[mm[1]] || (now.getMonth() + 1)) : (now.getMonth() + 1);
      var yr = mm ? parseInt(mm[2], 10) : now.getFullYear();
      var totalDays = daysInCalendarMonthV1631(yr, mNum);

      var isPastMonth = (yr < now.getFullYear()) || (yr === now.getFullYear() && mNum < (now.getMonth() + 1));
      var elapsedDays = totalDays;
      if (!isPastMonth) {
        var maxDataDay = 0;
        if (mData.daily && Array.isArray(mData.daily.r)) {
          var dr = mData.daily.r;
          for (var i = 0; i < dr.length; i++) {
            var isoMatch = String(dr[i][0] || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
            if (isoMatch && parseInt(isoMatch[1], 10) === yr && parseInt(isoMatch[2], 10) === mNum) {
              var dd = parseInt(isoMatch[3], 10);
              if (dd > maxDataDay) maxDataDay = dd;
            }
          }
        }
        elapsedDays = maxDataDay > 0 ? Math.min(maxDataDay, totalDays) : Math.max(1, Math.min(now.getDate(), totalDays));
      }

      var perDayQty = curQty / Math.max(1, elapsedDays);
      var perDayVal = curVal / Math.max(1, elapsedDays);
      var expAvgQty = perDayQty * totalDays;
      var expAvgVal = perDayVal * totalDays;

      var expLyQty = null, expLyVal = null, lyNote = 'No LY Data';
      if (lyData && (lyFullVal > 0 || lyFullQty > 0)) {
        if (elapsedDays >= totalDays) {
          expLyQty = curQty; expLyVal = curVal;
          var grC = lyFullVal > 0 ? (((curVal - lyFullVal) / lyFullVal) * 100).toFixed(1) : '0.0';
          lyNote = 'Month Closed | vs LY: ' + (Number(grC) >= 0 ? '+' : '') + grC + '%';
        } else {
          var lyTillQty = 0, lyTillVal = 0;
          if (lyData.daily && Array.isArray(lyData.daily.r)) {
            var lr = lyData.daily.r;
            for (var j = 0; j < lr.length; j++) {
              var lm = String(lr[j][0] || '').match(/^\d{4}-\d{2}-(\d{2})$/);
              if (lm && parseInt(lm[1], 10) <= elapsedDays) {
                lyTillQty += Number(lr[j][2]) || 0;
                lyTillVal += Number(lr[j][3]) || 0;
              }
            }
          }
          if (lyTillVal > 0 && lyTillQty > 0) {
            expLyVal = lyFullVal * (curVal / lyTillVal);
            expLyQty = lyFullQty * (curQty / lyTillQty);
            var trendGr = (((curVal - lyTillVal) / lyTillVal) * 100).toFixed(1);
            lyNote = 'LY Till Day ' + elapsedDays + ' Trend (' + (Number(trendGr) >= 0 ? '+' : '') + trendGr + '%)';
          } else {
            var remDays = totalDays - elapsedDays;
            expLyVal = curVal + (lyFullVal / totalDays) * remDays;
            expLyQty = curQty + (lyFullQty / totalDays) * remDays;
            lyNote = 'Cur + LY Daily Pace (' + remDays + 'd left)';
          }
        }
      }

      return {
        perDayQty: perDayQty, perDayVal: perDayVal, daySub: 'Avg of ' + elapsedDays + ' / ' + totalDays + ' Days',
        perMonthQty: curQty, perMonthVal: curVal, monthSub: pKey + ' Total',
        expAvgQty: expAvgQty, expAvgVal: expAvgVal, avgSub: 'At Current Daily Avg × ' + totalDays + 'd',
        expLyQty: expLyQty, expLyVal: expLyVal, lyNote: lyNote
      };
    }

    var fyStr = String(pKey).replace('FULL_FY::', '');
    var fyStartYr = parseInt(fyStr.split('-')[0], 10) || now.getFullYear();
    var fyMonths = [
      'APR-' + fyStartYr, 'MAY-' + fyStartYr, 'JUN-' + fyStartYr, 'JUL-' + fyStartYr,
      'AUG-' + fyStartYr, 'SEP-' + fyStartYr, 'OCT-' + fyStartYr, 'NOV-' + fyStartYr, 'DEC-' + fyStartYr,
      'JAN-' + (fyStartYr + 1), 'FEB-' + (fyStartYr + 1), 'MAR-' + (fyStartYr + 1)
    ];

    var brandBucket = (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tKey] && LIVE_PAYLOAD.datasets[tKey][brand]) ? LIVE_PAYLOAD.datasets[tKey][brand] : {};
    var activeMonths = [];
    var totalElapsedDays = 0;

    for (var mi = 0; mi < fyMonths.length; mi++) {
      var mk = fyMonths[mi];
      var md = brandBucket[mk];
      if (!md || !md.summary || ((Number(md.summary.qty) || 0) === 0 && (Number(md.summary.net) || 0) === 0)) continue;
      activeMonths.push(mk);
      var mParts = mk.match(/^([A-Z]{3})-(\d{4})$/);
      var mN = MON_NUM[mParts[1]], mY = parseInt(mParts[2], 10);
      var dInM = daysInCalendarMonthV1631(mY, mN);
      var isPastM = (mY < now.getFullYear()) || (mY === now.getFullYear() && mN < (now.getMonth() + 1));
      if (isPastM) {
        totalElapsedDays += dInM;
      } else {
        var maxD = 0;
        if (md.daily && Array.isArray(md.daily.r)) {
          for (var di = 0; di < md.daily.r.length; di++) {
            var im = String(md.daily.r[di][0] || '').match(/^\d{4}-\d{2}-(\d{2})$/);
            if (im) maxD = Math.max(maxD, parseInt(im[1], 10));
          }
        }
        totalElapsedDays += (maxD > 0 ? Math.min(maxD, dInM) : Math.max(1, Math.min(now.getDate(), dInM)));
      }
    }

    var mCnt = Math.max(1, activeMonths.length);
    var dCnt = Math.max(1, totalElapsedDays);
    var perDayQ = curQty / dCnt, perDayV = curVal / dCnt;
    var perMonQ = curQty / mCnt, perMonV = curVal / mCnt;
    var expAvgQ = perMonQ * 12, expAvgV = perMonV * 12;

    var expLyQ = null, expLyV = null, lyFyNote = 'No LY Data';
    if (lyData && (lyFullVal > 0 || lyFullQty > 0)) {
      var lySameMonthsQty = 0, lySameMonthsVal = 0;
      for (var am = 0; am < activeMonths.length; am++) {
        var amParts = activeMonths[am].match(/^([A-Z]{3})-(\d{4})$/);
        if (!amParts) continue;
        var lyMk = amParts[1] + '-' + (parseInt(amParts[2], 10) - 1);
        var lmd = brandBucket[lyMk];
        if (lmd && lmd.summary) {
          lySameMonthsQty += Number(lmd.summary.qty) || 0;
          lySameMonthsVal += Number(lmd.summary.net) || 0;
        }
      }
      if (lySameMonthsVal > 0 && lySameMonthsQty > 0) {
        expLyV = lyFullVal * (curVal / lySameMonthsVal);
        expLyQ = lyFullQty * (curQty / lySameMonthsQty);
        var fyGr = (((curVal - lySameMonthsVal) / lySameMonthsVal) * 100).toFixed(1);
        lyFyNote = 'LY Same ' + mCnt + 'M Trend (' + (Number(fyGr) >= 0 ? '+' : '') + fyGr + '%)';
      } else {
        expLyV = curVal + (lyFullVal / 12) * Math.max(0, 12 - mCnt);
        expLyQ = curQty + (lyFullQty / 12) * Math.max(0, 12 - mCnt);
        lyFyNote = 'Cur + LY Monthly Pace';
      }
    }

    return {
      perDayQty: perDayQ, perDayVal: perDayV, daySub: 'Avg across ' + dCnt + ' Days',
      perMonthQty: perMonQ, perMonthVal: perMonV, monthSub: 'Avg of ' + mCnt + ' Active Month(s)',
      expAvgQty: expAvgQ, expAvgVal: expAvgV, avgSub: 'At Current Monthly Avg × 12M',
      expLyQty: expLyQ, expLyVal: expLyV, lyNote: lyFyNote
    };
  }

  function renderTopBannerPaceBarV1631() {
    var oldBar = document.getElementById('kritoPaceClosingBarV1631');
    var card = findTopKpiBannerCardV1631();
    if (!card) return;

    var info = computePaceAndExpectedClosingV1631();
    if (!info) {
      if (oldBar) oldBar.remove();
      return;
    }

    if (!oldBar || !card.contains(oldBar)) {
      if (oldBar) oldBar.remove();
      oldBar = document.createElement('div');
      oldBar.id = 'kritoPaceClosingBarV1631';
      oldBar.className = 'krito-pace-bar-v1631';
      card.appendChild(oldBar);
    }

    var lyHtmlVal = (info.expLyVal !== null)
      ? ('<span class="pv-qty">' + fmtQtySafe(info.expLyQty) + ' Qty</span><span class="pv-amt">' + fmtInrSafe(info.expLyVal) + '</span>')
      : '<span style="color:#94a3b8;font-size:12px;">No LY Data</span>';

    oldBar.innerHTML =
      '<div class="krito-pace-card-v1631">' +
        '<div class="krito-pace-lbl-v1631"><span>📅 Per Day Sale</span></div>' +
        '<div class="krito-pace-val-v1631"><span class="pv-qty">' + fmtQtySafe(info.perDayQty) + ' Qty</span><span class="pv-amt">' + fmtInrSafe(info.perDayVal) + '</span></div>' +
        '<div class="krito-pace-sub-v1631">' + escV1631(info.daySub) + '</div>' +
      '</div>' +
      '<div class="krito-pace-card-v1631">' +
        '<div class="krito-pace-lbl-v1631"><span>🗓️ Per Month Sale</span></div>' +
        '<div class="krito-pace-val-v1631"><span class="pv-qty">' + fmtQtySafe(info.perMonthQty) + ' Qty</span><span class="pv-amt">' + fmtInrSafe(info.perMonthVal) + '</span></div>' +
        '<div class="krito-pace-sub-v1631">' + escV1631(info.monthSub) + '</div>' +
      '</div>' +
      '<div class="krito-pace-card-v1631">' +
        '<div class="krito-pace-lbl-v1631"><span>🎯 Expected Closing</span><span class="krito-pace-tag-v1631 krito-pace-tag-avg">Avg Trend</span></div>' +
        '<div class="krito-pace-val-v1631"><span class="pv-qty">' + fmtQtySafe(info.expAvgQty) + ' Qty</span><span class="pv-amt">' + fmtInrSafe(info.expAvgVal) + '</span></div>' +
        '<div class="krito-pace-sub-v1631">' + escV1631(info.avgSub) + '</div>' +
      '</div>' +
      '<div class="krito-pace-card-v1631">' +
        '<div class="krito-pace-lbl-v1631"><span>📈 Expected Closing</span><span class="krito-pace-tag-v1631 krito-pace-tag-ly">LY Trend</span></div>' +
        '<div class="krito-pace-val-v1631">' + lyHtmlVal + '</div>' +
        '<div class="krito-pace-sub-v1631">' + escV1631(info.lyNote) + '</div>' +
      '</div>';
  }

  function applyAllMultiTypeTablesV1631() {
    /* V2: handled cleanly by v16.32 grandTotal pace bar */
    var mgrInfo = findManagerCardInfoV1631();
    mountRedBoxButtonsV1631(mgrInfo);
    applyManagerTableTypeRowsV1631(mgrInfo);
    applyStoreTableTypeRowsV1631();
    applyDateTableTypeRowsV1631();
    if (typeof window.renderKritoReportsPanelV1631 === 'function') {
      window.renderKritoReportsPanelV1631();
    }
  }
  window.applyAllMultiTypeTablesV1631 = applyAllMultiTypeTablesV1631;

  document.addEventListener('click', function(ev) {
    if (ev.target && ev.target.closest && ev.target.closest('[data-krito-tab-v1626="DATE"]')) {
      setTimeout(applyDateTableTypeRowsV1631, 30);
    }
    if (ev.target && ev.target.closest && ev.target.closest('#kritoHideColWrapV1626')) {
      setTimeout(function() {
        applyStoreTableTypeRowsV1631();
        applyDateTableTypeRowsV1631();
      }, 40);
    }
  });
  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'liveStoreSearch') {
      setTimeout(applyDateTableTypeRowsV1631, 30);
    }
  });

  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v1631) {
    var _origUpdateStoreV1631 = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      cleanStoreSubRowsBeforeSortV1631();
      var res = _origUpdateStoreV1631.apply(this, arguments);
      applyStoreTableTypeRowsV1631();
      applyDateTableTypeRowsV1631();
      return res;
    };
    window.updateStoreTableBodyOnly._v1631 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1631) {
    var _origRenderAppV1631 = window.renderApp;
    window.renderApp = function() {
      cleanStoreSubRowsBeforeSortV1631();
      var res = _origRenderAppV1631.apply(this, arguments);
      applyAllMultiTypeTablesV1631();
      return res;
    };
    window.renderApp._v1631 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    applyAllMultiTypeTablesV1631();
  }

})();

/* ===== BLOCK S013_installSellThruAndKpisReportsV1631 ===== */
(function installSellThruAndKpisReportsV1631() {

  if (window._kritoSellThruKpisV1631Installed) return;
  window._kritoSellThruKpisV1631Installed = true;

  var css = [
    '.krito-rep-card-v1631{margin:14px 0;background:#ffffff;border:2px solid #6366f1;border-radius:14px;padding:14px 16px;box-shadow:0 6px 20px rgba(79,70,229,0.1);}',
    '.krito-rep-head-v1631{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-bottom:10px;margin-bottom:10px;border-bottom:1.5px solid #e2e8f0;}',
    '.krito-rep-title-v1631{font-size:15px;font-weight:900;color:#1e293b;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
    '.krito-rep-controls-v1631{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
    '.krito-rep-pill-v1631{padding:5px 11px;border-radius:7px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
    '.krito-rep-pill-v1631:hover{background:#eef2ff;border-color:#818cf8;color:#312e81;}',
    '.krito-rep-pill-v1631.is-on{background:#4f46e5;color:#ffffff;border-color:#4338ca;}',
    '.krito-rep-pill-v1631.is-green.is-on{background:#059669;border-color:#047857;}',
    '.krito-rep-period-bar-v1631{background:#f8fafc;border:1px solid #e2e8f0;border-radius:9px;padding:8px 10px;margin-bottom:10px;display:flex;flex-direction:column;gap:6px;}',
    '.krito-rep-months-wrap-v1631{display:flex;flex-wrap:wrap;gap:5px;align-items:center;}',
    '.krito-rep-mchk-v1631{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:6px;border:1px solid #cbd5e1;background:#ffffff;font-size:11px;font-weight:700;color:#334155;cursor:pointer;user-select:none;}',
    '.krito-rep-mchk-v1631.is-checked{background:#eef2ff;border-color:#6366f1;color:#312e81;}',
    '.krito-rep-mchk-v1631 input{margin:0;width:13px;height:13px;cursor:pointer;}',
    '.krito-rep-kpis-v1631{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px;margin-bottom:10px;}',
    '.krito-rep-kpi-box-v1631{background:#0f172a;color:#ffffff;padding:10px 12px;border-radius:10px;display:flex;flex-direction:column;gap:3px;}',
    '.krito-rep-kpi-box-v1631 .klbl{font-size:10px;color:#94a3b8;font-weight:800;text-transform:uppercase;}',
    '.krito-rep-kpi-box-v1631 .kval{font-size:17px;font-weight:900;color:#f8fafc;}',
    '.krito-rep-kpi-box-v1631 .ksub{font-size:10.5px;color:#cbd5e1;font-weight:700;}',
    '.krito-st-pct-v1631{display:inline-block;padding:2px 7px;border-radius:99px;font-size:11px;font-weight:900;white-space:nowrap;}',
    '.krito-st-hi{background:#dcfce7;color:#166534;border:1px solid #86efac;}',
    '.krito-st-mid{background:#fef3c7;color:#92400e;border:1px solid #fcd34d;}',
    '.krito-st-lo{background:#fee2e2;color:#991b1b;border:1px solid #fca5a5;}',
    '.krito-rep-tbl-v1631{width:max-content;min-width:100%;border-collapse:collapse;font-size:12px;}',
    '.krito-rep-tbl-v1631 th{padding:7px 9px;background:#f1f5f9;color:#1e293b;font-weight:800;white-space:nowrap;border-bottom:2px solid #cbd5e1;position:sticky;top:0;z-index:5;}',
    '.krito-rep-tbl-v1631 td{padding:6px 9px;white-space:nowrap;border-bottom:1px solid #e2e8f0;}',
    '.krito-rep-tbl-v1631 tr.total-row td{background:#f1f5f9;font-weight:900;border-top:2px solid #94a3b8;}',
    '.krito-rep-search-v1631{padding:5px 10px;border-radius:7px;border:1.5px solid #cbd5e1;font-size:12px;width:210px;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoSellThruKpisCssV1631';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  var REP_STATE = {
    stMode: 'BOTH',          // 'BILLED' | 'NET' | 'BOTH'
    stView: 'CLUSTER',       // 'CLUSTER' | 'PARTY'
    stPeriodMode: 'ACTIVE',  // 'ACTIVE' | 'CUSTOM'
    stCustomMonths: [],
    stSearch: '',

    kpiView: 'CLUSTER',      // 'CLUSTER' | 'PARTY'
    kpiPeriodMode: 'ACTIVE', // 'ACTIVE' | 'CUSTOM'
    kpiCustomMonths: [],
    kpiSearch: ''
  };

  function escV1631R(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtDec(v, d) {
    var n = Number(v);
    if (!isFinite(n)) return '0.00';
    return n.toFixed(d === undefined ? 2 : d);
  }

  function growthHtmlR(cur, ly) {
    if (typeof calcGrowthBadgeHtml === 'function') return calcGrowthBadgeHtml(cur, ly);
    if (!ly || ly === 0) return cur > 0 ? '<span style="color:#0284c7;font-weight:800;">★ NEW</span>' : '-';
    var p = (((cur - ly) / Math.abs(ly)) * 100).toFixed(1);
    var col = Number(p) >= 0 ? '#16a34a' : '#dc2626';
    return '<span style="color:' + col + ';font-weight:800;">' + (Number(p) >= 0 ? '+' : '') + p + '%</span>';
  }

  function sellThruBadgeHtml(tert, base) {
    if (!base || base <= 0) return '<span style="color:#94a3b8;font-weight:700;">-</span>';
    var pct = (tert / base) * 100;
    var cls = pct >= 60 ? 'krito-st-hi' : (pct >= 30 ? 'krito-st-mid' : 'krito-st-lo');
    return '<span class="krito-st-pct-v1631 ' + cls + '">' + pct.toFixed(1) + '%</span>';
  }

  function getAvailableMonthsForBrandV1631() {
    var brand = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var set = new Set();
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets) {
      ['TERTIARY', 'SELL_OUT'].forEach(function(tk) {
        var bObj = LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][brand];
        if (!bObj) return;
        Object.keys(bObj).forEach(function(pk) {
          if (/^[A-Z]{3}-\d{4}$/.test(pk)) set.add(pk);
        });
      });
    }
    return Array.from(set).sort(function(a, b) {
      var ma = a.match(/^([A-Z]{3})-(\d{4})$/);
      var mb = b.match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
  }

  function getLyKeyForPeriodV1631(pk) {
    if (typeof getLastYearPeriodKey === 'function') return getLastYearPeriodKey(pk);
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (m) return m[1] + '-' + (parseInt(m[2], 10) - 1);
    var fy = String(pk || '').match(/^FULL_FY::(\d{4})-(\d{2})$/);
    if (fy) {
      var y1 = parseInt(fy[1], 10) - 1;
      return 'FULL_FY::' + y1 + '-' + String((y1 + 1) % 100).padStart(2, '0');
    }
    return '';
  }

  function getPeriodObjV1631(typeKey, periodKey) {
    try {
      var brand = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      return LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey] && LIVE_PAYLOAD.datasets[typeKey][brand] && LIVE_PAYLOAD.datasets[typeKey][brand][periodKey]
        ? LIVE_PAYLOAD.datasets[typeKey][brand][periodKey] : null;
    } catch (e) { return null; }
  }

  function findReportsMountAnchorV1631() {
    var btnBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (btnBar) {
      var card = btnBar.parentElement;
      while (card && card.parentElement && !card.querySelector('table')) {
        card = card.parentElement;
      }
      if (card && card.parentElement) return card;
    }
    var storeTb = document.getElementById('liveStoreTbody');
    if (storeTb) {
      var sc = storeTb.closest('.table-scroll');
      return sc && sc.parentElement ? sc.parentElement.previousElementSibling : null;
    }
    return null;
  }

  // =========================================================================
  // 3. SELL THRU REPORT (BILLED / RTV / NET + BOTH MODES + TIME PERIOD SELECT)
  // =========================================================================
  function buildSellThruHtmlV1631() {
    var availMonths = getAvailableMonthsForBrandV1631();
    var activePeriod = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';

    var periodsToSum = [];
    if (REP_STATE.stPeriodMode === 'CUSTOM' && REP_STATE.stCustomMonths.length > 0) {
      periodsToSum = REP_STATE.stCustomMonths.slice();
    } else {
      periodsToSum = activePeriod ? [activePeriod] : availMonths.slice(0, 1);
    }

    var isCluster = (REP_STATE.stView === 'CLUSTER');
    var agg = {};
    var hasExactSplitData = false;

    function ensureRec(key, displayName, subLabel) {
      if (!agg[key]) {
        agg[key] = { name: displayName, sub: subLabel || '', bQ: 0, bV: 0, rQ: 0, rV: 0, nQ: 0, nV: 0, tQ: 0, tV: 0 };
      } else if (subLabel && !agg[key].sub) {
        agg[key].sub = subLabel;
      }
      return agg[key];
    }

    for (var pi = 0; pi < periodsToSum.length; pi++) {
      var pk = periodsToSum[pi];

      var tObj = getPeriodObjV1631('TERTIARY', pk);
      if (tObj) {
        if (isCluster && Array.isArray(tObj.managers)) {
          for (var mi = 0; mi < tObj.managers.length; mi++) {
            var m = tObj.managers[mi];
            var mk = String(m.manager || 'Unassigned').trim().toUpperCase();
            var r = ensureRec(mk, m.manager || 'Unassigned', '');
            r.tQ += Number(m.qty) || 0;
            r.tV += Number(m.net) || 0;
          }
        } else if (!isCluster && Array.isArray(tObj.stores)) {
          for (var si = 0; si < tObj.stores.length; si++) {
            var st = tObj.stores[si];
            var sk = String(st.party || '').trim().toUpperCase();
            if (!sk) continue;
            var r2 = ensureRec(sk, st.party, st.manager || '');
            r2.tQ += Number(st.qty) || 0;
            r2.tV += Number(st.net) || 0;
          }
        }
      }

      var soObj = getPeriodObjV1631('SELL_OUT', pk);
      if (soObj) {
        var soMgrByStore = {};
        if (!isCluster && Array.isArray(soObj.stores)) {
          for (var sm = 0; sm < soObj.stores.length; sm++) {
            var ss = soObj.stores[sm];
            if (ss && ss.party && ss.manager) soMgrByStore[String(ss.party).trim().toUpperCase()] = ss.manager;
          }
        }

        if (soObj.sellOutSplit) {
          hasExactSplitData = true;
          var splitMap = isCluster ? (soObj.sellOutSplit.byMgr || {}) : (soObj.sellOutSplit.byStore || {});
          Object.keys(splitMap).forEach(function(rawKey) {
            var tup = splitMap[rawKey] || [0, 0, 0, 0];
            var kUp = String(rawKey || 'Unassigned').trim().toUpperCase();
            var rec = ensureRec(kUp, rawKey, isCluster ? '' : (soMgrByStore[kUp] || ''));
            rec.bQ += Number(tup[0]) || 0;
            rec.bV += Number(tup[1]) || 0;
            rec.rQ += Number(tup[2]) || 0;
            rec.rV += Number(tup[3]) || 0;
            rec.nQ += (Number(tup[0]) || 0) + (Number(tup[2]) || 0);
            rec.nV += (Number(tup[1]) || 0) + (Number(tup[3]) || 0);
          });
        } else {
          var srcArr = isCluster ? (soObj.managers || []) : (soObj.stores || []);
          for (var xi = 0; xi < srcArr.length; xi++) {
            var it = srcArr[xi];
            var nm = isCluster ? (it.manager || 'Unassigned') : (it.party || '');
            if (!nm) continue;
            var recF = ensureRec(nm.trim().toUpperCase(), nm, isCluster ? '' : (it.manager || ''));
            var q = Number(it.qty) || 0;
            var v = Number(it.net) || 0;
            recF.bQ += q; recF.bV += v;
            recF.nQ += q; recF.nV += v;
          }
        }
      }
    }

    var qSearch = (REP_STATE.stSearch || '').trim().toLowerCase();
    var list = Object.values(agg).filter(function(x) {
      if (!qSearch) return true;
      return x.name.toLowerCase().indexOf(qSearch) !== -1 || x.sub.toLowerCase().indexOf(qSearch) !== -1;
    }).sort(function(a, b) { return (b.tV - a.tV) || (b.nV - a.nV); });

    var tot = { bQ: 0, bV: 0, rQ: 0, rV: 0, nQ: 0, nV: 0, tQ: 0, tV: 0 };
    list.forEach(function(x) {
      tot.bQ += x.bQ; tot.bV += x.bV; tot.rQ += x.rQ; tot.rV += x.rV;
      tot.nQ += x.nQ; tot.nV += x.nV; tot.tQ += x.tQ; tot.tV += x.tV;
    });

    var showBilled = (REP_STATE.stMode === 'BILLED' || REP_STATE.stMode === 'BOTH');
    var showNet = (REP_STATE.stMode === 'NET' || REP_STATE.stMode === 'BOTH');

    var periodLabel = (REP_STATE.stPeriodMode === 'CUSTOM' && REP_STATE.stCustomMonths.length > 0)
      ? (REP_STATE.stCustomMonths.length + ' Selected Month(s): ' + REP_STATE.stCustomMonths.slice(0, 4).join(', ') + (REP_STATE.stCustomMonths.length > 4 ? '...' : ''))
      : (typeof getPeriodDisplayLabel === 'function' ? getPeriodDisplayLabel(activePeriod) : activePeriod);

    var monthChksHtml = availMonths.map(function(m) {
      var chk = REP_STATE.stPeriodMode === 'CUSTOM' && REP_STATE.stCustomMonths.indexOf(m) !== -1;
      return '<label class="krito-rep-mchk-v1631' + (chk ? ' is-checked' : '') + '">' +
        '<input type="checkbox" data-st-month-v1631="' + escV1631R(m) + '"' + (chk ? ' checked' : '') + '><span>' + escV1631R(m) + '</span>' +
      '</label>';
    }).join('');

    var rowsHtml = list.map(function(x, idx) {
      return '<tr>' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + escV1631R(x.name) + '</b></td>' +
        (!isCluster ? '<td>' + escV1631R(x.sub || '-') + '</td>' : '') +
        '<td class="num">' + fmtQ(x.bQ) + '</td>' +
        '<td class="num">' + fmtI(x.bV) + '</td>' +
        '<td class="num" style="color:#dc2626;font-weight:700;">' + fmtQ(x.rQ) + '</td>' +
        '<td class="num" style="color:#dc2626;font-weight:700;">' + fmtI(x.rV) + '</td>' +
        '<td class="num" style="font-weight:800;">' + fmtQ(x.nQ) + '</td>' +
        '<td class="num" style="font-weight:800;color:#6d28d9;">' + fmtI(x.nV) + '</td>' +
        '<td class="num" style="font-weight:800;">' + fmtQ(x.tQ) + '</td>' +
        '<td class="num" style="font-weight:800;color:#0284c7;">' + fmtI(x.tV) + '</td>' +
        (showBilled ? '<td class="num">' + sellThruBadgeHtml(x.tQ, x.bQ) + '</td><td class="num">' + sellThruBadgeHtml(x.tV, x.bV) + '</td>' : '') +
        (showNet ? '<td class="num">' + sellThruBadgeHtml(x.tQ, x.nQ) + '</td><td class="num">' + sellThruBadgeHtml(x.tV, x.nV) + '</td>' : '') +
      '</tr>';
    }).join('') || '<tr><td colspan="16" style="text-align:center;padding:20px;color:#64748b;font-weight:700;">Is time period mein Sell Out / Tertiary data nahi mila.</td></tr>';

    var totalRowHtml = list.length > 0 ? (
      '<tr class="total-row">' +
        '<td></td>' +
        '<td>TOTAL (' + list.length + ')</td>' +
        (!isCluster ? '<td>-</td>' : '') +
        '<td class="num">' + fmtQ(tot.bQ) + '</td>' +
        '<td class="num">' + fmtI(tot.bV) + '</td>' +
        '<td class="num" style="color:#dc2626;">' + fmtQ(tot.rQ) + '</td>' +
        '<td class="num" style="color:#dc2626;">' + fmtI(tot.rV) + '</td>' +
        '<td class="num">' + fmtQ(tot.nQ) + '</td>' +
        '<td class="num" style="color:#6d28d9;">' + fmtI(tot.nV) + '</td>' +
        '<td class="num">' + fmtQ(tot.tQ) + '</td>' +
        '<td class="num" style="color:#0284c7;">' + fmtI(tot.tV) + '</td>' +
        (showBilled ? '<td class="num">' + sellThruBadgeHtml(tot.tQ, tot.bQ) + '</td><td class="num">' + sellThruBadgeHtml(tot.tV, tot.bV) + '</td>' : '') +
        (showNet ? '<td class="num">' + sellThruBadgeHtml(tot.tQ, tot.nQ) + '</td><td class="num">' + sellThruBadgeHtml(tot.tV, tot.nV) + '</td>' : '') +
      '</tr>'
    ) : '';

    return '' +
      '<div class="krito-rep-head-v1631">' +
        '<div class="krito-rep-title-v1631">' +
          '<span>📊 SELL THRU REPORT</span>' +
          '<span style="font-size:11px;background:#eef2ff;color:#4338ca;padding:2px 9px;border-radius:99px;">' + escV1631R(periodLabel) + '</span>' +
        '</div>' +
        '<div class="krito-rep-controls-v1631">' +
          '<button type="button" class="krito-rep-pill-v1631 is-green' + (REP_STATE.stView === 'CLUSTER' ? ' is-on' : '') + '" data-st-view-v1631="CLUSTER">👨‍💼 Cluster Wise</button>' +
          '<button type="button" class="krito-rep-pill-v1631 is-green' + (REP_STATE.stView === 'PARTY' ? ' is-on' : '') + '" data-st-view-v1631="PARTY">🏪 Party Wise</button>' +
          '<button type="button" class="krito-rep-pill-v1631' + (REP_STATE.stMode === 'BILLED' ? ' is-on' : '') + '" data-st-mode-v1631="BILLED">📦 Sell Thru (On Billed)</button>' +
          '<button type="button" class="krito-rep-pill-v1631' + (REP_STATE.stMode === 'NET' ? ' is-on' : '') + '" data-st-mode-v1631="NET">📊 Sell Thru (On Net)</button>' +
          '<button type="button" class="krito-rep-pill-v1631' + (REP_STATE.stMode === 'BOTH' ? ' is-on' : '') + '" data-st-mode-v1631="BOTH">🔀 Both (Billed + Net)</button>' +
          '<input type="text" class="krito-rep-search-v1631" id="kritoStSearchV1631" value="' + escV1631R(REP_STATE.stSearch) + '" placeholder="🔍 Search Cluster / Party...">' +
          '<button type="button" class="krito-rep-pill-v1631" data-close-rep-v1631="1" style="background:#fee2e2;border-color:#fca5a5;color:#b91c1c;">✖ Close</button>' +
        '</div>' +
      '</div>' +
      '<div class="krito-rep-period-bar-v1631">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">' +
          '<span style="font-size:11px;font-weight:800;color:#475569;">📅 Time Period Select Karein (Sell Thru):</span>' +
          '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
            '<button type="button" class="krito-rep-pill-v1631' + (REP_STATE.stPeriodMode === 'ACTIVE' ? ' is-on' : '') + '" data-st-preset-v1631="ACTIVE" style="padding:3px 8px;font-size:10.5px;">Current Selected Period</button>' +
            '<button type="button" class="krito-rep-pill-v1631" data-st-preset-v1631="ALL" style="padding:3px 8px;font-size:10.5px;">Select All Months (' + availMonths.length + ')</button>' +
          '</div>' +
        '</div>' +
        '<div class="krito-rep-months-wrap-v1631">' + (monthChksHtml || '<span style="font-size:11px;color:#94a3b8;">No individual months found.</span>') + '</div>' +
        (!hasExactSplitData ? '<div style="font-size:10.5px;color:#b45309;font-weight:700;">ℹ️ Note: Positive (Billed) &amp; Negative (RTV) alag dekhne ke liye software (index.html) mein Part 1 paste karke ek baar Push Live Data / Save kar dein.</div>' : '') +
      '</div>' +
      '<div class="krito-rep-kpis-v1631">' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (BILLED)</span><span class="kval">' + fmtQ(tot.bQ) + ' Qty</span><span class="ksub">' + fmtI(tot.bV) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">RTV (NEGATIVE)</span><span class="kval" style="color:#fb7185;">' + fmtQ(tot.rQ) + ' Qty</span><span class="ksub" style="color:#fda4af;">' + fmtI(tot.rV) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (NET)</span><span class="kval" style="color:#c4b5fd;">' + fmtQ(tot.nQ) + ' Qty</span><span class="ksub">' + fmtI(tot.nV) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TERTIARY SALE</span><span class="kval" style="color:#38bdf8;">' + fmtQ(tot.tQ) + ' Qty</span><span class="ksub">' + fmtI(tot.tV) + '</span></div>' +
        (showBilled ? '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU % (ON BILLED)</span><span class="kval" style="color:#34d399;">Qty: ' + (tot.bQ > 0 ? ((tot.tQ / tot.bQ) * 100).toFixed(1) + '%' : '-') + '</span><span class="ksub">Val: ' + (tot.bV > 0 ? ((tot.tV / tot.bV) * 100).toFixed(1) + '%' : '-') + '</span></div>' : '') +
        (showNet ? '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU % (ON NET)</span><span class="kval" style="color:#fbbf24;">Qty: ' + (tot.nQ > 0 ? ((tot.tQ / tot.nQ) * 100).toFixed(1) + '%' : '-') + '</span><span class="ksub">Val: ' + (tot.nV > 0 ? ((tot.tV / tot.nV) * 100).toFixed(1) + '%' : '-') + '</span></div>' : '') +
      '</div>' +
      '<div class="table-scroll" style="max-height:460px;overflow:auto;">' +
        '<table class="krito-rep-tbl-v1631"><thead><tr>' +
          '<th>#</th>' +
          '<th>' + (isCluster ? 'Cluster / Manager' : 'Party / Store Name') + '</th>' +
          (!isCluster ? '<th>Cluster</th>' : '') +
          '<th class="num">Sell Out (Billed) Qty</th>' +
          '<th class="num">Sell Out (Billed) Val</th>' +
          '<th class="num" style="color:#dc2626;">RTV Qty</th>' +
          '<th class="num" style="color:#dc2626;">RTV Val</th>' +
          '<th class="num">Sell Out (Net) Qty</th>' +
          '<th class="num">Sell Out (Net) Val</th>' +
          '<th class="num">Tertiary Qty</th>' +
          '<th class="num">Tertiary Val</th>' +
          (showBilled ? '<th class="num">Sell Thru Qty % (Billed)</th><th class="num">Sell Thru Val % (Billed)</th>' : '') +
          (showNet ? '<th class="num">Sell Thru Qty % (Net)</th><th class="num">Sell Thru Val % (Net)</th>' : '') +
        '</tr></thead><tbody>' + rowsHtml + totalRowHtml + '</tbody></table>' +
      '</div>';
  }

  // =========================================================================
  // 4. KPI'S REPORT (BILLS, ABV, ASP, UPT + LAST YEAR GROWTH %)
  //    1st Formula: ABV = Total Net Sale / Total Nos of Bills
  //    2nd Formula: ASP = Total Net Sale / Total Nos of Qty
  //    3rd Formula: UPT = Total Qty / Total Nos of Bills
  // =========================================================================
  function calcKpiMetrics(net, qty, bills) {
    return {
      abv: bills > 0 ? (net / bills) : 0,
      asp: qty > 0 ? (net / qty) : 0,
      upt: bills > 0 ? (qty / bills) : 0
    };
  }

  function buildKpisHtmlV1631() {
    var availMonths = getAvailableMonthsForBrandV1631();
    var activePeriod = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';

    var periodsToSum = [];
    if (REP_STATE.kpiPeriodMode === 'CUSTOM' && REP_STATE.kpiCustomMonths.length > 0) {
      periodsToSum = REP_STATE.kpiCustomMonths.slice();
    } else {
      periodsToSum = activePeriod ? [activePeriod] : availMonths.slice(0, 1);
    }

    var isCluster = (REP_STATE.kpiView === 'CLUSTER');
    var agg = {};
    var hasBillsExported = false;

    function ensureK(key, displayName, subLabel) {
      if (!agg[key]) agg[key] = { name: displayName, sub: subLabel || '', bills: 0, qty: 0, net: 0, lyBills: 0, lyQty: 0, lyNet: 0 };
      else if (subLabel && !agg[key].sub) agg[key].sub = subLabel;
      return agg[key];
    }

    function accumulateKpiPeriod(pObj, isLy) {
      if (!pObj) return;
      var bMap = null;
      if (pObj.bills) {
        hasBillsExported = true;
        bMap = isCluster ? (pObj.bills.byMgr || {}) : (pObj.bills.byStore || {});
      }

      var bNorm = {};
      if (bMap) {
        Object.keys(bMap).forEach(function(k) {
          var ku = String(k || '').trim().toUpperCase();
          bNorm[ku] = (bNorm[ku] || 0) + (Number(bMap[k]) || 0);
        });
      }

      if (isCluster && Array.isArray(pObj.managers)) {
        for (var i = 0; i < pObj.managers.length; i++) {
          var m = pObj.managers[i];
          var mk = String(m.manager || 'Unassigned').trim().toUpperCase();
          var rec = ensureK(mk, m.manager || 'Unassigned', '');
          if (isLy) {
            rec.lyQty += Number(m.qty) || 0;
            rec.lyNet += Number(m.net) || 0;
            rec.lyBills += bNorm[mk] || 0;
          } else {
            rec.qty += Number(m.qty) || 0;
            rec.net += Number(m.net) || 0;
            rec.bills += bNorm[mk] || 0;
          }
        }
      } else if (!isCluster && Array.isArray(pObj.stores)) {
        for (var j = 0; j < pObj.stores.length; j++) {
          var st = pObj.stores[j];
          var sk = String(st.party || '').trim().toUpperCase();
          if (!sk) continue;
          var rec2 = ensureK(sk, st.party, st.manager || '');
          if (isLy) {
            rec2.lyQty += Number(st.qty) || 0;
            rec2.lyNet += Number(st.net) || 0;
            rec2.lyBills += bNorm[sk] || 0;
          } else {
            rec2.qty += Number(st.qty) || 0;
            rec2.net += Number(st.net) || 0;
            rec2.bills += bNorm[sk] || 0;
          }
        }
      }
    }

    for (var pi = 0; pi < periodsToSum.length; pi++) {
      var pk = periodsToSum[pi];
      accumulateKpiPeriod(getPeriodObjV1631('TERTIARY', pk), false);
      var lyPk = getLyKeyForPeriodV1631(pk);
      if (lyPk) accumulateKpiPeriod(getPeriodObjV1631('TERTIARY', lyPk), true);
    }

    var qSearch = (REP_STATE.kpiSearch || '').trim().toLowerCase();
    var list = Object.values(agg).filter(function(x) {
      if (!qSearch) return true;
      return x.name.toLowerCase().indexOf(qSearch) !== -1 || x.sub.toLowerCase().indexOf(qSearch) !== -1;
    }).sort(function(a, b) { return (b.net - a.net) || (b.bills - a.bills); });

    var tot = { bills: 0, qty: 0, net: 0, lyBills: 0, lyQty: 0, lyNet: 0 };
    list.forEach(function(x) {
      tot.bills += x.bills; tot.qty += x.qty; tot.net += x.net;
      tot.lyBills += x.lyBills; tot.lyQty += x.lyQty; tot.lyNet += x.lyNet;
    });

    var totCurM = calcKpiMetrics(tot.net, tot.qty, tot.bills);
    var totLyM = calcKpiMetrics(tot.lyNet, tot.lyQty, tot.lyBills);

    var periodLabel = (REP_STATE.kpiPeriodMode === 'CUSTOM' && REP_STATE.kpiCustomMonths.length > 0)
      ? (REP_STATE.kpiCustomMonths.length + ' Selected Month(s) vs LY')
      : ((typeof getPeriodDisplayLabel === 'function' ? getPeriodDisplayLabel(activePeriod) : activePeriod) + ' vs LY');

    var monthChksHtml = availMonths.map(function(m) {
      var chk = REP_STATE.kpiPeriodMode === 'CUSTOM' && REP_STATE.kpiCustomMonths.indexOf(m) !== -1;
      return '<label class="krito-rep-mchk-v1631' + (chk ? ' is-checked' : '') + '">' +
        '<input type="checkbox" data-kpi-month-v1631="' + escV1631R(m) + '"' + (chk ? ' checked' : '') + '><span>' + escV1631R(m) + '</span>' +
      '</label>';
    }).join('');

    var rowsHtml = list.map(function(x, idx) {
      var curM = calcKpiMetrics(x.net, x.qty, x.bills);
      var lyM = calcKpiMetrics(x.lyNet, x.lyQty, x.lyBills);
      return '<tr>' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + escV1631R(x.name) + '</b></td>' +
        (!isCluster ? '<td>' + escV1631R(x.sub || '-') + '</td>' : '') +
        '<td class="num" style="font-weight:800;">' + fmtQ(x.bills) + '</td>' +
        '<td class="num" style="color:#64748b;">' + fmtQ(x.lyBills) + '</td>' +
        '<td class="num">' + growthHtmlR(x.bills, x.lyBills) + '</td>' +
        '<td class="num">' + fmtQ(x.qty) + '</td>' +
        '<td class="num" style="color:#0284c7;font-weight:800;">' + fmtI(x.net) + '</td>' +
        '<td class="num" style="font-weight:900;color:#0f766e;">' + fmtI(curM.abv) + '</td>' +
        '<td class="num" style="color:#64748b;">' + fmtI(lyM.abv) + '</td>' +
        '<td class="num">' + growthHtmlR(curM.abv, lyM.abv) + '</td>' +
        '<td class="num" style="font-weight:900;color:#4338ca;">' + fmtI(curM.asp) + '</td>' +
        '<td class="num" style="color:#64748b;">' + fmtI(lyM.asp) + '</td>' +
        '<td class="num">' + growthHtmlR(curM.asp, lyM.asp) + '</td>' +
        '<td class="num" style="font-weight:900;color:#b45309;">' + fmtDec(curM.upt, 2) + '</td>' +
        '<td class="num" style="color:#64748b;">' + fmtDec(lyM.upt, 2) + '</td>' +
        '<td class="num">' + growthHtmlR(curM.upt, lyM.upt) + '</td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="18" style="text-align:center;padding:20px;color:#64748b;font-weight:700;">Koi KPI data nahi mila.</td></tr>';

    var totalRowHtml = list.length > 0 ? (
      '<tr class="total-row">' +
        '<td></td>' +
        '<td>TOTAL (' + list.length + ')</td>' +
        (!isCluster ? '<td>-</td>' : '') +
        '<td class="num">' + fmtQ(tot.bills) + '</td>' +
        '<td class="num">' + fmtQ(tot.lyBills) + '</td>' +
        '<td class="num">' + growthHtmlR(tot.bills, tot.lyBills) + '</td>' +
        '<td class="num">' + fmtQ(tot.qty) + '</td>' +
        '<td class="num" style="color:#0284c7;">' + fmtI(tot.net) + '</td>' +
        '<td class="num" style="color:#0f766e;">' + fmtI(totCurM.abv) + '</td>' +
        '<td class="num">' + fmtI(totLyM.abv) + '</td>' +
        '<td class="num">' + growthHtmlR(totCurM.abv, totLyM.abv) + '</td>' +
        '<td class="num" style="color:#4338ca;">' + fmtI(totCurM.asp) + '</td>' +
        '<td class="num">' + fmtI(totLyM.asp) + '</td>' +
        '<td class="num">' + growthHtmlR(totCurM.asp, totLyM.asp) + '</td>' +
        '<td class="num" style="color:#b45309;">' + fmtDec(totCurM.upt, 2) + '</td>' +
        '<td class="num">' + fmtDec(totLyM.upt, 2) + '</td>' +
        '<td class="num">' + growthHtmlR(totCurM.upt, totLyM.upt) + '</td>' +
      '</tr>'
    ) : '';

    return '' +
      '<div class="krito-rep-head-v1631">' +
        '<div class="krito-rep-title-v1631">' +
          '<span>📈 KPI\'S REPORT (ABV • ASP • UPT vs LY)</span>' +
          '<span style="font-size:11px;background:#eef2ff;color:#4338ca;padding:2px 9px;border-radius:99px;">' + escV1631R(periodLabel) + '</span>' +
        '</div>' +
        '<div class="krito-rep-controls-v1631">' +
          '<button type="button" class="krito-rep-pill-v1631 is-green' + (REP_STATE.kpiView === 'CLUSTER' ? ' is-on' : '') + '" data-kpi-view-v1631="CLUSTER">👨‍💼 Cluster Wise</button>' +
          '<button type="button" class="krito-rep-pill-v1631 is-green' + (REP_STATE.kpiView === 'PARTY' ? ' is-on' : '') + '" data-kpi-view-v1631="PARTY">🏪 Party Wise</button>' +
          '<input type="text" class="krito-rep-search-v1631" id="kritoKpiSearchV1631" value="' + escV1631R(REP_STATE.kpiSearch) + '" placeholder="🔍 Search Cluster / Party...">' +
          '<button type="button" class="krito-rep-pill-v1631" data-close-rep-v1631="1" style="background:#fee2e2;border-color:#fca5a5;color:#b91c1c;">✖ Close</button>' +
        '</div>' +
      '</div>' +
      '<div class="krito-rep-period-bar-v1631">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">' +
          '<span style="font-size:11px;font-weight:800;color:#475569;">📅 KPI Period:</span>' +
          '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
            '<button type="button" class="krito-rep-pill-v1631' + (REP_STATE.kpiPeriodMode === 'ACTIVE' ? ' is-on' : '') + '" data-kpi-preset-v1631="ACTIVE" style="padding:3px 8px;font-size:10.5px;">Current Selected Period</button>' +
            '<button type="button" class="krito-rep-pill-v1631" data-kpi-preset-v1631="ALL" style="padding:3px 8px;font-size:10.5px;">All Months (' + availMonths.length + ')</button>' +
          '</div>' +
        '</div>' +
        '<div class="krito-rep-months-wrap-v1631">' + (monthChksHtml || '') + '</div>' +
        (!hasBillsExported ? '<div style="font-size:10.5px;color:#b45309;font-weight:700;">ℹ️ Note: Total Bills, ABV aur UPT dekhne ke liye software (index.html) mein Part 1 paste karke ek baar Push Live Data / Save kar dein.</div>' : '') +
      '</div>' +
      '<div class="krito-rep-kpis-v1631">' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">🧾 TOTAL BILLS</span><span class="kval">' + fmtQ(tot.bills) + '</span><span class="ksub">LY: ' + fmtQ(tot.lyBills) + ' &nbsp;|&nbsp; ' + growthHtmlR(tot.bills, tot.lyBills) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">💰 ABV (NET SALE / BILLS)</span><span class="kval" style="color:#34d399;">' + fmtI(totCurM.abv) + '</span><span class="ksub">LY: ' + fmtI(totLyM.abv) + ' &nbsp;|&nbsp; ' + growthHtmlR(totCurM.abv, totLyM.abv) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">🏷️ ASP (NET SALE / QTY)</span><span class="kval" style="color:#38bdf8;">' + fmtI(totCurM.asp) + '</span><span class="ksub">LY: ' + fmtI(totLyM.asp) + ' &nbsp;|&nbsp; ' + growthHtmlR(totCurM.asp, totLyM.asp) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">📦 UPT (QTY / BILLS)</span><span class="kval" style="color:#fbbf24;">' + fmtDec(totCurM.upt, 2) + '</span><span class="ksub">LY: ' + fmtDec(totLyM.upt, 2) + ' &nbsp;|&nbsp; ' + growthHtmlR(totCurM.upt, totLyM.upt) + '</span></div>' +
      '</div>' +
      '<div class="table-scroll" style="max-height:460px;overflow:auto;">' +
        '<table class="krito-rep-tbl-v1631"><thead><tr>' +
          '<th>#</th>' +
          '<th>' + (isCluster ? 'Cluster / Manager' : 'Party / Store Name') + '</th>' +
          (!isCluster ? '<th>Cluster</th>' : '') +
          '<th class="num">Total Bills</th>' +
          '<th class="num">LY Bills</th>' +
          '<th class="num">Bills Gr%</th>' +
          '<th class="num">Total Qty</th>' +
          '<th class="num">Net Sale</th>' +
          '<th class="num">ABV</th>' +
          '<th class="num">LY ABV</th>' +
          '<th class="num">ABV Gr%</th>' +
          '<th class="num">ASP</th>' +
          '<th class="num">LY ASP</th>' +
          '<th class="num">ASP Gr%</th>' +
          '<th class="num">UPT</th>' +
          '<th class="num">LY UPT</th>' +
          '<th class="num">UPT Gr%</th>' +
        '</tr></thead><tbody>' + rowsHtml + totalRowHtml + '</tbody></table>' +
      '</div>';
  }

  function renderKritoReportsPanelV1631() {
    var st = window._kritoMultiTypeStateV1631 || { activeReport: '' };
    var oldCard = document.getElementById('kritoReportsPanelV1631');
    var isTert = (typeof ACTIVE_DATA_TYPE === 'undefined' || ACTIVE_DATA_TYPE === 'TERTIARY');

    if (!isTert || !st.activeReport) {
      if (oldCard) oldCard.remove();
      return;
    }

    var anchor = findReportsMountAnchorV1631();
    if (!anchor || !anchor.parentElement) return;

    if (!oldCard) {
      oldCard = document.createElement('div');
      oldCard.id = 'kritoReportsPanelV1631';
      oldCard.className = 'krito-rep-card-v1631';
      anchor.insertAdjacentElement('afterend', oldCard);
    }

    var activeFocusId = document.activeElement ? document.activeElement.id : '';
    var selPos = (activeFocusId === 'kritoStSearchV1631' || activeFocusId === 'kritoKpiSearchV1631') ? (document.activeElement.selectionStart || 0) : -1;

    if (st.activeReport === 'SELL_THRU') {
      oldCard.innerHTML = buildSellThruHtmlV1631();
    } else if (st.activeReport === 'KPIS') {
      oldCard.innerHTML = buildKpisHtmlV1631();
    }

    if (selPos >= 0) {
      var inp = document.getElementById(activeFocusId);
      if (inp) { inp.focus(); try { inp.setSelectionRange(selPos, selPos); } catch (e) {} }
    }
  }
  window.renderKritoReportsPanelV1631 = renderKritoReportsPanelV1631;

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var closeBtn = t.closest('[data-close-rep-v1631]');
    if (closeBtn) {
      if (window._kritoMultiTypeStateV1631) window._kritoMultiTypeStateV1631.activeReport = '';
      if (typeof window.applyAllMultiTypeTablesV1631 === 'function') window.applyAllMultiTypeTablesV1631();
      else renderKritoReportsPanelV1631();
      return;
    }

    var stViewBtn = t.closest('[data-st-view-v1631]');
    if (stViewBtn) { REP_STATE.stView = stViewBtn.getAttribute('data-st-view-v1631'); renderKritoReportsPanelV1631(); return; }

    var stModeBtn = t.closest('[data-st-mode-v1631]');
    if (stModeBtn) { REP_STATE.stMode = stModeBtn.getAttribute('data-st-mode-v1631'); renderKritoReportsPanelV1631(); return; }

    var stPresetBtn = t.closest('[data-st-preset-v1631]');
    if (stPresetBtn) {
      var pr = stPresetBtn.getAttribute('data-st-preset-v1631');
      if (pr === 'ACTIVE') { REP_STATE.stPeriodMode = 'ACTIVE'; REP_STATE.stCustomMonths = []; }
      else if (pr === 'ALL') { REP_STATE.stPeriodMode = 'CUSTOM'; REP_STATE.stCustomMonths = getAvailableMonthsForBrandV1631(); }
      renderKritoReportsPanelV1631();
      return;
    }

    var kpiViewBtn = t.closest('[data-kpi-view-v1631]');
    if (kpiViewBtn) { REP_STATE.kpiView = kpiViewBtn.getAttribute('data-kpi-view-v1631'); renderKritoReportsPanelV1631(); return; }

    var kpiPresetBtn = t.closest('[data-kpi-preset-v1631]');
    if (kpiPresetBtn) {
      var kp = kpiPresetBtn.getAttribute('data-kpi-preset-v1631');
      if (kp === 'ACTIVE') { REP_STATE.kpiPeriodMode = 'ACTIVE'; REP_STATE.kpiCustomMonths = []; }
      else if (kp === 'ALL') { REP_STATE.kpiPeriodMode = 'CUSTOM'; REP_STATE.kpiCustomMonths = getAvailableMonthsForBrandV1631(); }
      renderKritoReportsPanelV1631();
      return;
    }
  });

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    var stM = el.getAttribute('data-st-month-v1631');
    if (stM) {
      var s = new Set(REP_STATE.stPeriodMode === 'CUSTOM' ? REP_STATE.stCustomMonths : []);
      if (el.checked) s.add(stM); else s.delete(stM);
      REP_STATE.stCustomMonths = Array.from(s);
      REP_STATE.stPeriodMode = REP_STATE.stCustomMonths.length > 0 ? 'CUSTOM' : 'ACTIVE';
      renderKritoReportsPanelV1631();
      return;
    }
    var kpiM = el.getAttribute('data-kpi-month-v1631');
    if (kpiM) {
      var s2 = new Set(REP_STATE.kpiPeriodMode === 'CUSTOM' ? REP_STATE.kpiCustomMonths : []);
      if (el.checked) s2.add(kpiM); else s2.delete(kpiM);
      REP_STATE.kpiCustomMonths = Array.from(s2);
      REP_STATE.kpiPeriodMode = REP_STATE.kpiCustomMonths.length > 0 ? 'CUSTOM' : 'ACTIVE';
      renderKritoReportsPanelV1631();
    }
  });

  document.addEventListener('input', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoStSearchV1631') { REP_STATE.stSearch = el.value || ''; renderKritoReportsPanelV1631(); }
    else if (el.id === 'kritoKpiSearchV1631') { REP_STATE.kpiSearch = el.value || ''; renderKritoReportsPanelV1631(); }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    renderKritoReportsPanelV1631();
  }

})();

/* ===== BLOCK S014_fixTopBannerPaceAndExpectedClosingV1632 ===== */
(function fixTopBannerPaceAndExpectedClosingV1632() {

  if (window._kritoPaceBarFixV1632Installed) return;
  window._kritoPaceBarFixV1632Installed = true;

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  function escV1632(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQtyV1632(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtInrV1632(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function getPeriodObjV1632(typeKey, periodKeyOpt) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var brand = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      var pKey = periodKeyOpt || (typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '');
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[brand] && ds[brand][pKey]) return ds[brand][pKey];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brand] && LIVE_PAYLOAD.brands[brand][pKey]) {
        return LIVE_PAYLOAD.brands[brand][pKey];
      }
      return null;
    } catch (e) { return null; }
  }

  function getPeriodTotalsV1632(pObj) {
    if (!pObj) return null;
    var gt = pObj.grandTotal || pObj.summary;
    if (gt) {
      return { qty: Number(gt.qty) || 0, net: Number(gt.net) || 0 };
    }
    if (Array.isArray(pObj.stores) && pObj.stores.length > 0) {
      var q = 0, n = 0;
      for (var i = 0; i < pObj.stores.length; i++) {
        q += Number(pObj.stores[i].qty) || 0;
        n += Number(pObj.stores[i].net) || 0;
      }
      return { qty: q, net: n };
    }
    return null;
  }

  function daysInMonthV1632(year, mon1to12) {
    return new Date(year, mon1to12, 0).getDate();
  }

  function findTopKpiBannerCardV1632() {
    var divs = document.querySelectorAll('div, section');
    var best = null;
    for (var i = 0; i < divs.length; i++) {
      var el = divs[i];
      if (el.id === 'kritoPaceClosingBarV1632' || el.id === 'kritoPaceClosingBarV1631') continue;
      if (el.querySelector('table')) continue;
      var txt = (el.textContent || '').toUpperCase();
      if (txt.indexOf('UPDATED STORES') !== -1 && (txt.indexOf('TOTAL QTY') !== -1 || txt.indexOf('NET VALUE') !== -1 || txt.indexOf('TOTAL MRP') !== -1 || txt.indexOf('FULL ') !== -1)) {
        if (!best || best.contains(el)) best = el;
      }
    }
    return best;
  }

  function computePaceAndExpectedClosingV1632() {
    var tKey = (typeof ACTIVE_DATA_TYPE !== 'undefined') ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var brand = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var pKey = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    var mData = getPeriodObjV1632(tKey, pKey);
    var curTot = getPeriodTotalsV1632(mData);
    if (!curTot) return null;

    var curQty = curTot.qty;
    var curVal = curTot.net;
    var lyKey = (typeof getLastYearPeriodKey === 'function') ? getLastYearPeriodKey(pKey) : '';
    var lyData = lyKey ? getPeriodObjV1632(tKey, lyKey) : null;
    var lyTot = getPeriodTotalsV1632(lyData);
    var lyFullQty = lyTot ? lyTot.qty : 0;
    var lyFullVal = lyTot ? lyTot.net : 0;

    var now = new Date();
    var isFullFy = String(pKey).indexOf('FULL_FY::') === 0;

    if (!isFullFy) {
      var mm = String(pKey).match(/^([A-Z]{3})-(\d{4})$/);
      var mNum = mm ? (MON_NUM[mm[1]] || (now.getMonth() + 1)) : (now.getMonth() + 1);
      var yr = mm ? parseInt(mm[2], 10) : now.getFullYear();
      var totalDays = daysInMonthV1632(yr, mNum);

      var isPastMonth = (yr < now.getFullYear()) || (yr === now.getFullYear() && mNum < (now.getMonth() + 1));
      var elapsedDays = totalDays;
      if (!isPastMonth) {
        var maxDataDay = 0;
        if (mData.daily && Array.isArray(mData.daily.r)) {
          var dr = mData.daily.r;
          for (var i = 0; i < dr.length; i++) {
            var isoMatch = String(dr[i][0] || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
            if (isoMatch && parseInt(isoMatch[1], 10) === yr && parseInt(isoMatch[2], 10) === mNum) {
              var dd = parseInt(isoMatch[3], 10);
              if (dd > maxDataDay) maxDataDay = dd;
            }
          }
        }
        elapsedDays = maxDataDay > 0 ? Math.min(maxDataDay, totalDays) : Math.max(1, Math.min(now.getDate(), totalDays));
      }

      var perDayQty = curQty / Math.max(1, elapsedDays);
      var perDayVal = curVal / Math.max(1, elapsedDays);
      var expAvgQty = perDayQty * totalDays;
      var expAvgVal = perDayVal * totalDays;

      var expLyQty = null, expLyVal = null, lyNote = 'No LY Data';
      if (lyData && (lyFullVal > 0 || lyFullQty > 0)) {
        if (elapsedDays >= totalDays) {
          expLyQty = curQty;
          expLyVal = curVal;
          var grC = lyFullVal > 0 ? (((curVal - lyFullVal) / lyFullVal) * 100).toFixed(1) : '0.0';
          lyNote = 'Month Closed | vs LY: ' + (Number(grC) >= 0 ? '+' : '') + grC + '%';
        } else {
          var lyTillQty = 0, lyTillVal = 0;
          if (lyData.daily && Array.isArray(lyData.daily.r)) {
            var lr = lyData.daily.r;
            for (var j = 0; j < lr.length; j++) {
              var lm = String(lr[j][0] || '').match(/^\d{4}-\d{2}-(\d{2})$/);
              if (lm && parseInt(lm[1], 10) <= elapsedDays) {
                lyTillQty += Number(lr[j][2]) || 0;
                lyTillVal += Number(lr[j][3]) || 0;
              }
            }
          }
          if (lyTillVal > 0 && lyTillQty > 0) {
            expLyVal = lyFullVal * (curVal / lyTillVal);
            expLyQty = lyFullQty * (curQty / lyTillQty);
            var trendGr = (((curVal - lyTillVal) / lyTillVal) * 100).toFixed(1);
            lyNote = 'LY Till Day ' + elapsedDays + ' Trend (' + (Number(trendGr) >= 0 ? '+' : '') + trendGr + '%)';
          } else {
            var remDays = totalDays - elapsedDays;
            expLyVal = curVal + (lyFullVal / totalDays) * remDays;
            expLyQty = curQty + (lyFullQty / totalDays) * remDays;
            lyNote = 'Cur + LY Daily Pace (' + remDays + 'd left)';
          }
        }
      }

      return {
        perDayQty: perDayQty,
        perDayVal: perDayVal,
        daySub: 'Avg of ' + elapsedDays + ' / ' + totalDays + ' Days',
        perMonthQty: curQty,
        perMonthVal: curVal,
        monthSub: pKey + (elapsedDays < totalDays ? ' Till Date' : ' Total'),
        expAvgQty: expAvgQty,
        expAvgVal: expAvgVal,
        avgSub: elapsedDays < totalDays ? ('At Current Daily Avg × ' + totalDays + 'd') : ('Closed Month (' + totalDays + 'd)'),
        expLyQty: expLyQty,
        expLyVal: expLyVal,
        lyNote: lyNote
      };
    }

    // FULL FINANCIAL YEAR (FULL_FY::YYYY-YY)
    var fyStr = String(pKey).replace('FULL_FY::', '');
    var fyStartYr = parseInt(fyStr.split('-')[0], 10) || now.getFullYear();
    var fyMonths = [
      'APR-' + fyStartYr, 'MAY-' + fyStartYr, 'JUN-' + fyStartYr, 'JUL-' + fyStartYr,
      'AUG-' + fyStartYr, 'SEP-' + fyStartYr, 'OCT-' + fyStartYr, 'NOV-' + fyStartYr, 'DEC-' + fyStartYr,
      'JAN-' + (fyStartYr + 1), 'FEB-' + (fyStartYr + 1), 'MAR-' + (fyStartYr + 1)
    ];

    var brandBucket = (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tKey] && LIVE_PAYLOAD.datasets[tKey][brand])
      ? LIVE_PAYLOAD.datasets[tKey][brand]
      : ((tKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brand]) ? LIVE_PAYLOAD.brands[brand] : {});

    var activeMonths = [];
    var totalElapsedDays = 0;

    for (var mi = 0; mi < fyMonths.length; mi++) {
      var mk = fyMonths[mi];
      var md = brandBucket[mk];
      var mTot = getPeriodTotalsV1632(md);
      if (!mTot || (mTot.qty === 0 && mTot.net === 0)) continue;
      activeMonths.push(mk);
      var mParts = mk.match(/^([A-Z]{3})-(\d{4})$/);
      var mN = MON_NUM[mParts[1]], mY = parseInt(mParts[2], 10);
      var dInM = daysInMonthV1632(mY, mN);
      var isPastM = (mY < now.getFullYear()) || (mY === now.getFullYear() && mN < (now.getMonth() + 1));
      if (isPastM) {
        totalElapsedDays += dInM;
      } else {
        var maxD = 0;
        if (md.daily && Array.isArray(md.daily.r)) {
          for (var di = 0; di < md.daily.r.length; di++) {
            var im = String(md.daily.r[di][0] || '').match(/^\d{4}-\d{2}-(\d{2})$/);
            if (im) maxD = Math.max(maxD, parseInt(im[1], 10));
          }
        }
        totalElapsedDays += (maxD > 0 ? Math.min(maxD, dInM) : Math.max(1, Math.min(now.getDate(), dInM)));
      }
    }

    var mCnt = Math.max(1, activeMonths.length);
    var dCnt = Math.max(1, totalElapsedDays);
    var perDayQ = curQty / dCnt, perDayV = curVal / dCnt;
    var perMonQ = curQty / mCnt, perMonV = curVal / mCnt;
    var expAvgQ = perMonQ * 12, expAvgV = perMonV * 12;

    var expLyQ = null, expLyV = null, lyFyNote = 'No LY Data';
    if (lyData && (lyFullVal > 0 || lyFullQty > 0)) {
      var lySameMonthsQty = 0, lySameMonthsVal = 0;
      for (var am = 0; am < activeMonths.length; am++) {
        var amParts = activeMonths[am].match(/^([A-Z]{3})-(\d{4})$/);
        if (!amParts) continue;
        var lyMk = amParts[1] + '-' + (parseInt(amParts[2], 10) - 1);
        var lTot = getPeriodTotalsV1632(brandBucket[lyMk]);
        if (lTot) {
          lySameMonthsQty += lTot.qty;
          lySameMonthsVal += lTot.net;
        }
      }
      if (lySameMonthsVal > 0 && lySameMonthsQty > 0) {
        expLyV = lyFullVal * (curVal / lySameMonthsVal);
        expLyQ = lyFullQty * (curQty / lySameMonthsQty);
        var fyGr = (((curVal - lySameMonthsVal) / lySameMonthsVal) * 100).toFixed(1);
        lyFyNote = 'LY Same ' + mCnt + 'M Trend (' + (Number(fyGr) >= 0 ? '+' : '') + fyGr + '%)';
      } else {
        expLyV = curVal + (lyFullVal / 12) * Math.max(0, 12 - mCnt);
        expLyQ = curQty + (lyFullQty / 12) * Math.max(0, 12 - mCnt);
        lyFyNote = 'Cur + LY Monthly Pace';
      }
    }

    return {
      perDayQty: perDayQ,
      perDayVal: perDayV,
      daySub: 'Avg across ' + dCnt + ' Days',
      perMonthQty: perMonQ,
      perMonthVal: perMonV,
      monthSub: 'Avg of ' + mCnt + ' Active Month(s)',
      expAvgQty: expAvgQ,
      expAvgVal: expAvgV,
      avgSub: 'At Current Monthly Avg × 12M',
      expLyQty: expLyQ,
      expLyVal: expLyV,
      lyNote: lyFyNote
    };
  }

  function renderTopBannerPaceBarV1632() {
    var oldBar = document.getElementById('kritoPaceClosingBarV1632');
    var card = findTopKpiBannerCardV1632();
    if (!card) return;

    var info = computePaceAndExpectedClosingV1632();
    if (!info) {
      if (oldBar) oldBar.remove();
      return;
    }

    if (!oldBar || !card.contains(oldBar)) {
      if (oldBar) oldBar.remove();
      oldBar = document.createElement('div');
      oldBar.id = 'kritoPaceClosingBarV1632';
      oldBar.className = 'krito-pace-bar-v1631';
      card.appendChild(oldBar);
    }

    var lyHtmlVal = (info.expLyVal !== null)
      ? ('<span class="pv-qty">' + fmtQtyV1632(info.expLyQty) + ' Qty</span><span class="pv-amt">' + fmtInrV1632(info.expLyVal) + '</span>')
      : '<span style="color:#94a3b8;font-size:12px;">No LY Data</span>';

    oldBar.innerHTML =
      '<div class="krito-pace-card-v1631">' +
        '<div class="krito-pace-lbl-v1631"><span>📅 Per Day Sale</span></div>' +
        '<div class="krito-pace-val-v1631"><span class="pv-qty">' + fmtQtyV1632(info.perDayQty) + ' Qty</span><span class="pv-amt">' + fmtInrV1632(info.perDayVal) + '</span></div>' +
        '<div class="krito-pace-sub-v1631">' + escV1632(info.daySub) + '</div>' +
      '</div>' +
      '<div class="krito-pace-card-v1631">' +
        '<div class="krito-pace-lbl-v1631"><span>🗓️ Per Month Sale</span></div>' +
        '<div class="krito-pace-val-v1631"><span class="pv-qty">' + fmtQtyV1632(info.perMonthQty) + ' Qty</span><span class="pv-amt">' + fmtInrV1632(info.perMonthVal) + '</span></div>' +
        '<div class="krito-pace-sub-v1631">' + escV1632(info.monthSub) + '</div>' +
      '</div>' +
      '<div class="krito-pace-card-v1631">' +
        '<div class="krito-pace-lbl-v1631"><span>🎯 Expected Closing</span><span class="krito-pace-tag-v1631 krito-pace-tag-avg">Avg Trend</span></div>' +
        '<div class="krito-pace-val-v1631"><span class="pv-qty">' + fmtQtyV1632(info.expAvgQty) + ' Qty</span><span class="pv-amt">' + fmtInrV1632(info.expAvgVal) + '</span></div>' +
        '<div class="krito-pace-sub-v1631">' + escV1632(info.avgSub) + '</div>' +
      '</div>' +
      '<div class="krito-pace-card-v1631">' +
        '<div class="krito-pace-lbl-v1631"><span>📈 Expected Closing</span><span class="krito-pace-tag-v1631 krito-pace-tag-ly">LY Trend</span></div>' +
        '<div class="krito-pace-val-v1631">' + lyHtmlVal + '</div>' +
        '<div class="krito-pace-sub-v1631">' + escV1632(info.lyNote) + '</div>' +
      '</div>';
  }

  if (typeof window.applyAllMultiTypeTablesV1631 === 'function' && !window.applyAllMultiTypeTablesV1631._v1632) {
    var _origApplyV1632 = window.applyAllMultiTypeTablesV1631;
    window.applyAllMultiTypeTablesV1631 = function() {
      var res = _origApplyV1632.apply(this, arguments);
      renderTopBannerPaceBarV1632();
      return res;
    };
    window.applyAllMultiTypeTablesV1631._v1632 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1632) {
    var _origRenderAppV1632 = window.renderApp;
    window.renderApp = function() {
      var res = _origRenderAppV1632.apply(this, arguments);
      renderTopBannerPaceBarV1632();
      return res;
    };
    window.renderApp._v1632 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    renderTopBannerPaceBarV1632();
  }

})();

/* ===== BLOCK S015_fixMultiTypeHeadersUnitAndDateStyleV1633 ===== */
(function fixMultiTypeHeadersUnitAndDateStyleV1633() {

  if (window._kritoMultiTypeRichCellsV1633Installed) return;
  window._kritoMultiTypeRichCellsV1633Installed = true;

  var css = [
    '.krito-sub-attr-btn-v1633{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:8px;border:1px solid #a78bfa;background:#ffffff;color:#6d28d9;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;line-height:1.2;}',
    '.krito-sub-attr-btn-v1633:hover{background:#f5f3ff;border-color:#7c3aed;box-shadow:0 2px 6px rgba(124,58,237,0.16);}',
    '.krito-sub-attr-ico-v1633{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:4px;background:#7c3aed;color:#ffffff;font-size:12px;font-weight:900;line-height:1;}',
    '.krito-sub-attr-cnt-v1633{font-size:10px;font-weight:700;color:#7c3aed;opacity:0.85;}',

    '.krito-sub-unit-btn-v1633{display:inline-flex;align-items:center;justify-content:center;gap:3px;padding:2px 9px;border-radius:99px;border:none;background:#2563eb;color:#ffffff;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;line-height:1.35;}',
    '.krito-sub-unit-btn-v1633:hover{background:#1d4ed8;}',
    '.krito-sub-unit-btn-v1633.is-open{background:#0f172a;color:#ffffff;}',

    'tr.krito-sub-unit-drawer-v1633 > td{background:#f8fafc !important;padding:10px 14px !important;white-space:normal !important;border-bottom:2px solid #93c5fd !important;}',
    '.krito-sub-unit-box-v1633{background:#ffffff;border:1.5px solid #bfdbfe;border-radius:10px;overflow:hidden;box-shadow:0 3px 10px rgba(37,99,235,0.08);}',
    '.krito-sub-unit-head-v1633{background:#eff6ff;color:#1e40af;padding:7px 12px;font-size:11.5px;font-weight:800;display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #bfdbfe;}',
    '.krito-sub-unit-tbl-v1633{width:100%;border-collapse:collapse;font-size:11.5px;}',
    '.krito-sub-unit-tbl-v1633 th{background:#f8fafc;color:#334155;font-weight:800;padding:6px 10px;border-bottom:1px solid #cbd5e1;text-align:left;white-space:nowrap;}',
    '.krito-sub-unit-tbl-v1633 td{padding:5px 10px;border-bottom:1px solid #f1f5f9;white-space:nowrap;}',
    '.krito-sub-unit-tbl-v1633 tr.total-row td{background:#f1f5f9;font-weight:800;border-top:1.5px solid #cbd5e1;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoMultiTypeRichCellsCssV1633';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var modalRoot = document.getElementById('kritoSubAttrModalRootV1633');
  if (!modalRoot) {
    modalRoot = document.createElement('div');
    modalRoot.id = 'kritoSubAttrModalRootV1633';
    document.body.appendChild(modalRoot);
  }

  var ATTR_MODAL_STATE = { open: false, typeKey: '', scope: '', entity: '', headerName: '', search: '' };

  function escV1633(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ33(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI33(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function getPeriodObjV1633(typeKey) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var brand = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      var pKey = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[brand] && ds[brand][pKey]) return ds[brand][pKey];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brand] && LIVE_PAYLOAD.brands[brand][pKey]) {
        return LIVE_PAYLOAD.brands[brand][pKey];
      }
      return null;
    } catch (e) { return null; }
  }

  function extractTypeKeyFromSubRowV1633(subTr) {
    if (!subTr) return '';
    var pill = subTr.querySelector('.krito-type-pill-v1631');
    if (!pill) return '';
    var clsList = String(pill.className || '').split(/\s+/);
    for (var i = 0; i < clsList.length; i++) {
      if (clsList[i].indexOf('krito-tp-') === 0) {
        return clsList[i].slice('krito-tp-'.length);
      }
    }
    return '';
  }

  function getParentPrimaryRowV1633(subTr) {
    var cur = subTr ? subTr.previousElementSibling : null;
    while (cur) {
      if (cur.tagName === 'TR' && !cur.classList.contains('krito-type-subrow-v1631') && !cur.classList.contains('expand-drawer-row') && !cur.classList.contains('krito-sub-unit-drawer-v1633')) {
        return cur;
      }
      cur = cur.previousElementSibling;
    }
    return null;
  }

  function cleanHeaderTitleFromThV1633(th) {
    if (!th) return '';
    var raw = th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '';
    return raw.replace(/📌|❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
  }

  function resolveAttrObjV1633(pData, headerTitle) {
    if (!pData || !pData.attributes || !headerTitle) return null;
    if (pData.attributes[headerTitle]) return { key: headerTitle, obj: pData.attributes[headerTitle] };
    var targetUp = headerTitle.trim().toUpperCase();
    var keys = Object.keys(pData.attributes);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].trim().toUpperCase() === targetUp) {
        return { key: keys[i], obj: pData.attributes[keys[i]] };
      }
    }
    return null;
  }

  function getActiveSubValFilterSetV1633(headerName) {
    try {
      if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS && SELECTED_ATTR_SUBVALS[headerName] instanceof Set) {
        var tertData = getPeriodObjV1633('TERTIARY');
        var tertAttr = tertData && tertData.attributes && tertData.attributes[headerName];
        var totalPossible = (tertAttr && Array.isArray(tertAttr.values)) ? tertAttr.values.length : 0;
        var selSet = SELECTED_ATTR_SUBVALS[headerName];
        if (totalPossible > 0 && selSet.size > 0 && selSet.size < totalPossible) {
          return selSet;
        }
      }
    } catch (e) {}
    return null;
  }

  function getCaseInsensitiveMapEntryV1633(objMap, keyName) {
    if (!objMap || !keyName) return null;
    if (objMap[keyName]) return objMap[keyName];
    var up = String(keyName).trim().toUpperCase();
    var ks = Object.keys(objMap);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return objMap[ks[i]];
    }
    return null;
  }

  function summarizeAttrMapV1633(valQtyMap, filterSet) {
    if (!valQtyMap || typeof valQtyMap !== 'object') return { qty: 0, count: 0, entries: [] };
    var qtySum = 0;
    var entries = [];
    var ks = Object.keys(valQtyMap);
    for (var i = 0; i < ks.length; i++) {
      var v = ks[i];
      if (filterSet && !filterSet.has(v)) continue;
      var q = Number(valQtyMap[v]) || 0;
      if (q === 0) continue;
      qtySum += q;
      entries.push({ val: v, qty: q });
    }
    entries.sort(function(a, b) { return b.qty - a.qty; });
    return { qty: qtySum, count: entries.length, entries: entries };
  }

  function getPinnedAttrColsV1633(theadRow) {
    var out = [];
    if (!theadRow) return out;
    var ths = theadRow.children;
    for (var i = 0; i < ths.length; i++) {
      var th = ths[i];
      var txt = th.textContent || '';
      var clean = cleanHeaderTitleFromThV1633(th);
      if (txt.indexOf('📌') !== -1 || clean.indexOf('Master_') === 0) {
        out.push({ idx: i, headerName: clean });
      }
    }
    return out;
  }

  function findStoreObjV1633(pData, partyName) {
    if (!pData || !Array.isArray(pData.stores) || !partyName) return null;
    var up = String(partyName).trim().toUpperCase();
    for (var i = 0; i < pData.stores.length; i++) {
      var st = pData.stores[i];
      if (st && String(st.party || '').trim().toUpperCase() === up) return st;
    }
    return null;
  }

  function makePurpleAttrBtnHtmlV1633(typeKey, scope, entityName, headerName, summary) {
    if (!summary || summary.count === 0) {
      return '<span style="color:#94a3b8;">-</span>';
    }
    return '<button type="button" class="krito-sub-attr-btn-v1633"' +
      ' data-open-sub-attr-v1633="1"' +
      ' data-type="' + escV1633(typeKey) + '"' +
      ' data-scope="' + escV1633(scope) + '"' +
      ' data-entity="' + escV1633(entityName) + '"' +
      ' data-hdr="' + escV1633(headerName) + '"' +
      ' title="Click to view ' + escV1633(headerName) + ' breakdown (' + escV1633(typeKey) + ')">' +
        '<span class="krito-sub-attr-ico-v1633">+</span>' +
        '<span>' + fmtQ33(summary.qty) + ' Qty</span>' +
        '<span class="krito-sub-attr-cnt-v1633">(' + summary.count + ')</span>' +
      '</button>';
  }

  // 1. FIX MANAGER-WISE SUMMARY SUB-ROWS (PINNED HEADERS + TOTAL ROW)
  function enhanceManagerSubRowsV1633() {
    var btnBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (!btnBar) return;
    var card = btnBar.parentElement;
    while (card && card.parentElement && !card.querySelector('table')) card = card.parentElement;
    if (!card) return;
    var table = card.querySelector('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var pinnedCols = getPinnedAttrColsV1633(theadRow);
    if (pinnedCols.length === 0) return;

    var subRows = tbody.querySelectorAll('tr.krito-type-subrow-v1631');
    for (var i = 0; i < subRows.length; i++) {
      var subTr = subRows[i];
      var typeKey = extractTypeKeyFromSubRowV1633(subTr);
      if (!typeKey || typeKey === 'TERTIARY') continue;

      var pData = getPeriodObjV1633(typeKey);
      var isTotal = subTr.classList.contains('is-total-sub');
      var parentTr = getParentPrimaryRowV1633(subTr);
      var mgrName = (!isTotal && parentTr && parentTr.children[0]) ? String(parentTr.children[0].textContent || '').trim() : '';

      for (var p = 0; p < pinnedCols.length; p++) {
        var pc = pinnedCols[p];
        var td = subTr.children[pc.idx];
        if (!td) continue;

        var attrHit = resolveAttrObjV1633(pData, pc.headerName);
        if (!attrHit || !attrHit.obj) {
          td.innerHTML = '<span style="color:#94a3b8;">-</span>';
          continue;
        }

        var filterSet = getActiveSubValFilterSetV1633(attrHit.key);
        if (isTotal) {
          var totSum = summarizeAttrMapV1633(attrHit.obj.totals, filterSet);
          td.style.textAlign = 'center';
          td.innerHTML = totSum.count > 0 ? ('<b>' + fmtQ33(totSum.qty) + ' Qty</b>') : '<span style="color:#94a3b8;">-</span>';
        } else {
          var mgrMap = getCaseInsensitiveMapEntryV1633(attrHit.obj.byManager, mgrName);
          var mgrSum = summarizeAttrMapV1633(mgrMap, filterSet);
          td.style.textAlign = 'center';
          td.innerHTML = makePurpleAttrBtnHtmlV1633(typeKey, 'MANAGER', mgrName, attrHit.key, mgrSum);
        }
      }
    }
  }

  // 2. FIX INDIVIDUAL STORE DATA SUB-ROWS (UNIT/LOCATION + LAST REPORT DATE + MANAGER + HEADERS)
  function enhanceStoreSubRowsV1633() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;

    var oldDrawers = tbody.querySelectorAll('tr.krito-sub-unit-drawer-v1633');
    for (var d = 0; d < oldDrawers.length; d++) oldDrawers[d].remove();

    var ths = Array.from(theadRow.children);
    var partyIdx = -1, unitIdx = -1, dateIdx = -1, mgrIdx = -1;
    for (var c = 0; c < ths.length; c++) {
      var clean = cleanHeaderTitleFromThV1633(ths[c]).toUpperCase();
      if (clean.indexOf('PARTY / STORE NAME') !== -1) partyIdx = c;
      else if (clean.indexOf('UNIT / LOCATION') !== -1) unitIdx = c;
      else if (clean.indexOf('LAST REPORT DATE') !== -1) dateIdx = c;
      else if (clean === 'MANAGER') mgrIdx = c;
    }
    if (partyIdx < 0) return;

    var pinnedCols = getPinnedAttrColsV1633(theadRow);
    var subRows = tbody.querySelectorAll('tr.krito-type-subrow-v1631');

    for (var i = 0; i < subRows.length; i++) {
      var subTr = subRows[i];
      var typeKey = extractTypeKeyFromSubRowV1633(subTr);
      if (!typeKey || typeKey === 'TERTIARY') continue;

      var pData = getPeriodObjV1633(typeKey);
      var isTotal = subTr.classList.contains('is-total-sub');
      var parentTr = getParentPrimaryRowV1633(subTr);

      var partyName = '';
      if (!isTotal && parentTr && parentTr.children[partyIdx]) {
        var bEl = parentTr.children[partyIdx].querySelector('b');
        partyName = bEl ? String(bEl.textContent || '').trim() : String(parentTr.children[partyIdx].textContent || '').trim();
      }
      var storeObj = !isTotal ? findStoreObjV1633(pData, partyName) : null;

      // (a) Unit / Location -> Clickable Blue [+ N] pill matching Tertiary
      if (!isTotal && unitIdx >= 0 && subTr.children[unitIdx]) {
        var uTd = subTr.children[unitIdx];
        uTd.style.textAlign = 'center';
        if (storeObj) {
          var unitCnt = (Array.isArray(storeObj.subStores) && storeObj.subStores.length > 0) ? storeObj.subStores.length : 1;
          uTd.innerHTML =
            '<button type="button" class="krito-sub-unit-btn-v1633"' +
            ' data-toggle-sub-unit-v1633="1"' +
            ' data-type="' + escV1633(typeKey) + '"' +
            ' data-party="' + escV1633(partyName) + '"' +
            ' title="Click to view Unit / Location breakdown (' + escV1633(typeKey) + ')">' +
              '+ ' + unitCnt +
            '</button>';
        } else {
          uTd.innerHTML = '<span style="color:#94a3b8;">-</span>';
        }
      }

      // (b) Last Report Date -> Exact Same Amber Pill (.party-upd-badge-v1617)
      if (!isTotal && dateIdx >= 0 && subTr.children[dateIdx]) {
        var dTd = subTr.children[dateIdx];
        if (storeObj && storeObj.lastUpd) {
          dTd.innerHTML = '<span class="party-upd-badge-v1617" style="margin-left:0;" title="Party Last File Updated Date &amp; Time">🕒 ' + escV1633(storeObj.lastUpd) + '</span>';
        } else {
          dTd.innerHTML = '<span style="color:#94a3b8;">-</span>';
        }
      }

      // (c) Manager -> Show actual Manager Name instead of "↳"
      if (!isTotal && mgrIdx >= 0 && subTr.children[mgrIdx]) {
        var mTd = subTr.children[mgrIdx];
        if (storeObj && storeObj.manager) {
          mTd.textContent = storeObj.manager;
        } else {
          mTd.innerHTML = '<span style="color:#94a3b8;">-</span>';
        }
      }

      // (d) Pinned Header(s) -> Clickable Purple [+ Qty (N)] Button + Total Row
      for (var p = 0; p < pinnedCols.length; p++) {
        var pc = pinnedCols[p];
        var aTd = subTr.children[pc.idx];
        if (!aTd) continue;

        var attrHit = resolveAttrObjV1633(pData, pc.headerName);
        if (!attrHit || !attrHit.obj) {
          aTd.innerHTML = '<span style="color:#94a3b8;">-</span>';
          continue;
        }

        var filterSet = getActiveSubValFilterSetV1633(attrHit.key);
        if (isTotal) {
          var totSum = summarizeAttrMapV1633(attrHit.obj.totals, filterSet);
          aTd.style.textAlign = 'center';
          aTd.innerHTML = totSum.count > 0 ? ('<b>' + fmtQ33(totSum.qty) + ' Qty</b>') : '<span style="color:#94a3b8;">-</span>';
        } else {
          var stMap = getCaseInsensitiveMapEntryV1633(attrHit.obj.byStore, partyName);
          var stSum = summarizeAttrMapV1633(stMap, filterSet);
          aTd.style.textAlign = 'center';
          aTd.innerHTML = makePurpleAttrBtnHtmlV1633(typeKey, 'STORE', partyName, attrHit.key, stSum);
        }
      }
    }
  }

  // 3. INLINE EXPAND DRAWER FOR CLICKING [+ N] UNIT/LOCATION BUTTON
  function toggleSubUnitDrawerV1633(btn) {
    var subTr = btn.closest('tr');
    if (!subTr) return;
    var nextTr = subTr.nextElementSibling;

    if (nextTr && nextTr.classList.contains('krito-sub-unit-drawer-v1633')) {
      nextTr.remove();
      btn.classList.remove('is-open');
      btn.textContent = btn.textContent.replace(/^−/, '+');
      return;
    }

    var typeKey = btn.getAttribute('data-type') || '';
    var partyName = btn.getAttribute('data-party') || '';
    var pData = getPeriodObjV1633(typeKey);
    var storeObj = findStoreObjV1633(pData, partyName);
    if (!storeObj) return;

    var table = subTr.closest('table');
    var theadRow = table ? table.querySelector('thead tr') : null;
    var pinnedCols = getPinnedAttrColsV1633(theadRow);
    var visibleColCount = 1;
    if (theadRow) {
      visibleColCount = Array.from(theadRow.children).filter(function(th) {
        return !th.classList.contains('krito-col-hidden-v1626');
      }).length || theadRow.children.length;
    }

    var units = (Array.isArray(storeObj.subStores) && storeObj.subStores.length > 0)
      ? storeObj.subStores
      : [{
          store: storeObj.party,
          manager: storeObj.manager || '-',
          qty: storeObj.qty || 0,
          net: storeObj.net || 0,
          mrp: storeObj.mrp || 0,
          disc: storeObj.disc || 0,
          discPct: storeObj.discPct || 0,
          attrs: null
        }];

    var sumQ = 0, sumN = 0, sumM = 0, sumD = 0;
    var uRowsHtml = units.map(function(u, idx) {
      sumQ += Number(u.qty) || 0;
      sumN += Number(u.net) || 0;
      sumM += Number(u.mrp) || 0;
      sumD += Number(u.disc) || 0;
      var dp = (u.mrp > 0) ? (((Number(u.disc) || 0) / u.mrp) * 100).toFixed(2) : Number(u.discPct || 0).toFixed(2);

      var pinnedTds = pinnedCols.map(function(pc) {
        var uAttrMap = u.attrs ? getCaseInsensitiveMapEntryV1633(u.attrs, pc.headerName) : null;
        if (!uAttrMap) return '<td style="color:#94a3b8;">-</td>';
        var s = summarizeAttrMapV1633(uAttrMap, getActiveSubValFilterSetV1633(pc.headerName));
        if (s.count === 0) return '<td style="color:#94a3b8;">-</td>';
        var topTxt = s.entries.slice(0, 3).map(function(e) { return escV1633(e.val) + ': ' + fmtQ33(e.qty); }).join(' | ');
        if (s.entries.length > 3) topTxt += ' +' + (s.entries.length - 3) + ' more';
        return '<td style="font-size:10.5px;color:#5b21b6;font-weight:700;">' + fmtQ33(s.qty) + ' Qty <span style="color:#64748b;font-weight:600;">(' + topTxt + ')</span></td>';
      }).join('');

      return '<tr>' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + escV1633(u.store || partyName) + '</b></td>' +
        '<td>' + escV1633(u.manager || storeObj.manager || '-') + '</td>' +
        pinnedTds +
        '<td class="num"><b>' + fmtQ33(u.qty) + '</b></td>' +
        '<td class="num" style="color:#0284c7;"><b>' + fmtI33(u.net) + '</b></td>' +
        '<td class="num">' + fmtI33(u.mrp) + '</td>' +
        '<td class="num" style="color:#dc2626;font-weight:700;">' + dp + '%</td>' +
      '</tr>';
    }).join('');

    var totDp = sumM > 0 ? ((sumD / sumM) * 100).toFixed(2) : '0.00';
    var pinnedThs = pinnedCols.map(function(pc) { return '<th>📌 ' + escV1633(pc.headerName) + '</th>'; }).join('');
    var pinnedTotTds = pinnedCols.map(function() { return '<td>-</td>'; }).join('');

    var drawerTr = document.createElement('tr');
    drawerTr.className = 'expand-drawer-row krito-sub-unit-drawer-v1633';
    drawerTr.innerHTML =
      '<td colspan="' + visibleColCount + '">' +
        '<div class="krito-sub-unit-box-v1633">' +
          '<div class="krito-sub-unit-head-v1633">' +
            '<span>📍 Unit / Location Breakdown — ' + escV1633(partyName) + ' (' + escV1633(typeKey.replace('_', ' ')) + ' • ' + units.length + ' Unit' + (units.length === 1 ? '' : 's') + ')</span>' +
            (storeObj.lastUpd ? '<span class="party-upd-badge-v1617" style="margin:0;">🕒 ' + escV1633(storeObj.lastUpd) + '</span>' : '') +
          '</div>' +
          '<div style="overflow-x:auto;">' +
            '<table class="krito-sub-unit-tbl-v1633">' +
              '<thead><tr><th>#</th><th>Unit / Location</th><th>Manager</th>' + pinnedThs + '<th class="num">Qty</th><th class="num">Value</th><th class="num">MRP</th><th class="num">Dis %</th></tr></thead>' +
              '<tbody>' + uRowsHtml +
                '<tr class="total-row"><td></td><td>TOTAL (' + units.length + ')</td><td>-</td>' + pinnedTotTds + '<td class="num">' + fmtQ33(sumQ) + '</td><td class="num" style="color:#0369a1;">' + fmtI33(sumN) + '</td><td class="num">' + fmtI33(sumM) + '</td><td class="num" style="color:#dc2626;">' + totDp + '%</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</td>';

    subTr.insertAdjacentElement('afterend', drawerTr);
    btn.classList.add('is-open');
    btn.textContent = btn.textContent.replace(/^\+/, '−');
  }

  // 4. FULL-SCREEN BREAKDOWN MODAL FOR CLICKING PURPLE HEADER PILL
  window.closeSubAttrModalV1633 = function() {
    ATTR_MODAL_STATE.open = false;
    modalRoot.innerHTML = '';
  };

  window._onSubAttrModalSearchV1633 = function(val) {
    ATTR_MODAL_STATE.search = val || '';
    renderSubAttrModalV1633();
  };

  function renderSubAttrModalV1633() {
    if (!ATTR_MODAL_STATE.open) { modalRoot.innerHTML = ''; return; }
    var st = ATTR_MODAL_STATE;
    var pData = getPeriodObjV1633(st.typeKey);
    var attrHit = resolveAttrObjV1633(pData, st.headerName);
    if (!attrHit || !attrHit.obj) { window.closeSubAttrModalV1633(); return; }

    var srcMap = (st.scope === 'MANAGER')
      ? getCaseInsensitiveMapEntryV1633(attrHit.obj.byManager, st.entity)
      : getCaseInsensitiveMapEntryV1633(attrHit.obj.byStore, st.entity);
    var summary = summarizeAttrMapV1633(srcMap, getActiveSubValFilterSetV1633(attrHit.key));
    var q = (st.search || '').trim().toLowerCase();
    var filtered = q ? summary.entries.filter(function(e) { return e.val.toLowerCase().indexOf(q) !== -1; }) : summary.entries;

    var sumQty = 0;
    filtered.forEach(function(e) { sumQty += e.qty; });

    var rowsHtml = filtered.map(function(e, idx) {
      var share = sumQty > 0 ? ((e.qty / sumQty) * 100).toFixed(1) : '0.0';
      return '<tr>' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + escV1633(e.val) + '</b></td>' +
        '<td class="num"><b>' + fmtQ33(e.qty) + '</b></td>' +
        '<td class="num" style="color:#6d28d9;font-weight:700;">' + share + '%</td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="4" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">Koi matching value nahi mila.</td></tr>';

    var totalRowHtml = filtered.length > 0
      ? '<tr class="total-row"><td></td><td>TOTAL (' + filtered.length + ' Values)</td><td class="num">' + fmtQ33(sumQty) + '</td><td class="num">100.0%</td></tr>'
      : '';

    var typeNice = st.typeKey.replace('_', ' ');
    var periodNice = (typeof getPeriodDisplayLabel === 'function' && typeof ACTIVE_MONTH !== 'undefined') ? getPeriodDisplayLabel(ACTIVE_MONTH) : '';

    modalRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeSubAttrModalV1633();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:17px;font-weight:800;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span>📌 ' + escV1633(attrHit.key) + ' — ' + escV1633(st.entity) + '</span>' +
                '<span style="background:#059669;color:#fff;padding:2px 9px;border-radius:99px;font-size:11px;">' + escV1633(typeNice) + '</span>' +
              '</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;">Brand: <b style="color:#fff;">' + escV1633(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : '') + '</b> | Period: <b style="color:#6ee7b7;">' + escV1633(periodNice) + '</b> | Total Qty: <b style="color:#38bdf8;">' + fmtQ33(sumQty) + '</b></div>' +
            '</div>' +
            '<div style="display:flex;gap:10px;align-items:center;">' +
              '<input type="text" id="kritoSubAttrSearchV1633" value="' + escV1633(st.search) + '" oninput="window._onSubAttrModalSearchV1633(this.value)" placeholder="🔍 Search ' + escV1633(attrHit.key) + '..." style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:230px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeSubAttrModalV1633()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table><thead><tr><th>#</th><th>' + escV1633(attrHit.key) + '</th><th class="num">Qty (' + escV1633(typeNice) + ')</th><th class="num">Share %</th></tr></thead><tbody>' + rowsHtml + totalRowHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (st.search) {
      var inp = document.getElementById('kritoSubAttrSearchV1633');
      if (inp) { inp.focus(); var len = inp.value.length; try { inp.setSelectionRange(len, len); } catch (e) {} }
    }
  }

  function enhanceAllMultiTypeSubRowsV1633() {
    enhanceManagerSubRowsV1633();
    enhanceStoreSubRowsV1633();
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var unitBtn = t.closest('[data-toggle-sub-unit-v1633]');
    if (unitBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      toggleSubUnitDrawerV1633(unitBtn);
      return;
    }

    var attrBtn = t.closest('[data-open-sub-attr-v1633]');
    if (attrBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      ATTR_MODAL_STATE = {
        open: true,
        typeKey: attrBtn.getAttribute('data-type') || '',
        scope: attrBtn.getAttribute('data-scope') || 'STORE',
        entity: attrBtn.getAttribute('data-entity') || '',
        headerName: attrBtn.getAttribute('data-hdr') || '',
        search: ''
      };
      renderSubAttrModalV1633();
      return;
    }
  });

  // Capture-phase listener (fires even when v16.31/v16.26 calls ev.stopPropagation())
  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('[data-mtype-key-v1631]') || t.closest('#kritoHideColWrapV1626')) {
      setTimeout(enhanceAllMultiTypeSubRowsV1633, 0);
      setTimeout(enhanceAllMultiTypeSubRowsV1633, 60);
    }
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && ATTR_MODAL_STATE.open) {
      window.closeSubAttrModalV1633();
    }
  });

  if (typeof window.applyAllMultiTypeTablesV1631 === 'function' && !window.applyAllMultiTypeTablesV1631._v1633) {
    var _origApplyV1633 = window.applyAllMultiTypeTablesV1631;
    window.applyAllMultiTypeTablesV1631 = function() {
      var res = _origApplyV1633.apply(this, arguments);
      enhanceAllMultiTypeSubRowsV1633();
      return res;
    };
    window.applyAllMultiTypeTablesV1631._v1633 = true;
  }

  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v1633) {
    var _origUpdateV1633 = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      var res = _origUpdateV1633.apply(this, arguments);
      enhanceStoreSubRowsV1633();
      return res;
    };
    window.updateStoreTableBodyOnly._v1633 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1633) {
    var _origRenderV1633 = window.renderApp;
    window.renderApp = function() {
      var res = _origRenderV1633.apply(this, arguments);
      enhanceAllMultiTypeSubRowsV1633();
      return res;
    };
    window.renderApp._v1633 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    enhanceAllMultiTypeSubRowsV1633();
  }

})();

/* ===== BLOCK S016_unifyMultiTypePopupsAndMultiUnitViewV1634 ===== */
(function unifyMultiTypePopupsAndMultiUnitViewV1634() {

  if (window._kritoUnifiedPopupsV1634Installed) return;
  window._kritoUnifiedPopupsV1634Installed = true;

  var css = [
    /* 1. Inline Pill-Grid Drawer (Exact Match to Tertiary Manager/Store Drawer) */
    'tr.krito-inline-attr-drawer-v1634 > td{background:#faf5ff !important;padding:10px 14px !important;white-space:normal !important;border-top:none !important;border-bottom:1.5px solid #c4b5fd !important;}',
    '.krito-iad-card-v1634{background:#ffffff;border:1.5px solid #c4b5fd;border-radius:11px;padding:10px 12px;box-shadow:0 2px 8px rgba(124,58,237,0.08);}',
    '.krito-iad-head-v1634{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:9px;}',
    '.krito-iad-meta-v1634{display:flex;align-items:center;flex-wrap:wrap;gap:8px;font-size:12px;font-weight:800;color:#1e293b;}',
    '.krito-iad-hdr-pill-v1634{background:#f3e8ff;color:#6d28d9;border:1px solid #d8b4fe;padding:2px 9px;border-radius:99px;font-size:11px;font-weight:800;}',
    '.krito-iad-tot-pill-v1634{background:#dcfce7;color:#166534;border:1px solid #86efac;padding:2px 9px;border-radius:99px;font-size:11px;font-weight:800;}',
    '.krito-iad-hide-btn-v1634{background:#ffffff;color:#475569;border:1px solid #cbd5e1;border-radius:7px;padding:3px 10px;font-size:11px;font-weight:800;cursor:pointer;}',
    '.krito-iad-hide-btn-v1634:hover{background:#f1f5f9;color:#0f172a;}',
    '.krito-iad-grid-v1634{display:flex;flex-wrap:wrap;gap:7px;align-items:center;}',
    '.krito-iad-pill-v1634{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;font-size:11.5px;font-weight:800;color:#1e293b;white-space:nowrap;}',
    '.krito-iad-pill-qty-v1634{background:#4c1d95;color:#ffffff;padding:1px 7px;border-radius:6px;font-size:11px;font-weight:800;}',
    '.krito-iad-pill-pct-v1634{font-size:10.5px;font-weight:700;color:#64748b;}',
    '.krito-sub-attr-btn-v1633.is-open-v1634{background:#6d28d9 !important;color:#ffffff !important;border-color:#5b21b6 !important;}',
    '.krito-sub-attr-btn-v1633.is-open-v1634 .krito-sub-attr-ico-v1633{background:#ffffff !important;color:#6d28d9 !important;}',
    '.krito-sub-attr-btn-v1633.is-open-v1634 .krito-sub-attr-cnt-v1633{color:#e9d5ff !important;}',

    /* 2. Multi-Unit (>1) Button in Individual Store Data Toolbar */
    '.krito-multiunit-btn-v1634{display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:5px 11px;border-radius:8px;border:1.5px solid #2563eb;background:#eff6ff;color:#1d4ed8;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;vertical-align:middle;}',
    '.krito-multiunit-btn-v1634:hover{background:#dbeafe;border-color:#1d4ed8;}',
    '.krito-multiunit-cnt-v1634{background:#2563eb;color:#ffffff;padding:0px 6px;border-radius:99px;font-size:10px;font-weight:900;}',

    /* 3. Full-Screen Unit / Multi-Unit Popup (Exact Match to Tertiary Active Stores Modal) */
    '#kritoUnitFsModalRootV1634 .fs-modal-backdrop{z-index:100015 !important;}',
    '.krito-ufm-typebar-v1634{display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:7px 14px;background:#f8fafc;border-bottom:1.5px solid #e2e8f0;}',
    '.krito-ufm-kpis-v1634{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-bottom:10px;}',
    '.krito-ufm-kpi-v1634{background:#0f172a;color:#ffffff;padding:12px 15px;border-radius:11px;}',
    '.krito-ufm-kpi-lbl-v1634{font-size:10px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.3px;}',
    '.krito-ufm-kpi-val-v1634{font-size:20px;font-weight:900;margin-top:3px;color:#ffffff;}',
    '.krito-ufm-sel-v1634{padding:6px 10px;border-radius:8px;border:1px solid #6366f1;font-size:12px;font-weight:700;background:#ffffff;color:#0f172a;max-width:230px;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoUnifiedPopupsCssV1634';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var modalRoot = document.getElementById('kritoUnitFsModalRootV1634');
  if (!modalRoot) {
    modalRoot = document.createElement('div');
    modalRoot.id = 'kritoUnitFsModalRootV1634';
    document.body.appendChild(modalRoot);
  }

  var TYPE_LIST = [
    { key: 'TERTIARY',     label: 'Tertiary',     valTitle: 'Tertiary Net Value' },
    { key: 'STOCK',        label: 'Stock',        valTitle: 'Stock Value' },
    { key: 'SELL_OUT',     label: 'Sell Out',     valTitle: 'Sell Out Value' },
    { key: 'BRAND_ORDER',  label: 'Brand Order',  valTitle: 'Order Value' },
    { key: 'PAYMENT_COLL', label: 'Payment Coll', valTitle: 'Collection Value' },
    { key: 'TARGET_SHEET', label: 'Target Sheet', valTitle: 'Target Value' }
  ];
  var TYPE_META_MAP = {};
  TYPE_LIST.forEach(function(t) { TYPE_META_MAP[t.key] = t; });

  var UNIT_MODAL = {
    open: false,
    mode: 'SINGLE_PARTY', // 'SINGLE_PARTY' | 'MULTI_UNIT'
    partyName: '',
    partyFilter: 'ALL',
    selectedTypes: ['TERTIARY'],
    search: '',
    openAttrKey: ''
  };

  function esc34(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ34(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI34(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function growthHtml34(cur, ly) {
    if (typeof calcGrowthBadgeHtml === 'function') return calcGrowthBadgeHtml(cur, ly);
    if (!ly) return cur > 0 ? '<span style="background:#e0f2fe;color:#0284c7;padding:2px 7px;border-radius:6px;font-size:10px;font-weight:800;">★ NEW</span>' : '0.0%';
    var p = (((cur - ly) / Math.abs(ly)) * 100).toFixed(1);
    var col = Number(p) >= 0 ? '#16a34a' : '#dc2626';
    return '<span style="color:' + col + ';font-weight:800;">' + (Number(p) >= 0 ? '+' : '') + p + '%</span>';
  }

  function makeTypePill34(typeKey) {
    var meta = TYPE_META_MAP[typeKey] || { label: typeKey };
    return '<span class="krito-type-pill-v1631 krito-tp-' + esc34(typeKey) + '">' + esc34(meta.label.toUpperCase()) + '</span>';
  }

  function getPeriodData34(typeKey, periodKeyOpt) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var brand = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      var pKey = periodKeyOpt || (typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '');
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[brand] && ds[brand][pKey]) return ds[brand][pKey];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brand] && LIVE_PAYLOAD.brands[brand][pKey]) {
        return LIVE_PAYLOAD.brands[brand][pKey];
      }
      return null;
    } catch (e) { return null; }
  }

  function getCompareLy34() {
    try {
      var compareOn = !!(typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights && ACTIVE_LINK.rights.allowCompareLY && typeof COMPARE_LY_ENABLED !== 'undefined' && COMPARE_LY_ENABLED);
      var lyKey = (typeof getLastYearPeriodKey === 'function' && typeof ACTIVE_MONTH !== 'undefined') ? getLastYearPeriodKey(ACTIVE_MONTH) : '';
      return { compareOn: compareOn, lyKey: lyKey };
    } catch (e) { return { compareOn: false, lyKey: '' }; }
  }

  function getActivePinnedHeaders34() {
    var out = [];
    var tb = document.getElementById('liveStoreTbody');
    var tbl = tb ? tb.closest('table') : null;
    var tr = tbl ? tbl.querySelector('thead tr') : null;
    if (tr) {
      for (var i = 0; i < tr.children.length; i++) {
        var th = tr.children[i];
        var txt = th.textContent || '';
        var raw = (th.getAttribute('data-orig-title-v1624') || txt).replace(/📌|❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
        if (txt.indexOf('📌') !== -1 || raw.indexOf('Master_') === 0) {
          out.push(raw);
        }
      }
    }
    return out;
  }

  function getCaseInsensitiveEntry34(objMap, keyName) {
    if (!objMap || !keyName) return null;
    if (objMap[keyName]) return objMap[keyName];
    var up = String(keyName).trim().toUpperCase();
    var ks = Object.keys(objMap);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return objMap[ks[i]];
    }
    return null;
  }

  function getActiveSubValFilter34(headerName) {
    try {
      if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS && SELECTED_ATTR_SUBVALS[headerName] instanceof Set) {
        var tertData = getPeriodData34('TERTIARY');
        var tertAttr = tertData && tertData.attributes && tertData.attributes[headerName];
        var totalPossible = (tertAttr && Array.isArray(tertAttr.values)) ? tertAttr.values.length : 0;
        var selSet = SELECTED_ATTR_SUBVALS[headerName];
        if (totalPossible > 0 && selSet.size > 0 && selSet.size < totalPossible) return selSet;
      }
    } catch (e) {}
    return null;
  }

  function summarizeValMap34(valMap, filterSet) {
    if (!valMap || typeof valMap !== 'object') return { qty: 0, count: 0, entries: [] };
    var sum = 0, entries = [];
    var ks = Object.keys(valMap);
    for (var i = 0; i < ks.length; i++) {
      var v = ks[i];
      if (filterSet && !filterSet.has(v)) continue;
      var q = Number(valMap[v]) || 0;
      if (q === 0) continue;
      sum += q;
      entries.push({ val: v, qty: q });
    }
    entries.sort(function(a, b) { return b.qty - a.qty; });
    return { qty: sum, count: entries.length, entries: entries };
  }

  function buildInlinePillGridCardHtml34(opts) {
    var entries = opts.entries || [];
    var totalQty = opts.totalQty || 0;
    var pillsHtml = entries.map(function(e) {
      var pct = totalQty !== 0 ? ((e.qty / totalQty) * 100).toFixed(1) : '0.0';
      return '<div class="krito-iad-pill-v1634">' +
        '<span>' + esc34(e.val) + '</span>' +
        '<span class="krito-iad-pill-qty-v1634">' + fmtQ34(e.qty) + '</span>' +
        '<span class="krito-iad-pill-pct-v1634">(' + pct + '%)</span>' +
      '</div>';
    }).join('') || '<span style="font-size:11.5px;color:#64748b;font-weight:700;">No header breakdown data.</span>';

    return '<div class="krito-iad-card-v1634">' +
      '<div class="krito-iad-head-v1634">' +
        '<div class="krito-iad-meta-v1634">' +
          '<span>' + esc34(opts.entityLabel) + '</span>' +
          (opts.subInfo ? '<span style="color:#64748b;font-weight:700;">| ' + esc34(opts.subInfo) + '</span>' : '') +
          '<span class="krito-iad-hdr-pill-v1634">📌 ' + esc34(opts.headerName) + '</span>' +
          '<span class="krito-iad-tot-pill-v1634">Total Qty: ' + fmtQ34(totalQty) + '</span>' +
          makeTypePill34(opts.typeKey) +
        '</div>' +
        '<button type="button" class="krito-iad-hide-btn-v1634" data-close-iad-v1634="' + esc34(opts.closeId || '1') + '">− Hide</button>' +
      '</div>' +
      '<div class="krito-iad-grid-v1634">' + pillsHtml + '</div>' +
    '</div>';
  }

  // 1. FIX MANAGER-WISE SUMMARY NATIVE DRAWER BUG (REMOVES STRAY TERTIARY CELL & BOGUS 0-ROW)
  function fixManagerNativeDrawerRowsV1634() {
    var btnBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (!btnBar) return;
    var card = btnBar.parentElement;
    while (card && card.parentElement && !card.querySelector('table')) card = card.parentElement;
    if (!card) return;
    var table = card.querySelector('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var colCount = theadRow.children.length;
    var rows = Array.from(tbody.children);

    for (var i = 0; i < rows.length; i++) {
      var tr = rows[i];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('krito-inline-attr-drawer-v1634')) continue;

      var firstTd = tr.children[0];
      var cs = firstTd ? parseInt(firstTd.getAttribute('colspan') || '1', 10) : 1;
      var txt = tr.textContent || '';
      var isNativeDrawer = (cs > 1) || (txt.indexOf('− Hide') !== -1 && txt.indexOf('Total Qty:') !== -1);

      if (isNativeDrawer) {
        var strayTds = tr.querySelectorAll('td.krito-td-type-v1631');
        for (var st = 0; st < strayTds.length; st++) strayTds[st].remove();

        if (firstTd) firstTd.setAttribute('colspan', String(colCount));

        var nxt = tr.nextElementSibling;
        while (nxt && nxt.classList.contains('krito-type-subrow-v1631')) {
          var toDel = nxt;
          nxt = nxt.nextElementSibling;
          toDel.remove();
        }
      }
    }
  }

  // 2. INLINE PILL-GRID DRAWER FOR PURPLE HEADER BUTTON ON SUB-ROWS (EXACT PIC 1 FORMAT)
  function toggleInlineAttrDrawerForSubRowV1634(btn) {
    var subTr = btn.closest('tr');
    if (!subTr) return;

    var hdrName = btn.getAttribute('data-hdr') || '';
    var typeKey = btn.getAttribute('data-type') || '';
    var scope   = btn.getAttribute('data-scope') || 'STORE';
    var entity  = btn.getAttribute('data-entity') || '';
    var drawerKey = typeKey + '|' + scope + '|' + entity + '|' + hdrName;

    var nextTr = subTr.nextElementSibling;
    var wasSameOpen = (nextTr && nextTr.classList.contains('krito-inline-attr-drawer-v1634') && nextTr.getAttribute('data-iad-key') === drawerKey);

    if (nextTr && nextTr.classList.contains('krito-inline-attr-drawer-v1634')) {
      nextTr.remove();
    }
    var rowBtns = subTr.querySelectorAll('.krito-sub-attr-btn-v1633.is-open-v1634');
    for (var rb = 0; rb < rowBtns.length; rb++) {
      rowBtns[rb].classList.remove('is-open-v1634');
      var ico = rowBtns[rb].querySelector('.krito-sub-attr-ico-v1633');
      if (ico) ico.textContent = '+';
    }

    if (wasSameOpen) return;

    var pData = getPeriodData34(typeKey);
    if (!pData || !pData.attributes) return;
    var attrObj = getCaseInsensitiveEntry34(pData.attributes, hdrName);
    if (!attrObj) return;

    var srcMap = (scope === 'MANAGER')
      ? getCaseInsensitiveEntry34(attrObj.byManager, entity)
      : getCaseInsensitiveEntry34(attrObj.byStore, entity);
    var sumObj = summarizeValMap34(srcMap, getActiveSubValFilter34(hdrName));

    var table = subTr.closest('table');
    var theadRow = table ? table.querySelector('thead tr') : null;
    var visibleCols = 1;
    if (theadRow) {
      visibleCols = Array.from(theadRow.children).filter(function(th) {
        return !th.classList.contains('krito-col-hidden-v1626');
      }).length || theadRow.children.length;
    }

    var subInfo = '';
    if (scope === 'MANAGER' && Array.isArray(pData.managers)) {
      var mObj = pData.managers.find(function(m) { return m && String(m.manager || '').trim().toUpperCase() === entity.trim().toUpperCase(); });
      if (mObj) subInfo = 'Stores: ' + (mObj.stores || 0);
    }

    var drawerTr = document.createElement('tr');
    drawerTr.className = 'krito-inline-attr-drawer-v1634';
    drawerTr.setAttribute('data-iad-key', drawerKey);
    drawerTr.innerHTML = '<td colspan="' + visibleCols + '">' +
      buildInlinePillGridCardHtml34({
        entityLabel: (scope === 'MANAGER' ? '👤 Manager: ' : '🏪 Party: ') + entity,
        subInfo: subInfo,
        headerName: hdrName,
        totalQty: sumObj.qty,
        typeKey: typeKey,
        entries: sumObj.entries,
        closeId: 'ROW_DRAWER'
      }) +
    '</td>';

    subTr.insertAdjacentElement('afterend', drawerTr);
    btn.classList.add('is-open-v1634');
    var curIco = btn.querySelector('.krito-sub-attr-ico-v1633');
    if (curIco) curIco.textContent = '−';
  }

  // 3. FULL-SCREEN POPUP (EXACT PIC 2 FORMAT + CLUSTER-STYLE MULTI-TYPE ROWS)
  function getMultiUnitPartiesList34(typesArr) {
    var checkTypes = Array.from(new Set(['TERTIARY', 'STOCK'].concat(typesArr || [])));
    var partyMap = {};
    for (var t = 0; t < checkTypes.length; t++) {
      var pData = getPeriodData34(checkTypes[t]);
      if (!pData || !Array.isArray(pData.stores)) continue;
      for (var i = 0; i < pData.stores.length; i++) {
        var st = pData.stores[i];
        if (!st || !st.party) continue;
        var uCnt = Array.isArray(st.subStores) ? st.subStores.length : 1;
        if (uCnt > 1) {
          var up = String(st.party).trim().toUpperCase();
          if (!partyMap[up]) {
            partyMap[up] = { party: st.party, manager: st.manager || 'Unassigned', maxUnits: uCnt };
          } else if (uCnt > partyMap[up].maxUnits) {
            partyMap[up].maxUnits = uCnt;
          }
        }
      }
    }
    return Object.values(partyMap).sort(function(a, b) { return b.maxUnits - a.maxUnits || a.party.localeCompare(b.party); });
  }

  function findStoreUnitsMap34(typeKey, partyName, periodKeyOpt) {
    var pData = getPeriodData34(typeKey, periodKeyOpt);
    var out = { storeObj: null, byUnit: {} };
    if (!pData || !Array.isArray(pData.stores)) return out;
    var up = String(partyName || '').trim().toUpperCase();
    var st = null;
    for (var i = 0; i < pData.stores.length; i++) {
      if (pData.stores[i] && String(pData.stores[i].party || '').trim().toUpperCase() === up) {
        st = pData.stores[i];
        break;
      }
    }
    if (!st) return out;
    out.storeObj = st;
    var subs = (Array.isArray(st.subStores) && st.subStores.length > 0)
      ? st.subStores
      : [{
          store: st.party, manager: st.manager || '-',
          qty: st.qty || 0, net: st.net || 0, mrp: st.mrp || 0,
          disc: st.disc || 0, discPct: st.discPct || 0, attrs: null
        }];
    for (var j = 0; j < subs.length; j++) {
      var u = subs[j];
      var uUp = String(u.store || st.party).trim().toUpperCase();
      out.byUnit[uUp] = u;
    }
    return out;
  }

  window.closeUnitFsModalV1634 = function() {
    UNIT_MODAL.open = false;
    UNIT_MODAL.openAttrKey = '';
    modalRoot.innerHTML = '';
  };

  function openSinglePartyUnitFsModalV1634(partyName, initialTypeKey) {
    UNIT_MODAL.open = true;
    UNIT_MODAL.mode = 'SINGLE_PARTY';
    UNIT_MODAL.partyName = partyName;
    UNIT_MODAL.partyFilter = 'ALL';
    UNIT_MODAL.selectedTypes = [initialTypeKey || 'STOCK'];
    UNIT_MODAL.search = '';
    UNIT_MODAL.openAttrKey = '';
    renderUnitFsModalV1634();
  }

  function openMultiUnitClusterFsModalV1634() {
    var curTypes = (window._kritoMultiTypeStateV1631 && Array.isArray(window._kritoMultiTypeStateV1631.selectedTypes) && window._kritoMultiTypeStateV1631.selectedTypes.length > 0)
      ? window._kritoMultiTypeStateV1631.selectedTypes.slice()
      : ['TERTIARY'];
    UNIT_MODAL.open = true;
    UNIT_MODAL.mode = 'MULTI_UNIT';
    UNIT_MODAL.partyName = '';
    UNIT_MODAL.partyFilter = 'ALL';
    UNIT_MODAL.selectedTypes = curTypes;
    UNIT_MODAL.search = '';
    UNIT_MODAL.openAttrKey = '';
    renderUnitFsModalV1634();
  }

  function renderUnitFsModalV1634() {
    if (!UNIT_MODAL.open) { modalRoot.innerHTML = ''; return; }

    var activeFocusId = document.activeElement ? document.activeElement.id : '';
    var selPos = (activeFocusId === 'kritoUfmSearchV1634') ? (document.activeElement.selectionStart || 0) : -1;

    var selSet = new Set(UNIT_MODAL.selectedTypes || ['TERTIARY']);
    var selTypes = TYPE_LIST.filter(function(t) { return selSet.has(t.key); }).map(function(t) { return t.key; });
    if (selTypes.length === 0) selTypes = ['TERTIARY'];

    var primaryType = selTypes[0];
    var primaryMeta = TYPE_META_MAP[primaryType] || { label: primaryType, valTitle: 'Net Value' };
    var isMultiUnitMode = (UNIT_MODAL.mode === 'MULTI_UNIT');
    var pinnedHeaders = getActivePinnedHeaders34();
    var lyInfo = getCompareLy34();
    var rights = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights) ? ACTIVE_LINK.rights : {};
    var showMrp = (rights.showMrpAndDisc !== false);
    var lyLabel = lyInfo.lyKey ? (' (' + lyInfo.lyKey.replace('FULL_FY::', 'FY ') + ')') : '';
    var periodNice = (typeof getPeriodDisplayLabel === 'function' && typeof ACTIVE_MONTH !== 'undefined') ? getPeriodDisplayLabel(ACTIVE_MONTH) : '';

    var multiPartiesList = isMultiUnitMode ? getMultiUnitPartiesList34(selTypes) : [];
    var targetParties = [];
    if (isMultiUnitMode) {
      if (UNIT_MODAL.partyFilter && UNIT_MODAL.partyFilter !== 'ALL') {
        var fp = multiPartiesList.find(function(x) { return x.party === UNIT_MODAL.partyFilter; });
        if (fp) targetParties = [fp.party];
      } else {
        targetParties = multiPartiesList.map(function(x) { return x.party; });
      }
    } else {
      targetParties = [UNIT_MODAL.partyName];
    }

    var unitGroups = [];
    var primaryMgrName = '';

    for (var pi = 0; pi < targetParties.length; pi++) {
      var pName = targetParties[pi];
      var typeMaps = {};
      var lyTypeMaps = {};
      var unionUnits = {};

      for (var ti = 0; ti < selTypes.length; ti++) {
        var tk = selTypes[ti];
        typeMaps[tk] = findStoreUnitsMap34(tk, pName);
        if (typeMaps[tk].storeObj && !primaryMgrName) primaryMgrName = typeMaps[tk].storeObj.manager || '';
        if (lyInfo.compareOn && lyInfo.lyKey) lyTypeMaps[tk] = findStoreUnitsMap34(tk, pName, lyInfo.lyKey);

        Object.keys(typeMaps[tk].byUnit).forEach(function(uUp) {
          var uObj = typeMaps[tk].byUnit[uUp];
          if (!unionUnits[uUp]) {
            unionUnits[uUp] = {
              unitName: uObj.store || pName,
              manager: uObj.manager || (typeMaps[tk].storeObj ? typeMaps[tk].storeObj.manager : '') || '-'
            };
          }
        });
      }

      Object.keys(unionUnits).forEach(function(uUp) {
        var metaU = unionUnits[uUp];
        var perType = {};
        var sortVal = 0, sortQty = 0;
        for (var tj = 0; tj < selTypes.length; tj++) {
          var tk2 = selTypes[tj];
          var curU = (typeMaps[tk2] && typeMaps[tk2].byUnit[uUp]) ? typeMaps[tk2].byUnit[uUp] : null;
          var lyU = (lyTypeMaps[tk2] && lyTypeMaps[tk2].byUnit[uUp]) ? lyTypeMaps[tk2].byUnit[uUp] : null;
          perType[tk2] = { cur: curU, ly: lyU };
          if (tj === 0 && curU) { sortVal = Number(curU.net) || Number(curU.mrp) || 0; sortQty = Number(curU.qty) || 0; }
        }
        unitGroups.push({
          party: pName, unitKey: uUp, unitName: metaU.unitName, manager: metaU.manager,
          perType: perType, sortVal: sortVal, sortQty: sortQty
        });
      });
    }

    var q = (UNIT_MODAL.search || '').trim().toLowerCase();
    if (q) {
      unitGroups = unitGroups.filter(function(g) {
        return g.unitName.toLowerCase().indexOf(q) !== -1 ||
               g.party.toLowerCase().indexOf(q) !== -1 ||
               g.manager.toLowerCase().indexOf(q) !== -1;
      });
    }

    unitGroups.sort(function(a, b) {
      return (b.sortVal - a.sortVal) || (b.sortQty - a.sortQty) || a.unitName.localeCompare(b.unitName);
    });

    var totalsByType = {};
    selTypes.forEach(function(tk) {
      totalsByType[tk] = { qty: 0, net: 0, mrp: 0, disc: 0, lyQty: 0, lyNet: 0, attrTotals: {} };
    });
    unitGroups.forEach(function(g) {
      selTypes.forEach(function(tk) {
        var pt = g.perType[tk];
        if (pt && pt.cur) {
          totalsByType[tk].qty += Number(pt.cur.qty) || 0;
          totalsByType[tk].net += Number(pt.cur.net) || 0;
          totalsByType[tk].mrp += Number(pt.cur.mrp) || 0;
          totalsByType[tk].disc += Number(pt.cur.disc) || 0;
          pinnedHeaders.forEach(function(hName) {
            var uAttr = pt.cur.attrs ? getCaseInsensitiveEntry34(pt.cur.attrs, hName) : null;
            if (uAttr) {
              var s = summarizeValMap34(uAttr, getActiveSubValFilter34(hName));
              totalsByType[tk].attrTotals[hName] = (totalsByType[tk].attrTotals[hName] || 0) + s.qty;
            }
          });
        }
        if (pt && pt.ly) {
          totalsByType[tk].lyQty += Number(pt.ly.qty) || 0;
          totalsByType[tk].lyNet += Number(pt.ly.net) || 0;
        }
      });
    });

    var primTot = totalsByType[primaryType] || { qty: 0, net: 0, mrp: 0, disc: 0 };
    var primDiscPct = primTot.mrp > 0 ? ((primTot.disc / primTot.mrp) * 100).toFixed(2) : '0.00';

    var showTypeCol = (isMultiUnitMode || selTypes.length > 1);
    var totalTableCols = 2 + (isMultiUnitMode ? 1 : 0) + (showTypeCol ? 1 : 0) + 1 + pinnedHeaders.length + 2 + (lyInfo.compareOn ? 4 : 0) + (showMrp ? 2 : 0);

    var bodyRowsHtml = '';
    for (var gi = 0; gi < unitGroups.length; gi++) {
      var grp = unitGroups[gi];
      for (var ti2 = 0; ti2 < selTypes.length; ti2++) {
        var tk3 = selTypes[ti2];
        var isFirst = (ti2 === 0);
        var isLast = (ti2 === selTypes.length - 1);
        var pt3 = grp.perType[tk3] || { cur: null, ly: null };
        var cU = pt3.cur;
        var lU = pt3.ly;

        var uQty = cU ? (Number(cU.qty) || 0) : 0;
        var uNet = cU ? (Number(cU.net) || 0) : 0;
        var uMrp = cU ? (Number(cU.mrp) || 0) : 0;
        var uDisc = cU ? (Number(cU.disc) || 0) : 0;
        var uDp = uMrp > 0 ? ((uDisc / uMrp) * 100).toFixed(2) : (cU && cU.discPct !== undefined ? Number(cU.discPct).toFixed(2) : '0.00');
        var lQty = lU ? (Number(lU.qty) || 0) : 0;
        var lNet = lU ? (Number(lU.net) || 0) : 0;

        var openDrawerData = null;
        var pinnedTdsHtml = pinnedHeaders.map(function(hName) {
          var uAttrMap = (cU && cU.attrs) ? getCaseInsensitiveEntry34(cU.attrs, hName) : null;
          var sumU = summarizeValMap34(uAttrMap, getActiveSubValFilter34(hName));
          if (sumU.count === 0) return '<td style="text-align:center;color:#94a3b8;">-</td>';

          var mKey = gi + '|' + tk3 + '|' + hName;
          var isOpen = (UNIT_MODAL.openAttrKey === mKey);
          if (isOpen) {
            openDrawerData = { headerName: hName, typeKey: tk3, totalQty: sumU.qty, entries: sumU.entries };
          }
          return '<td style="text-align:center;">' +
            '<button type="button" class="krito-sub-attr-btn-v1633' + (isOpen ? ' is-open-v1634' : '') + '" data-ufm-attr-key-v1634="' + esc34(mKey) + '">' +
              '<span class="krito-sub-attr-ico-v1633">' + (isOpen ? '−' : '+') + '</span>' +
              '<span>' + fmtQ34(sumU.qty) + ' Qty</span>' +
              '<span class="krito-sub-attr-cnt-v1633">(' + sumU.count + ')</span>' +
            '</button>' +
          '</td>';
        }).join('');

        var rowCls = (!isFirst ? 'krito-type-subrow-v1631 ' : '') + (selTypes.length > 1 && isLast && !openDrawerData ? 'krito-type-group-last-v1631' : '');
        bodyRowsHtml += '<tr class="' + rowCls + '">' +
          '<td>' + (isFirst ? (gi + 1) : '<span style="color:#cbd5e1;">-</span>') + '</td>' +
          (isMultiUnitMode ? '<td>' + (isFirst ? '<span style="font-size:11px;font-weight:700;color:#475569;">' + esc34(grp.party) + '</span>' : '<span class="krito-sub-entity-muted-v1631">↳</span>') + '</td>' : '') +
          '<td>' + (isFirst ? '<b>' + esc34(grp.unitName) + '</b>' : '<span class="krito-sub-entity-muted-v1631">↳</span>') + '</td>' +
          (showTypeCol ? '<td class="krito-td-type-v1631">' + makeTypePill34(tk3) + '</td>' : '') +
          '<td>' + esc34(cU && cU.manager ? cU.manager : grp.manager) + '</td>' +
          pinnedTdsHtml +
          '<td class="num"><b>' + fmtQ34(uQty) + '</b></td>' +
          '<td class="num" style="color:#0284c7;"><b>' + fmtI34(uNet) + '</b></td>' +
          (lyInfo.compareOn ? '<td class="ly-td">' + fmtQ34(lQty) + '</td><td class="num">' + growthHtml34(uQty, lQty) + '</td><td class="ly-td">' + fmtI34(lNet) + '</td><td class="num">' + growthHtml34(uNet, lNet) + '</td>' : '') +
          (showMrp ? '<td class="num">' + fmtI34(uMrp) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + uDp + '%</td>' : '') +
        '</tr>';

        if (openDrawerData) {
          bodyRowsHtml += '<tr class="krito-inline-attr-drawer-v1634">' +
            '<td colspan="' + totalTableCols + '">' +
              buildInlinePillGridCardHtml34({
                entityLabel: '📍 Unit: ' + grp.unitName,
                subInfo: grp.party,
                headerName: openDrawerData.headerName,
                totalQty: openDrawerData.totalQty,
                typeKey: openDrawerData.typeKey,
                entries: openDrawerData.entries,
                closeId: 'MODAL_DRAWER'
              }) +
            '</td>' +
          '</tr>';
        }
      }
    }

    if (!bodyRowsHtml) {
      bodyRowsHtml = '<tr><td colspan="' + totalTableCols + '" style="text-align:center;padding:28px;color:#64748b;font-weight:700;">Koi matching Unit / Location record nahi mila.</td></tr>';
    }

    var totalRowsHtml = '';
    if (unitGroups.length > 0) {
      selTypes.forEach(function(tk4) {
        var tTot = totalsByType[tk4];
        var tDp = tTot.mrp > 0 ? ((tTot.disc / tTot.mrp) * 100).toFixed(2) : '0.00';
        var pTotTds = pinnedHeaders.map(function(hName) {
          var aq = tTot.attrTotals[hName] || 0;
          return '<td style="text-align:center;"><b>' + (aq > 0 ? (fmtQ34(aq) + ' Qty') : '-') + '</b></td>';
        }).join('');
        totalRowsHtml += '<tr class="total-row">' +
          '<td></td>' +
          (isMultiUnitMode ? '<td>-</td>' : '') +
          '<td>TOTAL (' + unitGroups.length + ' Locations)</td>' +
          (showTypeCol ? '<td class="krito-td-type-v1631">' + makeTypePill34(tk4) + '</td>' : '') +
          '<td>-</td>' +
          pTotTds +
          '<td class="num">' + fmtQ34(tTot.qty) + '</td>' +
          '<td class="num" style="color:#0369a1;">' + fmtI34(tTot.net) + '</td>' +
          (lyInfo.compareOn ? '<td class="num">' + fmtQ34(tTot.lyQty) + '</td><td class="num">' + growthHtml34(tTot.qty, tTot.lyQty) + '</td><td class="num">' + fmtI34(tTot.lyNet) + '</td><td class="num">' + growthHtml34(tTot.net, tTot.lyNet) + '</td>' : '') +
          (showMrp ? '<td class="num">' + fmtI34(tTot.mrp) + '</td><td class="num" style="color:#dc2626;">' + tDp + '%</td>' : '') +
        '</tr>';
      });
    }

    var typeBarHtml = TYPE_LIST.map(function(t) {
      var on = selSet.has(t.key);
      return '<button type="button" class="krito-mtype-btn-v1631' + (on ? ' is-on' : '') + '" data-ufm-type-v1634="' + t.key + '">' +
        (on ? '☑️ ' : '⬜ ') + esc34(t.label) +
      '</button>';
    }).join('');

    var partyFilterHtml = '';
    if (isMultiUnitMode) {
      partyFilterHtml = '<select id="kritoUfmPartyFilterV1634" class="krito-ufm-sel-v1634">' +
        '<option value="ALL"' + (UNIT_MODAL.partyFilter === 'ALL' ? ' selected' : '') + '>All Multi-Unit Parties (' + multiPartiesList.length + ')</option>' +
        multiPartiesList.map(function(p) {
          return '<option value="' + esc34(p.party) + '"' + (UNIT_MODAL.partyFilter === p.party ? ' selected' : '') + '>' + esc34(p.party) + ' (' + p.maxUnits + ' Units)</option>';
        }).join('') +
      '</select>';
    }

    var titleMain = isMultiUnitMode
      ? ('🏢 Multi-Unit Locations (>1 Unit) — ' + unitGroups.length + ' Active Stores')
      : ('🏢 ' + UNIT_MODAL.partyName + ' — Active Stores Breakdown (' + unitGroups.length + ' Stores)');

    var subLine = (isMultiUnitMode ? ('All Parties >1 Unit (' + multiPartiesList.length + ' Parties)') : (primaryMeta.label + ' Data')) +
      ' | Brand: <b style="color:#fff;">' + esc34(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : '') + '</b>' +
      ' | Period: <b style="color:#6ee7b7;">📅 ' + esc34(periodNice) + '</b>' +
      (!isMultiUnitMode && primaryMgrName ? (' | Manager: <b style="color:#fde68a;">' + esc34(primaryMgrName) + '</b>') : '');

    var pinnedThsHtml = pinnedHeaders.map(function(hName) {
      return '<th style="background:#f3e8ff;color:#6d28d9;text-align:center;">📌 ' + esc34(hName) + '</th>';
    }).join('');

    modalRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeUnitFsModalV1634();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:18px;font-weight:900;color:#ffffff;">' + esc34(titleMain) + '</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;">' + subLine + '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
              partyFilterHtml +
              '<input type="text" id="kritoUfmSearchV1634" value="' + esc34(UNIT_MODAL.search) + '" placeholder="🔍 Search Active Store..." style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:220px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeUnitFsModalV1634()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="krito-ufm-typebar-v1634">' +
            '<span style="font-size:11px;font-weight:800;color:#475569;margin-right:4px;">Compare Types (Cluster Style):</span>' +
            typeBarHtml +
          '</div>' +
          '<div class="fs-modal-body">' +
            '<div class="krito-ufm-kpis-v1634">' +
              '<div class="krito-ufm-kpi-v1634"><div class="krito-ufm-kpi-lbl-v1634">' + esc34(primaryMeta.label.toUpperCase()) + ' TOTAL QTY</div><div class="krito-ufm-kpi-val-v1634">' + fmtQ34(primTot.qty) + '</div></div>' +
              '<div class="krito-ufm-kpi-v1634"><div class="krito-ufm-kpi-lbl-v1634">' + esc34(primaryMeta.valTitle.toUpperCase()) + '</div><div class="krito-ufm-kpi-val-v1634" style="color:#38bdf8;">' + fmtI34(primTot.net) + '</div></div>' +
              (showMrp ? '<div class="krito-ufm-kpi-v1634"><div class="krito-ufm-kpi-lbl-v1634">TOTAL MRP</div><div class="krito-ufm-kpi-val-v1634" style="color:#fbbf24;">' + fmtI34(primTot.mrp) + '</div></div><div class="krito-ufm-kpi-v1634"><div class="krito-ufm-kpi-lbl-v1634">DISCOUNT</div><div class="krito-ufm-kpi-val-v1634" style="color:#fb7185;">' + fmtI34(primTot.disc) + ' <span style="font-size:13px;">(' + primDiscPct + '%)</span></div></div>' : '') +
            '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table><thead><tr>' +
                '<th>#</th>' +
                (isMultiUnitMode ? '<th>Party / Store Name</th>' : '') +
                '<th>Customer Name (As Per Active)</th>' +
                (showTypeCol ? '<th class="krito-th-type-v1631">Type</th>' : '') +
                '<th>Manager</th>' +
                pinnedThsHtml +
                '<th class="num">Qty</th>' +
                '<th class="num">' + esc34(primaryMeta.valTitle) + '</th>' +
                (lyInfo.compareOn ? '<th class="ly-th">LY Qty' + esc34(lyLabel) + '</th><th class="ly-th">Qty Growth %</th><th class="ly-th">LY ' + esc34(primaryMeta.valTitle) + '</th><th class="ly-th">Val Growth %</th>' : '') +
                (showMrp ? '<th class="num">MRP</th><th class="num">Dis %</th>' : '') +
              '</tr></thead><tbody>' + bodyRowsHtml + totalRowsHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (selPos >= 0) {
      var sInp = document.getElementById('kritoUfmSearchV1634');
      if (sInp) { sInp.focus(); try { sInp.setSelectionRange(selPos, selPos); } catch (e) {} }
    }
  }

  // 4. MOUNT "🏢 Multi-Unit (>1)" BUTTON IN INDIVIDUAL STORE DATA TOOLBAR
  function mountMultiUnitButtonV1634() {
    var fsBtn = document.getElementById('kritoStoreExpandFsBtnV1624');
    var hideWrap = document.getElementById('kritoHideColWrapV1626');
    var anchor = hideWrap || fsBtn;
    if (!anchor || !anchor.parentElement) return;

    var curTypes = (window._kritoMultiTypeStateV1631 && window._kritoMultiTypeStateV1631.selectedTypes) || ['TERTIARY'];
    var multiList = getMultiUnitPartiesList34(curTypes);

    var btn = document.getElementById('kritoMultiUnitBtnV1634');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'kritoMultiUnitBtnV1634';
      btn.type = 'button';
      btn.className = 'krito-multiunit-btn-v1634';
      btn.title = 'View all Parties with >1 Unit / Location in 1 Full-Screen Window (Cluster Style)';
      btn.onclick = function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        openMultiUnitClusterFsModalV1634();
      };
    }
    btn.innerHTML = '<span>🏢 Multi-Unit (&gt;1)</span><span class="krito-multiunit-cnt-v1634">' + multiList.length + '</span>';

    if (btn.parentElement !== anchor.parentElement) {
      anchor.insertAdjacentElement('afterend', btn);
    }
  }

  // 5. CAPTURE-PHASE CLICK INTERCEPTORS (CLEANLY OVERRIDES v16.33 WITHOUT DELETING IT)
  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var subAttrBtn = t.closest('[data-open-sub-attr-v1633]');
    if (subAttrBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      toggleInlineAttrDrawerForSubRowV1634(subAttrBtn);
      return;
    }

    var subUnitBtn = t.closest('[data-toggle-sub-unit-v1633]');
    if (subUnitBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      openSinglePartyUnitFsModalV1634(
        subUnitBtn.getAttribute('data-party') || '',
        subUnitBtn.getAttribute('data-type') || 'STOCK'
      );
      return;
    }

    var closeIad = t.closest('[data-close-iad-v1634]');
    if (closeIad) {
      ev.preventDefault();
      ev.stopPropagation();
      var cid = closeIad.getAttribute('data-close-iad-v1634');
      if (cid === 'MODAL_DRAWER') {
        UNIT_MODAL.openAttrKey = '';
        renderUnitFsModalV1634();
      } else {
        var dTr = closeIad.closest('tr.krito-inline-attr-drawer-v1634');
        var prevSub = dTr ? dTr.previousElementSibling : null;
        if (dTr) dTr.remove();
        if (prevSub) {
          var openBtns = prevSub.querySelectorAll('.krito-sub-attr-btn-v1633.is-open-v1634');
          for (var i = 0; i < openBtns.length; i++) {
            openBtns[i].classList.remove('is-open-v1634');
            var ic = openBtns[i].querySelector('.krito-sub-attr-ico-v1633');
            if (ic) ic.textContent = '+';
          }
        }
      }
      return;
    }

    var ufmTypeBtn = t.closest('[data-ufm-type-v1634]');
    if (ufmTypeBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      var key = ufmTypeBtn.getAttribute('data-ufm-type-v1634');
      var cur = new Set(UNIT_MODAL.selectedTypes || ['TERTIARY']);
      if (cur.has(key)) { if (cur.size > 1) cur.delete(key); }
      else cur.add(key);
      UNIT_MODAL.selectedTypes = Array.from(cur);
      UNIT_MODAL.openAttrKey = '';
      renderUnitFsModalV1634();
      return;
    }

    var ufmAttrBtn = t.closest('[data-ufm-attr-key-v1634]');
    if (ufmAttrBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      var mk = ufmAttrBtn.getAttribute('data-ufm-attr-key-v1634') || '';
      UNIT_MODAL.openAttrKey = (UNIT_MODAL.openAttrKey === mk) ? '' : mk;
      renderUnitFsModalV1634();
      return;
    }

    if (t.closest('[data-mtype-key-v1631]') || t.closest('table')) {
      setTimeout(fixManagerNativeDrawerRowsV1634, 40);
      setTimeout(mountMultiUnitButtonV1634, 50);
    }
  }, true);

  document.addEventListener('change', function(ev) {
    if (ev.target && ev.target.id === 'kritoUfmPartyFilterV1634') {
      UNIT_MODAL.partyFilter = ev.target.value || 'ALL';
      UNIT_MODAL.openAttrKey = '';
      renderUnitFsModalV1634();
    }
  });

  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'kritoUfmSearchV1634') {
      UNIT_MODAL.search = ev.target.value || '';
      renderUnitFsModalV1634();
    }
  });

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && UNIT_MODAL.open) {
      ev.stopPropagation();
      window.closeUnitFsModalV1634();
    }
  }, true);

  function runAllV1634() {
    fixManagerNativeDrawerRowsV1634();
    mountMultiUnitButtonV1634();
    if (UNIT_MODAL.open) renderUnitFsModalV1634();
  }

  if (typeof window.applyAllMultiTypeTablesV1631 === 'function' && !window.applyAllMultiTypeTablesV1631._v1634) {
    var _origApply34 = window.applyAllMultiTypeTablesV1631;
    window.applyAllMultiTypeTablesV1631 = function() {
      var res = _origApply34.apply(this, arguments);
      runAllV1634();
      return res;
    };
    window.applyAllMultiTypeTablesV1631._v1634 = true;
  }

  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v1634) {
    var _origUpdate34 = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      var res = _origUpdate34.apply(this, arguments);
      mountMultiUnitButtonV1634();
      return res;
    };
    window.updateStoreTableBodyOnly._v1634 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1634) {
    var _origRender34 = window.renderApp;
    window.renderApp = function() {
      var res = _origRender34.apply(this, arguments);
      runAllV1634();
      return res;
    };
    window.renderApp._v1634 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    runAllV1634();
  }

})();

/* ===== BLOCK S017_fixDrawerSymmetryAndPaceBarTertiaryOnlyV1635 ===== */
(function fixDrawerSymmetryAndPaceBarTertiaryOnlyV1635() {

  if (window._kritoDrawerSymAndPaceTertV1635Installed) return;
  window._kritoDrawerSymAndPaceTertV1635Installed = true;

  // =========================================================================
  // FIX 1: EXACT SYMMETRY, COLORS, FONTS & EQUAL GRID MATCHING 2ND BOX (TERTIARY)
  // =========================================================================
  var css = [
    'tr.krito-inline-attr-drawer-v1634 > td{background:#f8f7ff !important;padding:10px 12px !important;white-space:normal !important;border-top:none !important;border-bottom:1.5px solid #ddd6fe !important;}',
    '.krito-iad-card-v1634{background:#ffffff !important;border:1px solid #d8b4fe !important;border-radius:10px !important;padding:12px 14px !important;box-shadow:none !important;}',
    '.krito-iad-head-v1634{display:flex !important;align-items:center !important;justify-content:space-between !important;flex-wrap:wrap !important;gap:8px !important;margin-bottom:10px !important;}',
    '.krito-iad-meta-v1634{display:flex !important;align-items:center !important;flex-wrap:wrap !important;gap:8px !important;font-size:12px !important;font-weight:700 !important;color:#1e293b !important;}',
    '.krito-iad-hdr-pill-v1634{background:#ede9fe !important;color:#6d28d9 !important;border:none !important;padding:3px 9px !important;border-radius:5px !important;font-size:11px !important;font-weight:800 !important;line-height:1.3 !important;}',
    '.krito-iad-tot-pill-v1634{background:#dcfce7 !important;color:#15803d !important;border:none !important;padding:3px 9px !important;border-radius:5px !important;font-size:11px !important;font-weight:800 !important;line-height:1.3 !important;}',
    '.krito-iad-meta-v1634 .krito-type-pill-v1631{padding:3px 9px !important;border-radius:5px !important;font-size:11px !important;font-weight:800 !important;line-height:1.3 !important;}',
    '.krito-iad-hide-btn-v1634{background:#f8fafc !important;color:#334155 !important;border:1px solid #cbd5e1 !important;border-radius:6px !important;padding:4px 10px !important;font-size:11px !important;font-weight:700 !important;cursor:pointer !important;line-height:1.25 !important;}',
    '.krito-iad-hide-btn-v1634:hover{background:#f1f5f9 !important;color:#0f172a !important;}',

    /* Symmetrical Equal-Width Grid (Exact Same Layout as 2nd Box) */
    '.krito-iad-grid-v1634{display:grid !important;grid-template-columns:repeat(auto-fill, minmax(190px, 1fr)) !important;gap:8px !important;align-items:stretch !important;width:100% !important;box-sizing:border-box !important;}',
    '.krito-iad-pill-v1634{display:flex !important;align-items:center !important;justify-content:space-between !important;gap:6px !important;width:100% !important;min-width:0 !important;box-sizing:border-box !important;padding:8px 10px !important;border-radius:7px !important;border:1px solid #cbd5e1 !important;background:#ffffff !important;font-size:11.5px !important;font-weight:700 !important;color:#1e293b !important;white-space:normal !important;}',
    '.krito-iad-pill-v1634 > span:first-child{flex:1 1 auto !important;min-width:0 !important;text-align:left !important;font-size:11.5px !important;font-weight:700 !important;color:#1e293b !important;line-height:1.25 !important;word-break:break-word !important;padding-right:4px !important;}',
    '.krito-iad-pill-qty-v1634{background:#5b21b6 !important;color:#ffffff !important;padding:2px 8px !important;border-radius:5px !important;font-size:11px !important;font-weight:800 !important;line-height:1.3 !important;flex-shrink:0 !important;white-space:nowrap !important;}',
    '.krito-iad-pill-pct-v1634{font-size:10.5px !important;font-weight:600 !important;color:#64748b !important;flex-shrink:0 !important;white-space:nowrap !important;min-width:38px !important;text-align:right !important;}',
    '@media (max-width: 768px){.krito-iad-grid-v1634{grid-template-columns:repeat(2, minmax(0, 1fr)) !important;}}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoDrawerSymmetryCssV1635';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  // =========================================================================
  // FIX 2: SHOW PER DAY / PER MONTH / EXPECTED CLOSING BAR ONLY IN TERTIARY DATA
  // =========================================================================
  function enforcePaceBarTertiaryOnlyV1635() {
    var isTertiary = (typeof ACTIVE_DATA_TYPE === 'undefined' || ACTIVE_DATA_TYPE === 'TERTIARY');
    if (!isTertiary) {
      var b32 = document.getElementById('kritoPaceClosingBarV1632');
      if (b32) b32.remove();
      var b31 = document.getElementById('kritoPaceClosingBarV1631');
      if (b31) b31.remove();
    }
  }

  if (typeof window.applyAllMultiTypeTablesV1631 === 'function' && !window.applyAllMultiTypeTablesV1631._v1635) {
    var _origApply35 = window.applyAllMultiTypeTablesV1631;
    window.applyAllMultiTypeTablesV1631 = function() {
      var res = _origApply35.apply(this, arguments);
      enforcePaceBarTertiaryOnlyV1635();
      return res;
    };
    window.applyAllMultiTypeTablesV1631._v1635 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1635) {
    var _origRender35 = window.renderApp;
    window.renderApp = function() {
      var res = _origRender35.apply(this, arguments);
      enforcePaceBarTertiaryOnlyV1635();
      return res;
    };
    window.renderApp._v1635 = true;
  }

  enforcePaceBarTertiaryOnlyV1635();

})();

/* ===== BLOCK S018_enforceManagerSummaryAndReportRightsV1636 ===== */
(function enforceManagerSummaryAndReportRightsV1636() {

  if (window._kritoManagerSummaryRightsV1636Installed) return;
  window._kritoManagerSummaryRightsV1636Installed = true;

  function getActiveLinkRightsInfoV1636() {
    var lnk = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) ? ACTIVE_LINK : null;
    var allowedTypes = (lnk && Array.isArray(lnk.dataTypes) && lnk.dataTypes.length > 0)
      ? lnk.dataTypes
      : ['TERTIARY'];
    var r = (lnk && lnk.rights) ? lnk.rights : {};
    return {
      allowedSet: new Set(allowedTypes),
      allowSellThru: (r.showSellThru !== false),
      allowKpis: (r.showKpis !== false)
    };
  }

  function applyRightsToManagerButtonsAndModalsV1636() {
    var info = getActiveLinkRightsInfoV1636();

    var st = window._kritoMultiTypeStateV1631;
    var stateChanged = false;
    if (st) {
      if (Array.isArray(st.selectedTypes)) {
        var cleanTypes = st.selectedTypes.filter(function(k) { return info.allowedSet.has(k); });
        if (cleanTypes.length === 0) cleanTypes = [info.allowedSet.has('TERTIARY') ? 'TERTIARY' : Array.from(info.allowedSet)[0]];
        if (cleanTypes.length !== st.selectedTypes.length) {
          st.selectedTypes = cleanTypes;
          stateChanged = true;
        }
      }
      if (st.activeReport === 'SELL_THRU' && !info.allowSellThru) {
        st.activeReport = '';
        stateChanged = true;
      }
      if (st.activeReport === 'KPIS' && !info.allowKpis) {
        st.activeReport = '';
        stateChanged = true;
      }
    }

    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (bar) {
      var typeBtns = bar.querySelectorAll('[data-mtype-key-v1631]');
      for (var i = 0; i < typeBtns.length; i++) {
        var tk = typeBtns[i].getAttribute('data-mtype-key-v1631');
        if (!info.allowedSet.has(tk)) {
          typeBtns[i].remove();
        }
      }

      var stBtn = bar.querySelector('[data-mtype-report-v1631="SELL_THRU"]');
      if (stBtn && !info.allowSellThru) stBtn.remove();

      var kpBtn = bar.querySelector('[data-mtype-report-v1631="KPIS"]');
      if (kpBtn && !info.allowKpis) kpBtn.remove();
    }

    if (!info.allowSellThru || !info.allowKpis) {
      var repCard = document.getElementById('kritoReportsPanelV1631');
      if (repCard && st && !st.activeReport) repCard.remove();
    }

    var uModal = document.getElementById('kritoUnitFsModalRootV1634');
    if (uModal) {
      var uBtns = uModal.querySelectorAll('[data-ufm-type-v1634]');
      for (var j = 0; j < uBtns.length; j++) {
        var uk = uBtns[j].getAttribute('data-ufm-type-v1634');
        if (!info.allowedSet.has(uk)) {
          uBtns[j].remove();
        }
      }
    }

    if (stateChanged && typeof window.applyAllMultiTypeTablesV1631 === 'function' && !applyRightsToManagerButtonsAndModalsV1636._reenter) {
      applyRightsToManagerButtonsAndModalsV1636._reenter = true;
      try { window.applyAllMultiTypeTablesV1631(); } finally { applyRightsToManagerButtonsAndModalsV1636._reenter = false; }
    }
  }

  if (typeof window.applyAllMultiTypeTablesV1631 === 'function' && !window.applyAllMultiTypeTablesV1631._v1636) {
    var _origApply36 = window.applyAllMultiTypeTablesV1631;
    window.applyAllMultiTypeTablesV1631 = function() {
      var res = _origApply36.apply(this, arguments);
      applyRightsToManagerButtonsAndModalsV1636();
      return res;
    };
    window.applyAllMultiTypeTablesV1631._v1636 = true;
  }

  if (typeof window.renderKritoReportsPanelV1631 === 'function' && !window.renderKritoReportsPanelV1631._v1636) {
    var _origRep36 = window.renderKritoReportsPanelV1631;
    window.renderKritoReportsPanelV1631 = function() {
      var res = _origRep36.apply(this, arguments);
      applyRightsToManagerButtonsAndModalsV1636();
      return res;
    };
    window.renderKritoReportsPanelV1631._v1636 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1636) {
    var _origRender36 = window.renderApp;
    window.renderApp = function() {
      var res = _origRender36.apply(this, arguments);
      applyRightsToManagerButtonsAndModalsV1636();
      return res;
    };
    window.renderApp._v1636 = true;
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (
      t.closest('[data-mtype-key-v1631]') ||
      t.closest('[data-mtype-report-v1631]') ||
      t.closest('#kritoMultiUnitBtnV1634') ||
      t.closest('[data-toggle-sub-unit-v1633]') ||
      t.closest('[data-ufm-type-v1634]')
    ) {
      setTimeout(applyRightsToManagerButtonsAndModalsV1636, 0);
      setTimeout(applyRightsToManagerButtonsAndModalsV1636, 40);
    }
  }, true);

  var uRoot = document.getElementById('kritoUnitFsModalRootV1634');
  if (uRoot && typeof MutationObserver === 'function') {
    var obs = new MutationObserver(function() { applyRightsToManagerButtonsAndModalsV1636(); });
    obs.observe(uRoot, { childList: true });
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    applyRightsToManagerButtonsAndModalsV1636();
  }

})();

/* ===== BLOCK S019_installGlobalBannerFilterAndPendingSwitcherV1637A ===== */
(function installGlobalBannerFilterAndPendingSwitcherV1637A() {

  if (window._kritoGlobalFilterPendingV1637AInstalled) return;
  window._kritoGlobalFilterPendingV1637AInstalled = true;

  var css = [
    /* 1. Top Banner Global Filter Bar */
    '.krito-gfilt-bar-v1637{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;flex:1 1 auto;justify-content:center;padding:3px 6px;border-radius:8px;background:rgba(15,23,42,0.45);border:1px solid rgba(56,189,248,0.35);}',
    '.krito-gfilt-ctrl-v1637{padding:4px 8px;border-radius:6px;border:1px solid rgba(148,163,184,0.45);background:#0f172a;color:#f8fafc;font-size:11px;font-weight:700;outline:none;max-width:175px;min-width:105px;box-sizing:border-box;height:27px;}',
    '.krito-gfilt-ctrl-v1637:focus{border-color:#38bdf8;box-shadow:0 0 0 2px rgba(56,189,248,0.25);}',
    '.krito-gfilt-ctrl-v1637::placeholder{color:#94a3b8;}',
    '.krito-gfilt-unit-v1637{border-color:#60a5fa;background:#1e3a8a;color:#ffffff;max-width:190px;}',
    '.krito-gfilt-hdr-v1637{border-color:#a78bfa;background:#2e1065;color:#f5f3ff;max-width:165px;}',
    '.krito-gfilt-clear-v1637{padding:4px 9px;border-radius:6px;border:1px solid #f87171;background:#dc2626;color:#ffffff;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap;height:27px;}',
    '.krito-gfilt-clear-v1637:hover{background:#b91c1c;}',
    '.krito-gfilt-active-strip-v1637{margin-top:8px;padding:8px 12px;border-radius:9px;background:rgba(14,116,144,0.28);border:1.5px solid #38bdf8;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;color:#f8fafc;font-size:11.5px;font-weight:700;}',
    '.krito-gfilt-kpis-v1637{display:flex;align-items:center;gap:14px;flex-wrap:wrap;}',
    '.krito-gfilt-kpi-chip-v1637{background:rgba(15,23,42,0.75);border:1px solid rgba(148,163,184,0.3);padding:4px 10px;border-radius:7px;font-size:11.5px;font-weight:800;}',
    'tr.krito-gfilt-hidden-v1637{display:none !important;}',
    'tr.krito-gfilt-unit-row-v1637 > td{background:#eff6ff !important;border-bottom:2px solid #3b82f6 !important;font-weight:700;}',

    /* 2. Pending Stores Green Box Switcher (Tertiary/Stock + Brands) */
    '.krito-pend-sw-bar-v1637{display:flex;flex-direction:column;gap:6px;padding:8px 10px;margin-bottom:8px;border-radius:9px;background:#0f172a;border:1.5px solid #334155;}',
    '.krito-pend-sw-row-v1637{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
    '.krito-pend-type-btn-v1637{display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#e2e8f0;font-size:11.5px;font-weight:800;cursor:pointer;transition:0.15s;}',
    '.krito-pend-type-btn-v1637:hover{background:#334155;}',
    '.krito-pend-type-btn-v1637.is-on{background:#10b981;color:#ffffff;border-color:#059669;box-shadow:0 2px 6px rgba(16,185,129,0.35);}',
    '.krito-pend-brand-btn-v1637{display:inline-flex;align-items:center;padding:4px 12px;border-radius:7px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:11px;font-weight:900;cursor:pointer;transition:0.15s;letter-spacing:0.2px;}',
    '.krito-pend-brand-btn-v1637:hover{background:#eef2ff;border-color:#6366f1;}',
    '.krito-pend-brand-btn-v1637.is-on{background:#4f46e5;color:#ffffff;border-color:#4338ca;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoGlobalFilterPendingCssV1637A';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  window._kritoGlobalFilterV1637 = window._kritoGlobalFilterV1637 || {
    cluster: '',
    party: '',
    unit: '',
    header: '',
    headerVal: ''
  };
  var GF = window._kritoGlobalFilterV1637;

  var PEND_STATE = { manual: false, typeKey: 'TERTIARY', brand: '' };
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  function esc37(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ37(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI37(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function getPeriodObj37(typeKeyOpt, brandOpt, periodOpt) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var tk = typeKeyOpt || (typeof ACTIVE_DATA_TYPE !== 'undefined' ? ACTIVE_DATA_TYPE : 'TERTIARY');
      var br = brandOpt || (typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : '');
      var pk = periodOpt || (typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '');
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk];
      if (ds && ds[br] && ds[br][pk]) return ds[br][pk];
      if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br] && LIVE_PAYLOAD.brands[br][pk]) {
        return LIVE_PAYLOAD.brands[br][pk];
      }
      return null;
    } catch (e) { return null; }
  }

  function getAllowedHeadersForFilter37(mData) {
    if (!mData || !mData.attributes) return [];
    var avail = Object.keys(mData.attributes);
    var lnk = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) ? ACTIVE_LINK : null;
    if (lnk && lnk.rights && lnk.rights.showHeaderBreakdown === false) return [];
    if (lnk && Array.isArray(lnk.allowedHeaders) && lnk.allowedHeaders.length > 0) {
      var allowSet = new Set(lnk.allowedHeaders);
      return avail.filter(function(h) { return allowSet.has(h); });
    }
    return avail;
  }

  function getSelectedHeaderNamesInBar37() {
    var out = [];
    var bar = document.querySelector('.attr-bar');
    if (!bar) return out;
    var chks = bar.querySelectorAll('input[type="checkbox"]:checked');
    for (var i = 0; i < chks.length; i++) {
      var lbl = chks[i].closest('label');
      if (!lbl || lbl.closest('.attr-chip')) continue;
      var txt = (lbl.textContent || '').replace(/📌/g, '').trim();
      if (txt) out.push(txt);
    }
    return out;
  }

  function findTopBannerCardAndHeaderRow37() {
    var divs = document.querySelectorAll('div, section');
    var best = null;
    for (var i = 0; i < divs.length; i++) {
      var el = divs[i];
      if (el.id === 'kritoPaceClosingBarV1632' || el.id === 'kritoGlobalFilterSummaryV1637') continue;
      if (el.querySelector('table')) continue;
      var txt = (el.textContent || '').toUpperCase();
      if (txt.indexOf('UPDATED STORES') !== -1 && (txt.indexOf('TOTAL QTY') !== -1 || txt.indexOf('NET VALUE') !== -1 || txt.indexOf('TOTAL MRP') !== -1)) {
        if (!best || best.contains(el)) best = el;
      }
    }
    if (!best) return null;
    return { card: best, headRow: best.firstElementChild };
  }

  function isAnyGlobalFilterActive37() {
    return !!(GF.cluster || GF.party || GF.unit || (GF.header && GF.headerVal));
  }

  // =========================================================================
  // 1. TOP BANNER GLOBAL FILTER BAR (GREEN BOX IN PIC 1)
  // =========================================================================
  function mountTopBannerGlobalFilterBar37() {
    var info = findTopBannerCardAndHeaderRow37();
    if (!info || !info.headRow) return;
    var mData = getPeriodObj37();
    if (!mData) return;

    var stores = Array.isArray(mData.stores) ? mData.stores : [];
    var managers = Array.isArray(mData.managers) ? mData.managers : [];

    var clusterNames = managers.map(function(m) { return String(m.manager || 'Unassigned').trim(); }).filter(Boolean);
    var clusterSetUp = new Set(clusterNames.map(function(c) { return c.toUpperCase(); }));
    if (GF.cluster && !clusterSetUp.has(GF.cluster.toUpperCase())) GF.cluster = '';

    var partyList = stores.filter(function(st) {
      if (!GF.cluster) return true;
      return String(st.manager || 'Unassigned').trim().toUpperCase() === GF.cluster.toUpperCase();
    });
    var matchedStoreObj = null;
    if (GF.party) {
      var pUp = GF.party.trim().toUpperCase();
      matchedStoreObj = stores.find(function(s) { return s && String(s.party || '').trim().toUpperCase() === pUp; }) || null;
      if (!matchedStoreObj) {
        GF.unit = '';
      } else {
        var subs = Array.isArray(matchedStoreObj.subStores) ? matchedStoreObj.subStores : [];
        if (GF.unit && !subs.some(function(u) { return String(u.store || '').trim().toUpperCase() === GF.unit.toUpperCase(); })) {
          GF.unit = '';
        }
      }
    } else {
      GF.unit = '';
    }

    var allowedHeaders = getAllowedHeadersForFilter37(mData);
    var selectedInBar = getSelectedHeaderNamesInBar37();
    var validHdrs = allowedHeaders.filter(function(h) { return mData.attributes && mData.attributes[h]; });
    if (GF.header && validHdrs.indexOf(GF.header) === -1) { GF.header = ''; GF.headerVal = ''; }

    var hdrOptions = validHdrs.slice().sort(function(a, b) {
      var sa = selectedInBar.indexOf(a) !== -1 ? 0 : 1;
      var sb = selectedInBar.indexOf(b) !== -1 ? 0 : 1;
      return (sa - sb) || a.localeCompare(b);
    });

    var bar = document.getElementById('kritoGlobalFilterBarV1637');
    var activeElId = document.activeElement ? document.activeElement.id : '';
    var selPos = (activeElId === 'kritoGfPartyInpV1637' || activeElId === 'kritoGfHdrValInpV1637') ? (document.activeElement.selectionStart || 0) : -1;

    if (!bar || !info.headRow.contains(bar)) {
      if (bar) bar.remove();
      bar = document.createElement('div');
      bar.id = 'kritoGlobalFilterBarV1637';
      bar.className = 'krito-gfilt-bar-v1637';
      info.headRow.style.display = 'flex';
      info.headRow.style.alignItems = 'center';
      info.headRow.style.justifyContent = 'space-between';
      info.headRow.style.flexWrap = 'wrap';
      info.headRow.style.gap = '8px';
      if (info.headRow.children.length >= 2) info.headRow.insertBefore(bar, info.headRow.children[1]);
      else info.headRow.appendChild(bar);
    }

    var dlParty = document.getElementById('kritoGfPartyListV1637');
    if (!dlParty) {
      dlParty = document.createElement('datalist');
      dlParty.id = 'kritoGfPartyListV1637';
      document.body.appendChild(dlParty);
    }
    dlParty.innerHTML = partyList.map(function(st) {
      var uCnt = (Array.isArray(st.subStores) && st.subStores.length > 0) ? st.subStores.length : 1;
      return '<option value="' + esc37(st.party) + '">' + esc37(st.manager || '') + ' • ' + uCnt + ' Unit' + (uCnt > 1 ? 's' : '') + ' • ' + fmtQ37(st.qty) + ' Qty</option>';
    }).join('');

    var unitHtml = '';
    if (matchedStoreObj && Array.isArray(matchedStoreObj.subStores) && matchedStoreObj.subStores.length > 1) {
      unitHtml = '<select id="kritoGfUnitSelV1637" class="krito-gfilt-ctrl-v1637 krito-gfilt-unit-v1637" title="Select Unit / Location of ' + esc37(matchedStoreObj.party) + '">' +
        '<option value="">📍 All Units (' + matchedStoreObj.subStores.length + ')</option>' +
        matchedStoreObj.subStores.map(function(u) {
          var sel = (GF.unit && String(u.store || '').trim().toUpperCase() === GF.unit.toUpperCase()) ? ' selected' : '';
          return '<option value="' + esc37(u.store) + '"' + sel + '>' + esc37(u.store) + ' (' + fmtQ37(u.qty) + ' Qty)</option>';
        }).join('') +
      '</select>';
    }

    var hdrHtml = '';
    if (hdrOptions.length > 0) {
      hdrHtml += '<select id="kritoGfHdrSelV1637" class="krito-gfilt-ctrl-v1637 krito-gfilt-hdr-v1637" title="Search by Allowed Header">' +
        '<option value="">📌 Header Search...</option>' +
        hdrOptions.map(function(h) {
          return '<option value="' + esc37(h) + '"' + (GF.header === h ? ' selected' : '') + '>' + esc37(h) + '</option>';
        }).join('') +
      '</select>';

      if (GF.header && mData.attributes && mData.attributes[GF.header]) {
        var hAttr = mData.attributes[GF.header];
        var hVals = Array.isArray(hAttr.values) ? hAttr.values : Object.keys(hAttr.totals || {});
        var dlHdr = document.getElementById('kritoGfHdrValListV1637');
        if (!dlHdr) {
          dlHdr = document.createElement('datalist');
          dlHdr.id = 'kritoGfHdrValListV1637';
          document.body.appendChild(dlHdr);
        }
        dlHdr.innerHTML = hVals.map(function(v) {
          var qv = (hAttr.totals && hAttr.totals[v] !== undefined) ? (' (' + fmtQ37(hAttr.totals[v]) + ' Qty)') : '';
          return '<option value="' + esc37(v) + '">' + esc37(v + qv) + '</option>';
        }).join('');

        hdrHtml += '<input type="text" id="kritoGfHdrValInpV1637" list="kritoGfHdrValListV1637" class="krito-gfilt-ctrl-v1637 krito-gfilt-hdr-v1637" value="' + esc37(GF.headerVal) + '" placeholder="🔍 Search ' + esc37(GF.header) + '...">';
      }
    }

    var clusterOpts = '<option value="">👤 All Clusters (' + clusterNames.length + ')</option>' +
      clusterNames.map(function(c) {
        return '<option value="' + esc37(c) + '"' + (GF.cluster && c.toUpperCase() === GF.cluster.toUpperCase() ? ' selected' : '') + '>' + esc37(c) + '</option>';
      }).join('');

    bar.innerHTML =
      '<select id="kritoGfClusterSelV1637" class="krito-gfilt-ctrl-v1637" title="Filter by Cluster / Manager">' + clusterOpts + '</select>' +
      '<input type="text" id="kritoGfPartyInpV1637" list="kritoGfPartyListV1637" class="krito-gfilt-ctrl-v1637" value="' + esc37(GF.party) + '" placeholder="🔍 Search Party Name...">' +
      unitHtml +
      hdrHtml +
      (isAnyGlobalFilterActive37() ? '<button type="button" id="kritoGfClearBtnV1637" class="krito-gfilt-clear-v1637">✖ Reset</button>' : '');

    var cSel = document.getElementById('kritoGfClusterSelV1637');
    if (cSel) cSel.onchange = function() {
      GF.cluster = this.value || '';
      if (GF.cluster && GF.party) {
        var st = stores.find(function(s) { return String(s.party || '').trim().toUpperCase() === GF.party.trim().toUpperCase(); });
        if (st && String(st.manager || 'Unassigned').trim().toUpperCase() !== GF.cluster.toUpperCase()) { GF.party = ''; GF.unit = ''; }
      }
      applyGlobalFilterEverywhere37();
    };

    var pInp = document.getElementById('kritoGfPartyInpV1637');
    if (pInp) {
      pInp.oninput = function() {
        GF.party = this.value || '';
        var exact = stores.find(function(s) { return String(s.party || '').trim().toUpperCase() === GF.party.trim().toUpperCase(); });
        if (!exact) GF.unit = '';
        applyGlobalFilterEverywhere37();
      };
      pInp.onchange = pInp.oninput;
    }

    var uSel = document.getElementById('kritoGfUnitSelV1637');
    if (uSel) uSel.onchange = function() { GF.unit = this.value || ''; applyGlobalFilterEverywhere37(); };

    var hSel = document.getElementById('kritoGfHdrSelV1637');
    if (hSel) hSel.onchange = function() { GF.header = this.value || ''; GF.headerVal = ''; applyGlobalFilterEverywhere37(); };

    var hvInp = document.getElementById('kritoGfHdrValInpV1637');
    if (hvInp) {
      hvInp.oninput = function() { GF.headerVal = this.value || ''; applyGlobalFilterEverywhere37(); };
      hvInp.onchange = hvInp.oninput;
    }

    var clrBtn = document.getElementById('kritoGfClearBtnV1637');
    if (clrBtn) clrBtn.onclick = function(ev) {
      ev.preventDefault();
      GF.cluster = ''; GF.party = ''; GF.unit = ''; GF.header = ''; GF.headerVal = '';
      applyGlobalFilterEverywhere37();
    };

    if (selPos >= 0) {
      var refocus = document.getElementById(activeElId);
      if (refocus) { refocus.focus(); try { refocus.setSelectionRange(selPos, selPos); } catch (e) {} }
    }
  }

  function getMatchingStoresForGlobalFilter37(mData) {
    if (!mData || !Array.isArray(mData.stores)) return [];
    var cUp = (GF.cluster || '').trim().toUpperCase();
    var pQ = (GF.party || '').trim().toLowerCase();
    var hName = GF.header || '';
    var hvQ = (GF.headerVal || '').trim().toLowerCase();
    var hByStore = (hName && hvQ && mData.attributes && mData.attributes[hName]) ? (mData.attributes[hName].byStore || {}) : null;

    return mData.stores.filter(function(st) {
      if (!st) return false;
      if (cUp && String(st.manager || 'Unassigned').trim().toUpperCase() !== cUp) return false;
      if (pQ && String(st.party || '').toLowerCase().indexOf(pQ) === -1) return false;
      if (hByStore) {
        var sm = hByStore[st.party] || hByStore[String(st.party || '').toUpperCase()] || null;
        if (!sm) return false;
        var foundV = false;
        var ks = Object.keys(sm);
        for (var i = 0; i < ks.length; i++) {
          if (ks[i].toLowerCase().indexOf(hvQ) !== -1 && (Number(sm[ks[i]]) || 0) !== 0) { foundV = true; break; }
        }
        if (!foundV) return false;
      }
      return true;
    });
  }

  function updateTopBannerFilteredStripAndPace37() {
    var info = findTopBannerCardAndHeaderRow37();
    if (!info || !info.card) return;
    var oldStrip = document.getElementById('kritoGlobalFilterSummaryV1637');

    if (!isAnyGlobalFilterActive37()) {
      if (oldStrip) oldStrip.remove();
      return;
    }

    var mData = getPeriodObj37();
    if (!mData) return;
    var matchedStores = getMatchingStoresForGlobalFilter37(mData);

    var qty = 0, net = 0, mrp = 0, disc = 0;
    var labelParts = [];
    if (GF.cluster) labelParts.push('Cluster: ' + GF.cluster);
    if (GF.party) labelParts.push('Party: ' + GF.party);
    if (GF.unit) labelParts.push('Unit: ' + GF.unit);
    if (GF.header && GF.headerVal) labelParts.push(GF.header + ': ' + GF.headerVal);

    if (GF.unit && matchedStores.length === 1 && Array.isArray(matchedStores[0].subStores)) {
      var uObj = matchedStores[0].subStores.find(function(u) { return String(u.store || '').trim().toUpperCase() === GF.unit.toUpperCase(); });
      if (uObj) {
        qty = Number(uObj.qty) || 0; net = Number(uObj.net) || 0;
        mrp = Number(uObj.mrp) || 0; disc = Number(uObj.disc) || 0;
      }
    } else if (GF.header && GF.headerVal && mData.attributes && mData.attributes[GF.header]) {
      var hAttr = mData.attributes[GF.header];
      var hvLower = GF.headerVal.trim().toLowerCase();
      if (!GF.cluster && !GF.party && hAttr.totalsMetrics) {
        Object.keys(hAttr.totalsMetrics).forEach(function(v) {
          if (v.toLowerCase().indexOf(hvLower) !== -1) {
            var arr = hAttr.totalsMetrics[v] || [0, 0, 0, 0];
            qty += Number(arr[0]) || 0; net += Number(arr[1]) || 0;
            mrp += Number(arr[2]) || 0; disc += Number(arr[3]) || 0;
          }
        });
      } else {
        var bySt = hAttr.byStore || {};
        matchedStores.forEach(function(st) {
          var sm = bySt[st.party] || bySt[String(st.party || '').toUpperCase()] || {};
          var hQty = 0;
          Object.keys(sm).forEach(function(v) {
            if (v.toLowerCase().indexOf(hvLower) !== -1) hQty += Number(sm[v]) || 0;
          });
          var ratio = (Number(st.qty) || 0) > 0 ? (hQty / Number(st.qty)) : 0;
          qty += hQty;
          net += (Number(st.net) || 0) * ratio;
          mrp += (Number(st.mrp) || 0) * ratio;
          disc += (Number(st.disc) || 0) * ratio;
        });
      }
    } else {
      matchedStores.forEach(function(st) {
        qty += Number(st.qty) || 0; net += Number(st.net) || 0;
        mrp += Number(st.mrp) || 0; disc += Number(st.disc) || 0;
      });
    }

    var dp = mrp > 0 ? ((disc / mrp) * 100).toFixed(2) : '0.00';

    if (!oldStrip || !info.card.contains(oldStrip)) {
      if (oldStrip) oldStrip.remove();
      oldStrip = document.createElement('div');
      oldStrip.id = 'kritoGlobalFilterSummaryV1637';
      oldStrip.className = 'krito-gfilt-active-strip-v1637';
      var paceBar = document.getElementById('kritoPaceClosingBarV1632');
      if (paceBar && info.card.contains(paceBar)) info.card.insertBefore(oldStrip, paceBar);
      else info.card.appendChild(oldStrip);
    }

    oldStrip.innerHTML =
      '<div>🎯 Filtered View: <span style="color:#7dd3fc;">' + esc37(labelParts.join('  •  ')) + '</span> <span style="color:#cbd5e1;">(' + matchedStores.length + ' Store' + (matchedStores.length === 1 ? '' : 's') + ')</span></div>' +
      '<div class="krito-gfilt-kpis-v1637">' +
        '<span class="krito-gfilt-kpi-chip-v1637">Qty: <b style="color:#ffffff;">' + fmtQ37(qty) + '</b></span>' +
        '<span class="krito-gfilt-kpi-chip-v1637">Net Value: <b style="color:#38bdf8;">' + fmtI37(net) + '</b></span>' +
        '<span class="krito-gfilt-kpi-chip-v1637">MRP: <b style="color:#fbbf24;">' + fmtI37(mrp) + '</b></span>' +
        '<span class="krito-gfilt-kpi-chip-v1637">Disc: <b style="color:#fb7185;">' + fmtI37(disc) + ' (' + dp + '%)</b></span>' +
      '</div>';

    var paceBarEl = document.getElementById('kritoPaceClosingBarV1632');
    if (paceBarEl && (typeof ACTIVE_DATA_TYPE === 'undefined' || ACTIVE_DATA_TYPE === 'TERTIARY')) {
      var pKey = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
      var now = new Date();
      var mm = String(pKey).match(/^([A-Z]{3})-(\d{4})$/);
      if (mm) {
        var mNum = MON_NUM[mm[1]] || (now.getMonth() + 1);
        var yr = parseInt(mm[2], 10);
        var totalDays = new Date(yr, mNum, 0).getDate();
        var isPast = (yr < now.getFullYear()) || (yr === now.getFullYear() && mNum < (now.getMonth() + 1));
        var elapsed = totalDays;
        if (!isPast) {
          var maxD = 0;
          if (mData.daily && Array.isArray(mData.daily.r)) {
            for (var di = 0; di < mData.daily.r.length; di++) {
              var dm = String(mData.daily.r[di][0] || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
              if (dm && parseInt(dm[1], 10) === yr && parseInt(dm[2], 10) === mNum) maxD = Math.max(maxD, parseInt(dm[3], 10));
            }
          }
          elapsed = maxD > 0 ? Math.min(maxD, totalDays) : Math.max(1, Math.min(now.getDate(), totalDays));
        }
        var pdQ = qty / Math.max(1, elapsed), pdV = net / Math.max(1, elapsed);
        var expQ = pdQ * totalDays, expV = pdV * totalDays;
        var cards = paceBarEl.querySelectorAll('.krito-pace-card-v1631 .krito-pace-val-v1631');
        if (cards.length >= 3) {
          cards[0].innerHTML = '<span class="pv-qty">' + fmtQ37(pdQ) + ' Qty</span><span class="pv-amt">' + fmtI37(pdV) + '</span>';
          cards[1].innerHTML = '<span class="pv-qty">' + fmtQ37(qty) + ' Qty</span><span class="pv-amt">' + fmtI37(net) + '</span>';
          cards[2].innerHTML = '<span class="pv-qty">' + fmtQ37(expQ) + ' Qty</span><span class="pv-amt">' + fmtI37(expV) + '</span>';
        }
      }
    }
  }

  function applyGlobalFilterToTables37() {
    var mData = getPeriodObj37();
    var active = isAnyGlobalFilterActive37();
    var matchedStores = mData ? getMatchingStoresForGlobalFilter37(mData) : [];
    var allowedPartiesUp = new Set(matchedStores.map(function(s) { return String(s.party || '').trim().toUpperCase(); }));
    var allowedClustersUp = new Set(matchedStores.map(function(s) { return String(s.manager || 'Unassigned').trim().toUpperCase(); }));
    if (GF.cluster) allowedClustersUp = new Set([GF.cluster.trim().toUpperCase()]);

    // A. Filter Manager-Wise Summary
    var btnBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (btnBar) {
      var mCard = btnBar.parentElement;
      while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
      var mTbl = mCard ? mCard.querySelector('table') : null;
      var mBody = mTbl ? mTbl.querySelector('tbody') : null;
      if (mBody) {
        var mRows = Array.from(mBody.children);
        var curGroupAllowed = true;
        for (var i = 0; i < mRows.length; i++) {
          var tr = mRows[i];
          var isSub = tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('krito-inline-attr-drawer-v1634');
          var isTot = tr.classList.contains('total-row') || tr.classList.contains('is-total-sub') || (tr.children[0] && String(tr.children[0].textContent || '').trim().toUpperCase() === 'TOTAL');
          if (isTot) { tr.classList.remove('krito-gfilt-hidden-v1637'); continue; }
          if (!isSub) {
            var mName = tr.children[0] ? String(tr.children[0].textContent || '').trim().toUpperCase() : '';
            curGroupAllowed = !active || allowedClustersUp.has(mName);
          }
          tr.classList.toggle('krito-gfilt-hidden-v1637', !curGroupAllowed);
        }
      }
    }

    // B. Filter Individual Store Data + Show Selected Unit Row
    var sBody = document.getElementById('liveStoreTbody');
    if (sBody) {
      var oldUnitRow = sBody.querySelector('tr.krito-gfilt-unit-row-v1637');
      if (oldUnitRow) oldUnitRow.remove();

      var sTbl = sBody.closest('table');
      var theadRow = sTbl ? sTbl.querySelector('thead tr') : null;
      var partyIdx = -1;
      if (theadRow) {
        for (var c = 0; c < theadRow.children.length; c++) {
          var t = (theadRow.children[c].getAttribute('data-orig-title-v1624') || theadRow.children[c].textContent || '').toUpperCase();
          if (t.indexOf('PARTY / STORE NAME') !== -1) { partyIdx = c; break; }
        }
      }

      var sRows = Array.from(sBody.children);
      var curPartyOk = true;
      for (var j = 0; j < sRows.length; j++) {
        var sr = sRows[j];
        var isSubR = sr.classList.contains('krito-type-subrow-v1631') || sr.classList.contains('expand-drawer-row') || sr.classList.contains('krito-inline-attr-drawer-v1634');
        var isTotR = sr.classList.contains('total-row') || sr.classList.contains('is-total-sub');
        if (isTotR) { sr.classList.remove('krito-gfilt-hidden-v1637'); continue; }
        if (!isSubR && partyIdx >= 0 && sr.children[partyIdx]) {
          var bEl = sr.children[partyIdx].querySelector('b');
          var pTxt = (bEl ? bEl.textContent : sr.children[partyIdx].textContent || '').trim().toUpperCase();
          curPartyOk = !active || allowedPartiesUp.has(pTxt);
        }
        sr.classList.toggle('krito-gfilt-hidden-v1637', !curPartyOk);
      }

      if (GF.unit && matchedStores.length === 1 && Array.isArray(matchedStores[0].subStores) && theadRow) {
        var uMatch = matchedStores[0].subStores.find(function(u) { return String(u.store || '').trim().toUpperCase() === GF.unit.toUpperCase(); });
        if (uMatch) {
          var visCols = Array.from(theadRow.children).filter(function(th) { return !th.classList.contains('krito-col-hidden-v1626'); }).length || theadRow.children.length;
          var uDp = (Number(uMatch.mrp) || 0) > 0 ? (((Number(uMatch.disc) || 0) / Number(uMatch.mrp)) * 100).toFixed(2) : Number(uMatch.discPct || 0).toFixed(2);
          var uTr = document.createElement('tr');
          uTr.className = 'krito-gfilt-unit-row-v1637';
          uTr.innerHTML = '<td colspan="' + visCols + '" style="padding:9px 14px;white-space:normal;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">' +
              '<span>📍 <b>SELECTED UNIT: ' + esc37(uMatch.store) + '</b> <span style="color:#475569;">(' + esc37(matchedStores[0].party) + ' • Mgr: ' + esc37(uMatch.manager || matchedStores[0].manager || '-') + ')</span></span>' +
              '<span style="display:flex;gap:14px;flex-wrap:wrap;font-size:12px;">' +
                '<span>Qty: <b>' + fmtQ37(uMatch.qty) + '</b></span>' +
                '<span>Net Value: <b style="color:#0284c7;">' + fmtI37(uMatch.net) + '</b></span>' +
                '<span>MRP: <b>' + fmtI37(uMatch.mrp) + '</b></span>' +
                '<span>Dis %: <b style="color:#dc2626;">' + uDp + '%</b></span>' +
              '</span>' +
            '</div>' +
          '</td>';
          sBody.insertBefore(uTr, sBody.firstChild);
        }
      }
    }

    // C. Filter Date & Month Wise Report
    var dTbl = document.getElementById('kritoDateReportTableV1626');
    if (dTbl && mData && mData.daily && Array.isArray(mData.daily.r) && (GF.party || GF.cluster)) {
      var dBody = dTbl.querySelector('tbody');
      if (dBody) {
        var pDict = mData.daily.p || [];
        var cDict = mData.daily.c || [];
        var filtByIso = {};
        for (var dr = 0; dr < mData.daily.r.length; dr++) {
          var row = mData.daily.r[dr];
          var entries = Array.isArray(row[6]) ? row[6] : [];
          var matched = false;
          for (var e = 0; e < entries.length; e++) {
            var pe = entries[e];
            var pn = String(pDict[pe[0]] || '').trim().toUpperCase();
            var cn = String(cDict[pe[1]] || '').trim().toUpperCase();
            if (GF.cluster && cn !== GF.cluster.trim().toUpperCase()) continue;
            if (GF.party && !allowedPartiesUp.has(pn)) continue;
            matched = true; break;
          }
          if (matched) filtByIso[row[0]] = true;
        }
        var dRows = Array.from(dBody.children);
        var curDateOk = true;
        for (var k = 0; k < dRows.length; k++) {
          var drEl = dRows[k];
          if (drEl.classList.contains('total-row') || drEl.classList.contains('is-total-sub')) continue;
          if (!drEl.classList.contains('krito-type-subrow-v1631')) {
            var isoBtn = drEl.querySelector('[data-iso]');
            curDateOk = !!(isoBtn && filtByIso[isoBtn.getAttribute('data-iso')]);
          }
          drEl.classList.toggle('krito-gfilt-hidden-v1637', !curDateOk);
        }
      }
    } else if (dTbl && !active) {
      var hidD = dTbl.querySelectorAll('tr.krito-gfilt-hidden-v1637');
      for (var hd = 0; hd < hidD.length; hd++) hidD[hd].classList.remove('krito-gfilt-hidden-v1637');
    }

    // D. Sync Sell Thru / KPI's Panel
    if (typeof window.renderKritoReportsPanelV1631 === 'function') {
      window.renderKritoReportsPanelV1631();
    }
  }

  function applyGlobalFilterEverywhere37() {
    mountTopBannerGlobalFilterBar37();
    updateTopBannerFilteredStripAndPace37();
    applyGlobalFilterToTables37();
    renderPendingStoresSwitcherAndList37();
    if (!isAnyGlobalFilterActive37() && typeof window.applyAllMultiTypeTablesV1631 === 'function') {
      window.applyAllMultiTypeTablesV1631();
    }
  }
  window.applyGlobalFilterEverywhereV1637 = applyGlobalFilterEverywhere37;

  // =========================================================================
  // 4. PENDING STORES GREEN BOX: TERTIARY / STOCK + BRAND SWITCHER (PICS 4 & 5)
  // =========================================================================
  function findPendingCardV1637() {
    var divs = document.querySelectorAll('div, section');
    for (var i = 0; i < divs.length; i++) {
      var box = divs[i];
      if (box.classList.contains('krito-pending-cluster-wrap-v1623') || box.id === 'kritoPendSwBarV1637') continue;
      if (box.querySelector('table')) continue;
      var kids = Array.from(box.children);
      for (var k = 0; k < Math.min(3, kids.length); k++) {
        if ((kids[k].textContent || '').toUpperCase().indexOf('PENDING STORES') !== -1 && kids[k].id !== 'kritoPendSwBarV1637') {
          return { card: box, headEl: kids[k] };
        }
      }
    }
    return null;
  }

  function normPartyKey199(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  }
  function stripBrandKey200(s) {
    return String(s == null ? '' : s)
      .trim()
      .toUpperCase()
      .replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/g, '')
      .replace(/[^A-Z0-9]/g, '');
  }

  var FS_PROJ_200 = 'krito-8feb5';
  var FS_KEY_200  = 'AIzaSyA6mTlRGDuCcAYhxe10XzfXhv3JzETAxSw';
  var FS_COL_200  = 'krito_ba_sales';
  var FS_DOC_200  = 'CFG_PARTY_STATUS_V1644';
  var LS_ST_200   = 'krito_live_party_status_cache_v200';
  var CLOUD_STATUS_200 = { loaded: false, loading: false, map: {} };
  var LAST_RPT_CACHE_200 = {};

  function fsStatusUrl200() {
    return 'https://firestore.googleapis.com/v1/projects/' + FS_PROJ_200 + '/databases/(default)/documents/' + FS_COL_200 + '/' + encodeURIComponent(FS_DOC_200) + '?key=' + encodeURIComponent(FS_KEY_200);
  }
  function loadLocalStatusCache200() {
    try {
      var raw = localStorage.getItem(LS_ST_200);
      if (raw) {
        var obj = JSON.parse(raw);
        if (obj && typeof obj === 'object') return obj;
      }
    } catch (e) {}
    return {};
  }
  function saveLocalStatusCache200(map) {
    try { localStorage.setItem(LS_ST_200, JSON.stringify(map || {})); } catch (e) {}
  }
  CLOUD_STATUS_200.map = loadLocalStatusCache200();

  function syncMergedStatusesToPayload200() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return;
    if (!LIVE_PAYLOAD.pendingPartyStatuses || typeof LIVE_PAYLOAD.pendingPartyStatuses !== 'object') {
      LIVE_PAYLOAD.pendingPartyStatuses = {};
    }
    var m = CLOUD_STATUS_200.map || {};
    Object.keys(m).forEach(function(k) {
      var v = String(m[k] || '').trim();
      if (v) LIVE_PAYLOAD.pendingPartyStatuses[k] = v;
    });
  }

  function fetchCloudPartyStatuses200(force) {
    if (CLOUD_STATUS_200.loading) return;
    if (CLOUD_STATUS_200.loaded && !force) return;
    CLOUD_STATUS_200.loading = true;
    fetch(fsStatusUrl200() + '&_t=' + Date.now(), { cache: 'no-store' })
      .then(function(r) { return r.ok ? r.json() : null; })
      .then(function(j) {
        CLOUD_STATUS_200.loaded = true;
        var f = j && j.fields;
        if (f && f.statusesJson && f.statusesJson.stringValue) {
          try {
            var parsed = JSON.parse(f.statusesJson.stringValue);
            if (parsed && typeof parsed === 'object') {
              CLOUD_STATUS_200.map = parsed;
              saveLocalStatusCache200(parsed);
            }
          } catch (e) {}
        }
        syncMergedStatusesToPayload200();
        renderPendingStoresSwitcherAndList37();
      })
      .catch(function() { CLOUD_STATUS_200.loaded = true; })
      .finally(function() { CLOUD_STATUS_200.loading = false; });
  }

  function saveCloudPartyStatuses200(newMap) {
    CLOUD_STATUS_200.map = newMap || {};
    saveLocalStatusCache200(CLOUD_STATUS_200.map);
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
      LIVE_PAYLOAD.pendingPartyStatuses = Object.assign({}, CLOUD_STATUS_200.map);
    }
    return fetch(fsStatusUrl200(), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          statusesJson: { stringValue: JSON.stringify(CLOUD_STATUS_200.map) },
          updatedAt: { stringValue: new Date().toISOString() }
        }
      })
    }).then(function(r) {
      if (!r.ok) throw new Error('Firestore HTTP ' + r.status);
      return true;
    });
  }

  function getMergedStatusMap200() {
    var out = {};
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.pendingPartyStatuses && typeof LIVE_PAYLOAD.pendingPartyStatuses === 'object') {
      Object.keys(LIVE_PAYLOAD.pendingPartyStatuses).forEach(function(k) {
        var v = String(LIVE_PAYLOAD.pendingPartyStatuses[k] || '').trim();
        if (v) out[k] = v;
      });
    }
    Object.keys(CLOUD_STATUS_200.map || {}).forEach(function(k) {
      var v = String(CLOUD_STATUS_200.map[k] || '').trim();
      if (v) out[k] = v;
      else delete out[k];
    });
    return out;
  }

  function isClosedStatus200(st) {
    var u = String(st || '').trim().toUpperCase();
    if (!u || u === 'PENDING' || u === 'ACTIVE' || u === 'OPEN') return false;
    if (u.indexOf('TEMP') !== -1) return false;
    return (u.indexOf('CLOSED') !== -1 || u.indexOf('BAND') !== -1 || u.indexOf('SHUT') !== -1);
  }
  function isMarkedStatus200(st) {
    var u = String(st || '').trim().toUpperCase();
    return !!(u && u !== 'PENDING' && u !== 'ACTIVE' && u !== 'OPEN' && u !== 'NONE' && u !== '-');
  }

  function lookupPartyStatus200(partyName, brandName, statusMap) {
    if (!statusMap) return '';
    var pUp = String(partyName || '').trim().toUpperCase().replace(/\s+/g, ' ');
    var bUp = String(brandName || '').trim().toUpperCase();
    var pNorm = normPartyKey199(partyName);
    var pStrip = stripBrandKey200(partyName);
    var directKeys = [pUp + '||' + bUp, pUp];
    for (var i = 0; i < directKeys.length; i++) {
      if (statusMap[directKeys[i]]) return String(statusMap[directKeys[i]]).trim();
    }
    var keys = Object.keys(statusMap);
    for (var j = 0; j < keys.length; j++) {
      var rawK = keys[j];
      var parts = rawK.split('||');
      var kParty = parts[0] || '';
      var kBrand = (parts[1] || '').trim().toUpperCase();
      if (kBrand && bUp && kBrand !== bUp) continue;
      if (normPartyKey199(kParty) === pNorm || (pStrip && stripBrandKey200(kParty) === pStrip)) {
        return String(statusMap[rawK] || '').trim();
      }
    }
    return '';
  }

  function fmtDateNice200(rawDate) {
    var s = String(rawDate || '').trim();
    if (!s) return '';
    var MONS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    var m1 = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s);
    if (m1) {
      var mm = parseInt(m1[2], 10);
      if (mm >= 1 && mm <= 12) return String(parseInt(m1[3], 10)).padStart(2, '0') + ' ' + MONS[mm - 1] + ' ' + m1[1];
    }
    var m2 = /^(\d{1,2})[-\/](\d{1,2})[-\/](\d{2,4})/.exec(s);
    if (m2) {
      var mm2 = parseInt(m2[2], 10);
      var yy2 = m2[3].length === 2 ? ('20' + m2[3]) : m2[3];
      if (mm2 >= 1 && mm2 <= 12) return String(parseInt(m2[1], 10)).padStart(2, '0') + ' ' + MONS[mm2 - 1] + ' ' + yy2;
    }
    return s;
  }

  function toIsoSortable200(rawDate) {
    var s = String(rawDate || '').trim();
    var m1 = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s);
    if (m1) return m1[1] + '-' + String(m1[2]).padStart(2, '0') + '-' + String(m1[3]).padStart(2, '0');
    var m2 = /^(\d{1,2})[-\/](\d{1,2})[-\/](\d{2,4})/.exec(s);
    if (m2) {
      var yy = m2[3].length === 2 ? ('20' + m2[3]) : m2[3];
      return yy + '-' + String(m2[2]).padStart(2, '0') + '-' + String(m2[1]).padStart(2, '0');
    }
    return '';
  }

  function getLastReportMap200(typeKey, brand) {
    var ds = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey])
      ? LIVE_PAYLOAD.datasets[typeKey]
      : ((typeKey === 'TERTIARY' && typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.brands) ? LIVE_PAYLOAD.brands : null);
    var brMap = ds && ds[brand];
    if (!brMap || typeof brMap !== 'object') return {};

    var pKeys = Object.keys(brMap).filter(function(k) { return /^[A-Z]{3}-\d{4}$/.test(String(k).toUpperCase()); });
    var ready = !!(typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD._kritoAllShardsReady108);
    var cacheKey = typeKey + '||' + brand;
    var sig = pKeys.length + '|' + (ready ? '1' : '0') + '|' + ((typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.generatedAtIso) || '');
    if (LAST_RPT_CACHE_200[cacheKey] && LAST_RPT_CACHE_200[cacheKey].sig === sig) {
      return LAST_RPT_CACHE_200[cacheKey].map;
    }

    pKeys.sort(function(a, b) {
      var ma = /^([A-Z]{3})-(\d{4})$/.exec(String(a).toUpperCase());
      var mb = /^([A-Z]{3})-(\d{4})$/.exec(String(b).toUpperCase());
      var ya = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var yb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return yb - ya;
    });

    var map = {};
    for (var i = 0; i < pKeys.length; i++) {
      var mk = pKeys[i];
      var mo = brMap[mk];
      if (!mo || !Array.isArray(mo.stores)) continue;

      // Extract exact latest bill date per party inside this month from mo.daily
      var maxDateByParty = {};
      if (mo.daily && Array.isArray(mo.daily.r) && Array.isArray(mo.daily.p)) {
        var pDict = mo.daily.p;
        for (var dr = 0; dr < mo.daily.r.length; dr++) {
          var row = mo.daily.r[dr];
          var iso = toIsoSortable200(row && row[0]);
          if (!iso) continue;
          var ents = Array.isArray(row[6]) ? row[6] : [];
          for (var ei = 0; ei < ents.length; ei++) {
            var pName = pDict[ents[ei][0]];
            if (!pName) continue;
            var pkNorm = normPartyKey199(pName);
            if (!maxDateByParty[pkNorm] || iso > maxDateByParty[pkNorm]) {
              maxDateByParty[pkNorm] = iso;
            }
          }
        }
      }

      for (var si = 0; si < mo.stores.length; si++) {
        var st = mo.stores[si];
        if (!st || !st.party) continue;
        var nk = normPartyKey199(st.party);
        if (map[nk]) continue;
        var bestIso = maxDateByParty[nk] || '';
        var lbl = bestIso ? fmtDateNice200(bestIso) : mk;
        map[nk] = { month: mk, dateLbl: lbl, lastUpd: String(st.lastUpd || '').trim() };
      }
    }

    LAST_RPT_CACHE_200[cacheKey] = { sig: sig, map: map };
    return map;
  }

  function ensurePendV200Css() {
    if (document.getElementById('kritoPendV200Css')) return;
    var st = document.createElement('style');
    st.id = 'kritoPendV200Css';
    st.textContent =
      '.kpend200-meta{display:block;margin-top:3px;font-size:10px;font-weight:700;color:#64748b;}' +
      '.kpend200-meta.is-old{color:#b45309;}' +
      '.kpend200-meta.is-none{color:#dc2626;}' +
      '.kpend200-mgr-btn{margin-left:auto;padding:5px 11px;border-radius:7px;border:1px solid #818cf8;background:#4f46e5;color:#fff;font-size:11px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;}' +
      '.kpend200-mgr-btn:hover{background:#4338ca;}' +
      '.kpend200-modal-bg{position:fixed;inset:0;z-index:2147482500;background:rgba(15,23,42,.75);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:12px;font-family:system-ui,-apple-system,Segoe UI,sans-serif;}' +
      '.kpend200-modal{width:100%;max-width:740px;max-height:88vh;background:#fff;border-radius:14px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(0,0,0,.45);border:1px solid #cbd5e1;}' +
      '.kpend200-mhd{background:linear-gradient(135deg,#0f172a,#312e81);color:#fff;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:8px;}' +
      '.kpend200-mbd{padding:12px 16px;overflow-y:auto;flex:1;background:#f8fafc;}' +
      '.kpend200-mft{padding:10px 16px;background:#fff;border-top:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}' +
      '.kpend200-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;flex-wrap:wrap;}' +
      '.kpend200-sel{padding:5px 9px;border-radius:7px;border:1.5px solid #cbd5e1;font-size:11.5px;font-weight:700;background:#fff;color:#0f172a;cursor:pointer;}';
    document.head.appendChild(st);
  }

  function openPartyStatusModal200(brandName, typeKey, allPendingItems, lastRptMap) {
    ensurePendV200Css();
    var old = document.getElementById('kritoPartyStatusModal200');
    if (old) old.remove();

    var statusMap = getMergedStatusMap200();
    var bUp = String(brandName || '').trim().toUpperCase();
    var listMap = {};
    (allPendingItems || []).forEach(function(it) {
      if (!it || !it.party) return;
      var nk = normPartyKey199(it.party);
      if (!listMap[nk]) {
        listMap[nk] = {
          party: String(it.party).trim(),
          mgr: String(it.cluster || it.subCluster || it.manager || 'Unassigned').trim(),
          st: lookupPartyStatus200(it.party, brandName, statusMap) || 'Active'
        };
      }
    });
    // Also include any party for this brand already marked in statusMap (so user can un-close it anytime!)
    Object.keys(statusMap).forEach(function(rawK) {
      var parts = rawK.split('||');
      var kp = (parts[0] || '').trim();
      var kb = (parts[1] || '').trim().toUpperCase();
      if (!kp || (kb && kb !== bUp)) return;
      var nk = normPartyKey199(kp);
      if (!listMap[nk]) {
        listMap[nk] = { party: kp, mgr: 'Marked', st: String(statusMap[rawK] || '').trim() || 'Active' };
      }
    });

    var rows = Object.values(listMap).sort(function(a, b) {
      return a.mgr.localeCompare(b.mgr) || a.party.localeCompare(b.party);
    });

    var wrap = document.createElement('div');
    wrap.id = 'kritoPartyStatusModal200';
    wrap.className = 'kpend200-modal-bg';
    wrap.innerHTML =
      '<div class="kpend200-modal">' +
        '<div class="kpend200-mhd">' +
          '<div>' +
            '<div style="font-size:14.5px;font-weight:900;">\uD83C\uDFF7\uFE0F Party Status Manager \u2014 ' + esc37(brandName) + ' (' + esc37(typeKey) + ')</div>' +
            '<div style="font-size:11px;color:#cbd5e1;font-weight:600;margin-top:2px;">Closed / Band stores hide ho jayenge \u2022 Instant Cloud Sync (Firestore)</div>' +
          '</div>' +
          '<button type="button" id="kp200CloseX" style="padding:4px 10px;border-radius:7px;border:none;background:#e2e8f0;color:#0f172a;font-weight:900;cursor:pointer;">\u2715</button>' +
        '</div>' +
        '<div class="kpend200-mbd">' +
          '<input type="text" id="kp200Search" placeholder="Search party or cluster..." style="width:100%;box-sizing:border-box;padding:8px 11px;border-radius:8px;border:1.5px solid #cbd5e1;font-size:12px;font-weight:600;margin-bottom:10px;">' +
          '<div id="kp200List"></div>' +
        '</div>' +
        '<div class="kpend200-mft">' +
          '<span id="kp200Msg" style="font-size:11.5px;font-weight:800;color:#475569;">Dropdown change karte hi live cloud par save ho jayega.</span>' +
          '<button type="button" id="kp200CloseBtn" style="padding:7px 14px;border-radius:8px;border:none;background:#0f172a;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">Done</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);

    var opts = ['Active', 'Closed / Band', 'Temporarily Closed', 'No Sale', 'Hold'];
    function renderRows(qStr) {
      var q = String(qStr || '').trim().toLowerCase();
      var listEl = wrap.querySelector('#kp200List');
      var vis = rows.filter(function(r) {
        return !q || r.party.toLowerCase().indexOf(q) !== -1 || r.mgr.toLowerCase().indexOf(q) !== -1;
      });
      if (!vis.length) {
        listEl.innerHTML = '<div style="padding:18px;text-align:center;color:#64748b;font-size:12px;font-weight:700;">Koi party match nahi hui.</div>';
        return;
      }
      listEl.innerHTML = vis.map(function(r) {
        var lr = lastRptMap[normPartyKey199(r.party)];
        var lrTxt = lr ? ('Last Report: ' + lr.dateLbl + (lr.dateLbl !== lr.month ? (' (' + lr.month + ')') : '')) : 'Last Report: No Data';
        var skey = r.party.trim().toUpperCase().replace(/\s+/g, ' ') + '||' + bUp;
        return '<div class="kpend200-row">' +
          '<div style="min-width:240px;flex:1;">' +
            '<div style="font-size:12px;font-weight:800;color:#0f172a;">' + esc37(r.party) + '</div>' +
            '<div style="font-size:10.5px;font-weight:700;color:#64748b;margin-top:2px;">Cluster: ' + esc37(r.mgr) + ' \u2022 ' + esc37(lrTxt) + '</div>' +
          '</div>' +
          '<select class="kpend200-sel" data-skey="' + esc37(skey) + '" data-party="' + esc37(r.party) + '">' +
            opts.map(function(op) {
              var sel = (r.st.toUpperCase() === op.toUpperCase()) ? ' selected' : '';
              return '<option value="' + esc37(op) + '"' + sel + '>' + esc37(op === 'Active' ? 'Active (Pending)' : op) + '</option>';
            }).join('') +
          '</select>' +
        '</div>';
      }).join('');

      listEl.querySelectorAll('.kpend200-sel').forEach(function(selEl) {
        selEl.onchange = function() {
          var sk = selEl.getAttribute('data-skey');
          var pt = selEl.getAttribute('data-party');
          var val = selEl.value;
          var nextMap = Object.assign({}, getMergedStatusMap200());
          // Clean any old matching keys for same party+brand
          var pNorm = normPartyKey199(pt);
          Object.keys(nextMap).forEach(function(k) {
            var ps = k.split('||');
            var kb = (ps[1] || '').trim().toUpperCase();
            if ((!kb || kb === bUp) && normPartyKey199(ps[0] || '') === pNorm) {
              delete nextMap[k];
            }
          });
          if (val !== 'Active') nextMap[sk] = val;
          rows.forEach(function(rr) { if (normPartyKey199(rr.party) === pNorm) rr.st = val; });

          var msgEl = wrap.querySelector('#kp200Msg');
          if (msgEl) { msgEl.style.color = '#4338ca'; msgEl.textContent = '\u23F3 Saving ' + pt + ' -> ' + val + ' to Cloud...'; }
          saveCloudPartyStatuses200(nextMap).then(function() {
            if (msgEl) { msgEl.style.color = '#059669'; msgEl.textContent = '\u2705 Saved Live: ' + pt + ' -> ' + val + '!'; }
            renderPendingStoresSwitcherAndList37();
          }).catch(function(err) {
            if (msgEl) { msgEl.style.color = '#b91c1c'; msgEl.textContent = '\u26A0\uFE0F Saved locally (Cloud error: ' + (err.message || err) + ')'; }
            renderPendingStoresSwitcherAndList37();
          });
        };
      });
    }

    renderRows('');
    wrap.querySelector('#kp200Search').addEventListener('input', function(ev) { renderRows(ev.target.value); });
    wrap.querySelector('#kp200CloseX').onclick = wrap.querySelector('#kp200CloseBtn').onclick = function() { wrap.remove(); };
    wrap.onclick = function(ev) { if (ev.target === wrap) wrap.remove(); };
  }

  function resolvePendingPeriodObj199(typeKey, brand) {
    var curPk = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    var direct = getPeriodObj37(typeKey, brand, curPk);
    if (direct && (Array.isArray(direct.pending) || Array.isArray(direct.stores))) {
      return { obj: direct, period: curPk, fallback: false };
    }
    var ds = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey])
      ? LIVE_PAYLOAD.datasets[typeKey]
      : ((typeKey === 'TERTIARY' && typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.brands) ? LIVE_PAYLOAD.brands : null);
    var brMap = ds && ds[brand];
    if (!brMap || typeof brMap !== 'object') return { obj: null, period: curPk, fallback: false };

    var pKeys = Object.keys(brMap).filter(function(k) { return /^[A-Z]{3}-\d{4}$/.test(String(k).toUpperCase()); });
    if (!pKeys.length) pKeys = Object.keys(brMap);
    pKeys.sort(function(a, b) {
      var ma = /^([A-Z]{3})-(\d{4})$/.exec(String(a).toUpperCase());
      var mb = /^([A-Z]{3})-(\d{4})$/.exec(String(b).toUpperCase());
      if (ma && mb) {
        var ya = parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0);
        var yb = parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0);
        return yb - ya;
      }
      return String(b).localeCompare(String(a));
    });
    for (var i = 0; i < pKeys.length; i++) {
      var cand = brMap[pKeys[i]];
      if (cand && (Array.isArray(cand.pending) || Array.isArray(cand.stores))) {
        return { obj: cand, period: pKeys[i], fallback: pKeys[i] !== curPk };
      }
    }
    return { obj: null, period: curPk, fallback: false };
  }

  function renderPendingStoresSwitcherAndList37() {
    ensurePendV200Css();
    if (!CLOUD_STATUS_200.loaded && !CLOUD_STATUS_200.loading) {
      fetchCloudPartyStatuses200(false);
    }
    syncMergedStatusesToPayload200();

    var found = findPendingCardV1637();
    if (!found || !found.card) return;

    var lnk = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) ? ACTIVE_LINK : null;
    var allowedTypesRaw = (lnk && Array.isArray(lnk.dataTypes) && lnk.dataTypes.length > 0) ? lnk.dataTypes : ['TERTIARY', 'STOCK'];
    var pendTypes = ['TERTIARY', 'STOCK'].filter(function(t) { return allowedTypesRaw.indexOf(t) !== -1; });
    if (pendTypes.length === 0) pendTypes = ['TERTIARY'];

    var dsRoot = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets) ? LIVE_PAYLOAD.datasets : {};
    var dynBrandsSet = {};
    pendTypes.forEach(function(tk) {
      Object.keys(dsRoot[tk] || {}).forEach(function(b) { if (b) dynBrandsSet[b] = true; });
    });
    var allowedBrands = (lnk && Array.isArray(lnk.brands) && lnk.brands.length > 0)
      ? lnk.brands
      : (Object.keys(dynBrandsSet).length > 0 ? Object.keys(dynBrandsSet).sort() : ['ARROW', 'FLYING MACHINE', 'BENSHERMAN']);

    if (!PEND_STATE.manual) {
      var pageType = (typeof ACTIVE_DATA_TYPE !== 'undefined') ? ACTIVE_DATA_TYPE : 'TERTIARY';
      PEND_STATE.typeKey = (pendTypes.indexOf(pageType) !== -1) ? pageType : pendTypes[0];
      PEND_STATE.brand = (typeof ACTIVE_BRAND !== 'undefined' && allowedBrands.indexOf(ACTIVE_BRAND) !== -1) ? ACTIVE_BRAND : allowedBrands[0];
    } else {
      if (pendTypes.indexOf(PEND_STATE.typeKey) === -1) PEND_STATE.typeKey = pendTypes[0];
      if (allowedBrands.indexOf(PEND_STATE.brand) === -1) PEND_STATE.brand = allowedBrands[0];
    }

    var swBar = document.getElementById('kritoPendSwBarV1637');
    if (!swBar || !found.card.contains(swBar)) {
      if (swBar) swBar.remove();
      swBar = document.createElement('div');
      swBar.id = 'kritoPendSwBarV1637';
      swBar.className = 'krito-pend-sw-bar-v1637';
      found.card.insertBefore(swBar, found.card.firstChild);
    }

    var typeBtnsHtml = pendTypes.map(function(tk) {
      var on = (PEND_STATE.typeKey === tk);
      return '<button type="button" class="krito-pend-type-btn-v1637' + (on ? ' is-on' : '') + '" data-pend-type-v1637="' + tk + '">' + (tk === 'TERTIARY' ? '\uD83D\uDD25 Tertiary Data' : '\uD83D\uDCE6 Stock Data') + '</button>';
    }).join('');

    var brandBtnsHtml = allowedBrands.map(function(br) {
      var on = (PEND_STATE.brand === br);
      return '<button type="button" class="krito-pend-brand-btn-v1637' + (on ? ' is-on' : '') + '" data-pend-brand-v1637="' + esc37(br) + '">' + esc37(br) + '</button>';
    }).join('');

    swBar.innerHTML =
      '<div class="krito-pend-sw-row-v1637" style="width:100%;align-items:center;">' + typeBtnsHtml +
        '<button type="button" id="kritoPendMgrBtn200" class="kpend200-mgr-btn">\uD83C\uDFF7\uFE0F Manage Party Status</button>' +
      '</div>' +
      '<div class="krito-pend-sw-row-v1637">' + brandBtnsHtml + '</div>';

    var resolved = resolvePendingPeriodObj199(PEND_STATE.typeKey, PEND_STATE.brand);
    var pObj = resolved.obj;
    var usedPeriod = resolved.period || '';
    var shardsLoading = !!(typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD._kritoSplitV1686 && !LIVE_PAYLOAD._kritoAllShardsReady108);

    var uploadedNorm = {};
    if (pObj && Array.isArray(pObj.stores)) {
      for (var si = 0; si < pObj.stores.length; si++) {
        var sp = pObj.stores[si] && pObj.stores[si].party;
        if (sp) uploadedNorm[normPartyKey199(sp)] = true;
      }
    }

    var allPendingRaw = (pObj && Array.isArray(pObj.pending)) ? pObj.pending.filter(function(it) {
      if (!it || !it.party) return false;
      return !uploadedNorm[normPartyKey199(it.party)];
    }) : [];

    var pendingArr = allPendingRaw.slice();
    if (GF.cluster) {
      var cUp = GF.cluster.trim().toUpperCase();
      pendingArr = pendingArr.filter(function(it) {
        return String(it.cluster || it.subCluster || it.manager || 'Unassigned').trim().toUpperCase() === cUp;
      });
    }

    var statusMap = getMergedStatusMap200();
    var lastRptMap = getLastReportMap200(PEND_STATE.typeKey, PEND_STATE.brand);

    var mgrBtn = document.getElementById('kritoPendMgrBtn200');
    if (mgrBtn) {
      mgrBtn.onclick = function(ev) {
        ev.preventDefault(); ev.stopPropagation();
        openPartyStatusModal200(PEND_STATE.brand, PEND_STATE.typeKey, allPendingRaw, lastRptMap);
      };
    }

    var truePendingCount = 0;
    var statusSummaryCounts = {};
    var visiblePending = [];
    for (var pi = 0; pi < pendingArr.length; pi++) {
      var pit = pendingArr[pi];
      var pst = lookupPartyStatus200(pit.party, PEND_STATE.brand, statusMap);
      if (isMarkedStatus200(pst)) {
        statusSummaryCounts[pst] = (statusSummaryCounts[pst] || 0) + 1;
      }
      if (isClosedStatus200(pst)) continue;
      if (!isMarkedStatus200(pst)) truePendingCount++;
      visiblePending.push({ item: pit, st: pst });
    }

    var typeNice = (PEND_STATE.typeKey === 'STOCK') ? 'STOCK DATA' : 'TERTIARY DATA';
    var periodTag = usedPeriod ? (' \u2022 ' + usedPeriod) : '';
    if (found.headEl) {
      found.headEl.innerHTML = '\u23F3 PENDING STORES (' + truePendingCount + ' Stores Not Uploaded Yet) <span style="font-size:11px;font-weight:800;color:#4f46e5;margin-left:6px;">[' + esc37(PEND_STATE.brand) + ' \u2022 ' + typeNice + esc37(periodTag) + ']</span>';
    }

    // Render Status Summary bar cleanly right after heading
    var sumBar = found.card.querySelector('#kritoPendStatusSumBarV1670');
    var sumKeys = Object.keys(statusSummaryCounts).sort();
    if (sumKeys.length > 0 && found.headEl) {
      if (!sumBar) {
        sumBar = document.createElement('div');
        sumBar.id = 'kritoPendStatusSumBarV1670';
        sumBar.className = 'kpend70-sumbar';
        found.headEl.insertAdjacentElement('afterend', sumBar);
      }
      sumBar.innerHTML = '<span>\uD83D\uDCCA Status Summary:</span>' + sumKeys.map(function(st) {
        var u = st.toUpperCase();
        var cls = 'kpend70-chip' + (isClosedStatus200(st) ? ' is-closed' : (u.indexOf('NO SALE') !== -1 ? ' is-nosale' : (u.indexOf('TEMP') !== -1 ? ' is-temp' : '')));
        var ico = isClosedStatus200(st) ? '\uD83D\uDEAB ' : (u.indexOf('NO SALE') !== -1 ? '\uD83D\uDFE1 ' : (u.indexOf('TEMP') !== -1 ? '\uD83D\uDD34 ' : '\uD83C\uDFF7\uFE0F '));
        return '<span class="' + cls + '">' + ico + esc37(st) + ': ' + statusSummaryCounts[st] + '</span>';
      }).join('');
    } else if (sumBar) {
      sumBar.remove();
    }

    var oldWrap = found.card.querySelector('.krito-pending-cluster-wrap-v1623') || (found.headEl ? found.headEl.nextElementSibling : null);
    if (oldWrap && oldWrap.id === 'kritoPendStatusSumBarV1670') {
      oldWrap = oldWrap.nextElementSibling;
    }
    var newWrap = document.createElement('div');
    newWrap.className = 'krito-pending-cluster-wrap-v1623';

    if (!pObj && shardsLoading) {
      newWrap.innerHTML = '<div style="background:#eef2ff;border:1px solid #c7d2fe;color:#3730a3;border-radius:8px;padding:12px;text-align:center;font-size:12px;font-weight:800;">\u23F3 Loading ' + esc37(PEND_STATE.brand) + ' (' + typeNice + ') data shard...</div>';
      setTimeout(renderPendingStoresSwitcherAndList37, 800);
    } else if (!pObj) {
      newWrap.innerHTML = '<div style="background:#fffbeb;border:1px solid #fde68a;color:#92400e;border-radius:8px;padding:12px;text-align:center;font-size:12px;font-weight:800;">\u2139\uFE0F No ' + typeNice + ' period data available yet for ' + esc37(PEND_STATE.brand) + '.</div>';
    } else if (visiblePending.length === 0) {
      newWrap.innerHTML = '<div style="background:#ecfdf5;border:1px solid #86efac;color:#166534;border-radius:8px;padding:12px;text-align:center;font-size:12px;font-weight:800;">\uD83C\uDF89 All Active Stores Uploaded for ' + esc37(PEND_STATE.brand) + ' (' + typeNice + esc37(periodTag) + ')!</div>';
    } else {
      var cMap = {};
      for (var i = 0; i < visiblePending.length; i++) {
        var entry = visiblePending[i];
        var item = entry.item;
        var cName = String(item.cluster || item.subCluster || item.manager || 'Unassigned').trim() || 'Unassigned';
        var ck = cName.toUpperCase();
        if (!cMap[ck]) cMap[ck] = { label: ck, stores: [], pendCnt: 0, markCnt: 0 };
        cMap[ck].stores.push({ party: String(item.party || '').trim(), st: entry.st });
        if (isMarkedStatus200(entry.st)) cMap[ck].markCnt++;
        else cMap[ck].pendCnt++;
      }
      Object.keys(cMap).sort(function(a, b) {
        if (a === 'UNASSIGNED') return 1;
        if (b === 'UNASSIGNED') return -1;
        return a.localeCompare(b);
      }).forEach(function(ck) {
        var grp = cMap[ck];
        grp.stores.sort(function(a, b) { return a.party.localeCompare(b.party); });
        var cCard = document.createElement('div');
        cCard.className = 'krito-pending-cluster-card-v1623';
        var cntLbl = grp.pendCnt + ' Pending' + (grp.markCnt > 0 ? (' \u2022 ' + grp.markCnt + ' Status') : '');
        cCard.innerHTML =
          '<div class="krito-pending-cluster-head-v1623">' +
            '<span class="krito-pending-cluster-title-v1623">\uD83D\uDCCD CLUSTER: ' + esc37(grp.label) + '</span>' +
            '<span class="krito-pending-cluster-count-v1623">' + esc37(cntLbl) + '</span>' +
          '</div>' +
          '<div class="krito-pending-cluster-grid-v1623">' +
            grp.stores.map(function(so) {
              var s = so.party;
              var st = so.st;
              var marked = isMarkedStatus200(st);
              var isTemp = marked && st.toUpperCase().indexOf('TEMP') !== -1;
              var stTag = marked ? ('<span class="kpend70-st-tag' + (isTemp ? ' is-temp' : '') + '">' + esc37(st) + '</span>') : '';
              var lr = lastRptMap[normPartyKey199(s)];
              var lrHtml = lr
                ? ('<span class="kpend200-meta is-old">\uD83D\uDCC5 Last Report: ' + esc37(lr.dateLbl) + (lr.dateLbl !== lr.month ? (' (' + esc37(lr.month) + ')') : '') + '</span>')
                : ('<span class="kpend200-meta is-none">\uD83D\uDCC5 Last Report: ' + (shardsLoading ? 'Checking...' : 'Never Uploaded') + '</span>');
              return '<div class="krito-pending-store-pill-v1623' + (marked ? ' kpend70-marked-pill' : '') + '" data-orig-party-v1670="' + esc37(s) + '" title="' + esc37(s + ' (' + grp.label + ')') + '">' +
                '<div>\u2022 ' + esc37(s) + stTag + '</div>' +
                lrHtml +
              '</div>';
            }).join('') +
          '</div>';
        newWrap.appendChild(cCard);
      });
    }

    if (oldWrap) oldWrap.replaceWith(newWrap);
    else found.card.appendChild(newWrap);

    if (shardsLoading) {
      if (!window._kritoPendShardTimer200) {
        window._kritoPendShardTimer200 = setTimeout(function() {
          window._kritoPendShardTimer200 = 0;
          renderPendingStoresSwitcherAndList37();
        }, 1200);
      }
    }
  }
  window.renderPendingStoresSwitcherAndListV1637 = renderPendingStoresSwitcherAndList37;

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var ptBtn = t.closest('[data-pend-type-v1637]');
    if (ptBtn) {
      ev.preventDefault(); ev.stopPropagation();
      PEND_STATE.manual = true;
      PEND_STATE.typeKey = ptBtn.getAttribute('data-pend-type-v1637') || 'TERTIARY';
      renderPendingStoresSwitcherAndList37();
      return;
    }
    var pbBtn = t.closest('[data-pend-brand-v1637]');
    if (pbBtn) {
      ev.preventDefault(); ev.stopPropagation();
      PEND_STATE.manual = true;
      PEND_STATE.brand = pbBtn.getAttribute('data-pend-brand-v1637') || '';
      renderPendingStoresSwitcherAndList37();
      return;
    }
    if (t.closest('[data-mtype-key-v1631]') || t.closest('[data-krito-tab-v1626]')) {
      setTimeout(applyGlobalFilterToTables37, 40);
    }
  }, true);

  function runAllV1637A() {
    mountTopBannerGlobalFilterBar37();
    updateTopBannerFilteredStripAndPace37();
    applyGlobalFilterToTables37();
    renderPendingStoresSwitcherAndList37();
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1637A) {
    var _origRender37A = window.renderApp;
    window.renderApp = function() {
      PEND_STATE.manual = false;
      var res = _origRender37A.apply(this, arguments);
      runAllV1637A();
      return res;
    };
    window.renderApp._v1637A = true;
  }

  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v1637A) {
    var _origUpdate37A = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      var res = _origUpdate37A.apply(this, arguments);
      applyGlobalFilterToTables37();
      return res;
    };
    window.updateStoreTableBodyOnly._v1637A = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    runAllV1637A();
  }

})();

/* ===== BLOCK S020_installDateWiseEverywhereAndSellThruKpiUpgradesV1637B ===== */
(function installDateWiseEverywhereAndSellThruKpiUpgradesV1637B() {

  if (window._kritoDateWiseAndReportsV1637BInstalled) return;
  window._kritoDateWiseAndReportsV1637BInstalled = true;

  var css = [
    '.krito-th-dw-v1637{text-align:center !important;white-space:nowrap !important;}',
    '.krito-td-dw-v1637{text-align:center !important;white-space:nowrap !important;vertical-align:middle !important;}',
    '.krito-dw-btn-v1637{display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:2px 9px;border-radius:99px;border:1px solid #10b981;background:#ecfdf5;color:#047857;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;line-height:1.35;}',
    '.krito-dw-btn-v1637:hover{background:#10b981;color:#ffffff;}',
    '.krito-dw-ico-v1637{font-weight:900;font-size:12px;line-height:1;}',

    /* Full Screen Mode for Sell Thru & KPI's Report Card */
    '#kritoReportsPanelV1631.krito-rep-fullscreen-v1637{position:fixed !important;inset:0 !important;width:100vw !important;height:100vh !important;max-width:none !important;max-height:none !important;margin:0 !important;border-radius:0 !important;z-index:99992 !important;display:flex !important;flex-direction:column !important;overflow:hidden !important;box-sizing:border-box !important;}',
    '#kritoReportsPanelV1631.krito-rep-fullscreen-v1637 .table-scroll{flex:1 1 auto !important;max-height:none !important;height:auto !important;}',

    /* Top-most z-index for nested Unit-Wise & Date-Wise Popups */
    '#kritoDateUnitPopupRootV1637 .fs-modal-backdrop{z-index:100030 !important;}',
    '#kritoDateWiseDrillModalRootV1637 .fs-modal-backdrop{z-index:100045 !important;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoDateWiseAndReportsCssV1637B';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var unitRepModalRoot = document.getElementById('kritoDateUnitPopupRootV1637');
  if (!unitRepModalRoot) {
    unitRepModalRoot = document.createElement('div');
    unitRepModalRoot.id = 'kritoDateUnitPopupRootV1637';
    document.body.appendChild(unitRepModalRoot);
  }

  var dateDrillRoot = document.getElementById('kritoDateWiseDrillModalRootV1637');
  if (!dateDrillRoot) {
    dateDrillRoot = document.createElement('div');
    dateDrillRoot.id = 'kritoDateWiseDrillModalRootV1637';
    document.body.appendChild(dateDrillRoot);
  }

  var REP_FULLSCREEN = false;
  var dwColWasHiddenV1637 = false;
  var UNIT_REP_MODAL = { open: false, kind: 'SELL_THRU', party: '', search: '', openAttrKey: '' };
  var DATE_DRILL_MODAL = { open: false, mode: 'STANDARD', typeKey: 'TERTIARY', scope: 'PARTY', party: '', unit: '', cluster: '', search: '' };

  function esc37B(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ37B(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI37B(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtDec37B(v) {
    var n = Number(v);
    return isFinite(n) ? n.toFixed(2) : '0.00';
  }

  function sellThruBadge37B(tert, base) {
    if (!base || base <= 0) return '<span style="color:#94a3b8;font-weight:700;">-</span>';
    var pct = (tert / base) * 100;
    var cls = pct >= 60 ? 'krito-st-hi' : (pct >= 30 ? 'krito-st-mid' : 'krito-st-lo');
    return '<span class="krito-st-pct-v1631 ' + cls + '">' + pct.toFixed(1) + '%</span>';
  }

  function getPeriodObj37B(typeKey, periodOpt) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      var pk = periodOpt || (typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '');
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[br] && ds[br][pk]) return ds[br][pk];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br] && LIVE_PAYLOAD.brands[br][pk]) {
        return LIVE_PAYLOAD.brands[br][pk];
      }
      return null;
    } catch (e) { return null; }
  }

  function getPinnedHeaders37B() {
    var out = [];
    var tb = document.getElementById('liveStoreTbody');
    var tbl = tb ? tb.closest('table') : null;
    var tr = tbl ? tbl.querySelector('thead tr') : null;
    if (tr) {
      for (var i = 0; i < tr.children.length; i++) {
        var th = tr.children[i];
        var txt = th.textContent || '';
        var raw = (th.getAttribute('data-orig-title-v1624') || txt).replace(/📌|❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
        if (txt.indexOf('📌') !== -1 || raw.indexOf('Master_') === 0) out.push(raw);
      }
    }
    return out;
  }

  function getCaseEntry37B(mapObj, key) {
    if (!mapObj || !key) return null;
    if (mapObj[key]) return mapObj[key];
    var up = String(key).trim().toUpperCase();
    var ks = Object.keys(mapObj);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return mapObj[ks[i]];
    }
    return null;
  }

  function sumAttrMap37B(valMap) {
    if (!valMap || typeof valMap !== 'object') return { qty: 0, count: 0, entries: [] };
    var sum = 0, entries = [];
    Object.keys(valMap).forEach(function(v) {
      var q = Number(valMap[v]) || 0;
      if (q === 0) return;
      sum += q;
      entries.push({ val: v, qty: q });
    });
    entries.sort(function(a, b) { return b.qty - a.qty; });
    return { qty: sum, count: entries.length, entries: entries };
  }

  function findStoreObj37B(pData, partyName) {
    if (!pData || !Array.isArray(pData.stores) || !partyName) return null;
    var up = String(partyName).trim().toUpperCase();
    for (var i = 0; i < pData.stores.length; i++) {
      if (pData.stores[i] && String(pData.stores[i].party || '').trim().toUpperCase() === up) return pData.stores[i];
    }
    return null;
  }

  function countPartyDatesInDaily37B(pData, partyName, clusterName) {
    if (!pData || !pData.daily || !Array.isArray(pData.daily.r)) return 0;
    var pDict = pData.daily.p || [];
    var cDict = pData.daily.c || [];
    var pUp = String(partyName || '').trim().toUpperCase();
    var cUp = String(clusterName || '').trim().toUpperCase();
    var cnt = 0;
    for (var i = 0; i < pData.daily.r.length; i++) {
      var entries = Array.isArray(pData.daily.r[i][6]) ? pData.daily.r[i][6] : [];
      var hit = false;
      for (var j = 0; j < entries.length; j++) {
        var pe = entries[j];
        if (pUp && String(pDict[pe[0]] || '').trim().toUpperCase() === pUp) { hit = true; break; }
        if (!pUp && cUp && String(cDict[pe[1]] || '').trim().toUpperCase() === cUp) { hit = true; break; }
      }
      if (hit) cnt++;
    }
    return cnt;
  }

  function extractEntityDailyRows37B(pData, partyName, clusterName, unitName) {
    var out = { rows: [], usedPartyFallbackForUnit: false };
    if (!pData) return out;

    if (unitName && pData.unitDaily && Array.isArray(pData.unitDaily.r)) {
      var uKeyUp = (String(partyName || '').trim() + '||' + String(unitName || '').trim()).toUpperCase();
      var uList = pData.unitDaily.u || [];
      var targetUIdx = -1;
      for (var ui = 0; ui < uList.length; ui++) {
        if (String(uList[ui] || '').trim().toUpperCase() === uKeyUp) { targetUIdx = ui; break; }
      }
      if (targetUIdx >= 0) {
        for (var r = 0; r < pData.unitDaily.r.length; r++) {
          var dr = pData.unitDaily.r[r];
          var ents = Array.isArray(dr[2]) ? dr[2] : [];
          for (var e = 0; e < ents.length; e++) {
            if (ents[e][0] === targetUIdx) {
              out.rows.push({
                iso: dr[0], label: dr[1],
                qty: Number(ents[e][1]) || 0, net: Number(ents[e][2]) || 0,
                mrp: Number(ents[e][3]) || 0, disc: Number(ents[e][4]) || 0,
                bills: Number(ents[e][5]) || 0
              });
              break;
            }
          }
        }
        return out;
      }
    }

    if (unitName) out.usedPartyFallbackForUnit = true;
    if (!pData.daily || !Array.isArray(pData.daily.r)) return out;
    var pDict = pData.daily.p || [];
    var cDict = pData.daily.c || [];
    var pUp = String(partyName || '').trim().toUpperCase();
    var cUp = String(clusterName || '').trim().toUpperCase();

    for (var i = 0; i < pData.daily.r.length; i++) {
      var row = pData.daily.r[i];
      var entries = Array.isArray(row[6]) ? row[6] : [];
      var q = 0, n = 0, m = 0, d = 0, matched = false;
      for (var j = 0; j < entries.length; j++) {
        var pe = entries[j];
        var ok = pUp
          ? (String(pDict[pe[0]] || '').trim().toUpperCase() === pUp)
          : (cUp && String(cDict[pe[1]] || '').trim().toUpperCase() === cUp);
        if (ok) {
          matched = true;
          q += Number(pe[2]) || 0; n += Number(pe[3]) || 0;
          m += Number(pe[4]) || 0; d += Number(pe[5]) || 0;
        }
      }
      if (matched) out.rows.push({ iso: row[0], label: row[1], qty: q, net: n, mrp: m, disc: d, bills: 0 });
    }
    return out;
  }

  // =========================================================================
  // 1. FULL-SCREEN DATE-WISE DRILLDOWN POPUP (STORE, UNIT, SELL THRU & KPI'S)
  // =========================================================================
  window.closeDateDrillModalV1637 = function() {
    DATE_DRILL_MODAL.open = false;
    dateDrillRoot.innerHTML = '';
  };

  function openDateDrillModalV1637(opts) {
    DATE_DRILL_MODAL = {
      open: true,
      mode: opts.mode || 'STANDARD',
      typeKey: opts.typeKey || (typeof ACTIVE_DATA_TYPE !== 'undefined' ? ACTIVE_DATA_TYPE : 'TERTIARY'),
      scope: opts.scope || 'PARTY',
      party: opts.party || '',
      unit: opts.unit || '',
      cluster: opts.cluster || '',
      search: ''
    };
    renderDateDrillModalV1637();
  }

  function renderDateDrillModalV1637() {
    if (!DATE_DRILL_MODAL.open) { dateDrillRoot.innerHTML = ''; return; }

    var st = DATE_DRILL_MODAL;
    var activeFocus = (document.activeElement && document.activeElement.id === 'kritoDateDrillSearchV1637') ? (document.activeElement.selectionStart || 0) : -1;
    var periodNice = (typeof getPeriodDisplayLabel === 'function' && typeof ACTIVE_MONTH !== 'undefined') ? getPeriodDisplayLabel(ACTIVE_MONTH) : '';
    var q = (st.search || '').trim().toLowerCase();
    var entityTitle = st.scope === 'UNIT' ? (st.unit + ' (' + st.party + ')') : (st.scope === 'CLUSTER' ? ('Cluster: ' + st.cluster) : st.party);

    var bodyHtml = '', theadHtml = '', kpisHtml = '', noteBanner = '';

    if (st.mode === 'SELL_THRU') {
      var tData = getPeriodObj37B('TERTIARY');
      var soData = getPeriodObj37B('SELL_OUT');
      var tRes = extractEntityDailyRows37B(tData, st.party, st.cluster, st.scope === 'UNIT' ? st.unit : '');
      var soRes = extractEntityDailyRows37B(soData, st.party, st.cluster, st.scope === 'UNIT' ? st.unit : '');
      if (tRes.usedPartyFallbackForUnit || soRes.usedPartyFallbackForUnit) {
        noteBanner = '<div style="background:#fef3c7;border:1px solid #f59e0b;color:#92400e;padding:7px 12px;border-radius:8px;font-size:11px;font-weight:700;">ℹ️ Showing Party-level Date-Wise breakdown.</div>';
      }

      var byIso = {};
      tRes.rows.forEach(function(r) {
        if (!byIso[r.iso]) byIso[r.iso] = { iso: r.iso, label: r.label, tQ: 0, tV: 0, sQ: 0, sV: 0 };
        byIso[r.iso].tQ += r.qty; byIso[r.iso].tV += r.net;
      });
      soRes.rows.forEach(function(r) {
        if (!byIso[r.iso]) byIso[r.iso] = { iso: r.iso, label: r.label, tQ: 0, tV: 0, sQ: 0, sV: 0 };
        byIso[r.iso].sQ += r.qty; byIso[r.iso].sV += r.net;
      });

      var list = Object.values(byIso).sort(function(a, b) { return a.iso.localeCompare(b.iso); });
      if (q) list = list.filter(function(x) { return x.label.toLowerCase().indexOf(q) !== -1; });

      var totTQ = 0, totTV = 0, totSQ = 0, totSV = 0;
      list.forEach(function(x) { totTQ += x.tQ; totTV += x.tV; totSQ += x.sQ; totSV += x.sV; });

      kpisHtml =
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (NET)</span><span class="kval" style="color:#c4b5fd;">' + fmtQ37B(totSQ) + ' Qty</span><span class="ksub">' + fmtI37B(totSV) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TERTIARY SALE</span><span class="kval" style="color:#38bdf8;">' + fmtQ37B(totTQ) + ' Qty</span><span class="ksub">' + fmtI37B(totTV) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU QTY %</span><span class="kval" style="color:#34d399;">' + (totSQ > 0 ? ((totTQ / totSQ) * 100).toFixed(1) + '%' : '-') + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU VAL %</span><span class="kval" style="color:#fbbf24;">' + (totSV > 0 ? ((totTV / totSV) * 100).toFixed(1) + '%' : '-') + '</span></div>';

      theadHtml = '<tr><th>#</th><th>Date</th><th class="num">Sell Out Qty</th><th class="num">Sell Out Val</th><th class="num">Tertiary Qty</th><th class="num">Tertiary Val</th><th class="num">Sell Thru Qty %</th><th class="num">Sell Thru Val %</th></tr>';
      bodyHtml = list.map(function(x, idx) {
        return '<tr><td>' + (idx + 1) + '</td><td><b>' + esc37B(x.label) + '</b></td><td class="num">' + fmtQ37B(x.sQ) + '</td><td class="num" style="color:#6d28d9;font-weight:700;">' + fmtI37B(x.sV) + '</td><td class="num"><b>' + fmtQ37B(x.tQ) + '</b></td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI37B(x.tV) + '</td><td class="num">' + sellThruBadge37B(x.tQ, x.sQ) + '</td><td class="num">' + sellThruBadge37B(x.tV, x.sV) + '</td></tr>';
      }).join('') || '<tr><td colspan="8" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No Date-Wise Sell Thru records found.</td></tr>';
      if (list.length > 0) {
        bodyHtml += '<tr class="total-row"><td></td><td>TOTAL (' + list.length + ' Days)</td><td class="num">' + fmtQ37B(totSQ) + '</td><td class="num" style="color:#6d28d9;">' + fmtI37B(totSV) + '</td><td class="num">' + fmtQ37B(totTQ) + '</td><td class="num" style="color:#0369a1;">' + fmtI37B(totTV) + '</td><td class="num">' + sellThruBadge37B(totTQ, totSQ) + '</td><td class="num">' + sellThruBadge37B(totTV, totSV) + '</td></tr>';
      }
    } else if (st.mode === 'KPIS') {
      var kData = getPeriodObj37B('TERTIARY');
      var kRes = extractEntityDailyRows37B(kData, st.party, st.cluster, st.scope === 'UNIT' ? st.unit : '');
      if (kRes.usedPartyFallbackForUnit) {
        noteBanner = '<div style="background:#fef3c7;border:1px solid #f59e0b;color:#92400e;padding:7px 12px;border-radius:8px;font-size:11px;font-weight:700;">ℹ️ Showing Party-level Date-Wise KPIs.</div>';
      }
      var kList = kRes.rows;
      if (q) kList = kList.filter(function(x) { return x.label.toLowerCase().indexOf(q) !== -1; });
      var kQ = 0, kN = 0, kM = 0, kD = 0, kB = 0;
      kList.forEach(function(x) { kQ += x.qty; kN += x.net; kM += x.mrp; kD += x.disc; kB += x.bills; });
      var totAsp = kQ > 0 ? (kN / kQ) : 0;
      var totAbv = kB > 0 ? (kN / kB) : 0;
      var totUpt = kB > 0 ? (kQ / kB) : 0;

      kpisHtml =
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TOTAL QTY</span><span class="kval">' + fmtQ37B(kQ) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">NET SALE</span><span class="kval" style="color:#38bdf8;">' + fmtI37B(kN) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">ASP (NET SALE / QTY)</span><span class="kval" style="color:#34d399;">' + fmtI37B(totAsp) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">BILLS / ABV / UPT</span><span class="kval" style="color:#fbbf24;">' + (kB > 0 ? (fmtQ37B(kB) + ' | ' + fmtI37B(totAbv)) : '-') + '</span>' + (kB > 0 ? '<span class="ksub">UPT: ' + fmtDec37B(totUpt) + '</span>' : '') + '</div>';

      theadHtml = '<tr><th>#</th><th>Date</th><th class="num">Bills</th><th class="num">Qty</th><th class="num">Net Sale</th><th class="num">ABV</th><th class="num">ASP</th><th class="num">UPT</th><th class="num">MRP</th><th class="num">Dis %</th></tr>';
      bodyHtml = kList.map(function(x, idx) {
        var asp = x.qty > 0 ? (x.net / x.qty) : 0;
        var abv = x.bills > 0 ? (x.net / x.bills) : 0;
        var upt = x.bills > 0 ? (x.qty / x.bills) : 0;
        var dp = x.mrp > 0 ? ((x.disc / x.mrp) * 100).toFixed(2) : '0.00';
        return '<tr><td>' + (idx + 1) + '</td><td><b>' + esc37B(x.label) + '</b></td><td class="num">' + (x.bills > 0 ? fmtQ37B(x.bills) : '-') + '</td><td class="num"><b>' + fmtQ37B(x.qty) + '</b></td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI37B(x.net) + '</td><td class="num" style="color:#0f766e;font-weight:800;">' + (x.bills > 0 ? fmtI37B(abv) : '-') + '</td><td class="num" style="color:#4338ca;font-weight:800;">' + fmtI37B(asp) + '</td><td class="num" style="color:#b45309;font-weight:800;">' + (x.bills > 0 ? fmtDec37B(upt) : '-') + '</td><td class="num">' + fmtI37B(x.mrp) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + dp + '%</td></tr>';
      }).join('') || '<tr><td colspan="10" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No Date-Wise KPI records found.</td></tr>';
      if (kList.length > 0) {
        var kDp = kM > 0 ? ((kD / kM) * 100).toFixed(2) : '0.00';
        bodyHtml += '<tr class="total-row"><td></td><td>TOTAL (' + kList.length + ' Days)</td><td class="num">' + (kB > 0 ? fmtQ37B(kB) : '-') + '</td><td class="num">' + fmtQ37B(kQ) + '</td><td class="num" style="color:#0369a1;">' + fmtI37B(kN) + '</td><td class="num">' + (kB > 0 ? fmtI37B(totAbv) : '-') + '</td><td class="num">' + fmtI37B(totAsp) + '</td><td class="num">' + (kB > 0 ? fmtDec37B(totUpt) : '-') + '</td><td class="num">' + fmtI37B(kM) + '</td><td class="num" style="color:#dc2626;">' + kDp + '%</td></tr>';
      }
    } else {
      var pData = getPeriodObj37B(st.typeKey);
      var res = extractEntityDailyRows37B(pData, st.party, st.cluster, st.scope === 'UNIT' ? st.unit : '');
      if (res.usedPartyFallbackForUnit) {
        noteBanner = '<div style="background:#fef3c7;border:1px solid #f59e0b;color:#92400e;padding:7px 12px;border-radius:8px;font-size:11px;font-weight:700;">ℹ️ Showing Party-level Date-Wise report.</div>';
      }
      var rows = res.rows;
      if (q) rows = rows.filter(function(x) { return x.label.toLowerCase().indexOf(q) !== -1; });
      var sQ = 0, sN = 0, sM = 0, sD = 0;
      rows.forEach(function(x) { sQ += x.qty; sN += x.net; sM += x.mrp; sD += x.disc; });
      var sDp = sM > 0 ? ((sD / sM) * 100).toFixed(2) : '0.00';

      kpisHtml =
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TOTAL QTY</span><span class="kval">' + fmtQ37B(sQ) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">NET VALUE</span><span class="kval" style="color:#38bdf8;">' + fmtI37B(sN) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TOTAL MRP</span><span class="kval" style="color:#fbbf24;">' + fmtI37B(sM) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">DISCOUNT</span><span class="kval" style="color:#fb7185;">' + fmtI37B(sD) + ' <span style="font-size:12px;">(' + sDp + '%)</span></span></div>';

      theadHtml = '<tr><th>#</th><th>Date</th><th class="num">Qty</th><th class="num">Net Value</th><th class="num">Share %</th><th class="num">MRP</th><th class="num">Dis %</th></tr>';
      bodyHtml = rows.map(function(x, idx) {
        var share = sN > 0 ? ((x.net / sN) * 100).toFixed(1) : (sQ > 0 ? ((x.qty / sQ) * 100).toFixed(1) : '0.0');
        var dp = x.mrp > 0 ? ((x.disc / x.mrp) * 100).toFixed(2) : '0.00';
        return '<tr><td>' + (idx + 1) + '</td><td><b>' + esc37B(x.label) + '</b></td><td class="num"><b>' + fmtQ37B(x.qty) + '</b></td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI37B(x.net) + '</td><td class="num" style="color:#6d28d9;font-weight:700;">' + share + '%</td><td class="num">' + fmtI37B(x.mrp) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + dp + '%</td></tr>';
      }).join('') || '<tr><td colspan="7" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No Date-Wise records found for this selection.</td></tr>';
      if (rows.length > 0) {
        bodyHtml += '<tr class="total-row"><td></td><td>TOTAL (' + rows.length + ' Days)</td><td class="num">' + fmtQ37B(sQ) + '</td><td class="num" style="color:#0369a1;">' + fmtI37B(sN) + '</td><td class="num">100.0%</td><td class="num">' + fmtI37B(sM) + '</td><td class="num" style="color:#dc2626;">' + sDp + '%</td></tr>';
      }
    }

    var modeLabel = st.mode === 'SELL_THRU' ? 'Sell Thru' : (st.mode === 'KPIS' ? 'KPI\'s' : st.typeKey.replace('_', ' '));
    dateDrillRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeDateDrillModalV1637();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:18px;font-weight:900;color:#ffffff;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span>📅 Date Wise Report — ' + esc37B(entityTitle) + '</span>' +
                '<span style="background:#10b981;color:#fff;padding:2px 9px;border-radius:99px;font-size:11px;">' + esc37B(modeLabel) + '</span>' +
              '</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;">Brand: <b style="color:#fff;">' + esc37B(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : '') + '</b> | Period: <b style="color:#6ee7b7;">' + esc37B(periodNice) + '</b></div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<input type="text" id="kritoDateDrillSearchV1637" value="' + esc37B(st.search) + '" placeholder="🔍 Search Date..." style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:210px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeDateDrillModalV1637()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            noteBanner +
            '<div class="krito-rep-kpis-v1631" style="margin-bottom:0;">' + kpisHtml + '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table><thead>' + theadHtml + '</thead><tbody>' + bodyHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (activeFocus >= 0) {
      var sEl = document.getElementById('kritoDateDrillSearchV1637');
      if (sEl) { sEl.focus(); try { sEl.setSelectionRange(activeFocus, activeFocus); } catch (e) {} }
    }
  }

  // =========================================================================
  // 2. FULL-SCREEN UNIT-WISE POPUP FOR SELL THRU & KPI'S
  // =========================================================================
  window.closeUnitRepModalV1637 = function() {
    UNIT_REP_MODAL.open = false;
    UNIT_REP_MODAL.openAttrKey = '';
    unitRepModalRoot.innerHTML = '';
  };

  function openUnitRepModalV1637(kind, partyName) {
    UNIT_REP_MODAL = { open: true, kind: kind || 'SELL_THRU', party: partyName || '', search: '', openAttrKey: '' };
    renderUnitRepModalV1637();
  }

  function renderUnitRepModalV1637() {
    if (!UNIT_REP_MODAL.open) { unitRepModalRoot.innerHTML = ''; return; }
    var st = UNIT_REP_MODAL;
    var activeFocus = (document.activeElement && document.activeElement.id === 'kritoUnitRepSearchV1637') ? (document.activeElement.selectionStart || 0) : -1;

    var tData = getPeriodObj37B('TERTIARY');
    var soData = getPeriodObj37B('SELL_OUT');
    var tStore = findStoreObj37B(tData, st.party);
    var soStore = findStoreObj37B(soData, st.party);
    var pinnedHeaders = getPinnedHeaders37B();
    var periodNice = (typeof getPeriodDisplayLabel === 'function' && typeof ACTIVE_MONTH !== 'undefined') ? getPeriodDisplayLabel(ACTIVE_MONTH) : '';

    var uMap = {};
    function addSubs(storeObj, bucketKey) {
      if (!storeObj) return;
      var subs = (Array.isArray(storeObj.subStores) && storeObj.subStores.length > 0)
        ? storeObj.subStores
        : [{ store: storeObj.party, manager: storeObj.manager || '-', qty: storeObj.qty || 0, net: storeObj.net || 0, mrp: storeObj.mrp || 0, disc: storeObj.disc || 0, attrs: null }];
      subs.forEach(function(u) {
        var uk = String(u.store || storeObj.party).trim().toUpperCase();
        if (!uMap[uk]) uMap[uk] = { unit: u.store || storeObj.party, mgr: u.manager || storeObj.manager || '-', t: null, so: null };
        uMap[uk][bucketKey] = u;
      });
    }
    addSubs(tStore, 't');
    addSubs(soStore, 'so');

    var list = Object.values(uMap);
    var q = (st.search || '').trim().toLowerCase();
    if (q) list = list.filter(function(x) { return x.unit.toLowerCase().indexOf(q) !== -1; });
    list.sort(function(a, b) {
      return ((b.t ? (Number(b.t.net) || 0) : 0) - (a.t ? (Number(a.t.net) || 0) : 0));
    });

    var isST = (st.kind === 'SELL_THRU');
    var totalCols = (isST ? 11 : 12) + pinnedHeaders.length;
    var pinnedThs = pinnedHeaders.map(function(h) { return '<th style="background:#f3e8ff;color:#6d28d9;text-align:center;">📌 ' + esc37B(h) + '</th>'; }).join('');

    var totTQ = 0, totTV = 0, totSQ = 0, totSV = 0, totM = 0, totD = 0, totB = 0;
    var rowsHtml = '';

    list.forEach(function(x, idx) {
      var tQ = x.t ? (Number(x.t.qty) || 0) : 0;
      var tV = x.t ? (Number(x.t.net) || 0) : 0;
      var tM = x.t ? (Number(x.t.mrp) || 0) : 0;
      var tD = x.t ? (Number(x.t.disc) || 0) : 0;
      var sQ = x.so ? (Number(x.so.qty) || 0) : 0;
      var sV = x.so ? (Number(x.so.net) || 0) : 0;
      var uBills = (tData && tData.bills && tData.bills.byUnit) ? (Number(getCaseEntry37B(tData.bills.byUnit, st.party + '||' + x.unit)) || 0) : 0;

      totTQ += tQ; totTV += tV; totSQ += sQ; totSV += sV; totM += tM; totD += tD; totB += uBills;

      var openDrawer = null;
      var pinnedTds = pinnedHeaders.map(function(h) {
        var uAttrs = (x.t && x.t.attrs) ? getCaseEntry37B(x.t.attrs, h) : null;
        var sm = sumAttrMap37B(uAttrs);
        if (sm.count === 0) return '<td style="text-align:center;color:#94a3b8;">-</td>';
        var key = idx + '|' + h;
        var isOp = (st.openAttrKey === key);
        if (isOp) openDrawer = { hdr: h, sum: sm };
        return '<td style="text-align:center;"><button type="button" class="krito-sub-attr-btn-v1633' + (isOp ? ' is-open-v1634' : '') + '" data-urep-attr-v1637="' + esc37B(key) + '"><span class="krito-sub-attr-ico-v1633">' + (isOp ? '−' : '+') + '</span><span>' + fmtQ37B(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button></td>';
      }).join('');

      var dwBtn = '<button type="button" class="krito-dw-btn-v1637" data-open-dw-v1637="1" data-mode="' + st.kind + '" data-scope="UNIT" data-party="' + esc37B(st.party) + '" data-unit="' + esc37B(x.unit) + '" data-type="TERTIARY"><span class="krito-dw-ico-v1637">+</span> Date Wise</button>';

      if (isST) {
        rowsHtml += '<tr>' +
          '<td>' + (idx + 1) + '</td>' +
          '<td><b>' + esc37B(x.unit) + '</b></td>' +
          '<td class="krito-td-dw-v1637">' + dwBtn + '</td>' +
          '<td>' + esc37B(x.mgr) + '</td>' +
          pinnedTds +
          '<td class="num">' + fmtQ37B(sQ) + '</td>' +
          '<td class="num" style="color:#6d28d9;font-weight:700;">' + fmtI37B(sV) + '</td>' +
          '<td class="num"><b>' + fmtQ37B(tQ) + '</b></td>' +
          '<td class="num" style="color:#0284c7;font-weight:800;">' + fmtI37B(tV) + '</td>' +
          '<td class="num">' + sellThruBadge37B(tQ, sQ) + '</td>' +
          '<td class="num">' + sellThruBadge37B(tV, sV) + '</td>' +
        '</tr>';
      } else {
        var asp = tQ > 0 ? (tV / tQ) : 0;
        var abv = uBills > 0 ? (tV / uBills) : 0;
        var upt = uBills > 0 ? (tQ / uBills) : 0;
        var dp = tM > 0 ? ((tD / tM) * 100).toFixed(2) : '0.00';
        rowsHtml += '<tr>' +
          '<td>' + (idx + 1) + '</td>' +
          '<td><b>' + esc37B(x.unit) + '</b></td>' +
          '<td class="krito-td-dw-v1637">' + dwBtn + '</td>' +
          '<td>' + esc37B(x.mgr) + '</td>' +
          pinnedTds +
          '<td class="num">' + (uBills > 0 ? fmtQ37B(uBills) : '-') + '</td>' +
          '<td class="num"><b>' + fmtQ37B(tQ) + '</b></td>' +
          '<td class="num" style="color:#0284c7;font-weight:800;">' + fmtI37B(tV) + '</td>' +
          '<td class="num" style="color:#0f766e;font-weight:800;">' + (uBills > 0 ? fmtI37B(abv) : '-') + '</td>' +
          '<td class="num" style="color:#4338ca;font-weight:800;">' + fmtI37B(asp) + '</td>' +
          '<td class="num" style="color:#b45309;font-weight:800;">' + (uBills > 0 ? fmtDec37B(upt) : '-') + '</td>' +
          '<td class="num" style="color:#dc2626;font-weight:700;">' + dp + '%</td>' +
        '</tr>';
      }

      if (openDrawer) {
        var pills = openDrawer.sum.entries.map(function(e) {
          var pct = openDrawer.sum.qty ? ((e.qty / openDrawer.sum.qty) * 100).toFixed(1) : '0.0';
          return '<div class="krito-iad-pill-v1634"><span>' + esc37B(e.val) + '</span><span class="krito-iad-pill-qty-v1634">' + fmtQ37B(e.qty) + '</span><span class="krito-iad-pill-pct-v1634">(' + pct + '%)</span></div>';
        }).join('');
        rowsHtml += '<tr class="krito-inline-attr-drawer-v1634"><td colspan="' + totalCols + '"><div class="krito-iad-card-v1634"><div class="krito-iad-head-v1634"><div class="krito-iad-meta-v1634"><span>📍 Unit: ' + esc37B(x.unit) + '</span><span class="krito-iad-hdr-pill-v1634">📌 ' + esc37B(openDrawer.hdr) + '</span><span class="krito-iad-tot-pill-v1634">Total Qty: ' + fmtQ37B(openDrawer.sum.qty) + '</span></div><button type="button" class="krito-iad-hide-btn-v1634" data-urep-attr-v1637="">− Hide</button></div><div class="krito-iad-grid-v1634">' + pills + '</div></div></td></tr>';
      }
    });

    var pTotBlank = pinnedHeaders.map(function() { return '<td style="text-align:center;">-</td>'; }).join('');
    var totHtml = '';
    if (list.length > 0) {
      if (isST) {
        totHtml = '<tr class="total-row"><td></td><td>TOTAL (' + list.length + ' Units)</td><td>-</td><td>-</td>' + pTotBlank + '<td class="num">' + fmtQ37B(totSQ) + '</td><td class="num" style="color:#6d28d9;">' + fmtI37B(totSV) + '</td><td class="num">' + fmtQ37B(totTQ) + '</td><td class="num" style="color:#0369a1;">' + fmtI37B(totTV) + '</td><td class="num">' + sellThruBadge37B(totTQ, totSQ) + '</td><td class="num">' + sellThruBadge37B(totTV, totSV) + '</td></tr>';
      } else {
        var tAsp = totTQ > 0 ? (totTV / totTQ) : 0;
        var tAbv = totB > 0 ? (totTV / totB) : 0;
        var tUpt = totB > 0 ? (totTQ / totB) : 0;
        var tDp = totM > 0 ? ((totD / totM) * 100).toFixed(2) : '0.00';
        totHtml = '<tr class="total-row"><td></td><td>TOTAL (' + list.length + ' Units)</td><td>-</td><td>-</td>' + pTotBlank + '<td class="num">' + (totB > 0 ? fmtQ37B(totB) : '-') + '</td><td class="num">' + fmtQ37B(totTQ) + '</td><td class="num" style="color:#0369a1;">' + fmtI37B(totTV) + '</td><td class="num">' + (totB > 0 ? fmtI37B(tAbv) : '-') + '</td><td class="num">' + fmtI37B(tAsp) + '</td><td class="num">' + (totB > 0 ? fmtDec37B(tUpt) : '-') + '</td><td class="num" style="color:#dc2626;">' + tDp + '%</td></tr>';
      }
    }

    var theadH = isST
      ? ('<tr><th>#</th><th>Unit / Location</th><th class="krito-th-dw-v1637">Date Wise</th><th>Manager</th>' + pinnedThs + '<th class="num">Sell Out Qty</th><th class="num">Sell Out Val</th><th class="num">Tertiary Qty</th><th class="num">Tertiary Val</th><th class="num">Sell Thru Qty %</th><th class="num">Sell Thru Val %</th></tr>')
      : ('<tr><th>#</th><th>Unit / Location</th><th class="krito-th-dw-v1637">Date Wise</th><th>Manager</th>' + pinnedThs + '<th class="num">Bills</th><th class="num">Total Qty</th><th class="num">Net Sale</th><th class="num">ABV</th><th class="num">ASP</th><th class="num">UPT</th><th class="num">Dis %</th></tr>');

    var kpisH = isST
      ? ('<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (NET)</span><span class="kval" style="color:#c4b5fd;">' + fmtQ37B(totSQ) + ' Qty</span><span class="ksub">' + fmtI37B(totSV) + '</span></div>' +
         '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TERTIARY SALE</span><span class="kval" style="color:#38bdf8;">' + fmtQ37B(totTQ) + ' Qty</span><span class="ksub">' + fmtI37B(totTV) + '</span></div>' +
         '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU QTY %</span><span class="kval" style="color:#34d399;">' + (totSQ > 0 ? ((totTQ / totSQ) * 100).toFixed(1) + '%' : '-') + '</span></div>' +
         '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU VAL %</span><span class="kval" style="color:#fbbf24;">' + (totSV > 0 ? ((totTV / totSV) * 100).toFixed(1) + '%' : '-') + '</span></div>')
      : ('<div class="krito-rep-kpi-box-v1631"><span class="klbl">TOTAL QTY</span><span class="kval">' + fmtQ37B(totTQ) + '</span></div>' +
         '<div class="krito-rep-kpi-box-v1631"><span class="klbl">NET SALE</span><span class="kval" style="color:#38bdf8;">' + fmtI37B(totTV) + '</span></div>' +
         '<div class="krito-rep-kpi-box-v1631"><span class="klbl">ASP (NET SALE / QTY)</span><span class="kval" style="color:#34d399;">' + fmtI37B(totTQ > 0 ? (totTV / totTQ) : 0) + '</span></div>' +
         '<div class="krito-rep-kpi-box-v1631"><span class="klbl">UNITS COUNT</span><span class="kval" style="color:#fbbf24;">' + list.length + ' Units</span></div>');

    unitRepModalRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeUnitRepModalV1637();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:18px;font-weight:900;color:#ffffff;">🏢 ' + esc37B(st.party) + ' — Unit Wise ' + (isST ? 'Sell Thru' : 'KPI\'s') + ' (' + list.length + ' Units)</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;">Brand: <b style="color:#fff;">' + esc37B(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : '') + '</b> | Period: <b style="color:#6ee7b7;">' + esc37B(periodNice) + '</b></div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<input type="text" id="kritoUnitRepSearchV1637" value="' + esc37B(st.search) + '" placeholder="🔍 Search Unit..." style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:210px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeUnitRepModalV1637()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            '<div class="krito-rep-kpis-v1631" style="margin-bottom:0;">' + kpisH + '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table><thead>' + theadH + '</thead><tbody>' + (rowsHtml || '<tr><td colspan="' + totalCols + '" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No units found.</td></tr>') + totHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (activeFocus >= 0) {
      var sEl = document.getElementById('kritoUnitRepSearchV1637');
      if (sEl) { sEl.focus(); try { sEl.setSelectionRange(activeFocus, activeFocus); } catch (e) {} }
    }
  }

  // =========================================================================
  // 3. ENHANCE SELL THRU & KPI'S PANEL (FULL SCREEN + UNIT + DATE WISE + HEADERS)
  // =========================================================================
  function enhanceReportsPanelV1637B() {
    var card = document.getElementById('kritoReportsPanelV1631');
    if (!card) { REP_FULLSCREEN = false; document.body.style.overflow = ''; return; }

    var stObj = window._kritoMultiTypeStateV1631 || { activeReport: '' };
    var repKind = stObj.activeReport || 'SELL_THRU';

    card.classList.toggle('krito-rep-fullscreen-v1637', REP_FULLSCREEN);
    var controls = card.querySelector('.krito-rep-controls-v1631');
    if (controls && !controls.querySelector('#kritoRepFsBtnV1637')) {
      var fsBtn = document.createElement('button');
      fsBtn.id = 'kritoRepFsBtnV1637';
      fsBtn.type = 'button';
      fsBtn.className = 'krito-expand-fs-btn-v1624' + (REP_FULLSCREEN ? ' is-expanded' : '');
      fsBtn.style.marginLeft = '0';
      fsBtn.textContent = REP_FULLSCREEN ? '✖ Exit Full Screen' : '⛶ Full Screen';
      fsBtn.onclick = function(ev) {
        ev.preventDefault(); ev.stopPropagation();
        REP_FULLSCREEN = !REP_FULLSCREEN;
        card.classList.toggle('krito-rep-fullscreen-v1637', REP_FULLSCREEN);
        document.body.style.overflow = REP_FULLSCREEN ? 'hidden' : '';
        fsBtn.classList.toggle('is-expanded', REP_FULLSCREEN);
        fsBtn.textContent = REP_FULLSCREEN ? '✖ Exit Full Screen' : '⛶ Full Screen';
      };
      var closeBtn = controls.querySelector('[data-close-rep-v1631]');
      if (closeBtn) controls.insertBefore(fsBtn, closeBtn);
      else controls.appendChild(fsBtn);
    }

    var table = card.querySelector('table.krito-rep-tbl-v1631');
    if (!table || table.getAttribute('data-enhanced-v1637') === '1') return;
    table.setAttribute('data-enhanced-v1637', '1');

    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody || theadRow.children.length < 2) return;

    var entityTh = theadRow.children[1];
    var isPartyView = (entityTh.textContent || '').toUpperCase().indexOf('PARTY') !== -1;
    var pinnedHeaders = getPinnedHeaders37B();
    var tData = getPeriodObj37B('TERTIARY');

    var insertAnchorTh = entityTh;
    if (isPartyView) {
      var thUnit = document.createElement('th');
      thUnit.className = 'krito-th-unit-v1623';
      thUnit.textContent = 'Unit / Location';
      insertAnchorTh.insertAdjacentElement('afterend', thUnit);
      insertAnchorTh = thUnit;
    }

    var thDw = document.createElement('th');
    thDw.className = 'krito-th-dw-v1637';
    thDw.textContent = 'Date Wise';
    insertAnchorTh.insertAdjacentElement('afterend', thDw);
    insertAnchorTh = thDw;

    var hdrAnchorTh = isPartyView ? insertAnchorTh.nextElementSibling : insertAnchorTh;
    if (!hdrAnchorTh) hdrAnchorTh = insertAnchorTh;
    pinnedHeaders.forEach(function(hName) {
      var thH = document.createElement('th');
      thH.style.background = '#f3e8ff';
      thH.style.color = '#6d28d9';
      thH.style.textAlign = 'center';
      thH.textContent = '📌 ' + hName;
      hdrAnchorTh.insertAdjacentElement('afterend', thH);
      hdrAnchorTh = thH;
    });

    var gf = window._kritoGlobalFilterV1637 || {};
    var gfClusterUp = (gf.cluster || '').trim().toUpperCase();
    var gfPartyLow = (gf.party || '').trim().toLowerCase();

    var rows = Array.from(tbody.children);
    for (var i = 0; i < rows.length; i++) {
      var tr = rows[i];
      if (!tr || tr.tagName !== 'TR' || tr.children.length < 2) continue;
      var isTot = tr.classList.contains('total-row');
      var entTd = tr.children[1];
      var entName = String(entTd.textContent || '').trim();
      var anchorTd = entTd;

      if (isPartyView) {
        var uTd = document.createElement('td');
        uTd.className = 'krito-td-unit-v1623';
        if (isTot) {
          uTd.textContent = '-';
        } else {
          var stObjRow = findStoreObj37B(tData, entName);
          var uCnt = (stObjRow && Array.isArray(stObjRow.subStores) && stObjRow.subStores.length > 0) ? stObjRow.subStores.length : 1;
          uTd.innerHTML = '<button type="button" class="krito-sub-unit-btn-v1633" data-open-urep-v1637="' + repKind + '" data-party="' + esc37B(entName) + '" title="View Unit-Wise ' + repKind + ' (Full Screen)">+ ' + uCnt + '</button>';
        }
        anchorTd.insertAdjacentElement('afterend', uTd);
        anchorTd = uTd;
      }

      var dwTd = document.createElement('td');
      dwTd.className = 'krito-td-dw-v1637';
      if (isTot) {
        dwTd.textContent = '-';
      } else {
        var dCnt = countPartyDatesInDaily37B(tData, isPartyView ? entName : '', isPartyView ? '' : entName);
        dwTd.innerHTML = '<button type="button" class="krito-dw-btn-v1637" data-open-dw-v1637="1" data-mode="' + repKind + '" data-scope="' + (isPartyView ? 'PARTY' : 'CLUSTER') + '" data-party="' + esc37B(isPartyView ? entName : '') + '" data-cluster="' + esc37B(isPartyView ? '' : entName) + '" data-type="TERTIARY" title="View Date-Wise ' + repKind + ' (Full Screen)"><span class="krito-dw-ico-v1637">+</span> ' + (dCnt > 0 ? dCnt : '') + '</button>';
      }
      anchorTd.insertAdjacentElement('afterend', dwTd);
      anchorTd = dwTd;

      var hAnchorTd = isPartyView ? anchorTd.nextElementSibling : anchorTd;
      if (!hAnchorTd) hAnchorTd = anchorTd;

      pinnedHeaders.forEach(function(hName) {
        var aTd = document.createElement('td');
        aTd.style.textAlign = 'center';
        var attrObj = (tData && tData.attributes) ? getCaseEntry37B(tData.attributes, hName) : null;
        if (!attrObj) {
          aTd.innerHTML = '<span style="color:#94a3b8;">-</span>';
        } else if (isTot) {
          var tSum = sumAttrMap37B(attrObj.totals);
          aTd.innerHTML = tSum.count > 0 ? ('<b>' + fmtQ37B(tSum.qty) + ' Qty</b>') : '-';
        } else {
          var sMap = isPartyView ? getCaseEntry37B(attrObj.byStore, entName) : getCaseEntry37B(attrObj.byManager, entName);
          var sm = sumAttrMap37B(sMap);
          if (sm.count > 0) {
            aTd.innerHTML = '<button type="button" class="krito-sub-attr-btn-v1633" data-open-sub-attr-v1633="1" data-type="TERTIARY" data-scope="' + (isPartyView ? 'STORE' : 'MANAGER') + '" data-entity="' + esc37B(entName) + '" data-hdr="' + esc37B(hName) + '"><span class="krito-sub-attr-ico-v1633">+</span><span>' + fmtQ37B(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button>';
          } else {
            aTd.innerHTML = '<span style="color:#94a3b8;">-</span>';
          }
        }
        hAnchorTd.insertAdjacentElement('afterend', aTd);
        hAnchorTd = aTd;
      });

      if (!isTot && (gfClusterUp || gfPartyLow)) {
        var hideRow = false;
        if (isPartyView) {
          var clTxt = tr.children[4] ? String(tr.children[4].textContent || '').trim().toUpperCase() : '';
          if (gfClusterUp && clTxt !== gfClusterUp) hideRow = true;
          if (gfPartyLow && entName.toLowerCase().indexOf(gfPartyLow) === -1) hideRow = true;
        } else {
          if (gfClusterUp && entName.toUpperCase() !== gfClusterUp) hideRow = true;
        }
        tr.classList.toggle('krito-gfilt-hidden-v1637', hideRow);
      }
    }
  }

  // =========================================================================
  // 4. INDIVIDUAL STORE DATA -> ADD "Date Wise" COLUMN RIGHT AFTER "Unit / Location"
  // =========================================================================
  function cleanDateWiseColBeforeSortV1637B() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (table) {
      var oldTh = table.querySelector('thead th.krito-th-dw-v1637');
      if (oldTh) {
        dwColWasHiddenV1637 = oldTh.classList.contains('krito-col-hidden-v1626');
        oldTh.remove();
      }
    }
    var oldTds = tbody.querySelectorAll('td.krito-td-dw-v1637');
    for (var i = 0; i < oldTds.length; i++) oldTds[i].remove();
  }

  function injectDateWiseColumnInStoreTableV1637B() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;

    var ths = Array.from(theadRow.children);
    var unitIdx = -1, partyIdx = -1;
    for (var c = 0; c < ths.length; c++) {
      var t = (ths[c].getAttribute('data-orig-title-v1624') || ths[c].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
      if (t.indexOf('UNIT / LOCATION') !== -1) unitIdx = c;
      else if (t.indexOf('PARTY / STORE NAME') !== -1) partyIdx = c;
    }
    if (unitIdx < 0 || partyIdx < 0) return;

    var thDw = theadRow.querySelector('.krito-th-dw-v1637');
    if (!thDw) {
      thDw = document.createElement('th');
      thDw.className = 'krito-th-dw-v1637' + (dwColWasHiddenV1637 ? ' krito-col-hidden-v1626' : '');
      thDw.textContent = 'Date Wise';
      thDw.setAttribute('data-orig-title-v1624', 'Date Wise');
      theadRow.children[unitIdx].insertAdjacentElement('afterend', thDw);
    }
    var theadColCount = theadRow.children.length;
    var dwHidden = thDw.classList.contains('krito-col-hidden-v1626');
    var primaryType = (typeof ACTIVE_DATA_TYPE !== 'undefined') ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var dataCache = {};
    function getCachedPeriod(tk) {
      if (!(tk in dataCache)) dataCache[tk] = getPeriodObj37B(tk);
      return dataCache[tk];
    }

    var rows = Array.from(tbody.children);
    var lastPartyName = '';

    for (var i = 0; i < rows.length; i++) {
      var tr = rows[i];
      if (!tr || tr.tagName !== 'TR') continue;

      if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-gfilt-unit-row-v1637')) {
        var dTd = tr.querySelector('td');
        if (dTd && dTd.getAttribute('data-v1637-cs') !== '1') {
          var cs = parseInt(dTd.getAttribute('colspan') || '1', 10);
          dTd.setAttribute('colspan', String(cs + 1));
          dTd.setAttribute('data-v1637-cs', '1');
        }
        continue;
      }

      var isSub = tr.classList.contains('krito-type-subrow-v1631');
      var isTot = tr.classList.contains('total-row') || tr.classList.contains('is-total-sub');

      if (!isSub && !isTot && tr.children[partyIdx]) {
        var bEl = tr.children[partyIdx].querySelector('b');
        lastPartyName = (bEl ? bEl.textContent : tr.children[partyIdx].textContent || '').trim();
      }

      var existingDwTd = tr.querySelector('.krito-td-dw-v1637');
      if (existingDwTd) {
        existingDwTd.classList.toggle('krito-col-hidden-v1626', dwHidden);
        continue;
      }

      if (tr.children.length <= unitIdx) continue;

      var dwTd = null;
      if (tr.children.length >= theadColCount && tr.children[unitIdx + 1]) {
        dwTd = tr.children[unitIdx + 1];
        dwTd.className = 'krito-td-dw-v1637' + (dwHidden ? ' krito-col-hidden-v1626' : '');
      } else {
        dwTd = document.createElement('td');
        dwTd.className = 'krito-td-dw-v1637' + (dwHidden ? ' krito-col-hidden-v1626' : '');
        tr.children[unitIdx].insertAdjacentElement('afterend', dwTd);
      }

      if (isTot) {
        dwTd.textContent = '-';
      } else {
        var rowType = primaryType;
        if (isSub) {
          var pill = tr.querySelector('.krito-type-pill-v1631');
          if (pill) {
            var cls = String(pill.className || '').split(/\s+/).find(function(x) { return x.indexOf('krito-tp-') === 0; });
            if (cls) rowType = cls.slice('krito-tp-'.length);
          }
        }
        var pData = getCachedPeriod(rowType);
        var dCnt = countPartyDatesInDaily37B(pData, lastPartyName, '');
        if (dCnt > 0 || findStoreObj37B(pData, lastPartyName)) {
          dwTd.innerHTML = '<button type="button" class="krito-dw-btn-v1637" data-open-dw-v1637="1" data-mode="STANDARD" data-scope="PARTY" data-party="' + esc37B(lastPartyName) + '" data-type="' + esc37B(rowType) + '" title="View Date-Wise Report for ' + esc37B(lastPartyName) + ' (' + esc37B(rowType) + ')"><span class="krito-dw-ico-v1637">+</span>' + (dCnt > 0 ? (' ' + dCnt) : '') + '</button>';
        } else {
          dwTd.innerHTML = '<span style="color:#94a3b8;">-</span>';
        }
      }
    }
  }

  // =========================================================================
  // 5. INJECT "Date Wise" COLUMN INSIDE ALL UNIT / LOCATION FULL-SCREEN POPUPS
  // =========================================================================
  function injectDateWiseIntoOpenUnitModalsV1637B() {
    var modals = document.querySelectorAll('.fs-modal-card');
    for (var m = 0; m < modals.length; m++) {
      var card = modals[m];
      if (card.closest('#kritoDateWiseDrillModalRootV1637') || card.closest('#kritoDateUnitPopupRootV1637') || card.closest('#kritoDateDetailModalRootV1626')) continue;

      var titleTxt = (card.querySelector('.fs-modal-head') ? card.querySelector('.fs-modal-head').textContent : '').trim();
      var isActiveStoreModal = titleTxt.indexOf('Active Stores Breakdown') !== -1 || titleTxt.indexOf('Multi-Unit Locations') !== -1;
      if (!isActiveStoreModal) continue;

      var tbl = card.querySelector('table');
      if (!tbl || tbl.getAttribute('data-dw-injected-v1637') === '1') continue;
      var theadRow = tbl.querySelector('thead tr');
      var tbody = tbl.querySelector('tbody');
      if (!theadRow || !tbody) continue;

      var ths = Array.from(theadRow.children);
      var custIdx = -1, partyColIdx = -1;
      for (var c = 0; c < ths.length; c++) {
        var u = (ths[c].textContent || '').trim().toUpperCase();
        if (u.indexOf('CUSTOMER NAME') !== -1) custIdx = c;
        else if (u.indexOf('PARTY / STORE') !== -1) partyColIdx = c;
      }
      if (custIdx < 0) continue;

      tbl.setAttribute('data-dw-injected-v1637', '1');

      var modalParty = '';
      var tm = titleTxt.match(/^\s*🏢?\s*(.+?)\s*[—–-]\s*Active Stores Breakdown/);
      if (tm) modalParty = tm[1].trim();

      var thDw = document.createElement('th');
      thDw.className = 'krito-th-dw-v1637';
      thDw.textContent = 'Date Wise';
      theadRow.children[custIdx].insertAdjacentElement('afterend', thDw);

      var rows = Array.from(tbody.children);
      var lastParty = modalParty;
      var lastUnit = '';
      var defType = (typeof ACTIVE_DATA_TYPE !== 'undefined') ? ACTIVE_DATA_TYPE : 'TERTIARY';

      for (var r = 0; r < rows.length; r++) {
        var tr = rows[r];
        if (!tr || tr.tagName !== 'TR') continue;
        if (tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('expand-drawer-row')) {
          var dTd = tr.querySelector('td');
          if (dTd) dTd.setAttribute('colspan', String(theadRow.children.length));
          continue;
        }
        if (tr.children.length <= custIdx) continue;

        var isTot = tr.classList.contains('total-row');
        var isSub = tr.classList.contains('krito-type-subrow-v1631');

        if (!isTot && !isSub) {
          if (partyColIdx >= 0 && tr.children[partyColIdx]) {
            var pT = String(tr.children[partyColIdx].textContent || '').trim();
            if (pT && pT !== '↳') lastParty = pT;
          }
          var uT = String(tr.children[custIdx].textContent || '').trim();
          if (uT && uT !== '↳') lastUnit = uT;
        }

        var rowType = defType;
        var pill = tr.querySelector('.krito-type-pill-v1631');
        if (pill) {
          var cl = String(pill.className || '').split(/\s+/).find(function(x) { return x.indexOf('krito-tp-') === 0; });
          if (cl) rowType = cl.slice('krito-tp-'.length);
        }

        var tdDw = document.createElement('td');
        tdDw.className = 'krito-td-dw-v1637';
        if (isTot) {
          tdDw.textContent = '-';
        } else {
          tdDw.innerHTML = '<button type="button" class="krito-dw-btn-v1637" data-open-dw-v1637="1" data-mode="STANDARD" data-scope="UNIT" data-party="' + esc37B(lastParty) + '" data-unit="' + esc37B(lastUnit) + '" data-type="' + esc37B(rowType) + '" title="View Date-Wise Report for ' + esc37B(lastUnit) + '"><span class="krito-dw-ico-v1637">+</span></button>';
        }
        tr.children[custIdx].insertAdjacentElement('afterend', tdDw);
      }
    }
  }

  // =========================================================================
  // EVENT LISTENERS, OBSERVERS & HOOKS
  // =========================================================================
  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var dwBtn = t.closest('[data-open-dw-v1637]');
    if (dwBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      openDateDrillModalV1637({
        mode: dwBtn.getAttribute('data-mode') || 'STANDARD',
        typeKey: dwBtn.getAttribute('data-type') || 'TERTIARY',
        scope: dwBtn.getAttribute('data-scope') || 'PARTY',
        party: dwBtn.getAttribute('data-party') || '',
        unit: dwBtn.getAttribute('data-unit') || '',
        cluster: dwBtn.getAttribute('data-cluster') || ''
      });
      return;
    }

    var urepBtn = t.closest('[data-open-urep-v1637]');
    if (urepBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      openUnitRepModalV1637(
        urepBtn.getAttribute('data-open-urep-v1637') || 'SELL_THRU',
        urepBtn.getAttribute('data-party') || ''
      );
      return;
    }

    var urepAttrBtn = t.closest('[data-urep-attr-v1637]');
    if (urepAttrBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var k = urepAttrBtn.getAttribute('data-urep-attr-v1637') || '';
      UNIT_REP_MODAL.openAttrKey = (UNIT_REP_MODAL.openAttrKey === k) ? '' : k;
      renderUnitRepModalV1637();
      return;
    }

    if (t.closest('[data-mtype-key-v1631]') || t.closest('#kritoHideColWrapV1626')) {
      setTimeout(injectDateWiseColumnInStoreTableV1637B, 30);
    }
    setTimeout(injectDateWiseIntoOpenUnitModalsV1637B, 40);
  }, true);

  document.addEventListener('input', function(ev) {
    if (!ev.target) return;
    if (ev.target.id === 'kritoDateDrillSearchV1637') {
      DATE_DRILL_MODAL.search = ev.target.value || '';
      renderDateDrillModalV1637();
    } else if (ev.target.id === 'kritoUnitRepSearchV1637') {
      UNIT_REP_MODAL.search = ev.target.value || '';
      renderUnitRepModalV1637();
    }
  });

  document.addEventListener('keydown', function(ev) {
    if (ev.key !== 'Escape') return;
    if (DATE_DRILL_MODAL.open) { ev.stopPropagation(); window.closeDateDrillModalV1637(); return; }
    if (UNIT_REP_MODAL.open) { ev.stopPropagation(); window.closeUnitRepModalV1637(); return; }
    if (REP_FULLSCREEN) {
      var card = document.getElementById('kritoReportsPanelV1631');
      if (card) {
        REP_FULLSCREEN = false;
        card.classList.remove('krito-rep-fullscreen-v1637');
        document.body.style.overflow = '';
        var fsB = document.getElementById('kritoRepFsBtnV1637');
        if (fsB) { fsB.classList.remove('is-expanded'); fsB.textContent = '⛶ Full Screen'; }
      }
    }
  }, true);

  function runAllV1637B() {
    injectDateWiseColumnInStoreTableV1637B();
    enhanceReportsPanelV1637B();
    injectDateWiseIntoOpenUnitModalsV1637B();
  }

  if (typeof window.renderKritoReportsPanelV1631 === 'function' && !window.renderKritoReportsPanelV1631._v1637B) {
    var _origRep37B = window.renderKritoReportsPanelV1631;
    window.renderKritoReportsPanelV1631 = function() {
      var res = _origRep37B.apply(this, arguments);
      enhanceReportsPanelV1637B();
      return res;
    };
    window.renderKritoReportsPanelV1631._v1637B = true;
  }

  if (typeof window.applyAllMultiTypeTablesV1631 === 'function' && !window.applyAllMultiTypeTablesV1631._v1637B) {
    var _origApply37B = window.applyAllMultiTypeTablesV1631;
    window.applyAllMultiTypeTablesV1631 = function() {
      var res = _origApply37B.apply(this, arguments);
      runAllV1637B();
      return res;
    };
    window.applyAllMultiTypeTablesV1631._v1637B = true;
  }

  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v1637B) {
    var _origUpd37B = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      cleanDateWiseColBeforeSortV1637B();
      var res = _origUpd37B.apply(this, arguments);
      injectDateWiseColumnInStoreTableV1637B();
      return res;
    };
    window.updateStoreTableBodyOnly._v1637B = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1637B) {
    var _origRen37B = window.renderApp;
    window.renderApp = function() {
      cleanDateWiseColBeforeSortV1637B();
      var res = _origRen37B.apply(this, arguments);
      runAllV1637B();
      return res;
    };
    window.renderApp._v1637B = true;
  }

  if (typeof MutationObserver === 'function') {
    var bodyObs = new MutationObserver(function() {
      injectDateWiseIntoOpenUnitModalsV1637B();
    });
    var uRoot = document.getElementById('kritoUnitFsModalRootV1634');
    if (uRoot) bodyObs.observe(uRoot, { childList: true, subtree: true });
    var modalContainers = document.querySelectorAll('[id*="Modal"], [id*="modal"], [id*="Popup"]');
    for (var mc = 0; mc < modalContainers.length; mc++) {
      if (modalContainers[mc].id !== 'kritoDateWiseDrillModalRootV1637' && modalContainers[mc].id !== 'kritoDateUnitPopupRootV1637') {
        bodyObs.observe(modalContainers[mc], { childList: true });
      }
    }
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    runAllV1637B();
  }

})();

/* ===== BLOCK S021_installKritoLiveFixesV1638 ===== */
(function installKritoLiveFixesV1638() {

  if (window._kritoLiveFixesV1638Installed) return;
  window._kritoLiveFixesV1638Installed = true;

  var css = [
    /* 1. Header Data Mode Toggle Button */
    '.krito-hdrmode-btn-v1638{display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:5px 11px;border-radius:8px;border:1.5px solid #0f766e;background:#f0fdfa;color:#115e59;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;vertical-align:middle;}',
    '.krito-hdrmode-btn-v1638:hover{background:#ccfbf1;}',
    '.krito-hdrmode-btn-v1638.is-all{background:#0f766e;color:#ffffff;border-color:#0d9488;box-shadow:0 2px 6px rgba(15,118,110,0.28);}',
    '.krito-hdrmode-tag-v1638{font-size:9.5px;padding:1px 6px;border-radius:99px;background:rgba(15,118,110,0.14);color:#115e59;font-weight:800;}',
    '.krito-hdrmode-btn-v1638.is-all .krito-hdrmode-tag-v1638{background:rgba(255,255,255,0.22);color:#ffffff;}',

    /* 2. Connected Stock Multi-Month Picker (Manager Summary + Store Data) */
    '.krito-stkmon-wrap-v1638{position:relative;display:inline-flex;align-items:center;vertical-align:middle;}',
    '.krito-stkmon-btn-v1638{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:7px;border:1.5px solid #0284c7;background:#e0f2fe;color:#0369a1;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;line-height:1.25;}',
    '.krito-stkmon-btn-v1638:hover{background:#bae6fd;}',
    '.krito-stkmon-btn-v1638.is-custom{background:#0284c7;color:#ffffff;border-color:#0369a1;box-shadow:0 2px 6px rgba(2,132,199,0.28);}',
    '.krito-stkmon-menu-v1638{position:absolute;top:calc(100% + 6px);left:0;min-width:230px;max-width:290px;max-height:300px;overflow-y:auto;background:#ffffff;border:1.5px solid #38bdf8;border-radius:10px;box-shadow:0 12px 30px rgba(15,23,42,0.2);padding:8px;z-index:100025;display:none;}',
    '.krito-stkmon-menu-v1638.is-open{display:block;}',
    '.krito-stkmon-head-v1638{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid #e2e8f0;font-size:11px;font-weight:800;color:#0f172a;}',
    '.krito-stkmon-head-v1638 button{background:#0284c7;color:#ffffff;border:none;border-radius:5px;padding:2px 7px;font-size:10px;font-weight:800;cursor:pointer;}',
    '.krito-stkmon-item-v1638{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 6px;border-radius:6px;font-size:11.5px;font-weight:700;color:#334155;cursor:pointer;user-select:none;}',
    '.krito-stkmon-item-v1638:hover{background:#f0f9ff;}',
    '.krito-stkmon-item-v1638 input{margin:0;width:14px;height:14px;cursor:pointer;}',
    '.krito-stkmon-qty-v1638{font-size:10px;color:#0284c7;font-weight:800;background:#e0f2fe;padding:1px 6px;border-radius:99px;}',

    /* 3. Date-Wise Unit Breakdown Inline Sub-Table */
    'tr.krito-dw-unit-subrow-v1638 > td{background:#f0f9ff !important;padding:8px 14px !important;white-space:normal !important;border-bottom:1.5px solid #7dd3fc !important;}',
    '.krito-dw-unit-box-v1638{background:#ffffff;border:1px solid #93c5fd;border-radius:9px;overflow:hidden;}',
    '.krito-dw-unit-head-v1638{background:#eff6ff;color:#1e40af;padding:6px 10px;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #bfdbfe;}',
    '.krito-dw-unit-tbl-v1638{width:100%;border-collapse:collapse;font-size:11px;}',
    '.krito-dw-unit-tbl-v1638 th{background:#f8fafc;color:#334155;padding:5px 8px;border-bottom:1px solid #cbd5e1;text-align:left;font-weight:800;}',
    '.krito-dw-unit-tbl-v1638 td{padding:5px 8px;border-bottom:1px solid #f1f5f9;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoLiveFixesCssV1638';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  var HEADER_DATA_MODE = 'DEFAULT';
  var ORIG_ALLOWED_HDR_VALS_MAP = {};

  var STOCK_MONTHS_STATE = { brand: '', customMonths: [], openMenuId: '' };
  window._kritoStockMonthsStateV1638 = STOCK_MONTHS_STATE;

  var DW_MODAL = {
    open: false, mode: 'STANDARD', typeKey: 'TERTIARY', scope: 'PARTY',
    party: '', unit: '', cluster: '', search: '', openDateIso: ''
  };

  var dwModalRoot = document.getElementById('kritoDateWiseDrillModalRootV1637');
  if (!dwModalRoot) {
    dwModalRoot = document.createElement('div');
    dwModalRoot.id = 'kritoDateWiseDrillModalRootV1637';
    document.body.appendChild(dwModalRoot);
  }

  function esc38(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ38(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI38(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtDec38(v) {
    var n = Number(v);
    return isFinite(n) ? n.toFixed(2) : '0.00';
  }

  function growthHtml38(cur, ly) {
    if (typeof calcGrowthBadgeHtml === 'function') return calcGrowthBadgeHtml(cur, ly);
    if (!ly) return cur > 0 ? '<span style="color:#0284c7;font-weight:800;">★ NEW</span>' : '0.0%';
    var p = (((cur - ly) / Math.abs(ly)) * 100).toFixed(1);
    var col = Number(p) >= 0 ? '#16a34a' : '#dc2626';
    return '<span style="color:' + col + ';font-weight:800;">' + (Number(p) >= 0 ? '+' : '') + p + '%</span>';
  }

  function sellThruBadge38(tert, base) {
    if (!base || base <= 0) return '<span style="color:#94a3b8;font-weight:700;">-</span>';
    var pct = (tert / base) * 100;
    var cls = pct >= 60 ? 'krito-st-hi' : (pct >= 30 ? 'krito-st-mid' : 'krito-st-lo');
    return '<span class="krito-st-pct-v1631 ' + cls + '">' + pct.toFixed(1) + '%</span>';
  }

  function getCaseEntry38(mapObj, key) {
    if (!mapObj || !key) return null;
    if (mapObj[key]) return mapObj[key];
    var up = String(key).trim().toUpperCase();
    var ks = Object.keys(mapObj);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return mapObj[ks[i]];
    }
    return null;
  }

  function getRawPeriodObj38(typeKey, periodOpt) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      var pk = periodOpt || (typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '');
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[br] && ds[br][pk]) return ds[br][pk];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br] && LIVE_PAYLOAD.brands[br][pk]) {
        return LIVE_PAYLOAD.brands[br][pk];
      }
      return null;
    } catch (e) { return null; }
  }

  function getPinnedHeaders38() {
    var out = [];
    var tb = document.getElementById('liveStoreTbody');
    var tbl = tb ? tb.closest('table') : null;
    var tr = tbl ? tbl.querySelector('thead tr') : null;
    if (tr) {
      for (var i = 0; i < tr.children.length; i++) {
        var th = tr.children[i];
        var txt = th.textContent || '';
        var raw = (th.getAttribute('data-orig-title-v1624') || txt).replace(/📌|❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
        if (txt.indexOf('📌') !== -1 || raw.indexOf('Master_') === 0) out.push(raw);
      }
    }
    return out;
  }

  // =========================================================================
  // FEATURE 2B: HEADER DATA MODE ('DEFAULT' = LINK CREATED RIGHTS | 'ALL' = ALL DATA)
  // =========================================================================
  function snapshotOriginalLinkAllowedHeaderVals38() {
    try {
      if (typeof ACTIVE_LINK === 'undefined' || !ACTIVE_LINK || !ACTIVE_LINK.id) return;
      var lid = ACTIVE_LINK.id;
      if (!(lid in ORIG_ALLOWED_HDR_VALS_MAP)) {
        ORIG_ALLOWED_HDR_VALS_MAP[lid] = ACTIVE_LINK.allowedHeaderValues
          ? JSON.parse(JSON.stringify(ACTIVE_LINK.allowedHeaderValues))
          : {};
      }
    } catch (e) {}
  }

  function getEffectiveHeaderAllowedSet38(headerName) {
    if (HEADER_DATA_MODE === 'ALL') return null;
    snapshotOriginalLinkAllowedHeaderVals38();
    try {
      if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS && SELECTED_ATTR_SUBVALS[headerName] instanceof Set && SELECTED_ATTR_SUBVALS[headerName].size > 0) {
        return SELECTED_ATTR_SUBVALS[headerName];
      }
      if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.id) {
        var origMap = ORIG_ALLOWED_HDR_VALS_MAP[ACTIVE_LINK.id];
        if (origMap && Array.isArray(origMap[headerName]) && origMap[headerName].length > 0) {
          return new Set(origMap[headerName]);
        }
      }
    } catch (e) {}
    return null;
  }

  function sumAttrMapWithMode38(valMap, headerName) {
    if (!valMap || typeof valMap !== 'object') return { qty: 0, count: 0, entries: [] };
    var allowSet = getEffectiveHeaderAllowedSet38(headerName);
    var sum = 0, entries = [];
    var ks = Object.keys(valMap);
    for (var i = 0; i < ks.length; i++) {
      var v = ks[i];
      if (allowSet && !allowSet.has(v)) continue;
      var q = Number(valMap[v]) || 0;
      if (q === 0) continue;
      sum += q;
      entries.push({ val: v, qty: q });
    }
    entries.sort(function(a, b) { return b.qty - a.qty; });
    return { qty: sum, count: entries.length, entries: entries };
  }

  function toggleHeaderDataMode38() {
    snapshotOriginalLinkAllowedHeaderVals38();
    HEADER_DATA_MODE = (HEADER_DATA_MODE === 'ALL') ? 'DEFAULT' : 'ALL';

    try {
      var lid = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.id) ? ACTIVE_LINK.id : '';
      var origMap = lid ? (ORIG_ALLOWED_HDR_VALS_MAP[lid] || {}) : {};
      var mData = getRawPeriodObj38(typeof ACTIVE_DATA_TYPE !== 'undefined' ? ACTIVE_DATA_TYPE : 'TERTIARY');

      if (HEADER_DATA_MODE === 'ALL') {
        if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) ACTIVE_LINK.allowedHeaderValues = {};
        if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS && mData && mData.attributes) {
          Object.keys(mData.attributes).forEach(function(h) {
            var vals = Array.isArray(mData.attributes[h].values) ? mData.attributes[h].values : Object.keys(mData.attributes[h].totals || {});
            SELECTED_ATTR_SUBVALS[h] = new Set(vals);
          });
        }
      } else {
        if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) ACTIVE_LINK.allowedHeaderValues = JSON.parse(JSON.stringify(origMap));
        if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS && mData && mData.attributes) {
          Object.keys(mData.attributes).forEach(function(h) {
            if (Array.isArray(origMap[h]) && origMap[h].length > 0) {
              SELECTED_ATTR_SUBVALS[h] = new Set(origMap[h]);
            } else {
              var vals = Array.isArray(mData.attributes[h].values) ? mData.attributes[h].values : Object.keys(mData.attributes[h].totals || {});
              SELECTED_ATTR_SUBVALS[h] = new Set(vals);
            }
          });
        }
      }
    } catch (e) {}

    if (typeof window.renderApp === 'function') window.renderApp();
    else runAllV1638();
  }

  function makeHeaderModeBtnHtml38() {
    var isAll = (HEADER_DATA_MODE === 'ALL');
    return isAll
      ? '<span>🌐 All Header Data</span><span class="krito-hdrmode-tag-v1638">⇄ Link Default</span>'
      : '<span>🔒 Link Default Data</span><span class="krito-hdrmode-tag-v1638">⇄ Show All</span>';
  }

  function mountHeaderDataModeToggleBtn38() {
    snapshotOriginalLinkAllowedHeaderVals38();
    var attrBar = document.querySelector('.attr-bar');
    if (attrBar) {
      var anchor = document.getElementById('kritoHeaderLayoutToggleBtnV1624') || attrBar.querySelector('select');
      if (anchor) {
        var btn = document.getElementById('kritoHeaderDataModeBtnV1638');
        if (!btn) {
          btn = document.createElement('button');
          btn.id = 'kritoHeaderDataModeBtnV1638';
          btn.type = 'button';
          btn.className = 'krito-hdrmode-btn-v1638';
          btn.onclick = function(ev) {
            ev.preventDefault(); ev.stopPropagation();
            toggleHeaderDataMode38();
          };
        }
        btn.classList.toggle('is-all', HEADER_DATA_MODE === 'ALL');
        btn.innerHTML = makeHeaderModeBtnHtml38();
        btn.title = HEADER_DATA_MODE === 'ALL'
          ? 'Showing ALL Header Data (Click to restore Link Creation Default)'
          : 'Showing Link Creation Default Header Data (Click to show ALL Header Data)';
        if (btn.previousElementSibling !== anchor) anchor.insertAdjacentElement('afterend', btn);
      }
    }
  }

  // =========================================================================
  // FEATURE 3: CONNECTED MULTI-MONTH STOCK SELECTOR (MANAGER SUMMARY + STORE DATA)
  // =========================================================================
  function getAvailableStockMonthsForBrand38() {
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var ds = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.STOCK)
      ? LIVE_PAYLOAD.datasets.STOCK[br] : null;
    if (!ds) return [];
    return Object.keys(ds).filter(function(pk) {
      return /^[A-Z]{3}-\d{4}$/.test(pk);
    }).sort(function(a, b) {
      var ma = a.match(/^([A-Z]{3})-(\d{4})$/);
      var mb = b.match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
  }

  function getActiveStockMonthsList38() {
    var curBrand = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    if (STOCK_MONTHS_STATE.brand !== curBrand) {
      STOCK_MONTHS_STATE.brand = curBrand;
      STOCK_MONTHS_STATE.customMonths = [];
    }
    var avail = getAvailableStockMonthsForBrand38();
    var validCustom = STOCK_MONTHS_STATE.customMonths.filter(function(m) { return avail.indexOf(m) !== -1; });
    STOCK_MONTHS_STATE.customMonths = validCustom;
    if (validCustom.length > 0) return validCustom;
    var curM = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    return curM ? [curM] : avail.slice(0, 1);
  }

  function isCustomStockMonthActive38() {
    var list = getActiveStockMonthsList38();
    var curM = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    return list.length > 1 || (list.length === 1 && list[0] !== curM);
  }

  function getStockMonthsShortTag38() {
    var list = getActiveStockMonthsList38();
    if (list.length === 0) return '';
    if (list.length === 1) return list[0];
    return list.length + ' Months';
  }

  function getAggregatedStockPeriodData38(periodListOpt) {
    var months = periodListOpt || getActiveStockMonthsList38();
    if (!months || months.length === 0) return null;
    if (months.length === 1) return getRawPeriodObj38('STOCK', months[0]);

    var mgrMap = {}, mgrStoresSet = {}, storeMap = {}, attrMap = {};
    var dailyRows = [], dailyPDict = [], dailyPIdx = {}, dailyCDict = [], dailyCIdx = {};
    var uDailyRows = [], uDailyUDict = [], uDailyUIdx = {};

    for (var mi = 0; mi < months.length; mi++) {
      var pObj = getRawPeriodObj38('STOCK', months[mi]);
      if (!pObj) continue;

      if (Array.isArray(pObj.stores)) {
        for (var si = 0; si < pObj.stores.length; si++) {
          var st = pObj.stores[si];
          if (!st || !st.party) continue;
          var pUp = String(st.party).trim().toUpperCase();
          var mName = st.manager || 'Unassigned';
          var mUp = mName.trim().toUpperCase();

          if (!mgrMap[mUp]) { mgrMap[mUp] = { manager: mName, stores: 0, qty: 0, net: 0, mrp: 0, disc: 0 }; mgrStoresSet[mUp] = new Set(); }
          mgrStoresSet[mUp].add(pUp);
          mgrMap[mUp].qty += Number(st.qty) || 0; mgrMap[mUp].net += Number(st.net) || 0;
          mgrMap[mUp].mrp += Number(st.mrp) || 0; mgrMap[mUp].disc += Number(st.disc) || 0;

          if (!storeMap[pUp]) {
            storeMap[pUp] = {
              party: st.party, manager: mName, qty: 0, net: 0, mrp: 0, disc: 0,
              lastUpd: st.lastUpd || '', lastUpdTs: Number(st.lastUpdTs) || 0, _subMap: {}
            };
          }
          var dst = storeMap[pUp];
          dst.qty += Number(st.qty) || 0; dst.net += Number(st.net) || 0;
          dst.mrp += Number(st.mrp) || 0; dst.disc += Number(st.disc) || 0;
          if ((Number(st.lastUpdTs) || 0) >= dst.lastUpdTs && st.lastUpd) {
            dst.lastUpd = st.lastUpd; dst.lastUpdTs = Number(st.lastUpdTs) || 0;
          }

          var subs = (Array.isArray(st.subStores) && st.subStores.length > 0)
            ? st.subStores
            : [{ store: st.party, manager: mName, qty: st.qty || 0, net: st.net || 0, mrp: st.mrp || 0, disc: st.disc || 0, attrs: null }];
          for (var ui = 0; ui < subs.length; ui++) {
            var su = subs[ui];
            var uUp = String(su.store || st.party).trim().toUpperCase();
            if (!dst._subMap[uUp]) dst._subMap[uUp] = { store: su.store || st.party, manager: su.manager || mName, qty: 0, net: 0, mrp: 0, disc: 0, attrs: {} };
            var du = dst._subMap[uUp];
            du.qty += Number(su.qty) || 0; du.net += Number(su.net) || 0;
            du.mrp += Number(su.mrp) || 0; du.disc += Number(su.disc) || 0;
            if (su.attrs && typeof su.attrs === 'object') {
              Object.keys(su.attrs).forEach(function(hName) {
                if (!du.attrs[hName]) du.attrs[hName] = {};
                Object.keys(su.attrs[hName] || {}).forEach(function(v) {
                  du.attrs[hName][v] = (du.attrs[hName][v] || 0) + (Number(su.attrs[hName][v]) || 0);
                });
              });
            }
          }
        }
      }

      if (pObj.attributes && typeof pObj.attributes === 'object') {
        Object.keys(pObj.attributes).forEach(function(hName) {
          var srcA = pObj.attributes[hName];
          if (!srcA) return;
          if (!attrMap[hName]) attrMap[hName] = { values: [], _valSet: new Set(), totals: {}, byManager: {}, byStore: {} };
          var dstA = attrMap[hName];
          Object.keys(srcA.totals || {}).forEach(function(v) {
            dstA._valSet.add(v);
            dstA.totals[v] = (dstA.totals[v] || 0) + (Number(srcA.totals[v]) || 0);
          });
          Object.keys(srcA.byManager || {}).forEach(function(mk) {
            if (!dstA.byManager[mk]) dstA.byManager[mk] = {};
            Object.keys(srcA.byManager[mk] || {}).forEach(function(v) {
              dstA.byManager[mk][v] = (dstA.byManager[mk][v] || 0) + (Number(srcA.byManager[mk][v]) || 0);
            });
          });
          Object.keys(srcA.byStore || {}).forEach(function(sk) {
            if (!dstA.byStore[sk]) dstA.byStore[sk] = {};
            Object.keys(srcA.byStore[sk] || {}).forEach(function(v) {
              dstA.byStore[sk][v] = (dstA.byStore[sk][v] || 0) + (Number(srcA.byStore[sk][v]) || 0);
            });
          });
        });
      }

      if (pObj.daily && Array.isArray(pObj.daily.r)) {
        var sp = pObj.daily.p || [], sc = pObj.daily.c || [];
        for (var di = 0; di < pObj.daily.r.length; di++) {
          var dr = pObj.daily.r[di];
          var remapped = (Array.isArray(dr[6]) ? dr[6] : []).map(function(pe) {
            var pn = sp[pe[0]] || 'UNKNOWN', cn = sc[pe[1]] || 'UNASSIGNED';
            var pi = dailyPIdx[pn]; if (pi === undefined) { pi = dailyPDict.length; dailyPDict.push(pn); dailyPIdx[pn] = pi; }
            var ci = dailyCIdx[cn]; if (ci === undefined) { ci = dailyCDict.length; dailyCDict.push(cn); dailyCIdx[cn] = ci; }
            return [pi, ci, pe[2], pe[3], pe[4], pe[5]];
          });
          dailyRows.push([dr[0], dr[1], dr[2], dr[3], dr[4], dr[5], remapped]);
        }
      }

      if (pObj.unitDaily && Array.isArray(pObj.unitDaily.r)) {
        var suL = pObj.unitDaily.u || [];
        for (var udi = 0; udi < pObj.unitDaily.r.length; udi++) {
          var udr = pObj.unitDaily.r[udi];
          var uRemap = (Array.isArray(udr[2]) ? udr[2] : []).map(function(ue) {
            var un = suL[ue[0]] || '';
            var ni = uDailyUIdx[un]; if (ni === undefined) { ni = uDailyUDict.length; uDailyUDict.push(un); uDailyUIdx[un] = ni; }
            return [ni, ue[1], ue[2], ue[3], ue[4], ue[5] || 0];
          });
          uDailyRows.push([udr[0], udr[1], uRemap]);
        }
      }
    }

    var managersArr = Object.keys(mgrMap).map(function(mk) {
      var m = mgrMap[mk];
      m.stores = mgrStoresSet[mk] ? mgrStoresSet[mk].size : 0;
      m.discPct = m.mrp > 0 ? Number(((m.disc / m.mrp) * 100).toFixed(2)) : 0;
      return m;
    });

    var storesArr = Object.values(storeMap).map(function(st) {
      st.discPct = st.mrp > 0 ? Number(((st.disc / st.mrp) * 100).toFixed(2)) : 0;
      st.subStores = Object.values(st._subMap).sort(function(a, b) { return (b.net || b.qty) - (a.net || a.qty); });
      delete st._subMap;
      return st;
    });

    Object.keys(attrMap).forEach(function(h) {
      attrMap[h].values = Array.from(attrMap[h]._valSet);
      delete attrMap[h]._valSet;
    });

    dailyRows.sort(function(a, b) { return String(a[0]).localeCompare(String(b[0])); });
    uDailyRows.sort(function(a, b) { return String(a[0]).localeCompare(String(b[0])); });

    return {
      managers: managersArr, stores: storesArr, attributes: attrMap,
      daily: { mode: 'DATE', p: dailyPDict, c: dailyCDict, r: dailyRows },
      unitDaily: uDailyRows.length > 0 ? { u: uDailyUDict, r: uDailyRows } : null
    };
  }

  function getStockLyPeriodData38() {
    var months = getActiveStockMonthsList38();
    if (!months || months.length === 0) return null;
    var lyMonths = months.map(function(m) {
      if (typeof getLastYearPeriodKey === 'function') return getLastYearPeriodKey(m);
      var mm = String(m).match(/^([A-Z]{3})-(\d{4})$/);
      return mm ? (mm[1] + '-' + (parseInt(mm[2], 10) - 1)) : '';
    }).filter(Boolean);
    return lyMonths.length > 0 ? getAggregatedStockPeriodData38(lyMonths) : null;
  }

  function isStockTypeSelectedInManagerBar38() {
    var st = window._kritoMultiTypeStateV1631;
    var isTert = (typeof ACTIVE_DATA_TYPE === 'undefined' || ACTIVE_DATA_TYPE === 'TERTIARY');
    return isTert && st && Array.isArray(st.selectedTypes) && st.selectedTypes.indexOf('STOCK') !== -1;
  }

  function buildStockMonthPickerHtml38(menuId) {
    var avail = getAvailableStockMonthsForBrand38();
    var activeList = getActiveStockMonthsList38();
    var activeSet = new Set(activeList);
    var isCustom = isCustomStockMonthActive38();
    var isOpen = (STOCK_MONTHS_STATE.openMenuId === menuId);
    var lbl = isCustom
      ? ('📦 Stock: ' + (activeList.length === 1 ? activeList[0] : (activeList.length + ' Months')) + ' ▼')
      : ('📦 Stock Month: ' + (activeList[0] || '-') + ' ▼');

    var itemsHtml = avail.map(function(m) {
      var pObj = getRawPeriodObj38('STOCK', m);
      var q = (pObj && pObj.grandTotal) ? (Number(pObj.grandTotal.qty) || 0) : 0;
      var chk = activeSet.has(m);
      return '<label class="krito-stkmon-item-v1638">' +
        '<span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-stkmon-chk-v1638="' + esc38(m) + '"' + (chk ? ' checked' : '') + '><span>' + esc38(m) + '</span></span>' +
        '<span class="krito-stkmon-qty-v1638">' + fmtQ38(q) + ' Qty</span>' +
      '</label>';
    }).join('') || '<div style="padding:6px;font-size:11px;color:#64748b;">No Stock months uploaded yet.</div>';

    return '<button type="button" class="krito-stkmon-btn-v1638' + (isCustom ? ' is-custom' : '') + '" data-stkmon-toggle-v1638="' + menuId + '" title="Select 1 or Multiple Months for Stock Data (Synced across Manager Summary &amp; Individual Store Data)">' + esc38(lbl) + '</button>' +
      '<div class="krito-stkmon-menu-v1638' + (isOpen ? ' is-open' : '') + '">' +
        '<div class="krito-stkmon-head-v1638">' +
          '<span>Select Stock Month(s)</span>' +
          '<button type="button" data-stkmon-reset-v1638="1">Current</button>' +
        '</div>' +
        itemsHtml +
      '</div>';
  }

  function mountConnectedStockMonthPickers38() {
    var showPicker = isStockTypeSelectedInManagerBar38() && getAvailableStockMonthsForBrand38().length > 0;

    // 1. Inside Manager-Wise Summary button bar (right next to ☑️ Stock)
    var mgrWrap = document.getElementById('kritoStkMonWrapMgrV1638');
    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    var stkBtn = bar ? bar.querySelector('[data-mtype-key-v1631="STOCK"]') : null;

    if (!showPicker || !stkBtn) {
      if (mgrWrap) mgrWrap.remove();
    } else {
      if (!mgrWrap) {
        mgrWrap = document.createElement('span');
        mgrWrap.id = 'kritoStkMonWrapMgrV1638';
        mgrWrap.className = 'krito-stkmon-wrap-v1638';
      }
      mgrWrap.innerHTML = buildStockMonthPickerHtml38('MGR');
      if (mgrWrap.previousElementSibling !== stkBtn) stkBtn.insertAdjacentElement('afterend', mgrWrap);
    }

    // 2. Synced Mirror inside Individual Store Data toolbar (100% Connected)
    var storeWrap = document.getElementById('kritoStkMonWrapStoreV1638');
    var anchor = document.getElementById('kritoMultiUnitBtnV1634') || document.getElementById('kritoHideColWrapV1626') || document.getElementById('kritoStoreExpandFsBtnV1624');

    if (!showPicker || !anchor || !anchor.parentElement) {
      if (storeWrap) storeWrap.remove();
    } else {
      if (!storeWrap) {
        storeWrap = document.createElement('span');
        storeWrap.id = 'kritoStkMonWrapStoreV1638';
        storeWrap.className = 'krito-stkmon-wrap-v1638';
        storeWrap.style.marginLeft = '8px';
      }
      storeWrap.innerHTML = buildStockMonthPickerHtml38('STORE');
      if (storeWrap.previousElementSibling !== anchor) anchor.insertAdjacentElement('afterend', storeWrap);
    }
  }

  function updateStockSubRowsInManagerAndStoreTables38() {
    if (!isStockTypeSelectedInManagerBar38()) return;
    var isCustom = isCustomStockMonthActive38();
    var pData = getAggregatedStockPeriodData38();
    var lyData = getStockLyPeriodData38();
    var badgeSuffix = isCustom ? (' • ' + getStockMonthsShortTag38()) : '';

    var mgrMap = {}, mgrTot = { stores: 0, qty: 0, net: 0, mrp: 0, disc: 0 };
    var lyMgrMap = {}, lyMgrTot = { qty: 0, net: 0 };
    var storeMap = {}, storeTot = { qty: 0, net: 0, mrp: 0, disc: 0 };
    var lyStoreMap = {}, lyStoreTot = { qty: 0, net: 0 };

    if (pData && Array.isArray(pData.managers)) {
      pData.managers.forEach(function(m) {
        var mk = String(m.manager || 'Unassigned').trim().toUpperCase();
        mgrMap[mk] = m;
        mgrTot.stores += Number(m.stores) || 0; mgrTot.qty += Number(m.qty) || 0;
        mgrTot.net += Number(m.net) || 0; mgrTot.mrp += Number(m.mrp) || 0; mgrTot.disc += Number(m.disc) || 0;
      });
    }
    if (lyData && Array.isArray(lyData.managers)) {
      lyData.managers.forEach(function(m) {
        var mk = String(m.manager || 'Unassigned').trim().toUpperCase();
        lyMgrMap[mk] = m; lyMgrTot.qty += Number(m.qty) || 0; lyMgrTot.net += Number(m.net) || 0;
      });
    }
    if (pData && Array.isArray(pData.stores)) {
      pData.stores.forEach(function(s) {
        var sk = String(s.party || '').trim().toUpperCase();
        storeMap[sk] = s;
        storeTot.qty += Number(s.qty) || 0; storeTot.net += Number(s.net) || 0;
        storeTot.mrp += Number(s.mrp) || 0; storeTot.disc += Number(s.disc) || 0;
      });
    }
    if (lyData && Array.isArray(lyData.stores)) {
      lyData.stores.forEach(function(s) {
        var sk = String(s.party || '').trim().toUpperCase();
        lyStoreMap[sk] = s; lyStoreTot.qty += Number(s.qty) || 0; lyStoreTot.net += Number(s.net) || 0;
      });
    }

    function updateTableStockRows(table, isStoreTable) {
      if (!table) return;
      var theadRow = table.querySelector('thead tr');
      var tbody = table.querySelector('tbody');
      if (!theadRow || !tbody) return;

      var cols = Array.from(theadRow.children).map(function(th, idx) {
        var raw = (th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '')
          .replace(/❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
        var cleanHdr = raw.replace(/📌/g, '').trim();
        var u = cleanHdr.toUpperCase();
        var kind = 'OTHER';
        if (th.classList.contains('krito-th-type-v1631') || u === 'TYPE') kind = 'TYPE';
        else if (u.indexOf('PARTY / STORE') !== -1) kind = 'PARTY';
        else if (u === 'MANAGER') kind = 'MANAGER';
        else if (u === 'STORES') kind = 'STORES';
        else if (u.indexOf('UNIT / LOCATION') !== -1) kind = 'UNIT';
        else if (u === 'DATE WISE') kind = 'DATE_WISE';
        else if (u.indexOf('LAST REPORT DATE') !== -1) kind = 'LAST_UPD';
        else if (u.indexOf('LY QTY') === 0) kind = 'LY_QTY';
        else if (u.indexOf('QTY GROWTH') !== -1) kind = 'QTY_GR';
        else if (u.indexOf('LY ') === 0) kind = 'LY_VAL';
        else if (u.indexOf('VAL GROWTH') !== -1) kind = 'VAL_GR';
        else if (u === 'QTY') kind = 'QTY';
        else if (u === 'MRP') kind = 'MRP';
        else if (u.indexOf('DIS %') !== -1) kind = 'DIS_PCT';
        else if (u.indexOf('NET VALUE') !== -1 || u.indexOf('VALUE') !== -1) kind = 'VALUE';
        else if ((th.textContent || '').indexOf('📌') !== -1 || cleanHdr.indexOf('Master_') === 0) kind = 'PINNED';
        return { idx: idx, kind: kind, hdrName: cleanHdr };
      });

      var partyCol = cols.find(function(c) { return c.kind === 'PARTY'; });
      var rows = Array.from(tbody.children);
      var lastEntity = '';

      for (var i = 0; i < rows.length; i++) {
        var tr = rows[i];
        if (!tr || tr.tagName !== 'TR') continue;
        var isSub = tr.classList.contains('krito-type-subrow-v1631');
        var isTot = tr.classList.contains('total-row') || tr.classList.contains('is-total-sub');

        if (!isSub && !isTot) {
          if (isStoreTable && partyCol && tr.children[partyCol.idx]) {
            var b = tr.children[partyCol.idx].querySelector('b');
            lastEntity = (b ? b.textContent : tr.children[partyCol.idx].textContent || '').trim();
          } else if (!isStoreTable && tr.children[0]) {
            lastEntity = String(tr.children[0].textContent || '').trim();
          }
          continue;
        }

        if (!isSub) continue;
        var pill = tr.querySelector('.krito-tp-STOCK');
        if (!pill) continue;

        pill.textContent = 'STOCK' + badgeSuffix;
        var entUp = lastEntity.toUpperCase();
        var rec = isTot
          ? (isStoreTable ? storeTot : mgrTot)
          : (isStoreTable ? (storeMap[entUp] || { qty: 0, net: 0, mrp: 0, disc: 0 }) : (mgrMap[entUp] || { stores: 0, qty: 0, net: 0, mrp: 0, disc: 0 }));
        var lyRec = isTot
          ? (isStoreTable ? lyStoreTot : lyMgrTot)
          : (isStoreTable ? (lyStoreMap[entUp] || { qty: 0, net: 0 }) : (lyMgrMap[entUp] || { qty: 0, net: 0 }));

        for (var c = 0; c < cols.length; c++) {
          var cs = cols[c];
          var td = tr.children[cs.idx];
          if (!td) continue;

          if (cs.kind === 'STORES' && !isStoreTable) {
            td.innerHTML = String(rec.stores || 0);
          } else if (cs.kind === 'UNIT' && isStoreTable && !isTot) {
            if (storeMap[entUp]) {
              var uCnt = (Array.isArray(rec.subStores) && rec.subStores.length > 0) ? rec.subStores.length : 1;
              td.innerHTML = '<button type="button" class="krito-sub-unit-btn-v1633" data-toggle-sub-unit-v1633="1" data-type="STOCK" data-party="' + esc38(lastEntity) + '">+ ' + uCnt + '</button>';
            } else {
              td.innerHTML = '<span style="color:#94a3b8;">-</span>';
            }
          } else if (cs.kind === 'DATE_WISE' && isStoreTable && !isTot) {
            if (storeMap[entUp]) {
              td.innerHTML = '<button type="button" class="krito-dw-btn-v1637" data-open-dw-v1637="1" data-mode="STANDARD" data-scope="PARTY" data-party="' + esc38(lastEntity) + '" data-type="STOCK"><span class="krito-dw-ico-v1637">+</span></button>';
            } else {
              td.innerHTML = '<span style="color:#94a3b8;">-</span>';
            }
          } else if (cs.kind === 'LAST_UPD' && isStoreTable && !isTot) {
            td.innerHTML = (rec && rec.lastUpd)
              ? ('<span class="party-upd-badge-v1617" style="margin-left:0;">🕒 ' + esc38(rec.lastUpd) + '</span>')
              : '<span style="color:#94a3b8;">-</span>';
          } else if (cs.kind === 'MANAGER' && isStoreTable && !isTot) {
            td.innerHTML = (rec && rec.manager) ? esc38(rec.manager) : '<span style="color:#94a3b8;">-</span>';
          } else if (cs.kind === 'QTY') {
            td.innerHTML = '<b>' + fmtQ38(rec.qty) + '</b>';
          } else if (cs.kind === 'VALUE') {
            td.innerHTML = '<b>' + fmtI38(rec.net) + '</b>';
          } else if (cs.kind === 'LY_QTY') {
            td.innerHTML = fmtQ38(lyRec.qty);
          } else if (cs.kind === 'QTY_GR') {
            td.innerHTML = growthHtml38(rec.qty, lyRec.qty);
          } else if (cs.kind === 'LY_VAL') {
            td.innerHTML = fmtI38(lyRec.net);
          } else if (cs.kind === 'VAL_GR') {
            td.innerHTML = growthHtml38(rec.net, lyRec.net);
          } else if (cs.kind === 'MRP') {
            td.innerHTML = fmtI38(rec.mrp);
          } else if (cs.kind === 'DIS_PCT') {
            var dp = (Number(rec.mrp) || 0) > 0 ? (((Number(rec.disc) || 0) / Number(rec.mrp)) * 100).toFixed(2) : '0.00';
            td.innerHTML = dp + '%';
          } else if (cs.kind === 'PINNED') {
            var attrObj = (pData && pData.attributes) ? getCaseEntry38(pData.attributes, cs.hdrName) : null;
            if (!attrObj) {
              td.innerHTML = '<span style="color:#94a3b8;">-</span>';
            } else if (isTot) {
              var ts = sumAttrMapWithMode38(attrObj.totals, cs.hdrName);
              td.innerHTML = ts.count > 0 ? ('<b>' + fmtQ38(ts.qty) + ' Qty</b>') : '<span style="color:#94a3b8;">-</span>';
            } else {
              var sMap = isStoreTable ? getCaseEntry38(attrObj.byStore, lastEntity) : getCaseEntry38(attrObj.byManager, lastEntity);
              var sm = sumAttrMapWithMode38(sMap, cs.hdrName);
              td.innerHTML = sm.count > 0
                ? ('<button type="button" class="krito-sub-attr-btn-v1633" data-open-sub-attr-v1633="1" data-type="STOCK" data-scope="' + (isStoreTable ? 'STORE' : 'MANAGER') + '" data-entity="' + esc38(lastEntity) + '" data-hdr="' + esc38(cs.hdrName) + '"><span class="krito-sub-attr-ico-v1633">+</span><span>' + fmtQ38(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button>')
                : '<span style="color:#94a3b8;">-</span>';
            }
          }
        }
      }
    }

    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (bar) {
      var mCard = bar.parentElement;
      while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
      if (mCard) updateTableStockRows(mCard.querySelector('table'), false);
    }
    var sTb = document.getElementById('liveStoreTbody');
    if (sTb) updateTableStockRows(sTb.closest('table'), true);
  }

  // =========================================================================
  // FEATURE 2A: BULLETPROOF ENHANCER FOR KPI'S & SELL THRU PANEL
  // =========================================================================
  var reportsObserverV1638 = null;

  function ensureReportsPanelEnhancedV1638() {
    var card = document.getElementById('kritoReportsPanelV1631');
    if (!card) return;

    var controls = card.querySelector('.krito-rep-controls-v1631');
    if (controls) {
      var mBtn = controls.querySelector('#kritoRepHdrModeBtnV1638');
      if (!mBtn) {
        mBtn = document.createElement('button');
        mBtn.id = 'kritoRepHdrModeBtnV1638';
        mBtn.type = 'button';
        mBtn.className = 'krito-hdrmode-btn-v1638';
        mBtn.style.marginLeft = '0';
        mBtn.onclick = function(ev) {
          ev.preventDefault(); ev.stopPropagation();
          toggleHeaderDataMode38();
        };
        var fsB = controls.querySelector('#kritoRepFsBtnV1637') || controls.querySelector('[data-close-rep-v1631]');
        if (fsB) controls.insertBefore(mBtn, fsB);
        else controls.appendChild(mBtn);
      }
      mBtn.classList.toggle('is-all', HEADER_DATA_MODE === 'ALL');
      mBtn.innerHTML = makeHeaderModeBtnHtml38();

      if (!controls.querySelector('#kritoRepFsBtnV1637')) {
        var fsBtn = document.createElement('button');
        fsBtn.id = 'kritoRepFsBtnV1637';
        fsBtn.type = 'button';
        var isFsNow = card.classList.contains('krito-rep-fullscreen-v1637');
        fsBtn.className = 'krito-expand-fs-btn-v1624' + (isFsNow ? ' is-expanded' : '');
        fsBtn.style.marginLeft = '0';
        fsBtn.textContent = isFsNow ? '✖ Exit Full Screen' : '⛶ Full Screen';
        fsBtn.onclick = function(ev) {
          ev.preventDefault(); ev.stopPropagation();
          var nextFs = !card.classList.contains('krito-rep-fullscreen-v1637');
          card.classList.toggle('krito-rep-fullscreen-v1637', nextFs);
          document.body.style.overflow = nextFs ? 'hidden' : '';
          fsBtn.classList.toggle('is-expanded', nextFs);
          fsBtn.textContent = nextFs ? '✖ Exit Full Screen' : '⛶ Full Screen';
        };
        var closeB = controls.querySelector('[data-close-rep-v1631]');
        if (closeB) controls.insertBefore(fsBtn, closeB);
        else controls.appendChild(fsBtn);
      }
    }

    var table = card.querySelector('table.krito-rep-tbl-v1631');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody || theadRow.children.length < 2) return;

    var entityTh = theadRow.children[1];
    var isPartyView = (entityTh.textContent || '').toUpperCase().indexOf('PARTY') !== -1;
    var pinnedHeaders = getPinnedHeaders38();
    var tData = getRawPeriodObj38('TERTIARY');
    var repKind = (window._kritoMultiTypeStateV1631 && window._kritoMultiTypeStateV1631.activeReport) || 'SELL_THRU';

    if (table.getAttribute('data-enhanced-v1637') !== '1') {
      table.setAttribute('data-enhanced-v1637', '1');
      var anchorTh = entityTh;

      if (isPartyView && !theadRow.querySelector('.krito-th-unit-v1623')) {
        var thU = document.createElement('th');
        thU.className = 'krito-th-unit-v1623';
        thU.textContent = 'Unit / Location';
        anchorTh.insertAdjacentElement('afterend', thU);
        anchorTh = thU;
      }
      if (!theadRow.querySelector('.krito-th-dw-v1637')) {
        var thD = document.createElement('th');
        thD.className = 'krito-th-dw-v1637';
        thD.textContent = 'Date Wise';
        anchorTh.insertAdjacentElement('afterend', thD);
        anchorTh = thD;
      }

      var hdrAnchorTh = isPartyView ? (anchorTh.nextElementSibling || anchorTh) : anchorTh;
      pinnedHeaders.forEach(function(hName) {
        var thH = document.createElement('th');
        thH.setAttribute('data-rep-hdr-v1638', hName);
        thH.style.background = '#f3e8ff';
        thH.style.color = '#6d28d9';
        thH.style.textAlign = 'center';
        thH.textContent = '📌 ' + hName;
        hdrAnchorTh.insertAdjacentElement('afterend', thH);
        hdrAnchorTh = thH;
      });

      var gf = window._kritoGlobalFilterV1637 || {};
      var gfClusterUp = (gf.cluster || '').trim().toUpperCase();
      var gfPartyLow = (gf.party || '').trim().toLowerCase();

      var rows = Array.from(tbody.children);
      for (var i = 0; i < rows.length; i++) {
        var tr = rows[i];
        if (!tr || tr.tagName !== 'TR' || tr.children.length < 2) continue;
        var isTot = tr.classList.contains('total-row');
        var entTd = tr.children[1];
        var entName = String(entTd.textContent || '').trim();
        var anchorTd = entTd;

        if (isPartyView) {
          var uTd = document.createElement('td');
          uTd.className = 'krito-td-unit-v1623';
          if (isTot) uTd.textContent = '-';
          else {
            var stObj = (tData && Array.isArray(tData.stores))
              ? tData.stores.find(function(s) { return s && String(s.party || '').trim().toUpperCase() === entName.toUpperCase(); })
              : null;
            var uCnt = (stObj && Array.isArray(stObj.subStores) && stObj.subStores.length > 0) ? stObj.subStores.length : 1;
            uTd.innerHTML = '<button type="button" class="krito-sub-unit-btn-v1633" data-open-urep-v1637="' + repKind + '" data-party="' + esc38(entName) + '">+ ' + uCnt + '</button>';
          }
          anchorTd.insertAdjacentElement('afterend', uTd);
          anchorTd = uTd;
        }

        var dwTd = document.createElement('td');
        dwTd.className = 'krito-td-dw-v1637';
        if (isTot) dwTd.textContent = '-';
        else {
          dwTd.innerHTML = '<button type="button" class="krito-dw-btn-v1637" data-open-dw-v1637="1" data-mode="' + repKind + '" data-scope="' + (isPartyView ? 'PARTY' : 'CLUSTER') + '" data-party="' + esc38(isPartyView ? entName : '') + '" data-cluster="' + esc38(isPartyView ? '' : entName) + '" data-type="TERTIARY"><span class="krito-dw-ico-v1637">+</span></button>';
        }
        anchorTd.insertAdjacentElement('afterend', dwTd);
        anchorTd = dwTd;

        var hAnchorTd = isPartyView ? (anchorTd.nextElementSibling || anchorTd) : anchorTd;
        pinnedHeaders.forEach(function(hName) {
          var aTd = document.createElement('td');
          aTd.setAttribute('data-rep-hdr-cell-v1638', hName);
          aTd.style.textAlign = 'center';
          hAnchorTd.insertAdjacentElement('afterend', aTd);
          hAnchorTd = aTd;
        });

        if (!isTot && (gfClusterUp || gfPartyLow)) {
          var hideRow = false;
          if (isPartyView) {
            var clTxt = tr.children[4] ? String(tr.children[4].textContent || '').trim().toUpperCase() : '';
            if (gfClusterUp && clTxt !== gfClusterUp) hideRow = true;
            if (gfPartyLow && entName.toLowerCase().indexOf(gfPartyLow) === -1) hideRow = true;
          } else {
            if (gfClusterUp && entName.toUpperCase() !== gfClusterUp) hideRow = true;
          }
          tr.classList.toggle('krito-gfilt-hidden-v1637', hideRow);
        }
      }
    }

    var thList = Array.from(theadRow.children);
    var hdrColIndices = [];
    for (var hc = 0; hc < thList.length; hc++) {
      var ht = (thList[hc].textContent || '').trim();
      if (ht.indexOf('📌') !== -1) hdrColIndices.push({ idx: hc, hName: ht.replace(/📌/g, '').trim() });
    }

    var bodyRows = Array.from(tbody.children);
    for (var br = 0; br < bodyRows.length; br++) {
      var rEl = bodyRows[br];
      if (!rEl || rEl.tagName !== 'TR' || rEl.classList.contains('krito-inline-attr-drawer-v1634')) continue;
      var isTotR = rEl.classList.contains('total-row');
      var entNm = rEl.children[1] ? String(rEl.children[1].textContent || '').trim() : '';

      for (var hi = 0; hi < hdrColIndices.length; hi++) {
        var hInfo = hdrColIndices[hi];
        var cell = rEl.children[hInfo.idx];
        if (!cell) continue;
        var attrObj = (tData && tData.attributes) ? getCaseEntry38(tData.attributes, hInfo.hName) : null;
        if (!attrObj) {
          cell.innerHTML = '<span style="color:#94a3b8;">-</span>';
        } else if (isTotR) {
          var tSum = sumAttrMapWithMode38(attrObj.totals, hInfo.hName);
          cell.innerHTML = tSum.count > 0 ? ('<b>' + fmtQ38(tSum.qty) + ' Qty</b>') : '-';
        } else {
          var srcM = isPartyView ? getCaseEntry38(attrObj.byStore, entNm) : getCaseEntry38(attrObj.byManager, entNm);
          var sm = sumAttrMapWithMode38(srcM, hInfo.hName);
          cell.innerHTML = sm.count > 0
            ? ('<button type="button" class="krito-sub-attr-btn-v1633" data-open-sub-attr-v1633="1" data-type="TERTIARY" data-scope="' + (isPartyView ? 'STORE' : 'MANAGER') + '" data-entity="' + esc38(entNm) + '" data-hdr="' + esc38(hInfo.hName) + '"><span class="krito-sub-attr-ico-v1633">+</span><span>' + fmtQ38(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button>')
            : '<span style="color:#94a3b8;">-</span>';
        }
      }
    }
  }

  function observeReportsPanelV1638() {
    var card = document.getElementById('kritoReportsPanelV1631');
    if (!card || card._observedV1638) return;
    card._observedV1638 = true;
    if (typeof MutationObserver === 'function') {
      reportsObserverV1638 = new MutationObserver(function() {
        ensureReportsPanelEnhancedV1638();
      });
      reportsObserverV1638.observe(card, { childList: true });
    }
  }

  // =========================================================================
  // FEATURE 1: UPGRADED DATE-WISE DRILLDOWN (UNIT-EXACT + PER-DATE UNIT BREAKDOWN)
  // =========================================================================
  function getActiveDataForType38(typeKey) {
    if (typeKey === 'STOCK' && isStockTypeSelectedInManagerBar38()) {
      return getAggregatedStockPeriodData38();
    }
    return getRawPeriodObj38(typeKey);
  }

  function getUnitDailyEntriesByDate38(pData, partyName) {
    var byIso = {};
    if (!pData || !pData.unitDaily || !Array.isArray(pData.unitDaily.r)) return null;
    var uList = pData.unitDaily.u || [];
    var prefixUp = String(partyName || '').trim().toUpperCase() + '||';

    var matchingUIdx = {};
    for (var i = 0; i < uList.length; i++) {
      var uStr = String(uList[i] || '');
      if (uStr.toUpperCase().indexOf(prefixUp) === 0) {
        matchingUIdx[i] = uStr.slice(prefixUp.length);
      }
    }

    for (var r = 0; r < pData.unitDaily.r.length; r++) {
      var dr = pData.unitDaily.r[r];
      var iso = dr[0];
      var ents = Array.isArray(dr[2]) ? dr[2] : [];
      var hitUnits = [];
      for (var e = 0; e < ents.length; e++) {
        var uName = matchingUIdx[ents[e][0]];
        if (uName !== undefined) {
          hitUnits.push({
            unit: uName, qty: Number(ents[e][1]) || 0, net: Number(ents[e][2]) || 0,
            mrp: Number(ents[e][3]) || 0, disc: Number(ents[e][4]) || 0, bills: Number(ents[e][5]) || 0
          });
        }
      }
      if (hitUnits.length > 0) {
        hitUnits.sort(function(a, b) { return (b.net - a.net) || (b.qty - a.qty); });
        byIso[iso] = hitUnits;
      }
    }
    return byIso;
  }

  function extractExactDailyRows38(pData, partyName, clusterName, unitName) {
    var out = { rows: [], hasUnitExact: false, usedFallback: false, unitsByIso: null };
    if (!pData) return out;

    if (unitName && pData.unitDaily && Array.isArray(pData.unitDaily.r)) {
      var uList = pData.unitDaily.u || [];
      var targetKey = (String(partyName || '').trim() + '||' + String(unitName || '').trim()).toUpperCase();
      var targetIdx = -1;
      for (var i = 0; i < uList.length; i++) {
        if (String(uList[i] || '').trim().toUpperCase() === targetKey) { targetIdx = i; break; }
      }
      if (targetIdx >= 0) {
        out.hasUnitExact = true;
        for (var r = 0; r < pData.unitDaily.r.length; r++) {
          var dr = pData.unitDaily.r[r];
          var ents = Array.isArray(dr[2]) ? dr[2] : [];
          for (var e = 0; e < ents.length; e++) {
            if (ents[e][0] === targetIdx) {
              out.rows.push({
                iso: dr[0], label: dr[1],
                qty: Number(ents[e][1]) || 0, net: Number(ents[e][2]) || 0,
                mrp: Number(ents[e][3]) || 0, disc: Number(ents[e][4]) || 0,
                bills: Number(ents[e][5]) || 0
              });
              break;
            }
          }
        }
        return out;
      }
    }

    if (!unitName && partyName) out.unitsByIso = getUnitDailyEntriesByDate38(pData, partyName);
    if (unitName) out.usedFallback = true;
    if (!pData.daily || !Array.isArray(pData.daily.r)) return out;

    var pDict = pData.daily.p || [], cDict = pData.daily.c || [];
    var pUp = String(partyName || '').trim().toUpperCase();
    var cUp = String(clusterName || '').trim().toUpperCase();

    for (var ri = 0; ri < pData.daily.r.length; ri++) {
      var row = pData.daily.r[ri];
      var entries = Array.isArray(row[6]) ? row[6] : [];
      var q = 0, n = 0, m = 0, d = 0, b = 0, hit = false;
      for (var j = 0; j < entries.length; j++) {
        var pe = entries[j];
        var ok = pUp
          ? (String(pDict[pe[0]] || '').trim().toUpperCase() === pUp)
          : (cUp && String(cDict[pe[1]] || '').trim().toUpperCase() === cUp);
        if (ok) {
          hit = true;
          q += Number(pe[2]) || 0; n += Number(pe[3]) || 0;
          m += Number(pe[4]) || 0; d += Number(pe[5]) || 0;
          if (pe.length > 6) b += Number(pe[6]) || 0;
        }
      }
      if (hit) {
        if (b === 0 && pData.dailyBills && pData.dailyBills[row[0]]) {
          var dbMap = pUp ? pData.dailyBills[row[0]].byStore : pData.dailyBills[row[0]].byMgr;
          b = Number(getCaseEntry38(dbMap, pUp || cUp)) || 0;
        }
        out.rows.push({ iso: row[0], label: row[1], qty: q, net: n, mrp: m, disc: d, bills: b });
      }
    }
    return out;
  }

  window.closeDateDrillModalV1638 = function() {
    DW_MODAL.open = false;
    DW_MODAL.openDateIso = '';
    dwModalRoot.innerHTML = '';
  };

  function openDateDrillModalV1638(opts) {
    DW_MODAL = {
      open: true, mode: opts.mode || 'STANDARD', typeKey: opts.typeKey || 'TERTIARY',
      scope: opts.scope || 'PARTY', party: opts.party || '', unit: opts.unit || '',
      cluster: opts.cluster || '', search: '', openDateIso: ''
    };
    renderDateDrillModalV1638();
  }

  function renderDateDrillModalV1638() {
    if (!DW_MODAL.open) { dwModalRoot.innerHTML = ''; return; }
    var st = DW_MODAL;
    var activeFocus = (document.activeElement && document.activeElement.id === 'kritoDwSearchV1638') ? (document.activeElement.selectionStart || 0) : -1;
    var q = (st.search || '').trim().toLowerCase();
    var periodNice = (st.typeKey === 'STOCK' && isCustomStockMonthActive38())
      ? getActiveStockMonthsList38().join(', ')
      : ((typeof getPeriodDisplayLabel === 'function' && typeof ACTIVE_MONTH !== 'undefined') ? getPeriodDisplayLabel(ACTIVE_MONTH) : '');

    var entityTitle = st.scope === 'UNIT' ? (st.unit + ' (' + st.party + ')') : (st.scope === 'CLUSTER' ? ('Cluster: ' + st.cluster) : st.party);
    var pData = getActiveDataForType38(st.mode === 'STANDARD' ? st.typeKey : 'TERTIARY');
    var res = extractExactDailyRows38(pData, st.party, st.cluster, st.scope === 'UNIT' ? st.unit : '');
    var hasMultiUnitsPerDate = (st.scope === 'PARTY' && res.unitsByIso && Object.keys(res.unitsByIso).length > 0);

    var noteBanner = '';
    if (res.usedFallback) {
      noteBanner = '<div style="background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;padding:8px 12px;border-radius:8px;font-size:11.5px;font-weight:700;">⚠️ Unit-level Date Wise data abhi <b>live_data.json</b> mein export nahi hai (abhi sirf Party-level daily data dikh raha hai). Exact Unit-wise per-date data ke liye software (index.html) mein Unit-Daily exporter add karke 1 baar Push karna hoga.</div>';
    }

    var theadHtml = '', bodyHtml = '', kpisHtml = '';

    if (st.mode === 'SELL_THRU') {
      var soData = getRawPeriodObj38('SELL_OUT');
      var soRes = extractExactDailyRows38(soData, st.party, st.cluster, st.scope === 'UNIT' ? st.unit : '');
      var byIso = {};
      res.rows.forEach(function(r) {
        if (!byIso[r.iso]) byIso[r.iso] = { iso: r.iso, label: r.label, tQ: 0, tV: 0, sQ: 0, sV: 0 };
        byIso[r.iso].tQ += r.qty; byIso[r.iso].tV += r.net;
      });
      soRes.rows.forEach(function(r) {
        if (!byIso[r.iso]) byIso[r.iso] = { iso: r.iso, label: r.label, tQ: 0, tV: 0, sQ: 0, sV: 0 };
        byIso[r.iso].sQ += r.qty; byIso[r.iso].sV += r.net;
      });
      var list = Object.values(byIso).sort(function(a, b) { return a.iso.localeCompare(b.iso); });
      if (q) list = list.filter(function(x) { return x.label.toLowerCase().indexOf(q) !== -1; });
      var totTQ = 0, totTV = 0, totSQ = 0, totSV = 0;
      list.forEach(function(x) { totTQ += x.tQ; totTV += x.tV; totSQ += x.sQ; totSV += x.sV; });

      kpisHtml =
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (NET)</span><span class="kval" style="color:#c4b5fd;">' + fmtQ38(totSQ) + ' Qty</span><span class="ksub">' + fmtI38(totSV) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TERTIARY SALE</span><span class="kval" style="color:#38bdf8;">' + fmtQ38(totTQ) + ' Qty</span><span class="ksub">' + fmtI38(totTV) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU QTY %</span><span class="kval" style="color:#34d399;">' + (totSQ > 0 ? ((totTQ / totSQ) * 100).toFixed(1) + '%' : '-') + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU VAL %</span><span class="kval" style="color:#fbbf24;">' + (totSV > 0 ? ((totTV / totSV) * 100).toFixed(1) + '%' : '-') + '</span></div>';

      var stCols = hasMultiUnitsPerDate ? 9 : 8;
      theadHtml = '<tr><th>#</th><th>Date</th>' + (hasMultiUnitsPerDate ? '<th style="text-align:center;">Unit / Location</th>' : '') + '<th class="num">Sell Out Qty</th><th class="num">Sell Out Val</th><th class="num">Tertiary Qty</th><th class="num">Tertiary Val</th><th class="num">Sell Thru Qty %</th><th class="num">Sell Thru Val %</th></tr>';
      bodyHtml = list.map(function(x, idx) {
        var uArr = hasMultiUnitsPerDate ? (res.unitsByIso[x.iso] || []) : [];
        var isOp = (st.openDateIso === x.iso);
        var uCell = hasMultiUnitsPerDate
          ? ('<td style="text-align:center;">' + (uArr.length > 0 ? '<button type="button" class="krito-sub-unit-btn-v1633' + (isOp ? ' is-open' : '') + '" data-dw-expand-iso-v1638="' + esc38(x.iso) + '">' + (isOp ? '− ' : '+ ') + uArr.length + '</button>' : '-') + '</td>')
          : '';
        var rowH = '<tr><td>' + (idx + 1) + '</td><td><b>' + esc38(x.label) + '</b></td>' + uCell + '<td class="num">' + fmtQ38(x.sQ) + '</td><td class="num" style="color:#6d28d9;font-weight:700;">' + fmtI38(x.sV) + '</td><td class="num"><b>' + fmtQ38(x.tQ) + '</b></td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI38(x.tV) + '</td><td class="num">' + sellThruBadge38(x.tQ, x.sQ) + '</td><td class="num">' + sellThruBadge38(x.tV, x.sV) + '</td></tr>';
        if (isOp && uArr.length > 0) {
          rowH += '<tr class="krito-dw-unit-subrow-v1638"><td colspan="' + stCols + '"><div class="krito-dw-unit-box-v1638"><div class="krito-dw-unit-head-v1638"><span>📍 Units Billed on ' + esc38(x.label) + ' (' + uArr.length + ')</span></div><table class="krito-dw-unit-tbl-v1638"><thead><tr><th>#</th><th>Unit / Location</th><th class="num">Tertiary Qty</th><th class="num">Tertiary Val</th><th class="num">MRP</th></tr></thead><tbody>' +
            uArr.map(function(u, ui) { return '<tr><td>' + (ui + 1) + '</td><td><b>' + esc38(u.unit) + '</b></td><td class="num"><b>' + fmtQ38(u.qty) + '</b></td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI38(u.net) + '</td><td class="num">' + fmtI38(u.mrp) + '</td></tr>'; }).join('') +
          '</tbody></table></div></td></tr>';
        }
        return rowH;
      }).join('') || '<tr><td colspan="' + stCols + '" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No Date-Wise Sell Thru records found.</td></tr>';
      if (list.length > 0) {
        bodyHtml += '<tr class="total-row"><td></td><td>TOTAL (' + list.length + ' Days)</td>' + (hasMultiUnitsPerDate ? '<td>-</td>' : '') + '<td class="num">' + fmtQ38(totSQ) + '</td><td class="num" style="color:#6d28d9;">' + fmtI38(totSV) + '</td><td class="num">' + fmtQ38(totTQ) + '</td><td class="num" style="color:#0369a1;">' + fmtI38(totTV) + '</td><td class="num">' + sellThruBadge38(totTQ, totSQ) + '</td><td class="num">' + sellThruBadge38(totTV, totSV) + '</td></tr>';
      }
    } else if (st.mode === 'KPIS') {
      var kList = res.rows;
      if (q) kList = kList.filter(function(x) { return x.label.toLowerCase().indexOf(q) !== -1; });
      var kQ = 0, kN = 0, kM = 0, kD = 0, kB = 0;
      kList.forEach(function(x) { kQ += x.qty; kN += x.net; kM += x.mrp; kD += x.disc; kB += x.bills; });
      var totAsp = kQ > 0 ? (kN / kQ) : 0, totAbv = kB > 0 ? (kN / kB) : 0, totUpt = kB > 0 ? (kQ / kB) : 0;

      kpisHtml =
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TOTAL QTY</span><span class="kval">' + fmtQ38(kQ) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">NET SALE</span><span class="kval" style="color:#38bdf8;">' + fmtI38(kN) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">ASP (NET SALE / QTY)</span><span class="kval" style="color:#34d399;">' + fmtI38(totAsp) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">BILLS / ABV / UPT</span><span class="kval" style="color:#fbbf24;">' + (kB > 0 ? (fmtQ38(kB) + ' | ' + fmtI38(totAbv)) : '-') + '</span>' + (kB > 0 ? '<span class="ksub">UPT: ' + fmtDec38(totUpt) + '</span>' : '') + '</div>';

      var kCols = hasMultiUnitsPerDate ? 11 : 10;
      theadHtml = '<tr><th>#</th><th>Date</th>' + (hasMultiUnitsPerDate ? '<th style="text-align:center;">Unit / Location</th>' : '') + '<th class="num">Bills</th><th class="num">Qty</th><th class="num">Net Sale</th><th class="num">ABV</th><th class="num">ASP</th><th class="num">UPT</th><th class="num">MRP</th><th class="num">Dis %</th></tr>';
      bodyHtml = kList.map(function(x, idx) {
        var asp = x.qty > 0 ? (x.net / x.qty) : 0, abv = x.bills > 0 ? (x.net / x.bills) : 0, upt = x.bills > 0 ? (x.qty / x.bills) : 0;
        var dp = x.mrp > 0 ? ((x.disc / x.mrp) * 100).toFixed(2) : '0.00';
        var uArr = hasMultiUnitsPerDate ? (res.unitsByIso[x.iso] || []) : [];
        var isOp = (st.openDateIso === x.iso);
        var uCell = hasMultiUnitsPerDate
          ? ('<td style="text-align:center;">' + (uArr.length > 0 ? '<button type="button" class="krito-sub-unit-btn-v1633' + (isOp ? ' is-open' : '') + '" data-dw-expand-iso-v1638="' + esc38(x.iso) + '">' + (isOp ? '− ' : '+ ') + uArr.length + '</button>' : '-') + '</td>')
          : '';
        var rowH = '<tr><td>' + (idx + 1) + '</td><td><b>' + esc38(x.label) + '</b></td>' + uCell + '<td class="num">' + (x.bills > 0 ? fmtQ38(x.bills) : '-') + '</td><td class="num"><b>' + fmtQ38(x.qty) + '</b></td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI38(x.net) + '</td><td class="num" style="color:#0f766e;font-weight:800;">' + (x.bills > 0 ? fmtI38(abv) : '-') + '</td><td class="num" style="color:#4338ca;font-weight:800;">' + fmtI38(asp) + '</td><td class="num" style="color:#b45309;font-weight:800;">' + (x.bills > 0 ? fmtDec38(upt) : '-') + '</td><td class="num">' + fmtI38(x.mrp) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + dp + '%</td></tr>';
        if (isOp && uArr.length > 0) {
          rowH += '<tr class="krito-dw-unit-subrow-v1638"><td colspan="' + kCols + '"><div class="krito-dw-unit-box-v1638"><div class="krito-dw-unit-head-v1638"><span>📍 Unit-Wise KPIs on ' + esc38(x.label) + ' (' + uArr.length + ')</span></div><table class="krito-dw-unit-tbl-v1638"><thead><tr><th>#</th><th>Unit / Location</th><th class="num">Bills</th><th class="num">Qty</th><th class="num">Net Sale</th><th class="num">ABV</th><th class="num">ASP</th><th class="num">UPT</th></tr></thead><tbody>' +
            uArr.map(function(u, ui) {
              var uAsp = u.qty > 0 ? (u.net / u.qty) : 0, uAbv = u.bills > 0 ? (u.net / u.bills) : 0, uUpt = u.bills > 0 ? (u.qty / u.bills) : 0;
              return '<tr><td>' + (ui + 1) + '</td><td><b>' + esc38(u.unit) + '</b></td><td class="num">' + (u.bills > 0 ? fmtQ38(u.bills) : '-') + '</td><td class="num"><b>' + fmtQ38(u.qty) + '</b></td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI38(u.net) + '</td><td class="num">' + (u.bills > 0 ? fmtI38(uAbv) : '-') + '</td><td class="num">' + fmtI38(uAsp) + '</td><td class="num">' + (u.bills > 0 ? fmtDec38(uUpt) : '-') + '</td></tr>';
            }).join('') +
          '</tbody></table></div></td></tr>';
        }
        return rowH;
      }).join('') || '<tr><td colspan="' + kCols + '" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No Date-Wise KPI records found.</td></tr>';
      if (kList.length > 0) {
        var kDp = kM > 0 ? ((kD / kM) * 100).toFixed(2) : '0.00';
        bodyHtml += '<tr class="total-row"><td></td><td>TOTAL (' + kList.length + ' Days)</td>' + (hasMultiUnitsPerDate ? '<td>-</td>' : '') + '<td class="num">' + (kB > 0 ? fmtQ38(kB) : '-') + '</td><td class="num">' + fmtQ38(kQ) + '</td><td class="num" style="color:#0369a1;">' + fmtI38(kN) + '</td><td class="num">' + (kB > 0 ? fmtI38(totAbv) : '-') + '</td><td class="num">' + fmtI38(totAsp) + '</td><td class="num">' + (kB > 0 ? fmtDec38(totUpt) : '-') + '</td><td class="num">' + fmtI38(kM) + '</td><td class="num" style="color:#dc2626;">' + kDp + '%</td></tr>';
      }
    } else {
      var rows = res.rows;
      if (q) rows = rows.filter(function(x) { return x.label.toLowerCase().indexOf(q) !== -1; });
      var sQ = 0, sN = 0, sM = 0, sD = 0;
      rows.forEach(function(x) { sQ += x.qty; sN += x.net; sM += x.mrp; sD += x.disc; });
      var sDp = sM > 0 ? ((sD / sM) * 100).toFixed(2) : '0.00';

      kpisHtml =
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TOTAL QTY</span><span class="kval">' + fmtQ38(sQ) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">NET VALUE</span><span class="kval" style="color:#38bdf8;">' + fmtI38(sN) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TOTAL MRP</span><span class="kval" style="color:#fbbf24;">' + fmtI38(sM) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">DISCOUNT</span><span class="kval" style="color:#fb7185;">' + fmtI38(sD) + ' <span style="font-size:12px;">(' + sDp + '%)</span></span></div>';

      var stdCols = hasMultiUnitsPerDate ? 8 : 7;
      theadHtml = '<tr><th>#</th><th>Date</th>' + (hasMultiUnitsPerDate ? '<th style="text-align:center;">Unit / Location</th>' : '') + '<th class="num">Qty</th><th class="num">Net Value</th><th class="num">Share %</th><th class="num">MRP</th><th class="num">Dis %</th></tr>';
      bodyHtml = rows.map(function(x, idx) {
        var share = sN > 0 ? ((x.net / sN) * 100).toFixed(1) : (sQ > 0 ? ((x.qty / sQ) * 100).toFixed(1) : '0.0');
        var dp = x.mrp > 0 ? ((x.disc / x.mrp) * 100).toFixed(2) : '0.00';
        var uArr = hasMultiUnitsPerDate ? (res.unitsByIso[x.iso] || []) : [];
        var isOp = (st.openDateIso === x.iso);
        var uCell = hasMultiUnitsPerDate
          ? ('<td style="text-align:center;">' + (uArr.length > 0 ? '<button type="button" class="krito-sub-unit-btn-v1633' + (isOp ? ' is-open' : '') + '" data-dw-expand-iso-v1638="' + esc38(x.iso) + '">' + (isOp ? '− ' : '+ ') + uArr.length + '</button>' : '-') + '</td>')
          : '';
        var rowH = '<tr><td>' + (idx + 1) + '</td><td><b>' + esc38(x.label) + '</b></td>' + uCell + '<td class="num"><b>' + fmtQ38(x.qty) + '</b></td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI38(x.net) + '</td><td class="num" style="color:#6d28d9;font-weight:700;">' + share + '%</td><td class="num">' + fmtI38(x.mrp) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + dp + '%</td></tr>';
        if (isOp && uArr.length > 0) {
          rowH += '<tr class="krito-dw-unit-subrow-v1638"><td colspan="' + stdCols + '"><div class="krito-dw-unit-box-v1638"><div class="krito-dw-unit-head-v1638"><span>📍 Unit / Location Breakdown on ' + esc38(x.label) + ' (' + uArr.length + ' Units)</span></div><table class="krito-dw-unit-tbl-v1638"><thead><tr><th>#</th><th>Unit / Location</th><th class="num">Qty</th><th class="num">Net Value</th><th class="num">Share %</th><th class="num">MRP</th><th class="num">Dis %</th></tr></thead><tbody>' +
            uArr.map(function(u, ui) {
              var ush = x.net > 0 ? ((u.net / x.net) * 100).toFixed(1) : '0.0';
              var udp = u.mrp > 0 ? ((u.disc / u.mrp) * 100).toFixed(2) : '0.00';
              return '<tr><td>' + (ui + 1) + '</td><td><b>' + esc38(u.unit) + '</b></td><td class="num"><b>' + fmtQ38(u.qty) + '</b></td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI38(u.net) + '</td><td class="num" style="color:#6d28d9;">' + ush + '%</td><td class="num">' + fmtI38(u.mrp) + '</td><td class="num" style="color:#dc2626;">' + udp + '%</td></tr>';
            }).join('') +
          '</tbody></table></div></td></tr>';
        }
        return rowH;
      }).join('') || '<tr><td colspan="' + stdCols + '" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No Date-Wise records found.</td></tr>';
      if (rows.length > 0) {
        bodyHtml += '<tr class="total-row"><td></td><td>TOTAL (' + rows.length + ' Days)</td>' + (hasMultiUnitsPerDate ? '<td>-</td>' : '') + '<td class="num">' + fmtQ38(sQ) + '</td><td class="num" style="color:#0369a1;">' + fmtI38(sN) + '</td><td class="num">100.0%</td><td class="num">' + fmtI38(sM) + '</td><td class="num" style="color:#dc2626;">' + sDp + '%</td></tr>';
      }
    }

    var modeLabel = st.mode === 'SELL_THRU' ? 'Sell Thru' : (st.mode === 'KPIS' ? 'KPI\'s' : st.typeKey.replace('_', ' '));
    dwModalRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeDateDrillModalV1638();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:18px;font-weight:900;color:#ffffff;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span>📅 Date Wise Report — ' + esc38(entityTitle) + '</span>' +
                '<span style="background:#10b981;color:#fff;padding:2px 9px;border-radius:99px;font-size:11px;">' + esc38(modeLabel) + '</span>' +
              '</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;">Brand: <b style="color:#fff;">' + esc38(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : '') + '</b> | Period: <b style="color:#6ee7b7;">' + esc38(periodNice) + '</b></div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<input type="text" id="kritoDwSearchV1638" value="' + esc38(st.search) + '" placeholder="🔍 Search Date..." style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:210px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeDateDrillModalV1638()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            noteBanner +
            '<div class="krito-rep-kpis-v1631" style="margin-bottom:0;">' + kpisHtml + '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table><thead>' + theadHtml + '</thead><tbody>' + bodyHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (activeFocus >= 0) {
      var sEl = document.getElementById('kritoDwSearchV1638');
      if (sEl) { sEl.focus(); try { sEl.setSelectionRange(activeFocus, activeFocus); } catch (e) {} }
    }
  }

  function openCustomHeaderInlineDrawerV1638(btn) {
    var subTr = btn.closest('tr');
    if (!subTr) return;
    var typeKey = btn.getAttribute('data-type') || '';
    var scope   = btn.getAttribute('data-scope') || 'STORE';
    var entity  = btn.getAttribute('data-entity') || '';
    var hdrName = btn.getAttribute('data-hdr') || '';
    var dKey = typeKey + '|' + scope + '|' + entity + '|' + hdrName;

    var nextTr = subTr.nextElementSibling;
    var wasSame = (nextTr && nextTr.classList.contains('krito-inline-attr-drawer-v1634') && nextTr.getAttribute('data-iad-key') === dKey);
    if (nextTr && nextTr.classList.contains('krito-inline-attr-drawer-v1634')) nextTr.remove();
    var rowBtns = subTr.querySelectorAll('.krito-sub-attr-btn-v1633.is-open-v1634');
    for (var rb = 0; rb < rowBtns.length; rb++) {
      rowBtns[rb].classList.remove('is-open-v1634');
      var ic = rowBtns[rb].querySelector('.krito-sub-attr-ico-v1633');
      if (ic) ic.textContent = '+';
    }
    if (wasSame) return;

    var pData = getActiveDataForType38(typeKey);
    var attrObj = (pData && pData.attributes) ? getCaseEntry38(pData.attributes, hdrName) : null;
    if (!attrObj) return;
    var srcMap = (scope === 'MANAGER') ? getCaseEntry38(attrObj.byManager, entity) : getCaseEntry38(attrObj.byStore, entity);
    var sumObj = sumAttrMapWithMode38(srcMap, hdrName);

    var tbl = subTr.closest('table');
    var theadRow = tbl ? tbl.querySelector('thead tr') : null;
    var visCols = theadRow ? (Array.from(theadRow.children).filter(function(th) { return !th.classList.contains('krito-col-hidden-v1626'); }).length || theadRow.children.length) : 8;

    var pillsHtml = sumObj.entries.map(function(e) {
      var pct = sumObj.qty ? ((e.qty / sumObj.qty) * 100).toFixed(1) : '0.0';
      return '<div class="krito-iad-pill-v1634"><span>' + esc38(e.val) + '</span><span class="krito-iad-pill-qty-v1634">' + fmtQ38(e.qty) + '</span><span class="krito-iad-pill-pct-v1634">(' + pct + '%)</span></div>';
    }).join('') || '<span style="font-size:11.5px;color:#64748b;font-weight:700;">No values in current filter.</span>';

    var typeLbl = typeKey.replace('_', ' ') + (typeKey === 'STOCK' && isCustomStockMonthActive38() ? (' • ' + getStockMonthsShortTag38()) : '');
    var drawerTr = document.createElement('tr');
    drawerTr.className = 'krito-inline-attr-drawer-v1634';
    drawerTr.setAttribute('data-iad-key', dKey);
    drawerTr.innerHTML = '<td colspan="' + visCols + '"><div class="krito-iad-card-v1634">' +
      '<div class="krito-iad-head-v1634">' +
        '<div class="krito-iad-meta-v1634">' +
          '<span>' + (scope === 'MANAGER' ? '👤 Manager: ' : '🏪 Party: ') + esc38(entity) + '</span>' +
          '<span class="krito-iad-hdr-pill-v1634">📌 ' + esc38(hdrName) + '</span>' +
          '<span class="krito-iad-tot-pill-v1634">Total Qty: ' + fmtQ38(sumObj.qty) + '</span>' +
          '<span class="krito-type-pill-v1631 krito-tp-' + esc38(typeKey) + '">' + esc38(typeLbl) + '</span>' +
        '</div>' +
        '<button type="button" class="krito-iad-hide-btn-v1634" data-close-iad-v1634="ROW_DRAWER">− Hide</button>' +
      '</div>' +
      '<div class="krito-iad-grid-v1634">' + pillsHtml + '</div>' +
    '</div></td>';

    subTr.insertAdjacentElement('afterend', drawerTr);
    btn.classList.add('is-open-v1634');
    var curIco = btn.querySelector('.krito-sub-attr-ico-v1633');
    if (curIco) curIco.textContent = '−';
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var dwBtn = t.closest('[data-open-dw-v1637]');
    if (dwBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      openDateDrillModalV1638({
        mode: dwBtn.getAttribute('data-mode') || 'STANDARD',
        typeKey: dwBtn.getAttribute('data-type') || 'TERTIARY',
        scope: dwBtn.getAttribute('data-scope') || 'PARTY',
        party: dwBtn.getAttribute('data-party') || '',
        unit: dwBtn.getAttribute('data-unit') || '',
        cluster: dwBtn.getAttribute('data-cluster') || ''
      });
      return;
    }

    var dwExpBtn = t.closest('[data-dw-expand-iso-v1638]');
    if (dwExpBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var iso = dwExpBtn.getAttribute('data-dw-expand-iso-v1638') || '';
      DW_MODAL.openDateIso = (DW_MODAL.openDateIso === iso) ? '' : iso;
      renderDateDrillModalV1638();
      return;
    }

    var subAttrBtn = t.closest('[data-open-sub-attr-v1633]');
    if (subAttrBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      openCustomHeaderInlineDrawerV1638(subAttrBtn);
      return;
    }

    var stkTog = t.closest('[data-stkmon-toggle-v1638]');
    if (stkTog) {
      ev.preventDefault(); ev.stopPropagation();
      var mid = stkTog.getAttribute('data-stkmon-toggle-v1638');
      STOCK_MONTHS_STATE.openMenuId = (STOCK_MONTHS_STATE.openMenuId === mid) ? '' : mid;
      mountConnectedStockMonthPickers38();
      return;
    }

    var stkReset = t.closest('[data-stkmon-reset-v1638]');
    if (stkReset) {
      ev.preventDefault(); ev.stopPropagation();
      STOCK_MONTHS_STATE.customMonths = [];
      STOCK_MONTHS_STATE.openMenuId = '';
      mountConnectedStockMonthPickers38();
      updateStockSubRowsInManagerAndStoreTables38();
      return;
    }

    if (STOCK_MONTHS_STATE.openMenuId && !t.closest('.krito-stkmon-wrap-v1638')) {
      STOCK_MONTHS_STATE.openMenuId = '';
      mountConnectedStockMonthPickers38();
    }

    if (t.closest('[data-mtype-key-v1631]') || t.closest('[data-mtype-report-v1631]') || t.closest('[data-kpi-view-v1631]') || t.closest('[data-st-view-v1631]') || t.closest('[data-st-mode-v1631]') || t.closest('[data-st-preset-v1631]') || t.closest('[data-kpi-preset-v1631]')) {
      setTimeout(runAllV1638, 10);
      setTimeout(runAllV1638, 70);
    }
  }, true);

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    var sm = el.getAttribute('data-stkmon-chk-v1638');
    if (sm) {
      ev.stopPropagation();
      var cur = new Set(STOCK_MONTHS_STATE.customMonths.length > 0 ? STOCK_MONTHS_STATE.customMonths : getActiveStockMonthsList38());
      if (el.checked) cur.add(sm);
      else if (cur.size > 1) cur.delete(sm);
      STOCK_MONTHS_STATE.customMonths = Array.from(cur);
      mountConnectedStockMonthPickers38();
      updateStockSubRowsInManagerAndStoreTables38();
    }
    if (el.getAttribute('data-st-month-v1631') || el.getAttribute('data-kpi-month-v1631')) {
      setTimeout(ensureReportsPanelEnhancedV1638, 15);
    }
  }, true);

  document.addEventListener('input', function(ev) {
    if (!ev.target) return;
    if (ev.target.id === 'kritoDwSearchV1638') {
      DW_MODAL.search = ev.target.value || '';
      renderDateDrillModalV1638();
    } else if (ev.target.id === 'kritoStSearchV1631' || ev.target.id === 'kritoKpiSearchV1631') {
      setTimeout(ensureReportsPanelEnhancedV1638, 15);
    }
  });

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && DW_MODAL.open) {
      ev.stopPropagation();
      window.closeDateDrillModalV1638();
    }
  }, true);

  function runAllV1638() {
    mountHeaderDataModeToggleBtn38();
    mountConnectedStockMonthPickers38();
    updateStockSubRowsInManagerAndStoreTables38();
    observeReportsPanelV1638();
    ensureReportsPanelEnhancedV1638();
  }

  if (typeof window.applyAllMultiTypeTablesV1631 === 'function' && !window.applyAllMultiTypeTablesV1631._v1638) {
    var _origApply38 = window.applyAllMultiTypeTablesV1631;
    window.applyAllMultiTypeTablesV1631 = function() {
      var res = _origApply38.apply(this, arguments);
      runAllV1638();
      return res;
    };
    window.applyAllMultiTypeTablesV1631._v1638 = true;
  }

  if (typeof window.renderKritoReportsPanelV1631 === 'function' && !window.renderKritoReportsPanelV1631._v1638) {
    var _origRep38 = window.renderKritoReportsPanelV1631;
    window.renderKritoReportsPanelV1631 = function() {
      var res = _origRep38.apply(this, arguments);
      observeReportsPanelV1638();
      ensureReportsPanelEnhancedV1638();
      return res;
    };
    window.renderKritoReportsPanelV1631._v1638 = true;
  }

  if (typeof window.updateStoreTableBodyOnly === 'function' && !window.updateStoreTableBodyOnly._v1638) {
    var _origUpd38 = window.updateStoreTableBodyOnly;
    window.updateStoreTableBodyOnly = function() {
      var res = _origUpd38.apply(this, arguments);
      mountConnectedStockMonthPickers38();
      updateStockSubRowsInManagerAndStoreTables38();
      return res;
    };
    window.updateStoreTableBodyOnly._v1638 = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v1638) {
    var _origRen38 = window.renderApp;
    window.renderApp = function() {
      var res = _origRen38.apply(this, arguments);
      runAllV1638();
      return res;
    };
    window.renderApp._v1638 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    runAllV1638();
  }

})();

/* ===== BLOCK S022_installTopTotalsAboveHeadersEverywhereV1639 ===== */
(function installTopTotalsAboveHeadersEverywhereV1639() {

  if (window._kritoTopTotalsV1639Installed) return;
  window._kritoTopTotalsV1639Installed = true;

  var css = [
    'table.krito-has-top-total-v1639 > tfoot.krito-top-total-tfoot-v1639{display:table-header-group !important;}',
    'table.krito-has-top-total-v1639 > thead{display:table-row-group !important;}',
    'table.krito-has-top-total-v1639 > thead th{position:sticky !important;top:var(--krito-top-tot-h-v1639, 34px) !important;z-index:12 !important;}',
    'table.krito-has-top-total-v1639 > tfoot.krito-top-total-tfoot-v1639 tr.krito-top-total-row-v1639 > td{position:sticky !important;top:0px;z-index:22 !important;background:#eef2ff !important;color:#0f172a !important;font-weight:900 !important;font-size:12px !important;padding:8px 10px !important;white-space:nowrap !important;border-top:2px solid #6366f1 !important;border-bottom:1.5px solid #a5b4fc !important;box-sizing:border-box !important;}',
    'table.krito-has-top-total-v1639 > tfoot.krito-top-total-tfoot-v1639 tr.krito-top-total-row-v1639.is-sub-tot-v1639 > td{background:#f0f9ff !important;border-top:1px dashed #93c5fd !important;border-bottom:1.5px solid #93c5fd !important;font-size:11.5px !important;}',
    'table.krito-has-top-total-v1639 > tfoot.krito-top-total-tfoot-v1639 tr.krito-top-total-row-v1639.is-last-tot-v1639 > td{border-bottom:2px solid #4f46e5 !important;}',
    'table.krito-has-top-total-v1639 > tfoot.krito-top-total-tfoot-v1639 td.krito-top-tot-frozen-v1639{z-index:35 !important;}',
    'table.krito-has-top-total-v1639 > tfoot.krito-top-total-tfoot-v1639 td.krito-top-tot-frozen-edge-v1639{border-right:2px solid #0284c7 !important;box-shadow:3px 0 6px -2px rgba(2,132,199,0.22) !important;}',
    'tr.krito-bottom-tot-hidden-v1639{display:none !important;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoTopTotalsCssV1639';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var rafPending = false;

  function esc39(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ39(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI39(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtDec39(v) {
    var n = Number(v);
    return isFinite(n) ? n.toFixed(2) : '0.00';
  }

  function growthHtml39(cur, ly) {
    if (typeof calcGrowthBadgeHtml === 'function') return calcGrowthBadgeHtml(cur, ly);
    if (!ly || ly === 0) return cur > 0 ? '<span style="background:#e0f2fe;color:#0284c7;padding:2px 7px;border-radius:6px;font-size:10px;font-weight:800;">★ NEW</span>' : '0.0%';
    var p = (((cur - ly) / Math.abs(ly)) * 100).toFixed(1);
    var col = Number(p) >= 0 ? '#16a34a' : '#dc2626';
    return '<span style="color:' + col + ';font-weight:800;">' + (Number(p) >= 0 ? '+' : '') + p + '%</span>';
  }

  function sellThruBadge39(tert, base) {
    if (!base || base <= 0) return '<span style="color:#94a3b8;font-weight:700;">-</span>';
    var pct = (tert / base) * 100;
    var cls = pct >= 60 ? 'krito-st-hi' : (pct >= 30 ? 'krito-st-mid' : 'krito-st-lo');
    return '<span class="krito-st-pct-v1631 ' + cls + '">' + pct.toFixed(1) + '%</span>';
  }

  function parseCellNum39(text) {
    var s = String(text || '').trim();
    if (!s || s === '-' || s === '—') return 0;
    var qm = s.match(/([-+]?[\d,]+(?:\.\d+)?)\s*Qty/i);
    if (qm) {
      var qn = parseFloat(qm[1].replace(/,/g, ''));
      return isNaN(qn) ? 0 : qn;
    }
    var m = s.match(/-?[\d,]+(?:\.\d+)?/);
    if (!m) return 0;
    var n = parseFloat(m[0].replace(/,/g, ''));
    return isNaN(n) ? 0 : n;
  }

  function cleanThLabel39(th) {
    if (!th) return '';
    var raw = th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '';
    return raw.replace(/❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
  }

  function classifyColumn39(th, idx) {
    var raw = cleanThLabel39(th);
    var clean = raw.replace(/📌/g, '').trim();
    var u = clean.toUpperCase();
    var isNumCls = th.classList.contains('num') || th.classList.contains('ly-th');

    var kind = 'TEXT';
    if (th.classList.contains('krito-th-type-v1631') || u === 'TYPE') kind = 'TYPE';
    else if (u === '#') kind = 'HASH';
    else if (u === 'VAL RANK' || u === 'QTY RANK') kind = 'RANK';
    else if (u.indexOf('PARTY / STORE') !== -1 || u.indexOf('CUSTOMER NAME') !== -1 || u.indexOf('CLUSTER / MANAGER') !== -1) kind = 'ENTITY';
    else if ((u === 'MANAGER' || u === 'CLUSTER' || u === 'DATE' || u === 'MONTH' || u === 'UNIT / LOCATION') && idx <= 1) kind = 'ENTITY';
    else if (u === 'UNIT / LOCATION') kind = 'UNIT_COUNT';
    else if (u === 'DATE WISE' || u.indexOf('LAST REPORT DATE') !== -1 || u === 'MANAGER' || u === 'CLUSTER' || u === 'PARTY NAME') kind = 'META_DASH';
    else if ((th.textContent || '').indexOf('📌') !== -1 || clean.indexOf('Master_') === 0) kind = 'PINNED_QTY';
    else if (u === 'STORES') kind = 'INT_SUM';
    else if (u === 'QTY' || u === 'TOTAL QTY') kind = 'QTY';
    else if (u.indexOf('LY QTY') === 0) kind = 'LY_QTY';
    else if (u.indexOf('QTY GROWTH') !== -1) kind = 'QTY_GR';
    else if (u === 'TOTAL BILLS' || u === 'BILLS') kind = 'BILLS';
    else if (u === 'LY BILLS') kind = 'LY_BILLS';
    else if (u.indexOf('BILLS GR') !== -1) kind = 'BILLS_GR';
    else if (u === 'SELL OUT (BILLED) QTY') kind = 'SO_BQ';
    else if (u === 'SELL OUT (BILLED) VAL') kind = 'SO_BV';
    else if (u === 'RTV QTY') kind = 'RTV_Q';
    else if (u === 'RTV VAL') kind = 'RTV_V';
    else if (u === 'SELL OUT (NET) QTY' || u === 'SELL OUT QTY') kind = 'SO_NQ';
    else if (u === 'SELL OUT (NET) VAL' || u === 'SELL OUT VAL') kind = 'SO_NV';
    else if (u === 'TERTIARY QTY') kind = 'TERT_Q';
    else if (u === 'TERTIARY VAL') kind = 'TERT_V';
    else if (u === 'SELL THRU QTY % (BILLED)') kind = 'ST_QB';
    else if (u === 'SELL THRU VAL % (BILLED)') kind = 'ST_VB';
    else if (u === 'SELL THRU QTY % (NET)' || u === 'SELL THRU QTY %') kind = 'ST_QN';
    else if (u === 'SELL THRU VAL % (NET)' || u === 'SELL THRU VAL %') kind = 'ST_VN';
    else if (u === 'ABV') kind = 'ABV';
    else if (u === 'LY ABV') kind = 'LY_ABV';
    else if (u.indexOf('ABV GR') !== -1) kind = 'ABV_GR';
    else if (u === 'ASP') kind = 'ASP';
    else if (u === 'LY ASP') kind = 'LY_ASP';
    else if (u.indexOf('ASP GR') !== -1) kind = 'ASP_GR';
    else if (u === 'UPT') kind = 'UPT';
    else if (u === 'LY UPT') kind = 'LY_UPT';
    else if (u.indexOf('UPT GR') !== -1) kind = 'UPT_GR';
    else if (u.indexOf('VAL GROWTH') !== -1) kind = 'VAL_GR';
    else if (u.indexOf('LY ') === 0) kind = 'LY_VAL';
    else if (u === 'MRP' || u === 'TOTAL MRP') kind = 'MRP';
    else if (u.indexOf('DIS %') !== -1 || u === 'DISCOUNT %') kind = 'DIS_PCT';
    else if (u.indexOf('SHARE %') !== -1) kind = 'SHARE_PCT';
    else if (u === 'DISCOUNT') kind = 'CUR_SUM';
    else if (u.indexOf('NET VALUE') !== -1 || u === 'NET SALE' || u.indexOf('VALUE') !== -1 || u.indexOf('COLLECTION') !== -1 || u.indexOf('TARGET') !== -1 || u.indexOf('ORDER') !== -1) kind = 'VAL';
    else if (isNumCls) kind = 'INT_SUM';

    return {
      idx: idx,
      kind: kind,
      isNum: isNumCls || th.style.textAlign === 'right',
      isCenter: th.style.textAlign === 'center' || kind === 'TYPE' || kind === 'UNIT_COUNT' || kind === 'PINNED_QTY' || kind === 'HASH' || kind === 'RANK' || kind === 'META_DASH'
    };
  }

  function isRowVisible39(tr) {
    if (!tr || tr.tagName !== 'TR') return false;
    if (tr.classList.contains('krito-gfilt-hidden-v1637') || tr.classList.contains('krito-hidden-primary-v1631')) return false;
    if (tr.style.display === 'none') return false;
    return true;
  }

  function isDataRow39(tr) {
    if (!tr || tr.tagName !== 'TR') return false;
    if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub')) return false;
    if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-dw-unit-subrow-v1638') || tr.classList.contains('krito-gfilt-unit-row-v1637') || tr.classList.contains('krito-sub-unit-drawer-v1633')) return false;
    var firstTd = tr.children[0];
    if (firstTd && parseInt(firstTd.getAttribute('colspan') || '1', 10) > 1) return false;
    if (firstTd && String(firstTd.textContent || '').trim().toUpperCase() === 'TOTAL') return false;
    return true;
  }

  function isBottomTotalRow39(tr) {
    if (!tr || tr.tagName !== 'TR') return false;
    if (tr.classList.contains('total-row') || tr.classList.contains('is-total-sub')) return true;
    var firstTd = tr.children[0];
    if (firstTd && String(firstTd.textContent || '').trim().toUpperCase() === 'TOTAL') return true;
    return false;
  }

  function getRowTypeKeyAndHtml39(tr, typeColIdx) {
    if (typeColIdx < 0 || !tr.children[typeColIdx]) return { key: '__SINGLE__', html: '' };
    var td = tr.children[typeColIdx];
    var pill = td.querySelector('.krito-type-pill-v1631');
    if (pill) {
      return { key: String(pill.textContent || '').trim().toUpperCase(), html: pill.outerHTML };
    }
    var txt = String(td.textContent || '').trim().toUpperCase();
    return { key: txt || '__SINGLE__', html: esc39(txt) };
  }

  function buildComputedTotalTrs39(cols, dataRows, tableColCount) {
    var typeCol = cols.find(function(c) { return c.kind === 'TYPE'; });
    var typeColIdx = typeCol ? typeCol.idx : -1;

    var groupsOrder = [];
    var groupsMap = {};
    for (var i = 0; i < dataRows.length; i++) {
      var tr = dataRows[i];
      if (!isRowVisible39(tr)) continue;
      if (tr.children.length < tableColCount) continue;
      var tInfo = getRowTypeKeyAndHtml39(tr, typeColIdx);
      if (!groupsMap[tInfo.key]) {
        groupsMap[tInfo.key] = { key: tInfo.key, typeHtml: tInfo.html, rows: [] };
        groupsOrder.push(groupsMap[tInfo.key]);
      }
      groupsMap[tInfo.key].rows.push(tr);
    }

    if (groupsOrder.length === 0) return [];

    var entityColIdx = -1;
    for (var ec = 0; ec < cols.length; ec++) {
      if (cols[ec].kind === 'ENTITY') { entityColIdx = ec; break; }
    }
    if (entityColIdx < 0) entityColIdx = (cols.length > 1 && cols[0].kind === 'HASH') ? 1 : 0;

    return groupsOrder.map(function(grp, gIdx) {
      var sums = new Array(tableColCount).fill(0);
      var anyCurrencyByCol = new Array(tableColCount).fill(false);
      var rowCount = grp.rows.length;

      for (var r = 0; r < rowCount; r++) {
        var tr = grp.rows[r];
        for (var c = 0; c < tableColCount; c++) {
          var td = tr.children[c];
          if (!td) continue;
          var k = cols[c].kind;
          if (k === 'TYPE' || k === 'HASH' || k === 'RANK' || k === 'ENTITY' || k === 'META_DASH' || k === 'QTY_GR' || k === 'VAL_GR' || k === 'BILLS_GR' || k === 'ABV' || k === 'LY_ABV' || k === 'ABV_GR' || k === 'ASP' || k === 'LY_ASP' || k === 'ASP_GR' || k === 'UPT' || k === 'LY_UPT' || k === 'UPT_GR' || k === 'DIS_PCT' || k === 'SHARE_PCT' || k === 'ST_QB' || k === 'ST_VB' || k === 'ST_QN' || k === 'ST_VN' || k === 'TEXT') {
            continue;
          }
          var txt = td.textContent || '';
          if (txt.indexOf('₹') !== -1) anyCurrencyByCol[c] = true;
          sums[c] += parseCellNum39(txt);
        }
      }

      function sumOf(kindName) {
        for (var j = 0; j < cols.length; j++) {
          if (cols[j].kind === kindName) return sums[j];
        }
        return 0;
      }

      var totQty = sumOf('QTY'), totLyQty = sumOf('LY_QTY');
      var totVal = sumOf('VAL'), totLyVal = sumOf('LY_VAL');
      var totMrp = sumOf('MRP');
      var totBills = sumOf('BILLS'), totLyBills = sumOf('LY_BILLS');
      var totSoBQ = sumOf('SO_BQ'), totSoBV = sumOf('SO_BV');
      var totSoNQ = sumOf('SO_NQ'), totSoNV = sumOf('SO_NV');
      var totTertQ = sumOf('TERT_Q'), totTertV = sumOf('TERT_V');

      var curAbv = totBills > 0 ? (totVal / totBills) : 0;
      var lyAbv = totLyBills > 0 ? (totLyVal / totLyBills) : 0;
      var curAsp = totQty > 0 ? (totVal / totQty) : 0;
      var lyAsp = totLyQty > 0 ? (totLyVal / totLyQty) : 0;
      var curUpt = totBills > 0 ? (totQty / totBills) : 0;
      var lyUpt = totLyBills > 0 ? (totLyQty / totLyBills) : 0;

      var outTr = document.createElement('tr');
      outTr.className = 'krito-top-total-row-v1639' + (gIdx > 0 ? ' is-sub-tot-v1639' : '') + (gIdx === groupsOrder.length - 1 ? ' is-last-tot-v1639' : '');

      var htmlParts = [];
      for (var c2 = 0; c2 < tableColCount; c2++) {
        var cs = cols[c2];
        var k2 = cs.kind;
        var tdCls = cs.isNum ? ' class="num"' : '';
        var alignStyle = (!cs.isNum && cs.isCenter) ? ' style="text-align:center;"' : '';
        var valHtml = '';

        if (c2 === entityColIdx) {
          valHtml = 'TOTAL (' + rowCount + ')';
        } else if (k2 === 'HASH') {
          valHtml = gIdx === 0 ? 'Σ' : '';
        } else if (k2 === 'TYPE') {
          valHtml = grp.typeHtml;
        } else if (k2 === 'RANK' || k2 === 'META_DASH' || k2 === 'TEXT') {
          valHtml = '<span style="color:#94a3b8;">-</span>';
        } else if (k2 === 'UNIT_COUNT') {
          valHtml = sums[c2] > 0 ? ('<span style="color:#1d4ed8;">' + fmtQ39(sums[c2]) + '</span>') : '-';
        } else if (k2 === 'PINNED_QTY') {
          valHtml = sums[c2] !== 0 ? ('<span style="color:#5b21b6;">' + fmtQ39(sums[c2]) + ' Qty</span>') : '<span style="color:#94a3b8;">-</span>';
        } else if (k2 === 'QTY' || k2 === 'LY_QTY' || k2 === 'BILLS' || k2 === 'LY_BILLS' || k2 === 'SO_BQ' || k2 === 'SO_NQ' || k2 === 'TERT_Q' || k2 === 'INT_SUM') {
          valHtml = fmtQ39(sums[c2]);
        } else if (k2 === 'RTV_Q') {
          valHtml = '<span style="color:#dc2626;">' + fmtQ39(sums[c2]) + '</span>';
        } else if (k2 === 'RTV_V') {
          valHtml = '<span style="color:#dc2626;">' + fmtI39(sums[c2]) + '</span>';
        } else if (k2 === 'VAL' || k2 === 'TERT_V') {
          valHtml = '<span style="color:#0369a1;">' + fmtI39(sums[c2]) + '</span>';
        } else if (k2 === 'SO_NV') {
          valHtml = '<span style="color:#6d28d9;">' + fmtI39(sums[c2]) + '</span>';
        } else if (k2 === 'SO_BV' || k2 === 'LY_VAL' || k2 === 'MRP' || k2 === 'CUR_SUM') {
          valHtml = fmtI39(sums[c2]);
        } else if (k2 === 'QTY_GR') {
          valHtml = growthHtml39(totQty, totLyQty);
        } else if (k2 === 'VAL_GR') {
          valHtml = growthHtml39(totVal, totLyVal);
        } else if (k2 === 'BILLS_GR') {
          valHtml = growthHtml39(totBills, totLyBills);
        } else if (k2 === 'DIS_PCT') {
          var dp = totMrp > 0 ? (((totMrp - totVal) / totMrp) * 100).toFixed(2) : '0.00';
          valHtml = '<span style="color:#dc2626;">' + dp + '%</span>';
        } else if (k2 === 'SHARE_PCT') {
          valHtml = '100.0%';
        } else if (k2 === 'ST_QB') {
          valHtml = sellThruBadge39(totTertQ, totSoBQ);
        } else if (k2 === 'ST_VB') {
          valHtml = sellThruBadge39(totTertV, totSoBV);
        } else if (k2 === 'ST_QN') {
          valHtml = sellThruBadge39(totTertQ, totSoNQ);
        } else if (k2 === 'ST_VN') {
          valHtml = sellThruBadge39(totTertV, totSoNV);
        } else if (k2 === 'ABV') {
          valHtml = '<span style="color:#0f766e;">' + (totBills > 0 ? fmtI39(curAbv) : '-') + '</span>';
        } else if (k2 === 'LY_ABV') {
          valHtml = totLyBills > 0 ? fmtI39(lyAbv) : '-';
        } else if (k2 === 'ABV_GR') {
          valHtml = growthHtml39(curAbv, lyAbv);
        } else if (k2 === 'ASP') {
          valHtml = '<span style="color:#4338ca;">' + fmtI39(curAsp) + '</span>';
        } else if (k2 === 'LY_ASP') {
          valHtml = fmtI39(lyAsp);
        } else if (k2 === 'ASP_GR') {
          valHtml = growthHtml39(curAsp, lyAsp);
        } else if (k2 === 'UPT') {
          valHtml = '<span style="color:#b45309;">' + (totBills > 0 ? fmtDec39(curUpt) : '-') + '</span>';
        } else if (k2 === 'LY_UPT') {
          valHtml = totLyBills > 0 ? fmtDec39(lyUpt) : '-';
        } else if (k2 === 'UPT_GR') {
          valHtml = growthHtml39(curUpt, lyUpt);
        } else {
          valHtml = anyCurrencyByCol[c2] ? fmtI39(sums[c2]) : fmtQ39(sums[c2]);
        }

        htmlParts.push('<td' + tdCls + alignStyle + '>' + valHtml + '</td>');
      }

      outTr.innerHTML = htmlParts.join('');
      return outTr;
    });
  }

  function cloneBottomTotalTrs39(bottomTotRows, tableColCount) {
    var out = [];
    for (var i = 0; i < bottomTotRows.length; i++) {
      var srcTr = bottomTotRows[i];
      if (!srcTr || srcTr.children.length !== tableColCount) continue;
      if (srcTr.classList.contains('krito-hidden-primary-v1631')) continue;
      var newTr = document.createElement('tr');
      newTr.className = 'krito-top-total-row-v1639' + (out.length > 0 ? ' is-sub-tot-v1639' : '');
      for (var c = 0; c < tableColCount; c++) {
        var srcTd = srcTr.children[c];
        var td = document.createElement('td');
        td.className = srcTd.className || '';
        if (srcTd.style.textAlign) td.style.textAlign = srcTd.style.textAlign;
        td.innerHTML = srcTd.innerHTML;
        newTr.appendChild(td);
      }
      out.push(newTr);
    }
    if (out.length > 0) out[out.length - 1].classList.add('is-last-tot-v1639');
    return out;
  }

  function syncStickyAndFreezeAlignment39(table, theadRow, tfoot) {
    if (!table || !theadRow || !tfoot) return;
    var ths = Array.from(theadRow.children);
    var totRows = Array.from(tfoot.children);
    if (totRows.length === 0) return;

    var lastFrozenIdx = -1;
    var colMeta = ths.map(function(th, idx) {
      var hidden = th.classList.contains('krito-col-hidden-v1626') || th.style.display === 'none';
      var isFrozen = !hidden && (th.style.left !== '' || /frz|freez|frozen/i.test(th.className || ''));
      if (isFrozen) lastFrozenIdx = idx;
      return {
        hidden: hidden,
        isFrozen: isFrozen,
        leftVal: isFrozen ? (th.style.left || '0px') : ''
      };
    });

    var cumTop = 0;
    for (var r = 0; r < totRows.length; r++) {
      var tr = totRows[r];
      var rowH = tr.getBoundingClientRect().height || 33;
      for (var c = 0; c < ths.length && c < tr.children.length; c++) {
        var td = tr.children[c];
        var cm = colMeta[c];
        td.classList.toggle('krito-col-hidden-v1626', cm.hidden);
        td.style.setProperty('top', cumTop + 'px', 'important');
        if (cm.isFrozen) {
          td.classList.add('krito-top-tot-frozen-v1639');
          td.classList.toggle('krito-top-tot-frozen-edge-v1639', c === lastFrozenIdx);
          td.style.setProperty('left', cm.leftVal, 'important');
        } else {
          td.classList.remove('krito-top-tot-frozen-v1639', 'krito-top-tot-frozen-edge-v1639');
          td.style.removeProperty('left');
        }
      }
      cumTop += Math.round(rowH);
    }

    table.style.setProperty('--krito-top-tot-h-v1639', cumTop + 'px');
    for (var h = 0; h < ths.length; h++) {
      ths[h].style.setProperty('top', cumTop + 'px', 'important');
    }
  }

  function processSingleTableTopTotal39(table) {
    if (!table || table.tagName !== 'TABLE') return;
    if (table.classList.contains('krito-dw-unit-tbl-v1638') || table.classList.contains('krito-sub-unit-tbl-v1633')) return;

    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;
    var tableColCount = theadRow.children.length;
    if (tableColCount < 3) return;

    var allBodyTrs = Array.from(tbody.children);
    var bottomTotRows = [];
    var dataRows = [];
    var hasHiddenDataByFilter = false;

    for (var i = 0; i < allBodyTrs.length; i++) {
      var tr = allBodyTrs[i];
      if (!tr || tr.tagName !== 'TR') continue;
      if (isBottomTotalRow39(tr)) {
        bottomTotRows.push(tr);
      } else if (isDataRow39(tr)) {
        dataRows.push(tr);
        if (tr.classList.contains('krito-gfilt-hidden-v1637')) hasHiddenDataByFilter = true;
      }
    }

    if (dataRows.length === 0 && bottomTotRows.length === 0) {
      var staleTf = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
      if (staleTf) staleTf.remove();
      table.classList.remove('krito-has-top-total-v1639');
      return;
    }

    var cols = Array.from(theadRow.children).map(function(th, idx) {
      return classifyColumn39(th, idx);
    });

    var newTopTrs = [];
    var useCloned = (bottomTotRows.length > 0 && !hasHiddenDataByFilter);
    if (useCloned) {
      newTopTrs = cloneBottomTotalTrs39(bottomTotRows, tableColCount);
    }
    if (newTopTrs.length === 0) {
      newTopTrs = buildComputedTotalTrs39(cols, dataRows, tableColCount);
    }

    if (newTopTrs.length === 0) {
      var oldTf = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
      if (oldTf) oldTf.remove();
      table.classList.remove('krito-has-top-total-v1639');
      return;
    }

    for (var b = 0; b < bottomTotRows.length; b++) {
      bottomTotRows[b].classList.add('krito-bottom-tot-hidden-v1639');
    }

    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (!tfoot) {
      tfoot = document.createElement('tfoot');
      tfoot.className = 'krito-top-total-tfoot-v1639';
      table.appendChild(tfoot);
    }
    tfoot.innerHTML = '';
    for (var nt = 0; nt < newTopTrs.length; nt++) {
      tfoot.appendChild(newTopTrs[nt]);
    }
    table.classList.add('krito-has-top-total-v1639');

    syncStickyAndFreezeAlignment39(table, theadRow, tfoot);
  }

  function applyTopTotalsToAllLiveTables39() {
    var tables = document.querySelectorAll('table');
    for (var i = 0; i < tables.length; i++) {
      processSingleTableTopTotal39(tables[i]);
    }
  }

  function scheduleTopTotalsSync39() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function() {
      rafPending = false;
      applyTopTotalsToAllLiveTables39();
    });
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'renderKritoReportsPanelV1631', 'applyGlobalFilterEverywhereV1637'].forEach(function(fnName) {
    if (typeof window[fnName] === 'function' && !window[fnName]._v1639) {
      var orig = window[fnName];
      window[fnName] = function() {
        var res = orig.apply(this, arguments);
        scheduleTopTotalsSync39();
        return res;
      };
      window[fnName]._v1639 = true;
    }
  });

  document.addEventListener('click', function() {
    setTimeout(scheduleTopTotalsSync39, 30);
    setTimeout(scheduleTopTotalsSync39, 140);
  }, true);

  document.addEventListener('change', function() {
    setTimeout(scheduleTopTotalsSync39, 30);
    setTimeout(scheduleTopTotalsSync39, 120);
  }, true);

  document.addEventListener('input', function() {
    setTimeout(scheduleTopTotalsSync39, 40);
  }, true);

  window.addEventListener('resize', function() {
    scheduleTopTotalsSync39();
  });

  if (typeof MutationObserver === 'function') {
    var mObs = new MutationObserver(function(muts) {
      for (var i = 0; i < muts.length; i++) {
        var tg = muts[i].target;
        if (tg && tg.closest && tg.closest('tfoot.krito-top-total-tfoot-v1639')) continue;
        scheduleTopTotalsSync39();
        return;
      }
    });
    ['kritoUnitFsModalRootV1634', 'kritoDateWiseDrillModalRootV1637', 'kritoDateUnitPopupRootV1637', 'kritoDateDetailModalRootV1626', 'kritoReportsPanelV1631'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) mObs.observe(el, { childList: true });
    });
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    scheduleTopTotalsSync39();
    setTimeout(scheduleTopTotalsSync39, 250);
  }

})();

/* ===== BLOCK S023_installSellOutFlattenMultiMonthPickersAndExcelFreezeV1640A ===== */
(function installSellOutFlattenMultiMonthPickersAndExcelFreezeV1640A() {

  if (window._kritoV1640AInstalled) return;
  window._kritoV1640AInstalled = true;

  var css = [
    /* Multi-Type Connected Month Picker (Stock / Sell Out / Target Sheet ONLY) */
    '.krito-mtmon-wrap-v1640{position:relative;display:inline-flex;align-items:center;vertical-align:middle;}',
    '.krito-mtmon-btn-v1640{display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:7px;border:1.5px solid #0284c7;background:#e0f2fe;color:#0369a1;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;line-height:1.25;}',
    '.krito-mtmon-btn-v1640:hover{filter:brightness(0.96);}',
    '.krito-mtmon-btn-v1640.is-custom{background:#0284c7;color:#ffffff;border-color:#0369a1;box-shadow:0 2px 6px rgba(2,132,199,0.28);}',
    '.krito-mtmon-btn-v1640.tp-SELL_OUT{border-color:#9333ea;background:#f3e8ff;color:#6b21a8;}',
    '.krito-mtmon-btn-v1640.tp-SELL_OUT.is-custom{background:#7e22ce;color:#ffffff;border-color:#6b21a8;}',
    '.krito-mtmon-btn-v1640.tp-TARGET_SHEET{border-color:#ea580c;background:#ffedd5;color:#9a3412;}',
    '.krito-mtmon-btn-v1640.tp-TARGET_SHEET.is-custom{background:#c2410c;color:#ffffff;border-color:#9a3412;}',
    '.krito-mtmon-menu-v1640{position:absolute;top:calc(100% + 6px);left:0;min-width:230px;max-width:290px;max-height:300px;overflow-y:auto;background:#ffffff;border:1.5px solid #38bdf8;border-radius:10px;box-shadow:0 12px 30px rgba(15,23,42,0.22);padding:8px;z-index:100028;display:none;}',
    '.krito-mtmon-menu-v1640.is-open{display:block;}',

    /* Hide legacy v16.38 stock-only pickers cleanly so zero duplicate buttons appear */
    '#kritoStkMonWrapMgrV1638, #kritoStkMonWrapStoreV1638{display:none !important;}',

    /* TRUE EXCEL FREEZE PANES — STRICT 6-LAYER Z-INDEX HIERARCHY */
    'table.krito-has-top-total-v1639{border-collapse:separate !important;border-spacing:0 !important;}',
    'table.krito-has-top-total-v1639 > tfoot.krito-top-total-tfoot-v1639{display:table-header-group !important;}',
    'table.krito-has-top-total-v1639 > thead{display:table-row-group !important;}',

    /* Layer 2: Frozen Body TD */
    'table td.krito-xfrz-body-v1640{position:sticky !important;z-index:15 !important;background-color:#ffffff !important;}',
    'table tr:nth-child(even) > td.krito-xfrz-body-v1640{background-color:#f8fafc !important;}',
    'table tr.krito-type-subrow-v1631 > td.krito-xfrz-body-v1640{background-color:#f8fafc !important;}',

    /* Layer 3: Non-Frozen Column Header TH */
    'table.krito-has-top-total-v1639 > thead th{position:sticky !important;z-index:25 !important;}',

    /* Layer 4: Non-Frozen Top Total TD */
    'table.krito-has-top-total-v1639 > tfoot.krito-top-total-tfoot-v1639 tr.krito-top-total-row-v1639 > td{position:sticky !important;z-index:28 !important;}',

    /* Layer 5: Frozen CORNER Column Header TH (Top + Left Sticky) */
    'table.krito-has-top-total-v1639 > thead th.krito-xfrz-hdr-v1640{position:sticky !important;z-index:45 !important;background-color:#f1f5f9 !important;}',

    /* Layer 6: Frozen CORNER Top Total TD (Top + Left Sticky) */
    'table.krito-has-top-total-v1639 > tfoot.krito-top-total-tfoot-v1639 tr.krito-top-total-row-v1639 > td.krito-xfrz-tot-v1640{position:sticky !important;z-index:48 !important;background-color:#eef2ff !important;}',
    'table.krito-has-top-total-v1639 > tfoot.krito-top-total-tfoot-v1639 tr.krito-top-total-row-v1639.is-sub-tot-v1639 > td.krito-xfrz-tot-v1640{background-color:#f0f9ff !important;}',

    /* Crisp Excel Freeze Divider Line on Rightmost Frozen Column */
    '.krito-xfrz-edge-v1640{border-right:2px solid #0284c7 !important;box-shadow:3px 0 6px -2px rgba(2,132,199,0.24) !important;}',

    /* Sell Out Tab: Hide Unit / Location Column Completely */
    '.krito-sellout-hide-unit-v1640{display:none !important;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV1640ACss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  // Strictly ONLY these 3 types get Multi-Month Picker
  var PICKER_TYPES = [
    { key: 'STOCK',        label: 'Stock',    icon: '📦' },
    { key: 'SELL_OUT',     label: 'Sell Out', icon: '🛍️' },
    { key: 'TARGET_SHEET', label: 'Target',   icon: '🎯' }
  ];
  var PICKER_KEYS_SET = new Set(['STOCK', 'SELL_OUT', 'TARGET_SHEET']);

  var MULTI_MONTH_STATE = {
    brand: '',
    byType: { STOCK: [], SELL_OUT: [], TARGET_SHEET: [] },
    openMenuKey: ''
  };
  window._kritoMultiTypeMonthStateV1640 = MULTI_MONTH_STATE;

  function esc40(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ40(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI40(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function growthHtml40(cur, ly) {
    if (typeof calcGrowthBadgeHtml === 'function') return calcGrowthBadgeHtml(cur, ly);
    if (!ly) return cur > 0 ? '<span style="color:#0284c7;font-weight:800;">★ NEW</span>' : '0.0%';
    var p = (((cur - ly) / Math.abs(ly)) * 100).toFixed(1);
    var col = Number(p) >= 0 ? '#16a34a' : '#dc2626';
    return '<span style="color:' + col + ';font-weight:800;">' + (Number(p) >= 0 ? '+' : '') + p + '%</span>';
  }

  function getCaseEntry40(mapObj, key) {
    if (!mapObj || !key) return null;
    if (mapObj[key]) return mapObj[key];
    var up = String(key).trim().toUpperCase();
    var ks = Object.keys(mapObj);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return mapObj[ks[i]];
    }
    return null;
  }

  function getRawPeriod40(typeKey, periodOpt) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      var pk = periodOpt || (typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '');
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[br] && ds[br][pk]) return ds[br][pk];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br] && LIVE_PAYLOAD.brands[br][pk]) {
        return LIVE_PAYLOAD.brands[br][pk];
      }
      return null;
    } catch (e) { return null; }
  }

  // =========================================================================
  // POINT 5: FLATTEN SELL_OUT DATA IN LIVE_PAYLOAD (live.html ONLY)
  // =========================================================================
  function buildTertiaryUnitToPartyLookup40(brand) {
    var map = {};
    try {
      var tertBr = LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.TERTIARY && LIVE_PAYLOAD.datasets.TERTIARY[brand];
      if (!tertBr) return map;
      Object.keys(tertBr).forEach(function(pk) {
        var pObj = tertBr[pk];
        if (!pObj || !Array.isArray(pObj.stores)) return;
        for (var i = 0; i < pObj.stores.length; i++) {
          var st = pObj.stores[i];
          if (!st || !st.party) continue;
          var pUp = String(st.party).trim().toUpperCase();
          if (!map[pUp]) map[pUp] = { parentParty: st.party, manager: st.manager || 'Unassigned' };
          if (Array.isArray(st.subStores)) {
            for (var j = 0; j < st.subStores.length; j++) {
              var su = st.subStores[j];
              if (!su || !su.store) continue;
              var uUp = String(su.store).trim().toUpperCase();
              if (!map[uUp]) map[uUp] = { parentParty: st.party, manager: su.manager || st.manager || 'Unassigned' };
            }
          }
        }
      });
    } catch (e) {}
    return map;
  }

  function normalizeSellOutDatasetInPlaceV1640() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD || !LIVE_PAYLOAD.datasets || !LIVE_PAYLOAD.datasets.SELL_OUT) return;
    if (LIVE_PAYLOAD._sellOutFlattenedV1640) return;

    var soRoot = LIVE_PAYLOAD.datasets.SELL_OUT;
    Object.keys(soRoot).forEach(function(brand) {
      var tertLookup = buildTertiaryUnitToPartyLookup40(brand);
      var bPeriods = soRoot[brand] || {};

      Object.keys(bPeriods).forEach(function(pk) {
        var pObj = bPeriods[pk];
        if (!pObj || !Array.isArray(pObj.stores) || pObj.stores.length === 0) return;

        var needsFlatten = pObj.stores.some(function(st) {
          if (!st) return false;
          var pUp = String(st.party || '').trim().toUpperCase();
          return (Array.isArray(st.subStores) && st.subStores.length > 0) || pUp.indexOf('SELL OUT') !== -1 || pUp.indexOf('SELLOUT') !== -1;
        });
        if (!needsFlatten) return;

        var flatStoreMap = {};
        var rebuiltAttrByStore = {};
        var rebuiltAttrByMgr = {};
        var rebuiltAttrTotals = {};
        var splitByStore = {};
        var splitByMgr = {};
        var hadSubAttrs = false;

        function addPromotedUnit(unitName, mgrName, qty, net, mrp, disc, rowsCnt, lastUpd, lastUpdTs, attrsObj) {
          var cleanName = String(unitName || '').trim();
          if (!cleanName) return;
          var uUp = cleanName.toUpperCase();
          var tInfo = tertLookup[uUp];
          var finalMgr = String(mgrName || '').trim();
          if ((!finalMgr || finalMgr === 'Unassigned') && tInfo && tInfo.manager) finalMgr = tInfo.manager;
          if (!finalMgr) finalMgr = 'Unassigned';

          if (!flatStoreMap[uUp]) {
            flatStoreMap[uUp] = {
              party: cleanName, manager: finalMgr,
              qty: 0, net: 0, mrp: 0, disc: 0, discPct: 0, rows: 0,
              lastUpd: lastUpd || '', lastUpdTs: Number(lastUpdTs) || 0
            };
          }
          var dst = flatStoreMap[uUp];
          dst.qty += Number(qty) || 0;
          dst.net += Number(net) || 0;
          dst.mrp += Number(mrp) || 0;
          dst.disc += Number(disc) || 0;
          dst.rows += Number(rowsCnt) || 0;
          if ((Number(lastUpdTs) || 0) >= dst.lastUpdTs && lastUpd) {
            dst.lastUpd = lastUpd; dst.lastUpdTs = Number(lastUpdTs) || 0;
          }

          if (!splitByStore[uUp]) splitByStore[uUp] = [0, 0, 0, 0];
          if (!splitByMgr[finalMgr]) splitByMgr[finalMgr] = [0, 0, 0, 0];
          var qN = Number(qty) || 0, vN = Number(net) || 0;
          if (qN < 0 || (qN === 0 && vN < 0)) {
            splitByStore[uUp][2] += qN; splitByStore[uUp][3] += vN;
            splitByMgr[finalMgr][2] += qN; splitByMgr[finalMgr][3] += vN;
          } else {
            splitByStore[uUp][0] += qN; splitByStore[uUp][1] += vN;
            splitByMgr[finalMgr][0] += qN; splitByMgr[finalMgr][1] += vN;
          }

          if (attrsObj && typeof attrsObj === 'object') {
            hadSubAttrs = true;
            Object.keys(attrsObj).forEach(function(hName) {
              if (!rebuiltAttrByStore[hName]) rebuiltAttrByStore[hName] = {};
              if (!rebuiltAttrByMgr[hName]) rebuiltAttrByMgr[hName] = {};
              if (!rebuiltAttrTotals[hName]) rebuiltAttrTotals[hName] = {};
              if (!rebuiltAttrByStore[hName][cleanName]) rebuiltAttrByStore[hName][cleanName] = {};
              if (!rebuiltAttrByMgr[hName][finalMgr]) rebuiltAttrByMgr[hName][finalMgr] = {};
              var subMap = attrsObj[hName] || {};
              Object.keys(subMap).forEach(function(v) {
                var qv = Number(subMap[v]) || 0;
                if (qv === 0) return;
                rebuiltAttrByStore[hName][cleanName][v] = (rebuiltAttrByStore[hName][cleanName][v] || 0) + qv;
                rebuiltAttrByMgr[hName][finalMgr][v] = (rebuiltAttrByMgr[hName][finalMgr][v] || 0) + qv;
                rebuiltAttrTotals[hName][v] = (rebuiltAttrTotals[hName][v] || 0) + qv;
              });
            });
          }
        }

        for (var i = 0; i < pObj.stores.length; i++) {
          var st = pObj.stores[i];
          if (!st) continue;
          if (Array.isArray(st.subStores) && st.subStores.length > 0) {
            for (var j = 0; j < st.subStores.length; j++) {
              var sub = st.subStores[j];
              if (!sub) continue;
              addPromotedUnit(
                sub.store || st.party, sub.manager || st.manager,
                sub.qty, sub.net, sub.mrp, sub.disc, sub.rows,
                st.lastUpd, st.lastUpdTs, sub.attrs
              );
            }
          } else {
            var rawAttrs = {};
            if (pObj.attributes) {
              Object.keys(pObj.attributes).forEach(function(h) {
                var sm = pObj.attributes[h] && getCaseEntry40(pObj.attributes[h].byStore, st.party);
                if (sm) rawAttrs[h] = sm;
              });
            }
            addPromotedUnit(
              st.party, st.manager, st.qty, st.net, st.mrp, st.disc, st.rows,
              st.lastUpd, st.lastUpdTs, rawAttrs
            );
          }
        }

        var newStores = Object.values(flatStoreMap).map(function(s) {
          s.qty = Math.round(s.qty); s.net = Math.round(s.net);
          s.mrp = Math.round(s.mrp); s.disc = Math.round(s.disc);
          s.discPct = s.mrp > 0 ? Number(((s.disc / s.mrp) * 100).toFixed(2)) : 0;
          return s;
        }).sort(function(a, b) { return (b.net || b.mrp) - (a.net || a.mrp); });

        var mgrAgg = {};
        newStores.forEach(function(s) {
          var mk = s.manager || 'Unassigned';
          if (!mgrAgg[mk]) mgrAgg[mk] = { manager: mk, stores: 0, qty: 0, mrp: 0, net: 0, disc: 0 };
          mgrAgg[mk].stores += 1; mgrAgg[mk].qty += s.qty;
          mgrAgg[mk].mrp += s.mrp; mgrAgg[mk].net += s.net; mgrAgg[mk].disc += s.disc;
        });
        var newManagers = Object.values(mgrAgg).map(function(m) {
          m.discPct = m.mrp > 0 ? Number(((m.disc / m.mrp) * 100).toFixed(2)) : 0;
          return m;
        }).sort(function(a, b) { return (b.net || b.mrp) - (a.net || a.mrp); });

        pObj.stores = newStores;
        pObj.managers = newManagers;
        if (pObj.grandTotal) pObj.grandTotal.stores = newStores.length;

        if (hadSubAttrs && pObj.attributes) {
          Object.keys(pObj.attributes).forEach(function(hName) {
            if (rebuiltAttrByStore[hName]) {
              pObj.attributes[hName].byStore = rebuiltAttrByStore[hName];
              pObj.attributes[hName].byManager = rebuiltAttrByMgr[hName];
            }
          });
        }

        var outSplitStore = {}, outSplitMgr = {};
        var bQ = 0, bV = 0, rQ = 0, rV = 0;
        Object.keys(splitByStore).forEach(function(k) {
          var a = splitByStore[k];
          var disp = flatStoreMap[k] ? flatStoreMap[k].party : k;
          outSplitStore[disp] = [Math.round(a[0]), Math.round(a[1]), Math.round(a[2]), Math.round(a[3])];
          bQ += a[0]; bV += a[1]; rQ += a[2]; rV += a[3];
        });
        Object.keys(splitByMgr).forEach(function(m) {
          var a = splitByMgr[m];
          outSplitMgr[m] = [Math.round(a[0]), Math.round(a[1]), Math.round(a[2]), Math.round(a[3])];
        });
        if (!pObj.sellOutSplit) {
          pObj.sellOutSplit = {
            bQ: Math.round(bQ), bV: Math.round(bV), rQ: Math.round(rQ), rV: Math.round(rV),
            nQ: Math.round(bQ + rQ), nV: Math.round(bV + rV),
            byMgr: outSplitMgr, byStore: outSplitStore
          };
        } else {
          var oldKeys = Object.keys(pObj.sellOutSplit.byStore || {});
          var isWrapperSplit = oldKeys.some(function(k) { return k.toUpperCase().indexOf('SELL OUT') !== -1 || k.toUpperCase().indexOf('SELLOUT') !== -1; });
          if (isWrapperSplit || oldKeys.length <= 2) {
            pObj.sellOutSplit.byStore = outSplitStore;
            pObj.sellOutSplit.byMgr = outSplitMgr;
          }
        }

        if (pObj.unitDaily && Array.isArray(pObj.unitDaily.r) && Array.isArray(pObj.unitDaily.u)) {
          var uList = pObj.unitDaily.u;
          var newPList = [], newPMap = {}, newCList = [], newCMap = {}, newDailyR = [];
          for (var dr = 0; dr < pObj.unitDaily.r.length; dr++) {
            var dRow = pObj.unitDaily.r[dr];
            var iso = dRow[0], lbl = dRow[1], uEnts = Array.isArray(dRow[2]) ? dRow[2] : [];
            var dQ = 0, dN = 0, dM = 0, dD = 0, pEnts = [];
            for (var ue = 0; ue < uEnts.length; ue++) {
              var ent = uEnts[ue];
              var rawU = String(uList[ent[0]] || '');
              var parts = rawU.split('||');
              var realParty = (parts.length > 1 ? parts[1] : parts[0]).trim().toUpperCase();
              if (!realParty) continue;
              var stInfo = flatStoreMap[realParty];
              var realMgr = (stInfo && stInfo.manager) ? stInfo.manager.toUpperCase() : 'UNASSIGNED';
              var pi = newPMap[realParty]; if (pi === undefined) { pi = newPList.length; newPList.push(realParty); newPMap[realParty] = pi; }
              var ci = newCMap[realMgr]; if (ci === undefined) { ci = newCList.length; newCList.push(realMgr); newCMap[realMgr] = ci; }
              var eq = Number(ent[1]) || 0, en = Number(ent[2]) || 0, em = Number(ent[3]) || 0, ed = Number(ent[4]) || 0;
              dQ += eq; dN += en; dM += em; dD += ed;
              pEnts.push([pi, ci, eq, en, em, ed]);
            }
            newDailyR.push([iso, lbl, Math.round(dQ), Math.round(dN), Math.round(dM), Math.round(dD), pEnts]);
          }
          if (newDailyR.length > 0) {
            pObj.daily = { mode: (pObj.daily && pObj.daily.mode) || 'DATE', p: newPList, c: newCList, r: newDailyR };
          }
        }
      });
    });

    LIVE_PAYLOAD._sellOutFlattenedV1640 = true;
  }
  window.normalizeSellOutDatasetInPlaceV1640 = normalizeSellOutDatasetInPlaceV1640;

  function hideUnitColumnOnSellOutTabV1640() {
    var isSellOutTab = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE === 'SELL_OUT');
    var tb = document.getElementById('liveStoreTbody');
    var tbl = tb ? tb.closest('table') : null;
    if (!tbl) return;
    var theadRow = tbl.querySelector('thead tr');
    if (!theadRow) return;

    var unitColIdx = -1;
    for (var i = 0; i < theadRow.children.length; i++) {
      var t = (theadRow.children[i].getAttribute('data-orig-title-v1624') || theadRow.children[i].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
      if (t.indexOf('UNIT / LOCATION') !== -1) { unitColIdx = i; break; }
    }
    if (unitColIdx < 0) return;

    theadRow.children[unitColIdx].classList.toggle('krito-sellout-hide-unit-v1640', isSellOutTab);
    var allTrs = tbl.querySelectorAll('tbody > tr, tfoot > tr');
    for (var r = 0; r < allTrs.length; r++) {
      var td = allTrs[r].children[unitColIdx];
      if (td) td.classList.toggle('krito-sellout-hide-unit-v1640', isSellOutTab);
    }
    var multiBtn = document.getElementById('kritoMultiUnitBtnV1634');
    if (multiBtn) multiBtn.style.display = isSellOutTab ? 'none' : '';
  }

  // =========================================================================
  // POINT 1: CONNECTED MULTI-MONTH PICKER (STOCK / SELL OUT / TARGET SHEET)
  // =========================================================================
  function getAvailableMonthsForType40(typeKey) {
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var ds = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey])
      ? LIVE_PAYLOAD.datasets[typeKey][br] : null;
    if (!ds) return [];
    return Object.keys(ds).filter(function(pk) { return /^[A-Z]{3}-\d{4}$/.test(pk); }).sort(function(a, b) {
      var ma = a.match(/^([A-Z]{3})-(\d{4})$/), mb = b.match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
  }

  function getActiveMonthsForType40(typeKey) {
    var curBrand = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    if (MULTI_MONTH_STATE.brand !== curBrand) {
      MULTI_MONTH_STATE.brand = curBrand;
      MULTI_MONTH_STATE.byType = { STOCK: [], SELL_OUT: [], TARGET_SHEET: [] };
    }
    if (!PICKER_KEYS_SET.has(typeKey)) {
      var m = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
      return m ? [m] : [];
    }
    var avail = getAvailableMonthsForType40(typeKey);
    var saved = (MULTI_MONTH_STATE.byType[typeKey] || []).filter(function(x) { return avail.indexOf(x) !== -1; });
    MULTI_MONTH_STATE.byType[typeKey] = saved;
    if (saved.length > 0) return saved;
    var curM = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    return curM ? [curM] : avail.slice(0, 1);
  }

  function isCustomMonthActiveForType40(typeKey) {
    if (!PICKER_KEYS_SET.has(typeKey)) return false;
    var list = getActiveMonthsForType40(typeKey);
    var curM = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    return list.length > 1 || (list.length === 1 && list[0] !== curM);
  }

  function getShortTagForType40(typeKey) {
    var list = getActiveMonthsForType40(typeKey);
    if (list.length === 0) return '';
    return list.length === 1 ? list[0] : (list.length + ' Months');
  }

  function getAggregatedDataForType40(typeKey, periodListOpt) {
    var months = periodListOpt || getActiveMonthsForType40(typeKey);
    if (!months || months.length === 0) return null;
    if (months.length === 1) return getRawPeriod40(typeKey, months[0]);

    var mgrMap = {}, mgrStoresSet = {}, storeMap = {}, attrMap = {};
    var dailyRows = [], dailyPDict = [], dailyPIdx = {}, dailyCDict = [], dailyCIdx = {};
    var uDailyRows = [], uDailyUDict = [], uDailyUIdx = {};

    for (var mi = 0; mi < months.length; mi++) {
      var pObj = getRawPeriod40(typeKey, months[mi]);
      if (!pObj) continue;

      if (Array.isArray(pObj.stores)) {
        for (var si = 0; si < pObj.stores.length; si++) {
          var st = pObj.stores[si];
          if (!st || !st.party) continue;
          var pUp = String(st.party).trim().toUpperCase();
          var mName = st.manager || 'Unassigned';
          var mUp = mName.trim().toUpperCase();

          if (!mgrMap[mUp]) { mgrMap[mUp] = { manager: mName, stores: 0, qty: 0, net: 0, mrp: 0, disc: 0 }; mgrStoresSet[mUp] = new Set(); }
          mgrStoresSet[mUp].add(pUp);
          mgrMap[mUp].qty += Number(st.qty) || 0; mgrMap[mUp].net += Number(st.net) || 0;
          mgrMap[mUp].mrp += Number(st.mrp) || 0; mgrMap[mUp].disc += Number(st.disc) || 0;

          if (!storeMap[pUp]) {
            storeMap[pUp] = {
              party: st.party, manager: mName, qty: 0, net: 0, mrp: 0, disc: 0,
              lastUpd: st.lastUpd || '', lastUpdTs: Number(st.lastUpdTs) || 0, _subMap: {}
            };
          }
          var dst = storeMap[pUp];
          dst.qty += Number(st.qty) || 0; dst.net += Number(st.net) || 0;
          dst.mrp += Number(st.mrp) || 0; dst.disc += Number(st.disc) || 0;
          if ((Number(st.lastUpdTs) || 0) >= dst.lastUpdTs && st.lastUpd) { dst.lastUpd = st.lastUpd; dst.lastUpdTs = Number(st.lastUpdTs) || 0; }

          if (Array.isArray(st.subStores) && st.subStores.length > 0) {
            for (var ui = 0; ui < st.subStores.length; ui++) {
              var su = st.subStores[ui];
              var uUp = String(su.store || st.party).trim().toUpperCase();
              if (!dst._subMap[uUp]) dst._subMap[uUp] = { store: su.store || st.party, manager: su.manager || mName, qty: 0, net: 0, mrp: 0, disc: 0, attrs: {} };
              var du = dst._subMap[uUp];
              du.qty += Number(su.qty) || 0; du.net += Number(su.net) || 0;
              du.mrp += Number(su.mrp) || 0; du.disc += Number(su.disc) || 0;
              if (su.attrs) {
                Object.keys(su.attrs).forEach(function(hName) {
                  if (!du.attrs[hName]) du.attrs[hName] = {};
                  Object.keys(su.attrs[hName] || {}).forEach(function(v) {
                    du.attrs[hName][v] = (du.attrs[hName][v] || 0) + (Number(su.attrs[hName][v]) || 0);
                  });
                });
              }
            }
          }
        }
      }

      if (pObj.attributes) {
        Object.keys(pObj.attributes).forEach(function(hName) {
          var srcA = pObj.attributes[hName];
          if (!srcA) return;
          if (!attrMap[hName]) attrMap[hName] = { values: [], _valSet: new Set(), totals: {}, byManager: {}, byStore: {} };
          var dstA = attrMap[hName];
          Object.keys(srcA.totals || {}).forEach(function(v) { dstA._valSet.add(v); dstA.totals[v] = (dstA.totals[v] || 0) + (Number(srcA.totals[v]) || 0); });
          Object.keys(srcA.byManager || {}).forEach(function(mk) {
            if (!dstA.byManager[mk]) dstA.byManager[mk] = {};
            Object.keys(srcA.byManager[mk] || {}).forEach(function(v) { dstA.byManager[mk][v] = (dstA.byManager[mk][v] || 0) + (Number(srcA.byManager[mk][v]) || 0); });
          });
          Object.keys(srcA.byStore || {}).forEach(function(sk) {
            if (!dstA.byStore[sk]) dstA.byStore[sk] = {};
            Object.keys(srcA.byStore[sk] || {}).forEach(function(v) { dstA.byStore[sk][v] = (dstA.byStore[sk][v] || 0) + (Number(srcA.byStore[sk][v]) || 0); });
          });
        });
      }

      if (pObj.daily && Array.isArray(pObj.daily.r)) {
        var sp = pObj.daily.p || [], sc = pObj.daily.c || [];
        for (var di = 0; di < pObj.daily.r.length; di++) {
          var dr = pObj.daily.r[di];
          var remapped = (Array.isArray(dr[6]) ? dr[6] : []).map(function(pe) {
            var pn = sp[pe[0]] || 'UNKNOWN', cn = sc[pe[1]] || 'UNASSIGNED';
            var pi = dailyPIdx[pn]; if (pi === undefined) { pi = dailyPDict.length; dailyPDict.push(pn); dailyPIdx[pn] = pi; }
            var ci = dailyCIdx[cn]; if (ci === undefined) { ci = dailyCDict.length; dailyCDict.push(cn); dailyCIdx[cn] = ci; }
            return [pi, ci, pe[2], pe[3], pe[4], pe[5]];
          });
          dailyRows.push([dr[0], dr[1], dr[2], dr[3], dr[4], dr[5], remapped]);
        }
      }

      if (pObj.unitDaily && Array.isArray(pObj.unitDaily.r)) {
        var suL = pObj.unitDaily.u || [];
        for (var udi = 0; udi < pObj.unitDaily.r.length; udi++) {
          var udr = pObj.unitDaily.r[udi];
          var uRemap = (Array.isArray(udr[2]) ? udr[2] : []).map(function(ue) {
            var un = suL[ue[0]] || '';
            var ni = uDailyUIdx[un]; if (ni === undefined) { ni = uDailyUDict.length; uDailyUDict.push(un); uDailyUIdx[un] = ni; }
            return [ni, ue[1], ue[2], ue[3], ue[4], ue[5] || 0];
          });
          uDailyRows.push([udr[0], udr[1], uRemap]);
        }
      }
    }

    var managersArr = Object.keys(mgrMap).map(function(mk) {
      var m = mgrMap[mk];
      m.stores = mgrStoresSet[mk] ? mgrStoresSet[mk].size : 0;
      m.discPct = m.mrp > 0 ? Number(((m.disc / m.mrp) * 100).toFixed(2)) : 0;
      return m;
    });
    var storesArr = Object.values(storeMap).map(function(st) {
      st.discPct = st.mrp > 0 ? Number(((st.disc / st.mrp) * 100).toFixed(2)) : 0;
      var subVals = Object.values(st._subMap);
      if (subVals.length > 0 && typeKey !== 'SELL_OUT') st.subStores = subVals.sort(function(a, b) { return (b.net || b.qty) - (a.net || a.qty); });
      delete st._subMap;
      return st;
    });
    Object.keys(attrMap).forEach(function(h) { attrMap[h].values = Array.from(attrMap[h]._valSet); delete attrMap[h]._valSet; });
    dailyRows.sort(function(a, b) { return String(a[0]).localeCompare(String(b[0])); });
    uDailyRows.sort(function(a, b) { return String(a[0]).localeCompare(String(b[0])); });

    return {
      managers: managersArr, stores: storesArr, attributes: attrMap,
      daily: { mode: 'DATE', p: dailyPDict, c: dailyCDict, r: dailyRows },
      unitDaily: uDailyRows.length > 0 ? { u: uDailyUDict, r: uDailyRows } : null
    };
  }
  window.getAggregatedDataForTypeV1640 = getAggregatedDataForType40;

  function getLyAggregatedDataForType40(typeKey) {
    var months = getActiveMonthsForType40(typeKey);
    var lyMonths = months.map(function(m) {
      if (typeof getLastYearPeriodKey === 'function') return getLastYearPeriodKey(m);
      var mm = String(m).match(/^([A-Z]{3})-(\d{4})$/);
      return mm ? (mm[1] + '-' + (parseInt(mm[2], 10) - 1)) : '';
    }).filter(Boolean);
    return lyMonths.length > 0 ? getAggregatedDataForType40(typeKey, lyMonths) : null;
  }

  function isTypeSelectedInManagerBar40(typeKey) {
    var st = window._kritoMultiTypeStateV1631;
    var isTert = (typeof ACTIVE_DATA_TYPE === 'undefined' || ACTIVE_DATA_TYPE === 'TERTIARY');
    return isTert && st && Array.isArray(st.selectedTypes) && st.selectedTypes.indexOf(typeKey) !== -1;
  }

  function buildTypeMonthPickerHtml40(scopeId, tMeta) {
    var typeKey = tMeta.key;
    var avail = getAvailableMonthsForType40(typeKey);
    var activeList = getActiveMonthsForType40(typeKey);
    var activeSet = new Set(activeList);
    var isCustom = isCustomMonthActiveForType40(typeKey);
    var menuKey = scopeId + ':' + typeKey;
    var isOpen = (MULTI_MONTH_STATE.openMenuKey === menuKey);
    var lbl = tMeta.icon + ' ' + tMeta.label + ': ' + (activeList.length === 1 ? activeList[0] : (activeList.length + ' Months')) + ' ▼';

    var itemsHtml = avail.map(function(m) {
      var pObj = getRawPeriod40(typeKey, m);
      var q = (pObj && pObj.grandTotal) ? (Number(pObj.grandTotal.qty) || 0) : 0;
      var chk = activeSet.has(m);
      return '<label class="krito-stkmon-item-v1638">' +
        '<span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-mtmon-chk-v1640="' + typeKey + '|' + esc40(m) + '"' + (chk ? ' checked' : '') + '><span>' + esc40(m) + '</span></span>' +
        '<span class="krito-stkmon-qty-v1638">' + fmtQ40(q) + ' Qty</span>' +
      '</label>';
    }).join('') || '<div style="padding:6px;font-size:11px;color:#64748b;">No months uploaded yet.</div>';

    return '<button type="button" class="krito-mtmon-btn-v1640 tp-' + typeKey + (isCustom ? ' is-custom' : '') + '" data-mtmon-toggle-v1640="' + menuKey + '" title="Select 1 or Multiple Months for ' + esc40(tMeta.label) + ' (Synced across Manager Summary &amp; Store Data)">' + esc40(lbl) + '</button>' +
      '<div class="krito-mtmon-menu-v1640' + (isOpen ? ' is-open' : '') + '">' +
        '<div class="krito-stkmon-head-v1638">' +
          '<span>' + esc40(tMeta.label) + ' Month(s)</span>' +
          '<button type="button" data-mtmon-reset-v1640="' + typeKey + '">Current</button>' +
        '</div>' +
        itemsHtml +
      '</div>';
  }

  function mountAllConnectedTypeMonthPickers40() {
    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    var storeAnchor = document.getElementById('kritoMultiUnitBtnV1634') || document.getElementById('kritoHideColWrapV1626') || document.getElementById('kritoStoreExpandFsBtnV1624');
    var lastStoreEl = storeAnchor;

    PICKER_TYPES.forEach(function(tMeta) {
      var tk = tMeta.key;
      var show = isTypeSelectedInManagerBar40(tk) && getAvailableMonthsForType40(tk).length > 0;

      var mgrId = 'kritoMtMonMgr_' + tk + '_V1640';
      var mgrWrap = document.getElementById(mgrId);
      var typeBtn = bar ? bar.querySelector('[data-mtype-key-v1631="' + tk + '"]') : null;
      if (!show || !typeBtn) {
        if (mgrWrap) mgrWrap.remove();
      } else {
        if (!mgrWrap) {
          mgrWrap = document.createElement('span');
          mgrWrap.id = mgrId;
          mgrWrap.className = 'krito-mtmon-wrap-v1640';
        }
        mgrWrap.innerHTML = buildTypeMonthPickerHtml40('MGR', tMeta);
        if (mgrWrap.previousElementSibling !== typeBtn) typeBtn.insertAdjacentElement('afterend', mgrWrap);
      }

      var stId = 'kritoMtMonStore_' + tk + '_V1640';
      var stWrap = document.getElementById(stId);
      if (!show || !lastStoreEl || !lastStoreEl.parentElement) {
        if (stWrap) stWrap.remove();
      } else {
        if (!stWrap) {
          stWrap = document.createElement('span');
          stWrap.id = stId;
          stWrap.className = 'krito-mtmon-wrap-v1640';
          stWrap.style.marginLeft = '6px';
        }
        stWrap.innerHTML = buildTypeMonthPickerHtml40('STORE', tMeta);
        if (stWrap.previousElementSibling !== lastStoreEl) lastStoreEl.insertAdjacentElement('afterend', stWrap);
        lastStoreEl = stWrap;
      }
    });
  }

  function getHeaderAllowedSet40(headerName) {
    try {
      var btn = document.getElementById('kritoHeaderDataModeBtnV1638');
      if (btn && btn.classList.contains('is-all')) return null;
      if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS && SELECTED_ATTR_SUBVALS[headerName] instanceof Set && SELECTED_ATTR_SUBVALS[headerName].size > 0) {
        return SELECTED_ATTR_SUBVALS[headerName];
      }
    } catch (e) {}
    return null;
  }

  function sumAttrMap40(valMap, headerName) {
    if (!valMap || typeof valMap !== 'object') return { qty: 0, count: 0, entries: [] };
    var allowSet = getHeaderAllowedSet40(headerName);
    var sum = 0, entries = [];
    Object.keys(valMap).forEach(function(v) {
      if (allowSet && !allowSet.has(v)) return;
      var q = Number(valMap[v]) || 0;
      if (q === 0) return;
      sum += q;
      entries.push({ val: v, qty: q });
    });
    entries.sort(function(a, b) { return b.qty - a.qty; });
    return { qty: sum, count: entries.length, entries: entries };
  }

  function updateSubRowsForPickerType40(typeKey, niceBaseLabel) {
    if (!isTypeSelectedInManagerBar40(typeKey)) return;
    var isCustom = isCustomMonthActiveForType40(typeKey);
    var pData = getAggregatedDataForType40(typeKey);
    var lyData = getLyAggregatedDataForType40(typeKey);
    var badgeSuffix = isCustom ? (' • ' + getShortTagForType40(typeKey)) : '';

    var mgrMap = {}, mgrTot = { stores: 0, qty: 0, net: 0, mrp: 0, disc: 0 };
    var lyMgrMap = {}, lyMgrTot = { qty: 0, net: 0 };
    var storeMap = {}, storeTot = { qty: 0, net: 0, mrp: 0, disc: 0 };
    var lyStoreMap = {}, lyStoreTot = { qty: 0, net: 0 };

    var tertUnitToParent = (typeKey === 'SELL_OUT') ? buildTertiaryUnitToPartyLookup40(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : '') : {};

    if (pData && Array.isArray(pData.managers)) {
      pData.managers.forEach(function(m) {
        var mk = String(m.manager || 'Unassigned').trim().toUpperCase();
        mgrMap[mk] = m;
        mgrTot.stores += Number(m.stores) || 0; mgrTot.qty += Number(m.qty) || 0;
        mgrTot.net += Number(m.net) || 0; mgrTot.mrp += Number(m.mrp) || 0; mgrTot.disc += Number(m.disc) || 0;
      });
    }
    if (lyData && Array.isArray(lyData.managers)) {
      lyData.managers.forEach(function(m) {
        var mk = String(m.manager || 'Unassigned').trim().toUpperCase();
        lyMgrMap[mk] = m; lyMgrTot.qty += Number(m.qty) || 0; lyMgrTot.net += Number(m.net) || 0;
      });
    }
    if (pData && Array.isArray(pData.stores)) {
      pData.stores.forEach(function(s) {
        var sk = String(s.party || '').trim().toUpperCase();
        storeMap[sk] = s;
        var parentInfo = tertUnitToParent[sk];
        if (parentInfo && parentInfo.parentParty) {
          var parUp = String(parentInfo.parentParty).trim().toUpperCase();
          if (parUp !== sk) {
            if (!storeMap[parUp]) {
              storeMap[parUp] = { party: parentInfo.parentParty, manager: s.manager, qty: 0, net: 0, mrp: 0, disc: 0, lastUpd: s.lastUpd || '', _rolledUpFromUnits: true };
            }
            if (storeMap[parUp]._rolledUpFromUnits) {
              storeMap[parUp].qty += Number(s.qty) || 0; storeMap[parUp].net += Number(s.net) || 0;
              storeMap[parUp].mrp += Number(s.mrp) || 0; storeMap[parUp].disc += Number(s.disc) || 0;
            }
          }
        }
        storeTot.qty += Number(s.qty) || 0; storeTot.net += Number(s.net) || 0;
        storeTot.mrp += Number(s.mrp) || 0; storeTot.disc += Number(s.disc) || 0;
      });
    }
    if (lyData && Array.isArray(lyData.stores)) {
      lyData.stores.forEach(function(s) {
        var sk = String(s.party || '').trim().toUpperCase();
        lyStoreMap[sk] = s; lyStoreTot.qty += Number(s.qty) || 0; lyStoreTot.net += Number(s.net) || 0;
      });
    }

    function patchTable(table, isStoreTable) {
      if (!table) return;
      var theadRow = table.querySelector('thead tr');
      var tbody = table.querySelector('tbody');
      if (!theadRow || !tbody) return;

      var cols = Array.from(theadRow.children).map(function(th, idx) {
        var raw = (th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '')
          .replace(/❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
        var cleanHdr = raw.replace(/📌/g, '').trim();
        var u = cleanHdr.toUpperCase();
        var kind = 'OTHER';
        if (th.classList.contains('krito-th-type-v1631') || u === 'TYPE') kind = 'TYPE';
        else if (u.indexOf('PARTY / STORE') !== -1) kind = 'PARTY';
        else if (u === 'MANAGER') kind = 'MANAGER';
        else if (u === 'STORES') kind = 'STORES';
        else if (u.indexOf('UNIT / LOCATION') !== -1) kind = 'UNIT';
        else if (u === 'DATE WISE') kind = 'DATE_WISE';
        else if (u.indexOf('LAST REPORT DATE') !== -1) kind = 'LAST_UPD';
        else if (u.indexOf('LY QTY') === 0) kind = 'LY_QTY';
        else if (u.indexOf('QTY GROWTH') !== -1) kind = 'QTY_GR';
        else if (u.indexOf('LY ') === 0) kind = 'LY_VAL';
        else if (u.indexOf('VAL GROWTH') !== -1) kind = 'VAL_GR';
        else if (u === 'QTY') kind = 'QTY';
        else if (u === 'MRP') kind = 'MRP';
        else if (u.indexOf('DIS %') !== -1) kind = 'DIS_PCT';
        else if (u.indexOf('NET VALUE') !== -1 || u.indexOf('VALUE') !== -1) kind = 'VALUE';
        else if ((th.textContent || '').indexOf('📌') !== -1 || cleanHdr.indexOf('Master_') === 0) kind = 'PINNED';
        return { idx: idx, kind: kind, hdrName: cleanHdr };
      });

      var partyCol = cols.find(function(c) { return c.kind === 'PARTY'; });
      var rows = Array.from(tbody.children);
      var lastEntity = '';

      for (var i = 0; i < rows.length; i++) {
        var tr = rows[i];
        if (!tr || tr.tagName !== 'TR') continue;
        var isSub = tr.classList.contains('krito-type-subrow-v1631');
        var isTot = tr.classList.contains('total-row') || tr.classList.contains('is-total-sub');

        if (!isSub && !isTot) {
          if (isStoreTable && partyCol && tr.children[partyCol.idx]) {
            var b = tr.children[partyCol.idx].querySelector('b');
            lastEntity = (b ? b.textContent : tr.children[partyCol.idx].textContent || '').trim();
          } else if (!isStoreTable && tr.children[0]) {
            lastEntity = String(tr.children[0].textContent || '').trim();
          }
          continue;
        }
        if (!isSub) continue;

        var pill = tr.querySelector('.krito-tp-' + typeKey);
        if (!pill) continue;

        pill.textContent = niceBaseLabel + badgeSuffix;
        var entUp = lastEntity.toUpperCase();
        var rec = isTot
          ? (isStoreTable ? storeTot : mgrTot)
          : (isStoreTable ? (storeMap[entUp] || { qty: 0, net: 0, mrp: 0, disc: 0 }) : (mgrMap[entUp] || { stores: 0, qty: 0, net: 0, mrp: 0, disc: 0 }));
        var lyRec = isTot
          ? (isStoreTable ? lyStoreTot : lyMgrTot)
          : (isStoreTable ? (lyStoreMap[entUp] || { qty: 0, net: 0 }) : (lyMgrMap[entUp] || { qty: 0, net: 0 }));

        for (var c = 0; c < cols.length; c++) {
          var cs = cols[c];
          var td = tr.children[cs.idx];
          if (!td) continue;

          if (cs.kind === 'STORES' && !isStoreTable) {
            td.innerHTML = String(rec.stores || 0);
          } else if (cs.kind === 'UNIT' && isStoreTable && !isTot) {
            if (typeKey === 'SELL_OUT') {
              td.innerHTML = '<span style="color:#94a3b8;">-</span>';
            } else if (storeMap[entUp]) {
              var uCnt = (Array.isArray(rec.subStores) && rec.subStores.length > 0) ? rec.subStores.length : 1;
              td.innerHTML = '<button type="button" class="krito-sub-unit-btn-v1633" data-toggle-sub-unit-v1633="1" data-type="' + typeKey + '" data-party="' + esc40(lastEntity) + '">+ ' + uCnt + '</button>';
            } else {
              td.innerHTML = '<span style="color:#94a3b8;">-</span>';
            }
          } else if (cs.kind === 'DATE_WISE' && isStoreTable && !isTot) {
            if (storeMap[entUp]) {
              td.innerHTML = '<button type="button" class="krito-dw-btn-v1637" data-open-dw-v1637="1" data-mode="STANDARD" data-scope="PARTY" data-party="' + esc40(lastEntity) + '" data-type="' + typeKey + '"><span class="krito-dw-ico-v1637">+</span></button>';
            } else {
              td.innerHTML = '<span style="color:#94a3b8;">-</span>';
            }
          } else if (cs.kind === 'LAST_UPD' && isStoreTable && !isTot) {
            td.innerHTML = (rec && rec.lastUpd)
              ? ('<span class="party-upd-badge-v1617" style="margin-left:0;">🕒 ' + esc40(rec.lastUpd) + '</span>')
              : '<span style="color:#94a3b8;">-</span>';
          } else if (cs.kind === 'MANAGER' && isStoreTable && !isTot) {
            td.innerHTML = (rec && rec.manager) ? esc40(rec.manager) : '<span style="color:#94a3b8;">-</span>';
          } else if (cs.kind === 'QTY') {
            td.innerHTML = '<b>' + fmtQ40(rec.qty) + '</b>';
          } else if (cs.kind === 'VALUE') {
            td.innerHTML = '<b>' + fmtI40(rec.net) + '</b>';
          } else if (cs.kind === 'LY_QTY') {
            td.innerHTML = fmtQ40(lyRec.qty);
          } else if (cs.kind === 'QTY_GR') {
            td.innerHTML = growthHtml40(rec.qty, lyRec.qty);
          } else if (cs.kind === 'LY_VAL') {
            td.innerHTML = fmtI40(lyRec.net);
          } else if (cs.kind === 'VAL_GR') {
            td.innerHTML = growthHtml40(rec.net, lyRec.net);
          } else if (cs.kind === 'MRP') {
            td.innerHTML = fmtI40(rec.mrp);
          } else if (cs.kind === 'DIS_PCT') {
            var dp = (Number(rec.mrp) || 0) > 0 ? (((Number(rec.disc) || 0) / Number(rec.mrp)) * 100).toFixed(2) : '0.00';
            td.innerHTML = dp + '%';
          } else if (cs.kind === 'PINNED') {
            var attrObj = (pData && pData.attributes) ? getCaseEntry40(pData.attributes, cs.hdrName) : null;
            if (!attrObj) {
              td.innerHTML = '<span style="color:#94a3b8;">-</span>';
            } else if (isTot) {
              var ts = sumAttrMap40(attrObj.totals, cs.hdrName);
              td.innerHTML = ts.count > 0 ? ('<b>' + fmtQ40(ts.qty) + ' Qty</b>') : '<span style="color:#94a3b8;">-</span>';
            } else {
              var sMap = isStoreTable ? getCaseEntry40(attrObj.byStore, lastEntity) : getCaseEntry40(attrObj.byManager, lastEntity);
              var sm = sumAttrMap40(sMap, cs.hdrName);
              td.innerHTML = sm.count > 0
                ? ('<button type="button" class="krito-sub-attr-btn-v1633" data-open-sub-attr-v1633="1" data-type="' + typeKey + '" data-scope="' + (isStoreTable ? 'STORE' : 'MANAGER') + '" data-entity="' + esc40(lastEntity) + '" data-hdr="' + esc40(cs.hdrName) + '"><span class="krito-sub-attr-ico-v1633">+</span><span>' + fmtQ40(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button>')
                : '<span style="color:#94a3b8;">-</span>';
            }
          }
        }
      }
    }

    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (bar) {
      var mCard = bar.parentElement;
      while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
      if (mCard) patchTable(mCard.querySelector('table'), false);
    }
    var sTb = document.getElementById('liveStoreTbody');
    if (sTb) patchTable(sTb.closest('table'), true);
  }

  function updateAllPickerTypeSubRows40() {
    updateSubRowsForPickerType40('STOCK', 'STOCK');
    updateSubRowsForPickerType40('SELL_OUT', 'SELL OUT');
    updateSubRowsForPickerType40('TARGET_SHEET', 'TARGET SHEET');
  }

  // INLINE SYMMETRICAL HEADER DRAWER (FIRES ON WINDOW CAPTURE — FIXES '+' CLICK!)
  function toggleHeaderInlineDrawerV1640(btn) {
    var subTr = btn.closest('tr');
    if (!subTr) return;
    var typeKey = btn.getAttribute('data-type') || 'TERTIARY';
    var scope   = btn.getAttribute('data-scope') || 'STORE';
    var entity  = btn.getAttribute('data-entity') || '';
    var hdrName = btn.getAttribute('data-hdr') || '';
    var dKey = typeKey + '|' + scope + '|' + entity + '|' + hdrName;

    var nextTr = subTr.nextElementSibling;
    var wasSame = (nextTr && nextTr.classList.contains('krito-inline-attr-drawer-v1634') && nextTr.getAttribute('data-iad-key') === dKey);
    if (nextTr && nextTr.classList.contains('krito-inline-attr-drawer-v1634')) nextTr.remove();
    var rowBtns = subTr.querySelectorAll('.krito-sub-attr-btn-v1633.is-open-v1634');
    for (var rb = 0; rb < rowBtns.length; rb++) {
      rowBtns[rb].classList.remove('is-open-v1634');
      var ic = rowBtns[rb].querySelector('.krito-sub-attr-ico-v1633');
      if (ic) ic.textContent = '+';
    }
    if (wasSame) return;

    var pData = PICKER_KEYS_SET.has(typeKey) ? getAggregatedDataForType40(typeKey) : getRawPeriod40(typeKey);
    var attrObj = (pData && pData.attributes) ? getCaseEntry40(pData.attributes, hdrName) : null;
    if (!attrObj) return;

    var srcMap = (scope === 'MANAGER') ? getCaseEntry40(attrObj.byManager, entity) : getCaseEntry40(attrObj.byStore, entity);
    var sumObj = sumAttrMap40(srcMap, hdrName);

    var tbl = subTr.closest('table');
    var theadRow = tbl ? tbl.querySelector('thead tr') : null;
    var visCols = theadRow ? (Array.from(theadRow.children).filter(function(th) { return !th.classList.contains('krito-col-hidden-v1626') && !th.classList.contains('krito-sellout-hide-unit-v1640'); }).length || theadRow.children.length) : 8;

    var subInfo = '';
    if (scope === 'MANAGER' && pData && Array.isArray(pData.managers)) {
      var mObj = pData.managers.find(function(m) { return m && String(m.manager || '').trim().toUpperCase() === entity.trim().toUpperCase(); });
      if (mObj) subInfo = 'Stores: ' + (mObj.stores || 0);
    }

    var pillsHtml = sumObj.entries.map(function(e) {
      var pct = sumObj.qty ? ((e.qty / sumObj.qty) * 100).toFixed(1) : '0.0';
      return '<div class="krito-iad-pill-v1634"><span>' + esc40(e.val) + '</span><span class="krito-iad-pill-qty-v1634">' + fmtQ40(e.qty) + '</span><span class="krito-iad-pill-pct-v1634">(' + pct + '%)</span></div>';
    }).join('') || '<span style="font-size:11.5px;color:#64748b;font-weight:700;">No header breakdown data.</span>';

    var typeLbl = typeKey.replace('_', ' ') + (isCustomMonthActiveForType40(typeKey) ? (' • ' + getShortTagForType40(typeKey)) : '');
    var drawerTr = document.createElement('tr');
    drawerTr.className = 'krito-inline-attr-drawer-v1634';
    drawerTr.setAttribute('data-iad-key', dKey);
    drawerTr.innerHTML = '<td colspan="' + visCols + '"><div class="krito-iad-card-v1634">' +
      '<div class="krito-iad-head-v1634">' +
        '<div class="krito-iad-meta-v1634">' +
          '<span>' + (scope === 'MANAGER' ? '👤 Manager: ' : '🏪 Party: ') + esc40(entity) + '</span>' +
          (subInfo ? '<span style="color:#64748b;font-weight:700;">| ' + esc40(subInfo) + '</span>' : '') +
          '<span class="krito-iad-hdr-pill-v1634">📌 ' + esc40(hdrName) + '</span>' +
          '<span class="krito-iad-tot-pill-v1634">Total Qty: ' + fmtQ40(sumObj.qty) + '</span>' +
          '<span class="krito-type-pill-v1631 krito-tp-' + esc40(typeKey) + '">' + esc40(typeLbl) + '</span>' +
        '</div>' +
        '<button type="button" class="krito-iad-hide-btn-v1634" data-close-iad-v1634="ROW_DRAWER">− Hide</button>' +
      '</div>' +
      '<div class="krito-iad-grid-v1634">' + pillsHtml + '</div>' +
    '</div></td>';

    subTr.insertAdjacentElement('afterend', drawerTr);
    btn.classList.add('is-open-v1634');
    var curIco = btn.querySelector('.krito-sub-attr-ico-v1633');
    if (curIco) curIco.textContent = '−';
  }

  // =========================================================================
  // POINT 4: TRUE EXCEL FREEZE PANES FIX (VERTICAL + HORIZONTAL + CORNER LOCK)
  // =========================================================================
  function syncTrueExcelFreezeOnTable40(table) {
    if (!table || table.tagName !== 'TABLE') return;
    if (table.classList.contains('krito-dw-unit-tbl-v1638') || table.classList.contains('krito-sub-unit-tbl-v1633')) return;

    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (!theadRow || !tbody) return;

    var ths = Array.from(theadRow.children);
    var colCount = ths.length;
    if (colCount < 2) return;

    var lastFrozenIdx = -1;
    for (var i = 0; i < colCount; i++) {
      var th = ths[i];
      if (th.classList.contains('krito-col-hidden-v1626') || th.classList.contains('krito-sellout-hide-unit-v1640')) continue;
      var txt = (th.textContent || '');
      var cs = window.getComputedStyle(th);
      var hasLeft = (th.style.left !== '' && th.style.left !== 'auto') || (cs.position === 'sticky' && cs.left !== 'auto' && cs.left !== '');
      var hasFrozenBadge = txt.indexOf('Frozen') !== -1 || /frz|freez|frozen/i.test(th.className || '');
      if (hasFrozenBadge) {
        lastFrozenIdx = i;
      } else if (hasLeft && i <= lastFrozenIdx + 1) {
        lastFrozenIdx = Math.max(lastFrozenIdx, i);
      }
    }

    if (lastFrozenIdx < 0) {
      var card = table.closest('.table-scroll') ? table.closest('.table-scroll').parentElement : null;
      if (card && (card.textContent || '').indexOf('Unfreeze') !== -1) {
        for (var j = 0; j < colCount; j++) {
          if (ths[j].textContent && ths[j].textContent.indexOf('Frozen') !== -1) { lastFrozenIdx = j; break; }
        }
      }
    }

    var firstDataRow = Array.from(tbody.children).find(function(tr) {
      return tr && tr.tagName === 'TR' && !tr.classList.contains('krito-bottom-tot-hidden-v1639') && tr.children.length === colCount;
    });
    if (lastFrozenIdx >= 0 && firstDataRow) {
      var anyBodySticky = false;
      for (var bCheck = 0; bCheck <= lastFrozenIdx; bCheck++) {
        var bTd = firstDataRow.children[bCheck];
        if (!bTd) continue;
        var bCs = window.getComputedStyle(bTd);
        if ((bCs.position === 'sticky' && bCs.left !== 'auto') || /frz|freez|frozen/i.test(bTd.className || '') || (ths[bCheck].textContent || '').indexOf('Frozen') !== -1) {
          anyBodySticky = true; break;
        }
      }
      if (!anyBodySticky) lastFrozenIdx = -1;
    }

    var leftOffsets = new Array(colCount).fill(-1);
    var cumLeft = 0;
    for (var c = 0; c <= lastFrozenIdx && c < colCount; c++) {
      var thC = ths[c];
      var isHidden = thC.classList.contains('krito-col-hidden-v1626') || thC.classList.contains('krito-sellout-hide-unit-v1640') || thC.style.display === 'none';
      if (isHidden) continue;
      leftOffsets[c] = cumLeft;
      var w = thC.offsetWidth || Math.round(thC.getBoundingClientRect().width);
      cumLeft += (w > 0 ? w : 0);
    }

    var cumTop = 0;
    if (tfoot) {
      var totRows = Array.from(tfoot.children);
      for (var r = 0; r < totRows.length; r++) {
        var tTr = totRows[r];
        var rH = tTr.offsetHeight || Math.round(tTr.getBoundingClientRect().height) || 34;
        for (var tc = 0; tc < colCount && tc < tTr.children.length; tc++) {
          var tTd = tTr.children[tc];
          var isColHid = ths[tc].classList.contains('krito-col-hidden-v1626') || ths[tc].classList.contains('krito-sellout-hide-unit-v1640');
          tTd.classList.toggle('krito-col-hidden-v1626', ths[tc].classList.contains('krito-col-hidden-v1626'));
          tTd.classList.toggle('krito-sellout-hide-unit-v1640', ths[tc].classList.contains('krito-sellout-hide-unit-v1640'));
          tTd.style.setProperty('top', cumTop + 'px', 'important');

          if (!isColHid && leftOffsets[tc] >= 0) {
            tTd.classList.add('krito-xfrz-tot-v1640');
            tTd.classList.toggle('krito-xfrz-edge-v1640', tc === lastFrozenIdx);
            tTd.style.setProperty('left', leftOffsets[tc] + 'px', 'important');
          } else {
            tTd.classList.remove('krito-xfrz-tot-v1640', 'krito-xfrz-edge-v1640');
            tTd.style.removeProperty('left');
          }
        }
        cumTop += rH;
      }
      table.style.setProperty('--krito-top-tot-h-v1639', cumTop + 'px');
    }

    for (var hc = 0; hc < colCount; hc++) {
      var hTh = ths[hc];
      if (tfoot) hTh.style.setProperty('top', cumTop + 'px', 'important');
      if (leftOffsets[hc] >= 0) {
        hTh.classList.add('krito-xfrz-hdr-v1640');
        hTh.classList.toggle('krito-xfrz-edge-v1640', hc === lastFrozenIdx);
        hTh.style.setProperty('left', leftOffsets[hc] + 'px', 'important');
      } else {
        hTh.classList.remove('krito-xfrz-hdr-v1640', 'krito-xfrz-edge-v1640');
      }
    }

    var bodyRows = Array.from(tbody.children);
    for (var br = 0; br < bodyRows.length; br++) {
      var bTr = bodyRows[br];
      if (!bTr || bTr.tagName !== 'TR' || bTr.children.length < colCount) continue;
      if (bTr.classList.contains('krito-bottom-tot-hidden-v1639')) continue;
      for (var bc = 0; bc < colCount; bc++) {
        var bCell = bTr.children[bc];
        if (!bCell) continue;
        if (leftOffsets[bc] >= 0) {
          bCell.classList.add('krito-xfrz-body-v1640');
          bCell.classList.toggle('krito-xfrz-edge-v1640', bc === lastFrozenIdx);
          bCell.style.setProperty('left', leftOffsets[bc] + 'px', 'important');
        } else {
          bCell.classList.remove('krito-xfrz-body-v1640', 'krito-xfrz-edge-v1640');
          bCell.style.removeProperty('left');
        }
      }
    }
  }

  function syncExcelFreezeAllTables40() {
    var tables = document.querySelectorAll('table');
    for (var i = 0; i < tables.length; i++) syncTrueExcelFreezeOnTable40(tables[i]);
  }
  window.syncExcelFreezeAllTablesV1640 = syncExcelFreezeAllTables40;

  // =========================================================================
  // WINDOW CAPTURE-PHASE LISTENERS (HIGHEST PRIORITY — FIXES '+' CLICK!)
  // =========================================================================
  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var subAttrBtn = t.closest('[data-open-sub-attr-v1633]');
    if (subAttrBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      toggleHeaderInlineDrawerV1640(subAttrBtn);
      return;
    }

    var togBtn = t.closest('[data-mtmon-toggle-v1640]');
    if (togBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var mk = togBtn.getAttribute('data-mtmon-toggle-v1640') || '';
      MULTI_MONTH_STATE.openMenuKey = (MULTI_MONTH_STATE.openMenuKey === mk) ? '' : mk;
      mountAllConnectedTypeMonthPickers40();
      return;
    }

    var rstBtn = t.closest('[data-mtmon-reset-v1640]');
    if (rstBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var rType = rstBtn.getAttribute('data-mtmon-reset-v1640') || '';
      if (PICKER_KEYS_SET.has(rType)) MULTI_MONTH_STATE.byType[rType] = [];
      MULTI_MONTH_STATE.openMenuKey = '';
      runAllV1640A();
      return;
    }

    if (MULTI_MONTH_STATE.openMenuKey && !t.closest('.krito-mtmon-wrap-v1640')) {
      MULTI_MONTH_STATE.openMenuKey = '';
      mountAllConnectedTypeMonthPickers40();
    }

    setTimeout(runAllV1640A, 40);
    setTimeout(syncExcelFreezeAllTables40, 160);
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    var chkAttr = el.getAttribute('data-mtmon-chk-v1640');
    if (chkAttr) {
      ev.stopPropagation();
      var pts = chkAttr.split('|');
      var tk = pts[0], mon = pts[1];
      if (!PICKER_KEYS_SET.has(tk) || !mon) return;
      var cur = new Set((MULTI_MONTH_STATE.byType[tk] && MULTI_MONTH_STATE.byType[tk].length > 0) ? MULTI_MONTH_STATE.byType[tk] : getActiveMonthsForType40(tk));
      if (el.checked) cur.add(mon);
      else if (cur.size > 1) cur.delete(mon);
      MULTI_MONTH_STATE.byType[tk] = Array.from(cur);
      runAllV1640A();
    }
  }, true);

  window.addEventListener('resize', function() {
    requestAnimationFrame(syncExcelFreezeAllTables40);
  });

  function runAllV1640A() {
    normalizeSellOutDatasetInPlaceV1640();
    hideUnitColumnOnSellOutTabV1640();
    mountAllConnectedTypeMonthPickers40();
    updateAllPickerTypeSubRows40();
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    requestAnimationFrame(function() {
      syncExcelFreezeAllTables40();
      setTimeout(syncExcelFreezeAllTables40, 80);
    });
  }
  window.runAllV1640A = runAllV1640A;

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637'].forEach(function(fnName) {
    if (typeof window[fnName] === 'function' && !window[fnName]._v1640A) {
      var orig = window[fnName];
      window[fnName] = function() {
        normalizeSellOutDatasetInPlaceV1640();
        var res = orig.apply(this, arguments);
        runAllV1640A();
        return res;
      };
      window[fnName]._v1640A = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    normalizeSellOutDatasetInPlaceV1640();
    if (typeof window.renderApp === 'function') window.renderApp();
    else runAllV1640A();
  }

})();

/* ===== BLOCK S024_installSellThruAndKpisPeriodCompareAndFullModalsV1640B ===== */
(function installSellThruAndKpisPeriodCompareAndFullModalsV1640B() {

  if (window._kritoV1640BInstalled) return;
  window._kritoV1640BInstalled = true;

  var css = [
    '.krito-rep40-bar{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:9px 11px;margin-bottom:10px;display:flex;flex-direction:column;gap:8px;}',
    '.krito-rep40-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;}',
    '.krito-rep40-grp{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
    '.krito-rep40-sel{padding:4px 9px;border-radius:7px;border:1.5px solid #6366f1;background:#ffffff;color:#1e293b;font-size:11.5px;font-weight:800;cursor:pointer;outline:none;}',
    '.krito-rep40-date{padding:3px 7px;border-radius:7px;border:1.5px solid #0284c7;background:#ffffff;color:#0f172a;font-size:11.5px;font-weight:700;outline:none;}',
    '.krito-rep40-cmp-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:7px;border:1.5px solid #059669;background:#ecfdf5;color:#065f46;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
    '.krito-rep40-cmp-btn.is-on{background:#059669;color:#ffffff;border-color:#047857;box-shadow:0 2px 6px rgba(5,150,105,0.28);}',
    '.krito-rep40-tbl{width:max-content;min-width:100%;border-collapse:separate;border-spacing:0;font-size:12px;}',
    '.krito-rep40-tbl th{padding:7px 9px;background:#f1f5f9;color:#1e293b;font-weight:800;white-space:nowrap;border-bottom:2px solid #cbd5e1;}',
    '.krito-rep40-tbl td{padding:6px 9px;white-space:nowrap;border-bottom:1px solid #e2e8f0;}',
    '.krito-rep40-tbl tr.total-row td{background:#f1f5f9;font-weight:900;border-top:2px solid #94a3b8;}',
    '.krito-rep40-ly-th{background:#f0fdf4 !important;color:#166534 !important;}',
    '.krito-rep40-ly-td{color:#64748b !important;}',
    '#kritoRep40PopupRoot .fs-modal-backdrop{z-index:100035 !important;}',
    '#kritoRep40DateRoot .fs-modal-backdrop{z-index:100050 !important;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV1640BCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var unitPopupRoot = document.getElementById('kritoRep40PopupRoot');
  if (!unitPopupRoot) {
    unitPopupRoot = document.createElement('div');
    unitPopupRoot.id = 'kritoRep40PopupRoot';
    document.body.appendChild(unitPopupRoot);
  }
  var datePopupRoot = document.getElementById('kritoRep40DateRoot');
  if (!datePopupRoot) {
    datePopupRoot = document.createElement('div');
    datePopupRoot.id = 'kritoRep40DateRoot';
    document.body.appendChild(datePopupRoot);
  }

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  var RSTATE = {
    SELL_THRU: {
      view: 'CLUSTER',         // 'CLUSTER' | 'PARTY'
      stMode: 'BOTH',          // 'BILLED' | 'NET' | 'BOTH'
      fy: 'ALL',
      periodMode: 'ACTIVE',    // 'ACTIVE' | 'FY_ALL' | 'CUSTOM_MONTHS' | 'DATE_RANGE'
      months: [],
      dateFrom: '',
      dateTo: '',
      compareLY: true,
      search: '',
      fullscreen: false
    },
    KPIS: {
      view: 'CLUSTER',
      fy: 'ALL',
      periodMode: 'ACTIVE',
      months: [],
      dateFrom: '',
      dateTo: '',
      compareLY: true,
      search: '',
      fullscreen: false
    }
  };

  var UNIT_MODAL = { open: false, kind: 'SELL_THRU', party: '', search: '', openAttrKey: '' };
  var DATE_MODAL = { open: false, kind: 'SELL_THRU', scope: 'PARTY', party: '', unit: '', cluster: '', search: '', openIso: '' };

  function esc40B(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ40B(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI40B(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtDec40B(v) {
    var n = Number(v);
    return isFinite(n) ? n.toFixed(2) : '0.00';
  }

  function growthHtml40B(cur, ly) {
    if (typeof calcGrowthBadgeHtml === 'function') return calcGrowthBadgeHtml(cur, ly);
    if (!ly || ly === 0) return cur > 0 ? '<span style="background:#e0f2fe;color:#0284c7;padding:2px 6px;border-radius:5px;font-size:10px;font-weight:800;">★ NEW</span>' : '0.0%';
    var p = (((cur - ly) / Math.abs(ly)) * 100).toFixed(1);
    var col = Number(p) >= 0 ? '#16a34a' : '#dc2626';
    return '<span style="color:' + col + ';font-weight:800;">' + (Number(p) >= 0 ? '+' : '') + p + '%</span>';
  }

  function stPctBadge40B(tert, base) {
    if (!base || base <= 0) return '<span style="color:#94a3b8;font-weight:700;">-</span>';
    var pct = (tert / base) * 100;
    var cls = pct >= 60 ? 'krito-st-hi' : (pct >= 30 ? 'krito-st-mid' : 'krito-st-lo');
    return '<span class="krito-st-pct-v1631 ' + cls + '">' + pct.toFixed(1) + '%</span>';
  }

  function stDiffBadge40B(curPct, lyPct) {
    if (curPct === null || lyPct === null) return '<span style="color:#94a3b8;">-</span>';
    var d = curPct - lyPct;
    var col = d >= 0 ? '#16a34a' : '#dc2626';
    return '<span style="color:' + col + ';font-weight:800;">' + (d >= 0 ? '+' : '') + d.toFixed(1) + '%</span>';
  }

  function getCaseEntry40B(mapObj, key) {
    if (!mapObj || !key) return null;
    if (mapObj[key]) return mapObj[key];
    var up = String(key).trim().toUpperCase();
    var ks = Object.keys(mapObj);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return mapObj[ks[i]];
    }
    return null;
  }

  function getPeriodObj40B(typeKey, periodKey) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[br] && ds[br][periodKey]) return ds[br][periodKey];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br] && LIVE_PAYLOAD.brands[br][periodKey]) {
        return LIVE_PAYLOAD.brands[br][periodKey];
      }
      return null;
    } catch (e) { return null; }
  }

  function monthToFy40B(mKey) {
    var m = String(mKey || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m) return '';
    var yr = parseInt(m[2], 10);
    var sy = (m[1] === 'JAN' || m[1] === 'FEB' || m[1] === 'MAR') ? (yr - 1) : yr;
    return sy + '-' + String((sy + 1) % 100).padStart(2, '0');
  }

  function getLyPeriodKey40B(pk) {
    if (typeof getLastYearPeriodKey === 'function') return getLastYearPeriodKey(pk);
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (m) return m[1] + '-' + (parseInt(m[2], 10) - 1);
    var fy = String(pk || '').match(/^FULL_FY::(\d{4})-(\d{2})$/);
    if (fy) {
      var y1 = parseInt(fy[1], 10) - 1;
      return 'FULL_FY::' + y1 + '-' + String((y1 + 1) % 100).padStart(2, '0');
    }
    return '';
  }

  function shiftIsoYear40B(isoStr, deltaYears) {
    var m = String(isoStr || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return '';
    return (parseInt(m[1], 10) + deltaYears) + '-' + m[2] + '-' + m[3];
  }

  function getBrandMonthsAndFys40B() {
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var mSet = new Set(), fySet = new Set();
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets) {
      ['TERTIARY', 'SELL_OUT'].forEach(function(tk) {
        var bObj = LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br];
        if (!bObj) return;
        Object.keys(bObj).forEach(function(pk) {
          if (/^[A-Z]{3}-\d{4}$/.test(pk)) {
            mSet.add(pk);
            var fy = monthToFy40B(pk);
            if (fy) fySet.add(fy);
          } else if (pk.indexOf('FULL_FY::') === 0) {
            fySet.add(pk.replace('FULL_FY::', ''));
          }
        });
      });
    }
    var months = Array.from(mSet).sort(function(a, b) {
      var ma = a.match(/^([A-Z]{3})-(\d{4})$/), mb = b.match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
    var fys = Array.from(fySet).sort().reverse();
    return { months: months, fys: fys };
  }

  function getPinnedHeaders40B() {
    var out = [];
    var tb = document.getElementById('liveStoreTbody');
    var tbl = tb ? tb.closest('table') : null;
    var tr = tbl ? tbl.querySelector('thead tr') : null;
    if (tr) {
      for (var i = 0; i < tr.children.length; i++) {
        var th = tr.children[i];
        var txt = th.textContent || '';
        var raw = (th.getAttribute('data-orig-title-v1624') || txt).replace(/📌|❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
        if (txt.indexOf('📌') !== -1 || raw.indexOf('Master_') === 0) out.push(raw);
      }
    }
    return out;
  }

  function getHeaderAllowedSet40B(hName) {
    try {
      var btn = document.getElementById('kritoHeaderDataModeBtnV1638');
      if (btn && btn.classList.contains('is-all')) return null;
      if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS && SELECTED_ATTR_SUBVALS[hName] instanceof Set && SELECTED_ATTR_SUBVALS[hName].size > 0) {
        return SELECTED_ATTR_SUBVALS[hName];
      }
    } catch (e) {}
    return null;
  }

  function sumAttrMap40B(valMap, hName) {
    if (!valMap || typeof valMap !== 'object') return { qty: 0, count: 0, entries: [] };
    var allowSet = getHeaderAllowedSet40B(hName);
    var sum = 0, entries = [];
    Object.keys(valMap).forEach(function(v) {
      if (allowSet && !allowSet.has(v)) return;
      var q = Number(valMap[v]) || 0;
      if (q === 0) return;
      sum += q;
      entries.push({ val: v, qty: q });
    });
    entries.sort(function(a, b) { return b.qty - a.qty; });
    return { qty: sum, count: entries.length, entries: entries };
  }

  // =========================================================================
  // UNIFIED PERIOD RESOLVER (FY + MONTH(S) + CALENDAR DATE RANGE + EXACT LY)
  // =========================================================================
  function resolvePeriodSpec40B(rs) {
    var cat = getBrandMonthsAndFys40B();
    var activeM = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    var fyFilteredMonths = (rs.fy && rs.fy !== 'ALL')
      ? cat.months.filter(function(m) { return monthToFy40B(m) === rs.fy; })
      : cat.months;

    if (rs.periodMode === 'DATE_RANGE' && (rs.dateFrom || rs.dateTo)) {
      var fIso = rs.dateFrom || rs.dateTo;
      var tIso = rs.dateTo || rs.dateFrom;
      if (fIso > tIso) { var tmp = fIso; fIso = tIso; tIso = tmp; }
      var lyFrom = shiftIsoYear40B(fIso, -1);
      var lyTo = shiftIsoYear40B(tIso, -1);

      var curPeriods = cat.months.filter(function(m) {
        var mm = m.match(/^([A-Z]{3})-(\d{4})$/);
        if (!mm) return false;
        var ym = mm[2] + '-' + String(MON_NUM[mm[1]]).padStart(2, '0');
        return ym >= fIso.slice(0, 7) && ym <= tIso.slice(0, 7);
      });
      var lyPeriods = cat.months.filter(function(m) {
        var mm = m.match(/^([A-Z]{3})-(\d{4})$/);
        if (!mm) return false;
        var ym = mm[2] + '-' + String(MON_NUM[mm[1]]).padStart(2, '0');
        return ym >= lyFrom.slice(0, 7) && ym <= lyTo.slice(0, 7);
      });

      return {
        isDateRange: true,
        dateFrom: fIso, dateTo: tIso,
        lyFrom: lyFrom, lyTo: lyTo,
        curPeriods: curPeriods,
        lyPeriods: lyPeriods,
        label: '📆 ' + fIso + ' to ' + tIso,
        lyLabel: lyFrom + ' to ' + lyTo
      };
    }

    var curList = [];
    var lbl = '';
    if (rs.periodMode === 'CUSTOM_MONTHS' && rs.months.length > 0) {
      curList = rs.months.filter(function(m) { return cat.months.indexOf(m) !== -1; });
      if (curList.length > 0) {
        lbl = curList.length === 1 ? curList[0] : (curList.length + ' Months (' + curList.slice(0, 3).join(', ') + (curList.length > 3 ? '...' : '') + ')');
      }
    } else if (rs.periodMode === 'FY_ALL' && rs.fy && rs.fy !== 'ALL') {
      curList = fyFilteredMonths.slice();
      lbl = 'Full FY ' + rs.fy + ' (' + curList.length + 'M)';
    }

    if (curList.length === 0) {
      if (rs.fy && rs.fy !== 'ALL') {
        curList = fyFilteredMonths.length > 0 ? fyFilteredMonths.slice() : (activeM ? [activeM] : []);
        lbl = 'FY ' + rs.fy;
      } else {
        curList = activeM ? [activeM] : cat.months.slice(0, 1);
        lbl = (typeof getPeriodDisplayLabel === 'function' && activeM) ? getPeriodDisplayLabel(activeM) : (curList[0] || '');
      }
    }

    var lyList = curList.map(getLyPeriodKey40B).filter(Boolean);
    return {
      isDateRange: false,
      curPeriods: curList,
      lyPeriods: lyList,
      label: lbl,
      lyLabel: lyList.length === 1 ? lyList[0].replace('FULL_FY::', 'FY ') : 'LY'
    };
  }

  function buildUnitParentMap40B() {
    var map = {};
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var tertBr = (LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.TERTIARY && LIVE_PAYLOAD.datasets.TERTIARY[br]) || {};
    Object.keys(tertBr).forEach(function(pk) {
      var pObj = tertBr[pk];
      if (!pObj || !Array.isArray(pObj.stores)) return;
      for (var i = 0; i < pObj.stores.length; i++) {
        var st = pObj.stores[i];
        if (!st || !st.party) continue;
        var pUp = String(st.party).trim().toUpperCase();
        if (!map[pUp]) map[pUp] = { parentParty: st.party, manager: st.manager || 'Unassigned' };
        if (Array.isArray(st.subStores)) {
          for (var j = 0; j < st.subStores.length; j++) {
            var u = st.subStores[j];
            if (!u || !u.store) continue;
            var uUp = String(u.store).trim().toUpperCase();
            if (!map[uUp]) map[uUp] = { parentParty: st.party, manager: u.manager || st.manager || 'Unassigned' };
          }
        }
      }
    });
    return map;
  }

  // =========================================================================
  // CORE METRICS ENGINE (FY + MONTH(S) + CALENDAR DATE RANGE + EXACT LY)
  // =========================================================================
  function collectSnapshot40B(spec, isLy) {
    var periods = isLy ? spec.lyPeriods : spec.curPeriods;
    var fIso = isLy ? spec.lyFrom : spec.dateFrom;
    var tIso = isLy ? spec.lyTo : spec.dateTo;
    var unitParentMap = buildUnitParentMap40B();

    var byMgr = {}, byParty = {}, byUnit = {}, byDate = {}, tertAttrs = {};
    var hasBills = false, hasExactSoSplit = false;

    function ensureM(mName) {
      var m = String(mName || 'Unassigned').trim() || 'Unassigned';
      var k = m.toUpperCase();
      if (!byMgr[k]) byMgr[k] = { name: m, tQ:0, tV:0, tM:0, tD:0, bills:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0, dates: new Set() };
      return byMgr[k];
    }
    function ensureP(pName, mgrName) {
      var p = String(pName || '').trim();
      var k = p.toUpperCase();
      if (!byParty[k]) byParty[k] = { name: p, mgr: mgrName || 'Unassigned', tQ:0, tV:0, tM:0, tD:0, bills:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0, units: new Set(), dates: new Set() };
      else if (mgrName && byParty[k].mgr === 'Unassigned') byParty[k].mgr = mgrName;
      return byParty[k];
    }
    function ensureU(pName, uName, mgrName) {
      var p = String(pName || '').trim(), u = String(uName || p).trim();
      var k = (p + '||' + u).toUpperCase();
      if (!byUnit[k]) byUnit[k] = { party: p, unit: u, mgr: mgrName || 'Unassigned', tQ:0, tV:0, tM:0, tD:0, bills:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0, attrs: {} };
      else if (mgrName && byUnit[k].mgr === 'Unassigned') byUnit[k].mgr = mgrName;
      ensureP(p, mgrName).units.add(u.toUpperCase());
      return byUnit[k];
    }
    function ensureD(iso, label) {
      if (!byDate[iso]) byDate[iso] = { iso: iso, label: label || iso, byMgr: {}, byParty: {}, byUnit: {} };
      return byDate[iso];
    }
    function addDateRec(bucket, key, tQ, tV, tM, tD, bills, bQ, bV, rQ, rV) {
      if (!bucket[key]) bucket[key] = { tQ:0, tV:0, tM:0, tD:0, bills:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0 };
      var d = bucket[key];
      d.tQ += tQ; d.tV += tV; d.tM += tM; d.tD += tD; d.bills += bills;
      d.bQ += bQ; d.bV += bV; d.rQ += rQ; d.rV += rV;
      d.nQ += (bQ + rQ); d.nV += (bV + rV);
    }

    for (var pi = 0; pi < periods.length; pi++) {
      var pk = periods[pi];

      // --- 1. TERTIARY ---
      var tObj = getPeriodObj40B('TERTIARY', pk);
      if (tObj) {
        if (tObj.bills) hasBills = true;

        if (tObj.attributes) {
          Object.keys(tObj.attributes).forEach(function(h) {
            var src = tObj.attributes[h];
            if (!src) return;
            if (!tertAttrs[h]) tertAttrs[h] = { totals: {}, byMgr: {}, byStore: {} };
            var dst = tertAttrs[h];
            Object.keys(src.totals || {}).forEach(function(v) { dst.totals[v] = (dst.totals[v] || 0) + (Number(src.totals[v]) || 0); });
            Object.keys(src.byManager || {}).forEach(function(mk) {
              var mu = mk.trim().toUpperCase();
              if (!dst.byMgr[mu]) dst.byMgr[mu] = {};
              Object.keys(src.byManager[mk] || {}).forEach(function(v) { dst.byMgr[mu][v] = (dst.byMgr[mu][v] || 0) + (Number(src.byManager[mk][v]) || 0); });
            });
            Object.keys(src.byStore || {}).forEach(function(sk) {
              var su = sk.trim().toUpperCase();
              if (!dst.byStore[su]) dst.byStore[su] = {};
              Object.keys(src.byStore[sk] || {}).forEach(function(v) { dst.byStore[su][v] = (dst.byStore[su][v] || 0) + (Number(src.byStore[sk][v]) || 0); });
            });
          });
        }

        if (Array.isArray(tObj.stores)) {
          for (var si = 0; si < tObj.stores.length; si++) {
            var st = tObj.stores[si];
            if (!st || !st.party) continue;
            var subs = (Array.isArray(st.subStores) && st.subStores.length > 0) ? st.subStores : [{ store: st.party, manager: st.manager, qty: st.qty, net: st.net, mrp: st.mrp, disc: st.disc, attrs: null }];
            for (var ui = 0; ui < subs.length; ui++) {
              var su = subs[ui];
              var uRec = ensureU(st.party, su.store || st.party, su.manager || st.manager);
              if (su.attrs) {
                Object.keys(su.attrs).forEach(function(h) {
                  if (!uRec.attrs[h]) uRec.attrs[h] = {};
                  Object.keys(su.attrs[h] || {}).forEach(function(v) { uRec.attrs[h][v] = (uRec.attrs[h][v] || 0) + (Number(su.attrs[h][v]) || 0); });
                });
              }
            }
          }
        }

        if (tObj.unitDaily && Array.isArray(tObj.unitDaily.r)) {
          var uL = tObj.unitDaily.u || [];
          for (var dri = 0; dri < tObj.unitDaily.r.length; dri++) {
            var dr = tObj.unitDaily.r[dri];
            var iso = dr[0], lbl = dr[1], ents = Array.isArray(dr[2]) ? dr[2] : [];
            if (spec.isDateRange && (iso < fIso || iso > tIso)) continue;
            var dRow = ensureD(iso, lbl);
            for (var ei = 0; ei < ents.length; ei++) {
              var e = ents[ei];
              var fullU = String(uL[e[0]] || '');
              var pts = fullU.split('||');
              var pNm = pts[0] || '', uNm = pts[1] || pNm;
              if (!pNm) continue;
              var pInfo = unitParentMap[uNm.toUpperCase()] || unitParentMap[pNm.toUpperCase()];
              var mgrNm = (pInfo && pInfo.manager) || 'Unassigned';
              var eq = Number(e[1]) || 0, en = Number(e[2]) || 0, em = Number(e[3]) || 0, ed = Number(e[4]) || 0, eb = Number(e[5]) || 0;
              if (eb > 0) hasBills = true;

              addDateRec(dRow.byUnit, (pNm + '||' + uNm).toUpperCase(), eq, en, em, ed, eb, 0, 0, 0, 0);
              addDateRec(dRow.byParty, pNm.toUpperCase(), eq, en, em, ed, eb, 0, 0, 0, 0);
              addDateRec(dRow.byMgr, mgrNm.toUpperCase(), eq, en, em, ed, eb, 0, 0, 0, 0);
              ensureP(pNm, mgrNm).dates.add(iso);
              ensureM(mgrNm).dates.add(iso);

              if (spec.isDateRange) {
                var ur = ensureU(pNm, uNm, mgrNm);
                ur.tQ += eq; ur.tV += en; ur.tM += em; ur.tD += ed; ur.bills += eb;
                var pr = ensureP(pNm, mgrNm);
                pr.tQ += eq; pr.tV += en; pr.tM += em; pr.tD += ed; pr.bills += eb;
                var mr = ensureM(mgrNm);
                mr.tQ += eq; mr.tV += en; mr.tM += em; mr.tD += ed; mr.bills += eb;
              }
            }
          }
        } else if (tObj.daily && Array.isArray(tObj.daily.r)) {
          var pL = tObj.daily.p || [], cL = tObj.daily.c || [];
          for (var di = 0; di < tObj.daily.r.length; di++) {
            var d = tObj.daily.r[di];
            var iso2 = d[0], lbl2 = d[1], pEnts = Array.isArray(d[6]) ? d[6] : [];
            if (spec.isDateRange && (iso2 < fIso || iso2 > tIso)) continue;
            var dRow2 = ensureD(iso2, lbl2);
            for (var ej = 0; ej < pEnts.length; ej++) {
              var pe = pEnts[ej];
              var pN = pL[pe[0]] || '', cN = cL[pe[1]] || 'Unassigned';
              if (!pN) continue;
              var q2 = Number(pe[2]) || 0, n2 = Number(pe[3]) || 0, m2 = Number(pe[4]) || 0, ds2 = Number(pe[5]) || 0;
              var b2 = (tObj.dailyBills && tObj.dailyBills[iso2] && tObj.dailyBills[iso2].byStore) ? (Number(getCaseEntry40B(tObj.dailyBills[iso2].byStore, pN)) || 0) : 0;
              addDateRec(dRow2.byParty, pN.toUpperCase(), q2, n2, m2, ds2, b2, 0, 0, 0, 0);
              addDateRec(dRow2.byMgr, cN.toUpperCase(), q2, n2, m2, ds2, b2, 0, 0, 0, 0);
              ensureP(pN, cN).dates.add(iso2);
              ensureM(cN).dates.add(iso2);

              if (spec.isDateRange) {
                var pr2 = ensureP(pN, cN);
                pr2.tQ += q2; pr2.tV += n2; pr2.tM += m2; pr2.tD += ds2; pr2.bills += b2;
                var mr2 = ensureM(cN);
                mr2.tQ += q2; mr2.tV += n2; mr2.tM += m2; mr2.tD += ds2; mr2.bills += b2;
              }
            }
          }
        }

        if (!spec.isDateRange) {
          var bByMgr = (tObj.bills && tObj.bills.byMgr) || {};
          var bByStore = (tObj.bills && tObj.bills.byStore) || {};
          var bByUnit = (tObj.bills && tObj.bills.byUnit) || {};

          if (Array.isArray(tObj.managers)) {
            for (var mi = 0; mi < tObj.managers.length; mi++) {
              var mg = tObj.managers[mi];
              var mRec = ensureM(mg.manager);
              mRec.tQ += Number(mg.qty) || 0; mRec.tV += Number(mg.net) || 0;
              mRec.tM += Number(mg.mrp) || 0; mRec.tD += Number(mg.disc) || 0;
              mRec.bills += Number(getCaseEntry40B(bByMgr, mg.manager)) || 0;
            }
          }
          if (Array.isArray(tObj.stores)) {
            for (var sj = 0; sj < tObj.stores.length; sj++) {
              var st2 = tObj.stores[sj];
              if (!st2 || !st2.party) continue;
              var pRec = ensureP(st2.party, st2.manager);
              pRec.tQ += Number(st2.qty) || 0; pRec.tV += Number(st2.net) || 0;
              pRec.tM += Number(st2.mrp) || 0; pRec.tD += Number(st2.disc) || 0;
              pRec.bills += Number(getCaseEntry40B(bByStore, st2.party)) || 0;

              var subs2 = (Array.isArray(st2.subStores) && st2.subStores.length > 0) ? st2.subStores : [{ store: st2.party, manager: st2.manager, qty: st2.qty, net: st2.net, mrp: st2.mrp, disc: st2.disc }];
              for (var uk = 0; uk < subs2.length; uk++) {
                var su2 = subs2[uk];
                var uRec2 = ensureU(st2.party, su2.store || st2.party, su2.manager || st2.manager);
                uRec2.tQ += Number(su2.qty) || 0; uRec2.tV += Number(su2.net) || 0;
                uRec2.tM += Number(su2.mrp) || 0; uRec2.tD += Number(su2.disc) || 0;
                var ub = Number(getCaseEntry40B(bByUnit, st2.party + '||' + (su2.store || st2.party))) || 0;
                if (ub === 0 && subs2.length === 1) ub = Number(getCaseEntry40B(bByStore, st2.party)) || 0;
                uRec2.bills += ub;
              }
            }
          }
        }
      }

      // --- 2. SELL OUT ---
      var soObj = getPeriodObj40B('SELL_OUT', pk);
      if (soObj) {
        if (soObj.sellOutSplit) hasExactSoSplit = true;

        if (soObj.daily && Array.isArray(soObj.daily.r)) {
          var spL = soObj.daily.p || [], scL = soObj.daily.c || [];
          for (var sdi = 0; sdi < soObj.daily.r.length; sdi++) {
            var sd = soObj.daily.r[sdi];
            var sIso = sd[0], sLbl = sd[1], sEnts = Array.isArray(sd[6]) ? sd[6] : [];
            if (spec.isDateRange && (sIso < fIso || sIso > tIso)) continue;
            var dBox = ensureD(sIso, sLbl);
            for (var se = 0; se < sEnts.length; se++) {
              var spe = sEnts[se];
              var rawUnitOrParty = String(spL[spe[0]] || '').trim();
              if (!rawUnitOrParty) continue;
              var uUp = rawUnitOrParty.toUpperCase();
              var pInfoS = unitParentMap[uUp];
              var parentP = pInfoS ? pInfoS.parentParty : rawUnitOrParty;
              var mgrS = (pInfoS && pInfoS.manager) || scL[spe[1]] || 'Unassigned';
              var sq = Number(spe[2]) || 0, sv = Number(spe[3]) || 0;
              var isRtv = (sq < 0 || (sq === 0 && sv < 0));
              var bq = isRtv ? 0 : sq, bv = isRtv ? 0 : sv;
              var rq = isRtv ? sq : 0, rv = isRtv ? sv : 0;

              addDateRec(dBox.byUnit, (parentP + '||' + rawUnitOrParty).toUpperCase(), 0, 0, 0, 0, 0, bq, bv, rq, rv);
              addDateRec(dBox.byParty, parentP.toUpperCase(), 0, 0, 0, 0, 0, bq, bv, rq, rv);
              addDateRec(dBox.byMgr, mgrS.toUpperCase(), 0, 0, 0, 0, 0, bq, bv, rq, rv);
              ensureP(parentP, mgrS).dates.add(sIso);
              ensureM(mgrS).dates.add(sIso);

              if (spec.isDateRange) {
                var us = ensureU(parentP, rawUnitOrParty, mgrS);
                us.bQ += bq; us.bV += bv; us.rQ += rq; us.rV += rv; us.nQ += sq; us.nV += sv;
                var ps = ensureP(parentP, mgrS);
                ps.bQ += bq; ps.bV += bv; ps.rQ += rq; ps.rV += rv; ps.nQ += sq; ps.nV += sv;
                var ms = ensureM(mgrS);
                ms.bQ += bq; ms.bV += bv; ms.rQ += rq; ms.rV += rv; ms.nQ += sq; ms.nV += sv;
              }
            }
          }
        }

        if (!spec.isDateRange) {
          var splitMap = (soObj.sellOutSplit && soObj.sellOutSplit.byStore) ? soObj.sellOutSplit.byStore : null;
          if (Array.isArray(soObj.stores)) {
            for (var sk = 0; sk < soObj.stores.length; sk++) {
              var sst = soObj.stores[sk];
              if (!sst || !sst.party) continue;
              var rawNm = String(sst.party).trim();
              var uUp2 = rawNm.toUpperCase();
              var pInfo2 = unitParentMap[uUp2];
              var parP2 = pInfo2 ? pInfo2.parentParty : rawNm;
              var mgr2 = (pInfo2 && pInfo2.manager) || sst.manager || 'Unassigned';

              var tup = splitMap ? getCaseEntry40B(splitMap, rawNm) : null;
              var bq2, bv2, rq2, rv2;
              if (tup) {
                bq2 = Number(tup[0]) || 0; bv2 = Number(tup[1]) || 0;
                rq2 = Number(tup[2]) || 0; rv2 = Number(tup[3]) || 0;
              } else {
                var q0 = Number(sst.qty) || 0, v0 = Number(sst.net) || 0;
                var rtv0 = (q0 < 0 || (q0 === 0 && v0 < 0));
                bq2 = rtv0 ? 0 : q0; bv2 = rtv0 ? 0 : v0;
                rq2 = rtv0 ? q0 : 0; rv2 = rtv0 ? v0 : 0;
              }
              var nq2 = bq2 + rq2, nv2 = bv2 + rv2;

              var us2 = ensureU(parP2, rawNm, mgr2);
              us2.bQ += bq2; us2.bV += bv2; us2.rQ += rq2; us2.rV += rv2; us2.nQ += nq2; us2.nV += nv2;
              var ps2 = ensureP(parP2, mgr2);
              ps2.bQ += bq2; ps2.bV += bv2; ps2.rQ += rq2; ps2.rV += rv2; ps2.nQ += nq2; ps2.nV += nv2;
              var ms2 = ensureM(mgr2);
              ms2.bQ += bq2; ms2.bV += bv2; ms2.rQ += rq2; ms2.rV += rv2; ms2.nQ += nq2; ms2.nV += nv2;
            }
          }
        }
      }
    }

    return {
      byMgr: byMgr, byParty: byParty, byUnit: byUnit, byDate: byDate,
      tertAttrs: tertAttrs, hasBills: hasBills, hasExactSoSplit: hasExactSoSplit
    };
  }

  function calcKpiVals40B(net, qty, bills) {
    return {
      abv: bills > 0 ? (net / bills) : 0,
      asp: qty > 0 ? (net / qty) : 0,
      upt: bills > 0 ? (qty / bills) : 0
    };
  }

  // =========================================================================
  // PERIOD BAR HTML (1. FY + 🗓️ MONTHS + 2. CALENDAR DATE RANGE + 📊 COMPARE LY)
  // =========================================================================
  function buildPeriodControlsHtml40B(kind, rs, spec) {
    var cat = getBrandMonthsAndFys40B();
    var fyMonths = (rs.fy && rs.fy !== 'ALL')
      ? cat.months.filter(function(m) { return monthToFy40B(m) === rs.fy; })
      : cat.months;

    var fyOpts = '<option value="ALL"' + (rs.fy === 'ALL' ? ' selected' : '') + '>All FY (' + cat.fys.length + ')</option>' +
      cat.fys.map(function(f) { return '<option value="' + esc40B(f) + '"' + (rs.fy === f ? ' selected' : '') + '>FY ' + esc40B(f) + '</option>'; }).join('');

    var monthPills = fyMonths.map(function(m) {
      var chk = (rs.periodMode === 'CUSTOM_MONTHS' && rs.months.indexOf(m) !== -1) ||
                (rs.periodMode === 'FY_ALL' && rs.fy !== 'ALL');
      return '<label class="krito-rep-mchk-v1631' + (chk ? ' is-checked' : '') + '">' +
        '<input type="checkbox" data-rep40-mchk="' + kind + '|' + esc40B(m) + '"' + (chk ? ' checked' : '') + '><span>' + esc40B(m) + '</span>' +
      '</label>';
    }).join('');

    var hasDates = !!(rs.dateFrom || rs.dateTo);

    return '<div class="krito-rep40-bar">' +
      '<div class="krito-rep40-row">' +
        '<div class="krito-rep40-grp">' +
          '<span style="font-size:11px;font-weight:900;color:#334155;">1. FY:</span>' +
          '<select class="krito-rep40-sel" data-rep40-fy="' + kind + '">' + fyOpts + '</select>' +
          '<span style="font-size:11px;font-weight:900;color:#334155;margin-left:6px;">2. Calendar Date:</span>' +
          '<input type="date" class="krito-rep40-date" data-rep40-dfrom="' + kind + '" value="' + esc40B(rs.dateFrom) + '" title="From Date">' +
          '<span style="font-size:11px;font-weight:800;color:#64748b;">to</span>' +
          '<input type="date" class="krito-rep40-date" data-rep40-dto="' + kind + '" value="' + esc40B(rs.dateTo) + '" title="To Date">' +
          (hasDates ? '<button type="button" class="krito-rep-pill-v1631" data-rep40-act="' + kind + '|CLEAR_DATES" style="padding:3px 8px;font-size:10.5px;background:#fee2e2;color:#b91c1c;border-color:#fca5a5;">✖ Clear Date</button>' : '') +
        '</div>' +
        '<div class="krito-rep40-grp">' +
          '<button type="button" class="krito-rep40-cmp-btn' + (rs.compareLY ? ' is-on' : '') + '" data-rep40-act="' + kind + '|TOGGLE_LY">' + (rs.compareLY ? '☑️' : '⬜') + ' 📊 Compare LY (' + esc40B(spec.lyLabel) + ')</button>' +
          '<button type="button" class="krito-rep-pill-v1631' + (rs.periodMode === 'ACTIVE' ? ' is-on' : '') + '" data-rep40-act="' + kind + '|PRESET_ACTIVE" style="padding:4px 9px;font-size:10.5px;">Current Period</button>' +
          '<button type="button" class="krito-rep-pill-v1631' + (rs.periodMode === 'FY_ALL' ? ' is-on' : '') + '" data-rep40-act="' + kind + '|PRESET_ALL" style="padding:4px 9px;font-size:10.5px;">All Months (' + fyMonths.length + ')</button>' +
        '</div>' +
      '</div>' +
      '<div class="krito-rep-months-wrap-v1631">' +
        '<span style="font-size:11px;font-weight:800;color:#475569;margin-right:4px;">🗓️ Months:</span>' +
        (monthPills || '<span style="font-size:11px;color:#94a3b8;">No months found.</span>') +
      '</div>' +
    '</div>';
  }

  // =========================================================================
  // MAIN SELL THRU REPORT HTML (POINT 2)
  // =========================================================================
  function buildSellThruPanelHtml40B() {
    var rs = RSTATE.SELL_THRU;
    var spec = resolvePeriodSpec40B(rs);
    var cur = collectSnapshot40B(spec, false);
    var ly = rs.compareLY ? collectSnapshot40B(spec, true) : null;
    var isCluster = (rs.view === 'CLUSTER');
    var pinnedHeaders = getPinnedHeaders40B();
    var showBilled = (rs.stMode === 'BILLED' || rs.stMode === 'BOTH');
    var showNet = (rs.stMode === 'NET' || rs.stMode === 'BOTH');

    var srcMap = isCluster ? cur.byMgr : cur.byParty;
    var lyMap = ly ? (isCluster ? ly.byMgr : ly.byParty) : {};
    var allKeys = Array.from(new Set(Object.keys(srcMap).concat(rs.compareLY ? Object.keys(lyMap) : [])));

    var gf = window._kritoGlobalFilterV1637 || {};
    var gfClusterUp = (gf.cluster || '').trim().toUpperCase();
    var gfPartyLow = (gf.party || '').trim().toLowerCase();
    var q = (rs.search || '').trim().toLowerCase();

    var rowsData = [];
    allKeys.forEach(function(k) {
      var c = srcMap[k] || { name: (lyMap[k] ? lyMap[k].name : k), mgr: (lyMap[k] ? lyMap[k].mgr : '-'), tQ:0, tV:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0, units: new Set(), dates: new Set() };
      var l = lyMap[k] || { tQ:0, tV:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0 };
      if (isCluster) {
        if (gfClusterUp && k !== gfClusterUp) return;
      } else {
        if (gfClusterUp && String(c.mgr || '').trim().toUpperCase() !== gfClusterUp) return;
        if (gfPartyLow && c.name.toLowerCase().indexOf(gfPartyLow) === -1) return;
      }
      if (q && c.name.toLowerCase().indexOf(q) === -1 && String(c.mgr || '').toLowerCase().indexOf(q) === -1) return;
      rowsData.push({ key: k, c: c, l: l });
    });

    rowsData.sort(function(a, b) { return (b.c.tV - a.c.tV) || (b.c.nV - a.c.nV) || a.c.name.localeCompare(b.c.name); });

    var tot = { bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0, tQ:0, tV:0, lyNQ:0, lyNV:0, lyTQ:0, lyTV:0 };
    rowsData.forEach(function(x) {
      tot.bQ += x.c.bQ; tot.bV += x.c.bV; tot.rQ += x.c.rQ; tot.rV += x.c.rV;
      tot.nQ += x.c.nQ; tot.nV += x.c.nV; tot.tQ += x.c.tQ; tot.tV += x.c.tV;
      tot.lyNQ += x.l.nQ; tot.lyNV += x.l.nV; tot.lyTQ += x.l.tQ; tot.lyTV += x.l.tV;
    });

    var hdrModeBtn = document.getElementById('kritoHeaderDataModeBtnV1638');
    var hdrIsAll = !!(hdrModeBtn && hdrModeBtn.classList.contains('is-all'));

    var pinnedThs = pinnedHeaders.map(function(h) { return '<th style="background:#f3e8ff;color:#6d28d9;text-align:center;">📌 ' + esc40B(h) + '</th>'; }).join('');
    var rowsHtml = rowsData.map(function(x, idx) {
      var c = x.c, l = x.l;
      var uCnt = Math.max(1, c.units ? c.units.size : 1);
      var dCnt = c.dates ? c.dates.size : 0;

      var pTds = pinnedHeaders.map(function(h) {
        var aObj = cur.tertAttrs[h];
        if (!aObj) return '<td style="text-align:center;color:#94a3b8;">-</td>';
        var sMap = isCluster ? aObj.byMgr[x.key] : aObj.byStore[x.key];
        var sm = sumAttrMap40B(sMap, h);
        return '<td style="text-align:center;">' + (sm.count > 0
          ? '<button type="button" class="krito-sub-attr-btn-v1633" data-open-sub-attr-v1633="1" data-type="TERTIARY" data-scope="' + (isCluster ? 'MANAGER' : 'STORE') + '" data-entity="' + esc40B(c.name) + '" data-hdr="' + esc40B(h) + '"><span class="krito-sub-attr-ico-v1633">+</span><span>' + fmtQ40B(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button>'
          : '<span style="color:#94a3b8;">-</span>') + '</td>';
      }).join('');

      var curStNQ = c.nQ > 0 ? (c.tQ / c.nQ) * 100 : null, lyStNQ = l.nQ > 0 ? (l.tQ / l.nQ) * 100 : null;
      var curStNV = c.nV > 0 ? (c.tV / c.nV) * 100 : null, lyStNV = l.nV > 0 ? (l.tV / l.nV) * 100 : null;

      return '<tr>' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + esc40B(c.name) + '</b></td>' +
        (!isCluster ? '<td style="text-align:center;"><button type="button" class="krito-sub-unit-btn-v1633" data-rep40-unit="SELL_THRU|' + esc40B(c.name) + '">+ ' + uCnt + '</button></td>' : '') +
        '<td class="krito-td-dw-v1637"><button type="button" class="krito-dw-btn-v1637" data-rep40-date="SELL_THRU|' + (isCluster ? 'CLUSTER' : 'PARTY') + '|' + esc40B(isCluster ? '' : c.name) + '||' + esc40B(isCluster ? c.name : '') + '"><span class="krito-dw-ico-v1637">+</span>' + (dCnt > 0 ? (' ' + dCnt) : '') + '</button></td>' +
        (!isCluster ? '<td>' + esc40B(c.mgr || '-') + '</td>' : '') +
        pTds +
        '<td class="num">' + fmtQ40B(c.bQ) + '</td><td class="num">' + fmtI40B(c.bV) + '</td>' +
        '<td class="num" style="color:#dc2626;font-weight:700;">' + fmtQ40B(c.rQ) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + fmtI40B(c.rV) + '</td>' +
        '<td class="num" style="font-weight:800;">' + fmtQ40B(c.nQ) + '</td><td class="num" style="font-weight:800;color:#6d28d9;">' + fmtI40B(c.nV) + '</td>' +
        '<td class="num" style="font-weight:800;">' + fmtQ40B(c.tQ) + '</td><td class="num" style="font-weight:800;color:#0284c7;">' + fmtI40B(c.tV) + '</td>' +
        (showBilled ? '<td class="num">' + stPctBadge40B(c.tQ, c.bQ) + '</td><td class="num">' + stPctBadge40B(c.tV, c.bV) + '</td>' : '') +
        (showNet ? '<td class="num">' + stPctBadge40B(c.tQ, c.nQ) + '</td><td class="num">' + stPctBadge40B(c.tV, c.nV) + '</td>' : '') +
        (rs.compareLY ? (
          '<td class="num krito-rep40-ly-td">' + fmtQ40B(l.nQ) + '</td><td class="num krito-rep40-ly-td">' + fmtI40B(l.nV) + '</td>' +
          '<td class="num krito-rep40-ly-td">' + fmtQ40B(l.tQ) + '</td><td class="num krito-rep40-ly-td">' + fmtI40B(l.tV) + '</td>' +
          '<td class="num">' + growthHtml40B(c.tV, l.tV) + '</td>' +
          '<td class="num">' + stPctBadge40B(l.tQ, l.nQ) + '</td><td class="num">' + stDiffBadge40B(curStNQ, lyStNQ) + '</td>' +
          '<td class="num">' + stPctBadge40B(l.tV, l.nV) + '</td><td class="num">' + stDiffBadge40B(curStNV, lyStNV) + '</td>'
        ) : '') +
      '</tr>';
    }).join('') || '<tr><td colspan="28" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">Selected period mein Sell Out / Tertiary data nahi mila.</td></tr>';

    var pTotTds = pinnedHeaders.map(function(h) {
      var aObj = cur.tertAttrs[h];
      var sm = aObj ? sumAttrMap40B(aObj.totals, h) : { qty: 0, count: 0 };
      return '<td style="text-align:center;"><b>' + (sm.count > 0 ? (fmtQ40B(sm.qty) + ' Qty') : '-') + '</b></td>';
    }).join('');

    var totCurStNQ = tot.nQ > 0 ? (tot.tQ / tot.nQ) * 100 : null, totLyStNQ = tot.lyNQ > 0 ? (tot.lyTQ / tot.lyNQ) * 100 : null;
    var totCurStNV = tot.nV > 0 ? (tot.tV / tot.nV) * 100 : null, totLyStNV = tot.lyNV > 0 ? (tot.lyTV / tot.lyNV) * 100 : null;

    var totalRowHtml = rowsData.length > 0 ? (
      '<tr class="total-row">' +
        '<td></td><td>TOTAL (' + rowsData.length + ')</td>' +
        (!isCluster ? '<td>-</td>' : '') + '<td>-</td>' + (!isCluster ? '<td>-</td>' : '') +
        pTotTds +
        '<td class="num">' + fmtQ40B(tot.bQ) + '</td><td class="num">' + fmtI40B(tot.bV) + '</td>' +
        '<td class="num" style="color:#dc2626;">' + fmtQ40B(tot.rQ) + '</td><td class="num" style="color:#dc2626;">' + fmtI40B(tot.rV) + '</td>' +
        '<td class="num">' + fmtQ40B(tot.nQ) + '</td><td class="num" style="color:#6d28d9;">' + fmtI40B(tot.nV) + '</td>' +
        '<td class="num">' + fmtQ40B(tot.tQ) + '</td><td class="num" style="color:#0284c7;">' + fmtI40B(tot.tV) + '</td>' +
        (showBilled ? '<td class="num">' + stPctBadge40B(tot.tQ, tot.bQ) + '</td><td class="num">' + stPctBadge40B(tot.tV, tot.bV) + '</td>' : '') +
        (showNet ? '<td class="num">' + stPctBadge40B(tot.tQ, tot.nQ) + '</td><td class="num">' + stPctBadge40B(tot.tV, tot.nV) + '</td>' : '') +
        (rs.compareLY ? (
          '<td class="num">' + fmtQ40B(tot.lyNQ) + '</td><td class="num">' + fmtI40B(tot.lyNV) + '</td>' +
          '<td class="num">' + fmtQ40B(tot.lyTQ) + '</td><td class="num">' + fmtI40B(tot.lyTV) + '</td>' +
          '<td class="num">' + growthHtml40B(tot.tV, tot.lyTV) + '</td>' +
          '<td class="num">' + stPctBadge40B(tot.lyTQ, tot.lyNQ) + '</td><td class="num">' + stDiffBadge40B(totCurStNQ, totLyStNQ) + '</td>' +
          '<td class="num">' + stPctBadge40B(tot.lyTV, tot.lyNV) + '</td><td class="num">' + stDiffBadge40B(totCurStNV, totLyStNV) + '</td>'
        ) : '') +
      '</tr>'
    ) : '';

    return '' +
      '<div class="krito-rep-head-v1631">' +
        '<div class="krito-rep-title-v1631">' +
          '<span>📊 SELL THRU REPORT</span>' +
          '<span style="font-size:11px;background:#eef2ff;color:#4338ca;padding:2px 9px;border-radius:99px;">' + esc40B(spec.label) + (rs.compareLY ? (' vs ' + esc40B(spec.lyLabel)) : '') + '</span>' +
        '</div>' +
        '<div class="krito-rep-controls-v1631">' +
          '<button type="button" class="krito-rep-pill-v1631 is-green' + (rs.view === 'CLUSTER' ? ' is-on' : '') + '" data-rep40-act="SELL_THRU|VIEW_CLUSTER">👨‍💼 Cluster Wise</button>' +
          '<button type="button" class="krito-rep-pill-v1631 is-green' + (rs.view === 'PARTY' ? ' is-on' : '') + '" data-rep40-act="SELL_THRU|VIEW_PARTY">🏪 Party Wise</button>' +
          '<button type="button" class="krito-rep-pill-v1631' + (rs.stMode === 'BILLED' ? ' is-on' : '') + '" data-rep40-act="SELL_THRU|MODE_BILLED">📦 On Billed</button>' +
          '<button type="button" class="krito-rep-pill-v1631' + (rs.stMode === 'NET' ? ' is-on' : '') + '" data-rep40-act="SELL_THRU|MODE_NET">📊 On Net</button>' +
          '<button type="button" class="krito-rep-pill-v1631' + (rs.stMode === 'BOTH' ? ' is-on' : '') + '" data-rep40-act="SELL_THRU|MODE_BOTH">🔀 Both</button>' +
          '<input type="text" class="krito-rep-search-v1631" id="kritoRep40Search" data-rep40-search="SELL_THRU" value="' + esc40B(rs.search) + '" placeholder="🔍 Search Cluster / Party...">' +
          '<button type="button" class="krito-hdrmode-btn-v1638' + (hdrIsAll ? ' is-all' : '') + '" style="margin-left:0;" data-rep40-act="SELL_THRU|TOGGLE_HDR_MODE">' + (hdrIsAll ? '<span>🌐 All Header Data</span><span class="krito-hdrmode-tag-v1638">⇄ Default</span>' : '<span>🔒 Link Default</span><span class="krito-hdrmode-tag-v1638">⇄ Show All</span>') + '</button>' +
          '<button type="button" class="krito-expand-fs-btn-v1624' + (rs.fullscreen ? ' is-expanded' : '') + '" style="margin-left:0;" data-rep40-act="SELL_THRU|TOGGLE_FS">' + (rs.fullscreen ? '✖ Exit Full Screen' : '⛶ Full Screen') + '</button>' +
          '<button type="button" class="krito-rep-pill-v1631" data-rep40-act="SELL_THRU|CLOSE" style="background:#fee2e2;border-color:#fca5a5;color:#b91c1c;">✖ Close</button>' +
        '</div>' +
      '</div>' +
      buildPeriodControlsHtml40B('SELL_THRU', rs, spec) +
      '<div class="krito-rep-kpis-v1631">' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (BILLED)</span><span class="kval">' + fmtQ40B(tot.bQ) + ' Qty</span><span class="ksub">' + fmtI40B(tot.bV) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">RTV (NEGATIVE)</span><span class="kval" style="color:#fb7185;">' + fmtQ40B(tot.rQ) + ' Qty</span><span class="ksub" style="color:#fda4af;">' + fmtI40B(tot.rV) + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (NET)</span><span class="kval" style="color:#c4b5fd;">' + fmtQ40B(tot.nQ) + ' Qty</span><span class="ksub">' + fmtI40B(tot.nV) + (rs.compareLY ? (' | LY: ' + fmtQ40B(tot.lyNQ)) : '') + '</span></div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TERTIARY SALE</span><span class="kval" style="color:#38bdf8;">' + fmtQ40B(tot.tQ) + ' Qty</span><span class="ksub">' + fmtI40B(tot.tV) + (rs.compareLY ? (' | ' + growthHtml40B(tot.tV, tot.lyTV)) : '') + '</span></div>' +
        (showBilled ? '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU % (BILLED)</span><span class="kval" style="color:#34d399;">Qty: ' + (tot.bQ > 0 ? ((tot.tQ / tot.bQ) * 100).toFixed(1) + '%' : '-') + '</span><span class="ksub">Val: ' + (tot.bV > 0 ? ((tot.tV / tot.bV) * 100).toFixed(1) + '%' : '-') + '</span></div>' : '') +
        (showNet ? '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU % (NET)</span><span class="kval" style="color:#fbbf24;">Qty: ' + (tot.nQ > 0 ? ((tot.tQ / tot.nQ) * 100).toFixed(1) + '%' : '-') + '</span><span class="ksub">Val: ' + (tot.nV > 0 ? ((tot.tV / tot.nV) * 100).toFixed(1) + '%' : '-') + (rs.compareLY && totLyStNV !== null ? (' | LY: ' + totLyStNV.toFixed(1) + '%') : '') + '</span></div>' : '') +
      '</div>' +
      '<div class="table-scroll" style="max-height:480px;overflow:auto;">' +
        '<table class="krito-rep40-tbl"><thead><tr>' +
          '<th>#</th>' +
          '<th>' + (isCluster ? 'Cluster / Manager' : 'Party / Store Name') + '</th>' +
          (!isCluster ? '<th style="text-align:center;">Unit / Location</th>' : '') +
          '<th class="krito-th-dw-v1637">Date Wise</th>' +
          (!isCluster ? '<th>Cluster</th>' : '') +
          pinnedThs +
          '<th class="num">Sell Out (Billed) Qty</th><th class="num">Sell Out (Billed) Val</th>' +
          '<th class="num" style="color:#dc2626;">RTV Qty</th><th class="num" style="color:#dc2626;">RTV Val</th>' +
          '<th class="num">Sell Out (Net) Qty</th><th class="num">Sell Out (Net) Val</th>' +
          '<th class="num">Tertiary Qty</th><th class="num">Tertiary Val</th>' +
          (showBilled ? '<th class="num">Sell Thru Qty % (Billed)</th><th class="num">Sell Thru Val % (Billed)</th>' : '') +
          (showNet ? '<th class="num">Sell Thru Qty % (Net)</th><th class="num">Sell Thru Val % (Net)</th>' : '') +
          (rs.compareLY ? (
            '<th class="num krito-rep40-ly-th">LY Sell Out Qty</th><th class="num krito-rep40-ly-th">LY Sell Out Val</th>' +
            '<th class="num krito-rep40-ly-th">LY Tertiary Qty</th><th class="num krito-rep40-ly-th">LY Tertiary Val</th>' +
            '<th class="num krito-rep40-ly-th">Tert Val Gr%</th>' +
            '<th class="num krito-rep40-ly-th">LY ST Qty%</th><th class="num krito-rep40-ly-th">ST Qty +/-</th>' +
            '<th class="num krito-rep40-ly-th">LY ST Val%</th><th class="num krito-rep40-ly-th">ST Val +/-</th>'
          ) : '') +
        '</tr></thead><tbody>' + rowsHtml + totalRowHtml + '</tbody></table>' +
      '</div>';
  }

  // =========================================================================
  // MAIN KPI'S REPORT HTML (POINT 3)
  // =========================================================================
  function buildKpisPanelHtml40B() {
    var rs = RSTATE.KPIS;
    var spec = resolvePeriodSpec40B(rs);
    var cur = collectSnapshot40B(spec, false);
    var ly = rs.compareLY ? collectSnapshot40B(spec, true) : null;
    var isCluster = (rs.view === 'CLUSTER');
    var pinnedHeaders = getPinnedHeaders40B();

    var srcMap = isCluster ? cur.byMgr : cur.byParty;
    var lyMap = ly ? (isCluster ? ly.byMgr : ly.byParty) : {};
    var allKeys = Array.from(new Set(Object.keys(srcMap).concat(rs.compareLY ? Object.keys(lyMap) : [])));

    var gf = window._kritoGlobalFilterV1637 || {};
    var gfClusterUp = (gf.cluster || '').trim().toUpperCase();
    var gfPartyLow = (gf.party || '').trim().toLowerCase();
    var q = (rs.search || '').trim().toLowerCase();

    var rowsData = [];
    allKeys.forEach(function(k) {
      var c = srcMap[k] || { name: (lyMap[k] ? lyMap[k].name : k), mgr: (lyMap[k] ? lyMap[k].mgr : '-'), tQ:0, tV:0, bills:0, units: new Set(), dates: new Set() };
      var l = lyMap[k] || { tQ:0, tV:0, bills:0 };
      if (isCluster) {
        if (gfClusterUp && k !== gfClusterUp) return;
      } else {
        if (gfClusterUp && String(c.mgr || '').trim().toUpperCase() !== gfClusterUp) return;
        if (gfPartyLow && c.name.toLowerCase().indexOf(gfPartyLow) === -1) return;
      }
      if (q && c.name.toLowerCase().indexOf(q) === -1 && String(c.mgr || '').toLowerCase().indexOf(q) === -1) return;
      rowsData.push({ key: k, c: c, l: l });
    });

    rowsData.sort(function(a, b) { return (b.c.tV - a.c.tV) || (b.c.bills - a.c.bills) || a.c.name.localeCompare(b.c.name); });

    var tot = { bills:0, qty:0, net:0, lyBills:0, lyQty:0, lyNet:0 };
    rowsData.forEach(function(x) {
      tot.bills += x.c.bills; tot.qty += x.c.tQ; tot.net += x.c.tV;
      tot.lyBills += x.l.bills; tot.lyQty += x.l.tQ; tot.lyNet += x.l.tV;
    });
    var totCurK = calcKpiVals40B(tot.net, tot.qty, tot.bills);
    var totLyK = calcKpiVals40B(tot.lyNet, tot.lyQty, tot.lyBills);

    var hdrModeBtn = document.getElementById('kritoHeaderDataModeBtnV1638');
    var hdrIsAll = !!(hdrModeBtn && hdrModeBtn.classList.contains('is-all'));

    var pinnedThs = pinnedHeaders.map(function(h) { return '<th style="background:#f3e8ff;color:#6d28d9;text-align:center;">📌 ' + esc40B(h) + '</th>'; }).join('');
    var rowsHtml = rowsData.map(function(x, idx) {
      var c = x.c, l = x.l;
      var cm = calcKpiVals40B(c.tV, c.tQ, c.bills);
      var lm = calcKpiVals40B(l.tV, l.tQ, l.bills);
      var uCnt = Math.max(1, c.units ? c.units.size : 1);
      var dCnt = c.dates ? c.dates.size : 0;

      var pTds = pinnedHeaders.map(function(h) {
        var aObj = cur.tertAttrs[h];
        if (!aObj) return '<td style="text-align:center;color:#94a3b8;">-</td>';
        var sMap = isCluster ? aObj.byMgr[x.key] : aObj.byStore[x.key];
        var sm = sumAttrMap40B(sMap, h);
        return '<td style="text-align:center;">' + (sm.count > 0
          ? '<button type="button" class="krito-sub-attr-btn-v1633" data-open-sub-attr-v1633="1" data-type="TERTIARY" data-scope="' + (isCluster ? 'MANAGER' : 'STORE') + '" data-entity="' + esc40B(c.name) + '" data-hdr="' + esc40B(h) + '"><span class="krito-sub-attr-ico-v1633">+</span><span>' + fmtQ40B(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button>'
          : '<span style="color:#94a3b8;">-</span>') + '</td>';
      }).join('');

      return '<tr>' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + esc40B(c.name) + '</b></td>' +
        (!isCluster ? '<td style="text-align:center;"><button type="button" class="krito-sub-unit-btn-v1633" data-rep40-unit="KPIS|' + esc40B(c.name) + '">+ ' + uCnt + '</button></td>' : '') +
        '<td class="krito-td-dw-v1637"><button type="button" class="krito-dw-btn-v1637" data-rep40-date="KPIS|' + (isCluster ? 'CLUSTER' : 'PARTY') + '|' + esc40B(isCluster ? '' : c.name) + '||' + esc40B(isCluster ? c.name : '') + '"><span class="krito-dw-ico-v1637">+</span>' + (dCnt > 0 ? (' ' + dCnt) : '') + '</button></td>' +
        (!isCluster ? '<td>' + esc40B(c.mgr || '-') + '</td>' : '') +
        pTds +
        '<td class="num" style="font-weight:800;">' + fmtQ40B(c.bills) + '</td>' +
        (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtQ40B(l.bills) + '</td><td class="num">' + growthHtml40B(c.bills, l.bills) + '</td>' : '') +
        '<td class="num">' + fmtQ40B(c.tQ) + '</td>' +
        '<td class="num" style="color:#0284c7;font-weight:800;">' + fmtI40B(c.tV) + '</td>' +
        '<td class="num" style="font-weight:900;color:#0f766e;">' + fmtI40B(cm.abv) + '</td>' +
        (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtI40B(lm.abv) + '</td><td class="num">' + growthHtml40B(cm.abv, lm.abv) + '</td>' : '') +
        '<td class="num" style="font-weight:900;color:#4338ca;">' + fmtI40B(cm.asp) + '</td>' +
        (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtI40B(lm.asp) + '</td><td class="num">' + growthHtml40B(cm.asp, lm.asp) + '</td>' : '') +
        '<td class="num" style="font-weight:900;color:#b45309;">' + fmtDec40B(cm.upt) + '</td>' +
        (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtDec40B(lm.upt) + '</td><td class="num">' + growthHtml40B(cm.upt, lm.upt) + '</td>' : '') +
      '</tr>';
    }).join('') || '<tr><td colspan="22" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">Selected period mein KPI data nahi mila.</td></tr>';

    var pTotTds = pinnedHeaders.map(function(h) {
      var aObj = cur.tertAttrs[h];
      var sm = aObj ? sumAttrMap40B(aObj.totals, h) : { qty: 0, count: 0 };
      return '<td style="text-align:center;"><b>' + (sm.count > 0 ? (fmtQ40B(sm.qty) + ' Qty') : '-') + '</b></td>';
    }).join('');

    var totalRowHtml = rowsData.length > 0 ? (
      '<tr class="total-row">' +
        '<td></td><td>TOTAL (' + rowsData.length + ')</td>' +
        (!isCluster ? '<td>-</td>' : '') + '<td>-</td>' + (!isCluster ? '<td>-</td>' : '') +
        pTotTds +
        '<td class="num">' + fmtQ40B(tot.bills) + '</td>' +
        (rs.compareLY ? '<td class="num">' + fmtQ40B(tot.lyBills) + '</td><td class="num">' + growthHtml40B(tot.bills, tot.lyBills) + '</td>' : '') +
        '<td class="num">' + fmtQ40B(tot.qty) + '</td>' +
        '<td class="num" style="color:#0284c7;">' + fmtI40B(tot.net) + '</td>' +
        '<td class="num" style="color:#0f766e;">' + fmtI40B(totCurK.abv) + '</td>' +
        (rs.compareLY ? '<td class="num">' + fmtI40B(totLyK.abv) + '</td><td class="num">' + growthHtml40B(totCurK.abv, totLyK.abv) + '</td>' : '') +
        '<td class="num" style="color:#4338ca;">' + fmtI40B(totCurK.asp) + '</td>' +
        (rs.compareLY ? '<td class="num">' + fmtI40B(totLyK.asp) + '</td><td class="num">' + growthHtml40B(totCurK.asp, totLyK.asp) + '</td>' : '') +
        '<td class="num" style="color:#b45309;">' + fmtDec40B(totCurK.upt) + '</td>' +
        (rs.compareLY ? '<td class="num">' + fmtDec40B(totLyK.upt) + '</td><td class="num">' + growthHtml40B(totCurK.upt, totLyK.upt) + '</td>' : '') +
      '</tr>'
    ) : '';

    return '' +
      '<div class="krito-rep-head-v1631">' +
        '<div class="krito-rep-title-v1631">' +
          '<span>📈 KPI\'S REPORT (ABV • ASP • UPT)</span>' +
          '<span style="font-size:11px;background:#eef2ff;color:#4338ca;padding:2px 9px;border-radius:99px;">' + esc40B(spec.label) + (rs.compareLY ? (' vs ' + esc40B(spec.lyLabel)) : '') + '</span>' +
        '</div>' +
        '<div class="krito-rep-controls-v1631">' +
          '<button type="button" class="krito-rep-pill-v1631 is-green' + (rs.view === 'CLUSTER' ? ' is-on' : '') + '" data-rep40-act="KPIS|VIEW_CLUSTER">👨‍💼 Cluster Wise</button>' +
          '<button type="button" class="krito-rep-pill-v1631 is-green' + (rs.view === 'PARTY' ? ' is-on' : '') + '" data-rep40-act="KPIS|VIEW_PARTY">🏪 Party Wise</button>' +
          '<input type="text" class="krito-rep-search-v1631" id="kritoRep40Search" data-rep40-search="KPIS" value="' + esc40B(rs.search) + '" placeholder="🔍 Search Cluster / Party...">' +
          '<button type="button" class="krito-hdrmode-btn-v1638' + (hdrIsAll ? ' is-all' : '') + '" style="margin-left:0;" data-rep40-act="KPIS|TOGGLE_HDR_MODE">' + (hdrIsAll ? '<span>🌐 All Header Data</span><span class="krito-hdrmode-tag-v1638">⇄ Default</span>' : '<span>🔒 Link Default</span><span class="krito-hdrmode-tag-v1638">⇄ Show All</span>') + '</button>' +
          '<button type="button" class="krito-expand-fs-btn-v1624' + (rs.fullscreen ? ' is-expanded' : '') + '" style="margin-left:0;" data-rep40-act="KPIS|TOGGLE_FS">' + (rs.fullscreen ? '✖ Exit Full Screen' : '⛶ Full Screen') + '</button>' +
          '<button type="button" class="krito-rep-pill-v1631" data-rep40-act="KPIS|CLOSE" style="background:#fee2e2;border-color:#fca5a5;color:#b91c1c;">✖ Close</button>' +
        '</div>' +
      '</div>' +
      buildPeriodControlsHtml40B('KPIS', rs, spec) +
      '<div class="krito-rep-kpis-v1631">' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">🧾 TOTAL BILLS</span><span class="kval">' + fmtQ40B(tot.bills) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtQ40B(tot.lyBills) + ' | ' + growthHtml40B(tot.bills, tot.lyBills) + '</span>' : '') + '</div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">💰 ABV (NET SALE / BILLS)</span><span class="kval" style="color:#34d399;">' + fmtI40B(totCurK.abv) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtI40B(totLyK.abv) + ' | ' + growthHtml40B(totCurK.abv, totLyK.abv) + '</span>' : '') + '</div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">🏷️ ASP (NET SALE / QTY)</span><span class="kval" style="color:#38bdf8;">' + fmtI40B(totCurK.asp) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtI40B(totLyK.asp) + ' | ' + growthHtml40B(totCurK.asp, totLyK.asp) + '</span>' : '') + '</div>' +
        '<div class="krito-rep-kpi-box-v1631"><span class="klbl">📦 UPT (QTY / BILLS)</span><span class="kval" style="color:#fbbf24;">' + fmtDec40B(totCurK.upt) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtDec40B(totLyK.upt) + ' | ' + growthHtml40B(totCurK.upt, totLyK.upt) + '</span>' : '') + '</div>' +
      '</div>' +
      '<div class="table-scroll" style="max-height:480px;overflow:auto;">' +
        '<table class="krito-rep40-tbl"><thead><tr>' +
          '<th>#</th>' +
          '<th>' + (isCluster ? 'Cluster / Manager' : 'Party / Store Name') + '</th>' +
          (!isCluster ? '<th style="text-align:center;">Unit / Location</th>' : '') +
          '<th class="krito-th-dw-v1637">Date Wise</th>' +
          (!isCluster ? '<th>Cluster</th>' : '') +
          pinnedThs +
          '<th class="num">Total Bills</th>' +
          (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY Bills</th><th class="num krito-rep40-ly-th">Bills Gr%</th>' : '') +
          '<th class="num">Total Qty</th><th class="num">Net Sale</th>' +
          '<th class="num">ABV</th>' +
          (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY ABV</th><th class="num krito-rep40-ly-th">ABV Gr%</th>' : '') +
          '<th class="num">ASP</th>' +
          (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY ASP</th><th class="num krito-rep40-ly-th">ASP Gr%</th>' : '') +
          '<th class="num">UPT</th>' +
          (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY UPT</th><th class="num krito-rep40-ly-th">UPT Gr%</th>' : '') +
        '</tr></thead><tbody>' + rowsHtml + totalRowHtml + '</tbody></table>' +
      '</div>';
  }

  // =========================================================================
  // FULL-SCREEN UNIT / LOCATION POPUP (100% COMPLETE DATA MATCHING MAIN SHEET)
  // =========================================================================
  window.closeRep40UnitModal = function() {
    UNIT_MODAL.open = false;
    UNIT_MODAL.openAttrKey = '';
    unitPopupRoot.innerHTML = '';
  };

  function renderUnitModal40B() {
    if (!UNIT_MODAL.open) { unitPopupRoot.innerHTML = ''; return; }
    var um = UNIT_MODAL;
    var rs = RSTATE[um.kind] || RSTATE.SELL_THRU;
    var spec = resolvePeriodSpec40B(rs);
    var cur = collectSnapshot40B(spec, false);
    var ly = rs.compareLY ? collectSnapshot40B(spec, true) : null;
    var isST = (um.kind === 'SELL_THRU');
    var showBilled = isST && (rs.stMode === 'BILLED' || rs.stMode === 'BOTH');
    var showNet = isST && (rs.stMode === 'NET' || rs.stMode === 'BOTH');
    var pinnedHeaders = getPinnedHeaders40B();
    var pPrefix = String(um.party || '').trim().toUpperCase() + '||';

    var activeFocus = (document.activeElement && document.activeElement.id === 'kritoRep40UnitSearch') ? (document.activeElement.selectionStart || 0) : -1;
    var q = (um.search || '').trim().toLowerCase();

    var unitKeys = Array.from(new Set(
      Object.keys(cur.byUnit).filter(function(k) { return k.indexOf(pPrefix) === 0; })
      .concat(ly ? Object.keys(ly.byUnit).filter(function(k) { return k.indexOf(pPrefix) === 0; }) : [])
    ));

    var list = unitKeys.map(function(uk) {
      var c = cur.byUnit[uk] || { party: um.party, unit: uk.slice(pPrefix.length), mgr: '-', tQ:0, tV:0, bills:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0, attrs: {} };
      var l = (ly && ly.byUnit[uk]) || { tQ:0, tV:0, bills:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0 };
      return { uk: uk, c: c, l: l };
    }).filter(function(x) { return !q || x.c.unit.toLowerCase().indexOf(q) !== -1; });

    list.sort(function(a, b) { return (b.c.tV - a.c.tV) || (b.c.nV - a.c.nV) || a.c.unit.localeCompare(b.c.unit); });

    var tot = { bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0, tQ:0, tV:0, bills:0, lyNQ:0, lyNV:0, lyTQ:0, lyTV:0, lyBills:0 };
    list.forEach(function(x) {
      tot.bQ += x.c.bQ; tot.bV += x.c.bV; tot.rQ += x.c.rQ; tot.rV += x.c.rV;
      tot.nQ += x.c.nQ; tot.nV += x.c.nV; tot.tQ += x.c.tQ; tot.tV += x.c.tV; tot.bills += x.c.bills;
      tot.lyNQ += x.l.nQ; tot.lyNV += x.l.nV; tot.lyTQ += x.l.tQ; tot.lyTV += x.l.tV; tot.lyBills += x.l.bills;
    });

    var pinnedThs = pinnedHeaders.map(function(h) { return '<th style="background:#f3e8ff;color:#6d28d9;text-align:center;">📌 ' + esc40B(h) + '</th>'; }).join('');
    var colCount = 4 + pinnedHeaders.length + (isST ? (8 + (showBilled ? 2 : 0) + (showNet ? 2 : 0) + (rs.compareLY ? 9 : 0)) : (6 + (rs.compareLY ? 8 : 0)));

    var rowsHtml = '';
    list.forEach(function(x, idx) {
      var c = x.c, l = x.l;
      var openDr = null;
      var pTds = pinnedHeaders.map(function(h) {
        var sm = sumAttrMap40B(c.attrs ? getCaseEntry40B(c.attrs, h) : null, h);
        if (sm.count === 0) return '<td style="text-align:center;color:#94a3b8;">-</td>';
        var aKey = idx + '|' + h;
        var isOp = (um.openAttrKey === aKey);
        if (isOp) openDr = { hdr: h, sm: sm };
        return '<td style="text-align:center;"><button type="button" class="krito-sub-attr-btn-v1633' + (isOp ? ' is-open-v1634' : '') + '" data-rep40-uattr="' + esc40B(aKey) + '"><span class="krito-sub-attr-ico-v1633">' + (isOp ? '−' : '+') + '</span><span>' + fmtQ40B(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button></td>';
      }).join('');

      var dwBtn = '<button type="button" class="krito-dw-btn-v1637" data-rep40-date="' + um.kind + '|UNIT|' + esc40B(um.party) + '|' + esc40B(c.unit) + '|"><span class="krito-dw-ico-v1637">+</span> Date Wise</button>';

      if (isST) {
        var cSNQ = c.nQ > 0 ? (c.tQ / c.nQ) * 100 : null, lSNQ = l.nQ > 0 ? (l.tQ / l.nQ) * 100 : null;
        var cSNV = c.nV > 0 ? (c.tV / c.nV) * 100 : null, lSNV = l.nV > 0 ? (l.tV / l.nV) * 100 : null;
        rowsHtml += '<tr>' +
          '<td>' + (idx + 1) + '</td><td><b>' + esc40B(c.unit) + '</b></td><td class="krito-td-dw-v1637">' + dwBtn + '</td><td>' + esc40B(c.mgr) + '</td>' + pTds +
          '<td class="num">' + fmtQ40B(c.bQ) + '</td><td class="num">' + fmtI40B(c.bV) + '</td>' +
          '<td class="num" style="color:#dc2626;font-weight:700;">' + fmtQ40B(c.rQ) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + fmtI40B(c.rV) + '</td>' +
          '<td class="num" style="font-weight:800;">' + fmtQ40B(c.nQ) + '</td><td class="num" style="font-weight:800;color:#6d28d9;">' + fmtI40B(c.nV) + '</td>' +
          '<td class="num" style="font-weight:800;">' + fmtQ40B(c.tQ) + '</td><td class="num" style="font-weight:800;color:#0284c7;">' + fmtI40B(c.tV) + '</td>' +
          (showBilled ? '<td class="num">' + stPctBadge40B(c.tQ, c.bQ) + '</td><td class="num">' + stPctBadge40B(c.tV, c.bV) + '</td>' : '') +
          (showNet ? '<td class="num">' + stPctBadge40B(c.tQ, c.nQ) + '</td><td class="num">' + stPctBadge40B(c.tV, c.nV) + '</td>' : '') +
          (rs.compareLY ? (
            '<td class="num krito-rep40-ly-td">' + fmtQ40B(l.nQ) + '</td><td class="num krito-rep40-ly-td">' + fmtI40B(l.nV) + '</td>' +
            '<td class="num krito-rep40-ly-td">' + fmtQ40B(l.tQ) + '</td><td class="num krito-rep40-ly-td">' + fmtI40B(l.tV) + '</td>' +
            '<td class="num">' + growthHtml40B(c.tV, l.tV) + '</td>' +
            '<td class="num">' + stPctBadge40B(l.tQ, l.nQ) + '</td><td class="num">' + stDiffBadge40B(cSNQ, lSNQ) + '</td>' +
            '<td class="num">' + stPctBadge40B(l.tV, l.nV) + '</td><td class="num">' + stDiffBadge40B(cSNV, lSNV) + '</td>'
          ) : '') +
        '</tr>';
      } else {
        var cm = calcKpiVals40B(c.tV, c.tQ, c.bills), lm = calcKpiVals40B(l.tV, l.tQ, l.bills);
        rowsHtml += '<tr>' +
          '<td>' + (idx + 1) + '</td><td><b>' + esc40B(c.unit) + '</b></td><td class="krito-td-dw-v1637">' + dwBtn + '</td><td>' + esc40B(c.mgr) + '</td>' + pTds +
          '<td class="num" style="font-weight:800;">' + fmtQ40B(c.bills) + '</td>' +
          (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtQ40B(l.bills) + '</td><td class="num">' + growthHtml40B(c.bills, l.bills) + '</td>' : '') +
          '<td class="num">' + fmtQ40B(c.tQ) + '</td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI40B(c.tV) + '</td>' +
          '<td class="num" style="font-weight:900;color:#0f766e;">' + fmtI40B(cm.abv) + '</td>' +
          (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtI40B(lm.abv) + '</td><td class="num">' + growthHtml40B(cm.abv, lm.abv) + '</td>' : '') +
          '<td class="num" style="font-weight:900;color:#4338ca;">' + fmtI40B(cm.asp) + '</td>' +
          (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtI40B(lm.asp) + '</td><td class="num">' + growthHtml40B(cm.asp, lm.asp) + '</td>' : '') +
          '<td class="num" style="font-weight:900;color:#b45309;">' + fmtDec40B(cm.upt) + '</td>' +
          (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtDec40B(lm.upt) + '</td><td class="num">' + growthHtml40B(cm.upt, lm.upt) + '</td>' : '') +
        '</tr>';
      }

      if (openDr) {
        var pills = openDr.sm.entries.map(function(e) {
          var pct = openDr.sm.qty ? ((e.qty / openDr.sm.qty) * 100).toFixed(1) : '0.0';
          return '<div class="krito-iad-pill-v1634"><span>' + esc40B(e.val) + '</span><span class="krito-iad-pill-qty-v1634">' + fmtQ40B(e.qty) + '</span><span class="krito-iad-pill-pct-v1634">(' + pct + '%)</span></div>';
        }).join('');
        rowsHtml += '<tr class="krito-inline-attr-drawer-v1634"><td colspan="' + colCount + '"><div class="krito-iad-card-v1634"><div class="krito-iad-head-v1634"><div class="krito-iad-meta-v1634"><span>📍 Unit: ' + esc40B(c.unit) + '</span><span class="krito-iad-hdr-pill-v1634">📌 ' + esc40B(openDr.hdr) + '</span><span class="krito-iad-tot-pill-v1634">Total Qty: ' + fmtQ40B(openDr.sm.qty) + '</span></div><button type="button" class="krito-iad-hide-btn-v1634" data-rep40-uattr="">− Hide</button></div><div class="krito-iad-grid-v1634">' + pills + '</div></div></td></tr>';
      }
    });

    var pBlank = pinnedHeaders.map(function() { return '<td style="text-align:center;">-</td>'; }).join('');
    var totK = calcKpiVals40B(tot.tV, tot.tQ, tot.bills), totLyK = calcKpiVals40B(tot.lyTV, tot.lyTQ, tot.lyBills);
    var tCSNQ = tot.nQ > 0 ? (tot.tQ / tot.nQ) * 100 : null, tLSNQ = tot.lyNQ > 0 ? (tot.lyTQ / tot.lyNQ) * 100 : null;
    var tCSNV = tot.nV > 0 ? (tot.tV / tot.nV) * 100 : null, tLSNV = tot.lyNV > 0 ? (tot.lyTV / tot.lyNV) * 100 : null;

    var totRowHtml = list.length > 0 ? (isST ? (
      '<tr class="total-row"><td></td><td>TOTAL (' + list.length + ' Units)</td><td>-</td><td>-</td>' + pBlank +
      '<td class="num">' + fmtQ40B(tot.bQ) + '</td><td class="num">' + fmtI40B(tot.bV) + '</td>' +
      '<td class="num" style="color:#dc2626;">' + fmtQ40B(tot.rQ) + '</td><td class="num" style="color:#dc2626;">' + fmtI40B(tot.rV) + '</td>' +
      '<td class="num">' + fmtQ40B(tot.nQ) + '</td><td class="num" style="color:#6d28d9;">' + fmtI40B(tot.nV) + '</td>' +
      '<td class="num">' + fmtQ40B(tot.tQ) + '</td><td class="num" style="color:#0284c7;">' + fmtI40B(tot.tV) + '</td>' +
      (showBilled ? '<td class="num">' + stPctBadge40B(tot.tQ, tot.bQ) + '</td><td class="num">' + stPctBadge40B(tot.tV, tot.bV) + '</td>' : '') +
      (showNet ? '<td class="num">' + stPctBadge40B(tot.tQ, tot.nQ) + '</td><td class="num">' + stPctBadge40B(tot.tV, tot.nV) + '</td>' : '') +
      (rs.compareLY ? (
        '<td class="num">' + fmtQ40B(tot.lyNQ) + '</td><td class="num">' + fmtI40B(tot.lyNV) + '</td>' +
        '<td class="num">' + fmtQ40B(tot.lyTQ) + '</td><td class="num">' + fmtI40B(tot.lyTV) + '</td>' +
        '<td class="num">' + growthHtml40B(tot.tV, tot.lyTV) + '</td>' +
        '<td class="num">' + stPctBadge40B(tot.lyTQ, tot.lyNQ) + '</td><td class="num">' + stDiffBadge40B(tCSNQ, tLSNQ) + '</td>' +
        '<td class="num">' + stPctBadge40B(tot.lyTV, tot.lyNV) + '</td><td class="num">' + stDiffBadge40B(tCSNV, tLSNV) + '</td>'
      ) : '') + '</tr>'
    ) : (
      '<tr class="total-row"><td></td><td>TOTAL (' + list.length + ' Units)</td><td>-</td><td>-</td>' + pBlank +
      '<td class="num">' + fmtQ40B(tot.bills) + '</td>' +
      (rs.compareLY ? '<td class="num">' + fmtQ40B(tot.lyBills) + '</td><td class="num">' + growthHtml40B(tot.bills, tot.lyBills) + '</td>' : '') +
      '<td class="num">' + fmtQ40B(tot.tQ) + '</td><td class="num" style="color:#0284c7;">' + fmtI40B(tot.tV) + '</td>' +
      '<td class="num" style="color:#0f766e;">' + fmtI40B(totK.abv) + '</td>' +
      (rs.compareLY ? '<td class="num">' + fmtI40B(totLyK.abv) + '</td><td class="num">' + growthHtml40B(totK.abv, totLyK.abv) + '</td>' : '') +
      '<td class="num" style="color:#4338ca;">' + fmtI40B(totK.asp) + '</td>' +
      (rs.compareLY ? '<td class="num">' + fmtI40B(totLyK.asp) + '</td><td class="num">' + growthHtml40B(totK.asp, totLyK.asp) + '</td>' : '') +
      '<td class="num" style="color:#b45309;">' + fmtDec40B(totK.upt) + '</td>' +
      (rs.compareLY ? '<td class="num">' + fmtDec40B(totLyK.upt) + '</td><td class="num">' + growthHtml40B(totK.upt, totLyK.upt) + '</td>' : '') + '</tr>'
    )) : '';

    var theadHtml = isST ? (
      '<tr><th>#</th><th>Unit / Location</th><th class="krito-th-dw-v1637">Date Wise</th><th>Manager</th>' + pinnedThs +
      '<th class="num">Sell Out (Billed) Qty</th><th class="num">Sell Out (Billed) Val</th>' +
      '<th class="num" style="color:#dc2626;">RTV Qty</th><th class="num" style="color:#dc2626;">RTV Val</th>' +
      '<th class="num">Sell Out (Net) Qty</th><th class="num">Sell Out (Net) Val</th>' +
      '<th class="num">Tertiary Qty</th><th class="num">Tertiary Val</th>' +
      (showBilled ? '<th class="num">Sell Thru Qty % (Billed)</th><th class="num">Sell Thru Val % (Billed)</th>' : '') +
      (showNet ? '<th class="num">Sell Thru Qty % (Net)</th><th class="num">Sell Thru Val % (Net)</th>' : '') +
      (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY Sell Out Qty</th><th class="num krito-rep40-ly-th">LY Sell Out Val</th><th class="num krito-rep40-ly-th">LY Tertiary Qty</th><th class="num krito-rep40-ly-th">LY Tertiary Val</th><th class="num krito-rep40-ly-th">Tert Val Gr%</th><th class="num krito-rep40-ly-th">LY ST Qty%</th><th class="num krito-rep40-ly-th">ST Qty +/-</th><th class="num krito-rep40-ly-th">LY ST Val%</th><th class="num krito-rep40-ly-th">ST Val +/-</th>' : '') + '</tr>'
    ) : (
      '<tr><th>#</th><th>Unit / Location</th><th class="krito-th-dw-v1637">Date Wise</th><th>Manager</th>' + pinnedThs +
      '<th class="num">Total Bills</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY Bills</th><th class="num krito-rep40-ly-th">Bills Gr%</th>' : '') +
      '<th class="num">Total Qty</th><th class="num">Net Sale</th>' +
      '<th class="num">ABV</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY ABV</th><th class="num krito-rep40-ly-th">ABV Gr%</th>' : '') +
      '<th class="num">ASP</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY ASP</th><th class="num krito-rep40-ly-th">ASP Gr%</th>' : '') +
      '<th class="num">UPT</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY UPT</th><th class="num krito-rep40-ly-th">UPT Gr%</th>' : '') + '</tr>'
    );

    var kpisHtml = isST ? (
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (BILLED)</span><span class="kval">' + fmtQ40B(tot.bQ) + ' Qty</span><span class="ksub">' + fmtI40B(tot.bV) + '</span></div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">RTV (NEGATIVE)</span><span class="kval" style="color:#fb7185;">' + fmtQ40B(tot.rQ) + ' Qty</span><span class="ksub">' + fmtI40B(tot.rV) + '</span></div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (NET)</span><span class="kval" style="color:#c4b5fd;">' + fmtQ40B(tot.nQ) + ' Qty</span><span class="ksub">' + fmtI40B(tot.nV) + '</span></div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TERTIARY SALE</span><span class="kval" style="color:#38bdf8;">' + fmtQ40B(tot.tQ) + ' Qty</span><span class="ksub">' + fmtI40B(tot.tV) + '</span></div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU % (NET)</span><span class="kval" style="color:#34d399;">Qty: ' + (tot.nQ > 0 ? ((tot.tQ / tot.nQ) * 100).toFixed(1) + '%' : '-') + '</span><span class="ksub">Val: ' + (tot.nV > 0 ? ((tot.tV / tot.nV) * 100).toFixed(1) + '%' : '-') + '</span></div>'
    ) : (
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">🧾 TOTAL BILLS</span><span class="kval">' + fmtQ40B(tot.bills) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtQ40B(tot.lyBills) + ' | ' + growthHtml40B(tot.bills, tot.lyBills) + '</span>' : '') + '</div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">💰 ABV</span><span class="kval" style="color:#34d399;">' + fmtI40B(totK.abv) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtI40B(totLyK.abv) + ' | ' + growthHtml40B(totK.abv, totLyK.abv) + '</span>' : '') + '</div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">🏷️ ASP</span><span class="kval" style="color:#38bdf8;">' + fmtI40B(totK.asp) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtI40B(totLyK.asp) + ' | ' + growthHtml40B(totK.asp, totLyK.asp) + '</span>' : '') + '</div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">📦 UPT</span><span class="kval" style="color:#fbbf24;">' + fmtDec40B(totK.upt) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtDec40B(totLyK.upt) + ' | ' + growthHtml40B(totK.upt, totLyK.upt) + '</span>' : '') + '</div>'
    );

    unitPopupRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeRep40UnitModal();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:18px;font-weight:900;color:#ffffff;">🏢 ' + esc40B(um.party) + ' — Unit Wise ' + (isST ? 'Sell Thru' : 'KPI\'s') + ' (' + list.length + ' Units)</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;">Brand: <b style="color:#fff;">' + esc40B(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : '') + '</b> | Period: <b style="color:#6ee7b7;">' + esc40B(spec.label) + (rs.compareLY ? (' vs ' + esc40B(spec.lyLabel)) : '') + '</b></div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<input type="text" id="kritoRep40UnitSearch" value="' + esc40B(um.search) + '" placeholder="🔍 Search Unit..." style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:210px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeRep40UnitModal()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            '<div class="krito-rep-kpis-v1631" style="margin-bottom:0;">' + kpisHtml + '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table class="krito-rep40-tbl"><thead>' + theadHtml + '</thead><tbody>' + (rowsHtml || '<tr><td colspan="' + colCount + '" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No units found.</td></tr>') + totRowHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (activeFocus >= 0) {
      var sEl = document.getElementById('kritoRep40UnitSearch');
      if (sEl) { sEl.focus(); try { sEl.setSelectionRange(activeFocus, activeFocus); } catch (e) {} }
    }
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  }

  // =========================================================================
  // FULL-SCREEN DATE WISE POPUP (100% COMPLETE DATA MATCHING MAIN SHEET)
  // =========================================================================
  window.closeRep40DateModal = function() {
    DATE_MODAL.open = false;
    DATE_MODAL.openIso = '';
    datePopupRoot.innerHTML = '';
  };

  function renderDateModal40B() {
    if (!DATE_MODAL.open) { datePopupRoot.innerHTML = ''; return; }
    var dm = DATE_MODAL;
    var rs = RSTATE[dm.kind] || RSTATE.SELL_THRU;
    var spec = resolvePeriodSpec40B(rs);
    var cur = collectSnapshot40B(spec, false);
    var ly = rs.compareLY ? collectSnapshot40B(spec, true) : null;
    var isST = (dm.kind === 'SELL_THRU');
    var showBilled = isST && (rs.stMode === 'BILLED' || rs.stMode === 'BOTH');
    var showNet = isST && (rs.stMode === 'NET' || rs.stMode === 'BOTH');

    var activeFocus = (document.activeElement && document.activeElement.id === 'kritoRep40DateSearch') ? (document.activeElement.selectionStart || 0) : -1;
    var q = (dm.search || '').trim().toLowerCase();

    var entKey = dm.scope === 'UNIT'
      ? (dm.party + '||' + dm.unit).toUpperCase()
      : (dm.scope === 'CLUSTER' ? dm.cluster.toUpperCase() : dm.party.toUpperCase());
    var bucketName = dm.scope === 'UNIT' ? 'byUnit' : (dm.scope === 'CLUSTER' ? 'byMgr' : 'byParty');
    var entityTitle = dm.scope === 'UNIT' ? (dm.unit + ' (' + dm.party + ')') : (dm.scope === 'CLUSTER' ? ('Cluster: ' + dm.cluster) : dm.party);

    var lyByMd = {};
    if (ly && ly.byDate) {
      Object.keys(ly.byDate).forEach(function(lIso) {
        var dObj = ly.byDate[lIso];
        var rec = dObj[bucketName] && dObj[bucketName][entKey];
        if (!rec) return;
        var md = lIso.slice(4);
        if (!lyByMd[md]) lyByMd[md] = { tQ:0, tV:0, bills:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0 };
        var d = lyByMd[md];
        d.tQ += rec.tQ; d.tV += rec.tV; d.bills += rec.bills;
        d.bQ += rec.bQ; d.bV += rec.bV; d.rQ += rec.rQ; d.rV += rec.rV;
        d.nQ += rec.nQ; d.nV += rec.nV;
      });
    }

    var pPrefix = String(dm.party || '').trim().toUpperCase() + '||';
    var dateRows = [];
    Object.keys(cur.byDate).sort().forEach(function(iso) {
      var dObj = cur.byDate[iso];
      var rec = dObj[bucketName] && dObj[bucketName][entKey];
      if (!rec) return;
      if (q && String(dObj.label || iso).toLowerCase().indexOf(q) === -1) return;

      var unitSubs = [];
      if (dm.scope === 'PARTY' && dObj.byUnit) {
        Object.keys(dObj.byUnit).forEach(function(uk) {
          if (uk.indexOf(pPrefix) === 0) unitSubs.push({ unit: uk.slice(pPrefix.length), rec: dObj.byUnit[uk] });
        });
        unitSubs.sort(function(a, b) { return (b.rec.tV - a.rec.tV) || (b.rec.nV - a.rec.nV); });
      }
      var lRec = lyByMd[iso.slice(4)] || { tQ:0, tV:0, bills:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0 };
      dateRows.push({ iso: iso, label: dObj.label || iso, c: rec, l: lRec, units: unitSubs });
    });

    var hasUnitCol = (dm.scope === 'PARTY' && dateRows.some(function(r) { return r.units.length > 0; }));
    var tot = { bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0, tQ:0, tV:0, bills:0, lyNQ:0, lyNV:0, lyTQ:0, lyTV:0, lyBills:0 };
    dateRows.forEach(function(x) {
      tot.bQ += x.c.bQ; tot.bV += x.c.bV; tot.rQ += x.c.rQ; tot.rV += x.c.rV;
      tot.nQ += x.c.nQ; tot.nV += x.c.nV; tot.tQ += x.c.tQ; tot.tV += x.c.tV; tot.bills += x.c.bills;
      tot.lyNQ += x.l.nQ; tot.lyNV += x.l.nV; tot.lyTQ += x.l.tQ; tot.lyTV += x.l.tV; tot.lyBills += x.l.bills;
    });

    var colCount = 2 + (hasUnitCol ? 1 : 0) + (isST ? (8 + (showBilled ? 2 : 0) + (showNet ? 2 : 0) + (rs.compareLY ? 9 : 0)) : (6 + (rs.compareLY ? 8 : 0)));
    var rowsHtml = '';

    dateRows.forEach(function(x, idx) {
      var c = x.c, l = x.l;
      var isOp = (dm.openIso === x.iso);
      var uTd = hasUnitCol
        ? ('<td style="text-align:center;">' + (x.units.length > 0 ? '<button type="button" class="krito-sub-unit-btn-v1633' + (isOp ? ' is-open' : '') + '" data-rep40-diso="' + esc40B(x.iso) + '">' + (isOp ? '− ' : '+ ') + x.units.length + '</button>' : '-') + '</td>')
        : '';

      if (isST) {
        var cSNQ = c.nQ > 0 ? (c.tQ / c.nQ) * 100 : null, lSNQ = l.nQ > 0 ? (l.tQ / l.nQ) * 100 : null;
        var cSNV = c.nV > 0 ? (c.tV / c.nV) * 100 : null, lSNV = l.nV > 0 ? (l.tV / l.nV) * 100 : null;
        rowsHtml += '<tr>' +
          '<td>' + (idx + 1) + '</td><td><b>' + esc40B(x.label) + '</b></td>' + uTd +
          '<td class="num">' + fmtQ40B(c.bQ) + '</td><td class="num">' + fmtI40B(c.bV) + '</td>' +
          '<td class="num" style="color:#dc2626;font-weight:700;">' + fmtQ40B(c.rQ) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + fmtI40B(c.rV) + '</td>' +
          '<td class="num" style="font-weight:800;">' + fmtQ40B(c.nQ) + '</td><td class="num" style="font-weight:800;color:#6d28d9;">' + fmtI40B(c.nV) + '</td>' +
          '<td class="num" style="font-weight:800;">' + fmtQ40B(c.tQ) + '</td><td class="num" style="font-weight:800;color:#0284c7;">' + fmtI40B(c.tV) + '</td>' +
          (showBilled ? '<td class="num">' + stPctBadge40B(c.tQ, c.bQ) + '</td><td class="num">' + stPctBadge40B(c.tV, c.bV) + '</td>' : '') +
          (showNet ? '<td class="num">' + stPctBadge40B(c.tQ, c.nQ) + '</td><td class="num">' + stPctBadge40B(c.tV, c.nV) + '</td>' : '') +
          (rs.compareLY ? (
            '<td class="num krito-rep40-ly-td">' + fmtQ40B(l.nQ) + '</td><td class="num krito-rep40-ly-td">' + fmtI40B(l.nV) + '</td>' +
            '<td class="num krito-rep40-ly-td">' + fmtQ40B(l.tQ) + '</td><td class="num krito-rep40-ly-td">' + fmtI40B(l.tV) + '</td>' +
            '<td class="num">' + growthHtml40B(c.tV, l.tV) + '</td>' +
            '<td class="num">' + stPctBadge40B(l.tQ, l.nQ) + '</td><td class="num">' + stDiffBadge40B(cSNQ, lSNQ) + '</td>' +
            '<td class="num">' + stPctBadge40B(l.tV, l.nV) + '</td><td class="num">' + stDiffBadge40B(cSNV, lSNV) + '</td>'
          ) : '') +
        '</tr>';
      } else {
        var cm = calcKpiVals40B(c.tV, c.tQ, c.bills), lm = calcKpiVals40B(l.tV, l.tQ, l.bills);
        rowsHtml += '<tr>' +
          '<td>' + (idx + 1) + '</td><td><b>' + esc40B(x.label) + '</b></td>' + uTd +
          '<td class="num" style="font-weight:800;">' + fmtQ40B(c.bills) + '</td>' +
          (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtQ40B(l.bills) + '</td><td class="num">' + growthHtml40B(c.bills, l.bills) + '</td>' : '') +
          '<td class="num">' + fmtQ40B(c.tQ) + '</td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI40B(c.tV) + '</td>' +
          '<td class="num" style="font-weight:900;color:#0f766e;">' + fmtI40B(cm.abv) + '</td>' +
          (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtI40B(lm.abv) + '</td><td class="num">' + growthHtml40B(cm.abv, lm.abv) + '</td>' : '') +
          '<td class="num" style="font-weight:900;color:#4338ca;">' + fmtI40B(cm.asp) + '</td>' +
          (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtI40B(lm.asp) + '</td><td class="num">' + growthHtml40B(cm.asp, lm.asp) + '</td>' : '') +
          '<td class="num" style="font-weight:900;color:#b45309;">' + fmtDec40B(cm.upt) + '</td>' +
          (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtDec40B(lm.upt) + '</td><td class="num">' + growthHtml40B(cm.upt, lm.upt) + '</td>' : '') +
        '</tr>';
      }

      if (isOp && x.units.length > 0) {
        var subTable = isST ? (
          '<table class="krito-dw-unit-tbl-v1638"><thead><tr><th>#</th><th>Unit / Location</th><th class="num">Sell Out (Billed)</th><th class="num">RTV</th><th class="num">Sell Out (Net)</th><th class="num">Tertiary Qty</th><th class="num">Tertiary Val</th><th class="num">ST Qty %</th><th class="num">ST Val %</th></tr></thead><tbody>' +
          x.units.map(function(u, ui) {
            var r = u.rec;
            return '<tr><td>' + (ui + 1) + '</td><td><b>' + esc40B(u.unit) + '</b></td><td class="num">' + fmtQ40B(r.bQ) + ' / ' + fmtI40B(r.bV) + '</td><td class="num" style="color:#dc2626;">' + fmtQ40B(r.rQ) + ' / ' + fmtI40B(r.rV) + '</td><td class="num" style="color:#6d28d9;font-weight:700;">' + fmtQ40B(r.nQ) + ' / ' + fmtI40B(r.nV) + '</td><td class="num"><b>' + fmtQ40B(r.tQ) + '</b></td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI40B(r.tV) + '</td><td class="num">' + stPctBadge40B(r.tQ, r.nQ) + '</td><td class="num">' + stPctBadge40B(r.tV, r.nV) + '</td></tr>';
          }).join('') + '</tbody></table>'
        ) : (
          '<table class="krito-dw-unit-tbl-v1638"><thead><tr><th>#</th><th>Unit / Location</th><th class="num">Bills</th><th class="num">Qty</th><th class="num">Net Sale</th><th class="num">ABV</th><th class="num">ASP</th><th class="num">UPT</th></tr></thead><tbody>' +
          x.units.map(function(u, ui) {
            var r = u.rec, uk = calcKpiVals40B(r.tV, r.tQ, r.bills);
            return '<tr><td>' + (ui + 1) + '</td><td><b>' + esc40B(u.unit) + '</b></td><td class="num"><b>' + fmtQ40B(r.bills) + '</b></td><td class="num">' + fmtQ40B(r.tQ) + '</td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI40B(r.tV) + '</td><td class="num" style="color:#0f766e;font-weight:800;">' + fmtI40B(uk.abv) + '</td><td class="num" style="color:#4338ca;font-weight:800;">' + fmtI40B(uk.asp) + '</td><td class="num" style="color:#b45309;font-weight:800;">' + fmtDec40B(uk.upt) + '</td></tr>';
          }).join('') + '</tbody></table>'
        );
        rowsHtml += '<tr class="krito-dw-unit-subrow-v1638"><td colspan="' + colCount + '"><div class="krito-dw-unit-box-v1638"><div class="krito-dw-unit-head-v1638"><span>📍 Unit-Wise Breakdown on ' + esc40B(x.label) + ' (' + x.units.length + ' Units)</span></div>' + subTable + '</div></td></tr>';
      }
    });

    var totK = calcKpiVals40B(tot.tV, tot.tQ, tot.bills), totLyK = calcKpiVals40B(tot.lyTV, tot.lyTQ, tot.lyBills);
    var tCSNQ = tot.nQ > 0 ? (tot.tQ / tot.nQ) * 100 : null, tLSNQ = tot.lyNQ > 0 ? (tot.lyTQ / tot.lyNQ) * 100 : null;
    var tCSNV = tot.nV > 0 ? (tot.tV / tot.nV) * 100 : null, tLSNV = tot.lyNV > 0 ? (tot.lyTV / tot.lyNV) * 100 : null;

    var totRowHtml = dateRows.length > 0 ? (isST ? (
      '<tr class="total-row"><td></td><td>TOTAL (' + dateRows.length + ' Days)</td>' + (hasUnitCol ? '<td>-</td>' : '') +
      '<td class="num">' + fmtQ40B(tot.bQ) + '</td><td class="num">' + fmtI40B(tot.bV) + '</td>' +
      '<td class="num" style="color:#dc2626;">' + fmtQ40B(tot.rQ) + '</td><td class="num" style="color:#dc2626;">' + fmtI40B(tot.rV) + '</td>' +
      '<td class="num">' + fmtQ40B(tot.nQ) + '</td><td class="num" style="color:#6d28d9;">' + fmtI40B(tot.nV) + '</td>' +
      '<td class="num">' + fmtQ40B(tot.tQ) + '</td><td class="num" style="color:#0284c7;">' + fmtI40B(tot.tV) + '</td>' +
      (showBilled ? '<td class="num">' + stPctBadge40B(tot.tQ, tot.bQ) + '</td><td class="num">' + stPctBadge40B(tot.tV, tot.bV) + '</td>' : '') +
      (showNet ? '<td class="num">' + stPctBadge40B(tot.tQ, tot.nQ) + '</td><td class="num">' + stPctBadge40B(tot.tV, tot.nV) + '</td>' : '') +
      (rs.compareLY ? '<td class="num">' + fmtQ40B(tot.lyNQ) + '</td><td class="num">' + fmtI40B(tot.lyNV) + '</td><td class="num">' + fmtQ40B(tot.lyTQ) + '</td><td class="num">' + fmtI40B(tot.lyTV) + '</td><td class="num">' + growthHtml40B(tot.tV, tot.lyTV) + '</td><td class="num">' + stPctBadge40B(tot.lyTQ, tot.lyNQ) + '</td><td class="num">' + stDiffBadge40B(tCSNQ, tLSNQ) + '</td><td class="num">' + stPctBadge40B(tot.lyTV, tot.lyNV) + '</td><td class="num">' + stDiffBadge40B(tCSNV, tLSNV) + '</td>' : '') + '</tr>'
    ) : (
      '<tr class="total-row"><td></td><td>TOTAL (' + dateRows.length + ' Days)</td>' + (hasUnitCol ? '<td>-</td>' : '') +
      '<td class="num">' + fmtQ40B(tot.bills) + '</td>' +
      (rs.compareLY ? '<td class="num">' + fmtQ40B(tot.lyBills) + '</td><td class="num">' + growthHtml40B(tot.bills, tot.lyBills) + '</td>' : '') +
      '<td class="num">' + fmtQ40B(tot.tQ) + '</td><td class="num" style="color:#0284c7;">' + fmtI40B(tot.tV) + '</td>' +
      '<td class="num" style="color:#0f766e;">' + fmtI40B(totK.abv) + '</td>' +
      (rs.compareLY ? '<td class="num">' + fmtI40B(totLyK.abv) + '</td><td class="num">' + growthHtml40B(totK.abv, totLyK.abv) + '</td>' : '') +
      '<td class="num" style="color:#4338ca;">' + fmtI40B(totK.asp) + '</td>' +
      (rs.compareLY ? '<td class="num">' + fmtI40B(totLyK.asp) + '</td><td class="num">' + growthHtml40B(totK.asp, totLyK.asp) + '</td>' : '') +
      '<td class="num" style="color:#b45309;">' + fmtDec40B(totK.upt) + '</td>' +
      (rs.compareLY ? '<td class="num">' + fmtDec40B(totLyK.upt) + '</td><td class="num">' + growthHtml40B(totK.upt, totLyK.upt) + '</td>' : '') + '</tr>'
    )) : '';

    var theadHtml = isST ? (
      '<tr><th>#</th><th>Date</th>' + (hasUnitCol ? '<th style="text-align:center;">Unit / Location</th>' : '') +
      '<th class="num">Sell Out (Billed) Qty</th><th class="num">Sell Out (Billed) Val</th>' +
      '<th class="num" style="color:#dc2626;">RTV Qty</th><th class="num" style="color:#dc2626;">RTV Val</th>' +
      '<th class="num">Sell Out (Net) Qty</th><th class="num">Sell Out (Net) Val</th>' +
      '<th class="num">Tertiary Qty</th><th class="num">Tertiary Val</th>' +
      (showBilled ? '<th class="num">Sell Thru Qty % (Billed)</th><th class="num">Sell Thru Val % (Billed)</th>' : '') +
      (showNet ? '<th class="num">Sell Thru Qty % (Net)</th><th class="num">Sell Thru Val % (Net)</th>' : '') +
      (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY Sell Out Qty</th><th class="num krito-rep40-ly-th">LY Sell Out Val</th><th class="num krito-rep40-ly-th">LY Tertiary Qty</th><th class="num krito-rep40-ly-th">LY Tertiary Val</th><th class="num krito-rep40-ly-th">Tert Val Gr%</th><th class="num krito-rep40-ly-th">LY ST Qty%</th><th class="num krito-rep40-ly-th">ST Qty +/-</th><th class="num krito-rep40-ly-th">LY ST Val%</th><th class="num krito-rep40-ly-th">ST Val +/-</th>' : '') + '</tr>'
    ) : (
      '<tr><th>#</th><th>Date</th>' + (hasUnitCol ? '<th style="text-align:center;">Unit / Location</th>' : '') +
      '<th class="num">Total Bills</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY Bills</th><th class="num krito-rep40-ly-th">Bills Gr%</th>' : '') +
      '<th class="num">Total Qty</th><th class="num">Net Sale</th>' +
      '<th class="num">ABV</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY ABV</th><th class="num krito-rep40-ly-th">ABV Gr%</th>' : '') +
      '<th class="num">ASP</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY ASP</th><th class="num krito-rep40-ly-th">ASP Gr%</th>' : '') +
      '<th class="num">UPT</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY UPT</th><th class="num krito-rep40-ly-th">UPT Gr%</th>' : '') + '</tr>'
    );

    var kpisHtml = isST ? (
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (BILLED)</span><span class="kval">' + fmtQ40B(tot.bQ) + ' Qty</span><span class="ksub">' + fmtI40B(tot.bV) + '</span></div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">RTV (NEGATIVE)</span><span class="kval" style="color:#fb7185;">' + fmtQ40B(tot.rQ) + ' Qty</span><span class="ksub">' + fmtI40B(tot.rV) + '</span></div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (NET)</span><span class="kval" style="color:#c4b5fd;">' + fmtQ40B(tot.nQ) + ' Qty</span><span class="ksub">' + fmtI40B(tot.nV) + '</span></div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TERTIARY SALE</span><span class="kval" style="color:#38bdf8;">' + fmtQ40B(tot.tQ) + ' Qty</span><span class="ksub">' + fmtI40B(tot.tV) + '</span></div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU % (NET)</span><span class="kval" style="color:#34d399;">Qty: ' + (tot.nQ > 0 ? ((tot.tQ / tot.nQ) * 100).toFixed(1) + '%' : '-') + '</span><span class="ksub">Val: ' + (tot.nV > 0 ? ((tot.tV / tot.nV) * 100).toFixed(1) + '%' : '-') + '</span></div>'
    ) : (
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">🧾 TOTAL BILLS</span><span class="kval">' + fmtQ40B(tot.bills) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtQ40B(tot.lyBills) + ' | ' + growthHtml40B(tot.bills, tot.lyBills) + '</span>' : '') + '</div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">💰 ABV</span><span class="kval" style="color:#34d399;">' + fmtI40B(totK.abv) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtI40B(totLyK.abv) + ' | ' + growthHtml40B(totK.abv, totLyK.abv) + '</span>' : '') + '</div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">🏷️ ASP</span><span class="kval" style="color:#38bdf8;">' + fmtI40B(totK.asp) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtI40B(totLyK.asp) + ' | ' + growthHtml40B(totK.asp, totLyK.asp) + '</span>' : '') + '</div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">📦 UPT</span><span class="kval" style="color:#fbbf24;">' + fmtDec40B(totK.upt) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtDec40B(totLyK.upt) + ' | ' + growthHtml40B(totK.upt, totLyK.upt) + '</span>' : '') + '</div>'
    );

    datePopupRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeRep40DateModal();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:18px;font-weight:900;color:#ffffff;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span>📅 Date Wise ' + (isST ? 'Sell Thru' : 'KPI\'s') + ' — ' + esc40B(entityTitle) + '</span>' +
              '</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;">Brand: <b style="color:#fff;">' + esc40B(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : '') + '</b> | Period: <b style="color:#6ee7b7;">' + esc40B(spec.label) + (rs.compareLY ? (' vs ' + esc40B(spec.lyLabel)) : '') + '</b></div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<input type="text" id="kritoRep40DateSearch" value="' + esc40B(dm.search) + '" placeholder="🔍 Search Date..." style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:210px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeRep40DateModal()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            '<div class="krito-rep-kpis-v1631" style="margin-bottom:0;">' + kpisHtml + '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table class="krito-rep40-tbl"><thead>' + theadHtml + '</thead><tbody>' + (rowsHtml || '<tr><td colspan="' + colCount + '" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No Date-Wise records found.</td></tr>') + totRowHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (activeFocus >= 0) {
      var sEl = document.getElementById('kritoRep40DateSearch');
      if (sEl) { sEl.focus(); try { sEl.setSelectionRange(activeFocus, activeFocus); } catch (e) {} }
    }
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  }

  // =========================================================================
  // MAIN RENDERER OVERRIDE
  // =========================================================================
  function findReportsMountAnchor40B() {
    var btnBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (btnBar) {
      var card = btnBar.parentElement;
      while (card && card.parentElement && !card.querySelector('table')) card = card.parentElement;
      if (card && card.parentElement) return card;
    }
    return null;
  }

  function renderReportsPanelV1640B() {
    if (typeof window.normalizeSellOutDatasetInPlaceV1640 === 'function') window.normalizeSellOutDatasetInPlaceV1640();

    var st = window._kritoMultiTypeStateV1631 || { activeReport: '' };
    var oldCard = document.getElementById('kritoReportsPanelV1631');
    var isTert = (typeof ACTIVE_DATA_TYPE === 'undefined' || ACTIVE_DATA_TYPE === 'TERTIARY');

    if (!isTert || !st.activeReport) {
      if (oldCard) oldCard.remove();
      document.body.style.overflow = '';
      return;
    }

    var anchor = findReportsMountAnchor40B();
    if (!anchor || !anchor.parentElement) return;

    if (!oldCard) {
      oldCard = document.createElement('div');
      oldCard.id = 'kritoReportsPanelV1631';
      oldCard.className = 'krito-rep-card-v1631';
      anchor.insertAdjacentElement('afterend', oldCard);
    }

    var activeFocus = (document.activeElement && document.activeElement.id === 'kritoRep40Search') ? (document.activeElement.selectionStart || 0) : -1;
    var rs = RSTATE[st.activeReport] || RSTATE.SELL_THRU;

    oldCard.classList.toggle('krito-rep-fullscreen-v1637', !!rs.fullscreen);
    document.body.style.overflow = rs.fullscreen ? 'hidden' : '';

    if (st.activeReport === 'SELL_THRU') {
      oldCard.innerHTML = buildSellThruPanelHtml40B();
    } else if (st.activeReport === 'KPIS') {
      oldCard.innerHTML = buildKpisPanelHtml40B();
    }

    if (activeFocus >= 0) {
      var inp = document.getElementById('kritoRep40Search');
      if (inp) { inp.focus(); try { inp.setSelectionRange(activeFocus, activeFocus); } catch (e) {} }
    }
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  }

  window.renderKritoReportsPanelV1631 = renderReportsPanelV1640B;
  window.renderKritoReportsPanelV1631._v1636 = true;
  window.renderKritoReportsPanelV1631._v1637B = true;
  window.renderKritoReportsPanelV1631._v1638 = true;
  window.renderKritoReportsPanelV1631._v1640B = true;

  // =========================================================================
  // INTERACTION HANDLERS
  // =========================================================================
  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var actBtn = t.closest('[data-rep40-act]');
    if (actBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var pts = (actBtn.getAttribute('data-rep40-act') || '').split('|');
      var kind = pts[0], act = pts[1];
      var rs = RSTATE[kind];
      if (!rs) return;

      if (act === 'VIEW_CLUSTER') rs.view = 'CLUSTER';
      else if (act === 'VIEW_PARTY') rs.view = 'PARTY';
      else if (act === 'MODE_BILLED') rs.stMode = 'BILLED';
      else if (act === 'MODE_NET') rs.stMode = 'NET';
      else if (act === 'MODE_BOTH') rs.stMode = 'BOTH';
      else if (act === 'TOGGLE_LY') rs.compareLY = !rs.compareLY;
      else if (act === 'TOGGLE_FS') rs.fullscreen = !rs.fullscreen;
      else if (act === 'CLEAR_DATES') { rs.dateFrom = ''; rs.dateTo = ''; rs.periodMode = rs.months.length > 0 ? 'CUSTOM_MONTHS' : 'ACTIVE'; }
      else if (act === 'PRESET_ACTIVE') { rs.periodMode = 'ACTIVE'; rs.months = []; rs.dateFrom = ''; rs.dateTo = ''; rs.fy = 'ALL'; }
      else if (act === 'PRESET_ALL') {
        var cat = getBrandMonthsAndFys40B();
        var listM = (rs.fy && rs.fy !== 'ALL') ? cat.months.filter(function(m) { return monthToFy40B(m) === rs.fy; }) : cat.months;
        rs.periodMode = 'CUSTOM_MONTHS'; rs.months = listM.slice(); rs.dateFrom = ''; rs.dateTo = '';
      } else if (act === 'TOGGLE_HDR_MODE') {
        var hb = document.getElementById('kritoHeaderDataModeBtnV1638');
        if (hb) hb.click();
        return;
      } else if (act === 'CLOSE') {
        rs.fullscreen = false;
        document.body.style.overflow = '';
        if (window._kritoMultiTypeStateV1631) window._kritoMultiTypeStateV1631.activeReport = '';
        if (typeof window.applyAllMultiTypeTablesV1631 === 'function') window.applyAllMultiTypeTablesV1631();
        else renderReportsPanelV1640B();
        return;
      }
      renderReportsPanelV1640B();
      return;
    }

    var unitBtn = t.closest('[data-rep40-unit]');
    if (unitBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var up = (unitBtn.getAttribute('data-rep40-unit') || '').split('|');
      UNIT_MODAL = { open: true, kind: up[0] || 'SELL_THRU', party: up[1] || '', search: '', openAttrKey: '' };
      renderUnitModal40B();
      return;
    }

    var dateBtn = t.closest('[data-rep40-date]');
    if (dateBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var dp = (dateBtn.getAttribute('data-rep40-date') || '').split('|');
      DATE_MODAL = {
        open: true, kind: dp[0] || 'SELL_THRU', scope: dp[1] || 'PARTY',
        party: dp[2] || '', unit: dp[3] || '', cluster: dp[4] || '', search: '', openIso: ''
      };
      renderDateModal40B();
      return;
    }

    var uAttrBtn = t.closest('[data-rep40-uattr]');
    if (uAttrBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var ak = uAttrBtn.getAttribute('data-rep40-uattr') || '';
      UNIT_MODAL.openAttrKey = (UNIT_MODAL.openAttrKey === ak) ? '' : ak;
      renderUnitModal40B();
      return;
    }

    var dIsoBtn = t.closest('[data-rep40-diso]');
    if (dIsoBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var iso = dIsoBtn.getAttribute('data-rep40-diso') || '';
      DATE_MODAL.openIso = (DATE_MODAL.openIso === iso) ? '' : iso;
      renderDateModal40B();
      return;
    }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;

    var fyKind = el.getAttribute('data-rep40-fy');
    if (fyKind && RSTATE[fyKind]) {
      var rs = RSTATE[fyKind];
      rs.fy = el.value || 'ALL';
      rs.dateFrom = ''; rs.dateTo = '';
      rs.months = [];
      rs.periodMode = (rs.fy === 'ALL') ? 'ACTIVE' : 'FY_ALL';
      renderReportsPanelV1640B();
      return;
    }

    var dfKind = el.getAttribute('data-rep40-dfrom');
    if (dfKind && RSTATE[dfKind]) {
      RSTATE[dfKind].dateFrom = el.value || '';
      if (RSTATE[dfKind].dateFrom || RSTATE[dfKind].dateTo) RSTATE[dfKind].periodMode = 'DATE_RANGE';
      else RSTATE[dfKind].periodMode = 'ACTIVE';
      renderReportsPanelV1640B();
      return;
    }

    var dtKind = el.getAttribute('data-rep40-dto');
    if (dtKind && RSTATE[dtKind]) {
      RSTATE[dtKind].dateTo = el.value || '';
      if (RSTATE[dtKind].dateFrom || RSTATE[dtKind].dateTo) RSTATE[dtKind].periodMode = 'DATE_RANGE';
      else RSTATE[dtKind].periodMode = 'ACTIVE';
      renderReportsPanelV1640B();
      return;
    }

    var mcAttr = el.getAttribute('data-rep40-mchk');
    if (mcAttr) {
      var pts = mcAttr.split('|');
      var k = pts[0], mon = pts[1];
      var rsM = RSTATE[k];
      if (!rsM) return;
      var s = new Set(rsM.periodMode === 'CUSTOM_MONTHS' ? rsM.months : (rsM.periodMode === 'FY_ALL' ? getBrandMonthsAndFys40B().months.filter(function(m) { return rsM.fy === 'ALL' || monthToFy40B(m) === rsM.fy; }) : []));
      if (el.checked) s.add(mon); else s.delete(mon);
      rsM.months = Array.from(s);
      rsM.dateFrom = ''; rsM.dateTo = '';
      rsM.periodMode = rsM.months.length > 0 ? 'CUSTOM_MONTHS' : 'ACTIVE';
      renderReportsPanelV1640B();
    }
  }, true);

  window.addEventListener('input', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoRep40Search') {
      var k = el.getAttribute('data-rep40-search');
      if (k && RSTATE[k]) { RSTATE[k].search = el.value || ''; renderReportsPanelV1640B(); }
    } else if (el.id === 'kritoRep40UnitSearch') {
      UNIT_MODAL.search = el.value || ''; renderUnitModal40B();
    } else if (el.id === 'kritoRep40DateSearch') {
      DATE_MODAL.search = el.value || ''; renderDateModal40B();
    }
  });

  window.addEventListener('keydown', function(ev) {
    if (ev.key !== 'Escape') return;
    if (DATE_MODAL.open) { ev.stopPropagation(); window.closeRep40DateModal(); return; }
    if (UNIT_MODAL.open) { ev.stopPropagation(); window.closeRep40UnitModal(); return; }
    var st = window._kritoMultiTypeStateV1631;
    if (st && st.activeReport && RSTATE[st.activeReport] && RSTATE[st.activeReport].fullscreen) {
      RSTATE[st.activeReport].fullscreen = false;
      renderReportsPanelV1640B();
    }
  }, true);

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    renderReportsPanelV1640B();
  }

})();

/* ===== BLOCK S025_installLinkDefaultAllHeadersAndSellThruDropdownFuzzyV1641A ===== */
(function installLinkDefaultAllHeadersAndSellThruDropdownFuzzyV1641A() {

  if (window._kritoV1641AInstalled) return;
  window._kritoV1641AInstalled = true;

  var css = [
    /* Kill duplicate buttons injected by v16.38 observer inside Sell Thru & KPI's */
    '#kritoReportsPanelV1631 #kritoRepHdrModeBtnV1638, #kritoReportsPanelV1631 #kritoRepFsBtnV1637{display:none !important;}',

    /* All-Types Header Picker Button & Dropdown (Point 1) */
    '.krito-allhdr-wrap-v1641{position:relative;display:inline-flex;align-items:center;margin-left:8px;vertical-align:middle;}',
    '.krito-allhdr-btn-v1641{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:8px;border:1.5px solid #7c3aed;background:#f5f3ff;color:#5b21b6;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
    '.krito-allhdr-btn-v1641:hover{background:#ede9fe;}',
    '.krito-allhdr-btn-v1641.has-extra{background:#7c3aed;color:#ffffff;border-color:#6d28d9;}',
    '.krito-allhdr-menu-v1641{position:absolute;top:calc(100% + 6px);left:0;min-width:265px;max-width:340px;max-height:340px;overflow-y:auto;background:#ffffff;border:1.5px solid #a78bfa;border-radius:11px;box-shadow:0 14px 32px rgba(15,23,42,0.22);padding:9px;z-index:100040;display:none;}',
    '.krito-allhdr-menu-v1641.is-open{display:block;}',
    '.krito-allhdr-item-v1641{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 6px;border-radius:6px;font-size:11.5px;font-weight:700;color:#1e293b;cursor:pointer;user-select:none;}',
    '.krito-allhdr-item-v1641:hover{background:#f5f3ff;}',
    '.krito-allhdr-src-v1641{font-size:9px;font-weight:800;padding:1px 6px;border-radius:99px;background:#eef2ff;color:#4338ca;white-space:nowrap;}',

    /* Per-Type Month Dropdowns in Sell Thru & KPI's (Point 2) */
    '.krito-rep41-dd-wrap{position:relative;display:inline-flex;align-items:center;}',
    '.krito-rep41-dd-btn{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:8px;border:1.5px solid #059669;background:#ecfdf5;color:#065f46;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
    '.krito-rep41-dd-btn:hover{filter:brightness(0.96);}',
    '.krito-rep41-dd-btn.is-sellout{border-color:#9333ea;background:#f3e8ff;color:#6b21a8;}',
    '.krito-rep41-dd-btn.is-active-custom{box-shadow:0 2px 6px rgba(15,23,42,0.14);}',
    '.krito-rep41-dd-menu{position:absolute;top:calc(100% + 5px);left:0;min-width:225px;max-height:280px;overflow-y:auto;background:#ffffff;border:1.5px solid #94a3b8;border-radius:10px;box-shadow:0 12px 28px rgba(15,23,42,0.22);padding:8px;z-index:100042;display:none;}',
    '.krito-rep41-dd-menu.is-open{display:block;}',
    '.krito-fuzzy-tag-v1641{display:inline-block;margin-left:5px;padding:1px 5px;border-radius:4px;background:#fef3c7;color:#92400e;border:1px solid #fcd34d;font-size:9px;font-weight:800;vertical-align:middle;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV1641ACss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var ALL_TYPE_KEYS = ['TERTIARY', 'STOCK', 'SELL_OUT', 'BRAND_ORDER', 'PAYMENT_COLL', 'TARGET_SHEET'];
  var TYPE_NICE = { TERTIARY:'Tertiary', STOCK:'Stock', SELL_OUT:'Sell Out', BRAND_ORDER:'Brand Order', PAYMENT_COLL:'Payment', TARGET_SHEET:'Target' };

  window._kritoHeaderModeV1641 = window._kritoHeaderModeV1641 || 'DEFAULT';
  var ORIG_LINK_HDR_VALS = {};
  var EXTRA_PINNED_HEADERS = [];
  var ALL_HDR_MENU_OPEN = false;

  var REP41 = {
    SELL_THRU: {
      view: 'CLUSTER', stMode: 'BOTH', fy: 'ALL',
      tPeriodMode: 'ACTIVE', tMonths: [],
      soPeriodMode: 'SYNC',  soMonths: [],
      dateFrom: '', dateTo: '', compareLY: true, search: '', fullscreen: false, openDd: ''
    },
    KPIS: {
      view: 'CLUSTER', fy: 'ALL',
      tPeriodMode: 'ACTIVE', tMonths: [],
      dateFrom: '', dateTo: '', compareLY: true, search: '', fullscreen: false, openDd: ''
    }
  };
  window._kritoRep41State = REP41;

  function esc41(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ41(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI41(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtDec41(v) {
    var n = Number(v);
    return isFinite(n) ? n.toFixed(2) : '0.00';
  }

  function growthHtml41(cur, ly) {
    if (typeof calcGrowthBadgeHtml === 'function') return calcGrowthBadgeHtml(cur, ly);
    if (!ly || ly === 0) return cur > 0 ? '<span style="background:#e0f2fe;color:#0284c7;padding:2px 6px;border-radius:5px;font-size:10px;font-weight:800;">★ NEW</span>' : '0.0%';
    var p = (((cur - ly) / Math.abs(ly)) * 100).toFixed(1);
    return '<span style="color:' + (Number(p) >= 0 ? '#16a34a' : '#dc2626') + ';font-weight:800;">' + (Number(p) >= 0 ? '+' : '') + p + '%</span>';
  }

  function stPctBadge41(tert, base) {
    if (!base || base <= 0) return '<span style="color:#94a3b8;font-weight:700;">-</span>';
    var pct = (tert / base) * 100;
    var cls = pct >= 60 ? 'krito-st-hi' : (pct >= 30 ? 'krito-st-mid' : 'krito-st-lo');
    return '<span class="krito-st-pct-v1631 ' + cls + '">' + pct.toFixed(1) + '%</span>';
  }

  function stDiffBadge41(curPct, lyPct) {
    if (curPct === null || lyPct === null) return '<span style="color:#94a3b8;">-</span>';
    var d = curPct - lyPct;
    return '<span style="color:' + (d >= 0 ? '#16a34a' : '#dc2626') + ';font-weight:800;">' + (d >= 0 ? '+' : '') + d.toFixed(1) + '%</span>';
  }

  function getCaseEntry41(mapObj, key) {
    if (!mapObj || !key) return null;
    if (mapObj[key]) return mapObj[key];
    var up = String(key).trim().toUpperCase();
    var ks = Object.keys(mapObj);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return mapObj[ks[i]];
    }
    return null;
  }

  function getRawPeriod41(typeKey, periodKeyOpt) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      var pk = periodKeyOpt || (typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '');
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[br] && ds[br][pk]) return ds[br][pk];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br] && LIVE_PAYLOAD.brands[br][pk]) {
        return LIVE_PAYLOAD.brands[br][pk];
      }
      return null;
    } catch (e) { return null; }
  }

  function getEffectiveTypeData41(typeKey) {
    if ((typeKey === 'STOCK' || typeKey === 'SELL_OUT' || typeKey === 'TARGET_SHEET') && typeof window.getAggregatedDataForTypeV1640 === 'function') {
      return window.getAggregatedDataForTypeV1640(typeKey);
    }
    return getRawPeriod41(typeKey);
  }

  // =========================================================================
  // POINT 1A: TRUE LINK DEFAULT <-> SHOW ALL HEADER FILTER ENGINE
  // =========================================================================
  function captureOriginalLinkAllowedVals41() {
    try {
      if (typeof ACTIVE_LINK === 'undefined' || !ACTIVE_LINK || !ACTIVE_LINK.id) return;
      var lid = ACTIVE_LINK.id;
      if (!(lid in ORIG_LINK_HDR_VALS)) {
        ORIG_LINK_HDR_VALS[lid] = (ACTIVE_LINK.allowedHeaderValues && typeof ACTIVE_LINK.allowedHeaderValues === 'object')
          ? JSON.parse(JSON.stringify(ACTIVE_LINK.allowedHeaderValues))
          : {};
      }
    } catch (e) {}
  }

  function readTickedChipNamesFromDom41(headerName) {
    var set = null;
    try {
      var bar = document.querySelector('.attr-bar');
      if (!bar) return null;
      var hUp = String(headerName || '').trim().toUpperCase();
      var cards = bar.querySelectorAll('div');
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        var chks = c.querySelectorAll('input[type="checkbox"]');
        if (chks.length === 0) continue;
        var headTxt = (c.firstElementChild ? c.firstElementChild.textContent : '').toUpperCase();
        if (headTxt.indexOf(hUp) !== -1 && headTxt.indexOf('TICKED') !== -1) {
          set = new Set();
          for (var j = 0; j < chks.length; j++) {
            if (!chks[j].checked) continue;
            var lbl = chks[j].closest('label') || chks[j].parentElement;
            if (!lbl) continue;
            var rawT = '';
            var kids = lbl.childNodes;
            for (var k = 0; k < kids.length; k++) {
              var nd = kids[k];
              if (nd.nodeType === 3) rawT += ' ' + nd.textContent;
              else if (nd.nodeType === 1 && nd.tagName === 'SPAN' && !nd.querySelector('button') && !/^\+?\s*[\d,]+$/.test((nd.textContent || '').trim())) {
                rawT += ' ' + nd.textContent;
              }
            }
            var valName = rawT.replace(/⚠️|📌/g, '').replace(/\s+/g, ' ').trim();
            if (valName) set.add(valName.toUpperCase());
          }
          break;
        }
      }
    } catch (e) {}
    return set;
  }

  function getStrictAllowedHeaderSet41(headerName) {
    captureOriginalLinkAllowedVals41();
    if (window._kritoHeaderModeV1641 === 'ALL') return null;

    var linkAllowedArr = null;
    try {
      var lid = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.id) ? ACTIVE_LINK.id : '';
      var origMap = lid ? ORIG_LINK_HDR_VALS[lid] : null;
      if (origMap) linkAllowedArr = getCaseEntry41(origMap, headerName);
    } catch (e) {}

    var domTickedUp = readTickedChipNamesFromDom41(headerName);

    if (Array.isArray(linkAllowedArr) && linkAllowedArr.length > 0) {
      var linkSetUp = new Set(linkAllowedArr.map(function(v) { return String(v || '').trim().toUpperCase(); }));
      if (domTickedUp && domTickedUp.size > 0 && domTickedUp.size < linkSetUp.size) {
        return domTickedUp;
      }
      return linkSetUp;
    }

    if (domTickedUp && domTickedUp.size > 0) return domTickedUp;
    return null;
  }
  window.getStrictAllowedHeaderSetV1641 = getStrictAllowedHeaderSet41;

  function sumAttrMapStrict41(valMap, headerName) {
    if (!valMap || typeof valMap !== 'object') return { qty: 0, count: 0, entries: [] };
    var allowSetUp = getStrictAllowedHeaderSet41(headerName);
    var sum = 0, entries = [];
    var ks = Object.keys(valMap);
    for (var i = 0; i < ks.length; i++) {
      var v = ks[i];
      if (allowSetUp && !allowSetUp.has(String(v || '').trim().toUpperCase())) continue;
      var q = Number(valMap[v]) || 0;
      if (q === 0) continue;
      sum += q;
      entries.push({ val: v, qty: q });
    }
    entries.sort(function(a, b) { return b.qty - a.qty; });
    return { qty: sum, count: entries.length, entries: entries };
  }
  window.sumAttrMapStrictV1641 = sumAttrMapStrict41;

  function toggleGlobalHeaderMode41() {
    captureOriginalLinkAllowedVals41();
    window._kritoHeaderModeV1641 = (window._kritoHeaderModeV1641 === 'ALL') ? 'DEFAULT' : 'ALL';

    try {
      var lid = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.id) ? ACTIVE_LINK.id : '';
      var origMap = lid ? (ORIG_LINK_HDR_VALS[lid] || {}) : {};
      var mData = getRawPeriod41(typeof ACTIVE_DATA_TYPE !== 'undefined' ? ACTIVE_DATA_TYPE : 'TERTIARY');

      if (window._kritoHeaderModeV1641 === 'ALL') {
        if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) ACTIVE_LINK.allowedHeaderValues = {};
        if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS && mData && mData.attributes) {
          Object.keys(mData.attributes).forEach(function(h) {
            var vals = Array.isArray(mData.attributes[h].values) ? mData.attributes[h].values : Object.keys(mData.attributes[h].totals || {});
            SELECTED_ATTR_SUBVALS[h] = new Set(vals);
          });
        }
      } else {
        if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) {
          ACTIVE_LINK.allowedHeaderValues = JSON.parse(JSON.stringify(origMap));
        }
        if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS && mData && mData.attributes) {
          Object.keys(mData.attributes).forEach(function(h) {
            var defArr = getCaseEntry41(origMap, h);
            if (Array.isArray(defArr) && defArr.length > 0) {
              SELECTED_ATTR_SUBVALS[h] = new Set(defArr);
            } else {
              var vals = Array.isArray(mData.attributes[h].values) ? mData.attributes[h].values : Object.keys(mData.attributes[h].totals || {});
              SELECTED_ATTR_SUBVALS[h] = new Set(vals);
            }
          });
        }
      }
    } catch (e) {}

    if (typeof window.renderApp === 'function') window.renderApp();
    else runAllV1641A();
  }

  function enforceHeaderModeOnAllMainTables41() {
    function syncTable(table, isStoreTable) {
      if (!table) return;
      var theadRow = table.querySelector('thead tr');
      var tbody = table.querySelector('tbody');
      if (!theadRow || !tbody) return;

      var ths = Array.from(theadRow.children);
      var partyIdx = -1;
      var hdrCols = [];
      for (var c = 0; c < ths.length; c++) {
        var raw = (ths[c].getAttribute('data-orig-title-v1626') || ths[c].getAttribute('data-orig-title-v1624') || ths[c].textContent || '').replace(/❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').trim();
        if (raw.toUpperCase().indexOf('PARTY / STORE') !== -1) partyIdx = c;
        if ((ths[c].textContent || '').indexOf('📌') !== -1 || raw.replace(/📌/g, '').trim().indexOf('Master_') === 0) {
          hdrCols.push({ idx: c, hName: raw.replace(/📌/g, '').trim() });
        }
      }
      if (hdrCols.length === 0) return;

      var rows = Array.from(tbody.children);
      var lastEntity = '';
      for (var i = 0; i < rows.length; i++) {
        var tr = rows[i];
        if (!tr || tr.tagName !== 'TR') continue;
        var isSub = tr.classList.contains('krito-type-subrow-v1631');
        var isTot = tr.classList.contains('total-row') || tr.classList.contains('is-total-sub');
        if (!isSub && !isTot) {
          if (isStoreTable && partyIdx >= 0 && tr.children[partyIdx]) {
            var b = tr.children[partyIdx].querySelector('b');
            lastEntity = (b ? b.textContent : tr.children[partyIdx].textContent || '').trim();
          } else if (!isStoreTable && tr.children[0]) {
            lastEntity = String(tr.children[0].textContent || '').trim();
          }
          continue;
        }
        if (!isSub) continue;

        var pill = tr.querySelector('.krito-type-pill-v1631');
        if (!pill) continue;
        var tpCls = String(pill.className || '').split(/\s+/).find(function(x) { return x.indexOf('krito-tp-') === 0; });
        var typeKey = tpCls ? tpCls.slice('krito-tp-'.length) : '';
        if (!typeKey || typeKey === 'TERTIARY') continue;

        var pData = getEffectiveTypeData41(typeKey);
        for (var h = 0; h < hdrCols.length; h++) {
          var hc = hdrCols[h];
          var td = tr.children[hc.idx];
          if (!td) continue;
          var attrObj = (pData && pData.attributes) ? getCaseEntry41(pData.attributes, hc.hName) : null;
          if (!attrObj) {
            td.innerHTML = '<span style="color:#94a3b8;">-</span>';
          } else if (isTot) {
            var ts = sumAttrMapStrict41(attrObj.totals, hc.hName);
            td.innerHTML = ts.count > 0 ? ('<b>' + fmtQ41(ts.qty) + ' Qty</b>') : '<span style="color:#94a3b8;">-</span>';
          } else {
            var sMap = isStoreTable ? getCaseEntry41(attrObj.byStore, lastEntity) : getCaseEntry41(attrObj.byManager, lastEntity);
            var sm = sumAttrMapStrict41(sMap, hc.hName);
            td.innerHTML = sm.count > 0
              ? ('<button type="button" class="krito-sub-attr-btn-v1633" data-open-sub-attr-v1633="1" data-type="' + typeKey + '" data-scope="' + (isStoreTable ? 'STORE' : 'MANAGER') + '" data-entity="' + esc41(lastEntity) + '" data-hdr="' + esc41(hc.hName) + '"><span class="krito-sub-attr-ico-v1633">+</span><span>' + fmtQ41(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button>')
              : '<span style="color:#94a3b8;">-</span>';
          }
        }
      }
    }

    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (bar) {
      var mCard = bar.parentElement;
      while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
      if (mCard) syncTable(mCard.querySelector('table'), false);
    }
    var sTb = document.getElementById('liveStoreTbody');
    if (sTb) syncTable(sTb.closest('table'), true);

    var topModeBtn = document.getElementById('kritoHeaderDataModeBtnV1638');
    if (topModeBtn) {
      var isAll = (window._kritoHeaderModeV1641 === 'ALL');
      topModeBtn.classList.toggle('is-all', isAll);
      topModeBtn.innerHTML = isAll
        ? '<span>🌐 All Header Data</span><span class="krito-hdrmode-tag-v1638">⇄ Link Default</span>'
        : '<span>🔒 Link Default Data</span><span class="krito-hdrmode-tag-v1638">⇄ Show All</span>';
    }
  }

  // =========================================================================
  // POINT 1B: "🧩 All Headers (Any Type)" PICKER
  // =========================================================================
  function discoverAllHeadersAcrossAllTypes41() {
    var map = {};
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var lnk = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) ? ACTIVE_LINK : null;
    var allowSet = (window._kritoHeaderModeV1641 !== 'ALL' && lnk && Array.isArray(lnk.allowedHeaders) && lnk.allowedHeaders.length > 0)
      ? new Set(lnk.allowedHeaders) : null;

    ALL_TYPE_KEYS.forEach(function(tk) {
      var pObj = getEffectiveTypeData41(tk);
      if (!pObj || !pObj.attributes) {
        var ds = LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br];
        if (ds) {
          var ks = Object.keys(ds);
          for (var i = 0; i < ks.length; i++) {
            if (ds[ks[i]] && ds[ks[i]].attributes && Object.keys(ds[ks[i]].attributes).length > 0) { pObj = ds[ks[i]]; break; }
          }
        }
      }
      if (!pObj || !pObj.attributes) return;
      Object.keys(pObj.attributes).forEach(function(h) {
        if (allowSet && !allowSet.has(h)) return;
        if (!map[h]) map[h] = new Set();
        map[h].add(TYPE_NICE[tk] || tk);
      });
    });

    return Object.keys(map).sort().map(function(h) { return { name: h, types: Array.from(map[h]) }; });
  }

  function getAllActivePinnedHeaders41() {
    var out = [], seen = new Set();
    var tb = document.getElementById('liveStoreTbody');
    var tbl = tb ? tb.closest('table') : null;
    var tr = tbl ? tbl.querySelector('thead tr') : null;
    if (tr) {
      for (var i = 0; i < tr.children.length; i++) {
        var th = tr.children[i];
        var txt = th.textContent || '';
        var raw = (th.getAttribute('data-orig-title-v1624') || txt).replace(/📌|❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
        if (txt.indexOf('📌') !== -1 || raw.indexOf('Master_') === 0) {
          if (!seen.has(raw)) { seen.add(raw); out.push(raw); }
        }
      }
    }
    EXTRA_PINNED_HEADERS.forEach(function(h) { if (!seen.has(h)) { seen.add(h); out.push(h); } });
    return out;
  }

  function mountAllTypesHeaderPicker41() {
    var attrBar = document.querySelector('.attr-bar');
    if (!attrBar) return;
    var anchor = document.getElementById('kritoHeaderDataModeBtnV1638') || document.getElementById('kritoHeaderLayoutToggleBtnV1624') || attrBar.querySelector('select');
    if (!anchor) return;

    var allHdrs = discoverAllHeadersAcrossAllTypes41();
    if (allHdrs.length === 0) return;

    var wrap = document.getElementById('kritoAllTypesHdrWrapV1641');
    if (!wrap) {
      wrap = document.createElement('span');
      wrap.id = 'kritoAllTypesHdrWrapV1641';
      wrap.className = 'krito-allhdr-wrap-v1641';
    }

    var extraSet = new Set(EXTRA_PINNED_HEADERS);
    var nativePinned = new Set(getAllActivePinnedHeaders41().filter(function(h) { return !extraSet.has(h); }));

    var itemsHtml = allHdrs.map(function(item) {
      var isNative = nativePinned.has(item.name);
      var isChk = isNative || extraSet.has(item.name);
      return '<label class="krito-allhdr-item-v1641">' +
        '<span style="display:inline-flex;align-items:center;gap:6px;min-width:0;">' +
          '<input type="checkbox" data-allhdr-chk-v1641="' + esc41(item.name) + '"' + (isChk ? ' checked' : '') + (isNative ? ' disabled' : '') + ' style="margin:0;width:14px;height:14px;">' +
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="' + esc41(item.name) + '">📌 ' + esc41(item.name) + '</span>' +
        '</span>' +
        '<span class="krito-allhdr-src-v1641">' + esc41(item.types.slice(0, 2).join(', ') + (item.types.length > 2 ? '+' + (item.types.length - 2) : '')) + '</span>' +
      '</label>';
    }).join('');

    wrap.innerHTML =
      '<button type="button" class="krito-allhdr-btn-v1641' + (EXTRA_PINNED_HEADERS.length > 0 ? ' has-extra' : '') + '" data-allhdr-toggle-v1641="1" title="Add/View Headers from ANY Data Type (Tertiary / Stock / Sell Out / Order / Target)">' +
        '🧩 All Headers' + (EXTRA_PINNED_HEADERS.length > 0 ? (' (+' + EXTRA_PINNED_HEADERS.length + ')') : '') + ' ▼' +
      '</button>' +
      '<div class="krito-allhdr-menu-v1641' + (ALL_HDR_MENU_OPEN ? ' is-open' : '') + '">' +
        '<div class="krito-stkmon-head-v1638"><span>Headers (All Data Types)</span>' +
          (EXTRA_PINNED_HEADERS.length > 0 ? '<button type="button" data-allhdr-clear-v1641="1">Clear Extra</button>' : '') +
        '</div>' +
        itemsHtml +
      '</div>';

    if (wrap.previousElementSibling !== anchor) anchor.insertAdjacentElement('afterend', wrap);
  }

  function injectExtraPinnedHeaderColsIntoMainTables41() {
    if (EXTRA_PINNED_HEADERS.length === 0) return;

    function injectIntoTable(table, isStoreTable) {
      if (!table) return;
      var theadRow = table.querySelector('thead tr');
      var tbody = table.querySelector('tbody');
      if (!theadRow || !tbody) return;

      var oldThs = theadRow.querySelectorAll('th.krito-extrahdr-th-v1641');
      for (var o = 0; o < oldThs.length; o++) oldThs[o].remove();
      var oldTds = tbody.querySelectorAll('td.krito-extrahdr-td-v1641');
      for (var o2 = 0; o2 < oldTds.length; o2++) oldTds[o2].remove();

      var ths = Array.from(theadRow.children);
      var existingHdrs = new Set();
      var qtyIdx = -1, partyIdx = -1;
      for (var c = 0; c < ths.length; c++) {
        var raw = (ths[c].getAttribute('data-orig-title-v1626') || ths[c].getAttribute('data-orig-title-v1624') || ths[c].textContent || '').replace(/❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').trim();
        var clean = raw.replace(/📌/g, '').trim();
        if ((ths[c].textContent || '').indexOf('📌') !== -1 || clean.indexOf('Master_') === 0) existingHdrs.add(clean.toUpperCase());
        if (clean.toUpperCase() === 'QTY') qtyIdx = c;
        if (clean.toUpperCase().indexOf('PARTY / STORE') !== -1) partyIdx = c;
      }
      if (qtyIdx < 0) return;

      var toAdd = EXTRA_PINNED_HEADERS.filter(function(h) { return !existingHdrs.has(h.toUpperCase()); });
      if (toAdd.length === 0) return;

      var qtyTh = ths[qtyIdx];
      toAdd.forEach(function(hName) {
        var th = document.createElement('th');
        th.className = 'krito-extrahdr-th-v1641';
        th.setAttribute('data-orig-title-v1624', '📌 ' + hName);
        th.style.background = '#f3e8ff';
        th.style.color = '#6d28d9';
        th.style.textAlign = 'center';
        th.textContent = '📌 ' + hName;
        qtyTh.insertAdjacentElement('beforebegin', th);
      });

      var primaryType = (typeof ACTIVE_DATA_TYPE !== 'undefined') ? ACTIVE_DATA_TYPE : 'TERTIARY';
      var rows = Array.from(tbody.children);
      var lastEntity = '';

      for (var r = 0; r < rows.length; r++) {
        var tr = rows[r];
        if (!tr || tr.tagName !== 'TR') continue;
        if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-gfilt-unit-row-v1637')) continue;
        if (tr.children.length <= qtyIdx) continue;

        var isSub = tr.classList.contains('krito-type-subrow-v1631');
        var isTot = tr.classList.contains('total-row') || tr.classList.contains('is-total-sub');
        if (!isSub && !isTot) {
          if (isStoreTable && partyIdx >= 0 && tr.children[partyIdx]) {
            var b = tr.children[partyIdx].querySelector('b');
            lastEntity = (b ? b.textContent : tr.children[partyIdx].textContent || '').trim();
          } else if (!isStoreTable && tr.children[0]) {
            lastEntity = String(tr.children[0].textContent || '').trim();
          }
        }

        var rowType = primaryType;
        if (isSub) {
          var pill = tr.querySelector('.krito-type-pill-v1631');
          var tpCls = pill ? String(pill.className || '').split(/\s+/).find(function(x) { return x.indexOf('krito-tp-') === 0; }) : '';
          if (tpCls) rowType = tpCls.slice('krito-tp-'.length);
        }

        var pData = getEffectiveTypeData41(rowType);
        var anchorTd = tr.children[qtyIdx];

        toAdd.forEach(function(hName) {
          var td = document.createElement('td');
          td.className = 'krito-extrahdr-td-v1641';
          td.style.textAlign = 'center';
          var attrObj = (pData && pData.attributes) ? getCaseEntry41(pData.attributes, hName) : null;
          if (!attrObj) {
            td.innerHTML = '<span style="color:#94a3b8;">-</span>';
          } else if (isTot) {
            var ts = sumAttrMapStrict41(attrObj.totals, hName);
            td.innerHTML = ts.count > 0 ? ('<b>' + fmtQ41(ts.qty) + ' Qty</b>') : '<span style="color:#94a3b8;">-</span>';
          } else {
            var sMap = isStoreTable ? getCaseEntry41(attrObj.byStore, lastEntity) : getCaseEntry41(attrObj.byManager, lastEntity);
            var sm = sumAttrMapStrict41(sMap, hName);
            td.innerHTML = sm.count > 0
              ? ('<button type="button" class="krito-sub-attr-btn-v1633" data-open-sub-attr-v1633="1" data-type="' + rowType + '" data-scope="' + (isStoreTable ? 'STORE' : 'MANAGER') + '" data-entity="' + esc41(lastEntity) + '" data-hdr="' + esc41(hName) + '"><span class="krito-sub-attr-ico-v1633">+</span><span>' + fmtQ41(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button>')
              : '<span style="color:#94a3b8;">-</span>';
          }
          anchorTd.insertAdjacentElement('beforebegin', td);
        });
      }
    }

    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (bar) {
      var mCard = bar.parentElement;
      while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
      if (mCard) injectIntoTable(mCard.querySelector('table'), false);
    }
    var sTb = document.getElementById('liveStoreTbody');
    if (sTb) injectIntoTable(sTb.closest('table'), true);
  }

  // =========================================================================
  // POINT 2C: SMART FUZZY MATCHER (STRICTLY ONLY WHEN SELL OUT == 0 + 5-10+ CHARS)
  // =========================================================================
  var GENERIC_STOP_WORDS = new Set([
    'ARROW', 'FLYING', 'MACHINE', 'FM', 'BENSHERMAN', 'USPA', 'PVT', 'LTD', 'PRIVATE', 'LIMITED',
    'LLP', 'ENTERPRISES', 'ENTERPRISE', 'TRADING', 'TRADERS', 'COMPANY', 'CO', 'MS', 'INDIA',
    'FASHION', 'FASHIONS', 'GARMENT', 'GARMENTS', 'COLLECTION', 'COLLECTIONS', 'STORE', 'STORES',
    'SHOP', 'SHOPS', 'APPAREL', 'APPARELS', 'TEXTILE', 'TEXTILES', 'RETAIL', 'RETAILS', 'WAREHOUSE',
    'UNIT', 'HOUSE', 'CENTRE', 'CENTER', 'MALL', 'PLAZA', 'NX', 'FORMAT', 'THE', 'AND', 'OF', 'A'
  ]);
  var KNOWN_CITIES = new Set([
    'JAMMU', 'MOHALI', 'CHANDIGARH', 'CHD', 'LUDHIANA', 'AMRITSAR', 'JALANDHAR', 'PATIALA', 'BATHINDA',
    'PATHANKOT', 'UDHAMPUR', 'BATALA', 'KHANNA', 'NAWANSHAR', 'NAWANSHAHR', 'MALOUT', 'MANSA', 'SRINAGAR',
    'GANGYAL', 'JANIPUR', 'PANCHKULA', 'ZIRAKPUR', 'KHARAR', 'MOGA', 'FIROZPUR', 'HOSHIARPUR', 'PHAGWARA',
    'SANGRUR', 'BARNALA', 'KAPURTHALA', 'SHIMLA', 'SOLAN', 'MANDI', 'KANGRA', 'HAMIRPUR', 'UNA', 'BADDI'
  ]);

  function extractCoreInfoForFuzzy41(rawName) {
    var up = String(rawName || '').toUpperCase();
    var noBrand = up.replace(/\(\s*(ARROW|FM|FLYING\s*MACHINE|BENSHERMAN)\s*\)/g, ' ');
    var tokens = noBrand.replace(/[^A-Z0-9]+/g, ' ').trim().split(/\s+/).filter(Boolean);
    var cities = new Set(), bizTokens = [];
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (KNOWN_CITIES.has(tk)) { cities.add(tk); continue; }
      if (GENERIC_STOP_WORDS.has(tk) || /^\d+$/.test(tk)) continue;
      bizTokens.push(tk);
    }
    return { bizCompact: bizTokens.join(''), bizTokens: bizTokens, cities: cities };
  }

  function commonPrefixLen41(a, b) {
    var n = Math.min(a.length, b.length), i = 0;
    while (i < n && a.charCodeAt(i) === b.charCodeAt(i)) i++;
    return i;
  }

  function computeSafeFuzzyScore41(tertInfo, tertUnitCitiesSet, soInfo) {
    var tCore = tertInfo.bizCompact, sCore = soInfo.bizCompact;
    if (!tCore || !sCore || tCore.length < 5 || sCore.length < 5) return 0;

    var pref = commonPrefixLen41(tCore, sCore);
    var minLen = Math.min(tCore.length, sCore.length);
    var reqPref = Math.min(10, Math.max(5, Math.min(minLen, Math.ceil(tCore.length * 0.75))));
    if (pref < reqPref) return 0;

    if (tertInfo.cities.size > 0 && soInfo.cities.size > 0) {
      var cityOk = false;
      soInfo.cities.forEach(function(sc) {
        if (tertInfo.cities.has(sc) || (tertUnitCitiesSet && tertUnitCitiesSet.has(sc))) cityOk = true;
      });
      if (!cityOk) return 0;
    }

    return pref * 100 + (pref === tCore.length ? 50 : 0);
  }

  // =========================================================================
  // POINT 2: REBUILT SELL THRU & KPI'S WITH PER-TYPE MONTH DROPDOWNS + FUZZY
  // =========================================================================
  function getBrandTypeMonths41(typeKey) {
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var ds = LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey] && LIVE_PAYLOAD.datasets[typeKey][br];
    if (!ds) return [];
    return Object.keys(ds).filter(function(pk) { return /^[A-Z]{3}-\d{4}$/.test(pk); }).sort(function(a, b) {
      var ma = a.match(/^([A-Z]{3})-(\d{4})$/), mb = b.match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
  }

  function monthToFy41(mKey) {
    var m = String(mKey || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m) return '';
    var yr = parseInt(m[2], 10);
    var sy = (m[1] === 'JAN' || m[1] === 'FEB' || m[1] === 'MAR') ? (yr - 1) : yr;
    return sy + '-' + String((sy + 1) % 100).padStart(2, '0');
  }

  function getLyKey41(pk) {
    if (typeof getLastYearPeriodKey === 'function') return getLastYearPeriodKey(pk);
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return m ? (m[1] + '-' + (parseInt(m[2], 10) - 1)) : '';
  }

  function shiftIsoYear41(iso, dy) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? ((parseInt(m[1], 10) + dy) + '-' + m[2] + '-' + m[3]) : '';
  }

  function getAllFys41() {
    var set = new Set();
    getBrandTypeMonths41('TERTIARY').concat(getBrandTypeMonths41('SELL_OUT')).forEach(function(m) {
      var fy = monthToFy41(m);
      if (fy) set.add(fy);
    });
    return Array.from(set).sort().reverse();
  }

  function resolveRep41Spec(kind) {
    var rs = REP41[kind];
    var activeM = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
    var tAvail = getBrandTypeMonths41('TERTIARY');
    var soAvail = getBrandTypeMonths41('SELL_OUT');
    var filterFy = function(arr) { return (rs.fy && rs.fy !== 'ALL') ? arr.filter(function(m) { return monthToFy41(m) === rs.fy; }) : arr; };
    var tFyMonths = filterFy(tAvail), soFyMonths = filterFy(soAvail);

    if (rs.dateFrom || rs.dateTo) {
      var fIso = rs.dateFrom || rs.dateTo, tIso = rs.dateTo || rs.dateFrom;
      if (fIso > tIso) { var tmp = fIso; fIso = tIso; tIso = tmp; }
      var lyF = shiftIsoYear41(fIso, -1), lyT = shiftIsoYear41(tIso, -1);
      var overlap = function(arr, a, b) {
        return arr.filter(function(m) {
          var mm = m.match(/^([A-Z]{3})-(\d{4})$/);
          if (!mm) return false;
          var ym = mm[2] + '-' + String(MON_NUM[mm[1]]).padStart(2, '0');
          return ym >= a.slice(0, 7) && ym <= b.slice(0, 7);
        });
      };
      return {
        isDateRange: true, dateFrom: fIso, dateTo: tIso, lyFrom: lyF, lyTo: lyT,
        tPeriods: overlap(tAvail, fIso, tIso), soPeriods: overlap(soAvail, fIso, tIso),
        lyTPeriods: overlap(tAvail, lyF, lyT), lySoPeriods: overlap(soAvail, lyF, lyT),
        label: '📆 ' + fIso + ' to ' + tIso, lyLabel: lyF + ' to ' + lyT
      };
    }

    var tPeriods = [];
    if (rs.tPeriodMode === 'CUSTOM' && rs.tMonths.length > 0) {
      tPeriods = rs.tMonths.filter(function(m) { return tAvail.indexOf(m) !== -1; });
    } else if (rs.tPeriodMode === 'FY_ALL') {
      tPeriods = tFyMonths.slice();
    }
    if (tPeriods.length === 0) {
      tPeriods = (rs.fy && rs.fy !== 'ALL' && tFyMonths.length > 0) ? tFyMonths.slice() : (activeM ? [activeM] : tAvail.slice(0, 1));
    }

    var soPeriods = [];
    if (kind === 'SELL_THRU') {
      if (rs.soPeriodMode === 'CUSTOM' && rs.soMonths.length > 0) {
        soPeriods = rs.soMonths.filter(function(m) { return soAvail.indexOf(m) !== -1; });
      } else if (rs.soPeriodMode === 'FY_ALL') {
        soPeriods = soFyMonths.slice();
      } else {
        soPeriods = tPeriods.slice();
      }
      if (soPeriods.length === 0) soPeriods = tPeriods.slice();
    }

    var tLbl = tPeriods.length === 1 ? tPeriods[0] : (tPeriods.length + 'M');
    var soLbl = soPeriods.length === 1 ? soPeriods[0] : (soPeriods.length + 'M');
    var lbl = (kind === 'SELL_THRU' && tLbl !== soLbl) ? ('Tert: ' + tLbl + ' | SO: ' + soLbl) : (tPeriods.length === 1 ? tPeriods[0] : ('FY ' + (rs.fy !== 'ALL' ? rs.fy : 'All') + ' (' + tPeriods.length + 'M)'));

    return {
      isDateRange: false,
      tPeriods: tPeriods, soPeriods: soPeriods,
      lyTPeriods: tPeriods.map(getLyKey41).filter(Boolean),
      lySoPeriods: soPeriods.map(getLyKey41).filter(Boolean),
      label: lbl,
      lyLabel: tPeriods.length === 1 ? (getLyKey41(tPeriods[0]) || 'LY') : 'LY'
    };
  }

  function collectRep41Data(kind, spec, isLy) {
    var tPeriods = isLy ? spec.lyTPeriods : spec.tPeriods;
    var soPeriods = isLy ? spec.lySoPeriods : spec.soPeriods;
    var fIso = isLy ? spec.lyFrom : spec.dateFrom;
    var tIso = isLy ? spec.lyTo : spec.dateTo;

    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
    var tertBr = (LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.TERTIARY && LIVE_PAYLOAD.datasets.TERTIARY[br]) || {};
    var unitToParent = {}, partyUnitCities = {};
    Object.keys(tertBr).forEach(function(pk) {
      var pObj = tertBr[pk];
      if (!pObj || !Array.isArray(pObj.stores)) return;
      pObj.stores.forEach(function(st) {
        if (!st || !st.party) return;
        var pUp = st.party.trim().toUpperCase();
        if (!unitToParent[pUp]) unitToParent[pUp] = { parentParty: st.party, manager: st.manager || 'Unassigned' };
        if (!partyUnitCities[pUp]) partyUnitCities[pUp] = new Set();
        if (Array.isArray(st.subStores)) {
          st.subStores.forEach(function(u) {
            if (!u || !u.store) return;
            var uUp = u.store.trim().toUpperCase();
            if (!unitToParent[uUp]) unitToParent[uUp] = { parentParty: st.party, manager: u.manager || st.manager || 'Unassigned' };
            extractCoreInfoForFuzzy41(u.store).cities.forEach(function(ct) { partyUnitCities[pUp].add(ct); });
          });
        }
      });
    });

    var byParty = {}, tertAttrs = {}, soAttrs = {};

    function ensureP(pName, mgrName) {
      var p = String(pName || '').trim(), k = p.toUpperCase();
      if (!byParty[k]) {
        byParty[k] = {
          key: k, name: p, mgr: mgrName || 'Unassigned',
          tQ:0, tV:0, tM:0, tD:0, bills:0,
          bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0,
          units: new Set(), dates: new Set(),
          hasTert: false, hasSo: false, fuzzyMatchedFrom: []
        };
      } else if (mgrName && byParty[k].mgr === 'Unassigned') {
        byParty[k].mgr = mgrName;
      }
      return byParty[k];
    }

    function mergeAttrs(dstAttrs, srcAttrs) {
      if (!srcAttrs) return;
      Object.keys(srcAttrs).forEach(function(h) {
        var s = srcAttrs[h];
        if (!s) return;
        if (!dstAttrs[h]) dstAttrs[h] = { totals: {}, byMgr: {}, byStore: {} };
        var d = dstAttrs[h];
        Object.keys(s.totals || {}).forEach(function(v) { d.totals[v] = (d.totals[v] || 0) + (Number(s.totals[v]) || 0); });
        Object.keys(s.byManager || {}).forEach(function(mk) {
          var mu = mk.trim().toUpperCase();
          if (!d.byMgr[mu]) d.byMgr[mu] = {};
          Object.keys(s.byManager[mk] || {}).forEach(function(v) { d.byMgr[mu][v] = (d.byMgr[mu][v] || 0) + (Number(s.byManager[mk][v]) || 0); });
        });
        Object.keys(s.byStore || {}).forEach(function(sk) {
          var su = sk.trim().toUpperCase();
          if (!d.byStore[su]) d.byStore[su] = {};
          Object.keys(s.byStore[sk] || {}).forEach(function(v) { d.byStore[su][v] = (d.byStore[su][v] || 0) + (Number(s.byStore[sk][v]) || 0); });
        });
      });
    }

    for (var ti = 0; ti < tPeriods.length; ti++) {
      var tObj = getRawPeriod41('TERTIARY', tPeriods[ti]);
      if (!tObj) continue;
      mergeAttrs(tertAttrs, tObj.attributes);

      if (spec.isDateRange) {
        if (tObj.unitDaily && Array.isArray(tObj.unitDaily.r)) {
          var uL = tObj.unitDaily.u || [];
          tObj.unitDaily.r.forEach(function(dr) {
            if (dr[0] < fIso || dr[0] > tIso) return;
            (dr[2] || []).forEach(function(e) {
              var pts = String(uL[e[0]] || '').split('||');
              var pNm = pts[0] || '', uNm = pts[1] || pNm;
              if (!pNm) return;
              var pi = unitToParent[pNm.toUpperCase()];
              var rec = ensureP(pNm, (pi && pi.manager) || 'Unassigned');
              rec.tQ += Number(e[1]) || 0; rec.tV += Number(e[2]) || 0;
              rec.tM += Number(e[3]) || 0; rec.tD += Number(e[4]) || 0;
              rec.bills += Number(e[5]) || 0;
              rec.units.add(uNm.toUpperCase()); rec.dates.add(dr[0]); rec.hasTert = true;
            });
          });
        } else if (tObj.daily && Array.isArray(tObj.daily.r)) {
          var pL = tObj.daily.p || [], cL = tObj.daily.c || [];
          tObj.daily.r.forEach(function(dr) {
            if (dr[0] < fIso || dr[0] > tIso) return;
            (dr[6] || []).forEach(function(pe) {
              var pNm = pL[pe[0]] || '', cNm = cL[pe[1]] || 'Unassigned';
              if (!pNm) return;
              var rec = ensureP(pNm, cNm);
              rec.tQ += Number(pe[2]) || 0; rec.tV += Number(pe[3]) || 0;
              rec.tM += Number(pe[4]) || 0; rec.tD += Number(pe[5]) || 0;
              if (tObj.dailyBills && tObj.dailyBills[dr[0]] && tObj.dailyBills[dr[0]].byStore) {
                rec.bills += Number(getCaseEntry41(tObj.dailyBills[dr[0]].byStore, pNm)) || 0;
              }
              rec.dates.add(dr[0]); rec.hasTert = true;
            });
          });
        }
      } else {
        var bStore = (tObj.bills && tObj.bills.byStore) || {};
        (tObj.stores || []).forEach(function(st) {
          if (!st || !st.party) return;
          var rec = ensureP(st.party, st.manager);
          rec.tQ += Number(st.qty) || 0; rec.tV += Number(st.net) || 0;
          rec.tM += Number(st.mrp) || 0; rec.tD += Number(st.disc) || 0;
          rec.bills += Number(getCaseEntry41(bStore, st.party)) || 0;
          rec.hasTert = true;
          if (Array.isArray(st.subStores) && st.subStores.length > 0) {
            st.subStores.forEach(function(u) { if (u && u.store) rec.units.add(u.store.toUpperCase()); });
          } else {
            rec.units.add(st.party.toUpperCase());
          }
        });
        if (tObj.daily && Array.isArray(tObj.daily.r)) {
          var dpL = tObj.daily.p || [];
          tObj.daily.r.forEach(function(dr) {
            (dr[6] || []).forEach(function(pe) {
              var pUp = String(dpL[pe[0]] || '').trim().toUpperCase();
              if (byParty[pUp]) byParty[pUp].dates.add(dr[0]);
            });
          });
        }
      }
    }

    if (kind === 'SELL_THRU') {
      for (var si = 0; si < soPeriods.length; si++) {
        var soObj = getRawPeriod41('SELL_OUT', soPeriods[si]);
        if (!soObj) continue;
        mergeAttrs(soAttrs, soObj.attributes);

        if (spec.isDateRange && soObj.daily && Array.isArray(soObj.daily.r)) {
          var spL = soObj.daily.p || [], scL = soObj.daily.c || [];
          soObj.daily.r.forEach(function(dr) {
            if (dr[0] < fIso || dr[0] > tIso) return;
            (dr[6] || []).forEach(function(pe) {
              var rawNm = String(spL[pe[0]] || '').trim();
              if (!rawNm) return;
              var pi = unitToParent[rawNm.toUpperCase()];
              var parP = pi ? pi.parentParty : rawNm;
              var mgr = (pi && pi.manager) || scL[pe[1]] || 'Unassigned';
              var sq = Number(pe[2]) || 0, sv = Number(pe[3]) || 0;
              var isR = (sq < 0 || (sq === 0 && sv < 0));
              var rec = ensureP(parP, mgr);
              if (isR) { rec.rQ += sq; rec.rV += sv; } else { rec.bQ += sq; rec.bV += sv; }
              rec.nQ += sq; rec.nV += sv; rec.dates.add(dr[0]); rec.hasSo = true;
            });
          });
        } else if (!spec.isDateRange && Array.isArray(soObj.stores)) {
          var spMap = (soObj.sellOutSplit && soObj.sellOutSplit.byStore) || null;
          soObj.stores.forEach(function(sst) {
            if (!sst || !sst.party) return;
            var rawNm = String(sst.party).trim();
            var pi = unitToParent[rawNm.toUpperCase()];
            var parP = pi ? pi.parentParty : rawNm;
            var mgr = (pi && pi.manager) || sst.manager || 'Unassigned';
            var tup = spMap ? getCaseEntry41(spMap, rawNm) : null;
            var bq, bv, rq, rv;
            if (tup) {
              bq = Number(tup[0]) || 0; bv = Number(tup[1]) || 0;
              rq = Number(tup[2]) || 0; rv = Number(tup[3]) || 0;
            } else {
              var q0 = Number(sst.qty) || 0, v0 = Number(sst.net) || 0;
              var isR0 = (q0 < 0 || (q0 === 0 && v0 < 0));
              bq = isR0 ? 0 : q0; bv = isR0 ? 0 : v0;
              rq = isR0 ? q0 : 0; rv = isR0 ? v0 : 0;
            }
            var rec = ensureP(parP, mgr);
            rec.bQ += bq; rec.bV += bv; rec.rQ += rq; rec.rV += rv;
            rec.nQ += (bq + rq); rec.nV += (bv + rv); rec.hasSo = true;
          });
        }
      }

      // STRICT ZERO-SELLOUT FUZZY MATCH (5-10+ CHARS, ZERO FALSE POSITIVES, ZERO DOUBLE COUNT!)
      var zeroSoTertParties = [], orphanSoParties = [];
      Object.keys(byParty).forEach(function(k) {
        var p = byParty[k];
        if (p.hasTert && p.bQ === 0 && p.rQ === 0 && p.nQ === 0) {
          zeroSoTertParties.push({ rec: p, info: extractCoreInfoForFuzzy41(p.name), unitCities: partyUnitCities[k] || new Set() });
        } else if (!p.hasTert && (p.bQ !== 0 || p.rQ !== 0 || p.nQ !== 0)) {
          orphanSoParties.push({ rec: p, info: extractCoreInfoForFuzzy41(p.name) });
        }
      });

      orphanSoParties.forEach(function(soItem) {
        var bestTarget = null, bestScore = 0;
        for (var zi = 0; zi < zeroSoTertParties.length; zi++) {
          var tItem = zeroSoTertParties[zi];
          var sc = computeSafeFuzzyScore41(tItem.info, tItem.unitCities, soItem.info);
          if (sc > bestScore) { bestScore = sc; bestTarget = tItem.rec; }
        }
        if (bestTarget && bestScore > 0) {
          var s = soItem.rec;
          bestTarget.bQ += s.bQ; bestTarget.bV += s.bV;
          bestTarget.rQ += s.rQ; bestTarget.rV += s.rV;
          bestTarget.nQ += s.nQ; bestTarget.nV += s.nV;
          bestTarget.hasSo = true;
          bestTarget.fuzzyMatchedFrom.push(s.name);
          s.dates.forEach(function(d) { bestTarget.dates.add(d); });
          delete byParty[s.key];
        }
      });
    }

    var byMgr = {};
    Object.keys(byParty).forEach(function(k) {
      var p = byParty[k], mName = p.mgr || 'Unassigned', mk = mName.trim().toUpperCase();
      if (!byMgr[mk]) byMgr[mk] = { key: mk, name: mName, tQ:0, tV:0, tM:0, tD:0, bills:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0, dates: new Set() };
      var m = byMgr[mk];
      m.tQ += p.tQ; m.tV += p.tV; m.tM += p.tM; m.tD += p.tD; m.bills += p.bills;
      m.bQ += p.bQ; m.bV += p.bV; m.rQ += p.rQ; m.rV += p.rV; m.nQ += p.nQ; m.nV += p.nV;
      p.dates.forEach(function(d) { m.dates.add(d); });
    });

    return { byParty: byParty, byMgr: byMgr, tertAttrs: tertAttrs, soAttrs: soAttrs };
  }

  function buildMonthDropdownHtml41(kind, ddKey, icon, title, availMonths, activeMonths, isSellOut, isSynced) {
    var rs = REP41[kind];
    var isOpen = (rs.openDd === ddKey);
    var actSet = new Set(activeMonths);
    var summaryTxt = isSynced ? ('Same as Tertiary (' + activeMonths.length + 'M)') : (activeMonths.length === 1 ? activeMonths[0] : (activeMonths.length + ' Months'));

    var items = availMonths.map(function(m) {
      var chk = actSet.has(m);
      return '<label class="krito-stkmon-item-v1638">' +
        '<span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-rep41-mchk="' + kind + '|' + ddKey + '|' + esc41(m) + '"' + (chk ? ' checked' : '') + '><span>' + esc41(m) + '</span></span>' +
      '</label>';
    }).join('') || '<div style="padding:6px;font-size:11px;color:#64748b;">No months found.</div>';

    return '<span class="krito-rep41-dd-wrap">' +
      '<button type="button" class="krito-rep41-dd-btn' + (isSellOut ? ' is-sellout' : '') + '" data-rep41-ddtog="' + kind + '|' + ddKey + '">' +
        '<span>' + icon + ' ' + esc41(title) + ' ▸ ' + esc41(summaryTxt) + ' ▼</span>' +
      '</button>' +
      '<div class="krito-rep41-dd-menu' + (isOpen ? ' is-open' : '') + '">' +
        '<div class="krito-stkmon-head-v1638">' +
          '<span>' + esc41(title) + ' Month(s)</span>' +
          '<span style="display:flex;gap:4px;">' +
            '<button type="button" data-rep41-ddact="' + kind + '|' + ddKey + '|ALL">All</button>' +
            '<button type="button" data-rep41-ddact="' + kind + '|' + ddKey + '|RESET">' + (isSellOut ? 'Sync' : 'Current') + '</button>' +
          '</span>' +
        '</div>' +
        items +
      '</div>' +
    '</span>';
  }

  function buildRep41PeriodBarHtml(kind, rs, spec) {
    var fys = getAllFys41();
    var tAllM = getBrandTypeMonths41('TERTIARY'), soAllM = getBrandTypeMonths41('SELL_OUT');
    var fyT = (rs.fy && rs.fy !== 'ALL') ? tAllM.filter(function(m) { return monthToFy41(m) === rs.fy; }) : tAllM;
    var fySo = (rs.fy && rs.fy !== 'ALL') ? soAllM.filter(function(m) { return monthToFy41(m) === rs.fy; }) : soAllM;

    var fyOpts = '<option value="ALL"' + (rs.fy === 'ALL' ? ' selected' : '') + '>All FY (' + fys.length + ')</option>' +
      fys.map(function(f) { return '<option value="' + esc41(f) + '"' + (rs.fy === f ? ' selected' : '') + '>FY ' + esc41(f) + '</option>'; }).join('');

    var hasDates = !!(rs.dateFrom || rs.dateTo);

    return '<div class="krito-rep40-bar">' +
      '<div class="krito-rep40-row">' +
        '<div class="krito-rep40-grp">' +
          '<span style="font-size:11px;font-weight:900;color:#334155;">1. FY:</span>' +
          '<select class="krito-rep40-sel" data-rep41-fy="' + kind + '">' + fyOpts + '</select>' +
          buildMonthDropdownHtml41(kind, 'TERT', '🔥', 'Tertiary', fyT, spec.tPeriods, false, false) +
          (kind === 'SELL_THRU' ? buildMonthDropdownHtml41(kind, 'SO', '🛍️', 'Sell Out', fySo, spec.soPeriods, true, rs.soPeriodMode === 'SYNC') : '') +
        '</div>' +
        '<div class="krito-rep40-grp">' +
          '<span style="font-size:11px;font-weight:900;color:#334155;">📆 Date:</span>' +
          '<input type="date" class="krito-rep40-date" data-rep41-dfrom="' + kind + '" value="' + esc41(rs.dateFrom) + '">' +
          '<span style="font-size:11px;font-weight:800;color:#64748b;">to</span>' +
          '<input type="date" class="krito-rep40-date" data-rep41-dto="' + kind + '" value="' + esc41(rs.dateTo) + '">' +
          (hasDates ? '<button type="button" class="krito-rep-pill-v1631" data-rep41-act="' + kind + '|CLEAR_DATES" style="padding:3px 8px;font-size:10.5px;background:#fee2e2;color:#b91c1c;border-color:#fca5a5;">✖</button>' : '') +
          '<button type="button" class="krito-rep40-cmp-btn' + (rs.compareLY ? ' is-on' : '') + '" data-rep41-act="' + kind + '|TOGGLE_LY">' + (rs.compareLY ? '☑️' : '⬜') + ' 📊 Compare LY (' + esc41(spec.lyLabel) + ')</button>' +
          '<button type="button" class="krito-rep-pill-v1631" data-rep41-act="' + kind + '|PRESET_ACTIVE" style="padding:4px 9px;font-size:10.5px;">Current</button>' +
          '<button type="button" class="krito-rep-pill-v1631" data-rep41-act="' + kind + '|PRESET_ALL" style="padding:4px 9px;font-size:10.5px;">All Months</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderReportsPanelV1641A() {
    if (typeof window.normalizeSellOutDatasetInPlaceV1640 === 'function') window.normalizeSellOutDatasetInPlaceV1640();

    var st = window._kritoMultiTypeStateV1631 || { activeReport: '' };
    var oldCard = document.getElementById('kritoReportsPanelV1631');
    var isTert = (typeof ACTIVE_DATA_TYPE === 'undefined' || ACTIVE_DATA_TYPE === 'TERTIARY');

    if (!isTert || !st.activeReport) {
      if (oldCard) oldCard.remove();
      document.body.style.overflow = '';
      return;
    }

    var btnBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    var anchor = btnBar ? btnBar.parentElement : null;
    while (anchor && anchor.parentElement && !anchor.querySelector('table')) anchor = anchor.parentElement;
    if (!anchor || !anchor.parentElement) return;

    if (!oldCard) {
      oldCard = document.createElement('div');
      oldCard.id = 'kritoReportsPanelV1631';
      oldCard.className = 'krito-rep-card-v1631';
      anchor.insertAdjacentElement('afterend', oldCard);
    }

    var kind = st.activeReport;
    var rs = REP41[kind] || REP41.SELL_THRU;
    var spec = resolveRep41Spec(kind);
    var cur = collectRep41Data(kind, spec, false);
    var ly = rs.compareLY ? collectRep41Data(kind, spec, true) : null;
    var isCluster = (rs.view === 'CLUSTER');
    var isST = (kind === 'SELL_THRU');
    var showBilled = isST && (rs.stMode === 'BILLED' || rs.stMode === 'BOTH');
    var showNet = isST && (rs.stMode === 'NET' || rs.stMode === 'BOTH');
    var pinnedHeaders = getAllActivePinnedHeaders41();
    var isAllHdr = (window._kritoHeaderModeV1641 === 'ALL');

    var srcMap = isCluster ? cur.byMgr : cur.byParty;
    var lyMap = ly ? (isCluster ? ly.byMgr : ly.byParty) : {};
    var allKeys = Array.from(new Set(Object.keys(srcMap).concat(rs.compareLY ? Object.keys(lyMap) : [])));

    var gf = window._kritoGlobalFilterV1637 || {};
    var gfClUp = (gf.cluster || '').trim().toUpperCase();
    var gfPLow = (gf.party || '').trim().toLowerCase();
    var q = (rs.search || '').trim().toLowerCase();

    var rowsData = [];
    allKeys.forEach(function(k) {
      var c = srcMap[k] || { key: k, name: (lyMap[k] ? lyMap[k].name : k), mgr: (lyMap[k] ? lyMap[k].mgr : '-'), tQ:0, tV:0, bills:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0, units: new Set(), dates: new Set(), fuzzyMatchedFrom: [] };
      var l = lyMap[k] || { tQ:0, tV:0, bills:0, bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0 };
      if (isCluster) {
        if (gfClUp && k !== gfClUp) return;
      } else {
        if (gfClUp && String(c.mgr || '').trim().toUpperCase() !== gfClUp) return;
        if (gfPLow && c.name.toLowerCase().indexOf(gfPLow) === -1) return;
      }
      if (q && c.name.toLowerCase().indexOf(q) === -1 && String(c.mgr || '').toLowerCase().indexOf(q) === -1) return;
      rowsData.push({ key: k, c: c, l: l });
    });

    rowsData.sort(function(a, b) { return (b.c.tV - a.c.tV) || (b.c.nV - a.c.nV) || a.c.name.localeCompare(b.c.name); });

    var tot = { bQ:0, bV:0, rQ:0, rV:0, nQ:0, nV:0, tQ:0, tV:0, bills:0, lyNQ:0, lyNV:0, lyTQ:0, lyTV:0, lyBills:0 };
    rowsData.forEach(function(x) {
      tot.bQ += x.c.bQ; tot.bV += x.c.bV; tot.rQ += x.c.rQ; tot.rV += x.c.rV;
      tot.nQ += x.c.nQ; tot.nV += x.c.nV; tot.tQ += x.c.tQ; tot.tV += x.c.tV; tot.bills += x.c.bills;
      tot.lyNQ += x.l.nQ; tot.lyNV += x.l.nV; tot.lyTQ += x.l.tQ; tot.lyTV += x.l.tV; tot.lyBills += x.l.bills;
    });

    var activeFocus = (document.activeElement && document.activeElement.id === 'kritoRep41Search') ? (document.activeElement.selectionStart || 0) : -1;
    oldCard.classList.toggle('krito-rep-fullscreen-v1637', !!rs.fullscreen);
    document.body.style.overflow = rs.fullscreen ? 'hidden' : '';

    var pinnedThs = pinnedHeaders.map(function(h) { return '<th style="background:#f3e8ff;color:#6d28d9;text-align:center;">📌 ' + esc41(h) + '</th>'; }).join('');

    var rowsHtml = rowsData.map(function(x, idx) {
      var c = x.c, l = x.l;
      var uCnt = Math.max(1, c.units ? c.units.size : 1);
      var dCnt = c.dates ? c.dates.size : 0;

      var pTds = pinnedHeaders.map(function(h) {
        var aObj = cur.tertAttrs[h] || (isST ? cur.soAttrs[h] : null);
        var srcType = cur.tertAttrs[h] ? 'TERTIARY' : 'SELL_OUT';
        if (!aObj) return '<td style="text-align:center;color:#94a3b8;">-</td>';
        var sMap = isCluster ? aObj.byMgr[x.key] : aObj.byStore[x.key];
        var sm = sumAttrMapStrict41(sMap, h);
        return '<td style="text-align:center;">' + (sm.count > 0
          ? '<button type="button" class="krito-sub-attr-btn-v1633" data-open-sub-attr-v1633="1" data-type="' + srcType + '" data-scope="' + (isCluster ? 'MANAGER' : 'STORE') + '" data-entity="' + esc41(c.name) + '" data-hdr="' + esc41(h) + '"><span class="krito-sub-attr-ico-v1633">+</span><span>' + fmtQ41(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button>'
          : '<span style="color:#94a3b8;">-</span>') + '</td>';
      }).join('');

      var fuzzyBadge = (isST && c.fuzzyMatchedFrom && c.fuzzyMatchedFrom.length > 0)
        ? '<span class="krito-fuzzy-tag-v1641" title="Sell Out Auto-Matched From: ' + esc41(c.fuzzyMatchedFrom.join(', ')) + '">🔗 Matched (' + c.fuzzyMatchedFrom.length + ')</span>'
        : '';

      if (isST) {
        var cSNQ = c.nQ > 0 ? (c.tQ / c.nQ) * 100 : null, lSNQ = l.nQ > 0 ? (l.tQ / l.nQ) * 100 : null;
        var cSNV = c.nV > 0 ? (c.tV / c.nV) * 100 : null, lSNV = l.nV > 0 ? (l.tV / l.nV) * 100 : null;
        return '<tr>' +
          '<td>' + (idx + 1) + '</td>' +
          '<td><b>' + esc41(c.name) + '</b>' + fuzzyBadge + '</td>' +
          (!isCluster ? '<td style="text-align:center;"><button type="button" class="krito-sub-unit-btn-v1633" data-rep40-unit="SELL_THRU|' + esc41(c.name) + '">+ ' + uCnt + '</button></td>' : '') +
          '<td class="krito-td-dw-v1637"><button type="button" class="krito-dw-btn-v1637" data-rep40-date="SELL_THRU|' + (isCluster ? 'CLUSTER' : 'PARTY') + '|' + esc41(isCluster ? '' : c.name) + '||' + esc41(isCluster ? c.name : '') + '"><span class="krito-dw-ico-v1637">+</span>' + (dCnt > 0 ? (' ' + dCnt) : '') + '</button></td>' +
          (!isCluster ? '<td>' + esc41(c.mgr || '-') + '</td>' : '') +
          pTds +
          '<td class="num">' + fmtQ41(c.bQ) + '</td><td class="num">' + fmtI41(c.bV) + '</td>' +
          '<td class="num" style="color:#dc2626;font-weight:700;">' + fmtQ41(c.rQ) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + fmtI41(c.rV) + '</td>' +
          '<td class="num" style="font-weight:800;">' + fmtQ41(c.nQ) + '</td><td class="num" style="font-weight:800;color:#6d28d9;">' + fmtI41(c.nV) + '</td>' +
          '<td class="num" style="font-weight:800;">' + fmtQ41(c.tQ) + '</td><td class="num" style="font-weight:800;color:#0284c7;">' + fmtI41(c.tV) + '</td>' +
          (showBilled ? '<td class="num">' + stPctBadge41(c.tQ, c.bQ) + '</td><td class="num">' + stPctBadge41(c.tV, c.bV) + '</td>' : '') +
          (showNet ? '<td class="num">' + stPctBadge41(c.tQ, c.nQ) + '</td><td class="num">' + stPctBadge41(c.tV, c.nV) + '</td>' : '') +
          (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtQ41(l.nQ) + '</td><td class="num krito-rep40-ly-td">' + fmtI41(l.nV) + '</td><td class="num krito-rep40-ly-td">' + fmtQ41(l.tQ) + '</td><td class="num krito-rep40-ly-td">' + fmtI41(l.tV) + '</td><td class="num">' + growthHtml41(c.tV, l.tV) + '</td><td class="num">' + stPctBadge41(l.tQ, l.nQ) + '</td><td class="num">' + stDiffBadge41(cSNQ, lSNQ) + '</td><td class="num">' + stPctBadge41(l.tV, l.nV) + '</td><td class="num">' + stDiffBadge41(cSNV, lSNV) + '</td>' : '') +
        '</tr>';
      }

      var cm = { abv: c.bills > 0 ? c.tV / c.bills : 0, asp: c.tQ > 0 ? c.tV / c.tQ : 0, upt: c.bills > 0 ? c.tQ / c.bills : 0 };
      var lm = { abv: l.bills > 0 ? l.tV / l.bills : 0, asp: l.tQ > 0 ? l.tV / l.tQ : 0, upt: l.bills > 0 ? l.tQ / l.bills : 0 };
      return '<tr>' +
        '<td>' + (idx + 1) + '</td><td><b>' + esc41(c.name) + '</b></td>' +
        (!isCluster ? '<td style="text-align:center;"><button type="button" class="krito-sub-unit-btn-v1633" data-rep40-unit="KPIS|' + esc41(c.name) + '">+ ' + uCnt + '</button></td>' : '') +
        '<td class="krito-td-dw-v1637"><button type="button" class="krito-dw-btn-v1637" data-rep40-date="KPIS|' + (isCluster ? 'CLUSTER' : 'PARTY') + '|' + esc41(isCluster ? '' : c.name) + '||' + esc41(isCluster ? c.name : '') + '"><span class="krito-dw-ico-v1637">+</span>' + (dCnt > 0 ? (' ' + dCnt) : '') + '</button></td>' +
        (!isCluster ? '<td>' + esc41(c.mgr || '-') + '</td>' : '') +
        pTds +
        '<td class="num" style="font-weight:800;">' + fmtQ41(c.bills) + '</td>' +
        (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtQ41(l.bills) + '</td><td class="num">' + growthHtml41(c.bills, l.bills) + '</td>' : '') +
        '<td class="num">' + fmtQ41(c.tQ) + '</td><td class="num" style="color:#0284c7;font-weight:800;">' + fmtI41(c.tV) + '</td>' +
        '<td class="num" style="font-weight:900;color:#0f766e;">' + fmtI41(cm.abv) + '</td>' +
        (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtI41(lm.abv) + '</td><td class="num">' + growthHtml41(cm.abv, lm.abv) + '</td>' : '') +
        '<td class="num" style="font-weight:900;color:#4338ca;">' + fmtI41(cm.asp) + '</td>' +
        (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtI41(lm.asp) + '</td><td class="num">' + growthHtml41(cm.asp, lm.asp) + '</td>' : '') +
        '<td class="num" style="font-weight:900;color:#b45309;">' + fmtDec41(cm.upt) + '</td>' +
        (rs.compareLY ? '<td class="num krito-rep40-ly-td">' + fmtDec41(lm.upt) + '</td><td class="num">' + growthHtml41(cm.upt, lm.upt) + '</td>' : '') +
      '</tr>';
    }).join('') || '<tr><td colspan="28" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">Selected period mein koi data nahi mila.</td></tr>';

    var pTotTds = pinnedHeaders.map(function(h) {
      var aObj = cur.tertAttrs[h] || (isST ? cur.soAttrs[h] : null);
      var sm = aObj ? sumAttrMapStrict41(aObj.totals, h) : { qty: 0, count: 0 };
      return '<td style="text-align:center;"><b>' + (sm.count > 0 ? (fmtQ41(sm.qty) + ' Qty') : '-') + '</b></td>';
    }).join('');

    var tK = { abv: tot.bills > 0 ? tot.tV / tot.bills : 0, asp: tot.tQ > 0 ? tot.tV / tot.tQ : 0, upt: tot.bills > 0 ? tot.tQ / tot.bills : 0 };
    var tLyK = { abv: tot.lyBills > 0 ? tot.lyTV / tot.lyBills : 0, asp: tot.lyTQ > 0 ? tot.lyTV / tot.lyTQ : 0, upt: tot.lyBills > 0 ? tot.lyTQ / tot.lyBills : 0 };
    var tCSNQ = tot.nQ > 0 ? (tot.tQ / tot.nQ) * 100 : null, tLSNQ = tot.lyNQ > 0 ? (tot.lyTQ / tot.lyNQ) * 100 : null;
    var tCSNV = tot.nV > 0 ? (tot.tV / tot.nV) * 100 : null, tLSNV = tot.lyNV > 0 ? (tot.lyTV / tot.lyNV) * 100 : null;

    var totalRowHtml = rowsData.length > 0 ? (isST ? (
      '<tr class="total-row"><td></td><td>TOTAL (' + rowsData.length + ')</td>' + (!isCluster ? '<td>-</td>' : '') + '<td>-</td>' + (!isCluster ? '<td>-</td>' : '') + pTotTds +
      '<td class="num">' + fmtQ41(tot.bQ) + '</td><td class="num">' + fmtI41(tot.bV) + '</td>' +
      '<td class="num" style="color:#dc2626;">' + fmtQ41(tot.rQ) + '</td><td class="num" style="color:#dc2626;">' + fmtI41(tot.rV) + '</td>' +
      '<td class="num">' + fmtQ41(tot.nQ) + '</td><td class="num" style="color:#6d28d9;">' + fmtI41(tot.nV) + '</td>' +
      '<td class="num">' + fmtQ41(tot.tQ) + '</td><td class="num" style="color:#0284c7;">' + fmtI41(tot.tV) + '</td>' +
      (showBilled ? '<td class="num">' + stPctBadge41(tot.tQ, tot.bQ) + '</td><td class="num">' + stPctBadge41(tot.tV, tot.bV) + '</td>' : '') +
      (showNet ? '<td class="num">' + stPctBadge41(tot.tQ, tot.nQ) + '</td><td class="num">' + stPctBadge41(tot.tV, tot.nV) + '</td>' : '') +
      (rs.compareLY ? '<td class="num">' + fmtQ41(tot.lyNQ) + '</td><td class="num">' + fmtI41(tot.lyNV) + '</td><td class="num">' + fmtQ41(tot.lyTQ) + '</td><td class="num">' + fmtI41(tot.lyTV) + '</td><td class="num">' + growthHtml41(tot.tV, tot.lyTV) + '</td><td class="num">' + stPctBadge41(tot.lyTQ, tot.lyNQ) + '</td><td class="num">' + stDiffBadge41(tCSNQ, tLSNQ) + '</td><td class="num">' + stPctBadge41(tot.lyTV, tot.lyNV) + '</td><td class="num">' + stDiffBadge41(tCSNV, tLSNV) + '</td>' : '') + '</tr>'
    ) : (
      '<tr class="total-row"><td></td><td>TOTAL (' + rowsData.length + ')</td>' + (!isCluster ? '<td>-</td>' : '') + '<td>-</td>' + (!isCluster ? '<td>-</td>' : '') + pTotTds +
      '<td class="num">' + fmtQ41(tot.bills) + '</td>' + (rs.compareLY ? '<td class="num">' + fmtQ41(tot.lyBills) + '</td><td class="num">' + growthHtml41(tot.bills, tot.lyBills) + '</td>' : '') +
      '<td class="num">' + fmtQ41(tot.tQ) + '</td><td class="num" style="color:#0284c7;">' + fmtI41(tot.tV) + '</td>' +
      '<td class="num" style="color:#0f766e;">' + fmtI41(tK.abv) + '</td>' + (rs.compareLY ? '<td class="num">' + fmtI41(tLyK.abv) + '</td><td class="num">' + growthHtml41(tK.abv, tLyK.abv) + '</td>' : '') +
      '<td class="num" style="color:#4338ca;">' + fmtI41(tK.asp) + '</td>' + (rs.compareLY ? '<td class="num">' + fmtI41(tLyK.asp) + '</td><td class="num">' + growthHtml41(tK.asp, tLyK.asp) + '</td>' : '') +
      '<td class="num" style="color:#b45309;">' + fmtDec41(tK.upt) + '</td>' + (rs.compareLY ? '<td class="num">' + fmtDec41(tLyK.upt) + '</td><td class="num">' + growthHtml41(tK.upt, tLyK.upt) + '</td>' : '') + '</tr>'
    )) : '';

    var kpisHtml = isST ? (
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (BILLED)</span><span class="kval">' + fmtQ41(tot.bQ) + ' Qty</span><span class="ksub">' + fmtI41(tot.bV) + '</span></div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">RTV (NEGATIVE)</span><span class="kval" style="color:#fb7185;">' + fmtQ41(tot.rQ) + ' Qty</span><span class="ksub">' + fmtI41(tot.rV) + '</span></div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL OUT (NET)</span><span class="kval" style="color:#c4b5fd;">' + fmtQ41(tot.nQ) + ' Qty</span><span class="ksub">' + fmtI41(tot.nV) + '</span></div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TERTIARY SALE</span><span class="kval" style="color:#38bdf8;">' + fmtQ41(tot.tQ) + ' Qty</span><span class="ksub">' + fmtI41(tot.tV) + (rs.compareLY ? (' | ' + growthHtml41(tot.tV, tot.lyTV)) : '') + '</span></div>' +
      (showBilled ? '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU % (BILLED)</span><span class="kval" style="color:#34d399;">Qty: ' + (tot.bQ > 0 ? ((tot.tQ / tot.bQ) * 100).toFixed(1) + '%' : '-') + '</span><span class="ksub">Val: ' + (tot.bV > 0 ? ((tot.tV / tot.bV) * 100).toFixed(1) + '%' : '-') + '</span></div>' : '') +
      (showNet ? '<div class="krito-rep-kpi-box-v1631"><span class="klbl">SELL THRU % (NET)</span><span class="kval" style="color:#fbbf24;">Qty: ' + (tot.nQ > 0 ? ((tot.tQ / tot.nQ) * 100).toFixed(1) + '%' : '-') + '</span><span class="ksub">Val: ' + (tot.nV > 0 ? ((tot.tV / tot.nV) * 100).toFixed(1) + '%' : '-') + '</span></div>' : '')
    ) : (
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">🧾 TOTAL BILLS</span><span class="kval">' + fmtQ41(tot.bills) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtQ41(tot.lyBills) + ' | ' + growthHtml41(tot.bills, tot.lyBills) + '</span>' : '') + '</div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">💰 ABV</span><span class="kval" style="color:#34d399;">' + fmtI41(tK.abv) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtI41(tLyK.abv) + ' | ' + growthHtml41(tK.abv, tLyK.abv) + '</span>' : '') + '</div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">🏷️ ASP</span><span class="kval" style="color:#38bdf8;">' + fmtI41(tK.asp) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtI41(tLyK.asp) + ' | ' + growthHtml41(tK.asp, tLyK.asp) + '</span>' : '') + '</div>' +
      '<div class="krito-rep-kpi-box-v1631"><span class="klbl">📦 UPT</span><span class="kval" style="color:#fbbf24;">' + fmtDec41(tK.upt) + '</span>' + (rs.compareLY ? '<span class="ksub">LY: ' + fmtDec41(tLyK.upt) + ' | ' + growthHtml41(tK.upt, tLyK.upt) + '</span>' : '') + '</div>'
    );

    var theadHtml = isST ? (
      '<tr><th>#</th><th>' + (isCluster ? 'Cluster / Manager' : 'Party / Store Name') + '</th>' + (!isCluster ? '<th style="text-align:center;">Unit / Location</th>' : '') + '<th class="krito-th-dw-v1637">Date Wise</th>' + (!isCluster ? '<th>Cluster</th>' : '') + pinnedThs +
      '<th class="num">Sell Out (Billed) Qty</th><th class="num">Sell Out (Billed) Val</th><th class="num" style="color:#dc2626;">RTV Qty</th><th class="num" style="color:#dc2626;">RTV Val</th><th class="num">Sell Out (Net) Qty</th><th class="num">Sell Out (Net) Val</th><th class="num">Tertiary Qty</th><th class="num">Tertiary Val</th>' +
      (showBilled ? '<th class="num">Sell Thru Qty % (Billed)</th><th class="num">Sell Thru Val % (Billed)</th>' : '') +
      (showNet ? '<th class="num">Sell Thru Qty % (Net)</th><th class="num">Sell Thru Val % (Net)</th>' : '') +
      (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY Sell Out Qty</th><th class="num krito-rep40-ly-th">LY Sell Out Val</th><th class="num krito-rep40-ly-th">LY Tertiary Qty</th><th class="num krito-rep40-ly-th">LY Tertiary Val</th><th class="num krito-rep40-ly-th">Tert Val Gr%</th><th class="num krito-rep40-ly-th">LY ST Qty%</th><th class="num krito-rep40-ly-th">ST Qty +/-</th><th class="num krito-rep40-ly-th">LY ST Val%</th><th class="num krito-rep40-ly-th">ST Val +/-</th>' : '') + '</tr>'
    ) : (
      '<tr><th>#</th><th>' + (isCluster ? 'Cluster / Manager' : 'Party / Store Name') + '</th>' + (!isCluster ? '<th style="text-align:center;">Unit / Location</th>' : '') + '<th class="krito-th-dw-v1637">Date Wise</th>' + (!isCluster ? '<th>Cluster</th>' : '') + pinnedThs +
      '<th class="num">Total Bills</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY Bills</th><th class="num krito-rep40-ly-th">Bills Gr%</th>' : '') +
      '<th class="num">Total Qty</th><th class="num">Net Sale</th><th class="num">ABV</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY ABV</th><th class="num krito-rep40-ly-th">ABV Gr%</th>' : '') +
      '<th class="num">ASP</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY ASP</th><th class="num krito-rep40-ly-th">ASP Gr%</th>' : '') +
      '<th class="num">UPT</th>' + (rs.compareLY ? '<th class="num krito-rep40-ly-th">LY UPT</th><th class="num krito-rep40-ly-th">UPT Gr%</th>' : '') + '</tr>'
    );

    oldCard.innerHTML =
      '<div class="krito-rep-head-v1631">' +
        '<div class="krito-rep-title-v1631">' +
          '<span>' + (isST ? '📊 SELL THRU REPORT' : '📈 KPI\'S REPORT (ABV • ASP • UPT)') + '</span>' +
          '<span style="font-size:11px;background:#eef2ff;color:#4338ca;padding:2px 9px;border-radius:99px;">' + esc41(spec.label) + (rs.compareLY ? (' vs ' + esc41(spec.lyLabel)) : '') + '</span>' +
        '</div>' +
        '<div class="krito-rep-controls-v1631">' +
          '<button type="button" class="krito-rep-pill-v1631 is-green' + (rs.view === 'CLUSTER' ? ' is-on' : '') + '" data-rep41-act="' + kind + '|VIEW_CLUSTER">👨‍💼 Cluster Wise</button>' +
          '<button type="button" class="krito-rep-pill-v1631 is-green' + (rs.view === 'PARTY' ? ' is-on' : '') + '" data-rep41-act="' + kind + '|VIEW_PARTY">🏪 Party Wise</button>' +
          (isST ? (
            '<button type="button" class="krito-rep-pill-v1631' + (rs.stMode === 'BILLED' ? ' is-on' : '') + '" data-rep41-act="SELL_THRU|MODE_BILLED">📦 On Billed</button>' +
            '<button type="button" class="krito-rep-pill-v1631' + (rs.stMode === 'NET' ? ' is-on' : '') + '" data-rep41-act="SELL_THRU|MODE_NET">📊 On Net</button>' +
            '<button type="button" class="krito-rep-pill-v1631' + (rs.stMode === 'BOTH' ? ' is-on' : '') + '" data-rep41-act="SELL_THRU|MODE_BOTH">🔀 Both</button>'
          ) : '') +
          '<input type="text" class="krito-rep-search-v1631" id="kritoRep41Search" data-rep41-search="' + kind + '" value="' + esc41(rs.search) + '" placeholder="🔍 Search Cluster / Party...">' +
          '<button type="button" class="krito-hdrmode-btn-v1638' + (isAllHdr ? ' is-all' : '') + '" style="margin-left:0;" data-rep41-act="' + kind + '|TOGGLE_HDR_MODE">' + (isAllHdr ? '<span>🌐 All Header Data</span><span class="krito-hdrmode-tag-v1638">⇄ Default</span>' : '<span>🔒 Link Default</span><span class="krito-hdrmode-tag-v1638">⇄ Show All</span>') + '</button>' +
          '<button type="button" class="krito-expand-fs-btn-v1624' + (rs.fullscreen ? ' is-expanded' : '') + '" style="margin-left:0;" data-rep41-act="' + kind + '|TOGGLE_FS">' + (rs.fullscreen ? '✖ Exit Full Screen' : '⛶ Full Screen') + '</button>' +
          '<button type="button" class="krito-rep-pill-v1631" data-rep41-act="' + kind + '|CLOSE" style="background:#fee2e2;border-color:#fca5a5;color:#b91c1c;">✖ Close</button>' +
        '</div>' +
      '</div>' +
      buildRep41PeriodBarHtml(kind, rs, spec) +
      '<div class="krito-rep-kpis-v1631">' + kpisHtml + '</div>' +
      '<div class="table-scroll" style="max-height:480px;overflow:auto;">' +
        '<table class="krito-rep40-tbl"><thead>' + theadHtml + '</thead><tbody>' + rowsHtml + totalRowHtml + '</tbody></table>' +
      '</div>';

    if (activeFocus >= 0) {
      var inp = document.getElementById('kritoRep41Search');
      if (inp) { inp.focus(); try { inp.setSelectionRange(activeFocus, activeFocus); } catch (e) {} }
    }
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  }

  window.renderKritoReportsPanelV1631 = renderReportsPanelV1641A;
  window.renderKritoReportsPanelV1631._v1641A = true;

  function syncSelectedAttrSubvalsForDrawer41() {
    try {
      if (typeof SELECTED_ATTR_SUBVALS === 'undefined' || !SELECTED_ATTR_SUBVALS) return;
      var lid = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.id) ? ACTIVE_LINK.id : '';
      var origMap = lid ? (ORIG_LINK_HDR_VALS[lid] || {}) : {};
      if (window._kritoHeaderModeV1641 === 'DEFAULT') {
        Object.keys(origMap).forEach(function(h) {
          if (Array.isArray(origMap[h]) && origMap[h].length > 0) {
            var domSet = readTickedChipNamesFromDom41(h);
            var origVals = origMap[h];
            if (domSet && domSet.size > 0 && domSet.size < origVals.length) {
              SELECTED_ATTR_SUBVALS[h] = new Set(origVals.filter(function(v) { return domSet.has(String(v || '').trim().toUpperCase()); }));
            } else {
              SELECTED_ATTR_SUBVALS[h] = new Set(origVals);
            }
          }
        });
      }
    } catch (e) {}
  }

  // =========================================================================
  // INTERCEPTORS (CAPTURE PHASE ON WINDOW)
  // =========================================================================
  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var modeBtn = t.closest('#kritoHeaderDataModeBtnV1638');
    if (modeBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      toggleGlobalHeaderMode41();
      return;
    }

    if (t.closest('[data-allhdr-toggle-v1641]')) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      ALL_HDR_MENU_OPEN = !ALL_HDR_MENU_OPEN;
      mountAllTypesHeaderPicker41();
      return;
    }
    if (t.closest('[data-allhdr-clear-v1641]')) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      EXTRA_PINNED_HEADERS = [];
      ALL_HDR_MENU_OPEN = false;
      if (typeof window.renderApp === 'function') window.renderApp();
      else runAllV1641A();
      return;
    }
    if (ALL_HDR_MENU_OPEN && !t.closest('#kritoAllTypesHdrWrapV1641')) {
      ALL_HDR_MENU_OPEN = false;
      mountAllTypesHeaderPicker41();
    }

    var ddTog = t.closest('[data-rep41-ddtog]');
    if (ddTog) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var pts = (ddTog.getAttribute('data-rep41-ddtog') || '').split('|');
      var k = pts[0], dKey = pts[1];
      if (REP41[k]) {
        REP41[k].openDd = (REP41[k].openDd === dKey) ? '' : dKey;
        renderReportsPanelV1641A();
      }
      return;
    }
    var ddAct = t.closest('[data-rep41-ddact]');
    if (ddAct) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var ap = (ddAct.getAttribute('data-rep41-ddact') || '').split('|');
      var rk = ap[0], dKey2 = ap[1], cmd = ap[2];
      var rs = REP41[rk];
      if (!rs) return;
      rs.dateFrom = ''; rs.dateTo = '';
      if (dKey2 === 'TERT') {
        rs.tPeriodMode = (cmd === 'ALL') ? 'FY_ALL' : 'ACTIVE'; rs.tMonths = [];
      } else if (dKey2 === 'SO') {
        rs.soPeriodMode = (cmd === 'ALL') ? 'FY_ALL' : 'SYNC'; rs.soMonths = [];
      }
      rs.openDd = '';
      renderReportsPanelV1641A();
      return;
    }

    if (!t.closest('.krito-rep41-dd-wrap')) {
      var closedAny = false;
      if (REP41.SELL_THRU.openDd) { REP41.SELL_THRU.openDd = ''; closedAny = true; }
      if (REP41.KPIS.openDd) { REP41.KPIS.openDd = ''; closedAny = true; }
      if (closedAny) renderReportsPanelV1641A();
    }

    var rAct = t.closest('[data-rep41-act]');
    if (rAct) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var rp = (rAct.getAttribute('data-rep41-act') || '').split('|');
      var k4 = rp[0], act = rp[1];
      var rs4 = REP41[k4];
      if (!rs4) return;
      if (act === 'VIEW_CLUSTER') rs4.view = 'CLUSTER';
      else if (act === 'VIEW_PARTY') rs4.view = 'PARTY';
      else if (act === 'MODE_BILLED') rs4.stMode = 'BILLED';
      else if (act === 'MODE_NET') rs4.stMode = 'NET';
      else if (act === 'MODE_BOTH') rs4.stMode = 'BOTH';
      else if (act === 'TOGGLE_LY') rs4.compareLY = !rs4.compareLY;
      else if (act === 'TOGGLE_FS') rs4.fullscreen = !rs4.fullscreen;
      else if (act === 'CLEAR_DATES') { rs4.dateFrom = ''; rs4.dateTo = ''; }
      else if (act === 'PRESET_ACTIVE') { rs4.fy = 'ALL'; rs4.tPeriodMode = 'ACTIVE'; rs4.tMonths = []; rs4.soPeriodMode = 'SYNC'; rs4.soMonths = []; rs4.dateFrom = ''; rs4.dateTo = ''; }
      else if (act === 'PRESET_ALL') { rs4.tPeriodMode = 'FY_ALL'; rs4.tMonths = []; rs4.soPeriodMode = 'FY_ALL'; rs4.soMonths = []; rs4.dateFrom = ''; rs4.dateTo = ''; }
      else if (act === 'TOGGLE_HDR_MODE') { toggleGlobalHeaderMode41(); return; }
      else if (act === 'CLOSE') {
        rs4.fullscreen = false; document.body.style.overflow = '';
        if (window._kritoMultiTypeStateV1631) window._kritoMultiTypeStateV1631.activeReport = '';
        if (typeof window.applyAllMultiTypeTablesV1631 === 'function') window.applyAllMultiTypeTablesV1631();
        else renderReportsPanelV1641A();
        return;
      }
      renderReportsPanelV1641A();
      return;
    }

    if (t.closest('.attr-bar') || t.closest('[data-mtype-key-v1631]') || t.closest('[data-mtmon-toggle-v1640]') || t.closest('[data-mtmon-reset-v1640]')) {
      setTimeout(runAllV1641A, 50);
      setTimeout(runAllV1641A, 150);
    }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;

    var ah = el.getAttribute('data-allhdr-chk-v1641');
    if (ah) {
      ev.stopPropagation();
      var s = new Set(EXTRA_PINNED_HEADERS);
      if (el.checked) s.add(ah); else s.delete(ah);
      EXTRA_PINNED_HEADERS = Array.from(s);
      runAllV1641A();
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
      return;
    }

    var fyK = el.getAttribute('data-rep41-fy');
    if (fyK && REP41[fyK]) {
      var rs = REP41[fyK];
      rs.fy = el.value || 'ALL';
      rs.dateFrom = ''; rs.dateTo = '';
      rs.tMonths = []; rs.soMonths = [];
      rs.tPeriodMode = (rs.fy === 'ALL') ? 'ACTIVE' : 'FY_ALL';
      rs.soPeriodMode = (rs.fy === 'ALL') ? 'SYNC' : 'FY_ALL';
      renderReportsPanelV1641A();
      return;
    }

    var dfK = el.getAttribute('data-rep41-dfrom');
    if (dfK && REP41[dfK]) { REP41[dfK].dateFrom = el.value || ''; renderReportsPanelV1641A(); return; }
    var dtK = el.getAttribute('data-rep41-dto');
    if (dtK && REP41[dtK]) { REP41[dtK].dateTo = el.value || ''; renderReportsPanelV1641A(); return; }

    var mchk = el.getAttribute('data-rep41-mchk');
    if (mchk) {
      ev.stopPropagation();
      var pts = mchk.split('|');
      var k = pts[0], dKey = pts[1], mon = pts[2];
      var rsM = REP41[k];
      if (!rsM) return;
      rsM.dateFrom = ''; rsM.dateTo = '';
      var specNow = resolveRep41Spec(k);
      if (dKey === 'TERT') {
        var setT = new Set(rsM.tPeriodMode === 'CUSTOM' ? rsM.tMonths : specNow.tPeriods);
        if (el.checked) setT.add(mon); else if (setT.size > 1) setT.delete(mon);
        rsM.tMonths = Array.from(setT);
        rsM.tPeriodMode = 'CUSTOM';
      } else if (dKey === 'SO') {
        var setS = new Set(rsM.soPeriodMode === 'CUSTOM' ? rsM.soMonths : specNow.soPeriods);
        if (el.checked) setS.add(mon); else if (setS.size > 1) setS.delete(mon);
        rsM.soMonths = Array.from(setS);
        rsM.soPeriodMode = 'CUSTOM';
      }
      renderReportsPanelV1641A();
      return;
    }

    if (el.getAttribute('data-mtmon-chk-v1640')) {
      setTimeout(runAllV1641A, 40);
    }
  }, true);

  window.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'kritoRep41Search') {
      var k = ev.target.getAttribute('data-rep41-search');
      if (k && REP41[k]) { REP41[k].search = ev.target.value || ''; renderReportsPanelV1641A(); }
    }
  });

  function runAllV1641A() {
    captureOriginalLinkAllowedVals41();
    syncSelectedAttrSubvalsForDrawer41();
    mountAllTypesHeaderPicker41();
    injectExtraPinnedHeaderColsIntoMainTables41();
    enforceHeaderModeOnAllMainTables41();
    renderReportsPanelV1641A();
  }
  window.runAllV1641A = runAllV1641A;

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'runAllV1640A'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1641A) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        runAllV1641A();
        return res;
      };
      window[fn]._v1641A = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    runAllV1641A();
  }

})();
