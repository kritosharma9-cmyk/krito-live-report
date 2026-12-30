(function installKritoCatShortfallAndEossSuiteV16186() {
  if (window._kritoV16186CatShortfallEossInstalled) return;
  window._kritoV16186CatShortfallEossInstalled = true;

  // =========================================================================
  // 1. SHARED FORMATTERS & S114-PARITY KEY NORMALIZERS
  // =========================================================================
  function esc186(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normUp186(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
  }

  function stripBrand186(s) {
    return normUp186(s)
      .replace(/[-\u2013\u2014]?\s*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN|US\s*POLO|USPA|GAP|COLOUR\s*PLUS|JACK\s*&?\s*JONES)\s*\)\s*$/g, '')
      .replace(/[-\u2013\u2014]\s*$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function comp186(s) {
    return stripBrand186(s).replace(/[^A-Z0-9]/g, '');
  }

  function normTypeKey186(t) {
    var u = normUp186(t);
    if (u === 'TERTIARY' || u === 'TERTIARY DATA') return 'TERTIARY';
    if (u === 'STOCK' || u === 'STOCK DATA') return 'STOCK';
    if (u === 'SELL IN' || u === 'SELL_IN' || u === 'SELLIN') return 'SELL_IN';
    if (u === 'SELL OUT' || u === 'SELL_OUT' || u === 'SELLOUT') return 'SELL_OUT';
    return u.replace(/\s+/g, '_');
  }

  function getCid186(chart) {
    return (chart && chart.canvas && chart.canvas.id) ? String(chart.canvas.id) : '';
  }

  function isTargetBarChart186(chart) {
    if (!chart || !chart.config) return false;
    var cid = getCid186(chart);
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

  function isValChart186(chart) {
    if (!chart) return true;
    var cid = getCid186(chart);
    if (cid === 'k97ChartQtyBar') return false;
    if (cid === 'k97ChartValBar') return true;
    if (chart._k172IsVal !== undefined) return !!chart._k172IsVal;
    if (chart.config && chart.config._k169IsVal !== undefined) return !!chart.config._k169IsVal;
    var ds0 = chart.data && chart.data.datasets && chart.data.datasets[0];
    var lbl = ds0 ? String(ds0.label || '') : '';
    if (/QTY|PCS/i.test(lbl)) return false;
    return true;
  }

  function fmtCompact186(v, isVal, tight) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (isVal) {
      if (a >= 10000000) return sg + '\u20B9' + (a / 10000000).toFixed(tight ? 1 : 2) + 'Cr';
      if (a >= 100000) return sg + '\u20B9' + (a / 100000).toFixed(a >= 1000000 && tight ? 0 : 1) + 'L';
      if (a >= 1000) return sg + '\u20B9' + (a / 1000).toFixed(a >= 10000 ? 0 : 1) + 'k';
      return sg + '\u20B9' + Math.round(a);
    } else {
      if (a >= 10000000) return sg + (a / 10000000).toFixed(1) + 'Cr';
      if (a >= 100000) return sg + (a / 100000).toFixed(1) + 'L';
      if (a >= 1000) {
        var ks = (a / 1000).toFixed(tight ? 1 : 2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
        return sg + ks + 'k';
      }
      return sg + Math.round(a);
    }
  }

  function fmtSignedDiff186(diff, isVal, tight) {
    var n = Number(diff) || 0;
    if (Math.abs(n) < 0.5) return isVal ? '\u20B90' : '0';
    var base = fmtCompact186(Math.abs(n), isVal, tight);
    return (n > 0 ? '+' : '-') + base;
  }

  function calcGrowthInfo186(cy, ly) {
    cy = Number(cy) || 0; ly = Number(ly) || 0;
    var diff = cy - ly;
    var pct = 0, txt = '0.0%', isNeg = false, isNew = false;
    if (ly > 0) {
      pct = ((cy - ly) / ly) * 100;
      isNeg = cy < ly;
      txt = (pct >= 0 ? '+' : '') + pct.toFixed(1) + '%';
    } else if (ly < 0) {
      pct = ((cy - ly) / Math.abs(ly)) * 100;
      isNeg = cy < ly;
      txt = (pct >= 0 ? '+' : '') + pct.toFixed(1) + '%';
    } else {
      if (cy > 0) { isNew = true; isNeg = false; txt = '\u2605NEW'; }
      else if (cy < 0) { isNeg = true; txt = '-100%'; }
      else { txt = '0.0%'; }
    }
    return { diff: diff, pct: pct, txt: txt, isNeg: isNeg, isNew: isNew };
  }

  function fmtFullVal186(v, isVal) {
    var n = Math.round(Number(v) || 0);
    if (isVal) {
      var sg = n < 0 ? '-' : '';
      return sg + '\u20B9' + Math.abs(n).toLocaleString('en-IN');
    }
    return n.toLocaleString('en-IN');
  }

  // =========================================================================
  // 2. CSS FOR EXTRA CHART ROOM + FULL-WIDTH EOSS vs FRESH SUITE
  // =========================================================================
  function ensureCss186() {
    if (document.getElementById('kritoCatShortfallEossCssV16186')) return;
    var st = document.createElement('style');
    st.id = 'kritoCatShortfallEossCssV16186';
    st.textContent = [
      '#kritoCatSaleModalRootV1697 .k97-chart-wrap{min-height:290px !important;}',
      '#kritoCatSaleModalRootV1697 .k169-canvas-wrap{min-height:312px !important;}',
      '#k185EossSuiteCard{flex:0 0 auto !important;flex-shrink:0 !important;display:block !important;width:100% !important;height:auto !important;min-height:fit-content !important;box-sizing:border-box !important;margin:14px 0 14px 0;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:14px;box-shadow:0 4px 18px rgba(15,23,42,0.06);overflow:visible !important;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;}',
      '#k185EossSuiteCard .k185-head{border-radius:12px 12px 0 0;background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 55%,#312e81 100%);color:#fff;padding:11px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}',
      '#k185EossSuiteCard .k185-title{font-size:14px;font-weight:900;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
      '#k185EossSuiteCard .k185-pill-sub{background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.24);color:#e2e8f0;padding:3px 9px;border-radius:99px;font-size:11px;font-weight:700;}',
      '#k185EossSuiteCard .k185-pill-src{padding:3px 9px;border-radius:99px;font-size:10.5px;font-weight:800;}',
      '#k185EossSuiteCard .k185-pill-src.exact{background:#059669;color:#fff;}',
      '#k185EossSuiteCard .k185-pill-src.est{background:#d97706;color:#fff;}',
      '#k185EossSuiteCard .k185-ctrls{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '#k185EossSuiteCard .k185-btn{border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.12);color:#fff;padding:5px 11px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer;}',
      '#k185EossSuiteCard .k185-btn.on{background:#10b981;border-color:#10b981;color:#fff;}',
      '#k185EossSuiteCard .k185-body{border-radius:0 0 12px 12px;display:block !important;padding:13px 15px 15px 15px;background:#f8fafc;}',
      '#k185EossSuiteCard .k185-note{background:#fffbeb;border:1px solid #fcd34d;color:#92400e;border-radius:9px;padding:7px 11px;font-size:11.5px;font-weight:700;margin-bottom:11px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}',
      '#k185EossSuiteCard .k185-th-grp{display:inline-flex;align-items:center;gap:4px;}',
      '#k185EossSuiteCard .k185-th-btn{border:1px solid #f59e0b;background:#fff;color:#92400e;padding:2px 7px;border-radius:6px;font-size:10.5px;font-weight:800;cursor:pointer;}',
      '#k185EossSuiteCard .k185-th-btn.on{background:#d97706;color:#fff;}',
      '#k185EossSuiteCard .k185-kpis{display:grid;grid-template-columns:repeat(5,minmax(160px,1fr));gap:10px;margin-bottom:13px;}',
      '@media(max-width:1100px){#k185EossSuiteCard .k185-kpis{grid-template-columns:repeat(2,1fr);}}',
      '#k185EossSuiteCard .k185-kpi{background:#fff;border:1px solid #e2e8f0;border-radius:11px;padding:10px 12px;box-shadow:0 1px 4px rgba(15,23,42,0.04);}',
      '#k185EossSuiteCard .k185-kpi-lbl{font-size:10.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.02em;margin-bottom:4px;}',
      '#k185EossSuiteCard .k185-kpi-val{font-size:15.5px;font-weight:900;color:#0f172a;line-height:1.2;}',
      '#k185EossSuiteCard .k185-kpi-sub{font-size:11px;font-weight:700;color:#475569;margin-top:4px;line-height:1.35;}',
      '#k185EossSuiteCard .k185-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px;}',
      '@media(max-width:960px){#k185EossSuiteCard .k185-grid{grid-template-columns:1fr;}}',
      '#k185EossSuiteCard .k185-mini{background:#fff;border:1px solid #e2e8f0;border-radius:11px;padding:11px 12px;display:flex;flex-direction:column;}',
      '#k185EossSuiteCard .k185-mini-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;}',
      '#k185EossSuiteCard .k185-mini-ttl{font-size:12.5px;font-weight:800;color:#0f172a;}',
      '#k185EossSuiteCard .k185-mini-tag{font-size:10.5px;font-weight:700;color:#4338ca;background:#eef2ff;padding:2px 8px;border-radius:99px;}',
      '#k185EossSuiteCard .k185-cv-wrap{position:relative;height:228px;width:100%;}',
      '#k185EossSuiteCard .k185-tbl-wrap{background:#fff;border:1px solid #e2e8f0;border-radius:11px;overflow:auto;max-height:260px;}',
      '#k185EossSuiteCard .k185-tbl{width:100%;border-collapse:collapse;font-size:11.5px;}',
      '#k185EossSuiteCard .k185-tbl th{position:sticky;top:0;background:#1e293b;color:#fff;padding:6px 8px;text-align:right;white-space:nowrap;font-weight:800;}',
      '#k185EossSuiteCard .k185-tbl th:first-child{text-align:left;}',
      '#k185EossSuiteCard .k185-tbl td{padding:5px 8px;border-bottom:1px solid #e2e8f0;text-align:right;white-space:nowrap;font-weight:600;color:#0f172a;}',
      '#k185EossSuiteCard .k185-tbl td:first-child{text-align:left;font-weight:800;}',
      '#k185EossSuiteCard .k185-tbl tr.tot-r td{background:#f1f5f9;font-weight:900;border-bottom:2px solid #94a3b8;}',
      '#k185EossSuiteCard .pos{color:#059669;font-weight:800;}',
      '#k185EossSuiteCard .neg{color:#dc2626;font-weight:800;}',
      '#k185EossSuiteCard .neu{color:#64748b;font-weight:700;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  // =========================================================================
  // 3. PART A: GROWTH % + SHORTFALL/DIFF UNDER EVERY BAR & TOTAL BOX (G1, G2, G5)
  // =========================================================================
  function ensureBottomPadding186(chart) {
    if (!isTargetBarChart186(chart)) return;
    var cOpt = chart.config.options || (chart.config.options = {});
    var rOpt = chart.options || null;
    var hasNeg = !!chart._k182HasNeg;
    var wantPadB = hasNeg ? 50 : 42;
    if (!cOpt.layout) cOpt.layout = { padding: {} };
    if (!cOpt.layout.padding || typeof cOpt.layout.padding !== 'object') cOpt.layout.padding = {};
    cOpt.layout.padding.bottom = Math.max(Number(cOpt.layout.padding.bottom) || 0, wantPadB);
    if (rOpt) {
      if (!rOpt.layout) rOpt.layout = { padding: {} };
      if (!rOpt.layout.padding || typeof rOpt.layout.padding !== 'object') rOpt.layout.padding = {};
      rOpt.layout.padding.bottom = Math.max(Number(rOpt.layout.padding.bottom) || 0, wantPadB);
    }
  }

  function drawPerBarGrowthAndShortfall186(chart) {
    try {
      if (!isTargetBarChart186(chart)) return;
      var dss = chart.data && Array.isArray(chart.data.datasets) ? chart.data.datasets : [];
      var labels = chart.data && Array.isArray(chart.data.labels) ? chart.data.labels : [];
      if (dss.length < 2 || labels.length === 0) return;

      var xScale = chart.scales && chart.scales.x;
      var area = chart.chartArea;
      var ctx = chart.ctx;
      if (!xScale || !area || !ctx) return;

      var isVal = isValChart186(chart);
      var n = labels.length;
      var plotW = Math.max(60, area.right - area.left);
      var slotW = plotW / Math.max(1, n);
      var tight = (slotW < 58 || n > 10);
      var fPx = slotW < 34 ? 7.2 : (slotW < 48 ? 8.0 : (slotW < 64 ? 8.6 : 9.2));

      var yLine1 = Math.round(xScale.bottom + 4);
      var yLine2 = Math.round(xScale.bottom + 4 + fPx + 3.5);
      var maxY = (chart.height || (yLine2 + 12)) - 2;
      if (yLine1 >= maxY) return;

      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(area.left, Math.round(xScale.bottom) + 0.5);
      ctx.lineTo(area.right, Math.round(xScale.bottom) + 0.5);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      var ds0 = dss[0].data || [];
      var ds1 = dss[1].data || [];
      var lastRight1 = -1e9;
      var lastRight2 = -1e9;

      for (var i = 0; i < n; i++) {
        var cy = Number(ds0[i]) || 0;
        var ly = Number(ds1[i]) || 0;
        if (cy === 0 && ly === 0) continue;

        var cx = xScale.getPixelForValue(i);
        if (!isFinite(cx)) continue;

        var g = calcGrowthInfo186(cy, ly);
        var diffTxt = fmtSignedDiff186(g.diff, isVal, tight);
        var col = g.isNew ? '#0284c7' : (g.diff < 0 ? '#dc2626' : (g.diff > 0 ? '#059669' : '#64748b'));

        ctx.font = '800 ' + fPx + 'px Inter, Arial, sans-serif';
        var w1 = ctx.measureText(g.txt).width;
        var w2 = ctx.measureText(diffTxt).width;
        var halfW = Math.max(w1, w2) / 2;
        var drawX = Math.max(area.left + halfW + 1, Math.min(area.right - halfW - 1, Math.round(cx)));

        var canDraw1 = (n <= 14) || ((drawX - w1 / 2) > (lastRight1 + 2));
        var canDraw2 = (n <= 14) || ((drawX - w2 / 2) > (lastRight2 + 2));

        ctx.fillStyle = col;
        if (canDraw1) {
          ctx.fillText(g.txt, drawX, yLine1);
          lastRight1 = drawX + w1 / 2;
        }
        if (canDraw2 && (yLine2 + fPx) <= maxY + 3) {
          ctx.font = '700 ' + Math.max(7.0, fPx - 0.3) + 'px Inter, Arial, sans-serif';
          ctx.fillText(diffTxt, drawX, yLine2);
          lastRight2 = drawX + w2 / 2;
        }
      }
      ctx.restore();
    } catch (e) {}
  }

  function drawTotalBoxShortfall186(chart) {
    try {
      if (!isTargetBarChart186(chart)) return;
      var items = chart && chart._k172TotalItems;
      var hb = chart && chart._k172HitBox;
      if (!Array.isArray(items) || items.length < 2 || !hb) return;

      var ctx = chart.ctx;
      var area = chart.chartArea;
      if (!ctx || !area) return;

      var isVal = isValChart186(chart);
      var cy = Number(items[0].val) || 0;
      var ly = Number(items[1].val) || 0;
      var diff = cy - ly;
      var diffTxt = fmtSignedDiff186(diff, isVal, false);
      var col = diff < 0 ? '#dc2626' : (diff > 0 ? '#15803d' : '#475569');

      var boxBot = Math.round(area.bottom);
      var capX = hb.x + hb.w / 2;
      var capY = Math.min((chart.height || (boxBot + 36)) - 13, boxBot + 11);
      var yDiff = capY + 22;
      var maxY = (chart.height || (yDiff + 10)) - 4;
      if (yDiff > maxY) yDiff = maxY;

      ctx.save();
      ctx.font = '800 9px Inter, Arial, sans-serif';
      var tw = ctx.measureText(diffTxt).width;
      if (tw > hb.w - 4) ctx.font = '800 8px Inter, Arial, sans-serif';
      ctx.fillStyle = col;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(diffTxt, capX, yDiff);
      ctx.restore();
    } catch (e) {}
  }

  function blockGlobalLabelsOnEoss186() {
    if (typeof window.Chart === 'undefined') return;
    try {
      var list = [];
      if (window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.items) {
        var itm = window.Chart.registry.plugins.items;
        Object.keys(itm).forEach(function(k) { if (itm[k]) list.push(itm[k]); });
      }
      if (window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
        var all = window.Chart.plugins.getAll() || [];
        for (var j = 0; j < all.length; j++) if (all[j]) list.push(all[j]);
      }
      for (var i = 0; i < list.length; i++) {
        var p = list[i];
        if (!p || !p.id || p.id === 'k186MiniLbl' || p.id === 'kritoRockSolidChartsV16172') continue;
        if (/label|krito/i.test(String(p.id))) {
          if (typeof p.afterDatasetsDraw === 'function' && !p.afterDatasetsDraw._k186SkipEoss) {
            (function(plg, origFn) {
              var wf = function(ch) {
                if (ch && ch.canvas && /^k185Chart/.test(String(ch.canvas.id || ''))) return;
                return origFn.apply(this, arguments);
              };
              wf._k186SkipEoss = true;
              wf._v16172 = origFn._v16172;
              wf._v16182 = origFn._v16182;
              plg.afterDatasetsDraw = wf;
            })(p, p.afterDatasetsDraw);
          }
          if (typeof p.afterDraw === 'function' && !p.afterDraw._k186SkipEoss) {
            (function(plg, origFn2) {
              var wf2 = function(ch) {
                if (ch && ch.canvas && /^k185Chart/.test(String(ch.canvas.id || ''))) return;
                return origFn2.apply(this, arguments);
              };
              wf2._k186SkipEoss = true;
              plg.afterDraw = wf2;
            })(p, p.afterDraw);
          }
        }
      }
    } catch (e) {}
  }

  function hookChartsPlugin186() {
    if (typeof window.Chart === 'undefined') return false;
    blockGlobalLabelsOnEoss186();
    try {
      var p172 = window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoRockSolidChartsV16172');
      if (!p172) return false;

      if (typeof p172.beforeUpdate === 'function' && !p172.beforeUpdate._v16186) {
        var prevBefore = p172.beforeUpdate;
        var wrappedBefore = function(chart) {
          var r = prevBefore.apply(this, arguments);
          ensureBottomPadding186(chart);
          return r;
        };
        wrappedBefore._v16181 = true;
        wrappedBefore._v16182 = true;
        wrappedBefore._v16186 = true;
        p172.beforeUpdate = wrappedBefore;
      }

      if (typeof p172.afterDraw === 'function' && !p172.afterDraw._v16186) {
        var prevAfter = p172.afterDraw;
        var wrappedAfter = function(chart) {
          var r = prevAfter.apply(this, arguments);
          if (isTargetBarChart186(chart)) {
            drawPerBarGrowthAndShortfall186(chart);
            drawTotalBoxShortfall186(chart);
          }
          return r;
        };
        wrappedAfter._v16182 = true;
        wrappedAfter._v16186 = true;
        p172.afterDraw = wrappedAfter;
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  // =========================================================================
  // 4. PART B: FULL-WIDTH EOSS vs FRESH DEEP ANALYTICS SUITE (BELOW GRAPH 5)
  // =========================================================================
  var EOSS_CHARTS = { c1: null, c2: null, c3: null, c4: null };
  var EOSS_UI_STATE = { isVal: false, discThresh: 15, lastSig: '' };

  var MON_NAMES_186 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var MON_LABEL_186 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function destroyEossCharts186() {
    ['c1', 'c2', 'c3', 'c4'].forEach(function(k) {
      if (EOSS_CHARTS[k]) {
        try { EOSS_CHARTS[k].destroy(); } catch (e) {}
        EOSS_CHARTS[k] = null;
      }
    });
  }

  function shiftMonthKey186(mk, deltaYrs) {
    var m = /^([A-Z]{3})-(\d{4})$/.exec(String(mk || '').trim().toUpperCase());
    if (!m) return '';
    return m[1] + '-' + (Number(m[2]) + deltaYrs);
  }

  function getFyMonths186(fyStr) {
    var m = /^(\d{4})-(\d{2})$/.exec(String(fyStr || '').trim());
    if (!m) return [];
    var y1 = Number(m[1]), y2 = y1 + 1;
    return [
      'APR-' + y1, 'MAY-' + y1, 'JUN-' + y1,
      'JUL-' + y1, 'AUG-' + y1, 'SEP-' + y1,
      'OCT-' + y1, 'NOV-' + y1, 'DEC-' + y1,
      'JAN-' + y2, 'FEB-' + y2, 'MAR-' + y2
    ];
  }

  function getLivePayload186() {
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) return LIVE_PAYLOAD;
    if (window.LIVE_PAYLOAD) return window.LIVE_PAYLOAD;
    return null;
  }

  function getBrandBucket186(ds, dataType, brand) {
    if (!ds) return {};
    var tk = normTypeKey186(dataType);
    var tObj = ds[tk] || ds[dataType] || ds.TERTIARY || {};
    if (tObj[brand]) return tObj[brand];
    var bUp = normUp186(brand);
    var ks = Object.keys(tObj);
    for (var i = 0; i < ks.length; i++) {
      if (normUp186(ks[i]) === bUp) return tObj[ks[i]];
    }
    return {};
  }

  function parseModalContext186(root) {
    var lp = getLivePayload186();
    var ds = (lp && lp.datasets) ? lp.datasets : {};
    var brand = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    var dataType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var isOverall = false;
    var party = '';
    var selUnits = [];
    var selItems = [];
    var tillDate = true;
    var cutDay = 31;
    var activeFy = '2026-27';
    var selMonths = [];

    // 1. Exact Overall context sync (S114 parity)
    if (root.getAttribute('data-k169-overall') === '1' && window._kritoOverallCatCtxV16169 && window._kritoOverallCatCtxV16169.open) {
      var ov = window._kritoOverallCatCtxV16169;
      isOverall = true;
      brand = ov.brand || brand;
      dataType = ov.dataType || dataType;
      selItems = (ov.selectedItems || []).map(normUp186);
      tillDate = !!ov.tillDate;
      if (ov.selectedFys && ov.selectedFys.length) activeFy = ov.selectedFys[0];
      if (ov.selectedMonths && ov.selectedMonths.length) selMonths = ov.selectedMonths.map(normUp186);
    } else {
      var bBtn = root.querySelector('[data-k129-brand].is-brand-on');
      if (bBtn) brand = bBtn.getAttribute('data-k129-brand') || brand;
      var tBtn = root.querySelector('[data-k129-dtype].is-type-on');
      if (tBtn) dataType = tBtn.getAttribute('data-k129-dtype') || dataType;

      var hDiv = root.querySelector('.k129-head-left > div') || root.querySelector('.k129-head-left');
      var rawH = hDiv ? String(hDiv.textContent || '').trim() : '';
      if (/OVERALL|ALL\s*PARTIES/i.test(rawH)) {
        isOverall = true;
      } else {
        var unitHdrMatch = rawH.match(/\uD83C\uDFEA\s*(.+?)\s*\[([^\]]+)\]\s*$/);
        if (unitHdrMatch) {
          selUnits = [normUp186(unitHdrMatch[1])];
          party = stripBrand186(unitHdrMatch[2]);
        } else {
          var pMatch = rawH.match(/\uD83C\uDFE2\s*(.+?)(?:\s*\u00B7\s*\d+\s*Units?)?\s*$/) ||
                       rawH.match(/Category Sale Analytics\s*[\u2014\u2013-]\s*(?:[^\w]*)\s*(.+?)(?:\s*\u00B7\s*\d+\s*Units?)?\s*$/i);
          if (pMatch && pMatch[1]) party = stripBrand186(pMatch[1]);
        }
      }

      root.querySelectorAll('[data-k129-unit-chk]:checked').forEach(function(cb) {
        var v = cb.getAttribute('data-k129-unit-chk');
        if (v && selUnits.indexOf(normUp186(v)) === -1) selUnits.push(normUp186(v));
      });
      root.querySelectorAll('[data-k129-item-chk]:checked').forEach(function(cb) {
        var v = cb.getAttribute('data-k129-item-chk');
        if (v && selItems.indexOf(normUp186(v)) === -1) selItems.push(normUp186(v));
      });
    }

    var tdChk = document.getElementById('k129TillDateChk');
    if (tdChk) tillDate = !!tdChk.checked;
    var cutSources = [];
    if (tdChk && tdChk.parentElement) cutSources.push(tdChk.parentElement.textContent || '');
    var ctrlBar = root.querySelector('.k129-ctrl-bar');
    if (ctrlBar) cutSources.push(ctrlBar.textContent || '');
    var headLeft = root.querySelector('.k129-head-left');
    if (headLeft) cutSources.push(headLeft.textContent || '');
    var cutBlob = cutSources.join(' | ');
    var dm = /Till\s*(?:Date\s*)?\(?\s*(\d{1,2})\s+[A-Za-z]{3}/i.exec(cutBlob) || /(\d{1,2})\s+[A-Za-z]{3}\s+vs\s+LY/i.exec(cutBlob);
    if (dm) cutDay = Math.max(1, Math.min(31, Number(dm[1])));

    var fyBtn = root.querySelector('[data-k129-toggle-menu="FY"]');
    var fm = fyBtn ? String(fyBtn.textContent || '').match(/(\d{4}-\d{2})/) : null;
    if (fm) activeFy = fm[1];

    if (selMonths.length === 0) {
      root.querySelectorAll('[data-k129-mon-chk]:checked').forEach(function(cb) {
        var mv = cb.getAttribute('data-k129-mon-chk');
        if (mv) selMonths.push(normUp186(mv));
      });
    }
    if (selMonths.length === 0) {
      var mBtn = root.querySelector('[data-k129-toggle-menu="MONTH"]');
      var mTxt = mBtn ? String(mBtn.textContent || '') : '';
      if (mTxt.indexOf('All') === -1) {
        var mm = mTxt.match(/\b([A-Z]{3}-\d{4})\b/);
        if (mm && mm[1]) selMonths = [mm[1]];
      }
    }
    var fyMons = getFyMonths186(activeFy);
    if (selMonths.length === 0) {
      var hBtn = root.querySelector('[data-k129-toggle-menu="HALF"]');
      var qBtn = root.querySelector('[data-k129-toggle-menu="QTR"]');
      var hTxt = hBtn ? String(hBtn.textContent || '') : '';
      var qTxt = qBtn ? String(qBtn.textContent || '') : '';
      if (/\bH1\b/i.test(hTxt) && !/\bH2\b/i.test(hTxt)) selMonths = fyMons.slice(0, 6);
      else if (/\bH2\b/i.test(hTxt) && !/\bH1\b/i.test(hTxt)) selMonths = fyMons.slice(6, 12);
      else if (/\bQ1\b/i.test(qTxt)) selMonths = fyMons.slice(0, 3);
      else if (/\bQ2\b/i.test(qTxt)) selMonths = fyMons.slice(3, 6);
      else if (/\bQ3\b/i.test(qTxt)) selMonths = fyMons.slice(6, 9);
      else if (/\bQ4\b/i.test(qTxt)) selMonths = fyMons.slice(9, 12);
      else selMonths = fyMons.slice();
    }

    var bBucket = getBrandBucket186(ds, dataType, brand);
    var availMonths = selMonths.filter(function(mk) { return !!bBucket[mk]; });
    if (availMonths.length === 0 && typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH && bBucket[ACTIVE_MONTH]) {
      availMonths = [ACTIVE_MONTH];
    }

    var g5QtyOn = root.querySelector('#k169FifthGraphCard [data-k169-metric="QTY"].is-metric-on');
    var g5ValOn = root.querySelector('#k169FifthGraphCard [data-k169-metric="VAL"].is-metric-on');
    if (EOSS_UI_STATE._userPickedMetric !== true) {
      if (g5QtyOn) EOSS_UI_STATE.isVal = false;
      else if (g5ValOn) EOSS_UI_STATE.isVal = true;
    }

    var partyComp = comp186(party);
    var unitComps = selUnits.map(comp186).filter(Boolean);

    return {
      brand: brand, dataType: normTypeKey186(dataType),
      party: party, partyComp: partyComp,
      isOverall: isOverall,
      selUnits: selUnits, unitComps: unitComps,
      selItems: selItems,
      tillDate: tillDate, cutDay: cutDay, activeFy: activeFy,
      months: availMonths, bBucket: bBucket
    };
  }

  function unitMatchesCtx186(uFullKey, ctx) {
    if (ctx.isOverall && ctx.unitComps.length === 0) return true;
    var parts = String(uFullKey || '').split('||');
    var pComp = comp186(parts[0] || '');
    var uComp = comp186(parts[1] || parts[0] || '');

    if (ctx.unitComps.length > 0) {
      var uHit = false;
      for (var i = 0; i < ctx.unitComps.length; i++) {
        var uc = ctx.unitComps[i];
        if (uComp === uc || uComp.indexOf(uc) !== -1 || uc.indexOf(uComp) !== -1) { uHit = true; break; }
      }
      if (!uHit) return false;
    }
    if (!ctx.isOverall && ctx.partyComp) {
      if (pComp !== ctx.partyComp && pComp.indexOf(ctx.partyComp) === -1 && ctx.partyComp.indexOf(pComp) === -1) {
        return false;
      }
    }
    return true;
  }

  function dayOrd186(mk, dayNum) {
    var m = /^([A-Z]{3})-(\d{4})$/.exec(String(mk || ''));
    if (!m) return dayNum;
    var mi = MON_NAMES_186.indexOf(m[1]);
    return Number(m[2]) * 10000 + (mi + 1) * 100 + dayNum;
  }

  function dayLbl186(mk, dayNum) {
    var m = /^([A-Z]{3})-(\d{4})$/.exec(String(mk || ''));
    if (!m) return String(dayNum);
    var mi = MON_NAMES_186.indexOf(m[1]);
    var d2 = dayNum < 10 ? ('0' + dayNum) : String(dayNum);
    return d2 + ' ' + (mi >= 0 ? MON_LABEL_186[mi] : m[1]);
  }

  function aggregateEossPeriod186(monthsList, ctx) {
    var res = {
      isExact: false,
      hasAnyData: false,
      eoss: { qty: 0, net: 0, mrp: 0, disc: 0 },
      fresh: { qty: 0, net: 0, mrp: 0, disc: 0 },
      byDay: {},
      byCat: {},
      startOrd: null,
      startLbl: '',
      startMk: '',
      startDn: 0,
      postStart: { qty: 0, net: 0, eossQty: 0, eossNet: 0, freshQty: 0, freshNet: 0 }
    };

    if (!monthsList || monthsList.length === 0) return res;
    var todayRefMon = (monthsList.length === 1) ? monthsList[0] : monthsList[monthsList.length - 1];
    var discMin = EOSS_UI_STATE.discThresh || 15;

    var rawEntries = [];
    for (var mi = 0; mi < monthsList.length; mi++) {
      var mk = monthsList[mi];
      var mData = ctx.bBucket[mk];
      if (!mData) continue;

      var applyCut = (ctx.tillDate && ctx.dataType !== 'STOCK' && mk === todayRefMon);
      var maxDay = applyCut ? ctx.cutDay : 31;

      if (mData.eossDaily && Array.isArray(mData.eossDaily.r) && mData.eossDaily.r.length > 0) {
        res.isExact = true;
        var ed = mData.eossDaily;
        var uArr = ed.u || [], cArr = ed.c || [];
        for (var ri = 0; ri < ed.r.length; ri++) {
          var row = ed.r[ri];
          var dn = Number(row[0]) || 0;
          if (dn < 1 || dn > maxDay) continue;
          var ents = row[1] || [];
          for (var ei = 0; ei < ents.length; ei++) {
            var e = ents[ei];
            var uKey = uArr[e[0]] || '';
            if (!unitMatchesCtx186(uKey, ctx)) continue;
            var cat = String(cArr[e[1]] || 'OTHER').trim() || 'OTHER';
            if (ctx.selItems.length > 0 && ctx.selItems.indexOf(normUp186(cat)) === -1) continue;
            var ef = Number(e[2]) === 1 ? 1 : 0;
            var q = Number(e[3]) || 0, n = Number(e[4]) || 0, m = Number(e[5]) || 0, d = Number(e[6]) || 0;
            rawEntries.push({ mk: mk, dn: dn, cat: cat, ef: ef, q: q, n: n, m: m, d: d });
          }
        }
      } else if (mData.catDaily && Array.isArray(mData.catDaily.r)) {
        var cd = mData.catDaily;
        var cu = cd.u || [], cc = cd.c || [];
        for (var cri = 0; cri < cd.r.length; cri++) {
          var crow = cd.r[cri];
          var cdn = Number(crow[0]) || 0;
          if (cdn < 1 || cdn > maxDay) continue;
          var cents = crow[1] || [];
          for (var cei = 0; cei < cents.length; cei++) {
            var ce = cents[cei];
            var cuKey = cu[ce[0]] || '';
            if (!unitMatchesCtx186(cuKey, ctx)) continue;
            var ccat = String(cc[ce[1]] || 'OTHER').trim() || 'OTHER';
            if (ctx.selItems.length > 0 && ctx.selItems.indexOf(normUp186(ccat)) === -1) continue;
            var cq = Number(ce[2]) || 0, cn = Number(ce[3]) || 0, cm = Number(ce[4]) || 0, cdi = Number(ce[5]) || 0;
            var dp = cm > 0 ? (cdi / cm) * 100 : 0;
            var cef = (dp >= discMin) ? 1 : 0;
            rawEntries.push({ mk: mk, dn: cdn, cat: ccat, ef: cef, q: cq, n: cn, m: cm, d: cdi });
          }
        }
      }
    }

    if (rawEntries.length === 0) return res;
    res.hasAnyData = true;

    for (var i = 0; i < rawEntries.length; i++) {
      var x = rawEntries[i];
      var ord = dayOrd186(x.mk, x.dn);
      var lbl = dayLbl186(x.mk, x.dn);
      var dk = String(ord);
      if (!res.byDay[dk]) {
        res.byDay[dk] = { ord: ord, lbl: lbl, mk: x.mk, dn: x.dn, eossQty: 0, eossNet: 0, freshQty: 0, freshNet: 0 };
      }
      var db = res.byDay[dk];
      if (!res.byCat[x.cat]) {
        res.byCat[x.cat] = { eossQty: 0, eossNet: 0, eossMrp: 0, eossDisc: 0, freshQty: 0, freshNet: 0, freshMrp: 0, freshDisc: 0, postEossQty: 0, postEossNet: 0 };
      }
      var cb = res.byCat[x.cat];

      if (x.ef === 1) {
        res.eoss.qty += x.q; res.eoss.net += x.n; res.eoss.mrp += x.m; res.eoss.disc += x.d;
        db.eossQty += x.q; db.eossNet += x.n;
        cb.eossQty += x.q; cb.eossNet += x.n; cb.eossMrp += x.m; cb.eossDisc += x.d;
      } else {
        res.fresh.qty += x.q; res.fresh.net += x.n; res.fresh.mrp += x.m; res.fresh.disc += x.d;
        db.freshQty += x.q; db.freshNet += x.n;
        cb.freshQty += x.q; cb.freshNet += x.n; cb.freshMrp += x.m; cb.freshDisc += x.d;
      }
    }

    var dayKeys = Object.keys(res.byDay).sort(function(a, b) { return Number(a) - Number(b); });
    for (var di = 0; di < dayKeys.length; di++) {
      var dObj = res.byDay[dayKeys[di]];
      if (dObj.eossQty > 0) {
        res.startOrd = dObj.ord;
        res.startLbl = dObj.lbl + ' ' + (dObj.mk.split('-')[1] || '');
        res.startMk = dObj.mk;
        res.startDn = dObj.dn;
        break;
      }
    }

    if (res.startOrd !== null) {
      for (var j = 0; j < rawEntries.length; j++) {
        var r2 = rawEntries[j];
        if (dayOrd186(r2.mk, r2.dn) >= res.startOrd) {
          res.postStart.qty += r2.q;
          res.postStart.net += r2.n;
          if (r2.ef === 1) {
            res.postStart.eossQty += r2.q;
            res.postStart.eossNet += r2.n;
            res.byCat[r2.cat].postEossQty += r2.q;
            res.byCat[r2.cat].postEossNet += r2.n;
          } else {
            res.postStart.freshQty += r2.q;
            res.postStart.freshNet += r2.n;
          }
        }
      }
    }
    return res;
  }

  function renderEossMiniCharts186(cyA, lyA, isVal) {
    destroyEossCharts186();
    if (typeof window.Chart === 'undefined') return;
    blockGlobalLabelsOnEoss186();

    var cyE = isVal ? cyA.eoss.net : cyA.eoss.qty;
    var lyE = isVal ? lyA.eoss.net : lyA.eoss.qty;
    var cyF = isVal ? cyA.fresh.net : cyA.fresh.qty;
    var lyF = isVal ? lyA.fresh.net : lyA.fresh.qty;
    var cyTot = cyE + cyF;
    var lyTot = lyE + lyF;

    var disableGlobalPlgs = {
      kritoDataLabelsV1652: false,
      kritoRockSolidChartsV16172: false
    };

    var tipFmt = function(c) {
      var lbl = (c.dataset && c.dataset.label) ? c.dataset.label : '';
      var val = Number(c.raw) || 0;
      return lbl + ': ' + fmtFullVal186(val, isVal) + (isVal ? '' : ' Pcs');
    };

    var miniLblPlugin = {
      id: 'k186MiniLbl',
      afterDatasetsDraw: function(ch) {
        var cid = (ch && ch.canvas) ? String(ch.canvas.id || '') : '';
        if (!cid || cid === 'k185ChartDaily') return;
        var c = ch.ctx;
        if (!c || ch.config.type !== 'bar') return;
        var isMix = (cid === 'k185ChartMix');
        var isHoriz = !!(ch.options && ch.options.indexAxis === 'y');
        var isStacked = !!(ch.options && ch.options.scales && ch.options.scales.x && ch.options.scales.x.stacked);
        c.save();
        c.font = '800 10px Inter, Arial, sans-serif';
        c.textAlign = 'center';
        for (var di = 0; di < ch.data.datasets.length; di++) {
          var meta = ch.getDatasetMeta(di);
          if (!meta || meta.hidden) continue;
          var arr = ch.data.datasets[di].data || [];
          for (var i = 0; i < arr.length; i++) {
            var v = Number(arr[i]) || 0;
            if (Math.abs(v) < 0.5) continue;
            var el = meta.data[i];
            if (!el || !isFinite(el.x) || !isFinite(el.y)) continue;
            var txt = isMix ? (v.toFixed(1).replace(/\.0$/, '') + '%') : fmtCompact186(v, isVal, true);
            if (isHoriz && isStacked) {
              var bw = Math.abs(el.x - el.base);
              var tw = c.measureText(txt).width;
              if (bw < tw + 10) continue;
              c.fillStyle = '#ffffff';
              c.textBaseline = 'middle';
              c.fillText(txt, (el.x + el.base) / 2, el.y);
            } else if (!isHoriz) {
              c.fillStyle = di === 0 ? '#0f172a' : '#475569';
              c.textBaseline = 'bottom';
              c.fillText(txt, el.x, Math.max(14, el.y - 4));
            }
          }
        }
        c.restore();
      }
    };

    var cv1 = document.getElementById('k185ChartSplit');
    if (cv1) {
      var cyPostE = isVal ? cyA.postStart.eossNet : cyA.postStart.eossQty;
      var lyPostE = isVal ? lyA.postStart.eossNet : lyA.postStart.eossQty;
      var gE = calcGrowthInfo186(cyE, lyE);
      var gF = calcGrowthInfo186(cyF, lyF);
      var gP = calcGrowthInfo186(cyPostE, lyPostE);
      EOSS_CHARTS.c1 = new window.Chart(cv1.getContext('2d'), {
        type: 'bar',
        plugins: [miniLblPlugin],
        data: {
          labels: [
            ['EOSS', gE.txt + ' (' + fmtSignedDiff186(gE.diff, isVal, true) + ')'],
            ['FRESH', gF.txt + ' (' + fmtSignedDiff186(gF.diff, isVal, true) + ')'],
            ['POST-EOSS START', gP.txt + ' (' + fmtSignedDiff186(gP.diff, isVal, true) + ')']
          ],
          datasets: [
            { label: 'CY', data: [Math.round(cyE), Math.round(cyF), Math.round(cyPostE)], backgroundColor: ['#f43f5e', '#0ea5e9', '#8b5cf6'], borderRadius: 5 },
            { label: 'LY', data: [Math.round(lyE), Math.round(lyF), Math.round(lyPostE)], backgroundColor: ['#fda4af', '#7dd3fc', '#c4b5fd'], borderRadius: 5 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false, animation: false,
          layout: { padding: { top: 20, right: 6, left: 4, bottom: 2 } },
          plugins: Object.assign({}, disableGlobalPlgs, {
            legend: { position: 'top', labels: { boxWidth: 11, font: { size: 10, weight: '700' } } },
            tooltip: { callbacks: { label: tipFmt } }
          }),
          scales: {
            x: { ticks: { font: { size: 9.5, weight: '700' }, color: '#1e293b' }, grid: { display: false } },
            y: { beginAtZero: true, grace: '14%', ticks: { font: { size: 9.5 }, callback: function(v) { return fmtCompact186(v, isVal, true); } } }
          }
        }
      });
    }

    var cv2 = document.getElementById('k185ChartMix');
    if (cv2) {
      var cyEp = cyTot > 0 ? Number(((cyE / cyTot) * 100).toFixed(1)) : 0;
      var cyFp = cyTot > 0 ? Number(((cyF / cyTot) * 100).toFixed(1)) : 0;
      var lyEp = lyTot > 0 ? Number(((lyE / lyTot) * 100).toFixed(1)) : 0;
      var lyFp = lyTot > 0 ? Number(((lyF / lyTot) * 100).toFixed(1)) : 0;
      EOSS_CHARTS.c2 = new window.Chart(cv2.getContext('2d'), {
        type: 'bar',
        plugins: [miniLblPlugin],
        data: {
          labels: ['Current Year (CY)', 'Last Year (LY)'],
          datasets: [
            { label: 'EOSS %', data: [cyEp, lyEp], backgroundColor: '#f43f5e', borderRadius: 5 },
            { label: 'FRESH %', data: [cyFp, lyFp], backgroundColor: '#0ea5e9', borderRadius: 5 }
          ]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false, animation: false,
          layout: { padding: { top: 4, right: 12, left: 4, bottom: 2 } },
          plugins: Object.assign({}, disableGlobalPlgs, {
            legend: { position: 'top', labels: { boxWidth: 11, font: { size: 10, weight: '700' } } },
            tooltip: { callbacks: { label: function(c) { return c.dataset.label + ': ' + c.raw + '%'; } } }
          }),
          scales: {
            x: { stacked: true, max: 100, ticks: { font: { size: 9.5 }, callback: function(v) { return v + '%'; } } },
            y: { stacked: true, ticks: { font: { size: 10.5, weight: '800' }, color: '#0f172a' }, grid: { display: false } }
          }
        }
      });
    }

    var cv3 = document.getElementById('k185ChartDaily');
    if (cv3) {
      var cyDayKeys = Object.keys(cyA.byDay).sort(function(a, b) { return Number(a) - Number(b); });
      var lyByTag = {};
      Object.keys(lyA.byDay).forEach(function(k) { var d = lyA.byDay[k]; lyByTag[d.lbl] = d; });
      var dLabels = [], dCyE = [], dCyF = [], dLyE = [];
      cyDayKeys.forEach(function(k) {
        var d = cyA.byDay[k];
        var isStart = (cyA.startOrd !== null && d.ord === cyA.startOrd);
        dLabels.push(isStart ? ('\uD83D\uDE80 ' + d.lbl) : d.lbl);
        dCyE.push(Math.round(isVal ? d.eossNet : d.eossQty));
        dCyF.push(Math.round(isVal ? d.freshNet : d.freshQty));
        var ld = lyByTag[d.lbl];
        dLyE.push(ld ? Math.round(isVal ? ld.eossNet : ld.eossQty) : 0);
      });
      EOSS_CHARTS.c3 = new window.Chart(cv3.getContext('2d'), {
        type: 'bar',
        data: {
          labels: dLabels,
          datasets: [
            { label: 'CY EOSS', data: dCyE, backgroundColor: '#f43f5e', stack: 'cy', borderRadius: 3 },
            { label: 'CY FRESH', data: dCyF, backgroundColor: '#38bdf8', stack: 'cy', borderRadius: 3 },
            { label: 'LY EOSS', type: 'line', data: dLyE, borderColor: '#f59e0b', backgroundColor: '#f59e0b', borderWidth: 2, pointRadius: 2.5, tension: 0.25, fill: false }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false, animation: false,
          interaction: { mode: 'index', intersect: false },
          plugins: Object.assign({}, disableGlobalPlgs, {
            legend: { position: 'top', labels: { boxWidth: 11, font: { size: 10, weight: '700' } } },
            tooltip: { callbacks: { label: tipFmt } }
          }),
          scales: {
            x: { stacked: true, ticks: { font: { size: 8.5, weight: '700' }, maxRotation: 45, autoSkip: true }, grid: { display: false } },
            y: { stacked: true, beginAtZero: true, ticks: { font: { size: 9.5 }, callback: function(v) { return fmtCompact186(v, isVal, true); } } }
          }
        }
      });
    }

    var cv4 = document.getElementById('k185ChartCat');
    if (cv4) {
      var catNames = Object.keys(cyA.byCat);
      catNames.sort(function(a, b) {
        var sa = isVal ? (cyA.byCat[a].eossNet + cyA.byCat[a].freshNet) : (cyA.byCat[a].eossQty + cyA.byCat[a].freshQty);
        var sb = isVal ? (cyA.byCat[b].eossNet + cyA.byCat[b].freshNet) : (cyA.byCat[b].eossQty + cyA.byCat[b].freshQty);
        return sb - sa;
      });
      var topCats = catNames.slice(0, 8);
      var cLabels = topCats.map(function(cn) { return cn.length > 16 ? (cn.slice(0, 15) + '\u2026') : cn; });
      var cEoss = topCats.map(function(cn) { return Math.round(isVal ? cyA.byCat[cn].eossNet : cyA.byCat[cn].eossQty); });
      var cFresh = topCats.map(function(cn) { return Math.round(isVal ? cyA.byCat[cn].freshNet : cyA.byCat[cn].freshQty); });
      EOSS_CHARTS.c4 = new window.Chart(cv4.getContext('2d'), {
        type: 'bar',
        plugins: [miniLblPlugin],
        data: {
          labels: cLabels,
          datasets: [
            { label: 'EOSS', data: cEoss, backgroundColor: '#f43f5e', borderRadius: 4 },
            { label: 'FRESH', data: cFresh, backgroundColor: '#0ea5e9', borderRadius: 4 }
          ]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false, animation: false,
          layout: { padding: { top: 4, right: 12, left: 4, bottom: 2 } },
          plugins: Object.assign({}, disableGlobalPlgs, {
            legend: { position: 'top', labels: { boxWidth: 11, font: { size: 10, weight: '700' } } },
            tooltip: { callbacks: { label: tipFmt } }
          }),
          scales: {
            x: { stacked: true, beginAtZero: true, ticks: { font: { size: 9 }, callback: function(v) { return fmtCompact186(v, isVal, true); } } },
            y: { stacked: true, ticks: { font: { size: 9.5, weight: '700' }, color: '#0f172a' }, grid: { display: false } }
          }
        }
      });
    }
  }

  function buildCtxSig186(ctx) {
    return [
      ctx.brand, ctx.dataType, ctx.isOverall ? 'OV' : ctx.partyComp,
      ctx.unitComps.join(','), ctx.selItems.join(','),
      ctx.tillDate ? ('T' + ctx.cutDay) : 'FULL',
      ctx.months.join(','),
      EOSS_UI_STATE.isVal ? 'V' : 'Q',
      EOSS_UI_STATE.discThresh
    ].join('|');
  }

  function mountOrUpdateEossSuite186(force) {
    ensureCss186();
    hookChartsPlugin186();
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.innerHTML) {
      EOSS_UI_STATE.lastSig = '';
      destroyEossCharts186();
      return;
    }
    var fifth = document.getElementById('k169FifthGraphCard');
    var anchor = fifth || root.querySelector('.k97-charts-grid');
    if (!anchor || !anchor.parentElement) return;

    var ctx = parseModalContext186(root);
    var sig = buildCtxSig186(ctx);
    var existing = document.getElementById('k185EossSuiteCard');
    if (!force && existing && root.contains(existing) && EOSS_UI_STATE.lastSig === sig) {
      return;
    }
    EOSS_UI_STATE.lastSig = sig;

    var card = existing;
    if (!card || !root.contains(card)) {
      if (card) card.remove();
      card = document.createElement('div');
      card.id = 'k185EossSuiteCard';
      anchor.insertAdjacentElement('afterend', card);
    } else if (fifth && fifth.nextElementSibling !== card) {
      fifth.insertAdjacentElement('afterend', card);
    }

    var lyMonths = ctx.months.map(function(m) { return shiftMonthKey186(m, -1); }).filter(Boolean);
    var cyA = aggregateEossPeriod186(ctx.months, ctx);
    var lyA = aggregateEossPeriod186(lyMonths, ctx);

    var isVal = !!EOSS_UI_STATE.isVal;
    var isExact = cyA.isExact || lyA.isExact;
    var metricUnit = isVal ? 'Value (\u20B9)' : 'Qty (Pcs)';
    var scopeLbl = ctx.brand + ' \u00B7 ' + ctx.dataType + ' \u00B7 ' + (ctx.isOverall ? 'Overall' : (ctx.party || 'Store')) +
      ' \u00B7 ' + (ctx.months.length === 1 ? ctx.months[0] : (ctx.months.length + ' Months')) +
      (ctx.tillDate ? (' \u00B7 Till ' + ctx.cutDay) : '');

    if (!cyA.hasAnyData && !lyA.hasAnyData) {
      destroyEossCharts186();
      card.innerHTML =
        '<div class="k185-head"><div class="k185-title">\uD83C\uDFF7\uFE0F 6. EOSS vs FRESH Deep Analytics Suite <span class="k185-pill-sub">' + esc186(scopeLbl) + '</span></div></div>' +
        '<div class="k185-body"><div style="padding:18px;text-align:center;color:#64748b;font-size:12.5px;font-weight:700;">Is filter selection ke liye daily EOSS / FRESH data available nahi hai.</div></div>';
      return;
    }

    var cyE = isVal ? cyA.eoss.net : cyA.eoss.qty;
    var lyE = isVal ? lyA.eoss.net : lyA.eoss.qty;
    var cyF = isVal ? cyA.fresh.net : cyA.fresh.qty;
    var lyF = isVal ? lyA.fresh.net : lyA.fresh.qty;
    var cyTot = cyE + cyF, lyTot = lyE + lyF;
    var cyEp = cyTot > 0 ? ((cyE / cyTot) * 100).toFixed(1) : '0.0';
    var cyFp = cyTot > 0 ? ((cyF / cyTot) * 100).toFixed(1) : '0.0';
    var lyEp = lyTot > 0 ? ((lyE / lyTot) * 100).toFixed(1) : '0.0';
    var gE = calcGrowthInfo186(cyE, lyE);
    var gF = calcGrowthInfo186(cyF, lyF);

    var cyPostAll = isVal ? cyA.postStart.net : cyA.postStart.qty;
    var lyPostAll = isVal ? lyA.postStart.net : lyA.postStart.qty;
    var cyPostE = isVal ? cyA.postStart.eossNet : cyA.postStart.eossQty;
    var lyPostE = isVal ? lyA.postStart.eossNet : lyA.postStart.eossQty;
    var gPostE = calcGrowthInfo186(cyPostE, lyPostE);

    var startDiffTxt = '';
    if (cyA.startDn && lyA.startDn && cyA.startMk.slice(0, 3) === lyA.startMk.slice(0, 3)) {
      var dd = cyA.startDn - lyA.startDn;
      startDiffTxt = dd === 0 ? 'Same Day as LY' : (dd < 0 ? (Math.abs(dd) + 'd Earlier than LY') : (dd + 'd Later than LY'));
    } else if (cyA.startLbl && !lyA.startLbl) {
      startDiffTxt = 'LY EOSS date not found';
    } else if (!cyA.startLbl) {
      startDiffTxt = 'EOSS not started in selection';
    }

    var eossDiscCy = cyA.eoss.mrp > 0 ? ((cyA.eoss.disc / cyA.eoss.mrp) * 100).toFixed(1) : '0.0';
    var freshDiscCy = cyA.fresh.mrp > 0 ? ((cyA.fresh.disc / cyA.fresh.mrp) * 100).toFixed(1) : '0.0';
    var eossDiscLy = lyA.eoss.mrp > 0 ? ((lyA.eoss.disc / lyA.eoss.mrp) * 100).toFixed(1) : '0.0';

    var catSet = {};
    Object.keys(cyA.byCat).forEach(function(k) { catSet[k] = 1; });
    Object.keys(lyA.byCat).forEach(function(k) { catSet[k] = 1; });
    var allCats = Object.keys(catSet).sort(function(a, b) {
      var ca = cyA.byCat[a], cb = cyA.byCat[b];
      var va = ca ? (isVal ? (ca.eossNet + ca.freshNet) : (ca.eossQty + ca.freshQty)) : 0;
      var vb = cb ? (isVal ? (cb.eossNet + cb.freshNet) : (cb.eossQty + cb.freshQty)) : 0;
      return vb - va;
    });

    var tblRows = allCats.map(function(cn) {
      var c = cyA.byCat[cn] || { eossQty: 0, eossNet: 0, freshQty: 0, freshNet: 0 };
      var l = lyA.byCat[cn] || { eossQty: 0, eossNet: 0, freshQty: 0, freshNet: 0 };
      var ce = isVal ? c.eossNet : c.eossQty, le = isVal ? l.eossNet : l.eossQty;
      var cf = isVal ? c.freshNet : c.freshQty, lf = isVal ? l.freshNet : l.freshQty;
      var ge = calcGrowthInfo186(ce, le), gf = calcGrowthInfo186(cf, lf);
      var ct = ce + cf;
      var eSh = ct > 0 ? ((ce / ct) * 100).toFixed(1) + '%' : '0.0%';
      var eCon = cyE > 0 ? ((ce / cyE) * 100).toFixed(1) + '%' : '0.0%';
      return '<tr>' +
        '<td>' + esc186(cn) + '</td>' +
        '<td>' + esc186(fmtFullVal186(ce, isVal)) + '</td>' +
        '<td>' + esc186(fmtFullVal186(le, isVal)) + '</td>' +
        '<td class="' + (ge.diff < 0 ? 'neg' : (ge.diff > 0 ? 'pos' : 'neu')) + '">' + esc186(ge.txt + ' (' + fmtSignedDiff186(ge.diff, isVal, true) + ')') + '</td>' +
        '<td>' + esc186(eCon) + '</td>' +
        '<td>' + esc186(fmtFullVal186(cf, isVal)) + '</td>' +
        '<td>' + esc186(fmtFullVal186(lf, isVal)) + '</td>' +
        '<td class="' + (gf.diff < 0 ? 'neg' : (gf.diff > 0 ? 'pos' : 'neu')) + '">' + esc186(gf.txt + ' (' + fmtSignedDiff186(gf.diff, isVal, true) + ')') + '</td>' +
        '<td>' + esc186(eSh) + '</td>' +
      '</tr>';
    }).join('');

    var thBtns = [10, 15, 20, 25].map(function(th) {
      return '<button type="button" class="k185-th-btn' + (EOSS_UI_STATE.discThresh === th ? ' on' : '') + '" data-k185-thresh="' + th + '">\u2265' + th + '%</button>';
    }).join('');

    var estNoteHtml = isExact ? '' :
      '<div class="k185-note">' +
        '<span>\u26A0\uFE0F Preview Mode (Disc % \u2265 ' + EOSS_UI_STATE.discThresh + '%) \u2014 Office PC par <b>v2.5.27</b> se 1 baar Push Live Data hote hi exact <b>EOSS/FRESH</b> column dates auto-activate ho jayengi.</span>' +
        '<span class="k185-th-grp">Disc Cutoff: ' + thBtns + '</span>' +
      '</div>';

    card.innerHTML =
      '<div class="k185-head">' +
        '<div class="k185-title">' +
          '\uD83C\uDFF7\uFE0F 6. EOSS vs FRESH Deep Analytics Suite' +
          '<span class="k185-pill-sub">' + esc186(scopeLbl) + '</span>' +
          '<span class="k185-pill-src ' + (isExact ? 'exact' : 'est') + '">' + (isExact ? '\u2705 Exact EOSS/FRESH Column' : '\u26A1 Disc % Preview') + '</span>' +
        '</div>' +
        '<div class="k185-ctrls">' +
          '<button type="button" class="k185-btn' + (isVal ? ' on' : '') + '" data-k185-metric="VAL">\uD83D\uDCB0 Value (\u20B9)</button>' +
          '<button type="button" class="k185-btn' + (!isVal ? ' on' : '') + '" data-k185-metric="QTY">\uD83D\uDCE6 Qty (Pcs)</button>' +
        '</div>' +
      '</div>' +
      '<div class="k185-body">' +
        estNoteHtml +
        '<div class="k185-kpis">' +
          '<div class="k185-kpi">' +
            '<div class="k185-kpi-lbl">\uD83D\uDCC5 EOSS Start Date (1st Sale)</div>' +
            '<div class="k185-kpi-val" style="color:#e11d48;">' + esc186(cyA.startLbl || 'Not Started') + '</div>' +
            '<div class="k185-kpi-sub">LY Start: <b>' + esc186(lyA.startLbl || 'N/A') + '</b><br><span style="color:#4338ca;">' + esc186(startDiffTxt) + '</span></div>' +
          '</div>' +
          '<div class="k185-kpi">' +
            '<div class="k185-kpi-lbl">\uD83D\uDE80 Post-EOSS Start (' + esc186(metricUnit) + ')</div>' +
            '<div class="k185-kpi-val">' + esc186(fmtCompact186(cyPostE, isVal, false)) + ' <span style="font-size:11px;color:#64748b;">EOSS</span></div>' +
            '<div class="k185-kpi-sub">LY Post-Start: <b>' + esc186(fmtCompact186(lyPostE, isVal, false)) + '</b> \u00B7 <span class="' + (gPostE.diff < 0 ? 'neg' : 'pos') + '">' + esc186(gPostE.txt + ' (' + fmtSignedDiff186(gPostE.diff, isVal, true) + ')') + '</span><br>All Sale Post-Start: ' + esc186(fmtCompact186(cyPostAll, isVal, false)) + ' vs ' + esc186(fmtCompact186(lyPostAll, isVal, false)) + '</div>' +
          '</div>' +
          '<div class="k185-kpi">' +
            '<div class="k185-kpi-lbl">\uD83C\uDFF7\uFE0F EOSS Total (CY vs LY)</div>' +
            '<div class="k185-kpi-val" style="color:#e11d48;">' + esc186(fmtCompact186(cyE, isVal, false)) + ' <span style="font-size:11px;color:#475569;">(' + cyEp + '% Mix)</span></div>' +
            '<div class="k185-kpi-sub">LY: <b>' + esc186(fmtCompact186(lyE, isVal, false)) + '</b> (' + lyEp + '%)<br><span class="' + (gE.diff < 0 ? 'neg' : 'pos') + '">' + esc186(gE.txt + ' \u00B7 Diff: ' + fmtSignedDiff186(gE.diff, isVal, false)) + '</span></div>' +
          '</div>' +
          '<div class="k185-kpi">' +
            '<div class="k185-kpi-lbl">\u2728 FRESH Total (CY vs LY)</div>' +
            '<div class="k185-kpi-val" style="color:#0284c7;">' + esc186(fmtCompact186(cyF, isVal, false)) + ' <span style="font-size:11px;color:#475569;">(' + cyFp + '% Mix)</span></div>' +
            '<div class="k185-kpi-sub">LY: <b>' + esc186(fmtCompact186(lyF, isVal, false)) + '</b><br><span class="' + (gF.diff < 0 ? 'neg' : 'pos') + '">' + esc186(gF.txt + ' \u00B7 Diff: ' + fmtSignedDiff186(gF.diff, isVal, false)) + '</span></div>' +
          '</div>' +
          '<div class="k185-kpi">' +
            '<div class="k185-kpi-lbl">\uD83D\uDCB8 Avg Discount %</div>' +
            '<div class="k185-kpi-val">' + eossDiscCy + '% <span style="font-size:11px;color:#e11d48;">EOSS</span></div>' +
            '<div class="k185-kpi-sub">CY FRESH Disc: <b>' + freshDiscCy + '%</b><br>LY EOSS Disc: <b>' + eossDiscLy + '%</b></div>' +
          '</div>' +
        '</div>' +
        '<div class="k185-grid">' +
          '<div class="k185-mini">' +
            '<div class="k185-mini-hd"><span class="k185-mini-ttl">\uD83D\uDCCA 6A. EOSS vs FRESH &amp; Post-Start (CY vs LY)</span><span class="k185-mini-tag">' + esc186(metricUnit) + '</span></div>' +
            '<div class="k185-cv-wrap"><canvas id="k185ChartSplit"></canvas></div>' +
          '</div>' +
          '<div class="k185-mini">' +
            '<div class="k185-mini-hd"><span class="k185-mini-ttl">\uD83C\uDFAF 6B. EOSS vs FRESH Mix Share % (CY vs LY)</span><span class="k185-mini-tag">100% Mix</span></div>' +
            '<div class="k185-cv-wrap"><canvas id="k185ChartMix"></canvas></div>' +
          '</div>' +
          '<div class="k185-mini">' +
            '<div class="k185-mini-hd"><span class="k185-mini-ttl">\uD83D\uDCC8 6C. Date-Wise EOSS vs FRESH Trend &amp; Start Marker</span><span class="k185-mini-tag">' + esc186(cyA.startLbl ? ('\uD83D\uDE80 Start: ' + cyA.startLbl) : 'Daily Split') + '</span></div>' +
            '<div class="k185-cv-wrap"><canvas id="k185ChartDaily"></canvas></div>' +
          '</div>' +
          '<div class="k185-mini">' +
            '<div class="k185-mini-hd"><span class="k185-mini-ttl">\uD83E\uDDE9 6D. Category Contribution (EOSS vs FRESH)</span><span class="k185-mini-tag">Top Categories</span></div>' +
            '<div class="k185-cv-wrap"><canvas id="k185ChartCat"></canvas></div>' +
          '</div>' +
        '</div>' +
        '<div class="k185-tbl-wrap">' +
          '<table class="k185-tbl">' +
            '<thead><tr>' +
              '<th>Category</th><th>CY EOSS</th><th>LY EOSS</th><th>EOSS Gr% (Diff)</th><th>EOSS Contrib %</th>' +
              '<th>CY FRESH</th><th>LY FRESH</th><th>FRESH Gr% (Diff)</th><th>Cat EOSS %</th>' +
            '</tr></thead>' +
            '<tbody>' +
              '<tr class="tot-r">' +
                '<td>\u03A3 TOTAL (' + allCats.length + ')</td>' +
                '<td>' + esc186(fmtFullVal186(cyE, isVal)) + '</td>' +
                '<td>' + esc186(fmtFullVal186(lyE, isVal)) + '</td>' +
                '<td class="' + (gE.diff < 0 ? 'neg' : 'pos') + '">' + esc186(gE.txt + ' (' + fmtSignedDiff186(gE.diff, isVal, true) + ')') + '</td>' +
                '<td>100.0%</td>' +
                '<td>' + esc186(fmtFullVal186(cyF, isVal)) + '</td>' +
                '<td>' + esc186(fmtFullVal186(lyF, isVal)) + '</td>' +
                '<td class="' + (gF.diff < 0 ? 'neg' : 'pos') + '">' + esc186(gF.txt + ' (' + fmtSignedDiff186(gF.diff, isVal, true) + ')') + '</td>' +
                '<td>' + cyEp + '%</td>' +
              '</tr>' +
              tblRows +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    renderEossMiniCharts186(cyA, lyA, isVal);
  }

  // Click handlers for Panel 6 controls + modal filter changes
  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var mBtn = t.closest('[data-k185-metric]');
    if (mBtn) {
      EOSS_UI_STATE.isVal = (mBtn.getAttribute('data-k185-metric') === 'VAL');
      EOSS_UI_STATE._userPickedMetric = true;
      mountOrUpdateEossSuite186(true);
      return;
    }
    var thBtn = t.closest('[data-k185-thresh]');
    if (thBtn) {
      EOSS_UI_STATE.discThresh = Number(thBtn.getAttribute('data-k185-thresh')) || 15;
      mountOrUpdateEossSuite186(true);
      return;
    }
    if (t.closest('#kritoCatSaleModalRootV1697') && !t.closest('#k185EossSuiteCard')) {
      scheduleEossMount186(140);
    }
    if (t.closest('[data-k97-open-cat="1"]')) {
      EOSS_UI_STATE._userPickedMetric = false;
      scheduleEossMount186(220);
    }
  }, true);

  document.addEventListener('change', function(ev) {
    var t = ev.target;
    if (t && t.closest && t.closest('#kritoCatSaleModalRootV1697') && !t.closest('#k185EossSuiteCard')) {
      scheduleEossMount186(140);
    }
  }, true);

  // =========================================================================
  // 5. BULLETPROOF AUTO-MOUNT & FILTER SYNC (0% CPU WHEN MODAL CLOSED)
  // =========================================================================
  var eossTimer = null;
  function scheduleEossMount186(ms) {
    if (eossTimer) clearTimeout(eossTimer);
    eossTimer = setTimeout(function() { mountOrUpdateEossSuite186(false); }, ms || 90);
  }

  function boot186() {
    ensureCss186();
    hookChartsPlugin186();
    if (typeof window.Chart !== 'undefined' && typeof window.Chart.register === 'function' && !window.Chart.register._v16186) {
      var origReg = window.Chart.register;
      window.Chart.register = function() {
        var res = origReg.apply(this, arguments);
        hookChartsPlugin186();
        return res;
      };
      window.Chart.register._v16186 = true;
    }
    mountOrUpdateEossSuite186(false);
  }

  // Lightweight 450ms guard: zero DOM work when modal is closed, instant mount & re-sync when modal is open!
  setInterval(function() {
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.innerHTML) {
      if (EOSS_UI_STATE.lastSig) {
        EOSS_UI_STATE.lastSig = '';
        destroyEossCharts186();
      }
      return;
    }
    hookChartsPlugin186();
    mountOrUpdateEossSuite186(false);
  }, 450);

  boot186();
  document.addEventListener('DOMContentLoaded', boot186);
  window.addEventListener('load', boot186);
})();
