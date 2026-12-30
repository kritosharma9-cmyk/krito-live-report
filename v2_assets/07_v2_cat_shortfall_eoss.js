(function installKritoCatShortfallAndEossSuiteV16185() {
  if (window._kritoV16185CatShortfallEossInstalled) return;
  window._kritoV16185CatShortfallEossInstalled = true;

  // =========================================================================
  // 1. SHARED FORMATTERS & HELPERS
  // =========================================================================
  function esc185(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getCid185(chart) {
    return (chart && chart.canvas && chart.canvas.id) ? String(chart.canvas.id) : '';
  }

  function isTargetBarChart185(chart) {
    if (!chart || !chart.config) return false;
    var cid = getCid185(chart);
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

  function isValChart185(chart) {
    if (!chart) return true;
    var cid = getCid185(chart);
    if (cid === 'k97ChartQtyBar') return false;
    if (cid === 'k97ChartValBar') return true;
    if (chart._k172IsVal !== undefined) return !!chart._k172IsVal;
    if (chart.config && chart.config._k169IsVal !== undefined) return !!chart.config._k169IsVal;
    var ds0 = chart.data && chart.data.datasets && chart.data.datasets[0];
    var lbl = ds0 ? String(ds0.label || '') : '';
    if (/QTY|PCS/i.test(lbl)) return false;
    return true;
  }

  function fmtCompact185(v, isVal, tight) {
    var n = Number(v) || 0, a = Math.abs(n), sg = n < 0 ? '-' : '';
    if (isVal) {
      if (a >= 10000000) return sg + '₹' + (a / 10000000).toFixed(tight ? 1 : 2) + 'Cr';
      if (a >= 100000) return sg + '₹' + (a / 100000).toFixed(a >= 1000000 && tight ? 0 : 1) + 'L';
      if (a >= 1000) return sg + '₹' + (a / 1000).toFixed(a >= 10000 ? 0 : 1) + 'k';
      return sg + '₹' + Math.round(a);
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

  function fmtSignedDiff185(diff, isVal, tight) {
    var n = Number(diff) || 0;
    if (Math.abs(n) < 0.5) return isVal ? '₹0' : '0';
    var base = fmtCompact185(Math.abs(n), isVal, tight);
    return (n > 0 ? '+' : '-') + base;
  }

  function calcGrowthInfo185(cy, ly) {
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
      if (cy > 0) { isNew = true; isNeg = false; txt = '★NEW'; }
      else if (cy < 0) { isNeg = true; txt = '-100%'; }
      else { txt = '0.0%'; }
    }
    return { diff: diff, pct: pct, txt: txt, isNeg: isNeg, isNew: isNew };
  }

  function fmtFullVal185(v, isVal) {
    var n = Math.round(Number(v) || 0);
    if (isVal) {
      var sg = n < 0 ? '-' : '';
      return sg + '₹' + Math.abs(n).toLocaleString('en-IN');
    }
    return n.toLocaleString('en-IN');
  }

  // =========================================================================
  // 2. CSS FOR EXTRA BOTTOM BREATHING ROOM + EOSS/FRESH ANALYTICS PANEL
  // =========================================================================
  function ensureCss185() {
    if (document.getElementById('kritoCatShortfallEossCssV16185')) return;
    var st = document.createElement('style');
    st.id = 'kritoCatShortfallEossCssV16185';
    st.textContent = [
      '#kritoCatSaleModalRootV1697 .k97-chart-wrap{min-height:282px !important;}',
      '#kritoCatSaleModalRootV1697 .k169-canvas-wrap{min-height:305px !important;}',
      '#k185EossSuiteCard{margin:14px 0 14px 0;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:14px;box-shadow:0 4px 18px rgba(15,23,42,0.06);overflow:hidden;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;}',
      '#k185EossSuiteCard .k185-head{background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 55%,#312e81 100%);color:#fff;padding:11px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}',
      '#k185EossSuiteCard .k185-title{font-size:14.5px;font-weight:900;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
      '#k185EossSuiteCard .k185-pill-sub{background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.24);color:#e2e8f0;padding:3px 9px;border-radius:99px;font-size:11px;font-weight:700;}',
      '#k185EossSuiteCard .k185-pill-src{padding:3px 9px;border-radius:99px;font-size:10.5px;font-weight:800;}',
      '#k185EossSuiteCard .k185-pill-src.exact{background:#059669;color:#fff;}',
      '#k185EossSuiteCard .k185-pill-src.est{background:#d97706;color:#fff;}',
      '#k185EossSuiteCard .k185-ctrls{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '#k185EossSuiteCard .k185-btn{border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.12);color:#fff;padding:5px 11px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer;}',
      '#k185EossSuiteCard .k185-btn.on{background:#10b981;border-color:#10b981;color:#fff;}',
      '#k185EossSuiteCard .k185-body{padding:13px 15px 15px 15px;background:#f8fafc;}',
      '#k185EossSuiteCard .k185-note{background:#fffbeb;border:1px solid #fcd34d;color:#92400e;border-radius:9px;padding:7px 11px;font-size:11.5px;font-weight:700;margin-bottom:11px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}',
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
  function ensureBottomPadding185(chart) {
    if (!isTargetBarChart185(chart)) return;
    var cOpt = chart.config.options || (chart.config.options = {});
    var rOpt = chart.options || null;
    var hasNeg = !!chart._k182HasNeg;
    var wantPadB = hasNeg ? 48 : 38;
    if (!cOpt.layout) cOpt.layout = { padding: {} };
    if (!cOpt.layout.padding || typeof cOpt.layout.padding !== 'object') cOpt.layout.padding = {};
    cOpt.layout.padding.bottom = Math.max(Number(cOpt.layout.padding.bottom) || 0, wantPadB);
    if (rOpt) {
      if (!rOpt.layout) rOpt.layout = { padding: {} };
      if (!rOpt.layout.padding || typeof rOpt.layout.padding !== 'object') rOpt.layout.padding = {};
      rOpt.layout.padding.bottom = Math.max(Number(rOpt.layout.padding.bottom) || 0, wantPadB);
    }
  }

  function drawPerBarGrowthAndShortfall185(chart) {
    try {
      if (!isTargetBarChart185(chart)) return;
      var dss = chart.data && Array.isArray(chart.data.datasets) ? chart.data.datasets : [];
      var labels = chart.data && Array.isArray(chart.data.labels) ? chart.data.labels : [];
      if (dss.length < 2 || labels.length === 0) return;

      var xScale = chart.scales && chart.scales.x;
      var area = chart.chartArea;
      var ctx = chart.ctx;
      if (!xScale || !area || !ctx) return;

      var isVal = isValChart185(chart);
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

        var g = calcGrowthInfo185(cy, ly);
        var diffTxt = fmtSignedDiff185(g.diff, isVal, tight);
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

  function drawTotalBoxShortfall185(chart) {
    try {
      if (!isTargetBarChart185(chart)) return;
      var items = chart && chart._k172TotalItems;
      var hb = chart && chart._k172HitBox;
      if (!Array.isArray(items) || items.length < 2 || !hb) return;

      var ctx = chart.ctx;
      var area = chart.chartArea;
      if (!ctx || !area) return;

      var isVal = isValChart185(chart);
      var cy = Number(items[0].val) || 0;
      var ly = Number(items[1].val) || 0;
      var diff = cy - ly;
      var diffTxt = fmtSignedDiff185(diff, isVal, false);
      var col = diff < 0 ? '#dc2626' : (diff > 0 ? '#15803d' : '#475569');

      var boxBot = Math.round(area.bottom);
      var capX = hb.x + hb.w / 2;
      var capY = Math.min((chart.height || (boxBot + 36)) - 13, boxBot + 11);
      var yDiff = capY + 22;
      var maxY = (chart.height || (yDiff + 10)) - 3;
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

  function hookChartsPlugin185() {
    if (typeof window.Chart === 'undefined') return false;
    try {
      var p172 = window.Chart.registry && window.Chart.registry.plugins && window.Chart.registry.plugins.get('kritoRockSolidChartsV16172');
      if (!p172) return false;

      if (typeof p172.beforeUpdate === 'function' && !p172.beforeUpdate._v16185) {
        var prevBefore = p172.beforeUpdate;
        var wrappedBefore = function(chart) {
          var r = prevBefore.apply(this, arguments);
          ensureBottomPadding185(chart);
          return r;
        };
        wrappedBefore._v16181 = true;
        wrappedBefore._v16182 = true;
        wrappedBefore._v16185 = true;
        p172.beforeUpdate = wrappedBefore;
      }

      if (typeof p172.afterDraw === 'function' && !p172.afterDraw._v16185) {
        var prevAfter = p172.afterDraw;
        var wrappedAfter = function(chart) {
          var r = prevAfter.apply(this, arguments);
          if (isTargetBarChart185(chart)) {
            drawPerBarGrowthAndShortfall185(chart);
            drawTotalBoxShortfall185(chart);
          }
          return r;
        };
        wrappedAfter._v16182 = true;
        wrappedAfter._v16185 = true;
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
  var EOSS_UI_STATE = { isVal: false, discThresh: 15 };

  var MON_NAMES_185 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var MON_LABEL_185 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function destroyEossCharts185() {
    ['c1', 'c2', 'c3', 'c4'].forEach(function(k) {
      if (EOSS_CHARTS[k]) {
        try { EOSS_CHARTS[k].destroy(); } catch (e) {}
        EOSS_CHARTS[k] = null;
      }
    });
  }

  function shiftMonthKey185(mk, deltaYrs) {
    var m = /^([A-Z]{3})-(\d{4})$/.exec(String(mk || '').trim().toUpperCase());
    if (!m) return '';
    return m[1] + '-' + (Number(m[2]) + deltaYrs);
  }

  function getFyMonths185(fyStr) {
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

  function parseModalContext185(root) {
    var ds = (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets) ? LIVE_PAYLOAD.datasets : {};
    var brand = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
    var dataType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';

    var bBtn = root.querySelector('[data-k129-brand].is-brand-on');
    if (bBtn) brand = bBtn.getAttribute('data-k129-brand') || brand;
    var tBtn = root.querySelector('[data-k129-dtype].is-type-on');
    if (tBtn) dataType = tBtn.getAttribute('data-k129-dtype') || dataType;

    var headEl = root.querySelector('.k129-head-left');
    var headTxt = (headEl ? headEl.textContent : '').trim();
    var isOverall = /OVERALL|ALL\s*PARTIES/i.test(headTxt);
    var party = '';
    var pm = /Category Sale Analytics\s*[—–-]\s*(?:🏢|🌐)?\s*([^\n]+)/i.exec(headTxt);
    if (pm) {
      party = pm[1].replace(/Brand:.*$/i, '').trim();
      if (/OVERALL|ALL\s*PARTIES/i.test(party)) { isOverall = true; party = ''; }
    }

    var selUnits = [];
    root.querySelectorAll('[data-k129-unit-chk]:checked').forEach(function(cb) {
      var v = cb.getAttribute('data-k129-unit-chk');
      if (v) selUnits.push(v.toUpperCase());
    });
    var selItems = [];
    root.querySelectorAll('[data-k129-item-chk]:checked').forEach(function(cb) {
      var v = cb.getAttribute('data-k129-item-chk');
      if (v) selItems.push(v.toUpperCase());
    });

    var tdChk = document.getElementById('k129TillDateChk');
    var tillDate = tdChk ? !!tdChk.checked : true;
    var cutDay = 31;
    var tdLbl = (tdChk && tdChk.parentElement) ? tdChk.parentElement.textContent : '';
    var dm = /(\d{1,2})\s+[A-Za-z]{3}/.exec(tdLbl);
    if (dm) cutDay = Math.max(1, Math.min(31, Number(dm[1])));

    var pillTxt = '';
    var pills = root.querySelectorAll('.k129-ctrl-bar span, .k129-ctrl-bar div');
    for (var i = 0; i < pills.length; i++) {
      var tx = (pills[i].textContent || '').trim();
      if (tx.indexOf('Active:') === 0 && tx.length < 140) { pillTxt = tx; break; }
    }
    var fyMatch = /FY\s*(\d{4}-\d{2})/i.exec(pillTxt) || /FY:\s*(\d{4}-\d{2})/i.exec(root.textContent || '');
    var activeFy = fyMatch ? fyMatch[1] : '2026-27';

    var selMonths = [];
    root.querySelectorAll('[data-k129-mon-chk]:checked').forEach(function(cb) {
      var mv = cb.getAttribute('data-k129-mon-chk');
      if (mv) selMonths.push(mv.toUpperCase());
    });
    if (selMonths.length === 0) {
      var monMatches = pillTxt.match(/\b(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)-\d{4}\b/g);
      if (monMatches && monMatches.length) {
        selMonths = monMatches;
      } else {
        var monBtn = root.querySelector('[data-k129-toggle-menu="MONTH"]');
        var mbTxt = monBtn ? (monBtn.textContent || '') : '';
        var mbM = /\b(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)-\d{4}\b/.exec(mbTxt);
        if (mbM) selMonths = [mbM[0]];
      }
    }
    var fyMons = getFyMonths185(activeFy);
    if (selMonths.length === 0) {
      var hBtn = root.querySelector('[data-k129-toggle-menu="HALF"]');
      var qBtn = root.querySelector('[data-k129-toggle-menu="QTR"]');
      var hTxt = hBtn ? (hBtn.textContent || '') : '';
      var qTxt = qBtn ? (qBtn.textContent || '') : '';
      if (/H1/i.test(hTxt) && !/H2/i.test(hTxt)) selMonths = fyMons.slice(0, 6);
      else if (/H2/i.test(hTxt) && !/H1/i.test(hTxt)) selMonths = fyMons.slice(6, 12);
      else if (/Q1/i.test(qTxt)) selMonths = fyMons.slice(0, 3);
      else if (/Q2/i.test(qTxt)) selMonths = fyMons.slice(3, 6);
      else if (/Q3/i.test(qTxt)) selMonths = fyMons.slice(6, 9);
      else if (/Q4/i.test(qTxt)) selMonths = fyMons.slice(9, 12);
      else selMonths = fyMons.slice();
    }

    var bBucket = (ds[dataType] && ds[dataType][brand]) ? ds[dataType][brand] : {};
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

    return {
      brand: brand, dataType: dataType, party: party, isOverall: isOverall,
      selUnits: selUnits, selItems: selItems,
      tillDate: tillDate, cutDay: cutDay, activeFy: activeFy,
      months: availMonths, bBucket: bBucket
    };
  }

  function unitMatchesCtx185(uFullKey, ctx) {
    if (ctx.isOverall && ctx.selUnits.length === 0) return true;
    var parts = String(uFullKey || '').split('||');
    var p = (parts[0] || '').trim().toUpperCase();
    var u = (parts[1] || parts[0] || '').trim().toUpperCase();
    if (ctx.selUnits.length > 0) {
      var uHit = ctx.selUnits.indexOf(u) !== -1 || ctx.selUnits.indexOf(uFullKey.toUpperCase()) !== -1;
      if (!uHit) return false;
    }
    if (!ctx.isOverall && ctx.party) {
      var tgt = ctx.party.trim().toUpperCase();
      if (p !== tgt && p.indexOf(tgt) === -1 && tgt.indexOf(p) === -1) return false;
    }
    return true;
  }

  function dayOrd185(mk, dayNum) {
    var m = /^([A-Z]{3})-(\d{4})$/.exec(String(mk || ''));
    if (!m) return dayNum;
    var mi = MON_NAMES_185.indexOf(m[1]);
    return Number(m[2]) * 10000 + (mi + 1) * 100 + dayNum;
  }

  function dayLbl185(mk, dayNum) {
    var m = /^([A-Z]{3})-(\d{4})$/.exec(String(mk || ''));
    if (!m) return String(dayNum);
    var mi = MON_NAMES_185.indexOf(m[1]);
    return String(dayNum).padStart(2, '0') + ' ' + (mi >= 0 ? MON_LABEL_185[mi] : m[1]);
  }

  function aggregateEossPeriod185(monthsList, ctx) {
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
            if (!unitMatchesCtx185(uKey, ctx)) continue;
            var cat = String(cArr[e[1]] || 'OTHER').trim() || 'OTHER';
            if (ctx.selItems.length > 0 && ctx.selItems.indexOf(cat.toUpperCase()) === -1) continue;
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
            if (!unitMatchesCtx185(cuKey, ctx)) continue;
            var ccat = String(cc[ce[1]] || 'OTHER').trim() || 'OTHER';
            if (ctx.selItems.length > 0 && ctx.selItems.indexOf(ccat.toUpperCase()) === -1) continue;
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
      var ord = dayOrd185(x.mk, x.dn);
      var lbl = dayLbl185(x.mk, x.dn);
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
        if (dayOrd185(r2.mk, r2.dn) >= res.startOrd) {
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

  function renderEossMiniCharts185(cyA, lyA, isVal) {
    destroyEossCharts185();
    if (typeof window.Chart === 'undefined') return;

    var cyE = isVal ? cyA.eoss.net : cyA.eoss.qty;
    var lyE = isVal ? lyA.eoss.net : lyA.eoss.qty;
    var cyF = isVal ? cyA.fresh.net : cyA.fresh.qty;
    var lyF = isVal ? lyA.fresh.net : lyA.fresh.qty;
    var cyTot = cyE + cyF;
    var lyTot = lyE + lyF;

    var miniLblPlugin = {
      id: 'k185MiniLbl',
      afterDatasetsDraw: function(ch) {
        var c = ch.ctx, t = ch.config.type;
        if (t !== 'bar' || ch.canvas.id === 'k185ChartDaily') return;
        c.save();
        c.font = '800 9px Inter, Arial, sans-serif';
        c.textAlign = 'center';
        var isHoriz = ch.options && ch.options.indexAxis === 'y';
        var isStacked = !!(ch.options && ch.options.scales && ch.options.scales.x && ch.options.scales.x.stacked);
        for (var di = 0; di < ch.data.datasets.length; di++) {
          var meta = ch.getDatasetMeta(di);
          if (!meta || meta.hidden) continue;
          var arr = ch.data.datasets[di].data || [];
          for (var i = 0; i < arr.length; i++) {
            var v = Number(arr[i]) || 0;
            if (Math.abs(v) < 0.5) continue;
            var el = meta.data[i];
            if (!el) continue;
            var txt = ch.config._isPct ? (v.toFixed(0) + '%') : fmtCompact185(v, isVal, true);
            if (isHoriz && isStacked) {
              var bw = Math.abs(el.x - el.base);
              if (bw < 28) continue;
              c.fillStyle = '#ffffff';
              c.textBaseline = 'middle';
              c.fillText(txt, (el.x + el.base) / 2, el.y);
            } else if (!isHoriz) {
              c.fillStyle = di === 0 ? '#0f172a' : '#475569';
              c.textBaseline = 'bottom';
              c.fillText(txt, el.x, Math.max(12, el.y - 2));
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
      var gE = calcGrowthInfo185(cyE, lyE);
      var gF = calcGrowthInfo185(cyF, lyF);
      var gP = calcGrowthInfo185(cyPostE, lyPostE);
      EOSS_CHARTS.c1 = new window.Chart(cv1.getContext('2d'), {
        type: 'bar',
        plugins: [miniLblPlugin],
        data: {
          labels: [
            ['EOSS', gE.txt + ' (' + fmtSignedDiff185(gE.diff, isVal, true) + ')'],
            ['FRESH', gF.txt + ' (' + fmtSignedDiff185(gF.diff, isVal, true) + ')'],
            ['POST-EOSS START', gP.txt + ' (' + fmtSignedDiff185(gP.diff, isVal, true) + ')']
          ],
          datasets: [
            { label: 'CY', data: [Math.round(cyE), Math.round(cyF), Math.round(cyPostE)], backgroundColor: ['#f43f5e', '#0ea5e9', '#8b5cf6'], borderRadius: 5 },
            { label: 'LY', data: [Math.round(lyE), Math.round(lyF), Math.round(lyPostE)], backgroundColor: ['#fda4af', '#7dd3fc', '#c4b5fd'], borderRadius: 5 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false, animation: false,
          plugins: { legend: { position: 'top', labels: { boxWidth: 11, font: { size: 10, weight: '700' } } } },
          scales: {
            x: { ticks: { font: { size: 9.5, weight: '700' }, color: '#1e293b' }, grid: { display: false } },
            y: { beginAtZero: true, ticks: { font: { size: 9.5 }, callback: function(v) { return fmtCompact185(v, isVal, true); } } }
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
        _isPct: true,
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
          plugins: {
            legend: { position: 'top', labels: { boxWidth: 11, font: { size: 10, weight: '700' } } },
            tooltip: { callbacks: { label: function(c) { return c.dataset.label + ': ' + c.raw + '%'; } } }
          },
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
        dLabels.push(isStart ? ('🚀 ' + d.lbl) : d.lbl);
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
          plugins: { legend: { position: 'top', labels: { boxWidth: 11, font: { size: 10, weight: '700' } } } },
          scales: {
            x: { stacked: true, ticks: { font: { size: 8.5, weight: '700' }, maxRotation: 45, autoSkip: true }, grid: { display: false } },
            y: { stacked: true, beginAtZero: true, ticks: { font: { size: 9.5 }, callback: function(v) { return fmtCompact185(v, isVal, true); } } }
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
      var cLabels = topCats.map(function(cn) { return cn.length > 16 ? (cn.slice(0, 15) + '…') : cn; });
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
          plugins: { legend: { position: 'top', labels: { boxWidth: 11, font: { size: 10, weight: '700' } } } },
          scales: {
            x: { stacked: true, beginAtZero: true, ticks: { font: { size: 9 }, callback: function(v) { return fmtCompact185(v, isVal, true); } } },
            y: { stacked: true, ticks: { font: { size: 9.5, weight: '700' }, color: '#0f172a' }, grid: { display: false } }
          }
        }
      });
    }
  }

  function mountOrUpdateEossSuite185() {
    ensureCss185();
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root || !root.innerHTML) { destroyEossCharts185(); return; }
    var fifth = document.getElementById('k169FifthGraphCard');
    var anchor = fifth || root.querySelector('.k97-charts-grid');
    if (!anchor || !anchor.parentElement) { destroyEossCharts185(); return; }

    var card = document.getElementById('k185EossSuiteCard');
    if (!card || !root.contains(card)) {
      if (card) card.remove();
      card = document.createElement('div');
      card.id = 'k185EossSuiteCard';
      anchor.insertAdjacentElement('afterend', card);
    }

    var ctx = parseModalContext185(root);
    var lyMonths = ctx.months.map(function(m) { return shiftMonthKey185(m, -1); }).filter(Boolean);
    var cyA = aggregateEossPeriod185(ctx.months, ctx);
    var lyA = aggregateEossPeriod185(lyMonths, ctx);

    var isVal = !!EOSS_UI_STATE.isVal;
    var isExact = cyA.isExact || lyA.isExact;
    var metricUnit = isVal ? 'Value (₹)' : 'Qty (Pcs)';
    var scopeLbl = ctx.brand + ' · ' + ctx.dataType + ' · ' + (ctx.isOverall ? 'Overall' : (ctx.party || 'Store')) +
      ' · ' + (ctx.months.length === 1 ? ctx.months[0] : (ctx.months.length + ' Months')) +
      (ctx.tillDate ? (' · Till ' + ctx.cutDay) : '');

    if (!cyA.hasAnyData && !lyA.hasAnyData) {
      destroyEossCharts185();
      card.innerHTML =
        '<div class="k185-head"><div class="k185-title">🏷️ 6. EOSS vs FRESH Deep Analytics Suite <span class="k185-pill-sub">' + esc185(scopeLbl) + '</span></div></div>' +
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
    var gE = calcGrowthInfo185(cyE, lyE);
    var gF = calcGrowthInfo185(cyF, lyF);

    var cyPostAll = isVal ? cyA.postStart.net : cyA.postStart.qty;
    var lyPostAll = isVal ? lyA.postStart.net : lyA.postStart.qty;
    var cyPostE = isVal ? cyA.postStart.eossNet : cyA.postStart.eossQty;
    var lyPostE = isVal ? lyA.postStart.eossNet : lyA.postStart.eossQty;
    var gPostE = calcGrowthInfo185(cyPostE, lyPostE);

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
      var c = cyA.byCat[cn] || { eossQty: 0, eossNet: 0, freshQty: 0, freshNet: 0, postEossQty: 0, postEossNet: 0 };
      var l = lyA.byCat[cn] || { eossQty: 0, eossNet: 0, freshQty: 0, freshNet: 0, postEossQty: 0, postEossNet: 0 };
      var ce = isVal ? c.eossNet : c.eossQty, le = isVal ? l.eossNet : l.eossQty;
      var cf = isVal ? c.freshNet : c.freshQty, lf = isVal ? l.freshNet : l.freshQty;
      var ge = calcGrowthInfo185(ce, le), gf = calcGrowthInfo185(cf, lf);
      var ct = ce + cf;
      var eSh = ct > 0 ? ((ce / ct) * 100).toFixed(1) + '%' : '0.0%';
      var eCon = cyE > 0 ? ((ce / cyE) * 100).toFixed(1) + '%' : '0.0%';
      return '<tr>' +
        '<td>' + esc185(cn) + '</td>' +
        '<td>' + esc185(fmtFullVal185(ce, isVal)) + '</td>' +
        '<td>' + esc185(fmtFullVal185(le, isVal)) + '</td>' +
        '<td class="' + (ge.diff < 0 ? 'neg' : (ge.diff > 0 ? 'pos' : 'neu')) + '">' + esc185(ge.txt + ' (' + fmtSignedDiff185(ge.diff, isVal, true) + ')') + '</td>' +
        '<td>' + esc185(eCon) + '</td>' +
        '<td>' + esc185(fmtFullVal185(cf, isVal)) + '</td>' +
        '<td>' + esc185(fmtFullVal185(lf, isVal)) + '</td>' +
        '<td class="' + (gf.diff < 0 ? 'neg' : (gf.diff > 0 ? 'pos' : 'neu')) + '">' + esc185(gf.txt + ' (' + fmtSignedDiff185(gf.diff, isVal, true) + ')') + '</td>' +
        '<td>' + esc185(eSh) + '</td>' +
      '</tr>';
    }).join('');

    var estNoteHtml = isExact ? '' :
      '<div class="k185-note">' +
        '<span>⚠️ Abhi live shard mein exact <b>EOSS/FRESH</b> daily export nahi hai — Disc % ≥ ' + EOSS_UI_STATE.discThresh + '% se preview chal raha hai. Exact <b>EOSS/FRESH</b> column dates ke liye Data Compiler Pro patch karke 1 baar <b>Push Live Data</b> karein.</span>' +
      '</div>';

    card.innerHTML =
      '<div class="k185-head">' +
        '<div class="k185-title">' +
          '🏷️ 6. EOSS vs FRESH Deep Analytics Suite' +
          '<span class="k185-pill-sub">' + esc185(scopeLbl) + '</span>' +
          '<span class="k185-pill-src ' + (isExact ? 'exact' : 'est') + '">' + (isExact ? '✅ Exact EOSS/FRESH Column' : '⚡ Disc % Preview') + '</span>' +
        '</div>' +
        '<div class="k185-ctrls">' +
          '<button type="button" class="k185-btn' + (isVal ? ' on' : '') + '" data-k185-metric="VAL">💰 Value (₹)</button>' +
          '<button type="button" class="k185-btn' + (!isVal ? ' on' : '') + '" data-k185-metric="QTY">📦 Qty (Pcs)</button>' +
        '</div>' +
      '</div>' +
      '<div class="k185-body">' +
        estNoteHtml +
        '<div class="k185-kpis">' +
          '<div class="k185-kpi">' +
            '<div class="k185-kpi-lbl">📅 EOSS Start Date (1st Sale)</div>' +
            '<div class="k185-kpi-val" style="color:#e11d48;">' + esc185(cyA.startLbl || 'Not Started') + '</div>' +
            '<div class="k185-kpi-sub">LY Start: <b>' + esc185(lyA.startLbl || 'N/A') + '</b><br><span style="color:#4338ca;">' + esc185(startDiffTxt) + '</span></div>' +
          '</div>' +
          '<div class="k185-kpi">' +
            '<div class="k185-kpi-lbl">🚀 Post-EOSS Start (' + esc185(metricUnit) + ')</div>' +
            '<div class="k185-kpi-val">' + esc185(fmtCompact185(cyPostE, isVal, false)) + ' <span style="font-size:11px;color:#64748b;">EOSS</span></div>' +
            '<div class="k185-kpi-sub">LY Post-Start: <b>' + esc185(fmtCompact185(lyPostE, isVal, false)) + '</b> · <span class="' + (gPostE.diff < 0 ? 'neg' : 'pos') + '">' + esc185(gPostE.txt + ' (' + fmtSignedDiff185(gPostE.diff, isVal, true) + ')') + '</span><br>All Sale Post-Start: ' + esc185(fmtCompact185(cyPostAll, isVal, false)) + ' vs ' + esc185(fmtCompact185(lyPostAll, isVal, false)) + '</div>' +
          '</div>' +
          '<div class="k185-kpi">' +
            '<div class="k185-kpi-lbl">🏷️ EOSS Total (CY vs LY)</div>' +
            '<div class="k185-kpi-val" style="color:#e11d48;">' + esc185(fmtCompact185(cyE, isVal, false)) + ' <span style="font-size:11px;color:#475569;">(' + cyEp + '% Mix)</span></div>' +
            '<div class="k185-kpi-sub">LY: <b>' + esc185(fmtCompact185(lyE, isVal, false)) + '</b> (' + lyEp + '%)<br><span class="' + (gE.diff < 0 ? 'neg' : 'pos') + '">' + esc185(gE.txt + ' · Diff: ' + fmtSignedDiff185(gE.diff, isVal, false)) + '</span></div>' +
          '</div>' +
          '<div class="k185-kpi">' +
            '<div class="k185-kpi-lbl">✨ FRESH Total (CY vs LY)</div>' +
            '<div class="k185-kpi-val" style="color:#0284c7;">' + esc185(fmtCompact185(cyF, isVal, false)) + ' <span style="font-size:11px;color:#475569;">(' + cyFp + '% Mix)</span></div>' +
            '<div class="k185-kpi-sub">LY: <b>' + esc185(fmtCompact185(lyF, isVal, false)) + '</b><br><span class="' + (gF.diff < 0 ? 'neg' : 'pos') + '">' + esc185(gF.txt + ' · Diff: ' + fmtSignedDiff185(gF.diff, isVal, false)) + '</span></div>' +
          '</div>' +
          '<div class="k185-kpi">' +
            '<div class="k185-kpi-lbl">💸 Avg Discount %</div>' +
            '<div class="k185-kpi-val">' + eossDiscCy + '% <span style="font-size:11px;color:#e11d48;">EOSS</span></div>' +
            '<div class="k185-kpi-sub">CY FRESH Disc: <b>' + freshDiscCy + '%</b><br>LY EOSS Disc: <b>' + eossDiscLy + '%</b></div>' +
          '</div>' +
        '</div>' +
        '<div class="k185-grid">' +
          '<div class="k185-mini">' +
            '<div class="k185-mini-hd"><span class="k185-mini-ttl">📊 6A. EOSS vs FRESH &amp; Post-Start (CY vs LY)</span><span class="k185-mini-tag">' + esc185(metricUnit) + '</span></div>' +
            '<div class="k185-cv-wrap"><canvas id="k185ChartSplit"></canvas></div>' +
          '</div>' +
          '<div class="k185-mini">' +
            '<div class="k185-mini-hd"><span class="k185-mini-ttl">🎯 6B. EOSS vs FRESH Mix Share % (CY vs LY)</span><span class="k185-mini-tag">100% Mix</span></div>' +
            '<div class="k185-cv-wrap"><canvas id="k185ChartMix"></canvas></div>' +
          '</div>' +
          '<div class="k185-mini">' +
            '<div class="k185-mini-hd"><span class="k185-mini-ttl">📈 6C. Date-Wise EOSS vs FRESH Trend &amp; Start Marker</span><span class="k185-mini-tag">' + esc185(cyA.startLbl ? ('🚀 Start: ' + cyA.startLbl) : 'Daily Split') + '</span></div>' +
            '<div class="k185-cv-wrap"><canvas id="k185ChartDaily"></canvas></div>' +
          '</div>' +
          '<div class="k185-mini">' +
            '<div class="k185-mini-hd"><span class="k185-mini-ttl">🧩 6D. Category Contribution (EOSS vs FRESH)</span><span class="k185-mini-tag">Top Categories</span></div>' +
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
                '<td>Σ TOTAL (' + allCats.length + ')</td>' +
                '<td>' + esc185(fmtFullVal185(cyE, isVal)) + '</td>' +
                '<td>' + esc185(fmtFullVal185(lyE, isVal)) + '</td>' +
                '<td class="' + (gE.diff < 0 ? 'neg' : 'pos') + '">' + esc185(gE.txt + ' (' + fmtSignedDiff185(gE.diff, isVal, true) + ')') + '</td>' +
                '<td>100.0%</td>' +
                '<td>' + esc185(fmtFullVal185(cyF, isVal)) + '</td>' +
                '<td>' + esc185(fmtFullVal185(lyF, isVal)) + '</td>' +
                '<td class="' + (gF.diff < 0 ? 'neg' : 'pos') + '">' + esc185(gF.txt + ' (' + fmtSignedDiff185(gF.diff, isVal, true) + ')') + '</td>' +
                '<td>' + cyEp + '%</td>' +
              '</tr>' +
              tblRows +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    renderEossMiniCharts185(cyA, lyA, isVal);
  }

  document.addEventListener('click', function(ev) {
    var btn = ev.target && ev.target.closest && ev.target.closest('[data-k185-metric]');
    if (!btn) return;
    EOSS_UI_STATE.isVal = (btn.getAttribute('data-k185-metric') === 'VAL');
    EOSS_UI_STATE._userPickedMetric = true;
    mountOrUpdateEossSuite185();
  });

  // =========================================================================
  // 5. HOOK INTO GRAPH 5 MOUNT + CHART.JS REGISTRATION (ZERO FLICKER)
  // =========================================================================
  var eossTimer = null;
  function scheduleEossMount185(ms) {
    if (eossTimer) clearTimeout(eossTimer);
    eossTimer = setTimeout(mountOrUpdateEossSuite185, ms || 80);
  }

  function hookFifthGraphMount185() {
    if (typeof window._kritoMountFifthGraphV16169B === 'function' && !window._kritoMountFifthGraphV16169B._v16185) {
      var origM = window._kritoMountFifthGraphV16169B;
      var wrappedM = function() {
        var r = origM.apply(this, arguments);
        scheduleEossMount185(60);
        return r;
      };
      wrappedM._v16185 = true;
      window._kritoMountFifthGraphV16169B = wrappedM;
    }
  }

  function boot185() {
    ensureCss185();
    hookChartsPlugin185();
    hookFifthGraphMount185();
    if (typeof window.Chart !== 'undefined' && typeof window.Chart.register === 'function' && !window.Chart.register._v16185) {
      var origReg = window.Chart.register;
      window.Chart.register = function() {
        var res = origReg.apply(this, arguments);
        hookChartsPlugin185();
        return res;
      };
      window.Chart.register._v16185 = true;
    }
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (root && root.innerHTML) scheduleEossMount185(120);
  }

  var obsInstalled = false;
  function installModalObs185() {
    if (obsInstalled) return;
    var root = document.getElementById('kritoCatSaleModalRootV1697');
    if (!root) return;
    obsInstalled = true;
    var mo = new MutationObserver(function(muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t && t.closest && t.closest('#k185EossSuiteCard')) return;
      }
      if (!root.innerHTML) { destroyEossCharts185(); return; }
      hookChartsPlugin185();
      hookFifthGraphMount185();
      scheduleEossMount185(140);
    });
    mo.observe(root, { childList: true, subtree: false });
  }

  boot185();
  document.addEventListener('DOMContentLoaded', function() { boot185(); installModalObs185(); });
  window.addEventListener('load', function() { boot185(); installModalObs185(); });
  setTimeout(function() { boot185(); installModalObs185(); }, 1000);
})();
