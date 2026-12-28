
/* ===== BLOCK S104_installPaymentCollectionDashboardPartAV16149 ===== */
(function installPaymentCollectionDashboardPartAV16149() {
  if (window._kritoV16149PayDashPartAInstalled) return;
  window._kritoV16149PayDashPartAInstalled = true;

  var sp149 = new URLSearchParams(window.location.search || '');
  if (sp149.get('ba') === '1' || sp149.has('ba_unit') || sp149.has('unit_name')) return;

  var css = [
    'body.krito-pay-mode-v16149 #app > :not(.top-card):not(#kritoPayCollDashRootV16149){display:none !important;}',
    '#kritoPayCollDashRootV16149{display:flex;flex-direction:column;gap:14px;width:100%;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}',

    '.kpay149-hero{background:linear-gradient(135deg,#0f172a 0%,#064e3b 55%,#1e1b4b 100%);color:#fff;border-radius:16px;padding:16px 18px;border:1.5px solid #10b981;box-shadow:0 12px 30px rgba(15,23,42,0.18);display:flex;flex-direction:column;gap:12px;}',
    '.kpay149-hero-top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;}',
    '.kpay149-badge{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:99px;font-size:11px;font-weight:800;}',
    '.kpay149-scope-bar{display:inline-flex;align-items:center;gap:4px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.22);border-radius:10px;padding:3px;flex-wrap:wrap;}',
    '.kpay149-scope-btn{border:none;background:transparent;color:#e2e8f0;padding:5px 11px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer;transition:0.15s;}',
    '.kpay149-scope-btn:hover{background:rgba(255,255,255,0.14);color:#fff;}',
    '.kpay149-scope-btn.is-on{background:#10b981;color:#fff;box-shadow:0 2px 8px rgba(16,185,129,0.45);}',

    '.kpay149-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;}',
    '.kpay149-kpi{background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);border-radius:12px;padding:11px 13px;display:flex;flex-direction:column;justify-content:space-between;gap:5px;transition:0.15s;}',
    '.kpay149-kpi.is-click{cursor:pointer;}',
    '.kpay149-kpi.is-click:hover{background:rgba(255,255,255,0.14);transform:translateY(-1px);}',
    '.kpay149-kpi-lbl{font-size:10px;font-weight:800;letter-spacing:0.05em;text-transform:uppercase;color:#cbd5e1;display:flex;justify-content:space-between;align-items:center;gap:4px;}',
    '.kpay149-kpi-val{font-size:20px;font-weight:900;letter-spacing:-0.02em;line-height:1.15;}',
    '.kpay149-kpi-sub{font-size:10.5px;font-weight:600;color:#cbd5e1;display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;}',
    '.kpay149-pbar{width:100%;height:7px;background:rgba(255,255,255,0.16);border-radius:99px;overflow:hidden;margin-top:2px;}',
    '.kpay149-pfill{height:100%;border-radius:99px;transition:width 0.35s ease;}',

    '.kpay149-strip-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;}',
    '.kpay149-card{background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:14px 16px;box-shadow:0 4px 14px rgba(15,23,42,0.05);display:flex;flex-direction:column;gap:10px;}',
    '.kpay149-card-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;}',
    '.kpay149-card-title{font-size:14px;font-weight:900;color:#0f172a;display:flex;align-items:center;gap:6px;}',
    '.kpay149-brand-mini{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:10px 12px;cursor:pointer;transition:0.15s;display:flex;flex-direction:column;gap:6px;}',
    '.kpay149-brand-mini:hover{border-color:#4f46e5;background:#eef2ff;}',
    '.kpay149-brand-mini.is-active{border-color:#10b981;background:#ecfdf5;box-shadow:0 3px 10px rgba(16,185,129,0.16);}',

    '.kpay149-slab-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}',
    '.kpay149-slab-box{border-radius:10px;padding:9px 11px;display:flex;flex-direction:column;gap:3px;border:1px solid #e2e8f0;}',
    '.kpay149-or-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;}',

    '.kpay149-charts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(450px,1fr));gap:14px;}',
    '.kpay149-chart-card{background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:14px 16px;box-shadow:0 5px 16px rgba(15,23,42,0.05);display:flex;flex-direction:column;gap:8px;}',
    '.kpay149-chart-wrap{position:relative;width:100%;height:285px;}',
    '.kpay149-chart-wrap-lg{position:relative;width:100%;height:310px;}',
    '.kpay149-exp-btn{background:#f1f5f9;color:#334155;border:1px solid #cbd5e1;border-radius:6px;padding:3px 8px;font-size:10.5px;font-weight:800;cursor:pointer;}',
    '.kpay149-exp-btn:hover{background:#4f46e5;color:#fff;border-color:#4f46e5;}',

    '.kpay149-pill-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;}',
    '.kpay149-pill{padding:5px 10px;border-radius:99px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11px;font-weight:800;cursor:pointer;transition:0.15s;}',
    '.kpay149-pill:hover{border-color:#4f46e5;color:#312e81;}',
    '.kpay149-pill.is-on{background:#0f172a;color:#fff;border-color:#0f172a;}',
    '.kpay149-pill.is-red.is-on{background:#dc2626;border-color:#b91c1c;}',
    '.kpay149-pill.is-amber.is-on{background:#d97706;border-color:#b45309;}',
    '.kpay149-pill.is-green.is-on{background:#059669;border-color:#047857;}',

    '.kpay149-risk{display:inline-flex;align-items:center;gap:3px;padding:2px 7px;border-radius:6px;font-size:10px;font-weight:900;white-space:nowrap;}',
    '.kpay149-r-crit{background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;}',
    '.kpay149-r-zero{background:#ffedd5;color:#c2410c;border:1px solid #fdba74;}',
    '.kpay149-r-part{background:#fef3c7;color:#92400e;border:1px solid #fcd34d;}',
    '.kpay149-r-done{background:#dcfce7;color:#15803d;border:1px solid #86efac;}',
    '.kpay149-r-mon{background:#f1f5f9;color:#475569;border:1px solid #cbd5e1;}',

    '.kpay149-dtype-tag{display:inline-block;padding:1px 6px;border-radius:4px;font-size:10px;font-weight:800;}',
    '.kpay149-dt-sor{background:#ede9fe;color:#5b21b6;border:1px solid #c4b5fd;}',
    '.kpay149-dt-or{background:#e0f2fe;color:#0369a1;border:1px solid #7dd3fc;}',

    '.kpay149-mini-bar{width:64px;height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;display:inline-block;vertical-align:middle;margin-left:5px;}',
    '.kpay149-mini-fill{height:100%;border-radius:99px;}',

    '.kpay149-wa-btn{display:inline-flex;align-items:center;gap:4px;background:#16a34a;color:#fff;border:none;border-radius:6px;padding:3px 8px;font-size:10.5px;font-weight:800;cursor:pointer;text-decoration:none;white-space:nowrap;}',
    '.kpay149-wa-btn:hover{background:#15803d;}',
    '.kpay149-party-link{background:none;border:none;padding:0;color:#0f172a;font-weight:800;font-size:12px;cursor:pointer;text-align:left;}',
    '.kpay149-party-link:hover{color:#4f46e5;text-decoration:underline;}',
    '.kpay149-mgr-row{cursor:pointer;}',
    '.kpay149-mgr-row:hover td{background:#eef2ff !important;}',
    '.kpay149-mgr-row.is-sel td{background:#dbeafe !important;font-weight:700;}',

    '.kpay149-fs-table{position:fixed !important;inset:0 !important;z-index:99992 !important;border-radius:0 !important;margin:0 !important;height:100vh !important;overflow:hidden !important;display:flex !important;flex-direction:column !important;}',
    '.kpay149-fs-table .table-scroll{flex:1 !important;max-height:none !important;}',

    '@media (max-width:768px){.kpay149-charts-grid{grid-template-columns:1fr !important;}.kpay149-slab-row{grid-template-columns:1fr !important;}}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoPayCollDashCssV16149';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var BRAND_COLORS = { 'ARROW': '#4f46e5', 'FLYING MACHINE': '#0ea5e9', 'BENSHERMAN': '#f59e0b' };

  var STATE = {
    brandScope: 'ACTIVE',
    subView: 'FULL',
    statusFilter: 'ALL',
    managerFilter: 'ALL',
    searchQ: '',
    sortBy: 'BAL_DESC',
    tableFullscreen: false,
    modalParty: null,
    expandChart: null
  };

  var CHARTS = [];

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function fmtI(n) { return '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN'); }
  function fmtS(n) {
    var v = Number(n) || 0, a = Math.abs(v), sg = v < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + ' Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(2) + ' L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + ' K';
    return sg + '₹' + Math.round(a);
  }
  function fmtPct(n) { return (isFinite(n) ? Number(n) : 0).toFixed(1) + '%'; }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function daysInMon(y, m1) { return new Date(y, m1, 0).getDate(); }
  function achColor(pct) { return pct >= 80 ? '#10b981' : (pct >= 45 ? '#f59e0b' : '#ef4444'); }

  function destroyCharts() {
    for (var i = 0; i < CHARTS.length; i++) {
      try { CHARTS[i].destroy(); } catch (e) {}
    }
    CHARTS = [];
  }

  function isPaymentModeActive() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD || typeof ACTIVE_LINK === 'undefined' || !ACTIVE_LINK) return false;
    if (document.getElementById('viewerPinInp')) return false;
    if (typeof ACTIVE_DATA_TYPE === 'undefined' || String(ACTIVE_DATA_TYPE).toUpperCase() !== 'PAYMENT_COLL') return false;
    return true;
  }

  function getPayBrandsList() {
    var set = new Set();
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && Array.isArray(ACTIVE_LINK.brands)) {
      ACTIVE_LINK.brands.forEach(function(b) { if (b) set.add(normUp(b)); });
    }
    if (LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.PAYMENT_COLL) {
      Object.keys(LIVE_PAYLOAD.datasets.PAYMENT_COLL).forEach(function(b) { if (b) set.add(normUp(b)); });
    }
    var arr = Array.from(set);
    return arr.length ? arr : ['ARROW', 'FLYING MACHINE', 'BENSHERMAN'];
  }

  function getPayBucketForBrand(brand) {
    if (!LIVE_PAYLOAD || !LIVE_PAYLOAD.datasets || !LIVE_PAYLOAD.datasets.PAYMENT_COLL) return {};
    var ds = LIVE_PAYLOAD.datasets.PAYMENT_COLL;
    if (ds[brand]) return ds[brand];
    var bUp = normUp(brand);
    var ks = Object.keys(ds);
    for (var i = 0; i < ks.length; i++) {
      if (normUp(ks[i]) === bUp) return ds[ks[i]] || {};
    }
    return {};
  }

  function extractStorePayRow(st, brand) {
    var pm = (st && st.ptMeta && typeof st.ptMeta === 'object') ? st.ptMeta : {};
    var coll = Math.round(Number(pm.collection !== undefined ? pm.collection : (st.net || 0)) || 0);
    var target = Math.round(Number(pm.target !== undefined ? pm.target : (st.mrp || 0)) || 0);
    var os = Math.round(Number(pm.os || 0) || 0);
    var plus60 = Math.round(Number(pm.plus60 || 0) || 0);
    var s1 = Math.round(Number(pm.slab1_10 || 0) || 0);
    var s2 = Math.round(Number(pm.slab11_20 || 0) || 0);
    var s3 = Math.round(Number(pm.slab21_31 || 0) || 0);
    var doorType = normUp(pm.doorType || 'OR') || 'OR';
    var dayMap = (pm.dayMap && typeof pm.dayMap === 'object') ? pm.dayMap : {};
    var bal = Math.max(0, target - coll);
    var ach = target > 0 ? ((coll / target) * 100) : (coll > 0 ? 100 : 0);
    var p60Pct = os > 0 ? ((plus60 / os) * 100) : 0;

    var lastPayDay = 0;
    Object.keys(dayMap).forEach(function(dk) {
      var d = parseInt(dk, 10);
      if (d > lastPayDay && (Number(dayMap[dk]) || 0) > 0) lastPayDay = d;
    });
    if (!lastPayDay) {
      if (s3 > 0) lastPayDay = 25;
      else if (s2 > 0) lastPayDay = 15;
      else if (s1 > 0) lastPayDay = 5;
    }

    var status = 'NO_TARGET';
    if (target > 0) {
      if (coll >= target * 0.995) status = 'ACHIEVED';
      else if (coll > 0) status = 'PARTIAL';
      else status = 'ZERO';
    } else if (coll > 0) {
      status = 'ACHIEVED';
    }

    var risk = 'MONITOR';
    if ((target > 0 && coll <= 0 && plus60 > 0) || (plus60 >= 500000 && ach < 50)) risk = 'CRITICAL';
    else if (target > 0 && coll <= 0) risk = 'ZERO';
    else if (target > 0 && ach < 99.5) risk = 'PARTIAL';
    else if (target > 0 && ach >= 99.5) risk = 'DONE';

    return {
      party: String(st.party || 'UNKNOWN').trim(),
      brand: brand,
      manager: String(st.manager || 'Unassigned').trim() || 'Unassigned',
      doorType: doorType,
      os: os, plus60: plus60, p60Pct: p60Pct,
      target: target, collection: coll, balance: bal, ach: ach,
      s1: s1, s2: s2, s3: s3, dayMap: dayMap, lastPayDay: lastPayDay,
      status: status, risk: risk
    };
  }

  function collectPaymentDashboardData() {
    var allBrands = getPayBrandsList();
    var activeBrand = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? normUp(ACTIVE_BRAND) : allBrands[0];
    var activeMonth = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    var targetBrands = (STATE.brandScope === 'ALL') ? allBrands : [activeBrand];

    var brandCards = allBrands.map(function(br) {
      var bPeriods = getPayBucketForBrand(br);
      var po = activeMonth ? bPeriods[activeMonth] : null;
      if (!po && activeMonth === '') {
        var availK = Object.keys(bPeriods).filter(function(k) { return k.indexOf('FULL_FY::') !== 0; });
        if (availK.length > 0) po = bPeriods[availK[0]];
      }
      var bRow = { brand: br, doors: 0, paidDoors: 0, target: 0, coll: 0, bal: 0, os: 0, plus60: 0, ach: 0, hasPeriod: !!po };
      if (po && Array.isArray(po.stores)) {
        po.stores.forEach(function(st) {
          var r = extractStorePayRow(st, br);
          bRow.doors++;
          if (r.collection > 0) bRow.paidDoors++;
          bRow.target += r.target; bRow.coll += r.collection; bRow.bal += r.balance;
          bRow.os += r.os; bRow.plus60 += r.plus60;
        });
        bRow.ach = bRow.target > 0 ? ((bRow.coll / bRow.target) * 100) : 0;
      }
      return bRow;
    });

    var rows = [];
    var dayTotals = {};
    var hasExactDays = false;

    targetBrands.forEach(function(br) {
      var bPeriods = getPayBucketForBrand(br);
      var po = activeMonth ? bPeriods[activeMonth] : null;
      if (!po || !Array.isArray(po.stores)) return;
      po.stores.forEach(function(st) {
        var r = extractStorePayRow(st, br);
        rows.push(r);
        Object.keys(r.dayMap).forEach(function(dk) {
          var v = Number(r.dayMap[dk]) || 0;
          if (v !== 0) {
            hasExactDays = true;
            dayTotals[dk] = (dayTotals[dk] || 0) + v;
          }
        });
      });
    });

    var tot = {
      doors: rows.length, targetDoors: 0, paidDoors: 0, zeroDoors: 0, achDoors: 0, partialDoors: 0, risk60Doors: 0,
      target: 0, coll: 0, bal: 0, os: 0, plus60: 0, s1: 0, s2: 0, s3: 0
    };
    var mgrMap = {};
    var dtMap = {};
    var statusMix = {
      ACHIEVED: { cnt: 0, val: 0 },
      PARTIAL:  { cnt: 0, val: 0 },
      ZERO:     { cnt: 0, val: 0 },
      NO_TARGET:{ cnt: 0, val: 0 }
    };

    rows.forEach(function(r) {
      tot.target += r.target; tot.coll += r.collection; tot.bal += r.balance;
      tot.os += r.os; tot.plus60 += r.plus60;
      tot.s1 += r.s1; tot.s2 += r.s2; tot.s3 += r.s3;
      if (r.target > 0) tot.targetDoors++;
      if (r.collection > 0) tot.paidDoors++;
      if (r.status === 'ZERO') tot.zeroDoors++;
      if (r.status === 'ACHIEVED') tot.achDoors++;
      if (r.status === 'PARTIAL') tot.partialDoors++;
      if (r.plus60 > 0) tot.risk60Doors++;

      statusMix[r.status].cnt++;
      statusMix[r.status].val += (r.status === 'ZERO' ? r.target : (r.collection || r.os));

      var mk = normUp(r.manager);
      if (!mgrMap[mk]) {
        mgrMap[mk] = { manager: r.manager, doors: 0, paidDoors: 0, zeroDoors: 0, target: 0, coll: 0, bal: 0, os: 0, plus60: 0, s1: 0, s2: 0, s3: 0 };
      }
      var mg = mgrMap[mk];
      mg.doors++;
      if (r.collection > 0) mg.paidDoors++;
      if (r.status === 'ZERO') mg.zeroDoors++;
      mg.target += r.target; mg.coll += r.collection; mg.bal += r.balance;
      mg.os += r.os; mg.plus60 += r.plus60;
      mg.s1 += r.s1; mg.s2 += r.s2; mg.s3 += r.s3;

      var dk = r.doorType || 'OR';
      if (!dtMap[dk]) dtMap[dk] = { type: dk, doors: 0, target: 0, coll: 0, bal: 0, os: 0, plus60: 0 };
      dtMap[dk].doors++; dtMap[dk].target += r.target; dtMap[dk].coll += r.collection;
      dtMap[dk].bal += r.balance; dtMap[dk].os += r.os; dtMap[dk].plus60 += r.plus60;
    });

    tot.ach = tot.target > 0 ? ((tot.coll / tot.target) * 100) : 0;
    tot.pct60ofOS = tot.os > 0 ? ((tot.plus60 / tot.os) * 100) : 0;
    tot.osRecPct = tot.os > 0 ? ((tot.coll / tot.os) * 100) : 0;

    var now = new Date();
    var pMeta = parseMon(activeMonth);
    var totalDays = pMeta ? daysInMon(pMeta.year, pMeta.monNum) : 30;
    var isPastMon = !!(pMeta && ((pMeta.year < now.getFullYear()) || (pMeta.year === now.getFullYear() && pMeta.monNum < (now.getMonth() + 1))));
    var maxDayPaid = 0;
    Object.keys(dayTotals).forEach(function(dk) {
      var d = parseInt(dk, 10);
      if (d > maxDayPaid && dayTotals[dk] > 0) maxDayPaid = d;
    });
    var elapsedDays = isPastMon ? totalDays : (maxDayPaid > 0 ? maxDayPaid : Math.max(1, Math.min(now.getDate(), totalDays)));
    var remDays = Math.max(0, totalDays - elapsedDays);
    var dailyAvg = tot.coll / Math.max(1, elapsedDays);
    var projectedClosing = isPastMon ? tot.coll : (dailyAvg * totalDays);
    var projectedAch = tot.target > 0 ? ((projectedClosing / tot.target) * 100) : 0;
    var reqDailyRate = remDays > 0 ? (tot.bal / remDays) : tot.bal;

    var monthTrendMap = {};
    targetBrands.forEach(function(br) {
      var bPeriods = getPayBucketForBrand(br);
      Object.keys(bPeriods).forEach(function(pk) {
        if (pk.indexOf('FULL_FY::') === 0 || !parseMon(pk)) return;
        var po = bPeriods[pk];
        if (!po || !Array.isArray(po.stores)) return;
        if (!monthTrendMap[pk]) monthTrendMap[pk] = { month: pk, target: 0, coll: 0, os: 0, plus60: 0 };
        po.stores.forEach(function(st) {
          var r = extractStorePayRow(st, br);
          monthTrendMap[pk].target += r.target;
          monthTrendMap[pk].coll += r.collection;
          monthTrendMap[pk].os += r.os;
          monthTrendMap[pk].plus60 += r.plus60;
        });
      });
    });
    var monthTrend = Object.values(monthTrendMap).sort(function(a, b) {
      var pa = parseMon(a.month), pb = parseMon(b.month);
      return (pa.year * 100 + pa.monNum) - (pb.year * 100 + pb.monNum);
    }).map(function(x) {
      x.ach = x.target > 0 ? Number(((x.coll / x.target) * 100).toFixed(1)) : 0;
      return x;
    });

    var managers = Object.values(mgrMap).map(function(m) {
      m.ach = m.target > 0 ? ((m.coll / m.target) * 100) : 0;
      m.p60Pct = m.os > 0 ? ((m.plus60 / m.os) * 100) : 0;
      return m;
    }).sort(function(a, b) { return (b.bal - a.bal) || (b.target - a.target); });

    var doorTypes = Object.values(dtMap).map(function(d) {
      d.ach = d.target > 0 ? ((d.coll / d.target) * 100) : 0;
      return d;
    }).sort(function(a, b) { return b.target - a.target; });

    return {
      allBrands: allBrands, activeBrand: activeBrand, activeMonth: activeMonth,
      brandCards: brandCards, rows: rows, tot: tot, managers: managers,
      doorTypes: doorTypes, statusMix: statusMix, dayTotals: dayTotals,
      hasExactDays: hasExactDays,
      pace: { totalDays: totalDays, elapsedDays: elapsedDays, remDays: remDays, dailyAvg: dailyAvg, projectedClosing: projectedClosing, projectedAch: projectedAch, reqDailyRate: reqDailyRate, isPastMon: isPastMon },
      monthTrend: monthTrend
    };
  }

  function buildHeroAndSummaryHtml(D) {
    var t = D.tot, pc = D.pace;
    var scopeTitle = (STATE.brandScope === 'ALL') ? ('ALL BRANDS (' + D.allBrands.join(' + ') + ')') : D.activeBrand;
    var periodNice = (typeof getPeriodDisplayLabel === 'function') ? getPeriodDisplayLabel(D.activeMonth) : D.activeMonth;
    var achCol = achColor(t.ach);
    var effSub = (typeof VIEW_MODE !== 'undefined' && VIEW_MODE === 'GRAPHS') ? 'GRAPHS' : STATE.subView;

    var brandCardsHtml = D.brandCards.map(function(bc) {
      var isAct = (STATE.brandScope === 'ACTIVE' && bc.brand === D.activeBrand);
      var col = achColor(bc.ach);
      return '<div class="kpay149-brand-mini' + (isAct ? ' is-active' : '') + '" data-kpay149-pick-brand="' + esc(bc.brand) + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<b style="font-size:12.5px;color:#0f172a;">🏷️ ' + esc(bc.brand) + '</b>' +
          '<span style="background:' + col + ';color:#fff;padding:2px 8px;border-radius:99px;font-size:10.5px;font-weight:900;">' + fmtPct(bc.ach) + '</span>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:11px;">' +
          '<div><span style="color:#64748b;font-size:9.5px;display:block;font-weight:700;">TARGET</span><b>' + fmtS(bc.target) + '</b></div>' +
          '<div><span style="color:#64748b;font-size:9.5px;display:block;font-weight:700;">COLLECTED</span><b style="color:#059669;">' + fmtS(bc.coll) + '</b></div>' +
          '<div><span style="color:#64748b;font-size:9.5px;display:block;font-weight:700;">BALANCE</span><b style="color:#dc2626;">' + fmtS(bc.bal) + '</b></div>' +
        '</div>' +
        '<div style="font-size:10px;color:#475569;display:flex;justify-content:space-between;border-top:1px dashed #cbd5e1;padding-top:4px;">' +
          '<span>O/S: <b>' + fmtS(bc.os) + '</b></span>' +
          '<span style="color:#b91c1c;">60+: <b>' + fmtS(bc.plus60) + '</b></span>' +
          '<span>Paid: <b>' + bc.paidDoors + '/' + bc.doors + '</b></span>' +
        '</div>' +
      '</div>';
    }).join('');

    var totSlab = (t.s1 + t.s2 + t.s3) || 1;
    var p1 = ((t.s1 / totSlab) * 100).toFixed(1), p2 = ((t.s2 / totSlab) * 100).toFixed(1), p3 = ((t.s3 / totSlab) * 100).toFixed(1);

    var orHtml = D.doorTypes.map(function(d) {
      var c = achColor(d.ach);
      return '<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:4px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span class="kpay149-dtype-tag ' + (d.type === 'SOR' ? 'kpay149-dt-sor' : 'kpay149-dt-or') + '">' + esc(d.type) + ' DOORS (' + d.doors + ')</span>' +
          '<b style="font-size:11.5px;color:' + c + ';">' + fmtPct(d.ach) + '</b>' +
        '</div>' +
        '<div style="font-size:11px;display:flex;justify-content:space-between;"><span>Tgt: <b>' + fmtS(d.target) + '</b></span><span style="color:#059669;">Coll: <b>' + fmtS(d.coll) + '</b></span></div>' +
        '<div style="font-size:10.5px;color:#64748b;display:flex;justify-content:space-between;"><span>O/S: <b>' + fmtS(d.os) + '</b></span><span style="color:#dc2626;">60+: <b>' + fmtS(d.plus60) + '</b></span></div>' +
      '</div>';
    }).join('');

    return '' +
      '<div class="kpay149-hero">' +
        '<div class="kpay149-hero-top">' +
          '<div>' +
            '<div style="font-size:17px;font-weight:900;letter-spacing:-0.01em;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span>💳 PAYMENT COLLECTION COMMAND CENTER — ' + esc(scopeTitle) + '</span>' +
              '<span class="kpay149-badge" style="background:#10b981;color:#fff;">' + esc(periodNice) + '</span>' +
              '<span class="kpay149-badge" style="background:rgba(255,255,255,0.16);color:#fde68a;">' + t.paidDoors + ' / ' + t.doors + ' Doors Paid</span>' +
            '</div>' +
            '<div style="font-size:11.5px;color:#cbd5e1;margin-top:3px;">Recovery Focus: Target vs Collection, 60+ Critical Overdue, Slab Rhythm &amp; Daily Follow-Up Sheet</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
            '<div class="kpay149-scope-bar">' +
              '<button type="button" class="kpay149-scope-btn' + (STATE.brandScope === 'ACTIVE' ? ' is-on' : '') + '" data-kpay149-bscope="ACTIVE">🏷️ ' + esc(D.activeBrand) + '</button>' +
              '<button type="button" class="kpay149-scope-btn' + (STATE.brandScope === 'ALL' ? ' is-on' : '') + '" data-kpay149-bscope="ALL">🌐 All Brands Combined</button>' +
            '</div>' +
            '<div class="kpay149-scope-bar">' +
              '<button type="button" class="kpay149-scope-btn' + (effSub === 'FULL' ? ' is-on' : '') + '" data-kpay149-subview="FULL">📊 Full</button>' +
              '<button type="button" class="kpay149-scope-btn' + (effSub === 'GRAPHS' ? ' is-on' : '') + '" data-kpay149-subview="GRAPHS">📈 Graphs</button>' +
              '<button type="button" class="kpay149-scope-btn' + (effSub === 'TABLE' ? ' is-on' : '') + '" data-kpay149-subview="TABLE">📋 Calling Sheet</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="kpay149-kpi-grid">' +
          '<div class="kpay149-kpi">' +
            '<div class="kpay149-kpi-lbl"><span>🎯 PAYMENT TARGET</span><span>' + t.targetDoors + ' Doors</span></div>' +
            '<div class="kpay149-kpi-val" style="color:#ffffff;">' + fmtI(t.target) + '</div>' +
            '<div class="kpay149-kpi-sub"><span>' + fmtS(t.target) + '</span><span>100%+ Done: <b style="color:#6ee7b7;">' + t.achDoors + '</b></span></div>' +
          '</div>' +

          '<div class="kpay149-kpi" style="border-color:rgba(16,185,129,0.55);background:rgba(16,185,129,0.12);">' +
            '<div class="kpay149-kpi-lbl"><span>💰 TOTAL COLLECTED</span><span style="color:' + achCol + ';font-size:12px;">' + fmtPct(t.ach) + '</span></div>' +
            '<div class="kpay149-kpi-val" style="color:#34d399;">' + fmtI(t.coll) + '</div>' +
            '<div class="kpay149-pbar"><div class="kpay149-pfill" style="width:' + Math.min(100, t.ach).toFixed(1) + '%;background:' + achCol + ';"></div></div>' +
            '<div class="kpay149-kpi-sub"><span>' + fmtS(t.coll) + '</span><span>Paid Doors: <b>' + t.paidDoors + '</b></span></div>' +
          '</div>' +

          '<div class="kpay149-kpi is-click" data-kpay149-qfilter="ZERO" title="Click to filter Zero-Collection pending doors" style="border-color:rgba(251,146,60,0.55);background:rgba(249,115,22,0.12);">' +
            '<div class="kpay149-kpi-lbl"><span>⏳ BALANCE TO COLLECT</span><span style="color:#fdba74;">' + t.zeroDoors + ' Zero Paid</span></div>' +
            '<div class="kpay149-kpi-val" style="color:#fb923c;">' + fmtI(t.bal) + '</div>' +
            '<div class="kpay149-kpi-sub"><span>Need/Day: <b style="color:#fde68a;">' + fmtS(pc.reqDailyRate) + '</b></span><span>' + pc.remDays + 'd left</span></div>' +
          '</div>' +

          '<div class="kpay149-kpi">' +
            '<div class="kpay149-kpi-lbl"><span>🏦 TOTAL OUTSTANDING (O/S)</span><span>Rec: ' + fmtPct(t.osRecPct) + '</span></div>' +
            '<div class="kpay149-kpi-val" style="color:#38bdf8;">' + fmtI(t.os) + '</div>' +
            '<div class="kpay149-kpi-sub"><span>' + fmtS(t.os) + '</span><span>' + (t.os === 0 ? 'Re-push with v16.149-IDX' : 'Active Ledger O/S') + '</span></div>' +
          '</div>' +

          '<div class="kpay149-kpi is-click" data-kpay149-qfilter="OVERDUE60" title="Click to filter 60+ Days Critical Overdue parties" style="border-color:rgba(248,113,113,0.65);background:rgba(239,68,68,0.15);">' +
            '<div class="kpay149-kpi-lbl"><span>🚨 60+ DAYS OVERDUE</span><span style="color:#fca5a5;">' + t.risk60Doors + ' Doors</span></div>' +
            '<div class="kpay149-kpi-val" style="color:#fb7185;">' + fmtI(t.plus60) + '</div>' +
            '<div class="kpay149-kpi-sub"><span>' + fmtS(t.plus60) + '</span><span>' + (t.os > 0 ? (fmtPct(t.pct60ofOS) + ' of O/S') : 'Critical Priority') + '</span></div>' +
          '</div>' +

          '<div class="kpay149-kpi" style="border-color:rgba(167,139,250,0.5);background:rgba(99,102,241,0.14);">' +
            '<div class="kpay149-kpi-lbl"><span>⚡ PACE &amp; PROJECTION</span><span>Day ' + pc.elapsedDays + '/' + pc.totalDays + '</span></div>' +
            '<div class="kpay149-kpi-val" style="color:#c4b5fd;">' + fmtS(pc.projectedClosing) + '</div>' +
            '<div class="kpay149-kpi-sub"><span>Avg/Day: <b style="color:#fff;">' + fmtS(pc.dailyAvg) + '</b></span><span>Est Ach: <b style="color:' + achColor(pc.projectedAch) + ';">' + fmtPct(pc.projectedAch) + '</b></span></div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="kpay149-card">' +
        '<div class="kpay149-card-head">' +
          '<div class="kpay149-card-title">🏷️ Brand-Wise Payment Recovery Snapshot (' + esc(periodNice) + ')</div>' +
          '<span style="font-size:11px;color:#64748b;font-weight:700;">Click any brand card to switch focus</span>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">' + brandCardsHtml + '</div>' +
      '</div>' +

      '<div class="kpay149-strip-grid">' +
        '<div class="kpay149-card">' +
          '<div class="kpay149-card-head">' +
            '<div class="kpay149-card-title">📅 Collection Rhythm (Date Slabs)</div>' +
            '<span style="font-size:11px;color:#475569;font-weight:700;">Total Slab Coll: <b>' + fmtI(t.s1 + t.s2 + t.s3) + '</b></span>' +
          '</div>' +
          '<div class="kpay149-slab-row">' +
            '<div class="kpay149-slab-box" style="background:#eff6ff;border-color:#bfdbfe;"><span style="font-size:10px;font-weight:800;color:#1d4ed8;">1 – 10 DATE SLAB</span><b style="font-size:15px;color:#1e3a8a;">' + fmtI(t.s1) + '</b><span style="font-size:10.5px;color:#2563eb;font-weight:700;">' + p1 + '% share</span></div>' +
            '<div class="kpay149-slab-box" style="background:#f5f3ff;border-color:#ddd6fe;"><span style="font-size:10px;font-weight:800;color:#6d28d9;">11 – 20 DATE SLAB</span><b style="font-size:15px;color:#4c1d95;">' + fmtI(t.s2) + '</b><span style="font-size:10.5px;color:#7c3aed;font-weight:700;">' + p2 + '% share</span></div>' +
            '<div class="kpay149-slab-box" style="background:#ecfdf5;border-color:#a7f3d0;"><span style="font-size:10px;font-weight:800;color:#047857;">21 – END SLAB</span><b style="font-size:15px;color:#064e3b;">' + fmtI(t.s3) + '</b><span style="font-size:10.5px;color:#059669;font-weight:700;">' + p3 + '% share</span></div>' +
          '</div>' +
        '</div>' +

        '<div class="kpay149-card">' +
          '<div class="kpay149-card-head">' +
            '<div class="kpay149-card-title">🏬 Channel / Door Type Breakdown (OR vs SOR)</div>' +
            '<span style="font-size:11px;color:#475569;font-weight:700;">' + D.doorTypes.length + ' Type(s)</span>' +
          '</div>' +
          '<div class="kpay149-or-grid">' + (orHtml || '<span style="font-size:12px;color:#64748b;">No door type data.</span>') + '</div>' +
        '</div>' +
      '</div>';
  }

  function buildChartsSectionHtml(D) {
    var dailyTitle = D.hasExactDays
      ? '📈 1. Daily Collection Bars + Cumulative Trend Line vs Target Pace'
      : '📈 1. Date-Slab Collection Bars + Cumulative Trend Line vs Target';
    return '' +
      '<div class="kpay149-charts-grid">' +
        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">' + dailyTitle + '</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartDaily" data-title="' + esc(dailyTitle) + '">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap-lg"><canvas id="kpayChartDaily"></canvas></div>' +
        '</div>' +

        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">🗓️ 2. Month-Wise Target vs Collection &amp; Ach % Trend Line</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartMonthly" data-title="Month-Wise Target vs Collection & Ach % Trend">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap-lg"><canvas id="kpayChartMonthly"></canvas></div>' +
        '</div>' +

        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">👨‍💼 3. Cluster / Manager-Wise Target vs Collected &amp; Ach %</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartMgr" data-title="Manager-Wise Payment Performance">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap"><canvas id="kpayChartMgr"></canvas></div>' +
        '</div>' +

        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">🏷️ 4. Brand-Wise Recovery Comparison (ARROW • FM • BENSHERMAN)</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartBrand" data-title="Brand-Wise Payment Comparison">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap"><canvas id="kpayChartBrand"></canvas></div>' +
        '</div>' +

        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">🚨 5. Top 10 Highest Pending Balance / 60+ Overdue Parties</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartTopRisk" data-title="Top 10 Pending / 60+ Overdue Parties">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap"><canvas id="kpayChartTopRisk"></canvas></div>' +
        '</div>' +

        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">🍩 6. Recovery Health Mix (Door Status Breakdown)</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartMix" data-title="Recovery Health Mix">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap"><canvas id="kpayChartMix"></canvas></div>' +
        '</div>' +
      '</div>';
  }

  function mountAllSixCharts(D) {
    destroyCharts();
    if (typeof Chart === 'undefined') return;

    var c1 = document.getElementById('kpayChartDaily');
    if (c1) {
      var labels1 = [], barData1 = [], cumData1 = [], paceLine1 = [];
      if (D.hasExactDays) {
        var maxD = Math.max(D.pace.elapsedDays, 18);
        var runCum = 0;
        for (var d = 1; d <= D.pace.totalDays; d++) {
          labels1.push('D' + d);
          var dv = Math.round(D.dayTotals[String(d)] || 0);
          barData1.push(dv);
          runCum += dv;
          cumData1.push(d <= maxD ? runCum : null);
          paceLine1.push(Math.round((D.tot.target / D.pace.totalDays) * d));
        }
      } else {
        labels1 = ['1–10 Date Slab', '11–20 Date Slab', '21–End Date Slab'];
        barData1 = [D.tot.s1, D.tot.s2, D.tot.s3];
        cumData1 = [D.tot.s1, D.tot.s1 + D.tot.s2, D.tot.s1 + D.tot.s2 + D.tot.s3];
        paceLine1 = [Math.round(D.tot.target * 0.33), Math.round(D.tot.target * 0.66), Math.round(D.tot.target)];
      }
      CHARTS.push(new Chart(c1.getContext('2d'), {
        data: {
          labels: labels1,
          datasets: [
            { type: 'bar', label: 'Daily / Slab Collected (₹)', data: barData1, backgroundColor: 'rgba(16,185,129,0.78)', borderRadius: 4, order: 3 },
            { type: 'line', label: 'Cumulative Collected Trend (₹)', data: cumData1, borderColor: '#4f46e5', backgroundColor: 'rgba(79,70,229,0.1)', fill: true, tension: 0.3, borderWidth: 3, pointRadius: 3, order: 1 },
            { type: 'line', label: 'Target Pace Trend (₹)', data: paceLine1, borderColor: '#f59e0b', borderDash: [6, 4], borderWidth: 2, pointRadius: 0, fill: false, order: 2 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { position: 'top', labels: { font: { size: 11, weight: '700' } } }, tooltip: { callbacks: { label: function(ctx) { return ctx.dataset.label + ': ' + fmtI(ctx.parsed.y); } } } },
          scales: { y: { beginAtZero: true, ticks: { callback: function(v) { return fmtS(v); } } } }
        }
      }));
    }

    var c2 = document.getElementById('kpayChartMonthly');
    if (c2) {
      var mt = D.monthTrend || [];
      CHARTS.push(new Chart(c2.getContext('2d'), {
        data: {
          labels: mt.map(function(x) { return x.month; }),
          datasets: [
            { type: 'bar', label: 'Payment Target (₹)', data: mt.map(function(x) { return x.target; }), backgroundColor: 'rgba(99,102,241,0.75)', borderRadius: 5, yAxisID: 'yVal', order: 3 },
            { type: 'bar', label: 'Collected (₹)', data: mt.map(function(x) { return x.coll; }), backgroundColor: 'rgba(16,185,129,0.85)', borderRadius: 5, yAxisID: 'yVal', order: 2 },
            { type: 'line', label: 'Achievement % Trend', data: mt.map(function(x) { return x.ach; }), borderColor: '#e11d48', backgroundColor: '#e11d48', borderWidth: 2.8, tension: 0.3, pointRadius: 4, yAxisID: 'yPct', order: 1 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { font: { size: 11, weight: '700' } } },
            tooltip: { callbacks: { label: function(ctx) { return ctx.dataset.yAxisID === 'yPct' ? (ctx.dataset.label + ': ' + ctx.parsed.y + '%') : (ctx.dataset.label + ': ' + fmtI(ctx.parsed.y)); } } }
          },
          scales: {
            yVal: { type: 'linear', position: 'left', beginAtZero: true, ticks: { callback: function(v) { return fmtS(v); } } },
            yPct: { type: 'linear', position: 'right', beginAtZero: true, grid: { drawOnChartArea: false }, ticks: { callback: function(v) { return v + '%'; } } }
          }
        }
      }));
    }

    var c3 = document.getElementById('kpayChartMgr');
    if (c3) {
      var mgrs = D.managers || [];
      CHARTS.push(new Chart(c3.getContext('2d'), {
        data: {
          labels: mgrs.map(function(m) { return m.manager; }),
          datasets: [
            { type: 'bar', label: 'Target (₹)', data: mgrs.map(function(m) { return m.target; }), backgroundColor: 'rgba(79,70,229,0.78)', borderRadius: 5, yAxisID: 'yV' },
            { type: 'bar', label: 'Collected (₹)', data: mgrs.map(function(m) { return m.coll; }), backgroundColor: 'rgba(16,185,129,0.85)', borderRadius: 5, yAxisID: 'yV' },
            { type: 'line', label: 'Ach %', data: mgrs.map(function(m) { return Number(m.ach.toFixed(1)); }), borderColor: '#f59e0b', backgroundColor: '#f59e0b', borderWidth: 2.5, pointRadius: 4, yAxisID: 'yP' }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { position: 'top' }, tooltip: { callbacks: { label: function(ctx) { return ctx.dataset.yAxisID === 'yP' ? ('Ach %: ' + ctx.parsed.y + '%') : (ctx.dataset.label + ': ' + fmtI(ctx.parsed.y)); } } } },
          scales: {
            yV: { type: 'linear', position: 'left', beginAtZero: true, ticks: { callback: function(v) { return fmtS(v); } } },
            yP: { type: 'linear', position: 'right', beginAtZero: true, grid: { drawOnChartArea: false }, ticks: { callback: function(v) { return v + '%'; } } }
          }
        }
      }));
    }

    var c4 = document.getElementById('kpayChartBrand');
    if (c4) {
      var bcs = D.brandCards || [];
      CHARTS.push(new Chart(c4.getContext('2d'), {
        type: 'bar',
        data: {
          labels: bcs.map(function(b) { return b.brand; }),
          datasets: [
            { label: 'Target (₹)', data: bcs.map(function(b) { return b.target; }), backgroundColor: 'rgba(79,70,229,0.82)', borderRadius: 5 },
            { label: 'Collected (₹)', data: bcs.map(function(b) { return b.coll; }), backgroundColor: 'rgba(16,185,129,0.88)', borderRadius: 5 },
            { label: 'Balance Due (₹)', data: bcs.map(function(b) { return b.bal; }), backgroundColor: 'rgba(249,115,22,0.82)', borderRadius: 5 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { position: 'top' }, tooltip: { callbacks: { label: function(ctx) { return ctx.dataset.label + ': ' + fmtI(ctx.parsed.y); } } } },
          scales: { y: { beginAtZero: true, ticks: { callback: function(v) { return fmtS(v); } } } }
        }
      }));
    }

    var c5 = document.getElementById('kpayChartTopRisk');
    if (c5) {
      var top10 = D.rows.slice().sort(function(a, b) { return (b.balance - a.balance) || (b.plus60 - a.plus60); }).slice(0, 10);
      CHARTS.push(new Chart(c5.getContext('2d'), {
        type: 'bar',
        data: {
          labels: top10.map(function(r) { return r.party.length > 24 ? (r.party.slice(0, 24) + '…') : r.party; }),
          datasets: [
            { label: 'Balance Target (₹)', data: top10.map(function(r) { return r.balance; }), backgroundColor: 'rgba(249,115,22,0.86)', borderRadius: 4 },
            { label: '60+ Overdue (₹)', data: top10.map(function(r) { return r.plus60; }), backgroundColor: 'rgba(220,38,38,0.75)', borderRadius: 4 }
          ]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top' },
            tooltip: { callbacks: { title: function(its) { var idx = its[0].dataIndex; return top10[idx] ? top10[idx].party : ''; }, label: function(ctx) { return ctx.dataset.label + ': ' + fmtI(ctx.parsed.x); } } }
          },
          scales: { x: { beginAtZero: true, ticks: { callback: function(v) { return fmtS(v); } } } }
        }
      }));
    }

    var c6 = document.getElementById('kpayChartMix');
    if (c6) {
      var sm = D.statusMix;
      CHARTS.push(new Chart(c6.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: [
            '100%+ Achieved (' + sm.ACHIEVED.cnt + ')',
            'Partial Paid (' + sm.PARTIAL.cnt + ')',
            'Zero Collection (' + sm.ZERO.cnt + ')',
            'No Target / O/S Only (' + sm.NO_TARGET.cnt + ')'
          ],
          datasets: [{
            data: [sm.ACHIEVED.cnt, sm.PARTIAL.cnt, sm.ZERO.cnt, sm.NO_TARGET.cnt],
            backgroundColor: ['#10b981', '#f59e0b', '#ef4444', '#94a3b8'],
            borderWidth: 2, borderColor: '#fff'
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, cutout: '55%',
          plugins: { legend: { position: 'right', labels: { boxWidth: 12, font: { size: 11, weight: '700' } } } }
        }
      }));
    }
  }

  window._kritoPayDashV16149 = {
    STATE: STATE,
    esc: esc, normUp: normUp, fmtI: fmtI, fmtS: fmtS, fmtPct: fmtPct, parseMon: parseMon, achColor: achColor,
    isPaymentModeActive: isPaymentModeActive,
    getPayBucketForBrand: getPayBucketForBrand,
    extractStorePayRow: extractStorePayRow,
    collectPaymentDashboardData: collectPaymentDashboardData,
    buildHeroAndSummaryHtml: buildHeroAndSummaryHtml,
    buildChartsSectionHtml: buildChartsSectionHtml,
    mountAllSixCharts: mountAllSixCharts,
    destroyCharts: destroyCharts,
    BRAND_COLORS: BRAND_COLORS
  };
})();

/* ===== BLOCK S105_installPaymentCollectionDashboardPartBV16149 ===== */
(function installPaymentCollectionDashboardPartBV16149() {
  if (window._kritoV16149PayDashPartBInstalled) return;
  window._kritoV16149PayDashPartBInstalled = true;

  var P = window._kritoPayDashV16149;
  if (!P) return;

  var STATE = P.STATE;
  var esc = P.esc, normUp = P.normUp, fmtI = P.fmtI, fmtS = P.fmtS, fmtPct = P.fmtPct, parseMon = P.parseMon, achColor = P.achColor;

  var LAST_DATA_149 = null;
  var MODAL_CHART_149 = null;

  var modalRoot = document.getElementById('kritoPayModalRootV16149');
  if (!modalRoot) {
    modalRoot = document.createElement('div');
    modalRoot.id = 'kritoPayModalRootV16149';
    document.body.appendChild(modalRoot);
  }

  function destroyModalChart() {
    if (MODAL_CHART_149) {
      try { MODAL_CHART_149.destroy(); } catch (e) {}
      MODAL_CHART_149 = null;
    }
  }

  function riskBadgeHtml(risk) {
    if (risk === 'CRITICAL') return '<span class="kpay149-risk kpay149-r-crit">🚨 CRITICAL</span>';
    if (risk === 'ZERO') return '<span class="kpay149-risk kpay149-r-zero">🔴 ZERO PAID</span>';
    if (risk === 'PARTIAL') return '<span class="kpay149-risk kpay149-r-part">🟡 PARTIAL</span>';
    if (risk === 'DONE') return '<span class="kpay149-risk kpay149-r-done">🟢 ACHIEVED</span>';
    return '<span class="kpay149-risk kpay149-r-mon">⚪ O/S ONLY</span>';
  }

  function buildWhatsAppUrl(r, activeMonth) {
    var msg = 'Namaste ' + r.party + ' ji,\n\n' +
      'Payment Follow-Up (' + r.brand + ' — ' + (activeMonth || 'Current Month') + '):\n' +
      '• Payment Target: ' + fmtI(r.target) + '\n' +
      '• Received Till Date: ' + fmtI(r.collection) + ' (' + fmtPct(r.ach) + ')\n' +
      '• Balance Target Due: ' + fmtI(r.balance) + '\n' +
      (r.os > 0 ? ('• Total O/S: ' + fmtI(r.os) + '\n') : '') +
      (r.plus60 > 0 ? ('• 60+ Days Overdue: ' + fmtI(r.plus60) + '\n') : '') +
      '\nPlease release the pending payment at the earliest and share UTR/details. Thank you!';
    return 'https://wa.me/?text=' + encodeURIComponent(msg);
  }

  function buildManagerTableHtml(D) {
    var mgrs = D.managers || [];
    var t = D.tot;
    var rowsHtml = mgrs.map(function(m) {
      var isSel = (STATE.managerFilter !== 'ALL' && normUp(STATE.managerFilter) === normUp(m.manager));
      var col = achColor(m.ach);
      return '<tr class="kpay149-mgr-row' + (isSel ? ' is-sel' : '') + '" data-kpay149-mgr-pick="' + esc(m.manager) + '" title="Click to filter Party Calling Sheet by ' + esc(m.manager) + '">' +
        '<td><b>' + esc(m.manager) + '</b>' + (isSel ? ' <span style="background:#2563eb;color:#fff;padding:1px 6px;border-radius:99px;font-size:9.5px;">FILTERED</span>' : '') + '</td>' +
        '<td class="num"><b>' + m.paidDoors + '</b> / ' + m.doors + (m.zeroDoors > 0 ? ' <small style="color:#dc2626;font-weight:800;">(' + m.zeroDoors + ' zero)</small>' : '') + '</td>' +
        '<td class="num" style="color:#0369a1;font-weight:700;">' + fmtI(m.os) + '</td>' +
        '<td class="num" style="color:#dc2626;font-weight:800;">' + fmtI(m.plus60) + '</td>' +
        '<td class="num" style="color:#b91c1c;font-weight:700;">' + (m.os > 0 ? fmtPct(m.p60Pct) : '-') + '</td>' +
        '<td class="num"><b>' + fmtI(m.target) + '</b></td>' +
        '<td class="num" style="color:#059669;font-weight:800;">' + fmtI(m.coll) + '</td>' +
        '<td class="num" style="color:#ea580c;font-weight:800;">' + fmtI(m.bal) + '</td>' +
        '<td class="num"><b style="color:' + col + ';">' + fmtPct(m.ach) + '</b><span class="kpay149-mini-bar"><span class="kpay149-mini-fill" style="width:' + Math.min(100, m.ach).toFixed(0) + '%;background:' + col + ';"></span></span></td>' +
        '<td class="num">' + fmtI(m.s1) + '</td>' +
        '<td class="num">' + fmtI(m.s2) + '</td>' +
        '<td class="num">' + fmtI(m.s3) + '</td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="12" style="text-align:center;padding:20px;color:#64748b;font-weight:700;">No manager payment data for this period.</td></tr>';

    var totCol = achColor(t.ach);
    var totalRowHtml = mgrs.length > 0 ? (
      '<tr class="total-row">' +
        '<td>TOTAL (' + mgrs.length + ' Clusters)</td>' +
        '<td class="num">' + t.paidDoors + ' / ' + t.doors + '</td>' +
        '<td class="num" style="color:#0369a1;">' + fmtI(t.os) + '</td>' +
        '<td class="num" style="color:#dc2626;">' + fmtI(t.plus60) + '</td>' +
        '<td class="num" style="color:#b91c1c;">' + (t.os > 0 ? fmtPct(t.pct60ofOS) : '-') + '</td>' +
        '<td class="num">' + fmtI(t.target) + '</td>' +
        '<td class="num" style="color:#059669;">' + fmtI(t.coll) + '</td>' +
        '<td class="num" style="color:#ea580c;">' + fmtI(t.bal) + '</td>' +
        '<td class="num" style="color:' + totCol + ';">' + fmtPct(t.ach) + '</td>' +
        '<td class="num">' + fmtI(t.s1) + '</td>' +
        '<td class="num">' + fmtI(t.s2) + '</td>' +
        '<td class="num">' + fmtI(t.s3) + '</td>' +
      '</tr>'
    ) : '';

    return '' +
      '<div class="kpay149-card">' +
        '<div class="kpay149-card-head">' +
          '<div class="kpay149-card-title">👨‍💼 Cluster / Manager-Wise Payment Recovery Summary (' + mgrs.length + ')</div>' +
          '<div style="display:flex;gap:8px;align-items:center;">' +
            (STATE.managerFilter !== 'ALL' ? '<button type="button" class="kpay149-pill is-on" data-kpay149-mgr-pick="ALL">✖ Clear Cluster Filter (' + esc(STATE.managerFilter) + ')</button>' : '<span style="font-size:11px;color:#64748b;font-weight:700;">💡 Click any Manager row to filter Party Calling Sheet</span>') +
          '</div>' +
        '</div>' +
        '<div class="table-scroll" style="max-height:340px;">' +
          '<table><thead><tr>' +
            '<th>Manager / Cluster</th>' +
            '<th class="num">Paid / Doors</th>' +
            '<th class="num">Total O/S</th>' +
            '<th class="num" style="color:#b91c1c;">60+ Overdue</th>' +
            '<th class="num">60+ % O/S</th>' +
            '<th class="num">Target</th>' +
            '<th class="num" style="color:#047857;">Collected</th>' +
            '<th class="num" style="color:#c2410c;">Balance Due</th>' +
            '<th class="num">Achievement %</th>' +
            '<th class="num">1–10 Slab</th>' +
            '<th class="num">11–20 Slab</th>' +
            '<th class="num">21–End Slab</th>' +
          '</tr></thead><tbody>' + totalRowHtml + rowsHtml + '</tbody></table>' +
        '</div>' +
      '</div>';
  }

  function getFilteredSortedPartyRows(D) {
    var q = String(STATE.searchQ || '').trim().toLowerCase();
    var mFlt = normUp(STATE.managerFilter);
    var sFlt = STATE.statusFilter;

    var list = (D.rows || []).filter(function(r) {
      if (mFlt && mFlt !== 'ALL' && normUp(r.manager) !== mFlt) return false;
      if (sFlt === 'ZERO' && r.status !== 'ZERO') return false;
      if (sFlt === 'OVERDUE60' && r.plus60 <= 0) return false;
      if (sFlt === 'PARTIAL' && r.status !== 'PARTIAL') return false;
      if (sFlt === 'ACHIEVED' && r.status !== 'ACHIEVED') return false;
      if (sFlt === 'OR' && r.doorType !== 'OR') return false;
      if (sFlt === 'SOR' && r.doorType !== 'SOR') return false;
      if (q) {
        var hay = (r.party + ' ' + r.manager + ' ' + r.brand + ' ' + r.doorType).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var sb = STATE.sortBy;
    list.sort(function(a, b) {
      if (sb === 'OVER60_DESC') return (b.plus60 - a.plus60) || (b.balance - a.balance);
      if (sb === 'OS_DESC') return (b.os - a.os) || (b.plus60 - a.plus60);
      if (sb === 'TGT_DESC') return (b.target - a.target) || (b.balance - a.balance);
      if (sb === 'COL_DESC') return (b.collection - a.collection) || (b.ach - a.ach);
      if (sb === 'ACH_ASC') return (a.ach - b.ach) || (b.balance - a.balance);
      if (sb === 'NAME_ASC') return a.party.localeCompare(b.party);
      return (b.balance - a.balance) || (b.plus60 - a.plus60) || (b.target - a.target);
    });
    return list;
  }

  function buildPartyCallingSheetHtml(D) {
    var filtered = getFilteredSortedPartyRows(D);
    var showBrandCol = (STATE.brandScope === 'ALL');

    var sOS = 0, s60 = 0, sTgt = 0, sCol = 0, sBal = 0, s1 = 0, s2 = 0, s3 = 0;
    filtered.forEach(function(r) {
      sOS += r.os; s60 += r.plus60; sTgt += r.target; sCol += r.collection;
      sBal += r.balance; s1 += r.s1; s2 += r.s2; s3 += r.s3;
    });
    var sAch = sTgt > 0 ? ((sCol / sTgt) * 100) : 0;
    var s60Pct = sOS > 0 ? ((s60 / sOS) * 100) : 0;

    var mgrOpts = '<option value="ALL">👨‍💼 All Clusters (' + D.managers.length + ')</option>' +
      D.managers.map(function(m) {
        return '<option value="' + esc(m.manager) + '"' + (normUp(STATE.managerFilter) === normUp(m.manager) ? ' selected' : '') + '>' + esc(m.manager) + ' (' + m.doors + ')</option>';
      }).join('');

    var rowsHtml = filtered.map(function(r, idx) {
      var col = achColor(r.ach);
      var waUrl = buildWhatsAppUrl(r, D.activeMonth);
      return '<tr>' +
        '<td>' + (idx + 1) + '</td>' +
        '<td>' + riskBadgeHtml(r.risk) + '</td>' +
        '<td><button type="button" class="kpay149-party-link" data-kpay149-open-party="' + esc(r.party) + '" data-brand="' + esc(r.brand) + '" title="Click for Party Payment History & Daily Trend">' + esc(r.party) + '</button></td>' +
        (showBrandCol ? '<td><span style="background:#eef2ff;color:#3730a3;padding:2px 6px;border-radius:4px;font-size:10px;font-weight:800;">' + esc(r.brand) + '</span></td>' : '') +
        '<td style="text-align:center;"><span class="kpay149-dtype-tag ' + (r.doorType === 'SOR' ? 'kpay149-dt-sor' : 'kpay149-dt-or') + '">' + esc(r.doorType) + '</span></td>' +
        '<td>' + esc(r.manager) + '</td>' +
        '<td class="num" style="color:#0369a1;font-weight:700;">' + fmtI(r.os) + '</td>' +
        '<td class="num" style="color:' + (r.plus60 > 0 ? '#dc2626' : '#94a3b8') + ';font-weight:800;">' + fmtI(r.plus60) + '</td>' +
        '<td class="num"><b>' + fmtI(r.target) + '</b></td>' +
        '<td class="num" style="color:#059669;font-weight:800;">' + fmtI(r.collection) + '</td>' +
        '<td class="num" style="color:' + (r.balance > 0 ? '#ea580c' : '#10b981') + ';font-weight:800;">' + fmtI(r.balance) + '</td>' +
        '<td class="num"><b style="color:' + col + ';">' + fmtPct(r.ach) + '</b><span class="kpay149-mini-bar"><span class="kpay149-mini-fill" style="width:' + Math.min(100, r.ach).toFixed(0) + '%;background:' + col + ';"></span></span></td>' +
        '<td class="num">' + fmtI(r.s1) + '</td>' +
        '<td class="num">' + fmtI(r.s2) + '</td>' +
        '<td class="num">' + fmtI(r.s3) + '</td>' +
        '<td style="text-align:center;font-weight:700;color:#475569;">' + (r.lastPayDay > 0 ? ('Day ' + r.lastPayDay) : '-') + '</td>' +
        '<td style="text-align:center;"><a class="kpay149-wa-btn" href="' + waUrl + '" target="_blank" rel="noopener noreferrer" title="Send WhatsApp Payment Reminder">📱 Remind</a></td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="18" style="text-align:center;padding:26px;color:#64748b;font-weight:700;">Is filter mein koi party nahi mili.</td></tr>';

    var totalRowHtml = filtered.length > 0 ? (
      '<tr class="total-row">' +
        '<td>Σ</td>' +
        '<td>TOTAL</td>' +
        '<td>' + filtered.length + ' Doors (Filtered)</td>' +
        (showBrandCol ? '<td>-</td>' : '') +
        '<td style="text-align:center;">-</td>' +
        '<td>-</td>' +
        '<td class="num" style="color:#0369a1;">' + fmtI(sOS) + '</td>' +
        '<td class="num" style="color:#dc2626;">' + fmtI(s60) + (sOS > 0 ? (' <small>(' + fmtPct(s60Pct) + ')</small>') : '') + '</td>' +
        '<td class="num">' + fmtI(sTgt) + '</td>' +
        '<td class="num" style="color:#059669;">' + fmtI(sCol) + '</td>' +
        '<td class="num" style="color:#ea580c;">' + fmtI(sBal) + '</td>' +
        '<td class="num" style="color:' + achColor(sAch) + ';">' + fmtPct(sAch) + '</td>' +
        '<td class="num">' + fmtI(s1) + '</td>' +
        '<td class="num">' + fmtI(s2) + '</td>' +
        '<td class="num">' + fmtI(s3) + '</td>' +
        '<td style="text-align:center;">-</td>' +
        '<td style="text-align:center;">-</td>' +
      '</tr>'
    ) : '';

    var t = D.tot;
    return '' +
      '<div id="kpay149CallingSheetCard" class="kpay149-card' + (STATE.tableFullscreen ? ' kpay149-fs-table' : '') + '">' +
        '<div class="kpay149-card-head">' +
          '<div class="kpay149-card-title">📞 Party-Wise Payment Recovery &amp; Follow-Up Calling Sheet (' + filtered.length + ' / ' + t.doors + ' Doors)</div>' +
          '<div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">' +
            '<select id="kpay149MgrSel" class="ctrl-select" style="font-size:11.5px;padding:5px 9px;">' + mgrOpts + '</select>' +
            '<select id="kpay149SortSel" class="ctrl-select" style="font-size:11.5px;padding:5px 9px;">' +
              '<option value="BAL_DESC"' + (STATE.sortBy === 'BAL_DESC' ? ' selected' : '') + '>Sort: Highest Balance Due</option>' +
              '<option value="OVER60_DESC"' + (STATE.sortBy === 'OVER60_DESC' ? ' selected' : '') + '>Sort: Highest 60+ Overdue</option>' +
              '<option value="OS_DESC"' + (STATE.sortBy === 'OS_DESC' ? ' selected' : '') + '>Sort: Highest Total O/S</option>' +
              '<option value="TGT_DESC"' + (STATE.sortBy === 'TGT_DESC' ? ' selected' : '') + '>Sort: Highest Target</option>' +
              '<option value="COL_DESC"' + (STATE.sortBy === 'COL_DESC' ? ' selected' : '') + '>Sort: Highest Collected</option>' +
              '<option value="ACH_ASC"' + (STATE.sortBy === 'ACH_ASC' ? ' selected' : '') + '>Sort: Lowest Ach % First</option>' +
              '<option value="NAME_ASC"' + (STATE.sortBy === 'NAME_ASC' ? ' selected' : '') + '>Sort: Party Name A–Z</option>' +
            '</select>' +
            '<input type="text" id="kpay149SearchInp" value="' + esc(STATE.searchQ) + '" placeholder="🔍 Search Party / Manager..." style="padding:5px 10px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:12px;width:210px;">' +
            '<button type="button" id="kpay149CsvBtn" style="background:#059669;color:#fff;border:none;padding:6px 11px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer;">📥 Payment CSV</button>' +
            '<button type="button" id="kpay149FsBtn" style="background:' + (STATE.tableFullscreen ? '#dc2626' : '#0284c7') + ';color:#fff;border:none;padding:6px 11px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer;">' + (STATE.tableFullscreen ? '✖ Exit Full Screen' : '⛶ Full Screen') + '</button>' +
          '</div>' +
        '</div>' +

        '<div class="kpay149-pill-bar">' +
          '<button type="button" class="kpay149-pill' + (STATE.statusFilter === 'ALL' ? ' is-on' : '') + '" data-kpay149-sflt="ALL">All Doors (' + t.doors + ')</button>' +
          '<button type="button" class="kpay149-pill is-red' + (STATE.statusFilter === 'ZERO' ? ' is-on' : '') + '" data-kpay149-sflt="ZERO">🔴 Zero Paid (' + t.zeroDoors + ')</button>' +
          '<button type="button" class="kpay149-pill is-red' + (STATE.statusFilter === 'OVERDUE60' ? ' is-on' : '') + '" data-kpay149-sflt="OVERDUE60">🚨 60+ Overdue (' + t.risk60Doors + ')</button>' +
          '<button type="button" class="kpay149-pill is-amber' + (STATE.statusFilter === 'PARTIAL' ? ' is-on' : '') + '" data-kpay149-sflt="PARTIAL">🟡 Partial Paid (' + t.partialDoors + ')</button>' +
          '<button type="button" class="kpay149-pill is-green' + (STATE.statusFilter === 'ACHIEVED' ? ' is-on' : '') + '" data-kpay149-sflt="ACHIEVED">🟢 100%+ Achieved (' + t.achDoors + ')</button>' +
          '<button type="button" class="kpay149-pill' + (STATE.statusFilter === 'OR' ? ' is-on' : '') + '" data-kpay149-sflt="OR">🏬 OR Only</button>' +
          '<button type="button" class="kpay149-pill' + (STATE.statusFilter === 'SOR' ? ' is-on' : '') + '" data-kpay149-sflt="SOR">🏪 SOR Only</button>' +
        '</div>' +

        '<div class="table-scroll" style="max-height:540px;">' +
          '<table><thead><tr>' +
            '<th>#</th>' +
            '<th>Priority</th>' +
            '<th>Party / Door Name (Click for Trend)</th>' +
            (showBrandCol ? '<th>Brand</th>' : '') +
            '<th style="text-align:center;">Type</th>' +
            '<th>Manager</th>' +
            '<th class="num">Total O/S</th>' +
            '<th class="num" style="color:#b91c1c;">60+ Overdue</th>' +
            '<th class="num">Target</th>' +
            '<th class="num" style="color:#047857;">Collected</th>' +
            '<th class="num" style="color:#c2410c;">Balance Due</th>' +
            '<th class="num">Ach %</th>' +
            '<th class="num">1–10 Slab</th>' +
            '<th class="num">11–20 Slab</th>' +
            '<th class="num">21–End Slab</th>' +
            '<th style="text-align:center;">Last Pay</th>' +
            '<th style="text-align:center;">Follow-Up</th>' +
          '</tr></thead><tbody>' + totalRowHtml + rowsHtml + '</tbody></table>' +
        '</div>' +
      '</div>';
  }

  function downloadPaymentCsv() {
    if (!LAST_DATA_149) return;
    var rows = getFilteredSortedPartyRows(LAST_DATA_149);
    if (rows.length === 0) return;

    var hdr = ['S.No', 'Priority', 'Brand', 'Party / Door Name', 'Door Type', 'Manager', 'Total O/S', '60+ Overdue', '60+ % of O/S', 'Payment Target', 'Collected', 'Balance Due', 'Ach %', '1-10 Slab', '11-20 Slab', '21-End Slab', 'Last Pay Day'];
    var lines = [hdr.map(function(h) { return '"' + h + '"'; }).join(',')];
    rows.forEach(function(r, idx) {
      lines.push([
        idx + 1, '"' + r.risk + '"', '"' + r.brand + '"',
        '"' + r.party.replace(/"/g, '""') + '"', '"' + r.doorType + '"',
        '"' + r.manager.replace(/"/g, '""') + '"',
        r.os, r.plus60, '"' + fmtPct(r.p60Pct) + '"',
        r.target, r.collection, r.balance, '"' + fmtPct(r.ach) + '"',
        r.s1, r.s2, r.s3,
        r.lastPayDay > 0 ? ('"Day ' + r.lastPayDay + '"') : '"-"'
      ].join(','));
    });

    var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    var bTag = STATE.brandScope === 'ALL' ? 'ALL_BRANDS' : LAST_DATA_149.activeBrand;
    a.download = 'PAYMENT_COLL_' + bTag + '_' + String(LAST_DATA_149.activeMonth || 'LIVE').replace(/:/g, '_') + '.csv';
    a.click();
  }

  function openPartyPaymentModal(partyName, brandName) {
    STATE.modalParty = { party: partyName, brand: brandName };
    renderPartyPaymentModal();
  }

  function closePartyPaymentModal() {
    destroyModalChart();
    STATE.modalParty = null;
    STATE.expandChart = null;
    modalRoot.innerHTML = '';
  }

  function renderPartyPaymentModal() {
    destroyModalChart();
    if (!STATE.modalParty) { modalRoot.innerHTML = ''; return; }
    var mp = STATE.modalParty;
    var bPeriods = P.getPayBucketForBrand(mp.brand);
    var pUp = normUp(mp.party);
    var hist = [];
    var curRow = null;
    var actMon = (typeof ACTIVE_MONTH !== 'undefined') ? String(ACTIVE_MONTH) : '';

    Object.keys(bPeriods).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0 || !parseMon(pk)) return;
      var po = bPeriods[pk];
      if (!po || !Array.isArray(po.stores)) return;
      var st = po.stores.find(function(s) { return s && normUp(s.party) === pUp; });
      if (!st) return;
      var r = P.extractStorePayRow(st, mp.brand);
      hist.push({ month: pk, r: r });
      if (pk === actMon) curRow = r;
    });
    hist.sort(function(a, b) {
      var pa = parseMon(a.month), pb = parseMon(b.month);
      return (pa.year * 100 + pa.monNum) - (pb.year * 100 + pb.monNum);
    });
    if (!curRow && hist.length > 0) curRow = hist[hist.length - 1].r;

    var dayChips = '';
    if (curRow && curRow.dayMap && Object.keys(curRow.dayMap).length > 0) {
      dayChips = Object.keys(curRow.dayMap).map(Number).sort(function(a, b) { return a - b; }).map(function(d) {
        return '<div style="background:#ecfdf5;border:1px solid #86efac;border-radius:8px;padding:6px 10px;display:flex;justify-content:space-between;gap:8px;font-size:11.5px;font-weight:800;color:#065f46;"><span>Day ' + d + '</span><span>' + fmtI(curRow.dayMap[String(d)]) + '</span></div>';
      }).join('');
    }

    var tblRows = hist.slice().reverse().map(function(it) {
      var r = it.r;
      return '<tr><td><b>' + esc(it.month) + '</b></td><td class="num">' + fmtI(r.os) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + fmtI(r.plus60) + '</td><td class="num"><b>' + fmtI(r.target) + '</b></td><td class="num" style="color:#059669;font-weight:800;">' + fmtI(r.collection) + '</td><td class="num" style="color:#ea580c;font-weight:700;">' + fmtI(r.balance) + '</td><td class="num" style="color:' + achColor(r.ach) + ';font-weight:800;">' + fmtPct(r.ach) + '</td><td class="num">' + fmtI(r.s1) + '</td><td class="num">' + fmtI(r.s2) + '</td><td class="num">' + fmtI(r.s3) + '</td></tr>';
    }).join('');

    modalRoot.innerHTML =
      '<div class="fs-modal-backdrop" data-kpay149-mclose="1">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:17px;font-weight:900;">💳 Party Payment Ledger &amp; Trend — ' + esc(mp.party) + '</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:2px;">Brand: <b style="color:#fff;">' + esc(mp.brand) + '</b>' + (curRow ? (' | Manager: <b style="color:#fde68a;">' + esc(curRow.manager) + '</b> | Door Type: <b style="color:#6ee7b7;">' + esc(curRow.doorType) + '</b>') : '') + '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              (curRow ? '<a class="kpay149-wa-btn" style="padding:8px 14px;font-size:12px;" href="' + buildWhatsAppUrl(curRow, actMon) + '" target="_blank" rel="noopener noreferrer">📱 Send WhatsApp Reminder</a>' : '') +
              '<button type="button" data-kpay149-mclose-btn="1" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            (curRow ? '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">' +
              '<div style="background:#0f172a;color:#fff;padding:10px 12px;border-radius:10px;"><div style="font-size:10px;color:#94a3b8;font-weight:800;">TARGET</div><div style="font-size:18px;font-weight:900;">' + fmtI(curRow.target) + '</div></div>' +
              '<div style="background:#064e3b;color:#fff;padding:10px 12px;border-radius:10px;"><div style="font-size:10px;color:#a7f3d0;font-weight:800;">COLLECTED (' + fmtPct(curRow.ach) + ')</div><div style="font-size:18px;font-weight:900;color:#34d399;">' + fmtI(curRow.collection) + '</div></div>' +
              '<div style="background:#7c2d12;color:#fff;padding:10px 12px;border-radius:10px;"><div style="font-size:10px;color:#fed7aa;font-weight:800;">BALANCE DUE</div><div style="font-size:18px;font-weight:900;color:#fb923c;">' + fmtI(curRow.balance) + '</div></div>' +
              '<div style="background:#1e3a8a;color:#fff;padding:10px 12px;border-radius:10px;"><div style="font-size:10px;color:#bfdbfe;font-weight:800;">TOTAL O/S</div><div style="font-size:18px;font-weight:900;color:#38bdf8;">' + fmtI(curRow.os) + '</div></div>' +
              '<div style="background:#7f1d1d;color:#fff;padding:10px 12px;border-radius:10px;"><div style="font-size:10px;color:#fecaca;font-weight:800;">60+ OVERDUE</div><div style="font-size:18px;font-weight:900;color:#fb7185;">' + fmtI(curRow.plus60) + '</div></div>' +
            '</div>' : '') +
            '<div class="kpay149-chart-card"><div class="kpay149-card-title">📈 Month-Wise Target vs Collection &amp; Ach % Trend</div><div class="kpay149-chart-wrap"><canvas id="kpay149PartyModalChart"></canvas></div></div>' +
            (dayChips ? '<div class="kpay149-card"><div class="kpay149-card-title">📅 Daily Payment Receipts (' + esc(actMon) + ')</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;">' + dayChips + '</div></div>' : '') +
            '<div class="kpay149-card"><div class="kpay149-card-title">📋 Month-Wise Payment Ledger (' + hist.length + ' Month(s))</div><div class="table-scroll" style="max-height:280px;"><table><thead><tr><th>Month</th><th class="num">Total O/S</th><th class="num">60+ Due</th><th class="num">Target</th><th class="num">Collected</th><th class="num">Balance</th><th class="num">Ach %</th><th class="num">1–10</th><th class="num">11–20</th><th class="num">21–End</th></tr></thead><tbody>' + tblRows + '</tbody></table></div></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    setTimeout(function() {
      var cv = document.getElementById('kpay149PartyModalChart');
      if (cv && typeof Chart !== 'undefined' && hist.length > 0) {
        MODAL_CHART_149 = new Chart(cv.getContext('2d'), {
          data: {
            labels: hist.map(function(x) { return x.month; }),
            datasets: [
              { type: 'bar', label: 'Target (₹)', data: hist.map(function(x) { return x.r.target; }), backgroundColor: 'rgba(99,102,241,0.78)', borderRadius: 5, yAxisID: 'yV' },
              { type: 'bar', label: 'Collected (₹)', data: hist.map(function(x) { return x.r.collection; }), backgroundColor: 'rgba(16,185,129,0.88)', borderRadius: 5, yAxisID: 'yV' },
              { type: 'line', label: 'Ach % Trend', data: hist.map(function(x) { return Number(x.r.ach.toFixed(1)); }), borderColor: '#e11d48', borderWidth: 2.5, pointRadius: 4, yAxisID: 'yP' }
            ]
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
              yV: { type: 'linear', position: 'left', beginAtZero: true, ticks: { callback: function(v) { return fmtS(v); } } },
              yP: { type: 'linear', position: 'right', beginAtZero: true, grid: { drawOnChartArea: false }, ticks: { callback: function(v) { return v + '%'; } } }
            }
          }
        });
      }
    }, 20);
  }

  function openChartExpandModal(srcCanvasId, titleTxt) {
    destroyModalChart();
    var srcCv = document.getElementById(srcCanvasId);
    if (!srcCv || typeof Chart === 'undefined') return;
    var srcInst = Chart.getChart ? Chart.getChart(srcCv) : null;
    if (!srcInst) return;

    modalRoot.innerHTML =
      '<div class="fs-modal-backdrop" data-kpay149-mclose="1">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div style="font-size:17px;font-weight:900;">' + esc(titleTxt || 'Payment Chart') + '</div>' +
            '<button type="button" data-kpay149-mclose-btn="1" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
          '</div>' +
          '<div class="fs-modal-body" style="padding:18px;"><div style="position:relative;flex:1;width:100%;height:100%;min-height:420px;background:#fff;border-radius:12px;padding:16px;border:1px solid #cbd5e1;"><canvas id="kpay149ExpCanvas"></canvas></div></div>' +
        '</div>' +
      '</div>';

    setTimeout(function() {
      var dst = document.getElementById('kpay149ExpCanvas');
      if (!dst) return;
      MODAL_CHART_149 = new Chart(dst.getContext('2d'), {
        type: srcInst.config.type,
        data: srcInst.config.data,
        options: Object.assign({}, srcInst.config.options, { responsive: true, maintainAspectRatio: false })
      });
    }, 25);
  }

  function renderPaymentCollectionDashboardNow() {
    var active = P.isPaymentModeActive();
    var app = document.getElementById('app');
    var root = document.getElementById('kritoPayCollDashRootV16149');

    if (!active) {
      document.body.classList.remove('krito-pay-mode-v16149');
      P.destroyCharts();
      if (root) root.remove();
      return;
    }

    document.body.classList.add('krito-pay-mode-v16149');
    if (!app) return;

    if (!root || !app.contains(root)) {
      if (root) root.remove();
      root = document.createElement('div');
      root.id = 'kritoPayCollDashRootV16149';
      var topCard = app.querySelector('.top-card');
      if (topCard) topCard.insertAdjacentElement('afterend', root);
      else app.appendChild(root);
    }

    var activeFocus = document.activeElement ? document.activeElement.id : '';
    var caretPos = (activeFocus === 'kpay149SearchInp') ? (document.activeElement.selectionStart || 0) : -1;

    var D = P.collectPaymentDashboardData();
    LAST_DATA_149 = D;

    if (D.rows.length === 0 && D.brandCards.every(function(b) { return b.doors === 0; })) {
      P.destroyCharts();
      root.innerHTML =
        '<div class="kpay149-card" style="text-align:center;padding:34px 20px;border:2px dashed #10b981;background:#f0fdf4;">' +
          '<div style="font-size:17px;font-weight:900;color:#065f46;">💳 Payment Collection Data Abhi Upload Nahi Hua Hai</div>' +
          '<div style="font-size:12.5px;color:#047857;font-weight:600;">Software (index.html) mein Payment Coll upload karke <b>Push Live Data</b> karein — ARROW, FLYING MACHINE aur BENSHERMAN ka complete Payment Command Center yahan dikhne lagega.</div>' +
        '</div>';
      return;
    }

    var effSubView = (typeof VIEW_MODE !== 'undefined' && VIEW_MODE === 'GRAPHS') ? 'GRAPHS' : STATE.subView;
    var showGraphs = (effSubView === 'FULL' || effSubView === 'GRAPHS');
    var showTables = (effSubView === 'FULL' || effSubView === 'TABLE');

    root.innerHTML =
      P.buildHeroAndSummaryHtml(D) +
      (showGraphs ? P.buildChartsSectionHtml(D) : '') +
      (showTables ? (buildManagerTableHtml(D) + buildPartyCallingSheetHtml(D)) : '');

    if (showGraphs) {
      setTimeout(function() { P.mountAllSixCharts(D); }, 15);
    } else {
      P.destroyCharts();
    }

    if (caretPos >= 0) {
      var sEl = document.getElementById('kpay149SearchInp');
      if (sEl) { sEl.focus(); try { sEl.setSelectionRange(caretPos, caretPos); } catch (e) {} }
    }
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.getAttribute('data-kpay149-mclose') === '1' || t.closest('[data-kpay149-mclose-btn="1"]')) {
      ev.preventDefault(); ev.stopPropagation();
      closePartyPaymentModal();
      return;
    }

    var root = document.getElementById('kritoPayCollDashRootV16149');
    if (!root || !root.contains(t)) {
      if (P.isPaymentModeActive() && t.closest('.view-switch-btn, .dtype-btn, .brand-btn')) {
        setTimeout(renderPaymentCollectionDashboardNow, 30);
      }
      return;
    }

    var bScope = t.closest('[data-kpay149-bscope]');
    if (bScope) {
      ev.preventDefault();
      STATE.brandScope = bScope.getAttribute('data-kpay149-bscope') || 'ACTIVE';
      STATE.managerFilter = 'ALL';
      renderPaymentCollectionDashboardNow();
      return;
    }

    var sView = t.closest('[data-kpay149-subview]');
    if (sView) {
      ev.preventDefault();
      STATE.subView = sView.getAttribute('data-kpay149-subview') || 'FULL';
      if (typeof VIEW_MODE !== 'undefined' && VIEW_MODE === 'GRAPHS' && STATE.subView !== 'GRAPHS') {
        VIEW_MODE = 'TABLE';
      }
      renderPaymentCollectionDashboardNow();
      return;
    }

    var pickBrand = t.closest('[data-kpay149-pick-brand]');
    if (pickBrand) {
      var br = pickBrand.getAttribute('data-kpay149-pick-brand');
      STATE.brandScope = 'ACTIVE';
      STATE.managerFilter = 'ALL';
      if (br && typeof ACTIVE_BRAND !== 'undefined' && normUp(ACTIVE_BRAND) !== normUp(br)) {
        ACTIVE_BRAND = br;
        if (typeof window.renderApp === 'function') window.renderApp();
      } else {
        renderPaymentCollectionDashboardNow();
      }
      return;
    }

    var qFlt = t.closest('[data-kpay149-qfilter]');
    if (qFlt) {
      var qf = qFlt.getAttribute('data-kpay149-qfilter');
      STATE.statusFilter = (STATE.statusFilter === qf) ? 'ALL' : qf;
      if (typeof VIEW_MODE !== 'undefined' && VIEW_MODE === 'GRAPHS') VIEW_MODE = 'TABLE';
      if (STATE.subView === 'GRAPHS') STATE.subView = 'FULL';
      renderPaymentCollectionDashboardNow();
      var cs = document.getElementById('kpay149CallingSheetCard');
      if (cs) cs.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    var sFlt = t.closest('[data-kpay149-sflt]');
    if (sFlt) {
      STATE.statusFilter = sFlt.getAttribute('data-kpay149-sflt') || 'ALL';
      renderPaymentCollectionDashboardNow();
      return;
    }

    var mgrPick = t.closest('[data-kpay149-mgr-pick]');
    if (mgrPick) {
      var mv = mgrPick.getAttribute('data-kpay149-mgr-pick') || 'ALL';
      STATE.managerFilter = (normUp(STATE.managerFilter) === normUp(mv) && mv !== 'ALL') ? 'ALL' : mv;
      renderPaymentCollectionDashboardNow();
      return;
    }

    var pOpen = t.closest('[data-kpay149-open-party]');
    if (pOpen) {
      ev.preventDefault();
      openPartyPaymentModal(pOpen.getAttribute('data-kpay149-open-party'), pOpen.getAttribute('data-brand'));
      return;
    }

    var expBtn = t.closest('[data-kpay149-expchart]');
    if (expBtn) {
      ev.preventDefault();
      openChartExpandModal(expBtn.getAttribute('data-kpay149-expchart'), expBtn.getAttribute('data-title'));
      return;
    }

    if (t.closest('#kpay149CsvBtn')) {
      ev.preventDefault();
      downloadPaymentCsv();
      return;
    }

    if (t.closest('#kpay149FsBtn')) {
      ev.preventDefault();
      STATE.tableFullscreen = !STATE.tableFullscreen;
      renderPaymentCollectionDashboardNow();
      return;
    }
  });

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kpay149MgrSel') { STATE.managerFilter = el.value || 'ALL'; renderPaymentCollectionDashboardNow(); }
    else if (el.id === 'kpay149SortSel') { STATE.sortBy = el.value || 'BAL_DESC'; renderPaymentCollectionDashboardNow(); }
  });

  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'kpay149SearchInp') {
      STATE.searchQ = ev.target.value || '';
      renderPaymentCollectionDashboardNow();
    }
  });

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape') {
      if (modalRoot.innerHTML) closePartyPaymentModal();
      else if (STATE.tableFullscreen) { STATE.tableFullscreen = false; renderPaymentCollectionDashboardNow(); }
    }
  });

  if (typeof window.downloadLiveCsv === 'function' && !window.downloadLiveCsv._v16149Pay) {
    var origCsv149 = window.downloadLiveCsv;
    window.downloadLiveCsv = function() {
      if (P.isPaymentModeActive() && LAST_DATA_149) {
        downloadPaymentCsv();
        return;
      }
      return origCsv149.apply(this, arguments);
    };
    window.downloadLiveCsv._v16149Pay = true;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v16149Pay) {
    var origRender149 = window.renderApp;
    window.renderApp = renderApp = function() {
      var res = origRender149.apply(this, arguments);
      renderPaymentCollectionDashboardNow();
      return res;
    };
    window.renderApp._v16149Pay = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    renderPaymentCollectionDashboardNow();
  }
})();

/* ===== BLOCK S106_installUltraFastFontVisualBadgeAndPayTurboV16152 ===== */
(function installUltraFastFontVisualBadgeAndPayTurboV16152() {
  if (window._kritoV16152Installed) return;
  window._kritoV16152Installed = true;

  var css = [
    /* 1. ZERO-LAG GPU-ONLY FONT ANIMATION (NO text-shadow, NO box-shadow, NO INFINITE PAINT!) */
    '@keyframes k152TxtSlide{from{opacity:0;transform:translate3d(-14px,0,0);}to{opacity:1;transform:translate3d(0,0,0);}}',
    '@keyframes k152DotFade{0%,100%{opacity:1;}50%{opacity:0.35;}}',

    '.top-card .brand-btn, .top-card .dtype-btn{display:inline-flex !important;align-items:center !important;gap:6px !important;opacity:1 !important;animation:none !important;}',
    '.top-card .k152-txt-clip{display:inline-block;overflow:hidden;vertical-align:middle;line-height:1.25;}',
    '.top-card .k152-txt-inner{display:inline-block;}',
    '.top-card .k152-txt-inner.is-reveal{animation:k152TxtSlide 0.42s cubic-bezier(0.22,1,0.36,1) both;animation-delay:var(--k152-d,0ms);}',
    '.top-card #kritoTopCalendarBtnV1648 .k152-txt-inner.is-reveal{animation:k152TxtSlide 0.42s cubic-bezier(0.22,1,0.36,1) both;animation-delay:110ms;}',
    '.top-card .brand-btn.active .k152-txt-inner, .top-card .dtype-btn.active .k152-txt-inner{font-weight:800;letter-spacing:0.01em;}',

    /* 2. "New Data Received" BADGE (GPU OPACITY-ONLY DOT -> ZERO REPAINT LAG!) */
    '.k152-new-badge{display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:99px;font-size:9.5px;font-weight:900;white-space:nowrap;line-height:1.15;background:#059669;color:#ffffff;border:1px solid #6ee7b7;}',
    '.top-card .brand-btn:not(.active) .k152-new-badge{background:#dc2626;border-color:#fca5a5;}',
    '.k152-new-dot{width:5.5px;height:5.5px;border-radius:50%;background:#ffffff;flex-shrink:0;animation:k152DotFade 1.4s ease-in-out infinite;will-change:opacity;}',

    /* 3. PAYMENT COLLECTION COMMAND CENTER: EXACT PICTURE-2 BORDER LOOK, ZERO TINT, 6 IN 1 LINE */
    '#kritoPayCollDashRootV16149 .kpay149-hero{background:linear-gradient(135deg,#0f172a 0%,#1e293b 100%) !important;border:1.5px solid #334155 !important;box-shadow:none !important;}',
    '#kritoPayCollDashRootV16149 .kpay149-kpi-grid{display:grid !important;grid-template-columns:repeat(6,minmax(0,1fr)) !important;gap:10px !important;align-items:stretch !important;}',

    '#kritoPayCollDashRootV16149 .kpay149-kpi{background:#0f172a !important;border-radius:12px !important;padding:11px 12px !important;gap:6px !important;min-width:0 !important;border-width:1.5px !important;border-style:solid !important;box-shadow:none !important;transition:background-color 0.14s ease !important;}',
    '#kritoPayCollDashRootV16149 .kpay149-kpi:hover{background:#162238 !important;transform:none !important;}',

    '#kritoPayCollDashRootV16149 .kpay149-kpi:nth-child(1){border-color:rgba(148,163,184,0.48) !important;}',
    '#kritoPayCollDashRootV16149 .kpay149-kpi:nth-child(2){border-color:rgba(16,185,129,0.72) !important;}',
    '#kritoPayCollDashRootV16149 .kpay149-kpi:nth-child(3){border-color:rgba(245,158,11,0.72) !important;}',
    '#kritoPayCollDashRootV16149 .kpay149-kpi:nth-child(4){border-color:rgba(56,189,248,0.62) !important;}',
    '#kritoPayCollDashRootV16149 .kpay149-kpi:nth-child(5){border-color:rgba(244,63,94,0.74) !important;}',
    '#kritoPayCollDashRootV16149 .kpay149-kpi:nth-child(6){border-color:rgba(139,92,246,0.72) !important;}',

    '#kritoPayCollDashRootV16149 .kpay149-kpi-lbl{font-size:9.5px !important;color:#cbd5e1 !important;letter-spacing:0.03em !important;gap:4px !important;flex-wrap:nowrap !important;}',
    '#kritoPayCollDashRootV16149 .kpay149-kpi-lbl > span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
    '#kritoPayCollDashRootV16149 .kpay149-kpi-lbl > span:last-child{flex-shrink:0;white-space:nowrap;}',
    '#kritoPayCollDashRootV16149 .kpay149-kpi-val{font-size:clamp(14.5px,1.35vw,19px) !important;font-weight:900 !important;white-space:nowrap !important;overflow:hidden;text-overflow:ellipsis;}',
    '#kritoPayCollDashRootV16149 .kpay149-kpi-sub{font-size:10px !important;color:#cbd5e1 !important;gap:4px !important;}',
    '#kritoPayCollDashRootV16149 .kpay149-pbar{background:rgba(148,163,184,0.22) !important;height:6px !important;}',
    '#kritoPayCollDashRootV16149 .kpay149-chart-card, #kritoPayCollDashRootV16149 .kpay149-card{contain:layout style;}',

    '@media (max-width:1120px){#kritoPayCollDashRootV16149 .kpay149-kpi-grid{grid-template-columns:repeat(3,minmax(0,1fr)) !important;}}',
    '@media (max-width:640px){#kritoPayCollDashRootV16149 .kpay149-kpi-grid{grid-template-columns:repeat(2,minmax(0,1fr)) !important;}}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV16152UltraFastCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var LS_SEEN_KEY   = 'krito_seen_sigs_v16152';
  var LS_UNREAD_KEY = 'krito_unread_new_v16152';
  var ALL_TYPES_152 = ['TERTIARY', 'STOCK', 'SELL_IN', 'SELL_OUT', 'BRAND_ORDER', 'PAYMENT_COLL', 'TARGET_SHEET'];

  var UNREAD_RAM = null;
  var LAST_SCANNED_PAYLOAD_SIG = '';
  var INITIAL_FONT_REVEAL_DONE = false;

  function normUp152(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
  }

  function getUnreadRam() {
    if (UNREAD_RAM) return UNREAD_RAM;
    try {
      var v = JSON.parse(localStorage.getItem(LS_UNREAD_KEY) || 'null');
      UNREAD_RAM = (v && typeof v === 'object') ? v : {};
    } catch (e) { UNREAD_RAM = {}; }
    return UNREAD_RAM;
  }

  function persistUnreadRam() {
    try { localStorage.setItem(LS_UNREAD_KEY, JSON.stringify(getUnreadRam())); } catch (e) {}
  }

  function scanPayloadOnceIfChanged152() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return;
    if (LIVE_PAYLOAD._kritoSplitV1686 && !LIVE_PAYLOAD._kritoAllShardsReady108) return;

    var realIso = String(LIVE_PAYLOAD._k140RealIso || LIVE_PAYLOAD._k142RealIso || LIVE_PAYLOAD.generatedAtIso || '');
    var dsRoot = LIVE_PAYLOAD.datasets || {};
    var pSig = realIso + '|' + Object.keys(dsRoot).length;
    if (pSig === LAST_SCANNED_PAYLOAD_SIG) return;
    LAST_SCANNED_PAYLOAD_SIG = pSig;

    var curSigs = {};
    for (var ti = 0; ti < ALL_TYPES_152.length; ti++) {
      var tk = ALL_TYPES_152[ti];
      var tObj = dsRoot[tk] || (tk === 'TERTIARY' ? LIVE_PAYLOAD.brands : null);
      if (!tObj || typeof tObj !== 'object') continue;
      var brs = Object.keys(tObj);
      for (var bi = 0; bi < brs.length; bi++) {
        var br = brs[bi], bObj = tObj[br];
        if (!bObj || typeof bObj !== 'object') continue;
        var pks = Object.keys(bObj);
        var parts = [];
        for (var pi = 0; pi < pks.length; pi++) {
          var pk = pks[pi];
          if (pk.charCodeAt(0) === 70 && pk.indexOf('FULL_FY::') === 0) continue;
          var po = bObj[pk];
          if (!po || typeof po !== 'object') continue;
          var gt = po.grandTotal || po.summary;
          if (!gt) continue;
          var sc = Number(gt.stores) || 0, q = Math.round(Number(gt.qty) || 0), n = Math.round(Number(gt.net) || 0);
          if (sc > 0 || q !== 0 || n !== 0) parts.push(pk + ':' + sc + ':' + q + ':' + n);
        }
        if (parts.length > 0) {
          parts.sort();
          curSigs[tk + '||' + normUp152(br)] = parts.join('|');
        }
      }
    }

    var seenSigs = null;
    try { seenSigs = JSON.parse(localStorage.getItem(LS_SEEN_KEY) || 'null'); } catch (e) {}
    var unread = getUnreadRam();
    var curDt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? normUp152(ACTIVE_DATA_TYPE) : 'TERTIARY';
    var curBr = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? normUp152(ACTIVE_BRAND) : 'ARROW';
    var activeKey = curDt + '||' + curBr;

    if (!seenSigs || typeof seenSigs !== 'object' || Object.keys(seenSigs).length === 0) {
      seenSigs = Object.assign({}, curSigs);
      Object.keys(curSigs).forEach(function(k) {
        if (k !== activeKey && (k.indexOf('PAYMENT_COLL||') === 0 || k.indexOf('TARGET_SHEET||') === 0)) {
          unread[k] = 1;
          var bp = k.split('||')[1];
          if (bp && bp !== curBr) unread['BRAND||' + bp] = 1;
        }
      });
      try { localStorage.setItem(LS_SEEN_KEY, JSON.stringify(seenSigs)); } catch (e) {}
      persistUnreadRam();
      return;
    }

    var seenDirty = false, unreadDirty = false;
    var ks = Object.keys(curSigs);
    for (var i = 0; i < ks.length; i++) {
      var k = ks[i];
      if (seenSigs[k] !== curSigs[k]) {
        seenSigs[k] = curSigs[k];
        seenDirty = true;
        unread[k] = 1;
        var brPart = k.split('||')[1];
        if (brPart) unread['BRAND||' + brPart] = 1;
        unreadDirty = true;
      }
    }
    if (seenDirty) try { localStorage.setItem(LS_SEEN_KEY, JSON.stringify(seenSigs)); } catch (e) {}
    if (unreadDirty) persistUnreadRam();
  }

  function extractTargetFromOnclick152(btn, varName) {
    var oc = String(btn.getAttribute('onclick') || '');
    var idx = oc.indexOf(varName + "='");
    if (idx === -1) return '';
    var start = idx + varName.length + 2;
    var end = oc.indexOf("'", start);
    return end > start ? oc.slice(start, end) : '';
  }

  function applyRedBoxFontsAndBadges152() {
    var topCard = document.querySelector('.top-card');
    if (!topCard) return;

    scanPayloadOnceIfChanged152();
    var unread = getUnreadRam();
    var curBr = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? normUp152(ACTIVE_BRAND) : 'ARROW';
    var doReveal = !INITIAL_FONT_REVEAL_DONE;

    var brandBtns = topCard.querySelectorAll('.brand-btn');
    for (var i = 0; i < brandBtns.length; i++) {
      var bBtn = brandBtns[i];
      var bName = normUp152(extractTargetFromOnclick152(bBtn, 'ACTIVE_BRAND') || bBtn.getAttribute('data-k152-brand') || bBtn.textContent);
      bBtn.setAttribute('data-k152-brand', bName);

      if (!bBtn.querySelector('.k152-txt-clip')) {
        var rawTxt = bBtn.textContent.trim();
        bBtn.innerHTML = '<span class="k152-txt-clip"><span class="k152-txt-inner' + (doReveal ? ' is-reveal' : '') + '" style="--k152-d:' + (i * 55) + 'ms;">' + rawTxt + '</span></span>';
      }

      var wantB = !!unread['BRAND||' + bName];
      var hasB = bBtn.querySelector('.k152-new-badge');
      if (wantB && !hasB) {
        var sp = document.createElement('span');
        sp.className = 'k152-new-badge';
        sp.innerHTML = '<span class="k152-new-dot"></span>New Data Received';
        bBtn.appendChild(sp);
      } else if (!wantB && hasB) {
        hasB.remove();
      }
    }

    if (doReveal) {
      var calBtn = topCard.querySelector('#kritoTopCalendarBtnV1648');
      if (calBtn && !calBtn.querySelector('.k152-txt-inner')) {
        var wrapSp = document.createElement('span');
        wrapSp.className = 'k152-txt-inner is-reveal';
        while (calBtn.firstChild) wrapSp.appendChild(calBtn.firstChild);
        calBtn.appendChild(wrapSp);
      }
    }

    var dtypeBtns = topCard.querySelectorAll('.dtype-btn');
    for (var j = 0; j < dtypeBtns.length; j++) {
      var dBtn = dtypeBtns[j];
      var dtKey = normUp152(extractTargetFromOnclick152(dBtn, 'ACTIVE_DATA_TYPE') || dBtn.getAttribute('data-k152-dtype') || '');
      if (dtKey) dBtn.setAttribute('data-k152-dtype', dtKey);

      if (!dBtn.querySelector('.k152-txt-clip')) {
        var dTxt = dBtn.textContent.trim();
        dBtn.innerHTML = '<span class="k152-txt-clip"><span class="k152-txt-inner' + (doReveal ? ' is-reveal' : '') + '" style="--k152-d:' + (80 + j * 40) + 'ms;">' + dTxt + '</span></span>';
      }

      var wantD = !!(dtKey && unread[dtKey + '||' + curBr]);
      var hasD = dBtn.querySelector('.k152-new-badge');
      if (wantD && !hasD) {
        var sp2 = document.createElement('span');
        sp2.className = 'k152-new-badge';
        sp2.innerHTML = '<span class="k152-new-dot"></span>New Data Received';
        dBtn.appendChild(sp2);
      } else if (!wantD && hasD) {
        hasD.remove();
      }
    }

    if (brandBtns.length > 0 && dtypeBtns.length > 0) {
      INITIAL_FONT_REVEAL_DONE = true;
    }
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var unread = getUnreadRam();
    var dirty = false;

    var dBtn = t.closest('.top-card .dtype-btn');
    if (dBtn) {
      var dtKey = dBtn.getAttribute('data-k152-dtype') || extractTargetFromOnclick152(dBtn, 'ACTIVE_DATA_TYPE');
      var curBr = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? normUp152(ACTIVE_BRAND) : 'ARROW';
      if (dtKey && unread[dtKey + '||' + curBr]) { delete unread[dtKey + '||' + curBr]; dirty = true; }
      var b1 = dBtn.querySelector('.k152-new-badge');
      if (b1) b1.remove();
      if (dirty) persistUnreadRam();
      return;
    }

    var bBtn = t.closest('.top-card .brand-btn');
    if (bBtn) {
      var bName = bBtn.getAttribute('data-k152-brand') || extractTargetFromOnclick152(bBtn, 'ACTIVE_BRAND');
      var curDt = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? normUp152(ACTIVE_DATA_TYPE) : 'TERTIARY';
      if (bName && unread['BRAND||' + bName]) { delete unread['BRAND||' + bName]; dirty = true; }
      if (bName && curDt && unread[curDt + '||' + bName]) { delete unread[curDt + '||' + bName]; dirty = true; }
      var b2 = bBtn.querySelector('.k152-new-badge');
      if (b2) b2.remove();
      if (dirty) persistUnreadRam();
      return;
    }

    var payCard = t.closest('[data-kpay149-pick-brand]');
    if (payCard) {
      var pb = normUp152(payCard.getAttribute('data-kpay149-pick-brand'));
      if (pb && unread['BRAND||' + pb]) { delete unread['BRAND||' + pb]; dirty = true; }
      if (pb && unread['PAYMENT_COLL||' + pb]) { delete unread['PAYMENT_COLL||' + pb]; dirty = true; }
      if (dirty) persistUnreadRam();
    }
  }, true);

  if (typeof Chart !== 'undefined' && Chart.defaults) {
    Chart.defaults.animation = false;
    Chart.defaults.responsiveAnimationDuration = 0;
  }

  var paySearchTimer152 = null;
  document.addEventListener('input', function(ev) {
    if (!ev.target || ev.target.id !== 'kpay149SearchInp') return;
    if (ev._k152Allowed) return;
    ev.stopImmediatePropagation();
    var inpEl = ev.target;
    var val = inpEl.value || '';
    if (paySearchTimer152) clearTimeout(paySearchTimer152);
    paySearchTimer152 = setTimeout(function() {
      var P = window._kritoPayDashV16149;
      if (P && P.STATE) P.STATE.searchQ = val;
      var synthetic = new Event('input', { bubbles: true });
      synthetic._k152Allowed = true;
      inpEl.dispatchEvent(synthetic);
    }, 180);
  }, true);

  if (typeof window.renderApp === 'function' && !window.renderApp._v16152) {
    var origRender152 = window.renderApp;
    window.renderApp = renderApp = function() {
      var res = origRender152.apply(this, arguments);
      applyRedBoxFontsAndBadges152();
      return res;
    };
    window.renderApp._v16152 = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    applyRedBoxFontsAndBadges152();
  }
})();

/* ===== BLOCK S107_installPaymentChartAccuracyPctLabelsAndFreezePanesV16153 ===== */
(function installPaymentChartAccuracyPctLabelsAndFreezePanesV16153() {
  if (window._kritoV16153LivePayFixInstalled) return;
  window._kritoV16153LivePayFixInstalled = true;

  var P = window._kritoPayDashV16149;
  if (!P) return;

  var esc = P.esc, fmtI = P.fmtI, fmtS = P.fmtS, fmtPct = P.fmtPct;

  // =========================================================================
  // 1. FREEZE PANES CSS FOR PAYMENT COLL CALLING SHEET
  // =========================================================================
  var css = [
    '#kpay149CallingSheetCard table{border-collapse:separate !important;border-spacing:0 !important;width:max-content !important;min-width:100% !important;}',
    '#kpay149CallingSheetCard thead th{position:sticky !important;top:0 !important;background:#f8fafc !important;z-index:35 !important;}',
    '#kpay149CallingSheetCard tbody tr.total-row td{background:#eef2ff !important;font-weight:800 !important;}',
    '.kpay153-frz-th-btn{display:inline-flex;align-items:center;gap:2px;margin-left:5px;padding:1px 5px;border-radius:4px;border:1px solid #cbd5e1;background:#ffffff;color:#475569;font-size:9.5px;font-weight:800;cursor:pointer;vertical-align:middle;line-height:1.2;}',
    '.kpay153-frz-th-btn:hover{background:#e0f2fe;border-color:#0284c7;color:#0369a1;}',
    '.kpay153-frz-th-btn.is-primary{border-color:#10b981;background:#ecfdf5;color:#047857;}',
    '.kpay153-frz-th-btn.is-frozen{background:#0284c7 !important;color:#ffffff !important;border-color:#0369a1 !important;}',
    '.kpay153-frz-row-btn{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;margin-left:3px;border-radius:4px;border:1px solid transparent;background:transparent;color:#94a3b8;font-size:9.5px;cursor:pointer;padding:0;vertical-align:middle;}',
    '#kpay149CallingSheetCard tr:hover .kpay153-frz-row-btn{border-color:#cbd5e1;background:#f8fafc;color:#475569;}',
    '.kpay153-frz-row-btn.is-frozen{background:#0284c7 !important;color:#ffffff !important;border-color:#0369a1 !important;}',
    '.kpay153-frz-col{position:sticky !important;background:#ffffff !important;}',
    '#kpay149CallingSheetCard thead th.kpay153-frz-col{background:#f1f5f9 !important;}',
    '#kpay149CallingSheetCard tbody tr.total-row td.kpay153-frz-col{background:#e0e7ff !important;}',
    '.kpay153-frz-col-edge{border-right:2px solid #0284c7 !important;box-shadow:3px 0 6px -2px rgba(2,132,199,0.28) !important;}',
    'tr.kpay153-frz-row > td{position:sticky !important;background:#f0f9ff !important;}',
    'tr.kpay153-frz-row-edge > td{border-bottom:2px solid #0284c7 !important;box-shadow:0 3px 6px -2px rgba(2,132,199,0.24) !important;}',
    '.kpay153-frz-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:8px;background:#e0f2fe;border:1px solid #38bdf8;color:#0369a1;font-size:11px;font-weight:800;white-space:nowrap;}',
    '.kpay153-frz-badge button{background:#0284c7;color:#fff;border:none;border-radius:5px;padding:2px 7px;font-size:10px;font-weight:800;cursor:pointer;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV16153PayFreezeCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  // =========================================================================
  // 2. FIX CHART DATA LABELS PLUGIN: SHOW "%" ON ACH% LINES & CLEAN "₹" ON BARS
  //    (Strictly applies ONLY to Payment Coll canvases: id starts with "kpay")
  // =========================================================================
  function isPctDataset153(ds) {
    if (!ds) return false;
    if (ds._kpayIsPct) return true;
    if (ds.yAxisID === 'yP' || ds.yAxisID === 'yPct') return true;
    var lbl = String(ds.label || '');
    return lbl.indexOf('%') !== -1 || lbl.toUpperCase().indexOf('ACH') !== -1;
  }

  function drawCleanPaymentChartLabels153(chart) {
    try {
      var ctx = chart.ctx;
      if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;
      var cType = (chart.config && chart.config.type) || '';
      var isHoriz = (chart.options && chart.options.indexAxis === 'y');
      var isPie = (cType === 'doughnut' || cType === 'pie');
      var area = chart.chartArea || { left: 0, right: chart.width, top: 0, bottom: chart.height };

      ctx.save();
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      for (var dIdx = 0; dIdx < chart.data.datasets.length; dIdx++) {
        var meta = chart.getDatasetMeta(dIdx);
        if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
        var ds = chart.data.datasets[dIdx];
        var vals = ds.data || [];
        var isPct = isPctDataset153(ds);
        var isLine = (meta.type === 'line' || ds.type === 'line');
        var totalPts = meta.data.length;

        if (isPie) {
          var pieSum = 0;
          for (var k = 0; k < vals.length; k++) pieSum += Math.abs(Number(vals[k]) || 0);
          for (var pi = 0; pi < meta.data.length; pi++) {
            var rv = Number(vals[pi]) || 0;
            if (rv <= 0) continue;
            var elP = meta.data[pi];
            var sweep = Math.abs((elP.endAngle || 0) - (elP.startAngle || 0));
            if (sweep < 0.25) continue;
            var pos = (typeof elP.tooltipPosition === 'function') ? elP.tooltipPosition() : { x: elP.x, y: elP.y };
            var mTxt = String(Math.round(rv));
            var sTxt = pieSum > 0 ? (((rv / pieSum) * 100).toFixed(1) + '%') : '';
            ctx.font = '700 11px Inter, Arial, sans-serif';
            var pw = Math.max(ctx.measureText(mTxt).width, ctx.measureText(sTxt).width) + 12;
            var ph = 26;
            ctx.fillStyle = 'rgba(15,23,42,0.82)';
            ctx.beginPath();
            ctx.roundRect ? ctx.roundRect(pos.x - pw / 2, pos.y - ph / 2, pw, ph, 5) : ctx.rect(pos.x - pw / 2, pos.y - ph / 2, pw, ph);
            ctx.fill();
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#ffffff';
            ctx.fillText(mTxt, pos.x, pos.y - 5);
            ctx.font = '600 9.5px Inter, Arial, sans-serif';
            ctx.fillStyle = '#e2e8f0';
            ctx.fillText(sTxt, pos.x, pos.y + 7);
          }
          continue;
        }

        // Skip dashed target pace line clutter on 31-day chart (keep tooltip only)
        if (Array.isArray(ds.borderDash) && ds.borderDash.length > 0 && totalPts > 6) continue;

        for (var i = 0; i < totalPts; i++) {
          var raw = vals[i];
          if (raw === null || raw === undefined) continue;
          var num = Number(raw);
          if (!isFinite(num) || num === 0) continue;

          // On 31-day daily cumulative line, label only points where bar increased or last point
          if (isLine && !isPct && totalPts > 10 && i < totalPts - 1) {
            var nextN = Number(vals[i + 1]);
            if (isFinite(nextN) && nextN === num) continue;
          }

          var el = meta.data[i];
          if (!el || !isFinite(el.x) || !isFinite(el.y)) continue;

          var txt = isPct ? (num.toFixed(1) + '%') : fmtS(num);
          ctx.font = isPct ? '800 11px Inter, Arial, sans-serif' : '700 10.5px Inter, Arial, sans-serif';

          if (isHoriz) {
            ctx.textBaseline = 'middle';
            var tw = ctx.measureText(txt).width;
            if (el.x + tw + 10 > chart.width - 4) {
              ctx.textAlign = 'right';
              ctx.fillStyle = '#ffffff';
              ctx.fillText(txt, el.x - 6, el.y);
            } else {
              ctx.textAlign = 'left';
              ctx.fillStyle = '#0f172a';
              ctx.fillText(txt, el.x + 6, el.y);
            }
          } else if (isPct) {
            var padX = 5, pillH = 16;
            var pillW = Math.ceil(ctx.measureText(txt).width) + padX * 2;
            var py = Math.max(area.top + 8, el.y - 14);
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.roundRect ? ctx.roundRect(el.x - pillW / 2, py - pillH / 2, pillW, pillH, 4) : ctx.rect(el.x - pillW / 2, py - pillH / 2, pillW, pillH);
            ctx.fill();
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fde68a';
            ctx.fillText(txt, el.x, py);
          } else {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            var dy = Math.max(area.top + 10, el.y - 4);
            ctx.fillStyle = '#0f172a';
            ctx.fillText(txt, el.x, dy);
          }
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function patchChartLabelPluginForPayment153() {
    if (typeof window.Chart === 'undefined') return false;
    var p = null;
    try { if (window.Chart.registry && window.Chart.registry.plugins) p = window.Chart.registry.plugins.get('kritoDataLabelsV1652'); } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; }
    }
    if (!p || typeof p.afterDatasetsDraw !== 'function') return false;
    if (!p.afterDatasetsDraw._v16153Pay) {
      var prevDraw153 = p.afterDatasetsDraw;
      p.afterDatasetsDraw = function(chart) {
        var cid = (chart && chart.canvas && chart.canvas.id) ? String(chart.canvas.id) : '';
        if (cid.indexOf('kpay') === 0) {
          drawCleanPaymentChartLabels153(chart);
          return;
        }
        return prevDraw153.apply(this, arguments);
      };
      p.afterDatasetsDraw._v16153Pay = true;
    }
    return true;
  }
  patchChartLabelPluginForPayment153();
  setTimeout(patchChartLabelPluginForPayment153, 500);

  // =========================================================================
  // 3. BLOCK v16.50 / v16.52 FROM HIJACKING PAYMENT COLL CHARTS (TITLES + DATA)
  // =========================================================================
  P.buildChartsSectionHtml = function(D) {
    var dailyTitle = D.hasExactDays
      ? '📈 1. Daily Collection Bars + Cumulative Trend vs Target Pace'
      : '📈 1. Date-Slab Collection Bars + Cumulative Trend vs Target';
    return '' +
      '<div class="kpay149-charts-grid">' +
        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">' + dailyTitle + '</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartDaily" data-title="' + esc(dailyTitle) + '">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap-lg"><canvas id="kpayChartDaily"></canvas></div>' +
        '</div>' +

        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">🗓️ 2. Monthly Recovery Trend — Target vs Collected &amp; Ach %</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartMonthly" data-title="Monthly Recovery Trend — Target vs Collected & Ach %">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap-lg"><canvas id="kpayChartMonthly"></canvas></div>' +
        '</div>' +

        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">👨‍💼 3. Cluster Recovery — Target vs Collected &amp; Ach %</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartMgr" data-title="Cluster Payment Recovery Performance">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap"><canvas id="kpayChartMgr"></canvas></div>' +
        '</div>' +

        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">🏷️ 4. Brand Recovery Comparison (ARROW • FM • BENSHERMAN)</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartBrand" data-title="Brand Payment Recovery Comparison">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap"><canvas id="kpayChartBrand"></canvas></div>' +
        '</div>' +

        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">🚨 5. High-Priority Pending Balance &amp; 60+ Overdue Doors</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartTopRisk" data-title="High-Priority Pending Balance & 60+ Overdue Doors">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap"><canvas id="kpayChartTopRisk"></canvas></div>' +
        '</div>' +

        '<div class="kpay149-chart-card">' +
          '<div class="kpay149-card-head"><div class="kpay149-card-title">🍩 6. Recovery Health Mix (Door Status Breakdown)</div><button type="button" class="kpay149-exp-btn" data-kpay149-expchart="kpayChartMix" data-title="Recovery Health Mix">⛶ Expand</button></div>' +
          '<div class="kpay149-chart-wrap"><canvas id="kpayChartMix"></canvas></div>' +
        '</div>' +
      '</div>';
  };

  // =========================================================================
  // 4. EXCEL-LIKE FREEZE PANES ON PAYMENT COLL CALLING SHEET
  //    (Default: Frozen up to "Party / Door Name" + Click any Column or Row ❄️)
  // =========================================================================
  var PAY_FROZEN_COL = 2; // 0=#, 1=Priority, 2=Party/Door Name (Default Frozen!)
  var PAY_FROZEN_ROW = -1;
  var PAY_USER_TOUCHED_COL = false;

  function applyPaymentFreezePanes153() {
    var card = document.getElementById('kpay149CallingSheetCard');
    if (!card) return;
    var table = card.querySelector('table');
    if (!table) return;
    var thead = table.querySelector('thead');
    var theadRow = thead ? thead.querySelector('tr') : null;
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var ths = Array.from(theadRow.children);
    var bodyRows = Array.from(tbody.children).filter(function(r) { return r.tagName === 'TR'; });
    var totalRow = bodyRows.find(function(r) { return r.classList.contains('total-row'); }) || null;
    var dataRows = bodyRows.filter(function(r) { return !r.classList.contains('total-row'); });

    // Mount column ❄️ buttons once
    for (var c = 0; c < ths.length; c++) {
      var th = ths[c];
      if (!th.getAttribute('data-pay-orig-th')) th.setAttribute('data-pay-orig-th', (th.textContent || '').trim());
      var origLbl = th.getAttribute('data-pay-orig-th') || '';
      var isPartyCol = (c === 2);
      var btn = th.querySelector('.kpay153-frz-th-btn');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kpay153-frz-th-btn' + (isPartyCol ? ' is-primary' : '');
        btn.setAttribute('data-kpay153-fcol', String(c));
        th.appendChild(btn);
      }
      var isFrz = (PAY_FROZEN_COL === c);
      btn.classList.toggle('is-frozen', isFrz);
      btn.textContent = isPartyCol ? (isFrz ? '❄️ Frozen' : '❄️ Freeze') : '❄️';
      btn.title = isFrz ? ('Unfreeze ' + origLbl) : ('Freeze columns up to ' + origLbl);
    }

    // Mount row ❄️ buttons on data rows
    for (var r = 0; r < dataRows.length; r++) {
      var numTd = dataRows[r].children[0];
      if (!numTd) continue;
      if (!numTd.querySelector('.kpay153-frz-row-btn')) {
        var rBtn = document.createElement('button');
        rBtn.type = 'button';
        rBtn.className = 'kpay153-frz-row-btn';
        rBtn.setAttribute('data-kpay153-frow', String(r));
        rBtn.textContent = '❄️';
        rBtn.title = 'Freeze top rows up to Row ' + (r + 1);
        numTd.appendChild(rBtn);
      }
      var rb = numTd.querySelector('.kpay153-frz-row-btn');
      if (rb) rb.classList.toggle('is-frozen', r === PAY_FROZEN_ROW);
    }

    // Reset previous sticky styles cleanly
    for (var ci = 0; ci < ths.length; ci++) {
      ths[ci].classList.remove('kpay153-frz-col', 'kpay153-frz-col-edge');
      ths[ci].style.left = '';
      ths[ci].style.zIndex = '35';
    }
    for (var br = 0; br < bodyRows.length; br++) {
      var tr = bodyRows[br];
      tr.classList.remove('kpay153-frz-row', 'kpay153-frz-row-edge');
      for (var j = 0; j < tr.children.length; j++) {
        tr.children[j].classList.remove('kpay153-frz-col', 'kpay153-frz-col-edge');
        tr.children[j].style.left = '';
        tr.children[j].style.top = '';
        tr.children[j].style.zIndex = '';
      }
    }

    if (PAY_FROZEN_COL >= ths.length) PAY_FROZEN_COL = ths.length - 1;
    var effRow = Math.min(PAY_FROZEN_ROW, dataRows.length - 1);

    // Apply Column Freeze (sticky left offsets)
    if (PAY_FROZEN_COL >= 0) {
      var lefts = [], cumL = 0;
      for (var k = 0; k <= PAY_FROZEN_COL; k++) {
        lefts.push(cumL);
        cumL += ths[k].getBoundingClientRect().width;
      }
      for (var hc = 0; hc <= PAY_FROZEN_COL; hc++) {
        ths[hc].classList.add('kpay153-frz-col');
        if (hc === PAY_FROZEN_COL) ths[hc].classList.add('kpay153-frz-col-edge');
        ths[hc].style.left = lefts[hc] + 'px';
        ths[hc].style.zIndex = '55';
      }
      for (var ri = 0; ri < bodyRows.length; ri++) {
        var rowEl = bodyRows[ri];
        for (var bc = 0; bc <= PAY_FROZEN_COL && bc < rowEl.children.length; bc++) {
          var td = rowEl.children[bc];
          td.classList.add('kpay153-frz-col');
          if (bc === PAY_FROZEN_COL) td.classList.add('kpay153-frz-col-edge');
          td.style.left = lefts[bc] + 'px';
          td.style.zIndex = '20';
        }
      }
    }

    // Keep Σ TOTAL row sticky right below <thead>, and freeze top data rows below it if chosen
    var theadH = thead ? thead.getBoundingClientRect().height : 34;
    var cumTop = theadH;
    if (totalRow) {
      totalRow.classList.add('kpay153-frz-row');
      if (effRow < 0) totalRow.classList.add('kpay153-frz-row-edge');
      for (var tc = 0; tc < totalRow.children.length; tc++) {
        totalRow.children[tc].style.top = cumTop + 'px';
        totalRow.children[tc].style.zIndex = (PAY_FROZEN_COL >= 0 && tc <= PAY_FROZEN_COL) ? '48' : '32';
      }
      cumTop += totalRow.getBoundingClientRect().height;
    }
    if (effRow >= 0) {
      for (var fr = 0; fr <= effRow; fr++) {
        var fTr = dataRows[fr];
        fTr.classList.add('kpay153-frz-row');
        if (fr === effRow) fTr.classList.add('kpay153-frz-row-edge');
        for (var fc = 0; fc < fTr.children.length; fc++) {
          fTr.children[fc].style.top = cumTop + 'px';
          fTr.children[fc].style.zIndex = (PAY_FROZEN_COL >= 0 && fc <= PAY_FROZEN_COL) ? '44' : '28';
        }
        cumTop += fTr.getBoundingClientRect().height;
      }
    }

    // Status Pill in Calling Sheet Header
    var headBar = card.querySelector('.kpay149-card-head');
    if (headBar) {
      var oldB = document.getElementById('kpay153FreezeStatusPill');
      if (PAY_FROZEN_COL < 0 && effRow < 0) {
        if (oldB) oldB.remove();
      } else {
        var parts = [];
        if (PAY_FROZEN_COL >= 0 && ths[PAY_FROZEN_COL]) parts.push('Col: ' + (ths[PAY_FROZEN_COL].getAttribute('data-pay-orig-th') || '').replace(/\(Click.*\)/i, '').trim());
        if (effRow >= 0) parts.push('Rows: 1–' + (effRow + 1));
        if (!oldB) {
          oldB = document.createElement('span');
          oldB.id = 'kpay153FreezeStatusPill';
          oldB.className = 'kpay153-frz-badge';
          var titleBox = headBar.firstElementChild;
          if (titleBox) titleBox.appendChild(oldB);
        }
        oldB.innerHTML = '<span>❄️ ' + esc(parts.join(' | ')) + '</span><button type="button" data-kpay153-unfreeze="1">✖ Unfreeze</button>';
      }
    }
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var fCol = t.closest('[data-kpay153-fcol]');
    if (fCol) {
      ev.preventDefault(); ev.stopPropagation();
      var ci = parseInt(fCol.getAttribute('data-kpay153-fcol') || '-1', 10);
      PAY_USER_TOUCHED_COL = true;
      PAY_FROZEN_COL = (PAY_FROZEN_COL === ci) ? -1 : ci;
      applyPaymentFreezePanes153();
      return;
    }

    var fRow = t.closest('[data-kpay153-frow]');
    if (fRow) {
      ev.preventDefault(); ev.stopPropagation();
      var ri = parseInt(fRow.getAttribute('data-kpay153-frow') || '-1', 10);
      PAY_FROZEN_ROW = (PAY_FROZEN_ROW === ri) ? -1 : ri;
      applyPaymentFreezePanes153();
      return;
    }

    if (t.closest('[data-kpay153-unfreeze="1"]')) {
      ev.preventDefault(); ev.stopPropagation();
      PAY_USER_TOUCHED_COL = true;
      PAY_FROZEN_COL = -1;
      PAY_FROZEN_ROW = -1;
      applyPaymentFreezePanes153();
      return;
    }

    if (t.closest('#kritoPayCollDashRootV16149')) {
      setTimeout(applyPaymentFreezePanes153, 35);
    }
  }, true);

  document.addEventListener('change', function(ev) {
    if (ev.target && (ev.target.id === 'kpay149MgrSel' || ev.target.id === 'kpay149SortSel')) {
      setTimeout(applyPaymentFreezePanes153, 35);
    }
  }, true);

  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'kpay149SearchInp') {
      setTimeout(applyPaymentFreezePanes153, 220);
    }
  }, true);

  window.addEventListener('resize', function() {
    if (P.isPaymentModeActive && P.isPaymentModeActive()) {
      applyPaymentFreezePanes153();
    }
  });

  // Apply cleanly after every renderApp
  if (typeof window.renderApp === 'function' && !window.renderApp._v16153Live) {
    var origRender153 = window.renderApp;
    window.renderApp = renderApp = function() {
      var res = origRender153.apply(this, arguments);
      if (P.isPaymentModeActive && P.isPaymentModeActive()) {
        patchChartLabelPluginForPayment153();
        requestAnimationFrame(applyPaymentFreezePanes153);
      }
      return res;
    };
    window.renderApp._v16153Live = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && P.isPaymentModeActive && P.isPaymentModeActive()) {
    patchChartLabelPluginForPayment153();
    if (typeof window.renderApp === 'function') window.renderApp();
  }
})();

/* ===== BLOCK S108_fixPaymentFreezePanesUltraFastV16155 ===== */
(function fixPaymentFreezePanesUltraFastV16155() {
  if (window._kritoV16155PayFreezeOk) return;
  window._kritoV16155PayFreezeOk = true;

  var P = window._kritoPayDashV16149;
  if (!P) return;
  var esc = P.esc;

  var css = [
    /* Remove contain:layout on Calling Sheet card so Chrome sticky never glitches */
    '#kpay149CallingSheetCard{contain:none !important;}',

    /* Block v16.39/v16.40 tfoot hijack strictly inside Payment Coll ONLY */
    '#kritoPayCollDashRootV16149 table > tfoot.krito-top-total-tfoot-v1639{display:none !important;}',
    '#kritoPayCollDashRootV16149 table > thead{display:table-header-group !important;}',
    '#kritoPayCollDashRootV16149 tbody > tr.total-row.krito-bottom-tot-hidden-v1639{display:table-row !important;}',

    /* Preserve normal font & padding on exempt bypass class inside Payment Coll */
    '#kritoPayCollDashRootV16149 table.krito-dw-unit-tbl-v1638{font-size:12.5px !important;border-collapse:separate !important;border-spacing:0 !important;}',
    '#kritoPayCollDashRootV16149 table.krito-dw-unit-tbl-v1638 th{padding:9px 11px !important;font-weight:700 !important;}',
    '#kritoPayCollDashRootV16149 table.krito-dw-unit-tbl-v1638 td{padding:8px 11px !important;border-bottom:1px solid #e2e8f0 !important;}',

    /* Calling Sheet Exact Excel Freeze Panes Stack */
    '#kpay149CallingSheetCard table{width:max-content !important;min-width:100% !important;border-collapse:separate !important;border-spacing:0 !important;}',
    '#kpay149CallingSheetCard th, #kpay149CallingSheetCard td{background-clip:padding-box !important;}',

    /* Row 1: Header (Non-Frozen z:60 | Frozen Left Corner z:90 -> ALWAYS ON TOP!) */
    '#kpay149CallingSheetCard table > thead > tr > th{position:sticky !important;top:0px !important;z-index:60 !important;background:#f8fafc !important;border-bottom:2px solid #cbd5e1 !important;}',
    '#kpay149CallingSheetCard table > thead > tr > th.k155-fcol{position:sticky !important;top:0px !important;z-index:90 !important;background:#f1f5f9 !important;}',
    '#kpay149CallingSheetCard table > thead > tr > th.k155-fcol-edge{border-right:2px solid #0284c7 !important;box-shadow:3px 0 6px -2px rgba(2,132,199,0.32) !important;}',

    /* Row 2: Σ TOTAL Row (Non-Frozen z:50 | Frozen Left Corner z:75) */
    '#kpay149CallingSheetCard table > tbody > tr.total-row > td{position:sticky !important;z-index:50 !important;background:#eef2ff !important;color:#1e1b4b !important;font-weight:800 !important;border-top:1px solid #c7d2fe !important;border-bottom:2px solid #4f46e5 !important;}',
    '#kpay149CallingSheetCard table > tbody > tr.total-row > td.k155-fcol{position:sticky !important;z-index:75 !important;background:#e0e7ff !important;}',
    '#kpay149CallingSheetCard table > tbody > tr.total-row > td.k155-fcol-edge{border-right:2px solid #0284c7 !important;box-shadow:3px 0 6px -2px rgba(2,132,199,0.32) !important;}',

    /* Data Rows: Frozen Left Columns (z:25) */
    '#kpay149CallingSheetCard table > tbody > tr:not(.total-row) > td.k155-fcol{position:sticky !important;z-index:25 !important;background:#ffffff !important;}',
    '#kpay149CallingSheetCard table > tbody > tr:not(.total-row) > td.k155-fcol-edge{border-right:2px solid #0284c7 !important;box-shadow:3px 0 6px -2px rgba(2,132,199,0.28) !important;}',

    /* User-Frozen Top Data Rows (z:35 | Frozen Corner z:45) */
    '#kpay149CallingSheetCard table > tbody > tr:not(.total-row).k155-frow > td{position:sticky !important;z-index:35 !important;background:#f0f9ff !important;}',
    '#kpay149CallingSheetCard table > tbody > tr:not(.total-row).k155-frow > td.k155-fcol{position:sticky !important;z-index:45 !important;background:#e0f2fe !important;}',
    '#kpay149CallingSheetCard table > tbody > tr:not(.total-row).k155-frow-edge > td{border-bottom:2px solid #0284c7 !important;box-shadow:0 3px 6px -2px rgba(2,132,199,0.24) !important;}',

    /* Manager Summary table inside Payment Coll: clean sticky header */
    '#kritoPayCollDashRootV16149 .kpay149-card:not(#kpay149CallingSheetCard) table > thead > tr > th{position:sticky !important;top:0px !important;z-index:25 !important;background:#f8fafc !important;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV16155PayFreezeCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var FRZ_COL = 2;  // Default: Frozen up to Column 2 (Party / Door Name)
  var FRZ_ROW = -1; // Default: Header + Σ TOTAL frozen

  function shieldPaymentTablesFromOldScripts155() {
    var root = document.getElementById('kritoPayCollDashRootV16149');
    if (!root) return;
    var tbls = root.querySelectorAll('table');
    for (var i = 0; i < tbls.length; i++) {
      var tbl = tbls[i];
      if (!tbl.classList.contains('krito-dw-unit-tbl-v1638')) {
        tbl.classList.add('krito-dw-unit-tbl-v1638');
      }
      tbl.classList.remove('krito-has-top-total-v1639');
      var tf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
      if (tf) tf.remove();
      var hidTot = tbl.querySelector('tr.total-row.krito-bottom-tot-hidden-v1639');
      if (hidTot) hidTot.classList.remove('krito-bottom-tot-hidden-v1639');
    }
  }

  function applyPayFreezeNow155(force) {
    if (!P.isPaymentModeActive || !P.isPaymentModeActive()) return;
    shieldPaymentTablesFromOldScripts155();

    var card = document.getElementById('kpay149CallingSheetCard');
    if (!card) return;
    if (!force && card.getAttribute('data-k155-ready') === '1') return;

    var table = card.querySelector('table');
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var ths = Array.from(theadRow.children);
    var bodyRows = Array.from(tbody.children).filter(function(r) { return r.tagName === 'TR'; });
    var totalRow = bodyRows.find(function(r) { return r.classList.contains('total-row'); }) || null;
    var dataRows = bodyRows.filter(function(r) { return !r.classList.contains('total-row'); });

    if (FRZ_COL >= ths.length) FRZ_COL = ths.length - 1;
    var effRow = Math.min(FRZ_ROW, dataRows.length - 1);

    // Mount / sync ❄️ column buttons
    for (var c = 0; c < ths.length; c++) {
      var th = ths[c];
      if (!th.getAttribute('data-k155-lbl')) {
        var oldBtn = th.querySelector('.kpay153-frz-th-btn');
        if (oldBtn) oldBtn.remove();
        th.setAttribute('data-k155-lbl', (th.textContent || '').trim());
      }
      var lbl = th.getAttribute('data-k155-lbl') || '';
      var isParty = (c === 2);
      var btn = th.querySelector('.kpay153-frz-th-btn');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kpay153-frz-th-btn' + (isParty ? ' is-primary' : '');
        btn.setAttribute('data-kpay153-fcol', String(c));
        th.appendChild(btn);
      }
      var isOn = (FRZ_COL === c);
      btn.classList.toggle('is-frozen', isOn);
      btn.textContent = isParty ? (isOn ? '❄️ Frozen' : '❄️ Freeze') : '❄️';
      btn.title = isOn ? ('Unfreeze ' + lbl) : ('Freeze up to ' + lbl);
    }

    // Mount / sync ❄️ row buttons
    for (var r = 0; r < dataRows.length; r++) {
      var td0 = dataRows[r].children[0];
      if (!td0) continue;
      var rb = td0.querySelector('.kpay153-frz-row-btn');
      if (!rb) {
        rb = document.createElement('button');
        rb.type = 'button';
        rb.className = 'kpay153-frz-row-btn';
        rb.setAttribute('data-kpay153-frow', String(r));
        rb.textContent = '❄️';
        rb.title = 'Freeze top rows up to Row ' + (r + 1);
        td0.appendChild(rb);
      }
      rb.classList.toggle('is-frozen', r === effRow);
    }

    // SINGLE PURE-READ PASS (measure all widths & heights BEFORE any style writes!)
    var lefts = [];
    if (FRZ_COL >= 0) {
      var cumL = 0;
      for (var m = 0; m <= FRZ_COL; m++) {
        lefts.push(Math.floor(cumL));
        cumL += ths[m].getBoundingClientRect().width;
      }
    }
    var theadH = Math.floor(theadRow.getBoundingClientRect().height || 34);
    var totalH = totalRow ? Math.floor(totalRow.getBoundingClientRect().height || 34) : 0;
    var frozenRowTops = [];
    if (effRow >= 0) {
      var curT = theadH + totalH;
      for (var mr = 0; mr <= effRow; mr++) {
        frozenRowTops.push(curT);
        curT += Math.floor(dataRows[mr].getBoundingClientRect().height || 32);
      }
    }

    // SINGLE PURE-WRITE PASS (zero layout thrashing!)
    for (var hc = 0; hc < ths.length; hc++) {
      var hEl = ths[hc];
      hEl.classList.remove('kpay153-frz-col', 'kpay153-frz-col-edge', 'krito-xfrz-hdr-v1640', 'krito-xfrz-edge-v1640', 'k155-fcol', 'k155-fcol-edge');
      hEl.style.removeProperty('top');
      hEl.style.removeProperty('z-index');
      if (FRZ_COL >= 0 && hc <= FRZ_COL) {
        hEl.classList.add('k155-fcol');
        if (hc === FRZ_COL) hEl.classList.add('k155-fcol-edge');
        hEl.style.left = lefts[hc] + 'px';
      } else {
        hEl.style.removeProperty('left');
      }
    }

    for (var ri = 0; ri < bodyRows.length; ri++) {
      var tr = bodyRows[ri];
      var isTot = (tr === totalRow);
      var dIdx = isTot ? -1 : dataRows.indexOf(tr);
      var isFrzDataRow = (!isTot && effRow >= 0 && dIdx >= 0 && dIdx <= effRow);

      tr.classList.remove('kpay153-frz-row', 'kpay153-frz-row-edge', 'k155-frow', 'k155-frow-edge');
      if (isFrzDataRow) {
        tr.classList.add('k155-frow');
        if (dIdx === effRow) tr.classList.add('k155-frow-edge');
      }

      var cells = tr.children;
      for (var bc = 0; bc < cells.length; bc++) {
        var td = cells[bc];
        td.classList.remove('kpay153-frz-col', 'kpay153-frz-col-edge', 'krito-xfrz-body-v1640', 'krito-xfrz-edge-v1640', 'k155-fcol', 'k155-fcol-edge');
        td.style.removeProperty('z-index');

        if (FRZ_COL >= 0 && bc <= FRZ_COL) {
          td.classList.add('k155-fcol');
          if (bc === FRZ_COL) td.classList.add('k155-fcol-edge');
          td.style.left = lefts[bc] + 'px';
        } else {
          td.style.removeProperty('left');
        }

        if (isTot) {
          td.style.top = theadH + 'px';
        } else if (isFrzDataRow) {
          td.style.top = frozenRowTops[dIdx] + 'px';
        } else {
          td.style.removeProperty('top');
        }
      }
    }

    // Status pill in Calling Sheet header
    var headBar = card.querySelector('.kpay149-card-head');
    if (headBar) {
      var pill = document.getElementById('kpay153FreezeStatusPill');
      if (FRZ_COL < 0 && effRow < 0) {
        if (pill) pill.remove();
      } else {
        var parts = [];
        if (FRZ_COL >= 0 && ths[FRZ_COL]) {
          parts.push('Col: ' + (ths[FRZ_COL].getAttribute('data-k155-lbl') || '').replace(/\(Click.*\)/i, '').trim());
        }
        if (effRow >= 0) parts.push('Rows: 1–' + (effRow + 1));
        if (!pill) {
          pill = document.createElement('span');
          pill.id = 'kpay153FreezeStatusPill';
          pill.className = 'kpay153-frz-badge';
          if (headBar.firstElementChild) headBar.firstElementChild.appendChild(pill);
        }
        pill.innerHTML = '<span>❄️ ' + esc(parts.join(' | ')) + '</span><button type="button" data-kpay153-unfreeze="1">✖ Unfreeze</button>';
      }
    }

    card.setAttribute('data-k155-ready', '1');
  }

  var timer155 = null;
  function scheduleAfterRender155(delayMs, force) {
    if (timer155) clearTimeout(timer155);
    timer155 = setTimeout(function() {
      timer155 = null;
      applyPayFreezeNow155(!!force);
    }, delayMs);
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var fCol = t.closest('[data-kpay153-fcol]');
    if (fCol) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var ci = parseInt(fCol.getAttribute('data-kpay153-fcol') || '-1', 10);
      FRZ_COL = (FRZ_COL === ci) ? -1 : ci;
      applyPayFreezeNow155(true);
      return;
    }

    var fRow = t.closest('[data-kpay153-frow]');
    if (fRow) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var ri = parseInt(fRow.getAttribute('data-kpay153-frow') || '-1', 10);
      FRZ_ROW = (FRZ_ROW === ri) ? -1 : ri;
      applyPayFreezeNow155(true);
      return;
    }

    if (t.closest('[data-kpay153-unfreeze="1"]')) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      FRZ_COL = -1;
      FRZ_ROW = -1;
      applyPayFreezeNow155(true);
      return;
    }

    if (t.closest('.top-card .dtype-btn, .top-card .brand-btn, .top-card .view-switch-btn, #kritoPayCollDashRootV16149 button, #kritoPayCollDashRootV16149 [data-kpay149-pick-brand], #kritoPayCollDashRootV16149 [data-kpay149-mgr-pick], #kritoPayCollDashRootV16149 [data-kpay149-qfilter]')) {
      scheduleAfterRender155(75, false);
    }
  }, true);

  document.addEventListener('change', function(ev) {
    if (ev.target && (ev.target.id === 'kpay149MgrSel' || ev.target.id === 'kpay149SortSel')) {
      scheduleAfterRender155(45, false);
    }
  }, true);

  document.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'kpay149SearchInp') {
      scheduleAfterRender155(230, false);
    }
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && P.isPaymentModeActive && P.isPaymentModeActive()) {
      scheduleAfterRender155(45, true);
    }
  });

  var rszTimer155 = null;
  window.addEventListener('resize', function() {
    if (!P.isPaymentModeActive || !P.isPaymentModeActive()) return;
    if (rszTimer155) clearTimeout(rszTimer155);
    rszTimer155 = setTimeout(function() { applyPayFreezeNow155(true); }, 100);
  });

  if (typeof window.renderApp === 'function' && !window.renderApp._v16155Pay) {
    var origRender155 = window.renderApp;
    window.renderApp = renderApp = function() {
      var res = origRender155.apply(this, arguments);
      if (P.isPaymentModeActive && P.isPaymentModeActive()) {
        applyPayFreezeNow155(true);
        scheduleAfterRender155(65, false);
      }
      return res;
    };
    window.renderApp._v16155Pay = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && P.isPaymentModeActive && P.isPaymentModeActive()) {
    applyPayFreezeNow155(true);
  }
})();

/* ===== BLOCK S109_installSplitMediaLockScreenAndFullScreenStudioV16157 ===== */
(function installSplitMediaLockScreenAndFullScreenStudioV16157() {
  if (window._kritoV16157GateInstalled) return;
  window._kritoV16157GateInstalled = true;
  window._kritoV16156GateInstalled = true;

  var sp157 = new URLSearchParams(window.location.search || '');
  if (sp157.get('ba') === '1' || sp157.has('ba_unit') || sp157.has('unit_name')) return;

  ['kritoGateOverlayV16156', 'kritoV16156GateCss'].forEach(function(id) {
    var n = document.getElementById(id);
    if (n) try { n.remove(); } catch (e) {}
  });

  var FB_PROJECT = 'krito-8feb5';
  var FB_KEY = 'AIzaSyA6mTlRGDuCcAYhxe10XzfXhv3JzETAxSw';
  var FS_COL = 'krito_cloud_config';
  var FS_DOC = 'gate_media_cfg_v1';
  var LS_CFG_KEY = 'krito_gate_media_cfg_v16157';
  var LS_EMAIL_KEY = 'krito_gate_admin_email_v16158';
  var LS_GH_KEY = 'krito_gh_media_cfg_v16164';
  var LOCAL_PREVIEW_BY_PATH = {};

  function detectGitHubDefaultsFromLocation164() {
    var owner = '', repo = '';
    try {
      var host = String(window.location.hostname || '').trim();
      var mHost = host.match(/^([a-z0-9-]+)\.github\.io$/i);
      if (mHost && mHost[1]) {
        owner = mHost[1];
        var parts = String(window.location.pathname || '').split('/').filter(Boolean);
        if (parts.length > 0 && parts[0].indexOf('.') === -1) repo = parts[0];
        else repo = host;
      }
    } catch (e) {}
    return { owner: owner, repo: repo, branch: 'main', folder: 'gate_media', token: '' };
  }

  function loadGhCfg164() {
    var defs = detectGitHubDefaultsFromLocation164();
    try {
      var saved = JSON.parse(localStorage.getItem(LS_GH_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        return {
          owner: String(saved.owner || defs.owner || '').trim(),
          repo: String(saved.repo || defs.repo || '').trim(),
          branch: String(saved.branch || defs.branch || 'main').trim() || 'main',
          folder: String(saved.folder !== undefined ? saved.folder : defs.folder).replace(/^\/+|\/+$/g, '').trim(),
          token: String(saved.token || '').trim()
        };
      }
    } catch (e) {}
    return defs;
  }

  function saveGhCfg164(cfg) {
    var clean = {
      owner: String((cfg && cfg.owner) || '').trim(),
      repo: String((cfg && cfg.repo) || '').trim(),
      branch: String((cfg && cfg.branch) || 'main').trim() || 'main',
      folder: String((cfg && cfg.folder !== undefined) ? cfg.folder : 'gate_media').replace(/^\/+|\/+$/g, '').trim(),
      token: String((cfg && cfg.token) || '').trim()
    };
    try { localStorage.setItem(LS_GH_KEY, JSON.stringify(clean)); } catch (e) {}
    return clean;
  }

  function isGhReady164(cfg) {
    var c = cfg || loadGhCfg164();
    return !!(c.owner && c.repo && c.token);
  }

  function encodeGhPath164(path) {
    return String(path || '').replace(/^\/+/, '').split('/').filter(Boolean).map(encodeURIComponent).join('/');
  }

  function isSafeMediaExt164(path) {
    return /\.(mp4|webm|mov|m4v|ogv|ogg|jpg|jpeg|png|webp|avif|gif|svg|bmp)$/i.test(String(path || '').trim());
  }

  function sanitizeGhFilename164(origName, mimeType) {
    var raw = String(origName || '').trim();
    var dot = raw.lastIndexOf('.');
    var base = dot > 0 ? raw.slice(0, dot) : (raw || 'media');
    var ext = dot > 0 ? raw.slice(dot).toLowerCase().replace(/[^a-z0-9.]/g, '') : '';
    if (!ext || !isSafeMediaExt164('a' + ext)) {
      var mt = String(mimeType || '').toLowerCase();
      if (mt.indexOf('mp4') !== -1) ext = '.mp4';
      else if (mt.indexOf('webm') !== -1) ext = '.webm';
      else if (mt.indexOf('quicktime') !== -1) ext = '.mov';
      else if (mt.indexOf('gif') !== -1) ext = '.gif';
      else if (mt.indexOf('png') !== -1) ext = '.png';
      else if (mt.indexOf('webp') !== -1) ext = '.webp';
      else if (mt.indexOf('video/') === 0) ext = '.mp4';
      else ext = '.jpg';
    }
    base = base.toLowerCase().replace(/[^a-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 38) || 'media';
    return base + '_' + Date.now().toString(36) + ext;
  }

  function resolveGitHubRepoPath164(rawUrl, ghCfg) {
    var c = ghCfg || loadGhCfg164();
    var u = String(rawUrl || '').trim().split(/[?#]/)[0].trim();
    if (!u) return '';
    if (u.indexOf('./') === 0) {
      var rel = u.slice(2).replace(/^\/+/, '');
      return isSafeMediaExt164(rel) ? rel : '';
    }
    if (/^[a-z0-9_.-]+(?:\/[a-z0-9_.-]+)*$/i.test(u) && u.indexOf('://') === -1) {
      return isSafeMediaExt164(u) ? u : '';
    }
    if (c.owner && c.repo) {
      var rawPrefix = 'https://raw.githubusercontent.com/' + c.owner + '/' + c.repo + '/';
      if (u.toLowerCase().indexOf(rawPrefix.toLowerCase()) === 0) {
        var rest = u.slice(rawPrefix.length);
        var slIdx = rest.indexOf('/');
        if (slIdx !== -1) {
          var p1 = decodeURIComponent(rest.slice(slIdx + 1));
          return isSafeMediaExt164(p1) ? p1 : '';
        }
      }
      var pagesPrefix = 'https://' + c.owner + '.github.io/' + c.repo + '/';
      if (u.toLowerCase().indexOf(pagesPrefix.toLowerCase()) === 0) {
        var p2 = decodeURIComponent(u.slice(pagesPrefix.length));
        return isSafeMediaExt164(p2) ? p2 : '';
      }
    }
    return '';
  }

  function fileToBase64Pure164(file) {
    return new Promise(function(resolve, reject) {
      var fr = new FileReader();
      fr.onload = function() {
        var res = String(fr.result || '');
        var idx = res.indexOf(',');
        if (idx === -1) reject(new Error('File base64 encoding failed.'));
        else resolve(res.slice(idx + 1));
      };
      fr.onerror = function() { reject(new Error('Local file read error.')); };
      fr.readAsDataURL(file);
    });
  }

  function fmtBytes164(bytes) {
    var b = Number(bytes) || 0;
    if (b >= 1048576) return (b / 1048576).toFixed(2) + ' MB';
    if (b >= 1024) return Math.round(b / 1024) + ' KB';
    return b + ' B';
  }

  async function ghTestConnection164(cfg) {
    var c = cfg || loadGhCfg164();
    if (!c.owner || !c.repo || !c.token) throw new Error('Owner, Repo aur GitHub Token teeno zaroori hain.');
    var url = 'https://api.github.com/repos/' + encodeURIComponent(c.owner) + '/' + encodeURIComponent(c.repo);
    var res = await fetch(url, {
      headers: { 'Accept': 'application/vnd.github+json', 'Authorization': 'Bearer ' + c.token }
    });
    var data = null;
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) {
      var msg = (data && data.message) ? data.message : ('HTTP ' + res.status);
      if (res.status === 401) throw new Error('Invalid GitHub Token (401). Naya token check karein.');
      if (res.status === 404) throw new Error('Repo nahi mila (404). Owner/Repo name ya Token repo access check karein.');
      throw new Error('GitHub Error: ' + msg);
    }
    if (data && data.permissions && data.permissions.push === false) {
      throw new Error('Is Token ko Write/Push permission nahi hai. Contents: Read & Write select karein.');
    }
    return { defaultBranch: (data && data.default_branch) ? data.default_branch : (c.branch || 'main'), fullName: data && data.full_name };
  }

  async function ghUploadFile164(file, cfg) {
    var c = cfg || loadGhCfg164();
    if (!isGhReady164(c)) throw new Error('Pehle 🐙 GitHub Setup mein apna Token save karein.');
    if (file.size > 48 * 1024 * 1024) {
      throw new Error('File 48 MB se badi hai (' + fmtBytes164(file.size) + '). GitHub upload ke liye 25 MB ke andar compress karein.');
    }
    var fname = sanitizeGhFilename164(file.name, file.type);
    var repoPath = c.folder ? (c.folder + '/' + fname) : fname;
    var b64 = await fileToBase64Pure164(file);
    var apiUrl = 'https://api.github.com/repos/' + encodeURIComponent(c.owner) + '/' + encodeURIComponent(c.repo) + '/contents/' + encodeGhPath164(repoPath);
    var res = await fetch(apiUrl, {
      method: 'PUT',
      headers: {
        'Accept': 'application/vnd.github+json',
        'Authorization': 'Bearer ' + c.token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: 'KRITO Studio upload: ' + repoPath,
        content: b64,
        branch: c.branch || 'main'
      })
    });
    var data = null;
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) {
      var msg = (data && data.message) ? data.message : ('HTTP ' + res.status);
      if (res.status === 401 || res.status === 403) throw new Error('GitHub Permission Error (' + res.status + '): Token mein Contents: Read & Write check karein.');
      if (res.status === 404) throw new Error('Repo ya Branch "' + (c.branch || 'main') + '" nahi mila (404). 🐙 GitHub Setup check karein.');
      throw new Error('GitHub Upload Failed: ' + msg);
    }
    return {
      repoPath: repoPath,
      relUrl: './' + repoPath,
      sha: (data && data.content && data.content.sha) ? data.content.sha : '',
      size: file.size
    };
  }

  async function ghDeleteFile164(repoPath, knownSha, cfg) {
    var c = cfg || loadGhCfg164();
    if (!isGhReady164(c)) throw new Error('Pehle 🐙 GitHub Setup mein apna Token save karein.');
    var cleanPath = String(repoPath || '').replace(/^\/+/, '').trim();
    if (!cleanPath || !isSafeMediaExt164(cleanPath)) {
      throw new Error('Safety Lock: Sirf media files (.mp4/.webm/.jpg/.png/.gif/.webp) hi GitHub se delete ki ja sakti hain.');
    }
    var apiUrl = 'https://api.github.com/repos/' + encodeURIComponent(c.owner) + '/' + encodeURIComponent(c.repo) + '/contents/' + encodeGhPath164(cleanPath);
    var sha = String(knownSha || '').trim();
    if (!sha) {
      var getRes = await fetch(apiUrl + '?ref=' + encodeURIComponent(c.branch || 'main') + '&_t=' + Date.now(), {
        headers: { 'Accept': 'application/vnd.github+json', 'Authorization': 'Bearer ' + c.token }
      });
      if (getRes.status === 404) return { alreadyDeleted: true, repoPath: cleanPath };
      var getData = null;
      try { getData = await getRes.json(); } catch (e) {}
      if (!getRes.ok || !getData || !getData.sha) {
        throw new Error('GitHub file info fetch failed (' + getRes.status + '): ' + ((getData && getData.message) || 'Unknown'));
      }
      sha = getData.sha;
    }
    var delRes = await fetch(apiUrl, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/vnd.github+json',
        'Authorization': 'Bearer ' + c.token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: 'KRITO Studio delete: ' + cleanPath,
        sha: sha,
        branch: c.branch || 'main'
      })
    });
    if (delRes.status === 404) return { alreadyDeleted: true, repoPath: cleanPath };
    var delData = null;
    try { delData = await delRes.json(); } catch (e) {}
    if (!delRes.ok) {
      throw new Error('GitHub Delete Failed (' + delRes.status + '): ' + ((delData && delData.message) || 'Check token permissions'));
    }
    return { alreadyDeleted: false, repoPath: cleanPath };
  }

  async function ghListMediaFiles164(cfg) {
    var c = cfg || loadGhCfg164();
    if (!isGhReady164(c)) throw new Error('Pehle 🐙 GitHub Setup mein apna Token save karein.');
    var folderPath = c.folder ? encodeGhPath164(c.folder) : '';
    var apiUrl = 'https://api.github.com/repos/' + encodeURIComponent(c.owner) + '/' + encodeURIComponent(c.repo) + '/contents' + (folderPath ? ('/' + folderPath) : '') + '?ref=' + encodeURIComponent(c.branch || 'main') + '&_t=' + Date.now();
    var res = await fetch(apiUrl, {
      headers: { 'Accept': 'application/vnd.github+json', 'Authorization': 'Bearer ' + c.token }
    });
    if (res.status === 404) return [];
    var data = null;
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) {
      throw new Error('GitHub List Failed (' + res.status + '): ' + ((data && data.message) || 'Check config'));
    }
    if (!Array.isArray(data)) return [];
    return data.filter(function(item) {
      return item && item.type === 'file' && isSafeMediaExt164(item.name);
    }).map(function(item) {
      return {
        name: item.name,
        path: item.path,
        relUrl: './' + item.path,
        sha: item.sha,
        size: item.size || 0,
        isVideo: /\.(mp4|webm|mov|m4v|ogv|ogg)$/i.test(item.name)
      };
    }).sort(function(a, b) { return b.name.localeCompare(a.name); });
  }
  function hasValidAdminSession157() {
    var s = window._kritoFbAdminSession;
    return !!(s && s.idToken && Date.now() < s.expiresAtMs);
  }
  async function firebaseAdminSignInRest157(email, password) {
    var url = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + encodeURIComponent(FB_KEY);
    var res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: password, returnSecureToken: true })
    });
    var data = null;
    try { data = await res.json(); } catch (e) {}
    if (!res.ok || !data || !data.idToken) {
      var code = (data && data.error && data.error.message) ? String(data.error.message) : ('HTTP_' + res.status);
      if (code.indexOf('INVALID_LOGIN_CREDENTIALS') !== -1 || code.indexOf('INVALID_PASSWORD') !== -1 || code.indexOf('EMAIL_NOT_FOUND') !== -1) throw new Error('Wrong Email or Password.');
      if (code.indexOf('TOO_MANY_ATTEMPTS') !== -1) throw new Error('Too many failed attempts. Please wait a minute.');
      throw new Error('Auth Error: ' + code);
    }
    var expSec = parseInt(data.expiresIn || '3600', 10) || 3600;
    window._kritoFbAdminSession = { idToken: data.idToken, email: data.email || email, expiresAtMs: Date.now() + Math.max(300, expSec - 120) * 1000 };
    try { localStorage.setItem(LS_EMAIL_KEY, window._kritoFbAdminSession.email); } catch (e) {}
    return window._kritoFbAdminSession;
  }

  function clampInt162(val, minV, maxV, fallback) {
    var n = parseInt(val, 10);
    if (isNaN(n)) n = fallback;
    return Math.max(minV, Math.min(maxV, n));
  }

  function DEFAULT_SLOT(idx, gridCols, gridRows) {
    var gc = clampInt162(gridCols, 2, 24, 12);
    var gr = clampInt162(gridRows, 2, 24, 12);
    var halfC = Math.max(1, Math.floor(gc / 2));
    var halfR = Math.max(1, Math.floor(gr / 2));
    var defCol = (idx % 2 === 0) ? 1 : (halfC + 1);
    var defRow = (Math.floor(idx / 2) % 2 === 0) ? 1 : (halfR + 1);
    var defColSpan = (idx % 2 === 0) ? halfC : Math.max(1, gc - halfC);
    var defRowSpan = (Math.floor(idx / 2) % 2 === 0) ? halfR : Math.max(1, gr - halfR);
    if (idx === 0) {
      return {
        type: 'AUTO', src: '', poster: '',
        widthPct: 100, heightMode: 'FILL', heightVal: 100,
        fit: 'cover', radius: 18, opacity: 100,
        showMuteBtn: true, slideSec: 4,
        badge: 'KRITO LIVE CLOUD',
        heading: 'Real-Time Operations & Sales Command Center',
        subtext: 'Add Video (.mp4/.webm), Image (.jpg/.png/.webp), GIF, Slideshow, or YouTube/Canva from ⚙️ Edit next to Party Name.',
        overlayPos: 'BOTTOM_LEFT',
        bgGrad: 'linear-gradient(135deg,#1e1b4b 0%,#0f172a 55%,#064e3b 100%)',
        col: 1, row: 1, colSpan: gc, rowSpan: gr, zIndex: 1
      };
    }
    return {
      type: 'AUTO', src: '', poster: '',
      widthPct: 100, heightMode: 'FILL', heightVal: 100,
      fit: 'cover', radius: 16, opacity: 100,
      showMuteBtn: false, slideSec: 4,
      badge: 'SLOT ' + (idx + 1),
      heading: 'Custom Media Slot ' + (idx + 1),
      subtext: 'Paste Image, GIF, Video, or Embed URL',
      overlayPos: 'BOTTOM_LEFT',
      bgGrad: 'linear-gradient(135deg,#0f172a 0%,#1e293b 100%)',
      col: defCol, row: defRow, colSpan: defColSpan, rowSpan: defRowSpan, zIndex: Math.min(20, idx + 1)
    };
  }

  function makeDefaultConfig() {
    return {
      layoutMode: 'SPLIT',
      pinSide: 'RIGHT',
      mediaSplitPct: 64,
      pinCardWidth: 395,
      pinVAlign: 'CENTER',
      outerPad: 22,
      splitGap: 22,
      slotGap: 14,
      mobileMode: 'STACK_TOP',
      pageBg: 'radial-gradient(circle at 20% 20%,#1e293b 0%,#090d18 72%)',
      slotPreset: 'SINGLE',
      primaryRatioPct: 65,
      gridCols: 12,
      gridRows: 12,
      slots: [DEFAULT_SLOT(0, 12, 12), DEFAULT_SLOT(1, 12, 12), DEFAULT_SLOT(2, 12, 12)]
    };
  }

  function cloneObj(o) {
    try { return JSON.parse(JSON.stringify(o)); } catch (e) { return makeDefaultConfig(); }
  }

  function normalizeSlotGridBounds162(sl, idx, gc, gr) {
    var def = DEFAULT_SLOT(idx, gc, gr);
    var out = Object.assign(def, sl || {});
    out.colSpan = clampInt162(out.colSpan, 1, gc, def.colSpan);
    out.rowSpan = clampInt162(out.rowSpan, 1, gr, def.rowSpan);
    out.col = clampInt162(out.col, 1, Math.max(1, gc - out.colSpan + 1), Math.min(def.col, gc));
    out.row = clampInt162(out.row, 1, Math.max(1, gr - out.rowSpan + 1), Math.min(def.row, gr));
    out.zIndex = clampInt162(out.zIndex, 1, 30, Math.min(20, idx + 1));
    return out;
  }

  function normalizeConfig(raw) {
    var d = makeDefaultConfig();
    if (!raw || typeof raw !== 'object') return d;
    var out = Object.assign({}, d, raw);
    out.gridCols = clampInt162(out.gridCols, 2, 24, 12);
    out.gridRows = clampInt162(out.gridRows, 2, 24, 12);
    if (!Array.isArray(out.slots) || out.slots.length === 0) out.slots = d.slots.slice();
    var minNeeded = 1;
    if (out.slotPreset === 'V2' || out.slotPreset === 'H2') minNeeded = 2;
    else if (out.slotPreset === 'BENTO3_TOP' || out.slotPreset === 'BENTO3_LEFT') minNeeded = 3;
    var targetLen = Math.max(minNeeded, Math.min(30, out.slots.length));
    var normSlots = [];
    for (var i = 0; i < targetLen; i++) {
      normSlots.push(normalizeSlotGridBounds162(out.slots[i], i, out.gridCols, out.gridRows));
    }
    out.slots = normSlots;
    return out;
  }

  function autoArrangeSlotsOnGrid162(cfg) {
    var gc = clampInt162(cfg.gridCols, 2, 24, 12);
    var gr = clampInt162(cfg.gridRows, 2, 24, 12);
    var n = Math.max(1, cfg.slots.length);
    var cols = Math.ceil(Math.sqrt(n));
    var rows = Math.ceil(n / cols);
    if (cols > gc) { cols = gc; rows = Math.ceil(n / cols); }
    if (rows > gr) { rows = gr; }
    for (var i = 0; i < n; i++) {
      var rIdx = Math.floor(i / cols);
      var cIdx = i % cols;
      var cStart = Math.floor((cIdx * gc) / cols) + 1;
      var cEnd = Math.floor(((cIdx + 1) * gc) / cols);
      var rStart = Math.floor((rIdx * gr) / rows) + 1;
      var rEnd = Math.floor(((rIdx + 1) * gr) / rows);
      if (rIdx >= rows) {
        cStart = 1 + (i * 2) % Math.max(1, gc - 2);
        cEnd = Math.min(gc, cStart + 2);
        rStart = 1 + (i * 2) % Math.max(1, gr - 2);
        rEnd = Math.min(gr, rStart + 2);
      }
      cfg.slots[i].col = Math.max(1, Math.min(gc, cStart));
      cfg.slots[i].colSpan = Math.max(1, Math.min(gc - cfg.slots[i].col + 1, cEnd - cStart + 1));
      cfg.slots[i].row = Math.max(1, Math.min(gr, rStart));
      cfg.slots[i].rowSpan = Math.max(1, Math.min(gr - cfg.slots[i].row + 1, rEnd - rStart + 1));
      cfg.slots[i].zIndex = Math.min(20, i + 1);
    }
  }

  function seedManualGridFromPreset162(cfg, prevPreset) {
    var gc = clampInt162(cfg.gridCols, 2, 24, 12);
    var gr = clampInt162(cfg.gridRows, 2, 24, 12);
    cfg.gridCols = gc; cfg.gridRows = gr;
    var rPct = clampInt162(cfg.primaryRatioPct, 25, 80, 65);
    var r1 = Math.max(1, Math.min(gr - 1, Math.round((gr * rPct) / 100)));
    var c1 = Math.max(1, Math.min(gc - 1, Math.round((gc * rPct) / 100)));
    var halfC = Math.max(1, Math.floor(gc / 2));
    var halfR = Math.max(1, Math.floor(gr / 2));

    // Trim unused trailing default slots when migrating from fixed 1/2/3 presets
    function trimUnusedAfter(keepCnt) {
      while (cfg.slots.length > keepCnt) {
        var last = cfg.slots[cfg.slots.length - 1];
        if (last && !String(last.src || '').trim()) cfg.slots.pop();
        else break;
      }
    }

    if (prevPreset === 'SINGLE') {
      trimUnusedAfter(1);
      if (cfg.slots[0]) { cfg.slots[0].col = 1; cfg.slots[0].row = 1; cfg.slots[0].colSpan = gc; cfg.slots[0].rowSpan = gr; }
    } else if (prevPreset === 'V2') {
      trimUnusedAfter(2);
      if (cfg.slots[0]) { cfg.slots[0].col = 1; cfg.slots[0].row = 1; cfg.slots[0].colSpan = gc; cfg.slots[0].rowSpan = r1; }
      if (cfg.slots[1]) { cfg.slots[1].col = 1; cfg.slots[1].row = r1 + 1; cfg.slots[1].colSpan = gc; cfg.slots[1].rowSpan = Math.max(1, gr - r1); }
    } else if (prevPreset === 'H2') {
      trimUnusedAfter(2);
      if (cfg.slots[0]) { cfg.slots[0].col = 1; cfg.slots[0].row = 1; cfg.slots[0].colSpan = c1; cfg.slots[0].rowSpan = gr; }
      if (cfg.slots[1]) { cfg.slots[1].col = c1 + 1; cfg.slots[1].row = 1; cfg.slots[1].colSpan = Math.max(1, gc - c1); cfg.slots[1].rowSpan = gr; }
    } else if (prevPreset === 'BENTO3_TOP') {
      trimUnusedAfter(3);
      if (cfg.slots[0]) { cfg.slots[0].col = 1; cfg.slots[0].row = 1; cfg.slots[0].colSpan = gc; cfg.slots[0].rowSpan = r1; }
      if (cfg.slots[1]) { cfg.slots[1].col = 1; cfg.slots[1].row = r1 + 1; cfg.slots[1].colSpan = halfC; cfg.slots[1].rowSpan = Math.max(1, gr - r1); }
      if (cfg.slots[2]) { cfg.slots[2].col = halfC + 1; cfg.slots[2].row = r1 + 1; cfg.slots[2].colSpan = Math.max(1, gc - halfC); cfg.slots[2].rowSpan = Math.max(1, gr - r1); }
    } else if (prevPreset === 'BENTO3_LEFT') {
      trimUnusedAfter(3);
      if (cfg.slots[0]) { cfg.slots[0].col = 1; cfg.slots[0].row = 1; cfg.slots[0].colSpan = c1; cfg.slots[0].rowSpan = gr; }
      if (cfg.slots[1]) { cfg.slots[1].col = c1 + 1; cfg.slots[1].row = 1; cfg.slots[1].colSpan = Math.max(1, gc - c1); cfg.slots[1].rowSpan = halfR; }
      if (cfg.slots[2]) { cfg.slots[2].col = c1 + 1; cfg.slots[2].row = halfR + 1; cfg.slots[2].colSpan = Math.max(1, gc - c1); cfg.slots[2].rowSpan = Math.max(1, gr - halfR); }
    } else if (prevPreset === 'AUTO_GRID') {
      autoArrangeSlotsOnGrid162(cfg);
    }
  }

  function findSmartFreeGridRect162(slots, gc, gr) {
    var occ = [];
    for (var r = 0; r <= gr; r++) { occ[r] = []; for (var c = 0; c <= gc; c++) occ[r][c] = false; }
    for (var i = 0; i < slots.length; i++) {
      var s = slots[i];
      for (var rr = s.row; rr < s.row + s.rowSpan && rr <= gr; rr++) {
        for (var cc = s.col; cc < s.col + s.colSpan && cc <= gc; cc++) {
          if (occ[rr]) occ[rr][cc] = true;
        }
      }
    }
    var sizes = [
      [Math.min(4, gc), Math.min(4, gr)],
      [Math.min(3, gc), Math.min(3, gr)],
      [Math.min(2, gc), Math.min(2, gr)],
      [1, 1]
    ];
    for (var si = 0; si < sizes.length; si++) {
      var w = sizes[si][0], h = sizes[si][1];
      for (var ry = 1; ry <= gr - h + 1; ry++) {
        for (var cx = 1; cx <= gc - w + 1; cx++) {
          var clear = true;
          for (var y = ry; y < ry + h && clear; y++) {
            for (var x = cx; x < cx + w; x++) {
              if (occ[y][x]) { clear = false; break; }
            }
          }
          if (clear) return { col: cx, row: ry, colSpan: w, rowSpan: h };
        }
      }
    }
    // Grid completely covered -> place a neat floating box in the center-cascade so user sees it & can drag/resize
    var fw = Math.max(2, Math.min(4, Math.floor(gc / 2)));
    var fh = Math.max(2, Math.min(4, Math.floor(gr / 2)));
    var step = slots.length;
    var fc = 1 + ((step * 2) % Math.max(1, gc - fw + 1));
    var fr = 1 + ((step * 2) % Math.max(1, gr - fh + 1));
    return { col: fc, row: fr, colSpan: fw, rowSpan: fh };
  }

  var STORE = { global: makeDefaultConfig(), byLink: {} };
  try {
    var cached = JSON.parse(localStorage.getItem(LS_CFG_KEY) || 'null');
    if (cached && typeof cached === 'object') {
      if (cached.global) STORE.global = normalizeConfig(cached.global);
      if (cached.byLink && typeof cached.byLink === 'object') {
        Object.keys(cached.byLink).forEach(function(k) { STORE.byLink[k] = normalizeConfig(cached.byLink[k]); });
      }
    }
  } catch (e) {}

  function getCurLinkKey() {
    var qid = new URLSearchParams(window.location.search || '').get('id') || '';
    if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.id) return String(ACTIVE_LINK.id);
    return qid || 'DEFAULT';
  }

  function getEffectiveConfig() {
    var lk = getCurLinkKey();
    if (STORE.byLink && STORE.byLink[lk]) return normalizeConfig(STORE.byLink[lk]);
    return normalizeConfig(STORE.global);
  }

  function saveStoreToLS() {
    try { localStorage.setItem(LS_CFG_KEY, JSON.stringify(STORE)); } catch (e) {}
  }

  function fsDocUrl() {
    return 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT +
      '/databases/(default)/documents/' + FS_COL + '/' + FS_DOC + '?key=' + encodeURIComponent(FB_KEY);
  }

  async function fetchCloudGateConfig157() {
    try {
      var res = await fetch(fsDocUrl() + '&_t=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) return false;
      var doc = await res.json();
      var jsonStr = doc && doc.fields && doc.fields.payloadJson && doc.fields.payloadJson.stringValue;
      if (!jsonStr) return false;
      var parsed = JSON.parse(jsonStr);
      if (parsed && typeof parsed === 'object') {
        if (parsed.global) STORE.global = normalizeConfig(parsed.global);
        if (parsed.byLink && typeof parsed.byLink === 'object') {
          STORE.byLink = {};
          Object.keys(parsed.byLink).forEach(function(k) { STORE.byLink[k] = normalizeConfig(parsed.byLink[k]); });
        }
        saveStoreToLS();
        return true;
      }
    } catch (e) {}
    return false;
  }

  async function saveCloudGateConfig157() {
    saveStoreToLS();
    if (!hasValidAdminSession157()) throw new Error('Admin session expired. Please sign in again.');
    var payloadStr = JSON.stringify(STORE);
    if (payloadStr.length > 920000) {
      throw new Error('Config size > 900KB. Please use smaller image or GitHub file path (e.g. ./banner.mp4).');
    }
    var s = window._kritoFbAdminSession;
    var body = {
      fields: {
        payloadJson: { stringValue: payloadStr },
        updatedAtIso: { stringValue: new Date().toISOString() },
        updatedBy: { stringValue: (s && s.email) ? s.email : 'FIREBASE_ADMIN' }
      }
    };
    var res = await fetch(fsDocUrl(), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + s.idToken },
      body: JSON.stringify(body)
    });
    if (res.status === 401 || res.status === 403) {
      throw new Error('Permission Denied (HTTP ' + res.status + '). Check Firebase Firestore Rules or Admin Email.');
    }
    if (!res.ok) {
      var txt = '';
      try { txt = await res.text(); } catch (e) {}
      throw new Error('Cloud Save HTTP ' + res.status + (txt ? (': ' + txt.slice(0, 120)) : ''));
    }
    return true;
  }

  var css = [
    '@keyframes k157FadeIn{from{opacity:0;transform:translate3d(0,12px,0) scale(0.985);}to{opacity:1;transform:translate3d(0,0,0) scale(1);}}',
    '@keyframes k157Shimmer{0%{transform:translate3d(-100%,0,0);}100%{transform:translate3d(260%,0,0);}}',
    '@keyframes k157Spin{to{transform:rotate(360deg);}}',
    '@keyframes k157Shake{0%,100%{transform:translate3d(0,0,0);}18%{transform:translate3d(-7px,0,0);}36%{transform:translate3d(7px,0,0);}54%{transform:translate3d(-5px,0,0);}72%{transform:translate3d(4px,0,0);}88%{transform:translate3d(-2px,0,0);}}',
    '@keyframes k157DotPop{0%{transform:scale(0.55);opacity:0.4;}100%{transform:scale(1);opacity:1;}}',
    '@keyframes k157CheckPop{0%{transform:scale(0.35);opacity:0;}65%{transform:scale(1.14);opacity:1;}100%{transform:scale(1);opacity:1;}}',
    '@keyframes k157Caret{0%,49%{opacity:1;}50%,100%{opacity:0;}}',
    '@keyframes k157SlideUpTxt{from{opacity:0;transform:translate3d(0,10px,0);}to{opacity:1;transform:translate3d(0,0,0);}}',

    '#kritoGateOverlayV16157{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:stretch;justify-content:center;overflow:hidden;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;transition:opacity 0.34s cubic-bezier(0.22,1,0.36,1),transform 0.34s cubic-bezier(0.22,1,0.36,1);}',
    '#kritoGateOverlayV16157.is-exiting{opacity:0;transform:scale(1.02);pointer-events:none;}',

    '.k157-stage{position:relative;width:100%;height:100%;display:flex;align-items:stretch;justify-content:center;box-sizing:border-box;overflow:hidden;}',
    '.k157-stage.mode-fullbg .k157-media-pane{position:absolute !important;inset:0 !important;width:100% !important;height:100% !important;z-index:1;padding:0 !important;}',
    '.k157-stage.mode-fullbg .k157-pin-pane{position:relative;z-index:3;width:100% !important;height:100%;display:flex;pointer-events:none;}',
    '.k157-stage.mode-fullbg .k157-pin-pane .k157-card{pointer-events:auto;}',

    '.k157-media-pane{position:relative;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box;}',
    '.k157-pin-pane{position:relative;min-width:0;display:flex;flex-direction:column;justify-content:center;align-items:center;box-sizing:border-box;z-index:2;}',

    '.k157-slots-grid{width:100%;height:100%;display:grid;min-height:0;min-width:0;box-sizing:border-box;}',
    '.k157-slot-wrap{position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;min-width:0;min-height:0;overflow:hidden;}',
    '.k157-slot-box{position:relative;overflow:hidden;border:1px solid rgba(148,163,184,0.22);background:#0b1120;box-shadow:0 18px 45px rgba(0,0,0,0.42);display:flex;align-items:center;justify-content:center;box-sizing:border-box;}',
    '.k157-slot-media{width:100%;height:100%;display:block;border:none;}',
    '.k157-slide-item{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 0.6s ease;pointer-events:none;}',
    '.k157-slide-item.is-on{opacity:1;pointer-events:auto;}',
    '.k157-slide-dots{position:absolute;bottom:12px;right:14px;z-index:6;display:flex;gap:6px;background:rgba(15,23,42,0.58);padding:5px 8px;border-radius:99px;border:1px solid rgba(255,255,255,0.16);}',
    '.k157-slide-dot{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,0.38);cursor:pointer;border:none;padding:0;transition:0.2s;}',
    '.k157-slide-dot.is-on{background:#10b981;width:18px;border-radius:99px;}',
    '.k157-mute-btn{position:absolute;bottom:18px;left:18px;z-index:20;background:rgba(15,23,42,0.78);color:#f8fafc;border:1px solid rgba(255,255,255,0.28);border-radius:99px;padding:7px 14px;font-size:12px;font-weight:800;cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:0 8px 22px rgba(0,0,0,0.42);pointer-events:auto !important;transition:background 0.18s ease,transform 0.14s ease;}',
    '.k157-mute-btn.pos-tl{bottom:auto;top:16px;left:16px;}',
    '.k157-mute-btn:hover{background:rgba(15,23,42,0.96);transform:translateY(-1px);}',
    '.k157-yt-crop-wrap{position:relative;width:100%;height:100%;overflow:hidden;background:#090d18;}',
    '.k157-yt-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.36);filter:brightness(0.92);opacity:1;transition:opacity 0.45s ease;pointer-events:none;z-index:1;}',
    '.k157-yt-poster.is-hd{transform:scale(1.08);}',
    '.k157-yt-poster.is-hidden{opacity:0;}',
    '.k157-yt-iframe{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border:none;pointer-events:none !important;opacity:0;transition:opacity 0.45s ease;z-index:2;}',
    '.k157-yt-iframe.is-ready{opacity:1;}',
    '.k157-yt-shield{position:absolute;inset:0;z-index:5;background:transparent;pointer-events:auto;}',
    '.k157-ig-wrap{position:relative;width:100%;height:100%;background:#090d18;display:flex;align-items:center;justify-content:center;overflow:hidden;}',
    '.k157-ig-iframe{width:100%;height:100%;border:none;background:#090d18;display:block;pointer-events:auto;}',
    '.k157-embed-warn{padding:18px;text-align:center;color:#fde68a;font-size:12px;font-weight:700;line-height:1.5;max-width:340px;}',

    '.k157-cap-overlay{position:absolute;z-index:4;padding:18px 20px;max-width:90%;pointer-events:none;display:flex;flex-direction:column;gap:6px;}',
    '.k157-cap-overlay.pos-BOTTOM_LEFT{left:0;bottom:0;right:0;max-width:100%;background:linear-gradient(0deg,rgba(2,6,23,0.82) 0%,rgba(2,6,23,0.35) 60%,transparent 100%);}',
    '.k157-cap-overlay.pos-TOP_LEFT{left:0;top:0;right:0;max-width:100%;background:linear-gradient(180deg,rgba(2,6,23,0.78) 0%,transparent 100%);}',
    '.k157-cap-overlay.pos-CENTER{inset:0;max-width:100%;align-items:center;justify-content:center;text-align:center;background:rgba(2,6,23,0.35);}',
    '.k157-cap-badge{display:inline-flex;align-items:center;width:fit-content;padding:3px 10px;border-radius:99px;font-size:10px;font-weight:900;letter-spacing:0.06em;background:rgba(16,185,129,0.2);color:#6ee7b7;border:1px solid rgba(52,211,153,0.42);}',
    '.k157-cap-h{font-size:clamp(16px,2vw,26px);font-weight:900;color:#ffffff;line-height:1.2;letter-spacing:-0.02em;text-shadow:0 2px 12px rgba(0,0,0,0.45);}',
    '.k157-cap-sub{font-size:12.5px;color:#cbd5e1;font-weight:500;line-height:1.45;max-width:560px;}',

    '.k157-card{position:relative;width:100%;background:linear-gradient(160deg,rgba(17,24,39,0.95) 0%,rgba(11,17,32,0.97) 100%);border:1px solid rgba(148,163,184,0.24);border-radius:20px;padding:26px 24px 24px;box-shadow:0 28px 65px rgba(0,0,0,0.62),0 0 0 1px rgba(255,255,255,0.04) inset;color:#f8fafc;animation:k157FadeIn 0.36s cubic-bezier(0.22,1,0.36,1) both;overflow:visible;backdrop-filter:blur(12px);}',
    '.k157-brand-row{display:flex;align-items:center;gap:11px;margin-bottom:18px;}',
    '.k157-logo{width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,#4f46e5 0%,#10b981 100%);display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:900;color:#fff;box-shadow:0 6px 18px rgba(79,70,229,0.38);flex-shrink:0;}',
    '.k157-title{font-size:16px;font-weight:800;letter-spacing:-0.015em;color:#f8fafc;line-height:1.2;}',
    '.k157-sub{font-size:11.5px;color:#94a3b8;font-weight:500;margin-top:2px;}',

    '.k157-load-box{display:flex;flex-direction:column;gap:12px;padding:6px 0 2px;}',
    '.k157-load-row{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#cbd5e1;}',
    '.k157-track{position:relative;width:100%;height:7px;border-radius:99px;background:rgba(148,163,184,0.18);overflow:hidden;}',
    '.k157-fill{position:relative;height:100%;width:18%;border-radius:99px;background:linear-gradient(90deg,#6366f1 0%,#10b981 100%);transition:width 0.28s cubic-bezier(0.22,1,0.36,1);overflow:hidden;}',
    '.k157-fill::after{content:"";position:absolute;inset:0;width:45%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.55),transparent);animation:k157Shimmer 1.25s linear infinite;}',
    '.k157-load-hint{font-size:11px;color:#64748b;font-weight:600;display:flex;align-items:center;gap:6px;}',
    '.k157-mini-spin{width:13px;height:13px;border-radius:50%;border:2px solid rgba(255,255,255,0.28);border-top-color:#ffffff;animation:k157Spin 0.7s linear infinite;display:inline-block;flex-shrink:0;}',

    '.k157-field{display:flex;flex-direction:column;gap:6px;margin-bottom:14px;}',
    '.k157-lbl{font-size:10.5px;font-weight:700;color:#94a3b8;letter-spacing:0.04em;text-transform:uppercase;display:flex;justify-content:space-between;align-items:center;}',
    '.k157-readonly{height:44px;border-radius:11px;background:rgba(255,255,255,0.04);border:1px solid rgba(148,163,184,0.22);padding:0 8px 0 13px;display:flex;align-items:center;justify-content:space-between;gap:6px;color:#e2e8f0;font-size:13px;font-weight:700;}',
    '.k157-readonly-right{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;}',
    '.k157-readonly-tag{font-size:9.5px;padding:2px 7px;border-radius:99px;background:rgba(16,185,129,0.16);color:#6ee7b7;border:1px solid rgba(52,211,153,0.35);font-weight:800;}',
    '.k157-party-edit-btn{display:inline-flex;align-items:center;gap:4px;padding:4px 8px;border-radius:8px;border:1px solid rgba(129,140,248,0.45);background:rgba(79,70,229,0.22);color:#e0e7ff;font-size:10.5px;font-weight:800;cursor:pointer;transition:0.15s;white-space:nowrap;}',
    '.k157-party-edit-btn:hover{background:#4f46e5;color:#ffffff;border-color:#818cf8;}',

    '.k157-pin-shell{position:relative;height:48px;border-radius:11px;background:#090f1d;border:1.5px solid rgba(148,163,184,0.28);display:flex;align-items:center;padding:0 44px 0 14px;transition:border-color 0.2s ease,box-shadow 0.2s ease;overflow:visible;}',
    '.k157-pin-shell.is-focus{border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,0.22);}',
    '.k157-pin-shell.is-error{border-color:#ef4444 !important;box-shadow:0 0 0 3px rgba(239,68,68,0.22) !important;animation:k157Shake 0.42s ease-in-out;}',
    '.k157-pin-shell.is-success{border-color:#10b981 !important;box-shadow:0 0 0 3px rgba(16,185,129,0.24) !important;}',

    '.k157-real-inp{position:absolute;inset:0;width:100%;height:100%;padding:0 44px 0 14px;background:transparent;border:none;outline:none;color:transparent;caret-color:transparent;font-size:15px;font-weight:700;letter-spacing:0.18em;z-index:3;}',
    '.k157-real-inp.is-visible{color:#f8fafc;caret-color:#818cf8;letter-spacing:0.12em;}',
    '.k157-dots-layer{position:relative;display:flex;align-items:center;gap:8px;height:100%;width:100%;pointer-events:none;z-index:2;overflow:hidden;}',
    '.k157-placeholder{color:#475569;font-size:13px;font-weight:600;letter-spacing:0;}',
    '.k157-dot{width:8.5px;height:8.5px;border-radius:50%;background:#f8fafc;display:inline-block;flex-shrink:0;animation:k157DotPop 0.16s ease-out both;transition:transform 0.28s cubic-bezier(0.22,1,0.36,1),opacity 0.24s ease;}',
    '.k157-peek{color:#f8fafc;font-size:15px;font-weight:800;line-height:1;width:9px;text-align:center;flex-shrink:0;}',
    '.k157-caret{width:1.8px;height:18px;background:#818cf8;border-radius:2px;animation:k157Caret 1s infinite;flex-shrink:0;}',
    '.k157-check-wrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:4;}',
    '.k157-check-circle{width:28px;height:28px;border-radius:50%;background:#10b981;color:#ffffff;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:900;box-shadow:0 4px 14px rgba(16,185,129,0.5);animation:k157CheckPop 0.34s cubic-bezier(0.22,1,0.36,1) both;}',
    '.k157-eye-btn{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:30px;height:30px;border:none;background:transparent;color:#94a3b8;border-radius:8px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:15px;z-index:5;}',
    '.k157-eye-btn:hover{color:#f8fafc;background:rgba(255,255,255,0.08);}',
    '.k157-err-msg{min-height:18px;font-size:11.5px;font-weight:700;color:#f87171;margin:-6px 0 10px;opacity:0;transform:translate3d(0,-4px,0);transition:opacity 0.2s ease,transform 0.2s ease;}',
    '.k157-err-msg.is-show{opacity:1;transform:translate3d(0,0,0);}',

    '.k157-submit-btn{position:relative;width:100%;height:46px;border:none;border-radius:11px;background:linear-gradient(135deg,#f8fafc 0%,#e2e8f0 100%);color:#0f172a;font-size:13.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;overflow:hidden;transition:background 0.22s ease,color 0.22s ease,transform 0.12s ease;}',
    '.k157-submit-btn:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 8px 22px rgba(255,255,255,0.14);}',
    '.k157-submit-btn.is-verifying{background:#1e293b;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);cursor:wait;}',
    '.k157-submit-btn.is-welcome{background:linear-gradient(135deg,#059669 0%,#10b981 100%);color:#ffffff;}',
    '.k157-btn-lbl{display:inline-flex;align-items:center;gap:7px;animation:k157SlideUpTxt 0.24s cubic-bezier(0.22,1,0.36,1) both;}',
    '.k157-gravity-dot{position:fixed;width:8.5px;height:8.5px;border-radius:50%;background:#fca5a5;pointer-events:none;z-index:2147483050;will-change:transform,opacity;}',

    '#kritoGateAdminAuthV16157{position:fixed;inset:0;z-index:2147483100;background:rgba(2,6,23,0.82);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}',
    '.k157-auth-card{width:100%;max-width:360px;background:#0f172a;border:1.5px solid #4f46e5;border-radius:16px;padding:22px;color:#f8fafc;box-shadow:0 24px 60px rgba(0,0,0,0.65);animation:k157FadeIn 0.25s ease both;}',

    '#kritoGateStudioV16157{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483200;background:#0b1120;color:#f8fafc;display:flex;flex-direction:column;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;overflow:hidden;}',
    '.k157-st-head{background:#0f172a;border-bottom:1.5px solid #334155;padding:10px 16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;flex-shrink:0;}',
    '.k157-st-body{flex:1;min-height:0;display:grid;grid-template-columns:430px 1fr;overflow:hidden;}',
    '.k157-st-controls{background:#111827;border-right:1.5px solid #334155;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:12px;}',
    '.k157-st-preview-wrap{background:#020617;display:flex;flex-direction:column;overflow:hidden;padding:12px;gap:10px;}',
    '.k157-st-preview-canvas{flex:1;min-height:0;border-radius:14px;border:1.5px solid #334155;overflow:hidden;position:relative;display:flex;align-items:center;justify-content:center;background:#090d18;}',
    '.k157-st-sec{background:#1e293b;border:1px solid #334155;border-radius:11px;padding:11px 12px;display:flex;flex-direction:column;gap:9px;}',
    '.k157-st-sec-t{font-size:11.5px;font-weight:900;color:#93c5fd;text-transform:uppercase;letter-spacing:0.04em;display:flex;justify-content:space-between;align-items:center;}',
    '.k157-st-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;}',
    '.k157-st-lbl{font-size:10.5px;font-weight:700;color:#cbd5e1;display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;}',
    '.k157-st-inp,.k157-st-sel,.k157-st-ta{width:100%;background:#0f172a;color:#f8fafc;border:1px solid #475569;border-radius:7px;padding:6px 9px;font-size:11.5px;font-weight:600;box-sizing:border-box;outline:none;}',
    '.k157-st-inp:focus,.k157-st-sel:focus,.k157-st-ta:focus{border-color:#6366f1;}',
    '.k157-st-rng{width:100%;accent-color:#10b981;cursor:pointer;margin:2px 0;}',
    '.k157-st-btn{border:none;border-radius:8px;padding:7px 12px;font-size:11.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;white-space:nowrap;transition:0.15s;}',
    '.k157-st-tab{flex:1;padding:6px 8px;border-radius:7px;border:1px solid #475569;background:#0f172a;color:#cbd5e1;font-size:11px;font-weight:800;cursor:pointer;}',
    '.k157-st-tab.is-on{background:#4f46e5;color:#ffffff;border-color:#818cf8;}',
    '.k157-st-preset{padding:4px 9px;border-radius:7px;border:1px solid #475569;background:#1e293b;color:#e2e8f0;font-size:10.5px;font-weight:800;cursor:pointer;}',
    '.k157-st-preset:hover{background:#4f46e5;border-color:#818cf8;color:#fff;}',
    '.k157-st-slot-tabs{display:flex;flex-wrap:wrap;gap:5px;margin-top:2px;max-height:112px;overflow-y:auto;padding:2px 0;}',
    '.k157-st-slot-tabs .k157-st-tab{flex:0 1 auto;min-width:64px;padding:5px 9px;display:inline-flex;align-items:center;justify-content:center;gap:4px;}',
    '.k157-manual-box{background:rgba(79,70,229,0.12);border:1px solid rgba(129,140,248,0.42);border-radius:9px;padding:9px;display:flex;flex-direction:column;gap:8px;}',
    '.k157-st-row4{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;}',
    '.k157-slots-grid.is-manual-grid{position:relative;}',
    '.k157-grid-bg-layer{position:absolute;inset:0;display:grid;z-index:0;pointer-events:auto;cursor:crosshair;user-select:none;}',
    '.k157-grid-cell{border:1px dashed rgba(148,163,184,0.28);background:rgba(15,23,42,0.18);border-radius:4px;transition:background 0.12s ease,border-color 0.12s ease;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;color:rgba(148,163,184,0.22);user-select:none;}',
    '.k157-grid-cell:hover{background:rgba(16,185,129,0.16);border-color:rgba(52,211,153,0.65);color:rgba(110,231,183,0.85);}',
    '.k157-grid-bg-layer.is-lines-hidden .k157-grid-cell{border-color:transparent;background:transparent;color:transparent;}',
    '.k157-draw-ghost{position:relative;z-index:45;border:2px solid #10b981;background:rgba(16,185,129,0.24);border-radius:10px;pointer-events:none;display:flex;align-items:center;justify-content:center;color:#ecfdf5;font-size:12px;font-weight:900;text-shadow:0 1px 6px rgba(0,0,0,0.8);box-shadow:0 0 0 2px rgba(16,185,129,0.28),0 10px 28px rgba(0,0,0,0.45);}',
    '.k157-slot-wrap.is-pv-selectable{cursor:pointer;}',
    '.k157-slot-wrap.is-pv-active > .k157-slot-box{outline:2.5px solid #10b981 !important;outline-offset:-2px;box-shadow:0 0 0 3px rgba(16,185,129,0.28),0 18px 45px rgba(0,0,0,0.5) !important;}',
    '.k157-slot-wrap.is-pv-dragging{opacity:0.92;z-index:48 !important;}',
    '.k157-slot-wrap.is-pv-dragging > .k157-slot-box{outline:2.5px solid #38bdf8 !important;outline-offset:-2px;}',
    '.k157-pv-slot-bar{position:absolute;top:8px;left:50%;transform:translateX(-50%);z-index:35;display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:99px;background:rgba(15,23,42,0.88);border:1.5px solid rgba(148,163,184,0.45);color:#f8fafc;font-size:10.5px;font-weight:800;cursor:grab;user-select:none;backdrop-filter:blur(8px);box-shadow:0 6px 16px rgba(0,0,0,0.45);white-space:nowrap;pointer-events:auto !important;}',
    '.k157-pv-slot-bar:active{cursor:grabbing;background:#0f172a;border-color:#38bdf8;}',
    '.k157-slot-wrap.is-pv-active .k157-pv-slot-bar{border-color:#10b981;background:rgba(6,78,59,0.92);}',
    '.k157-pv-slot-del{background:rgba(239,68,68,0.88);color:#fff;border:none;border-radius:99px;width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;cursor:pointer;padding:0;line-height:1;}',
    '.k157-pv-slot-del:hover{background:#dc2626;transform:scale(1.1);}',
    '.k157-rz-h{position:absolute;z-index:36;pointer-events:auto !important;user-select:none;}',
    '.k157-rz-e{top:14px;bottom:14px;right:0;width:9px;cursor:ew-resize;}',
    '.k157-rz-w{top:14px;bottom:14px;left:0;width:9px;cursor:ew-resize;}',
    '.k157-rz-s{left:14px;right:14px;bottom:0;height:9px;cursor:ns-resize;}',
    '.k157-rz-n{left:14px;right:14px;top:0;height:9px;cursor:ns-resize;}',
    '.k157-rz-se{right:3px;bottom:3px;width:18px;height:18px;cursor:nwse-resize;border-radius:5px;background:rgba(16,185,129,0.92);border:1.5px solid #ecfdf5;box-shadow:0 2px 8px rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;}',
    '.k157-rz-se::after{content:"";width:7px;height:7px;border-right:2px solid #fff;border-bottom:2px solid #fff;transform:translate(-1px,-1px);}',
    '.k157-rz-e:hover,.k157-rz-w:hover{background:rgba(56,189,248,0.42);}',
    '.k157-rz-s:hover,.k157-rz-n:hover{background:rgba(56,189,248,0.42);}',
    '.k157-pv-interacting iframe,.k157-pv-interacting video{pointer-events:none !important;}',
    '.k157-gh-panel{background:rgba(15,23,42,0.85);border:1px solid rgba(52,211,153,0.38);border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:6px;margin-top:4px;}',
    '.k157-gh-list{max-height:155px;overflow-y:auto;display:flex;flex-direction:column;gap:5px;}',
    '.k157-gh-item{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px 7px;border-radius:7px;background:#0b1120;border:1px solid #334155;font-size:10.5px;}',
    '.k157-gh-item.is-used{border-color:#10b981;background:rgba(6,78,59,0.28);}',
    '.k157-gh-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1;color:#e2e8f0;font-weight:700;}',
    '#kritoGhSetupModalV16164{position:fixed;inset:0;z-index:2147483300;background:rgba(2,6,23,0.84);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}',

    '@media (max-width:860px){' +
      '.k157-stage.mode-split{flex-direction:column !important;overflow-y:auto !important;}' +
      '.k157-stage.mode-split .k157-media-pane{width:100% !important;min-height:220px;flex:0 0 auto !important;}' +
      '.k157-stage.mode-split .k157-pin-pane{width:100% !important;flex:0 0 auto !important;}' +
      '.k157-stage.mob-hide .k157-media-pane{display:none !important;}' +
      '.k157-stage.mob-bottom .k157-media-pane{order:2 !important;}' +
      '.k157-stage.mob-bottom .k157-pin-pane{order:1 !important;}' +
      '.k157-st-body{grid-template-columns:1fr !important;grid-template-rows:55% 45% !important;}' +
    '}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV16157GateCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var ACTIVE_SLIDE_TIMERS = [];
  var ACTIVE_BLOB_URLS = [];

  function clearSlideTimers157() {
    for (var i = 0; i < ACTIVE_SLIDE_TIMERS.length; i++) clearInterval(ACTIVE_SLIDE_TIMERS[i]);
    ACTIVE_SLIDE_TIMERS = [];
  }

  function killAllVideosInside(container) {
    if (!container) return;
    var vids = container.querySelectorAll('video');
    for (var i = 0; i < vids.length; i++) {
      try { vids[i].pause(); vids[i].removeAttribute('src'); vids[i].innerHTML = ''; vids[i].load(); } catch (e) {}
    }
    var iframes = container.querySelectorAll('iframe');
    for (var j = 0; j < iframes.length; j++) {
      try {
        if (iframes[j].contentWindow) {
          iframes[j].contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'mute', args: [] }), '*');
          iframes[j].contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'stopVideo', args: [] }), '*');
        }
        iframes[j].src = 'about:blank';
      } catch (e) {}
    }
  }

  function esc157(s) {
    return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function parseUrlsList(raw) {
    return String(raw || '').split(/\r?\n/).map(function(x) { return x.trim(); }).filter(Boolean);
  }

  function normalizeMediaUrl163(rawUrl) {
    var u = String(rawUrl || '').trim();
    if (!u) return '';
    // If full <iframe ... src="..."> HTML snippet was pasted, extract src automatically
    var ifrSrc = u.match(/<iframe[^>]+src=["']([^"']+)["']/i);
    if (ifrSrc && ifrSrc[1]) {
      u = ifrSrc[1].replace(/&amp;/g, '&').trim();
    }
    u = u.replace(/^iframe:/i, '').trim();
    // Convert GitHub blob URL -> raw.githubusercontent.com so direct videos/images play
    var ghBlob = u.match(/^https?:\/\/github\.com\/([^\/]+)\/([^\/]+)\/blob\/(.+)$/i);
    if (ghBlob) {
      return 'https://raw.githubusercontent.com/' + ghBlob[1] + '/' + ghBlob[2] + '/' + ghBlob[3];
    }
    // Convert Dropbox share URL -> raw=1 direct media stream
    if (/^https?:\/\/(?:www\.)?dropbox\.com\//i.test(u)) {
      if (/[?&]dl=[01]/i.test(u)) u = u.replace(/([?&])dl=[01]/i, '$1raw=1');
      else if (!/[?&]raw=1/i.test(u)) u += (u.indexOf('?') === -1 ? '?raw=1' : '&raw=1');
      return u;
    }
    return u;
  }

  function extractInstagramInfo163(rawUrl) {
    var u = normalizeMediaUrl163(rawUrl);
    if (!/(?:instagram\.com|instagr\.am)\//i.test(u)) return null;
    if (/instagram\.com\/share\//i.test(u)) {
      return { isShareShortlink: true, rawUrl: u, embedUrl: '' };
    }
    var m = u.match(/(?:instagram\.com|instagr\.am)\/(?:[A-Za-z0-9._-]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_-]{5,})/i);
    if (m && m[2]) {
      var kind = String(m[1] || 'reel').toLowerCase();
      if (kind === 'reels') kind = 'reel';
      return {
        isShareShortlink: false,
        kind: kind,
        code: m[2],
        embedUrl: 'https://www.instagram.com/' + kind + '/' + m[2] + '/embed/'
      };
    }
    return { isShareShortlink: false, kind: 'other', code: '', embedUrl: u };
  }

  function detectSingleMediaKind(url, forcedType) {
    var raw = String(url || '').trim();
    if (!raw) return 'TEXT';
    if (forcedType && forcedType !== 'AUTO' && forcedType !== 'SLIDESHOW') return forcedType;
    var wasIframeTag = /<iframe[^>]+src=/i.test(raw) || /^iframe:/i.test(raw);
    var u = normalizeMediaUrl163(raw);
    var low = u.toLowerCase();
    if (low.indexOf('data:video/') === 0 || /\.(mp4|webm|mov|m4v|ogv|ogg)(\?|#|$)/i.test(low) || /res\.cloudinary\.com\/[^\/]+\/video\/upload\//i.test(low)) return 'VIDEO';
    if (low.indexOf('data:image/') === 0 || /\.(jpg|jpeg|png|webp|avif|gif|svg|bmp)(\?|#|$)/i.test(low)) return 'IMAGE';
    if (wasIframeTag) return 'EMBED';
    if (/(youtube\.com|youtu\.be|youtube-nocookie\.com|instagram\.com|instagr\.am|facebook\.com|fb\.watch|vimeo\.com|dailymotion\.com|dai\.ly|streamable\.com|loom\.com|tiktok\.com|canva\.com|docs\.google\.com|drive\.google\.com|wistia\.com|wistia\.net|twitch\.tv|linkedin\.com\/embed)/i.test(low)) return 'EMBED';
    if (/\/(?:embed|player)\//i.test(low)) return 'EMBED';
    if (low.indexOf('blob:') === 0) return (forcedType === 'VIDEO') ? 'VIDEO' : 'IMAGE';
    return 'IMAGE';
  }

  function extractYouTubeId160(rawUrl) {
    var u = normalizeMediaUrl163(rawUrl);
    var yt1 = u.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return (yt1 && yt1[1]) ? yt1[1] : '';
  }

  function toEmbedUrl(rawUrl) {
    var u = normalizeMediaUrl163(rawUrl);
    // 1. YouTube
    var ytId = extractYouTubeId160(u);
    if (ytId) {
      var origParam = (window.location && /^https?:/i.test(window.location.origin || '')) ? ('&origin=' + encodeURIComponent(window.location.origin)) : '';
      return 'https://www.youtube.com/embed/' + ytId +
        '?autoplay=1&mute=1&loop=1&playlist=' + ytId +
        '&controls=0&disablekb=1&fs=0&modestbranding=1&iv_load_policy=3&rel=0&playsinline=1&cc_load_policy=0&enablejsapi=1' + origParam;
    }
    // 2. Instagram Reels / Posts / TV
    var ig = extractInstagramInfo163(u);
    if (ig && ig.embedUrl) return ig.embedUrl;
    // 3. Facebook Videos / Reels / Watch
    if (/(?:facebook\.com|fb\.watch)\//i.test(u) && u.indexOf('facebook.com/plugins/video.php') === -1) {
      return 'https://www.facebook.com/plugins/video.php?href=' + encodeURIComponent(u) + '&show_text=false&autoplay=true&mute=true';
    }
    // 4. Vimeo (supports optional privacy hash)
    var vm = u.match(/vimeo\.com\/(?:video\/|channels\/[^\/]+\/)?(\d+)(?:\/([a-z0-9]+))?/i);
    if (vm && vm[1]) {
      return 'https://player.vimeo.com/video/' + vm[1] + '?autoplay=1&muted=1&loop=1&background=1' + (vm[2] ? ('&h=' + vm[2]) : '');
    }
    // 5. Google Drive (file/d/ID or open?id=ID or uc?id=ID)
    var gd = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([A-Za-z0-9_-]{10,})/i);
    if (gd && gd[1]) return 'https://drive.google.com/file/d/' + gd[1] + '/preview';
    // 6. Dailymotion
    var dm = u.match(/(?:dailymotion\.com\/(?:video|embed\/video)\/|dai\.ly\/)([A-Za-z0-9]+)/i);
    if (dm && dm[1]) return 'https://www.dailymotion.com/embed/video/' + dm[1] + '?autoplay=1&mute=1&loop=1&controls=0';
    // 7. Streamable
    var stm = u.match(/streamable\.com\/(?:e\/)?([A-Za-z0-9]+)/i);
    if (stm && stm[1]) return 'https://streamable.com/e/' + stm[1] + '?autoplay=1&muted=1&loop=1';
    // 8. Loom
    var lm = u.match(/loom\.com\/(?:share|embed)\/([A-Za-z0-9]+)/i);
    if (lm && lm[1]) return 'https://www.loom.com/embed/' + lm[1] + '?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true';
    // 9. TikTok
    var tt = u.match(/tiktok\.com\/@[^\/]+\/video\/(\d+)/i);
    if (tt && tt[1]) return 'https://www.tiktok.com/embed/v2/' + tt[1];
    // 10. Canva
    if (u.indexOf('canva.com/design/') !== -1 && u.indexOf('?embed') === -1) return u.split('?')[0].replace(/\/(edit|view)$/, '') + '/view?embed';
    return u;
  }

  function fitAllYouTubeFramesInside160(rootEl) {
    if (!rootEl) return;
    var wraps = rootEl.querySelectorAll('.k157-yt-crop-wrap');
    for (var i = 0; i < wraps.length; i++) {
      var wEl = wraps[i];
      var ifr = wEl.querySelector('.k157-yt-iframe');
      if (!ifr) continue;
      var rect = wEl.getBoundingClientRect();
      var W = Math.max(rect.width || 320, 100);
      var H = Math.max(rect.height || 180, 100);
      var minH = Math.max(H * 1.28, H + 190);
      var minW = Math.max(W * 1.18, minH * (16 / 9));
      var finalH = Math.max(minH, minW * (9 / 16));
      ifr.style.width = Math.ceil(minW) + 'px';
      ifr.style.height = Math.ceil(finalH) + 'px';
    }
  }

  function revealYtIframeCleanly160(ifr, delayMs) {
    if (!ifr || ifr._k160RevealDone) return;
    if (ifr._k160RevealTimer) clearTimeout(ifr._k160RevealTimer);
    ifr._k160RevealTimer = setTimeout(function() {
      if (!ifr || ifr._k160RevealDone) return;
      ifr._k160RevealDone = true;
      ifr.classList.add('is-ready');
      var wrap = ifr.parentElement;
      var poster = wrap ? wrap.querySelector('.k157-yt-poster') : null;
      if (poster) setTimeout(function() { poster.classList.add('is-hidden'); }, 450);
    }, Math.max(0, Number(delayMs) || 0));
  }

  function buildSingleMediaTagHtml(url, slot, forcedKind, scopeTag) {
    var cleanUrl = normalizeMediaUrl163(url);
    var renderUrl = (scopeTag === 'PV' && LOCAL_PREVIEW_BY_PATH[cleanUrl]) ? LOCAL_PREVIEW_BY_PATH[cleanUrl] : cleanUrl;
    var kind = detectSingleMediaKind(url, forcedKind || slot.type);
    var fitCss = 'object-fit:' + (slot.fit || 'cover') + ';pointer-events:none;';
    var hasBottomCaption = (slot.overlayPos === 'BOTTOM_LEFT' && (slot.badge || slot.heading || slot.subtext));
    var mutePosCls = hasBottomCaption ? ' pos-tl' : '';
    if (kind === 'VIDEO') {
      var posterAttr = slot.poster ? (' poster="' + esc157(slot.poster) + '"') : '';
      return '<video class="k157-slot-media" src="' + esc157(renderUrl) + '"' + posterAttr + ' autoplay muted loop playsinline preload="metadata" style="' + fitCss + '"></video>' +
        (slot.showMuteBtn !== false ? '<button type="button" class="k157-mute-btn' + mutePosCls + '" data-k157-mute="1" data-k157-muted="1">🔇 Unmute</button>' : '');
    }
    if (kind === 'EMBED') {
      var ytId = extractYouTubeId160(cleanUrl);
      if (ytId) {
        var hasCustomPoster = !!slot.poster;
        var posterSrc = hasCustomPoster ? esc157(slot.poster) : ('https://i.ytimg.com/vi/' + ytId + '/hqdefault.jpg');
        var onLoadGuard = "if(this.naturalWidth<=120){this.style.display='none';}";
        var onErrGuard = "this.style.display='none';";
        return '<div class="k157-yt-crop-wrap" data-k161-ytid="' + esc157(ytId) + '">' +
          '<img class="k157-yt-poster' + (hasCustomPoster ? ' is-hd' : '') + '" src="' + posterSrc + '" fetchpriority="high" loading="eager" onload="' + onLoadGuard + '" onerror="' + onErrGuard + '" alt="" decoding="async">' +
          '<iframe class="k157-yt-iframe" data-k157-yt="1" src="' + esc157(toEmbedUrl(cleanUrl)) + '" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" tabindex="-1"></iframe>' +
          '<div class="k157-yt-shield"></div>' +
          (slot.showMuteBtn !== false ? '<button type="button" class="k157-mute-btn' + mutePosCls + '" data-k157-mute="1" data-k157-muted="1">🔇 Unmute</button>' : '') +
        '</div>';
      }
      var igInfo = extractInstagramInfo163(cleanUrl);
      if (igInfo) {
        if (igInfo.isShareShortlink) {
          return '<div class="k157-ig-wrap"><div class="k157-embed-warn">⚠️ Instagram <b>/share/</b> short link direct embed nahi hota.<br><br>Is link ko browser mein open karein aur address bar se <b>instagram.com/reel/CODE/</b> wala link copy karke paste karein.</div></div>';
        }
        return '<div class="k157-ig-wrap">' +
          '<iframe class="k157-ig-iframe" src="' + esc157(igInfo.embedUrl) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write" allowfullscreen loading="eager" referrerpolicy="strict-origin-when-cross-origin" scrolling="no" frameborder="0"></iframe>' +
        '</div>';
      }
      return '<iframe class="k157-slot-media" src="' + esc157(toEmbedUrl(cleanUrl)) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write" allowfullscreen loading="eager" referrerpolicy="strict-origin-when-cross-origin" style="border:none;pointer-events:auto;"></iframe>';
    }
    return '<img class="k157-slot-media" src="' + esc157(renderUrl) + '" alt="KRITO Showcase" decoding="async" loading="eager" style="' + fitCss + '">';
  }

  function buildCaptionHtml(slot) {
    if (slot.overlayPos === 'HIDDEN') return '';
    if (!slot.badge && !slot.heading && !slot.subtext) return '';
    return '<div class="k157-cap-overlay pos-' + esc157(slot.overlayPos || 'BOTTOM_LEFT') + '">' +
      (slot.badge ? '<span class="k157-cap-badge">' + esc157(slot.badge) + '</span>' : '') +
      (slot.heading ? '<div class="k157-cap-h">' + esc157(slot.heading) + '</div>' : '') +
      (slot.subtext ? '<div class="k157-cap-sub">' + esc157(slot.subtext) + '</div>' : '') +
    '</div>';
  }

  function buildSlotBoxHtml(slot, slotIdx, scopeTag, pvOpts) {
    var urls = parseUrlsList(slot.src);
    var wPct = Math.max(20, Math.min(100, Number(slot.widthPct) || 100));
    var hStyle = 'height:100%;';
    if (slot.heightMode === 'PCT') hStyle = 'height:' + Math.max(20, Math.min(100, Number(slot.heightVal) || 100)) + '%;';
    else if (slot.heightMode === 'PX') hStyle = 'height:' + Math.max(100, Math.min(1200, Number(slot.heightVal) || 400)) + 'px;max-height:100%;';

    var rad = Math.max(0, Math.min(40, Number(slot.radius) || 0));
    var op = Math.max(0.15, Math.min(1, (Number(slot.opacity) || 100) / 100));
    var boxStyle = 'width:' + wPct + '%;' + hStyle + 'border-radius:' + rad + 'px;opacity:' + op.toFixed(2) + ';background:' + (slot.bgGrad || '#0b1120') + ';';

    var inner = '';
    if (slot.type === 'TEXT' || urls.length === 0) {
      inner = buildCaptionHtml(Object.assign({}, slot, { overlayPos: slot.overlayPos === 'HIDDEN' ? 'CENTER' : slot.overlayPos }));
    } else if (urls.length > 1 || slot.type === 'SLIDESHOW') {
      var slides = urls.map(function(u, idx) {
        return '<div class="k157-slide-item' + (idx === 0 ? ' is-on' : '') + '" data-sidx="' + idx + '">' + buildSingleMediaTagHtml(u, slot, 'AUTO', scopeTag) + '</div>';
      }).join('');
      var dots = urls.length > 1 ? (
        '<div class="k157-slide-dots">' + urls.map(function(_, idx) {
          return '<button type="button" class="k157-slide-dot' + (idx === 0 ? ' is-on' : '') + '" data-k157-sdot="' + idx + '"></button>';
        }).join('') + '</div>'
      ) : '';
      inner = '<div class="k157-slideshow-host" data-k157-slide-sec="' + Math.max(2, Number(slot.slideSec) || 4) + '" style="position:relative;width:100%;height:100%;">' + slides + dots + '</div>' + buildCaptionHtml(slot);
    } else {
      inner = buildSingleMediaTagHtml(urls[0], slot, slot.type, scopeTag) + buildCaptionHtml(slot);
    }

    var isPv = (scopeTag === 'PV');
    var isManual = !!(pvOpts && pvOpts.isManual);
    var isActive = !!(isPv && pvOpts && pvOpts.activeSlot === slotIdx);
    var canDelete = !!(isPv && pvOpts && pvOpts.totalSlots > 1);

    var wrapCls = 'k157-slot-wrap' + (isPv ? ' is-pv-selectable' : '') + (isActive ? ' is-pv-active' : '');
    var wrapStyle = '';
    if (isManual) {
      var gc = pvOpts.gridCols || 12, gr = pvOpts.gridRows || 12;
      var cSpan = clampInt162(slot.colSpan, 1, gc, Math.min(6, gc));
      var rSpan = clampInt162(slot.rowSpan, 1, gr, Math.min(6, gr));
      var cPos = clampInt162(slot.col, 1, Math.max(1, gc - cSpan + 1), 1);
      var rPos = clampInt162(slot.row, 1, Math.max(1, gr - rSpan + 1), 1);
      var zPos = clampInt162(slot.zIndex, 1, 30, slotIdx + 1);
      wrapStyle = 'grid-column:' + cPos + ' / span ' + cSpan + ';grid-row:' + rPos + ' / span ' + rSpan + ';z-index:' + (isActive ? Math.max(zPos, 22) : zPos) + ';';
    }

    var pvChrome = '';
    if (isPv && isManual) {
      var coordTxt = 'C' + slot.col + ':R' + slot.row + ' • ' + slot.colSpan + '×' + slot.rowSpan;
      pvChrome =
        '<div class="k157-pv-slot-bar" data-k157-drag-slot="' + slotIdx + '" title="Drag to move Slot ' + (slotIdx + 1) + '">' +
          '<span>✥ Slot ' + (slotIdx + 1) + '</span>' +
          '<span data-k157-coord="' + slotIdx + '" style="color:#6ee7b7;font-size:9.5px;">' + coordTxt + '</span>' +
          (canDelete ? '<button type="button" class="k157-pv-slot-del" data-k157-del-slot="' + slotIdx + '" title="Delete Slot ' + (slotIdx + 1) + '">×</button>' : '') +
        '</div>' +
        '<div class="k157-rz-h k157-rz-e" data-k157-rz="e" data-slot-idx="' + slotIdx + '" title="Drag right edge to resize width"></div>' +
        '<div class="k157-rz-h k157-rz-w" data-k157-rz="w" data-slot-idx="' + slotIdx + '" title="Drag left edge to resize width"></div>' +
        '<div class="k157-rz-h k157-rz-s" data-k157-rz="s" data-slot-idx="' + slotIdx + '" title="Drag bottom edge to resize height"></div>' +
        '<div class="k157-rz-h k157-rz-n" data-k157-rz="n" data-slot-idx="' + slotIdx + '" title="Drag top edge to resize height"></div>' +
        '<div class="k157-rz-h k157-rz-se" data-k157-rz="se" data-slot-idx="' + slotIdx + '" title="Drag corner to resize box"></div>';
    } else if (isPv) {
      pvChrome =
        '<div class="k157-pv-slot-bar" style="cursor:pointer;" data-k157-select-slot="' + slotIdx + '">' +
          '<span>Slot ' + (slotIdx + 1) + '</span>' +
        '</div>';
    }

    return '<div class="' + wrapCls + '" data-slot-wrap="' + scopeTag + '_' + slotIdx + '" data-slot-idx="' + slotIdx + '"' + (wrapStyle ? (' style="' + wrapStyle + '"') : '') + '>' +
      '<div class="k157-slot-box" style="' + boxStyle + '">' + inner + pvChrome + '</div>' +
    '</div>';
  }

  function renderMediaPaneInto(paneEl, cfg, scopeTag, pvOpts) {
    if (!paneEl) return;
    killAllVideosInside(paneEl);
    clearSlideTimers157();

    if (cfg.layoutMode === 'NONE') { paneEl.style.display = 'none'; paneEl.innerHTML = ''; return; }
    paneEl.style.display = 'flex';

    var preset = cfg.slotPreset || 'SINGLE';
    var r1 = Math.max(25, Math.min(80, Number(cfg.primaryRatioPct) || 65));
    var r2 = 100 - r1;
    var gapPx = Math.max(0, Math.min(36, Number(cfg.slotGap) || 12));
    var slotsArr = Array.isArray(cfg.slots) && cfg.slots.length ? cfg.slots : [DEFAULT_SLOT(0, 12, 12)];
    var gc = clampInt162(cfg.gridCols, 2, 24, 12);
    var gr = clampInt162(cfg.gridRows, 2, 24, 12);
    var basePvOpts = Object.assign({ activeSlot: -1, totalSlots: slotsArr.length, isManual: false, gridCols: gc, gridRows: gr, showGridLines: true }, pvOpts || {});

    var gridCss = 'grid-template-columns:1fr;grid-template-rows:1fr;';
    var extraGridCls = '';
    var gridBgHtml = '';
    var slotsHtml = '';

    if (preset === 'MANUAL_GRID') {
      extraGridCls = ' is-manual-grid';
      gridCss = 'grid-template-columns:repeat(' + gc + ', minmax(0, 1fr));grid-template-rows:repeat(' + gr + ', minmax(0, 1fr));';
      basePvOpts.isManual = true;
      if (scopeTag === 'PV') {
        var totalCells = gc * gr;
        var cellsHtml = '';
        for (var ci = 0; ci < totalCells; ci++) {
          var cellR = Math.floor(ci / gc) + 1;
          var cellC = (ci % gc) + 1;
          cellsHtml += '<div class="k157-grid-cell" data-gc="' + cellC + '" data-gr="' + cellR + '">' + (gc <= 14 && gr <= 14 ? (cellC + ',' + cellR) : '') + '</div>';
        }
        gridBgHtml = '<div class="k157-grid-bg-layer' + (basePvOpts.showGridLines === false ? ' is-lines-hidden' : '') + '" data-k157-grid-bg="1" style="' + gridCss + 'gap:' + gapPx + 'px;">' + cellsHtml + '</div>';
      }
      slotsHtml = slotsArr.map(function(slObj, idx) {
        return buildSlotBoxHtml(slObj, idx, scopeTag, basePvOpts);
      }).join('');
    } else if (preset === 'AUTO_GRID') {
      var n = slotsArr.length;
      var autoCols = Math.max(1, Math.ceil(Math.sqrt(n)));
      var autoRows = Math.max(1, Math.ceil(n / autoCols));
      gridCss = 'grid-template-columns:repeat(' + autoCols + ', minmax(0, 1fr));grid-template-rows:repeat(' + autoRows + ', minmax(0, 1fr));';
      slotsHtml = slotsArr.map(function(slObj, idx) {
        return buildSlotBoxHtml(slObj, idx, scopeTag, basePvOpts);
      }).join('');
    } else if (preset === 'V2') {
      gridCss = 'grid-template-columns:1fr;grid-template-rows:' + r1 + '% ' + r2 + '%;';
      slotsHtml = buildSlotBoxHtml(slotsArr[0], 0, scopeTag, basePvOpts) + buildSlotBoxHtml(slotsArr[1] || DEFAULT_SLOT(1, gc, gr), 1, scopeTag, basePvOpts);
    } else if (preset === 'H2') {
      gridCss = 'grid-template-columns:' + r1 + '% ' + r2 + '%;grid-template-rows:1fr;';
      slotsHtml = buildSlotBoxHtml(slotsArr[0], 0, scopeTag, basePvOpts) + buildSlotBoxHtml(slotsArr[1] || DEFAULT_SLOT(1, gc, gr), 1, scopeTag, basePvOpts);
    } else if (preset === 'BENTO3_TOP') {
      gridCss = 'grid-template-columns:1fr 1fr;grid-template-rows:' + r1 + '% ' + r2 + '%;';
      slotsHtml = '<div style="grid-column:1 / span 2;min-height:0;min-width:0;display:flex;">' + buildSlotBoxHtml(slotsArr[0], 0, scopeTag, basePvOpts) + '</div>' +
        buildSlotBoxHtml(slotsArr[1] || DEFAULT_SLOT(1, gc, gr), 1, scopeTag, basePvOpts) + buildSlotBoxHtml(slotsArr[2] || DEFAULT_SLOT(2, gc, gr), 2, scopeTag, basePvOpts);
    } else if (preset === 'BENTO3_LEFT') {
      gridCss = 'grid-template-columns:' + r1 + '% ' + r2 + '%;grid-template-rows:1fr 1fr;';
      slotsHtml = '<div style="grid-row:1 / span 2;min-height:0;min-width:0;display:flex;">' + buildSlotBoxHtml(slotsArr[0], 0, scopeTag, basePvOpts) + '</div>' +
        buildSlotBoxHtml(slotsArr[1] || DEFAULT_SLOT(1, gc, gr), 1, scopeTag, basePvOpts) + buildSlotBoxHtml(slotsArr[2] || DEFAULT_SLOT(2, gc, gr), 2, scopeTag, basePvOpts);
    } else {
      slotsHtml = buildSlotBoxHtml(slotsArr[0], 0, scopeTag, basePvOpts);
    }

    paneEl.innerHTML = '<div class="k157-slots-grid' + extraGridCls + '" data-k157-grid-el="1" style="' + gridCss + 'gap:' + gapPx + 'px;">' + gridBgHtml + slotsHtml + '</div>';
    fitAllYouTubeFramesInside160(paneEl);
    var ytIfrs = paneEl.querySelectorAll('iframe[data-k157-yt="1"]');
    for (var yi = 0; yi < ytIfrs.length; yi++) {
      (function(ifr) {
        // Silently test if true HD sddefault.jpg exists (naturalWidth > 120) to upgrade poster without ever showing grey placeholder
        var wrap = ifr.parentElement;
        var ytId = wrap ? wrap.getAttribute('data-k161-ytid') : '';
        var pImg = wrap ? wrap.querySelector('.k157-yt-poster:not(.is-hd)') : null;
        if (ytId && pImg) {
          var probe = new Image();
          probe.onload = function() {
            if (probe.naturalWidth > 320 && pImg && !pImg.classList.contains('is-hidden')) {
              pImg.src = probe.src;
            }
          };
          probe.src = 'https://i.ytimg.com/vi/' + ytId + '/sddefault.jpg';
        }
        function pingListen() {
          if (ifr._k160MsgSeen || !ifr.contentWindow) return;
          try {
            ifr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*');
          } catch (e) {}
        }
        ifr.addEventListener('load', function() {
          pingListen();
          setTimeout(pingListen, 150);
          setTimeout(pingListen, 450);
          setTimeout(pingListen, 900);
          // Fast clean fallback if postMessage is slow/blocked
          revealYtIframeCleanly160(ifr, 2200);
        });
        setTimeout(function() { revealYtIframeCleanly160(ifr, 0); }, 3600);
      })(ytIfrs[yi]);
    }

    var hosts = paneEl.querySelectorAll('.k157-slideshow-host');
    for (var i = 0; i < hosts.length; i++) {
      (function(host) {
        var items = Array.from(host.querySelectorAll('.k157-slide-item'));
        var dots = Array.from(host.querySelectorAll('.k157-slide-dot'));
        if (items.length < 2) return;
        var cur = 0, sec = Math.max(2, parseInt(host.getAttribute('data-k157-slide-sec') || '4', 10));
        function showIdx(ni) {
          cur = (ni + items.length) % items.length;
          items.forEach(function(el, idx) { el.classList.toggle('is-on', idx === cur); });
          dots.forEach(function(d, idx) { d.classList.toggle('is-on', idx === cur); });
        }
        dots.forEach(function(d, idx) { d.addEventListener('click', function(ev) { ev.stopPropagation(); showIdx(idx); }); });
        ACTIVE_SLIDE_TIMERS.push(setInterval(function() { showIdx(cur + 1); }, sec * 1000));
      })(hosts[i]);
    }
  }

  function applyStageLayoutCss(stageEl, mediaPane, pinPane, cardEl, cfg) {
    if (!stageEl || !mediaPane || !pinPane || !cardEl) return;
    var mode = cfg.layoutMode || 'SPLIT';
    var pad = Math.max(0, Math.min(48, Number(cfg.outerPad) || 20));
    var gap = Math.max(0, Math.min(40, Number(cfg.splitGap) || 20));
    var splitPct = Math.max(25, Math.min(80, Number(cfg.mediaSplitPct) || 64));
    var cardW = Math.max(320, Math.min(500, Number(cfg.pinCardWidth) || 395));

    stageEl.classList.remove('mode-split', 'mode-fullbg', 'mode-none', 'mob-hide', 'mob-bottom');
    if (cfg.mobileMode === 'HIDE_MEDIA') stageEl.classList.add('mob-hide');
    else if (cfg.mobileMode === 'STACK_BOTTOM') stageEl.classList.add('mob-bottom');

    stageEl.style.background = cfg.pageBg || 'radial-gradient(circle at 20% 20%,#1e293b 0%,#090d18 72%)';
    stageEl.style.padding = pad + 'px';
    stageEl.style.gap = (mode === 'SPLIT' ? gap : 0) + 'px';

    pinPane.style.justifyContent = cfg.pinVAlign === 'TOP' ? 'flex-start' : (cfg.pinVAlign === 'BOTTOM' ? 'flex-end' : 'center');
    cardEl.style.maxWidth = cardW + 'px';

    if (mode === 'NONE') {
      stageEl.classList.add('mode-none'); stageEl.style.flexDirection = 'row';
      mediaPane.style.display = 'none'; pinPane.style.width = '100%'; pinPane.style.flex = '1 1 100%'; pinPane.style.alignItems = 'center';
    } else if (mode === 'FULL_BG') {
      stageEl.classList.add('mode-fullbg'); stageEl.style.flexDirection = 'row';
      mediaPane.style.display = 'flex'; pinPane.style.width = '100%'; pinPane.style.flex = '1 1 100%';
      pinPane.style.alignItems = cfg.pinSide === 'LEFT' ? 'flex-start' : (cfg.pinSide === 'CENTER' ? 'center' : 'flex-end');
    } else {
      stageEl.classList.add('mode-split');
      stageEl.style.flexDirection = (cfg.pinSide === 'LEFT') ? 'row-reverse' : 'row';
      mediaPane.style.display = 'flex'; mediaPane.style.flex = '1 1 ' + splitPct + '%'; mediaPane.style.width = splitPct + '%';
      pinPane.style.flex = '0 0 ' + (100 - splitPct) + '%'; pinPane.style.width = (100 - splitPct) + '%'; pinPane.style.alignItems = 'center';
    }
  }

  var overlay = null, pollTimer = null, peekTimer = null;
  var gateMode = '', pinVal = '', peekIndex = -1, showPlain = false, isBusy = false, studioOpen = false;
  var activeTitleCache = 'KRITO Live Report';

  var LAST_LIVE_MEDIA_SIG = '';

  function releaseEarlyBootGuard160() {
    if (window._k160BootFailSafe) { clearTimeout(window._k160BootFailSafe); window._k160BootFailSafe = null; }
    document.documentElement.classList.remove('k160-boot-dark');
    var guardCss = document.getElementById('kritoEarlyBootGuardV16160');
    if (guardCss) try { guardCss.remove(); } catch (e) {}
  }

  function onYtResize160() {
    if (overlay) fitAllYouTubeFramesInside160(overlay);
    var st = document.getElementById('kritoGateStudioV16157');
    if (st) fitAllYouTubeFramesInside160(st);
  }
  window.addEventListener('resize', onYtResize160);

  function onYtPostMessage160(ev) {
    if (!ev || !ev.data || typeof ev.data !== 'string') return;
    if (ev.origin && ev.origin.indexOf('youtube') === -1) return;
    try {
      var msg = JSON.parse(ev.data);
      if (!msg || msg.event !== 'infoDelivery' || !msg.info) return;
      document.querySelectorAll('iframe[data-k157-yt="1"]').forEach(function(ifr) {
        if (ifr.contentWindow !== ev.source) return;
        ifr._k160MsgSeen = true;
        if (typeof msg.info.currentTime === 'number' && msg.info.currentTime >= 1.2) {
          revealYtIframeCleanly160(ifr, 0);
        } else if (msg.info.playerState === 1 && !ifr._k160PlaySeen) {
          ifr._k160PlaySeen = true;
          revealYtIframeCleanly160(ifr, 1100);
        }
      });
    } catch (e) {}
  }
  window.addEventListener('message', onYtPostMessage160);

  function destroyGateCompletely157(animateFade) {
    if (studioOpen) return;
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    if (peekTimer) { clearTimeout(peekTimer); peekTimer = null; }
    clearSlideTimers157();
    window.removeEventListener('resize', onYtResize160);
    window.removeEventListener('message', onYtPostMessage160);
    for (var b = 0; b < ACTIVE_BLOB_URLS.length; b++) try { URL.revokeObjectURL(ACTIVE_BLOB_URLS[b]); } catch (e) {}
    ACTIVE_BLOB_URLS = [];
    LAST_LIVE_MEDIA_SIG = '';
    gateMode = 'DONE';
    releaseEarlyBootGuard160();
    if (!overlay) return;
    var el = overlay; overlay = null;

    function finalClean() {
      killAllVideosInside(el);
      try { el.remove(); } catch (e) {}
      var cssNode = document.getElementById('kritoV16157GateCss');
      if (cssNode) try { cssNode.remove(); } catch (e) {}
    }
    if (animateFade) { el.classList.add('is-exiting'); setTimeout(finalClean, 360); }
    else finalClean();
  }

  function applyLiveGateMediaAndLayout157(forceRebuild) {
    if (!overlay) return;
    var cfg = getEffectiveConfig();
    var mediaPane = overlay.querySelector('#k157MediaPane');
    applyStageLayoutCss(overlay.querySelector('#k157Stage'), mediaPane, overlay.querySelector('#k157PinPane'), overlay.querySelector('#k157Card'), cfg);
    var mediaOnlySig = JSON.stringify({ lm: cfg.layoutMode, sp: cfg.slotPreset, gc: cfg.gridCols, gr: cfg.gridRows, pr: cfg.primaryRatioPct, sg: cfg.slotGap, sl: cfg.slots });
    if (!forceRebuild && mediaOnlySig === LAST_LIVE_MEDIA_SIG && mediaPane && mediaPane.children.length > 0) {
      fitAllYouTubeFramesInside160(mediaPane);
      return;
    }
    LAST_LIVE_MEDIA_SIG = mediaOnlySig;
    renderMediaPaneInto(mediaPane, cfg, 'LIVE');
  }

  function ensureOverlayEl157() {
    if (overlay && document.body.contains(overlay)) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'kritoGateOverlayV16157';
    overlay.innerHTML =
      '<div class="k157-stage" id="k157Stage">' +
        '<div class="k157-media-pane" id="k157MediaPane"></div>' +
        '<div class="k157-pin-pane" id="k157PinPane">' +
          '<div class="k157-card" id="k157Card">' +
            '<div class="k157-brand-row">' +
              '<div class="k157-logo">K</div>' +
              '<div>' +
                '<div class="k157-title" id="k157HeadTitle">KRITO Live Tracker</div>' +
                '<div class="k157-sub" id="k157HeadSub">Preparing your live dashboard...</div>' +
              '</div>' +
            '</div>' +
            '<div id="k157Body"></div>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);
    applyLiveGateMediaAndLayout157();
    return overlay;
  }

  function renderLoadingView157(statusText, pctNum) {
    ensureOverlayEl157();
    var body = document.getElementById('k157Body'), sub = document.getElementById('k157HeadSub');
    if (sub) sub.textContent = 'Syncing encrypted live report data';
    if (gateMode !== 'LOADING') {
      gateMode = 'LOADING';
      if (body) {
        body.innerHTML =
          '<div class="k157-load-box">' +
            '<div class="k157-load-row"><span id="k157LoadTxt">Loading Live Report...</span><span id="k157LoadPct" style="color:#6ee7b7;">20%</span></div>' +
            '<div class="k157-track"><div class="k157-fill" id="k157LoadFill" style="width:20%;"></div></div>' +
            '<div class="k157-load-hint"><span class="k157-mini-spin" style="border-top-color:#818cf8;"></span><span>Fast-loading multi-year data shards...</span></div>' +
          '</div>';
      }
    }
    var tEl = document.getElementById('k157LoadTxt'), pEl = document.getElementById('k157LoadPct'), fEl = document.getElementById('k157LoadFill');
    var pct = Math.max(15, Math.min(99, Math.round(pctNum || 22)));
    if (tEl && statusText) tEl.textContent = statusText;
    if (pEl) pEl.textContent = pct + '%';
    if (fEl) fEl.style.width = pct + '%';
  }

  function renderDotsInsidePinShell157() {
    var layer = document.getElementById('k157DotsLayer'), realInp = document.getElementById('k157PinInput');
    if (!layer || !realInp) return;
    if (showPlain) { realInp.classList.add('is-visible'); layer.style.visibility = 'hidden'; return; }
    realInp.classList.remove('is-visible'); layer.style.visibility = 'visible';

    var focused = (document.activeElement === realInp);
    if (!pinVal) {
      layer.innerHTML = focused
        ? '<span class="k157-caret"></span><span class="k157-placeholder">Enter Access PIN</span>'
        : '<span class="k157-placeholder">Enter Access PIN</span>';
      return;
    }
    var html = '';
    for (var i = 0; i < pinVal.length; i++) {
      html += (i === peekIndex) ? ('<span class="k157-peek">' + esc157(pinVal.charAt(i)) + '</span>') : ('<span class="k157-dot" data-didx="' + i + '"></span>');
    }
    if (focused && !isBusy) html += '<span class="k157-caret"></span>';
    layer.innerHTML = html;
  }

  function setGateBtnState157(mode) {
    var btn = document.getElementById('k157SubmitBtn');
    if (!btn) return;
    btn.classList.remove('is-verifying', 'is-welcome');
    if (mode === 'VERIFY') {
      btn.disabled = true; btn.classList.add('is-verifying');
      btn.innerHTML = '<span class="k157-btn-lbl"><span class="k157-mini-spin"></span><span>Verifying...</span></span>';
    } else if (mode === 'WELCOME') {
      btn.disabled = true; btn.classList.add('is-welcome');
      btn.innerHTML = '<span class="k157-btn-lbl"><span>✓</span><span>Welcome back</span></span>';
    } else {
      btn.disabled = false;
      btn.innerHTML = '<span class="k157-btn-lbl"><span>🔓</span><span>Unlock Report</span></span>';
    }
  }

  function runWrongPinGravityDrop157() {
    var shell = document.getElementById('k157PinShell'), layer = document.getElementById('k157DotsLayer');
    var btn = document.getElementById('k157SubmitBtn'), errEl = document.getElementById('k157ErrMsg');
    if (!shell || !layer) return;

    var dotEls = Array.from(layer.querySelectorAll('.k157-dot, .k157-peek'));
    var shellRect = shell.getBoundingClientRect();
    var floorY = (btn ? btn.getBoundingClientRect().top : shellRect.bottom + 30) - 5;

    var particles = [], count = dotEls.length > 0 ? dotEls.length : Math.min(Math.max(pinVal.length, 4), 10);
    for (var i = 0; i < count; i++) {
      var rect = dotEls[i] ? dotEls[i].getBoundingClientRect() : { left: shellRect.left + 18 + i * 16, top: shellRect.top + 19 };
      var pEl = document.createElement('div');
      pEl.className = 'k157-gravity-dot';
      pEl.style.left = Math.round(rect.left) + 'px'; pEl.style.top = Math.round(rect.top) + 'px';
      document.body.appendChild(pEl);
      particles.push({ el: pEl, x: 0, y: 0, startY: rect.top, vx: (Math.random() - 0.5) * 3.4, vy: -(1.2 + Math.random() * 2.2), bounced: false, alpha: 1 });
    }

    pinVal = ''; peekIndex = -1;
    var realInp = document.getElementById('k157PinInput');
    if (realInp) realInp.value = '';
    renderDotsInsidePinShell157();

    shell.classList.remove('is-error'); void shell.offsetWidth; shell.classList.add('is-error');
    if (errEl) { errEl.textContent = 'Incorrect PIN. Please try again.'; errEl.classList.add('is-show'); }

    var startMs = performance.now();
    function step(now) {
      var elapsed = now - startMs, alive = false;
      for (var j = 0; j < particles.length; j++) {
        var pt = particles[j];
        pt.vy += 0.78; pt.x += pt.vx; pt.y += pt.vy;
        if (!pt.bounced && (pt.startY + pt.y) >= floorY) { pt.y = floorY - pt.startY; pt.vy = -Math.abs(pt.vy) * 0.42; pt.vx *= 1.35; pt.bounced = true; }
        if (elapsed > 360) pt.alpha = Math.max(0, 1 - (elapsed - 360) / 420);
        if (pt.alpha > 0.02 && elapsed < 860) {
          alive = true;
          pt.el.style.transform = 'translate3d(' + pt.x.toFixed(1) + 'px,' + pt.y.toFixed(1) + 'px,0)';
          pt.el.style.opacity = pt.alpha.toFixed(2);
        } else { pt.el.remove(); }
      }
      if (alive) requestAnimationFrame(step);
      else for (var k = 0; k < particles.length; k++) try { particles[k].el.remove(); } catch (e) {}
    }
    requestAnimationFrame(step);

    setTimeout(function() {
      isBusy = false; setGateBtnState157('IDLE');
      if (shell) shell.classList.remove('is-error');
      var rInp = document.getElementById('k157PinInput');
      if (rInp) rInp.focus();
      renderDotsInsidePinShell157();
    }, 480);
  }

  function runSuccessMorphAndUnlock157(enteredPin) {
    var shell = document.getElementById('k157PinShell'), layer = document.getElementById('k157DotsLayer'), errEl = document.getElementById('k157ErrMsg');
    if (errEl) errEl.classList.remove('is-show');
    if (shell) { shell.classList.remove('is-error'); shell.classList.add('is-success'); }

    if (layer && !showPlain) {
      var sRect = shell.getBoundingClientRect(), cx = sRect.left + sRect.width / 2;
      var dots = layer.querySelectorAll('.k157-dot, .k157-peek');
      for (var i = 0; i < dots.length; i++) {
        var r = dots[i].getBoundingClientRect();
        dots[i].style.transform = 'translate3d(' + (cx - (r.left + r.width / 2)).toFixed(1) + 'px,0,0) scale(0.35)';
        dots[i].style.opacity = '0';
      }
    } else if (document.getElementById('k157PinInput')) {
      document.getElementById('k157PinInput').style.opacity = '0';
    }

    setTimeout(function() {
      if (shell && !shell.querySelector('.k157-check-wrap')) {
        var cw = document.createElement('div');
        cw.className = 'k157-check-wrap';
        cw.innerHTML = '<div class="k157-check-circle">✓</div>';
        shell.appendChild(cw);
      }
      setGateBtnState157('WELCOME');
    }, 200);

    setTimeout(function() {
      var nativeInp = document.getElementById('viewerPinInp');
      if (nativeInp) nativeInp.value = enteredPin;
      if (typeof window._kritoOrigVerifyPin157 === 'function') {
        try { window._kritoOrigVerifyPin157(); } catch (e) {}
      } else {
        if (typeof PIN_UNLOCKED !== 'undefined') PIN_UNLOCKED = true;
        if (typeof window.renderApp === 'function') window.renderApp();
      }
      requestAnimationFrame(function() { destroyGateCompletely157(true); });
    }, 640);
  }

  function handlePinSubmit157() {
    if (isBusy || gateMode !== 'PIN') return;
    if (typeof ACTIVE_LINK === 'undefined' || !ACTIVE_LINK || !ACTIVE_LINK.pin) return;

    var entered = String(pinVal || '').trim();
    if (!entered) {
      var shell = document.getElementById('k157PinShell'), errEl = document.getElementById('k157ErrMsg');
      if (shell) { shell.classList.remove('is-error'); void shell.offsetWidth; shell.classList.add('is-error'); }
      if (errEl) { errEl.textContent = 'Please enter your Access PIN.'; errEl.classList.add('is-show'); }
      var ri = document.getElementById('k157PinInput'); if (ri) ri.focus();
      return;
    }

    isBusy = true; peekIndex = -1; renderDotsInsidePinShell157(); setGateBtnState157('VERIFY');
    var isMatch = (entered === String(ACTIVE_LINK.pin).trim());

    setTimeout(function() {
      if (isMatch) {
        runSuccessMorphAndUnlock157(entered);
      } else {
        var nativeInp = document.getElementById('viewerPinInp');
        if (nativeInp) nativeInp.value = entered;
        if (typeof window._kritoOrigVerifyPin157 === 'function') {
          var prevAlert = window.alert; window.alert = function() {};
          try { window._kritoOrigVerifyPin157(); } catch (e) {}
          window.alert = prevAlert;
        }
        runWrongPinGravityDrop157();
      }
    }, 280);
  }

  function renderPinGateView157(reportTitle) {
    ensureOverlayEl157();
    activeTitleCache = reportTitle || activeTitleCache;
    var tEl = document.getElementById('k157HeadTitle'), sEl = document.getElementById('k157HeadSub');
    if (tEl) tEl.textContent = 'Secure Report Access';
    if (sEl) sEl.textContent = 'Enter your Access PIN to unlock live dashboard';

    if (gateMode === 'PIN') {
      var roVal = document.getElementById('k157ReportNameVal');
      if (roVal) roVal.textContent = activeTitleCache;
      return;
    }

    gateMode = 'PIN'; pinVal = ''; peekIndex = -1; showPlain = false; isBusy = false;
    var body = document.getElementById('k157Body');
    if (!body) return;

    body.innerHTML =
      '<div class="k157-field">' +
        '<div class="k157-lbl"><span>Party / Workspace Name</span></div>' +
        '<div class="k157-readonly">' +
          '<span id="k157ReportNameVal" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc157(activeTitleCache) + '</span>' +
          '<span class="k157-readonly-right">' +
            '<span class="k157-readonly-tag">LIVE</span>' +
            '<button type="button" id="k157OpenStudioBtn" class="k157-party-edit-btn" title="Customize Media & Layout (Firebase Admin Sign-In)">⚙️ Edit</button>' +
          '</span>' +
        '</div>' +
      '</div>' +
      '<div class="k157-field">' +
        '<div class="k157-lbl"><span>Access PIN</span></div>' +
        '<div class="k157-pin-shell" id="k157PinShell">' +
          '<input type="password" id="k157PinInput" class="k157-real-inp" inputmode="numeric" autocomplete="off" spellcheck="false" maxlength="20">' +
          '<div class="k157-dots-layer" id="k157DotsLayer"><span class="k157-placeholder">Enter Access PIN</span></div>' +
          '<button type="button" id="k157EyeBtn" class="k157-eye-btn" title="Show / Hide PIN">👁️</button>' +
        '</div>' +
      '</div>' +
      '<div class="k157-err-msg" id="k157ErrMsg"></div>' +
      '<button type="button" id="k157SubmitBtn" class="k157-submit-btn"><span class="k157-btn-lbl"><span>🔓</span><span>Unlock Report</span></span></button>';

    var inp = document.getElementById('k157PinInput'), shell = document.getElementById('k157PinShell');
    var eye = document.getElementById('k157EyeBtn'), submit = document.getElementById('k157SubmitBtn');
    var editBtn = document.getElementById('k157OpenStudioBtn');

    if (editBtn) editBtn.addEventListener('click', function(ev) { ev.preventDefault(); ev.stopPropagation(); if (hasValidAdminSession157()) openFullScreenMediaStudio157(); else promptFirebaseAdminLogin157(); });

    if (inp) {
      inp.addEventListener('focus', function() { if (shell) shell.classList.add('is-focus'); renderDotsInsidePinShell157(); });
      inp.addEventListener('blur', function() { if (shell) shell.classList.remove('is-focus'); renderDotsInsidePinShell157(); });
      inp.addEventListener('input', function() {
        if (isBusy) { inp.value = pinVal; return; }
        var nextV = String(inp.value || ''), grew = nextV.length > pinVal.length;
        pinVal = nextV;
        var errEl = document.getElementById('k157ErrMsg');
        if (errEl) errEl.classList.remove('is-show');
        if (shell) shell.classList.remove('is-error');
        if (peekTimer) { clearTimeout(peekTimer); peekTimer = null; }
        if (grew && !showPlain) {
          peekIndex = pinVal.length - 1; renderDotsInsidePinShell157();
          peekTimer = setTimeout(function() { peekIndex = -1; renderDotsInsidePinShell157(); }, 220);
        } else { peekIndex = -1; renderDotsInsidePinShell157(); }
      });
      inp.addEventListener('keydown', function(ev) { if (ev.key === 'Enter') { ev.preventDefault(); handlePinSubmit157(); } });
      setTimeout(function() { if (!studioOpen) try { inp.focus(); } catch (e) {} }, 60);
    }

    if (eye) eye.addEventListener('click', function(ev) {
      ev.preventDefault(); showPlain = !showPlain;
      if (inp) inp.type = showPlain ? 'text' : 'password';
      eye.textContent = showPlain ? '🙈' : '👁️';
      peekIndex = -1; renderDotsInsidePinShell157();
      if (inp) inp.focus();
    });
    if (submit) submit.addEventListener('click', function(ev) { ev.preventDefault(); handlePinSubmit157(); });
  }

  function promptFirebaseAdminLogin157(onSuccessCb) {
    var old = document.getElementById('kritoGateAdminAuthV16157');
    if (old) old.remove();

    var savedEmail = '';
    try { savedEmail = localStorage.getItem(LS_EMAIL_KEY) || ''; } catch (e) {}

    var wrap = document.createElement('div');
    wrap.id = 'kritoGateAdminAuthV16157';
    wrap.innerHTML =
      '<div class="k157-auth-card" style="max-width:385px;">' +
        '<div style="font-size:15px;font-weight:900;display:flex;align-items:center;gap:8px;"><span>🔐</span><span>Firebase Admin Sign-In</span></div>' +
        '<div style="font-size:11.5px;color:#94a3b8;margin:4px 0 14px;">Full-Screen Studio kholne ke liye KRITO Cloud Admin Email &amp; Password daalein (Server-Verified):</div>' +
        '<div style="margin-bottom:10px;">' +
          '<div class="k157-st-lbl">Admin Email</div>' +
          '<input type="email" id="k157AdminEmailInp" value="' + esc157(savedEmail) + '" placeholder="admin@email.com" autocomplete="username" style="width:100%;padding:9px 12px;border-radius:9px;border:1.5px solid #475569;background:#020617;color:#fff;font-size:13px;font-weight:700;box-sizing:border-box;outline:none;">' +
        '</div>' +
        '<div style="margin-bottom:8px;">' +
          '<div class="k157-st-lbl">Admin Password</div>' +
          '<div style="position:relative;">' +
            '<input type="password" id="k157AdminPassInp" placeholder="Enter Firebase Password" autocomplete="current-password" style="width:100%;padding:9px 38px 9px 12px;border-radius:9px;border:1.5px solid #475569;background:#020617;color:#fff;font-size:13px;font-weight:700;box-sizing:border-box;outline:none;">' +
            '<button type="button" id="k157AdminEye" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:none;color:#94a3b8;cursor:pointer;font-size:15px;">👁️</button>' +
          '</div>' +
        '</div>' +
        '<div id="k157AdminErr" style="min-height:18px;font-size:11px;font-weight:700;color:#f87171;margin-bottom:10px;"></div>' +
        '<div style="display:flex;gap:8px;justify-content:flex-end;">' +
          '<button type="button" id="k157AdminCancel" class="k157-st-btn" style="background:#334155;color:#e2e8f0;">Cancel</button>' +
          '<button type="button" id="k157AdminOk" class="k157-st-btn" style="background:#4f46e5;color:#ffffff;">🔓 Verify &amp; Open Studio</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);

    var eInp = document.getElementById('k157AdminEmailInp');
    var pInp = document.getElementById('k157AdminPassInp');
    var pErr = document.getElementById('k157AdminErr');
    var pEye = document.getElementById('k157AdminEye');
    var okBtn = document.getElementById('k157AdminOk');
    var authBusy = false;

    async function tryUnlock() {
      if (authBusy) return;
      var em = String(eInp.value || '').trim();
      var pw = String(pInp.value || '');
      if (!em || !pw) { pErr.textContent = '❌ Email aur Password dono daalein.'; return; }
      authBusy = true; pErr.textContent = ''; okBtn.disabled = true;
      okBtn.innerHTML = '<span class="k157-mini-spin"></span> Verifying...';
      try {
        await firebaseAdminSignInRest157(em, pw);
        wrap.remove();
        if (typeof onSuccessCb === 'function') onSuccessCb();
        else openFullScreenMediaStudio157();
      } catch (err) {
        authBusy = false; okBtn.disabled = false; okBtn.textContent = '🔓 Verify & Open Studio';
        pErr.textContent = '❌ ' + (err && err.message ? err.message : 'Login failed');
        pInp.style.borderColor = '#ef4444'; pInp.value = ''; pInp.focus();
      }
    }
    pEye.onclick = function() { pInp.type = (pInp.type === 'password') ? 'text' : 'password'; pEye.textContent = (pInp.type === 'text') ? '🙈' : '👁️'; pInp.focus(); };
    document.getElementById('k157AdminCancel').onclick = function() { wrap.remove(); };
    okBtn.onclick = tryUnlock;
    wrap.addEventListener('click', function(ev) { if (ev.target === wrap && !authBusy) wrap.remove(); });
    [eInp, pInp].forEach(function(el) {
      el.addEventListener('keydown', function(ev) {
        if (ev.key === 'Enter') { ev.preventDefault(); tryUnlock(); }
        else if (ev.key === 'Escape' && !authBusy) wrap.remove();
      });
    });
    setTimeout(function() { try { (savedEmail ? pInp : eInp).focus(); } catch (e) {} }, 30);
  }

  function compressLocalImageToDataUrl(file, maxW, quality, cb) {
    if (file.type === 'image/gif' || file.size <= 350000) {
      var fr0 = new FileReader();
      fr0.onload = function() { cb(null, fr0.result); };
      fr0.onerror = function() { cb('Failed to read file'); };
      fr0.readAsDataURL(file);
      return;
    }
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function() {
      try {
        var scale = Math.min(1, maxW / Math.max(img.width || 1, 1));
        var cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(img.width * scale)); cv.height = Math.max(1, Math.round(img.height * scale));
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        var out = cv.toDataURL('image/webp', quality);
        if (!out || out.indexOf('data:image/webp') !== 0) out = cv.toDataURL('image/jpeg', quality);
        URL.revokeObjectURL(url); cb(null, out);
      } catch (e) { URL.revokeObjectURL(url); cb('Image compression failed'); }
    };
    img.onerror = function() { URL.revokeObjectURL(url); cb('Invalid image file'); };
    img.src = url;
  }

  function openGitHubSetupModal164(onSavedCb) {
    var old = document.getElementById('kritoGhSetupModalV16164');
    if (old) old.remove();
    var cfg = loadGhCfg164();
    var wrap = document.createElement('div');
    wrap.id = 'kritoGhSetupModalV16164';
    wrap.innerHTML =
      '<div class="k157-auth-card" style="max-width:440px;">' +
        '<div style="font-size:15px;font-weight:900;display:flex;align-items:center;gap:8px;"><span>🐙</span><span>GitHub Auto-Upload &amp; Delete Setup</span></div>' +
        '<div style="font-size:11px;color:#94a3b8;margin:4px 0 12px;line-height:1.45;">Ek baar GitHub Token save kar dein (sirf aapke browser mein safe rahega — live.html mein nahi jayega). Uske baad Video/Image direct GitHub par upload &amp; delete hongi!</div>' +
        '<div class="k157-st-row" style="margin-bottom:8px;">' +
          '<div><div class="k157-st-lbl">GitHub Username (Owner)</div><input type="text" id="k164GhOwner" class="k157-st-inp" value="' + esc157(cfg.owner) + '" placeholder="e.g. abhishek123"></div>' +
          '<div><div class="k157-st-lbl">Repository Name</div><input type="text" id="k164GhRepo" class="k157-st-inp" value="' + esc157(cfg.repo) + '" placeholder="e.g. krito-live-report"></div>' +
        '</div>' +
        '<div class="k157-st-row" style="margin-bottom:8px;">' +
          '<div><div class="k157-st-lbl">Branch</div><input type="text" id="k164GhBranch" class="k157-st-inp" value="' + esc157(cfg.branch || 'main') + '" placeholder="main"></div>' +
          '<div><div class="k157-st-lbl">Media Folder</div><input type="text" id="k164GhFolder" class="k157-st-inp" value="' + esc157(cfg.folder) + '" placeholder="gate_media"></div>' +
        '</div>' +
        '<div style="margin-bottom:8px;">' +
          '<div class="k157-st-lbl"><span>GitHub Personal Access Token (PAT)</span><a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener" style="color:#6ee7b7;text-decoration:underline;font-size:10px;">Create Token ↗</a></div>' +
          '<div style="position:relative;">' +
            '<input type="password" id="k164GhToken" class="k157-st-inp" style="padding-right:36px;" value="' + esc157(cfg.token) + '" placeholder="github_pat_... ya ghp_...">' +
            '<button type="button" id="k164GhEye" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:none;color:#94a3b8;cursor:pointer;font-size:14px;">👁️</button>' +
          '</div>' +
          '<div style="font-size:10px;color:#94a3b8;margin-top:4px;">Token banate waqt Repository permission mein <b>Contents → Read and write</b> select karein.</div>' +
        '</div>' +
        '<div id="k164GhMsg" style="min-height:18px;font-size:11px;font-weight:700;color:#6ee7b7;margin-bottom:10px;"></div>' +
        '<div style="display:flex;gap:8px;justify-content:space-between;align-items:center;flex-wrap:wrap;">' +
          (cfg.token ? '<button type="button" id="k164GhClear" class="k157-st-btn" style="background:#7f1d1d;color:#fecaca;padding:6px 10px;font-size:11px;">Disconnect</button>' : '<span></span>') +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" id="k164GhCancel" class="k157-st-btn" style="background:#334155;color:#e2e8f0;">Cancel</button>' +
            '<button type="button" id="k164GhSave" class="k157-st-btn" style="background:#059669;color:#ffffff;">✅ Test &amp; Connect GitHub</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);

    var oInp = document.getElementById('k164GhOwner');
    var rInp = document.getElementById('k164GhRepo');
    var bInp = document.getElementById('k164GhBranch');
    var fInp = document.getElementById('k164GhFolder');
    var tInp = document.getElementById('k164GhToken');
    var eyeB = document.getElementById('k164GhEye');
    var msgEl = document.getElementById('k164GhMsg');
    var saveB = document.getElementById('k164GhSave');
    var clrB = document.getElementById('k164GhClear');

    eyeB.onclick = function() { tInp.type = (tInp.type === 'password') ? 'text' : 'password'; eyeB.textContent = (tInp.type === 'text') ? '🙈' : '👁️'; };
    document.getElementById('k164GhCancel').onclick = function() { wrap.remove(); };
    wrap.addEventListener('click', function(ev) { if (ev.target === wrap) wrap.remove(); });
    if (clrB) clrB.onclick = function() {
      saveGhCfg164({ owner: oInp.value, repo: rInp.value, branch: bInp.value, folder: fInp.value, token: '' });
      wrap.remove();
      if (typeof onSavedCb === 'function') onSavedCb(false);
    };

    saveB.onclick = async function() {
      var rawOwner = String(oInp.value || '').trim();
      var rawRepo = String(rInp.value || '').trim();
      // Auto-parse if full GitHub URL was pasted into Repo box
      var urlM = rawRepo.match(/github\.com\/([^\/]+)\/([^\/\s?#]+)/i);
      if (urlM) { rawOwner = urlM[1]; rawRepo = urlM[2].replace(/\.git$/i, ''); oInp.value = rawOwner; rInp.value = rawRepo; }
      var candidate = {
        owner: rawOwner,
        repo: rawRepo,
        branch: String(bInp.value || 'main').trim() || 'main',
        folder: String(fInp.value || '').replace(/^\/+|\/+$/g, '').trim(),
        token: String(tInp.value || '').trim()
      };
      saveB.disabled = true; saveB.textContent = '⏳ Testing...';
      msgEl.style.color = '#93c5fd'; msgEl.textContent = '⏳ GitHub repo & write access verify ho raha hai...';
      try {
        var info = await ghTestConnection164(candidate);
        if (info && info.defaultBranch && !bInp.value.trim()) candidate.branch = info.defaultBranch;
        saveGhCfg164(candidate);
        msgEl.style.color = '#6ee7b7'; msgEl.textContent = '✅ Connected to ' + (info.fullName || (candidate.owner + '/' + candidate.repo)) + '!';
        setTimeout(function() {
          wrap.remove();
          if (typeof onSavedCb === 'function') onSavedCb(true);
        }, 450);
      } catch (err) {
        saveB.disabled = false; saveB.textContent = '✅ Test & Connect GitHub';
        msgEl.style.color = '#f87171'; msgEl.textContent = '❌ ' + (err && err.message ? err.message : err);
      }
    };
  }

  function openFullScreenMediaStudio157() {
    studioOpen = true;
    var old = document.getElementById('kritoGateStudioV16157');
    if (old) old.remove();

    var lk = getCurLinkKey();
    var editScope = (STORE.byLink && STORE.byLink[lk]) ? 'LINK' : 'GLOBAL';
    var draft = cloneObj(editScope === 'LINK' ? STORE.byLink[lk] : STORE.global);
    draft = normalizeConfig(draft);
    var activeSlot = 0, previewDevice = 'DESKTOP';
    var showGridLines = true, hidePinInPreview = false;
    var ghPanelOpen = false, ghFilesList = [], ghFilesLoading = false, ghFilesErr = '', ghBusy = false;

    var stWrap = document.createElement('div');
    stWrap.id = 'kritoGateStudioV16157';
    document.body.appendChild(stWrap);

    function visibleSlotCount(preset) {
      if (preset === 'MANUAL_GRID' || preset === 'AUTO_GRID') return Math.max(1, draft.slots.length);
      if (preset === 'V2' || preset === 'H2') return 2;
      if (preset === 'BENTO3_TOP' || preset === 'BENTO3_LEFT') return 3;
      return 1;
    }

    function syncActiveSlotGridControlsInSidebar() {
      var sl = draft.slots[activeSlot];
      if (!sl) return;
      ['col', 'colSpan', 'row', 'rowSpan', 'zIndex'].forEach(function(k) {
        var inp = document.getElementById('k157SG_' + k);
        if (inp) inp.value = String(sl[k] || 1);
      });
    }

    function addNewSlotAndSelect(customRect) {
      var prev = draft.slotPreset || 'SINGLE';
      if (prev !== 'MANUAL_GRID' && prev !== 'AUTO_GRID') {
        seedManualGridFromPreset162(draft, prev);
        draft.slotPreset = 'MANUAL_GRID';
      }
      if (draft.slots.length >= 30) {
        var stSt = document.getElementById('k157StStatus');
        if (stSt) { stSt.style.color = '#fbbf24'; stSt.textContent = '⚠️ Maximum 30 slots allowed.'; }
        return;
      }
      var gc = clampInt162(draft.gridCols, 2, 24, 12);
      var gr = clampInt162(draft.gridRows, 2, 24, 12);
      var rect = customRect || findSmartFreeGridRect162(draft.slots, gc, gr);
      var newSl = DEFAULT_SLOT(draft.slots.length, gc, gr);
      newSl.col = clampInt162(rect.col, 1, gc, 1);
      newSl.row = clampInt162(rect.row, 1, gr, 1);
      newSl.colSpan = clampInt162(rect.colSpan, 1, gc - newSl.col + 1, 1);
      newSl.rowSpan = clampInt162(rect.rowSpan, 1, gr - newSl.row + 1, 1);
      newSl.zIndex = Math.min(30, draft.slots.length + 1);
      draft.slots.push(newSl);
      activeSlot = draft.slots.length - 1;
      renderStudioUI();
      var stSt2 = document.getElementById('k157StStatus');
      if (stSt2) { stSt2.style.color = '#6ee7b7'; stSt2.textContent = '✅ Slot ' + (activeSlot + 1) + ' added! Drag/Resize on Preview ya neeche URL daalein.'; }
    }

    function deleteSlotAtIndex(idx) {
      if (draft.slots.length <= 1) return;
      draft.slots.splice(idx, 1);
      if (draft.slotPreset !== 'MANUAL_GRID' && draft.slotPreset !== 'AUTO_GRID') {
        if (draft.slots.length === 1) draft.slotPreset = 'SINGLE';
        else if (draft.slots.length === 2 && (draft.slotPreset === 'BENTO3_TOP' || draft.slotPreset === 'BENTO3_LEFT')) draft.slotPreset = 'V2';
      }
      if (activeSlot >= draft.slots.length) activeSlot = Math.max(0, draft.slots.length - 1);
      renderStudioUI();
    }

    function duplicateActiveSlot() {
      var sl = draft.slots[activeSlot];
      if (!sl) return;
      var prev = draft.slotPreset || 'SINGLE';
      if (prev !== 'MANUAL_GRID' && prev !== 'AUTO_GRID') {
        seedManualGridFromPreset162(draft, prev);
        draft.slotPreset = 'MANUAL_GRID';
      }
      if (draft.slots.length >= 30) return;
      var gc = clampInt162(draft.gridCols, 2, 24, 12);
      var gr = clampInt162(draft.gridRows, 2, 24, 12);
      var copy = cloneObj(sl);
      var rect = findSmartFreeGridRect162(draft.slots, gc, gr);
      copy.col = rect.col; copy.row = rect.row;
      copy.colSpan = Math.min(sl.colSpan || rect.colSpan, gc - rect.col + 1);
      copy.rowSpan = Math.min(sl.rowSpan || rect.rowSpan, gr - rect.row + 1);
      copy.zIndex = Math.min(30, draft.slots.length + 1);
      copy.badge = 'SLOT ' + (draft.slots.length + 1);
      draft.slots.push(copy);
      activeSlot = draft.slots.length - 1;
      renderStudioUI();
    }

    // Active drag/resize/draw interaction state (smooth 60fps DOM manipulation, zero video reload!)
    var interact = null;

    function getGridCellFromPoint(gridEl, clientX, clientY) {
      var rect = gridEl.getBoundingClientRect();
      var gc = clampInt162(draft.gridCols, 2, 24, 12);
      var gr = clampInt162(draft.gridRows, 2, 24, 12);
      var gap = Math.max(0, Math.min(36, Number(draft.slotGap) || 0));
      var stepX = Math.max(4, (rect.width + gap) / gc);
      var stepY = Math.max(4, (rect.height + gap) / gr);
      var c = Math.floor((clientX - rect.left) / stepX) + 1;
      var r = Math.floor((clientY - rect.top) / stepY) + 1;
      return {
        c: Math.max(1, Math.min(gc, c)),
        r: Math.max(1, Math.min(gr, r))
      };
    }

    function onGlobalPointerMove162(ev) {
      if (!interact) return;
      var gridEl = interact.gridEl;
      if (!gridEl) return;
      var pt = getGridCellFromPoint(gridEl, ev.clientX, ev.clientY);
      var gc = interact.gc, gr = interact.gr;

      if (interact.mode === 'DRAW') {
        var cMin = Math.min(interact.c0, pt.c), cMax = Math.max(interact.c0, pt.c);
        var rMin = Math.min(interact.r0, pt.r), rMax = Math.max(interact.r0, pt.r);
        interact.curRect = { col: cMin, row: rMin, colSpan: cMax - cMin + 1, rowSpan: rMax - rMin + 1 };
        if (interact.ghostEl) {
          interact.ghostEl.style.gridColumn = cMin + ' / span ' + interact.curRect.colSpan;
          interact.ghostEl.style.gridRow = rMin + ' / span ' + interact.curRect.rowSpan;
          interact.ghostEl.textContent = '➕ New Slot (C' + cMin + ':R' + rMin + ' • ' + interact.curRect.colSpan + '×' + interact.curRect.rowSpan + ')';
        }
        return;
      }

      var sl = draft.slots[interact.slotIdx];
      var wrapEl = interact.wrapEl;
      if (!sl || !wrapEl) return;

      if (interact.mode === 'MOVE') {
        var dc = pt.c - interact.c0;
        var dr = pt.r - interact.r0;
        var nCol = clampInt162(interact.origCol + dc, 1, Math.max(1, gc - interact.origColSpan + 1), interact.origCol);
        var nRow = clampInt162(interact.origRow + dr, 1, Math.max(1, gr - interact.origRowSpan + 1), interact.origRow);
        if (nCol !== sl.col || nRow !== sl.row) {
          sl.col = nCol; sl.row = nRow;
          wrapEl.style.gridColumn = sl.col + ' / span ' + sl.colSpan;
          wrapEl.style.gridRow = sl.row + ' / span ' + sl.rowSpan;
          var coordEl = wrapEl.querySelector('[data-k157-coord]');
          if (coordEl) coordEl.textContent = 'C' + sl.col + ':R' + sl.row + ' • ' + sl.colSpan + '×' + sl.rowSpan;
          fitAllYouTubeFramesInside160(wrapEl);
        }
      } else if (interact.mode === 'RESIZE') {
        var dir = interact.dir;
        var col = interact.origCol, row = interact.origRow;
        var rightEdge = interact.origCol + interact.origColSpan - 1;
        var bottomEdge = interact.origRow + interact.origRowSpan - 1;
        var colSpan = interact.origColSpan, rowSpan = interact.origRowSpan;

        if (dir === 'e' || dir === 'se') {
          colSpan = clampInt162(pt.c - col + 1, 1, gc - col + 1, colSpan);
        }
        if (dir === 's' || dir === 'se') {
          rowSpan = clampInt162(pt.r - row + 1, 1, gr - row + 1, rowSpan);
        }
        if (dir === 'w') {
          var newLeft = clampInt162(pt.c, 1, rightEdge, col);
          col = newLeft;
          colSpan = rightEdge - newLeft + 1;
        }
        if (dir === 'n') {
          var newTop = clampInt162(pt.r, 1, bottomEdge, row);
          row = newTop;
          rowSpan = bottomEdge - newTop + 1;
        }

        if (col !== sl.col || row !== sl.row || colSpan !== sl.colSpan || rowSpan !== sl.rowSpan) {
          sl.col = col; sl.row = row; sl.colSpan = colSpan; sl.rowSpan = rowSpan;
          wrapEl.style.gridColumn = sl.col + ' / span ' + sl.colSpan;
          wrapEl.style.gridRow = sl.row + ' / span ' + sl.rowSpan;
          var coordEl2 = wrapEl.querySelector('[data-k157-coord]');
          if (coordEl2) coordEl2.textContent = 'C' + sl.col + ':R' + sl.row + ' • ' + sl.colSpan + '×' + sl.rowSpan;
          fitAllYouTubeFramesInside160(wrapEl);
        }
      }
    }

    function onGlobalPointerUp162() {
      if (!interact) return;
      var cur = interact;
      interact = null;
      if (cur.gridEl) cur.gridEl.classList.remove('k157-pv-interacting');
      if (cur.wrapEl) cur.wrapEl.classList.remove('is-pv-dragging');

      if (cur.mode === 'DRAW') {
        if (cur.ghostEl) try { cur.ghostEl.remove(); } catch (e) {}
        if (cur.curRect) {
          addNewSlotAndSelect(cur.curRect);
        }
        return;
      }

      if (activeSlot !== cur.slotIdx) {
        activeSlot = cur.slotIdx;
        renderStudioUI();
      } else {
        syncActiveSlotGridControlsInSidebar();
      }
    }

    window.addEventListener('pointermove', onGlobalPointerMove162);
    window.addEventListener('pointerup', onGlobalPointerUp162);

    function cleanupStudioListeners162() {
      window.removeEventListener('pointermove', onGlobalPointerMove162);
      window.removeEventListener('pointerup', onGlobalPointerUp162);
    }

    function wirePreviewCanvasInteractions(mp) {
      if (!mp) return;
      var gridEl = mp.querySelector('[data-k157-grid-el="1"]');
      if (!gridEl) return;

      // Click delete button directly on slot preview bar
      gridEl.querySelectorAll('[data-k157-del-slot]').forEach(function(btn) {
        btn.addEventListener('pointerdown', function(ev) { ev.stopPropagation(); });
        btn.addEventListener('click', function(ev) {
          ev.preventDefault(); ev.stopPropagation();
          var idx = parseInt(this.getAttribute('data-k157-del-slot') || '0', 10);
          deleteSlotAtIndex(idx);
        });
      });

      // Click any slot in preview to select it in sidebar
      gridEl.querySelectorAll('.k157-slot-wrap[data-slot-idx]').forEach(function(wrapEl) {
        wrapEl.addEventListener('pointerdown', function(ev) {
          if (ev.target && ev.target.closest && (ev.target.closest('[data-k157-del-slot]') || ev.target.closest('[data-k157-mute="1"]') || ev.target.closest('[data-k157-sdot]'))) return;
          var idx = parseInt(wrapEl.getAttribute('data-slot-idx') || '0', 10);
          var gc = clampInt162(draft.gridCols, 2, 24, 12);
          var gr = clampInt162(draft.gridRows, 2, 24, 12);
          var sl = draft.slots[idx];

          // Resize handle grabbed?
          var rzEl = ev.target && ev.target.closest ? ev.target.closest('[data-k157-rz]') : null;
          if (rzEl && draft.slotPreset === 'MANUAL_GRID' && sl) {
            ev.preventDefault(); ev.stopPropagation();
            var ptR = getGridCellFromPoint(gridEl, ev.clientX, ev.clientY);
            gridEl.classList.add('k157-pv-interacting');
            wrapEl.classList.add('is-pv-dragging');
            interact = {
              mode: 'RESIZE', dir: rzEl.getAttribute('data-k157-rz') || 'se',
              gridEl: gridEl, wrapEl: wrapEl, slotIdx: idx, gc: gc, gr: gr,
              c0: ptR.c, r0: ptR.r,
              origCol: sl.col, origRow: sl.row, origColSpan: sl.colSpan, origRowSpan: sl.rowSpan
            };
            return;
          }

          // Move handle grabbed?
          var dragEl = ev.target && ev.target.closest ? ev.target.closest('[data-k157-drag-slot]') : null;
          if (dragEl && draft.slotPreset === 'MANUAL_GRID' && sl) {
            ev.preventDefault(); ev.stopPropagation();
            var ptM = getGridCellFromPoint(gridEl, ev.clientX, ev.clientY);
            gridEl.classList.add('k157-pv-interacting');
            wrapEl.classList.add('is-pv-dragging');
            interact = {
              mode: 'MOVE',
              gridEl: gridEl, wrapEl: wrapEl, slotIdx: idx, gc: gc, gr: gr,
              c0: ptM.c, r0: ptM.r,
              origCol: sl.col, origRow: sl.row, origColSpan: sl.colSpan, origRowSpan: sl.rowSpan
            };
            return;
          }

          // Regular click on slot box -> select that slot in left sidebar
          if (activeSlot !== idx) {
            ev.stopPropagation();
            activeSlot = idx;
            renderStudioUI();
          }
        });
      });

      // Drag on empty grid cell in MANUAL_GRID -> draw brand new slot box right on screen!
      var bgLayer = gridEl.querySelector('[data-k157-grid-bg="1"]');
      if (bgLayer && draft.slotPreset === 'MANUAL_GRID') {
        bgLayer.addEventListener('pointerdown', function(ev) {
          ev.preventDefault(); ev.stopPropagation();
          var pt = getGridCellFromPoint(gridEl, ev.clientX, ev.clientY);
          var gc = clampInt162(draft.gridCols, 2, 24, 12);
          var gr = clampInt162(draft.gridRows, 2, 24, 12);
          var ghost = document.createElement('div');
          ghost.className = 'k157-draw-ghost';
          ghost.style.gridColumn = pt.c + ' / span 1';
          ghost.style.gridRow = pt.r + ' / span 1';
          ghost.textContent = '➕ New Slot (1×1)';
          gridEl.appendChild(ghost);
          gridEl.classList.add('k157-pv-interacting');
          interact = {
            mode: 'DRAW', gridEl: gridEl, ghostEl: ghost, gc: gc, gr: gr,
            c0: pt.c, r0: pt.r,
            curRect: { col: pt.c, row: pt.r, colSpan: 1, rowSpan: 1 }
          };
        });
      }
    }

    function updateLivePreviewOnly() {
      var pvHost = document.getElementById('k157PvHost');
      if (!pvHost) return;
      pvHost.style.width = (previewDevice === 'MOBILE') ? '375px' : '100%';
      pvHost.style.height = (previewDevice === 'MOBILE') ? '667px' : '100%';
      pvHost.style.maxHeight = '100%';
      pvHost.style.border = (previewDevice === 'MOBILE') ? '2px solid #6366f1' : 'none';
      pvHost.style.borderRadius = (previewDevice === 'MOBILE') ? '22px' : '0px';

      var stg = pvHost.querySelector('#k157PvStage'), mp = pvHost.querySelector('#k157PvMedia');
      var pp = pvHost.querySelector('#k157PvPin'), cd = pvHost.querySelector('#k157PvCard');
      applyStageLayoutCss(stg, mp, pp, cd, draft);
      if (pp) pp.style.display = hidePinInPreview ? 'none' : 'flex';
      if (hidePinInPreview && draft.layoutMode === 'SPLIT' && mp) {
        mp.style.flex = '1 1 100%'; mp.style.width = '100%';
      }

      if (previewDevice === 'MOBILE' && draft.layoutMode === 'SPLIT') {
        stg.style.flexDirection = 'column'; stg.style.overflowY = 'auto';
        mp.style.width = '100%'; mp.style.flex = '0 0 260px';
        if (pp && !hidePinInPreview) { pp.style.width = '100%'; pp.style.flex = '0 0 auto'; }
        if (draft.mobileMode === 'HIDE_MEDIA') mp.style.display = 'none';
        else if (draft.mobileMode === 'STACK_BOTTOM') { mp.style.order = '2'; if (pp) pp.style.order = '1'; }
        else { mp.style.order = '1'; if (pp) pp.style.order = '2'; }
      } else { mp.style.order = ''; if (pp) pp.style.order = ''; }

      renderMediaPaneInto(mp, draft, 'PV', { activeSlot: activeSlot, showGridLines: showGridLines });
      wirePreviewCanvasInteractions(mp);
      requestAnimationFrame(function() { fitAllYouTubeFramesInside160(mp); });
    }

    function renderStudioUI() {
      var scCnt = visibleSlotCount(draft.slotPreset);
      if (activeSlot >= scCnt) activeSlot = Math.max(0, scCnt - 1);
      while (draft.slots.length < scCnt) draft.slots.push(DEFAULT_SLOT(draft.slots.length, draft.gridCols, draft.gridRows));
      var sl = draft.slots[activeSlot];
      var isManual = (draft.slotPreset === 'MANUAL_GRID');
      var isAutoGrid = (draft.slotPreset === 'AUTO_GRID');
      var gc = clampInt162(draft.gridCols, 2, 24, 12);
      var gr = clampInt162(draft.gridRows, 2, 24, 12);

      var manualPanelHtml = '';
      if (isManual) {
        manualPanelHtml =
          '<div class="k157-manual-box">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">' +
              '<span style="font-size:10.5px;font-weight:900;color:#a5b4fc;">🎛️ MANUAL VISUAL GRID (' + gc + ' × ' + gr + ')</span>' +
              '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
                '<button type="button" id="k157BtnFullGrid" class="k157-st-preset" style="background:' + (draft.layoutMode === 'FULL_BG' ? '#059669' : '#1e293b') + ';border-color:' + (draft.layoutMode === 'FULL_BG' ? '#34d399' : '#6366f1') + ';color:#fff;">' + (draft.layoutMode === 'FULL_BG' ? '✅ Full-Screen Grid ON' : '🖥️ Full-Screen Grid') + '</button>' +
                '<button type="button" id="k157BtnAutoArrange" class="k157-st-preset" style="border-color:#10b981;color:#6ee7b7;">✨ Auto-Arrange</button>' +
              '</div>' +
            '</div>' +
            '<div class="k157-st-row">' +
              '<div><div class="k157-st-lbl"><span>Grid Columns</span><b id="k157V_gridCols" style="color:#6ee7b7;">' + gc + ' Cols</b></div><input type="range" id="k157F_gridCols" class="k157-st-rng" min="2" max="24" value="' + gc + '"></div>' +
              '<div><div class="k157-st-lbl"><span>Grid Rows</span><b id="k157V_gridRows" style="color:#6ee7b7;">' + gr + ' Rows</b></div><input type="range" id="k157F_gridRows" class="k157-st-rng" min="2" max="24" value="' + gr + '"></div>' +
            '</div>' +
            '<div style="font-size:10px;font-weight:800;color:#cbd5e1;margin-top:2px;">📍 Slot ' + (activeSlot + 1) + ' Box Position &amp; Size (Live Sync with Screen):</div>' +
            '<div class="k157-st-row4">' +
              '<div><div class="k157-st-lbl">Col</div><input type="number" id="k157SG_col" class="k157-st-inp" min="1" max="' + gc + '" value="' + sl.col + '"></div>' +
              '<div><div class="k157-st-lbl">Width</div><input type="number" id="k157SG_colSpan" class="k157-st-inp" min="1" max="' + gc + '" value="' + sl.colSpan + '"></div>' +
              '<div><div class="k157-st-lbl">Row</div><input type="number" id="k157SG_row" class="k157-st-inp" min="1" max="' + gr + '" value="' + sl.row + '"></div>' +
              '<div><div class="k157-st-lbl">Height</div><input type="number" id="k157SG_rowSpan" class="k157-st-inp" min="1" max="' + gr + '" value="' + sl.rowSpan + '"></div>' +
            '</div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
              '<div style="display:flex;align-items:center;gap:6px;"><span style="font-size:10.5px;font-weight:700;color:#cbd5e1;">Layer (Z-Index):</span><input type="number" id="k157SG_zIndex" class="k157-st-inp" style="width:62px;padding:4px 7px;" min="1" max="30" value="' + (sl.zIndex || 1) + '"></div>' +
              '<span style="font-size:10px;color:#93c5fd;">💡 Drag empty cells on preview to draw box!</span>' +
            '</div>' +
          '</div>';
      }

      stWrap.innerHTML =
        '<div class="k157-st-head">' +
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
            '<span style="font-size:15px;font-weight:900;">🎨 KRITO Lock-Screen Media &amp; Layout Studio (Full Screen)</span>' +
            '<select id="k157StScope" class="k157-st-sel" style="width:auto;background:#1e293b;border-color:#6366f1;">' +
              '<option value="GLOBAL"' + (editScope === 'GLOBAL' ? ' selected' : '') + '>🌐 Global Default (All Links)</option>' +
              '<option value="LINK"' + (editScope === 'LINK' ? ' selected' : '') + '>🔗 Only This Link (' + esc157(activeTitleCache) + ')</option>' +
            '</select>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
            '<button type="button" class="k157-st-preset" data-k157-preset="SPLIT65">65/35 Split</button>' +
            '<button type="button" class="k157-st-preset" data-k157-preset="SPLIT50">50/50 Split</button>' +
            '<button type="button" class="k157-st-preset" data-k157-preset="FULLBG">Full BG + Right PIN</button>' +
            '<button type="button" class="k157-st-preset" data-k157-preset="BENTO3">3-Slot Bento</button>' +
            '<button type="button" class="k157-st-preset" data-k157-preset="MANUAL_FULL" style="border-color:#10b981;color:#6ee7b7;">🎛️ Manual Grid</button>' +
            '<button type="button" id="k157StGhSetup" class="k157-st-btn" style="background:' + (isGhReady164() ? '#065f46;color:#6ee7b7;border:1px solid #34d399;' : '#334155;color:#fde68a;border:1px solid #f59e0b;') + '">' + (isGhReady164() ? '🐙 GitHub Ready' : '🐙 GitHub Setup') + '</button>' +
            '<button type="button" id="k157StReset" class="k157-st-btn" style="background:#334155;color:#e2e8f0;">↺ Reset</button>' +
            '<button type="button" id="k157StSave" class="k157-st-btn" style="background:#059669;color:#ffffff;">💾 Save Live (All Viewers)</button>' +
            '<button type="button" id="k157StLock" class="k157-st-btn" style="background:#475569;color:#f8fafc;">🔒 Lock</button>' +
            '<button type="button" id="k157StClose" class="k157-st-btn" style="background:#dc2626;color:#ffffff;">✖ Close</button>' +
          '</div>' +
        '</div>' +
        '<div class="k157-st-body">' +
          '<div class="k157-st-controls">' +
            '<div class="k157-st-sec">' +
              '<div class="k157-st-sec-t"><span>📐 1. Page Split &amp; Box Sizes</span></div>' +
              '<div class="k157-st-row">' +
                '<div><div class="k157-st-lbl">Layout Mode</div><select id="k157F_layoutMode" class="k157-st-sel"><option value="SPLIT"' + (draft.layoutMode === 'SPLIT' ? ' selected' : '') + '>Split Screen (Media + PIN)</option><option value="FULL_BG"' + (draft.layoutMode === 'FULL_BG' ? ' selected' : '') + '>Full-Screen Media BG</option><option value="NONE"' + (draft.layoutMode === 'NONE' ? ' selected' : '') + '>No Media (PIN Only)</option></select></div>' +
                '<div><div class="k157-st-lbl">PIN Box Position</div><select id="k157F_pinSide" class="k157-st-sel"><option value="RIGHT"' + (draft.pinSide === 'RIGHT' ? ' selected' : '') + '>Right Side (Default)</option><option value="LEFT"' + (draft.pinSide === 'LEFT' ? ' selected' : '') + '>Left Side</option><option value="CENTER"' + (draft.pinSide === 'CENTER' ? ' selected' : '') + '>Center (Full BG)</option></select></div>' +
              '</div>' +
              '<div><div class="k157-st-lbl"><span>Left Media Area Size %</span><b id="k157V_mediaSplitPct" style="color:#6ee7b7;">' + draft.mediaSplitPct + '% Media / ' + (100 - draft.mediaSplitPct) + '% PIN</b></div><input type="range" id="k157F_mediaSplitPct" class="k157-st-rng" min="25" max="80" value="' + draft.mediaSplitPct + '"></div>' +
              '<div><div class="k157-st-lbl"><span>PIN Card Width</span><b id="k157V_pinCardWidth" style="color:#93c5fd;">' + draft.pinCardWidth + 'px</b></div><input type="range" id="k157F_pinCardWidth" class="k157-st-rng" min="330" max="490" value="' + draft.pinCardWidth + '"></div>' +
              '<div class="k157-st-row">' +
                '<div><div class="k157-st-lbl"><span>Outer Margin</span><b id="k157V_outerPad">' + draft.outerPad + 'px</b></div><input type="range" id="k157F_outerPad" class="k157-st-rng" min="0" max="48" value="' + draft.outerPad + '"></div>' +
                '<div><div class="k157-st-lbl"><span>Media–PIN Gap</span><b id="k157V_splitGap">' + draft.splitGap + 'px</b></div><input type="range" id="k157F_splitGap" class="k157-st-rng" min="0" max="40" value="' + draft.splitGap + '"></div>' +
              '</div>' +
              '<div class="k157-st-row">' +
                '<div><div class="k157-st-lbl">PIN Vertical Align</div><select id="k157F_pinVAlign" class="k157-st-sel"><option value="TOP"' + (draft.pinVAlign === 'TOP' ? ' selected' : '') + '>Top</option><option value="CENTER"' + (draft.pinVAlign === 'CENTER' ? ' selected' : '') + '>Center</option><option value="BOTTOM"' + (draft.pinVAlign === 'BOTTOM' ? ' selected' : '') + '>Bottom</option></select></div>' +
                '<div><div class="k157-st-lbl">Mobile Layout</div><select id="k157F_mobileMode" class="k157-st-sel"><option value="STACK_TOP"' + (draft.mobileMode === 'STACK_TOP' ? ' selected' : '') + '>Media on Top</option><option value="STACK_BOTTOM"' + (draft.mobileMode === 'STACK_BOTTOM' ? ' selected' : '') + '>PIN First, Media Below</option><option value="HIDE_MEDIA"' + (draft.mobileMode === 'HIDE_MEDIA' ? ' selected' : '') + '>Hide Media on Phone</option></select></div>' +
              '</div>' +
            '</div>' +

            '<div class="k157-st-sec">' +
              '<div class="k157-st-sec-t">' +
                '<span>🧩 2. Media Canvas Slots (' + scCnt + ' Box' + (scCnt > 1 ? 'es' : '') + ')</span>' +
                '<div style="display:flex;gap:5px;">' +
                  '<button type="button" id="k157BtnAddSlot" class="k157-st-btn" style="background:#059669;color:#fff;padding:4px 9px;font-size:10.5px;">➕ Add Slot</button>' +
                  '<button type="button" id="k157BtnDupSlot" class="k157-st-btn" style="background:#334155;color:#e2e8f0;padding:4px 8px;font-size:10.5px;" title="Duplicate current slot">📋</button>' +
                  (draft.slots.length > 1 ? '<button type="button" id="k157BtnDelSlot" class="k157-st-btn" style="background:#b91c1c;color:#fff;padding:4px 8px;font-size:10.5px;" title="Delete current slot">🗑️</button>' : '') +
                '</div>' +
              '</div>' +
              '<div class="k157-st-row">' +
                '<div><div class="k157-st-lbl">Slots Grid Preset</div><select id="k157F_slotPreset" class="k157-st-sel">' +
                  '<option value="SINGLE"' + (draft.slotPreset === 'SINGLE' ? ' selected' : '') + '>1 Full Box (Single)</option>' +
                  '<option value="V2"' + (draft.slotPreset === 'V2' ? ' selected' : '') + '>2 Stacked (Top + Bottom)</option>' +
                  '<option value="H2"' + (draft.slotPreset === 'H2' ? ' selected' : '') + '>2 Side-by-Side (Left + Right)</option>' +
                  '<option value="BENTO3_TOP"' + (draft.slotPreset === 'BENTO3_TOP' ? ' selected' : '') + '>3 Bento (1 Big Top + 2 Bottom)</option>' +
                  '<option value="BENTO3_LEFT"' + (draft.slotPreset === 'BENTO3_LEFT' ? ' selected' : '') + '>3 Bento (1 Big Left + 2 Right)</option>' +
                  '<option value="MANUAL_GRID"' + (isManual ? ' selected' : '') + '>🎛️ Manual Grid (Draw &amp; Resize on Screen)</option>' +
                  '<option value="AUTO_GRID"' + (isAutoGrid ? ' selected' : '') + '>⊞ Auto Equal Grid (All ' + draft.slots.length + ' Slots)</option>' +
                '</select></div>' +
                '<div><div class="k157-st-lbl"><span>Slot Gap</span><b id="k157V_slotGap">' + draft.slotGap + 'px</b></div><input type="range" id="k157F_slotGap" class="k157-st-rng" min="0" max="28" value="' + draft.slotGap + '"></div>' +
              '</div>' +
              (!isManual && !isAutoGrid && scCnt > 1 ? ('<div><div class="k157-st-lbl"><span>Primary Slot Size %</span><b id="k157V_primaryRatioPct" style="color:#fde68a;">' + draft.primaryRatioPct + '% / ' + (100 - draft.primaryRatioPct) + '%</b></div><input type="range" id="k157F_primaryRatioPct" class="k157-st-rng" min="25" max="80" value="' + draft.primaryRatioPct + '"></div>') : '') +
              manualPanelHtml +
              '<div class="k157-st-slot-tabs">' +
                Array.from({ length: scCnt }, function(_, idx) {
                  return '<button type="button" class="k157-st-tab' + (activeSlot === idx ? ' is-on' : '') + '" data-k157-slottab="' + idx + '">Slot ' + (idx + 1) + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +

            '<div class="k157-st-sec">' +
              '<div class="k157-st-sec-t"><span>🎬 3. Slot ' + (activeSlot + 1) + ' Media &amp; Custom Size</span></div>' +
              '<div class="k157-st-row">' +
                '<div><div class="k157-st-lbl">Media Format</div><select id="k157S_type" class="k157-st-sel"><option value="AUTO"' + (sl.type === 'AUTO' ? ' selected' : '') + '>✨ Auto-Detect (Any Format)</option><option value="VIDEO"' + (sl.type === 'VIDEO' ? ' selected' : '') + '>🎬 Video (.mp4/.webm/.mov)</option><option value="IMAGE"' + (sl.type === 'IMAGE' ? ' selected' : '') + '>🖼️ Image / GIF (.jpg/.png/.webp/.gif)</option><option value="SLIDESHOW"' + (sl.type === 'SLIDESHOW' ? ' selected' : '') + '>🎞️ Multi-Media Slideshow</option><option value="EMBED"' + (sl.type === 'EMBED' ? ' selected' : '') + '>🌐 YouTube / Instagram / Facebook / Vimeo / Drive / Embed</option><option value="TEXT"' + (sl.type === 'TEXT' ? ' selected' : '') + '>📢 Brand / Notice Card Only</option></select></div>' +
                '<div><div class="k157-st-lbl">Fit Inside Box</div><select id="k157S_fit" class="k157-st-sel"><option value="cover"' + (sl.fit === 'cover' ? ' selected' : '') + '>Cover (Fill Full Box)</option><option value="contain"' + (sl.fit === 'contain' ? ' selected' : '') + '>Contain (No Crop)</option><option value="fill"' + (sl.fit === 'fill' ? ' selected' : '') + '>Stretch Fill</option></select></div>' +
              '</div>' +
              '<div>' +
                '<div class="k157-st-lbl"><span>File Path / URL (1 per line for Slideshow)</span></div>' +
                '<textarea id="k157S_src" class="k157-st-ta" rows="3" placeholder="./intro.mp4  |  Instagram Reel/Post  |  YouTube  |  Facebook  |  Vimeo  |  Dropbox  |  Drive  |  Canva">' + esc157(sl.src) + '</textarea>' +
                '<div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;align-items:center;">' +
                  '<label class="k157-st-btn" style="background:linear-gradient(135deg,#7c3aed,#2563eb);color:#fff;padding:5px 10px;font-size:10.5px;cursor:pointer;">🚀 Upload Video / Image to GitHub<input type="file" id="k157S_ghUploadPick" accept="video/*,image/*" style="display:none;"></label>' +
                  '<button type="button" id="k157S_ghDelSlot" class="k157-st-btn" style="background:#991b1b;color:#fee2e2;padding:5px 9px;font-size:10.5px;" title="Current Slot ki media file ko direct GitHub repo se delete karein">🗑️ Delete from GitHub</button>' +
                  '<button type="button" id="k157S_ghMgrToggle" class="k157-st-btn" style="background:#1e293b;color:#93c5fd;border:1px solid #475569;padding:5px 9px;font-size:10.5px;">🗂️ GitHub Files</button>' +
                  '<button type="button" id="k157S_clearSrc" class="k157-st-btn" style="background:#334155;color:#cbd5e1;padding:5px 8px;font-size:10.5px;">Clear</button>' +
                '</div>' +
                (ghPanelOpen ? (
                  '<div class="k157-gh-panel">' +
                    '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
                      '<span style="font-size:10.5px;font-weight:900;color:#6ee7b7;">🗂️ GitHub Repo Media (' + esc157(loadGhCfg164().folder || 'root') + ')</span>' +
                      '<div style="display:flex;gap:5px;">' +
                        '<button type="button" id="k157S_ghRefresh" class="k157-st-preset" style="font-size:10px;padding:2px 7px;">🔄 Refresh</button>' +
                        '<button type="button" id="k157S_ghCfgSmall" class="k157-st-preset" style="font-size:10px;padding:2px 7px;">⚙️ Config</button>' +
                      '</div>' +
                    '</div>' +
                    (ghFilesLoading ? '<div style="font-size:10.5px;color:#93c5fd;padding:4px;">⏳ Loading files from GitHub...</div>' :
                     ghFilesErr ? '<div style="font-size:10.5px;color:#f87171;padding:4px;">❌ ' + esc157(ghFilesErr) + '</div>' :
                     ghFilesList.length === 0 ? '<div style="font-size:10.5px;color:#94a3b8;padding:4px;">Abhi koi file uploaded nahi hai. Upar "🚀 Upload Video / Image to GitHub" se upload karein.</div>' :
                     '<div class="k157-gh-list">' + ghFilesList.map(function(fi, idx) {
                       var isUsed = parseUrlsList(sl.src).indexOf(fi.relUrl) !== -1;
                       return '<div class="k157-gh-item' + (isUsed ? ' is-used' : '') + '">' +
                         '<span class="k157-gh-name" title="' + esc157(fi.path) + '">' + (fi.isVideo ? '🎬 ' : '🖼️ ') + esc157(fi.name) + ' <span style="color:#64748b;font-weight:600;">(' + fmtBytes164(fi.size) + ')</span></span>' +
                         '<div style="display:flex;gap:4px;flex-shrink:0;">' +
                           '<button type="button" class="k157-st-preset" data-k164-ghuse="' + idx + '" style="padding:2px 7px;font-size:10px;background:' + (isUsed ? '#059669;border-color:#34d399;color:#fff;' : '#1e293b;') + '">' + (isUsed ? '✓ In Slot' : 'Use') + '</button>' +
                           '<button type="button" class="k157-st-preset" data-k164-ghdel="' + idx + '" style="padding:2px 7px;font-size:10px;background:#7f1d1d;border-color:#ef4444;color:#fecaca;" title="Delete permanently from GitHub">🗑️</button>' +
                         '</div>' +
                       '</div>';
                     }).join('') + '</div>') +
                  '</div>'
                ) : '') +
                '<div style="font-size:10px;color:#94a3b8;margin-top:4px;">💡 Direct Upload &amp; Delete via GitHub API • Also supports <b>Instagram</b>, <b>YouTube</b>, <b>Facebook</b>, <b>Vimeo</b>, <b>Dropbox</b>, <b>Drive</b> &amp; <b>Canva</b></div>' +
              '</div>' +
              '<div class="k157-st-row">' +
                '<div><div class="k157-st-lbl"><span>Box Width %</span><b id="k157SV_widthPct">' + sl.widthPct + '%</b></div><input type="range" id="k157S_widthPct" class="k157-st-rng" min="25" max="100" value="' + sl.widthPct + '"></div>' +
                '<div><div class="k157-st-lbl"><span>Corner Radius</span><b id="k157SV_radius">' + sl.radius + 'px</b></div><input type="range" id="k157S_radius" class="k157-st-rng" min="0" max="36" value="' + sl.radius + '"></div>' +
              '</div>' +
              '<div class="k157-st-row">' +
                '<div><div class="k157-st-lbl">Height Mode</div><select id="k157S_heightMode" class="k157-st-sel"><option value="FILL"' + (sl.heightMode === 'FILL' ? ' selected' : '') + '>Auto Fill (100%)</option><option value="PCT"' + (sl.heightMode === 'PCT' ? ' selected' : '') + '>Custom % Height</option><option value="PX"' + (sl.heightMode === 'PX' ? ' selected' : '') + '>Custom Pixel (px)</option></select></div>' +
                '<div><div class="k157-st-lbl"><span>Height Value</span><b id="k157SV_heightVal">' + (sl.heightMode === 'PX' ? (sl.heightVal + 'px') : (sl.heightVal + '%')) + '</b></div><input type="number" id="k157S_heightVal" class="k157-st-inp" min="20" max="1200" value="' + sl.heightVal + '"></div>' +
              '</div>' +
              '<div class="k157-st-row">' +
                '<div><div class="k157-st-lbl"><span>Opacity</span><b id="k157SV_opacity">' + sl.opacity + '%</b></div><input type="range" id="k157S_opacity" class="k157-st-rng" min="20" max="100" value="' + sl.opacity + '"></div>' +
                '<div><div class="k157-st-lbl"><span>Slideshow Speed</span><b id="k157SV_slideSec">' + sl.slideSec + 's</b></div><input type="range" id="k157S_slideSec" class="k157-st-rng" min="2" max="15" value="' + sl.slideSec + '"></div>' +
              '</div>' +
              '<div class="k157-st-row">' +
                '<div><div class="k157-st-lbl">Video Poster URL (Optional)</div><input type="text" id="k157S_poster" class="k157-st-inp" value="' + esc157(sl.poster) + '" placeholder="./poster.jpg"></div>' +
                '<div style="display:flex;align-items:flex-end;padding-bottom:4px;"><label style="display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;cursor:pointer;"><input type="checkbox" id="k157S_showMuteBtn"' + (sl.showMuteBtn ? ' checked' : '') + ' style="accent-color:#10b981;"> 🔊 Show Mute/Unmute Btn</label></div>' +
              '</div>' +
            '</div>' +

            '<div class="k157-st-sec">' +
              '<div class="k157-st-sec-t"><span>✍️ 4. Slot ' + (activeSlot + 1) + ' Overlay Text (Optional)</span></div>' +
              '<div class="k157-st-row">' +
                '<div><div class="k157-st-lbl">Text Position</div><select id="k157S_overlayPos" class="k157-st-sel"><option value="HIDDEN"' + (sl.overlayPos === 'HIDDEN' ? ' selected' : '') + '>Hidden (Clean Media Only)</option><option value="BOTTOM_LEFT"' + (sl.overlayPos === 'BOTTOM_LEFT' ? ' selected' : '') + '>Bottom Left</option><option value="TOP_LEFT"' + (sl.overlayPos === 'TOP_LEFT' ? ' selected' : '') + '>Top Left</option><option value="CENTER"' + (sl.overlayPos === 'CENTER' ? ' selected' : '') + '>Center</option></select></div>' +
                '<div><div class="k157-st-lbl">Badge Tag</div><input type="text" id="k157S_badge" class="k157-st-inp" value="' + esc157(sl.badge) + '" placeholder="KRITO LIVE"></div>' +
              '</div>' +
              '<div><div class="k157-st-lbl">Heading</div><input type="text" id="k157S_heading" class="k157-st-inp" value="' + esc157(sl.heading) + '" placeholder="Leave blank for no heading"></div>' +
              '<div><div class="k157-st-lbl">Subtext</div><input type="text" id="k157S_subtext" class="k157-st-inp" value="' + esc157(sl.subtext) + '" placeholder="Leave blank for no subtext"></div>' +
            '</div>' +
            '<div id="k157StStatus" style="font-size:11.5px;font-weight:800;color:#6ee7b7;min-height:18px;padding:2px 4px;"></div>' +
          '</div>' +

          '<div class="k157-st-preview-wrap">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span style="font-size:12px;font-weight:800;color:#94a3b8;">👁️ LIVE REAL-TIME PREVIEW' + (isManual ? ' <span style="color:#6ee7b7;font-size:11px;">• Drag Empty Grid to Draw Box • Drag Header to Move • Drag Edges/Corner to Resize</span>' : '') + '</span>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                '<button type="button" id="k157PvAddSlot" class="k157-st-tab" style="flex:none;padding:5px 10px;background:#059669;border-color:#34d399;color:#fff;">➕ Add Slot</button>' +
                (isManual ? '<button type="button" id="k157PvToggleGrid" class="k157-st-tab' + (showGridLines ? ' is-on' : '') + '" style="flex:none;padding:5px 10px;">#️⃣ Grid Lines</button>' : '') +
                '<button type="button" id="k157PvTogglePin" class="k157-st-tab' + (hidePinInPreview ? ' is-on' : '') + '" style="flex:none;padding:5px 10px;" title="Hide PIN card temporarily in preview to draw/edit behind it">' + (hidePinInPreview ? '👁️ Show PIN' : '🙈 Hide PIN') + '</button>' +
                '<button type="button" class="k157-st-tab' + (previewDevice === 'DESKTOP' ? ' is-on' : '') + '" data-k157-pvdev="DESKTOP" style="flex:none;padding:5px 11px;">💻 Desktop</button>' +
                '<button type="button" class="k157-st-tab' + (previewDevice === 'MOBILE' ? ' is-on' : '') + '" data-k157-pvdev="MOBILE" style="flex:none;padding:5px 11px;">📱 Mobile</button>' +
              '</div>' +
            '</div>' +
            '<div class="k157-st-preview-canvas">' +
              '<div id="k157PvHost" style="width:100%;height:100%;overflow:hidden;position:relative;">' +
                '<div class="k157-stage" id="k157PvStage">' +
                  '<div class="k157-media-pane" id="k157PvMedia"></div>' +
                  '<div class="k157-pin-pane" id="k157PvPin">' +
                    '<div class="k157-card" id="k157PvCard" style="animation:none;">' +
                      '<div class="k157-brand-row"><div class="k157-logo">K</div><div><div class="k157-title">Secure Report Access</div><div class="k157-sub">Enter your Access PIN to unlock live dashboard</div></div></div>' +
                      '<div class="k157-field"><div class="k157-lbl"><span>Party / Workspace Name</span></div><div class="k157-readonly"><span>' + esc157(activeTitleCache) + '</span><span class="k157-readonly-right"><span class="k157-readonly-tag">LIVE</span><span class="k157-party-edit-btn">⚙️ Edit</span></span></div></div>' +
                      '<div class="k157-field"><div class="k157-lbl"><span>Access PIN</span></div><div class="k157-pin-shell"><span class="k157-placeholder">• • • •</span></div></div>' +
                      '<div class="k157-submit-btn">🔓 Unlock Report</div>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      updateLivePreviewOnly();
      wireStudioEvents();
    }

    function wireStudioEvents() {
      var stStatus = document.getElementById('k157StStatus');

      document.getElementById('k157StScope').onchange = function() {
        editScope = this.value;
        draft = normalizeConfig(cloneObj(editScope === 'LINK' ? (STORE.byLink[lk] || STORE.global) : STORE.global));
        activeSlot = 0;
        renderStudioUI();
      };

      stWrap.querySelectorAll('[data-k157-preset]').forEach(function(b) {
        b.onclick = function() {
          var pr = this.getAttribute('data-k157-preset');
          var prevP = draft.slotPreset;
          if (pr === 'SPLIT65') { draft.layoutMode = 'SPLIT'; draft.pinSide = 'RIGHT'; draft.mediaSplitPct = 65; draft.slotPreset = 'SINGLE'; }
          else if (pr === 'SPLIT50') { draft.layoutMode = 'SPLIT'; draft.pinSide = 'RIGHT'; draft.mediaSplitPct = 50; draft.slotPreset = 'SINGLE'; }
          else if (pr === 'FULLBG') { draft.layoutMode = 'FULL_BG'; draft.pinSide = 'RIGHT'; draft.outerPad = 28; draft.slotPreset = 'SINGLE'; }
          else if (pr === 'BENTO3') { draft.layoutMode = 'SPLIT'; draft.pinSide = 'RIGHT'; draft.mediaSplitPct = 66; draft.slotPreset = 'BENTO3_TOP'; draft.primaryRatioPct = 62; }
          else if (pr === 'MANUAL_FULL') {
            if (prevP !== 'MANUAL_GRID') seedManualGridFromPreset162(draft, prevP);
            draft.layoutMode = 'FULL_BG'; draft.outerPad = 12; draft.slotGap = 10;
            draft.slotPreset = 'MANUAL_GRID'; showGridLines = true;
          }
          renderStudioUI();
        };
      });

      var addBtn = document.getElementById('k157BtnAddSlot');
      if (addBtn) addBtn.onclick = function() { addNewSlotAndSelect(); };
      var pvAddBtn = document.getElementById('k157PvAddSlot');
      if (pvAddBtn) pvAddBtn.onclick = function() { addNewSlotAndSelect(); };
      var dupBtn = document.getElementById('k157BtnDupSlot');
      if (dupBtn) dupBtn.onclick = function() { duplicateActiveSlot(); };
      var delBtn = document.getElementById('k157BtnDelSlot');
      if (delBtn) delBtn.onclick = function() { deleteSlotAtIndex(activeSlot); };

      var pvGridBtn = document.getElementById('k157PvToggleGrid');
      if (pvGridBtn) pvGridBtn.onclick = function() {
        showGridLines = !showGridLines;
        this.classList.toggle('is-on', showGridLines);
        var bg = document.querySelector('#k157PvMedia [data-k157-grid-bg="1"]');
        if (bg) bg.classList.toggle('is-lines-hidden', !showGridLines);
      };

      var pvPinBtn = document.getElementById('k157PvTogglePin');
      if (pvPinBtn) pvPinBtn.onclick = function() {
        hidePinInPreview = !hidePinInPreview;
        renderStudioUI();
      };

      var fullGridBtn = document.getElementById('k157BtnFullGrid');
      if (fullGridBtn) fullGridBtn.onclick = function() {
        draft.layoutMode = (draft.layoutMode === 'FULL_BG') ? 'SPLIT' : 'FULL_BG';
        renderStudioUI();
      };

      var autoArrBtn = document.getElementById('k157BtnAutoArrange');
      if (autoArrBtn) autoArrBtn.onclick = function() {
        autoArrangeSlotsOnGrid162(draft);
        renderStudioUI();
      };

      stWrap.querySelectorAll('[data-k157-slottab]').forEach(function(b) {
        b.onclick = function() { activeSlot = parseInt(this.getAttribute('data-k157-slottab') || '0', 10); renderStudioUI(); };
      });
      stWrap.querySelectorAll('[data-k157-pvdev]').forEach(function(b) {
        b.onclick = function() { previewDevice = this.getAttribute('data-k157-pvdev') || 'DESKTOP'; renderStudioUI(); };
      });

      ['layoutMode', 'pinSide', 'pinVAlign', 'mobileMode'].forEach(function(k) {
        var el = document.getElementById('k157F_' + k);
        if (el) el.onchange = function() { draft[k] = this.value; renderStudioUI(); };
      });

      var spSel = document.getElementById('k157F_slotPreset');
      if (spSel) spSel.onchange = function() {
        var prevPreset = draft.slotPreset;
        var nextPreset = this.value;
        if (nextPreset === 'MANUAL_GRID' && prevPreset !== 'MANUAL_GRID') {
          seedManualGridFromPreset162(draft, prevPreset);
          showGridLines = true;
        }
        draft.slotPreset = nextPreset;
        draft = normalizeConfig(draft);
        renderStudioUI();
      };

      ['mediaSplitPct', 'pinCardWidth', 'outerPad', 'splitGap', 'slotGap', 'primaryRatioPct'].forEach(function(k) {
        var el = document.getElementById('k157F_' + k);
        if (!el) return;
        el.oninput = function() {
          draft[k] = parseInt(this.value, 10) || 0;
          var vEl = document.getElementById('k157V_' + k);
          if (vEl) {
            if (k === 'mediaSplitPct') vEl.textContent = draft[k] + '% Media / ' + (100 - draft[k]) + '% PIN';
            else if (k === 'primaryRatioPct') vEl.textContent = draft[k] + '% / ' + (100 - draft[k]) + '%';
            else vEl.textContent = draft[k] + 'px';
          }
          updateLivePreviewOnly();
        };
      });

      ['gridCols', 'gridRows'].forEach(function(k) {
        var el = document.getElementById('k157F_' + k);
        if (!el) return;
        el.oninput = function() {
          draft[k] = clampInt162(this.value, 2, 24, 12);
          draft = normalizeConfig(draft);
          var vEl = document.getElementById('k157V_' + k);
          if (vEl) vEl.textContent = draft[k] + (k === 'gridCols' ? ' Cols' : ' Rows');
          syncActiveSlotGridControlsInSidebar();
          updateLivePreviewOnly();
        };
      });

      var sl = draft.slots[activeSlot];
      ['col', 'colSpan', 'row', 'rowSpan', 'zIndex'].forEach(function(k) {
        var el = document.getElementById('k157SG_' + k);
        if (!el) return;
        el.oninput = function() {
          var gc = clampInt162(draft.gridCols, 2, 24, 12);
          var gr = clampInt162(draft.gridRows, 2, 24, 12);
          sl[k] = parseInt(this.value, 10) || 1;
          draft.slots[activeSlot] = normalizeSlotGridBounds162(sl, activeSlot, gc, gr);
          sl = draft.slots[activeSlot];
          var wrapEl = document.querySelector('#k157PvMedia .k157-slot-wrap[data-slot-idx="' + activeSlot + '"]');
          if (wrapEl) {
            wrapEl.style.gridColumn = sl.col + ' / span ' + sl.colSpan;
            wrapEl.style.gridRow = sl.row + ' / span ' + sl.rowSpan;
            wrapEl.style.zIndex = String(Math.max(sl.zIndex || 1, 22));
            var cEl = wrapEl.querySelector('[data-k157-coord]');
            if (cEl) cEl.textContent = 'C' + sl.col + ':R' + sl.row + ' • ' + sl.colSpan + '×' + sl.rowSpan;
            fitAllYouTubeFramesInside160(wrapEl);
          } else {
            updateLivePreviewOnly();
          }
        };
      });

      ['type', 'fit', 'heightMode', 'overlayPos'].forEach(function(k) {
        var el = document.getElementById('k157S_' + k);
        if (el) el.onchange = function() { sl[k] = this.value; renderStudioUI(); };
      });
      ['src', 'poster', 'badge', 'heading', 'subtext'].forEach(function(k) {
        var el = document.getElementById('k157S_' + k);
        if (el) el.oninput = function() { sl[k] = this.value; updateLivePreviewOnly(); };
      });
      ['widthPct', 'radius', 'opacity', 'slideSec', 'heightVal'].forEach(function(k) {
        var el = document.getElementById('k157S_' + k);
        if (!el) return;
        el.oninput = function() {
          sl[k] = parseInt(this.value, 10) || 0;
          var vEl = document.getElementById('k157SV_' + k);
          if (vEl) {
            if (k === 'radius') vEl.textContent = sl[k] + 'px';
            else if (k === 'slideSec') vEl.textContent = sl[k] + 's';
            else if (k === 'heightVal') vEl.textContent = sl.heightMode === 'PX' ? (sl[k] + 'px') : (sl[k] + '%');
            else vEl.textContent = sl[k] + '%';
          }
          updateLivePreviewOnly();
        };
      });
      var muteChk = document.getElementById('k157S_showMuteBtn');
      if (muteChk) muteChk.onchange = function() { sl.showMuteBtn = !!this.checked; updateLivePreviewOnly(); };

      var ghSetupBtn = document.getElementById('k157StGhSetup');
      if (ghSetupBtn) ghSetupBtn.onclick = function() {
        openGitHubSetupModal164(function(connected) {
          if (connected && ghPanelOpen) refreshGhFilesList164();
          else renderStudioUI();
        });
      };

      async function refreshGhFilesList164() {
        if (!isGhReady164()) {
          ghFilesList = []; ghFilesErr = 'GitHub connected nahi hai. Upar "🐙 GitHub Setup" click karein.'; ghFilesLoading = false;
          renderStudioUI();
          return;
        }
        ghFilesLoading = true; ghFilesErr = '';
        renderStudioUI();
        try {
          ghFilesList = await ghListMediaFiles164();
          ghFilesLoading = false;
          renderStudioUI();
        } catch (err) {
          ghFilesLoading = false;
          ghFilesErr = (err && err.message) ? err.message : String(err);
          renderStudioUI();
        }
      }

      async function performGhUploadFile164(file) {
        if (!file || ghBusy) return;
        if (!isGhReady164()) {
          openGitHubSetupModal164(function(ok) {
            if (ok) performGhUploadFile164(file);
          });
          return;
        }
        ghBusy = true;
        var stElNow = document.getElementById('k157StStatus');
        if (stElNow) { stElNow.style.color = '#93c5fd'; stElNow.textContent = '⏳ Uploading "' + file.name + '" (' + fmtBytes164(file.size) + ') directly to GitHub...'; }
        try {
          var uploaded = await ghUploadFile164(file);
          var prevBlob = URL.createObjectURL(file);
          ACTIVE_BLOB_URLS.push(prevBlob);
          LOCAL_PREVIEW_BY_PATH[uploaded.relUrl] = prevBlob;

          var curSlot = draft.slots[activeSlot];
          if (curSlot) {
            if (curSlot.type === 'SLIDESHOW' && String(curSlot.src || '').trim()) {
              curSlot.src = String(curSlot.src).trim() + '\n' + uploaded.relUrl;
            } else {
              curSlot.src = uploaded.relUrl;
              curSlot.type = (String(file.type || '').toLowerCase().indexOf('video/') === 0 || /\.(mp4|webm|mov|m4v|ogv)$/i.test(file.name)) ? 'VIDEO' : 'IMAGE';
            }
          }
          ghBusy = false;
          if (ghPanelOpen) {
            try { ghFilesList = await ghListMediaFiles164(); } catch (e) {}
          }
          renderStudioUI();
          var st2 = document.getElementById('k157StStatus');
          if (st2) { st2.style.color = '#6ee7b7'; st2.textContent = '✅ GitHub par upload ho gaya: ' + uploaded.relUrl + ' — Ab "💾 Save Live (All Viewers)" click karein!'; }
        } catch (err) {
          ghBusy = false;
          var stErr = document.getElementById('k157StStatus');
          if (stErr) { stErr.style.color = '#f87171'; stErr.textContent = '❌ ' + (err && err.message ? err.message : err); }
        }
      }

      async function performGhDeletePath164(repoPath, knownSha) {
        if (!repoPath || ghBusy) return;
        if (!isGhReady164()) {
          openGitHubSetupModal164(function(ok) {
            if (ok) performGhDeletePath164(repoPath, knownSha);
          });
          return;
        }
        if (!confirm('Kya aap "' + repoPath + '" ko GitHub repo se PERMANENTLY delete karna chahte hain?')) return;
        ghBusy = true;
        var stElNow = document.getElementById('k157StStatus');
        if (stElNow) { stElNow.style.color = '#fbbf24'; stElNow.textContent = '⏳ Deleting "' + repoPath + '" from GitHub...'; }
        try {
          await ghDeleteFile164(repoPath, knownSha);
          var relTarget = './' + repoPath;
          delete LOCAL_PREVIEW_BY_PATH[relTarget];
          // Remove deleted file URL from all slots in draft
          draft.slots.forEach(function(sItem) {
            var lines = parseUrlsList(sItem.src).filter(function(u) {
              return resolveGitHubRepoPath164(u) !== repoPath && u !== relTarget;
            });
            sItem.src = lines.join('\n');
          });
          // Also auto-sync to Cloud if admin session is active & no blob: exists
          var cloudSynced = false;
          var anyBlobLeft = draft.slots.some(function(s) { return String(s.src || '').indexOf('blob:') !== -1; });
          if (hasValidAdminSession157() && !anyBlobLeft) {
            try {
              if (editScope === 'LINK') STORE.byLink[lk] = normalizeConfig(draft);
              else STORE.global = normalizeConfig(draft);
              await saveCloudGateConfig157();
              applyLiveGateMediaAndLayout157(true);
              cloudSynced = true;
            } catch (e) {}
          }
          ghBusy = false;
          if (ghPanelOpen) {
            try { ghFilesList = await ghListMediaFiles164(); } catch (e) {}
          }
          renderStudioUI();
          var st2 = document.getElementById('k157StStatus');
          if (st2) {
            st2.style.color = '#6ee7b7';
            st2.textContent = '🗑️ "' + repoPath + '" GitHub se permanently delete ho gaya!' + (cloudSynced ? ' (Live config bhi auto-update ho gaya)' : ' Ab "💾 Save Live" dabayein.');
          }
        } catch (err) {
          ghBusy = false;
          var stErr = document.getElementById('k157StStatus');
          if (stErr) { stErr.style.color = '#f87171'; stErr.textContent = '❌ ' + (err && err.message ? err.message : err); }
        }
      }

      var clearBtn = document.getElementById('k157S_clearSrc');
      if (clearBtn) clearBtn.onclick = function() { sl.src = ''; renderStudioUI(); };

      var ghUploadPick = document.getElementById('k157S_ghUploadPick');
      if (ghUploadPick) ghUploadPick.onchange = function() {
        var f = this.files && this.files[0];
        this.value = '';
        if (f) performGhUploadFile164(f);
      };

      var ghDelSlotBtn = document.getElementById('k157S_ghDelSlot');
      if (ghDelSlotBtn) ghDelSlotBtn.onclick = function() {
        var urls = parseUrlsList(sl.src);
        var ghPaths = urls.map(function(u) { return resolveGitHubRepoPath164(u); }).filter(Boolean);
        if (ghPaths.length === 0) {
          if (stStatus) { stStatus.style.color = '#fbbf24'; stStatus.textContent = '⚠️ Is Slot mein koi GitHub repo media file (e.g. ./gate_media/...) nahi hai. External link hatane ke liye "Clear" dabayein.'; }
          return;
        }
        performGhDeletePath164(ghPaths[0], '');
      };

      var ghMgrToggle = document.getElementById('k157S_ghMgrToggle');
      if (ghMgrToggle) ghMgrToggle.onclick = function() {
        ghPanelOpen = !ghPanelOpen;
        if (ghPanelOpen) refreshGhFilesList164();
        else renderStudioUI();
      };

      var ghRefreshBtn = document.getElementById('k157S_ghRefresh');
      if (ghRefreshBtn) ghRefreshBtn.onclick = function() { refreshGhFilesList164(); };

      var ghCfgSmall = document.getElementById('k157S_ghCfgSmall');
      if (ghCfgSmall) ghCfgSmall.onclick = function() {
        openGitHubSetupModal164(function(ok) { if (ok) refreshGhFilesList164(); else renderStudioUI(); });
      };

      stWrap.querySelectorAll('[data-k164-ghuse]').forEach(function(b) {
        b.onclick = function() {
          var fi = ghFilesList[parseInt(this.getAttribute('data-k164-ghuse') || '0', 10)];
          if (!fi) return;
          if (sl.type === 'SLIDESHOW' && String(sl.src || '').trim()) {
            if (parseUrlsList(sl.src).indexOf(fi.relUrl) === -1) sl.src = String(sl.src).trim() + '\n' + fi.relUrl;
          } else {
            sl.src = fi.relUrl;
            sl.type = fi.isVideo ? 'VIDEO' : 'IMAGE';
          }
          renderStudioUI();
          var st2 = document.getElementById('k157StStatus');
          if (st2) { st2.style.color = '#6ee7b7'; st2.textContent = '✅ "' + fi.name + '" Slot ' + (activeSlot + 1) + ' mein lag gaya! "💾 Save Live" dabayein.'; }
        };
      });

      stWrap.querySelectorAll('[data-k164-ghdel]').forEach(function(b) {
        b.onclick = function() {
          var fi = ghFilesList[parseInt(this.getAttribute('data-k164-ghdel') || '0', 10)];
          if (!fi) return;
          performGhDeletePath164(fi.path, fi.sha);
        };
      });

      document.getElementById('k157StReset').onclick = function() { draft = makeDefaultConfig(); activeSlot = 0; hidePinInPreview = false; renderStudioUI(); };

      document.getElementById('k157StSave').onclick = async function() {
        var btn = this;
        var blobSlotNums = [];
        draft.slots.forEach(function(s, i) { if (String(s.src || '').indexOf('blob:') !== -1) blobSlotNums.push('Slot ' + (i + 1)); });
        if (blobSlotNums.length > 0) {
          if (stStatus) { stStatus.style.color = '#fbbf24'; stStatus.textContent = '⚠️ ' + blobSlotNums.join(', ') + ' mein purana local blob: hai — Clear dabayein ya "🚀 Upload Video / Image to GitHub" use karein!'; }
          return;
        }
        if (!hasValidAdminSession157()) { promptFirebaseAdminLogin157(function() { btn.click(); }); return; }
        btn.disabled = true; btn.textContent = '⏳ Saving to Cloud...';
        if (editScope === 'LINK') STORE.byLink[lk] = normalizeConfig(draft);
        else STORE.global = normalizeConfig(draft);
        try {
          await saveCloudGateConfig157();
          applyLiveGateMediaAndLayout157(true);
          btn.textContent = '✅ Saved Live!';
          if (stStatus) { stStatus.style.color = '#6ee7b7'; stStatus.textContent = '✅ Saved to Cloud! Sabhi viewers ko ab yahi layout aur media dikhega.'; }
          setTimeout(function() { btn.disabled = false; btn.textContent = '💾 Save Live (All Viewers)'; }, 1200);
        } catch (err) {
          applyLiveGateMediaAndLayout157(true);
          btn.disabled = false; btn.textContent = '💾 Save Live (All Viewers)';
          if (stStatus) { stStatus.style.color = '#f87171'; stStatus.textContent = '⚠️ Local saved, Cloud note: ' + (err && err.message ? err.message : err); }
        }
      };

      document.getElementById('k157StLock').onclick = function() {
        cleanupStudioListeners162();
        window._kritoFbAdminSession = null;
        killAllVideosInside(stWrap); stWrap.remove(); studioOpen = false;
        applyLiveGateMediaAndLayout157(true);
      };

      document.getElementById('k157StClose').onclick = function() {
        cleanupStudioListeners162();
        killAllVideosInside(stWrap); stWrap.remove(); studioOpen = false;
        applyLiveGateMediaAndLayout157(true);
      };
    }

    renderStudioUI();
  }

  document.addEventListener('click', function(ev) {
    var mb = ev.target && ev.target.closest ? ev.target.closest('[data-k157-mute="1"]') : null;
    if (!mb) return;
    ev.preventDefault(); ev.stopPropagation();
    var box = mb.parentElement;
    if (!box) return;
    var vid = box.querySelector('video');
    if (vid) {
      vid.muted = !vid.muted;
      mb.setAttribute('data-k157-muted', vid.muted ? '1' : '0');
      mb.textContent = vid.muted ? '🔇 Unmute' : '🔊 Mute';
      return;
    }
    var ytIfr = box.querySelector('iframe[data-k157-yt="1"]');
    if (ytIfr && ytIfr.contentWindow) {
      var curMuted = mb.getAttribute('data-k157-muted') !== '0';
      if (curMuted) {
        ytIfr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'unMute', args: [] }), '*');
        ytIfr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [100] }), '*');
        mb.setAttribute('data-k157-muted', '0');
        mb.textContent = '🔊 Mute';
      } else {
        ytIfr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'mute', args: [] }), '*');
        mb.setAttribute('data-k157-muted', '1');
        mb.textContent = '🔇 Unmute';
      }
    }
  }, true);

  function syncGateWithAppState157() {
    if (gateMode === 'DONE' || studioOpen) return;
    var app = document.getElementById('app');
    if (!app) return;

    if (app.querySelector('.top-card')) {
      if (gateMode === 'LOADING') {
        renderLoadingView157('Dashboard Ready!', 100);
        setTimeout(function() { destroyGateCompletely157(true); }, 180);
      } else { destroyGateCompletely157(true); }
      return;
    }

    if (document.getElementById('viewerPinInp') && typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.pin && !(typeof PIN_UNLOCKED !== 'undefined' && PIN_UNLOCKED)) {
      renderPinGateView157(ACTIVE_LINK.title || 'KRITO Live Report');
      return;
    }

    var lockEl = app.querySelector('.lock-screen');
    var txt = lockEl ? String(lockEl.textContent || '') : '';
    if (txt.indexOf('Invalid Link') !== -1 || txt.indexOf('Access Disabled') !== -1 || txt.indexOf('Link Expired') !== -1 || txt.indexOf('Unable to Load') !== -1) {
      destroyGateCompletely157(false);
      return;
    }

    var m = txt.match(/\((\d+)\s*\/\s*(\d+)/);
    if (m) {
      var done = parseInt(m[1], 10) || 0, total = Math.max(1, parseInt(m[2], 10) || 1);
      renderLoadingView157('Loading Live Data (' + done + ' / ' + total + ')', Math.min(96, Math.round(18 + (done / total) * 78)));
    } else {
      renderLoadingView157('Connecting to Live Report...', 24);
    }
  }

  if (typeof window.verifyPin === 'function' && !window._kritoOrigVerifyPin157) {
    window._kritoOrigVerifyPin157 = window.verifyPin;
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v16157Gate) {
    var origRender157 = window.renderApp;
    window.renderApp = renderApp = function() {
      var res = origRender157.apply(this, arguments);
      if (gateMode !== 'DONE') syncGateWithAppState157();
      return res;
    };
    window.renderApp._v16157Gate = true;
  }

  fetchCloudGateConfig157().then(function(updated) {
    if (updated && gateMode !== 'DONE' && !studioOpen && overlay) applyLiveGateMediaAndLayout157(false);
  });

  syncGateWithAppState157();
  if (gateMode !== 'DONE') pollTimer = setInterval(syncGateWithAppState157, 100);
})();

/* ===== BLOCK S110_fixPaymentChartsZeroCollapseV16165 ===== */
(function fixPaymentChartsZeroCollapseV16165() {
  if (window._kritoPayChartZeroFixV16165Installed) return;
  window._kritoPayChartZeroFixV16165Installed = true;

  var PAY_CANVAS_IDS = [
    'kpayChartDaily',
    'kpayChartMonthly',
    'kpayChartMgr',
    'kpayChartBrand',
    'kpayChartTopRisk',
    'kpayChartMix',
    'kpay149ExpCanvas',
    'kpay149PartyModalChart'
  ];

  function isPayChart165(ch) {
    try {
      var cid = (ch && ch.canvas && ch.canvas.id) ? String(ch.canvas.id) : '';
      return cid.indexOf('kpay') === 0;
    } catch (e) { return false; }
  }

  function disableAnimOnPayChart165(ch) {
    if (!ch || !ch.options) return;
    ch.options.animation = false;
    ch.options.animations = false;
    if (!ch.options.transitions || typeof ch.options.transitions !== 'object') {
      ch.options.transitions = {};
    }
    ch.options.transitions.active = { animation: { duration: 0 } };
    ch.options.transitions.resize = { animation: { duration: 0 } };
    ch.options.transitions.show   = { animations: { x: { duration: 0 }, y: { duration: 0 } } };
    ch.options.transitions.hide   = { animations: { x: { duration: 0 }, y: { duration: 0 } } };
  }

  function snapshotPayChartData165(ch) {
    try {
      if (!ch || !ch.data || !Array.isArray(ch.data.datasets)) return;
      ch._k165SafeLabels = Array.isArray(ch.data.labels) ? ch.data.labels.slice() : [];
      ch._k165SafeData = ch.data.datasets.map(function(ds) {
        return Array.isArray(ds.data) ? ds.data.slice() : [];
      });
    } catch (e) {}
  }

  function restorePayChartDataIfTampered165(ch) {
    try {
      if (!ch || !ch._k165SafeData || !ch.data || !Array.isArray(ch.data.datasets)) return false;
      var changed = false;
      if (Array.isArray(ch._k165SafeLabels) && ch.data.labels && ch.data.labels.length !== ch._k165SafeLabels.length) {
        ch.data.labels = ch._k165SafeLabels.slice();
        changed = true;
      }
      for (var i = 0; i < ch._k165SafeData.length && i < ch.data.datasets.length; i++) {
        var cur = ch.data.datasets[i].data || [];
        var ref = ch._k165SafeData[i] || [];
        if (cur.length !== ref.length) {
          ch.data.datasets[i].data = ref.slice();
          changed = true;
        } else {
          for (var j = 0; j < ref.length; j++) {
            if (cur[j] !== ref[j]) {
              ch.data.datasets[i].data = ref.slice();
              changed = true;
              break;
            }
          }
        }
      }
      return changed;
    } catch (e) { return false; }
  }

  // Detect if bars/points are stuck flat at ₹0 / 0% baseline despite non-zero values
  function isPayChartCollapsedToZero165(ch) {
    try {
      if (!ch || !ch.data || !Array.isArray(ch.data.datasets)) return false;
      var cType = (ch.config && ch.config.type) || '';
      if (cType === 'doughnut' || cType === 'pie') return false;
      var isHoriz = !!(ch.options && ch.options.indexAxis === 'y');
      var area = ch.chartArea;
      if (!area || (area.bottom - area.top) < 20 || (area.right - area.left) < 20) return false;

      var nonZeroChecked = 0;
      var stuckAtZeroCount = 0;
      for (var d = 0; d < ch.data.datasets.length; d++) {
        var meta = ch.getDatasetMeta(d);
        if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
        var vals = ch.data.datasets[d].data || [];
        for (var i = 0; i < meta.data.length && i < vals.length; i++) {
          var v = Number(vals[i]);
          if (!isFinite(v) || v <= 0) continue;
          var el = meta.data[i];
          if (!el) continue;
          nonZeroChecked++;
          if (isHoriz) {
            var baseX = (el.base !== undefined && isFinite(el.base)) ? el.base : area.left;
            if (!isFinite(el.x) || Math.abs(el.x - baseX) <= 1.5) stuckAtZeroCount++;
          } else {
            var baseY = (el.base !== undefined && isFinite(el.base)) ? el.base : area.bottom;
            if (!isFinite(el.y) || Math.abs(el.y - baseY) <= 1.5) stuckAtZeroCount++;
          }
        }
      }
      return nonZeroChecked > 0 && stuckAtZeroCount >= Math.max(1, Math.floor(nonZeroChecked * 0.6));
    } catch (e) { return false; }
  }

  function patchChartPrototypeForPay165() {
    if (typeof window.Chart === 'undefined' || !window.Chart.prototype) return false;
    var proto = window.Chart.prototype;

    if (typeof proto.update === 'function' && !proto.update._v16165) {
      var prevUpd165 = proto.update;
      proto.update = function(mode) {
        if (isPayChart165(this)) {
          disableAnimOnPayChart165(this);
          restorePayChartDataIfTampered165(this);
          // Bypass v16.100 900ms throttle that freezes kpay charts at frame 0
          this._k100LastSig = '';
          this._k100LastUpdMs = 0;
          return prevUpd165.call(this, 'none');
        }
        return prevUpd165.apply(this, arguments);
      };
      proto.update._v16165 = true;
    }

    if (typeof proto.resize === 'function' && !proto.resize._v16165) {
      var prevRes165 = proto.resize;
      proto.resize = function() {
        if (isPayChart165(this)) {
          disableAnimOnPayChart165(this);
          this._k100LastW = 0;
          this._k100LastH = 0;
        }
        return prevRes165.apply(this, arguments);
      };
      proto.resize._v16165 = true;
    }
    return true;
  }

  function healAllVisiblePayCharts165(forceRedraw) {
    if (typeof window.Chart === 'undefined' || typeof window.Chart.getChart !== 'function') return;
    patchChartPrototypeForPay165();
    for (var i = 0; i < PAY_CANVAS_IDS.length; i++) {
      var cv = document.getElementById(PAY_CANVAS_IDS[i]);
      if (!cv || cv.offsetParent === null) continue;
      var ch = window.Chart.getChart(cv);
      if (!ch) continue;
      disableAnimOnPayChart165(ch);
      var tampered = restorePayChartDataIfTampered165(ch);
      if (forceRedraw || tampered || isPayChartCollapsedToZero165(ch)) {
        try {
          if (typeof ch.stop === 'function') ch.stop();
          ch._k100LastSig = '';
          ch._k100LastUpdMs = 0;
          ch.update('none');
          if (typeof ch.draw === 'function') ch.draw();
        } catch (e) {}
      }
    }
  }

  // Wrap mountAllSixCharts so every Payment Coll chart mounts with animation:false
  function wrapPayMount165() {
    var P = window._kritoPayDashV16149;
    if (!P || typeof P.mountAllSixCharts !== 'function' || P.mountAllSixCharts._v16165) return;
    var origMount165 = P.mountAllSixCharts;
    P.mountAllSixCharts = function(D) {
      patchChartPrototypeForPay165();
      var prevDefaultAnim = (typeof window.Chart !== 'undefined' && window.Chart.defaults) ? window.Chart.defaults.animation : undefined;
      try {
        if (typeof window.Chart !== 'undefined' && window.Chart.defaults) {
          window.Chart.defaults.animation = false;
        }
        origMount165.apply(this, arguments);
      } finally {
        if (typeof window.Chart !== 'undefined' && window.Chart.defaults && prevDefaultAnim !== undefined) {
          window.Chart.defaults.animation = prevDefaultAnim;
        }
      }

      // Lock snapshot & force immediate full-height non-animated render
      for (var i = 0; i < PAY_CANVAS_IDS.length; i++) {
        var cv = document.getElementById(PAY_CANVAS_IDS[i]);
        if (!cv || typeof window.Chart === 'undefined' || typeof window.Chart.getChart !== 'function') continue;
        var ch = window.Chart.getChart(cv);
        if (!ch) continue;
        disableAnimOnPayChart165(ch);
        snapshotPayChartData165(ch);
        try {
          if (typeof ch.stop === 'function') ch.stop();
          ch.update('none');
        } catch (e) {}
      }

      // Guard against delayed v16.50 / v16.52 / v16.102 timers (60ms, 110ms, 310ms, 450ms)
      setTimeout(function() { healAllVisiblePayCharts165(false); }, 140);
      setTimeout(function() { healAllVisiblePayCharts165(false); }, 380);
      setTimeout(function() { healAllVisiblePayCharts165(false); }, 750);
    };
    P.mountAllSixCharts._v16165 = true;
  }

  wrapPayMount165();
  patchChartPrototypeForPay165();

  window.addEventListener('load', function() {
    wrapPayMount165();
    patchChartPrototypeForPay165();
    setTimeout(function() { healAllVisiblePayCharts165(true); }, 350);
    setTimeout(function() { healAllVisiblePayCharts165(false); }, 900);
  });

  document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
      setTimeout(function() { healAllVisiblePayCharts165(true); }, 120);
    }
  });

  window.addEventListener('resize', function() {
    setTimeout(function() { healAllVisiblePayCharts165(false); }, 180);
  });

  // Periodic lightweight self-heal check (only redraws if a visible kpay chart collapses to ₹0)
  setInterval(function() {
    if (!document.hidden && document.body && document.body.classList.contains('krito-pay-mode-v16149')) {
      healAllVisiblePayCharts165(false);
    }
  }, 1500);
})();

/* ===== BLOCK S111_installGlobalGraphStabilityFixV16166 ===== */
(function installGlobalGraphStabilityFixV16166() {
  if (window._kritoGlobalGraphFixV16166) return;
  window._kritoGlobalGraphFixV16166 = true;

  // 1. Override v16.100 GPU blank-tile CSS + Hide top "Group:" row item in Cat Sale Modal
  if (!document.getElementById('kritoGlobalGraphFixCssV16166')) {
    var st = document.createElement('style');
    st.id = 'kritoGlobalGraphFixCssV16166';
    st.textContent = [
      '.chart-box canvas, .chart-box-tall canvas, .k97-canvas-wrap canvas,',
      '.k125-canvas-box canvas, .k125-canvas-box-grp canvas, .k125-m-canvas-box canvas, .k125-m-canvas-box-dual canvas,',
      '.k126-canvas-box canvas, .k126-canvas-box-grp canvas, .k126-m-canvas-box canvas, .k126-m-canvas-box-dual canvas,',
      '.kpay149-chart-wrap canvas, .kpay149-chart-wrap-lg canvas {',
      '  transform: none !important;',
      '  will-change: auto !important;',
      '  display: block !important;',
      '}',
      '.chart-card, .k97-chart-box, .k125-chart-panel, .k126-chart-panel, .kpay149-chart-card {',
      '  contain: none !important;',
      '}',
      '#kritoCatSaleModalRootV1697 .k129-ctrl-bar .k129-ctrl-row:first-child > .k129-ctrl-lbl:first-child,',
      '#k129GroupSel {',
      '  display: none !important;',
      '}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function getNativeDpr166() {
    return window.devicePixelRatio || 1;
  }

  function lockChartOptions166(ch) {
    if (!ch || !ch.options) return;
    var dpr = getNativeDpr166();
    ch.options.devicePixelRatio = dpr;
    ch.options.animation = false;
    ch.options.animations = false;
    if (!ch.options.transitions || typeof ch.options.transitions !== 'object') {
      ch.options.transitions = {};
    }
    ch.options.transitions.active = { animation: { duration: 0 } };
    ch.options.transitions.resize = { animation: { duration: 0 } };
    ch.options.transitions.show   = { animations: { x: { duration: 0 }, y: { duration: 0 } } };
    ch.options.transitions.hide   = { animations: { x: { duration: 0 }, y: { duration: 0 } } };
    // Bypass v16.100 throttle & resize cache
    ch._k100LastSig = '';
    ch._k100LastUpdMs = 0;
    ch._k100LastW = 0;
    ch._k100LastH = 0;
  }

  function installChartEngineHooks166() {
    if (typeof window.Chart === 'undefined') return false;
    var dpr = getNativeDpr166();

    try {
      if (window.Chart.defaults) {
        window.Chart.defaults.animation = false;
        window.Chart.defaults.animations = false;
        window.Chart.defaults.devicePixelRatio = dpr;
        if (window.Chart.defaults.transitions) {
          window.Chart.defaults.transitions.resize = { animation: { duration: 0 } };
          window.Chart.defaults.transitions.active = { animation: { duration: 0 } };
        }
      }
    } catch (e) {}

    // Register global lock plugin once (runs before layout/update on every chart)
    try {
      var hasPlugin = false;
      if (window.Chart.registry && window.Chart.registry.plugins) {
        hasPlugin = !!window.Chart.registry.plugins.get('kritoGlobalChartLockV16166');
      }
      if (!hasPlugin && typeof window.Chart.register === 'function') {
        window.Chart.register({
          id: 'kritoGlobalChartLockV16166',
          beforeUpdate: function(chart) {
            lockChartOptions166(chart);
          },
          beforeLayout: function(chart) {
            if (chart && chart.options) {
              chart.options.devicePixelRatio = getNativeDpr166();
            }
          }
        });
      }
    } catch (e) {}

    var proto = window.Chart.prototype;
    if (!proto) return true;

    if (typeof proto.resize === 'function' && !proto.resize._v16166) {
      var origResize166 = proto.resize;
      proto.resize = function() {
        if (this && !this._k166Resizing) {
          this._k166Resizing = true;
          try {
            lockChartOptions166(this);
            return origResize166.apply(this, arguments);
          } finally {
            this._k166Resizing = false;
          }
        }
        return origResize166.apply(this, arguments);
      };
      proto.resize._v16166 = true;
    }

    if (typeof proto.update === 'function' && !proto.update._v16166) {
      var origUpdate166 = proto.update;
      proto.update = function() {
        if (this && !this._k166Updating) {
          this._k166Updating = true;
          try {
            lockChartOptions166(this);
            if (typeof this.stop === 'function') this.stop();
            return origUpdate166.call(this, 'none');
          } finally {
            this._k166Updating = false;
          }
        }
        return origUpdate166.call(this, 'none');
      };
      proto.update._v16166 = true;
    }
    return true;
  }

  function hasNonZeroData166(ch) {
    try {
      if (!ch || !ch.data || !Array.isArray(ch.data.datasets)) return false;
      for (var d = 0; d < ch.data.datasets.length; d++) {
        var arr = ch.data.datasets[d].data || [];
        for (var i = 0; i < arr.length; i++) {
          var v = Number(arr[i]);
          if (isFinite(v) && Math.abs(v) > 0.01) return true;
        }
      }
      return false;
    } catch (e) { return false; }
  }

  function isCanvasBlank166(cv) {
    try {
      if (!cv || cv.width < 20 || cv.height < 20) return true;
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
        if (ctx.getImageData(pts[i][0], pts[i][1], 1, 1).data[3] > 0) return false;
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

  function isCollapsedToZero166(ch) {
    try {
      if (!ch || !ch.data || !Array.isArray(ch.data.datasets)) return false;
      var cType = (ch.config && ch.config.type) || '';
      if (cType === 'doughnut' || cType === 'pie') return false;
      var isHoriz = !!(ch.options && ch.options.indexAxis === 'y');
      var area = ch.chartArea;
      if (!area || (area.bottom - area.top) < 20 || (area.right - area.left) < 20) return false;

      var checked = 0, stuck = 0;
      for (var d = 0; d < ch.data.datasets.length; d++) {
        var meta = ch.getDatasetMeta(d);
        if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
        var vals = ch.data.datasets[d].data || [];
        for (var i = 0; i < meta.data.length && i < vals.length; i++) {
          var v = Number(vals[i]);
          if (!isFinite(v) || Math.abs(v) <= 0.01) continue;
          var el = meta.data[i];
          if (!el) continue;
          checked++;
          if (isHoriz) {
            var baseX = (el.base !== undefined && isFinite(el.base)) ? el.base : area.left;
            if (!isFinite(el.x) || Math.abs(el.x - baseX) <= 1.5) stuck++;
          } else {
            var baseY = (el.base !== undefined && isFinite(el.base)) ? el.base : area.bottom;
            if (!isFinite(el.y) || Math.abs(el.y - baseY) <= 1.5) stuck++;
          }
        }
      }
      return checked > 0 && stuck >= Math.max(1, Math.floor(checked * 0.6));
    } catch (e) {
      return false;
    }
  }

  function healAllVisibleCharts166(forceRedraw) {
    if (!installChartEngineHooks166()) return;
    if (typeof window.Chart.getChart !== 'function') return;

    var dpr = getNativeDpr166();
    var canvases = document.querySelectorAll('canvas');
    for (var i = 0; i < canvases.length; i++) {
      var cv = canvases[i];
      if (!cv || !cv.parentElement) continue;
      var wrap = cv.parentElement;
      var wCs = window.getComputedStyle(wrap);
      if (wCs.display === 'none' || wCs.visibility === 'hidden') continue;
      var wr = wrap.getBoundingClientRect();
      if (wr.width < 40 || wr.height < 40) continue;

      var ch = window.Chart.getChart(cv);
      if (!ch || ch._k166Healing) continue;

      var padX = (parseFloat(wCs.paddingLeft) || 0) + (parseFloat(wCs.paddingRight) || 0);
      var padY = (parseFloat(wCs.paddingTop) || 0) + (parseFloat(wCs.paddingBottom) || 0);
      var innerW = Math.floor(wrap.clientWidth - padX);
      var innerH = Math.floor(wrap.clientHeight - padY);
      if (innerW < 40 || innerH < 40) continue;

      var rect = cv.getBoundingClientRect();
      var sizeMismatch =
        Math.abs(rect.width - innerW) > 8 ||
        Math.abs(rect.height - innerH) > 8 ||
        Math.abs(cv.width - Math.round(innerW * dpr)) > 8 ||
        Math.abs(cv.height - Math.round(innerH * dpr)) > 8 ||
        ch.currentDevicePixelRatio !== dpr ||
        (ch.options && ch.options.devicePixelRatio !== dpr);

      var needsData = hasNonZeroData166(ch);
      var blank = needsData && !sizeMismatch && isCanvasBlank166(cv);
      var collapsed = needsData && !sizeMismatch && !blank && isCollapsedToZero166(ch);

      if (forceRedraw || sizeMismatch || blank || collapsed) {
        ch._k166Healing = true;
        try {
          lockChartOptions166(ch);
          cv.style.width = '';
          cv.style.height = '';
          if (typeof ch.stop === 'function') ch.stop();
          ch.resize();
          ch.update('none');
          if (typeof ch.draw === 'function') ch.draw();
        } catch (e) {
        } finally {
          ch._k166Healing = false;
        }
      }
    }
  }

  function scheduleHealBurst166() {
    setTimeout(function() { healAllVisibleCharts166(false); }, 120);
    setTimeout(function() { healAllVisibleCharts166(false); }, 380);
    setTimeout(function() { healAllVisibleCharts166(false); }, 780);
  }

  installChartEngineHooks166();

  document.addEventListener('DOMContentLoaded', function() {
    installChartEngineHooks166();
    scheduleHealBurst166();
  });

  window.addEventListener('load', function() {
    installChartEngineHooks166();
    setTimeout(function() { healAllVisibleCharts166(true); }, 280);
    setTimeout(function() { healAllVisibleCharts166(false); }, 850);
  });

  document.addEventListener('click', scheduleHealBurst166, true);
  document.addEventListener('change', scheduleHealBurst166, true);

  document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
      setTimeout(function() { healAllVisibleCharts166(true); }, 150);
    }
  });

  window.addEventListener('resize', function() {
    setTimeout(function() { healAllVisibleCharts166(false); }, 150);
  });

  // Watchdog: zero redraws when healthy; repairs only if a visible chart shrinks/blanks
  setInterval(function() {
    if (!document.hidden) {
      healAllVisibleCharts166(false);
    }
  }, 1200);
})();

/* ===== BLOCK S112_installSafeGlobalGraphFixAndFifthGraphV16168 ===== */
(function installSafeGlobalGraphFixAndFifthGraphV16168() {
  if (window._kritoV16168GraphSuiteInstalled) return;
  window._kritoV16168GraphSuiteInstalled = true;

  // =========================================================================
  // 1. SAFE CSS (Zero GPU Blank Tiles + Hide Modal Top "Group:" + 5th Graph UI)
  // =========================================================================
  if (!document.getElementById('kritoV16168AllGraphCss')) {
    var st = document.createElement('style');
    st.id = 'kritoV16168AllGraphCss';
    st.textContent = [
      '.chart-box canvas, .chart-box-tall canvas, .k97-canvas-wrap canvas,',
      '.k125-canvas-box canvas, .k125-canvas-box-grp canvas, .k125-m-canvas-box canvas, .k125-m-canvas-box-dual canvas,',
      '.k126-canvas-box canvas, .k126-canvas-box-grp canvas, .k126-m-canvas-box canvas, .k126-m-canvas-box-dual canvas,',
      '.kpay149-chart-wrap canvas, .kpay149-chart-wrap-lg canvas, .k168-canvas-wrap canvas {',
      '  transform: none !important;',
      '  will-change: auto !important;',
      '  display: block !important;',
      '}',
      '.chart-card, .k97-chart-box, .k125-chart-panel, .k126-chart-panel, .kpay149-chart-card {',
      '  contain: none !important;',
      '}',
      '#kritoCatSaleModalRootV1697 .k129-ctrl-bar .k129-ctrl-row:first-child > .k129-ctrl-lbl:first-child,',
      '#k129GroupSel {',
      '  display: none !important;',
      '}',
      '#k168FifthGraphCard{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;box-shadow:0 4px 14px rgba(15,23,42,0.05);}',
      '.k168-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}',
      '.k168-title-wrap{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
      '.k168-title{font-size:13px;font-weight:900;color:#1e293b;}',
      '.k168-sub-pill{font-size:10.5px;font-weight:800;color:#0f766e;background:#f0fdfa;border:1px solid #99f6e4;padding:2px 8px;border-radius:99px;white-space:nowrap;}',
      '.k168-ctrl-wrap{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '.k168-pill-grp{display:inline-flex;align-items:center;background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:8px;padding:2px;gap:2px;flex-wrap:wrap;}',
      '.k168-pill{border:none;background:transparent;color:#475569;padding:4px 9px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
      '.k168-pill:hover{background:#e2e8f0;color:#0f172a;}',
      '.k168-pill.is-on{background:linear-gradient(135deg,#4f46e5,#6366f1);color:#ffffff;box-shadow:0 2px 6px rgba(79,70,229,0.32);}',
      '.k168-pill.is-metric-on{background:linear-gradient(135deg,#059669,#10b981);color:#ffffff;box-shadow:0 2px 6px rgba(16,185,129,0.3);}',
      '.k168-date-sel{padding:4px 8px;border-radius:7px;border:1.5px solid #6366f1;background:#eef2ff;color:#312e81;font-size:11px;font-weight:800;cursor:pointer;}',
      '.k168-canvas-wrap{position:relative;width:100%;height:265px;}',
      '.k168-empty{height:100%;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:12px;font-weight:700;text-align:center;padding:12px;}',
      '#k168ExpModalRoot{position:fixed;inset:0;z-index:100120;background:rgba(15,23,42,0.82);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:14px;}',
      '#k168ExpModalRoot.is-open{display:flex;}',
      '.k168-exp-card{width:96vw;height:90vh;background:#ffffff;border-radius:14px;border:2px solid #4f46e5;box-shadow:0 24px 60px rgba(0,0,0,0.45);display:flex;flex-direction:column;overflow:hidden;}',
      '.k168-exp-head{background:linear-gradient(135deg,#0f172a,#1e1b4b);color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}',
      '.k168-exp-body{flex:1;padding:16px;min-height:0;display:flex;flex-direction:column;}',
      '.k168-exp-canvas-wrap{position:relative;flex:1;width:100%;min-height:0;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  // =========================================================================
  // 2. SAFE GLOBAL CHART ENGINE STABILIZER (Fixes Blank, Shrunk & ₹0 Collapse)
  // =========================================================================
  function getNativeDpr168() {
    return window.devicePixelRatio || 1;
  }

  function applySafeRawOptions168(ch) {
    if (!ch) return;
    var dpr = getNativeDpr168();
    try {
      // Mutate raw config.options (plain object) — NEVER Chart.js v4 Proxy traps!
      if (ch.config && ch.config.options) {
        ch.config.options.animation = false;
        ch.config.options.devicePixelRatio = dpr;
        if (ch.config.options.animations === false) delete ch.config.options.animations;
      }
      ch._k100LastSig = '';
      ch._k100LastUpdMs = 0;
      ch._k100LastW = 0;
      ch._k100LastH = 0;
    } catch (e) {}
  }

  function installSafeChartHooks168() {
    if (typeof window.Chart === 'undefined') return false;
    var dpr = getNativeDpr168();

    try {
      if (window.Chart.defaults) {
        window.Chart.defaults.animation = false;
        window.Chart.defaults.devicePixelRatio = dpr;
        if (window.Chart.defaults.animations === false) {
          window.Chart.defaults.animations = {};
        }
        if (window.Chart.defaults.transitions) {
          window.Chart.defaults.transitions.resize = { animation: { duration: 0 } };
          window.Chart.defaults.transitions.active = { animation: { duration: 0 } };
        }
      }
      // Disarm older v16.166 plugin if still present in file
      var oldP = window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoGlobalChartLockV16166');
      if (oldP) {
        oldP.beforeUpdate = function() {};
        oldP.beforeLayout = function() {};
      }
    } catch (e) {}

    try {
      var exists = window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoSafeChartLockV16168');
      if (!exists && typeof window.Chart.register === 'function') {
        window.Chart.register({
          id: 'kritoSafeChartLockV16168',
          beforeUpdate: function(chart) { applySafeRawOptions168(chart); },
          beforeLayout: function(chart) {
            try {
              if (chart && chart.config && chart.config.options) {
                chart.config.options.devicePixelRatio = getNativeDpr168();
              }
            } catch (e) {}
          }
        });
      }
    } catch (e) {}

    var proto = window.Chart.prototype;
    if (!proto) return true;

    // Install outermost wrapper AFTER v16.100 (so v16.100 can never drop redraws!)
    if (typeof proto.update === 'function' && !proto.update._v16168Outer) {
      var prevUpd = proto.update;
      var wrappedUpd = function() {
        applySafeRawOptions168(this);
        return prevUpd.apply(this, arguments);
      };
      wrappedUpd._v16168Outer = true;
      proto.update = wrappedUpd;
    }

    if (typeof proto.resize === 'function' && !proto.resize._v16168Outer) {
      var prevRes = proto.resize;
      var wrappedRes = function() {
        applySafeRawOptions168(this);
        return prevRes.apply(this, arguments);
      };
      wrappedRes._v16168Outer = true;
      proto.resize = wrappedRes;
    }
    return true;
  }

  function isCollapsedToZero168(ch) {
    try {
      if (!ch || !ch.data || !Array.isArray(ch.data.datasets)) return false;
      var cType = (ch.config && ch.config.type) || '';
      if (cType === 'doughnut' || cType === 'pie') return false;
      var isHoriz = !!(ch.options && ch.options.indexAxis === 'y');
      var area = ch.chartArea;
      if (!area || (area.bottom - area.top) < 20 || (area.right - area.left) < 20) return false;

      var checked = 0, stuck = 0;
      for (var d = 0; d < ch.data.datasets.length; d++) {
        var meta = ch.getDatasetMeta(d);
        if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
        var vals = ch.data.datasets[d].data || [];
        for (var i = 0; i < meta.data.length && i < vals.length; i++) {
          var v = Number(vals[i]);
          if (!isFinite(v) || Math.abs(v) <= 0.01) continue;
          var el = meta.data[i];
          if (!el) continue;
          checked++;
          if (isHoriz) {
            var baseX = (el.base !== undefined && isFinite(el.base)) ? el.base : area.left;
            if (!isFinite(el.x) || Math.abs(el.x - baseX) <= 1.5) stuck++;
          } else {
            var baseY = (el.base !== undefined && isFinite(el.base)) ? el.base : area.bottom;
            if (!isFinite(el.y) || Math.abs(el.y - baseY) <= 1.5) stuck++;
          }
        }
      }
      return checked > 0 && stuck >= Math.max(1, Math.floor(checked * 0.6));
    } catch (e) { return false; }
  }

  function healVisibleChartsSafely168() {
    if (!installSafeChartHooks168()) return;
    if (typeof window.Chart.getChart !== 'function') return;

    var dpr = getNativeDpr168();
    var canvases = document.querySelectorAll('canvas');
    for (var i = 0; i < canvases.length; i++) {
      var cv = canvases[i];
      if (!cv || !cv.parentElement) continue;
      var wrap = cv.parentElement;
      var wr = wrap.getBoundingClientRect();
      if (wr.width < 40 || wr.height < 40) continue;

      var ch = window.Chart.getChart(cv);
      if (!ch || ch._k168Healing) continue;

      var badDpr = (ch.currentDevicePixelRatio && Math.abs(ch.currentDevicePixelRatio - dpr) > 0.05);
      var badDim = (cv.width < 20 || cv.height < 20 || Math.abs(cv.getBoundingClientRect().width - wr.width) > 25);
      var collapsed = !badDim && isCollapsedToZero168(ch);

      if (badDpr || badDim || collapsed) {
        ch._k168Healing = true;
        try {
          applySafeRawOptions168(ch);
          ch.resize();
          ch.update('none');
        } catch (e) {
        } finally {
          ch._k168Healing = false;
        }
      }
    }
  }

  // Re-ensure outer wrapper AFTER v16.100's 350ms & window.load timers finish
  installSafeChartHooks168();
  window.addEventListener('load', function() {
    setTimeout(function() {
      installSafeChartHooks168();
      healVisibleChartsSafely168();
    }, 550);
  });
  setInterval(function() {
    if (!document.hidden) healVisibleChartsSafely168();
  }, 1800);

  // =========================================================================
  // 3. CATEGORY SALE ANALYTICS 5TH GRAPH (FY / HALF / QTR / MONTH / DATE WISE)
  // =========================================================================
  var MON_NUM_168 = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON_168 = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MON_UP_168 = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  var FIN_HALVES_168 = [
    { id: 'H1', label: 'H1 (Apr–Sep)', months: ['APR','MAY','JUN','JUL','AUG','SEP'] },
    { id: 'H2', label: 'H2 (Oct–Mar)', months: ['OCT','NOV','DEC','JAN','FEB','MAR'] }
  ];
  var FIN_QTRS_168 = [
    { id: 'Q1', label: 'Q1 (Apr–Jun)', months: ['APR','MAY','JUN'] },
    { id: 'Q2', label: 'Q2 (Jul–Sep)', months: ['JUL','AUG','SEP'] },
    { id: 'Q3', label: 'Q3 (Oct–Dec)', months: ['OCT','NOV','DEC'] },
    { id: 'Q4', label: 'Q4 (Jan–Mar)', months: ['JAN','FEB','MAR'] }
  ];
  var SEA_HALVES_168 = [
    { id: 'H1', label: 'H1 (Mar–Aug)', months: ['MAR','APR','MAY','JUN','JUL','AUG'] },
    { id: 'H2', label: 'H2 (Sep–Feb)', months: ['SEP','OCT','NOV','DEC','JAN','FEB'] }
  ];
  var SEA_QTRS_168 = [
    { id: 'Q1', label: 'Q1 (Feb–Apr)', months: ['FEB','MAR','APR'] },
    { id: 'Q2', label: 'Q2 (May–Jul)', months: ['MAY','JUN','JUL'] },
    { id: 'Q3', label: 'Q3 (Aug–Oct)', months: ['AUG','SEP','OCT'] },
    { id: 'Q4', label: 'Q4 (Nov–Jan)', months: ['NOV','DEC','JAN'] }
  ];

  var expRoot = document.getElementById('k168ExpModalRoot');
  if (!expRoot) {
    expRoot = document.createElement('div');
    expRoot.id = 'k168ExpModalRoot';
    document.body.appendChild(expRoot);
  }

  var S168 = {
    party: '',
    brand: 'ARROW',
    dataType: 'TERTIARY',
    groupHeader: '',
    selectedItems: [],
    selectedUnits: [],
    reportMode: 'FINANCIAL',
    selectedFys: [],
    selectedHalves: [],
    selectedQuarters: [],
    selectedMonths: [],
    tillDate: true,
    chartMode: 'MONTH',     // Default = Month Wise
    metric: 'VAL',          // 'VAL' | 'QTY'
    dateMonthOverride: ''
  };

  var CHART_168 = null;
  var EXP_CHART_168 = null;
  var LAST_SPEC_168 = null;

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
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(2) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + 'k';
    return sg + '₹' + Math.round(a);
  }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM_168[m[1]]) ? { mon3: m[1], monNum: MON_NUM_168[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function daysInMon(y, m1) { return new Date(y, m1, 0).getDate(); }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftMon(pk, dy) { var p = parseMon(pk); return p ? (p.mon3 + '-' + (p.year + dy)) : ''; }
  function fyStart(fy) { var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); return m ? parseInt(m[1], 10) : 0; }

  function getTillDateSpec168() {
    var now = new Date();
    var ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    var totalD = daysInMon(ny, nm);
    var cutDay = Math.max(1, Math.min(nd - 1, totalD));
    return {
      year: ny,
      monNum: nm,
      cutDay: cutDay,
      curMonKey: (MON_UP_168[nm] || 'DEC') + '-' + ny,
      shortTag: cutDay + ' ' + (SHORT_MON_168[nm] || 'Dec')
    };
  }

  function getBrandDs168(typeKey, brandName) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[brandName]) return ds[brandName];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brandName]) return LIVE_PAYLOAD.brands[brandName];
    } catch (e) {}
    return {};
  }

  function getAvailableFysForDs168(ds) {
    var fySet = new Set();
    Object.keys(ds || {}).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) {
        var f = pk.slice(9);
        if (fyStart(f)) fySet.add(f);
      } else if (parseMon(pk)) {
        fySet.add(monToFy(pk));
      }
    });
    return Array.from(fySet).sort(function(a, b) { return fyStart(b) - fyStart(a); });
  }

  function sortMonthsChronoAsc168(arr) {
    return arr.slice().sort(function(a, b) {
      var pa = parseMon(a), pb = parseMon(b);
      if (pa && pb) return (pa.year * 100 + pa.monNum) - (pb.year * 100 + pb.monNum);
      return a.localeCompare(b);
    });
  }

  function getMonthsForFyHalfQtr168(fy, reportMode, selHalves, selQtrs) {
    var sy = fyStart(fy);
    if (!sy) return [];
    if (reportMode === 'SEASON') {
      var fullS = [
        'FEB-' + sy, 'MAR-' + sy, 'APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy,
        'AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1)
      ];
      var hList = [];
      if (selHalves.indexOf('H1') !== -1) hList = hList.concat(['MAR-' + sy, 'APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy]);
      if (selHalves.indexOf('H2') !== -1) hList = hList.concat(['SEP-' + sy, 'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1), 'FEB-' + (sy + 1)]);
      var qList = [];
      if (selQtrs.indexOf('Q1') !== -1) qList = qList.concat(['FEB-' + sy, 'MAR-' + sy, 'APR-' + sy]);
      if (selQtrs.indexOf('Q2') !== -1) qList = qList.concat(['MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy]);
      if (selQtrs.indexOf('Q3') !== -1) qList = qList.concat(['AUG-' + sy, 'SEP-' + sy, 'OCT-' + sy]);
      if (selQtrs.indexOf('Q4') !== -1) qList = qList.concat(['NOV-' + sy, 'DEC-' + sy, 'JAN-' + (sy + 1)]);
      if (selHalves.length > 0 && selQtrs.length > 0) {
        var hs = new Set(hList);
        var inter = qList.filter(function(m) { return hs.has(m); });
        return inter.length > 0 ? inter : qList;
      }
      if (selQtrs.length > 0) return qList;
      if (selHalves.length > 0) return hList;
      return fullS.slice(0, 12);
    }
    var fMap = {
      APR: 'APR-' + sy, MAY: 'MAY-' + sy, JUN: 'JUN-' + sy,
      JUL: 'JUL-' + sy, AUG: 'AUG-' + sy, SEP: 'SEP-' + sy,
      OCT: 'OCT-' + sy, NOV: 'NOV-' + sy, DEC: 'DEC-' + sy,
      JAN: 'JAN-' + (sy + 1), FEB: 'FEB-' + (sy + 1), MAR: 'MAR-' + (sy + 1)
    };
    var fAll = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];
    var allowH = null, allowQ = null;
    if (selHalves.length > 0) {
      allowH = new Set();
      FIN_HALVES_168.forEach(function(h) { if (selHalves.indexOf(h.id) !== -1) h.months.forEach(function(m) { allowH.add(m); }); });
    }
    if (selQtrs.length > 0) {
      allowQ = new Set();
      FIN_QTRS_168.forEach(function(q) { if (selQtrs.indexOf(q.id) !== -1) q.months.forEach(function(m) { allowQ.add(m); }); });
    }
    var picked = fAll.filter(function(m) {
      if (allowH && allowQ) return allowH.has(m) && allowQ.has(m);
      if (allowQ) return allowQ.has(m);
      if (allowH) return allowH.has(m);
      return true;
    });
    if (picked.length === 0 && allowQ) picked = fAll.filter(function(m) { return allowQ.has(m); });
    return picked.map(function(m) { return fMap[m]; });
  }

  function isFutureMonth168(pk, tdSpec) {
    var pm = parseMon(pk);
    if (!pm) return false;
    return (pm.year > tdSpec.year) || (pm.year === tdSpec.year && pm.monNum > tdSpec.monNum);
  }

  function monthPosInCycle168(mon3, reportMode) {
    var ord = (reportMode === 'SEASON')
      ? ['FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN']
      : ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];
    return ord.indexOf(mon3);
  }

  function getCutDayForMonth168(pk, tillOn, dataType, tdSpec) {
    if (!tillOn || dataType === 'STOCK') return 0;
    var pm = parseMon(pk);
    if (!pm) return 0;
    if (pm.year === tdSpec.year && pm.monNum === tdSpec.monNum) return tdSpec.cutDay;
    return 0;
  }

  function getExactActuals168(pObj, partyName, unitSet) {
    var o = { qty: 0, net: 0 };
    if (!pObj || !Array.isArray(pObj.stores)) return o;
    var pUp = normUp(partyName), pCp = comp(partyName);
    var hasUnits = !!(unitSet && unitSet.size > 0);
    for (var s = 0; s < pObj.stores.length; s++) {
      var st = pObj.stores[s];
      if (!st || !st.party) continue;
      if (normUp(st.party) !== pUp && comp(st.party) !== pCp) continue;
      if (hasUnits) {
        var subs = (Array.isArray(st.subStores) && st.subStores.length > 0)
          ? st.subStores
          : [{ store: st.party, qty: st.qty, net: st.net }];
        for (var j = 0; j < subs.length; j++) {
          var su = subs[j];
          if (su && (unitSet.has(normUp(su.store)) || unitSet.has(comp(su.store)))) {
            o.qty += Number(su.qty) || 0;
            o.net += Number(su.net) || 0;
          }
        }
      } else {
        o.qty += Number(st.qty) || 0;
        o.net += Number(st.net) || 0;
      }
    }
    return o;
  }

  function getItemFilterScale168(pObj, grpHdr, itemSet, partyName, unitSet) {
    if (!itemSet || itemSet.size === 0 || !grpHdr || !pObj) return null;
    var pUp = normUp(partyName), pCp = comp(partyName);
    var hasUnits = !!(unitSet && unitSet.size > 0);
    var fullAct = getExactActuals168(pObj, partyName, unitSet);
    var selQ = 0, selN = 0, rawTotQ = 0, rawTotN = 0;

    if (hasUnits && Array.isArray(pObj.stores)) {
      var foundU = false;
      for (var s = 0; s < pObj.stores.length; s++) {
        var st = pObj.stores[s];
        if (!st || (normUp(st.party) !== pUp && comp(st.party) !== pCp)) continue;
        var subs = Array.isArray(st.subStores) ? st.subStores : [];
        for (var u = 0; u < subs.length; u++) {
          var su = subs[u];
          if (!su || (!unitSet.has(normUp(su.store)) && !unitSet.has(comp(su.store)))) continue;
          if (su.attrs) {
            var aKey = Object.keys(su.attrs).find(function(k) { return normUp(k) === normUp(grpHdr); });
            if (aKey && su.attrs[aKey]) {
              foundU = true;
              var mp = su.attrs[aKey];
              var uSumQ = 0, uSelQ = 0;
              Object.keys(mp).forEach(function(vn) {
                var q = Number(mp[vn]) || 0;
                if (q <= 0) return;
                uSumQ += q;
                if (itemSet.has(normUp(vn))) uSelQ += q;
              });
              selQ += uSelQ;
              if (uSumQ > 0) selN += (Number(su.net) || 0) * (uSelQ / uSumQ);
            }
          }
        }
      }
      if (foundU) return { qty: selQ, net: selN, usedExact: true };
    }

    if (!hasUnits && pObj.cube && Array.isArray(pObj.cube.h) && Array.isArray(pObj.cube.r)) {
      var ci = -1;
      for (var h = 0; h < pObj.cube.h.length; h++) {
        if (normUp(pObj.cube.h[h]) === normUp(grpHdr)) { ci = h; break; }
      }
      if (ci !== -1) {
        var vDict = pObj.cube.v[ci] || [];
        var pDict = pObj.cube.p || [];
        var off = 1 + pObj.cube.h.length;
        for (var r = 0; r < pObj.cube.r.length; r++) {
          var tup = pObj.cube.r[r];
          var pn = pDict[tup[0]] || '';
          if (normUp(pn) !== pUp && comp(pn) !== pCp) continue;
          var vn = vDict[tup[1 + ci]];
          var q = Number(tup[off]) || 0;
          var n = Number(tup[off + 1]) || 0;
          rawTotQ += q; rawTotN += n;
          if (vn !== undefined && itemSet.has(normUp(vn))) {
            selQ += q; selN += n;
          }
        }
        if (rawTotQ > 0 || rawTotN > 0) {
          var netVal = (fullAct.net > 0 && rawTotN > 0) ? (selN * (fullAct.net / rawTotN)) : selN;
          return { qty: selQ, net: netVal, usedExact: true };
        }
      }
    }

    if (!hasUnits && pObj.attributes) {
      var ak2 = Object.keys(pObj.attributes).find(function(k) { return normUp(k) === normUp(grpHdr); });
      var aObj = ak2 ? pObj.attributes[ak2] : null;
      if (aObj && aObj.byStore) {
        var sk = Object.keys(aObj.byStore).find(function(k) { return normUp(k) === pUp || comp(k) === pCp; });
        if (sk && aObj.byStore[sk]) {
          var bm = aObj.byStore[sk];
          Object.keys(bm).forEach(function(vn) {
            var q = Number(bm[vn]) || 0;
            if (q <= 0) return;
            rawTotQ += q;
            if (itemSet.has(normUp(vn))) selQ += q;
          });
          if (rawTotQ > 0) {
            return { qty: selQ, net: fullAct.net * (selQ / rawTotQ), usedExact: true };
          }
        }
      }
    }
    return { qty: 0, net: 0, usedExact: true };
  }

  function getDailyMapForMonth168(pk, pObj, partyName, unitSet) {
    var out = { byDay: {}, hasDaily: false };
    if (!pObj) return out;
    var p = parseMon(pk);
    if (!p) return out;
    var ym = p.year + '-' + pad2(p.monNum) + '-';
    var pUp = normUp(partyName), pCp = comp(partyName);
    var hasUnits = !!(unitSet && unitSet.size > 0);

    if (hasUnits && pObj.unitDaily && Array.isArray(pObj.unitDaily.u) && Array.isArray(pObj.unitDaily.r)) {
      var uList = pObj.unitDaily.u, uRows = pObj.unitDaily.r;
      var matchedU = new Set();
      for (var ui = 0; ui < uList.length; ui++) {
        var pts = String(uList[ui] || '').split('||');
        var uP = pts[0] || '', uN = pts[1] || pts[0] || '';
        if (normUp(uP) !== pUp && comp(uP) !== pCp) continue;
        if (unitSet.has(normUp(uN)) || unitSet.has(comp(uN))) matchedU.add(ui);
      }
      for (var ri = 0; ri < uRows.length; ri++) {
        var dr = uRows[ri], iso = String(dr[0] || '');
        if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
        var dd = parseInt(iso.slice(8, 10), 10);
        if (dd < 1 || dd > 31) continue;
        out.hasDaily = true;
        var ents = Array.isArray(dr[2]) ? dr[2] : [];
        for (var j = 0; j < ents.length; j++) {
          var t = ents[j];
          if (!matchedU.has(t[0])) continue;
          if (!out.byDay[dd]) out.byDay[dd] = { qty: 0, net: 0 };
          out.byDay[dd].qty += Number(t[1]) || 0;
          out.byDay[dd].net += Number(t[2]) || 0;
        }
      }
      if (out.hasDaily) return out;
    }

    if (!hasUnits && pObj.daily && Array.isArray(pObj.daily.r)) {
      var pDict = pObj.daily.p || [], dRows = pObj.daily.r;
      var matchedP = new Set();
      for (var pi = 0; pi < pDict.length; pi++) {
        if (normUp(pDict[pi]) === pUp || comp(pDict[pi]) === pCp) matchedP.add(pi);
      }
      for (var di = 0; di < dRows.length; di++) {
        var r = dRows[di], dIso = String(r[0] || '');
        if (dIso.indexOf(ym) !== 0 || dIso.length < 10) continue;
        var dayN = parseInt(dIso.slice(8, 10), 10);
        if (dayN < 1 || dayN > 31) continue;
        out.hasDaily = true;
        var pEnts = Array.isArray(r[6]) ? r[6] : [];
        for (var e = 0; e < pEnts.length; e++) {
          var pe = pEnts[e];
          if (!matchedP.has(pe[0])) continue;
          if (!out.byDay[dayN]) out.byDay[dayN] = { qty: 0, net: 0 };
          out.byDay[dayN].qty += Number(pe[2]) || 0;
          out.byDay[dayN].net += Number(pe[3]) || 0;
        }
      }
    }
    return out;
  }

  function getMonthTotalForFilter168(pk, pObj, maxDay, partyName, unitSet, grpHdr, itemSet, dataType) {
    if (!pObj) return { qty: 0, net: 0 };
    var full = getExactActuals168(pObj, partyName, unitSet);
    var baseQ = full.qty, baseN = full.net;

    if (itemSet && itemSet.size > 0 && grpHdr) {
      var itm = getItemFilterScale168(pObj, grpHdr, itemSet, partyName, unitSet);
      if (itm && itm.usedExact) {
        baseQ = itm.qty;
        baseN = itm.net;
      }
    }

    if (maxDay > 0 && maxDay < 31 && dataType !== 'STOCK') {
      var dInfo = getDailyMapForMonth168(pk, pObj, partyName, unitSet);
      if (dInfo.hasDaily) {
        var tillQ = 0, tillN = 0;
        for (var d = 1; d <= maxDay; d++) {
          if (dInfo.byDay[d]) {
            tillQ += dInfo.byDay[d].qty;
            tillN += dInfo.byDay[d].net;
          }
        }
        if (itemSet && itemSet.size > 0 && grpHdr) {
          var qRatio = full.qty > 0 ? (tillQ / full.qty) : 0;
          var nRatio = full.net > 0 ? (tillN / full.net) : 0;
          return { qty: baseQ * qRatio, net: baseN * nRatio };
        }
        return { qty: tillQ, net: tillN };
      }
    }
    return { qty: baseQ, net: baseN };
  }

  function syncStateFromModalDom168(root) {
    if (!root) return;
    var bBtn = root.querySelector('[data-k129-brand].is-brand-on');
    if (bBtn) S168.brand = bBtn.getAttribute('data-k129-brand') || S168.brand;

    var tBtn = root.querySelector('[data-k129-dtype].is-type-on');
    if (tBtn) S168.dataType = tBtn.getAttribute('data-k129-dtype') || S168.dataType;

    var gSel = document.getElementById('k129GroupSel');
    if (gSel && gSel.value) S168.groupHeader = gSel.value;

    var rmSel = document.getElementById('k129ReportModeSel');
    if (rmSel && rmSel.value) S168.reportMode = rmSel.value;

    var tdChk = document.getElementById('k129TillDateChk');
    if (tdChk) S168.tillDate = !!tdChk.checked;

    var hDiv = root.querySelector('.k129-head-left > div');
    if (hDiv) {
      var rawH = String(hDiv.textContent || '');
      var mBr = rawH.match(/\[([^\]]+)\]\s*$/);
      if (mBr && mBr[1]) {
        var pFromBr = stripBrand(mBr[1]);
        if (pFromBr && comp(pFromBr) !== comp(S168.party)) S168.party = pFromBr;
      } else {
        var mDash = rawH.match(/—\s*(?:🏢|🏪)?\s*(.+)$/);
        if (mDash && mDash[1]) {
          var pFromDash = stripBrand(mDash[1]);
          if (pFromDash && comp(pFromDash) !== comp(S168.party)) S168.party = pFromDash;
        }
      }
    }

    var ds = getBrandDs168(S168.dataType, S168.brand);
    var availFys = getAvailableFysForDs168(ds);
    S168.selectedFys = S168.selectedFys.filter(function(f) { return availFys.indexOf(f) !== -1; });
    if (S168.selectedFys.length === 0) {
      var fyBtn = root.querySelector('[data-k129-toggle-menu="FY"]');
      var fm = fyBtn ? String(fyBtn.textContent || '').match(/(\d{4}-\d{2})/) : null;
      if (fm && availFys.indexOf(fm[1]) !== -1) S168.selectedFys = [fm[1]];
      else if (availFys[0]) S168.selectedFys = [availFys[0]];
    }
    if (S168.selectedMonths.length === 0) {
      var monBtn = root.querySelector('[data-k129-toggle-menu="MONTH"]');
      var mm = monBtn ? String(monBtn.textContent || '').match(/\b([A-Z]{3}-\d{4})\b/) : null;
      if (mm && mm[1]) {
        S168.selectedMonths = [mm[1]];
        if (!S168.dateMonthOverride) S168.dateMonthOverride = mm[1];
      }
    }
  }

  function buildFifthGraphSpec168() {
    var ds = getBrandDs168(S168.dataType, S168.brand);
    var availFys = getAvailableFysForDs168(ds);
    var fys = S168.selectedFys.length > 0 ? S168.selectedFys.slice() : (availFys[0] ? [availFys[0]] : []);
    var tdSpec = getTillDateSpec168();
    var unitSet = S168.selectedUnits.length > 0 ? new Set(S168.selectedUnits.map(normUp)) : null;
    var itemSet = S168.selectedItems.length > 0 ? new Set(S168.selectedItems.map(normUp)) : null;
    var isVal = (S168.metric === 'VAL');
    var metricKey = isVal ? 'net' : 'qty';
    var mode = S168.chartMode || 'MONTH';
    var isSeason = (S168.reportMode === 'SEASON');

    var candSet = new Set();
    fys.forEach(function(fy) {
      getMonthsForFyHalfQtr168(fy, S168.reportMode, S168.selectedHalves, S168.selectedQuarters).forEach(function(m) {
        if (ds[m] || ds[shiftMon(m, -1)]) candSet.add(m);
      });
    });
    var candAsc = sortMonthsChronoAsc168(Array.from(candSet));
    if (S168.tillDate && S168.dataType !== 'STOCK') {
      var nonFut = candAsc.filter(function(m) { return !isFutureMonth168(m, tdSpec); });
      if (nonFut.length > 0) candAsc = nonFut;
    }

    var datePickerMonths = candAsc.slice().reverse();
    if (S168.selectedMonths.length > 0) {
      var validSelM = S168.selectedMonths.filter(function(m) { return candSet.has(m); });
      if (validSelM.length > 0 && (!S168.dateMonthOverride || candAsc.indexOf(S168.dateMonthOverride) === -1)) {
        S168.dateMonthOverride = validSelM[0];
      }
    }
    if (!S168.dateMonthOverride || candAsc.indexOf(S168.dateMonthOverride) === -1) {
      S168.dateMonthOverride = datePickerMonths[0] || (S168.selectedMonths[0] || '');
    }

    var labels = [], cyData = [], lyData = [], title = '', subtitle = '', singleSeries = false;

    if (mode === 'FY') {
      var allFysAsc = availFys.slice().sort(function(a, b) { return fyStart(a) - fyStart(b); });
      if (S168.selectedFys.length > 1) {
        allFysAsc = S168.selectedFys.slice().sort(function(a, b) { return fyStart(a) - fyStart(b); });
      }
      var curPosInCycle = monthPosInCycle168(MON_UP_168[tdSpec.monNum] || 'DEC', S168.reportMode);
      var selMon3Set = null;
      if (S168.selectedMonths.length > 1 && S168.selectedHalves.length === 0 && S168.selectedQuarters.length === 0) {
        selMon3Set = new Set(S168.selectedMonths.map(function(m) { var p = parseMon(m); return p ? p.mon3 : ''; }).filter(Boolean));
      }

      allFysAsc.forEach(function(fy) {
        var fyMs = getMonthsForFyHalfQtr168(fy, S168.reportMode, S168.selectedHalves, S168.selectedQuarters);
        if (selMon3Set && selMon3Set.size > 0) {
          fyMs = fyMs.filter(function(m) { var p = parseMon(m); return p && selMon3Set.has(p.mon3); });
        }
        var sumV = 0;
        fyMs.forEach(function(m) {
          var pm = parseMon(m);
          if (!pm) return;
          var cutD = 0;
          if (S168.tillDate && S168.dataType !== 'STOCK') {
            var mPos = monthPosInCycle168(pm.mon3, S168.reportMode);
            if (curPosInCycle >= 0 && mPos > curPosInCycle) return;
            if (pm.monNum === tdSpec.monNum) cutD = tdSpec.cutDay;
          }
          sumV += getMonthTotalForFilter168(m, ds[m], cutD, S168.party, unitSet, S168.groupHeader, itemSet, S168.dataType)[metricKey];
        });
        if (sumV > 0 || S168.selectedFys.indexOf(fy) !== -1) {
          labels.push((isSeason ? 'Season ' : 'FY ') + fy);
          cyData.push(Math.round(sumV));
        }
      });
      singleSeries = true;
      title = '📅 5. ' + (isSeason ? 'Season' : 'FY') + ' Wise Comparison — ' + (isVal ? 'Value (₹)' : 'Quantity (Pcs)');
      subtitle = (S168.selectedHalves.length ? S168.selectedHalves.join('+') + ' · ' : '') +
                 (S168.selectedQuarters.length ? S168.selectedQuarters.join('+') + ' · ' : '') +
                 (S168.tillDate ? ('Till ' + tdSpec.shortTag + ' (Same Period)') : 'Full FY');
    } else if (mode === 'HALF') {
      var hDefs = isSeason ? SEA_HALVES_168 : FIN_HALVES_168;
      var activeHDefs = S168.selectedHalves.length > 0
        ? hDefs.filter(function(h) { return S168.selectedHalves.indexOf(h.id) !== -1; })
        : hDefs;
      var fysAscH = fys.slice().sort(function(a, b) { return fyStart(a) - fyStart(b); });

      fysAscH.forEach(function(fy) {
        activeHDefs.forEach(function(hd) {
          var hMs = getMonthsForFyHalfQtr168(fy, S168.reportMode, [hd.id], S168.selectedQuarters);
          var cSum = 0, lSum = 0;
          hMs.forEach(function(m) {
            if (S168.tillDate && S168.dataType !== 'STOCK' && isFutureMonth168(m, tdSpec)) return;
            var cutD = getCutDayForMonth168(m, S168.tillDate, S168.dataType, tdSpec);
            var lm = shiftMon(m, -1);
            cSum += getMonthTotalForFilter168(m, ds[m], cutD, S168.party, unitSet, S168.groupHeader, itemSet, S168.dataType)[metricKey];
            if (lm) lSum += getMonthTotalForFilter168(lm, ds[lm], cutD, S168.party, unitSet, S168.groupHeader, itemSet, S168.dataType)[metricKey];
          });
          labels.push((fysAscH.length > 1 ? (fy + ' · ') : '') + hd.label);
          cyData.push(Math.round(cSum));
          lyData.push(Math.round(lSum));
        });
      });
      title = '🌗 5. Half Yearly Comparison — CY vs LY ' + (isVal ? 'Value (₹)' : 'Quantity (Pcs)');
      subtitle = (isSeason ? 'Season ' : 'FY ') + fysAscH.join(', ') + (S168.tillDate ? (' · Till ' + tdSpec.shortTag) : ' · Full Period');
    } else if (mode === 'QTR') {
      var qDefs = isSeason ? SEA_QTRS_168 : FIN_QTRS_168;
      var activeQDefs = qDefs.filter(function(qd) {
        if (S168.selectedQuarters.length > 0 && S168.selectedQuarters.indexOf(qd.id) === -1) return false;
        if (S168.selectedHalves.length > 0) {
          var hMsAllowed = new Set();
          (isSeason ? SEA_HALVES_168 : FIN_HALVES_168).forEach(function(h) {
            if (S168.selectedHalves.indexOf(h.id) !== -1) h.months.forEach(function(m) { hMsAllowed.add(m); });
          });
          if (!qd.months.some(function(m) { return hMsAllowed.has(m); })) return false;
        }
        return true;
      });
      var fysAscQ = fys.slice().sort(function(a, b) { return fyStart(a) - fyStart(b); });

      fysAscQ.forEach(function(fy) {
        activeQDefs.forEach(function(qd) {
          var qMs = getMonthsForFyHalfQtr168(fy, S168.reportMode, S168.selectedHalves, [qd.id]);
          var cSum = 0, lSum = 0;
          qMs.forEach(function(m) {
            if (S168.tillDate && S168.dataType !== 'STOCK' && isFutureMonth168(m, tdSpec)) return;
            var cutD = getCutDayForMonth168(m, S168.tillDate, S168.dataType, tdSpec);
            var lm = shiftMon(m, -1);
            cSum += getMonthTotalForFilter168(m, ds[m], cutD, S168.party, unitSet, S168.groupHeader, itemSet, S168.dataType)[metricKey];
            if (lm) lSum += getMonthTotalForFilter168(lm, ds[lm], cutD, S168.party, unitSet, S168.groupHeader, itemSet, S168.dataType)[metricKey];
          });
          labels.push((fysAscQ.length > 1 ? (fy + ' · ') : '') + qd.label);
          cyData.push(Math.round(cSum));
          lyData.push(Math.round(lSum));
        });
      });
      title = '📊 5. Quarter Wise Comparison — CY vs LY ' + (isVal ? 'Value (₹)' : 'Quantity (Pcs)');
      subtitle = (isSeason ? 'Season ' : 'FY ') + fysAscQ.join(', ') + (S168.tillDate ? (' · Till ' + tdSpec.shortTag) : ' · Full Period');
    } else if (mode === 'DATE') {
      var targetMon = S168.dateMonthOverride || datePickerMonths[0] || '';
      var pmD = parseMon(targetMon);
      var lyMon = shiftMon(targetMon, -1);
      if (pmD) {
        var totalDays = daysInMon(pmD.year, pmD.monNum);
        var cutD = getCutDayForMonth168(targetMon, S168.tillDate, S168.dataType, tdSpec);
        var maxDayShow = (cutD > 0 && cutD < totalDays) ? cutD : totalDays;

        var cyDaily = getDailyMapForMonth168(targetMon, ds[targetMon], S168.party, unitSet);
        var lyDaily = lyMon ? getDailyMapForMonth168(lyMon, ds[lyMon], S168.party, unitSet) : { byDay: {}, hasDaily: false };

        var cyItemScale = 1, lyItemScale = 1;
        if (itemSet && itemSet.size > 0 && S168.groupHeader) {
          var cyFull = getExactActuals168(ds[targetMon], S168.party, unitSet);
          var cyItm  = getItemFilterScale168(ds[targetMon], S168.groupHeader, itemSet, S168.party, unitSet);
          if (cyItm && cyItm.usedExact) cyItemScale = cyFull[metricKey] > 0 ? (cyItm[metricKey] / cyFull[metricKey]) : 0;
          if (lyMon && ds[lyMon]) {
            var lyFull = getExactActuals168(ds[lyMon], S168.party, unitSet);
            var lyItm  = getItemFilterScale168(ds[lyMon], S168.groupHeader, itemSet, S168.party, unitSet);
            if (lyItm && lyItm.usedExact) lyItemScale = lyFull[metricKey] > 0 ? (lyItm[metricKey] / lyFull[metricKey]) : 0;
          }
        }

        if (cyDaily.hasDaily || lyDaily.hasDaily) {
          var mShort = SHORT_MON_168[pmD.monNum] || pmD.mon3;
          for (var day = 1; day <= maxDayShow; day++) {
            var cv = cyDaily.byDay[day] ? (cyDaily.byDay[day][metricKey] * cyItemScale) : 0;
            var lv = lyDaily.byDay[day] ? (lyDaily.byDay[day][metricKey] * lyItemScale) : 0;
            labels.push(day + ' ' + mShort);
            cyData.push(Math.round(cv));
            lyData.push(Math.round(lv));
          }
        }
      }
      title = '📆 5. Date Wise Trend (' + (targetMon || 'Month') + ') — CY vs LY ' + (isVal ? 'Value (₹)' : 'Quantity (Pcs)');
      subtitle = (targetMon ? (targetMon + ' vs ' + (lyMon || 'LY')) : 'No Date Data') +
                 (S168.tillDate && getCutDayForMonth168(targetMon, S168.tillDate, S168.dataType, tdSpec) > 0 ? (' · Till ' + tdSpec.shortTag) : '');
    } else {
      var monthsToPlot = candAsc.slice();
      var validTickedMons = S168.selectedMonths.filter(function(m) { return candAsc.indexOf(m) !== -1; });
      if (validTickedMons.length > 1) {
        monthsToPlot = sortMonthsChronoAsc168(validTickedMons);
      }
      var highlightMon = (validTickedMons.length === 1) ? validTickedMons[0] : '';

      monthsToPlot.forEach(function(m) {
        var cutD = getCutDayForMonth168(m, S168.tillDate, S168.dataType, tdSpec);
        var lm = shiftMon(m, -1);
        var cTot = getMonthTotalForFilter168(m, ds[m], cutD, S168.party, unitSet, S168.groupHeader, itemSet, S168.dataType);
        var lTot = lm ? getMonthTotalForFilter168(lm, ds[lm], cutD, S168.party, unitSet, S168.groupHeader, itemSet, S168.dataType) : { qty: 0, net: 0 };
        if (cTot[metricKey] > 0 || lTot[metricKey] > 0 || m === highlightMon) {
          labels.push((m === highlightMon ? '★ ' : '') + m);
          cyData.push(Math.round(cTot[metricKey]));
          lyData.push(Math.round(lTot[metricKey]));
        }
      });
      title = '🗓️ 5. Month Wise Trend — CY vs LY ' + (isVal ? 'Value (₹)' : 'Quantity (Pcs)');
      subtitle = (isSeason ? 'Season ' : 'FY ') + fys.join(', ') +
                 (S168.selectedHalves.length ? (' · ' + S168.selectedHalves.join('+')) : '') +
                 (S168.selectedQuarters.length ? (' · ' + S168.selectedQuarters.join('+')) : '') +
                 (S168.tillDate ? (' · Till ' + tdSpec.shortTag) : ' · Full Period');
    }

    return {
      mode: mode,
      isVal: isVal,
      singleSeries: singleSeries,
      labels: labels,
      cyData: cyData,
      lyData: lyData,
      title: title,
      subtitle: subtitle,
      datePickerMonths: datePickerMonths
    };
  }

  function drawFifthGraphLabels168(chart) {
    try {
      var ctx = chart.ctx;
      if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;
      var area = chart.chartArea || { top: 20, bottom: chart.height, left: 0, right: chart.width };
      var isVal = !!(chart.config && chart.config._k168IsVal);
      var totalBars = (chart.data.labels || []).length;
      var isDense = totalBars > 14;

      ctx.save();
      ctx.font = isDense ? '700 9.5px Inter, Arial, sans-serif' : '700 10.5px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';

      for (var d = 0; d < chart.data.datasets.length; d++) {
        var meta = chart.getDatasetMeta(d);
        if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
        var vals = chart.data.datasets[d].data || [];
        for (var i = 0; i < meta.data.length && i < vals.length; i++) {
          var v = Number(vals[i]) || 0;
          if (v <= 0) continue;
          var el = meta.data[i];
          if (!el || !isFinite(el.x) || !isFinite(el.y)) continue;
          var txt = isVal ? fmtShortI(v) : fmtQ(v);
          var yPos = Math.max(area.top + 11, el.y - 4);
          ctx.fillStyle = (d === 0) ? '#1e1b4b' : '#065f46';
          ctx.fillText(txt, el.x, yPos);
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function hookLabelPluginForFifthGraph168() {
    if (typeof window.Chart === 'undefined') return;
    var p = null;
    try { if (window.Chart.registry && window.Chart.registry.plugins) p = window.Chart.registry.plugins.get('kritoDataLabelsV1652'); } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; }
    }
    if (!p || typeof p.afterDatasetsDraw !== 'function' || p.afterDatasetsDraw._v16168) return;
    var prevDraw = p.afterDatasetsDraw;
    p.afterDatasetsDraw = function(chart) {
      var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
      if (cid === 'k168CatTrendChart' || cid === 'k168CatTrendExpCanvas') {
        drawFifthGraphLabels168(chart);
        return;
      }
      return prevDraw.apply(this, arguments);
    };
    p.afterDatasetsDraw._v16168 = true;
  }

  function makeChartConfig168(spec) {
    var isVal = spec.isVal;
    var datasets = [];
    if (spec.singleSeries) {
      var fyColors = ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
      datasets.push({
        label: isVal ? 'FY Value (₹)' : 'FY Qty (Pcs)',
        data: spec.cyData,
        backgroundColor: spec.labels.map(function(_, idx) { return fyColors[idx % fyColors.length]; }),
        borderRadius: 6,
        maxBarThickness: 54
      });
    } else {
      datasets.push(
        {
          label: isVal ? 'CY Value (₹)' : 'CY Qty (Pcs)',
          data: spec.cyData,
          backgroundColor: isVal ? 'rgba(79,70,229,0.88)' : 'rgba(14,165,233,0.88)',
          borderRadius: 5,
          maxBarThickness: 44
        },
        {
          label: isVal ? 'LY Value (₹)' : 'LY Qty (Pcs)',
          data: spec.lyData,
          backgroundColor: isVal ? 'rgba(16,185,129,0.75)' : 'rgba(245,158,11,0.78)',
          borderRadius: 5,
          maxBarThickness: 44
        }
      );
    }

    return {
      type: 'bar',
      _k168IsVal: isVal,
      data: { labels: spec.labels, datasets: datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        devicePixelRatio: getNativeDpr168(),
        layout: { padding: { top: 28, right: 12, bottom: 2, left: 4 } },
        plugins: {
          legend: { position: 'top', labels: { font: { size: 11, weight: '700' } } },
          tooltip: {
            callbacks: {
              label: function(ctx) {
                return (ctx.dataset.label || '') + ': ' + (isVal ? fmtI(ctx.parsed.y) : (fmtQ(ctx.parsed.y) + ' Pcs'));
              },
              afterBody: function(items) {
                if (!items || items.length === 0) return '';
                var idx = items[0].dataIndex;
                if (spec.singleSeries) {
                  if (idx > 0 && spec.cyData[idx - 1] > 0) {
                    var gFy = (((spec.cyData[idx] - spec.cyData[idx - 1]) / spec.cyData[idx - 1]) * 100).toFixed(1);
                    return 'vs Prev FY: ' + (Number(gFy) >= 0 ? '+' : '') + gFy + '%';
                  }
                  return '';
                }
                var cy = Number(spec.cyData[idx]) || 0;
                var ly = Number(spec.lyData[idx]) || 0;
                if (ly > 0) {
                  var pct = (((cy - ly) / ly) * 100).toFixed(1);
                  return 'Growth vs LY: ' + (Number(pct) >= 0 ? '+' : '') + pct + '%';
                }
                return cy > 0 ? 'Growth vs LY: ★ NEW' : '';
              }
            }
          }
        },
        scales: {
          y: { beginAtZero: true, ticks: { callback: function(v) { return isVal ? fmtShortI(v) : fmtQ(v); } } },
          x: { ticks: { font: { size: 10.5, weight: '700' } } }
        }
      }
    };
  }

  function destroyFifthChart168() {
    if (CHART_168) { try { CHART_168.destroy(); } catch (e) {} CHART_168 = null; }
  }

  function mountOrUpdateFifthGraph168() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.innerHTML) {
      destroyFifthChart168();
      return;
    }
    var grid = root.querySelector('.k97-charts-grid');
    if (!grid || !grid.parentElement) {
      destroyFifthChart168();
      return;
    }

    installSafeChartHooks168();
    syncStateFromModalDom168(root);
    var spec = buildFifthGraphSpec168();
    LAST_SPEC_168 = spec;

    var card = document.getElementById('k168FifthGraphCard');
    if (!card || !root.contains(card)) {
      if (card) card.remove();
      card = document.createElement('div');
      card.id = 'k168FifthGraphCard';
      grid.insertAdjacentElement('afterend', card);
    }

    var dateMonSelHtml = '';
    if (spec.mode === 'DATE' && spec.datePickerMonths.length > 0) {
      dateMonSelHtml =
        '<select id="k168DateMonthSel" class="k168-date-sel" title="Select Month for Date Wise view">' +
          spec.datePickerMonths.map(function(m) {
            return '<option value="' + esc(m) + '"' + (m === S168.dateMonthOverride ? ' selected' : '') + '>📆 ' + esc(m) + '</option>';
          }).join('') +
        '</select>';
    }

    var itemTag = S168.selectedItems.length > 0
      ? (' · ' + (S168.selectedItems.length === 1 ? S168.selectedItems[0] : (S168.selectedItems.length + ' Items')))
      : '';
    var unitTag = S168.selectedUnits.length > 0
      ? (' · ' + (S168.selectedUnits.length === 1 ? S168.selectedUnits[0] : (S168.selectedUnits.length + ' Units')))
      : '';

    card.innerHTML =
      '<div class="k168-head">' +
        '<div class="k168-title-wrap">' +
          '<div class="k168-title">' + esc(spec.title) + '</div>' +
          '<span class="k168-sub-pill">' + esc(spec.subtitle + itemTag + unitTag) + '</span>' +
        '</div>' +
        '<div class="k168-ctrl-wrap">' +
          '<div class="k168-pill-grp">' +
            '<button type="button" class="k168-pill' + (spec.mode === 'FY' ? ' is-on' : '') + '" data-k168-mode="FY">📅 FY Wise</button>' +
            '<button type="button" class="k168-pill' + (spec.mode === 'HALF' ? ' is-on' : '') + '" data-k168-mode="HALF">🌗 Half Yearly</button>' +
            '<button type="button" class="k168-pill' + (spec.mode === 'QTR' ? ' is-on' : '') + '" data-k168-mode="QTR">📊 Quarter Wise</button>' +
            '<button type="button" class="k168-pill' + (spec.mode === 'MONTH' ? ' is-on' : '') + '" data-k168-mode="MONTH">🗓️ Month Wise</button>' +
            '<button type="button" class="k168-pill' + (spec.mode === 'DATE' ? ' is-on' : '') + '" data-k168-mode="DATE">📆 Date Wise</button>' +
          '</div>' +
          dateMonSelHtml +
          '<div class="k168-pill-grp">' +
            '<button type="button" class="k168-pill' + (spec.isVal ? ' is-metric-on' : '') + '" data-k168-metric="VAL">💰 Value (₹)</button>' +
            '<button type="button" class="k168-pill' + (!spec.isVal ? ' is-metric-on' : '') + '" data-k168-metric="QTY">📦 Qty (Pcs)</button>' +
          '</div>' +
          '<button type="button" class="k103-exp-btn" data-k168-expand="1" title="Expand 5th Graph to Full Screen">⛶ Expand</button>' +
        '</div>' +
      '</div>' +
      '<div class="k168-canvas-wrap">' +
        (spec.labels.length > 0
          ? '<canvas id="k168CatTrendChart"></canvas>'
          : '<div class="k168-empty">Is filter selection mein ' + esc(spec.mode === 'DATE' ? 'Date Wise daily' : 'trend') + ' data available nahi hai.</div>') +
      '</div>';

    destroyFifthChart168();
    if (spec.labels.length > 0 && typeof window.Chart !== 'undefined') {
      hookLabelPluginForFifthGraph168();
      var cv = document.getElementById('k168CatTrendChart');
      if (cv) {
        CHART_168 = new window.Chart(cv.getContext('2d'), makeChartConfig168(spec));
      }
    }
  }

  function closeExpModal168() {
    if (EXP_CHART_168) { try { EXP_CHART_168.destroy(); } catch (e) {} EXP_CHART_168 = null; }
    expRoot.classList.remove('is-open');
    expRoot.innerHTML = '';
  }

  function openExpModal168() {
    if (!LAST_SPEC_168 || LAST_SPEC_168.labels.length === 0 || typeof window.Chart === 'undefined') return;
    closeExpModal168();
    expRoot.innerHTML =
      '<div class="k168-exp-card">' +
        '<div class="k168-exp-head">' +
          '<div>' +
            '<div style="font-size:16px;font-weight:900;">' + esc(LAST_SPEC_168.title) + '</div>' +
            '<div style="font-size:11.5px;color:#cbd5e1;margin-top:2px;">' + esc(S168.brand + ' • ' + S168.dataType + ' • ' + S168.party + ' • ' + LAST_SPEC_168.subtitle) + '</div>' +
          '</div>' +
          '<button type="button" data-k168-exp-close="1" style="background:#ef4444;color:#fff;border:none;padding:7px 14px;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;">✖ Close</button>' +
        '</div>' +
        '<div class="k168-exp-body"><div class="k168-exp-canvas-wrap"><canvas id="k168CatTrendExpCanvas"></canvas></div></div>' +
      '</div>';
    expRoot.classList.add('is-open');
    setTimeout(function() {
      hookLabelPluginForFifthGraph168();
      var cv = document.getElementById('k168CatTrendExpCanvas');
      if (cv) {
        EXP_CHART_168 = new window.Chart(cv.getContext('2d'), makeChartConfig168(LAST_SPEC_168));
      }
    }, 30);
  }

  var mountTimer168 = null;
  function scheduleMount168(delayMs) {
    if (mountTimer168) clearTimeout(mountTimer168);
    mountTimer168 = setTimeout(mountOrUpdateFifthGraph168, delayMs || 55);
  }

  // Capture pointerdown BEFORE v16.129's click stopImmediatePropagation!
  window.addEventListener('pointerdown', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var openBtn = t.closest('[data-k97-open-cat="1"]');
    if (!openBtn) return;

    var sc = openBtn.getAttribute('data-scope') || 'PARTY';
    var pt = openBtn.getAttribute('data-party') || '';
    var un = openBtn.getAttribute('data-unit') || '';
    var initBrand = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    var initType  = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
    var initMonth = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';

    S168.party = pt;
    S168.brand = initBrand;
    S168.dataType = initType;
    S168.groupHeader = '';
    S168.selectedItems = [];
    S168.selectedUnits = (sc === 'UNIT' && un) ? [un] : [];
    S168.reportMode = 'FINANCIAL';
    S168.selectedHalves = [];
    S168.selectedQuarters = [];
    S168.tillDate = true;
    S168.chartMode = 'MONTH'; // Always default Month Wise on open!
    S168.dateMonthOverride = '';

    if (initMonth.indexOf('FULL_FY::') === 0) {
      S168.selectedFys = [initMonth.slice(9)];
      S168.selectedMonths = [];
    } else if (parseMon(initMonth)) {
      S168.selectedFys = [monToFy(initMonth)];
      S168.selectedMonths = [initMonth];
      S168.dateMonthOverride = initMonth;
    } else {
      S168.selectedFys = [];
      S168.selectedMonths = [];
    }
  }, true);

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var modeBtn = t.closest('[data-k168-mode]');
    if (modeBtn) {
      ev.preventDefault(); ev.stopPropagation();
      S168.chartMode = modeBtn.getAttribute('data-k168-mode') || 'MONTH';
      mountOrUpdateFifthGraph168();
      return;
    }
    var metBtn = t.closest('[data-k168-metric]');
    if (metBtn) {
      ev.preventDefault(); ev.stopPropagation();
      S168.metric = metBtn.getAttribute('data-k168-metric') || 'VAL';
      mountOrUpdateFifthGraph168();
      return;
    }
    if (t.closest('[data-k168-expand="1"]')) {
      ev.preventDefault(); ev.stopPropagation();
      openExpModal168();
      return;
    }
    if (t.closest('[data-k168-exp-close="1"]') || t.id === 'k168ExpModalRoot') {
      ev.preventDefault(); ev.stopPropagation();
      closeExpModal168();
      return;
    }

    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.contains(t)) return;

    var brandBtn = t.closest('[data-k129-brand]');
    if (brandBtn) { S168.brand = brandBtn.getAttribute('data-k129-brand') || S168.brand; S168.selectedUnits = []; scheduleMount168(60); return; }

    var typeBtn = t.closest('[data-k129-dtype]');
    if (typeBtn) { S168.dataType = typeBtn.getAttribute('data-k129-dtype') || S168.dataType; scheduleMount168(60); return; }

    var pickP = t.closest('[data-k129-pick-party]');
    if (pickP) { S168.party = pickP.getAttribute('data-k129-pick-party') || S168.party; S168.selectedUnits = []; scheduleMount168(60); return; }

    if (t.closest('[data-k129-trend]')) { S168.selectedUnits = []; scheduleMount168(60); return; }
    if (t.closest('[data-k129-reset-drill="1"]')) { S168.selectedItems = []; S168.selectedUnits = []; scheduleMount168(60); return; }
    if (t.closest('[data-k129-item-clr="1"]')) { S168.selectedItems = []; scheduleMount168(60); return; }
    if (t.closest('[data-k129-unit-clr="1"]')) { S168.selectedUnits = []; scheduleMount168(60); return; }
    if (t.closest('[data-k129-half-clr="1"]')) { S168.selectedHalves = []; S168.selectedMonths = []; S168.chartMode = 'MONTH'; scheduleMount168(60); return; }
    if (t.closest('[data-k129-qtr-clr="1"]'))  { S168.selectedQuarters = []; S168.selectedMonths = []; S168.chartMode = 'MONTH'; scheduleMount168(60); return; }
    if (t.closest('[data-k129-mon-clr="1"]'))  { S168.selectedMonths = []; S168.chartMode = 'MONTH'; scheduleMount168(60); return; }

    var fyAct = t.closest('[data-k129-fy-act]');
    if (fyAct) {
      var ds1 = getBrandDs168(S168.dataType, S168.brand);
      var av1 = getAvailableFysForDs168(ds1);
      var act = fyAct.getAttribute('data-k129-fy-act');
      S168.selectedFys = (act === 'ALL') ? av1.slice() : (av1[0] ? [av1[0]] : []);
      S168.selectedMonths = [];
      S168.chartMode = (act === 'ALL' && av1.length > 1) ? 'FY' : 'MONTH';
      scheduleMount168(60);
      return;
    }

    if (t.closest('[data-k129-close="1"]') || t.getAttribute('data-k129-backdrop') === '1') {
      destroyFifthChart168();
      closeExpModal168();
      return;
    }
  }, true);

  document.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;

    if (el.id === 'k168DateMonthSel') {
      ev.stopPropagation();
      S168.dateMonthOverride = el.value || '';
      mountOrUpdateFifthGraph168();
      return;
    }

    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.contains(el)) return;

    if (el.id === 'k129TillDateChk') { S168.tillDate = !!el.checked; scheduleMount168(60); return; }
    if (el.id === 'k129GroupSel') { S168.groupHeader = el.value || ''; S168.selectedItems = []; scheduleMount168(60); return; }
    if (el.id === 'k129ReportModeSel') {
      S168.reportMode = el.value || 'FINANCIAL';
      S168.selectedHalves = []; S168.selectedQuarters = []; S168.selectedMonths = [];
      scheduleMount168(60);
      return;
    }

    var itemVal = el.getAttribute('data-k129-itemchk');
    if (itemVal !== null) {
      var si = new Set(S168.selectedItems);
      if (el.checked) si.add(itemVal); else si.delete(itemVal);
      S168.selectedItems = Array.from(si);
      scheduleMount168(60);
      return;
    }

    var unitVal = el.getAttribute('data-k129-unitchk');
    if (unitVal !== null) {
      var su = new Set(S168.selectedUnits);
      if (el.checked) su.add(unitVal); else su.delete(unitVal);
      S168.selectedUnits = Array.from(su);
      scheduleMount168(60);
      return;
    }

    var fyVal = el.getAttribute('data-k129-fychk');
    if (fyVal !== null) {
      var sf = new Set(S168.selectedFys);
      if (el.checked) sf.add(fyVal); else if (sf.size > 1) sf.delete(fyVal);
      S168.selectedFys = Array.from(sf);
      S168.selectedMonths = [];
      S168.chartMode = (S168.selectedFys.length > 1) ? 'FY' : 'MONTH';
      scheduleMount168(60);
      return;
    }

    var halfVal = el.getAttribute('data-k129-halfchk');
    if (halfVal !== null) {
      var sh = new Set(S168.selectedHalves);
      if (el.checked) sh.add(halfVal); else sh.delete(halfVal);
      S168.selectedHalves = Array.from(sh);
      S168.selectedQuarters = []; S168.selectedMonths = [];
      S168.chartMode = (S168.selectedHalves.length > 0) ? 'HALF' : 'MONTH';
      scheduleMount168(60);
      return;
    }

    var qtrVal = el.getAttribute('data-k129-qtrchk');
    if (qtrVal !== null) {
      var sq = new Set(S168.selectedQuarters);
      if (el.checked) sq.add(qtrVal); else sq.delete(qtrVal);
      S168.selectedQuarters = Array.from(sq);
      S168.selectedMonths = [];
      S168.chartMode = (S168.selectedQuarters.length > 0) ? 'QTR' : 'MONTH';
      scheduleMount168(60);
      return;
    }

    var monVal = el.getAttribute('data-k129-monchk');
    if (monVal !== null) {
      var sm = new Set(S168.selectedMonths);
      if (el.checked) sm.add(monVal); else sm.delete(monVal);
      S168.selectedMonths = Array.from(sm);
      if (el.checked) S168.dateMonthOverride = monVal;
      if (S168.chartMode !== 'DATE') S168.chartMode = 'MONTH';
      scheduleMount168(60);
      return;
    }
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && expRoot.classList.contains('is-open')) {
      ev.stopPropagation();
      closeExpModal168();
    }
  }, true);

  var obsAttached168 = false;
  function attachModalObserver168() {
    if (obsAttached168) return;
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || typeof MutationObserver !== 'function') return;
    obsAttached168 = true;
    var obs = new MutationObserver(function() {
      var grid = root.querySelector('.k97-charts-grid');
      if (grid && !document.getElementById('k168FifthGraphCard')) {
        scheduleMount168(45);
      } else if (!root.innerHTML && CHART_168) {
        destroyFifthChart168();
      }
    });
    obs.observe(root, { childList: true, subtree: false });
  }
  attachModalObserver168();
  setTimeout(attachModalObserver168, 600);
  setTimeout(attachModalObserver168, 2000);
})();

/* ===== BLOCK S113_installKritoCatSuitePart1V16169A ===== */
(function installKritoCatSuitePart1V16169A() {
  if (window._kritoV16169APart1Installed) return;
  window._kritoV16169APart1Installed = true;
  window._kritoV16168GraphSuiteInstalled = true;

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MON_UP = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var TYPE_LABELS = {
    TERTIARY: '🔥 Tertiary', STOCK: '📦 Stock', SELL_IN: '📥 Sell In',
    SELL_OUT: '📤 Sell Out', BRAND_ORDER: '📝 Brand Order',
    PAYMENT_COLL: '💳 Payment Coll', TARGET_SHEET: '🎯 Target Sheet'
  };
  var FIN_HALVES = [
    { id: 'H1', label: 'H1 (Apr – Sep)', months: ['APR','MAY','JUN','JUL','AUG','SEP'] },
    { id: 'H2', label: 'H2 (Oct – Mar)', months: ['OCT','NOV','DEC','JAN','FEB','MAR'] }
  ];
  var FIN_QTRS = [
    { id: 'Q1', label: 'Q1 (Apr – Jun)', months: ['APR','MAY','JUN'] },
    { id: 'Q2', label: 'Q2 (Jul – Sep)', months: ['JUL','AUG','SEP'] },
    { id: 'Q3', label: 'Q3 (Oct – Dec)', months: ['OCT','NOV','DEC'] },
    { id: 'Q4', label: 'Q4 (Jan – Mar)', months: ['JAN','FEB','MAR'] }
  ];
  var SEA_HALVES = [
    { id: 'H1', label: 'H1 (Mar – Aug)', months: ['MAR','APR','MAY','JUN','JUL','AUG'] },
    { id: 'H2', label: 'H2 (Sep – Feb)', months: ['SEP','OCT','NOV','DEC','JAN','FEB'] }
  ];
  var SEA_QTRS = [
    { id: 'Q1', label: 'Q1 (Feb – Apr)', months: ['FEB','MAR','APR'] },
    { id: 'Q2', label: 'Q2 (May – Jul)', months: ['MAY','JUN','JUL'] },
    { id: 'Q3', label: 'Q3 (Aug – Oct)', months: ['AUG','SEP','OCT'] },
    { id: 'Q4', label: 'Q4 (Nov – Jan)', months: ['NOV','DEC','JAN'] }
  ];

  // 1. CSS: Safe Canvas + Restore Group Dropdown (Pic 1) + Overall Cat Button (Pic 2)
  if (!document.getElementById('kritoV16169APart1Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16169APart1Css';
    st.textContent = [
      '.chart-box canvas, .chart-box-tall canvas, .k97-canvas-wrap canvas,',
      '.k125-canvas-box canvas, .k125-canvas-box-grp canvas, .k125-m-canvas-box canvas, .k125-m-canvas-box-dual canvas,',
      '.k126-canvas-box canvas, .k126-canvas-box-grp canvas, .k126-m-canvas-box canvas, .k126-m-canvas-box-dual canvas,',
      '.kpay149-chart-wrap canvas, .kpay149-chart-wrap-lg canvas, .k169-canvas-wrap canvas {',
      '  transform: none !important; will-change: auto !important; display: block !important;',
      '}',
      '.chart-card, .k97-chart-box, .k125-chart-panel, .k126-chart-panel, .kpay149-chart-card { contain: none !important; }',
      '#k168FifthGraphCard { display: none !important; }',
      '#kritoCatSaleModalRootV1697 .k129-ctrl-bar .k129-ctrl-row:first-child > .k129-ctrl-lbl:first-child { display: inline-flex !important; }',
      '#k129GroupSel { display: inline-block !important; }',
      '.k169-overall-cat-btn{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:7px;border:1.5px solid #059669;background:linear-gradient(135deg,#059669,#10b981);color:#ffffff;font-size:11px;font-weight:900;cursor:pointer;white-space:nowrap;box-shadow:0 2px 6px rgba(5,150,105,0.32);transition:0.15s;line-height:1.25;}',
      '.k169-overall-cat-btn:hover{background:linear-gradient(135deg,#047857,#059669);transform:translateY(-1px);box-shadow:0 4px 10px rgba(5,150,105,0.42);}',
      '.k169-overall-cat-ico{display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;border-radius:4px;background:rgba(255,255,255,0.22);color:#ffffff;font-size:11px;font-weight:900;line-height:1;}',
      '.k169-jump-overall-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;margin-bottom:4px;border-radius:7px;background:linear-gradient(135deg,#ecfdf5,#d1fae5);border:1.5px solid #10b981;color:#065f46;font-size:11.5px;font-weight:900;cursor:pointer;}',
      '.k169-jump-overall-row:hover{background:#a7f3d0;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) { return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;'); }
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
  function parseNum(s) {
    var m = String(s || '').replace(/[₹,\s]/g, '').match(/-?\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : 0;
  }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function daysInMon(y, m1) { return new Date(y, m1, 0).getDate(); }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftMon(pk, dy) { var p = parseMon(pk); return p ? (p.mon3 + '-' + (p.year + dy)) : ''; }
  function fyStart(fy) { var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); return m ? parseInt(m[1], 10) : 0; }
  function shiftFy(fy, dy) { var s = fyStart(fy); return s ? ((s + dy) + '-' + pad2((s + dy + 1) % 100)) : ''; }
  function growthBadge(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function trendPillHtml(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="k129-trend-pill k129-tp-new">★ New / Growth</span>';
    if (l > 0) {
      var p = ((c - l) / Math.abs(l)) * 100;
      if (p > 0.05) return '<span class="k129-trend-pill k129-tp-grow">📈 Growth</span>';
      if (p < -0.05) return '<span class="k129-trend-pill k129-tp-down">📉 De-Growth</span>';
    }
    return '<span class="k129-trend-pill k129-tp-flat">➖ Flat</span>';
  }
  function getTillDateSpec() {
    var now = new Date();
    var ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    var cutDay = Math.max(1, Math.min(nd - 1, daysInMon(ny, nm)));
    return { year: ny, monNum: nm, cutDay: cutDay, curMonKey: (MON_UP[nm] || 'DEC') + '-' + ny, shortTag: cutDay + ' ' + (SHORT_MON[nm] || 'Dec') };
  }
  function getBrandDs(typeKey, brandName) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[brandName]) return ds[brandName];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brandName]) return LIVE_PAYLOAD.brands[brandName];
    } catch (e) {}
    return {};
  }
  function getAvailBrands() {
    var list = [];
    try {
      if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && Array.isArray(ACTIVE_LINK.brands) && ACTIVE_LINK.brands.length) list = ACTIVE_LINK.brands.slice();
      else if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets) list = Object.keys(LIVE_PAYLOAD.datasets.TERTIARY || Object.values(LIVE_PAYLOAD.datasets)[0] || {});
    } catch (e) {}
    return list.length ? list : ['ARROW', 'FLYING MACHINE', 'BENSHERMAN'];
  }
  function getAvailTypes() {
    var list = [];
    try {
      if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && Array.isArray(ACTIVE_LINK.dataTypes) && ACTIVE_LINK.dataTypes.length) list = ACTIVE_LINK.dataTypes.slice();
      else if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets) list = Object.keys(LIVE_PAYLOAD.datasets);
    } catch (e) {}
    return list.length ? list : ['TERTIARY', 'STOCK', 'SELL_OUT'];
  }
  function getNativeDpr() { return window.devicePixelRatio || 1; }

  // 2. SAFE GLOBAL CHART ENGINE + RED-BOX "TOTAL" PLUGIN
  function applySafeRawOptions169(ch) {
    if (!ch) return;
    var dpr = getNativeDpr();
    try {
      if (ch.config && ch.config.options) {
        ch.config.options.animation = false;
        ch.config.options.devicePixelRatio = dpr;
        if (ch.config.options.animations === false) delete ch.config.options.animations;
      }
      ch._k100LastSig = ''; ch._k100LastUpdMs = 0; ch._k100LastW = 0; ch._k100LastH = 0;
    } catch (e) {}
  }

  function getTotalColBoxCoords169(chart) {
    if (!chart || !chart.data || !Array.isArray(chart.data.labels) || !chart.data.labels.length) return null;
    var labels = chart.data.labels, lastIdx = labels.length - 1;
    if (String(labels[lastIdx] || '').trim().toUpperCase() !== 'TOTAL') return null;
    var cType = (chart.config && chart.config.type) || 'bar';
    if (cType === 'doughnut' || cType === 'pie' || (chart.options && chart.options.indexAxis === 'y')) return null;
    var xScale = chart.scales && chart.scales.x, area = chart.chartArea;
    if (!xScale || !area || (area.bottom - area.top) < 20) return null;
    var cx = xScale.getPixelForValue(lastIdx);
    if (!isFinite(cx)) return null;
    var step = labels.length > 1 ? Math.abs(cx - xScale.getPixelForValue(lastIdx - 1)) : (area.right - area.left);
    var halfW = Math.max(18, Math.min(step * 0.48, (area.right - cx) + step * 0.42));
    var bx = Math.max(area.left, cx - halfW);
    var bw = Math.min(area.right - bx + 2, halfW * 2);
    return { x: bx, y: area.top, w: bw, h: area.bottom - area.top, cx: cx };
  }

  function installSafeChartEngineAndRedBox169() {
    if (typeof window.Chart === 'undefined') return false;
    var dpr = getNativeDpr();
    try {
      if (window.Chart.defaults) {
        window.Chart.defaults.animation = false;
        window.Chart.defaults.devicePixelRatio = dpr;
        if (window.Chart.defaults.animations === false) window.Chart.defaults.animations = {};
        if (window.Chart.defaults.transitions) {
          window.Chart.defaults.transitions.resize = { animation: { duration: 0 } };
          window.Chart.defaults.transitions.active = { animation: { duration: 0 } };
        }
      }
      var old166 = window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoGlobalChartLockV16166');
      if (old166) { old166.beforeUpdate = function() {}; old166.beforeLayout = function() {}; }
    } catch (e) {}

    try {
      var hasP = window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoTotalRedBoxV16169');
      if (!hasP && typeof window.Chart.register === 'function') {
        window.Chart.register({
          id: 'kritoTotalRedBoxV16169',
          beforeUpdate: function(chart) { applySafeRawOptions169(chart); },
          beforeLayout: function(chart) {
            try { if (chart && chart.config && chart.config.options) chart.config.options.devicePixelRatio = getNativeDpr(); } catch (e) {}
          },
          beforeDatasetsDraw: function(chart) {
            try {
              var box = getTotalColBoxCoords169(chart);
              if (!box) return;
              var ctx = chart.ctx;
              ctx.save();
              ctx.fillStyle = 'rgba(254, 226, 226, 0.36)';
              ctx.fillRect(box.x, box.y, box.w, box.h);
              ctx.restore();
            } catch (e) {}
          },
          afterDraw: function(chart) {
            try {
              var box = getTotalColBoxCoords169(chart);
              if (!box) return;
              var ctx = chart.ctx;
              ctx.save();
              ctx.strokeStyle = '#dc2626';
              ctx.lineWidth = 2.2;
              var rx = box.x + 1, ry = box.y + 1, rw = Math.max(8, box.w - 2), rh = Math.max(8, box.h - 2);
              if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 6); ctx.stroke(); }
              else ctx.strokeRect(rx, ry, rw, rh);
              var tagTxt = 'TOTAL';
              ctx.font = '800 9px Inter, Arial, sans-serif';
              var tw = Math.ceil(ctx.measureText(tagTxt).width) + 10, th = 14;
              var tx = box.cx - tw / 2, ty = Math.max(2, box.y - th - 2);
              ctx.fillStyle = '#dc2626';
              if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(tx, ty, tw, th, 4); ctx.fill(); }
              else ctx.fillRect(tx, ty, tw, th);
              ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillText(tagTxt, box.cx, ty + th / 2);
              ctx.restore();
            } catch (e) {}
          }
        });
      }
    } catch (e) {}

    var proto = window.Chart.prototype;
    if (proto) {
      if (typeof proto.update === 'function' && !proto.update._v16169Outer) {
        var prevU = proto.update;
        var wU = function() { applySafeRawOptions169(this); return prevU.apply(this, arguments); };
        wU._v16169Outer = true;
        proto.update = wU;
      }
      if (typeof proto.resize === 'function' && !proto.resize._v16169Outer) {
        var prevR = proto.resize;
        var wR = function() { applySafeRawOptions169(this); return prevR.apply(this, arguments); };
        wR._v16169Outer = true;
        proto.resize = wR;
      }
    }
    return true;
  }

  function isCollapsedToZero169(ch) {
    try {
      if (!ch || !ch.data || !Array.isArray(ch.data.datasets)) return false;
      var cType = (ch.config && ch.config.type) || '';
      if (cType === 'doughnut' || cType === 'pie') return false;
      var isHoriz = !!(ch.options && ch.options.indexAxis === 'y');
      var area = ch.chartArea;
      if (!area || (area.bottom - area.top) < 20 || (area.right - area.left) < 20) return false;
      var checked = 0, stuck = 0;
      for (var d = 0; d < ch.data.datasets.length; d++) {
        var meta = ch.getDatasetMeta(d);
        if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
        var vals = ch.data.datasets[d].data || [];
        for (var i = 0; i < meta.data.length && i < vals.length; i++) {
          var v = Number(vals[i]); if (!isFinite(v) || Math.abs(v) <= 0.01) continue;
          var el = meta.data[i]; if (!el) continue;
          checked++;
          if (isHoriz) {
            var bx = (el.base !== undefined && isFinite(el.base)) ? el.base : area.left;
            if (!isFinite(el.x) || Math.abs(el.x - bx) <= 1.5) stuck++;
          } else {
            var by = (el.base !== undefined && isFinite(el.base)) ? el.base : area.bottom;
            if (!isFinite(el.y) || Math.abs(el.y - by) <= 1.5) stuck++;
          }
        }
      }
      return checked > 0 && stuck >= Math.max(1, Math.floor(checked * 0.6));
    } catch (e) { return false; }
  }

  function healVisibleCharts169() {
    if (!installSafeChartEngineAndRedBox169() || typeof window.Chart.getChart !== 'function') return;
    var dpr = getNativeDpr();
    var cvs = document.querySelectorAll('canvas');
    for (var i = 0; i < cvs.length; i++) {
      var cv = cvs[i];
      if (!cv || !cv.parentElement) continue;
      var wr = cv.parentElement.getBoundingClientRect();
      if (wr.width < 40 || wr.height < 40) continue;
      var ch = window.Chart.getChart(cv);
      if (!ch || ch._k169Healing) continue;
      var badDpr = (ch.currentDevicePixelRatio && Math.abs(ch.currentDevicePixelRatio - dpr) > 0.05);
      var badDim = (cv.width < 20 || cv.height < 20 || Math.abs(cv.getBoundingClientRect().width - wr.width) > 25);
      var collapsed = !badDim && isCollapsedToZero169(ch);
      if (badDpr || badDim || collapsed) {
        ch._k169Healing = true;
        try { applySafeRawOptions169(ch); ch.resize(); ch.update('none'); } catch (e) {} finally { ch._k169Healing = false; }
      }
    }
  }

  // 3. PIC 1: APPEND RED-BOX "TOTAL" COLUMN TO GRAPH 1 & GRAPH 2
  function injectTotalBarIntoTopTwoCharts169() {
    if (typeof window.Chart === 'undefined' || typeof window.Chart.getChart !== 'function') return;
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.innerHTML) return;
    var totTr = root.querySelector('.k129-tbl-card tbody tr.total-row');
    if (!totTr || totTr.children.length < 9) return;

    var totCyVal = Math.round(parseNum(totTr.children[2].textContent));
    var totLyVal = Math.round(parseNum(totTr.children[3].textContent));
    var totCyQty = Math.round(parseNum(totTr.children[7].textContent));
    var totLyQty = Math.round(parseNum(totTr.children[8].textContent));

    function patchOne(canvasId, cyTot, lyTot) {
      var ch = window.Chart.getChart(canvasId);
      if (!ch || !ch.data || !Array.isArray(ch.data.labels) || !Array.isArray(ch.data.datasets) || ch.data.datasets.length < 2) return;
      var lbls = ch.data.labels;
      if (!lbls.length) return;
      if (String(lbls[lbls.length - 1] || '').trim().toUpperCase() === 'TOTAL') {
        var idx = lbls.length - 1;
        if (ch.data.datasets[0].data[idx] !== cyTot || ch.data.datasets[1].data[idx] !== lyTot) {
          ch.data.datasets[0].data[idx] = cyTot;
          ch.data.datasets[1].data[idx] = lyTot;
          ch.update('none');
        }
        return;
      }
      lbls.push('TOTAL');
      ch.data.datasets[0].data.push(cyTot);
      ch.data.datasets[1].data.push(lyTot);
      if (ch.config && ch.config.options) {
        if (!ch.config.options.layout) ch.config.options.layout = {};
        ch.config.options.layout.padding = { top: 36, right: 14, bottom: 0, left: 0 };
      }
      ch.update('none');
    }
    patchOne('k97ChartValBar', totCyVal, totLyVal);
    patchOne('k97ChartQtyBar', totCyQty, totLyQty);
  }

  // 4. PIC 2: OVERALL CATEGORY SALE BUTTON IN Σ TOTAL ROW (GREEN BOX)
  function getOverallCategoryCount169() {
    try {
      var brand = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
      var dtype = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
      var per   = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
      var pObj = getBrandDs(dtype, brand)[per];
      if (!pObj || !pObj.attributes) return 0;
      var g5 = Object.keys(pObj.attributes).find(function(k) { return /GROUP\s*NAME\s*5|^GROUP\s*5$/i.test(k); }) || Object.keys(pObj.attributes)[0];
      if (!g5 || !pObj.attributes[g5]) return 0;
      return (pObj.attributes[g5].values || Object.keys(pObj.attributes[g5].totals || {})).length;
    } catch (e) { return 0; }
  }

  function injectOverallCatBtnInTotalRow169() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;
    var thead = table.querySelector('thead'), thRow = thead ? thead.querySelector('tr') : null;
    if (!thRow) return;

    var catColIdx = -1;
    for (var i = 0; i < thRow.children.length; i++) {
      var t = String(thRow.children[i].getAttribute('data-orig-title-v1624') || thRow.children[i].getAttribute('data-orig-title-v1626') || thRow.children[i].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
      if (t.indexOf('CATEGORY SALE') !== -1) { catColIdx = i; break; }
    }
    if (catColIdx < 0) return;

    var cnt = getOverallCategoryCount169();
    var btnHtml =
      '<button type="button" class="k169-overall-cat-btn" data-k169-open-overall="1" title="Open Overall (All Parties) Category Sale Analytics">' +
        '<span class="k169-overall-cat-ico">+</span>' +
        '<span>' + (cnt > 0 ? ('All (' + cnt + ' Cat)') : 'All Cat') + '</span>' +
      '</button>';

    var subTr = thead.querySelector('tr.k117-excel-sub-row');
    if (subTr && subTr.children[catColIdx] && !subTr.children[catColIdx].querySelector('[data-k169-open-overall="1"]')) {
      subTr.children[catColIdx].innerHTML = btnHtml;
      subTr.children[catColIdx].style.textAlign = 'center';
    }
    var extraTotRows = table.querySelectorAll('tfoot tr, tbody tr.total-row');
    for (var r = 0; r < extraTotRows.length; r++) {
      var td = extraTotRows[r].children[catColIdx];
      if (td && !td.querySelector('[data-k169-open-overall="1"]')) {
        td.innerHTML = btnHtml;
        td.style.textAlign = 'center';
      }
    }
  }

  function injectJumpToOverallInPartyMenu169() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || root.getAttribute('data-k169-overall') === '1') return;
    var menu = root.querySelector('.k129-dd-menu');
    if (!menu || !menu.querySelector('[data-k129-pick-party]') || menu.querySelector('[data-k169-open-overall="1"]')) return;
    var list = menu.querySelector('.k129-dd-list');
    if (!list) return;
    var row = document.createElement('div');
    row.className = 'k169-jump-overall-row';
    row.setAttribute('data-k169-open-overall', '1');
    row.innerHTML = '<span>🌐 OVERALL — ALL PARTIES</span><span style="font-size:10px;background:#059669;color:#fff;padding:1px 7px;border-radius:99px;">View All</span>';
    list.insertAdjacentElement('afterbegin', row);
  }

  // 5. FULL-SCREEN OVERALL (ALL PARTIES) CATEGORY SALE ANALYTICS MODAL
  var OV_CHARTS = [];
  var OV = {
    open: false, brand: 'ARROW', dataType: 'TERTIARY', groupHeader: '', selectedItems: [], splitHeader: '',
    reportMode: 'FINANCIAL', selectedFys: [], selectedHalves: [], selectedQuarters: [], selectedMonths: [],
    tillDate: true, openMenu: '', menuSearch: '', tableSearch: ''
  };
  window._kritoOverallCatCtxV16169 = OV;

  function destroyOvCharts() {
    for (var i = 0; i < OV_CHARTS.length; i++) { try { OV_CHARTS[i].destroy(); } catch (e) {} }
    OV_CHARTS = [];
  }
  function formatGroupLbl(hName) {
    var u = normUp(hName);
    if (u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5' || u === 'MASTER_GROUP5') return '📦 Category Wise (Grp 5)';
    return '🧩 ' + String(hName || '').replace(/^Master_/i, '');
  }
  function collectAllowedHeadersOv(objs) {
    var rawSet = new Set();
    objs.forEach(function(o) {
      if (!o) return;
      if (o.cube && Array.isArray(o.cube.h)) o.cube.h.forEach(function(h) { if (h) rawSet.add(h); });
      if (o.attributes) Object.keys(o.attributes).forEach(function(h) { if (h) rawSet.add(h); });
    });
    return Array.from(rawSet).filter(function(h) {
      var u = normUp(h);
      return !(u.indexOf('SEASON') !== -1 || u.indexOf('SIZE') !== -1 || u === 'FIT' || u.indexOf('_FIT') !== -1 || u.indexOf(' FIT') !== -1);
    }).sort(function(a, b) {
      var ag = /GROUP\s*NAME\s*5|^GROUP\s*5$/i.test(a) ? 0 : 1, bg = /GROUP\s*NAME\s*5|^GROUP\s*5$/i.test(b) ? 0 : 1;
      return (ag - bg) || a.localeCompare(b);
    });
  }
  function getPeriodMonthsOv(fy, reportMode, selH, selQ) {
    var sy = fyStart(fy); if (!sy) return [];
    if (reportMode === 'SEASON') {
      var fullS = ['FEB-'+sy,'MAR-'+sy,'APR-'+sy,'MAY-'+sy,'JUN-'+sy,'JUL-'+sy,'AUG-'+sy,'SEP-'+sy,'OCT-'+sy,'NOV-'+sy,'DEC-'+sy,'JAN-'+(sy+1)];
      var hL = [], qL = [];
      if (selH.indexOf('H1') !== -1) hL = hL.concat(['MAR-'+sy,'APR-'+sy,'MAY-'+sy,'JUN-'+sy,'JUL-'+sy,'AUG-'+sy]);
      if (selH.indexOf('H2') !== -1) hL = hL.concat(['SEP-'+sy,'OCT-'+sy,'NOV-'+sy,'DEC-'+sy,'JAN-'+(sy+1),'FEB-'+(sy+1)]);
      if (selQ.indexOf('Q1') !== -1) qL = qL.concat(['FEB-'+sy,'MAR-'+sy,'APR-'+sy]);
      if (selQ.indexOf('Q2') !== -1) qL = qL.concat(['MAY-'+sy,'JUN-'+sy,'JUL-'+sy]);
      if (selQ.indexOf('Q3') !== -1) qL = qL.concat(['AUG-'+sy,'SEP-'+sy,'OCT-'+sy]);
      if (selQ.indexOf('Q4') !== -1) qL = qL.concat(['NOV-'+sy,'DEC-'+sy,'JAN-'+(sy+1)]);
      if (selH.length && selQ.length) { var hs = new Set(hL); var it = qL.filter(function(m) { return hs.has(m); }); return it.length ? it : qL; }
      return selQ.length ? qL : (selH.length ? hL : fullS);
    }
    var fm = { APR:'APR-'+sy,MAY:'MAY-'+sy,JUN:'JUN-'+sy,JUL:'JUL-'+sy,AUG:'AUG-'+sy,SEP:'SEP-'+sy,OCT:'OCT-'+sy,NOV:'NOV-'+sy,DEC:'DEC-'+sy,JAN:'JAN-'+(sy+1),FEB:'FEB-'+(sy+1),MAR:'MAR-'+(sy+1) };
    var all = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];
    var aH = null, aQ = null;
    if (selH.length) { aH = new Set(); FIN_HALVES.forEach(function(h) { if (selH.indexOf(h.id) !== -1) h.months.forEach(function(m) { aH.add(m); }); }); }
    if (selQ.length) { aQ = new Set(); FIN_QTRS.forEach(function(q) { if (selQ.indexOf(q.id) !== -1) q.months.forEach(function(m) { aQ.add(m); }); }); }
    var p = all.filter(function(m) { return (aH && aQ) ? (aH.has(m) && aQ.has(m)) : (aQ ? aQ.has(m) : (aH ? aH.has(m) : true)); });
    if (!p.length && aQ) p = all.filter(function(m) { return aQ.has(m); });
    return p.map(function(m) { return fm[m]; });
  }
  function extractBrandWideBreakdownOv(pObj, primaryHdr, filterItemsSet, splitHdr) {
    var out = {}; if (!pObj || !primaryHdr) return out;
    var hasFilter = !!(filterItemsSet && filterItemsSet.size > 0);
    var hasSplit = !!(splitHdr && normUp(splitHdr) !== normUp(primaryHdr));
    var gt = pObj.grandTotal || pObj.summary || { qty: 0, net: 0, mrp: 0, disc: 0 };

    if (pObj.cube && Array.isArray(pObj.cube.h) && Array.isArray(pObj.cube.r)) {
      var ci1 = pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(primaryHdr); });
      var ci2 = hasSplit ? pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(splitHdr); }) : -1;
      if (ci1 !== -1 && (!hasSplit || ci2 !== -1)) {
        var v1d = pObj.cube.v[ci1] || [], v2d = ci2 !== -1 ? (pObj.cube.v[ci2] || []) : null, off = 1 + pObj.cube.h.length;
        var rawN = 0, rawM = 0, rawD = 0;
        for (var r = 0; r < pObj.cube.r.length; r++) { var t = pObj.cube.r[r]; rawN += Number(t[off+1])||0; rawM += Number(t[off+2])||0; rawD += Number(t[off+3])||0; }
        var scN = (gt.net > 0 && rawN > 0 && Math.abs(rawN - gt.net) > Math.max(50, gt.net * 0.02)) ? (gt.net / rawN) : 1;
        var scM = (gt.mrp > 0 && rawM > 0 && Math.abs(rawM - gt.mrp) > Math.max(50, gt.mrp * 0.02)) ? (gt.mrp / rawM) : 1;
        var scD = (gt.disc > 0 && rawD > 0 && Math.abs(rawD - gt.disc) > Math.max(50, gt.disc * 0.02)) ? (gt.disc / rawD) : 1;
        for (var r2 = 0; r2 < pObj.cube.r.length; r2++) {
          var t2 = pObj.cube.r[r2], k1 = v1d[t2[1 + ci1]] || '(BLANK)';
          if (hasFilter && !filterItemsSet.has(normUp(k1))) continue;
          var rk = k1;
          if (hasSplit && v2d) { var k2 = v2d[t2[1 + ci2]] || '(BLANK)'; rk = (hasFilter && filterItemsSet.size === 1) ? k2 : (k1 + ' • ' + k2); }
          if (!out[rk]) out[rk] = { qty: 0, net: 0, mrp: 0, disc: 0 };
          out[rk].qty += Number(t2[off]) || 0; out[rk].net += (Number(t2[off+1]) || 0) * scN;
          out[rk].mrp += (Number(t2[off+2]) || 0) * scM; out[rk].disc += (Number(t2[off+3]) || 0) * scD;
        }
        if (Object.keys(out).length > 0) return out;
      }
    }
    if (pObj.attributes) {
      var ak = Object.keys(pObj.attributes).find(function(k) { return normUp(k) === normUp(primaryHdr); });
      var aObj = ak ? pObj.attributes[ak] : null;
      if (aObj && aObj.totalsMetrics) {
        Object.keys(aObj.totalsMetrics).forEach(function(vn) {
          if (hasFilter && !filterItemsSet.has(normUp(vn))) return;
          var a = aObj.totalsMetrics[vn];
          if (Array.isArray(a)) out[vn] = { qty: Number(a[0])||0, net: Number(a[1])||0, mrp: Number(a[2])||0, disc: Number(a[3])||0 };
        });
        return out;
      }
      if (aObj && aObj.totals) {
        var sQ = 0; Object.keys(aObj.totals).forEach(function(vn) { sQ += Number(aObj.totals[vn]) || 0; });
        Object.keys(aObj.totals).forEach(function(vn) {
          if (hasFilter && !filterItemsSet.has(normUp(vn))) return;
          var q = Number(aObj.totals[vn]) || 0; if (!q) return;
          var rt = sQ > 0 ? (q / sQ) : 0;
          out[vn] = { qty: q, net: (Number(gt.net)||0)*rt, mrp: (Number(gt.mrp)||0)*rt, disc: (Number(gt.disc)||0)*rt };
        });
      }
    }
    return out;
  }
  function getBrandWideTillRatioOv(pk, pObj, maxDay) {
    if (!pObj || !maxDay || maxDay >= 31 || OV.dataType === 'STOCK') return null;
    var pm = parseMon(pk); if (!pm || !pObj.daily || !Array.isArray(pObj.daily.r)) return null;
    var ym = pm.year + '-' + pad2(pm.monNum) + '-', tQ = 0, tN = 0, tM = 0, tD = 0, hit = false;
    for (var i = 0; i < pObj.daily.r.length; i++) {
      var dr = pObj.daily.r[i], iso = String(dr[0] || '');
      if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
      hit = true;
      var dd = parseInt(iso.slice(8, 10), 10);
      if (dd >= 1 && dd <= maxDay) { tQ += Number(dr[2])||0; tN += Number(dr[3])||0; tM += Number(dr[4])||0; tD += Number(dr[5])||0; }
    }
    if (!hit) return null;
    var gt = pObj.grandTotal || pObj.summary || { qty: 0, net: 0, mrp: 0, disc: 0 };
    return { scQ: gt.qty>0?(tQ/gt.qty):0, scN: gt.net>0?(tN/gt.net):0, scM: gt.mrp>0?(tM/gt.mrp):0, scD: gt.disc>0?(tD/gt.disc):0 };
  }
  function mergePeriodsOv(ds, keys, primaryHdr, filterSet, splitHdr, cutDayByKey) {
    var merged = {};
    for (var i = 0; i < keys.length; i++) {
      var pk = keys[i], pObj = ds[pk]; if (!pObj) continue;
      var part = extractBrandWideBreakdownOv(pObj, primaryHdr, filterSet, splitHdr);
      var sc = getBrandWideTillRatioOv(pk, pObj, (cutDayByKey && cutDayByKey[pk]) ? cutDayByKey[pk] : 0) || { scQ: 1, scN: 1, scM: 1, scD: 1 };
      Object.keys(part).forEach(function(vn) {
        if (!merged[vn]) merged[vn] = { qty: 0, net: 0, mrp: 0, disc: 0 };
        merged[vn].qty += (Number(part[vn].qty)||0)*sc.scQ; merged[vn].net += (Number(part[vn].net)||0)*sc.scN;
        merged[vn].mrp += (Number(part[vn].mrp)||0)*sc.scM; merged[vn].disc += (Number(part[vn].disc)||0)*sc.scD;
      });
    }
    return merged;
  }

  function closeOverallModal169() {
    destroyOvCharts(); OV.open = false; OV.openMenu = '';
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (root && root.getAttribute('data-k169-overall') === '1') { root.removeAttribute('data-k169-overall'); root.innerHTML = ''; }
  }

  function renderOverallModal169() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !OV.open) return;

    var availBrands = getAvailBrands(), availTypes = getAvailTypes();
    if (availBrands.indexOf(OV.brand) === -1) OV.brand = availBrands[0];
    if (availTypes.indexOf(OV.dataType) === -1) OV.dataType = availTypes[0];

    var ds = getBrandDs(OV.dataType, OV.brand);
    var fySet = new Set();
    Object.keys(ds).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) { if (fyStart(pk.slice(9))) fySet.add(pk.slice(9)); }
      else if (parseMon(pk)) fySet.add(monToFy(pk));
    });
    var availFys = Array.from(fySet).sort(function(a, b) { return fyStart(b) - fyStart(a); });
    OV.selectedFys = OV.selectedFys.filter(function(f) { return availFys.indexOf(f) !== -1; });
    if (!OV.selectedFys.length && availFys[0]) OV.selectedFys = [availFys[0]];

    var candSet = new Set();
    OV.selectedFys.forEach(function(fy) {
      getPeriodMonthsOv(fy, OV.reportMode, OV.selectedHalves, OV.selectedQuarters).forEach(function(m) {
        if (ds[m] || ds[shiftMon(m, -1)]) candSet.add(m);
      });
    });
    var candMonths = Array.from(candSet).sort(function(a, b) {
      var pa = parseMon(a), pb = parseMon(b);
      return (pa && pb) ? ((pb.year * 100 + pb.monNum) - (pa.year * 100 + pa.monNum)) : b.localeCompare(a);
    });
    OV.selectedMonths = OV.selectedMonths.filter(function(m) { return candSet.has(m); });

    var cyKeys = OV.selectedMonths.length ? OV.selectedMonths.slice() : candMonths.slice();
    if (!cyKeys.length && OV.selectedFys.length) OV.selectedFys.forEach(function(fy) { if (ds['FULL_FY::' + fy]) cyKeys.push('FULL_FY::' + fy); });
    var tdSpec = getTillDateSpec(), cutDayByKey = {}, tillApplied = false;
    if (OV.tillDate && OV.dataType !== 'STOCK') {
      var nf = cyKeys.filter(function(k) { var pm = parseMon(k); return !pm || pm.year < tdSpec.year || (pm.year === tdSpec.year && pm.monNum <= tdSpec.monNum); });
      if (nf.length) { if (nf.length !== cyKeys.length) tillApplied = true; cyKeys = nf; }
      cyKeys.forEach(function(k) {
        var pm = parseMon(k);
        if (pm && pm.year === tdSpec.year && pm.monNum === tdSpec.monNum) {
          cutDayByKey[k] = tdSpec.cutDay; var lk = shiftMon(k, -1); if (lk) cutDayByKey[lk] = tdSpec.cutDay; tillApplied = true;
        }
      });
    }
    var lyKeys = Array.from(new Set(cyKeys.map(function(k) {
      return k.indexOf('FULL_FY::') === 0 ? ('FULL_FY::' + shiftFy(k.slice(9), -1)) : shiftMon(k, -1);
    }).filter(Boolean)));

    var availHeaders = collectAllowedHeadersOv(cyKeys.concat(lyKeys).map(function(k) { return ds[k]; }).filter(Boolean));
    if (!OV.groupHeader || availHeaders.indexOf(OV.groupHeader) === -1) { OV.groupHeader = availHeaders[0] || ''; OV.selectedItems = []; }
    if (OV.splitHeader && (availHeaders.indexOf(OV.splitHeader) === -1 || normUp(OV.splitHeader) === normUp(OV.groupHeader))) OV.splitHeader = '';

    var baseCy = OV.groupHeader ? mergePeriodsOv(ds, cyKeys, OV.groupHeader, null, '', cutDayByKey) : {};
    var baseLy = OV.groupHeader ? mergePeriodsOv(ds, lyKeys, OV.groupHeader, null, '', cutDayByKey) : {};
    var allItems = Array.from(new Set(Object.keys(baseCy).concat(Object.keys(baseLy)))).map(function(vn) {
      return { name: vn, cyQty: Math.round((baseCy[vn] && baseCy[vn].qty) || 0), cyNet: Math.round((baseCy[vn] && baseCy[vn].net) || 0) };
    }).sort(function(a, b) { return (b.cyNet - a.cyNet) || (b.cyQty - a.cyQty) || a.name.localeCompare(b.name); });

    var validUps = new Set(allItems.map(function(x) { return normUp(x.name); }));
    OV.selectedItems = OV.selectedItems.filter(function(v) { return validUps.has(normUp(v)); });
    var filterSet = OV.selectedItems.length ? new Set(OV.selectedItems.map(normUp)) : null;

    var cyMap = OV.groupHeader ? mergePeriodsOv(ds, cyKeys, OV.groupHeader, filterSet, OV.splitHeader, cutDayByKey) : {};
    var lyMap = OV.groupHeader ? mergePeriodsOv(ds, lyKeys, OV.groupHeader, filterSet, OV.splitHeader, cutDayByKey) : {};

    var rows = Array.from(new Set(Object.keys(cyMap).concat(Object.keys(lyMap)))).map(function(vn) {
      var c = cyMap[vn] || { qty: 0, net: 0, mrp: 0, disc: 0 }, l = lyMap[vn] || { qty: 0, net: 0, mrp: 0, disc: 0 };
      return { name: vn, cyQty: Math.round(c.qty), lyQty: Math.round(l.qty), cyNet: Math.round(c.net), lyNet: Math.round(l.net), cyMrp: Math.round(c.mrp), lyMrp: Math.round(l.mrp), cyDisc: Math.round(c.disc) };
    }).filter(function(r) { return r.cyQty || r.lyQty || r.cyNet || r.lyNet; })
      .sort(function(a, b) { return (b.cyNet - a.cyNet) || (b.cyQty - a.cyQty) || (b.lyNet - a.lyNet); });

    var qTbl = String(OV.tableSearch || '').trim().toLowerCase();
    var visRows = qTbl ? rows.filter(function(r) { return r.name.toLowerCase().indexOf(qTbl) !== -1; }) : rows;

    var tot = { cyQty: 0, lyQty: 0, cyNet: 0, lyNet: 0, cyMrp: 0, lyMrp: 0, cyDisc: 0 };
    visRows.forEach(function(r) { tot.cyQty += r.cyQty; tot.lyQty += r.lyQty; tot.cyNet += r.cyNet; tot.lyNet += r.lyNet; tot.cyMrp += r.cyMrp; tot.lyMrp += r.lyMrp; tot.cyDisc += r.cyDisc; });
    var totDisPct = tot.cyMrp > 0 ? ((tot.cyDisc / tot.cyMrp) * 100).toFixed(2) : '0.00';

    var modeTag = OV.reportMode === 'SEASON' ? 'Season' : 'FY';
    var pParts = [];
    if (OV.selectedFys.length) pParts.push(modeTag + ' ' + OV.selectedFys.join(', '));
    if (OV.selectedHalves.length) pParts.push(OV.selectedHalves.join('+'));
    if (OV.selectedQuarters.length) pParts.push(OV.selectedQuarters.join('+'));
    if (OV.selectedMonths.length) pParts.push(OV.selectedMonths.length === 1 ? OV.selectedMonths[0] : (OV.selectedMonths.length + ' Months'));
    var perTitle = (pParts.join(' · ') || 'Selected Period') + (OV.tillDate ? (tillApplied ? (' · Till ' + tdSpec.shortTag) : ' · Till Date') : ' · Full Period') + ' vs LY';

    var grpNice = OV.groupHeader ? formatGroupLbl(OV.groupHeader) : 'Category';
    var splitNice = OV.splitHeader ? formatGroupLbl(OV.splitHeader) : '';
    var chartHeadingLbl = (OV.selectedItems.length && OV.splitHeader) ? (OV.selectedItems.slice(0,2).join(', ') + ' ➔ ' + splitNice) : (OV.splitHeader ? (grpNice + ' × ' + splitNice) : (OV.selectedItems.length ? (grpNice + ' (' + OV.selectedItems.slice(0,2).join(', ') + ')') : grpNice));
    var tblColHdr = (OV.splitHeader && OV.selectedItems.length === 1) ? OV.splitHeader : (OV.splitHeader ? (OV.groupHeader + ' • ' + OV.splitHeader) : (OV.groupHeader || 'Item'));
    var halfDefs = OV.reportMode === 'SEASON' ? SEA_HALVES : FIN_HALVES, qtrDefs = OV.reportMode === 'SEASON' ? SEA_QTRS : FIN_QTRS;

    var itemMenuHtml = '';
    if (OV.openMenu === 'ITEM') {
      var qI = String(OV.menuSearch || '').trim().toLowerCase();
      itemMenuHtml = '<div class="k129-dd-menu" data-k169-ov-menubox="1"><div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#4c1d95;">Items (' + OV.selectedItems.length + '/' + allItems.length + ')</span><button type="button" class="k129-dd-act" data-k169-ov-clr="ITEM" style="background:#e2e8f0;color:#334155;">All</button></div><input type="text" id="k169OvMenuSearch" class="k129-dd-search" value="' + esc(OV.menuSearch) + '" placeholder="🔍 Search..."><div class="k129-dd-list">' +
        (allItems.filter(function(x) { return !qI || x.name.toLowerCase().indexOf(qI) !== -1; }).map(function(x) {
          var chk = OV.selectedItems.some(function(v) { return normUp(v) === normUp(x.name); });
          return '<label class="k129-dd-item' + (chk ? ' is-chk' : '') + '"><span style="display:inline-flex;align-items:center;gap:6px;min-width:0;overflow:hidden;"><input type="checkbox" data-k169-ov-itemchk="' + esc(x.name) + '"' + (chk ? ' checked' : '') + '><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(x.name) + '</span></span><span class="k129-dd-qty">' + (x.cyNet > 0 ? fmtShortI(x.cyNet) : fmtQ(x.cyQty)) + '</span></label>';
        }).join('') || '<div style="padding:10px;font-size:11px;color:#64748b;text-align:center;">No items</div>') + '</div></div>';
    }
    var fyMenuHtml = OV.openMenu === 'FY' ? ('<div class="k129-dd-menu" data-k169-ov-menubox="1"><div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#065f46;">Multi-Tick FY</span><span style="display:inline-flex;gap:4px;"><button type="button" class="k129-dd-act" data-k169-ov-fyact="ALL" style="background:#059669;color:#fff;">All</button><button type="button" class="k129-dd-act" data-k169-ov-fyact="CUR" style="background:#e2e8f0;color:#334155;">Latest</button></span></div><div class="k129-dd-list">' + availFys.map(function(fy) { var chk = OV.selectedFys.indexOf(fy) !== -1; return '<label class="k129-dd-item' + (chk ? ' is-chk' : '') + '"><span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-k169-ov-fychk="' + esc(fy) + '"' + (chk ? ' checked' : '') + '><span>' + modeTag + ' ' + esc(fy) + '</span></span><span class="k129-dd-qty">vs ' + esc(shiftFy(fy, -1)) + '</span></label>'; }).join('') + '</div></div>') : '';
    var halfMenuHtml = OV.openMenu === 'HALF' ? ('<div class="k129-dd-menu" data-k169-ov-menubox="1"><div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#065f46;">Half Yearly</span><button type="button" class="k129-dd-act" data-k169-ov-clr="HALF" style="background:#e2e8f0;color:#334155;">Clear</button></div><div class="k129-dd-list">' + halfDefs.map(function(h) { var chk = OV.selectedHalves.indexOf(h.id) !== -1; return '<label class="k129-dd-item' + (chk ? ' is-chk' : '') + '"><span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-k169-ov-halfchk="' + esc(h.id) + '"' + (chk ? ' checked' : '') + '><span>' + esc(h.label) + '</span></span></label>'; }).join('') + '</div></div>') : '';
    var qtrMenuHtml = OV.openMenu === 'QTR' ? ('<div class="k129-dd-menu" data-k169-ov-menubox="1"><div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#065f46;">Quarter</span><button type="button" class="k129-dd-act" data-k169-ov-clr="QTR" style="background:#e2e8f0;color:#334155;">Clear</button></div><div class="k129-dd-list">' + qtrDefs.map(function(q) { var chk = OV.selectedQuarters.indexOf(q.id) !== -1; return '<label class="k129-dd-item' + (chk ? ' is-chk' : '') + '"><span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-k169-ov-qtrchk="' + esc(q.id) + '"' + (chk ? ' checked' : '') + '><span>' + esc(q.label) + '</span></span></label>'; }).join('') + '</div></div>') : '';
    var monMenuHtml = OV.openMenu === 'MONTH' ? ('<div class="k129-dd-menu" data-k169-ov-menubox="1"><div class="k129-dd-top"><span style="font-size:11px;font-weight:900;color:#065f46;">Months (' + candMonths.length + ')</span><button type="button" class="k129-dd-act" data-k169-ov-clr="MONTH" style="background:#e2e8f0;color:#334155;">All</button></div><div class="k129-dd-list">' + candMonths.map(function(m) { var chk = OV.selectedMonths.indexOf(m) !== -1; return '<label class="k129-dd-item' + (chk ? ' is-chk' : '') + '"><span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-k169-ov-monchk="' + esc(m) + '"' + (chk ? ' checked' : '') + '><span>' + esc(m) + '</span></span><span class="k129-dd-qty">vs ' + esc(shiftMon(m, -1)) + '</span></label>'; }).join('') + '</div></div>') : '';

    var tblRowsHtml = visRows.map(function(r, idx) {
      var vs = tot.cyNet > 0 ? ((r.cyNet / tot.cyNet) * 100).toFixed(1) : '0.0';
      var qs = tot.cyQty > 0 ? ((r.cyQty / tot.cyQty) * 100).toFixed(1) : '0.0';
      var dp = r.cyMrp > 0 ? ((r.cyDisc / r.cyMrp) * 100).toFixed(2) : '0.00';
      var uV = (r.cyNet > 0 || r.lyNet > 0);
      return '<tr><td>' + (idx + 1) + '</td><td><b>' + esc(r.name) + '</b></td><td class="num" style="color:#0284c7;"><b>' + fmtI(r.cyNet) + '</b></td><td class="ly-td">' + fmtI(r.lyNet) + '</td><td class="num">' + growthBadge(r.cyNet, r.lyNet) + '</td><td style="text-align:center;">' + trendPillHtml(uV ? r.cyNet : r.cyQty, uV ? r.lyNet : r.lyQty) + '</td><td class="num" style="color:#6d28d9;font-weight:700;">' + vs + '%</td><td class="num"><b>' + fmtQ(r.cyQty) + '</b></td><td class="ly-td">' + fmtQ(r.lyQty) + '</td><td class="num">' + growthBadge(r.cyQty, r.lyQty) + '</td><td class="num" style="color:#0f766e;font-weight:700;">' + qs + '%</td><td class="num">' + fmtI(r.cyMrp) + '</td><td class="ly-td">' + fmtI(r.lyMrp) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + dp + '%</td></tr>';
    }).join('');
    var totRowHtml = '<tr class="total-row"><td>Σ</td><td>TOTAL (' + visRows.length + ' Items)</td><td class="num" style="color:#0369a1;">' + fmtI(tot.cyNet) + '</td><td class="num">' + fmtI(tot.lyNet) + '</td><td class="num">' + growthBadge(tot.cyNet, tot.lyNet) + '</td><td style="text-align:center;">' + trendPillHtml(tot.cyNet, tot.lyNet) + '</td><td class="num">100.0%</td><td class="num">' + fmtQ(tot.cyQty) + '</td><td class="num">' + fmtQ(tot.lyQty) + '</td><td class="num">' + growthBadge(tot.cyQty, tot.lyQty) + '</td><td class="num">100.0%</td><td class="num">' + fmtI(tot.cyMrp) + '</td><td class="num">' + fmtI(tot.lyMrp) + '</td><td class="num" style="color:#dc2626;">' + totDisPct + '%</td></tr>';

    function chartCardHtml(titleTxt, cid) {
      return '<div class="k97-chart-box"><div class="k103-chart-head"><div class="k97-chart-title">' + titleTxt + '</div><button type="button" class="k103-exp-btn" data-k103-exp-canvas="' + cid + '" data-k103-exp-title="' + esc(titleTxt.replace(/<[^>]+>/g, '')) + '">⛶ Expand</button></div><div class="k97-canvas-wrap"><canvas id="' + cid + '"></canvas></div></div>';
    }

    var activeId = document.activeElement ? document.activeElement.id : '';
    var caret = (activeId === 'k169OvTblSearch' || activeId === 'k169OvMenuSearch') ? (document.activeElement.selectionStart || 0) : -1;

    root.setAttribute('data-k169-overall', '1');
    root.innerHTML =
      '<div class="fs-modal-backdrop" data-k169-ov-backdrop="1"><div class="fs-modal-card">' +
        '<div class="fs-modal-head">' +
          '<div class="k129-head-left"><div style="font-size:17px;font-weight:900;">📊 Category Sale Analytics — 🌐 ALL PARTIES (OVERALL) - (' + esc(OV.brand) + ')</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px;">Brand: <b style="color:#fff;">' + esc(OV.brand) + '</b> | Data: <b style="color:#fde68a;">' + esc(TYPE_LABELS[OV.dataType] || OV.dataType) + '</b> | Period: <b style="color:#6ee7b7;">' + esc(perTitle) + '</b></div></div>' +
          '<div class="k129-head-mid"><div class="k129-pill-grp"><span class="k129-grp-lbl">Brand:</span>' + availBrands.map(function(b) { return '<button type="button" class="k129-h-btn' + (b === OV.brand ? ' is-brand-on' : '') + '" data-k169-ov-brand="' + esc(b) + '">' + esc(b) + '</button>'; }).join('') + '</div><span class="k129-vdiv"></span><div class="k129-pill-grp"><span class="k129-grp-lbl">Type:</span>' + availTypes.map(function(dt) { return '<button type="button" class="k129-h-btn' + (dt === OV.dataType ? ' is-type-on' : '') + '" data-k169-ov-dtype="' + esc(dt) + '">' + esc(TYPE_LABELS[dt] || dt) + '</button>'; }).join('') + '</div></div>' +
          '<button type="button" data-k169-ov-close="1" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;flex-shrink:0;">✖ Close</button>' +
        '</div>' +
        '<div class="k129-ctrl-bar">' +
          '<div class="k129-ctrl-row">' +
            '<span class="k129-ctrl-lbl">📊 Group:</span><select id="k169OvGroupSel" class="k129-sel">' + availHeaders.map(function(h) { return '<option value="' + esc(h) + '"' + (h === OV.groupHeader ? ' selected' : '') + '>' + esc(formatGroupLbl(h)) + '</option>'; }).join('') + '</select>' +
            '<div class="k129-dd-wrap"><button type="button" class="k129-dd-btn' + (OV.selectedItems.length ? ' is-item-on' : '') + '" data-k169-ov-menu="ITEM">🏷️ ' + (OV.selectedItems.length ? (OV.selectedItems.length === 1 ? esc(OV.selectedItems[0]) : (OV.selectedItems.length + ' Items')) : ('All Items (' + allItems.length + ')')) + ' ▾</button>' + itemMenuHtml + '</div>' +
            '<span class="k129-ctrl-lbl">🔀 Detail / Split By:</span><select id="k169OvSplitSel" class="k129-sel is-split"><option value="">— None (Same Group) —</option>' + availHeaders.filter(function(h) { return normUp(h) !== normUp(OV.groupHeader); }).map(function(h) { return '<option value="' + esc(h) + '"' + (h === OV.splitHeader ? ' selected' : '') + '>' + esc(formatGroupLbl(h)) + '</option>'; }).join('') + '</select>' +
            '<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:8px;background:#ecfdf5;border:1.5px solid #10b981;color:#065f46;font-size:11.5px;font-weight:900;">🌐 Scope: ALL PARTIES (Overall)</span>' +
            ((OV.selectedItems.length || OV.splitHeader) ? '<button type="button" class="k129-reset-chip" data-k169-ov-reset="1">✖ Reset Filter</button>' : '') +
          '</div>' +
          '<div class="k129-ctrl-row">' +
            '<span class="k129-ctrl-lbl">🗓️ Period:</span><select id="k169OvModeSel" class="k129-sel is-mode"><option value="FINANCIAL"' + (OV.reportMode === 'FINANCIAL' ? ' selected' : '') + '>📊 Financial Report</option><option value="SEASON"' + (OV.reportMode === 'SEASON' ? ' selected' : '') + '>🌤️ Season Report</option></select>' +
            '<div class="k129-dd-wrap"><button type="button" class="k129-dd-btn is-active" data-k169-ov-menu="FY">🗓️ FY: ' + (OV.selectedFys.length === 1 ? esc(OV.selectedFys[0]) : (OV.selectedFys.length + ' Ticked')) + ' ▾</button>' + fyMenuHtml + '</div>' +
            '<div class="k129-dd-wrap"><button type="button" class="k129-dd-btn' + (OV.selectedHalves.length ? ' is-active' : '') + '" data-k169-ov-menu="HALF">' + (OV.selectedHalves.length ? ('🌗 ' + esc(OV.selectedHalves.join(', '))) : '🌗 Half Yearly: All') + ' ▾</button>' + halfMenuHtml + '</div>' +
            '<div class="k129-dd-wrap"><button type="button" class="k129-dd-btn' + (OV.selectedQuarters.length ? ' is-active' : '') + '" data-k169-ov-menu="QTR">' + (OV.selectedQuarters.length ? ('📆 ' + esc(OV.selectedQuarters.join(', '))) : '📆 Quarter: All') + ' ▾</button>' + qtrMenuHtml + '</div>' +
            '<div class="k129-dd-wrap"><button type="button" class="k129-dd-btn' + (OV.selectedMonths.length ? ' is-active' : '') + '" data-k169-ov-menu="MONTH">' + (OV.selectedMonths.length ? ('📅 ' + (OV.selectedMonths.length === 1 ? esc(OV.selectedMonths[0]) : (OV.selectedMonths.length + ' Months'))) : ('📅 Month: All (' + candMonths.length + ')')) + ' ▾</button>' + monMenuHtml + '</div>' +
            '<label class="k129-till-btn' + (OV.tillDate ? ' is-on' : '') + '"><input type="checkbox" id="k169OvTillChk"' + (OV.tillDate ? ' checked' : '') + '><span>' + (OV.tillDate ? ('Till Date (' + esc(tdSpec.shortTag) + ')') : 'Till Date (Full Data)') + '</span></label>' +
            '<span class="k129-period-tag">Active: ' + esc(perTitle) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="fs-modal-body">' +
          (!visRows.length
            ? '<div style="background:#fff;border:1.5px solid #cbd5e1;border-radius:12px;padding:34px;text-align:center;color:#64748b;font-weight:800;">Is selection mein koi overall data nahi mila.</div>'
            : ('<div class="k97-kpi-strip">' +
                '<div class="k97-kpi-card"><div class="k97-kpi-lbl">💰 CY OVERALL VALUE</div><div class="k97-kpi-val" style="color:#38bdf8;">' + fmtI(tot.cyNet) + '</div><div class="k97-kpi-sub"><span>LY: ' + fmtI(tot.lyNet) + '</span>' + growthBadge(tot.cyNet, tot.lyNet) + '</div></div>' +
                '<div class="k97-kpi-card"><div class="k97-kpi-lbl">📦 CY OVERALL QTY</div><div class="k97-kpi-val" style="color:#34d399;">' + fmtQ(tot.cyQty) + ' Pcs</div><div class="k97-kpi-sub"><span>LY: ' + fmtQ(tot.lyQty) + '</span>' + growthBadge(tot.cyQty, tot.lyQty) + '</div></div>' +
                '<div class="k97-kpi-card"><div class="k97-kpi-lbl">🏷️ CY MRP &amp; DISCOUNT</div><div class="k97-kpi-val" style="color:#fbbf24;">' + fmtI(tot.cyMrp) + '</div><div class="k97-kpi-sub"><span>Disc: ' + fmtI(tot.cyDisc) + ' (' + totDisPct + '%)</span></div></div>' +
                '<div class="k97-kpi-card"><div class="k97-kpi-lbl">🧩 ACTIVE ITEMS</div><div class="k97-kpi-val" style="color:#c4b5fd;">' + visRows.filter(function(x) { return x.cyQty > 0; }).length + ' / ' + visRows.length + '</div><div class="k97-kpi-sub">View: ' + esc(tblColHdr) + '</div></div>' +
              '</div>' +
              '<div class="k97-charts-grid">' +
                chartCardHtml('📊 1. ' + esc(chartHeadingLbl) + ' — CY vs LY Value (₹)', 'k97ChartValBar') +
                chartCardHtml('📦 2. ' + esc(chartHeadingLbl) + ' — CY vs LY Quantity (Pcs)', 'k97ChartQtyBar') +
                chartCardHtml('🍩 3. ' + esc(chartHeadingLbl) + ' — Share % (Top Selling)', 'k97ChartSharePie') +
                chartCardHtml('📈 4. ' + esc(chartHeadingLbl) + ' — Growth % vs Last Year', 'k97ChartGrowthBar') +
              '</div>' +
              '<div class="k129-tbl-card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;"><div style="font-size:13.5px;font-weight:900;color:#0f172a;">📋 Detailed Overall ' + esc(chartHeadingLbl) + ' Breakdown (' + visRows.length + ' Rows)</div><input type="text" id="k169OvTblSearch" value="' + esc(OV.tableSearch) + '" placeholder="🔍 Search in table..." style="padding:6px 10px;border:1.5px solid #94a3b8;border-radius:7px;font-size:12px;width:230px;"></div><div class="table-scroll" style="max-height:420px;"><table><thead><tr><th>#</th><th>' + esc(tblColHdr) + '</th><th class="num">CY Value (₹)</th><th class="ly-th">LY Value (₹)</th><th class="ly-th">Val Gr %</th><th style="text-align:center;">Growth / De-Growth</th><th class="num">Val Share %</th><th class="num">CY Qty</th><th class="ly-th">LY Qty</th><th class="ly-th">Qty Gr %</th><th class="num">Qty Share %</th><th class="num">CY MRP</th><th class="ly-th">LY MRP</th><th class="num">CY Dis %</th></tr></thead><tbody>' + totRowHtml + tblRowsHtml + '</tbody></table></div></div>')) +
        '</div>' +
      '</div></div>';

    if (visRows.length > 0 && typeof window.Chart !== 'undefined') {
      setTimeout(function() {
        destroyOvCharts(); installSafeChartEngineAndRedBox169();
        var top = visRows.slice(0, 10), labels = top.map(function(r) { return r.name.length > 20 ? (r.name.slice(0, 20) + '…') : r.name; });
        var pal = ['#4f46e5','#10b981','#0ea5e9','#f59e0b','#ec4899','#8b5cf6','#14b8a6','#f97316','#06b6d4','#84cc16'];
        var c1 = document.getElementById('k97ChartValBar');
        if (c1) OV_CHARTS.push(new window.Chart(c1.getContext('2d'), {
          type: 'bar',
          data: { labels: labels.concat(['TOTAL']), datasets: [
            { label: 'CY Value (₹)', data: top.map(function(r) { return r.cyNet; }).concat([tot.cyNet]), backgroundColor: 'rgba(79,70,229,0.88)', borderRadius: 5 },
            { label: 'LY Value (₹)', data: top.map(function(r) { return r.lyNet; }).concat([tot.lyNet]), backgroundColor: 'rgba(16,185,129,0.72)', borderRadius: 5 }
          ]},
          options: { responsive: true, maintainAspectRatio: false, animation: false, layout: { padding: { top: 36, right: 14, bottom: 0, left: 0 } }, plugins: { legend: { position: 'top' }, tooltip: { callbacks: { label: function(ctx) { return ctx.dataset.label + ': ' + fmtI(ctx.parsed.y); } } } }, scales: { y: { beginAtZero: true, ticks: { callback: function(v) { return fmtShortI(v); } } } } }
        }));
        var c2 = document.getElementById('k97ChartQtyBar');
        if (c2) OV_CHARTS.push(new window.Chart(c2.getContext('2d'), {
          type: 'bar',
          data: { labels: labels.concat(['TOTAL']), datasets: [
            { label: 'CY Qty', data: top.map(function(r) { return r.cyQty; }).concat([tot.cyQty]), backgroundColor: 'rgba(14,165,233,0.88)', borderRadius: 5 },
            { label: 'LY Qty', data: top.map(function(r) { return r.lyQty; }).concat([tot.lyQty]), backgroundColor: 'rgba(245,158,11,0.75)', borderRadius: 5 }
          ]},
          options: { responsive: true, maintainAspectRatio: false, animation: false, layout: { padding: { top: 36, right: 14, bottom: 0, left: 0 } }, plugins: { legend: { position: 'top' }, tooltip: { callbacks: { label: function(ctx) { return ctx.dataset.label + ': ' + fmtQ(ctx.parsed.y) + ' Pcs'; } } } }, scales: { y: { beginAtZero: true, ticks: { callback: function(v) { return fmtQ(v); } } } } }
        }));
        var c3 = document.getElementById('k97ChartSharePie');
        if (c3) {
          var pSrc = visRows.filter(function(r) { return r.cyNet > 0 || r.cyQty > 0; }), useN = pSrc.some(function(r) { return r.cyNet > 0; }), tp = pSrc.slice(0, 8);
          if (pSrc.length > 8) tp = tp.concat([{ name: 'OTHERS', cyNet: pSrc.slice(8).reduce(function(a, x) { return a + x.cyNet; }, 0), cyQty: pSrc.slice(8).reduce(function(a, x) { return a + x.cyQty; }, 0) }]);
          var sumP = tp.reduce(function(a, x) { return a + (useN ? x.cyNet : x.cyQty); }, 0) || 1;
          OV_CHARTS.push(new window.Chart(c3.getContext('2d'), {
            type: 'doughnut',
            data: { labels: tp.map(function(x) { var v = useN ? x.cyNet : x.cyQty; return x.name + ' (' + ((v / sumP) * 100).toFixed(1) + '%)'; }), datasets: [{ data: tp.map(function(x) { return useN ? x.cyNet : x.cyQty; }), backgroundColor: pal, borderColor: '#fff', borderWidth: 2 }] },
            options: { responsive: true, maintainAspectRatio: false, animation: false, cutout: '54%', plugins: { legend: { position: 'right', labels: { boxWidth: 11, font: { size: 10.5, weight: '700' } } }, tooltip: { callbacks: { label: function(ctx) { return ctx.label + ': ' + (useN ? fmtI(ctx.parsed) : (fmtQ(ctx.parsed) + ' Pcs')); } } } } }
          }));
        }
        var c4 = document.getElementById('k97ChartGrowthBar');
        if (c4) {
          var gRows = top.map(function(r) { var uV = (r.lyNet > 0 || r.cyNet > 0), c = uV ? r.cyNet : r.cyQty, l = uV ? r.lyNet : r.lyQty; return { name: r.name.length > 20 ? (r.name.slice(0, 20) + '…') : r.name, pct: l > 0 ? Number((((c - l) / l) * 100).toFixed(1)) : (c > 0 ? 100 : 0), isNew: (l <= 0 && c > 0) }; });
          OV_CHARTS.push(new window.Chart(c4.getContext('2d'), {
            type: 'bar',
            data: { labels: gRows.map(function(x) { return x.name; }), datasets: [{ label: 'Growth % vs LY', data: gRows.map(function(x) { return x.pct; }), backgroundColor: gRows.map(function(x) { return x.isNew ? '#0ea5e9' : (x.pct >= 0 ? '#10b981' : '#ef4444'); }), borderRadius: 5 }] },
            options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, animation: false, layout: { padding: { top: 8, bottom: 8, left: 46, right: 56 } }, plugins: { legend: { display: false } }, scales: { x: { ticks: { callback: function(v) { return v + '%'; } } } } }
          }));
        }
        if (typeof window._kritoMountFifthGraphV16169B === 'function') window._kritoMountFifthGraphV16169B();
      }, 20);
    }

    if (caret >= 0 && activeId) { var elF = document.getElementById(activeId); if (elF) { elF.focus(); try { elF.setSelectionRange(caret, caret); } catch (e) {} } }
  }

  function openOverallModal169() {
    if (typeof window.closeCatSaleModalV1697 === 'function') { try { window.closeCatSaleModalV1697(); } catch (e) {} }
    var initMonth = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
    OV.open = true;
    OV.brand = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    OV.dataType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
    OV.groupHeader = ''; OV.selectedItems = []; OV.splitHeader = ''; OV.reportMode = 'FINANCIAL';
    OV.selectedHalves = []; OV.selectedQuarters = []; OV.tillDate = true; OV.openMenu = ''; OV.menuSearch = ''; OV.tableSearch = '';
    if (initMonth.indexOf('FULL_FY::') === 0) { OV.selectedFys = [initMonth.slice(9)]; OV.selectedMonths = []; }
    else if (parseMon(initMonth)) { OV.selectedFys = [monToFy(initMonth)]; OV.selectedMonths = [initMonth]; }
    else { OV.selectedFys = []; OV.selectedMonths = []; }
    renderOverallModal169();
  }

  window.addEventListener('click', function(ev) {
    var t = ev.target; if (!t || !t.closest) return;
    if (t.closest('[data-k169-open-overall="1"]')) { ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation(); openOverallModal169(); return; }
    if (!OV.open) return;
    if (t.closest('[data-k103-exp-canvas]') || t.closest('#k169FifthGraphCard') || t.closest('#k169ExpModalRoot')) return;
    if (t.closest('[data-k169-ov-close="1"]') || t.getAttribute('data-k169-ov-backdrop') === '1') { ev.preventDefault(); ev.stopPropagation(); closeOverallModal169(); return; }
    var bBtn = t.closest('[data-k169-ov-brand]'); if (bBtn) { ev.preventDefault(); ev.stopPropagation(); OV.brand = bBtn.getAttribute('data-k169-ov-brand'); OV.openMenu = ''; renderOverallModal169(); return; }
    var dBtn = t.closest('[data-k169-ov-dtype]'); if (dBtn) { ev.preventDefault(); ev.stopPropagation(); OV.dataType = dBtn.getAttribute('data-k169-ov-dtype'); OV.openMenu = ''; renderOverallModal169(); return; }
    var mBtn = t.closest('[data-k169-ov-menu]'); if (mBtn) { ev.preventDefault(); ev.stopPropagation(); var mk = mBtn.getAttribute('data-k169-ov-menu'); OV.openMenu = (OV.openMenu === mk) ? '' : mk; OV.menuSearch = ''; renderOverallModal169(); return; }
    if (t.closest('[data-k169-ov-reset="1"]')) { ev.preventDefault(); ev.stopPropagation(); OV.selectedItems = []; OV.splitHeader = ''; OV.openMenu = ''; renderOverallModal169(); return; }
    var clr = t.closest('[data-k169-ov-clr]');
    if (clr) {
      ev.preventDefault(); ev.stopPropagation(); var ck = clr.getAttribute('data-k169-ov-clr');
      if (ck === 'ITEM') OV.selectedItems = []; else if (ck === 'HALF') { OV.selectedHalves = []; OV.selectedMonths = []; } else if (ck === 'QTR') { OV.selectedQuarters = []; OV.selectedMonths = []; } else if (ck === 'MONTH') OV.selectedMonths = [];
      renderOverallModal169(); return;
    }
    var fyAct = t.closest('[data-k169-ov-fyact]');
    if (fyAct) {
      ev.preventDefault(); ev.stopPropagation();
      var ds = getBrandDs(OV.dataType, OV.brand), fSet = new Set();
      Object.keys(ds).forEach(function(pk) { if (parseMon(pk)) fSet.add(monToFy(pk)); });
      var fArr = Array.from(fSet).sort(function(a, b) { return fyStart(b) - fyStart(a); });
      OV.selectedFys = (fyAct.getAttribute('data-k169-ov-fyact') === 'ALL') ? fArr : (fArr[0] ? [fArr[0]] : []);
      OV.selectedMonths = []; renderOverallModal169(); return;
    }
    if (OV.openMenu && !t.closest('[data-k169-ov-menubox="1"]')) { OV.openMenu = ''; renderOverallModal169(); }
  }, true);

  document.addEventListener('change', function(ev) {
    if (!OV.open || !ev.target) return;
    var el = ev.target;
    if (el.id === 'k169OvTillChk') { ev.stopPropagation(); OV.tillDate = !!el.checked; OV.openMenu = ''; renderOverallModal169(); return; }
    if (el.id === 'k169OvGroupSel') { ev.stopPropagation(); OV.groupHeader = el.value || ''; OV.selectedItems = []; if (normUp(OV.splitHeader) === normUp(OV.groupHeader)) OV.splitHeader = ''; renderOverallModal169(); return; }
    if (el.id === 'k169OvSplitSel') { ev.stopPropagation(); OV.splitHeader = el.value || ''; renderOverallModal169(); return; }
    if (el.id === 'k169OvModeSel') { ev.stopPropagation(); OV.reportMode = el.value || 'FINANCIAL'; OV.selectedHalves = []; OV.selectedQuarters = []; OV.selectedMonths = []; renderOverallModal169(); return; }
    var iv = el.getAttribute('data-k169-ov-itemchk'); if (iv !== null) { ev.stopPropagation(); var s = new Set(OV.selectedItems); if (el.checked) s.add(iv); else s.delete(iv); OV.selectedItems = Array.from(s); renderOverallModal169(); return; }
    var fv = el.getAttribute('data-k169-ov-fychk'); if (fv !== null) { ev.stopPropagation(); var sf = new Set(OV.selectedFys); if (el.checked) sf.add(fv); else if (sf.size > 1) sf.delete(fv); OV.selectedFys = Array.from(sf); OV.selectedMonths = []; renderOverallModal169(); return; }
    var hv = el.getAttribute('data-k169-ov-halfchk'); if (hv !== null) { ev.stopPropagation(); var sh = new Set(OV.selectedHalves); if (el.checked) sh.add(hv); else sh.delete(hv); OV.selectedHalves = Array.from(sh); OV.selectedQuarters = []; OV.selectedMonths = []; renderOverallModal169(); return; }
    var qv = el.getAttribute('data-k169-ov-qtrchk'); if (qv !== null) { ev.stopPropagation(); var sq = new Set(OV.selectedQuarters); if (el.checked) sq.add(qv); else sq.delete(qv); OV.selectedQuarters = Array.from(sq); OV.selectedMonths = []; renderOverallModal169(); return; }
    var mv = el.getAttribute('data-k169-ov-monchk'); if (mv !== null) { ev.stopPropagation(); var sm = new Set(OV.selectedMonths); if (el.checked) sm.add(mv); else sm.delete(mv); OV.selectedMonths = Array.from(sm); renderOverallModal169(); return; }
  }, true);

  document.addEventListener('input', function(ev) {
    if (!OV.open || !ev.target) return;
    if (ev.target.id === 'k169OvTblSearch') { ev.stopPropagation(); OV.tableSearch = ev.target.value || ''; renderOverallModal169(); }
    else if (ev.target.id === 'k169OvMenuSearch') { ev.stopPropagation(); OV.menuSearch = ev.target.value || ''; renderOverallModal169(); }
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && OV.open) {
      var exp1 = document.getElementById('kritoCatChartExpandRootV16103'), exp2 = document.getElementById('k169ExpModalRoot');
      if ((exp1 && exp1.classList.contains('is-open')) || (exp2 && exp2.classList.contains('is-open'))) return;
      if (OV.openMenu) { OV.openMenu = ''; renderOverallModal169(); } else closeOverallModal169();
    }
  });

  function runSync169A() {
    installSafeChartEngineAndRedBox169();
    injectOverallCatBtnInTotalRow169();
    injectJumpToOverallInPartyMenu169();
    injectTotalBarIntoTopTwoCharts169();
    if (!document.hidden) healVisibleCharts169();
  }

  var obsDone169A = false;
  function attachModalObs169A() {
    if (obsDone169A) return;
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || typeof MutationObserver !== 'function') return;
    obsDone169A = true;
    new MutationObserver(function() {
      setTimeout(injectTotalBarIntoTopTwoCharts169, 65);
      setTimeout(injectTotalBarIntoTopTwoCharts169, 180);
      setTimeout(injectJumpToOverallInPartyMenu169, 30);
    }).observe(root, { childList: true, subtree: false });
  }

  installSafeChartEngineAndRedBox169();
  attachModalObs169A();
  setTimeout(attachModalObs169A, 600);
  setTimeout(runSync169A, 450);
  window.addEventListener('load', function() { setTimeout(runSync169A, 550); });
  if (typeof window.renderApp === 'function' && !window.renderApp._v16169A) {
    var origR = window.renderApp;
    window.renderApp = renderApp = function() {
      var res = origR.apply(this, arguments);
      setTimeout(injectOverallCatBtnInTotalRow169, 90);
      setTimeout(injectOverallCatBtnInTotalRow169, 320);
      return res;
    };
    window.renderApp._v16169A = true;
  }
  setInterval(runSync169A, 1200);
})();

/* ===== BLOCK S114_installKritoFifthTrendGraphPart2V16169B ===== */
(function installKritoFifthTrendGraphPart2V16169B() {
  if (window._kritoV16169BPart2Installed) return;
  window._kritoV16169BPart2Installed = true;

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MON_UP = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  var FIN_HALVES = [
    { id: 'H1', label: 'H1 (Apr–Sep)', months: ['APR','MAY','JUN','JUL','AUG','SEP'] },
    { id: 'H2', label: 'H2 (Oct–Mar)', months: ['OCT','NOV','DEC','JAN','FEB','MAR'] }
  ];
  var FIN_QTRS = [
    { id: 'Q1', label: 'Q1 (Apr–Jun)', months: ['APR','MAY','JUN'] },
    { id: 'Q2', label: 'Q2 (Jul–Sep)', months: ['JUL','AUG','SEP'] },
    { id: 'Q3', label: 'Q3 (Oct–Dec)', months: ['OCT','NOV','DEC'] },
    { id: 'Q4', label: 'Q4 (Jan–Mar)', months: ['JAN','FEB','MAR'] }
  ];
  var SEA_HALVES = [
    { id: 'H1', label: 'H1 (Mar–Aug)', months: ['MAR','APR','MAY','JUN','JUL','AUG'] },
    { id: 'H2', label: 'H2 (Sep–Feb)', months: ['SEP','OCT','NOV','DEC','JAN','FEB'] }
  ];
  var SEA_QTRS = [
    { id: 'Q1', label: 'Q1 (Feb–Apr)', months: ['FEB','MAR','APR'] },
    { id: 'Q2', label: 'Q2 (May–Jul)', months: ['MAY','JUN','JUL'] },
    { id: 'Q3', label: 'Q3 (Aug–Oct)', months: ['AUG','SEP','OCT'] },
    { id: 'Q4', label: 'Q4 (Nov–Jan)', months: ['NOV','DEC','JAN'] }
  ];

  var EXTRA_YR_COLORS = [
    { bg: 'rgba(245,158,11,0.85)', txt: '#92400e' },
    { bg: 'rgba(236,72,153,0.84)', txt: '#9d174d' },
    { bg: 'rgba(6,182,212,0.85)',  txt: '#155e75' },
    { bg: 'rgba(139,92,246,0.84)', txt: '#5b21b6' },
    { bg: 'rgba(249,115,22,0.85)', txt: '#9a3412' }
  ];

  if (!document.getElementById('kritoV16169BPart2Css')) {
    var st = document.createElement('style');
    st.id = 'kritoV16169BPart2Css';
    st.textContent = [
      '#k169FifthGraphCard{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;box-shadow:0 4px 14px rgba(15,23,42,0.05);}',
      '.k169-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}',
      '.k169-title-wrap{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
      '.k169-title{font-size:13px;font-weight:900;color:#1e293b;}',
      '.k169-sub-pill{font-size:10.5px;font-weight:800;color:#0f766e;background:#f0fdfa;border:1px solid #99f6e4;padding:2px 8px;border-radius:99px;white-space:nowrap;}',
      '.k169-ctrl-wrap{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '.k169-pill-grp{display:inline-flex;align-items:center;background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:8px;padding:2px;gap:2px;flex-wrap:wrap;}',
      '.k169-pill{border:none;background:transparent;color:#475569;padding:4px 9px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
      '.k169-pill:hover{background:#e2e8f0;color:#0f172a;}',
      '.k169-pill.is-on{background:linear-gradient(135deg,#4f46e5,#6366f1);color:#ffffff;box-shadow:0 2px 6px rgba(79,70,229,0.32);}',
      '.k169-pill.is-metric-on{background:linear-gradient(135deg,#059669,#10b981);color:#ffffff;box-shadow:0 2px 6px rgba(16,185,129,0.3);}',
      '.k169-date-sel{padding:4px 8px;border-radius:7px;border:1.5px solid #6366f1;background:#eef2ff;color:#312e81;font-size:11px;font-weight:800;cursor:pointer;}',
      '.k169-addyr-wrap{position:relative;display:inline-block;}',
      '.k169-addyr-btn{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:8px;border:1.5px solid #d97706;background:#fffbeb;color:#92400e;font-size:11px;font-weight:900;cursor:pointer;white-space:nowrap;transition:0.15s;}',
      '.k169-addyr-btn:hover{background:#fef3c7;}',
      '.k169-addyr-btn.is-active{background:linear-gradient(135deg,#d97706,#f59e0b);color:#ffffff;border-color:#b45309;box-shadow:0 2px 6px rgba(217,119,6,0.34);}',
      '.k169-addyr-menu{position:absolute;top:calc(100% + 5px);right:0;z-index:100110;min-width:215px;background:#ffffff;border:1.5px solid #f59e0b;border-radius:10px;box-shadow:0 14px 34px rgba(15,23,42,0.22);padding:8px;display:flex;flex-direction:column;gap:5px;}',
      '.k169-addyr-top{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-bottom:5px;border-bottom:1px solid #fef3c7;font-size:11px;font-weight:900;color:#92400e;}',
      '.k169-addyr-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 7px;border-radius:6px;font-size:11.5px;font-weight:800;color:#1e293b;cursor:pointer;user-select:none;}',
      '.k169-addyr-item:hover{background:#fffbeb;}',
      '.k169-addyr-item.is-chk{background:#fef3c7;color:#92400e;}',
      '.k169-addyr-item input{margin:0;width:14px;height:14px;accent-color:#d97706;cursor:pointer;}',
      '.k169-canvas-wrap{position:relative;width:100%;height:275px;}',
      '.k169-empty{height:100%;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:12px;font-weight:700;text-align:center;padding:12px;}',
      '#k169ExpModalRoot{position:fixed;inset:0;z-index:100125;background:rgba(15,23,42,0.82);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:14px;}',
      '#k169ExpModalRoot.is-open{display:flex;}',
      '.k169-exp-card{width:96vw;height:90vh;background:#ffffff;border-radius:14px;border:2px solid #4f46e5;box-shadow:0 24px 60px rgba(0,0,0,0.45);display:flex;flex-direction:column;overflow:hidden;}',
      '.k169-exp-head{background:linear-gradient(135deg,#0f172a,#1e1b4b);color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}',
      '.k169-exp-body{flex:1;padding:16px;min-height:0;display:flex;flex-direction:column;}',
      '.k169-exp-canvas-wrap{position:relative;flex:1;width:100%;min-height:0;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var expRoot = document.getElementById('k169ExpModalRoot');
  if (!expRoot) {
    expRoot = document.createElement('div');
    expRoot.id = 'k169ExpModalRoot';
    document.body.appendChild(expRoot);
  }

  var S = {
    overall: false,
    party: '',
    brand: 'ARROW',
    dataType: 'TERTIARY',
    groupHeader: '',
    selectedItems: [],
    selectedUnits: [],
    reportMode: 'FINANCIAL',
    selectedFys: [],
    selectedHalves: [],
    selectedQuarters: [],
    selectedMonths: [],
    tillDate: true,
    chartMode: 'MONTH',     // Default = Month Wise
    metric: 'VAL',          // 'VAL' | 'QTY'
    dateMonthOverride: '',
    extraYears: [],         // e.g. ['2024-25', '2023-24']
    addYearMenuOpen: false
  };

  var CHART_169 = null;
  var EXP_CHART_169 = null;
  var LAST_SPEC_169 = null;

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
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(2) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + 'k';
    return sg + '₹' + Math.round(a);
  }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function daysInMon(y, m1) { return new Date(y, m1, 0).getDate(); }
  function monToFy(pk) {
    var p = parseMon(pk); if (!p) return '';
    var sy = p.monNum <= 3 ? (p.year - 1) : p.year;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftMon(pk, dy) { var p = parseMon(pk); return p ? (p.mon3 + '-' + (p.year + dy)) : ''; }
  function fyStart(fy) { var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); return m ? parseInt(m[1], 10) : 0; }
  function shiftFy(fy, dy) { var s = fyStart(fy); return s ? ((s + dy) + '-' + pad2((s + dy + 1) % 100)) : ''; }

  function mapMonthToTargetFy(monKey, baseFy, targetFy) {
    var bSy = fyStart(baseFy), tSy = fyStart(targetFy);
    if (bSy && tSy) return shiftMon(monKey, tSy - bSy);
    var pm = parseMon(monKey);
    if (!pm || !tSy) return '';
    return pm.mon3 + '-' + (pm.monNum <= 3 ? (tSy + 1) : tSy);
  }

  function getTillDateSpec() {
    var now = new Date();
    var ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    var cutDay = Math.max(1, Math.min(nd - 1, daysInMon(ny, nm)));
    return { year: ny, monNum: nm, cutDay: cutDay, curMonKey: (MON_UP[nm] || 'DEC') + '-' + ny, shortTag: cutDay + ' ' + (SHORT_MON[nm] || 'Dec') };
  }

  function getBrandDs(typeKey, brandName) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[brandName]) return ds[brandName];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brandName]) return LIVE_PAYLOAD.brands[brandName];
    } catch (e) {}
    return {};
  }

  function getAvailableFys(ds) {
    var fySet = new Set();
    Object.keys(ds || {}).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) { if (fyStart(pk.slice(9))) fySet.add(pk.slice(9)); }
      else if (parseMon(pk)) fySet.add(monToFy(pk));
    });
    return Array.from(fySet).sort(function(a, b) { return fyStart(b) - fyStart(a); });
  }

  function sortMonthsAsc(arr) {
    return arr.slice().sort(function(a, b) {
      var pa = parseMon(a), pb = parseMon(b);
      return (pa && pb) ? ((pa.year * 100 + pa.monNum) - (pb.year * 100 + pb.monNum)) : a.localeCompare(b);
    });
  }

  function getMonthsForFyHalfQtr(fy, reportMode, selH, selQ) {
    var sy = fyStart(fy);
    if (!sy) return [];
    if (reportMode === 'SEASON') {
      var fullS = ['FEB-'+sy,'MAR-'+sy,'APR-'+sy,'MAY-'+sy,'JUN-'+sy,'JUL-'+sy,'AUG-'+sy,'SEP-'+sy,'OCT-'+sy,'NOV-'+sy,'DEC-'+sy,'JAN-'+(sy+1)];
      var hL = [], qL = [];
      if (selH.indexOf('H1') !== -1) hL = hL.concat(['MAR-'+sy,'APR-'+sy,'MAY-'+sy,'JUN-'+sy,'JUL-'+sy,'AUG-'+sy]);
      if (selH.indexOf('H2') !== -1) hL = hL.concat(['SEP-'+sy,'OCT-'+sy,'NOV-'+sy,'DEC-'+sy,'JAN-'+(sy+1),'FEB-'+(sy+1)]);
      if (selQ.indexOf('Q1') !== -1) qL = qL.concat(['FEB-'+sy,'MAR-'+sy,'APR-'+sy]);
      if (selQ.indexOf('Q2') !== -1) qL = qL.concat(['MAY-'+sy,'JUN-'+sy,'JUL-'+sy]);
      if (selQ.indexOf('Q3') !== -1) qL = qL.concat(['AUG-'+sy,'SEP-'+sy,'OCT-'+sy]);
      if (selQ.indexOf('Q4') !== -1) qL = qL.concat(['NOV-'+sy,'DEC-'+sy,'JAN-'+(sy+1)]);
      if (selH.length && selQ.length) { var hs = new Set(hL); var it = qL.filter(function(m) { return hs.has(m); }); return it.length ? it : qL; }
      return selQ.length ? qL : (selH.length ? hL : fullS);
    }
    var fm = { APR:'APR-'+sy,MAY:'MAY-'+sy,JUN:'JUN-'+sy,JUL:'JUL-'+sy,AUG:'AUG-'+sy,SEP:'SEP-'+sy,OCT:'OCT-'+sy,NOV:'NOV-'+sy,DEC:'DEC-'+sy,JAN:'JAN-'+(sy+1),FEB:'FEB-'+(sy+1),MAR:'MAR-'+(sy+1) };
    var all = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];
    var aH = null, aQ = null;
    if (selH.length) { aH = new Set(); FIN_HALVES.forEach(function(h) { if (selH.indexOf(h.id) !== -1) h.months.forEach(function(m) { aH.add(m); }); }); }
    if (selQ.length) { aQ = new Set(); FIN_QTRS.forEach(function(q) { if (selQ.indexOf(q.id) !== -1) q.months.forEach(function(m) { aQ.add(m); }); }); }
    var p = all.filter(function(m) { return (aH && aQ) ? (aH.has(m) && aQ.has(m)) : (aQ ? aQ.has(m) : (aH ? aH.has(m) : true)); });
    if (!p.length && aQ) p = all.filter(function(m) { return aQ.has(m); });
    return p.map(function(m) { return fm[m]; });
  }

  function isFutureMonth(pk, tdSpec) {
    var pm = parseMon(pk);
    return !!(pm && ((pm.year > tdSpec.year) || (pm.year === tdSpec.year && pm.monNum > tdSpec.monNum)));
  }
  function monthPosInCycle(mon3, reportMode) {
    var ord = (reportMode === 'SEASON')
      ? ['FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN']
      : ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];
    return ord.indexOf(mon3);
  }
  function getCutDay(pk, tillOn, dataType, tdSpec) {
    if (!tillOn || dataType === 'STOCK') return 0;
    var pm = parseMon(pk);
    return (pm && pm.year === tdSpec.year && pm.monNum === tdSpec.monNum) ? tdSpec.cutDay : 0;
  }

  function buildUnitMatchSet(unitsArr) {
    if (!Array.isArray(unitsArr) || unitsArr.length === 0) return null;
    var uSet = new Set();
    for (var i = 0; i < unitsArr.length; i++) {
      var u = unitsArr[i];
      if (!u) continue;
      uSet.add(normUp(u));
      uSet.add(comp(u));
    }
    return uSet.size > 0 ? uSet : null;
  }

  // DATA EXTRACTORS (OVERALL + PARTY + EXACT UNIT/LOCATION)
  function getExactActuals(pObj, isOverall, partyName, unitSet) {
    var o = { qty: 0, net: 0 };
    if (!pObj) return o;
    if (isOverall) {
      var gt = pObj.grandTotal || pObj.summary;
      if (gt) return { qty: Number(gt.qty) || 0, net: Number(gt.net) || 0 };
      if (Array.isArray(pObj.stores)) {
        for (var i = 0; i < pObj.stores.length; i++) {
          o.qty += Number(pObj.stores[i].qty) || 0;
          o.net += Number(pObj.stores[i].net) || 0;
        }
      }
      return o;
    }
    if (!Array.isArray(pObj.stores)) return o;
    var pUp = normUp(partyName), pCp = comp(partyName);
    var hasUnits = !!(unitSet && unitSet.size > 0);
    for (var s = 0; s < pObj.stores.length; s++) {
      var st = pObj.stores[s];
      if (!st || !st.party) continue;
      if (normUp(st.party) !== pUp && comp(st.party) !== pCp) continue;
      if (hasUnits) {
        var subs = (Array.isArray(st.subStores) && st.subStores.length > 0)
          ? st.subStores
          : [{ store: st.party, qty: st.qty, net: st.net }];
        for (var j = 0; j < subs.length; j++) {
          var su = subs[j];
          if (su && (unitSet.has(normUp(su.store)) || unitSet.has(comp(su.store)))) {
            o.qty += Number(su.qty) || 0;
            o.net += Number(su.net) || 0;
          }
        }
      } else {
        o.qty += Number(st.qty) || 0;
        o.net += Number(st.net) || 0;
      }
    }
    return o;
  }

  function getItemFilteredActuals(pObj, grpHdr, itemSet, isOverall, partyName, unitSet) {
    if (!itemSet || itemSet.size === 0 || !grpHdr || !pObj) return null;
    var pUp = normUp(partyName), pCp = comp(partyName);
    var hasUnits = !isOverall && !!(unitSet && unitSet.size > 0);
    var fullAct = getExactActuals(pObj, isOverall, partyName, unitSet);
    var selQ = 0, selN = 0, rawTotQ = 0, rawTotN = 0;

    if (hasUnits && Array.isArray(pObj.stores)) {
      var foundU = false;
      for (var s = 0; s < pObj.stores.length; s++) {
        var st = pObj.stores[s];
        if (!st || (normUp(st.party) !== pUp && comp(st.party) !== pCp)) continue;
        var subs = Array.isArray(st.subStores) ? st.subStores : [];
        for (var u = 0; u < subs.length; u++) {
          var su = subs[u];
          if (!su || (!unitSet.has(normUp(su.store)) && !unitSet.has(comp(su.store)))) continue;
          if (su.attrs) {
            var aKey = Object.keys(su.attrs).find(function(k) { return normUp(k) === normUp(grpHdr); });
            if (aKey && su.attrs[aKey]) {
              foundU = true;
              var mp = su.attrs[aKey], uSumQ = 0, uSelQ = 0;
              Object.keys(mp).forEach(function(vn) {
                var q = Number(mp[vn]) || 0; if (q <= 0) return;
                uSumQ += q;
                if (itemSet.has(normUp(vn))) uSelQ += q;
              });
              selQ += uSelQ;
              if (uSumQ > 0) selN += (Number(su.net) || 0) * (uSelQ / uSumQ);
            }
          }
        }
      }
      if (foundU) return { qty: selQ, net: selN, usedExact: true };
    }

    if (!hasUnits && pObj.cube && Array.isArray(pObj.cube.h) && Array.isArray(pObj.cube.r)) {
      var ci = pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(grpHdr); });
      if (ci !== -1) {
        var vDict = pObj.cube.v[ci] || [], pDict = pObj.cube.p || [], off = 1 + pObj.cube.h.length;
        for (var r = 0; r < pObj.cube.r.length; r++) {
          var tup = pObj.cube.r[r];
          if (!isOverall) {
            var pn = pDict[tup[0]] || '';
            if (normUp(pn) !== pUp && comp(pn) !== pCp) continue;
          }
          var vn = vDict[tup[1 + ci]];
          var q = Number(tup[off]) || 0, n = Number(tup[off + 1]) || 0;
          rawTotQ += q; rawTotN += n;
          if (vn !== undefined && itemSet.has(normUp(vn))) { selQ += q; selN += n; }
        }
        if (rawTotQ > 0 || rawTotN > 0) {
          var netVal = (fullAct.net > 0 && rawTotN > 0) ? (selN * (fullAct.net / rawTotN)) : selN;
          return { qty: selQ, net: netVal, usedExact: true };
        }
      }
    }

    if (!hasUnits && pObj.attributes) {
      var ak = Object.keys(pObj.attributes).find(function(k) { return normUp(k) === normUp(grpHdr); });
      var aObj = ak ? pObj.attributes[ak] : null;
      if (aObj) {
        if (isOverall && aObj.totalsMetrics) {
          Object.keys(aObj.totalsMetrics).forEach(function(vn) {
            if (!itemSet.has(normUp(vn))) return;
            var arr = aObj.totalsMetrics[vn];
            if (Array.isArray(arr)) { selQ += Number(arr[0]) || 0; selN += Number(arr[1]) || 0; }
          });
          return { qty: selQ, net: selN, usedExact: true };
        }
        var srcMap = isOverall ? aObj.totals : null;
        if (!srcMap && aObj.byStore) {
          var sk = Object.keys(aObj.byStore).find(function(k) { return normUp(k) === pUp || comp(k) === pCp; });
          if (sk) srcMap = aObj.byStore[sk];
        }
        if (srcMap) {
          Object.keys(srcMap).forEach(function(vn) {
            var q = Number(srcMap[vn]) || 0; if (q <= 0) return;
            rawTotQ += q;
            if (itemSet.has(normUp(vn))) selQ += q;
          });
          if (rawTotQ > 0) return { qty: selQ, net: fullAct.net * (selQ / rawTotQ), usedExact: true };
        }
      }
    }
    return { qty: 0, net: 0, usedExact: true };
  }

  function getDailyMapForMonth(pk, pObj, isOverall, partyName, unitSet) {
    var out = { byDay: {}, hasDaily: false };
    if (!pObj) return out;
    var p = parseMon(pk); if (!p) return out;
    var ym = p.year + '-' + pad2(p.monNum) + '-';
    var pUp = normUp(partyName), pCp = comp(partyName);
    var hasUnits = !isOverall && !!(unitSet && unitSet.size > 0);

    if (hasUnits && pObj.unitDaily && Array.isArray(pObj.unitDaily.u) && Array.isArray(pObj.unitDaily.r)) {
      var uList = pObj.unitDaily.u, uRows = pObj.unitDaily.r, matchedU = new Set();
      for (var ui = 0; ui < uList.length; ui++) {
        var pts = String(uList[ui] || '').split('||');
        var uP = pts[0] || '', uN = pts[1] || pts[0] || '';
        if (normUp(uP) !== pUp && comp(uP) !== pCp) continue;
        if (unitSet.has(normUp(uN)) || unitSet.has(comp(uN))) matchedU.add(ui);
      }
      for (var ri = 0; ri < uRows.length; ri++) {
        var dr = uRows[ri], iso = String(dr[0] || '');
        if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
        var dd = parseInt(iso.slice(8, 10), 10); if (dd < 1 || dd > 31) continue;
        out.hasDaily = true;
        var ents = Array.isArray(dr[2]) ? dr[2] : [];
        for (var j = 0; j < ents.length; j++) {
          var t = ents[j]; if (!matchedU.has(t[0])) continue;
          if (!out.byDay[dd]) out.byDay[dd] = { qty: 0, net: 0 };
          out.byDay[dd].qty += Number(t[1]) || 0;
          out.byDay[dd].net += Number(t[2]) || 0;
        }
      }
      if (out.hasDaily) return out;
    }

    if (pObj.daily && Array.isArray(pObj.daily.r)) {
      var pDict = pObj.daily.p || [], dRows = pObj.daily.r, matchedP = new Set();
      if (!isOverall) {
        for (var pi = 0; pi < pDict.length; pi++) {
          if (normUp(pDict[pi]) === pUp || comp(pDict[pi]) === pCp) matchedP.add(pi);
        }
      }
      var uRatioQ = 1, uRatioN = 1;
      if (hasUnits) {
        var pAct = getExactActuals(pObj, false, partyName, null);
        var uAct = getExactActuals(pObj, false, partyName, unitSet);
        uRatioQ = pAct.qty > 0 ? (uAct.qty / pAct.qty) : 0;
        uRatioN = pAct.net > 0 ? (uAct.net / pAct.net) : 0;
      }
      for (var di = 0; di < dRows.length; di++) {
        var r = dRows[di], dIso = String(r[0] || '');
        if (dIso.indexOf(ym) !== 0 || dIso.length < 10) continue;
        var dayN = parseInt(dIso.slice(8, 10), 10); if (dayN < 1 || dayN > 31) continue;
        out.hasDaily = true;
        if (isOverall) {
          if (!out.byDay[dayN]) out.byDay[dayN] = { qty: 0, net: 0 };
          out.byDay[dayN].qty += Number(r[2]) || 0;
          out.byDay[dayN].net += Number(r[3]) || 0;
        } else {
          var pEnts = Array.isArray(r[6]) ? r[6] : [];
          for (var e = 0; e < pEnts.length; e++) {
            var pe = pEnts[e]; if (!matchedP.has(pe[0])) continue;
            if (!out.byDay[dayN]) out.byDay[dayN] = { qty: 0, net: 0 };
            out.byDay[dayN].qty += (Number(pe[2]) || 0) * uRatioQ;
            out.byDay[dayN].net += (Number(pe[3]) || 0) * uRatioN;
          }
        }
      }
    }
    return out;
  }

  function getMonthTotalForFilter(pk, pObj, maxDay, isOverall, partyName, unitSet, grpHdr, itemSet, dataType) {
    if (!pObj) return { qty: 0, net: 0 };
    var full = getExactActuals(pObj, isOverall, partyName, unitSet);
    var baseQ = full.qty, baseN = full.net;
    if (itemSet && itemSet.size > 0 && grpHdr) {
      var itm = getItemFilteredActuals(pObj, grpHdr, itemSet, isOverall, partyName, unitSet);
      if (itm && itm.usedExact) { baseQ = itm.qty; baseN = itm.net; }
    }
    if (maxDay > 0 && maxDay < 31 && dataType !== 'STOCK') {
      var dInfo = getDailyMapForMonth(pk, pObj, isOverall, partyName, unitSet);
      if (dInfo.hasDaily) {
        var tillQ = 0, tillN = 0;
        for (var d = 1; d <= maxDay; d++) {
          if (dInfo.byDay[d]) { tillQ += dInfo.byDay[d].qty; tillN += dInfo.byDay[d].net; }
        }
        if (itemSet && itemSet.size > 0 && grpHdr) {
          return { qty: full.qty > 0 ? (baseQ * (tillQ / full.qty)) : 0, net: full.net > 0 ? (baseN * (tillN / full.net)) : 0 };
        }
        return { qty: tillQ, net: tillN };
      }
    }
    return { qty: baseQ, net: baseN };
  }

  // EXACT DOM SYNC (FIXES UNIT / LOCATION BUG IN PIC 3!)
  function syncStateFromModalDom169(root) {
    if (!root) return;
    if (root.getAttribute('data-k169-overall') === '1' && window._kritoOverallCatCtxV16169 && window._kritoOverallCatCtxV16169.open) {
      var ov = window._kritoOverallCatCtxV16169;
      S.overall = true; S.party = ''; S.selectedUnits = [];
      S.brand = ov.brand; S.dataType = ov.dataType; S.groupHeader = ov.groupHeader;
      S.selectedItems = ov.selectedItems.slice(); S.reportMode = ov.reportMode;
      S.selectedFys = ov.selectedFys.slice(); S.selectedHalves = ov.selectedHalves.slice();
      S.selectedQuarters = ov.selectedQuarters.slice(); S.selectedMonths = ov.selectedMonths.slice();
      S.tillDate = !!ov.tillDate;
      return;
    }

    S.overall = false;
    var bBtn = root.querySelector('[data-k129-brand].is-brand-on');
    if (bBtn) S.brand = bBtn.getAttribute('data-k129-brand') || S.brand;
    var tBtn = root.querySelector('[data-k129-dtype].is-type-on');
    if (tBtn) S.dataType = tBtn.getAttribute('data-k129-dtype') || S.dataType;
    var gSel = document.getElementById('k129GroupSel');
    if (gSel && gSel.value) S.groupHeader = gSel.value;
    var rmSel = document.getElementById('k129ReportModeSel');
    if (rmSel && rmSel.value) S.reportMode = rmSel.value;
    var tdChk = document.getElementById('k129TillDateChk');
    if (tdChk) S.tillDate = !!tdChk.checked;

    var hDiv = root.querySelector('.k129-head-left > div');
    var rawH = hDiv ? String(hDiv.textContent || '') : '';
    var unitBtn = root.querySelector('[data-k129-toggle-menu="UNIT"]');
    var isUnitBtnOn = !!(unitBtn && unitBtn.classList.contains('is-unit-on'));

    var unitHdrMatch = rawH.match(/🏪\s*(.+?)\s*\[([^\]]+)\]\s*$/);
    if (unitHdrMatch) {
      var exactUnitName = unitHdrMatch[1].trim();
      var exactPartyFromBr = stripBrand(unitHdrMatch[2]);
      if (exactPartyFromBr) S.party = exactPartyFromBr;
      if (exactUnitName) S.selectedUnits = [exactUnitName];
    } else {
      var pMatch = rawH.match(/🏢\s*(.+?)(?:\s*·\s*\d+\s*Units?)?\s*$/);
      if (pMatch && pMatch[1]) { var cleanP = stripBrand(pMatch[1]); if (cleanP) S.party = cleanP; }
      if (!isUnitBtnOn) S.selectedUnits = [];
    }

    var ds = getBrandDs(S.dataType, S.brand), availFys = getAvailableFys(ds);
    S.selectedFys = S.selectedFys.filter(function(f) { return availFys.indexOf(f) !== -1; });
    if (!S.selectedFys.length) {
      var fyBtn = root.querySelector('[data-k129-toggle-menu="FY"]');
      var fm = fyBtn ? String(fyBtn.textContent || '').match(/(\d{4}-\d{2})/) : null;
      if (fm && availFys.indexOf(fm[1]) !== -1) S.selectedFys = [fm[1]];
      else if (availFys[0]) S.selectedFys = [availFys[0]];
    }
    var hBtn = root.querySelector('[data-k129-toggle-menu="HALF"]');
    if (hBtn) {
      var hTxt = String(hBtn.textContent || '');
      if (hTxt.indexOf('All') !== -1) S.selectedHalves = [];
      else { var hf = hTxt.match(/\bH[12]\b/g); if (hf) S.selectedHalves = hf; }
    }
    var qBtn = root.querySelector('[data-k129-toggle-menu="QTR"]');
    if (qBtn) {
      var qTxt = String(qBtn.textContent || '');
      if (qTxt.indexOf('All') !== -1) S.selectedQuarters = [];
      else { var qf = qTxt.match(/\bQ[1-4]\b/g); if (qf) S.selectedQuarters = qf; }
    }
    var mBtn = root.querySelector('[data-k129-toggle-menu="MONTH"]');
    if (mBtn) {
      var mTxt = String(mBtn.textContent || '');
      if (mTxt.indexOf('All') !== -1) S.selectedMonths = [];
      else {
        var mm = mTxt.match(/\b([A-Z]{3}-\d{4})\b/);
        if (mm && mm[1]) { S.selectedMonths = [mm[1]]; if (!S.dateMonthOverride) S.dateMonthOverride = mm[1]; }
      }
    }
    var iBtn = root.querySelector('[data-k129-toggle-menu="ITEM"]');
    if (iBtn && !iBtn.classList.contains('is-item-on')) S.selectedItems = [];
  }

  // BUILD 5TH GRAPH SPEC (WITH EXTRA YEARS + RED-BOX TOTAL COLUMN)
  function buildFifthGraphSpec169() {
    var ds = getBrandDs(S.dataType, S.brand);
    var availFys = getAvailableFys(ds);
    var fys = S.selectedFys.length ? S.selectedFys.slice() : (availFys[0] ? [availFys[0]] : []);
    var primaryFy = fys[0] || availFys[0] || '';
    var lyFy = primaryFy ? shiftFy(primaryFy, -1) : '';
    var tdSpec = getTillDateSpec();
    var unitSet = S.overall ? null : buildUnitMatchSet(S.selectedUnits);
    var itemSet = S.selectedItems.length ? new Set(S.selectedItems.map(normUp)) : null;
    var isVal = (S.metric === 'VAL'), metricKey = isVal ? 'net' : 'qty';
    var mode = S.chartMode || 'MONTH', isSeason = (S.reportMode === 'SEASON');

    var addableYears = availFys.filter(function(fy) { return fy !== primaryFy && fy !== lyFy; });
    S.extraYears = S.extraYears.filter(function(fy) { return addableYears.indexOf(fy) !== -1; });
    var extraYears = S.extraYears.slice().sort(function(a, b) { return fyStart(b) - fyStart(a); });

    var candSet = new Set();
    fys.forEach(function(fy) {
      getMonthsForFyHalfQtr(fy, S.reportMode, S.selectedHalves, S.selectedQuarters).forEach(function(m) {
        if (ds[m] || ds[shiftMon(m, -1)]) candSet.add(m);
      });
    });
    var candAsc = sortMonthsAsc(Array.from(candSet));
    if (S.tillDate && S.dataType !== 'STOCK') {
      var nf = candAsc.filter(function(m) { return !isFutureMonth(m, tdSpec); });
      if (nf.length) candAsc = nf;
    }

    var datePickerMonths = candAsc.slice().reverse();
    if (S.selectedMonths.length) {
      var vSelM = S.selectedMonths.filter(function(m) { return candSet.has(m); });
      if (vSelM.length && (!S.dateMonthOverride || candAsc.indexOf(S.dateMonthOverride) === -1)) S.dateMonthOverride = vSelM[0];
    }
    if (!S.dateMonthOverride || candAsc.indexOf(S.dateMonthOverride) === -1) {
      S.dateMonthOverride = datePickerMonths[0] || (S.selectedMonths[0] || '');
    }

    var labels = [], seriesList = [], title = '', subtitle = '';
    var sumArr = function(arr) { return arr.reduce(function(a, x) { return a + (Number(x) || 0); }, 0); };

    if (mode === 'FY') {
      var fyPool = availFys.slice().sort(function(a, b) { return fyStart(a) - fyStart(b); });
      var curPos = monthPosInCycle(MON_UP[tdSpec.monNum] || 'DEC', S.reportMode);
      var vals = [];
      fyPool.forEach(function(fy) {
        var fyMs = getMonthsForFyHalfQtr(fy, S.reportMode, S.selectedHalves, S.selectedQuarters), sumV = 0;
        fyMs.forEach(function(m) {
          var pm = parseMon(m); if (!pm) return;
          var cutD = 0;
          if (S.tillDate && S.dataType !== 'STOCK') {
            var mPos = monthPosInCycle(pm.mon3, S.reportMode);
            if (curPos >= 0 && mPos > curPos) return;
            if (pm.monNum === tdSpec.monNum) cutD = tdSpec.cutDay;
          }
          sumV += getMonthTotalForFilter(m, ds[m], cutD, S.overall, S.party, unitSet, S.groupHeader, itemSet, S.dataType)[metricKey];
        });
        if (sumV > 0 || S.selectedFys.indexOf(fy) !== -1 || extraYears.indexOf(fy) !== -1) {
          labels.push((isSeason ? 'Season ' : 'FY ') + fy);
          vals.push(Math.round(sumV));
        }
      });
      if (labels.length) {
        var fyCols = ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
        var bgArr = labels.map(function(_, idx) { return fyCols[idx % fyCols.length]; });
        labels.push('TOTAL'); vals.push(Math.round(sumArr(vals))); bgArr.push('#dc2626');
        seriesList.push({ label: isVal ? 'FY Value (₹)' : 'FY Qty (Pcs)', data: vals, bg: bgArr, txtCol: '#1e1b4b' });
      }
      title = '📅 5. ' + (isSeason ? 'Season' : 'FY') + ' Wise Comparison — ' + (isVal ? 'Value (₹)' : 'Quantity (Pcs)');
      subtitle = (S.selectedHalves.length ? S.selectedHalves.join('+') + ' · ' : '') + (S.selectedQuarters.length ? S.selectedQuarters.join('+') + ' · ' : '') + (S.tillDate ? ('Till ' + tdSpec.shortTag + ' (Same Period)') : 'Full FY');
    } else if (mode === 'HALF') {
      var hDefs = isSeason ? SEA_HALVES : FIN_HALVES;
      var activeH = S.selectedHalves.length ? hDefs.filter(function(h) { return S.selectedHalves.indexOf(h.id) !== -1; }) : hDefs;
      var cyD = [], lyD = [], exD = extraYears.map(function() { return []; });
      activeH.forEach(function(hd) {
        var hMs = getMonthsForFyHalfQtr(primaryFy, S.reportMode, [hd.id], S.selectedQuarters);
        var cSum = 0, lSum = 0, eSums = extraYears.map(function() { return 0; });
        hMs.forEach(function(m) {
          if (S.tillDate && S.dataType !== 'STOCK' && isFutureMonth(m, tdSpec)) return;
          var cutD = getCutDay(m, S.tillDate, S.dataType, tdSpec), lm = shiftMon(m, -1);
          cSum += getMonthTotalForFilter(m, ds[m], cutD, S.overall, S.party, unitSet, S.groupHeader, itemSet, S.dataType)[metricKey];
          if (lm) lSum += getMonthTotalForFilter(lm, ds[lm], cutD, S.overall, S.party, unitSet, S.groupHeader, itemSet, S.dataType)[metricKey];
          for (var ei = 0; ei < extraYears.length; ei++) {
            var em = mapMonthToTargetFy(m, primaryFy, extraYears[ei]);
            if (em) eSums[ei] += getMonthTotalForFilter(em, ds[em], cutD, S.overall, S.party, unitSet, S.groupHeader, itemSet, S.dataType)[metricKey];
          }
        });
        labels.push(hd.label); cyD.push(Math.round(cSum)); lyD.push(Math.round(lSum));
        for (var ei2 = 0; ei2 < extraYears.length; ei2++) exD[ei2].push(Math.round(eSums[ei2]));
      });
      if (labels.length) {
        labels.push('TOTAL'); cyD.push(Math.round(sumArr(cyD))); lyD.push(Math.round(sumArr(lyD)));
        for (var ei3 = 0; ei3 < extraYears.length; ei3++) exD[ei3].push(Math.round(sumArr(exD[ei3])));
        seriesList.push({ label: 'CY ' + primaryFy + (isVal ? ' (₹)' : ' (Qty)'), data: cyD, bg: isVal ? 'rgba(79,70,229,0.88)' : 'rgba(14,165,233,0.88)', txtCol: '#1e1b4b' });
        seriesList.push({ label: 'LY ' + lyFy + (isVal ? ' (₹)' : ' (Qty)'), data: lyD, bg: isVal ? 'rgba(16,185,129,0.78)' : 'rgba(52,211,153,0.82)', txtCol: '#065f46' });
        extraYears.forEach(function(efy, idx) { var col = EXTRA_YR_COLORS[idx % EXTRA_YR_COLORS.length]; seriesList.push({ label: 'FY ' + efy + (isVal ? ' (₹)' : ' (Qty)'), data: exD[idx], bg: col.bg, txtCol: col.txt }); });
      }
      title = '🌗 5. Half Yearly Comparison — CY vs LY' + (extraYears.length ? (' + ' + extraYears.join(', ')) : '') + ' ' + (isVal ? 'Value (₹)' : 'Qty (Pcs)');
      subtitle = (isSeason ? 'Season ' : 'FY ') + primaryFy + (S.tillDate ? (' · Till ' + tdSpec.shortTag) : ' · Full Period');
    } else if (mode === 'QTR') {
      var qDefs = isSeason ? SEA_QTRS : FIN_QTRS;
      var activeQ = qDefs.filter(function(qd) {
        if (S.selectedQuarters.length && S.selectedQuarters.indexOf(qd.id) === -1) return false;
        if (S.selectedHalves.length) {
          var hm = new Set(); (isSeason ? SEA_HALVES : FIN_HALVES).forEach(function(h) { if (S.selectedHalves.indexOf(h.id) !== -1) h.months.forEach(function(m) { hm.add(m); }); });
          if (!qd.months.some(function(m) { return hm.has(m); })) return false;
        }
        return true;
      });
      var cyQ = [], lyQ = [], exQ = extraYears.map(function() { return []; });
      activeQ.forEach(function(qd) {
        var qMs = getMonthsForFyHalfQtr(primaryFy, S.reportMode, S.selectedHalves, [qd.id]);
        var cSum = 0, lSum = 0, eSums = extraYears.map(function() { return 0; });
        qMs.forEach(function(m) {
          if (S.tillDate && S.dataType !== 'STOCK' && isFutureMonth(m, tdSpec)) return;
          var cutD = getCutDay(m, S.tillDate, S.dataType, tdSpec), lm = shiftMon(m, -1);
          cSum += getMonthTotalForFilter(m, ds[m], cutD, S.overall, S.party, unitSet, S.groupHeader, itemSet, S.dataType)[metricKey];
          if (lm) lSum += getMonthTotalForFilter(lm, ds[lm], cutD, S.overall, S.party, unitSet, S.groupHeader, itemSet, S.dataType)[metricKey];
          for (var ei = 0; ei < extraYears.length; ei++) {
            var em = mapMonthToTargetFy(m, primaryFy, extraYears[ei]);
            if (em) eSums[ei] += getMonthTotalForFilter(em, ds[em], cutD, S.overall, S.party, unitSet, S.groupHeader, itemSet, S.dataType)[metricKey];
          }
        });
        labels.push(qd.label); cyQ.push(Math.round(cSum)); lyQ.push(Math.round(lSum));
        for (var ei2 = 0; ei2 < extraYears.length; ei2++) exQ[ei2].push(Math.round(eSums[ei2]));
      });
      if (labels.length) {
        labels.push('TOTAL'); cyQ.push(Math.round(sumArr(cyQ))); lyQ.push(Math.round(sumArr(lyQ)));
        for (var ei3 = 0; ei3 < extraYears.length; ei3++) exQ[ei3].push(Math.round(sumArr(exQ[ei3])));
        seriesList.push({ label: 'CY ' + primaryFy + (isVal ? ' (₹)' : ' (Qty)'), data: cyQ, bg: isVal ? 'rgba(79,70,229,0.88)' : 'rgba(14,165,233,0.88)', txtCol: '#1e1b4b' });
        seriesList.push({ label: 'LY ' + lyFy + (isVal ? ' (₹)' : ' (Qty)'), data: lyQ, bg: isVal ? 'rgba(16,185,129,0.78)' : 'rgba(52,211,153,0.82)', txtCol: '#065f46' });
        extraYears.forEach(function(efy, idx) { var col = EXTRA_YR_COLORS[idx % EXTRA_YR_COLORS.length]; seriesList.push({ label: 'FY ' + efy + (isVal ? ' (₹)' : ' (Qty)'), data: exQ[idx], bg: col.bg, txtCol: col.txt }); });
      }
      title = '📊 5. Quarter Wise Comparison — CY vs LY' + (extraYears.length ? (' + ' + extraYears.join(', ')) : '') + ' ' + (isVal ? 'Value (₹)' : 'Qty (Pcs)');
      subtitle = (isSeason ? 'Season ' : 'FY ') + primaryFy + (S.tillDate ? (' · Till ' + tdSpec.shortTag) : ' · Full Period');
    } else if (mode === 'DATE') {
      var targetMon = S.dateMonthOverride || datePickerMonths[0] || '';
      var pmD = parseMon(targetMon), lyMon = shiftMon(targetMon, -1);
      if (pmD) {
        var totalDays = daysInMon(pmD.year, pmD.monNum);
        var cutD = getCutDay(targetMon, S.tillDate, S.dataType, tdSpec);
        var maxDayShow = (cutD > 0 && cutD < totalDays) ? cutD : totalDays;
        function getDailyScaled(mk) {
          if (!mk || !ds[mk]) return { byDay: {}, hasDaily: false, scale: 1 };
          var dm = getDailyMapForMonth(mk, ds[mk], S.overall, S.party, unitSet), sc = 1;
          if (itemSet && itemSet.size > 0 && S.groupHeader) {
            var fullA = getExactActuals(ds[mk], S.overall, S.party, unitSet);
            var itmA  = getItemFilteredActuals(ds[mk], S.groupHeader, itemSet, S.overall, S.party, unitSet);
            if (itmA && itmA.usedExact) sc = fullA[metricKey] > 0 ? (itmA[metricKey] / fullA[metricKey]) : 0;
          }
          return { byDay: dm.byDay, hasDaily: dm.hasDaily, scale: sc };
        }
        var cyDaily = getDailyScaled(targetMon), lyDaily = getDailyScaled(lyMon);
        var exDailies = extraYears.map(function(efy) {
          var em = mapMonthToTargetFy(targetMon, primaryFy, efy);
          return { fy: efy, mon: em, d: getDailyScaled(em) };
        });
        if (cyDaily.hasDaily || lyDaily.hasDaily || exDailies.some(function(x) { return x.d.hasDaily; })) {
          var mShort = SHORT_MON[pmD.monNum] || pmD.mon3;
          var cyDayArr = [], lyDayArr = [], exDayArrs = extraYears.map(function() { return []; });
          for (var day = 1; day <= maxDayShow; day++) {
            labels.push(day + ' ' + mShort);
            cyDayArr.push(Math.round((cyDaily.byDay[day] ? cyDaily.byDay[day][metricKey] : 0) * cyDaily.scale));
            lyDayArr.push(Math.round((lyDaily.byDay[day] ? lyDaily.byDay[day][metricKey] : 0) * lyDaily.scale));
            for (var ei = 0; ei < exDailies.length; ei++) {
              var ed = exDailies[ei].d;
              exDayArrs[ei].push(Math.round((ed.byDay[day] ? ed.byDay[day][metricKey] : 0) * ed.scale));
            }
          }
          labels.push('TOTAL'); cyDayArr.push(Math.round(sumArr(cyDayArr))); lyDayArr.push(Math.round(sumArr(lyDayArr)));
          for (var ei2 = 0; ei2 < exDayArrs.length; ei2++) exDayArrs[ei2].push(Math.round(sumArr(exDayArrs[ei2])));
          seriesList.push({ label: targetMon + (isVal ? ' (₹)' : ' (Qty)'), data: cyDayArr, bg: isVal ? 'rgba(79,70,229,0.88)' : 'rgba(14,165,233,0.88)', txtCol: '#1e1b4b' });
          seriesList.push({ label: (lyMon || 'LY') + (isVal ? ' (₹)' : ' (Qty)'), data: lyDayArr, bg: isVal ? 'rgba(16,185,129,0.78)' : 'rgba(52,211,153,0.82)', txtCol: '#065f46' });
          exDailies.forEach(function(ex, idx) { var col = EXTRA_YR_COLORS[idx % EXTRA_YR_COLORS.length]; seriesList.push({ label: (ex.mon || ('FY ' + ex.fy)) + (isVal ? ' (₹)' : ' (Qty)'), data: exDayArrs[idx], bg: col.bg, txtCol: col.txt }); });
        }
      }
      title = '📆 5. Date Wise Trend (' + (targetMon || 'Month') + ') — CY vs LY' + (extraYears.length ? (' + ' + extraYears.join(', ')) : '') + ' ' + (isVal ? 'Value (₹)' : 'Qty (Pcs)');
      subtitle = (targetMon ? (targetMon + ' vs ' + (lyMon || 'LY')) : 'No Date Data') + (S.tillDate && getCutDay(targetMon, S.tillDate, S.dataType, tdSpec) > 0 ? (' · Till ' + tdSpec.shortTag) : '');
    } else {
      var monthsToPlot = candAsc.slice();
      var validTicked = S.selectedMonths.filter(function(m) { return candAsc.indexOf(m) !== -1; });
      if (validTicked.length > 1) monthsToPlot = sortMonthsAsc(validTicked);
      var highlightMon = (validTicked.length === 1) ? validTicked[0] : '';
      var cyM = [], lyM = [], exM = extraYears.map(function() { return []; });
      monthsToPlot.forEach(function(m) {
        var cutD = getCutDay(m, S.tillDate, S.dataType, tdSpec), lm = shiftMon(m, -1);
        var cVal = getMonthTotalForFilter(m, ds[m], cutD, S.overall, S.party, unitSet, S.groupHeader, itemSet, S.dataType)[metricKey];
        var lVal = lm ? getMonthTotalForFilter(lm, ds[lm], cutD, S.overall, S.party, unitSet, S.groupHeader, itemSet, S.dataType)[metricKey] : 0;
        var eVals = extraYears.map(function(efy) {
          var em = mapMonthToTargetFy(m, primaryFy, efy);
          return em ? getMonthTotalForFilter(em, ds[em], cutD, S.overall, S.party, unitSet, S.groupHeader, itemSet, S.dataType)[metricKey] : 0;
        });
        if (cVal > 0 || lVal > 0 || eVals.some(function(v) { return v > 0; }) || m === highlightMon) {
          labels.push((m === highlightMon ? '★ ' : '') + m);
          cyM.push(Math.round(cVal)); lyM.push(Math.round(lVal));
          for (var ei = 0; ei < extraYears.length; ei++) exM[ei].push(Math.round(eVals[ei]));
        }
      });
      if (labels.length) {
        labels.push('TOTAL'); cyM.push(Math.round(sumArr(cyM))); lyM.push(Math.round(sumArr(lyM)));
        for (var ei2 = 0; ei2 < extraYears.length; ei2++) exM[ei2].push(Math.round(sumArr(exM[ei2])));
        seriesList.push({ label: 'CY ' + primaryFy + (isVal ? ' (₹)' : ' (Qty)'), data: cyM, bg: isVal ? 'rgba(79,70,229,0.88)' : 'rgba(14,165,233,0.88)', txtCol: '#1e1b4b' });
        seriesList.push({ label: 'LY ' + lyFy + (isVal ? ' (₹)' : ' (Qty)'), data: lyM, bg: isVal ? 'rgba(16,185,129,0.78)' : 'rgba(52,211,153,0.82)', txtCol: '#065f46' });
        extraYears.forEach(function(efy, idx) { var col = EXTRA_YR_COLORS[idx % EXTRA_YR_COLORS.length]; seriesList.push({ label: 'FY ' + efy + (isVal ? ' (₹)' : ' (Qty)'), data: exM[idx], bg: col.bg, txtCol: col.txt }); });
      }
      title = '🗓️ 5. Month Wise Trend — CY vs LY' + (extraYears.length ? (' + ' + extraYears.join(', ')) : '') + ' ' + (isVal ? 'Value (₹)' : 'Qty (Pcs)');
      subtitle = (isSeason ? 'Season ' : 'FY ') + fys.join(', ') + (S.selectedHalves.length ? (' · ' + S.selectedHalves.join('+')) : '') + (S.selectedQuarters.length ? (' · ' + S.selectedQuarters.join('+')) : '') + (S.tillDate ? (' · Till ' + tdSpec.shortTag) : ' · Full Period');
    }

    return { mode: mode, isVal: isVal, labels: labels, seriesList: seriesList, title: title, subtitle: subtitle, datePickerMonths: datePickerMonths, addableYears: addableYears, extraYears: extraYears };
  }

  // CRISP NON-OVERLAPPING COMPACT LABELS (₹9.8L / 322)
  function drawFifthGraphLabels169(chart) {
    try {
      var ctx = chart.ctx; if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;
      var area = chart.chartArea || { top: 20, bottom: chart.height, left: 0, right: chart.width };
      var isVal = !!(chart.config && chart.config._k169IsVal);
      var dsCount = chart.data.datasets.length, totalSlots = (chart.data.labels || []).length * dsCount;
      var fSize = totalSlots > 42 ? 8.5 : (totalSlots > 24 ? 9.5 : 10.5);
      ctx.save();
      ctx.font = '700 ' + fSize + 'px Inter, Arial, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      var placed = [];
      for (var d = 0; d < dsCount; d++) {
        var meta = chart.getDatasetMeta(d); if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
        var ds = chart.data.datasets[d], vals = ds.data || [], col = ds._k169TxtCol || (d === 0 ? '#1e1b4b' : '#065f46');
        for (var i = 0; i < meta.data.length && i < vals.length; i++) {
          var v = Number(vals[i]) || 0; if (v <= 0) continue;
          var el = meta.data[i]; if (!el || !isFinite(el.x) || !isFinite(el.y)) continue;
          var txt = isVal ? fmtShortI(v) : fmtQ(v), tw = ctx.measureText(txt).width + 3;
          var x = Math.round(el.x), y = Math.max(area.top + 12, Math.round(el.y) - 3), tries = 0;
          while (tries < 3) {
            var hit = false;
            for (var p = 0; p < placed.length; p++) {
              var b = placed[p];
              if ((x - tw / 2) < b.x2 && (x + tw / 2) > b.x1 && Math.abs(y - b.y) < (fSize + 2)) { hit = true; break; }
            }
            if (!hit) break;
            y = Math.max(area.top + 10, y - (fSize + 2)); tries++;
          }
          placed.push({ x1: x - tw / 2, x2: x + tw / 2, y: y });
          ctx.fillStyle = (i === meta.data.length - 1) ? '#b91c1c' : col;
          ctx.fillText(txt, x, y);
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function hookLabelPlugin169() {
    if (typeof window.Chart === 'undefined') return;
    var p = null;
    try { if (window.Chart.registry && window.Chart.registry.plugins) p = window.Chart.registry.plugins.get('kritoDataLabelsV1652'); } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; }
    }
    if (p && typeof p.afterDatasetsDraw === 'function' && !p.afterDatasetsDraw._v16169B) {
      var prev = p.afterDatasetsDraw;
      p.afterDatasetsDraw = function(chart) {
        var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
        if (cid === 'k169CatTrendChart' || cid === 'k169CatTrendExpCanvas') { drawFifthGraphLabels169(chart); return; }
        return prev.apply(this, arguments);
      };
      p.afterDatasetsDraw._v16169B = true;
    } else if (!p) {
      try {
        var sp = window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoFifthLblV16169B');
        if (!sp && typeof window.Chart.register === 'function') {
          window.Chart.register({
            id: 'kritoFifthLblV16169B',
            afterDatasetsDraw: function(chart) {
              var cid = (chart && chart.canvas && chart.canvas.id) ? chart.canvas.id : '';
              if (cid === 'k169CatTrendChart' || cid === 'k169CatTrendExpCanvas') drawFifthGraphLabels169(chart);
            }
          });
        }
      } catch (e) {}
    }
  }

  function makeChartConfig169(spec) {
    var isVal = spec.isVal;
    var datasets = spec.seriesList.map(function(sr) {
      return { label: sr.label, data: sr.data, backgroundColor: sr.bg, _k169TxtCol: sr.txtCol, borderRadius: 5, maxBarThickness: 46 };
    });
    return {
      type: 'bar',
      _k169IsVal: isVal,
      data: { labels: spec.labels, datasets: datasets },
      options: {
        responsive: true, maintainAspectRatio: false, animation: false, devicePixelRatio: window.devicePixelRatio || 1,
        layout: { padding: { top: 36, right: 14, bottom: 2, left: 4 } },
        plugins: {
          legend: { position: 'top', labels: { font: { size: 11, weight: '700' }, boxWidth: 14 } },
          tooltip: {
            callbacks: {
              label: function(ctx) { return (ctx.dataset.label || '') + ': ' + (isVal ? fmtI(ctx.parsed.y) : (fmtQ(ctx.parsed.y) + ' Pcs')); },
              afterBody: function(items) {
                if (!items || !items.length || spec.seriesList.length < 2) return '';
                var idx = items[0].dataIndex, cy = Number(spec.seriesList[0].data[idx]) || 0, ly = Number(spec.seriesList[1].data[idx]) || 0;
                if (ly > 0) { var pct = (((cy - ly) / ly) * 100).toFixed(1); return 'CY vs LY Growth: ' + (Number(pct) >= 0 ? '+' : '') + pct + '%'; }
                return cy > 0 ? 'CY vs LY Growth: ★ NEW' : '';
              }
            }
          }
        },
        scales: {
          y: { beginAtZero: true, ticks: { callback: function(v) { return isVal ? fmtShortI(v) : fmtQ(v); } } },
          x: {
            ticks: {
              font: function(ctx) { var isTot = ctx.tick && String(ctx.tick.label || '').toUpperCase() === 'TOTAL'; return { size: isTot ? 11.5 : 10.5, weight: isTot ? '900' : '700' }; },
              color: function(ctx) { var isTot = ctx.tick && String(ctx.tick.label || '').toUpperCase() === 'TOTAL'; return isTot ? '#dc2626' : '#334155'; }
            }
          }
        }
      }
    };
  }

  function destroyFifthChart169() {
    if (CHART_169) { try { CHART_169.destroy(); } catch (e) {} CHART_169 = null; }
  }

  function mountOrUpdateFifthGraph169() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.innerHTML) { destroyFifthChart169(); return; }
    var grid = root.querySelector('.k97-charts-grid');
    if (!grid || !grid.parentElement) { destroyFifthChart169(); return; }

    syncStateFromModalDom169(root);
    var spec = buildFifthGraphSpec169();
    LAST_SPEC_169 = spec;

    var card = document.getElementById('k169FifthGraphCard');
    if (!card || !root.contains(card)) {
      if (card) card.remove();
      card = document.createElement('div');
      card.id = 'k169FifthGraphCard';
      grid.insertAdjacentElement('afterend', card);
    }

    var dateMonSelHtml = (spec.mode === 'DATE' && spec.datePickerMonths.length > 0)
      ? ('<select id="k169DateMonthSel" class="k169-date-sel" title="Select Month for Date Wise view">' +
          spec.datePickerMonths.map(function(m) { return '<option value="' + esc(m) + '"' + (m === S.dateMonthOverride ? ' selected' : '') + '>📆 ' + esc(m) + '</option>'; }).join('') + '</select>')
      : '';

    var addYrBtnTxt = spec.extraYears.length > 0 ? ('➕ Years (+' + spec.extraYears.length + ': ' + spec.extraYears.join(', ') + ') ▾') : '➕ Add Year ▾';
    var addYrMenuHtml = '';
    if (S.addYearMenuOpen) {
      var yrItems = spec.addableYears.map(function(fy) {
        var chk = S.extraYears.indexOf(fy) !== -1;
        return '<label class="k169-addyr-item' + (chk ? ' is-chk' : '') + '"><span style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" data-k169-addyr-chk="' + esc(fy) + '"' + (chk ? ' checked' : '') + '><span>FY ' + esc(fy) + '</span></span><span style="font-size:10px;color:#b45309;">' + (chk ? 'Added ✓' : 'Add') + '</span></label>';
      }).join('') || '<div style="padding:8px;font-size:11px;color:#64748b;text-align:center;">Aur koi extra FY data available nahi hai.</div>';
      addYrMenuHtml = '<div class="k169-addyr-menu" data-k169-addyr-box="1"><div class="k169-addyr-top"><span>Add Extra Year(s)</span>' + (S.extraYears.length ? '<button type="button" data-k169-addyr-clr="1" style="background:#fee2e2;color:#b91c1c;border:none;border-radius:5px;padding:2px 7px;font-size:10px;font-weight:800;cursor:pointer;">Clear</button>' : '') + '</div>' + yrItems + '</div>';
    }

    var scopeTag = S.overall ? ' · 🌐 Overall (All Parties)' : (S.selectedUnits.length === 1 ? (' · 🏪 ' + (S.selectedUnits[0].length > 26 ? (S.selectedUnits[0].slice(0, 26) + '…') : S.selectedUnits[0])) : (S.selectedUnits.length > 1 ? (' · 🏪 ' + S.selectedUnits.length + ' Units') : ''));
    var itemTag = S.selectedItems.length ? (' · ' + (S.selectedItems.length === 1 ? S.selectedItems[0] : (S.selectedItems.length + ' Items'))) : '';

    card.innerHTML =
      '<div class="k169-head">' +
        '<div class="k169-title-wrap"><div class="k169-title">' + esc(spec.title) + '</div><span class="k169-sub-pill">' + esc(spec.subtitle + scopeTag + itemTag) + '</span></div>' +
        '<div class="k169-ctrl-wrap">' +
          '<div class="k169-pill-grp">' +
            '<button type="button" class="k169-pill' + (spec.mode === 'FY' ? ' is-on' : '') + '" data-k169-mode="FY">📅 FY Wise</button>' +
            '<button type="button" class="k169-pill' + (spec.mode === 'HALF' ? ' is-on' : '') + '" data-k169-mode="HALF">🌗 Half Yearly</button>' +
            '<button type="button" class="k169-pill' + (spec.mode === 'QTR' ? ' is-on' : '') + '" data-k169-mode="QTR">📊 Quarter Wise</button>' +
            '<button type="button" class="k169-pill' + (spec.mode === 'MONTH' ? ' is-on' : '') + '" data-k169-mode="MONTH">🗓️ Month Wise</button>' +
            '<button type="button" class="k169-pill' + (spec.mode === 'DATE' ? ' is-on' : '') + '" data-k169-mode="DATE">📆 Date Wise</button>' +
          '</div>' +
          dateMonSelHtml +
          '<div class="k169-addyr-wrap"><button type="button" class="k169-addyr-btn' + (spec.extraYears.length ? ' is-active' : '') + '" data-k169-addyr-toggle="1" title="Compare additional years (e.g. 2024-25) alongside CY & LY">' + esc(addYrBtnTxt) + '</button>' + addYrMenuHtml + '</div>' +
          '<div class="k169-pill-grp">' +
            '<button type="button" class="k169-pill' + (spec.isVal ? ' is-metric-on' : '') + '" data-k169-metric="VAL">💰 Value (₹)</button>' +
            '<button type="button" class="k169-pill' + (!spec.isVal ? ' is-metric-on' : '') + '" data-k169-metric="QTY">📦 Qty (Pcs)</button>' +
          '</div>' +
          '<button type="button" class="k103-exp-btn" data-k169-expand="1" title="Expand 5th Graph to Full Screen">⛶ Expand</button>' +
        '</div>' +
      '</div>' +
      '<div class="k169-canvas-wrap">' + (spec.labels.length ? '<canvas id="k169CatTrendChart"></canvas>' : '<div class="k169-empty">Is filter selection mein ' + esc(spec.mode === 'DATE' ? 'Date Wise daily' : 'trend') + ' data available nahi hai.</div>') + '</div>';

    destroyFifthChart169();
    if (spec.labels.length && typeof window.Chart !== 'undefined') {
      hookLabelPlugin169();
      var cv = document.getElementById('k169CatTrendChart');
      if (cv) CHART_169 = new window.Chart(cv.getContext('2d'), makeChartConfig169(spec));
    }
  }
  window._kritoMountFifthGraphV16169B = mountOrUpdateFifthGraph169;

  function closeExpModal169() {
    if (EXP_CHART_169) { try { EXP_CHART_169.destroy(); } catch (e) {} EXP_CHART_169 = null; }
    expRoot.classList.remove('is-open'); expRoot.innerHTML = '';
  }

  function openExpModal169() {
    if (!LAST_SPEC_169 || !LAST_SPEC_169.labels.length || typeof window.Chart === 'undefined') return;
    closeExpModal169();
    var who = S.overall ? 'ALL PARTIES (OVERALL)' : (S.selectedUnits.length ? S.selectedUnits.join(', ') : S.party);
    expRoot.innerHTML =
      '<div class="k169-exp-card">' +
        '<div class="k169-exp-head"><div><div style="font-size:16px;font-weight:900;">' + esc(LAST_SPEC_169.title) + '</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:2px;">' + esc(S.brand + ' • ' + S.dataType + ' • ' + who + ' • ' + LAST_SPEC_169.subtitle) + '</div></div><button type="button" data-k169-exp-close="1" style="background:#ef4444;color:#fff;border:none;padding:7px 14px;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;">✖ Close</button></div>' +
        '<div class="k169-exp-body"><div class="k169-exp-canvas-wrap"><canvas id="k169CatTrendExpCanvas"></canvas></div></div>' +
      '</div>';
    expRoot.classList.add('is-open');
    setTimeout(function() {
      hookLabelPlugin169();
      var cv = document.getElementById('k169CatTrendExpCanvas');
      if (cv) EXP_CHART_169 = new window.Chart(cv.getContext('2d'), makeChartConfig169(LAST_SPEC_169));
    }, 30);
  }

  var mTimer = null;
  function scheduleMount169(ms) {
    if (mTimer) clearTimeout(mTimer);
    mTimer = setTimeout(mountOrUpdateFifthGraph169, ms || 55);
  }

  window.addEventListener('pointerdown', function(ev) {
    var t = ev.target; if (!t || !t.closest) return;
    var openBtn = t.closest('[data-k97-open-cat="1"]');
    if (openBtn) {
      var sc = openBtn.getAttribute('data-scope') || 'PARTY', pt = openBtn.getAttribute('data-party') || '', un = openBtn.getAttribute('data-unit') || '';
      var initMonth = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
      S.overall = false; S.party = pt;
      S.brand = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
      S.dataType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? String(ACTIVE_DATA_TYPE).toUpperCase() : 'TERTIARY';
      S.groupHeader = ''; S.selectedItems = []; S.selectedUnits = (sc === 'UNIT' && un) ? [un] : [];
      S.reportMode = 'FINANCIAL'; S.selectedHalves = []; S.selectedQuarters = []; S.tillDate = true;
      S.chartMode = 'MONTH'; S.dateMonthOverride = ''; S.addYearMenuOpen = false;
      if (initMonth.indexOf('FULL_FY::') === 0) { S.selectedFys = [initMonth.slice(9)]; S.selectedMonths = []; }
      else if (parseMon(initMonth)) { S.selectedFys = [monToFy(initMonth)]; S.selectedMonths = [initMonth]; S.dateMonthOverride = initMonth; }
      else { S.selectedFys = []; S.selectedMonths = []; }
      return;
    }
    if (t.closest('[data-k169-open-overall="1"]')) { S.overall = true; S.chartMode = 'MONTH'; S.dateMonthOverride = ''; S.addYearMenuOpen = false; return; }
    if (t.closest('[data-k129-half-clr="1"], [data-k129-qtr-clr="1"], [data-k129-mon-clr="1"]')) S.chartMode = 'MONTH';
    var fyAct = t.closest('[data-k129-fy-act]');
    if (fyAct) S.chartMode = (fyAct.getAttribute('data-k129-fy-act') === 'ALL') ? 'FY' : 'MONTH';
  }, true);

  window.addEventListener('click', function(ev) {
    var t = ev.target; if (!t || !t.closest) return;
    var modeBtn = t.closest('[data-k169-mode]'); if (modeBtn) { ev.preventDefault(); ev.stopPropagation(); S.chartMode = modeBtn.getAttribute('data-k169-mode') || 'MONTH'; S.addYearMenuOpen = false; mountOrUpdateFifthGraph169(); return; }
    var metBtn = t.closest('[data-k169-metric]'); if (metBtn) { ev.preventDefault(); ev.stopPropagation(); S.metric = metBtn.getAttribute('data-k169-metric') || 'VAL'; mountOrUpdateFifthGraph169(); return; }
    if (t.closest('[data-k169-addyr-toggle="1"]')) { ev.preventDefault(); ev.stopPropagation(); S.addYearMenuOpen = !S.addYearMenuOpen; mountOrUpdateFifthGraph169(); return; }
    if (t.closest('[data-k169-addyr-clr="1"]')) { ev.preventDefault(); ev.stopPropagation(); S.extraYears = []; S.addYearMenuOpen = false; mountOrUpdateFifthGraph169(); return; }
    if (t.closest('[data-k169-expand="1"]')) { ev.preventDefault(); ev.stopPropagation(); S.addYearMenuOpen = false; openExpModal169(); return; }
    if (t.closest('[data-k169-exp-close="1"]') || t.id === 'k169ExpModalRoot') { ev.preventDefault(); ev.stopPropagation(); closeExpModal169(); return; }
    if (S.addYearMenuOpen && !t.closest('[data-k169-addyr-box="1"]')) { S.addYearMenuOpen = false; mountOrUpdateFifthGraph169(); }
    if (t.closest('[data-k129-unit-clr="1"], [data-k129-pick-party], [data-k129-brand], [data-k129-trend]')) { S.selectedUnits = []; scheduleMount169(60); }
    else if (t.closest('[data-k129-reset-drill="1"]')) { S.selectedItems = []; S.selectedUnits = []; scheduleMount169(60); }
    else if (t.closest('[data-k129-item-clr="1"]')) { S.selectedItems = []; scheduleMount169(60); }
    else if (t.closest('[data-k129-close="1"]') || t.getAttribute('data-k129-backdrop') === '1') { destroyFifthChart169(); closeExpModal169(); }
  }, true);

  document.addEventListener('change', function(ev) {
    var el = ev.target; if (!el) return;
    if (el.id === 'k169DateMonthSel') { ev.stopPropagation(); S.dateMonthOverride = el.value || ''; mountOrUpdateFifthGraph169(); return; }
    var addYrVal = el.getAttribute('data-k169-addyr-chk');
    if (addYrVal !== null) {
      ev.stopPropagation();
      var setY = new Set(S.extraYears); if (el.checked) setY.add(addYrVal); else setY.delete(addYrVal);
      S.extraYears = Array.from(setY); mountOrUpdateFifthGraph169(); return;
    }
    var unitVal = el.getAttribute('data-k129-unitchk');
    if (unitVal !== null) { var su = new Set(S.selectedUnits); if (el.checked) su.add(unitVal); else su.delete(unitVal); S.selectedUnits = Array.from(su); scheduleMount169(65); return; }
    var itemVal = el.getAttribute('data-k129-itemchk');
    if (itemVal !== null) { var si = new Set(S.selectedItems); if (el.checked) si.add(itemVal); else si.delete(itemVal); S.selectedItems = Array.from(si); scheduleMount169(65); return; }
    var fyVal = el.getAttribute('data-k129-fychk') || el.getAttribute('data-k169-ov-fychk');
    if (fyVal !== null) { var sf = new Set(S.selectedFys); if (el.checked) sf.add(fyVal); else if (sf.size > 1) sf.delete(fyVal); S.selectedFys = Array.from(sf); S.selectedMonths = []; S.chartMode = (S.selectedFys.length > 1) ? 'FY' : 'MONTH'; scheduleMount169(65); return; }
    var halfVal = el.getAttribute('data-k129-halfchk') || el.getAttribute('data-k169-ov-halfchk');
    if (halfVal !== null) { var sh = new Set(S.selectedHalves); if (el.checked) sh.add(halfVal); else sh.delete(halfVal); S.selectedHalves = Array.from(sh); S.selectedQuarters = []; S.selectedMonths = []; S.chartMode = sh.size ? 'HALF' : 'MONTH'; scheduleMount169(65); return; }
    var qtrVal = el.getAttribute('data-k129-qtrchk') || el.getAttribute('data-k169-ov-qtrchk');
    if (qtrVal !== null) { var sq = new Set(S.selectedQuarters); if (el.checked) sq.add(qtrVal); else sq.delete(qtrVal); S.selectedQuarters = Array.from(sq); S.selectedMonths = []; S.chartMode = sq.size ? 'QTR' : 'MONTH'; scheduleMount169(65); return; }
    var monVal = el.getAttribute('data-k129-monchk') || el.getAttribute('data-k169-ov-monchk');
    if (monVal !== null) { var sm = new Set(S.selectedMonths); if (el.checked) sm.add(monVal); else sm.delete(monVal); S.selectedMonths = Array.from(sm); if (el.checked) S.dateMonthOverride = monVal; if (S.chartMode !== 'DATE') S.chartMode = 'MONTH'; scheduleMount169(65); return; }
    if (el.id === 'k129TillDateChk' || el.id === 'k129GroupSel' || el.id === 'k129ReportModeSel') scheduleMount169(65);
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape') {
      if (expRoot.classList.contains('is-open')) { ev.stopPropagation(); closeExpModal169(); }
      else if (S.addYearMenuOpen) { S.addYearMenuOpen = false; mountOrUpdateFifthGraph169(); }
    }
  }, true);

  var obsAttached169B = false;
  function attachModalObs169B() {
    if (obsAttached169B) return;
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || typeof MutationObserver !== 'function') return;
    obsAttached169B = true;
    new MutationObserver(function() {
      var grid = root.querySelector('.k97-charts-grid');
      if (grid && !document.getElementById('k169FifthGraphCard')) scheduleMount169(45);
      else if (!root.innerHTML && CHART_169) destroyFifthChart169();
    }).observe(root, { childList: true, subtree: false });
  }
  attachModalObs169B();
  setTimeout(attachModalObs169B, 600);
  setTimeout(attachModalObs169B, 2000);
})();

/* ===== BLOCK S115_installRockSolidZeroFluctuationChartsV16172 ===== */
(function installRockSolidZeroFluctuationChartsV16172() {
  if (window._kritoV16172RockSolidInstalled) return;
  window._kritoV16172RockSolidInstalled = true;
  window._kritoV16171ZeroLatInstalled = true;
  window._kritoV16170SplitTotalInstalled = true;

  if (!document.getElementById('kritoV16172ChartFitCss')) {
    var st = document.createElement('style');
    st.id = 'kritoV16172ChartFitCss';
    st.textContent = [
      '.k97-canvas-wrap { height: 258px !important; }',
      '.k169-canvas-wrap { height: 285px !important; }'
    ].join('\n');
    document.head.appendChild(st);
  }

  function fmtExactINR(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtExactQty(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function parseNum172(s) {
    var m = String(s || '').replace(/[₹,\s]/g, '').match(/-?\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : 0;
  }

  function fmtCompact172(v, isVal, ultraTight) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (isVal) {
      if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(ultraTight ? 1 : 2) + 'Cr';
      if (a >= 100000)   return sg + '₹' + (a / 100000).toFixed(a >= 1000000 && ultraTight ? 0 : 1) + 'L';
      if (a >= 1000)     return sg + '₹' + (a / 1000).toFixed(a >= 10000 ? 0 : 1) + 'k';
      return sg + '₹' + Math.round(a);
    } else {
      if (a >= 10000000) return sg + (a / 10000000).toFixed(1) + 'Cr';
      if (a >= 100000)   return sg + (a / 100000).toFixed(1) + 'L';
      if (a >= 1000) {
        var kStr = (a / 1000).toFixed(ultraTight ? 1 : 2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
        return sg + kStr + 'k';
      }
      return sg + Math.round(a);
    }
  }

  function getCid172(chart) {
    return (chart && chart.canvas && chart.canvas.id) ? String(chart.canvas.id) : '';
  }

  function isCatModalChart172(chart) {
    var cid = getCid172(chart);
    return (
      cid === 'k97ChartValBar' ||
      cid === 'k97ChartQtyBar' ||
      cid === 'k97ChartSharePie' ||
      cid === 'k97ChartGrowthBar' ||
      cid === 'k169CatTrendChart' ||
      cid === 'k169CatTrendExpCanvas' ||
      cid === 'k103ExpandedChartCanvas'
    );
  }

  function isValChart172(chart) {
    if (!chart) return true;
    if (chart.config && chart.config._k169IsVal !== undefined) return !!chart.config._k169IsVal;
    var cid = getCid172(chart);
    if (cid === 'k97ChartQtyBar') return false;
    if (cid === 'k97ChartValBar') return true;
    var ds0 = chart.data && chart.data.datasets && chart.data.datasets[0];
    var lbl = ds0 ? String(ds0.label || '') : '';
    if (lbl.indexOf('₹') !== -1 || /VAL/i.test(lbl)) return true;
    if (/QTY|PCS/i.test(lbl)) return false;
    return true;
  }

  function totalsSig172(list) {
    if (!Array.isArray(list)) return '';
    return list.map(function(x) { return (x.label || '') + ':' + Math.round(Number(x.val) || 0); }).join('|');
  }

  function fullChartSig172(chart) {
    try {
      var lbls = (chart.data && Array.isArray(chart.data.labels)) ? chart.data.labels.join('|') : '';
      var dss = (chart.data && Array.isArray(chart.data.datasets)) ? chart.data.datasets : [];
      var dp = [];
      for (var i = 0; i < dss.length; i++) {
        dp.push((dss[i].label || '') + ':' + (Array.isArray(dss[i].data) ? dss[i].data.join(',') : ''));
      }
      return lbls + '##' + dp.join(';;') + '##' + (chart._k172TotalSig || '');
    } catch (e) { return ''; }
  }

  function readTableTotalsForTopCharts172(cid, chart) {
    if (cid !== 'k97ChartValBar' && cid !== 'k97ChartQtyBar') return null;
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    var totTr = root ? root.querySelector('.k129-tbl-card tbody tr.total-row') : null;
    if (!totTr || totTr.children.length < 9) return null;
    var isVal = (cid === 'k97ChartValBar');
    var cyV = Math.round(parseNum172(totTr.children[isVal ? 2 : 7].textContent));
    var lyV = Math.round(parseNum172(totTr.children[isVal ? 3 : 8].textContent));
    var dss = (chart && chart.data && Array.isArray(chart.data.datasets)) ? chart.data.datasets : [];
    return [
      {
        label: (dss[0] && dss[0].label) || (isVal ? 'CY Value (₹)' : 'CY Qty'),
        val: cyV,
        bg: (dss[0] && !Array.isArray(dss[0].backgroundColor) && dss[0].backgroundColor) || (isVal ? 'rgba(79,70,229,0.88)' : 'rgba(14,165,233,0.88)'),
        txtCol: '#1e1b4b'
      },
      {
        label: (dss[1] && dss[1].label) || (isVal ? 'LY Value (₹)' : 'LY Qty'),
        val: lyV,
        bg: (dss[1] && !Array.isArray(dss[1].backgroundColor) && dss[1].backgroundColor) || (isVal ? 'rgba(16,185,129,0.75)' : 'rgba(245,158,11,0.78)'),
        txtCol: isVal ? '#065f46' : '#92400e'
      }
    ];
  }

  function extractAndStripTotal172(chart) {
    if (!chart || !chart.data || !Array.isArray(chart.data.labels) || !Array.isArray(chart.data.datasets)) return false;
    var cType = (chart.config && chart.config.type) || 'bar';
    if (cType === 'doughnut' || cType === 'pie') return false;
    if ((chart.config && chart.config.options && chart.config.options.indexAxis === 'y') || (chart.options && chart.options.indexAxis === 'y')) return false;

    var cid = getCid172(chart);
    var lbls = chart.data.labels;
    var lastIdx = lbls.length - 1;
    var hasTrailingTotal = (lbls.length > 0 && String(lbls[lastIdx] || '').trim().toUpperCase() === 'TOTAL');

    var items = null;
    if (hasTrailingTotal) {
      items = [];
      for (var d = 0; d < chart.data.datasets.length; d++) {
        var ds = chart.data.datasets[d];
        if (!ds || !Array.isArray(ds.data) || ds.data.length <= lastIdx) continue;
        var val = Number(ds.data[lastIdx]) || 0;
        var bg = Array.isArray(ds.backgroundColor) ? (ds.backgroundColor[lastIdx] || ds.backgroundColor[0]) : ds.backgroundColor;
        items.push({
          label: ds.label || ('Series ' + (d + 1)),
          val: val,
          bg: bg || (d === 0 ? 'rgba(79,70,229,0.88)' : 'rgba(16,185,129,0.8)'),
          txtCol: ds._k169TxtCol || (d === 0 ? '#1e1b4b' : '#065f46')
        });
      }
      lbls.pop();
      for (var d2 = 0; d2 < chart.data.datasets.length; d2++) {
        var ds2 = chart.data.datasets[d2];
        if (ds2 && Array.isArray(ds2.data) && ds2.data.length > lbls.length) ds2.data.pop();
        if (ds2 && Array.isArray(ds2.backgroundColor) && ds2.backgroundColor.length > lbls.length) ds2.backgroundColor.pop();
      }
    } else if (cid === 'k97ChartValBar' || cid === 'k97ChartQtyBar') {
      items = readTableTotalsForTopCharts172(cid, chart);
    }

    if (!items || !items.length) return false;
    var newSig = totalsSig172(items);
    var changed = (newSig !== (chart._k172TotalSig || ''));
    chart._k172TotalItems = items;
    chart._k172TotalSig = newSig;
    chart._k172IsVal = isValChart172(chart);
    return changed;
  }

  function syncExpandedTotals172(chart) {
    if (!chart || getCid172(chart) !== 'k103ExpandedChartCanvas') return;
    if (chart._k172TotalItems && chart._k172TotalItems.length) return;
    if (typeof window.Chart === 'undefined' || typeof window.Chart.getChart !== 'function') return;
    var cType = (chart.config && chart.config.type) || 'bar';
    if (cType === 'doughnut' || cType === 'pie' || (chart.options && chart.options.indexAxis === 'y')) return;
    var ds0 = (chart.data && chart.data.datasets && chart.data.datasets[0]) ? chart.data.datasets[0] : null;
    if (!ds0) return;
    var srcId = (String(ds0.label || '').indexOf('₹') !== -1 || /VAL/i.test(String(ds0.label || ''))) ? 'k97ChartValBar' : 'k97ChartQtyBar';
    var srcCh = window.Chart.getChart(srcId);
    if (srcCh && srcCh._k172TotalItems && srcCh._k172TotalItems.length) {
      chart._k172TotalItems = srcCh._k172TotalItems.slice();
      chart._k172TotalSig = srcCh._k172TotalSig;
      chart._k172IsVal = srcCh._k172IsVal;
    }
  }

  function getPanelWidth172(chart, k) {
    var cw = (chart && chart.canvas && chart.canvas.parentElement && chart.canvas.parentElement.clientWidth)
      ? chart.canvas.parentElement.clientWidth
      : ((chart && chart.width) ? chart.width : 500);
    var desired = k <= 1 ? 86 : (k === 2 ? 122 : Math.min(220, k * 44 + 26));
    return Math.max(80, Math.min(desired, Math.floor(cw * 0.28)));
  }

  // Permanently lock options in chart.config.options (plain source object) so scale NEVER flips!
  function lockPersistentConfigOptions172(chart) {
    if (!chart || !chart.config) return;
    if (!chart.config.options) chart.config.options = {};
    var cOpt = chart.config.options;
    var rOpt = chart.options || null;
    var cid = getCid172(chart);
    var dpr = window.devicePixelRatio || 1;

    cOpt.animation = false;
    cOpt.devicePixelRatio = dpr;
    if (cOpt.animations === false) delete cOpt.animations;

    var cType = chart.config.type || 'bar';
    var isHoriz = (cOpt.indexAxis === 'y') || (rOpt && rOpt.indexAxis === 'y');
    var isCatBar = (cid === 'k97ChartValBar' || cid === 'k97ChartQtyBar' || cid === 'k169CatTrendChart' || cid === 'k169CatTrendExpCanvas' || (cid === 'k103ExpandedChartCanvas' && cType === 'bar' && !isHoriz));
    var isPie = (cid === 'k97ChartSharePie' || (cid === 'k103ExpandedChartCanvas' && (cType === 'doughnut' || cType === 'pie')));
    var isGrowth = (cid === 'k97ChartGrowthBar' || (cid === 'k103ExpandedChartCanvas' && isHoriz));

    try {
      if (isCatBar) {
        var maxV = 0;
        var dss = (chart.data && Array.isArray(chart.data.datasets)) ? chart.data.datasets : [];
        for (var d = 0; d < dss.length; d++) {
          var arr = dss[d].data || [];
          for (var i = 0; i < arr.length; i++) {
            var v = Number(arr[i]) || 0;
            if (v > maxV) maxV = v;
          }
        }
        var fixedMax = maxV > 0 ? Math.ceil(maxV * 1.25) : undefined;
        if (!cOpt.scales) cOpt.scales = {};
        if (!cOpt.scales.y) cOpt.scales.y = { beginAtZero: true };
        cOpt.scales.y.beginAtZero = true;
        delete cOpt.scales.y.grace;
        if (fixedMax !== undefined) cOpt.scales.y.suggestedMax = fixedMax;

        if (rOpt && rOpt.scales && rOpt.scales.y) {
          delete rOpt.scales.y.grace;
          if (fixedMax !== undefined) rOpt.scales.y.suggestedMax = fixedMax;
        }

        var hasTot = !!(chart._k172TotalItems && chart._k172TotalItems.length > 0);
        var padR = hasTot ? (getPanelWidth172(chart, chart._k172TotalItems.length) + 18) : 12;
        cOpt.layout = { padding: { top: 28, right: padR, bottom: 18, left: 4 } };
        if (rOpt) rOpt.layout = { padding: { top: 28, right: padR, bottom: 18, left: 4 } };
      } else if (isPie) {
        cOpt.layout = { padding: { top: 6, right: 6, bottom: 10, left: 6 } };
        if (rOpt) rOpt.layout = { padding: { top: 6, right: 6, bottom: 10, left: 6 } };
        if (cOpt.plugins && cOpt.plugins.legend && cOpt.plugins.legend.labels) {
          cOpt.plugins.legend.labels.font = { size: cid === 'k103ExpandedChartCanvas' ? 12 : 9.5, weight: '700' };
          cOpt.plugins.legend.labels.padding = cid === 'k103ExpandedChartCanvas' ? 10 : 5;
          cOpt.plugins.legend.labels.boxWidth = cid === 'k103ExpandedChartCanvas' ? 14 : 10;
        }
      } else if (isGrowth) {
        var minG = 0, maxG = 0;
        var gArr = (chart.data && chart.data.datasets && chart.data.datasets[0] && chart.data.datasets[0].data) ? chart.data.datasets[0].data : [];
        for (var gi = 0; gi < gArr.length; gi++) {
          var gv = Number(gArr[gi]) || 0;
          if (gv < minG) minG = gv;
          if (gv > maxG) maxG = gv;
        }
        var span = Math.max(100, maxG - minG);
        if (!cOpt.scales) cOpt.scales = {};
        if (!cOpt.scales.x) cOpt.scales.x = {};
        if (minG < 0) cOpt.scales.x.suggestedMin = Math.floor((minG - span * 0.28) / 10) * 10;
        if (maxG > 0) cOpt.scales.x.suggestedMax = Math.ceil((maxG + span * 0.28) / 10) * 10;
        cOpt.layout = { padding: { top: 6, right: 16, bottom: 6, left: 6 } };
        if (rOpt) {
          if (rOpt.scales && rOpt.scales.x) {
            if (minG < 0) rOpt.scales.x.suggestedMin = cOpt.scales.x.suggestedMin;
            if (maxG > 0) rOpt.scales.x.suggestedMax = cOpt.scales.x.suggestedMax;
          }
          rOpt.layout = { padding: { top: 6, right: 16, bottom: 6, left: 6 } };
        }
      }
    } catch (e) {}
  }

  function drawSplitTotalBox172(chart) {
    try {
      var items = chart && chart._k172TotalItems;
      if (!Array.isArray(items) || items.length === 0) return;
      var area = chart.chartArea;
      if (!area || (area.bottom - area.top) < 30 || (area.right - area.left) < 30) return;
      var ctx = chart.ctx;
      if (!ctx) return;

      var k = items.length;
      var panelW = getPanelWidth172(chart, k);
      var gap = 12;
      var boxX = Math.round(area.right + gap);
      var maxRight = (chart.width || (boxX + panelW)) - 4;
      if (boxX + panelW > maxRight) panelW = Math.max(70, maxRight - boxX);
      if (panelW < 62) return;

      var boxTop = Math.round(area.top);
      var boxBot = Math.round(area.bottom);
      var boxH = boxBot - boxTop;
      var isVal = chart._k172IsVal !== undefined ? !!chart._k172IsVal : isValChart172(chart);

      chart._k172HitBox = { x: boxX, y: boxTop, w: panelW, h: boxH };

      ctx.save();
      ctx.fillStyle = 'rgba(254, 242, 242, 0.78)';
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(boxX, boxTop, panelW, boxH, 7);
      else ctx.rect(boxX, boxTop, panelW, boxH);
      ctx.fill();
      ctx.stroke();

      var hdrH = 18;
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(boxX, boxTop, panelW, hdrH, [6, 6, 0, 0]);
      else ctx.rect(boxX, boxTop, panelW, hdrH);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 9.5px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TOTAL', boxX + panelW / 2, boxTop + hdrH / 2 + 0.5);

      var maxVal = 0;
      for (var m = 0; m < k; m++) if (items[m].val > maxVal) maxVal = items[m].val;
      if (maxVal <= 0) maxVal = 1;

      var padInX = 8;
      var innerW = Math.max(24, panelW - padInX * 2);
      var barGap = k > 3 ? 3 : 6;
      var barW = Math.max(9, Math.min(36, Math.floor((innerW - barGap * (k - 1)) / k)));
      var groupW = barW * k + barGap * (k - 1);
      var startX = boxX + Math.round((panelW - groupW) / 2);

      var labelZoneTop = boxTop + hdrH + 3;
      var barCeilingY  = boxTop + hdrH + 34;
      var barBaseY     = boxBot - 2;
      var availBarH    = Math.max(16, barBaseY - barCeilingY);

      var ultraTight = (k >= 3 || barW < 28);
      var placed = [];

      for (var i = 0; i < k; i++) {
        var it = items[i];
        var bh = it.val > 0 ? Math.max(4, Math.round((it.val / maxVal) * availBarH)) : 0;
        var bx = startX + i * (barW + barGap);
        var by = barBaseY - bh;

        if (bh > 0) {
          ctx.fillStyle = it.bg || '#4f46e5';
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(bx, by, barW, bh, [4, 4, 0, 0]);
          else ctx.rect(bx, by, barW, bh);
          ctx.fill();
        }

        if (it.val > 0) {
          var txt = fmtCompact172(it.val, isVal, ultraTight);
          var fPx = ultraTight ? 8.5 : 9.2;
          ctx.font = '800 ' + fPx + 'px Inter, Arial, sans-serif';
          var tw = ctx.measureText(txt).width;
          if (tw > panelW - 8 && fPx > 7.8) {
            fPx = 7.8;
            ctx.font = '800 ' + fPx + 'px Inter, Arial, sans-serif';
            tw = ctx.measureText(txt).width;
          }

          var lx = bx + barW / 2;
          var minLx = boxX + tw / 2 + 4;
          var maxLx = boxX + panelW - tw / 2 - 4;
          if (minLx <= maxLx) lx = Math.max(minLx, Math.min(maxLx, lx));
          else lx = boxX + panelW / 2;

          var ly = Math.max(labelZoneTop + fPx + 1, by - 3);
          for (var p = 0; p < placed.length; p++) {
            var prev = placed[p];
            if ((lx - tw / 2 - 2) < prev.x2 && (lx + tw / 2 + 2) > prev.x1 && Math.abs(ly - prev.y) < (fPx + 3)) {
              ly = Math.max(labelZoneTop + fPx + 1, prev.y - (fPx + 3));
            }
          }
          placed.push({ x1: lx - tw / 2, x2: lx + tw / 2, y: ly });

          ctx.fillStyle = (i === 0) ? '#1e1b4b' : (i === 1 ? '#065f46' : (it.txtCol || '#92400e'));
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(txt, lx, ly);
        }
      }

      var capX = boxX + panelW / 2;
      var capY = Math.min((chart.height || (boxBot + 24)) - 13, boxBot + 11);
      ctx.font = '900 10px Inter, Arial, sans-serif';
      ctx.fillStyle = '#dc2626';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TOTAL', capX, capY);

      if (k >= 2 && (items[0].val > 0 || items[1].val > 0)) {
        var cy = items[0].val, ly = items[1].val;
        var gTxt = ly > 0 ? (((cy - ly) >= 0 ? '+' : '') + (((cy - ly) / ly) * 100).toFixed(1) + '%') : (cy > 0 ? '★ NEW' : '');
        if (gTxt && (capY + 11) < (chart.height || (capY + 20))) {
          ctx.font = '800 9px Inter, Arial, sans-serif';
          ctx.fillStyle = (ly > 0 && cy < ly) ? '#dc2626' : '#059669';
          ctx.fillText(gTxt, capX, capY + 11);
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  var tipEl172 = null;
  function ensureTipEl172() {
    if (tipEl172 && document.body.contains(tipEl172)) return tipEl172;
    tipEl172 = document.createElement('div');
    tipEl172.id = 'k172TotalHoverTip';
    tipEl172.style.cssText = 'position:fixed;z-index:100220;pointer-events:none;display:none;background:rgba(15,23,42,0.95);color:#ffffff;padding:8px 11px;border-radius:8px;border:1.5px solid #ef4444;box-shadow:0 10px 26px rgba(0,0,0,0.35);font-size:11.5px;font-weight:700;line-height:1.45;white-space:nowrap;';
    document.body.appendChild(tipEl172);
    return tipEl172;
  }

  document.addEventListener('mousemove', function(ev) {
    var t = ev.target;
    if (!t || t.tagName !== 'CANVAS' || typeof window.Chart === 'undefined' || typeof window.Chart.getChart !== 'function') {
      if (tipEl172) tipEl172.style.display = 'none';
      return;
    }
    var ch = window.Chart.getChart(t);
    if (!ch || !ch._k172HitBox || !ch._k172TotalItems || !ch._k172TotalItems.length) {
      if (tipEl172) tipEl172.style.display = 'none';
      return;
    }
    var rect = t.getBoundingClientRect();
    var mx = ev.clientX - rect.left, my = ev.clientY - rect.top, hb = ch._k172HitBox;
    if (mx >= hb.x && mx <= hb.x + hb.w && my >= hb.y && my <= hb.y + hb.h) {
      var tip = ensureTipEl172(), isVal = !!ch._k172IsVal, items = ch._k172TotalItems;
      var lines = ['<div style="color:#fca5a5;font-size:10.5px;font-weight:900;margin-bottom:3px;border-bottom:1px solid rgba(255,255,255,0.16);padding-bottom:2px;">📊 OVERALL TOTAL</div>'];
      for (var i = 0; i < items.length; i++) {
        lines.push('<div><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:' + (items[i].bg || '#6366f1') + ';margin-right:6px;"></span>' + items[i].label + ': <b style="color:#f8fafc;">' + (isVal ? fmtExactINR(items[i].val) : (fmtExactQty(items[i].val) + ' Pcs')) + '</b></div>');
      }
      if (items.length >= 2 && items[1].val > 0) {
        var pct = (((items[0].val - items[1].val) / items[1].val) * 100).toFixed(1);
        lines.push('<div style="margin-top:3px;color:' + (Number(pct) >= 0 ? '#6ee7b7' : '#fda4af') + ';font-weight:900;">Growth vs LY: ' + (Number(pct) >= 0 ? '+' : '') + pct + '%</div>');
      }
      tip.innerHTML = lines.join('');
      tip.style.display = 'block';
      var left = ev.clientX - tip.offsetWidth - 14;
      if (left < 8) left = ev.clientX + 14;
      tip.style.left = left + 'px';
      tip.style.top = Math.max(8, Math.min(window.innerHeight - tip.offsetHeight - 8, ev.clientY - 24)) + 'px';
    } else if (tipEl172) {
      tipEl172.style.display = 'none';
    }
  }, { passive: true });

  function drawCleanBarLabels172(chart, isVal) {
    try {
      var ctx = chart.ctx; if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;
      var area = chart.chartArea || { top: 20, bottom: chart.height, left: 0, right: chart.width };
      var dsCount = chart.data.datasets.length;
      var catCount = (chart.data.labels || []).length;
      var totalBars = catCount * dsCount;
      var fSize = totalBars > 40 ? 8 : (totalBars > 22 ? 8.8 : 9.8);
      var ultraTight = (totalBars > 16 || (area.right - area.left) < 420);

      ctx.save();
      ctx.font = '700 ' + fSize + 'px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';

      var placed = [];
      var minTopY = Math.max(fSize + 2, area.top - 10);

      for (var i = 0; i < catCount; i++) {
        for (var d = 0; d < dsCount; d++) {
          var meta = chart.getDatasetMeta(d);
          if (!meta || meta.hidden || !Array.isArray(meta.data) || i >= meta.data.length) continue;
          var ds = chart.data.datasets[d];
          var v = Number((ds.data || [])[i]) || 0;
          if (v <= 0) continue;
          var el = meta.data[i];
          if (!el || !isFinite(el.x) || !isFinite(el.y)) continue;

          var txt = fmtCompact172(v, isVal, ultraTight);
          var tw = ctx.measureText(txt).width + 3;
          var nudge = (dsCount === 2) ? (d === 0 ? -1.5 : 1.5) : 0;
          var x = Math.round(el.x + nudge);
          var minX = area.left + tw / 2 + 1;
          var maxX = area.right - tw / 2 - 1;
          if (minX <= maxX) x = Math.max(minX, Math.min(maxX, x));

          var y = Math.max(minTopY, Math.round(el.y) - 3);
          var stepY = Math.ceil(fSize + 3);
          var tries = 0;
          while (tries < 5) {
            var hit = false;
            for (var p = 0; p < placed.length; p++) {
              var b = placed[p];
              if ((x - tw / 2 - 1) < b.x2 && (x + tw / 2 + 1) > b.x1 && Math.abs(y - b.y) < stepY) { hit = true; break; }
            }
            if (!hit) break;
            var nextY = y - stepY;
            if (nextY < minTopY) break;
            y = nextY;
            tries++;
          }
          placed.push({ x1: x - tw / 2, x2: x + tw / 2, y: y });
          ctx.fillStyle = ds._k169TxtCol || (d === 0 ? '#0f172a' : (isVal ? '#047857' : '#92400e'));
          ctx.fillText(txt, x, y);
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function drawCleanGrowthLabels172(chart) {
    try {
      var ctx = chart.ctx; if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;
      var area = chart.chartArea || { left: 0, right: chart.width, top: 0, bottom: chart.height };
      var meta = chart.getDatasetMeta(0);
      var vals = (chart.data.datasets[0] && chart.data.datasets[0].data) || [];
      if (!meta || meta.hidden || !Array.isArray(meta.data)) return;

      ctx.save();
      ctx.font = '700 10px Inter, Arial, sans-serif';
      ctx.textBaseline = 'middle';

      for (var i = 0; i < meta.data.length && i < vals.length; i++) {
        var v = Number(vals[i]);
        if (!isFinite(v) || v === 0) continue;
        var el = meta.data[i];
        if (!el || !isFinite(el.x) || !isFinite(el.y)) continue;
        var lbl = (v > 0 ? '+' : '') + Number(v.toFixed(1)) + '%';
        var tw = ctx.measureText(lbl).width;

        if (v < 0) {
          if (el.x - tw - 5 >= area.left + 2) { ctx.textAlign = 'right'; ctx.fillStyle = '#b91c1c'; ctx.fillText(lbl, el.x - 5, el.y); }
          else { ctx.textAlign = 'left'; ctx.fillStyle = '#b91c1c'; ctx.fillText(lbl, Math.max(area.left + 3, el.x + 5), el.y); }
        } else {
          if (el.x + tw + 6 <= area.right - 2) { ctx.textAlign = 'left'; ctx.fillStyle = '#065f46'; ctx.fillText(lbl, el.x + 5, el.y); }
          else { ctx.textAlign = 'right'; ctx.fillStyle = '#ffffff'; ctx.fillText(lbl, el.x - 5, el.y); }
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function ensureLabelPluginWrappedNow172() {
    if (typeof window.Chart === 'undefined') return;
    var p = null;
    try { if (window.Chart.registry && window.Chart.registry.plugins) p = window.Chart.registry.plugins.get('kritoDataLabelsV1652'); } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; }
    }
    if (!p || typeof p.afterDatasetsDraw !== 'function' || p.afterDatasetsDraw._v16172) return;

    var prevDraw = p.afterDatasetsDraw;
    p.afterDatasetsDraw = function(chart) {
      var cid = getCid172(chart);
      if (cid === 'k169CatTrendChart' || cid === 'k169CatTrendExpCanvas' || cid === 'k97ChartValBar' || cid === 'k97ChartQtyBar') {
        drawCleanBarLabels172(chart, isValChart172(chart));
        return;
      }
      if (cid === 'k97ChartGrowthBar') {
        drawCleanGrowthLabels172(chart);
        return;
      }
      return prevDraw.apply(this, arguments);
    };
    p.afterDatasetsDraw._v16172 = true;
  }

  function disarmOldPlugins172() {
    if (typeof window.Chart === 'undefined' || !window.Chart.registry || !window.Chart.registry.plugins) return;
    ['kritoTotalRedBoxV16169', 'kritoSplitScaleTotalBoxV16170', 'kritoZeroLatencyCleanV16171', 'kritoFifthLblV16169B', 'kritoGlobalChartLockV16166'].forEach(function(pid) {
      try {
        var op = window.Chart.registry.plugins.get(pid);
        if (op) {
          op.beforeUpdate = function() {};
          op.beforeLayout = function() {};
          op.beforeDatasetsDraw = function() {};
          op.afterDatasetsDraw = function() {};
          op.afterDraw = function() {};
        }
      } catch (e) {}
    });
  }

  function installRockSolidEngine172() {
    if (typeof window.Chart === 'undefined') return false;
    disarmOldPlugins172();
    ensureLabelPluginWrappedNow172();

    if (typeof window.Chart.register === 'function' && !window.Chart.register._v16172) {
      var origReg = window.Chart.register;
      window.Chart.register = function() {
        var res = origReg.apply(this, arguments);
        disarmOldPlugins172();
        ensureLabelPluginWrappedNow172();
        return res;
      };
      window.Chart.register._v16172 = true;
    }

    try {
      var exists = window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoRockSolidChartsV16172');
      if (!exists && typeof window.Chart.register === 'function') {
        window.Chart.register({
          id: 'kritoRockSolidChartsV16172',
          beforeUpdate: function(chart) {
            disarmOldPlugins172();
            ensureLabelPluginWrappedNow172();
            if (!isCatModalChart172(chart)) return;
            extractAndStripTotal172(chart);
            syncExpandedTotals172(chart);
            lockPersistentConfigOptions172(chart);
          },
          beforeDatasetsDraw: function() {
            ensureLabelPluginWrappedNow172();
          },
          afterDatasetsDraw: function(chart) {
            var has52 = false;
            try { has52 = !!(window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoDataLabelsV1652')); } catch (e) {}
            if (!has52) {
              var cid = getCid172(chart);
              if (cid === 'k169CatTrendChart' || cid === 'k169CatTrendExpCanvas' || cid === 'k97ChartValBar' || cid === 'k97ChartQtyBar') {
                drawCleanBarLabels172(chart, isValChart172(chart));
              } else if (cid === 'k97ChartGrowthBar') {
                drawCleanGrowthLabels172(chart);
              }
            }
          },
          afterDraw: function(chart) {
            if (isCatModalChart172(chart)) {
              chart._k172HasDrawn = true;
              drawSplitTotalBox172(chart);
            }
          }
        });
      }
    } catch (e) {}

    var proto = window.Chart.prototype;
    if (proto && typeof proto.resize === 'function' && !proto.resize._v16172) {
      var prevR = proto.resize;
      var wR = function(w, h) {
        if (isCatModalChart172(this) && w === undefined && h === undefined && this.canvas && this.canvas.parentElement) {
          var pw = this.canvas.parentElement.clientWidth || 0;
          var ph = this.canvas.parentElement.clientHeight || 0;
          var dpr = window.devicePixelRatio || 1;
          // Skip redundant background resize storms when container dimensions haven't changed!
          if (
            this._k172HasDrawn &&
            this.canvas.width >= 40 && this.canvas.height >= 40 &&
            Math.abs(pw - (this._k172LastPW || 0)) <= 2 &&
            Math.abs(ph - (this._k172LastPH || 0)) <= 2 &&
            Math.abs((this.currentDevicePixelRatio || dpr) - dpr) < 0.05
          ) {
            return;
          }
          this._k172LastPW = pw;
          this._k172LastPH = ph;
          lockPersistentConfigOptions172(this);
        }
        return prevR.apply(this, arguments);
      };
      wR._v16172 = true;
      proto.resize = wR;
    }

    if (proto && typeof proto.update === 'function' && !proto.update._v16172) {
      var prevU = proto.update;
      var wU = function(mode) {
        ensureLabelPluginWrappedNow172();
        if (isCatModalChart172(this)) {
          extractAndStripTotal172(this);
          syncExpandedTotals172(this);
          lockPersistentConfigOptions172(this);

          var sig = fullChartSig172(this);
          var pw = (this.canvas && this.canvas.parentElement) ? (this.canvas.parentElement.clientWidth || 0) : 0;
          var ph = (this.canvas && this.canvas.parentElement) ? (this.canvas.parentElement.clientHeight || 0) : 0;

          // Skip redundant background updates when data, totals & size are identical!
          if (
            mode !== 'active' &&
            this._k172HasDrawn &&
            this._k172LastSig === sig &&
            Math.abs(pw - (this._k172LastPW || 0)) <= 2 &&
            Math.abs(ph - (this._k172LastPH || 0)) <= 2 &&
            this.canvas && this.canvas.width >= 40 && this.canvas.height >= 40
          ) {
            return;
          }
          this._k172LastSig = sig;
          this._k172LastPW = pw;
          this._k172LastPH = ph;
        }
        return prevU.apply(this, arguments);
      };
      wU._v16172 = true;
      proto.update = wU;
    }
    return true;
  }

  installRockSolidEngine172();
  document.addEventListener('DOMContentLoaded', installRockSolidEngine172);
  window.addEventListener('load', installRockSolidEngine172);
})();

/* ===== BLOCK S116_installBossViewFullKpiAndGraphAddonV16174 ===== */
(function installBossViewFullKpiAndGraphAddonV16174() {
  if (window._kritoV16174BossAddonInstalled) return;
  window._kritoV16174BossAddonInstalled = true;
  window._kritoV16173BossAddonInstalled = true;

  var FY_MON_ORDER = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var STATE_RULES = [
    { state: 'Jammu & Kashmir', kws: ['JAMMU','SRINAGAR','UDHAMPUR','GANGYAL','JANIPUR','SUNDERBANI','VIJAYPUR','RS PURA','R S PURA','TALAB TILLO','CHANNI HIMMAT','CHANNI','PURANI MANDI','RAGHUNATH BAZAR','RESIDENCY ROAD','GANDHI NAGAR','BAHU PLAZA','TRIKUTA','SATWARI','NAGROTA','KATRA','ANANTNAG','BARAMULLA','KATHUA','SAMBA','RAJOURI','POONCH','SOPORE','PULWAMA','KUPWARA','REASI','DODA','KISHTWAR','AKHNOOR','BISHNAH','J&K','J & K','JK'] },
    { state: 'Ladakh', kws: ['LEH','KARGIL','LADAKH'] },
    { state: 'Chandigarh', kws: ['CHANDIGARH','CHD','ELANTE','MANIMAJRA','MANI MAJRA','SEC 17','SEC-17','SECTOR 17','SEC 22','SEC-22','SECTOR 22','SEC 35','SEC-35','SECTOR 35','SEC 8','SEC-8','SEC 9','SEC-9','SEC 19','SEC 34'] },
    { state: 'Punjab', kws: ['PUNJAB','MOHALI','PH7','PH-7','PH 7','PHASE 7','PHASE-7','PHASE 3','PHASE 5','PHASE 10','PHASE 11','VR PUNJAB','KHARAR','ZIRAKPUR','DERABASSI','DERA BASSI','KHANNA','PATIALA','LUDHIANA','LDH','AMRITSAR','ASR','JALANDHAR','JLD','BATHINDA','BHATINDA','PATHANKOT','BATALA','NAWANSHAR','NAWANSHAHR','SBS NAGAR','MALOUT','MANSA','MOGA','FIROZPUR','FEROZEPUR','HOSHIARPUR','PHAGWARA','SANGRUR','BARNALA','KAPURTHALA','ABOHAR','MUKTSAR','FARIDKOT','ROPAR','RUPNAGAR','GURDASPUR','FATEHGARH','SIRHIND','SUNAM','DHURI','NABHA','RAJPURA','JAGRAON','TARN TARAN','KOTKAPURA','FAZILKA','SAMANA','MALERKOTLA','MANDI GOBINDGARH','GOBINDGARH','NANGAL','ANANDPUR','KURALI','MORINDA','BANUR','LALRU','DASUYA','MUKERIAN','GARHSHANKAR','NAKODAR','PHILLAUR','DORAHA','RAIKOT','MACHHIWARA','PB'] },
    { state: 'Himachal Pradesh', kws: ['HIMACHAL','SHIMLA','SOLAN','MANDI','KANGRA','HAMIRPUR','UNA','BADDI','DHARAMSHALA','DHARAMSALA','KULLU','MANALI','BILASPUR','CHAMBA','PALAMPUR','NAHAN','PAONTA','SUNDERNAGAR','SUNDER NAGAR','SANJAULI','PARWANOO','NALAGARH','DALHOUSIE','KASAULI','NURPUR','DEHRA','HP'] },
    { state: 'Haryana', kws: ['HARYANA','PANCHKULA','PKL','AMBALA','KARNAL','PANIPAT','SONIPAT','ROHTAK','HISAR','HISSAR','SIRSA','KURUKSHETRA','YAMUNANAGAR','YAMUNA NAGAR','JAGADHRI','KAITHAL','JIND','BHIWANI','REWARI','FARIDABAD','GURUGRAM','GURGAON','BAHADURGARH','PALWAL','FATEHABAD','PINJORE','KALKA','SHAHABAD','PEHOWA','THANESAR','TOHANA','HANSI','GOHANA','HR'] },
    { state: 'Delhi / NCR', kws: ['DELHI','NEW DELHI','NOIDA','GHAZIABAD','NCR'] },
    { state: 'Uttarakhand', kws: ['UTTARAKHAND','DEHRADUN','HARIDWAR','ROORKEE','HALDWANI','RISHIKESH','NAINITAL','RUDRAPUR','KASHIPUR','UK'] },
    { state: 'Uttar Pradesh', kws: ['UTTAR PRADESH','LUCKNOW','KANPUR','AGRA','MEERUT','VARANASI','MORADABAD','BAREILLY','SAHARANPUR','MUZAFFARNAGAR','ALIGARH','MATHURA'] },
    { state: 'Rajasthan', kws: ['RAJASTHAN','JAIPUR','JODHPUR','UDAIPUR','KOTA','AJMER','BIKANER','GANGANAGAR','ALWAR'] }
  ].map(function(r) {
    return {
      state: r.state,
      rxs: r.kws.map(function(kw) {
        return new RegExp('(?:^|[^A-Z0-9])' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s\\-]+') + '(?:$|[^A-Z0-9])', 'i');
      })
    };
  });

  var TOWN_RULES = [
    ['Jammu', ['JAMMU','GANGYAL','JANIPUR','TALAB TILLO','CHANNI HIMMAT','CHANNI','PURANI MANDI','RAGHUNATH BAZAR','RESIDENCY ROAD','GANDHI NAGAR','BAHU PLAZA','TRIKUTA','SATWARI','NAGROTA']],
    ['Srinagar', ['SRINAGAR']], ['Udhampur', ['UDHAMPUR']], ['Katra', ['KATRA']], ['Kathua', ['KATHUA']],
    ['Samba', ['SAMBA']], ['Anantnag', ['ANANTNAG']], ['Baramulla', ['BARAMULLA']], ['Rajouri', ['RAJOURI']],
    ['Poonch', ['POONCH']], ['Sopore', ['SOPORE']], ['Pulwama', ['PULWAMA']], ['Kupwara', ['KUPWARA']],
    ['Reasi', ['REASI']], ['Doda', ['DODA']], ['Kishtwar', ['KISHTWAR']], ['Akhnoor', ['AKHNOOR']],
    ['Bishnah', ['BISHNAH']], ['Vijaypur', ['VIJAYPUR']], ['RS Pura', ['RS PURA','R S PURA']], ['Sunderbani', ['SUNDERBANI']],
    ['Leh', ['LEH']], ['Kargil', ['KARGIL']],
    ['Chandigarh', ['CHANDIGARH','CHD','ELANTE','MANIMAJRA','MANI MAJRA','SEC 17','SEC-17','SECTOR 17','SEC 22','SEC-22','SECTOR 22','SEC 35','SEC-35','SECTOR 35','SEC 8','SEC-8','SEC 9','SEC-9','SEC 19','SEC 34']],
    ['Mohali', ['MOHALI','PH7','PH-7','PH 7','PHASE 7','PHASE-7','PHASE 3','PHASE 5','PHASE 10','PHASE 11','VR PUNJAB']],
    ['Kharar', ['KHARAR']], ['Zirakpur', ['ZIRAKPUR']], ['Derabassi', ['DERABASSI','DERA BASSI']],
    ['Khanna', ['KHANNA']], ['Patiala', ['PATIALA']], ['Ludhiana', ['LUDHIANA','LDH']],
    ['Amritsar', ['AMRITSAR','ASR']], ['Jalandhar', ['JALANDHAR','JLD']], ['Bathinda', ['BATHINDA','BHATINDA']],
    ['Pathankot', ['PATHANKOT']], ['Batala', ['BATALA']], ['Nawanshahr', ['NAWANSHAR','NAWANSHAHR','SBS NAGAR']],
    ['Malout', ['MALOUT']], ['Mansa', ['MANSA']], ['Moga', ['MOGA']], ['Firozpur', ['FIROZPUR','FEROZEPUR']],
    ['Hoshiarpur', ['HOSHIARPUR']], ['Phagwara', ['PHAGWARA']], ['Sangrur', ['SANGRUR']], ['Barnala', ['BARNALA']],
    ['Kapurthala', ['KAPURTHALA']], ['Abohar', ['ABOHAR']], ['Muktsar', ['MUKTSAR']], ['Faridkot', ['FARIDKOT']],
    ['Ropar', ['ROPAR','RUPNAGAR']], ['Gurdaspur', ['GURDASPUR']], ['Sirhind', ['SIRHIND','FATEHGARH']],
    ['Sunam', ['SUNAM']], ['Dhuri', ['DHURI']], ['Nabha', ['NABHA']], ['Rajpura', ['RAJPURA']],
    ['Jagraon', ['JAGRAON']], ['Tarn Taran', ['TARN TARAN']], ['Kotkapura', ['KOTKAPURA']], ['Fazilka', ['FAZILKA']],
    ['Samana', ['SAMANA']], ['Malerkotla', ['MALERKOTLA']], ['Mandi Gobindgarh', ['MANDI GOBINDGARH','GOBINDGARH']],
    ['Nangal', ['NANGAL']], ['Anandpur Sahib', ['ANANDPUR']], ['Kurali', ['KURALI']], ['Morinda', ['MORINDA']],
    ['Banur', ['BANUR']], ['Lalru', ['LALRU']], ['Dasuya', ['DASUYA']], ['Mukerian', ['MUKERIAN']],
    ['Garhshankar', ['GARHSHANKAR']], ['Nakodar', ['NAKODAR']], ['Phillaur', ['PHILLAUR']],
    ['Doraha', ['DORAHA']], ['Raikot', ['RAIKOT']], ['Machhiwara', ['MACHHIWARA']],
    ['Shimla', ['SHIMLA','SANJAULI']], ['Solan', ['SOLAN']], ['Mandi', ['MANDI']], ['Kangra', ['KANGRA']],
    ['Hamirpur', ['HAMIRPUR']], ['Una', ['UNA']], ['Baddi', ['BADDI']], ['Dharamshala', ['DHARAMSHALA','DHARAMSALA']],
    ['Kullu', ['KULLU']], ['Manali', ['MANALI']], ['Bilaspur', ['BILASPUR']], ['Chamba', ['CHAMBA']],
    ['Palampur', ['PALAMPUR']], ['Nahan', ['NAHAN']], ['Paonta Sahib', ['PAONTA']], ['Sundernagar', ['SUNDERNAGAR','SUNDER NAGAR']],
    ['Parwanoo', ['PARWANOO']], ['Nalagarh', ['NALAGARH']], ['Dalhousie', ['DALHOUSIE']], ['Kasauli', ['KASAULI']],
    ['Nurpur', ['NURPUR']], ['Dehra', ['DEHRA']],
    ['Panchkula', ['PANCHKULA','PKL']], ['Ambala', ['AMBALA']], ['Karnal', ['KARNAL']], ['Panipat', ['PANIPAT']],
    ['Sonipat', ['SONIPAT']], ['Rohtak', ['ROHTAK']], ['Hisar', ['HISAR','HISSAR']], ['Sirsa', ['SIRSA']],
    ['Kurukshetra', ['KURUKSHETRA','THANESAR']], ['Yamunanagar', ['YAMUNANAGAR','YAMUNA NAGAR']], ['Jagadhri', ['JAGADHRI']],
    ['Kaithal', ['KAITHAL']], ['Jind', ['JIND']], ['Bhiwani', ['BHIWANI']], ['Rewari', ['REWARI']],
    ['Faridabad', ['FARIDABAD']], ['Gurugram', ['GURUGRAM','GURGAON']], ['Bahadurgarh', ['BAHADURGARH']],
    ['Palwal', ['PALWAL']], ['Fatehabad', ['FATEHABAD']], ['Pinjore', ['PINJORE']], ['Kalka', ['KALKA']],
    ['Shahabad', ['SHAHABAD']], ['Pehowa', ['PEHOWA']], ['Tohana', ['TOHANA']], ['Hansi', ['HANSI']], ['Gohana', ['GOHANA']],
    ['Delhi', ['NEW DELHI','DELHI']], ['Noida', ['NOIDA']], ['Ghaziabad', ['GHAZIABAD']],
    ['Dehradun', ['DEHRADUN']], ['Haridwar', ['HARIDWAR']], ['Roorkee', ['ROORKEE']], ['Haldwani', ['HALDWANI']],
    ['Rishikesh', ['RISHIKESH']], ['Nainital', ['NAINITAL']], ['Rudrapur', ['RUDRAPUR']], ['Kashipur', ['KASHIPUR']],
    ['Lucknow', ['LUCKNOW']], ['Kanpur', ['KANPUR']], ['Agra', ['AGRA']], ['Meerut', ['MEERUT']],
    ['Varanasi', ['VARANASI']], ['Moradabad', ['MORADABAD']], ['Bareilly', ['BAREILLY']], ['Saharanpur', ['SAHARANPUR']],
    ['Muzaffarnagar', ['MUZAFFARNAGAR']], ['Aligarh', ['ALIGARH']], ['Mathura', ['MATHURA']],
    ['Jaipur', ['JAIPUR']], ['Jodhpur', ['JODHPUR']], ['Udaipur', ['UDAIPUR']], ['Kota', ['KOTA']],
    ['Ajmer', ['AJMER']], ['Bikaner', ['BIKANER']], ['Sri Ganganagar', ['GANGANAGAR']], ['Alwar', ['ALWAR']]
  ].map(function(pair) {
    return {
      town: pair[0],
      rxs: pair[1].map(function(kw) {
        return new RegExp('(?:^|[^A-Z0-9])' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s\\-]+') + '(?:$|[^A-Z0-9])', 'i');
      })
    };
  });

  if (!document.getElementById('kritoV16174BossAddonCss')) {
    var st = document.createElement('style');
    st.id = 'kritoV16174BossAddonCss';
    st.textContent = [
      '#k174BossRedBoxBar{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;margin-left:auto;margin-right:8px;}',
      '.k174-mrp-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:8px;border:1.5px solid #cbd5e1;background:#ffffff;color:#334155;font-size:11.5px;font-weight:900;cursor:pointer;white-space:nowrap;transition:0.15s;}',
      '.k174-mrp-btn:hover{border-color:#d97706;background:#fffbeb;color:#92400e;}',
      '.k174-mrp-btn.is-on{background:linear-gradient(135deg,#d97706,#f59e0b);color:#ffffff;border-color:#b45309;box-shadow:0 2px 8px rgba(217,119,6,0.35);}',
      '.k174-rb-sel{padding:5px 8px;border-radius:8px;border:1.5px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:11.5px;font-weight:800;cursor:pointer;max-width:155px;transition:0.15s;}',
      '.k174-rb-sel:hover{border-color:#6366f1;}',
      '.k174-rb-sel.is-flt-on{border-color:#4f46e5;background:#eef2ff;color:#312e81;}',
      '#k174StockSub2Sel{max-width:195px;border-color:#f59e0b !important;background:#fffbeb !important;color:#92400e !important;}',
      '#k174StockSub2Sel.is-sub2-on{background:linear-gradient(135deg,#fef3c7,#fde68a) !important;color:#78350f !important;font-weight:900 !important;}',
      '#k174BossActiveTag{font-size:10.5px;font-weight:900;background:rgba(245,158,11,0.2);color:#fde68a;border:1px solid rgba(251,191,36,0.55);padding:2px 8px;border-radius:99px;white-space:nowrap;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var B174 = {
    mrpOn: true,       // DEFAULT ON (Clicked) -> BOSS VIEW KPIs & Graphs show Total MRP (₹)!
    town: 'ALL',
    state: 'ALL',
    status: 'ALL',
    stockSub2: 'ALL'
  };

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) { return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;'); }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s).replace(/[-–—]?\s*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)\s*$/g, '').replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(2) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + 'k';
    return sg + '₹' + Math.round(a);
  }
  function growthBadgeHtml174(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function daysInMon(yr, m1) { return new Date(yr, m1, 0).getDate(); }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function fyStart(fy) { var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); return m ? parseInt(m[1], 10) : 0; }
  function shiftFy(fy, dy) { var s = fyStart(fy); return s ? ((s + dy) + '-' + pad2((s + dy + 1) % 100)) : ''; }
  function fyMonthsList(fy) {
    var sy = fyStart(fy); if (!sy) return [];
    return ['APR-'+sy,'MAY-'+sy,'JUN-'+sy,'JUL-'+sy,'AUG-'+sy,'SEP-'+sy,'OCT-'+sy,'NOV-'+sy,'DEC-'+sy,'JAN-'+(sy+1),'FEB-'+(sy+1),'MAR-'+(sy+1)];
  }
  function getCaseEntry(obj, key) {
    if (!obj || !key) return null;
    if (obj[key] !== undefined) return obj[key];
    var ku = normUp(key), ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) if (normUp(ks[i]) === ku) return obj[ks[i]];
    return null;
  }
  function getDatasetForType(typeKey) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
      var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
      if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey] && LIVE_PAYLOAD.datasets[typeKey][br]) return LIVE_PAYLOAD.datasets[typeKey][br];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    } catch (e) {}
    return {};
  }
  function getAllowedSet(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s41 = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s41 && s41.size > 0) {
        var out = new Set();
        s41.forEach(function(v) { out.add(normUp(v)); });
        return out;
      }
    }
    return null;
  }
  function isSubValOk(valName, allowSet, subFilter) {
    var vu = normUp(valName);
    if (subFilter && subFilter !== 'ALL') return vu === normUp(subFilter);
    if (allowSet) return allowSet.has(vu);
    return vu.indexOf('PROMO') === -1;
  }
  function getFySpec174(selFy) {
    var now = new Date(), ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    var curFyStart = nm <= 3 ? (ny - 1) : ny;
    var curFy = curFyStart + '-' + pad2((curFyStart + 1) % 100);
    if (selFy === curFy) {
      var fyIdx = nm >= 4 ? (nm - 4) : (nm + 8);
      var cutDay = Math.max(1, Math.min(nd - 1, daysInMon(ny, nm)));
      return { isRunningFy: true, maxIdx: fyIdx, cutDay: cutDay, tag: 'Apr – Till ' + cutDay + ' ' + (SHORT_MON[nm] || '') };
    }
    return { isRunningFy: false, maxIdx: 11, cutDay: 31, tag: 'Full FY (Apr – Mar)' };
  }

  function detectState174(txt) {
    if (!txt) return '';
    var u = String(txt).toUpperCase();
    for (var i = 0; i < STATE_RULES.length; i++) {
      var rxs = STATE_RULES[i].rxs;
      for (var j = 0; j < rxs.length; j++) if (rxs[j].test(u)) return STATE_RULES[i].state;
    }
    return '';
  }
  function getUnitState174(uName, pName, mName, expSt) {
    if (expSt && String(expSt).trim()) return String(expSt).trim();
    return detectState174(uName) || detectState174(pName) || detectState174(mName) || 'Other / Unmapped';
  }
  function detectTown174(txt) {
    if (!txt) return '';
    var u = String(txt).toUpperCase();
    for (var i = 0; i < TOWN_RULES.length; i++) {
      var rxs = TOWN_RULES[i].rxs;
      for (var j = 0; j < rxs.length; j++) if (rxs[j].test(u)) return TOWN_RULES[i].town;
    }
    return '';
  }
  function getUnitTown174(uName, pName, expTown) {
    if (expTown && String(expTown).trim()) return String(expTown).trim();
    return detectTown174(uName) || detectTown174(pName) || 'Other / Unmapped';
  }
  function getStatusMap174() {
    return (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.pendingPartyStatuses && typeof LIVE_PAYLOAD.pendingPartyStatuses === 'object')
      ? LIVE_PAYLOAD.pendingPartyStatuses : {};
  }
  function getUnitStatus174(pName, uName, inlineSt) {
    var st = String(inlineSt || '').trim();
    if (!st) {
      var mp = getStatusMap174();
      var uUp = normUp(uName), pUp = normUp(pName), pSb = stripBrand(pName);
      st = (uUp && mp[uUp]) || (pUp && mp[pUp]) || (pSb && mp[pSb]) || '';
    }
    var su = normUp(st);
    if (!su || su === 'PENDING' || su === 'OPEN' || su === 'NONE' || su === '-' || su === 'ACTIVE') return 'Active';
    return String(st).trim();
  }

  function isBossAnnualViewActive174() {
    var asa = document.getElementById('kritoAsaRootV16126');
    var sel = document.getElementById('kritoBossModeSelV16126');
    return !!(asa && sel && sel.value === 'ANNUAL_SUMMARY' && (typeof VIEW_MODE === 'undefined' || VIEW_MODE === 'GRAPHS'));
  }
  function hasStoreFilter174() {
    return (B174.town !== 'ALL' || B174.state !== 'ALL' || B174.status !== 'ALL');
  }
  function unitMatchesFilters174(uName, pName, mName, expSt, expTown, expStatus) {
    if (B174.state !== 'ALL' && normUp(getUnitState174(uName, pName, mName, expSt)) !== normUp(B174.state)) return false;
    if (B174.town !== 'ALL' && normUp(getUnitTown174(uName, pName, expTown)) !== normUp(B174.town)) return false;
    if (B174.status !== 'ALL' && normUp(getUnitStatus174(pName, uName, expStatus)) !== normUp(B174.status)) return false;
    return true;
  }
  function periodHasAnyMrp174(pObj) {
    if (!pObj) return false;
    var gt = pObj.grandTotal || pObj.summary;
    if (gt && Number(gt.mrp) > 0) return true;
    if (Array.isArray(pObj.stores)) {
      for (var i = 0; i < pObj.stores.length; i++) if (Number(pObj.stores[i].mrp) > 0) return true;
    }
    return false;
  }
  function periodSupportsHeader174(pObj, hdr) {
    if (!pObj || !hdr || hdr === 'ALL_WITH_PROMO') return false;
    if (pObj.cube && Array.isArray(pObj.cube.h) && pObj.cube.h.some(function(h) { return normUp(h) === normUp(hdr); })) return true;
    if (pObj.attributes && getCaseEntry(pObj.attributes, hdr)) return true;
    return false;
  }

  // CORE METRIC ENGINE (MRP + TOWN + STATE + STATUS + BOTH GROUP FILTERS)
  function getFilteredStoreShare174(pObj, isSellIn) {
    if (!hasStoreFilter174() || !pObj) return { active: false, qRatio: 1, nRatio: 1, mRatio: 1, qty: 0, net: 0, mrp: 0 };
    if (!Array.isArray(pObj.stores) || pObj.stores.length === 0) {
      return isSellIn
        ? { active: false, qRatio: 1, nRatio: 1, mRatio: 1, qty: 0, net: 0, mrp: 0 }
        : { active: true, qRatio: 0, nRatio: 0, mRatio: 0, qty: 0, net: 0, mrp: 0 };
    }
    if (isSellIn && pObj.stores.length <= 1) {
      return { active: false, qRatio: 1, nRatio: 1, mRatio: 1, qty: 0, net: 0, mrp: 0 };
    }

    var totQ = 0, totN = 0, totM = 0, mQ = 0, mN = 0, mM = 0;
    for (var s = 0; s < pObj.stores.length; s++) {
      var st = pObj.stores[s]; if (!st || !st.party) continue;
      var subs = (Array.isArray(st.subStores) && st.subStores.length > 0)
        ? st.subStores
        : [{ store: st.party, manager: st.manager || '', state: st.state || '', town: st.town || st.city || '', status: st.status || '', qty: st.qty, net: st.net, mrp: st.mrp }];
      for (var u = 0; u < subs.length; u++) {
        var su = subs[u]; if (!su) continue;
        var q = Number(su.qty) || 0, n = Number(su.net) || 0, m = Number(su.mrp) || 0;
        totQ += q; totN += n; totM += m;
        if (unitMatchesFilters174(su.store || st.party, st.party, su.manager || st.manager, su.state || st.state, su.town || su.city || st.town || st.city, su.status || st.status)) {
          mQ += q; mN += n; mM += m;
        }
      }
    }
    return {
      active: true, qty: mQ, net: mN, mrp: mM,
      qRatio: totQ > 0 ? (mQ / totQ) : 0,
      nRatio: totN > 0 ? (mN / totN) : 0,
      mRatio: totM > 0 ? (mM / totM) : (totN > 0 ? (mN / totN) : 0)
    };
  }

  function getPeriodMetrics174(pObj, hdr1, sub1, hdr2, sub2, isSellIn) {
    var out = { qty: 0, net: 0, mrp: 0, hasData: false };
    if (!pObj) return out;
    var hasSub1 = !!(sub1 && sub1 !== 'ALL');
    var effHdr2 = (hdr2 && sub2 && sub2 !== 'ALL' && normUp(hdr2) !== normUp(hdr1) && periodSupportsHeader174(pObj, hdr2)) ? hdr2 : '';
    var hasSub2 = !!effHdr2;
    var hasRealMrp = periodHasAnyMrp174(pObj);
    var stFilt = getFilteredStoreShare174(pObj, isSellIn);

    if ((hasSub2 || stFilt.active) && pObj.cube && Array.isArray(pObj.cube.h) && Array.isArray(pObj.cube.r)) {
      var ci1 = (hdr1 && hdr1 !== 'ALL_WITH_PROMO') ? pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(hdr1); }) : -1;
      var ci2 = hasSub2 ? pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(effHdr2); }) : -1;
      if ((!hasSub2 || ci2 !== -1) && (!hasSub1 || ci1 !== -1)) {
        var allow1 = (ci1 !== -1) ? getAllowedSet(hdr1) : null;
        var allow2 = (ci2 !== -1) ? getAllowedSet(effHdr2) : null;
        var pDict = pObj.cube.p || [];
        var v1 = ci1 !== -1 ? (pObj.cube.v[ci1] || []) : null;
        var v2 = ci2 !== -1 ? (pObj.cube.v[ci2] || []) : null;
        var off = 1 + pObj.cube.h.length;

        var partyUnitScale = null;
        if (stFilt.active && Array.isArray(pObj.stores)) {
          partyUnitScale = {};
          for (var si = 0; si < pObj.stores.length; si++) {
            var st = pObj.stores[si]; if (!st || !st.party) continue;
            var pc = comp(st.party);
            var subs = (Array.isArray(st.subStores) && st.subStores.length > 0) ? st.subStores : [{ store: st.party, manager: st.manager || '', state: st.state || '', town: st.town || st.city || '', status: st.status || '', qty: st.qty, net: st.net, mrp: st.mrp }];
            var pTotQ = 0, pMatQ = 0, pTotN = 0, pMatN = 0, pTotM = 0, pMatM = 0;
            for (var ui = 0; ui < subs.length; ui++) {
              var su = subs[ui];
              pTotQ += Number(su.qty) || 0; pTotN += Number(su.net) || 0; pTotM += Number(su.mrp) || 0;
              if (unitMatchesFilters174(su.store || st.party, st.party, su.manager || st.manager, su.state || st.state, su.town || su.city || st.town || st.city, su.status || st.status)) {
                pMatQ += Number(su.qty) || 0; pMatN += Number(su.net) || 0; pMatM += Number(su.mrp) || 0;
              }
            }
            if (pMatQ > 0 || pMatN > 0 || pMatM > 0) {
              partyUnitScale[pc] = {
                q: pTotQ > 0 ? (pMatQ / pTotQ) : 1,
                n: pTotN > 0 ? (pMatN / pTotN) : 1,
                m: pTotM > 0 ? (pMatM / pTotM) : (pTotN > 0 ? (pMatN / pTotN) : 1)
              };
            }
          }
        }

        var cQ = 0, cN = 0, cM = 0, hit = false;
        for (var r = 0; r < pObj.cube.r.length; r++) {
          var tup = pObj.cube.r[r], scQ = 1, scN = 1, scM = 1;
          if (partyUnitScale) {
            var ps = partyUnitScale[comp(pDict[tup[0]] || '')];
            if (!ps) continue;
            scQ = ps.q; scN = ps.n; scM = ps.m;
          }
          if (ci1 !== -1 && !isSubValOk(v1[tup[1 + ci1]], allow1, sub1)) continue;
          if (ci2 !== -1 && !isSubValOk(v2[tup[1 + ci2]], allow2, sub2)) continue;
          cQ += (Number(tup[off]) || 0) * scQ;
          cN += (Number(tup[off + 1]) || 0) * scN;
          cM += (Number(tup[off + 2]) || 0) * scM;
          hit = true;
        }
        return { qty: Math.round(cQ), net: Math.round(cN), mrp: Math.round(hasRealMrp ? cM : cN), hasData: hit };
      }
    }

    var useFull = (!hdr1 || hdr1 === 'ALL_WITH_PROMO') && !hasSub1;
    var gt = pObj.grandTotal || pObj.summary || { qty: 0, net: 0, mrp: 0 };
    var fullQ = Number(gt.qty) || 0, fullN = Number(gt.net) || 0, fullM = Number(gt.mrp) || 0;
    if (!fullQ && !fullN && Array.isArray(pObj.stores)) {
      for (var i = 0; i < pObj.stores.length; i++) {
        fullQ += Number(pObj.stores[i].qty) || 0;
        fullN += Number(pObj.stores[i].net) || 0;
        fullM += Number(pObj.stores[i].mrp) || 0;
      }
    }

    if (useFull && !hasSub2) {
      if (stFilt.active) {
        return { qty: Math.round(stFilt.qty), net: Math.round(stFilt.net), mrp: Math.round(hasRealMrp ? stFilt.mrp : stFilt.net), hasData: (stFilt.qty > 0 || stFilt.net > 0 || stFilt.mrp > 0) };
      }
      return { qty: Math.round(fullQ), net: Math.round(fullN), mrp: Math.round(hasRealMrp ? fullM : fullN), hasData: (fullQ > 0 || fullN > 0 || fullM > 0) };
    }

    function readSingleAttr(hName, sFilter) {
      var r = { qty: 0, net: 0, mrp: 0, hasData: false };
      var aObj = (pObj.attributes && hName && hName !== 'ALL_WITH_PROMO') ? getCaseEntry(pObj.attributes, hName) : null;
      if (!aObj) return r;
      var allow = getAllowedSet(hName);
      if (aObj.totalsMetrics) {
        Object.keys(aObj.totalsMetrics).forEach(function(k) {
          if (!isSubValOk(k, allow, sFilter)) return;
          var arr = aObj.totalsMetrics[k]; if (!Array.isArray(arr)) return;
          r.qty += Number(arr[0]) || 0; r.net += Number(arr[1]) || 0; r.mrp += Number(arr[2]) || 0; r.hasData = true;
        });
        return r;
      }
      if (aObj.totals) {
        var sq = 0, tq = 0;
        Object.keys(aObj.totals).forEach(function(k) {
          var q = Number(aObj.totals[k]) || 0; tq += q;
          if (isSubValOk(k, allow, sFilter)) { sq += q; r.hasData = true; }
        });
        r.qty = sq;
        r.net = tq > 0 ? (fullN * (sq / tq)) : 0;
        r.mrp = tq > 0 ? (fullM * (sq / tq)) : 0;
      }
      return r;
    }

    var res1 = useFull ? { qty: fullQ, net: fullN, mrp: fullM, hasData: (fullQ > 0 || fullN > 0) } : readSingleAttr(hdr1, sub1);
    if (!useFull && !res1.hasData && !hasSub1) {
      res1 = { qty: fullQ, net: fullN, mrp: fullM, hasData: (fullQ > 0 || fullN > 0) };
    }
    if (hasSub2) {
      var res2 = readSingleAttr(effHdr2, sub2);
      if (useFull) {
        res1 = res2;
      } else {
        var f2Q = fullQ > 0 ? (res2.qty / fullQ) : 0;
        var f2N = fullN > 0 ? (res2.net / fullN) : f2Q;
        var f2M = fullM > 0 ? (res2.mrp / fullM) : f2N;
        res1 = { qty: res1.qty * f2Q, net: res1.net * f2N, mrp: res1.mrp * f2M, hasData: (res1.hasData && res2.hasData) };
      }
    }
    if (stFilt.active) {
      res1.qty *= stFilt.qRatio; res1.net *= stFilt.nRatio; res1.mrp *= stFilt.mRatio;
      if (res1.qty <= 0 && res1.net <= 0 && res1.mrp <= 0) res1.hasData = false;
    }
    return { qty: Math.round(res1.qty), net: Math.round(res1.net), mrp: Math.round(hasRealMrp ? res1.mrp : res1.net), hasData: res1.hasData };
  }

  function getPeriodMetricsTillDay174(pk, pObj, maxDay, hdr1, sub1, hdr2, sub2, isStock, isSellIn) {
    if (!pObj) return { qty: 0, net: 0, mrp: 0, hasData: false };
    var fullFilt = getPeriodMetrics174(pObj, hdr1, sub1, hdr2, sub2, isSellIn);
    if (isStock || maxDay >= 31 || !pObj.daily || !Array.isArray(pObj.daily.r)) return fullFilt;
    var p = parseMon(pk); if (!p) return fullFilt;
    var ym = p.year + '-' + pad2(p.monNum) + '-';
    var dQ = 0, dN = 0, dM = 0, hasDaily = false;
    var rows = pObj.daily.r;
    for (var i = 0; i < rows.length; i++) {
      var iso = String(rows[i][0] || '');
      if (iso.indexOf(ym) !== 0 || iso.length < 10) continue;
      var dn = parseInt(iso.slice(8, 10), 10);
      if (dn < 1 || dn > maxDay) continue;
      dQ += Number(rows[i][2]) || 0; dN += Number(rows[i][3]) || 0; dM += Number(rows[i][4]) || 0; hasDaily = true;
    }
    if (!hasDaily) return fullFilt;

    var gt = pObj.grandTotal || pObj.summary || { qty: 0, net: 0, mrp: 0 };
    var fQ = Number(gt.qty) || 0, fN = Number(gt.net) || 0, fM = Number(gt.mrp) || 0;
    var rQ = fQ > 0 ? Math.min(1, dQ / fQ) : 0;
    var rN = fN > 0 ? Math.min(1, dN / fN) : rQ;
    var rM = (fM > 0 && dM > 0) ? Math.min(1, dM / fM) : rN;
    return { qty: Math.round(fullFilt.qty * rQ), net: Math.round(fullFilt.net * rN), mrp: Math.round(fullFilt.mrp * rM), hasData: fullFilt.hasData };
  }

  function getFyTotals174(ds, fy, hdr1, sub1, hdr2, sub2, isStock, isSellIn, maxIdx, cutDay) {
    var limitIdx = Math.min(maxIdx, 11);
    var ms = fyMonthsList(fy).slice(0, limitIdx + 1);
    if (isStock) {
      for (var i = ms.length - 1; i >= 0; i--) {
        var m = getPeriodMetrics174(ds[ms[i]], hdr1, sub1, hdr2, sub2, false);
        if (m.hasData && (m.qty > 0 || m.net > 0 || m.mrp > 0)) {
          return { qty: m.qty, net: m.net, mrp: m.mrp, hasData: true, monthUsed: ms[i], activeMonths: 1 };
        }
      }
      if (limitIdx === 11 && ds['FULL_FY::' + fy]) {
        var fmS = getPeriodMetrics174(ds['FULL_FY::' + fy], hdr1, sub1, hdr2, sub2, false);
        return { qty: fmS.qty, net: fmS.net, mrp: fmS.mrp, hasData: fmS.hasData, monthUsed: fy, activeMonths: 1 };
      }
      return { qty: 0, net: 0, mrp: 0, hasData: false, monthUsed: '', activeMonths: 0 };
    }
    var q = 0, n = 0, mrp = 0, cnt = 0, has = false;
    for (var j = 0; j < ms.length; j++) {
      var isCut = (j === limitIdx && cutDay < 31);
      var p = isCut
        ? getPeriodMetricsTillDay174(ms[j], ds[ms[j]], cutDay, hdr1, sub1, hdr2, sub2, false, isSellIn)
        : getPeriodMetrics174(ds[ms[j]], hdr1, sub1, hdr2, sub2, isSellIn);
      if (p.hasData && (p.qty || p.net || p.mrp)) { q += p.qty; n += p.net; mrp += p.mrp; cnt++; has = true; }
    }
    if (!has && limitIdx === 11 && ds['FULL_FY::' + fy]) {
      var fm = getPeriodMetrics174(ds['FULL_FY::' + fy], hdr1, sub1, hdr2, sub2, isSellIn);
      if (fm.hasData) return { qty: fm.qty, net: fm.net, mrp: fm.mrp, hasData: true, activeMonths: Math.max(1, ms.filter(function(x) { return !!ds[x]; }).length), monthUsed: fy };
    }
    return { qty: Math.round(q), net: Math.round(n), mrp: Math.round(mrp), hasData: has, activeMonths: cnt, monthUsed: '' };
  }

  function getCategoryBreakdown174(ds, periodKeys, targetHdr, crossHdr, crossSub, isStock, isSellIn, tillLastDay) {
    var map = {};
    if (!ds || !targetHdr || targetHdr === 'ALL_WITH_PROMO') return map;
    var allowTarget = getAllowedSet(targetHdr);
    var hasCross = !!(crossHdr && crossSub && crossSub !== 'ALL' && normUp(crossHdr) !== normUp(targetHdr));
    var allowCross = hasCross ? getAllowedSet(crossHdr) : null;

    var keysToUse = periodKeys.slice();
    if (isStock) {
      var latest = '';
      for (var li = periodKeys.length - 1; li >= 0; li--) {
        var p = ds[periodKeys[li]];
        if (p && p.grandTotal && (Number(p.grandTotal.qty) > 0 || Number(p.grandTotal.net) > 0)) { latest = periodKeys[li]; break; }
      }
      keysToUse = latest ? [latest] : [];
    }

    for (var i = 0; i < keysToUse.length; i++) {
      var pk = keysToUse[i], pObj = ds[pk]; if (!pObj) continue;
      var hasRealMrp = periodHasAnyMrp174(pObj);
      var stFilt = getFilteredStoreShare174(pObj, isSellIn);
      var effCross = (hasCross && periodSupportsHeader174(pObj, crossHdr));

      var qDayR = 1, nDayR = 1, mDayR = 1;
      if (!isStock && tillLastDay && tillLastDay < 31 && i === keysToUse.length - 1 && pObj.daily && Array.isArray(pObj.daily.r)) {
        var pm = parseMon(pk), ym = pm ? (pm.year + '-' + pad2(pm.monNum) + '-') : '';
        var dQ = 0, dN = 0, dM = 0, gotD = false;
        for (var di = 0; di < pObj.daily.r.length; di++) {
          var iso = String(pObj.daily.r[di][0] || '');
          if (ym && iso.indexOf(ym) === 0 && iso.length >= 10) {
            var dn = parseInt(iso.slice(8, 10), 10);
            if (dn >= 1 && dn <= tillLastDay) { dQ += Number(pObj.daily.r[di][2]) || 0; dN += Number(pObj.daily.r[di][3]) || 0; dM += Number(pObj.daily.r[di][4]) || 0; gotD = true; }
          }
        }
        var gt0 = pObj.grandTotal || pObj.summary || {};
        if (gotD && Number(gt0.qty) > 0) qDayR = Math.min(1, dQ / Number(gt0.qty));
        if (gotD && Number(gt0.net) > 0) nDayR = Math.min(1, dN / Number(gt0.net));
        if (gotD && Number(gt0.mrp) > 0 && dM > 0) mDayR = Math.min(1, dM / Number(gt0.mrp)); else mDayR = nDayR;
      }

      var usedCube = false;
      if ((effCross || stFilt.active) && pObj.cube && Array.isArray(pObj.cube.h) && Array.isArray(pObj.cube.r)) {
        var ciT = pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(targetHdr); });
        var ciC = effCross ? pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(crossHdr); }) : -1;
        if (ciT !== -1 && (!effCross || ciC !== -1)) {
          usedCube = true;
          var pDict = pObj.cube.p || [], vT = pObj.cube.v[ciT] || [], vC = ciC !== -1 ? (pObj.cube.v[ciC] || []) : null;
          var off = 1 + pObj.cube.h.length;
          var pScale = null;
          if (stFilt.active && Array.isArray(pObj.stores)) {
            pScale = {};
            for (var si = 0; si < pObj.stores.length; si++) {
              var st = pObj.stores[si]; if (!st || !st.party) continue;
              var subs = (Array.isArray(st.subStores) && st.subStores.length > 0) ? st.subStores : [{ store: st.party, manager: st.manager || '', state: st.state || '', town: st.town || st.city || '', status: st.status || '', qty: st.qty, net: st.net, mrp: st.mrp }];
              var tQ = 0, mQ = 0, tN = 0, mN = 0, tM = 0, mM = 0;
              for (var ui = 0; ui < subs.length; ui++) {
                var su = subs[ui]; tQ += Number(su.qty)||0; tN += Number(su.net)||0; tM += Number(su.mrp)||0;
                if (unitMatchesFilters174(su.store || st.party, st.party, su.manager || st.manager, su.state || st.state, su.town || su.city || st.town || st.city, su.status || st.status)) {
                  mQ += Number(su.qty)||0; mN += Number(su.net)||0; mM += Number(su.mrp)||0;
                }
              }
              if (mQ > 0 || mN > 0 || mM > 0) pScale[comp(st.party)] = { q: tQ>0?(mQ/tQ):1, n: tN>0?(mN/tN):1, m: tM>0?(mM/tM):(tN>0?(mN/tN):1) };
            }
          }
          for (var r = 0; r < pObj.cube.r.length; r++) {
            var tup = pObj.cube.r[r], sq = 1, sn = 1, sm = 1;
            if (pScale) { var ps = pScale[comp(pDict[tup[0]] || '')]; if (!ps) continue; sq = ps.q; sn = ps.n; sm = ps.m; }
            var tv = vT[tup[1 + ciT]];
            if (!isSubValOk(tv, allowTarget, 'ALL')) continue;
            if (ciC !== -1 && !isSubValOk(vC[tup[1 + ciC]], allowCross, crossSub)) continue;
            var vu = normUp(tv);
            if (!map[vu]) map[vu] = { name: tv, qty: 0, net: 0, mrp: 0 };
            var rn = (Number(tup[off + 1]) || 0) * sn * nDayR;
            var rm = hasRealMrp ? ((Number(tup[off + 2]) || 0) * sm * mDayR) : rn;
            map[vu].qty += (Number(tup[off]) || 0) * sq * qDayR;
            map[vu].net += rn; map[vu].mrp += rm;
          }
        }
      }

      if (!usedCube && pObj.attributes) {
        var aObj = getCaseEntry(pObj.attributes, targetHdr);
        if (!aObj) continue;
        var sQ = stFilt.active ? stFilt.qRatio : 1, sN = stFilt.active ? stFilt.nRatio : 1, sM = stFilt.active ? stFilt.mRatio : 1;
        if (aObj.totalsMetrics) {
          Object.keys(aObj.totalsMetrics).forEach(function(v) {
            if (!isSubValOk(v, allowTarget, 'ALL')) return;
            var arr = aObj.totalsMetrics[v]; if (!Array.isArray(arr)) return;
            var vu = normUp(v);
            if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0, mrp: 0 };
            var rn = (Number(arr[1]) || 0) * nDayR * sN;
            var rm = hasRealMrp ? ((Number(arr[2]) || 0) * mDayR * sM) : rn;
            map[vu].qty += (Number(arr[0]) || 0) * qDayR * sQ; map[vu].net += rn; map[vu].mrp += rm;
          });
        } else if (aObj.totals) {
          var gt = pObj.grandTotal || pObj.summary || { net: 0, mrp: 0 }, totQ = 0;
          Object.keys(aObj.totals).forEach(function(v) { totQ += Number(aObj.totals[v]) || 0; });
          Object.keys(aObj.totals).forEach(function(v) {
            if (!isSubValOk(v, allowTarget, 'ALL')) return;
            var q = Number(aObj.totals[v]) || 0, vu = normUp(v);
            if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0, mrp: 0 };
            var rn = totQ > 0 ? ((Number(gt.net) || 0) * (q / totQ) * nDayR * sN) : 0;
            var rm = hasRealMrp ? (totQ > 0 ? ((Number(gt.mrp) || 0) * (q / totQ) * mDayR * sM) : 0) : rn;
            map[vu].qty += q * qDayR * sQ; map[vu].net += rn; map[vu].mrp += rm;
          });
        }
      }
    }

    Object.keys(map).forEach(function(k) { map[k].qty = Math.round(map[k].qty); map[k].net = Math.round(map[k].net); map[k].mrp = Math.round(map[k].mrp); });
    return map;
  }

  function collectGeoAndStatusOptions174(selFy) {
    var statesCount = {}, townsCount = {}, statusCount = { Active: 0 }, seenUnits = new Set();
    var keys = fyMonthsList(selFy).concat(fyMonthsList(shiftFy(selFy, -1)));

    ['TERTIARY', 'SELL_OUT', 'STOCK'].forEach(function(tk) {
      var ds = getDatasetForType(tk);
      for (var i = 0; i < keys.length; i++) {
        var pObj = ds[keys[i]];
        if (!pObj || !Array.isArray(pObj.stores)) continue;
        for (var s = 0; s < pObj.stores.length; s++) {
          var st = pObj.stores[s]; if (!st || !st.party) continue;
          var subs = (Array.isArray(st.subStores) && st.subStores.length > 0)
            ? st.subStores
            : [{ store: st.party, manager: st.manager || '', state: st.state || '', town: st.town || st.city || '', status: st.status || '' }];
          for (var u = 0; u < subs.length; u++) {
            var su = subs[u]; if (!su) continue;
            var uk = comp(st.party) + '||' + comp(su.store || st.party);
            if (seenUnits.has(uk)) continue;
            seenUnits.add(uk);
            var stName = getUnitState174(su.store || st.party, st.party, su.manager || st.manager, su.state || st.state);
            var twName = getUnitTown174(su.store || st.party, st.party, su.town || su.city || st.town || st.city);
            var psName = getUnitStatus174(st.party, su.store || st.party, su.status || st.status);
            statesCount[stName] = (statesCount[stName] || 0) + 1;
            if (B174.state === 'ALL' || normUp(stName) === normUp(B174.state)) townsCount[twName] = (townsCount[twName] || 0) + 1;
            statusCount[psName] = (statusCount[psName] || 0) + 1;
          }
        }
      }
    });

    var stMap = getStatusMap174();
    Object.keys(stMap).forEach(function(k) { var v = getUnitStatus174(k, k, stMap[k]); if (v && !statusCount[v]) statusCount[v] = 1; });

    var states = Object.keys(statesCount).sort(function(a, b) { if (a === 'Other / Unmapped') return 1; if (b === 'Other / Unmapped') return -1; return (statesCount[b] - statesCount[a]) || a.localeCompare(b); });
    var towns = Object.keys(townsCount).sort(function(a, b) { if (a === 'Other / Unmapped') return 1; if (b === 'Other / Unmapped') return -1; return (townsCount[b] - townsCount[a]) || a.localeCompare(b); });
    var statuses = Object.keys(statusCount).sort(function(a, b) { if (a === 'Active') return -1; if (b === 'Active') return 1; return (statusCount[b] - statusCount[a]) || a.localeCompare(b); });
    return { states: states, statesCount: statesCount, towns: towns, townsCount: townsCount, statuses: statuses, statusCount: statusCount };
  }

  function getBossUiContext174() {
    var actFyBtn = document.querySelector('#kritoBossFyBarV16126 .k126-fy-tab.is-active');
    var selFy = actFyBtn ? (actFyBtn.getAttribute('data-k126-fy') || '2026-27') : '2026-27';
    var actGranBtn = document.querySelector('#kritoBossFyBarV16126 .k126-gran-btn.is-active');
    var gran = actGranBtn ? (actGranBtn.getAttribute('data-k126-gran') || 'MONTH') : 'MONTH';
    var sHdrEl = document.getElementById('k126SalesHdrSel');
    var sCatEl = document.getElementById('k126SubCatSel');
    var st2El  = document.getElementById('k126StockHdr2Sel');
    var mHdrEl = document.getElementById('k126MasterHdrSel');
    var mSubEl = document.getElementById('k126MasterSubSel');
    var mLyBtn = document.getElementById('k126MasterLyBtn');

    var mStages = { SI: false, SO: false, TR: false, ST: false };
    document.querySelectorAll('[data-k126-mstg]').forEach(function(b) {
      var k = b.getAttribute('data-k126-mstg');
      if (k && (b.classList.contains('on-si') || b.classList.contains('on-so') || b.classList.contains('on-tr') || b.classList.contains('on-st'))) mStages[k] = true;
    });

    return {
      selFy: selFy, lyFy: shiftFy(selFy, -1), gran: gran,
      salesHdr: sHdrEl ? (sHdrEl.value || 'ALL_WITH_PROMO') : 'ALL_WITH_PROMO',
      subCat: sCatEl ? (sCatEl.value || 'ALL') : 'ALL',
      stk2Hdr: st2El ? (st2El.value || '') : '',
      mHdr: mHdrEl ? (mHdrEl.value || 'ALL_WITH_PROMO') : 'ALL_WITH_PROMO',
      mSub: mSubEl ? (mSubEl.value || 'ALL') : 'ALL',
      mShowLy: !!(mLyBtn && mLyBtn.classList.contains('is-on')),
      mStages: mStages
    };
  }

  // 1. RED-BOX BAR + YELLOW-BOX 4TH DROPDOWN
  function mountRedBoxControls174() {
    var old173 = document.getElementById('k173BossRedBoxBar');
    if (old173) old173.remove();
    var modeWrap = document.getElementById('kritoBossModeWrapV16126');
    var bar = document.getElementById('k174BossRedBoxBar');
    if (!isBossAnnualViewActive174() || !modeWrap || !modeWrap.parentElement) {
      if (bar) bar.style.display = 'none';
      return;
    }

    var ctx = getBossUiContext174();
    var geo = collectGeoAndStatusOptions174(ctx.selFy);
    if (B174.state !== 'ALL' && geo.states.indexOf(B174.state) === -1) B174.state = 'ALL';
    if (B174.town !== 'ALL' && geo.towns.indexOf(B174.town) === -1) B174.town = 'ALL';
    if (B174.status !== 'ALL' && geo.statuses.indexOf(B174.status) === -1) B174.status = 'ALL';

    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'k174BossRedBoxBar';
      modeWrap.parentElement.insertBefore(bar, modeWrap);
    } else if (bar.nextElementSibling !== modeWrap) {
      modeWrap.parentElement.insertBefore(bar, modeWrap);
    }
    bar.style.display = 'inline-flex';

    var townOpts = '<option value="ALL"' + (B174.town === 'ALL' ? ' selected' : '') + '>🏙️ Town: All (' + geo.towns.length + ')</option>' +
      geo.towns.map(function(t) { return '<option value="' + esc(t) + '"' + (B174.town === t ? ' selected' : '') + '>' + esc(t) + ' (' + geo.townsCount[t] + ')</option>'; }).join('');
    var stateOpts = '<option value="ALL"' + (B174.state === 'ALL' ? ' selected' : '') + '>🗺️ State: All (' + geo.states.length + ')</option>' +
      geo.states.map(function(s) { return '<option value="' + esc(s) + '"' + (B174.state === s ? ' selected' : '') + '>' + esc(s) + ' (' + geo.statesCount[s] + ')</option>'; }).join('');
    var statusOpts = '<option value="ALL"' + (B174.status === 'ALL' ? ' selected' : '') + '>📌 Status: All</option>' +
      geo.statuses.map(function(st) { return '<option value="' + esc(st) + '"' + (B174.status === st ? ' selected' : '') + '>' + esc(st) + ' (' + geo.statusCount[st] + ')</option>'; }).join('');

    bar.innerHTML =
      '<button type="button" id="k174BossMrpBtn" class="k174-mrp-btn' + (B174.mrpOn ? ' is-on' : '') + '" title="BOSS VIEW KPIs & Graphs mein Total MRP dikhayein">' +
        (B174.mrpOn ? '☑️ MRP: ON' : '⬜ MRP') +
      '</button>' +
      '<select id="k174BossTownSel" class="k174-rb-sel' + (B174.town !== 'ALL' ? ' is-flt-on' : '') + '" title="Filter BOSS VIEW by Town">' + townOpts + '</select>' +
      '<select id="k174BossStateSel" class="k174-rb-sel' + (B174.state !== 'ALL' ? ' is-flt-on' : '') + '" title="Filter BOSS VIEW by State">' + stateOpts + '</select>' +
      '<select id="k174BossStatusSel" class="k174-rb-sel' + (B174.status !== 'ALL' ? ' is-flt-on' : '') + '" title="Filter BOSS VIEW by Party Status">' + statusOpts + '</select>';
  }

  function mountStock2ndSubDropdown174() {
    var old173Sub = document.getElementById('k173StockSub2Sel');
    if (old173Sub) old173Sub.remove();
    var st2Sel = document.getElementById('k126StockHdr2Sel');
    if (!st2Sel || !st2Sel.parentElement) return;
    var ctx = getBossUiContext174();
    var stk2Hdr = ctx.stk2Hdr;

    var subSel = document.getElementById('k174StockSub2Sel');
    if (!subSel) {
      subSel = document.createElement('select');
      subSel.id = 'k174StockSub2Sel';
      subSel.className = 'k126-flt-sel is-stk';
      subSel.title = 'Filter Sub-Item inside 2nd Group across BOSS VIEW';
      st2Sel.insertAdjacentElement('afterend', subSel);
    }

    var fySpec = getFySpec174(ctx.selFy);
    var keys = fyMonthsList(ctx.selFy).slice(0, fySpec.maxIdx + 1).concat(fyMonthsList(ctx.lyFy).slice(0, fySpec.maxIdx + 1));
    var combined = {};
    if (stk2Hdr) {
      ['STOCK', 'TERTIARY', 'SELL_OUT', 'SELL_IN'].forEach(function(tk) {
        var brk = getCategoryBreakdown174(getDatasetForType(tk), keys, stk2Hdr, '', '', false, tk === 'SELL_IN', 0);
        Object.keys(brk).forEach(function(k) {
          if (!combined[k]) combined[k] = { name: brk[k].name, score: 0 };
          combined[k].score += (brk[k].qty || 0) * 100 + (brk[k].mrp || brk[k].net || 0);
        });
      });
    }
    var items = Object.values(combined).sort(function(a, b) { return (b.score - a.score) || a.name.localeCompare(b.name); }).map(function(x) { return x.name; });

    if (B174.stockSub2 !== 'ALL' && items.indexOf(B174.stockSub2) === -1) B174.stockSub2 = 'ALL';
    var niceLbl = stk2Hdr ? stk2Hdr.replace(/^Master_/i, '') : '2nd Group';
    subSel.classList.toggle('is-sub2-on', B174.stockSub2 !== 'ALL');
    subSel.innerHTML =
      '<option value="ALL"' + (B174.stockSub2 === 'ALL' ? ' selected' : '') + '>All ' + esc(niceLbl) + ' (' + items.length + ')</option>' +
      items.map(function(it) {
        return '<option value="' + esc(it) + '"' + (B174.stockSub2 === it ? ' selected' : '') + '>🏷️ ' + esc(it) + '</option>';
      }).join('');
  }

  // 2. UPDATE THE 4 BOSS VIEW KPI CARDS (SELL IN, SELL OUT, TERTIARY, MARKET STOCK)
  function updateBossFourKpiCards174(ctx, fySpec) {
    var root = document.getElementById('kritoAsaRootV16126');
    if (!root) return;
    var grid = root.querySelector('.k126-pipe-grid');
    if (!grid) return;

    var dsSI = getDatasetForType('SELL_IN'), dsSO = getDatasetForType('SELL_OUT'), dsTR = getDatasetForType('TERTIARY'), dsST = getDatasetForType('STOCK');
    var cutD = fySpec.isRunningFy ? fySpec.cutDay : 31;
    var hdr1 = ctx.salesHdr, sub1 = ctx.subCat, hdr2 = ctx.stk2Hdr, sub2 = B174.stockSub2;
    var useMrp = !!B174.mrpOn;

    var kSI_cy = getFyTotals174(dsSI, ctx.selFy, hdr1, sub1, hdr2, sub2, false, true,  fySpec.maxIdx, cutD);
    var kSI_ly = getFyTotals174(dsSI, ctx.lyFy,  hdr1, sub1, hdr2, sub2, false, true,  fySpec.maxIdx, cutD);
    var kSO_cy = getFyTotals174(dsSO, ctx.selFy, hdr1, sub1, hdr2, sub2, false, false, fySpec.maxIdx, cutD);
    var kSO_ly = getFyTotals174(dsSO, ctx.lyFy,  hdr1, sub1, hdr2, sub2, false, false, fySpec.maxIdx, cutD);
    var kTR_cy = getFyTotals174(dsTR, ctx.selFy, hdr1, sub1, hdr2, sub2, false, false, fySpec.maxIdx, cutD);
    var kTR_ly = getFyTotals174(dsTR, ctx.lyFy,  hdr1, sub1, hdr2, sub2, false, false, fySpec.maxIdx, cutD);
    var kST_cy = getFyTotals174(dsST, ctx.selFy, hdr1, sub1, hdr2, sub2, true,  false, fySpec.maxIdx, cutD);
    var kST_ly = getFyTotals174(dsST, ctx.lyFy,  hdr1, sub1, hdr2, sub2, true,  false, fySpec.maxIdx, cutD);

    function stampCard(selCls, cy, ly, valLbl) {
      var card = grid.querySelector(selCls);
      if (!card) return;
      var cols = card.querySelectorAll('.k126-kpi-col');
      if (cols.length < 2) return;

      var cVal = useMrp ? cy.mrp : cy.net;
      var lVal = useMrp ? ly.mrp : ly.net;

      var lbl0 = cols[0].querySelector('.k126-kpi-sublbl');
      var big0 = cols[0].querySelector('.k126-kpi-big');
      var ly0  = cols[0].querySelector('.k126-kpi-ly');
      if (lbl0) lbl0.textContent = valLbl;
      if (big0) big0.textContent = fmtShortI(cVal);
      if (ly0)  ly0.innerHTML = 'LY: ' + fmtShortI(lVal) + ' ' + growthBadgeHtml174(cVal, lVal);

      var big1 = cols[1].querySelector('.k126-kpi-big');
      var ly1  = cols[1].querySelector('.k126-kpi-ly');
      if (big1) big1.textContent = fmtQ(cy.qty);
      if (ly1)  ly1.innerHTML = 'LY: ' + fmtQ(ly.qty) + ' ' + growthBadgeHtml174(cy.qty, ly.qty);
    }

    var valTitle = useMrp ? 'Total MRP (₹)' : 'Value (₹)';
    var stMonTag = kST_cy.monthUsed || ctx.selFy;
    stampCard('.k126-kpi.is-si', kSI_cy, kSI_ly, valTitle);
    stampCard('.k126-kpi.is-so', kSO_cy, kSO_ly, valTitle);
    stampCard('.k126-kpi.is-tr', kTR_cy, kTR_ly, valTitle);
    stampCard('.k126-kpi.is-st', kST_cy, kST_ly, (useMrp ? 'Closing MRP (' : 'Closing Val (') + stMonTag + ')');

    var trFoot = grid.querySelector('.k126-kpi.is-tr .k126-kpi-foot');
    if (trFoot) {
      var stQ = kSO_cy.qty > 0 ? ((kTR_cy.qty / kSO_cy.qty) * 100).toFixed(1) + '%' : '-';
      var trV = useMrp ? kTR_cy.mrp : kTR_cy.net;
      var soV = useMrp ? kSO_cy.mrp : kSO_cy.net;
      var stV = soV > 0 ? ((trV / soV) * 100).toFixed(1) + '%' : '-';
      trFoot.textContent = '⚡ Sell-Thru (Tert/Sell Out): Qty ' + stQ + ' | ' + (useMrp ? 'MRP ' : 'Val ') + stV;
    }
    var stFoot = grid.querySelector('.k126-kpi.is-st .k126-kpi-foot');
    if (stFoot) {
      var avgMthQ = kTR_cy.activeMonths > 0 ? (kTR_cy.qty / kTR_cy.activeMonths) : 0;
      var cov = (avgMthQ > 0 && kST_cy.qty > 0) ? (kST_cy.qty / avgMthQ).toFixed(1) : '-';
      stFoot.innerHTML = '🧭 Stock Cover: <b>' + cov + (cov !== '-' ? ' Months' : '') + '</b> (at avg monthly Tertiary)';
    }

    var titleRow = root.querySelector('.k126-flt-row > div:first-child');
    if (titleRow) {
      var tags = [];
      if (useMrp) tags.push('MRP');
      if (B174.state !== 'ALL') tags.push(B174.state);
      if (B174.town !== 'ALL') tags.push(B174.town);
      if (B174.status !== 'ALL') tags.push(B174.status);
      if (B174.stockSub2 !== 'ALL') tags.push(B174.stockSub2);
      var tagEl = document.getElementById('k174BossActiveTag');
      if (tags.length > 0) {
        if (!tagEl) {
          tagEl = document.createElement('span');
          tagEl.id = 'k174BossActiveTag';
          titleRow.appendChild(tagEl);
        }
        tagEl.textContent = '🎯 ' + tags.join(' · ');
      } else if (tagEl) {
        tagEl.remove();
      }
    }
  }

  // 3. UPDATE ALL BOSS VIEW GRAPHS (MASTER GRAPH #1 + SECTIONS 1-4)
  function updateMasterGraph174(ctx, fySpec) {
    if (typeof window.Chart === 'undefined' || typeof window.Chart.getChart !== 'function') return;
    var dsSI = getDatasetForType('SELL_IN'), dsSO = getDatasetForType('SELL_OUT'), dsTR = getDatasetForType('TERTIARY'), dsST = getDatasetForType('STOCK');
    var fyMs = fyMonthsList(ctx.selFy), lyMs = fyMonthsList(ctx.lyFy);
    var maxIdx = fySpec.maxIdx, showLy = ctx.mShowLy, stg = ctx.mStages, useMrp = !!B174.mrpOn;

    ['k126Asa_MASTER_VAL', 'k126Asa_MASTER_QTY'].forEach(function(cid) {
      var cv = document.getElementById(cid);
      var ch = cv ? window.Chart.getChart(cv) : null;
      if (!ch || !ch.data || !Array.isArray(ch.data.datasets)) return;
      var isVal = (cid === 'k126Asa_MASTER_VAL');
      var pick = function(m) { return isVal ? (useMrp ? m.mrp : m.net) : m.qty; };

      var monthPairs = [], arrSI_ly = [], arrSI_cy = [], arrSO_ly = [], arrSO_cy = [], arrTR_ly = [], arrTR_cy = [], arrST_ly = [], arrST_cy = [];
      for (var i = 0; i <= maxIdx && i < fyMs.length; i++) {
        var isRun = (fySpec.isRunningFy && i === maxIdx), cutD = isRun ? fySpec.cutDay : 31;
        var siC = isRun ? getPeriodMetricsTillDay174(fyMs[i], dsSI[fyMs[i]], cutD, ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false, true)  : getPeriodMetrics174(dsSI[fyMs[i]], ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, true);
        var siL = isRun ? getPeriodMetricsTillDay174(lyMs[i], dsSI[lyMs[i]], cutD, ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false, true)  : getPeriodMetrics174(dsSI[lyMs[i]], ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, true);
        var soC = isRun ? getPeriodMetricsTillDay174(fyMs[i], dsSO[fyMs[i]], cutD, ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false, false) : getPeriodMetrics174(dsSO[fyMs[i]], ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false);
        var soL = isRun ? getPeriodMetricsTillDay174(lyMs[i], dsSO[lyMs[i]], cutD, ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false, false) : getPeriodMetrics174(dsSO[lyMs[i]], ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false);
        var trC = isRun ? getPeriodMetricsTillDay174(fyMs[i], dsTR[fyMs[i]], cutD, ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false, false) : getPeriodMetrics174(dsTR[fyMs[i]], ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false);
        var trL = isRun ? getPeriodMetricsTillDay174(lyMs[i], dsTR[lyMs[i]], cutD, ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false, false) : getPeriodMetrics174(dsTR[lyMs[i]], ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false);
        var stC = getPeriodMetrics174(dsST[fyMs[i]], ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false);
        var stL = getPeriodMetrics174(dsST[lyMs[i]], ctx.mHdr, ctx.mSub, ctx.stk2Hdr, B174.stockSub2, false);

        monthPairs.push({ cyK: fyMs[i], lyK: lyMs[i], isCut: isRun, cutD: cutD, siC: siC, siL: siL, soC: soC, soL: soL, trC: trC, trL: trL, stC: stC, stL: stL });
        arrSI_ly.push(pick(siL)); arrSI_cy.push(pick(siC));
        arrSO_ly.push(pick(soL)); arrSO_cy.push(pick(soC));
        arrTR_ly.push(pick(trL)); arrTR_cy.push(pick(trC));
        arrST_ly.push(pick(stL)); arrST_cy.push(pick(stC));
      }

      var mapByLbl = {
        'Sell In (LY)': arrSI_ly, 'Sell In (CY)': arrSI_cy, 'Sell In': arrSI_cy,
        'Sell Out (LY)': arrSO_ly, 'Sell Out (CY)': arrSO_cy, 'Sell Out': arrSO_cy,
        'Tertiary (LY)': arrTR_ly, 'Tertiary (CY)': arrTR_cy, 'Tertiary': arrTR_cy,
        'Stock (LY)': arrST_ly, 'Stock (CY)': arrST_cy, 'Stock': arrST_cy
      };
      for (var d = 0; d < ch.data.datasets.length; d++) {
        var lbl = ch.data.datasets[d].label || '';
        if (mapByLbl[lbl]) ch.data.datasets[d].data = mapByLbl[lbl];
      }

      if (ch.options && ch.options.plugins && ch.options.plugins.tooltip && ch.options.plugins.tooltip.callbacks) {
        ch.options.plugins.tooltip.callbacks.afterBody = function(items) {
          var idx = items[0] ? items[0].dataIndex : 0, mp = monthPairs[idx]; if (!mp) return [];
          var valLbl = (isVal && useMrp) ? 'MRP ' : '';
          function fmtLine(ico, name, c, l) {
            var cv = (isVal && useMrp) ? c.mrp : c.net, lv = (isVal && useMrp) ? l.mrp : l.net;
            if (!showLy) return ico + ' ' + name + ':  ' + valLbl + fmtShortI(cv) + '  (' + fmtQ(c.qty) + ' pcs)';
            var cM = isVal ? cv : c.qty, lM = isVal ? lv : l.qty;
            var gr = lM > 0 ? (((cM - lM) / lM) * 100) : (cM > 0 ? 100 : 0);
            var gT = lM > 0 ? ((gr >= 0 ? '▲ +' : '▼ ') + gr.toFixed(1) + '%') : (cM > 0 ? '★ NEW' : '-');
            return ico + ' ' + name + ':  CY ' + valLbl + fmtShortI(cv) + ' (' + fmtQ(c.qty) + ' pcs)  |  LY ' + fmtShortI(lv) + ' (' + fmtQ(l.qty) + ' pcs)  [' + gT + ']';
          }
          var outL = [];
          if (stg.SI) outL.push(fmtLine('📥', 'Sell In ', mp.siC, mp.siL));
          if (stg.SO) outL.push(fmtLine('📤', 'Sell Out', mp.soC, mp.soL));
          if (stg.TR) outL.push(fmtLine('🔥', 'Tertiary', mp.trC, mp.trL));
          if (stg.ST) outL.push(fmtLine('📦', 'Stock   ', mp.stC, mp.stL));
          return outL;
        };
      }
      ch.update('none');
    });

    var mValBtn = document.querySelector('#kritoAsaRootV16126 [data-k126-mmet="VAL"]');
    if (mValBtn) mValBtn.textContent = useMrp ? '💰 Total MRP (₹)' : '💰 Value (₹)';
  }

  function updateSinglePipelineChart174(canvasId, ctx, fySpec) {
    if (typeof window.Chart === 'undefined' || typeof window.Chart.getChart !== 'function') return;
    var m = String(canvasId || '').match(/^k126Asa_(SI|SO|TR|ST)_(TREND_VAL|TREND_QTY|GRP_VAL|GRP_QTY|G1_QTY|G2_QTY)$/);
    if (!m) return;

    var cv = document.getElementById(canvasId);
    var ch = cv ? window.Chart.getChart(cv) : null;
    if (!ch || !ch.data || !Array.isArray(ch.data.datasets) || !ch.data.datasets[0]) return;

    var code = m[1], kind = m[2];
    var typeMap = { SI: 'SELL_IN', SO: 'SELL_OUT', TR: 'TERTIARY', ST: 'STOCK' };
    var ds = getDatasetForType(typeMap[code]);
    var isStock = (code === 'ST'), isSellIn = (code === 'SI');
    var isVal = (kind.indexOf('_VAL') !== -1), isTrend = (kind.indexOf('TREND_') === 0);
    var useMrp = !!(isVal && B174.mrpOn);

    var panel = cv.closest('.k126-chart-panel');
    var pLyBtn = panel ? panel.querySelector('.k127-g-ly-btn') : null;
    var showLy = pLyBtn ? pLyBtn.classList.contains('is-on') : (ch.data.datasets.length > 1);

    if (panel && isVal) {
      var pTitle = panel.querySelector('.k126-panel-title'), pTag = panel.querySelector('.k126-panel-tag');
      if (pTitle) {
        if (useMrp) pTitle.innerHTML = pTitle.innerHTML.replace(/💰 Value \(/g, '💰 Total MRP (').replace(/Breakdown — Value \(₹\)/g, 'Breakdown — Total MRP (₹)');
        else pTitle.innerHTML = pTitle.innerHTML.replace(/💰 Total MRP \(/g, '💰 Value (').replace(/Breakdown — Total MRP \(₹\)/g, 'Breakdown — Value (₹)');
      }
      if (pTag) {
        if (useMrp) pTag.textContent = pTag.textContent.replace(/Value ₹|Value/g, 'MRP ₹');
        else pTag.textContent = pTag.textContent.replace(/MRP ₹/g, isTrend ? 'Value ₹' : 'Value');
      }
    }

    var hdr1 = ctx.salesHdr, sub1 = ctx.subCat, hdr2 = ctx.stk2Hdr, sub2 = B174.stockSub2;
    var cutD = fySpec.isRunningFy ? fySpec.cutDay : 31;
    var pick = function(obj) { return isVal ? (useMrp ? obj.mrp : obj.net) : obj.qty; };

    if (isTrend) {
      if (ctx.gran === 'FY') {
        var fyLabels = ch.data.labels || [], cyArrFy = [], prevArrFy = [];
        for (var fi = 0; fi < fyLabels.length; fi++) {
          var fm = String(fyLabels[fi] || '').match(/(\d{4}-\d{2})/), fy = fm ? fm[1] : '';
          var tCy = fy ? getFyTotals174(ds, fy, hdr1, sub1, hdr2, sub2, isStock, isSellIn, fySpec.isRunningFy ? fySpec.maxIdx : 11, cutD) : { qty: 0, net: 0, mrp: 0 };
          cyArrFy.push(pick(tCy));
          if (showLy && ch.data.datasets[1]) {
            var pFy = fy ? shiftFy(fy, -1) : '';
            var tLy = pFy ? getFyTotals174(ds, pFy, hdr1, sub1, hdr2, sub2, isStock, isSellIn, fySpec.isRunningFy ? fySpec.maxIdx : 11, cutD) : { qty: 0, net: 0, mrp: 0 };
            prevArrFy.push(pick(tLy));
          }
        }
        ch.data.datasets[0].label = isVal ? (useMrp ? 'FY Total MRP (₹)' : 'FY Value (₹)') : 'FY Qty (Pcs)';
        ch.data.datasets[0].data = cyArrFy;
        if (showLy && ch.data.datasets[1]) {
          ch.data.datasets[1].label = isVal ? (useMrp ? 'Prev FY MRP (₹)' : 'Prev FY Value (₹)') : 'Prev FY Qty (Pcs)';
          ch.data.datasets[1].data = prevArrFy;
        }
        ch.update('none');
        return;
      }

      var fyMs = fyMonthsList(ctx.selFy), lyMs = fyMonthsList(ctx.lyFy);
      var labels = [], cyArr = [], lyArr = [];
      for (var i = 0; i <= fySpec.maxIdx && i < fyMs.length; i++) {
        var isRun = (fySpec.isRunningFy && i === fySpec.maxIdx), dCut = isRun ? fySpec.cutDay : 31;
        var cm = isRun ? getPeriodMetricsTillDay174(fyMs[i], ds[fyMs[i]], dCut, hdr1, sub1, hdr2, sub2, isStock, isSellIn) : getPeriodMetrics174(ds[fyMs[i]], hdr1, sub1, hdr2, sub2, isSellIn);
        var lm = isRun ? getPeriodMetricsTillDay174(lyMs[i], ds[lyMs[i]], dCut, hdr1, sub1, hdr2, sub2, isStock, isSellIn) : getPeriodMetrics174(ds[lyMs[i]], hdr1, sub1, hdr2, sub2, isSellIn);
        if (cm.hasData || (showLy && lm.hasData)) {
          labels.push(isRun ? (FY_MON_ORDER[i] + ' (' + dCut + 'd)') : FY_MON_ORDER[i]);
          cyArr.push(pick(cm)); lyArr.push(pick(lm));
        }
      }
      ch.data.labels = labels;
      ch.data.datasets[0].label = 'CY ' + ctx.selFy + (isVal ? (useMrp ? ' MRP (₹)' : ' (₹)') : ' (Pcs)');
      ch.data.datasets[0].data = cyArr;
      if (showLy && ch.data.datasets[1]) {
        ch.data.datasets[1].label = 'LY ' + ctx.lyFy + (isVal ? (useMrp ? ' MRP (₹)' : ' (₹)') : ' (Pcs)');
        ch.data.datasets[1].data = lyArr;
      }
      ch.update('none');
      return;
    }

    var targetHdr = (isStock && kind === 'G2_QTY') ? hdr2 : hdr1;
    var crossHdr  = (isStock && kind === 'G2_QTY') ? hdr1 : hdr2;
    var crossSub  = (isStock && kind === 'G2_QTY') ? sub1 : sub2;
    var selfSub   = (isStock && kind === 'G2_QTY') ? sub2 : sub1;

    var cyKeys = fyMonthsList(ctx.selFy).slice(0, fySpec.maxIdx + 1);
    var lyKeys = fyMonthsList(ctx.lyFy).slice(0, fySpec.maxIdx + 1);
    var cyM = getCategoryBreakdown174(ds, cyKeys, targetHdr, crossHdr, crossSub, isStock, isSellIn, cutD);
    var lyM = showLy ? getCategoryBreakdown174(ds, lyKeys, targetHdr, crossHdr, crossSub, isStock, isSellIn, cutD) : {};

    var ks = Array.from(new Set([].concat(Object.keys(cyM), Object.keys(lyM))));
    var allItems = ks.map(function(k) {
      var c = cyM[k] || { name: '', qty: 0, net: 0, mrp: 0 }, l = lyM[k] || { name: '', qty: 0, net: 0, mrp: 0 };
      return { name: c.name || l.name || k, cyV: pick(c), lyV: pick(l) };
    }).filter(function(x) {
      return (x.cyV || (showLy && x.lyV)) && (selfSub === 'ALL' || normUp(x.name) === normUp(selfSub));
    });

    var totCyAll = allItems.reduce(function(acc, x) { return acc + x.cyV; }, 0) || 1;
    var topItems = allItems.sort(function(a, b) { return (b.cyV - a.cyV) || (b.lyV - a.lyV); }).slice(0, 8);

    ch.data.labels = topItems.map(function(x) {
      var sh = totCyAll > 0 ? Math.round((x.cyV / totCyAll) * 100) : 0;
      var nm = x.name.length > 15 ? (x.name.slice(0, 15) + '…') : x.name;
      return nm + ' (' + sh + '%)';
    });
    ch.data.datasets[0].data = topItems.map(function(x) { return x.cyV; });
    if (showLy && ch.data.datasets[1]) ch.data.datasets[1].data = topItems.map(function(x) { return x.lyV; });
    ch.update('none');
  }

  function applyAllBossViewAddons174() {
    mountRedBoxControls174();
    if (!isBossAnnualViewActive174()) return;
    mountStock2ndSubDropdown174();

    var ctx = getBossUiContext174();
    var fySpec = getFySpec174(ctx.selFy);

    // 1. Update the 4 BOSS VIEW KPI Cards (Sell In, Sell Out, Tertiary, Market Stock)
    updateBossFourKpiCards174(ctx, fySpec);

    // 2. Update Master Graph #1 + All 4 Pipeline Sections' Charts
    updateMasterGraph174(ctx, fySpec);
    var root = document.getElementById('kritoAsaRootV16126');
    if (root) {
      var cvs = root.querySelectorAll('canvas[id^="k126Asa_"]');
      for (var i = 0; i < cvs.length; i++) {
        if (cvs[i].id.indexOf('k126Asa_MASTER_') === 0) continue;
        updateSinglePipelineChart174(cvs[i].id, ctx, fySpec);
      }
    }
  }

  var syncTimer174 = null;
  function scheduleBossAddonSync174(delayMs) {
    if (syncTimer174) clearTimeout(syncTimer174);
    syncTimer174 = setTimeout(applyAllBossViewAddons174, delayMs || 85);
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target; if (!t || !t.closest) return;

    if (t.closest('#k174BossMrpBtn')) {
      ev.preventDefault(); ev.stopPropagation();
      B174.mrpOn = !B174.mrpOn;
      applyAllBossViewAddons174();
      return;
    }

    if (t.closest('#k126GlobalLyBtn, #k126MasterLyBtn, [data-k126-fy], [data-k126-gran], [data-k126-mmet], [data-k126-mstg]')) {
      scheduleBossAddonSync174(90);
      return;
    }
    var pLy = t.closest('[data-k127-cid]');
    if (pLy) {
      var cid = pLy.getAttribute('data-k127-cid');
      setTimeout(function() {
        if (!isBossAnnualViewActive174()) return;
        var ctx = getBossUiContext174();
        updateSinglePipelineChart174(cid, ctx, getFySpec174(ctx.selFy));
      }, 30);
    }
  }, true);

  document.addEventListener('change', function(ev) {
    var el = ev.target; if (!el) return;

    if (el.id === 'k174BossTownSel') { ev.stopPropagation(); B174.town = el.value || 'ALL'; applyAllBossViewAddons174(); return; }
    if (el.id === 'k174BossStateSel') { ev.stopPropagation(); B174.state = el.value || 'ALL'; B174.town = 'ALL'; applyAllBossViewAddons174(); return; }
    if (el.id === 'k174BossStatusSel') { ev.stopPropagation(); B174.status = el.value || 'ALL'; applyAllBossViewAddons174(); return; }
    if (el.id === 'k174StockSub2Sel') { ev.stopPropagation(); B174.stockSub2 = el.value || 'ALL'; applyAllBossViewAddons174(); return; }

    if (el.id === 'k126StockHdr2Sel') { B174.stockSub2 = 'ALL'; scheduleBossAddonSync174(90); return; }
    if (el.id === 'kritoBossModeSelV16126' || el.id === 'k126SalesHdrSel' || el.id === 'k126SubCatSel' || el.id === 'k126MasterHdrSel' || el.id === 'k126MasterSubSel') {
      scheduleBossAddonSync174(90);
    }
  }, true);

  if (typeof window.renderApp === 'function' && !window.renderApp._v16174) {
    var origRender174 = window.renderApp;
    window.renderApp = renderApp = function() {
      var res = origRender174.apply(this, arguments);
      scheduleBossAddonSync174(120);
      setTimeout(applyAllBossViewAddons174, 420);
      return res;
    };
    window.renderApp._v16174 = true;
  }

  window.addEventListener('load', function() {
    setTimeout(applyAllBossViewAddons174, 450);
    setTimeout(applyAllBossViewAddons174, 950);
  });
})();

/* ===== BLOCK S117_installBossMatrixAndSellOutExactSyncV16176 ===== */
(function installBossMatrixAndSellOutExactSyncV16176() {
  if (window._kritoV16176PlanSyncInstalled) return;
  window._kritoV16176PlanSyncInstalled = true;
  window._kritoV16175PlanMatrixSyncInstalled = true;

  // Hide v16.39's broken "-" dash top tfoot row ONLY on BOSS VIEW Planning Matrix
  if (!document.getElementById('kritoV16176PlanTblFixCss')) {
    var st = document.createElement('style');
    st.id = 'kritoV16176PlanTblFixCss';
    st.textContent = 'table.k126-plan-tbl > tfoot.krito-top-total-tfoot-v1639, table.k126-plan-tbl > thead > tr.k117-excel-sub-row { display: none !important; }';
    document.head.appendChild(st);
  }

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var STATE_RULES = [
    { state: 'Jammu & Kashmir', kws: ['JAMMU','SRINAGAR','UDHAMPUR','GANGYAL','JANIPUR','SUNDERBANI','VIJAYPUR','RS PURA','R S PURA','TALAB TILLO','CHANNI HIMMAT','CHANNI','PURANI MANDI','RAGHUNATH BAZAR','RESIDENCY ROAD','GANDHI NAGAR','BAHU PLAZA','TRIKUTA','SATWARI','NAGROTA','KATRA','ANANTNAG','BARAMULLA','KATHUA','SAMBA','RAJOURI','POONCH','SOPORE','PULWAMA','KUPWARA','REASI','DODA','KISHTWAR','AKHNOOR','BISHNAH','J&K','J & K','JK'] },
    { state: 'Ladakh', kws: ['LEH','KARGIL','LADAKH'] },
    { state: 'Chandigarh', kws: ['CHANDIGARH','CHD','ELANTE','MANIMAJRA','MANI MAJRA','SEC 17','SEC-17','SECTOR 17','SEC 22','SEC-22','SECTOR 22','SEC 35','SEC-35','SECTOR 35','SEC 8','SEC-8','SEC 9','SEC-9','SEC 19','SEC 34'] },
    { state: 'Punjab', kws: ['PUNJAB','MOHALI','PH7','PH-7','PH 7','PHASE 7','PHASE-7','PHASE 3','PHASE 5','PHASE 10','PHASE 11','VR PUNJAB','KHARAR','ZIRAKPUR','DERABASSI','DERA BASSI','KHANNA','PATIALA','LUDHIANA','LDH','AMRITSAR','ASR','JALANDHAR','JLD','BATHINDA','BHATINDA','PATHANKOT','BATALA','NAWANSHAR','NAWANSHAHR','SBS NAGAR','MALOUT','MANSA','MOGA','FIROZPUR','FEROZEPUR','HOSHIARPUR','PHAGWARA','SANGRUR','BARNALA','KAPURTHALA','ABOHAR','MUKTSAR','FARIDKOT','ROPAR','RUPNAGAR','GURDASPUR','FATEHGARH','SIRHIND','SUNAM','DHURI','NABHA','RAJPURA','JAGRAON','TARN TARAN','KOTKAPURA','FAZILKA','SAMANA','MALERKOTLA','MANDI GOBINDGARH','GOBINDGARH','NANGAL','ANANDPUR','KURALI','MORINDA','BANUR','LALRU','DASUYA','MUKERIAN','GARHSHANKAR','NAKODAR','PHILLAUR','DORAHA','RAIKOT','MACHHIWARA','PB'] },
    { state: 'Himachal Pradesh', kws: ['HIMACHAL','SHIMLA','SOLAN','MANDI','KANGRA','HAMIRPUR','UNA','BADDI','DHARAMSHALA','DHARAMSALA','KULLU','MANALI','BILASPUR','CHAMBA','PALAMPUR','NAHAN','PAONTA','SUNDERNAGAR','SUNDER NAGAR','SANJAULI','PARWANOO','NALAGARH','DALHOUSIE','KASAULI','NURPUR','DEHRA','HP'] },
    { state: 'Haryana', kws: ['HARYANA','PANCHKULA','PKL','AMBALA','KARNAL','PANIPAT','SONIPAT','ROHTAK','HISAR','HISSAR','SIRSA','KURUKSHETRA','YAMUNANAGAR','YAMUNA NAGAR','JAGADHRI','KAITHAL','JIND','BHIWANI','REWARI','FARIDABAD','GURUGRAM','GURGAON','BAHADURGARH','PALWAL','FATEHABAD','PINJORE','KALKA','SHAHABAD','PEHOWA','THANESAR','TOHANA','HANSI','GOHANA','HR'] },
    { state: 'Delhi / NCR', kws: ['DELHI','NEW DELHI','NOIDA','GHAZIABAD','NCR'] },
    { state: 'Uttarakhand', kws: ['UTTARAKHAND','DEHRADUN','HARIDWAR','ROORKEE','HALDWANI','RISHIKESH','NAINITAL','RUDRAPUR','KASHIPUR','UK'] },
    { state: 'Uttar Pradesh', kws: ['UTTAR PRADESH','LUCKNOW','KANPUR','AGRA','MEERUT','VARANASI','MORADABAD','BAREILLY','SAHARANPUR','MUZAFFARNAGAR','ALIGARH','MATHURA'] },
    { state: 'Rajasthan', kws: ['RAJASTHAN','JAIPUR','JODHPUR','UDAIPUR','KOTA','AJMER','BIKANER','GANGANAGAR','ALWAR'] }
  ].map(function(r) {
    return {
      state: r.state,
      rxs: r.kws.map(function(kw) {
        return new RegExp('(?:^|[^A-Z0-9])' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s\\-]+') + '(?:$|[^A-Z0-9])', 'i');
      })
    };
  });

  var TOWN_RULES = [
    ['Jammu', ['JAMMU','GANGYAL','JANIPUR','TALAB TILLO','CHANNI HIMMAT','CHANNI','PURANI MANDI','RAGHUNATH BAZAR','RESIDENCY ROAD','GANDHI NAGAR','BAHU PLAZA','TRIKUTA','SATWARI','NAGROTA']],
    ['Srinagar', ['SRINAGAR']], ['Udhampur', ['UDHAMPUR']], ['Katra', ['KATRA']], ['Kathua', ['KATHUA']],
    ['Samba', ['SAMBA']], ['Anantnag', ['ANANTNAG']], ['Baramulla', ['BARAMULLA']], ['Rajouri', ['RAJOURI']],
    ['Poonch', ['POONCH']], ['Sopore', ['SOPORE']], ['Pulwama', ['PULWAMA']], ['Kupwara', ['KUPWARA']],
    ['Reasi', ['REASI']], ['Doda', ['DODA']], ['Kishtwar', ['KISHTWAR']], ['Akhnoor', ['AKHNOOR']],
    ['Bishnah', ['BISHNAH']], ['Vijaypur', ['VIJAYPUR']], ['RS Pura', ['RS PURA','R S PURA']], ['Sunderbani', ['SUNDERBANI']],
    ['Leh', ['LEH']], ['Kargil', ['KARGIL']],
    ['Chandigarh', ['CHANDIGARH','CHD','ELANTE','MANIMAJRA','MANI MAJRA','SEC 17','SEC-17','SECTOR 17','SEC 22','SEC-22','SECTOR 22','SEC 35','SEC-35','SECTOR 35','SEC 8','SEC-8','SEC 9','SEC-9','SEC 19','SEC 34']],
    ['Mohali', ['MOHALI','PH7','PH-7','PH 7','PHASE 7','PHASE-7','PHASE 3','PHASE 5','PHASE 10','PHASE 11','VR PUNJAB']],
    ['Kharar', ['KHARAR']], ['Zirakpur', ['ZIRAKPUR']], ['Derabassi', ['DERABASSI','DERA BASSI']],
    ['Khanna', ['KHANNA']], ['Patiala', ['PATIALA']], ['Ludhiana', ['LUDHIANA','LDH']],
    ['Amritsar', ['AMRITSAR','ASR']], ['Jalandhar', ['JALANDHAR','JLD']], ['Bathinda', ['BATHINDA','BHATINDA']],
    ['Pathankot', ['PATHANKOT']], ['Batala', ['BATALA']], ['Nawanshahr', ['NAWANSHAR','NAWANSHAHR','SBS NAGAR']],
    ['Malout', ['MALOUT']], ['Mansa', ['MANSA']], ['Moga', ['MOGA']], ['Firozpur', ['FIROZPUR','FEROZEPUR']],
    ['Hoshiarpur', ['HOSHIARPUR']], ['Phagwara', ['PHAGWARA']], ['Sangrur', ['SANGRUR']], ['Barnala', ['BARNALA']],
    ['Kapurthala', ['KAPURTHALA']], ['Abohar', ['ABOHAR']], ['Muktsar', ['MUKTSAR']], ['Faridkot', ['FARIDKOT']],
    ['Ropar', ['ROPAR','RUPNAGAR']], ['Gurdaspur', ['GURDASPUR']], ['Sirhind', ['SIRHIND','FATEHGARH']],
    ['Sunam', ['SUNAM']], ['Dhuri', ['DHURI']], ['Nabha', ['NABHA']], ['Rajpura', ['RAJPURA']],
    ['Jagraon', ['JAGRAON']], ['Tarn Taran', ['TARN TARAN']], ['Kotkapura', ['KOTKAPURA']], ['Fazilka', ['FAZILKA']],
    ['Samana', ['SAMANA']], ['Malerkotla', ['MALERKOTLA']], ['Mandi Gobindgarh', ['MANDI GOBINDGARH','GOBINDGARH']],
    ['Nangal', ['NANGAL']], ['Anandpur Sahib', ['ANANDPUR']], ['Kurali', ['KURALI']], ['Morinda', ['MORINDA']],
    ['Banur', ['BANUR']], ['Lalru', ['LALRU']], ['Dasuya', ['DASUYA']], ['Mukerian', ['MUKERIAN']],
    ['Garhshankar', ['GARHSHANKAR']], ['Nakodar', ['NAKODAR']], ['Phillaur', ['PHILLAUR']],
    ['Doraha', ['DORAHA']], ['Raikot', ['RAIKOT']], ['Machhiwara', ['MACHHIWARA']],
    ['Shimla', ['SHIMLA','SANJAULI']], ['Solan', ['SOLAN']], ['Mandi', ['MANDI']], ['Kangra', ['KANGRA']],
    ['Hamirpur', ['HAMIRPUR']], ['Una', ['UNA']], ['Baddi', ['BADDI']], ['Dharamshala', ['DHARAMSHALA','DHARAMSALA']],
    ['Kullu', ['KULLU']], ['Manali', ['MANALI']], ['Bilaspur', ['BILASPUR']], ['Chamba', ['CHAMBA']],
    ['Palampur', ['PALAMPUR']], ['Nahan', ['NAHAN']], ['Paonta Sahib', ['PAONTA']], ['Sundernagar', ['SUNDERNAGAR','SUNDER NAGAR']],
    ['Parwanoo', ['PARWANOO']], ['Nalagarh', ['NALAGARH']], ['Dalhousie', ['DALHOUSIE']], ['Kasauli', ['KASAULI']],
    ['Nurpur', ['NURPUR']], ['Dehra', ['DEHRA']],
    ['Panchkula', ['PANCHKULA','PKL']], ['Ambala', ['AMBALA']], ['Karnal', ['KARNAL']], ['Panipat', ['PANIPAT']],
    ['Sonipat', ['SONIPAT']], ['Rohtak', ['ROHTAK']], ['Hisar', ['HISAR','HISSAR']], ['Sirsa', ['SIRSA']],
    ['Kurukshetra', ['KURUKSHETRA','THANESAR']], ['Yamunanagar', ['YAMUNANAGAR','YAMUNA NAGAR']], ['Jagadhri', ['JAGADHRI']],
    ['Kaithal', ['KAITHAL']], ['Jind', ['JIND']], ['Bhiwani', ['BHIWANI']], ['Rewari', ['REWARI']],
    ['Faridabad', ['FARIDABAD']], ['Gurugram', ['GURUGRAM','GURGAON']], ['Bahadurgarh', ['BAHADURGARH']],
    ['Palwal', ['PALWAL']], ['Fatehabad', ['FATEHABAD']], ['Pinjore', ['PINJORE']], ['Kalka', ['KALKA']],
    ['Shahabad', ['SHAHABAD']], ['Pehowa', ['PEHOWA']], ['Tohana', ['TOHANA']], ['Hansi', ['HANSI']], ['Gohana', ['GOHANA']],
    ['Delhi', ['NEW DELHI','DELHI']], ['Noida', ['NOIDA']], ['Ghaziabad', ['GHAZIABAD']],
    ['Dehradun', ['DEHRADUN']], ['Haridwar', ['HARIDWAR']], ['Roorkee', ['ROORKEE']], ['Haldwani', ['HALDWANI']],
    ['Rishikesh', ['RISHIKESH']], ['Nainital', ['NAINITAL']], ['Rudrapur', ['RUDRAPUR']], ['Kashipur', ['KASHIPUR']],
    ['Lucknow', ['LUCKNOW']], ['Kanpur', ['KANPUR']], ['Agra', ['AGRA']], ['Meerut', ['MEERUT']],
    ['Varanasi', ['VARANASI']], ['Moradabad', ['MORADABAD']], ['Bareilly', ['BAREILLY']], ['Saharanpur', ['SAHARANPUR']],
    ['Muzaffarnagar', ['MUZAFFARNAGAR']], ['Aligarh', ['ALIGARH']], ['Mathura', ['MATHURA']],
    ['Jaipur', ['JAIPUR']], ['Jodhpur', ['JODHPUR']], ['Udaipur', ['UDAIPUR']], ['Kota', ['KOTA']],
    ['Ajmer', ['AJMER']], ['Bikaner', ['BIKANER']], ['Sri Ganganagar', ['GANGANAGAR']], ['Alwar', ['ALWAR']]
  ].map(function(pair) {
    return {
      town: pair[0],
      rxs: pair[1].map(function(kw) {
        return new RegExp('(?:^|[^A-Z0-9])' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s\\-]+') + '(?:$|[^A-Z0-9])', 'i');
      })
    };
  });

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc(s) { return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;'); }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s).replace(/[-–—]?\s*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)\s*$/g, '').replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShortI(v) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
    if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(2) + 'L';
    if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(1) + 'k';
    return sg + '₹' + Math.round(a);
  }
  function growthBadgeHtml(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function daysInMon(yr, m1) { return new Date(yr, m1, 0).getDate(); }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function fyStart(fy) { var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); return m ? parseInt(m[1], 10) : 0; }
  function shiftFy(fy, dy) { var s = fyStart(fy); return s ? ((s + dy) + '-' + pad2((s + dy + 1) % 100)) : ''; }
  function fyMonthsList(fy) {
    var sy = fyStart(fy); if (!sy) return [];
    return ['APR-'+sy,'MAY-'+sy,'JUN-'+sy,'JUL-'+sy,'AUG-'+sy,'SEP-'+sy,'OCT-'+sy,'NOV-'+sy,'DEC-'+sy,'JAN-'+(sy+1),'FEB-'+(sy+1),'MAR-'+(sy+1)];
  }
  function getCaseEntry(obj, key) {
    if (!obj || !key) return null;
    if (obj[key] !== undefined) return obj[key];
    var ku = normUp(key), ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) if (normUp(ks[i]) === ku) return obj[ks[i]];
    return null;
  }
  function getDatasetForType(typeKey) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
      var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
      if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey] && LIVE_PAYLOAD.datasets[typeKey][br]) return LIVE_PAYLOAD.datasets[typeKey][br];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    } catch (e) {}
    return {};
  }
  function getAllowedSet(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s41 = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s41 && s41.size > 0) {
        var out = new Set();
        s41.forEach(function(v) { out.add(normUp(v)); });
        return out;
      }
    }
    return null;
  }
  function isSubValOk(valName, allowSet, subFilter) {
    var vu = normUp(valName);
    if (subFilter && subFilter !== 'ALL') return vu === normUp(subFilter);
    if (allowSet) return allowSet.has(vu);
    return vu.indexOf('PROMO') === -1;
  }
  function getFySpec(selFy) {
    var now = new Date(), ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    var curFyStart = nm <= 3 ? (ny - 1) : ny;
    var curFy = curFyStart + '-' + pad2((curFyStart + 1) % 100);
    if (selFy === curFy) {
      var fyIdx = nm >= 4 ? (nm - 4) : (nm + 8);
      var cutDay = Math.max(1, Math.min(nd - 1, daysInMon(ny, nm)));
      return { isRunningFy: true, maxIdx: fyIdx, cutDay: cutDay, tag: 'Apr – Till ' + cutDay + ' ' + (SHORT_MON[nm] || '') };
    }
    return { isRunningFy: false, maxIdx: 11, cutDay: 31, tag: 'Full FY (Apr – Mar)' };
  }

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
  function detectTown(txt) {
    if (!txt) return '';
    var u = String(txt).toUpperCase();
    for (var i = 0; i < TOWN_RULES.length; i++) {
      var rxs = TOWN_RULES[i].rxs;
      for (var j = 0; j < rxs.length; j++) if (rxs[j].test(u)) return TOWN_RULES[i].town;
    }
    return '';
  }
  function getUnitTown(uName, pName, expTown) {
    if (expTown && String(expTown).trim()) return String(expTown).trim();
    return detectTown(uName) || detectTown(pName) || 'Other / Unmapped';
  }
  function getUnitStatus(pName, uName, inlineSt) {
    var st = String(inlineSt || '').trim();
    if (!st && typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.pendingPartyStatuses) {
      var mp = LIVE_PAYLOAD.pendingPartyStatuses;
      var uUp = normUp(uName), pUp = normUp(pName), pSb = stripBrand(pName);
      st = (uUp && mp[uUp]) || (pUp && mp[pUp]) || (pSb && mp[pSb]) || '';
    }
    var su = normUp(st);
    if (!su || su === 'PENDING' || su === 'OPEN' || su === 'NONE' || su === '-' || su === 'ACTIVE') return 'Active';
    return String(st).trim();
  }

  function readLiveBossFilters176() {
    var actFyBtn = document.querySelector('#kritoBossFyBarV16126 .k126-fy-tab.is-active');
    var selFy = actFyBtn ? (actFyBtn.getAttribute('data-k126-fy') || '2026-27') : '2026-27';
    var sHdrEl = document.getElementById('k126SalesHdrSel');
    var sCatEl = document.getElementById('k126SubCatSel');
    var st2El  = document.getElementById('k126StockHdr2Sel');
    var sub2El = document.getElementById('k174StockSub2Sel') || document.getElementById('k173StockSub2Sel');
    var mrpBtn = document.getElementById('k174BossMrpBtn') || document.getElementById('k173BossMrpBtn');
    var twEl   = document.getElementById('k174BossTownSel') || document.getElementById('k173BossTownSel');
    var stEl   = document.getElementById('k174BossStateSel') || document.getElementById('k173BossStateSel');
    var psEl   = document.getElementById('k174BossStatusSel') || document.getElementById('k173BossStatusSel');

    var salesHdr = sHdrEl ? (sHdrEl.value || 'ALL_WITH_PROMO') : 'ALL_WITH_PROMO';
    var defaultG5 = '';
    if (sHdrEl && sHdrEl.options) {
      for (var i = 0; i < sHdrEl.options.length; i++) {
        var v = sHdrEl.options[i].value;
        if (/GROUP\s*NAME\s*5|^GROUP\s*5$/i.test(v)) { defaultG5 = v; break; }
      }
      if (!defaultG5 && sHdrEl.options.length > 0 && sHdrEl.options[0].value !== 'ALL_WITH_PROMO') defaultG5 = sHdrEl.options[0].value;
    }

    return {
      selFy: selFy,
      lyFy: shiftFy(selFy, -1),
      salesHdr: salesHdr,
      planHdr: (salesHdr !== 'ALL_WITH_PROMO') ? salesHdr : defaultG5,
      subCat: sCatEl ? (sCatEl.value || 'ALL') : 'ALL',
      stk2Hdr: st2El ? (st2El.value || '') : '',
      stkSub2: sub2El ? (sub2El.value || 'ALL') : 'ALL',
      mrpOn: mrpBtn ? mrpBtn.classList.contains('is-on') : true,
      town: twEl ? (twEl.value || 'ALL') : 'ALL',
      state: stEl ? (stEl.value || 'ALL') : 'ALL',
      status: psEl ? (psEl.value || 'ALL') : 'ALL'
    };
  }

  function unitMatches176(f, uName, pName, mName, expSt, expTown, expStatus) {
    if (f.state !== 'ALL' && normUp(getUnitState(uName, pName, mName, expSt)) !== normUp(f.state)) return false;
    if (f.town !== 'ALL' && normUp(getUnitTown(uName, pName, expTown)) !== normUp(f.town)) return false;
    if (f.status !== 'ALL' && normUp(getUnitStatus(pName, uName, expStatus)) !== normUp(f.status)) return false;
    return true;
  }

  function periodHasRealMrp176(pObj) {
    if (!pObj) return false;
    var gt = pObj.grandTotal || pObj.summary;
    if (gt && Number(gt.mrp) > 0) return true;
    if (Array.isArray(pObj.stores)) {
      for (var i = 0; i < pObj.stores.length; i++) if (Number(pObj.stores[i].mrp) > 0) return true;
    }
    return false;
  }

  function periodSupportsHeader176(pObj, hdr) {
    if (!pObj || !hdr || hdr === 'ALL_WITH_PROMO') return false;
    if (pObj.cube && Array.isArray(pObj.cube.h) && pObj.cube.h.some(function(h) { return normUp(h) === normUp(hdr); })) return true;
    if (pObj.attributes && getCaseEntry(pObj.attributes, hdr)) return true;
    return false;
  }

  function getStoreShare176(pObj, f, isSellIn) {
    var hasGeo = (f.town !== 'ALL' || f.state !== 'ALL' || f.status !== 'ALL');
    if (!hasGeo || !pObj) return { active: false, qR: 1, nR: 1, mR: 1 };
    if (!Array.isArray(pObj.stores) || pObj.stores.length === 0 || (isSellIn && pObj.stores.length <= 1)) {
      return isSellIn ? { active: false, qR: 1, nR: 1, mR: 1 } : { active: true, qR: 0, nR: 0, mR: 0 };
    }
    var tQ = 0, tN = 0, tM = 0, mQ = 0, mN = 0, mM = 0;
    for (var s = 0; s < pObj.stores.length; s++) {
      var st = pObj.stores[s]; if (!st || !st.party) continue;
      var subs = (Array.isArray(st.subStores) && st.subStores.length > 0) ? st.subStores : [{ store: st.party, manager: st.manager || '', state: st.state || '', town: st.town || st.city || '', status: st.status || '', qty: st.qty, net: st.net, mrp: st.mrp }];
      for (var u = 0; u < subs.length; u++) {
        var su = subs[u]; if (!su) continue;
        var q = Number(su.qty) || 0, n = Number(su.net) || 0, m = Number(su.mrp) || 0;
        tQ += q; tN += n; tM += m;
        if (unitMatches176(f, su.store || st.party, st.party, su.manager || st.manager, su.state || st.state, su.town || su.city || st.town || st.city, su.status || st.status)) {
          mQ += q; mN += n; mM += m;
        }
      }
    }
    return { active: true, qR: tQ > 0 ? (mQ / tQ) : 0, nR: tN > 0 ? (mN / tN) : 0, mR: tM > 0 ? (mM / tM) : (tN > 0 ? (mN / tN) : 0) };
  }

  // Exact cross-header share ratio from pObj.attributes (matches v16.174 KPI Cards 100% when cube lacks 2nd header!)
  function getAttrCrossRatio176(pObj, crossHdr, crossSub) {
    if (!pObj || !pObj.attributes || !crossHdr || !crossSub || crossSub === 'ALL') return { qR: 1, nR: 1, mR: 1 };
    var aObj = getCaseEntry(pObj.attributes, crossHdr);
    if (!aObj) return { qR: 1, nR: 1, mR: 1 };

    var gt = pObj.grandTotal || pObj.summary || { qty: 0, net: 0, mrp: 0 };
    var fullQ = Number(gt.qty) || 0, fullN = Number(gt.net) || 0, fullM = Number(gt.mrp) || 0;
    if (!fullQ && !fullN && Array.isArray(pObj.stores)) {
      for (var i = 0; i < pObj.stores.length; i++) {
        fullQ += Number(pObj.stores[i].qty) || 0;
        fullN += Number(pObj.stores[i].net) || 0;
        fullM += Number(pObj.stores[i].mrp) || 0;
      }
    }

    var allow = getAllowedSet(crossHdr);
    var cQ = 0, cN = 0, cM = 0;
    if (aObj.totalsMetrics) {
      Object.keys(aObj.totalsMetrics).forEach(function(k) {
        if (!isSubValOk(k, allow, crossSub)) return;
        var arr = aObj.totalsMetrics[k]; if (!Array.isArray(arr)) return;
        cQ += Number(arr[0]) || 0;
        cN += Number(arr[1]) || 0;
        cM += Number(arr[2]) || 0;
      });
      var qR = fullQ > 0 ? (cQ / fullQ) : 0;
      var nR = fullN > 0 ? (cN / fullN) : qR;
      var mR = fullM > 0 ? (cM / fullM) : nR;
      return { qR: qR, nR: nR, mR: mR };
    }
    if (aObj.totals) {
      var tQ = 0, sQ = 0;
      Object.keys(aObj.totals).forEach(function(k) {
        var q = Number(aObj.totals[k]) || 0; tQ += q;
        if (isSubValOk(k, allow, crossSub)) sQ += q;
      });
      var r = tQ > 0 ? (sQ / tQ) : 0;
      return { qR: r, nR: r, mR: r };
    }
    return { qR: 1, nR: 1, mR: 1 };
  }

  function getExactBreakdown176(ds, periodKeys, targetHdr, crossHdr, crossSub, f, isStock, isSellIn, tillLastDay) {
    var map = {};
    if (!ds || !targetHdr || targetHdr === 'ALL_WITH_PROMO') return { map: map, activeMonths: 0 };
    var allowT = getAllowedSet(targetHdr);
    var hasCross = !!(crossHdr && crossSub && crossSub !== 'ALL' && normUp(crossHdr) !== normUp(targetHdr));
    var allowC = hasCross ? getAllowedSet(crossHdr) : null;

    var keysToUse = periodKeys.slice();
    if (isStock) {
      var latest = '';
      for (var li = periodKeys.length - 1; li >= 0; li--) {
        var p = ds[periodKeys[li]];
        if (p && p.grandTotal && (Number(p.grandTotal.qty) > 0 || Number(p.grandTotal.net) > 0)) { latest = periodKeys[li]; break; }
      }
      keysToUse = latest ? [latest] : [];
    }

    var activeMonths = 0;
    for (var i = 0; i < keysToUse.length; i++) {
      var pk = keysToUse[i], pObj = ds[pk]; if (!pObj) continue;
      var hasMrp = periodHasRealMrp176(pObj);
      var stF = getStoreShare176(pObj, f, isSellIn);
      var effCross = (hasCross && periodSupportsHeader176(pObj, crossHdr));
      var monthHadData = false;

      var qDayR = 1, nDayR = 1, mDayR = 1;
      if (!isStock && tillLastDay && tillLastDay < 31 && i === keysToUse.length - 1 && pObj.daily && Array.isArray(pObj.daily.r)) {
        var pm = parseMon(pk), ym = pm ? (pm.year + '-' + pad2(pm.monNum) + '-') : '';
        var dQ = 0, dN = 0, dM = 0, gotD = false;
        for (var di = 0; di < pObj.daily.r.length; di++) {
          var iso = String(pObj.daily.r[di][0] || '');
          if (ym && iso.indexOf(ym) === 0 && iso.length >= 10) {
            var dn = parseInt(iso.slice(8, 10), 10);
            if (dn >= 1 && dn <= tillLastDay) { dQ += Number(pObj.daily.r[di][2]) || 0; dN += Number(pObj.daily.r[di][3]) || 0; dM += Number(pObj.daily.r[di][4]) || 0; gotD = true; }
          }
        }
        var gt0 = pObj.grandTotal || pObj.summary || {};
        if (gotD && Number(gt0.qty) > 0) qDayR = Math.min(1, dQ / Number(gt0.qty));
        if (gotD && Number(gt0.net) > 0) nDayR = Math.min(1, dN / Number(gt0.net));
        if (gotD && Number(gt0.mrp) > 0 && dM > 0) mDayR = Math.min(1, dM / Number(gt0.mrp)); else mDayR = nDayR;
      }

      var usedCube = false;
      if ((effCross || stF.active) && pObj.cube && Array.isArray(pObj.cube.h) && Array.isArray(pObj.cube.r)) {
        var ciT = pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(targetHdr); });
        var ciC = effCross ? pObj.cube.h.findIndex(function(h) { return normUp(h) === normUp(crossHdr); }) : -1;
        if (ciT !== -1 && (!effCross || ciC !== -1)) {
          usedCube = true;
          var pDict = pObj.cube.p || [], vT = pObj.cube.v[ciT] || [], vC = ciC !== -1 ? (pObj.cube.v[ciC] || []) : null;
          var off = 1 + pObj.cube.h.length;
          var pScale = null;
          if (stF.active && Array.isArray(pObj.stores)) {
            pScale = {};
            for (var si = 0; si < pObj.stores.length; si++) {
              var st = pObj.stores[si]; if (!st || !st.party) continue;
              var subs = (Array.isArray(st.subStores) && st.subStores.length > 0) ? st.subStores : [{ store: st.party, manager: st.manager || '', state: st.state || '', town: st.town || st.city || '', status: st.status || '', qty: st.qty, net: st.net, mrp: st.mrp }];
              var tQ = 0, mQ = 0, tN = 0, mN = 0, tM = 0, mM = 0;
              for (var ui = 0; ui < subs.length; ui++) {
                var su = subs[ui]; tQ += Number(su.qty)||0; tN += Number(su.net)||0; tM += Number(su.mrp)||0;
                if (unitMatches176(f, su.store || st.party, st.party, su.manager || st.manager, su.state || st.state, su.town || su.city || st.town || st.city, su.status || st.status)) {
                  mQ += Number(su.qty)||0; mN += Number(su.net)||0; mM += Number(su.mrp)||0;
                }
              }
              if (mQ > 0 || mN > 0 || mM > 0) pScale[comp(st.party)] = { q: tQ>0?(mQ/tQ):1, n: tN>0?(mN/tN):1, m: tM>0?(mM/tM):(tN>0?(mN/tN):1) };
            }
          }
          for (var r = 0; r < pObj.cube.r.length; r++) {
            var tup = pObj.cube.r[r], sq = 1, sn = 1, sm = 1;
            if (pScale) { var ps = pScale[comp(pDict[tup[0]] || '')]; if (!ps) continue; sq = ps.q; sn = ps.n; sm = ps.m; }
            var tv = vT[tup[1 + ciT]];
            if (!isSubValOk(tv, allowT, 'ALL')) continue;
            if (ciC !== -1 && !isSubValOk(vC[tup[1 + ciC]], allowC, crossSub)) continue;
            var vu = normUp(tv);
            if (!map[vu]) map[vu] = { name: tv, qty: 0, net: 0, mrp: 0 };
            var rq = (Number(tup[off]) || 0) * sq * qDayR;
            var rn = (Number(tup[off + 1]) || 0) * sn * nDayR;
            var rm = hasMrp ? ((Number(tup[off + 2]) || 0) * sm * mDayR) : rn;
            map[vu].qty += rq; map[vu].net += rn; map[vu].mrp += rm;
            if (rq || rn || rm) monthHadData = true;
          }
        }
      }

      if (!usedCube && pObj.attributes) {
        var aObj = getCaseEntry(pObj.attributes, targetHdr);
        if (!aObj) continue;
        // KEY FIX: Apply exact cross-header (AW26 / 4th dropdown) ratio when cube isn't present!
        var cr = effCross ? getAttrCrossRatio176(pObj, crossHdr, crossSub) : { qR: 1, nR: 1, mR: 1 };
        var sQ = (stF.active ? stF.qR : 1) * cr.qR;
        var sN = (stF.active ? stF.nR : 1) * cr.nR;
        var sM = (stF.active ? stF.mR : 1) * cr.mR;

        if (aObj.totalsMetrics) {
          Object.keys(aObj.totalsMetrics).forEach(function(v) {
            if (!isSubValOk(v, allowT, 'ALL')) return;
            var arr = aObj.totalsMetrics[v]; if (!Array.isArray(arr)) return;
            var vu = normUp(v);
            if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0, mrp: 0 };
            var rq = (Number(arr[0]) || 0) * qDayR * sQ;
            var rn = (Number(arr[1]) || 0) * nDayR * sN;
            var rm = hasMrp ? ((Number(arr[2]) || 0) * mDayR * sM) : rn;
            map[vu].qty += rq; map[vu].net += rn; map[vu].mrp += rm;
            if (rq || rn || rm) monthHadData = true;
          });
        } else if (aObj.totals) {
          var gt = pObj.grandTotal || pObj.summary || { net: 0, mrp: 0 }, totQ = 0;
          Object.keys(aObj.totals).forEach(function(v) { totQ += Number(aObj.totals[v]) || 0; });
          Object.keys(aObj.totals).forEach(function(v) {
            if (!isSubValOk(v, allowT, 'ALL')) return;
            var q = Number(aObj.totals[v]) || 0, vu = normUp(v);
            if (!map[vu]) map[vu] = { name: v, qty: 0, net: 0, mrp: 0 };
            var rq = q * qDayR * sQ;
            var rn = totQ > 0 ? ((Number(gt.net) || 0) * (q / totQ) * nDayR * sN) : 0;
            var rm = hasMrp ? (totQ > 0 ? ((Number(gt.mrp) || 0) * (q / totQ) * mDayR * sM) : 0) : rn;
            map[vu].qty += rq; map[vu].net += rn; map[vu].mrp += rm;
            if (rq || rn || rm) monthHadData = true;
          });
        }
      }
      if (monthHadData) activeMonths++;
    }

    Object.keys(map).forEach(function(k) {
      map[k].qty = Math.round(map[k].qty);
      map[k].net = Math.round(map[k].net);
      map[k].mrp = Math.round(map[k].mrp);
    });
    return { map: map, activeMonths: activeMonths };
  }

  // Also sync BOSS VIEW horizontal breakdown graphs (GRP_VAL / GRP_QTY / G1_QTY / G2_QTY) with exact same AW26 ratio!
  function syncHorizontalBreakdownGraphs176(root, f, fySpec) {
    if (typeof window.Chart === 'undefined' || typeof window.Chart.getChart !== 'function') return;
    var fyMs = fyMonthsList(f.selFy).slice(0, fySpec.maxIdx + 1);
    var lyMs = fyMonthsList(f.lyFy).slice(0, fySpec.maxIdx + 1);
    var cutD = fySpec.isRunningFy ? fySpec.cutDay : 31;
    var typeMap = { SI: 'SELL_IN', SO: 'SELL_OUT', TR: 'TERTIARY', ST: 'STOCK' };

    var cvs = root.querySelectorAll('canvas[id^="k126Asa_"]');
    for (var i = 0; i < cvs.length; i++) {
      var cid = cvs[i].id;
      var m = cid.match(/^k126Asa_(SI|SO|TR|ST)_(GRP_VAL|GRP_QTY|G1_QTY|G2_QTY)$/);
      if (!m) continue;
      var ch = window.Chart.getChart(cvs[i]);
      if (!ch || !ch.data || !Array.isArray(ch.data.datasets) || !ch.data.datasets[0]) continue;

      var code = m[1], kind = m[2];
      var ds = getDatasetForType(typeMap[code]);
      var isStock = (code === 'ST'), isSellIn = (code === 'SI');
      var isVal = (kind === 'GRP_VAL');
      var useMrp = !!(isVal && f.mrpOn);

      var panel = cvs[i].closest('.k126-chart-panel');
      var pLyBtn = panel ? panel.querySelector('.k127-g-ly-btn') : null;
      var showLy = pLyBtn ? pLyBtn.classList.contains('is-on') : (ch.data.datasets.length > 1);

      var targetHdr = (isStock && kind === 'G2_QTY') ? f.stk2Hdr : f.salesHdr;
      var crossHdr  = (isStock && kind === 'G2_QTY') ? f.salesHdr : f.stk2Hdr;
      var crossSub  = (isStock && kind === 'G2_QTY') ? f.subCat : f.stkSub2;
      var selfSub   = (isStock && kind === 'G2_QTY') ? f.stkSub2 : f.subCat;
      if (!targetHdr || targetHdr === 'ALL_WITH_PROMO') continue;

      var cyM = getExactBreakdown176(ds, fyMs, targetHdr, crossHdr, crossSub, f, isStock, isSellIn, cutD).map;
      var lyM = showLy ? getExactBreakdown176(ds, lyMs, targetHdr, crossHdr, crossSub, f, isStock, isSellIn, cutD).map : {};
      var pick = function(o) { return isVal ? (useMrp ? o.mrp : o.net) : o.qty; };

      var ks = Array.from(new Set([].concat(Object.keys(cyM), Object.keys(lyM))));
      var allItems = ks.map(function(k) {
        var c = cyM[k] || { name: '', qty: 0, net: 0, mrp: 0 }, l = lyM[k] || { name: '', qty: 0, net: 0, mrp: 0 };
        return { name: c.name || l.name || k, cyV: pick(c), lyV: pick(l) };
      }).filter(function(x) {
        return (x.cyV || (showLy && x.lyV)) && (selfSub === 'ALL' || normUp(x.name) === normUp(selfSub));
      });

      var totCyAll = allItems.reduce(function(acc, x) { return acc + x.cyV; }, 0) || 1;
      var topItems = allItems.sort(function(a, b) { return (b.cyV - a.cyV) || (b.lyV - a.lyV); }).slice(0, 8);
      ch.data.labels = topItems.map(function(x) {
        var sh = totCyAll > 0 ? Math.round((x.cyV / totCyAll) * 100) : 0;
        var nm = x.name.length > 15 ? (x.name.slice(0, 15) + '…') : x.name;
        return nm + ' (' + sh + '%)';
      });
      ch.data.datasets[0].data = topItems.map(function(x) { return x.cyV; });
      if (showLy && ch.data.datasets[1]) ch.data.datasets[1].data = topItems.map(function(x) { return x.lyV; });
      ch.update('none');
    }
  }

  function updateBossPlanningMatrixAndCharts176() {
    var root = document.getElementById('kritoAsaRootV16126');
    if (!root) return;
    var modeSel = document.getElementById('kritoBossModeSelV16126');
    if (modeSel && modeSel.value !== 'ANNUAL_SUMMARY') return;

    var f = readLiveBossFilters176();
    var fySpec = getFySpec(f.selFy);

    // 1. Sync horizontal breakdown charts (fixes Sell Out GRP_VAL / GRP_QTY for AW26 too!)
    syncHorizontalBreakdownGraphs176(root, f, fySpec);

    // 2. Sync Planning Matrix table
    var tbl = root.querySelector('table.k126-plan-tbl');
    if (!tbl || !f.planHdr) return;
    var tbody = tbl.querySelector('tbody');
    if (!tbody) return;

    var fyMs = fyMonthsList(f.selFy).slice(0, fySpec.maxIdx + 1);
    var lyMs = fyMonthsList(f.lyFy).slice(0, fySpec.maxIdx + 1);
    var cutD = fySpec.isRunningFy ? fySpec.cutDay : 31;
    var useMrp = !!f.mrpOn;

    var bSI = getExactBreakdown176(getDatasetForType('SELL_IN'),  fyMs, f.planHdr, f.stk2Hdr, f.stkSub2, f, false, true,  cutD);
    var bSO = getExactBreakdown176(getDatasetForType('SELL_OUT'), fyMs, f.planHdr, f.stk2Hdr, f.stkSub2, f, false, false, cutD);
    var bTR = getExactBreakdown176(getDatasetForType('TERTIARY'), fyMs, f.planHdr, f.stk2Hdr, f.stkSub2, f, false, false, cutD);
    var bST = getExactBreakdown176(getDatasetForType('STOCK'),    fyMs, f.planHdr, f.stk2Hdr, f.stkSub2, f, true,  false, cutD);
    var bTR_ly = getExactBreakdown176(getDatasetForType('TERTIARY'), lyMs, f.planHdr, f.stk2Hdr, f.stkSub2, f, false, false, cutD);

    var planSI = bSI.map, planSO = bSO.map, planTR = bTR.map, planST = bST.map, planTR_ly = bTR_ly.map;
    var activeTrMonths = Math.max(1, bTR.activeMonths || 0);
    var pickV = function(o) { return useMrp ? (o.mrp || 0) : (o.net || 0); };

    var catKeys = Array.from(new Set([].concat(Object.keys(planSI), Object.keys(planSO), Object.keys(planTR), Object.keys(planST))));
    var rows = catKeys.map(function(k) {
      var si = planSI[k] || { name: '', qty: 0, net: 0, mrp: 0 };
      var so = planSO[k] || { name: '', qty: 0, net: 0, mrp: 0 };
      var tr = planTR[k] || { name: '', qty: 0, net: 0, mrp: 0 };
      var st = planST[k] || { name: '', qty: 0, net: 0, mrp: 0 };
      var trL = planTR_ly[k] || { qty: 0, net: 0, mrp: 0 };
      return { name: tr.name || so.name || si.name || st.name || k, si: si, so: so, tr: tr, trL: trL, st: st };
    }).filter(function(r) {
      var hasAny = (r.si.qty || r.so.qty || r.tr.qty || r.st.qty || pickV(r.si) || pickV(r.so) || pickV(r.tr) || pickV(r.st));
      return hasAny && (f.subCat === 'ALL' || normUp(r.name) === normUp(f.subCat));
    }).sort(function(a, b) {
      return (pickV(b.tr) - pickV(a.tr)) || (pickV(b.so) - pickV(a.so)) || (b.st.qty - a.st.qty);
    });

    var pTot = { siQ:0, siV:0, soQ:0, soV:0, trQ:0, trV:0, trLQ:0, trLV:0, stQ:0, stV:0 };
    var rowsHtml = rows.map(function(r) {
      var siV = pickV(r.si), soV = pickV(r.so), trV = pickV(r.tr), trLV = pickV(r.trL), stV = pickV(r.st);
      pTot.siQ += r.si.qty; pTot.siV += siV;
      pTot.soQ += r.so.qty; pTot.soV += soV;
      pTot.trQ += r.tr.qty; pTot.trV += trV;
      pTot.trLQ += r.trL.qty; pTot.trLV += trLV;
      pTot.stQ += r.st.qty; pTot.stV += stV;

      var stPct = r.so.qty > 0 ? ((r.tr.qty / r.so.qty) * 100).toFixed(1) + '%' : '-';
      var avgQ = activeTrMonths > 0 ? (r.tr.qty / activeTrMonths) : 0;
      var cov = (avgQ > 0 && r.st.qty > 0) ? (r.st.qty / avgQ) : -1;
      var covHtml = cov < 0 ? '-' : ('<span class="' + (cov > 4 ? 'k126-cov-hi' : (cov < 1.5 ? 'k126-cov-lo' : 'k126-cov-ok')) + '">' + cov.toFixed(1) + ' M</span>');

      return '<tr>' +
        '<td>' + esc(r.name) + '</td>' +
        '<td><b>' + fmtShortI(siV) + '</b><span class="k126-sub-mini">' + fmtQ(r.si.qty) + ' Pcs</span></td>' +
        '<td><b>' + fmtShortI(soV) + '</b><span class="k126-sub-mini">' + fmtQ(r.so.qty) + ' Pcs</span></td>' +
        '<td style="color:#047857;"><b>' + fmtShortI(trV) + '</b><span class="k126-sub-mini">' + fmtQ(r.tr.qty) + ' Pcs</span></td>' +
        '<td>' + growthBadgeHtml(trV, trLV) + '</td>' +
        '<td style="color:#b45309;"><b>' + fmtShortI(stV) + '</b><span class="k126-sub-mini">' + fmtQ(r.st.qty) + ' Pcs</span></td>' +
        '<td><b>' + stPct + '</b></td>' +
        '<td>' + covHtml + '</td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:14px;">No category data available for this selection.</td></tr>';

    var totStPct = pTot.soQ > 0 ? ((pTot.trQ / pTot.soQ) * 100).toFixed(1) + '%' : '-';
    var totAvgQ = activeTrMonths > 0 ? (pTot.trQ / activeTrMonths) : 0;
    var totCov = (totAvgQ > 0 && pTot.stQ > 0) ? (pTot.stQ / totAvgQ).toFixed(1) + ' M' : '-';

    var totRowHtml = rows.length > 0 ? (
      '<tr class="k126-tot">' +
        '<td>TOTAL (' + rows.length + ' Categories)</td>' +
        '<td><b>' + fmtShortI(pTot.siV) + '</b><span class="k126-sub-mini">' + fmtQ(pTot.siQ) + ' Pcs</span></td>' +
        '<td><b>' + fmtShortI(pTot.soV) + '</b><span class="k126-sub-mini">' + fmtQ(pTot.soQ) + ' Pcs</span></td>' +
        '<td style="color:#047857;"><b>' + fmtShortI(pTot.trV) + '</b><span class="k126-sub-mini">' + fmtQ(pTot.trQ) + ' Pcs</span></td>' +
        '<td>' + growthBadgeHtml(pTot.trV, pTot.trLV) + '</td>' +
        '<td style="color:#b45309;"><b>' + fmtShortI(pTot.stV) + '</b><span class="k126-sub-mini">' + fmtQ(pTot.stQ) + ' Pcs</span></td>' +
        '<td><b>' + totStPct + '</b></td>' +
        '<td><b>' + totCov + '</b></td>' +
      '</tr>'
    ) : '';

    tbody.innerHTML = rowsHtml + totRowHtml;

    var thRow = tbl.querySelector('thead tr:first-child');
    if (thRow && thRow.children.length >= 8) {
      thRow.children[1].textContent = useMrp ? '📥 Sell In (MRP)' : '📥 Sell In';
      thRow.children[2].textContent = useMrp ? '📤 Sell Out (MRP)' : '📤 Sell Out';
      thRow.children[3].textContent = useMrp ? '🔥 Tertiary (CY MRP)' : '🔥 Tertiary (CY)';
      thRow.children[5].textContent = useMrp ? '📦 Market Stock (MRP)' : '📦 Market Stock';
    }

    var secCard = tbl.closest('.k126-sec-card');
    var pill = secCard ? secCard.querySelector('.k126-sec-pill') : null;
    if (pill) {
      var tags = ['FY ' + f.selFy, fySpec.tag];
      if (useMrp) tags.push('MRP');
      if (f.state !== 'ALL') tags.push(f.state);
      if (f.town !== 'ALL') tags.push(f.town);
      if (f.status !== 'ALL') tags.push(f.status);
      if (f.stkSub2 !== 'ALL') tags.push(f.stkSub2);
      pill.textContent = tags.join(' · ');
    }
  }

  var t176 = null;
  function scheduleSync176(ms) {
    if (t176) clearTimeout(t176);
    t176 = setTimeout(updateBossPlanningMatrixAndCharts176, ms || 130);
  }

  document.addEventListener('click', function(ev) {
    var t = ev.target; if (!t || !t.closest) return;
    if (t.closest('#k174BossMrpBtn, #k173BossMrpBtn, [data-k126-fy], [data-k126-gran], #k126GlobalLyBtn, [data-k127-cid]')) {
      scheduleSync176(140);
    }
  }, true);

  document.addEventListener('change', function(ev) {
    var el = ev.target; if (!el) return;
    if (
      el.id === 'k174BossTownSel' || el.id === 'k174BossStateSel' || el.id === 'k174BossStatusSel' || el.id === 'k174StockSub2Sel' ||
      el.id === 'k173BossTownSel' || el.id === 'k173BossStateSel' || el.id === 'k173BossStatusSel' || el.id === 'k173StockSub2Sel' ||
      el.id === 'k126SalesHdrSel' || el.id === 'k126SubCatSel' || el.id === 'k126StockHdr2Sel' || el.id === 'kritoBossModeSelV16126'
    ) {
      scheduleSync176(140);
    }
  }, true);

  if (typeof window.renderApp === 'function' && !window.renderApp._v16176) {
    var origR176 = window.renderApp;
    window.renderApp = renderApp = function() {
      var res = origR176.apply(this, arguments);
      scheduleSync176(190);
      setTimeout(updateBossPlanningMatrixAndCharts176, 540);
      return res;
    };
    window.renderApp._v16176 = true;
  }

  window.addEventListener('load', function() {
    setTimeout(updateBossPlanningMatrixAndCharts176, 560);
    setTimeout(updateBossPlanningMatrixAndCharts176, 1150);
  });
})();

/* ===== BLOCK S118_fixPlanningMatrixPermanentV16178 ===== */
(function fixPlanningMatrixPermanentV16178() {
  if (window._kritoV16178PlanFixInstalled) return;
  window._kritoV16178PlanFixInstalled = true;
  window._kritoV16177PlanHdrCutFixInstalled = true;

  if (!document.getElementById('kritoV16178PlanFixCss')) {
    var st = document.createElement('style');
    st.id = 'kritoV16178PlanFixCss';
    st.textContent = [
      'table.k126-plan-tbl, table.k125-plan-tbl, table.k124-plan-tbl {',
      '  border-collapse: collapse !important;',
      '  border-spacing: 0 !important;',
      '  margin-top: 0 !important;',
      '  width: 100% !important;',
      '}',
      'table.k126-plan-tbl > tfoot.krito-top-total-tfoot-v1639,',
      'table.k126-plan-tbl > thead > tr.k117-excel-sub-row,',
      'table.k125-plan-tbl > tfoot.krito-top-total-tfoot-v1639,',
      'table.k124-plan-tbl > tfoot.krito-top-total-tfoot-v1639 {',
      '  display: none !important;',
      '  height: 0 !important;',
      '  overflow: hidden !important;',
      '}',
      'table.k126-plan-tbl > thead,',
      'table.k125-plan-tbl > thead,',
      'table.k124-plan-tbl > thead {',
      '  display: table-header-group !important;',
      '  position: static !important;',
      '  top: auto !important;',
      '}',
      'table.k126-plan-tbl > thead > tr > th,',
      'table.k126-plan-tbl thead th,',
      'table.k125-plan-tbl thead th,',
      'table.k124-plan-tbl thead th {',
      '  position: static !important;',
      '  top: auto !important;',
      '  left: auto !important;',
      '  z-index: auto !important;',
      '  transform: none !important;',
      '}',
      'table.k126-plan-tbl > tbody > tr.k126-tot,',
      'table.k125-plan-tbl > tbody > tr.k125-tot,',
      'table.k124-plan-tbl > tbody > tr.k124-tot {',
      '  display: table-row !important;',
      '}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var busy178 = false;
  var stripCls = [
    'krito-xfrz-hdr-v1640', 'krito-xfrz-edge-v1640',
    'k96-frz-col', 'k96-frz-edge',
    'k105-frz-col', 'k105-frz-edge',
    'k117-frz-col', 'k117-frz-edge'
  ];

  function lockCleanPlanTables178() {
    if (busy178) return;
    busy178 = true;
    try {
      var tbls = document.querySelectorAll('table.k126-plan-tbl, table.k125-plan-tbl, table.k124-plan-tbl');
      for (var t = 0; t < tbls.length; t++) {
        var tbl = tbls[t];
        // Official bypass flag checked by both v16.39 & v16.40
        if (!tbl.classList.contains('krito-dw-unit-tbl-v1638')) {
          tbl.classList.add('krito-dw-unit-tbl-v1638');
        }
        tbl.classList.remove('krito-has-top-total-v1639', 'k96-frz-tbl', 'k105-frz-tbl', 'k117-excel-tbl');
        tbl.style.removeProperty('--krito-top-tot-h-v1639');

        var tf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
        if (tf) tf.remove();
        var subR = tbl.querySelector('thead tr.k117-excel-sub-row');
        if (subR) subR.remove();

        var thead = tbl.querySelector('thead');
        if (thead) {
          thead.style.setProperty('display', 'table-header-group', 'important');
          thead.style.setProperty('position', 'static', 'important');
          thead.style.setProperty('top', 'auto', 'important');
        }

        var ths = tbl.querySelectorAll('thead th');
        for (var i = 0; i < ths.length; i++) {
          var th = ths[i];
          for (var c = 0; c < stripCls.length; c++) th.classList.remove(stripCls[c]);
          th.style.setProperty('position', 'static', 'important');
          th.style.setProperty('top', 'auto', 'important');
          th.style.setProperty('left', 'auto', 'important');
          th.style.setProperty('z-index', 'auto', 'important');
          th.style.setProperty('transform', 'none', 'important');
        }

        var tots = tbl.querySelectorAll('tbody tr.k126-tot, tbody tr.k125-tot, tbody tr.k124-tot');
        for (var k = 0; k < tots.length; k++) {
          tots[k].classList.remove('krito-bottom-tot-hidden-v1639');
          tots[k].style.setProperty('display', 'table-row', 'important');
        }
      }
    } finally {
      busy178 = false;
    }
  }

  function attachPlanObserver178() {
    var root = document.getElementById('kritoAsaRootV16126');
    if (!root || root._k178PlanObs || typeof MutationObserver !== 'function') return;
    root._k178PlanObs = true;
    new MutationObserver(function() {
      lockCleanPlanTables178();
    }).observe(root, { childList: true, subtree: true });
  }

  function runAll178() {
    attachPlanObserver178();
    lockCleanPlanTables178();
  }

  if (typeof window.renderApp === 'function' && !window.renderApp._v16178) {
    var origR178 = window.renderApp;
    window.renderApp = renderApp = function() {
      var res = origR178.apply(this, arguments);
      setTimeout(runAll178, 40);
      setTimeout(runAll178, 260);
      setTimeout(runAll178, 600);
      return res;
    };
    window.renderApp._v16178 = true;
  }

  ['click', 'change'].forEach(function(evName) {
    document.addEventListener(evName, function() {
      setTimeout(runAll178, 60);
      setTimeout(runAll178, 220);
      setTimeout(runAll178, 500);
    }, true);
  });

  document.addEventListener('DOMContentLoaded', runAll178);
  window.addEventListener('load', function() {
    setTimeout(runAll178, 250);
    setTimeout(runAll178, 800);
    setTimeout(runAll178, 1500);
  });
  setTimeout(runAll178, 150);
})();

/* ===== BLOCK S119_installZeroBlinkExactCatDailyV16181 ===== */
(function installZeroBlinkExactCatDailyV16181() {
  if (window._kritoV16181ZeroBlinkCatDailyInstalled) return;
  window._kritoV16181ZeroBlinkCatDailyInstalled = true;
  // Auto-disarm v16.179 if accidentally left in file
  window._kritoV16179ExactCatDailyInstalled = true;

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MON_UP = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand(s) {
    return normUp(s).replace(/[-–—]?\s*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)\s*$/g, '').replace(/\s+/g, ' ').trim();
  }
  function comp(s) { return stripBrand(s).replace(/[^A-Z0-9]/g, ''); }
  function fmtQ(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function parseMon(pk) {
    var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
    return (m && MON_NUM[m[1]]) ? { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) } : null;
  }
  function daysInMon(y, m1) { return new Date(y, m1, 0).getDate(); }
  function shiftMon(pk, dy) { var p = parseMon(pk); return p ? (p.mon3 + '-' + (p.year + dy)) : ''; }
  function monToFy(pk) { var p = parseMon(pk); if (!p) return ''; var sy = p.monNum <= 3 ? (p.year - 1) : p.year; return sy + '-' + pad2((sy + 1) % 100); }
  function fyStart(fy) { var m = String(fy || '').match(/^(\d{4})-(\d{2})$/); return m ? parseInt(m[1], 10) : 0; }
  function mapMonthToFy(monKey, baseFy, targetFy) {
    var bSy = fyStart(baseFy), tSy = fyStart(targetFy);
    if (bSy && tSy) return shiftMon(monKey, tSy - bSy);
    var pm = parseMon(monKey); if (!pm || !tSy) return '';
    return pm.mon3 + '-' + (pm.monNum <= 3 ? (tSy + 1) : tSy);
  }
  function growthBadgeHtml(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function trendPillHtml(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="k129-trend-pill k129-tp-new">★ New / Growth</span>';
    if (l > 0) {
      var p = ((c - l) / Math.abs(l)) * 100;
      if (p > 0.05) return '<span class="k129-trend-pill k129-tp-grow">📈 Growth</span>';
      if (p < -0.05) return '<span class="k129-trend-pill k129-tp-down">📉 De-Growth</span>';
    }
    return '<span class="k129-trend-pill k129-tp-flat">➖ Flat</span>';
  }
  function getTillDateSpec() {
    var now = new Date();
    var ny = now.getFullYear(), nm = now.getMonth() + 1, nd = now.getDate();
    var cutDay = Math.max(1, Math.min(nd - 1, daysInMon(ny, nm)));
    return { year: ny, monNum: nm, cutDay: cutDay, curMonKey: (MON_UP[nm] || 'DEC') + '-' + ny };
  }
  function getBrandDs(typeKey, brandName) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return {};
      var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
      if (ds && ds[brandName]) return ds[brandName];
      if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brandName]) return LIVE_PAYLOAD.brands[brandName];
    } catch (e) {}
    return {};
  }
  function isGrp5Header(hName) {
    var u = normUp(hName);
    return !u || u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5' || u === 'MASTER_GROUP5';
  }

  function queryCatDaily181(pObj, isOverall, partyName, unitSet, catFilterSet, maxDayOpt) {
    if (!pObj || !pObj.catDaily || !Array.isArray(pObj.catDaily.r) || !Array.isArray(pObj.catDaily.u) || !Array.isArray(pObj.catDaily.c)) {
      return null;
    }
    var cd = pObj.catDaily;
    var uList = cd.u, cList = cd.c, rows = cd.r;
    var pUp = normUp(partyName), pCp = comp(partyName);
    var hasUnits = !isOverall && !!(unitSet && unitSet.size > 0);
    var maxDay = (maxDayOpt && maxDayOpt > 0 && maxDayOpt < 31) ? maxDayOpt : 31;

    var matchedU = null;
    if (!isOverall) {
      matchedU = new Set();
      for (var ui = 0; ui < uList.length; ui++) {
        var pts = String(uList[ui] || '').split('||');
        var uP = pts[0] || '', uN = pts[1] || pts[0] || '';
        if (normUp(uP) !== pUp && comp(uP) !== pCp) continue;
        if (hasUnits && !unitSet.has(normUp(uN)) && !unitSet.has(comp(uN))) continue;
        matchedU.add(ui);
      }
    }

    var matchedC = null;
    if (catFilterSet && catFilterSet.size > 0) {
      matchedC = new Set();
      for (var ci = 0; ci < cList.length; ci++) {
        if (catFilterSet.has(normUp(cList[ci]))) matchedC.add(ci);
      }
    }

    var byDay = {}, byCat = {}, tot = { qty: 0, net: 0, mrp: 0, disc: 0 };
    for (var ri = 0; ri < rows.length; ri++) {
      var dr = rows[ri];
      var dayN = Number(dr[0]) || 0;
      if (dayN < 1 || dayN > maxDay) continue;
      var ents = Array.isArray(dr[1]) ? dr[1] : [];
      for (var ei = 0; ei < ents.length; ei++) {
        var t = ents[ei];
        if (matchedU && !matchedU.has(t[0])) continue;
        if (matchedC && !matchedC.has(t[1])) continue;
        var q = Number(t[2]) || 0, n = Number(t[3]) || 0, m = Number(t[4]) || 0, d = Number(t[5]) || 0;
        if (!byDay[dayN]) byDay[dayN] = { qty: 0, net: 0, mrp: 0, disc: 0 };
        byDay[dayN].qty += q; byDay[dayN].net += n; byDay[dayN].mrp += m; byDay[dayN].disc += d;

        var cName = cList[t[1]] || '(ENTER ATTRIBUTES)';
        if (!byCat[cName]) byCat[cName] = { qty: 0, net: 0, mrp: 0, disc: 0 };
        byCat[cName].qty += q; byCat[cName].net += n; byCat[cName].mrp += m; byCat[cName].disc += d;

        tot.qty += q; tot.net += n; tot.mrp += m; tot.disc += d;
      }
    }
    return { byDay: byDay, byCat: byCat, tot: tot, header: cd.h || 'Master_GROUP NAME5' };
  }

  var LAST_TICKED_ITEMS_181 = [];
  var LAST_TICKED_UNITS_181 = [];

  function readModalContext181(root) {
    if (!root || !root.innerHTML) return null;
    var isOverall = (root.getAttribute('data-k169-overall') === '1');
    var brand = 'ARROW', dataType = 'TERTIARY', grpHdr = 'Master_GROUP NAME5', splitHdr = '', party = '', units = [], items = [], tillDate = true;

    if (isOverall && window._kritoOverallCatCtxV16169 && window._kritoOverallCatCtxV16169.open) {
      var ov = window._kritoOverallCatCtxV16169;
      brand = ov.brand; dataType = ov.dataType; grpHdr = ov.groupHeader || grpHdr;
      splitHdr = ov.splitHeader || ''; items = (ov.selectedItems || []).slice(); tillDate = !!ov.tillDate;
    } else {
      var bBtn = root.querySelector('[data-k129-brand].is-brand-on');
      if (bBtn) brand = bBtn.getAttribute('data-k129-brand') || brand;
      var tBtn = root.querySelector('[data-k129-dtype].is-type-on');
      if (tBtn) dataType = tBtn.getAttribute('data-k129-dtype') || dataType;
      var gSel = document.getElementById('k129GroupSel');
      if (gSel && gSel.value) grpHdr = gSel.value;
      var spSel = document.getElementById('k129SplitSel');
      if (spSel) splitHdr = spSel.value || '';
      var tdChk = document.getElementById('k129TillDateChk');
      if (tdChk) tillDate = !!tdChk.checked;

      var hDiv = root.querySelector('.k129-head-left > div');
      var rawH = hDiv ? String(hDiv.textContent || '') : '';
      var uMatch = rawH.match(/🏪\s*(.+?)\s*\[([^\]]+)\]\s*$/);
      if (uMatch) {
        units = [uMatch[1].trim()];
        party = stripBrand(uMatch[2]);
      } else {
        var pMatch = rawH.match(/🏢\s*(.+?)(?:\s*·\s*\d+\s*Units?)?\s*$/);
        if (pMatch && pMatch[1]) party = stripBrand(pMatch[1]);
        if (!party) {
          var pBtn = root.querySelector('[data-k129-toggle-menu="PARTY"]');
          var pTxt = pBtn ? String(pBtn.textContent || '').replace(/🏢|▾|\(\d+\)/g, '').trim() : '';
          if (pTxt && pTxt.indexOf('All') !== 0) party = stripBrand(pTxt);
        }
        var uBtn = root.querySelector('[data-k129-toggle-menu="UNIT"]');
        var uChks = root.querySelectorAll('input[data-k129-unitchk]');
        if (uChks && uChks.length > 0) {
          var liveU = [];
          for (var ui = 0; ui < uChks.length; ui++) if (uChks[ui].checked) liveU.push(uChks[ui].getAttribute('data-k129-unitchk'));
          LAST_TICKED_UNITS_181 = liveU;
          units = liveU.slice();
        } else if (uBtn && uBtn.classList.contains('is-unit-on')) {
          units = LAST_TICKED_UNITS_181.slice();
        } else {
          LAST_TICKED_UNITS_181 = [];
        }
      }

      var iBtn = root.querySelector('[data-k129-toggle-menu="ITEM"]');
      var iChks = root.querySelectorAll('input[data-k129-itemchk]');
      if (iChks && iChks.length > 0) {
        var liveI = [];
        for (var ii = 0; ii < iChks.length; ii++) if (iChks[ii].checked) liveI.push(iChks[ii].getAttribute('data-k129-itemchk'));
        LAST_TICKED_ITEMS_181 = liveI;
        items = liveI.slice();
      } else if (iBtn && iBtn.classList.contains('is-item-on')) {
        if (LAST_TICKED_ITEMS_181.length > 0) {
          items = LAST_TICKED_ITEMS_181.slice();
        } else {
          var iTxt = String(iBtn.textContent || '').replace(/🏷️|▾/g, '').trim();
          if (iTxt && iTxt.indexOf('Items') === -1 && iTxt.indexOf('All') !== 0) {
            items = [iTxt];
            LAST_TICKED_ITEMS_181 = [iTxt];
          }
        }
      } else {
        LAST_TICKED_ITEMS_181 = [];
      }
    }

    var unitSet = null;
    if (!isOverall && units.length > 0) {
      unitSet = new Set();
      units.forEach(function(u) { unitSet.add(normUp(u)); unitSet.add(comp(u)); });
    }
    var itemSet = items.length > 0 ? new Set(items.map(normUp)) : null;

    var mBtn = root.querySelector('[data-k129-toggle-menu="MONTH"], [data-k169-ov-menu="MONTH"]');
    var mTxt = mBtn ? String(mBtn.textContent || '') : '';
    var mm = mTxt.match(/\b([A-Z]{3}-\d{4})\b/);
    var activeSingleMon = (mm && mm[1]) ? mm[1] : '';

    var searchInp = document.getElementById('k129CatSearchInp') || document.getElementById('k169OvTblSearch');
    var qSearch = searchInp ? String(searchInp.value || '').trim().toLowerCase() : '';

    var ctxKey = [
      isOverall ? 'OV' : 'PT', brand, dataType, grpHdr, splitHdr, party,
      units.join(','), items.join(','), tillDate ? '1' : '0', activeSingleMon, qSearch
    ].join('|');

    return {
      isOverall: isOverall, brand: brand, dataType: dataType, grpHdr: grpHdr, splitHdr: splitHdr,
      party: party, units: units, unitSet: unitSet, items: items, itemSet: itemSet,
      tillDate: tillDate, activeSingleMon: activeSingleMon, qSearch: qSearch, ctxKey: ctxKey
    };
  }

  // Compute exact Till-Date category rows & totals for single running month from catDaily
  function computeExactTillDateRows181(ctx) {
    if (!ctx || !ctx.tillDate || ctx.dataType === 'STOCK' || !isGrp5Header(ctx.grpHdr) || ctx.splitHdr) return null;
    var tdSpec = getTillDateSpec();
    if (ctx.activeSingleMon !== tdSpec.curMonKey) return null;

    var ds = getBrandDs(ctx.dataType, ctx.brand);
    var cyObj = ds[tdSpec.curMonKey];
    var lyMon = shiftMon(tdSpec.curMonKey, -1);
    var lyObj = lyMon ? ds[lyMon] : null;

    var cyCd = queryCatDaily181(cyObj, ctx.isOverall, ctx.party, ctx.unitSet, ctx.itemSet, tdSpec.cutDay);
    var lyCd = queryCatDaily181(lyObj, ctx.isOverall, ctx.party, ctx.unitSet, ctx.itemSet, tdSpec.cutDay);
    if (!cyCd && !lyCd) return null;

    var cyMap = cyCd ? cyCd.byCat : {};
    var lyMap = lyCd ? lyCd.byCat : {};
    var allCats = Array.from(new Set(Object.keys(cyMap).concat(Object.keys(lyMap))));

    var rows = allCats.map(function(cn) {
      var c = cyMap[cn] || { qty: 0, net: 0, mrp: 0, disc: 0 };
      var l = lyMap[cn] || { qty: 0, net: 0, mrp: 0, disc: 0 };
      return {
        name: cn,
        cyQty: Math.round(c.qty), lyQty: Math.round(l.qty),
        cyNet: Math.round(c.net), lyNet: Math.round(l.net),
        cyMrp: Math.round(c.mrp), lyMrp: Math.round(l.mrp),
        cyDisc: Math.round(c.disc)
      };
    }).filter(function(r) {
      return (r.cyQty || r.lyQty || r.cyNet || r.lyNet) && (!ctx.qSearch || r.name.toLowerCase().indexOf(ctx.qSearch) !== -1);
    }).sort(function(a, b) {
      return (b.cyNet - a.cyNet) || (b.cyQty - a.cyQty) || (b.lyNet - a.lyNet);
    });
    if (!rows.length) return null;

    var tot = { cyQty: 0, lyQty: 0, cyNet: 0, lyNet: 0, cyMrp: 0, lyMrp: 0, cyDisc: 0 };
    rows.forEach(function(r) {
      tot.cyQty += r.cyQty; tot.lyQty += r.lyQty;
      tot.cyNet += r.cyNet; tot.lyNet += r.lyNet;
      tot.cyMrp += r.cyMrp; tot.lyMrp += r.lyMrp;
      tot.cyDisc += r.cyDisc;
    });
    return { rows: rows, tot: tot };
  }

  // =========================================================================
  // 1. SYNCHRONOUS 0ms DOM RECONCILIATION (KPI CARDS + DETAILED TABLE BEFORE PAINT!)
  // =========================================================================
  function reconcileModalDomSync181(root) {
    if (!root || !root.innerHTML) return;
    var ctx = readModalContext181(root);
    var ex = computeExactTillDateRows181(ctx);
    if (!ex) return;

    var rows = ex.rows, tot = ex.tot;
    var totDisPct = tot.cyMrp > 0 ? ((tot.cyDisc / tot.cyMrp) * 100).toFixed(2) : '0.00';

    var kCards = root.querySelectorAll('.k97-kpi-card');
    if (kCards.length >= 3) {
      var kv0 = kCards[0].querySelector('.k97-kpi-val'), ks0 = kCards[0].querySelector('.k97-kpi-sub');
      if (kv0) kv0.textContent = fmtI(tot.cyNet);
      if (ks0) ks0.innerHTML = '<span>LY: ' + fmtI(tot.lyNet) + '</span>' + growthBadgeHtml(tot.cyNet, tot.lyNet);

      var kv1 = kCards[1].querySelector('.k97-kpi-val'), ks1 = kCards[1].querySelector('.k97-kpi-sub');
      if (kv1) kv1.textContent = fmtQ(tot.cyQty) + ' Pcs';
      if (ks1) ks1.innerHTML = '<span>LY: ' + fmtQ(tot.lyQty) + '</span>' + growthBadgeHtml(tot.cyQty, tot.lyQty);

      var kv2 = kCards[2].querySelector('.k97-kpi-val'), ks2 = kCards[2].querySelector('.k97-kpi-sub');
      if (kv2) kv2.textContent = fmtI(tot.cyMrp);
      if (ks2) ks2.innerHTML = '<span>Disc: ' + fmtI(tot.cyDisc) + ' (' + totDisPct + '%)</span>';
    }

    var tbl = root.querySelector('.k129-tbl-card table');
    var tbody = tbl ? tbl.querySelector('tbody') : null;
    if (tbody) {
      var totTrHtml = '<tr class="total-row"><td>Σ</td><td>TOTAL (' + rows.length + ' Items)</td><td class="num" style="color:#0369a1;">' + fmtI(tot.cyNet) + '</td><td class="num">' + fmtI(tot.lyNet) + '</td><td class="num">' + growthBadgeHtml(tot.cyNet, tot.lyNet) + '</td><td style="text-align:center;">' + trendPillHtml(tot.cyNet, tot.lyNet) + '</td><td class="num">100.0%</td><td class="num">' + fmtQ(tot.cyQty) + '</td><td class="num">' + fmtQ(tot.lyQty) + '</td><td class="num">' + growthBadgeHtml(tot.cyQty, tot.lyQty) + '</td><td class="num">100.0%</td><td class="num">' + fmtI(tot.cyMrp) + '</td><td class="num">' + fmtI(tot.lyMrp) + '</td><td class="num" style="color:#dc2626;">' + totDisPct + '%</td></tr>';
      var bodyHtml = rows.map(function(r, idx) {
        var vs = tot.cyNet > 0 ? ((r.cyNet / tot.cyNet) * 100).toFixed(1) : '0.0';
        var qs = tot.cyQty > 0 ? ((r.cyQty / tot.cyQty) * 100).toFixed(1) : '0.0';
        var dp = r.cyMrp > 0 ? ((r.cyDisc / r.cyMrp) * 100).toFixed(2) : '0.00';
        var uV = (r.cyNet > 0 || r.lyNet > 0);
        return '<tr><td>' + (idx + 1) + '</td><td><b>' + r.name + '</b></td><td class="num" style="color:#0284c7;"><b>' + fmtI(r.cyNet) + '</b></td><td class="ly-td">' + fmtI(r.lyNet) + '</td><td class="num">' + growthBadgeHtml(r.cyNet, r.lyNet) + '</td><td style="text-align:center;">' + trendPillHtml(uV ? r.cyNet : r.cyQty, uV ? r.lyNet : r.lyQty) + '</td><td class="num" style="color:#6d28d9;font-weight:700;">' + vs + '%</td><td class="num"><b>' + fmtQ(r.cyQty) + '</b></td><td class="ly-td">' + fmtQ(r.lyQty) + '</td><td class="num">' + growthBadgeHtml(r.cyQty, r.lyQty) + '</td><td class="num" style="color:#0f766e;font-weight:700;">' + qs + '%</td><td class="num">' + fmtI(r.cyMrp) + '</td><td class="ly-td">' + fmtI(r.lyMrp) + '</td><td class="num" style="color:#dc2626;font-weight:700;">' + dp + '%</td></tr>';
      }).join('');
      tbody.innerHTML = totTrHtml + bodyHtml;
    }
  }

  // Intercept #kritoCatSaleModalRootV1697 innerHTML setter synchronously so wrong data NEVER paints!
  var inModalSet181 = false;
  var htmlDesc181 = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
  if (htmlDesc181 && typeof htmlDesc181.set === 'function' && !Element.prototype._k181ModalHtmlHook) {
    Object.defineProperty(Element.prototype, 'innerHTML', {
      configurable: true,
      get: htmlDesc181.get,
      set: function(val) {
        if (this && this.id === 'kritoCatSaleModalRootV1697' && !inModalSet181) {
          inModalSet181 = true;
          try {
            htmlDesc181.set.call(this, val);
            if (val && String(val).length > 50) {
              reconcileModalDomSync181(this);
            }
          } finally {
            inModalSet181 = false;
          }
          return;
        }
        return htmlDesc181.set.call(this, val);
      }
    });
    Element.prototype._k181ModalHtmlHook = true;
  }

  // =========================================================================
  // 2. SYNCHRONOUS 0ms CHART PRE-INJECTION (RUNS *BEFORE* v16.172 beforeUpdate!)
  // =========================================================================
  function injectExactCatDailyIntoChart181(chart) {
    try {
      if (!chart || !chart.canvas || !chart.data || !Array.isArray(chart.data.datasets)) return;
      var cid = String(chart.canvas.id || '');
      if (
        cid !== 'k97ChartValBar' &&
        cid !== 'k97ChartQtyBar' &&
        cid !== 'k97ChartSharePie' &&
        cid !== 'k97ChartGrowthBar' &&
        cid !== 'k169CatTrendChart' &&
        cid !== 'k169CatTrendExpCanvas'
      ) return;

      var root = document.getElementById('kritoCatSaleModalRootV1697');
      if (!root || !root.innerHTML) return;
      var ctx = readModalContext181(root);
      if (!ctx || ctx.dataType === 'STOCK') return;

      // (A) Graphs 1, 2, 3, 4 -> Exact Till-Date catDaily on Frame 1!
      if (cid === 'k97ChartValBar' || cid === 'k97ChartQtyBar' || cid === 'k97ChartSharePie' || cid === 'k97ChartGrowthBar') {
        var sigTop = cid + '|' + ctx.ctxKey;
        if (chart._k181AppliedSig === sigTop) return;
        var ex = computeExactTillDateRows181(ctx);
        if (!ex) return;

        var rows = ex.rows, tot = ex.tot;
        var top = rows.slice(0, 10);
        var lbls = top.map(function(r) { return r.name.length > 20 ? (r.name.slice(0, 20) + '…') : r.name; });

        if (cid === 'k97ChartValBar' && chart.data.datasets.length >= 2) {
          chart.data.labels = lbls.concat(['TOTAL']);
          chart.data.datasets[0].data = top.map(function(r) { return r.cyNet; }).concat([tot.cyNet]);
          chart.data.datasets[1].data = top.map(function(r) { return r.lyNet; }).concat([tot.lyNet]);
          chart._k181AppliedSig = sigTop;
        } else if (cid === 'k97ChartQtyBar' && chart.data.datasets.length >= 2) {
          chart.data.labels = lbls.concat(['TOTAL']);
          chart.data.datasets[0].data = top.map(function(r) { return r.cyQty; }).concat([tot.cyQty]);
          chart.data.datasets[1].data = top.map(function(r) { return r.lyQty; }).concat([tot.lyQty]);
          chart._k181AppliedSig = sigTop;
        } else if (cid === 'k97ChartSharePie' && chart.data.datasets[0]) {
          var pSrc = rows.filter(function(r) { return r.cyNet > 0 || r.cyQty > 0; });
          var useN = pSrc.some(function(r) { return r.cyNet > 0; });
          var tp = pSrc.slice(0, 8);
          if (pSrc.length > 8) {
            tp = tp.concat([{
              name: 'OTHERS',
              cyNet: pSrc.slice(8).reduce(function(a, x) { return a + x.cyNet; }, 0),
              cyQty: pSrc.slice(8).reduce(function(a, x) { return a + x.cyQty; }, 0)
            }]);
          }
          var sumP = tp.reduce(function(a, x) { return a + (useN ? x.cyNet : x.cyQty); }, 0) || 1;
          chart.data.labels = tp.map(function(x) { var v = useN ? x.cyNet : x.cyQty; return x.name + ' (' + ((v / sumP) * 100).toFixed(1) + '%)'; });
          chart.data.datasets[0].data = tp.map(function(x) { return useN ? x.cyNet : x.cyQty; });
          chart._k181AppliedSig = sigTop;
        } else if (cid === 'k97ChartGrowthBar' && chart.data.datasets[0]) {
          var gArr = top.map(function(r) {
            var uV = (r.lyNet > 0 || r.cyNet > 0), c = uV ? r.cyNet : r.cyQty, l = uV ? r.lyNet : r.lyQty;
            return { p: l > 0 ? Number((((c - l) / l) * 100).toFixed(1)) : (c > 0 ? 100 : 0), isN: (l <= 0 && c > 0) };
          });
          chart.data.labels = lbls;
          chart.data.datasets[0].data = gArr.map(function(g) { return g.p; });
          chart.data.datasets[0].backgroundColor = gArr.map(function(g) { return g.isN ? '#0ea5e9' : (g.p >= 0 ? '#10b981' : '#ef4444'); });
          chart._k181AppliedSig = sigTop;
        }
        return;
      }

      // (B) Graph 5 (#k169CatTrendChart) & Expand (#k169CatTrendExpCanvas) -> Exact catDaily on Frame 1!
      var card = document.getElementById('k169FifthGraphCard');
      if (!card || !isGrp5Header(ctx.grpHdr)) return;

      var modeBtn = card.querySelector('.k169-pill.is-on[data-k169-mode]');
      var mode = modeBtn ? (modeBtn.getAttribute('data-k169-mode') || 'MONTH') : 'MONTH';
      var metBtn = card.querySelector('.k169-pill.is-metric-on[data-k169-metric]');
      var isVal = !metBtn || metBtn.getAttribute('data-k169-metric') === 'VAL';
      var metricKey = isVal ? 'net' : 'qty';
      var dsLabelsSig = chart.data.datasets.map(function(x) { return String(x.label || ''); }).join(',');
      var dateSel = document.getElementById('k169DateMonthSel');
      var targetMon = (dateSel && dateSel.value) ? dateSel.value : ctx.activeSingleMon;

      var sig5 = [cid, ctx.ctxKey, mode, metricKey, targetMon, dsLabelsSig].join('||');
      if (chart._k181AppliedSig === sig5) return;

      var ds = getBrandDs(ctx.dataType, ctx.brand);
      var tdSpec = getTillDateSpec();
      var subPill = card.querySelector('.k169-sub-pill');

      if (mode === 'DATE') {
        var pm = parseMon(targetMon);
        if (!pm) return;
        var totalDays = daysInMon(pm.year, pm.monNum);
        var isCurRunMon = (ctx.tillDate && pm.year === tdSpec.year && pm.monNum === tdSpec.monNum);
        var maxDayShow = isCurRunMon ? Math.min(tdSpec.cutDay, totalDays) : totalDays;

        var anyExact = false, allExact = true;
        var builtSeries = [];

        for (var d = 0; d < chart.data.datasets.length; d++) {
          var dsItem = chart.data.datasets[d];
          var lMatch = String(dsItem.label || '').match(/\b([A-Z]{3}-\d{4})\b/);
          var monK = lMatch ? lMatch[1] : (d === 0 ? targetMon : (d === 1 ? shiftMon(targetMon, -1) : ''));
          var cdRes = monK ? queryCatDaily181(ds[monK], ctx.isOverall, ctx.party, ctx.unitSet, ctx.itemSet, maxDayShow) : null;

          if (cdRes) {
            anyExact = true;
            var dayArr = [];
            for (var day = 1; day <= maxDayShow; day++) {
              dayArr.push(Math.round(cdRes.byDay[day] ? cdRes.byDay[day][metricKey] : 0));
            }
            var sumExact = dayArr.reduce(function(a, x) { return a + x; }, 0);
            builtSeries.push(dayArr.concat([sumExact]));
          } else {
            allExact = false;
            var rawSlice = Array.isArray(dsItem.data) ? dsItem.data.slice(0, maxDayShow) : [];
            var rawSum = rawSlice.reduce(function(a, x) { return a + (Number(x) || 0); }, 0);
            builtSeries.push(rawSlice.concat([Math.round(rawSum)]));
          }
        }

        if (anyExact) {
          var mShort = SHORT_MON[pm.monNum] || pm.mon3;
          var newLbls = [];
          for (var dn = 1; dn <= maxDayShow; dn++) newLbls.push(dn + ' ' + mShort);
          newLbls.push('TOTAL');
          chart.data.labels = newLbls;
          for (var k = 0; k < chart.data.datasets.length; k++) {
            chart.data.datasets[k].data = builtSeries[k];
          }
          chart._k181AppliedSig = sig5;
        }

        if (subPill && cid === 'k169CatTrendChart') {
          var baseTxt = String(subPill.textContent || '').replace(/\s*·\s*(?:✓ Exact Daily|≈ Est\. \(Push Live Data\))/g, '').trim();
          if (ctx.itemSet && ctx.itemSet.size > 0) {
            subPill.textContent = baseTxt + ' · ' + (allExact && anyExact ? '✓ Exact Daily' : '≈ Est. (Push Live Data)');
          } else if (anyExact) {
            subPill.textContent = baseTxt + ' · ✓ Exact Daily';
          }
        }
        return;
      }

      if (mode === 'MONTH' && ctx.tillDate && ctx.itemSet && ctx.itemSet.size > 0) {
        var lblsM = Array.isArray(chart.data.labels) ? chart.data.labels : [];
        var hasTotM = (lblsM.length > 0 && String(lblsM[lblsM.length - 1] || '').trim().toUpperCase() === 'TOTAL');
        var baseLen = hasTotM ? (lblsM.length - 1) : lblsM.length;
        var curRunIdx = -1;
        for (var li = 0; li < baseLen; li++) {
          if (String(lblsM[li] || '').replace(/^★\s*/, '').trim() === tdSpec.curMonKey) { curRunIdx = li; break; }
        }
        if (curRunIdx >= 0) {
          var baseFyM = monToFy(tdSpec.curMonKey);
          var changedM = false;
          for (var dm = 0; dm < chart.data.datasets.length; dm++) {
            var dsM = chart.data.datasets[dm];
            var fyMatch = String(dsM.label || '').match(/(\d{4}-\d{2})/);
            var targetFy = fyMatch ? fyMatch[1] : baseFyM;
            var mkM = mapMonthToFy(tdSpec.curMonKey, baseFyM, targetFy);
            var cdM = mkM ? queryCatDaily181(ds[mkM], ctx.isOverall, ctx.party, ctx.unitSet, ctx.itemSet, tdSpec.cutDay) : null;
            if (cdM && Array.isArray(dsM.data) && curRunIdx < baseLen) {
              var arrM = dsM.data.slice(0, baseLen);
              arrM[curRunIdx] = Math.round(cdM.tot[metricKey]);
              var sumM = arrM.reduce(function(a, x) { return a + (Number(x) || 0); }, 0);
              dsM.data = arrM.concat([Math.round(sumM)]);
              changedM = true;
            }
          }
          if (changedM) {
            chart.data.labels = lblsM.slice(0, baseLen).concat(['TOTAL']);
            chart._k181AppliedSig = sig5;
          }
        }
      }
    } catch (e) {}
  }

  // Wrap v16.172's beforeUpdate so exact catDaily ALWAYS runs BEFORE v16.172 strips TOTAL & locks Y-scale!
  function hookChartPluginBeforeV16172() {
    if (typeof window.Chart === 'undefined') return false;
    try {
      var p172 = window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoRockSolidChartsV16172');
      if (p172 && typeof p172.beforeUpdate === 'function' && !p172.beforeUpdate._v16181) {
        var orig172Before = p172.beforeUpdate;
        var wrappedBefore = function(chart) {
          injectExactCatDailyIntoChart181(chart);
          return orig172Before.apply(this, arguments);
        };
        wrappedBefore._v16181 = true;
        p172.beforeUpdate = wrappedBefore;
        return true;
      }
    } catch (e) {}
    return false;
  }

  // Also hook Chart.register in case v16.172 registers slightly later
  function installRegisterHook181() {
    if (typeof window.Chart === 'undefined') return;
    if (!hookChartPluginBeforeV16172() && typeof window.Chart.register === 'function' && !window.Chart.register._v16181) {
      var origReg181 = window.Chart.register;
      window.Chart.register = function() {
        var res = origReg181.apply(this, arguments);
        hookChartPluginBeforeV16172();
        return res;
      };
      window.Chart.register._v16181 = true;
    }
  }

  // Track clean resets of ticked items/units on explicit clear/open clicks
  window.addEventListener('click', function(ev) {
    var t = ev.target; if (!t || !t.closest) return;
    if (t.closest('[data-k97-open-cat="1"], [data-k169-open-overall="1"], [data-k129-reset-drill="1"], [data-k129-item-clr="1"]')) {
      LAST_TICKED_ITEMS_181 = [];
    }
    if (t.closest('[data-k97-open-cat="1"], [data-k169-open-overall="1"], [data-k129-reset-drill="1"], [data-k129-unit-clr="1"], [data-k129-pick-party], [data-k129-brand]')) {
      LAST_TICKED_UNITS_181 = [];
    }
  }, true);

  installRegisterHook181();
  document.addEventListener('DOMContentLoaded', installRegisterHook181);
  window.addEventListener('load', installRegisterHook181);
})();

/* ===== BLOCK S120_installPermanentBlankGraphGuardV16180 ===== */
(function installPermanentBlankGraphGuardV16180() {
  if (window._kritoV16180BlankGraphGuardInstalled) return;
  window._kritoV16180BlankGraphGuardInstalled = true;

  function isCanvasActuallyBlank180(cv) {
    try {
      if (!cv || cv.width < 16 || cv.height < 16) return true;
      var ctx = cv.getContext('2d');
      if (!ctx) return false;
      var w = cv.width, h = cv.height;
      var ys = [Math.floor(h * 0.25), Math.floor(h * 0.5), Math.floor(h * 0.75)];
      for (var yi = 0; yi < ys.length; yi++) {
        var row = ctx.getImageData(0, ys[yi], w, 1).data;
        for (var i = 3; i < row.length; i += 24) {
          if (row[i] > 0) return false;
        }
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function hasDrawableData180(ch) {
    try {
      if (!ch || !ch.data || !Array.isArray(ch.data.datasets)) return false;
      for (var d = 0; d < ch.data.datasets.length; d++) {
        var arr = ch.data.datasets[d].data || [];
        for (var i = 0; i < arr.length; i++) {
          var v = Number(arr[i]);
          if (isFinite(v) && Math.abs(v) > 0.001) return true;
        }
      }
      return false;
    } catch (e) { return false; }
  }

  function cleanSafeAnimOptions180(ch) {
    try {
      if (window.Chart && window.Chart.defaults) {
        window.Chart.defaults.animation = false;
        if (window.Chart.defaults.animations === false) window.Chart.defaults.animations = {};
      }
      if (ch && ch.config && ch.config.options) {
        ch.config.options.animation = false;
        if (ch.config.options.animations === false) delete ch.config.options.animations;
      }
    } catch (e) {}
  }

  function clearAllSkipCaches180(ch) {
    if (!ch) return;
    ch._k172HasDrawn = false;
    ch._k172LastSig = '';
    ch._k172LastPW = 0;
    ch._k172LastPH = 0;
    ch._k100LastSig = '';
    ch._k100LastUpdMs = 0;
    ch._k100LastW = 0;
    ch._k100LastH = 0;
  }

  function installOutermostChartGuard180() {
    if (typeof window.Chart === 'undefined' || !window.Chart.prototype) return false;
    cleanSafeAnimOptions180(null);

    try {
      var p166 = window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoGlobalChartLockV16166');
      if (p166) { p166.beforeUpdate = function() {}; p166.beforeLayout = function() {}; }
    } catch (e) {}

    var proto = window.Chart.prototype;

    if (typeof proto.resize === 'function' && !proto.resize._v16180) {
      var prevResize180 = proto.resize;
      var wrappedResize180 = function(w, h) {
        cleanSafeAnimOptions180(this);
        var cv = this && this.canvas;
        if (
          w !== undefined || h !== undefined ||
          !cv || !cv.style.width || !cv.style.height ||
          isCanvasActuallyBlank180(cv)
        ) {
          clearAllSkipCaches180(this);
          this._k180ForceNextUpdate = true;
        }
        return prevResize180.apply(this, arguments);
      };
      wrappedResize180._v16180 = true;
      proto.resize = wrappedResize180;
    }

    if (typeof proto.update === 'function' && !proto.update._v16180) {
      var prevUpdate180 = proto.update;
      var wrappedUpdate180 = function(mode) {
        cleanSafeAnimOptions180(this);
        var cv = this && this.canvas;
        if (
          mode === 'resize' ||
          this._k180ForceNextUpdate ||
          (cv && isCanvasActuallyBlank180(cv))
        ) {
          this._k180ForceNextUpdate = false;
          clearAllSkipCaches180(this);
        }
        return prevUpdate180.apply(this, arguments);
      };
      wrappedUpdate180._v16180 = true;
      proto.update = wrappedUpdate180;
    }

    return true;
  }

  function repairOnlyBlankVisibleCharts180() {
    if (!installOutermostChartGuard180() || typeof window.Chart.getChart !== 'function') return;
    var cvs = document.querySelectorAll('canvas');
    for (var i = 0; i < cvs.length; i++) {
      var cv = cvs[i];
      if (!cv || !cv.parentElement) continue;
      var wr = cv.parentElement.getBoundingClientRect();
      if (wr.width < 40 || wr.height < 40) continue;
      var ch = window.Chart.getChart(cv);
      if (!ch || ch._k180Repairing) continue;
      if (!hasDrawableData180(ch)) continue;

      if (isCanvasActuallyBlank180(cv)) {
        ch._k180Repairing = true;
        try {
          clearAllSkipCaches180(ch);
          cleanSafeAnimOptions180(ch);
          ch._k180ForceNextUpdate = true;
          ch.resize(Math.floor(wr.width), Math.floor(wr.height));
          if (isCanvasActuallyBlank180(cv)) {
            clearAllSkipCaches180(ch);
            ch._k180ForceNextUpdate = true;
            ch.update('none');
            if (typeof ch.draw === 'function') ch.draw();
          }
        } catch (e) {
        } finally {
          ch._k180Repairing = false;
        }
      }
    }
  }

  function scheduleBlankCheckBurst180() {
    setTimeout(repairOnlyBlankVisibleCharts180, 140);
    setTimeout(repairOnlyBlankVisibleCharts180, 420);
    setTimeout(repairOnlyBlankVisibleCharts180, 900);
  }

  installOutermostChartGuard180();
  document.addEventListener('DOMContentLoaded', function() {
    installOutermostChartGuard180();
    scheduleBlankCheckBurst180();
  });
  window.addEventListener('load', function() {
    installOutermostChartGuard180();
    scheduleBlankCheckBurst180();
  });
  document.addEventListener('click', scheduleBlankCheckBurst180, true);
  document.addEventListener('change', scheduleBlankCheckBurst180, true);
  document.addEventListener('visibilitychange', function() {
    if (!document.hidden) scheduleBlankCheckBurst180();
  });

  function watchCatModal180() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || root._k180Obs || typeof MutationObserver !== 'function') return;
    root._k180Obs = true;
    new MutationObserver(function() {
      scheduleBlankCheckBurst180();
    }).observe(root, { childList: true, subtree: false });
  }
  watchCatModal180();
  setTimeout(watchCatModal180, 600);
})();

/* ===== BLOCK S121_installDynamicTotalBoxAndNegativeBarsV16182 ===== */
(function installDynamicTotalBoxAndNegativeBarsV16182() {
  if (window._kritoV16182DynTotalNegInstalled) return;
  window._kritoV16182DynTotalNegInstalled = true;

  function getCid182(chart) {
    return (chart && chart.canvas && chart.canvas.id) ? String(chart.canvas.id) : '';
  }

  function isCatModalChart182(chart) {
    var cid = getCid182(chart);
    return (
      cid === 'k97ChartValBar' ||
      cid === 'k97ChartQtyBar' ||
      cid === 'k97ChartSharePie' ||
      cid === 'k97ChartGrowthBar' ||
      cid === 'k169CatTrendChart' ||
      cid === 'k169CatTrendExpCanvas' ||
      cid === 'k103ExpandedChartCanvas'
    );
  }

  function isCatBarChart182(chart) {
    if (!chart || !chart.config) return false;
    var cid = getCid182(chart);
    var cType = chart.config.type || 'bar';
    var cOpt = chart.config.options || {};
    var rOpt = chart.options || {};
    var isHoriz = (cOpt.indexAxis === 'y') || (rOpt.indexAxis === 'y');
    return (
      cid === 'k97ChartValBar' ||
      cid === 'k97ChartQtyBar' ||
      cid === 'k169CatTrendChart' ||
      cid === 'k169CatTrendExpCanvas' ||
      (cid === 'k103ExpandedChartCanvas' && cType === 'bar' && !isHoriz)
    );
  }

  function isValChart182(chart) {
    if (!chart) return true;
    var cid = getCid182(chart);
    if (cid === 'k97ChartQtyBar') return false;
    if (cid === 'k97ChartValBar') return true;
    if (chart.config && chart.config._k169IsVal !== undefined) return !!chart.config._k169IsVal;
    var ds0 = chart.data && chart.data.datasets && chart.data.datasets[0];
    var lbl = ds0 ? String(ds0.label || '') : '';
    if (/QTY|PCS/i.test(lbl)) return false;
    if (lbl.indexOf('₹') !== -1 || /VAL/i.test(lbl)) return true;
    return true;
  }

  function parseNum182(s) {
    var m = String(s == null ? '' : s).replace(/[₹,\s]/g, '').match(/-?\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : 0;
  }

  function fmtCompact182(v, isVal, ultraTight) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (isVal) {
      if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(ultraTight ? 1 : 2) + 'Cr';
      if (a >= 100000)   return sg + '₹' + (a / 100000).toFixed(a >= 1000000 && ultraTight ? 0 : 1) + 'L';
      if (a >= 1000)     return sg + '₹' + (a / 1000).toFixed(a >= 10000 ? 0 : 1) + 'k';
      return sg + '₹' + Math.round(a);
    } else {
      if (a >= 10000000) return sg + (a / 10000000).toFixed(1) + 'Cr';
      if (a >= 100000)   return sg + (a / 100000).toFixed(1) + 'L';
      if (a >= 1000) {
        var kStr = (a / 1000).toFixed(ultraTight ? 1 : 2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
        return sg + kStr + 'k';
      }
      return sg + Math.round(a);
    }
  }

  function fmtTickY182(v, isVal) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (isVal) {
      if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(2) + 'Cr';
      if (a >= 100000)   return sg + '₹' + (a / 100000).toFixed(2) + 'L';
      if (a >= 1000)     return sg + '₹' + (a / 1000).toFixed(1) + 'k';
      return sg + '₹' + Math.round(a);
    }
    return Math.round(n).toLocaleString('en-IN');
  }

  function getPanelWidth182(chart, k) {
    var cid = getCid182(chart);
    var isExp = (cid === 'k103ExpandedChartCanvas' || cid === 'k169CatTrendExpCanvas');
    var base = isExp ? 148 : 112;
    if (k >= 4) base = isExp ? 195 : 152;
    else if (k === 3) base = isExp ? 172 : 132;
    return base;
  }

  // =========================================================================
  // 1. INCLUDE NEGATIVE (-1, -2, -5...) CATEGORIES BEYOND TOP-10 ON GRAPHS 1, 2 & 4
  // =========================================================================
  function readTableRowsFromModal182() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.innerHTML) return null;
    var tbody = root.querySelector('.k129-tbl-card table tbody');
    if (!tbody) return null;
    var trs = tbody.querySelectorAll('tr');
    var out = [];
    for (var i = 0; i < trs.length; i++) {
      var tr = trs[i];
      if (tr.classList.contains('total-row')) continue;
      if (tr.children.length < 10) continue;
      var nm = String(tr.children[1].textContent || '').trim();
      if (!nm) continue;
      out.push({
        name: nm,
        cyNet: Math.round(parseNum182(tr.children[2].textContent)),
        lyNet: Math.round(parseNum182(tr.children[3].textContent)),
        cyQty: Math.round(parseNum182(tr.children[7].textContent)),
        lyQty: Math.round(parseNum182(tr.children[8].textContent))
      });
    }
    return out.length ? out : null;
  }

  function ensureNegativeRowsOnTopModalCharts182(chart) {
    var cid = getCid182(chart);
    if (cid !== 'k97ChartValBar' && cid !== 'k97ChartQtyBar' && cid !== 'k97ChartGrowthBar') return;
    var allRows = readTableRowsFromModal182();
    if (!allRows || allRows.length <= 10) return;

    var top10 = allRows.slice(0, 10);
    var extraNeg = [];
    for (var i = 10; i < allRows.length; i++) {
      var r = allRows[i];
      if (r.cyQty < 0 || r.lyQty < 0 || r.cyNet < 0 || r.lyNet < 0) {
        extraNeg.push(r);
      }
    }
    if (extraNeg.length === 0) return;

    var combined = top10.concat(extraNeg);
    var sig = cid + '|' + combined.map(function(r) { return r.name + ':' + r.cyNet + ':' + r.lyNet + ':' + r.cyQty + ':' + r.lyQty; }).join(';');
    if (chart._k182NegRowsSig === sig) return;

    var lbls = combined.map(function(r) { return r.name.length > 20 ? (r.name.slice(0, 20) + '…') : r.name; });
    if (cid === 'k97ChartValBar' && chart.data.datasets.length >= 2) {
      chart.data.labels = lbls;
      chart.data.datasets[0].data = combined.map(function(r) { return r.cyNet; });
      chart.data.datasets[1].data = combined.map(function(r) { return r.lyNet; });
      chart._k182NegRowsSig = sig;
    } else if (cid === 'k97ChartQtyBar' && chart.data.datasets.length >= 2) {
      chart.data.labels = lbls;
      chart.data.datasets[0].data = combined.map(function(r) { return r.cyQty; });
      chart.data.datasets[1].data = combined.map(function(r) { return r.lyQty; });
      chart._k182NegRowsSig = sig;
    } else if (cid === 'k97ChartGrowthBar' && chart.data.datasets[0]) {
      var gArr = combined.map(function(r) {
        var uV = (r.lyNet !== 0 || r.cyNet !== 0);
        var c = uV ? r.cyNet : r.cyQty, l = uV ? r.lyNet : r.lyQty;
        var p = l > 0 ? Number((((c - l) / l) * 100).toFixed(1)) : (l < 0 ? Number((((c - l) / Math.abs(l)) * 100).toFixed(1)) : (c > 0 ? 100 : (c < 0 ? -100 : 0)));
        return { p: p, isN: (l === 0 && c > 0) };
      });
      chart.data.labels = lbls;
      chart.data.datasets[0].data = gArr.map(function(g) { return g.p; });
      chart.data.datasets[0].backgroundColor = gArr.map(function(g) { return g.isN ? '#0ea5e9' : (g.p >= 0 ? '#10b981' : '#ef4444'); });
      chart._k182NegRowsSig = sig;
    }
  }

  // =========================================================================
  // 2. NEGATIVE Y-AXIS SCALE + VISIBLE NEGATIVE BARS + CLEAN QTY Y-TICKS
  // =========================================================================
  function lockNegativeScaleAndTicks182(chart) {
    if (!isCatBarChart182(chart)) return;
    var cOpt = chart.config.options || (chart.config.options = {});
    var rOpt = chart.options || null;
    var dss = (chart.data && Array.isArray(chart.data.datasets)) ? chart.data.datasets : [];
    var isVal = isValChart182(chart);
    chart._k172IsVal = isVal;

    var maxV = 0, minV = 0;
    for (var d = 0; d < dss.length; d++) {
      var arr = dss[d].data || [];
      for (var i = 0; i < arr.length; i++) {
        var v = Number(arr[i]) || 0;
        if (v > maxV) maxV = v;
        if (v < minV) minV = v;
      }
    }

    var hasNeg = (minV < 0);
    chart._k182HasNeg = hasNeg;

    for (var d2 = 0; d2 < dss.length; d2++) {
      // Guarantees even -1 beside 1,300 draws a clearly visible bar below the 0-line
      dss[d2].minBarLength = hasNeg ? 5 : 0;
    }

    if (!cOpt.scales) cOpt.scales = {};
    if (!cOpt.scales.y) cOpt.scales.y = { beginAtZero: true };
    cOpt.scales.y.beginAtZero = true;
    delete cOpt.scales.y.grace;

    var fixedMax = maxV > 0 ? Math.ceil(maxV * 1.25) : (hasNeg ? Math.max(1, Math.ceil(Math.abs(minV) * 0.15)) : undefined);
    if (fixedMax !== undefined) cOpt.scales.y.suggestedMax = fixedMax;

    var fixedMin = undefined;
    if (hasNeg) {
      var negSpan = Math.max(Math.abs(minV) * 1.38, maxV > 0 ? (maxV * 0.14) : Math.abs(minV) * 1.38);
      fixedMin = -Math.ceil(negSpan);
      cOpt.scales.y.suggestedMin = fixedMin;
    } else {
      delete cOpt.scales.y.suggestedMin;
    }

    if (!cOpt.scales.y.ticks) cOpt.scales.y.ticks = {};
    cOpt.scales.y.ticks.callback = function(v) { return fmtTickY182(v, isVal); };

    if (rOpt && rOpt.scales && rOpt.scales.y) {
      delete rOpt.scales.y.grace;
      if (fixedMax !== undefined) rOpt.scales.y.suggestedMax = fixedMax;
      if (fixedMin !== undefined) rOpt.scales.y.suggestedMin = fixedMin;
      else delete rOpt.scales.y.suggestedMin;
      if (!rOpt.scales.y.ticks) rOpt.scales.y.ticks = {};
      rOpt.scales.y.ticks.callback = function(v) { return fmtTickY182(v, isVal); };
    }

    var hasTot = !!(chart._k172TotalItems && chart._k172TotalItems.length > 0);
    var padR = hasTot ? (getPanelWidth182(chart, chart._k172TotalItems.length) + 18) : 12;
    var padB = hasNeg ? 24 : 18;
    cOpt.layout = { padding: { top: 28, right: padR, bottom: padB, left: 4 } };
    if (rOpt) rOpt.layout = { padding: { top: 28, right: padR, bottom: padB, left: 4 } };
  }

  // =========================================================================
  // 3. DRAW BAR LABELS FOR BOTH POSITIVE (+ve ABOVE) & NEGATIVE (-1/-2 BELOW IN RED!)
  // =========================================================================
  function drawBarLabelsWithNegatives182(chart, isVal) {
    try {
      var ctx = chart.ctx;
      if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;
      var area = chart.chartArea || { top: 20, bottom: chart.height, left: 0, right: chart.width };
      var dsCount = chart.data.datasets.length;
      var catCount = (chart.data.labels || []).length;
      var totalBars = catCount * dsCount;
      var fSize = totalBars > 40 ? 8 : (totalBars > 22 ? 8.8 : 9.8);
      var ultraTight = (totalBars > 16 || (area.right - area.left) < 420);

      ctx.save();

      // Subtle crisp zero-line when negative bars are present
      if (chart._k182HasNeg && chart.scales && chart.scales.y) {
        var zeroY = Math.round(chart.scales.y.getPixelForValue(0)) + 0.5;
        if (zeroY > area.top && zeroY < area.bottom) {
          ctx.strokeStyle = 'rgba(71, 85, 105, 0.55)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(area.left, zeroY);
          ctx.lineTo(area.right, zeroY);
          ctx.stroke();
        }
      }

      ctx.font = '700 ' + fSize + 'px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';

      var placedPos = [];
      var placedNeg = [];
      var minTopY = Math.max(fSize + 2, area.top - 10);
      var maxBotY = Math.min((chart.height || area.bottom) - fSize - 2, area.bottom + 10);

      for (var i = 0; i < catCount; i++) {
        for (var d = 0; d < dsCount; d++) {
          var meta = chart.getDatasetMeta(d);
          if (!meta || meta.hidden || !Array.isArray(meta.data) || i >= meta.data.length) continue;
          var ds = chart.data.datasets[d];
          var v = Number((ds.data || [])[i]) || 0;
          if (v === 0) continue; // Show BOTH positive (> 0) AND negative (< 0, e.g. -1, -2)!
          var el = meta.data[i];
          if (!el || !isFinite(el.x) || !isFinite(el.y)) continue;

          var txt = fmtCompact182(v, isVal, ultraTight);
          var tw = ctx.measureText(txt).width + 3;
          var nudge = (dsCount === 2) ? (d === 0 ? -1.5 : 1.5) : 0;
          var x = Math.round(el.x + nudge);
          var minX = area.left + tw / 2 + 1;
          var maxX = area.right - tw / 2 - 1;
          if (minX <= maxX) x = Math.max(minX, Math.min(maxX, x));

          var stepY = Math.ceil(fSize + 3);
          if (v > 0) {
            var y = Math.max(minTopY, Math.round(el.y) - 3);
            var tries = 0;
            while (tries < 5) {
              var hit = false;
              for (var p = 0; p < placedPos.length; p++) {
                var b = placedPos[p];
                if ((x - tw / 2 - 1) < b.x2 && (x + tw / 2 + 1) > b.x1 && Math.abs(y - b.y) < stepY) { hit = true; break; }
              }
              if (!hit) break;
              var nextY = y - stepY;
              if (nextY < minTopY) break;
              y = nextY;
              tries++;
            }
            placedPos.push({ x1: x - tw / 2, x2: x + tw / 2, y: y });
            ctx.textBaseline = 'bottom';
            ctx.fillStyle = ds._k169TxtCol || (d === 0 ? '#0f172a' : (isVal ? '#047857' : '#92400e'));
            ctx.fillText(txt, x, y);
          } else {
            // Negative value (-1, -2, -₹3.5k): draw clearly BELOW the downward bar in bold crimson red!
            var ny = Math.min(maxBotY, Math.round(el.y) + 3);
            var nTries = 0;
            while (nTries < 4) {
              var nHit = false;
              for (var q = 0; q < placedNeg.length; q++) {
                var nb = placedNeg[q];
                if ((x - tw / 2 - 1) < nb.x2 && (x + tw / 2 + 1) > nb.x1 && Math.abs(ny - nb.y) < stepY) { nHit = true; break; }
              }
              if (!nHit) break;
              var nextNY = ny + stepY;
              if (nextNY > maxBotY) break;
              ny = nextNY;
              nTries++;
            }
            placedNeg.push({ x1: x - tw / 2, x2: x + tw / 2, y: ny });
            ctx.textBaseline = 'top';
            ctx.fillStyle = '#dc2626';
            ctx.fillText(txt, x, ny);
          }
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  // =========================================================================
  // 4. DYNAMIC GREEN (POSITIVE GROWTH) / RED (NEGATIVE GROWTH) TOTAL BOX
  // =========================================================================
  function evalTotalGrowth182(items) {
    var k = Array.isArray(items) ? items.length : 0;
    if (k >= 2) {
      var cy = Number(items[0].val) || 0;
      var ly = Number(items[1].val) || 0;
      var isNeg = false;
      var gTxt = '';
      if (ly > 0) {
        var pct = ((cy - ly) / ly) * 100;
        isNeg = (cy < ly);
        gTxt = (pct >= 0 ? '+' : '') + pct.toFixed(1) + '%';
      } else if (ly < 0) {
        var pctN = ((cy - ly) / Math.abs(ly)) * 100;
        isNeg = (cy < ly);
        gTxt = (pctN >= 0 ? '+' : '') + pctN.toFixed(1) + '%';
      } else {
        if (cy > 0) { isNeg = false; gTxt = '★ NEW'; }
        else if (cy < 0) { isNeg = true; gTxt = '-100.0%'; }
        else { isNeg = false; gTxt = '0.0%'; }
      }
      return { isNeg: isNeg, gTxt: gTxt };
    }
    if (k === 1) {
      var v0 = Number(items[0].val) || 0;
      return { isNeg: v0 < 0, gTxt: '' };
    }
    return { isNeg: false, gTxt: '' };
  }

  function drawDynamicTotalBox182(chart) {
    try {
      var items = chart && chart._k172TotalItems;
      if (!Array.isArray(items) || items.length === 0) return;
      var area = chart.chartArea;
      if (!area || (area.bottom - area.top) < 30 || (area.right - area.left) < 30) return;
      var ctx = chart.ctx;
      if (!ctx) return;

      var k = items.length;
      var panelW = getPanelWidth182(chart, k);
      var gap = 12;
      var boxX = Math.round(area.right + gap);
      var maxRight = (chart.width || (boxX + panelW)) - 4;
      if (boxX + panelW > maxRight) panelW = Math.max(70, maxRight - boxX);
      if (panelW < 62) return;

      var boxTop = Math.round(area.top);
      var boxBot = Math.round(area.bottom);
      var boxH = boxBot - boxTop;
      var isVal = chart._k172IsVal !== undefined ? !!chart._k172IsVal : isValChart182(chart);

      var grInfo = evalTotalGrowth182(items);
      var isNeg = grInfo.isNeg;
      chart._k182TotalIsNeg = isNeg;
      chart._k172HitBox = { x: boxX, y: boxTop, w: panelW, h: boxH };

      // Dynamic Box Palette: Negative Growth = RED BOX | Positive Growth = GREEN BOX
      var boxBg      = isNeg ? 'rgba(254, 242, 242, 0.84)' : 'rgba(240, 253, 244, 0.88)';
      var boxStroke  = isNeg ? '#dc2626' : '#16a34a';
      var hdrBg      = isNeg ? '#dc2626' : '#16a34a';
      var captionCol = isNeg ? '#dc2626' : '#15803d';

      ctx.save();
      ctx.fillStyle = boxBg;
      ctx.strokeStyle = boxStroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(boxX, boxTop, panelW, boxH, 7);
      else ctx.rect(boxX, boxTop, panelW, boxH);
      ctx.fill();
      ctx.stroke();

      var hdrH = 18;
      ctx.fillStyle = hdrBg;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(boxX, boxTop, panelW, hdrH, [6, 6, 0, 0]);
      else ctx.rect(boxX, boxTop, panelW, hdrH);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 9.5px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TOTAL', boxX + panelW / 2, boxTop + hdrH / 2 + 0.5);

      var maxVal = 0, minVal = 0;
      for (var m = 0; m < k; m++) {
        var mv = Number(items[m].val) || 0;
        if (mv > maxVal) maxVal = mv;
        if (mv < minVal) minVal = mv;
      }
      var hasNegTot = (minVal < 0);

      var padInX = 8;
      var innerW = Math.max(24, panelW - padInX * 2);
      var barGap = k > 3 ? 3 : 6;
      var barW = Math.max(9, Math.min(36, Math.floor((innerW - barGap * (k - 1)) / k)));
      var groupW = barW * k + barGap * (k - 1);
      var startX = boxX + Math.round((panelW - groupW) / 2);

      var labelZoneTop = boxTop + hdrH + 3;
      var barCeilingY  = boxTop + hdrH + 34;
      var barFloorY    = hasNegTot ? (boxBot - 16) : (boxBot - 2);
      var availBarH    = Math.max(16, barFloorY - barCeilingY);

      var spanTot = Math.max(1, maxVal - minVal);
      var zeroY = hasNegTot
        ? Math.round(barCeilingY + (maxVal / spanTot) * availBarH)
        : barFloorY;

      if (hasNegTot) {
        ctx.strokeStyle = 'rgba(71, 85, 105, 0.5)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(boxX + 4, zeroY + 0.5);
        ctx.lineTo(boxX + panelW - 4, zeroY + 0.5);
        ctx.stroke();
      }

      var ultraTight = (k >= 3 || barW < 28);
      var placed = [];

      for (var i = 0; i < k; i++) {
        var it = items[i];
        var val = Number(it.val) || 0;
        var bx = startX + i * (barW + barGap);
        var bh = 0, by = zeroY;

        if (val > 0) {
          var maxUp = Math.max(4, zeroY - barCeilingY);
          bh = Math.max(4, Math.round((val / Math.max(1, maxVal)) * maxUp));
          by = zeroY - bh;
          ctx.fillStyle = it.bg || '#4f46e5';
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(bx, by, barW, bh, [4, 4, 0, 0]);
          else ctx.rect(bx, by, barW, bh);
          ctx.fill();
        } else if (val < 0) {
          var maxDn = Math.max(4, barFloorY - zeroY);
          bh = Math.max(4, Math.round((Math.abs(val) / Math.max(1, Math.abs(minVal))) * maxDn));
          by = zeroY;
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(bx, by, barW, bh, [0, 0, 4, 4]);
          else ctx.rect(bx, by, barW, bh);
          ctx.fill();
        }

        if (val !== 0) {
          var txt = fmtCompact182(val, isVal, ultraTight);
          var fPx = ultraTight ? 8.5 : 9.2;
          ctx.font = '800 ' + fPx + 'px Inter, Arial, sans-serif';
          var tw = ctx.measureText(txt).width;
          if (tw > panelW - 8 && fPx > 7.8) {
            fPx = 7.8;
            ctx.font = '800 ' + fPx + 'px Inter, Arial, sans-serif';
            tw = ctx.measureText(txt).width;
          }

          var lx = bx + barW / 2;
          var minLx = boxX + tw / 2 + 4;
          var maxLx = boxX + panelW - tw / 2 - 4;
          if (minLx <= maxLx) lx = Math.max(minLx, Math.min(maxLx, lx));
          else lx = boxX + panelW / 2;

          if (val > 0) {
            var ly = Math.max(labelZoneTop + fPx + 1, by - 3);
            for (var p = 0; p < placed.length; p++) {
              var prev = placed[p];
              if ((lx - tw / 2 - 2) < prev.x2 && (lx + tw / 2 + 2) > prev.x1 && Math.abs(ly - prev.y) < (fPx + 3)) {
                ly = Math.max(labelZoneTop + fPx + 1, prev.y - (fPx + 3));
              }
            }
            placed.push({ x1: lx - tw / 2, x2: lx + tw / 2, y: ly });
            ctx.fillStyle = (i === 0) ? '#1e1b4b' : (i === 1 ? '#065f46' : (it.txtCol || '#92400e'));
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillText(txt, lx, ly);
          } else {
            var nly = Math.min(boxBot - 2, by + bh + 2);
            ctx.fillStyle = '#dc2626';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText(txt, lx, nly);
          }
        }
      }

      var capX = boxX + panelW / 2;
      var capY = Math.min((chart.height || (boxBot + 24)) - 13, boxBot + 11);
      ctx.font = '900 10px Inter, Arial, sans-serif';
      ctx.fillStyle = captionCol;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TOTAL', capX, capY);

      if (grInfo.gTxt && (capY + 11) < (chart.height || (capY + 20))) {
        ctx.font = '800 9px Inter, Arial, sans-serif';
        ctx.fillStyle = captionCol;
        ctx.fillText(grInfo.gTxt, capX, capY + 11);
      }
      ctx.restore();
    } catch (e) {}
  }

  // Sync hover tooltip border/header color dynamically (Green for positive, Red for negative)
  document.addEventListener('mousemove', function(ev) {
    var tip = document.getElementById('k172TotalHoverTip');
    if (!tip || tip.style.display === 'none') return;
    var t = ev.target;
    if (!t || t.tagName !== 'CANVAS' || !window.Chart || typeof window.Chart.getChart !== 'function') return;
    var ch = window.Chart.getChart(t);
    if (!ch || ch._k182TotalIsNeg === undefined) return;
    var neg = !!ch._k182TotalIsNeg;
    tip.style.borderColor = neg ? '#ef4444' : '#16a34a';
    var hdr = tip.firstElementChild;
    if (hdr) hdr.style.color = neg ? '#fca5a5' : '#6ee7b7';
  }, { passive: true });

  // =========================================================================
  // 5. HOOK INTO v16.172 & kritoDataLabelsV1652 CLEANLY (ZERO FLICKER!)
  // =========================================================================
  function wrapLabelPluginForNegatives182() {
    if (typeof window.Chart === 'undefined') return;
    var p = null;
    try { if (window.Chart.registry && window.Chart.registry.plugins) p = window.Chart.registry.plugins.get('kritoDataLabelsV1652'); } catch (e) {}
    if (!p && window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
      var all = window.Chart.plugins.getAll();
      for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === 'kritoDataLabelsV1652') { p = all[i]; break; }
    }
    if (p && typeof p.afterDatasetsDraw === 'function' && !p.afterDatasetsDraw._v16182) {
      var prevDraw182 = p.afterDatasetsDraw;
      var wrappedDraw182 = function(chart) {
        if (isCatBarChart182(chart)) {
          drawBarLabelsWithNegatives182(chart, isValChart182(chart));
          return;
        }
        return prevDraw182.apply(this, arguments);
      };
      wrappedDraw182._v16172 = true;
      wrappedDraw182._v16182 = true;
      p.afterDatasetsDraw = wrappedDraw182;
    }
  }

  function hookRockSolidPlugin182() {
    if (typeof window.Chart === 'undefined') return false;
    wrapLabelPluginForNegatives182();
    try {
      var p172 = window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoRockSolidChartsV16172');
      if (!p172) return false;

      if (typeof p172.beforeUpdate === 'function' && !p172.beforeUpdate._v16182) {
        var origBefore182 = p172.beforeUpdate;
        var wrappedBefore182 = function(chart) {
          var res = origBefore182.apply(this, arguments);
          if (isCatModalChart182(chart)) {
            ensureNegativeRowsOnTopModalCharts182(chart);
            lockNegativeScaleAndTicks182(chart);
            wrapLabelPluginForNegatives182();
          }
          return res;
        };
        wrappedBefore182._v16181 = true;
        wrappedBefore182._v16182 = true;
        p172.beforeUpdate = wrappedBefore182;
      }

      if (!p172.afterDatasetsDraw || !p172.afterDatasetsDraw._v16182) {
        var origAfterDs182 = p172.afterDatasetsDraw;
        var wrappedAfterDs182 = function(chart) {
          var has52 = false;
          try { has52 = !!(window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoDataLabelsV1652')); } catch (e) {}
          if (!has52 && isCatBarChart182(chart)) {
            drawBarLabelsWithNegatives182(chart, isValChart182(chart));
            return;
          }
          if (typeof origAfterDs182 === 'function') return origAfterDs182.apply(this, arguments);
        };
        wrappedAfterDs182._v16182 = true;
        p172.afterDatasetsDraw = wrappedAfterDs182;
      }

      if (!p172.afterDraw || !p172.afterDraw._v16182) {
        var wrappedAfterDraw182 = function(chart) {
          if (isCatModalChart182(chart)) {
            chart._k172HasDrawn = true;
            drawDynamicTotalBox182(chart);
          }
        };
        wrappedAfterDraw182._v16182 = true;
        p172.afterDraw = wrappedAfterDraw182;
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function installRegisterHook182() {
    if (typeof window.Chart === 'undefined') return;
    if (!hookRockSolidPlugin182() && typeof window.Chart.register === 'function' && !window.Chart.register._v16182) {
      var origReg182 = window.Chart.register;
      window.Chart.register = function() {
        var res = origReg182.apply(this, arguments);
        hookRockSolidPlugin182();
        return res;
      };
      window.Chart.register._v16182 = true;
    }
  }

  installRegisterHook182();
  document.addEventListener('DOMContentLoaded', installRegisterHook182);
  window.addEventListener('load', installRegisterHook182);
})();

/* ============================================================================
   KRITO LIVE V2 - FINAL RENDER GUARD & SYNC HOOK
   ============================================================================ */
(function installKritoV2FinalGuard() {
  if (window._kritoV2FinalGuardInstalled) return;
  window._kritoV2FinalGuardInstalled = true;

  function wrapRenderLike(fnName) {
    if (typeof window[fnName] !== 'function' || window[fnName]._kritoV2Guarded) return;
    var orig = window[fnName];
    window[fnName] = function() {
      if (typeof window._kritoSyncAttrSubvalsV2 === 'function') {
        try { window._kritoSyncAttrSubvalsV2(); } catch (e) {}
      }
      window._kritoV2Rendering = (window._kritoV2Rendering || 0) + 1;
      try {
        return orig.apply(this, arguments);
      } finally {
        setTimeout(function() {
          window._kritoV2Rendering = Math.max(0, (window._kritoV2Rendering || 1) - 1);
        }, 28);
      }
    };
    window[fnName]._kritoV2Guarded = true;
  }

  wrapRenderLike('renderApp');
  wrapRenderLike('updateStoreTableBodyOnly');
  if (typeof window._kritoSyncAttrSubvalsV2 === 'function') {
    try { window._kritoSyncAttrSubvalsV2(); } catch (e) {}
  }
})();