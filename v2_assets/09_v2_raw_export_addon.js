(function installKritoCompiledRawExportAddonV1696() {
  if (window._kritoCompiledRawExportV1696Installed) return;
  window._kritoCompiledRawExportV1696Installed = true;

  var LS_PRESET_KEY = 'krito_live_raw_export_presets_v1696';
  var RAW_INDEX_CACHE = null;
  var RAW_INDEX_PROMISE = null;
  var RAW_SHARD_CACHE = {};

  var EAN_WISE_SALES_HEADERS = [
    'BRANDS', 'REGION', 'ASM', 'DISTRIBUTOR', 'VOYAGER CODE NEW', 'OLD STORE CODE',
    'DEALER', 'Bill Month', 'BILL DATE (USE"-")', 'BILL NO', '13 DIGITS EAN CODE',
    'STYLE CODE', 'CATEGORY', 'SEASON', 'SIZE', 'SALE QTY', 'TOTAL MRP', 'GSV',
    'DIS', 'DIS%', 'OFFER', 'Remarks'
  ];
  var EAN_WISE_SOH_HEADERS = [
    'BRAND', 'REGION', 'ASM', 'DISTRIBUTOR', 'VOYAGER CODE NEW', 'OLD STORE CODE',
    'DEALER NAME', 'SUB BRAND', 'Bill Month (MMM-YY)', '13 DIGITS EAN CODE',
    'STYLE CODE', 'SIZE', 'CATEGORY', 'SEASON', 'TOTAL MRP', 'SOH QTY', 'REMARKS'
  ];
  var WORKING_REPORT_HEADERS = [
    'BRAND', 'TERTIARYNAMEfromDSR', 'Biil Date', 'Bill no.', 'Barcode', 'Description',
    'Division', 'ARTICLE', 'SIZE', 'Categories', 'Season', 'Qty', 'MRp', 'TotalMRP',
    'Net amount', 'DISC AMOUNT', 'DISC %', 'Active offer', 'Remark', 'Status', 'WSP'
  ];

  var AUTO_MAP = {
    'BRANDS': ['Brand', 'BRAND'],
    'BRAND': ['Brand', 'BRAND'],
    'REGION': ['Region', 'REGION', 'State', 'STATE', 'Zone'],
    'ASM': ['Manager', 'MANAGER', 'ASM', 'Cluster'],
    'DISTRIBUTOR': ['Party', 'CustomerNameActive', 'CustomerNameCo', 'CustomerName', 'Distributor'],
    'VOYAGER CODE NEW': ['VoyagerCode', 'VOYAGER CODE NEW', 'VoyagerCodeNew', 'StoreCode', 'Code'],
    'OLD STORE CODE': ['OldStoreCode', 'OLD STORE CODE', 'OldCode'],
    'DEALER': ['CustomerNameActive', 'CustomerNameCo', 'CustomerName', 'Party', 'StoreName', 'Dealer'],
    'DEALER NAME': ['CustomerNameActive', 'CustomerNameCo', 'CustomerName', 'Party', 'StoreName'],
    'TERTIARYNAMEfromDSR': ['CustomerNameActive', 'CustomerNameCo', 'Party', 'CustomerName'],
    'SUB BRAND': ['SubBrand', 'SUB BRAND', 'Master_SUB BRAND', 'Brand'],
    'Bill Month': ['Month', 'MONTH', 'BillMonth'],
    'Bill Month (MMM-YY)': ['Month', 'MONTH', 'BillMonth'],
    'BILL DATE (USE"-")': ['BillDate', 'BILLDATE', 'Bill Date', 'Date', 'DATE', 'InvoiceDate'],
    'Biil Date': ['BillDate', 'BILLDATE', 'Bill Date', 'Date', 'DATE', 'InvoiceDate'],
    'BILL NO': ['BillNo', 'BILLNO', 'Bill No', 'Bill no.', 'InvoiceNo', 'INVOICENO', 'DocNo'],
    'Bill no.': ['BillNo', 'BILLNO', 'Bill No', 'Bill no.', 'InvoiceNo', 'INVOICENO', 'DocNo'],
    '13 DIGITS EAN CODE': ['EAN', 'Barcode', 'BARCODE', 'ItemCode', 'ITEMCODE'],
    'Barcode': ['EAN', 'Barcode', 'BARCODE', 'ItemCode', 'ITEMCODE'],
    'STYLE CODE': ['StyleCode', 'STYLE CODE', 'Style', 'Master_STYLE CODE', 'Article', 'ARTICLE'],
    'ARTICLE': ['Article', 'ARTICLE', 'StyleCode', 'STYLE CODE', 'Master_STYLE CODE'],
    'Description': ['Description', 'DESCRIPTION', 'ItemName', 'Master_DESCRIPTION', 'Master_GROUP NAME5'],
    'Division': ['Division', 'DIVISION', 'Master_DIVISION', 'Brand'],
    'CATEGORY': ['Master_GROUP NAME5', 'Category', 'CATEGORY', 'Master_CATEGORY', 'Group5'],
    'Categories': ['Master_GROUP NAME5', 'Category', 'CATEGORY', 'Master_CATEGORY', 'Group5'],
    'SEASON': ['Season', 'SEASON', 'M_Season', 'Master_SEASON', 'Master_M_Season'],
    'Season': ['Season', 'SEASON', 'M_Season', 'Master_SEASON', 'Master_M_Season'],
    'SIZE': ['Size', 'SIZE', 'Master_SIZE'],
    'SALE QTY': ['Qty', 'QTY', 'Quantity', 'SaleQty'],
    'SOH QTY': ['Qty', 'QTY', 'StockQty', 'SOH', 'Quantity'],
    'Qty': ['Qty', 'QTY', 'Quantity'],
    'MRp': ['MRP', 'MRp', 'UnitMRP'],
    'TOTAL MRP': ['MRPValue', 'MRPVALUE', 'TotalMRP', 'TOTALMRP', 'MRP'],
    'TotalMRP': ['MRPValue', 'MRPVALUE', 'TotalMRP', 'TOTALMRP', 'MRP'],
    'GSV': ['SALEVAL', 'SaleVal', 'TERTIARYVAL', 'NetAmount', 'Net amount', 'NetValue'],
    'Net amount': ['SALEVAL', 'SaleVal', 'TERTIARYVAL', 'NetAmount', 'Net amount', 'NetValue'],
    'DIS': ['DIS', 'DiscAmt', 'DISC AMOUNT', 'Discount', 'DiscountAmt'],
    'DISC AMOUNT': ['DIS', 'DiscAmt', 'DISC AMOUNT', 'Discount', 'DiscountAmt'],
    'DIS%': ['DIS%', 'DISC %', 'DiscPct', 'DiscountPct'],
    'DISC %': ['DIS%', 'DISC %', 'DiscPct', 'DiscountPct'],
    'OFFER': ['Offer', 'Active offer', 'Scheme', 'EOSS/FRES', 'EOSS/FRESH'],
    'Active offer': ['Offer', 'Active offer', 'Scheme', 'EOSS/FRES', 'EOSS/FRESH'],
    'Remarks': ['Remarks', 'REMARKS', 'Remark', 'EOSS/FRES', 'EOSS/FRESH'],
    'REMARKS': ['Remarks', 'REMARKS', 'Remark', 'EOSS/FRES', 'EOSS/FRESH'],
    'Remark': ['Remark', 'Remarks', 'REMARKS', 'EOSS/FRES', 'EOSS/FRESH'],
    'Status': ['EOSS/FRES', 'EOSS/FRESH', 'Status', 'STATUS'],
    'WSP': ['WSP', 'Cost', 'LandingCost', 'NetRate']
  };

  function escH(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function normUp(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function ultraKey(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function parseNum(v) {
    if (typeof v === 'number') return isFinite(v) ? v : 0;
    var s = String(v == null ? '' : v).replace(/[\u20B9,% \t]/g, '').trim();
    if (!s) return 0;
    var n = Number(s);
    return isFinite(n) ? n : 0;
  }
  function isNumericSubtotalHeader(h) {
    var u = ultraKey(h);
    return (
      u === 'QTY' || u === 'QUANTITY' || u === 'SALEQTY' || u === 'SOHQTY' || u === 'STOCKQTY' ||
      u === 'MRPVALUE' || u === 'TOTALMRP' || u === 'GSV' || u === 'SALEVAL' || u === 'NETAMOUNT' ||
      u === 'NETVALUE' || u === 'TERTIARYVAL' || u === 'DIS' || u === 'DISCAMT' || u === 'DISCAMOUNT' ||
      u === 'DISCOUNT' || u === 'WSP' || u === 'AMOUNT' || u === 'VALUE'
    );
  }
  function isPctHeader(h) {
    var u = String(h || '').trim().toUpperCase();
    return u === 'DIS%' || u === 'DIS %' || u === 'DISC%' || u === 'DISC %' || u === 'DISCPCT';
  }
  function colLet(i) {
    var s = '', n = i + 1;
    while (n > 0) { s = String.fromCharCode(65 + ((n - 1) % 26)) + s; n = Math.floor((n - 1) / 26); }
    return s;
  }
  function safeShName(name, used) {
    var s = String(name || 'Sheet').replace(/[:\\/?*\[\]]/g, '_').trim().slice(0, 28) || 'Sheet';
    var out = s, n = 2;
    while (used[out.toUpperCase()]) { out = s.slice(0, 24) + '_' + (n++); }
    used[out.toUpperCase()] = true;
    return out;
  }

  function loadPresets() {
    try {
      var raw = localStorage.getItem(LS_PRESET_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object') return p;
      }
    } catch (e) {}
    return { selectedCols: null, customHeaders: [] };
  }
  function savePresets(p) {
    try { localStorage.setItem(LS_PRESET_KEY, JSON.stringify(p)); } catch (e) {}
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

  function fetchRawIndex(force) {
    if (!force && RAW_INDEX_CACHE) return Promise.resolve(RAW_INDEX_CACHE);
    if (!force && RAW_INDEX_PROMISE) return RAW_INDEX_PROMISE;
    RAW_INDEX_PROMISE = fetch('./raw_export/index.json?_v=' + Date.now(), { cache: 'no-store' })
      .then(function(r) {
        if (!r.ok) return { v: 0, entries: [], missing: true };
        return r.json();
      })
      .then(function(j) {
        RAW_INDEX_CACHE = (j && Array.isArray(j.entries)) ? j : { v: 0, entries: [], missing: true };
        return RAW_INDEX_CACHE;
      })
      .catch(function() {
        RAW_INDEX_CACHE = { v: 0, entries: [], missing: true };
        return RAW_INDEX_CACHE;
      })
      .finally(function() { RAW_INDEX_PROMISE = null; });
    return RAW_INDEX_PROMISE;
  }

  async function fetchRawZipFile(relPath) {
    if (RAW_SHARD_CACHE[relPath]) return RAW_SHARD_CACHE[relPath];
    var JSZip = await ensureZip();
    var r = await fetch('./' + relPath + '?_v=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) throw new Error('Raw file fetch failed: ' + relPath + ' (HTTP ' + r.status + ')');
    var buf = await r.arrayBuffer();
    var zip = await JSZip.loadAsync(buf);
    var df = zip.file('data.json');
    if (!df) throw new Error('Invalid raw zip: missing data.json');
    var txt = await df.async('string');
    var obj = JSON.parse(txt);
    RAW_SHARD_CACHE[relPath] = obj;
    return obj;
  }

  function matchEntriesForSelection(indexObj, o) {
    var entries = (indexObj && Array.isArray(indexObj.entries)) ? indexObj.entries : [];
    var tSet = {}, bSet = {}, pSet = {}, fySet = {};
    (o.types || []).forEach(function(t) { tSet[normUp(t)] = true; });
    (o.brands || []).forEach(function(b) { bSet[normUp(b)] = true; });
    (o.periods || []).forEach(function(p) {
      var pu = normUp(p);
      if (pu.indexOf('FULL_FY::') === 0) fySet[pu.slice(9)] = true;
      else pSet[pu] = true;
    });
    return entries.filter(function(e) {
      if (!tSet[normUp(e.type)]) return false;
      if (!bSet[normUp(e.brand)]) return false;
      var mOk = !!pSet[normUp(e.month)];
      var fyOk = !!fySet[normUp(e.fy)];
      return mOk || fyOk;
    });
  }

  function buildColLookup(headers) {
    var map = {};
    for (var i = 0; i < headers.length; i++) {
      var h = headers[i];
      if (map[h] == null) map[h] = i;
      var u = normUp(h);
      if (map[u] == null) map[u] = i;
      var uk = ultraKey(h);
      if (map[uk] == null) map[uk] = i;
    }
    return map;
  }

  function readCellByCandidates(rowArr, colMap, cands) {
    for (var i = 0; i < cands.length; i++) {
      var c = cands[i];
      var idx = colMap[c];
      if (idx == null) idx = colMap[normUp(c)];
      if (idx == null) idx = colMap[ultraKey(c)];
      if (idx != null && rowArr[idx] != null && String(rowArr[idx]).trim() !== '') {
        return String(rowArr[idx]);
      }
    }
    return '';
  }

  function resolveTargetHeaderCell(item, targetHdr) {
    var r = item.row, cm = item.colMap;
    var cands = AUTO_MAP[targetHdr];
    if (cands) {
      var v = readCellByCandidates(r, cm, cands);
      if (v !== '') return v;
    }
    var direct = readCellByCandidates(r, cm, [targetHdr]);
    if (direct !== '') return direct;

    var tu = ultraKey(targetHdr);
    if (tu === 'DIS' || tu === 'DISCAMOUNT' || tu === 'DISCAMT') {
      var m = parseNum(readCellByCandidates(r, cm, ['MRPValue', 'TotalMRP', 'MRP']));
      var n = parseNum(readCellByCandidates(r, cm, ['SALEVAL', 'NetAmount', 'Net amount', 'GSV']));
      if (m > 0) return (m - n).toFixed(2);
    }
    if (tu === 'DISPCT' || isPctHeader(targetHdr)) {
      var m2 = parseNum(readCellByCandidates(r, cm, ['MRPValue', 'TotalMRP', 'MRP']));
      var n2 = parseNum(readCellByCandidates(r, cm, ['SALEVAL', 'NetAmount', 'Net amount', 'GSV']));
      if (m2 > 0) return (((m2 - n2) / m2) * 100).toFixed(2) + '%';
    }
    return '';
  }

  async function loadCompiledRawItems(o, onProgress) {
    var idx = await fetchRawIndex(false);
    if (idx.missing || !idx.entries.length) {
      return { missingIndex: true, items: [], allHeaders: [] };
    }
    var matched = matchEntriesForSelection(idx, o);
    if (!matched.length) {
      return { missingIndex: false, items: [], allHeaders: [] };
    }

    var mgrFlt = normUp(o.mgr || '');
    var ptyFlt = String(o.party || '').trim().toLowerCase();
    var allHdrSet = {}, allHeaders = [];
    var items = [];
    var totalFiles = 0;
    matched.forEach(function(e) { totalFiles += (e.files || []).length; });
    var doneFiles = 0;

    for (var ei = 0; ei < matched.length; ei++) {
      var ent = matched[ei];
      var files = ent.files || [];
      for (var fi = 0; fi < files.length; fi++) {
        if (onProgress) onProgress('Loading raw file ' + (doneFiles + 1) + '/' + totalFiles + ' (' + ent.brand + ' ' + ent.month + ')...');
        var shard = await fetchRawZipFile(files[fi]);
        doneFiles++;
        var hdrs = Array.isArray(shard.headers) ? shard.headers : [];
        for (var hi = 0; hi < hdrs.length; hi++) {
          if (!allHdrSet[hdrs[hi]]) { allHdrSet[hdrs[hi]] = true; allHeaders.push(hdrs[hi]); }
        }
        var colMap = buildColLookup(hdrs);
        var rows = Array.isArray(shard.rows) ? shard.rows : [];
        for (var ri = 0; ri < rows.length; ri++) {
          var arr = rows[ri];
          var party = readCellByCandidates(arr, colMap, ['Party', 'CustomerNameActive', 'CustomerNameCo', 'CustomerName']) || 'Unknown';
          var mgr = readCellByCandidates(arr, colMap, ['Manager', 'MANAGER', 'ASM']) || 'Unassigned';
          if (mgrFlt && normUp(mgr) !== mgrFlt) continue;
          if (ptyFlt && party.toLowerCase().indexOf(ptyFlt) === -1) continue;
          items.push({
            brand: ent.brand,
            type: ent.type,
            month: ent.month,
            party: party,
            mgr: mgr,
            colMap: colMap,
            row: arr
          });
        }
      }
    }
    return { missingIndex: false, items: items, allHeaders: allHeaders };
  }

  function buildRawTable(items, headers, useAutoMap) {
    var nc = {};
    for (var ci = 0; ci < headers.length; ci++) {
      if (isNumericSubtotalHeader(headers[ci])) nc[headers[ci]] = 1;
    }
    var outRows = new Array(items.length);
    for (var ri = 0; ri < items.length; ri++) {
      var it = items[ri];
      var rowOut = new Array(headers.length);
      for (var c = 0; c < headers.length; c++) {
        var h = headers[c];
        var val = useAutoMap ? resolveTargetHeaderCell(it, h) : readCellByCandidates(it.row, it.colMap, [h]);
        if (nc[h] && val !== '') {
          var n = parseNum(val);
          rowOut[c] = isFinite(n) ? n : val;
        } else {
          rowOut[c] = val;
        }
      }
      outRows[ri] = rowOut;
    }
    return { headers: headers.slice(), rows: outRows, nc: nc };
  }

  function buildRawSheetsForMode(o, items, selectedHeaders) {
    var m = o.mode || 'SingleCombined';
    var sh = [], used = {};
    var cols = (selectedHeaders && selectedHeaders.length) ? selectedHeaders : [];

    if (m === 'SingleCombined') {
      var t = buildRawTable(items, cols, false);
      sh.push({ name: safeShName('Compiled_Master_Data', used), headers: t.headers, rows: t.rows, nc: t.nc });
    } else if (m === 'EanWise2Sheet') {
      var sal = items.filter(function(it) { return it.type !== 'STOCK'; });
      var soh = items.filter(function(it) { return it.type === 'STOCK'; });
      var ts = buildRawTable(sal, EAN_WISE_SALES_HEADERS, true);
      var th = buildRawTable(soh, EAN_WISE_SOH_HEADERS, true);
      if (ts.rows.length || !th.rows.length) sh.push({ name: safeShName('Sales Report', used), headers: ts.headers, rows: ts.rows, nc: ts.nc });
      if (th.rows.length) sh.push({ name: safeShName('SOH Report', used), headers: th.headers, rows: th.rows, nc: th.nc });
    } else if (m === 'WorkingReport') {
      var tw = buildRawTable(items, WORKING_REPORT_HEADERS, true);
      sh.push({ name: safeShName('Working_Report', used), headers: tw.headers, rows: tw.rows, nc: tw.nc });
    } else if (m === 'PartyWiseMultiSheet' || m === 'SeparatePartyFiles') {
      var byP = {};
      items.forEach(function(it) { (byP[it.party] = byP[it.party] || []).push(it); });
      Object.keys(byP).sort().forEach(function(p) {
        var tp = buildRawTable(byP[p], cols, false);
        sh.push({ name: safeShName(p, used), raw: p, headers: tp.headers, rows: tp.rows, nc: tp.nc });
      });
    } else if (m === 'BrandTypeMultiSheet') {
      var byBT = {};
      items.forEach(function(it) { var k = it.brand + '_' + it.type; (byBT[k] = byBT[k] || []).push(it); });
      Object.keys(byBT).sort().forEach(function(k) {
        var tb = buildRawTable(byBT[k], cols, false);
        sh.push({ name: safeShName(k, used), raw: k, headers: tb.headers, rows: tb.rows, nc: tb.nc });
      });
    } else if (m === 'MonthWiseMultiSheet') {
      var byM = {};
      items.forEach(function(it) { (byM[it.month] = byM[it.month] || []).push(it); });
      Object.keys(byM).sort().forEach(function(mk) {
        var tm = buildRawTable(byM[mk], cols, false);
        sh.push({ name: safeShName(mk, used), raw: mk, headers: tm.headers, rows: tm.rows, nc: tm.nc });
      });
    } else {
      var grp = {};
      items.forEach(function(it) {
        var k = it.brand + '||' + it.type + '||' + it.month + '||' + it.party + '||' + it.mgr;
        if (!grp[k]) grp[k] = { b: it.brand, t: it.type, m: it.month, p: it.party, mg: it.mgr, rows: 0, qty: 0, mrp: 0, net: 0 };
        var g = grp[k];
        g.rows++;
        g.qty += parseNum(readCellByCandidates(it.row, it.colMap, ['Qty', 'QTY', 'Quantity']));
        g.mrp += parseNum(readCellByCandidates(it.row, it.colMap, ['MRPValue', 'TotalMRP', 'MRP']));
        g.net += parseNum(readCellByCandidates(it.row, it.colMap, ['SALEVAL', 'NetAmount', 'Net amount', 'GSV']));
      });
      var sumH = ['Brand', 'Data_Type', 'Month', 'Party', 'Manager', 'Rows', 'Qty', 'MRPValue', 'SALEVAL', 'DIS%'];
      var sumR = Object.keys(grp).sort().map(function(k) {
        var g = grp[k];
        var dp = g.mrp > 0 ? (((g.mrp - g.net) / g.mrp) * 100).toFixed(2) + '%' : '0.00%';
        return [g.b, g.t, g.m, g.p, g.mg, g.rows, Math.round(g.qty), Number(g.mrp.toFixed(2)), Number(g.net.toFixed(2)), dp];
      });
      sh.push({ name: safeShName('Executive_Summary', used), headers: sumH, rows: sumR, nc: { Rows:1, Qty:1, MRPValue:1, SALEVAL:1 } });
      var traw = buildRawTable(items, cols, false);
      sh.push({ name: safeShName('Compiled_Raw_Data', used), headers: traw.headers, rows: traw.rows, nc: traw.nc });
    }
    return { sheets: sh, totalRows: items.length };
  }

  function sumCol(sh, ci) {
    var s = 0;
    for (var r = 0; r < sh.rows.length; r++) s += parseNum(sh.rows[r][ci]);
    return Math.round(s * 100) / 100;
  }
  function fmtCsvCell(v, sep) {
    var s = String(v == null ? '' : v);
    return (s.indexOf(sep) !== -1 || s.indexOf('"') !== -1 || s.indexOf('\n') !== -1) ? ('"' + s.replace(/"/g, '""') + '"') : s;
  }

  async function makeBlobRaw(sheets, fmtId, title, subTop) {
    if (fmtId === 'Xlsx' || fmtId === 'Xlsb' || fmtId === 'Xls' || fmtId === 'Ods') {
      var XLSX = await ensureXlsx(), wb = XLSX.utils.book_new();
      sheets.forEach(function(sh) {
        var aoa = [];
        var ds = subTop ? 3 : 2;
        var mrpIdx = -1, netIdx = -1;
        for (var k = 0; k < sh.headers.length; k++) {
          var uk = ultraKey(sh.headers[k]);
          if (mrpIdx < 0 && (uk === 'MRPVALUE' || uk === 'TOTALMRP')) mrpIdx = k;
          if (netIdx < 0 && (uk === 'SALEVAL' || uk === 'NETAMOUNT' || uk === 'GSV' || uk === 'NETVALUE')) netIdx = k;
        }
        if (subTop) {
          aoa.push(sh.headers.map(function(h, ci) {
            if (ci === 0) return 'TOTAL (' + sh.rows.length + ')';
            if (isPctHeader(h) && mrpIdx >= 0 && netIdx >= 0 && sh.rows.length) {
              var mc = colLet(mrpIdx), nc2 = colLet(netIdx);
              return { f: 'IF(' + mc + '1>0,(' + mc + '1-' + nc2 + '1)/' + mc + '1,0)', z: '0.00%' };
            }
            if (sh.nc && sh.nc[h] && sh.rows.length) {
              var cl = colLet(ci);
              return { f: 'SUBTOTAL(9,' + cl + ds + ':' + cl + (ds + sh.rows.length - 1) + ')' };
            }
            return '';
          }));
        }
        aoa.push(sh.headers);
        for (var i = 0; i < sh.rows.length; i++) aoa.push(sh.rows[i]);
        var ws = XLSX.utils.aoa_to_sheet(aoa);
        if (sh.headers.length) {
          var hr = subTop ? 2 : 1;
          ws['!autofilter'] = { ref: 'A' + hr + ':' + colLet(sh.headers.length - 1) + (hr + sh.rows.length) };
        }
        XLSX.utils.book_append_sheet(wb, ws, sh.name);
      });
      var bt = fmtId === 'Ods' ? 'ods' : (fmtId === 'Xls' ? 'biff8' : 'xlsx');
      var buf = XLSX.write(wb, { bookType: bt, type: 'array', compression: fmtId !== 'Xls' });
      return new Blob([buf], { type: 'application/octet-stream' });
    }
    if (fmtId === 'Csv' || fmtId === 'Tsv' || fmtId === 'PipeTxt') {
      var sep = fmtId === 'Tsv' ? '\t' : (fmtId === 'PipeTxt' ? '|' : ',');
      var out = [];
      sheets.forEach(function(sh, idx) {
        if (sheets.length > 1) out.push('=== ' + sh.name + ' ===');
        if (subTop && sh.rows.length) out.push(sh.headers.map(function(h, ci) { return fmtCsvCell(ci === 0 ? 'TOTAL' : (sh.nc && sh.nc[h] ? sumCol(sh, ci) : ''), sep); }).join(sep));
        out.push(sh.headers.map(function(v) { return fmtCsvCell(v, sep); }).join(sep));
        sh.rows.forEach(function(r) { out.push(r.map(function(v) { return fmtCsvCell(v, sep); }).join(sep)); });
        if (idx + 1 < sheets.length) out.push('');
      });
      return new Blob(['\uFEFF' + out.join('\r\n')], { type: 'text/plain;charset=utf-8' });
    }
    if (fmtId === 'Html') {
      var h = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + escH(title) + '</title><style>body{font-family:system-ui,sans-serif;padding:16px}table{border-collapse:collapse;width:100%;font-size:11.5px;margin-bottom:20px}th,td{border:1px solid #cbd5e1;padding:4px 7px;text-align:left;white-space:nowrap}th{background:#0f172a;color:#fff}tr.s td{background:#fef3c7;font-weight:800}</style></head><body><h2>' + escH(title) + '</h2>';
      sheets.forEach(function(sh) {
        h += '<h3>' + escH(sh.name) + ' (' + sh.rows.length + ')</h3><table><thead><tr>' + sh.headers.map(function(x) { return '<th>' + escH(x) + '</th>'; }).join('') + '</tr></thead><tbody>';
        if (subTop && sh.rows.length) h += '<tr class="s">' + sh.headers.map(function(x, ci) { return '<td>' + escH(ci === 0 ? 'TOTAL' : (sh.nc && sh.nc[x] ? sumCol(sh, ci) : '')) + '</td>'; }).join('') + '</tr>';
        sh.rows.forEach(function(r) { h += '<tr>' + r.map(function(c) { return '<td>' + escH(c) + '</td>'; }).join('') + '</tr>'; });
        h += '</tbody></table>';
      });
      return new Blob([h + '</body></html>'], { type: 'text/html;charset=utf-8' });
    }
    if (fmtId === 'Xml') {
      var x = '<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">';
      sheets.forEach(function(sh) {
        x += '<Worksheet ss:Name="' + escH(sh.name) + '"><Table>';
        x += '<Row>' + sh.headers.map(function(hh) { return '<Cell><Data ss:Type="String">' + escH(hh) + '</Data></Cell>'; }).join('') + '</Row>';
        sh.rows.forEach(function(r) { x += '<Row>' + r.map(function(c) { return '<Cell><Data ss:Type="' + (typeof c === 'number' && isFinite(c) ? 'Number' : 'String') + '">' + escH(c) + '</Data></Cell>'; }).join('') + '</Row>'; });
        x += '</Table></Worksheet>';
      });
      return new Blob([x + '</Workbook>'], { type: 'application/xml;charset=utf-8' });
    }
    return new Blob([JSON.stringify({ generatedAt: new Date().toISOString(), title: title, sheets: sheets.map(function(sh) { return { sheetName: sh.name, headers: sh.headers, rows: sh.rows }; }) }, null, 2)], { type: 'application/json;charset=utf-8' });
  }

  function dlBlob(blob, fn) {
    var u = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = u; a.download = fn; document.body.appendChild(a); a.click();
    setTimeout(function() { URL.revokeObjectURL(u); a.remove(); }, 1500);
  }

  var EXT_MAP = { Xlsx:'xlsx', Xlsb:'xlsx', Xls:'xls', Csv:'csv', Tsv:'tsv', PipeTxt:'txt', Html:'html', Json:'json', Xml:'xml', Ods:'ods' };

  function enhanceExportModal(w) {
    if (!w || w.getAttribute('data-k96-raw') === '1') return;
    w.setAttribute('data-k96-raw', '1');

    var lvSel = w.querySelector('#kec170Lv');
    var pwEl = w.querySelector('#kec170Pw');
    var stEl = w.querySelector('#kec170St');
    var dlBtn = w.querySelector('#kec170Dl');
    var erEl = w.querySelector('#kec170EEr');
    var okEl = w.querySelector('#kec170EOk');
    if (!lvSel || !pwEl || !dlBtn) return;

    var rawOpt = document.createElement('option');
    rawOpt.value = 'COMPILED_RAW';
    rawOpt.textContent = '\u2605 Compiled Raw Data (Exact Data Compiler Headers + Bill No., EAN, Style, Size)';
    lvSel.insertBefore(rawOpt, lvSel.firstChild);

    var hdrBox = document.createElement('div');
    hdrBox.id = 'k96RawHdrBox';
    hdrBox.style.cssText = 'display:none;margin-bottom:10px;padding:10px 12px;background:#ffffff;border:1.5px solid #818cf8;border-radius:10px;';
    var pwParent = pwEl.closest('.kec170-box');
    if (pwParent && pwParent.parentElement) {
      pwParent.parentElement.insertBefore(hdrBox, pwParent);
    }

    var presets = loadPresets();
    var rawState = { loading: false, items: [], allHeaders: [], selectedHeaders: [], built: null, loadSeq: 0, missingIndex: false };

    function readModalOptions() {
      var gc = function(n) { return Array.from(w.querySelectorAll('input[name="' + n + '"]:checked')).map(function(c) { return c.value; }); };
      return {
        mode: (w.querySelector('#kec170Md') || {}).value || 'SingleCombined',
        fmt: (w.querySelector('#kec170Fm') || {}).value || 'Xlsx',
        types: gc('kT'),
        brands: gc('kB'),
        periods: gc('kP'),
        level: lvSel.value,
        mgr: (w.querySelector('#kec170Mg') || {}).value || '',
        party: (w.querySelector('#kec170Pt') || {}).value || '',
        sub: !!(w.querySelector('#kec170Sub') || {}).checked
      };
    }

    function computeSelectedHeaders(allHeaders) {
      if (!allHeaders.length) return [];
      if (Array.isArray(presets.selectedCols) && presets.selectedCols.length) {
        var keep = allHeaders.filter(function(h) { return presets.selectedCols.indexOf(h) !== -1; });
        if (keep.length) return keep;
      }
      return allHeaders.slice();
    }

    function renderHeaderPicker() {
      if (lvSel.value !== 'COMPILED_RAW') { hdrBox.style.display = 'none'; return; }
      hdrBox.style.display = 'block';
      var o = readModalOptions();
      var fixedMode = (o.mode === 'EanWise2Sheet' || o.mode === 'WorkingReport');
      if (rawState.loading) {
        hdrBox.innerHTML = '<div style="font-size:12px;font-weight:800;color:#4338ca;">\u23F3 Loading Compiled Raw Data shards on-demand...</div>';
        return;
      }
      if (rawState.missingIndex) {
        hdrBox.innerHTML =
          '<div style="font-size:12px;font-weight:800;color:#b45309;background:#fffbeb;border:1px solid #fcd34d;padding:8px 10px;border-radius:8px;">' +
            '\u26A0\uFE0F Compiled Raw shards abhi GitHub par sync nahi hue hain. Office PC par updated Data Compiler Pro (v2.5.31+) se 1 baar <b>Push Live Data</b> chalayein - uske baad Bill No., Bill Date, EAN, Style Code, Size aur saare exact headers yahan automatic mil jayenge.' +
          '</div>';
        return;
      }
      if (!rawState.allHeaders.length) {
        hdrBox.innerHTML = '<div style="font-size:11.5px;font-weight:700;color:#64748b;">Selected Brand / Data Type / Month ke liye koi Compiled Raw shard nahi mila.</div>';
        return;
      }
      if (fixedMode) {
        hdrBox.innerHTML =
          '<div style="font-size:11.5px;font-weight:800;color:#4338ca;">' +
            '\u2705 ' + escH(o.mode === 'EanWise2Sheet' ? 'EAN WISE (2 Sheets: Sales 22 Headers + SOH 17 Headers)' : 'WORKING REPORT (21 Exact Headers)') +
            ' auto-mapped from ' + rawState.allHeaders.length + ' Data Compiler columns (Bill No., EAN, Style, Size, MRP, Dis, Offer, EOSS/FRES).' +
          '</div>';
        return;
      }
      var selSet = {};
      rawState.selectedHeaders.forEach(function(h) { selSet[h] = true; });
      hdrBox.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:7px;">' +
          '<div style="font-size:11.5px;font-weight:900;color:#312e81;">\uD83D\uDCCB Data Compiler Compiled Headers (' + rawState.selectedHeaders.length + '/' + rawState.allHeaders.length + ' Selected \u2022 Auto-Saved)</div>' +
          '<div style="display:flex;gap:5px;">' +
            '<button type="button" id="k96HdrAll" class="kec170-btn gh sm">Select All</button>' +
            '<button type="button" id="k96HdrNone" class="kec170-btn gh sm">Clear</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:5px;max-height:110px;overflow:auto;">' +
          rawState.allHeaders.map(function(h) {
            var on = !!selSet[h];
            return '<label style="display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:6px;border:1px solid ' + (on ? '#6366f1' : '#cbd5e1') + ';background:' + (on ? '#eef2ff' : '#f8fafc') + ';font-size:11px;font-weight:700;cursor:pointer;">' +
              '<input type="checkbox" class="k96-hchk" value="' + escH(h) + '"' + (on ? ' checked' : '') + ' style="margin:0;accent-color:#4f46e5;">' + escH(h) +
            '</label>';
          }).join('') +
        '</div>';

      var btnAll = hdrBox.querySelector('#k96HdrAll');
      var btnNone = hdrBox.querySelector('#k96HdrNone');
      if (btnAll) btnAll.onclick = function() {
        rawState.selectedHeaders = rawState.allHeaders.slice();
        presets.selectedCols = rawState.selectedHeaders.slice();
        savePresets(presets);
        renderHeaderPicker();
        renderRawPreview();
      };
      if (btnNone) btnNone.onclick = function() {
        rawState.selectedHeaders = [];
        presets.selectedCols = [];
        savePresets(presets);
        renderHeaderPicker();
        renderRawPreview();
      };
      hdrBox.querySelectorAll('.k96-hchk').forEach(function(cb) {
        cb.onchange = function() {
          rawState.selectedHeaders = Array.from(hdrBox.querySelectorAll('.k96-hchk:checked')).map(function(x) { return x.value; });
          presets.selectedCols = rawState.selectedHeaders.slice();
          savePresets(presets);
          renderHeaderPicker();
          renderRawPreview();
        };
      });
    }

    function renderRawPreview() {
      if (lvSel.value !== 'COMPILED_RAW') return;
      var o = readModalOptions();
      if (rawState.loading) {
        pwEl.innerHTML = '<div style="padding:18px;text-align:center;color:#4338ca;font-size:12px;font-weight:800;">\u23F3 Fetching Compiled Raw Excel data...</div>';
        return;
      }
      if (rawState.missingIndex || !rawState.items.length) {
        if (stEl) stEl.innerHTML = '<span class="kec170-bdg">Compiled Raw: 0 Rows</span>';
        pwEl.innerHTML = '<div style="padding:16px;text-align:center;color:#64748b;font-size:12px;font-weight:700;">' +
          (rawState.missingIndex ? 'Compiled Raw data abhi push nahi hua hai (v2.5.31 se Push Live Data karein).' : 'Selected filters ke liye 0 compiled rows mili.') +
        '</div>';
        rawState.built = { sheets: [], totalRows: 0 };
        return;
      }
      var colsToUse = rawState.selectedHeaders.length ? rawState.selectedHeaders : rawState.allHeaders;
      var built = buildRawSheetsForMode(o, rawState.items, colsToUse);
      rawState.built = built;
      var totQtyR = 0, totNetR = 0;
      for (var ri = 0; ri < rawState.items.length; ri++) {
        var rObj = rawState.items[ri].row || {};
        totQtyR += parseNum(rObj.Qty || rObj.QTY || rObj.Quantity || 0);
        totNetR += parseNum(rObj.SALEVAL || rObj.NetAmount || rObj.NETAMOUNT || rObj.GSV || 0);
      }
      if (stEl) {
        stEl.innerHTML =
          '<span class="kec170-bdg">\uD83D\uDCD1 Sheets: ' + built.sheets.length + '</span>' +
          '<span class="kec170-bdg grn">\uD83D\uDCCB Compiled Rows: ' + built.totalRows.toLocaleString('en-IN') + '</span>' +
          '<span class="kec170-bdg pur">Total Qty: ' + Math.round(totQtyR).toLocaleString('en-IN') + '</span>' +
          (totNetR ? '<span class="kec170-bdg grn">Net: \u20B9' + Math.round(totNetR).toLocaleString('en-IN') + '</span>' : '') +
          '<span class="kec170-bdg amb">\uD83D\uDCCA Headers: ' + (built.sheets[0] ? built.sheets[0].headers.length : 0) + '</span>';
      }
      var s0 = built.sheets[0];
      if (!s0 || !s0.rows.length) {
        pwEl.innerHTML = '<div style="padding:16px;text-align:center;color:#64748b;font-size:12px;font-weight:700;">No rows in preview sheet.</div>';
        return;
      }
      pwEl.innerHTML =
        '<table class="kec170-tbl"><thead><tr>' +
          s0.headers.map(function(h) { return '<th>' + escH(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' +
          s0.rows.slice(0, 50).map(function(r) {
            return '<tr>' + r.map(function(c) { return '<td>' + escH(c) + '</td>'; }).join('') + '</tr>';
          }).join('') +
        '</tbody></table>';
    }

    async function refreshCompiledRaw() {
      if (lvSel.value !== 'COMPILED_RAW') {
        hdrBox.style.display = 'none';
        return;
      }
      var seq = ++rawState.loadSeq;
      var o = readModalOptions();
      rawState.loading = true;
      renderHeaderPicker();
      renderRawPreview();
      try {
        var res = await loadCompiledRawItems(o, function(msg) {
          if (seq === rawState.loadSeq && pwEl) {
            pwEl.innerHTML = '<div style="padding:18px;text-align:center;color:#4338ca;font-size:12px;font-weight:800;">\u23F3 ' + escH(msg) + '</div>';
          }
        });
        if (seq !== rawState.loadSeq) return;
        rawState.loading = false;
        rawState.missingIndex = !!res.missingIndex;
        rawState.items = res.items || [];
        rawState.allHeaders = res.allHeaders || [];
        rawState.selectedHeaders = computeSelectedHeaders(rawState.allHeaders);
        renderHeaderPicker();
        renderRawPreview();
      } catch (e) {
        if (seq !== rawState.loadSeq) return;
        rawState.loading = false;
        rawState.items = [];
        renderHeaderPicker();
        pwEl.innerHTML = '<div style="padding:16px;text-align:center;color:#b91c1c;font-size:12px;font-weight:700;">Load Error: ' + escH(e.message || String(e)) + '</div>';
      }
    }

    w.addEventListener('change', function(ev) {
      if (ev.target && ev.target.classList && ev.target.classList.contains('k96-hchk')) return;
      if (lvSel.value === 'COMPILED_RAW') {
        setTimeout(refreshCompiledRaw, 15);
      } else {
        hdrBox.style.display = 'none';
      }
    });
    var ptInp = w.querySelector('#kec170Pt');
    if (ptInp) ptInp.addEventListener('input', function() {
      if (lvSel.value === 'COMPILED_RAW') setTimeout(refreshCompiledRaw, 80);
    });

    dlBtn.addEventListener('click', async function(ev) {
      if (lvSel.value !== 'COMPILED_RAW') return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      if (erEl) erEl.style.display = 'none';
      if (okEl) okEl.style.display = 'none';
      if (rawState.loading) return;
      if (!rawState.built) await refreshCompiledRaw();
      var o = readModalOptions();
      var b = rawState.built;
      if (!b || !b.sheets.length || !b.totalRows) {
        if (erEl) { erEl.textContent = 'Compiled Raw export ke liye kam se kam 1 row honi chahiye.'; erEl.style.display = 'block'; }
        return;
      }
      var ext = EXT_MAP[o.fmt] || 'xlsx';
      var bn = 'KRITO_COMPILED_' + (o.types.length === 1 ? o.types[0] : 'MULTI') + '_' + (o.brands.length === 1 ? o.brands[0].replace(/\s+/g, '_') : 'MULTI') + '_' + (o.periods.length === 1 ? o.periods[0].replace(/[:\s]+/g, '_') : 'MULTI') + '_' + new Date().toISOString().slice(0, 10);
      dlBtn.disabled = true;
      var oldTxt = dlBtn.textContent;
      dlBtn.textContent = '\u23F3 Building Compiled Excel...';
      try {
        if (o.mode === 'SeparatePartyFiles') {
          var JSZip = await ensureZip(), zip = new JSZip();
          for (var i = 0; i < b.sheets.length; i++) {
            var sh = b.sheets[i], pb = await makeBlobRaw([sh], o.fmt, sh.name, o.sub);
            var sf = (sh.raw || sh.name).replace(/[^A-Za-z0-9_\- ]+/g, '_').trim().slice(0, 60) || ('Party_' + (i + 1));
            zip.file(sf + '.' + ext, pb);
          }
          dlBlob(await zip.generateAsync({ type: 'blob' }), bn + '_Party_Files.zip');
          if (okEl) { okEl.textContent = '\u2705 Compiled Party ZIP Downloaded (' + b.sheets.length + ' files .' + ext + ', ' + b.totalRows.toLocaleString('en-IN') + ' rows)!'; okEl.style.display = 'block'; }
        } else {
          dlBlob(await makeBlobRaw(b.sheets, o.fmt, bn, o.sub), bn + '.' + ext);
          if (okEl) { okEl.textContent = '\u2705 Compiled File Downloaded: ' + bn + '.' + ext + ' (' + b.sheets.length + ' sheet(s), ' + b.totalRows.toLocaleString('en-IN') + ' rows)!'; okEl.style.display = 'block'; }
        }
      } catch (e) {
        if (erEl) { erEl.textContent = 'Compiled Export Error: ' + (e.message || String(e)); erEl.style.display = 'block'; }
      } finally {
        dlBtn.disabled = false;
        dlBtn.textContent = oldTxt;
      }
    }, true);

    fetchRawIndex(false).then(function(idx) {
      if (idx && !idx.missing && idx.entries && idx.entries.length > 0 && document.body.contains(w)) {
        lvSel.value = 'COMPILED_RAW';
        w.querySelectorAll('[data-sumopt="1"]').forEach(function(el) { el.style.display = 'none'; });
        refreshCompiledRaw();
      }
    });
  }

  var obs = new MutationObserver(function() {
    var m = document.getElementById('kec170Exp');
    if (m && m.getAttribute('data-k96-raw') !== '1') enhanceExportModal(m);
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
