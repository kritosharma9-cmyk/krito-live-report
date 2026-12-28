
/* ===== BLOCK S026_installBaStaffDailySalePortalAndStoreV1641B ===== */
(function installBaStaffDailySalePortalAndStoreV1641B() {

  if (window._kritoBaPortalV1641BInstalled) return;
  window._kritoBaPortalV1641BInstalled = true;

  // =========================================================================
  // 1. SHARED FIREBASE FIRESTORE REST STORE ("krito_ba_sales")
  // =========================================================================
  var FS_PROJECT = 'krito-8feb5';
  var FS_COLLECTION = 'krito_ba_sales';
  var FS_BASE_URL = 'https://firestore.googleapis.com/v1/projects/' + FS_PROJECT + '/databases/(default)/documents/' + FS_COLLECTION;
  var LS_BA_CACHE_KEY = 'krito_ba_sales_cache_v1641';
  var LS_BA_PROFILE_PREFIX = 'krito_ba_profile_v1641__';

  var MON_SHORT = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  function escBa(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function normBaKey(s) {
    return String(s || '').trim().toUpperCase().replace(/\s+/g, ' ');
  }

  function slugForDocId(s) {
    return String(s || '').trim().toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 60) || 'UNIT';
  }

  function slugForUrl(s) {
    return String(s || '').trim().replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70) || 'UNIT';
  }

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }

  function getTodayIso() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function isoToMonthAndFy(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return { monthKey: '', fyKey: '', dmy: iso || '' };
    var y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    var monKey = (MON_SHORT[mo] || 'JAN') + '-' + y;
    var sy = (mo <= 3) ? (y - 1) : y;
    var fyKey = sy + '-' + String((sy + 1) % 100).padStart(2, '0');
    return { monthKey: monKey, fyKey: fyKey, dmy: pad2(d) + '/' + pad2(mo) + '/' + y };
  }

  function parseNumBa(v) {
    var n = parseFloat(String(v == null ? '0' : v).replace(/[₹,\sA-Za-z]/g, ''));
    return isNaN(n) ? 0 : n;
  }

  function toFsFields(obj) {
    var fields = {};
    Object.keys(obj).forEach(function(k) {
      var v = obj[k];
      if (v === null || v === undefined) {
        fields[k] = { stringValue: '' };
      } else if (typeof v === 'number' && isFinite(v)) {
        if (Number.isInteger(v)) fields[k] = { integerValue: String(v) };
        else fields[k] = { doubleValue: v };
      } else if (typeof v === 'boolean') {
        fields[k] = { booleanValue: v };
      } else {
        fields[k] = { stringValue: String(v) };
      }
    });
    return fields;
  }

  function fromFsDoc(doc) {
    if (!doc || !doc.fields) return null;
    var out = {};
    var nameParts = String(doc.name || '').split('/');
    out._docId = nameParts[nameParts.length - 1] || '';
    Object.keys(doc.fields).forEach(function(k) {
      var fv = doc.fields[k];
      if (!fv) { out[k] = ''; return; }
      if ('stringValue' in fv) out[k] = fv.stringValue;
      else if ('integerValue' in fv) out[k] = Number(fv.integerValue);
      else if ('doubleValue' in fv) out[k] = Number(fv.doubleValue);
      else if ('booleanValue' in fv) out[k] = !!fv.booleanValue;
      else out[k] = '';
    });
    return out;
  }

  function loadLocalCache() {
    try {
      var arr = JSON.parse(localStorage.getItem(LS_BA_CACHE_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveLocalCache(arr) {
    try { localStorage.setItem(LS_BA_CACHE_KEY, JSON.stringify(arr || [])); } catch (e) {}
  }

  var BA_STORE = {
    entries: loadLocalCache(),
    loadedFromCloud: false,
    lastSyncMs: 0,
    lastError: '',
    permissionDenied: false,

    getFirestoreRuleText: function() {
      return 'match /krito_ba_sales/{docId} {\n  allow read, create, update: if true;\n  allow delete: if request.auth != null;\n}';
    },

    copyFirestoreRule: function() {
      var txt = BA_STORE.getFirestoreRuleText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt);
        alert('✅ Firestore Rule Copied!\nFirebase Console -> Firestore Database -> Rules mein paste karke Publish kar dein.');
      } else {
        prompt('Copy Firestore Rule for krito_ba_sales:', txt);
      }
    },

    buildBaShareUrl: function(brand, party, unit) {
      var base = window.location.origin + window.location.pathname;
      var unitSlug = slugForUrl(unit || party);
      return base +
        '?ba=1' +
        '&unit_name=' + encodeURIComponent(unitSlug) +
        '&brand=' + encodeURIComponent(brand || 'ARROW') +
        '&party=' + encodeURIComponent(party || unit || '') +
        '&unit=' + encodeURIComponent(unit || party || '');
    },

    fetchAll: async function(force) {
      if (!force && BA_STORE.loadedFromCloud && (Date.now() - BA_STORE.lastSyncMs) < 15000) {
        return BA_STORE.entries;
      }
      BA_STORE.lastError = '';
      BA_STORE.permissionDenied = false;
      try {
        var allDocs = [];
        var pageToken = '';
        for (var p = 0; p < 6; p++) {
          var url = FS_BASE_URL + '?pageSize=300' + (pageToken ? ('&pageToken=' + encodeURIComponent(pageToken)) : '');
          var res = await fetch(url, { cache: 'no-store' });
          if (res.status === 403 || res.status === 401) {
            BA_STORE.permissionDenied = true;
            BA_STORE.lastError = 'Firebase Firestore permission needed for krito_ba_sales';
            return BA_STORE.entries;
          }
          if (!res.ok) {
            BA_STORE.lastError = 'Sync HTTP ' + res.status;
            return BA_STORE.entries;
          }
          var data = await res.json();
          if (Array.isArray(data.documents)) {
            for (var i = 0; i < data.documents.length; i++) {
              var parsed = fromFsDoc(data.documents[i]);
              if (parsed) allDocs.push(parsed);
            }
          }
          if (!data.nextPageToken) break;
          pageToken = data.nextPageToken;
        }
        var cloudById = {};
        allDocs.forEach(function(d) { if (d._docId) cloudById[d._docId] = d; });
        loadLocalCache().forEach(function(loc) {
          if (loc && loc._docId && !cloudById[loc._docId] && loc._localOnly) {
            allDocs.push(loc);
          }
        });
        BA_STORE.entries = allDocs;
        BA_STORE.loadedFromCloud = true;
        BA_STORE.lastSyncMs = Date.now();
        saveLocalCache(allDocs);
        return BA_STORE.entries;
      } catch (err) {
        BA_STORE.lastError = err && err.message ? err.message : 'Network error';
        return BA_STORE.entries;
      }
    },

    saveEntry: async function(entryObj) {
      var brandUp = normBaKey(entryObj.brand || 'ARROW');
      var partyUp = normBaKey(entryObj.party || entryObj.unit || '');
      var unitUp = normBaKey(entryObj.unit || entryObj.party || '');
      var dateIso = String(entryObj.dateIso || getTodayIso()).trim();
      var dInfo = isoToMonthAndFy(dateIso);
      var docId = slugForDocId(brandUp) + '__' + slugForDocId(unitUp) + '__' + dateIso;

      var cleanRec = {
        brand: brandUp,
        party: partyUp,
        unit: unitUp,
        unitDisplay: String(entryObj.unitDisplay || entryObj.unit || '').trim(),
        dateIso: dateIso,
        monthKey: dInfo.monthKey,
        fyKey: dInfo.fyKey,
        dayQty: Math.round(parseNumBa(entryObj.dayQty)),
        daySale: Math.round(parseNumBa(entryObj.daySale)),
        monthTarget: String(entryObj.monthTarget || '').trim(),
        lySale: String(entryObj.lySale || '').trim(),
        soh: String(entryObj.soh || '').trim(),
        compJson: String(entryObj.compJson || '[]'),
        staffName: String(entryObj.staffName || '').trim(),
        empCode: String(entryObj.empCode || '').trim(),
        updatedAtMs: Date.now()
      };

      var localCopy = Object.assign({ _docId: docId }, cleanRec);
      var syncedCloud = false;
      BA_STORE.lastError = '';
      BA_STORE.permissionDenied = false;

      try {
        var patchUrl = FS_BASE_URL + '/' + encodeURIComponent(docId);
        var res = await fetch(patchUrl, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: toFsFields(cleanRec) })
        });
        if (res.status === 403 || res.status === 401) {
          BA_STORE.permissionDenied = true;
          BA_STORE.lastError = 'Firestore Rule required for krito_ba_sales';
          localCopy._localOnly = true;
        } else if (res.ok) {
          syncedCloud = true;
        } else {
          BA_STORE.lastError = 'Save HTTP ' + res.status;
          localCopy._localOnly = true;
        }
      } catch (err) {
        BA_STORE.lastError = err && err.message ? err.message : 'Offline save only';
        localCopy._localOnly = true;
      }

      var list = BA_STORE.entries.filter(function(x) { return x && x._docId !== docId; });
      list.push(localCopy);
      BA_STORE.entries = list;
      saveLocalCache(list);
      return { ok: syncedCloud, localSaved: true, record: localCopy, permissionDenied: BA_STORE.permissionDenied, error: BA_STORE.lastError };
    }
  };
  window._kritoBaStoreV1641 = BA_STORE;

  // =========================================================================
  // 2. DETECT BA STAFF PORTAL MODE (?ba=1 IN URL)
  // =========================================================================
  var urlParams = new URLSearchParams(window.location.search || '');
  var isBaPortalMode = (urlParams.get('ba') === '1' || urlParams.has('ba_unit'));
  if (!isBaPortalMode) return;

  // =========================================================================
  // 3. BA STAFF DAILY SALE ENTRY & LIVE WHATSAPP MESSAGE PREVIEW PORTAL
  // =========================================================================
  var initBrand = String(urlParams.get('brand') || 'ARROW').trim().toUpperCase();
  var initUnit  = String(urlParams.get('unit') || urlParams.get('ba_unit') || urlParams.get('unit_name') || '').trim();
  var initParty = String(urlParams.get('party') || initUnit).trim();

  var DEFAULT_COMPS = [
    { name: 'Blackberrys', val: '' },
    { name: 'Louis Philippe', val: '' },
    { name: 'Van Heusen', val: '' },
    { name: 'Park Avenue', val: '' }
  ];

  var portalCss = [
    'html,body{margin:0;padding:0;background:#0f172a;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#0f172a;}',
    'body > *:not(#kritoBaPortalRootV1641){display:none !important;}',
    '#kritoBaPortalRootV1641{display:block !important;min-height:100vh;background:linear-gradient(160deg,#0f172a 0%,#1e293b 45%,#f1f5f9 45%,#f1f5f9 100%);padding:14px 12px 40px 12px;box-sizing:border-box;}',
    '.ba-shell{max-width:1180px;margin:0 auto;display:flex;flex-direction:column;gap:14px;}',
    '.ba-topbar{background:#0f172a;border:1.5px solid #334155;border-radius:14px;padding:14px 18px;color:#ffffff;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 8px 24px rgba(0,0,0,0.28);}',
    '.ba-title{font-size:18px;font-weight:900;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
    '.ba-badge{display:inline-block;padding:2px 9px;border-radius:99px;font-size:11px;font-weight:800;}',
    '.ba-badge-brand{background:#4f46e5;color:#ffffff;}',
    '.ba-badge-tert{background:#10b981;color:#ffffff;}',
    '.ba-stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;}',
    '.ba-stat-card{background:#1e293b;border:1px solid #334155;border-radius:12px;padding:11px 14px;color:#ffffff;}',
    '.ba-stat-lbl{font-size:10px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.4px;}',
    '.ba-stat-val{font-size:19px;font-weight:900;margin-top:3px;color:#38bdf8;}',
    '.ba-stat-sub{font-size:11px;color:#cbd5e1;font-weight:700;margin-top:2px;}',
    '.ba-main-grid{display:grid;grid-template-columns:1.25fr 0.95fr;gap:14px;align-items:start;}',
    '@media (max-width:900px){.ba-main-grid{grid-template-columns:1fr;}}',
    '.ba-card{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:14px;padding:16px;box-shadow:0 4px 16px rgba(15,23,42,0.08);}',
    '.ba-sec-title{font-size:13px;font-weight:900;color:#1e293b;margin:0 0 10px 0;padding-bottom:6px;border-bottom:1.5px dashed #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px;}',
    '.ba-fgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;}',
    '@media (max-width:540px){.ba-fgrid{grid-template-columns:1fr;}}',
    '.ba-field{display:flex;flex-direction:column;gap:4px;}',
    '.ba-field label{font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;}',
    '.ba-field input{padding:9px 11px;border-radius:8px;border:1.5px solid #cbd5e1;font-size:13.5px;font-weight:700;color:#0f172a;background:#f8fafc;outline:none;box-sizing:border-box;width:100%;}',
    '.ba-field input:focus{border-color:#4f46e5;background:#ffffff;box-shadow:0 0 0 3px rgba(79,70,229,0.14);}',
    '.ba-field input.is-highlight{border-color:#10b981;background:#ecfdf5;}',
    '.ba-comp-row{display:grid;grid-template-columns:1.1fr 1fr 32px;gap:6px;margin-bottom:6px;align-items:center;}',
    '.ba-comp-row input{padding:7px 9px;border-radius:7px;border:1.5px solid #cbd5e1;font-size:12.5px;font-weight:700;background:#f8fafc;width:100%;box-sizing:border-box;}',
    '.ba-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:10px 14px;border-radius:9px;border:none;font-size:13px;font-weight:800;cursor:pointer;transition:0.15s;}',
    '.ba-btn-save{background:linear-gradient(135deg,#4f46e5,#4338ca);color:#ffffff;width:100%;box-shadow:0 4px 12px rgba(79,70,229,0.3);}',
    '.ba-btn-wa{background:linear-gradient(135deg,#16a34a,#15803d);color:#ffffff;flex:1;box-shadow:0 4px 12px rgba(22,163,74,0.28);}',
    '.ba-btn-copy{background:#0284c7;color:#ffffff;flex:1;}',
    '.ba-btn-sm{padding:5px 10px;font-size:11px;border-radius:7px;background:#eef2ff;color:#4338ca;border:1px solid #c7d2fe;font-weight:800;cursor:pointer;}',
    '.ba-wa-box{background:#e5ddd5;border-radius:12px;padding:12px;border:1.5px solid #cbd5e1;}',
    '.ba-wa-bubble{background:#dcf8c6;border-radius:10px;padding:12px 14px;font-family:"Segoe UI",Roboto,sans-serif;font-size:13px;line-height:1.48;color:#111827;white-space:pre-wrap;word-break:break-word;box-shadow:0 1px 2px rgba(0,0,0,0.12);border:1px solid #bbf7d0;}',
    '.ba-status{padding:9px 12px;border-radius:8px;font-size:12px;font-weight:800;margin-top:8px;display:none;}',
    '.ba-status.ok{display:block;background:#dcfce7;color:#166534;border:1px solid #86efac;}',
    '.ba-status.warn{display:block;background:#fef3c7;color:#92400e;border:1px solid #f59e0b;}',
    '.ba-hist-tbl{width:100%;border-collapse:collapse;font-size:12px;}',
    '.ba-hist-tbl th{background:#f1f5f9;color:#334155;padding:7px 9px;text-align:left;font-weight:800;border-bottom:2px solid #cbd5e1;white-space:nowrap;}',
    '.ba-hist-tbl td{padding:6px 9px;border-bottom:1px solid #e2e8f0;white-space:nowrap;}',
    '.ba-hist-tbl tr:hover td{background:#f8fafc;cursor:pointer;}'
  ].join('\n');

  var pStyle = document.createElement('style');
  pStyle.id = 'kritoBaPortalCssV1641B';
  pStyle.textContent = portalCss;
  document.head.appendChild(pStyle);

  var root = document.getElementById('kritoBaPortalRootV1641');
  if (!root) {
    root = document.createElement('div');
    root.id = 'kritoBaPortalRootV1641';
    document.body.appendChild(root);
  }

  var profileKey = LS_BA_PROFILE_PREFIX + slugForDocId(initBrand) + '__' + slugForDocId(initUnit);
  var savedProfile = {};
  try { savedProfile = JSON.parse(localStorage.getItem(profileKey) || '{}') || {}; } catch (e) { savedProfile = {}; }

  var FORM = {
    brand: initBrand,
    party: initParty,
    unitDisplay: savedProfile.unitDisplay || initUnit || initParty,
    staffName: savedProfile.staffName || '',
    empCode: savedProfile.empCode || '',
    dateIso: getTodayIso(),
    monthTarget: savedProfile.monthTarget || '',
    lySale: savedProfile.lySale || '',
    daySale: '',
    dayQty: '',
    mtdSaleOverride: '',
    mtdQtyOverride: '',
    soh: savedProfile.soh || '',
    comps: (Array.isArray(savedProfile.comps) && savedProfile.comps.length > 0)
      ? savedProfile.comps.map(function(c) { return { name: c.name || '', val: c.val || '' }; })
      : DEFAULT_COMPS.map(function(c) { return { name: c.name, val: c.val }; })
  };

  var LIVE_JSON_CACHE = null;

  function saveProfileLocal() {
    try {
      localStorage.setItem(profileKey, JSON.stringify({
        unitDisplay: FORM.unitDisplay,
        staffName: FORM.staffName,
        empCode: FORM.empCode,
        monthTarget: FORM.monthTarget,
        lySale: FORM.lySale,
        soh: FORM.soh,
        comps: FORM.comps
      }));
    } catch (e) {}
  }

  function getUnitEntriesForStore() {
    var bUp = normBaKey(FORM.brand);
    var uUp = normBaKey(initUnit || FORM.unitDisplay);
    return (BA_STORE.entries || []).filter(function(e) {
      return e && normBaKey(e.brand) === bUp && normBaKey(e.unit) === uUp;
    }).sort(function(a, b) { return String(b.dateIso || '').localeCompare(String(a.dateIso || '')); });
  }

  function computeAutoMtdAndFy() {
    var dInfo = isoToMonthAndFy(FORM.dateIso);
    var list = getUnitEntriesForStore();
    var otherMtdSale = 0, otherMtdQty = 0;
    var otherFySale = 0, otherFyQty = 0;

    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (!r || r.dateIso === FORM.dateIso) continue;
      var rInfo = isoToMonthAndFy(r.dateIso);
      if (rInfo.monthKey === dInfo.monthKey && r.dateIso <= FORM.dateIso) {
        otherMtdSale += parseNumBa(r.daySale);
        otherMtdQty += parseNumBa(r.dayQty);
      }
      if (rInfo.fyKey === dInfo.fyKey) {
        otherFySale += parseNumBa(r.daySale);
        otherFyQty += parseNumBa(r.dayQty);
      }
    }

    var curDaySale = parseNumBa(FORM.daySale);
    var curDayQty = parseNumBa(FORM.dayQty);

    return {
      monthKey: dInfo.monthKey,
      fyKey: dInfo.fyKey,
      dmy: dInfo.dmy,
      autoMtdSale: Math.round(otherMtdSale + curDaySale),
      autoMtdQty: Math.round(otherMtdQty + curDayQty),
      fySale: Math.round(otherFySale + curDaySale),
      fyQty: Math.round(otherFyQty + curDayQty)
    };
  }

  function autoFillFromLiveDataJson(payload) {
    if (!payload || !payload.datasets) return;
    var dInfo = isoToMonthAndFy(FORM.dateIso);
    var bUp = normBaKey(FORM.brand);
    var uUp = normBaKey(initUnit || FORM.unitDisplay);
    var pUp = normBaKey(FORM.party);

    function findUnitMetricsInDataset(typeKey, periodKey) {
      var pObj = payload.datasets[typeKey] && payload.datasets[typeKey][bUp] && payload.datasets[typeKey][bUp][periodKey];
      if (!pObj || !Array.isArray(pObj.stores)) return null;
      for (var i = 0; i < pObj.stores.length; i++) {
        var st = pObj.stores[i];
        if (!st) continue;
        if (Array.isArray(st.subStores)) {
          for (var j = 0; j < st.subStores.length; j++) {
            var su = st.subStores[j];
            if (su && normBaKey(su.store) === uUp) return su;
          }
        }
        if (normBaKey(st.party) === uUp || normBaKey(st.party) === pUp) return st;
      }
      return null;
    }

    if (!FORM.soh) {
      var stkObj = findUnitMetricsInDataset('STOCK', dInfo.monthKey);
      if (!stkObj && payload.datasets.STOCK && payload.datasets.STOCK[bUp]) {
        var sMonths = Object.keys(payload.datasets.STOCK[bUp]).filter(function(k) { return /^[A-Z]{3}-\d{4}$/.test(k); }).sort().reverse();
        for (var si = 0; si < sMonths.length; si++) {
          stkObj = findUnitMetricsInDataset('STOCK', sMonths[si]);
          if (stkObj) break;
        }
      }
      if (stkObj && stkObj.qty) FORM.soh = String(Math.round(stkObj.qty));
    }

    if (!FORM.monthTarget) {
      var tgtObj = findUnitMetricsInDataset('TARGET_SHEET', dInfo.monthKey);
      if (tgtObj && (tgtObj.net || tgtObj.mrp)) FORM.monthTarget = String(Math.round(tgtObj.net || tgtObj.mrp));
    }

    if (!FORM.lySale && dInfo.monthKey) {
      var mm = dInfo.monthKey.match(/^([A-Z]{3})-(\d{4})$/);
      if (mm) {
        var lyKey = mm[1] + '-' + (parseInt(mm[2], 10) - 1);
        var lyObj = findUnitMetricsInDataset('TERTIARY', lyKey);
        if (lyObj && lyObj.net) FORM.lySale = String(Math.round(lyObj.net));
      }
    }
  }

  function loadDateIntoForm(iso) {
    FORM.dateIso = iso;
    FORM.mtdSaleOverride = '';
    FORM.mtdQtyOverride = '';
    var list = getUnitEntriesForStore();
    var match = list.find(function(e) { return e.dateIso === iso; });
    if (match) {
      FORM.daySale = String(match.daySale || '');
      FORM.dayQty = String(match.dayQty || '');
      if (match.monthTarget !== undefined && match.monthTarget !== '') FORM.monthTarget = String(match.monthTarget);
      if (match.lySale !== undefined && match.lySale !== '') FORM.lySale = String(match.lySale);
      if (match.soh !== undefined && match.soh !== '') FORM.soh = String(match.soh);
      if (match.staffName) FORM.staffName = match.staffName;
      if (match.empCode) FORM.empCode = match.empCode;
      if (match.compJson) {
        try {
          var parsedC = JSON.parse(match.compJson);
          if (Array.isArray(parsedC) && parsedC.length > 0) FORM.comps = parsedC;
        } catch (e) {}
      }
    } else {
      FORM.daySale = '';
      FORM.dayQty = '';
    }
    if (LIVE_JSON_CACHE) autoFillFromLiveDataJson(LIVE_JSON_CACHE);
  }

  function buildExactWhatsAppMessage() {
    var calc = computeAutoMtdAndFy();
    var mtdSaleDisp = FORM.mtdSaleOverride !== '' ? FORM.mtdSaleOverride : String(calc.autoMtdSale);
    var mtdQtyDisp  = FORM.mtdQtyOverride !== '' ? FORM.mtdQtyOverride : String(calc.autoMtdQty);

    var dayQtyRaw = String(FORM.dayQty || '').trim();
    var dayQtyNum = parseInt(dayQtyRaw, 10);
    var dayQtyStr = (dayQtyRaw !== '' && !isNaN(dayQtyNum) && dayQtyNum >= 0 && dayQtyNum < 10)
      ? ('0' + dayQtyNum + 'Pcs')
      : ((dayQtyRaw || '0') + 'Pcs');

    var sohClean = String(FORM.soh || '').trim();
    var sohStr = sohClean ? (sohClean.toLowerCase().indexOf('pcs') !== -1 ? sohClean : (sohClean + 'Pcs')) : '';

    var compLines = (FORM.comps || []).filter(function(c) { return c && String(c.name || '').trim() !== ''; }).map(function(c) {
      return '▪️ ' + String(c.name).trim() + ' - ' + String(c.val || '').trim();
    });

    var lines = [
      '*BRAND: ' + String(FORM.brand || 'ARROW').trim().toUpperCase() + '*',
      '🏬 *STORE: ' + String(FORM.unitDisplay || initUnit || '').trim() + '*',
      '🗓️ *DATE: ' + calc.dmy + '*',
      '',
      '👉 Month Target: ' + String(FORM.monthTarget || '').trim(),
      '👉 LY Sale: ' + String(FORM.lySale || '').trim(),
      '',
      '',
      "*📊 TODAY'S PERFORMANCE*",
      '▪️ Day Sale: ₹ ' + String(FORM.daySale || '0').trim(),
      '▪️ Day Qty:' + dayQtyStr,
      '',
      '*📈 MONTH TILL DATE (MTD)*',
      '▪️ MTD Sale: ₹ ' + mtdSaleDisp,
      '▪️ MTD Qty: ' + mtdQtyDisp,
      '▪️ SOH: ' + sohStr,
      '',
      '*⚔️ COMPETITION MTD:*'
    ].concat(compLines).concat([
      '',
      'Regards,',
      String(FORM.staffName || '').trim()
    ]);

    return lines.join('\n');
  }

  function updateLivePreviewOnly() {
    var calc = computeAutoMtdAndFy();
    var pre = document.getElementById('baWaPreviewBubble');
    if (pre) pre.textContent = buildExactWhatsAppMessage();

    var mtdSInp = document.getElementById('baInpMtdSale');
    if (mtdSInp && FORM.mtdSaleOverride === '') mtdSInp.value = String(calc.autoMtdSale);
    var mtdQInp = document.getElementById('baInpMtdQty');
    if (mtdQInp && FORM.mtdQtyOverride === '') mtdQInp.value = String(calc.autoMtdQty);

    var sDay = document.getElementById('baStatDay');
    if (sDay) sDay.innerHTML = '₹' + Math.round(parseNumBa(FORM.daySale)).toLocaleString('en-IN') + '<div class="ba-stat-sub">' + Math.round(parseNumBa(FORM.dayQty)) + ' Pcs (' + calc.dmy + ')</div>';
    var sMtd = document.getElementById('baStatMtd');
    var showMtdS = FORM.mtdSaleOverride !== '' ? parseNumBa(FORM.mtdSaleOverride) : calc.autoMtdSale;
    var showMtdQ = FORM.mtdQtyOverride !== '' ? parseNumBa(FORM.mtdQtyOverride) : calc.autoMtdQty;
    if (sMtd) sMtd.innerHTML = '₹' + Math.round(showMtdS).toLocaleString('en-IN') + '<div class="ba-stat-sub">' + Math.round(showMtdQ) + ' Pcs (' + calc.monthKey + ')</div>';
    var sFy = document.getElementById('baStatFy');
    if (sFy) sFy.innerHTML = '₹' + Math.round(calc.fySale).toLocaleString('en-IN') + '<div class="ba-stat-sub">' + Math.round(calc.fyQty) + ' Pcs (FY ' + calc.fyKey + ')</div>';
  }

  function renderBaPortal() {
    document.title = (FORM.unitDisplay || 'BA Sale') + ' — ' + FORM.brand + ' Daily Sale';
    var calc = computeAutoMtdAndFy();
    var mtdSaleVal = FORM.mtdSaleOverride !== '' ? FORM.mtdSaleOverride : String(calc.autoMtdSale);
    var mtdQtyVal  = FORM.mtdQtyOverride !== '' ? FORM.mtdQtyOverride : String(calc.autoMtdQty);
    var unitEntries = getUnitEntriesForStore();

    var compRowsHtml = FORM.comps.map(function(c, idx) {
      return '<div class="ba-comp-row">' +
        '<input type="text" data-ba-comp-name="' + idx + '" value="' + escBa(c.name) + '" placeholder="Brand Name">' +
        '<input type="text" data-ba-comp-val="' + idx + '" value="' + escBa(c.val) + '" placeholder="e.g. 24k or ₹ 11k">' +
        '<button type="button" data-ba-comp-del="' + idx + '" style="background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;border-radius:6px;height:32px;cursor:pointer;font-weight:900;">✖</button>' +
      '</div>';
    }).join('');

    var histRowsHtml = unitEntries.slice(0, 31).map(function(e) {
      var activeRow = (e.dateIso === FORM.dateIso) ? ' style="background:#eef2ff;font-weight:800;"' : '';
      return '<tr data-ba-pick-date="' + escBa(e.dateIso) + '"' + activeRow + '>' +
        '<td><b>' + escBa(isoToMonthAndFy(e.dateIso).dmy) + '</b></td>' +
        '<td>' + Math.round(parseNumBa(e.dayQty)) + ' Pcs</td>' +
        '<td style="color:#0284c7;font-weight:800;">₹' + Math.round(parseNumBa(e.daySale)).toLocaleString('en-IN') + '</td>' +
        '<td>' + escBa(e.staffName || '-') + (e.empCode ? (' (' + escBa(e.empCode) + ')') : '') + '</td>' +
        '<td><span style="font-size:10px;padding:2px 6px;border-radius:4px;background:' + (e._localOnly ? '#fef3c7;color:#92400e;' : '#dcfce7;color:#166534;') + 'font-weight:800;">' + (e._localOnly ? 'Local' : '☁️ Live') + '</span></td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="5" style="text-align:center;padding:16px;color:#64748b;font-weight:700;">Abhi koi daily entry save nahi hui hai. Upar aaj ki sale bharke Save karein.</td></tr>';

    var permBanner = BA_STORE.permissionDenied
      ? '<div style="background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;padding:9px 12px;border-radius:10px;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<span>⚠️ Admin Note: Live sync enable karne ke liye Firebase Console -> Firestore Rules mein <b>krito_ba_sales</b> rule publish karein.</span>' +
          '<button type="button" id="baCopyRuleBtn" class="ba-btn-sm" style="background:#d97706;color:#fff;border:none;">📋 Copy Firestore Rule</button>' +
        '</div>'
      : '';

    root.innerHTML =
      '<div class="ba-shell">' +
        '<div class="ba-topbar">' +
          '<div>' +
            '<div class="ba-title">' +
              '<span>🏬 ' + escBa(FORM.unitDisplay || initUnit) + '</span>' +
              '<span class="ba-badge ba-badge-brand">' + escBa(FORM.brand) + '</span>' +
              '<span class="ba-badge ba-badge-tert">🔥 TERTIARY BA PORTAL</span>' +
            '</div>' +
            '<div style="font-size:12px;color:#94a3b8;margin-top:3px;">Party: <b style="color:#e2e8f0;">' + escBa(FORM.party) + '</b> • Daily Sale Entry &amp; Auto WhatsApp Report</div>' +
          '</div>' +
          '<div style="font-size:11.5px;color:#cbd5e1;font-weight:700;">' + (BA_STORE.loadedFromCloud ? '🟢 Cloud Connected' : '🟡 Ready') + '</div>' +
        '</div>' +
        permBanner +
        '<div class="ba-stats-grid">' +
          '<div class="ba-stat-card"><div class="ba-stat-lbl">📊 Selected Day Sale</div><div class="ba-stat-val" id="baStatDay">₹' + Math.round(parseNumBa(FORM.daySale)).toLocaleString('en-IN') + '<div class="ba-stat-sub">' + Math.round(parseNumBa(FORM.dayQty)) + ' Pcs (' + calc.dmy + ')</div></div></div>' +
          '<div class="ba-stat-card"><div class="ba-stat-lbl">📈 Month Sale (MTD)</div><div class="ba-stat-val" style="color:#34d399;" id="baStatMtd">₹' + Math.round(parseNumBa(mtdSaleVal)).toLocaleString('en-IN') + '<div class="ba-stat-sub">' + Math.round(parseNumBa(mtdQtyVal)) + ' Pcs (' + calc.monthKey + ')</div></div></div>' +
          '<div class="ba-stat-card"><div class="ba-stat-lbl">🗓️ Year Sale (FY ' + escBa(calc.fyKey) + ')</div><div class="ba-stat-val" style="color:#fbbf24;" id="baStatFy">₹' + Math.round(calc.fySale).toLocaleString('en-IN') + '<div class="ba-stat-sub">' + Math.round(calc.fyQty) + ' Pcs (Auto Added)</div></div></div>' +
        '</div>' +
        '<div class="ba-main-grid">' +
          '<div class="ba-card">' +
            '<h3 class="ba-sec-title"><span>👤 Staff Profile &amp; Store Details (All Editable)</span></h3>' +
            '<div class="ba-fgrid">' +
              '<div class="ba-field"><label>Staff Name (Auto in Regards)</label><input type="text" id="baInpStaffName" value="' + escBa(FORM.staffName) + '" placeholder="Apna Naam Likhein"></div>' +
              '<div class="ba-field"><label>Emp Code</label><input type="text" id="baInpEmpCode" value="' + escBa(FORM.empCode) + '" placeholder="e.g. EMP102"></div>' +
              '<div class="ba-field"><label>Store / Unit Name</label><input type="text" id="baInpUnitDisp" value="' + escBa(FORM.unitDisplay) + '"></div>' +
              '<div class="ba-field"><label>Sale Date</label><input type="date" id="baInpDate" value="' + escBa(FORM.dateIso) + '"></div>' +
            '</div>' +
            '<h3 class="ba-sec-title"><span>📊 Today\'s Sale &amp; Targets (Auto-Fill + Editable)</span></h3>' +
            '<div class="ba-fgrid">' +
              '<div class="ba-field"><label>Day Sale (₹)</label><input type="number" id="baInpDaySale" class="is-highlight" value="' + escBa(FORM.daySale) + '" placeholder="e.g. 30177"></div>' +
              '<div class="ba-field"><label>Day Qty (Pcs)</label><input type="number" id="baInpDayQty" class="is-highlight" value="' + escBa(FORM.dayQty) + '" placeholder="e.g. 9"></div>' +
              '<div class="ba-field"><label>MTD Sale (₹ — Auto Sum / Editable)</label><input type="number" id="baInpMtdSale" value="' + escBa(mtdSaleVal) + '"></div>' +
              '<div class="ba-field"><label>MTD Qty (Auto Sum / Editable)</label><input type="number" id="baInpMtdQty" value="' + escBa(mtdQtyVal) + '"></div>' +
              '<div class="ba-field"><label>Month Target (₹)</label><input type="text" id="baInpTarget" value="' + escBa(FORM.monthTarget) + '" placeholder="e.g. 1259608"></div>' +
              '<div class="ba-field"><label>LY Sale (₹)</label><input type="text" id="baInpLySale" value="' + escBa(FORM.lySale) + '" placeholder="Optional"></div>' +
              '<div class="ba-field"><label>SOH (Pcs)</label><input type="text" id="baInpSoh" value="' + escBa(FORM.soh) + '" placeholder="e.g. 1229"></div>' +
              '<div class="ba-field"><label>Brand (Tertiary Only)</label><input type="text" id="baInpBrand" value="' + escBa(FORM.brand) + '"></div>' +
            '</div>' +
            '<h3 class="ba-sec-title"><span>⚔️ Competition MTD (Editable)</span><button type="button" id="baAddCompBtn" class="ba-btn-sm">➕ Add Brand</button></h3>' +
            '<div id="baCompListWrap">' + compRowsHtml + '</div>' +
            '<div style="margin-top:12px;">' +
              '<button type="button" id="baSaveEntryBtn" class="ba-btn ba-btn-save">💾 Save Today\'s Sale &amp; Sync to Live Dashboard</button>' +
              '<div id="baSaveStatusBox" class="ba-status"></div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:14px;">' +
            '<div class="ba-card">' +
              '<h3 class="ba-sec-title"><span>💬 Live WhatsApp Message Preview</span></h3>' +
              '<div class="ba-wa-box"><div class="ba-wa-bubble" id="baWaPreviewBubble">' + escBa(buildExactWhatsAppMessage()) + '</div></div>' +
              '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">' +
                '<button type="button" id="baCopyMsgBtn" class="ba-btn ba-btn-copy">📋 Copy Message</button>' +
                '<button type="button" id="baShareWaBtn" class="ba-btn ba-btn-wa">💬 Share on WhatsApp</button>' +
              '</div>' +
            '</div>' +
            '<div class="ba-card">' +
              '<h3 class="ba-sec-title"><span>📅 Saved Daily Entries (' + unitEntries.length + ' Days — Click Date to Edit)</span></h3>' +
              '<div style="max-height:260px;overflow:auto;">' +
                '<table class="ba-hist-tbl"><thead><tr><th>Date</th><th>Qty</th><th>Day Sale</th><th>Staff</th><th>Sync</th></tr></thead><tbody>' + histRowsHtml + '</tbody></table>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var bindInp = function(id, field, resetMtd) {
      var el = document.getElementById(id);
      if (!el) return;
      el.oninput = function() {
        FORM[field] = this.value;
        if (resetMtd) { FORM.mtdSaleOverride = ''; FORM.mtdQtyOverride = ''; }
        saveProfileLocal();
        updateLivePreviewOnly();
      };
    };
    bindInp('baInpStaffName', 'staffName', false);
    bindInp('baInpEmpCode', 'empCode', false);
    bindInp('baInpUnitDisp', 'unitDisplay', false);
    bindInp('baInpBrand', 'brand', false);
    bindInp('baInpDaySale', 'daySale', true);
    bindInp('baInpDayQty', 'dayQty', true);
    bindInp('baInpTarget', 'monthTarget', false);
    bindInp('baInpLySale', 'lySale', false);
    bindInp('baInpSoh', 'soh', false);

    var mtdSEl = document.getElementById('baInpMtdSale');
    if (mtdSEl) mtdSEl.oninput = function() { FORM.mtdSaleOverride = this.value; updateLivePreviewOnly(); };
    var mtdQEl = document.getElementById('baInpMtdQty');
    if (mtdQEl) mtdQEl.oninput = function() { FORM.mtdQtyOverride = this.value; updateLivePreviewOnly(); };

    var dtEl = document.getElementById('baInpDate');
    if (dtEl) dtEl.onchange = function() { loadDateIntoForm(this.value || getTodayIso()); renderBaPortal(); };

    var addComp = document.getElementById('baAddCompBtn');
    if (addComp) addComp.onclick = function() { FORM.comps.push({ name: '', val: '' }); saveProfileLocal(); renderBaPortal(); };

    var cRule = document.getElementById('baCopyRuleBtn');
    if (cRule) cRule.onclick = function() { BA_STORE.copyFirestoreRule(); };

    var saveBtn = document.getElementById('baSaveEntryBtn');
    if (saveBtn) saveBtn.onclick = async function() {
      if (!String(FORM.staffName || '').trim()) {
        alert('⚠️ Pehle Staff Name bhar dein!');
        document.getElementById('baInpStaffName').focus();
        return;
      }
      saveBtn.disabled = true;
      saveBtn.textContent = '⏳ Saving & Syncing...';
      saveProfileLocal();
      var res = await BA_STORE.saveEntry({
        brand: FORM.brand,
        party: FORM.party,
        unit: initUnit || FORM.unitDisplay,
        unitDisplay: FORM.unitDisplay,
        dateIso: FORM.dateIso,
        dayQty: FORM.dayQty,
        daySale: FORM.daySale,
        monthTarget: FORM.monthTarget,
        lySale: FORM.lySale,
        soh: FORM.soh,
        compJson: JSON.stringify(FORM.comps),
        staffName: FORM.staffName,
        empCode: FORM.empCode
      });
      renderBaPortal();
      var stBox = document.getElementById('baSaveStatusBox');
      if (stBox) {
        if (res.ok) {
          stBox.className = 'ba-status ok';
          stBox.textContent = '✅ Saved & Synced Live! Ab aap WhatsApp par share kar sakte hain.';
        } else {
          stBox.className = 'ba-status warn';
          stBox.textContent = '⚠️ Local saved (' + (res.error || 'Cloud rule pending') + '). WhatsApp message ready hai.';
        }
      }
    };

    var copyBtn = document.getElementById('baCopyMsgBtn');
    if (copyBtn) copyBtn.onclick = function() {
      var msg = buildExactWhatsAppMessage();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg);
        copyBtn.textContent = '✅ Copied!';
        setTimeout(function() { copyBtn.textContent = '📋 Copy Message'; }, 1800);
      } else {
        prompt('Copy Message:', msg);
      }
    };

    var waBtn = document.getElementById('baShareWaBtn');
    if (waBtn) waBtn.onclick = async function() {
      if (String(FORM.daySale || '').trim() !== '' || String(FORM.dayQty || '').trim() !== '') {
        saveProfileLocal();
        await BA_STORE.saveEntry({
          brand: FORM.brand, party: FORM.party, unit: initUnit || FORM.unitDisplay,
          unitDisplay: FORM.unitDisplay, dateIso: FORM.dateIso,
          dayQty: FORM.dayQty, daySale: FORM.daySale,
          monthTarget: FORM.monthTarget, lySale: FORM.lySale, soh: FORM.soh,
          compJson: JSON.stringify(FORM.comps), staffName: FORM.staffName, empCode: FORM.empCode
        });
      }
      var msg = buildExactWhatsAppMessage();
      window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
    };
  }

  root.addEventListener('input', function(ev) {
    var el = ev.target;
    if (!el) return;
    var cn = el.getAttribute('data-ba-comp-name');
    if (cn !== null) { FORM.comps[Number(cn)].name = el.value; saveProfileLocal(); updateLivePreviewOnly(); return; }
    var cv = el.getAttribute('data-ba-comp-val');
    if (cv !== null) { FORM.comps[Number(cv)].val = el.value; saveProfileLocal(); updateLivePreviewOnly(); }
  });

  root.addEventListener('click', function(ev) {
    var delBtn = ev.target && ev.target.closest ? ev.target.closest('[data-ba-comp-del]') : null;
    if (delBtn) {
      var idx = Number(delBtn.getAttribute('data-ba-comp-del'));
      FORM.comps.splice(idx, 1);
      saveProfileLocal();
      renderBaPortal();
      return;
    }
    var pickTr = ev.target && ev.target.closest ? ev.target.closest('[data-ba-pick-date]') : null;
    if (pickTr) {
      loadDateIntoForm(pickTr.getAttribute('data-ba-pick-date'));
      renderBaPortal();
    }
  });

  (async function bootBaPortal() {
    renderBaPortal();
    try {
      var liveRes = await fetch('live_data.json?_cb=' + Date.now(), { cache: 'no-store' });
      if (liveRes.ok) LIVE_JSON_CACHE = await liveRes.json();
    } catch (e) {}
    await BA_STORE.fetchAll(true);
    loadDateIntoForm(FORM.dateIso);
    renderBaPortal();
  })();

})();

/* ===== BLOCK S027_installBaColumnsAndUnitLinksManagerV1641C ===== */
(function installBaColumnsAndUnitLinksManagerV1641C() {

  if (window._kritoBaDashboardV1641CInstalled) return;
  window._kritoBaDashboardV1641CInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit')) return;

  var css = [
    '.krito-ba-mgr-btn-v1641{display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:6px 11px;border-radius:8px;border:1.5px solid #059669;background:#ecfdf5;color:#065f46;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;vertical-align:middle;}',
    '.krito-ba-mgr-btn-v1641:hover{background:#d1fae5;}',
    '.krito-ba-mgr-cnt-v1641{background:#059669;color:#ffffff;padding:1px 6px;border-radius:99px;font-size:10px;font-weight:900;}',
    'th.krito-ba-th-v1641{background:#ecfdf5 !important;color:#065f46 !important;text-align:right !important;border-left:1px solid #a7f3d0;}',
    'td.krito-ba-td-v1641{text-align:right !important;background:#f0fdf4;font-weight:800;color:#065f46;white-space:nowrap;}',
    'tr.krito-type-subrow-v1631 > td.krito-ba-td-v1641{background:transparent !important;color:#94a3b8;font-weight:600;}',
    '.krito-ba-pill-v1641{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:99px;border:1px solid #34d399;background:#dcfce7;color:#065f46;font-size:11.5px;font-weight:900;cursor:pointer;transition:0.15s;}',
    '.krito-ba-pill-v1641:hover{background:#059669;color:#ffffff;border-color:#047857;}',
    '.krito-ba-val-v1641{color:#047857;font-weight:900;cursor:pointer;}',
    '.krito-ba-val-v1641:hover{text-decoration:underline;}',
    '.krito-ba-link-mini-v1641{padding:3px 7px;border-radius:6px;border:1px solid #6366f1;background:#eef2ff;color:#4338ca;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap;}',
    '.krito-ba-link-mini-v1641:hover{background:#4f46e5;color:#ffffff;}',
    '#kritoBaLinksModalRootV1641 .fs-modal-backdrop{z-index:100045 !important;}',
    '#kritoBaDateModalRootV1641 .fs-modal-backdrop{z-index:100055 !important;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV1641CCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var linksModalRoot = document.getElementById('kritoBaLinksModalRootV1641');
  if (!linksModalRoot) {
    linksModalRoot = document.createElement('div');
    linksModalRoot.id = 'kritoBaLinksModalRootV1641';
    document.body.appendChild(linksModalRoot);
  }
  var dateModalRoot = document.getElementById('kritoBaDateModalRootV1641');
  if (!dateModalRoot) {
    dateModalRoot = document.createElement('div');
    dateModalRoot.id = 'kritoBaDateModalRootV1641';
    document.body.appendChild(dateModalRoot);
  }

  var LINKS_MODAL = { open: false, brand: '', search: '' };
  var BA_DATE_MODAL = { open: false, scope: 'PARTY', party: '', unit: '' };

  function esc41C(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ41C(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI41C(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function normKey41C(s) {
    return String(s || '').trim().toUpperCase().replace(/\s+/g, ' ');
  }

  function getBaStore41C() {
    return window._kritoBaStoreV1641 || {
      entries: [], loadedFromCloud: false, permissionDenied: false, lastError: '',
      fetchAll: async function() { return []; },
      buildBaShareUrl: function(b, p, u) { return window.location.origin + window.location.pathname + '?ba=1&brand=' + encodeURIComponent(b) + '&party=' + encodeURIComponent(p) + '&unit=' + encodeURIComponent(u); },
      copyFirestoreRule: function() {}
    };
  }

  function getActiveBrand41C() {
    return normKey41C(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW');
  }

  function getActivePeriod41C() {
    return String(typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '').trim().toUpperCase();
  }

  function isTertiaryViewActive41C() {
    return (typeof ACTIVE_DATA_TYPE === 'undefined' || ACTIVE_DATA_TYPE === 'TERTIARY');
  }

  function getBrandTertiaryUnitsDirectory41C(brandOpt) {
    var br = normKey41C(brandOpt || getActiveBrand41C());
    var unitMap = {};
    var unitToParent = {};

    try {
      var tertBr = (LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.TERTIARY && LIVE_PAYLOAD.datasets.TERTIARY[br])
        || (LIVE_PAYLOAD && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) || {};
      Object.keys(tertBr).forEach(function(pk) {
        var pObj = tertBr[pk];
        if (!pObj || !Array.isArray(pObj.stores)) return;
        for (var i = 0; i < pObj.stores.length; i++) {
          var st = pObj.stores[i];
          if (!st || !st.party) continue;
          var pUp = normKey41C(st.party);
          var subs = (Array.isArray(st.subStores) && st.subStores.length > 0)
            ? st.subStores
            : [{ store: st.party, manager: st.manager }];
          for (var j = 0; j < subs.length; j++) {
            var su = subs[j];
            if (!su || !su.store) continue;
            var uUp = normKey41C(su.store);
            if (!unitMap[uUp]) {
              unitMap[uUp] = {
                unit: String(su.store).trim(),
                party: String(st.party).trim(),
                manager: String(su.manager || st.manager || 'Unassigned').trim()
              };
            }
            unitToParent[uUp] = pUp;
          }
          if (!unitToParent[pUp]) unitToParent[pUp] = pUp;
        }
      });
    } catch (e) {}

    return {
      list: Object.values(unitMap).sort(function(a, b) {
        return a.party.localeCompare(b.party) || a.unit.localeCompare(b.unit);
      }),
      unitToParent: unitToParent
    };
  }

  function getBaAggregationForActivePeriod41C(brandOpt, periodOpt) {
    var store = getBaStore41C();
    var br = normKey41C(brandOpt || getActiveBrand41C());
    var pk = String(periodOpt !== undefined ? periodOpt : getActivePeriod41C()).trim().toUpperCase();
    var isFullFy = pk.indexOf('FULL_FY::') === 0;
    var fyTarget = isFullFy ? pk.replace('FULL_FY::', '') : '';

    var dir = getBrandTertiaryUnitsDirectory41C(br);
    var unitToParent = dir.unitToParent;

    var byParty = {}, byUnit = {}, byDate = {}, byPartyDate = {}, byUnitDate = {};
    var grand = { qty: 0, val: 0, count: 0 };

    var entries = Array.isArray(store.entries) ? store.entries : [];
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      if (!e || normKey41C(e.brand) !== br) continue;
      if (isFullFy) {
        if (String(e.fyKey || '').toUpperCase() !== fyTarget) continue;
      } else if (/^[A-Z]{3}-\d{4}$/.test(pk)) {
        if (String(e.monthKey || '').toUpperCase() !== pk) continue;
      }

      var q = Math.round(Number(e.dayQty) || 0);
      var v = Math.round(Number(e.daySale) || 0);
      var uUp = normKey41C(e.unit || e.unitDisplay || e.party);
      var pUp = unitToParent[uUp] || normKey41C(e.party || e.unit);
      var iso = String(e.dateIso || '').trim();

      grand.qty += q; grand.val += v; grand.count += 1;

      if (!byParty[pUp]) byParty[pUp] = { qty: 0, val: 0, days: new Set(), rows: [] };
      byParty[pUp].qty += q; byParty[pUp].val += v;
      if (iso) byParty[pUp].days.add(iso);
      byParty[pUp].rows.push(e);

      if (!byUnit[uUp]) byUnit[uUp] = { qty: 0, val: 0, days: new Set(), rows: [], staffName: '', empCode: '' };
      byUnit[uUp].qty += q; byUnit[uUp].val += v;
      if (iso) byUnit[uUp].days.add(iso);
      byUnit[uUp].rows.push(e);
      if (e.staffName) byUnit[uUp].staffName = e.staffName;
      if (e.empCode) byUnit[uUp].empCode = e.empCode;

      if (iso) {
        if (!byDate[iso]) byDate[iso] = { qty: 0, val: 0, rows: [] };
        byDate[iso].qty += q; byDate[iso].val += v; byDate[iso].rows.push(e);

        var pdKey = pUp + '||' + iso;
        if (!byPartyDate[pdKey]) byPartyDate[pdKey] = { qty: 0, val: 0, rows: [] };
        byPartyDate[pdKey].qty += q; byPartyDate[pdKey].val += v; byPartyDate[pdKey].rows.push(e);

        var udKey = uUp + '||' + iso;
        if (!byUnitDate[udKey]) byUnitDate[udKey] = { qty: 0, val: 0, rows: [] };
        byUnitDate[udKey].qty += q; byUnitDate[udKey].val += v; byUnitDate[udKey].rows.push(e);
      }
    }

    return { byParty: byParty, byUnit: byUnit, byDate: byDate, byPartyDate: byPartyDate, byUnitDate: byUnitDate, grand: grand };
  }

  // =========================================================================
  // 1. MOUNT "🧑‍💼 BA Staff Links" BUTTON IN INDIVIDUAL STORE DATA TOOLBAR
  // =========================================================================
  function mountBaLinksButton41C() {
    var existing = document.getElementById('kritoBaLinksBtnV1641');
    if (!isTertiaryViewActive41C()) {
      if (existing) existing.remove();
      return;
    }

    var anchor = document.getElementById('kritoMultiUnitBtnV1634')
      || document.getElementById('kritoHideColWrapV1626')
      || document.getElementById('kritoStoreExpandFsBtnV1624');
    if (!anchor || !anchor.parentElement) return;

    var dir = getBrandTertiaryUnitsDirectory41C();
    var agg = getBaAggregationForActivePeriod41C();

    if (!existing) {
      existing = document.createElement('button');
      existing.id = 'kritoBaLinksBtnV1641';
      existing.type = 'button';
      existing.className = 'krito-ba-mgr-btn-v1641';
      existing.onclick = function(ev) {
        ev.preventDefault(); ev.stopPropagation();
        LINKS_MODAL.open = true;
        LINKS_MODAL.brand = getActiveBrand41C();
        LINKS_MODAL.search = '';
        renderBaLinksModal41C();
        getBaStore41C().fetchAll(true).then(function() {
          if (LINKS_MODAL.open) renderBaLinksModal41C();
          runAllV1641C();
        });
      };
    }

    existing.innerHTML = '<span>🧑‍💼 BA Staff Links</span><span class="krito-ba-mgr-cnt-v1641">' + dir.list.length + '</span>';
    existing.title = 'Create / Copy Unit-Wise BA Staff Daily Sale Links (' + getActiveBrand41C() + ' — ' + agg.grand.count + ' Entries in Current Period)';
    if (existing.previousElementSibling !== anchor) {
      anchor.insertAdjacentElement('afterend', existing);
    }
  }

  // =========================================================================
  // 2. INJECT "BA Qty" & "BA Value" RIGHT AFTER "Party / Store Name"
  // =========================================================================
  function removeInjectedBaColsFromTable41C(table) {
    if (!table) return;
    var oldThs = table.querySelectorAll('th.krito-ba-th-v1641');
    for (var i = 0; i < oldThs.length; i++) oldThs[i].remove();
    var oldTds = table.querySelectorAll('td.krito-ba-td-v1641');
    for (var j = 0; j < oldTds.length; j++) oldTds[j].remove();
  }

  function injectBaColumnsInIndividualStoreTable41C() {
    var tb = document.getElementById('liveStoreTbody');
    var table = tb ? tb.closest('table') : null;
    if (!table) return;

    if (!isTertiaryViewActive41C()) {
      removeInjectedBaColsFromTable41C(table);
      return;
    }

    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;

    removeInjectedBaColsFromTable41C(table);

    var ths = Array.from(theadRow.children);
    var partyColIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var t = (ths[i].getAttribute('data-orig-title-v1624') || ths[i].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
      if (t.indexOf('PARTY / STORE') !== -1) { partyColIdx = i; break; }
    }
    if (partyColIdx < 0) return;

    var partyTh = ths[partyColIdx];

    var thBaVal = document.createElement('th');
    thBaVal.className = 'num krito-ba-th-v1641';
    thBaVal.setAttribute('data-orig-title-v1624', 'BA Value');
    thBaVal.setAttribute('data-orig-title-v1626', 'BA Val');
    thBaVal.textContent = 'BA Value';

    var thBaQty = document.createElement('th');
    thBaQty.className = 'num krito-ba-th-v1641';
    thBaQty.setAttribute('data-orig-title-v1624', 'BA Qty');
    thBaQty.setAttribute('data-orig-title-v1626', 'BA Qty');
    thBaQty.textContent = 'BA Qty';

    partyTh.insertAdjacentElement('afterend', thBaVal);
    partyTh.insertAdjacentElement('afterend', thBaQty);

    var agg = getBaAggregationForActivePeriod41C();
    var rows = Array.from(tb.children);
    var lastParty = '';

    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-gfilt-unit-row-v1637') || tr.classList.contains('krito-sub-unit-drawer-v1633')) continue;
      if (tr.children.length <= partyColIdx) continue;

      var isSub = tr.classList.contains('krito-type-subrow-v1631');
      var isTot = tr.classList.contains('total-row') || tr.classList.contains('is-total-sub');
      var anchorTd = tr.children[partyColIdx];

      var tdQ = document.createElement('td');
      tdQ.className = 'num krito-ba-td-v1641';
      var tdV = document.createElement('td');
      tdV.className = 'num krito-ba-td-v1641';

      if (isTot) {
        tdQ.innerHTML = isSub ? '-' : ('<b>' + fmtQ41C(agg.grand.qty) + '</b>');
        tdV.innerHTML = isSub ? '-' : ('<b>' + fmtI41C(agg.grand.val) + '</b>');
      } else if (isSub) {
        tdQ.innerHTML = '-';
        tdV.innerHTML = '-';
      } else {
        var bEl = anchorTd.querySelector('b');
        lastParty = String(bEl ? bEl.textContent : anchorTd.textContent || '').trim();
        var pUp = normKey41C(lastParty);
        var rec = agg.byParty[pUp];
        if (rec && (rec.qty > 0 || rec.val > 0 || rec.rows.length > 0)) {
          tdQ.innerHTML = '<button type="button" class="krito-ba-pill-v1641" data-open-ba-dates-v1641="PARTY|' + esc41C(lastParty) + '|" title="Click to view Date-Wise BA Entries (' + rec.days.size + ' Days)">' + fmtQ41C(rec.qty) + '</button>';
          tdV.innerHTML = '<span class="krito-ba-val-v1641" data-open-ba-dates-v1641="PARTY|' + esc41C(lastParty) + '|" title="Click to view Date-Wise BA Entries">' + fmtI41C(rec.val) + '</span>';
        } else {
          tdQ.innerHTML = '<span style="color:#94a3b8;font-weight:600;">0</span>';
          tdV.innerHTML = '<span style="color:#94a3b8;font-weight:600;">₹0</span>';
        }
      }

      anchorTd.insertAdjacentElement('afterend', tdV);
      anchorTd.insertAdjacentElement('afterend', tdQ);
    }

    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    setTimeout(function() { formatBaTotalCellInTfoot41C(table, partyColIdx + 1, partyColIdx + 2); }, 60);
    setTimeout(function() { formatBaTotalCellInTfoot41C(table, partyColIdx + 1, partyColIdx + 2); }, 180);
  }

  function formatBaTotalCellInTfoot41C(table, qIdx, vIdx) {
    if (!table) return;
    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (!tfoot) return;
    var firstTotTr = tfoot.children[0];
    if (!firstTotTr) return;
    if (firstTotTr.children[qIdx]) {
      firstTotTr.children[qIdx].style.color = '#065f46';
    }
    var vCell = firstTotTr.children[vIdx];
    if (vCell) {
      var raw = String(vCell.textContent || '').trim();
      var num = parseFloat(raw.replace(/[₹,\s]/g, ''));
      if (!isNaN(num)) {
        vCell.innerHTML = '<span style="color:#047857;">' + fmtI41C(num) + '</span>';
      }
    }
    if (typeof window.syncExcelFreezeAllTablesV1640 === 'function') {
      window.syncExcelFreezeAllTablesV1640();
    }
  }

  // =========================================================================
  // 3. INJECT "BA Qty" & "BA Value" IN UNIT/LOCATION & DATE WISE POPUPS
  // =========================================================================
  function enhanceUnitFsModalWithBaCols41C() {
    if (!isTertiaryViewActive41C()) return;
    var root = document.getElementById('kritoUnitFsModalRootV1634');
    if (!root || !root.innerHTML) return;
    var tbl = root.querySelector('table');
    if (!tbl || tbl.querySelector('th.krito-ba-th-v1641')) return;

    var theadRow = tbl.querySelector('thead tr');
    var tbody = tbl.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var ths = Array.from(theadRow.children);
    var unitColIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var u = (ths[i].textContent || '').trim().toUpperCase();
      if (u.indexOf('UNIT / LOCATION') !== -1 || u.indexOf('ACTIVE STORE') !== -1) { unitColIdx = i; break; }
    }
    if (unitColIdx < 0) return;

    var agg = getBaAggregationForActivePeriod41C();
    var headTitle = (root.querySelector('.fs-modal-head') ? root.querySelector('.fs-modal-head').textContent : '') || '';
    var partyFromTitle = headTitle.split('—')[0].replace(/🏢|📍/g, '').trim();

    var thVal = document.createElement('th');
    thVal.className = 'num krito-ba-th-v1641';
    thVal.setAttribute('data-orig-title-v1626', 'BA Val');
    thVal.textContent = 'BA Value';

    var thQty = document.createElement('th');
    thQty.className = 'num krito-ba-th-v1641';
    thQty.setAttribute('data-orig-title-v1626', 'BA Qty');
    thQty.textContent = 'BA Qty';

    ths[unitColIdx].insertAdjacentElement('afterend', thVal);
    ths[unitColIdx].insertAdjacentElement('afterend', thQty);

    var rows = Array.from(tbody.children);
    var sumQ = 0, sumV = 0;
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR' || tr.children.length <= unitColIdx) continue;
      if (tr.classList.contains('krito-inline-attr-drawer-v1634')) continue;
      var isTot = tr.classList.contains('total-row');
      var uCell = tr.children[unitColIdx];
      var tdQ = document.createElement('td'); tdQ.className = 'num krito-ba-td-v1641';
      var tdV = document.createElement('td'); tdV.className = 'num krito-ba-td-v1641';

      if (isTot) {
        tdQ.innerHTML = '<b>' + fmtQ41C(sumQ) + '</b>';
        tdV.innerHTML = '<b>' + fmtI41C(sumV) + '</b>';
      } else {
        var bEl = uCell.querySelector('b');
        var uName = String(bEl ? bEl.textContent : uCell.textContent || '').trim();
        var rec = agg.byUnit[normKey41C(uName)];
        if (rec && (rec.qty > 0 || rec.val > 0)) {
          sumQ += rec.qty; sumV += rec.val;
          tdQ.innerHTML = '<button type="button" class="krito-ba-pill-v1641" data-open-ba-dates-v1641="UNIT|' + esc41C(partyFromTitle) + '|' + esc41C(uName) + '">' + fmtQ41C(rec.qty) + '</button>';
          tdV.innerHTML = '<span class="krito-ba-val-v1641" data-open-ba-dates-v1641="UNIT|' + esc41C(partyFromTitle) + '|' + esc41C(uName) + '">' + fmtI41C(rec.val) + '</span>';
        } else {
          tdQ.innerHTML = '<span style="color:#94a3b8;font-weight:600;">0</span>';
          tdV.innerHTML = '<span style="color:#94a3b8;font-weight:600;">₹0</span>';
        }
      }
      uCell.insertAdjacentElement('afterend', tdV);
      uCell.insertAdjacentElement('afterend', tdQ);
    }

    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    setTimeout(function() { formatBaTotalCellInTfoot41C(tbl, unitColIdx + 1, unitColIdx + 2); }, 80);
  }

  function parseDisplayDateToIso41C(lbl) {
    var mMap = { JAN:'01', FEB:'02', MAR:'03', APR:'04', MAY:'05', JUN:'06', JUL:'07', AUG:'08', SEP:'09', OCT:'10', NOV:'11', DEC:'12' };
    var s = String(lbl || '').trim().toUpperCase();
    var m = s.match(/^(\d{1,2})\s+([A-Z]{3})\s+(\d{4})$/);
    if (m && mMap[m[2]]) return m[3] + '-' + mMap[m[2]] + '-' + m[1].padStart(2, '0');
    var m2 = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m2) return s;
    return '';
  }

  function enhanceDateWiseDrillModalWithBaCols41C() {
    var root = document.getElementById('kritoDateWiseDrillModalRootV1637');
    if (!root || !root.innerHTML) return;
    var headTxt = (root.querySelector('.fs-modal-head') ? root.querySelector('.fs-modal-head').textContent : '') || '';
    if (headTxt.toUpperCase().indexOf('TERTIARY') === -1) return;

    var tbl = root.querySelector('table:not(.krito-dw-unit-tbl-v1638)');
    if (!tbl || tbl.querySelector('th.krito-ba-th-v1641')) return;
    var theadRow = tbl.querySelector('thead tr');
    var tbody = tbl.querySelector('tbody');
    if (!theadRow || !tbody || theadRow.children.length < 3) return;

    var dateColIdx = 1;
    var agg = getBaAggregationForActivePeriod41C();

    var titleEl = root.querySelector('.fs-modal-head span');
    var rawTitle = titleEl ? String(titleEl.textContent || '') : '';
    var entityPart = rawTitle.replace(/^.*?—\s*/, '').trim();
    var isUnitScope = /\(.+\)$/.test(entityPart) && !entityPart.toUpperCase().endsWith('(ARROW)') && !entityPart.toUpperCase().endsWith('(FM)');
    var entityUp = normKey41C(isUnitScope ? entityPart.replace(new RegExp('\\s*\\([^)]+\\)\\s*$'), '') : entityPart);

    var thVal = document.createElement('th');
    thVal.className = 'num krito-ba-th-v1641';
    thVal.setAttribute('data-orig-title-v1626', 'BA Val');
    thVal.textContent = 'BA Value';

    var thQty = document.createElement('th');
    thQty.className = 'num krito-ba-th-v1641';
    thQty.setAttribute('data-orig-title-v1626', 'BA Qty');
    thQty.textContent = 'BA Qty';

    theadRow.children[dateColIdx].insertAdjacentElement('afterend', thVal);
    theadRow.children[dateColIdx].insertAdjacentElement('afterend', thQty);

    var rows = Array.from(tbody.children);
    var sumQ = 0, sumV = 0;
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR' || tr.classList.contains('krito-dw-unit-subrow-v1638')) continue;
      if (tr.children.length <= dateColIdx) continue;
      var isTot = tr.classList.contains('total-row');
      var dCell = tr.children[dateColIdx];

      var tdQ = document.createElement('td'); tdQ.className = 'num krito-ba-td-v1641';
      var tdV = document.createElement('td'); tdV.className = 'num krito-ba-td-v1641';

      if (isTot) {
        tdQ.innerHTML = '<b>' + fmtQ41C(sumQ) + '</b>';
        tdV.innerHTML = '<b>' + fmtI41C(sumV) + '</b>';
      } else {
        var iso = parseDisplayDateToIso41C(dCell.textContent);
        var rec = (iso && (agg.byUnitDate[entityUp + '||' + iso] || agg.byPartyDate[entityUp + '||' + iso])) || null;
        if (rec) {
          sumQ += rec.qty; sumV += rec.val;
          tdQ.innerHTML = '<b>' + fmtQ41C(rec.qty) + '</b>';
          tdV.innerHTML = '<b>' + fmtI41C(rec.val) + '</b>';
        } else {
          tdQ.innerHTML = '<span style="color:#94a3b8;font-weight:600;">0</span>';
          tdV.innerHTML = '<span style="color:#94a3b8;font-weight:600;">₹0</span>';
        }
      }
      dCell.insertAdjacentElement('afterend', tdV);
      dCell.insertAdjacentElement('afterend', tdQ);
    }

    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    setTimeout(function() { formatBaTotalCellInTfoot41C(tbl, dateColIdx + 1, dateColIdx + 2); }, 80);
  }

  // =========================================================================
  // 4. FULL-SCREEN BA STAFF UNIT LINKS MANAGER MODAL
  // =========================================================================
  window.closeBaLinksModalV1641 = function() {
    LINKS_MODAL.open = false;
    linksModalRoot.innerHTML = '';
  };

  function getAvailableBrands41C() {
    var set = new Set();
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
      var src = (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.TERTIARY) || LIVE_PAYLOAD.brands || {};
      Object.keys(src).forEach(function(b) { set.add(b); });
    }
    if (set.size === 0) set.add(getActiveBrand41C());
    return Array.from(set);
  }

  function renderBaLinksModal41C() {
    if (!LINKS_MODAL.open) { linksModalRoot.innerHTML = ''; return; }
    var store = getBaStore41C();
    var br = LINKS_MODAL.brand || getActiveBrand41C();
    var brands = getAvailableBrands41C();
    var dir = getBrandTertiaryUnitsDirectory41C(br);
    var agg = getBaAggregationForActivePeriod41C(br);
    var activeFocus = (document.activeElement && document.activeElement.id === 'kritoBaLinksSearchV1641') ? (document.activeElement.selectionStart || 0) : -1;
    var q = (LINKS_MODAL.search || '').trim().toLowerCase();

    var filtered = dir.list.filter(function(item) {
      if (!q) return true;
      var uRec = agg.byUnit[normKey41C(item.unit)] || {};
      return item.unit.toLowerCase().indexOf(q) !== -1
        || item.party.toLowerCase().indexOf(q) !== -1
        || item.manager.toLowerCase().indexOf(q) !== -1
        || String(uRec.staffName || '').toLowerCase().indexOf(q) !== -1
        || String(uRec.empCode || '').toLowerCase().indexOf(q) !== -1;
    });

    var brandBtns = brands.map(function(b) {
      var on = (normKey41C(b) === normKey41C(br));
      return '<button type="button" data-ba-link-brand="' + esc41C(b) + '" style="padding:5px 12px;border-radius:7px;border:1.5px solid ' + (on ? '#10b981' : '#475569') + ';background:' + (on ? '#10b981' : '#1e293b') + ';color:#fff;font-size:11.5px;font-weight:800;cursor:pointer;">' + esc41C(b) + '</button>';
    }).join('');

    var permAlert = store.permissionDenied
      ? '<div style="background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;padding:9px 12px;border-radius:9px;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<span>⚠️ Live BA Sync ke liye Firebase Console -> Firestore Database -> Rules mein <b>krito_ba_sales</b> rule 1 baar publish karein.</span>' +
          '<button type="button" data-ba-copy-rule="1" style="background:#d97706;color:#fff;border:none;padding:6px 12px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer;">📋 Copy Firestore Rule</button>' +
        '</div>'
      : '';

    var rowsHtml = filtered.map(function(item, idx) {
      var uRec = agg.byUnit[normKey41C(item.unit)] || { qty: 0, val: 0, days: new Set(), staffName: '', empCode: '' };
      var shareUrl = store.buildBaShareUrl(br, item.party, item.unit);
      var waIntro = 'Hi' + (uRec.staffName ? (' ' + uRec.staffName) : '') + ', apna daily *' + br + '* (' + item.unit + ') sale yahan se update karein:\n' + shareUrl;
      return '<tr>' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + esc41C(item.unit) + '</b></td>' +
        '<td>' + esc41C(item.party) + '</td>' +
        '<td>' + esc41C(item.manager) + '</td>' +
        '<td>' + (uRec.staffName ? ('<b>' + esc41C(uRec.staffName) + '</b>' + (uRec.empCode ? (' <span style="color:#64748b;font-size:10.5px;">(' + esc41C(uRec.empCode) + ')</span>') : '')) : '<span style="color:#94a3b8;">Not filled yet</span>') + '</td>' +
        '<td class="num" style="font-weight:900;color:#065f46;">' + (uRec.qty > 0 ? '<button type="button" class="krito-ba-pill-v1641" data-open-ba-dates-v1641="UNIT|' + esc41C(item.party) + '|' + esc41C(item.unit) + '">' + fmtQ41C(uRec.qty) + '</button>' : '<span style="color:#94a3b8;">0</span>') + '</td>' +
        '<td class="num" style="font-weight:900;color:#047857;">' + fmtI41C(uRec.val) + '</td>' +
        '<td style="display:flex;gap:5px;align-items:center;">' +
          '<button type="button" class="krito-ba-link-mini-v1641" data-ba-copy-url="' + esc41C(shareUrl) + '">📋 Copy Link</button>' +
          '<a href="https://wa.me/?text=' + encodeURIComponent(waIntro) + '" target="_blank" rel="noopener" style="padding:3px 8px;border-radius:6px;background:#16a34a;color:#fff;text-decoration:none;font-size:10.5px;font-weight:800;">💬 WhatsApp</a>' +
          '<a href="' + esc41C(shareUrl) + '" target="_blank" rel="noopener" style="padding:3px 8px;border-radius:6px;background:#0284c7;color:#fff;text-decoration:none;font-size:10.5px;font-weight:800;">🔗 Open</a>' +
        '</td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="8" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No Tertiary Units found for this Brand.</td></tr>';

    linksModalRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeBaLinksModalV1641();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:18px;font-weight:900;color:#ffffff;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span>🧑‍💼 BA Staff Unit-Wise Sale Links (' + filtered.length + ' Units)</span>' +
                '<span style="background:#10b981;color:#fff;padding:2px 9px;border-radius:99px;font-size:11px;">TERTIARY ONLY</span>' +
              '</div>' +
              '<div style="display:flex;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap;">' + brandBtns +
                '<button type="button" data-ba-refresh-cloud="1" style="margin-left:8px;padding:5px 10px;border-radius:7px;border:1px solid #38bdf8;background:#0369a1;color:#fff;font-size:11px;font-weight:800;cursor:pointer;">🔄 Refresh BA Data</button>' +
                '<button type="button" data-ba-copy-rule="1" style="padding:5px 10px;border-radius:7px;border:1px solid #fbbf24;background:#92400e;color:#fff;font-size:11px;font-weight:800;cursor:pointer;">🔑 Copy Firestore Rule</button>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<input type="text" id="kritoBaLinksSearchV1641" value="' + esc41C(LINKS_MODAL.search) + '" placeholder="🔍 Search Unit / Party / Staff..." style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:230px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeBaLinksModalV1641()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            permAlert +
            '<div class="krito-rep-kpis-v1631" style="margin-bottom:0;">' +
              '<div class="krito-rep-kpi-box-v1631"><span class="klbl">BRAND / PERIOD</span><span class="kval">' + esc41C(br) + '</span><span class="ksub">' + esc41C(getActivePeriod41C() || 'All') + '</span></div>' +
              '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TOTAL UNITS</span><span class="kval" style="color:#38bdf8;">' + dir.list.length + '</span></div>' +
              '<div class="krito-rep-kpi-box-v1631"><span class="klbl">PERIOD BA QTY</span><span class="kval" style="color:#34d399;">' + fmtQ41C(agg.grand.qty) + ' Pcs</span><span class="ksub">' + agg.grand.count + ' Daily Entries</span></div>' +
              '<div class="krito-rep-kpi-box-v1631"><span class="klbl">PERIOD BA VALUE</span><span class="kval" style="color:#fbbf24;">' + fmtI41C(agg.grand.val) + '</span></div>' +
            '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table><thead><tr><th>#</th><th>Unit / Location</th><th>Party Name</th><th>Manager</th><th>Staff / Emp Code</th><th class="num">BA Qty</th><th class="num">BA Value</th><th>Staff Link Actions</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (activeFocus >= 0) {
      var sEl = document.getElementById('kritoBaLinksSearchV1641');
      if (sEl) { sEl.focus(); try { sEl.setSelectionRange(activeFocus, activeFocus); } catch (e) {} }
    }
  }

  // =========================================================================
  // 5. DATE-WISE BA SALE BREAKDOWN MODAL
  // =========================================================================
  window.closeBaDateModalV1641 = function() {
    BA_DATE_MODAL.open = false;
    dateModalRoot.innerHTML = '';
  };

  function renderBaDateModal41C() {
    if (!BA_DATE_MODAL.open) { dateModalRoot.innerHTML = ''; return; }
    var m = BA_DATE_MODAL;
    var agg = getBaAggregationForActivePeriod41C();
    var rec = (m.scope === 'UNIT' && m.unit)
      ? agg.byUnit[normKey41C(m.unit)]
      : agg.byParty[normKey41C(m.party)];
    var rows = (rec && Array.isArray(rec.rows))
      ? rec.rows.slice().sort(function(a, b) { return String(b.dateIso || '').localeCompare(String(a.dateIso || '')); })
      : [];

    var totQ = 0, totV = 0;
    var bodyHtml = rows.map(function(e, idx) {
      var q = Math.round(Number(e.dayQty) || 0), v = Math.round(Number(e.daySale) || 0);
      totQ += q; totV += v;
      return '<tr>' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + esc41C(e.dateIso || '-') + '</b></td>' +
        '<td><b>' + esc41C(e.unitDisplay || e.unit || '-') + '</b></td>' +
        '<td>' + esc41C(e.staffName || '-') + '</td>' +
        '<td>' + esc41C(e.empCode || '-') + '</td>' +
        '<td class="num"><b>' + fmtQ41C(q) + '</b></td>' +
        '<td class="num" style="color:#047857;font-weight:900;">' + fmtI41C(v) + '</td>' +
        '<td class="num">' + esc41C(e.soh || '-') + '</td>' +
        '<td class="num">' + esc41C(e.monthTarget || '-') + '</td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="9" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">Is period mein abhi koi BA daily sale entry nahi bhari gayi hai.</td></tr>';

    if (rows.length > 0) {
      bodyHtml += '<tr class="total-row"><td></td><td>TOTAL (' + rows.length + ' Entries)</td><td>-</td><td>-</td><td>-</td><td class="num">' + fmtQ41C(totQ) + '</td><td class="num" style="color:#047857;">' + fmtI41C(totV) + '</td><td>-</td><td>-</td></tr>';
    }

    var title = (m.scope === 'UNIT' && m.unit) ? (m.unit + ' (' + m.party + ')') : m.party;

    dateModalRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeBaDateModalV1641();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:18px;font-weight:900;color:#ffffff;">📅 Date-Wise BA Sale Entries — ' + esc41C(title) + '</div>' +
              '<div style="font-size:12px;color:#cbd5e1;margin-top:3px;">Brand: <b style="color:#fff;">' + esc41C(getActiveBrand41C()) + '</b> | Period: <b style="color:#6ee7b7;">' + esc41C(getActivePeriod41C() || 'All') + '</b></div>' +
            '</div>' +
            '<button type="button" onclick="window.closeBaDateModalV1641()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            '<div class="krito-rep-kpis-v1631" style="margin-bottom:0;">' +
              '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TOTAL BA ENTRIES</span><span class="kval">' + rows.length + '</span></div>' +
              '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TOTAL BA QTY</span><span class="kval" style="color:#34d399;">' + fmtQ41C(totQ) + ' Pcs</span></div>' +
              '<div class="krito-rep-kpi-box-v1631"><span class="klbl">TOTAL BA VALUE</span><span class="kval" style="color:#fbbf24;">' + fmtI41C(totV) + '</span></div>' +
            '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table><thead><tr><th>#</th><th>Date</th><th>Unit / Location</th><th>Staff Name</th><th>Emp Code</th><th class="num">BA Qty</th><th class="num">BA Value</th><th class="num">SOH</th><th class="num">Month Target</th></tr></thead><tbody>' + bodyHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // =========================================================================
  // 6. GLOBAL EVENTS, OBSERVERS & ORCHESTRATOR
  // =========================================================================
  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var openDatesBtn = t.closest('[data-open-ba-dates-v1641]');
    if (openDatesBtn) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      var pts = (openDatesBtn.getAttribute('data-open-ba-dates-v1641') || '').split('|');
      BA_DATE_MODAL = { open: true, scope: pts[0] || 'PARTY', party: pts[1] || '', unit: pts[2] || '' };
      renderBaDateModal41C();
      return;
    }

    var brBtn = t.closest('[data-ba-link-brand]');
    if (brBtn) {
      ev.preventDefault(); ev.stopPropagation();
      LINKS_MODAL.brand = brBtn.getAttribute('data-ba-link-brand') || getActiveBrand41C();
      renderBaLinksModal41C();
      return;
    }

    var cpUrlBtn = t.closest('[data-ba-copy-url]');
    if (cpUrlBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var url = cpUrlBtn.getAttribute('data-ba-copy-url') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url);
        var orig = cpUrlBtn.textContent;
        cpUrlBtn.textContent = '✅ Copied!';
        setTimeout(function() { cpUrlBtn.textContent = orig; }, 1600);
      } else {
        prompt('Copy Unit BA Link:', url);
      }
      return;
    }

    if (t.closest('[data-ba-copy-rule]')) {
      ev.preventDefault(); ev.stopPropagation();
      getBaStore41C().copyFirestoreRule();
      return;
    }

    if (t.closest('[data-ba-refresh-cloud]')) {
      ev.preventDefault(); ev.stopPropagation();
      getBaStore41C().fetchAll(true).then(function() {
        renderBaLinksModal41C();
        runAllV1641C();
      });
      return;
    }
  }, true);

  window.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'kritoBaLinksSearchV1641') {
      LINKS_MODAL.search = ev.target.value || '';
      renderBaLinksModal41C();
    }
  });

  window.addEventListener('keydown', function(ev) {
    if (ev.key !== 'Escape') return;
    if (BA_DATE_MODAL.open) { ev.stopPropagation(); window.closeBaDateModalV1641(); return; }
    if (LINKS_MODAL.open) { ev.stopPropagation(); window.closeBaLinksModalV1641(); }
  }, true);

  if (typeof MutationObserver === 'function') {
    var mObs = new MutationObserver(function() {
      enhanceUnitFsModalWithBaCols41C();
      enhanceDateWiseDrillModalWithBaCols41C();
    });
    ['kritoUnitFsModalRootV1634', 'kritoDateWiseDrillModalRootV1637'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) mObs.observe(el, { childList: true });
    });
  }

  function runAllV1641C() {
    mountBaLinksButton41C();
    injectBaColumnsInIndividualStoreTable41C();
    enhanceUnitFsModalWithBaCols41C();
    enhanceDateWiseDrillModalWithBaCols41C();
  }
  window.runAllV1641C = runAllV1641C;

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'runAllV1641A'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1641C) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        runAllV1641C();
        return res;
      };
      window[fn]._v1641C = true;
    }
  });

  getBaStore41C().fetchAll(true).then(function() {
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) runAllV1641C();
  });
  setInterval(function() {
    if (document.hidden) return;
    getBaStore41C().fetchAll(true).then(function() {
      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) runAllV1641C();
    });
  }, 45000);

})();

/* ===== BLOCK S028_upgradeBaSaleMessageYtdAndAutoSohV1642 ===== */
(function upgradeBaSaleMessageYtdAndAutoSohV1642() {

  if (window._kritoBaPortalV1642Installed) return;
  window._kritoBaPortalV1642Installed = true;

  var urlParams = new URLSearchParams(window.location.search || '');
  var isBaPortalMode = (urlParams.get('ba') === '1' || urlParams.has('ba_unit'));
  if (!isBaPortalMode) return;

  var FS_PROJECT = 'krito-8feb5';
  var FS_COLLECTION = 'krito_ba_sales';
  var FS_BASE_URL = 'https://firestore.googleapis.com/v1/projects/' + FS_PROJECT + '/databases/(default)/documents/' + FS_COLLECTION;
  var LS_BA_CACHE_KEY = 'krito_ba_sales_cache_v1641';
  var LS_BA_PROFILE_PREFIX = 'krito_ba_profile_v1642__';
  var LS_BA_OLD_PROFILE_PREFIX = 'krito_ba_profile_v1641__';

  var MON_SHORT = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  function esc42(s) {
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function normKey42(s) {
    return String(s || '').trim().toUpperCase().replace(/\s+/g, ' ');
  }

  function slugId42(s) {
    return String(s || '').trim().toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 60) || 'UNIT';
  }

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }

  function getTodayIso42() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function isoToInfo42(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return { monthKey: '', fyKey: '', dmy: iso || '' };
    var y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    var monKey = (MON_SHORT[mo] || 'JAN') + '-' + y;
    var sy = (mo <= 3) ? (y - 1) : y;
    var fyKey = sy + '-' + String((sy + 1) % 100).padStart(2, '0');
    return { monthKey: monKey, fyKey: fyKey, dmy: pad2(d) + '/' + pad2(mo) + '/' + y };
  }

  function parseNum42(v) {
    var n = parseFloat(String(v == null ? '0' : v).replace(/[₹,\sA-Za-z]/g, ''));
    return isNaN(n) ? 0 : n;
  }

  function toFsFields42(obj) {
    var fields = {};
    Object.keys(obj).forEach(function(k) {
      var v = obj[k];
      if (v === null || v === undefined) fields[k] = { stringValue: '' };
      else if (typeof v === 'number' && isFinite(v)) {
        if (Number.isInteger(v)) fields[k] = { integerValue: String(v) };
        else fields[k] = { doubleValue: v };
      } else if (typeof v === 'boolean') fields[k] = { booleanValue: v };
      else fields[k] = { stringValue: String(v) };
    });
    return fields;
  }

  function fromFsDoc42(doc) {
    if (!doc || !doc.fields) return null;
    var out = {};
    var parts = String(doc.name || '').split('/');
    out._docId = parts[parts.length - 1] || '';
    Object.keys(doc.fields).forEach(function(k) {
      var fv = doc.fields[k];
      if (!fv) { out[k] = ''; return; }
      if ('stringValue' in fv) out[k] = fv.stringValue;
      else if ('integerValue' in fv) out[k] = Number(fv.integerValue);
      else if ('doubleValue' in fv) out[k] = Number(fv.doubleValue);
      else if ('booleanValue' in fv) out[k] = !!fv.booleanValue;
      else out[k] = '';
    });
    return out;
  }

  function loadCache42() {
    try {
      var arr = JSON.parse(localStorage.getItem(LS_BA_CACHE_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveCache42(arr) {
    try { localStorage.setItem(LS_BA_CACHE_KEY, JSON.stringify(arr || [])); } catch (e) {}
  }

  var STORE42 = {
    entries: loadCache42(),
    loadedFromCloud: false,
    permissionDenied: false,
    lastError: '',

    copyRule: function() {
      var txt = 'match /krito_ba_sales/{docId} {\n  allow read, create, update: if true;\n  allow delete: if request.auth != null;\n}';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt);
        alert('✅ Firestore Rule Copied!');
      } else {
        prompt('Copy Firestore Rule:', txt);
      }
    },

    fetchAll: async function() {
      STORE42.lastError = '';
      STORE42.permissionDenied = false;
      try {
        var allDocs = [];
        var pageToken = '';
        for (var p = 0; p < 6; p++) {
          var url = FS_BASE_URL + '?pageSize=300' + (pageToken ? ('&pageToken=' + encodeURIComponent(pageToken)) : '');
          var res = await fetch(url, { cache: 'no-store' });
          if (res.status === 403 || res.status === 401) {
            STORE42.permissionDenied = true;
            STORE42.lastError = 'Firestore permission required for krito_ba_sales';
            return STORE42.entries;
          }
          if (!res.ok) { STORE42.lastError = 'Sync HTTP ' + res.status; return STORE42.entries; }
          var data = await res.json();
          if (Array.isArray(data.documents)) {
            for (var i = 0; i < data.documents.length; i++) {
              var parsed = fromFsDoc42(data.documents[i]);
              if (parsed) allDocs.push(parsed);
            }
          }
          if (!data.nextPageToken) break;
          pageToken = data.nextPageToken;
        }
        var cloudById = {};
        allDocs.forEach(function(d) { if (d._docId) cloudById[d._docId] = d; });
        loadCache42().forEach(function(loc) {
          if (loc && loc._docId && !cloudById[loc._docId] && loc._localOnly) allDocs.push(loc);
        });
        STORE42.entries = allDocs;
        STORE42.loadedFromCloud = true;
        saveCache42(allDocs);
        return STORE42.entries;
      } catch (err) {
        STORE42.lastError = err && err.message ? err.message : 'Network error';
        return STORE42.entries;
      }
    },

    saveEntry: async function(entryObj) {
      var brandUp = normKey42(entryObj.brand || 'ARROW');
      var partyUp = normKey42(entryObj.party || entryObj.unit || '');
      var unitUp = normKey42(entryObj.unit || entryObj.party || '');
      var dateIso = String(entryObj.dateIso || getTodayIso42()).trim();
      var dInfo = isoToInfo42(dateIso);
      var docId = slugId42(brandUp) + '__' + slugId42(unitUp) + '__' + dateIso;

      var cleanRec = {
        brand: brandUp,
        party: partyUp,
        unit: unitUp,
        unitDisplay: String(entryObj.unitDisplay || entryObj.unit || '').trim(),
        dateIso: dateIso,
        monthKey: dInfo.monthKey,
        fyKey: dInfo.fyKey,
        dayQty: Math.round(parseNum42(entryObj.dayQty)),
        daySale: Math.round(parseNum42(entryObj.daySale)),
        monthTarget: String(entryObj.monthTarget || '').trim(),
        lySale: String(entryObj.lySale || '').trim(),
        soh: String(entryObj.soh || '').trim(),
        sohBaseVal: entryObj.sohBaseVal !== '' && entryObj.sohBaseVal !== null && entryObj.sohBaseVal !== undefined ? Math.round(parseNum42(entryObj.sohBaseVal)) : -1,
        sohBaseDate: String(entryObj.sohBaseDate || '').trim(),
        compJson: String(entryObj.compJson || '[]'),
        staffName: String(entryObj.staffName || '').trim(),
        empCode: String(entryObj.empCode || '').trim(),
        updatedAtMs: Date.now()
      };

      var localCopy = Object.assign({ _docId: docId }, cleanRec);
      var syncedCloud = false;
      STORE42.lastError = '';
      STORE42.permissionDenied = false;

      try {
        var patchUrl = FS_BASE_URL + '/' + encodeURIComponent(docId);
        var res = await fetch(patchUrl, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: toFsFields42(cleanRec) })
        });
        if (res.status === 403 || res.status === 401) {
          STORE42.permissionDenied = true;
          STORE42.lastError = 'Firestore Rule required for krito_ba_sales';
          localCopy._localOnly = true;
        } else if (res.ok) {
          syncedCloud = true;
        } else {
          STORE42.lastError = 'Save HTTP ' + res.status;
          localCopy._localOnly = true;
        }
      } catch (err) {
        STORE42.lastError = err && err.message ? err.message : 'Offline save';
        localCopy._localOnly = true;
      }

      var list = STORE42.entries.filter(function(x) { return x && x._docId !== docId; });
      list.push(localCopy);
      STORE42.entries = list;
      saveCache42(list);
      if (window._kritoBaStoreV1641) window._kritoBaStoreV1641.entries = list;
      return { ok: syncedCloud, record: localCopy, error: STORE42.lastError };
    }
  };

  var css = [
    'html,body{margin:0;padding:0;background:#0f172a;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#0f172a;}',
    'body > *:not(#kritoBaPortalRootV1642){display:none !important;}',
    '#kritoBaPortalRootV1642{display:block !important;min-height:100vh;background:linear-gradient(160deg,#0f172a 0%,#1e293b 45%,#f1f5f9 45%,#f1f5f9 100%);padding:14px 12px 40px 12px;box-sizing:border-box;}',
    '.ba42-shell{max-width:1180px;margin:0 auto;display:flex;flex-direction:column;gap:14px;}',
    '.ba42-topbar{background:#0f172a;border:1.5px solid #334155;border-radius:14px;padding:14px 18px;color:#ffffff;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 8px 24px rgba(0,0,0,0.28);}',
    '.ba42-title{font-size:18px;font-weight:900;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
    '.ba42-badge{display:inline-block;padding:2px 9px;border-radius:99px;font-size:11px;font-weight:800;}',
    '.ba42-badge-brand{background:#4f46e5;color:#ffffff;}',
    '.ba42-badge-tert{background:#10b981;color:#ffffff;}',
    '.ba42-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;}',
    '.ba42-stat{background:#1e293b;border:1px solid #334155;border-radius:12px;padding:11px 14px;color:#ffffff;}',
    '.ba42-stat-lbl{font-size:10px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.4px;}',
    '.ba42-stat-val{font-size:19px;font-weight:900;margin-top:3px;color:#38bdf8;}',
    '.ba42-stat-sub{font-size:11px;color:#cbd5e1;font-weight:700;margin-top:2px;}',
    '.ba42-grid{display:grid;grid-template-columns:1.25fr 0.95fr;gap:14px;align-items:start;}',
    '@media (max-width:900px){.ba42-grid{grid-template-columns:1fr;}}',
    '.ba42-card{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:14px;padding:16px;box-shadow:0 4px 16px rgba(15,23,42,0.08);}',
    '.ba42-sec{font-size:13px;font-weight:900;color:#1e293b;margin:0 0 10px 0;padding-bottom:6px;border-bottom:1.5px dashed #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px;}',
    '.ba42-fgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;}',
    '@media (max-width:540px){.ba42-fgrid{grid-template-columns:1fr;}}',
    '.ba42-field{display:flex;flex-direction:column;gap:4px;}',
    '.ba42-field label{font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;display:flex;align-items:center;justify-content:space-between;gap:6px;}',
    '.ba42-field input{padding:9px 11px;border-radius:8px;border:1.5px solid #cbd5e1;font-size:13.5px;font-weight:700;color:#0f172a;background:#f8fafc;outline:none;box-sizing:border-box;width:100%;}',
    '.ba42-field input:focus{border-color:#4f46e5;background:#ffffff;box-shadow:0 0 0 3px rgba(79,70,229,0.14);}',
    '.ba42-field input.is-hl{border-color:#10b981;background:#ecfdf5;}',
    '.ba42-field input.is-soh{border-color:#0284c7;background:#f0f9ff;color:#0369a1;}',
    '.ba42-soh-box{background:#f0f9ff;border:1.5px solid #7dd3fc;border-radius:11px;padding:10px 12px;margin-bottom:12px;}',
    '.ba42-comp-row{display:grid;grid-template-columns:1.1fr 1fr 32px;gap:6px;margin-bottom:6px;align-items:center;}',
    '.ba42-comp-row input{padding:7px 9px;border-radius:7px;border:1.5px solid #cbd5e1;font-size:12.5px;font-weight:700;background:#f8fafc;width:100%;box-sizing:border-box;}',
    '.ba42-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:10px 14px;border-radius:9px;border:none;font-size:13px;font-weight:800;cursor:pointer;transition:0.15s;}',
    '.ba42-btn-save{background:linear-gradient(135deg,#4f46e5,#4338ca);color:#ffffff;width:100%;box-shadow:0 4px 12px rgba(79,70,229,0.3);}',
    '.ba42-btn-wa{background:linear-gradient(135deg,#16a34a,#15803d);color:#ffffff;flex:1;box-shadow:0 4px 12px rgba(22,163,74,0.28);}',
    '.ba42-btn-copy{background:#0284c7;color:#ffffff;flex:1;}',
    '.ba42-btn-sm{padding:3px 8px;font-size:10.5px;border-radius:6px;background:#0284c7;color:#ffffff;border:none;font-weight:800;cursor:pointer;text-transform:none;}',
    '.ba42-btn-sm:hover{background:#0369a1;}',
    '.ba42-wa-box{background:#e5ddd5;border-radius:12px;padding:12px;border:1.5px solid #cbd5e1;}',
    '.ba42-wa-bubble{background:#dcf8c6;border-radius:10px;padding:12px 14px;font-family:"Segoe UI",Roboto,sans-serif;font-size:13px;line-height:1.48;color:#111827;white-space:pre-wrap;word-break:break-word;box-shadow:0 1px 2px rgba(0,0,0,0.12);border:1px solid #bbf7d0;}',
    '.ba42-status{padding:9px 12px;border-radius:8px;font-size:12px;font-weight:800;margin-top:8px;display:none;}',
    '.ba42-status.ok{display:block;background:#dcfce7;color:#166534;border:1px solid #86efac;}',
    '.ba42-status.warn{display:block;background:#fef3c7;color:#92400e;border:1px solid #f59e0b;}',
    '.ba42-hist-tbl{width:100%;border-collapse:collapse;font-size:12px;}',
    '.ba42-hist-tbl th{background:#f1f5f9;color:#334155;padding:7px 9px;text-align:left;font-weight:800;border-bottom:2px solid #cbd5e1;white-space:nowrap;}',
    '.ba42-hist-tbl td{padding:6px 9px;border-bottom:1px solid #e2e8f0;white-space:nowrap;}',
    '.ba42-hist-tbl tr:hover td{background:#f8fafc;cursor:pointer;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoBaPortalCssV1642';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var root = document.getElementById('kritoBaPortalRootV1642');
  if (!root) {
    root = document.createElement('div');
    root.id = 'kritoBaPortalRootV1642';
    document.body.appendChild(root);
  }

  var initBrand = String(urlParams.get('brand') || 'ARROW').trim().toUpperCase();
  var initUnit  = String(urlParams.get('unit') || urlParams.get('ba_unit') || urlParams.get('unit_name') || '').trim();
  var initParty = String(urlParams.get('party') || initUnit).trim();

  var DEFAULT_COMPS = [
    { name: 'Blackberrys', val: '' },
    { name: 'Louis Philippe', val: '' },
    { name: 'Van Heusen', val: '' },
    { name: 'Park Avenue', val: '' }
  ];

  var profileKey = LS_BA_PROFILE_PREFIX + slugId42(initBrand) + '__' + slugId42(initUnit);
  var oldProfileKey = LS_BA_OLD_PROFILE_PREFIX + slugId42(initBrand) + '__' + slugId42(initUnit);
  var savedProfile = {};
  try {
    savedProfile = JSON.parse(localStorage.getItem(profileKey) || localStorage.getItem(oldProfileKey) || '{}') || {};
  } catch (e) { savedProfile = {}; }

  var FORM = {
    brand: initBrand,
    party: initParty,
    unitDisplay: savedProfile.unitDisplay || initUnit || initParty,
    staffName: savedProfile.staffName || '',
    empCode: savedProfile.empCode || '',
    dateIso: getTodayIso42(),
    monthTarget: savedProfile.monthTarget || '',
    lySale: savedProfile.lySale || '',
    daySale: '',
    dayQty: '',
    mtdSaleOverride: '',
    mtdQtyOverride: '',
    ytdSaleOverride: '',
    ytdQtyOverride: '',
    sohBaseVal: (savedProfile.sohBaseVal !== undefined && savedProfile.sohBaseVal !== '') ? savedProfile.sohBaseVal : (savedProfile.soh || ''),
    sohBaseDate: savedProfile.sohBaseDate || getTodayIso42(),
    comps: (Array.isArray(savedProfile.comps) && savedProfile.comps.length > 0)
      ? savedProfile.comps.map(function(c) { return { name: c.name || '', val: c.val || '' }; })
      : DEFAULT_COMPS.map(function(c) { return { name: c.name, val: c.val }; })
  };

  var LIVE_JSON_CACHE = null;

  function saveProfileLocal42() {
    try {
      localStorage.setItem(profileKey, JSON.stringify({
        unitDisplay: FORM.unitDisplay,
        staffName: FORM.staffName,
        empCode: FORM.empCode,
        monthTarget: FORM.monthTarget,
        lySale: FORM.lySale,
        sohBaseVal: FORM.sohBaseVal,
        sohBaseDate: FORM.sohBaseDate,
        comps: FORM.comps
      }));
    } catch (e) {}
  }

  function getUnitEntries42() {
    var bUp = normKey42(FORM.brand);
    var uUp = normKey42(initUnit || FORM.unitDisplay);
    return (STORE42.entries || []).filter(function(e) {
      return e && normKey42(e.brand) === bUp && normKey42(e.unit) === uUp;
    }).sort(function(a, b) { return String(b.dateIso || '').localeCompare(String(a.dateIso || '')); });
  }

  function computeAllAutoMetrics42() {
    var dInfo = isoToInfo42(FORM.dateIso);
    var list = getUnitEntries42();

    var otherMtdSale = 0, otherMtdQty = 0;
    var otherYtdSale = 0, otherYtdQty = 0;

    var anchorVal = (FORM.sohBaseVal !== '' && FORM.sohBaseVal !== null && FORM.sohBaseVal !== undefined)
      ? parseNum42(FORM.sohBaseVal) : null;
    var anchorDate = FORM.sohBaseDate || FORM.dateIso;

    var priorSohSoldQty = 0;
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (!r || r.dateIso === FORM.dateIso) continue;
      var rInfo = isoToInfo42(r.dateIso);
      var rq = parseNum42(r.dayQty);
      var rs = parseNum42(r.daySale);

      if (rInfo.monthKey === dInfo.monthKey && r.dateIso <= FORM.dateIso) {
        otherMtdSale += rs;
        otherMtdQty += rq;
      }
      if (rInfo.fyKey === dInfo.fyKey && r.dateIso <= FORM.dateIso) {
        otherYtdSale += rs;
        otherYtdQty += rq;
      }
      if (anchorVal !== null && r.dateIso >= anchorDate && r.dateIso < FORM.dateIso) {
        priorSohSoldQty += rq;
      }
    }

    var curDaySale = parseNum42(FORM.daySale);
    var curDayQty = parseNum42(FORM.dayQty);

    var openingSohToday = (anchorVal !== null) ? Math.round(anchorVal - priorSohSoldQty) : '';
    var liveClosingSoh = (anchorVal !== null) ? Math.round(openingSohToday - curDayQty) : '';

    return {
      monthKey: dInfo.monthKey,
      fyKey: dInfo.fyKey,
      dmy: dInfo.dmy,
      autoMtdSale: Math.round(otherMtdSale + curDaySale),
      autoMtdQty: Math.round(otherMtdQty + curDayQty),
      autoYtdSale: Math.round(otherYtdSale + curDaySale),
      autoYtdQty: Math.round(otherYtdQty + curDayQty),
      openingSohToday: openingSohToday,
      liveClosingSoh: liveClosingSoh
    };
  }

  function autoFillFromLiveData42(payload) {
    if (!payload || !payload.datasets) return;
    var dInfo = isoToInfo42(FORM.dateIso);
    var bUp = normKey42(FORM.brand);
    var uUp = normKey42(initUnit || FORM.unitDisplay);
    var pUp = normKey42(FORM.party);

    function findUnit(typeKey, periodKey) {
      var pObj = payload.datasets[typeKey] && payload.datasets[typeKey][bUp] && payload.datasets[typeKey][bUp][periodKey];
      if (!pObj || !Array.isArray(pObj.stores)) return null;
      for (var i = 0; i < pObj.stores.length; i++) {
        var st = pObj.stores[i];
        if (!st) continue;
        if (Array.isArray(st.subStores)) {
          for (var j = 0; j < st.subStores.length; j++) {
            var su = st.subStores[j];
            if (su && normKey42(su.store) === uUp) return su;
          }
        }
        if (normKey42(st.party) === uUp || normKey42(st.party) === pUp) return st;
      }
      return null;
    }

    if (FORM.sohBaseVal === '' || FORM.sohBaseVal === null || FORM.sohBaseVal === undefined) {
      var stk = findUnit('STOCK', dInfo.monthKey);
      if (!stk && payload.datasets.STOCK && payload.datasets.STOCK[bUp]) {
        var sMonths = Object.keys(payload.datasets.STOCK[bUp]).filter(function(k) { return /^[A-Z]{3}-\d{4}$/.test(k); }).sort().reverse();
        for (var si = 0; si < sMonths.length; si++) {
          stk = findUnit('STOCK', sMonths[si]);
          if (stk) break;
        }
      }
      if (stk && stk.qty) {
        FORM.sohBaseVal = String(Math.round(stk.qty));
        FORM.sohBaseDate = FORM.dateIso;
      }
    }

    if (!FORM.monthTarget) {
      var tgt = findUnit('TARGET_SHEET', dInfo.monthKey);
      if (tgt && (tgt.net || tgt.mrp)) FORM.monthTarget = String(Math.round(tgt.net || tgt.mrp));
    }

    if (!FORM.lySale && dInfo.monthKey) {
      var mm = dInfo.monthKey.match(/^([A-Z]{3})-(\d{4})$/);
      if (mm) {
        var lyObj = findUnit('TERTIARY', mm[1] + '-' + (parseInt(mm[2], 10) - 1));
        if (lyObj && lyObj.net) FORM.lySale = String(Math.round(lyObj.net));
      }
    }
  }

  function loadDateIntoForm42(iso) {
    FORM.dateIso = iso;
    FORM.mtdSaleOverride = '';
    FORM.mtdQtyOverride = '';
    FORM.ytdSaleOverride = '';
    FORM.ytdQtyOverride = '';

    var list = getUnitEntries42();
    var match = list.find(function(e) { return e.dateIso === iso; });

    var anchorEntry = list.find(function(e) {
      return e.dateIso <= iso && ((e.sohBaseVal !== undefined && Number(e.sohBaseVal) >= 0 && e.sohBaseDate) || (e.soh !== undefined && String(e.soh).trim() !== ''));
    });
    if (anchorEntry) {
      if (anchorEntry.sohBaseVal !== undefined && Number(anchorEntry.sohBaseVal) >= 0 && anchorEntry.sohBaseDate) {
        FORM.sohBaseVal = String(Math.round(Number(anchorEntry.sohBaseVal)));
        FORM.sohBaseDate = String(anchorEntry.sohBaseDate);
      } else if (String(anchorEntry.soh || '').trim() !== '') {
        FORM.sohBaseVal = String(Math.round(parseNum42(anchorEntry.soh) + parseNum42(anchorEntry.dayQty)));
        FORM.sohBaseDate = anchorEntry.dateIso;
      }
    }

    if (match) {
      FORM.daySale = String(match.daySale || '');
      FORM.dayQty = String(match.dayQty || '');
      if (match.monthTarget !== undefined && match.monthTarget !== '') FORM.monthTarget = String(match.monthTarget);
      if (match.lySale !== undefined && match.lySale !== '') FORM.lySale = String(match.lySale);
      if (match.staffName) FORM.staffName = match.staffName;
      if (match.empCode) FORM.empCode = match.empCode;
      if (match.compJson) {
        try {
          var parsedC = JSON.parse(match.compJson);
          if (Array.isArray(parsedC) && parsedC.length > 0) FORM.comps = parsedC;
        } catch (e) {}
      }
    } else {
      FORM.daySale = '';
      FORM.dayQty = '';
      var latest = list[0];
      if (latest) {
        if (!FORM.staffName && latest.staffName) FORM.staffName = latest.staffName;
        if (!FORM.empCode && latest.empCode) FORM.empCode = latest.empCode;
        if (!FORM.monthTarget && latest.monthTarget) FORM.monthTarget = String(latest.monthTarget);
        if (!FORM.lySale && latest.lySale) FORM.lySale = String(latest.lySale);
      }
    }

    if (LIVE_JSON_CACHE) autoFillFromLiveData42(LIVE_JSON_CACHE);
  }

  function buildExactWhatsAppMessage42() {
    var c = computeAllAutoMetrics42();
    var mtdSaleDisp = FORM.mtdSaleOverride !== '' ? FORM.mtdSaleOverride : String(c.autoMtdSale);
    var mtdQtyDisp  = FORM.mtdQtyOverride !== '' ? FORM.mtdQtyOverride : String(c.autoMtdQty);
    var ytdSaleDisp = FORM.ytdSaleOverride !== '' ? FORM.ytdSaleOverride : String(c.autoYtdSale);
    var ytdQtyDisp  = FORM.ytdQtyOverride !== '' ? FORM.ytdQtyOverride : String(c.autoYtdQty);

    var dayQtyRaw = String(FORM.dayQty || '').trim();
    var dayQtyNum = parseInt(dayQtyRaw, 10);
    var dayQtyStr = (dayQtyRaw !== '' && !isNaN(dayQtyNum) && dayQtyNum >= 0 && dayQtyNum < 10)
      ? ('0' + dayQtyNum + 'Pcs')
      : ((dayQtyRaw || '0') + 'Pcs');

    var sohValStr = (c.liveClosingSoh !== '' && c.liveClosingSoh !== null && c.liveClosingSoh !== undefined)
      ? (String(c.liveClosingSoh) + 'Pcs')
      : '';

    var staffNm = String(FORM.staffName || '').trim();
    var empCd   = String(FORM.empCode || '').trim();

    var compLines = (FORM.comps || []).filter(function(x) { return x && String(x.name || '').trim() !== ''; }).map(function(x) {
      return '▪️ ' + String(x.name).trim() + ' - ' + String(x.val || '').trim();
    });

    var lines = [
      '*BRAND: ' + String(FORM.brand || 'ARROW').trim().toUpperCase() + '*',
      '🏬 *STORE: ' + String(FORM.unitDisplay || initUnit || '').trim() + '*',
      '🏬 *NAME: ' + staffNm + '*',
      '🏬 *EMP CODE: ' + empCd + '*',
      '🗓️ *DATE: ' + c.dmy + '*',
      '',
      '👉 Month Target: ' + String(FORM.monthTarget || '').trim(),
      '👉 LY Sale: ' + String(FORM.lySale || '').trim(),
      '',
      '',
      "*📈 TODAY'S PERFORMANCE*",
      '▪️ Day Sale: ₹ ' + String(FORM.daySale || '0').trim(),
      '▪️ Day Qty:' + dayQtyStr,
      '',
      '*📈 MONTH TILL DATE (MTD)*',
      '▪️ MTD Sale: ₹ ' + mtdSaleDisp,
      '▪️ MTD Qty: ' + mtdQtyDisp,
      '▪️ SOH: ' + sohValStr,
      '',
      '*📈 YTD TILL DATE (MTD)*',
      '▪️ YTD Sale: ₹ ' + ytdSaleDisp,
      '▪️ YTD Qty: ' + ytdQtyDisp,
      '▪️ SOH: ' + sohValStr,
      '',
      '*⚔️ COMPETITION MTD:*'
    ].concat(compLines).concat([
      '',
      'Regards,',
      staffNm
    ]);

    return lines.join('\n');
  }

  function updateLiveFieldsAndPreview42(skipInputId) {
    var c = computeAllAutoMetrics42();
    var pre = document.getElementById('ba42WaPreview');
    if (pre) pre.textContent = buildExactWhatsAppMessage42();

    var mtdSEl = document.getElementById('ba42InpMtdSale');
    if (mtdSEl && skipInputId !== 'ba42InpMtdSale' && FORM.mtdSaleOverride === '') mtdSEl.value = String(c.autoMtdSale);
    var mtdQEl = document.getElementById('ba42InpMtdQty');
    if (mtdQEl && skipInputId !== 'ba42InpMtdQty' && FORM.mtdQtyOverride === '') mtdQEl.value = String(c.autoMtdQty);

    var ytdSEl = document.getElementById('ba42InpYtdSale');
    if (ytdSEl && skipInputId !== 'ba42InpYtdSale' && FORM.ytdSaleOverride === '') ytdSEl.value = String(c.autoYtdSale);
    var ytdQEl = document.getElementById('ba42InpYtdQty');
    if (ytdQEl && skipInputId !== 'ba42InpYtdQty' && FORM.ytdQtyOverride === '') ytdQEl.value = String(c.autoYtdQty);

    var sohOpenEl = document.getElementById('ba42InpSohOpen');
    if (sohOpenEl && skipInputId !== 'ba42InpSohOpen') sohOpenEl.value = c.openingSohToday !== '' ? String(c.openingSohToday) : '';
    var sohLiveEl = document.getElementById('ba42InpSohLive');
    if (sohLiveEl && skipInputId !== 'ba42InpSohLive') sohLiveEl.value = c.liveClosingSoh !== '' ? String(c.liveClosingSoh) : '';

    var sDay = document.getElementById('ba42StatDay');
    if (sDay) sDay.innerHTML = '₹' + Math.round(parseNum42(FORM.daySale)).toLocaleString('en-IN') + '<div class="ba42-stat-sub">' + Math.round(parseNum42(FORM.dayQty)) + ' Pcs (' + c.dmy + ')</div>';

    var showMtdS = FORM.mtdSaleOverride !== '' ? parseNum42(FORM.mtdSaleOverride) : c.autoMtdSale;
    var showMtdQ = FORM.mtdQtyOverride !== '' ? parseNum42(FORM.mtdQtyOverride) : c.autoMtdQty;
    var sMtd = document.getElementById('ba42StatMtd');
    if (sMtd) sMtd.innerHTML = '₹' + Math.round(showMtdS).toLocaleString('en-IN') + '<div class="ba42-stat-sub">' + Math.round(showMtdQ) + ' Pcs (' + c.monthKey + ')</div>';

    var showYtdS = FORM.ytdSaleOverride !== '' ? parseNum42(FORM.ytdSaleOverride) : c.autoYtdSale;
    var showYtdQ = FORM.ytdQtyOverride !== '' ? parseNum42(FORM.ytdQtyOverride) : c.autoYtdQty;
    var sYtd = document.getElementById('ba42StatYtd');
    if (sYtd) sYtd.innerHTML = '₹' + Math.round(showYtdS).toLocaleString('en-IN') + '<div class="ba42-stat-sub">' + Math.round(showYtdQ) + ' Pcs (FY ' + c.fyKey + ')</div>';

    var sSoh = document.getElementById('ba42StatSoh');
    if (sSoh) sSoh.innerHTML = (c.liveClosingSoh !== '' ? (Math.round(c.liveClosingSoh).toLocaleString('en-IN') + ' Pcs') : '-') + '<div class="ba42-stat-sub">Opening: ' + (c.openingSohToday !== '' ? (c.openingSohToday + ' − ' + Math.round(parseNum42(FORM.dayQty))) : 'Set SOH') + '</div>';
  }

  function renderPortal42() {
    document.title = (FORM.unitDisplay || 'BA Sale') + ' — ' + FORM.brand + ' Daily Sale';
    var c = computeAllAutoMetrics42();
    var mtdSVal = FORM.mtdSaleOverride !== '' ? FORM.mtdSaleOverride : String(c.autoMtdSale);
    var mtdQVal = FORM.mtdQtyOverride !== '' ? FORM.mtdQtyOverride : String(c.autoMtdQty);
    var ytdSVal = FORM.ytdSaleOverride !== '' ? FORM.ytdSaleOverride : String(c.autoYtdSale);
    var ytdQVal = FORM.ytdQtyOverride !== '' ? FORM.ytdQtyOverride : String(c.autoYtdQty);
    var unitEntries = getUnitEntries42();

    var compRowsHtml = FORM.comps.map(function(x, idx) {
      return '<div class="ba42-comp-row">' +
        '<input type="text" data-ba42-cname="' + idx + '" value="' + esc42(x.name) + '" placeholder="Brand Name">' +
        '<input type="text" data-ba42-cval="' + idx + '" value="' + esc42(x.val) + '" placeholder="e.g. 24k or ₹ 11k">' +
        '<button type="button" data-ba42-cdel="' + idx + '" style="background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;border-radius:6px;height:32px;cursor:pointer;font-weight:900;">✖</button>' +
      '</div>';
    }).join('');

    var histRowsHtml = unitEntries.slice(0, 31).map(function(e) {
      var activeRow = (e.dateIso === FORM.dateIso) ? ' style="background:#eef2ff;font-weight:800;"' : '';
      return '<tr data-ba42-pick="' + esc42(e.dateIso) + '"' + activeRow + '>' +
        '<td><b>' + esc42(isoToInfo42(e.dateIso).dmy) + '</b></td>' +
        '<td>' + Math.round(parseNum42(e.dayQty)) + ' Pcs</td>' +
        '<td style="color:#0284c7;font-weight:800;">₹' + Math.round(parseNum42(e.daySale)).toLocaleString('en-IN') + '</td>' +
        '<td style="color:#0369a1;font-weight:800;">' + (e.soh ? (esc42(e.soh) + ' Pcs') : '-') + '</td>' +
        '<td>' + esc42(e.staffName || '-') + '</td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="5" style="text-align:center;padding:16px;color:#64748b;font-weight:700;">Abhi koi daily entry save nahi hui hai.</td></tr>';

    var permBanner = STORE42.permissionDenied
      ? '<div style="background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;padding:9px 12px;border-radius:10px;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<span>⚠️ Admin Note: Live sync ke liye Firebase Console mein <b>krito_ba_sales</b> rule publish karein.</span>' +
          '<button type="button" id="ba42CopyRuleBtn" class="ba42-btn-sm" style="background:#d97706;">📋 Copy Rule</button>' +
        '</div>'
      : '';

    root.innerHTML =
      '<div class="ba42-shell">' +
        '<div class="ba42-topbar">' +
          '<div>' +
            '<div class="ba42-title">' +
              '<span>🏬 ' + esc42(FORM.unitDisplay || initUnit) + '</span>' +
              '<span class="ba42-badge ba42-badge-brand">' + esc42(FORM.brand) + '</span>' +
              '<span class="ba42-badge ba42-badge-tert">🔥 TERTIARY BA PORTAL</span>' +
            '</div>' +
            '<div style="font-size:12px;color:#94a3b8;margin-top:3px;">Party: <b style="color:#e2e8f0;">' + esc42(FORM.party) + '</b> • Daily Sale + Auto MTD/YTD + Auto-Minus SOH</div>' +
          '</div>' +
          '<div style="font-size:11.5px;color:#cbd5e1;font-weight:700;">' + (STORE42.loadedFromCloud ? '🟢 Cloud Connected' : '🟡 Ready') + '</div>' +
        '</div>' +
        permBanner +
        '<div class="ba42-stats">' +
          '<div class="ba42-stat"><div class="ba42-stat-lbl">📈 Day Sale</div><div class="ba42-stat-val" id="ba42StatDay">₹' + Math.round(parseNum42(FORM.daySale)).toLocaleString('en-IN') + '<div class="ba42-stat-sub">' + Math.round(parseNum42(FORM.dayQty)) + ' Pcs (' + c.dmy + ')</div></div></div>' +
          '<div class="ba42-stat"><div class="ba42-stat-lbl">📈 MTD Sale</div><div class="ba42-stat-val" style="color:#34d399;" id="ba42StatMtd">₹' + Math.round(parseNum42(mtdSVal)).toLocaleString('en-IN') + '<div class="ba42-stat-sub">' + Math.round(parseNum42(mtdQVal)) + ' Pcs (' + c.monthKey + ')</div></div></div>' +
          '<div class="ba42-stat"><div class="ba42-stat-lbl">🗓️ YTD Sale (FY ' + esc42(c.fyKey) + ')</div><div class="ba42-stat-val" style="color:#fbbf24;" id="ba42StatYtd">₹' + Math.round(parseNum42(ytdSVal)).toLocaleString('en-IN') + '<div class="ba42-stat-sub">' + Math.round(parseNum42(ytdQVal)) + ' Pcs</div></div></div>' +
          '<div class="ba42-stat"><div class="ba42-stat-lbl">📦 Live SOH (Auto Minus)</div><div class="ba42-stat-val" style="color:#a78bfa;" id="ba42StatSoh">' + (c.liveClosingSoh !== '' ? (Math.round(c.liveClosingSoh).toLocaleString('en-IN') + ' Pcs') : '-') + '<div class="ba42-stat-sub">Opening: ' + (c.openingSohToday !== '' ? (c.openingSohToday + ' − ' + Math.round(parseNum42(FORM.dayQty))) : 'Set SOH') + '</div></div></div>' +
        '</div>' +
        '<div class="ba42-grid">' +
          '<div class="ba42-card">' +
            '<h3 class="ba42-sec"><span>👤 Staff Profile &amp; Store Details</span></h3>' +
            '<div class="ba42-fgrid">' +
              '<div class="ba42-field"><label>Staff Name (Auto in NAME &amp; Regards)</label><input type="text" id="ba42InpName" value="' + esc42(FORM.staffName) + '" placeholder="Apna Naam Likhein"></div>' +
              '<div class="ba42-field"><label>Emp Code (Auto in EMP CODE)</label><input type="text" id="ba42InpEmp" value="' + esc42(FORM.empCode) + '" placeholder="e.g. EMP102"></div>' +
              '<div class="ba42-field"><label>Store / Unit Name</label><input type="text" id="ba42InpUnit" value="' + esc42(FORM.unitDisplay) + '"></div>' +
              '<div class="ba42-field"><label>Sale Date</label><input type="date" id="ba42InpDate" value="' + esc42(FORM.dateIso) + '"></div>' +
            '</div>' +

            '<h3 class="ba42-sec"><span>📈 Today\'s Performance (Fill Day Sale &amp; Qty — Rest Auto-Fills)</span></h3>' +
            '<div class="ba42-fgrid">' +
              '<div class="ba42-field"><label>Day Sale (₹)</label><input type="number" id="ba42InpDaySale" class="is-hl" value="' + esc42(FORM.daySale) + '" placeholder="e.g. 30177"></div>' +
              '<div class="ba42-field"><label>Day Qty (Pcs — Auto Minus from SOH)</label><input type="number" id="ba42InpDayQty" class="is-hl" value="' + esc42(FORM.dayQty) + '" placeholder="e.g. 9"></div>' +
            '</div>' +

            '<div class="ba42-soh-box">' +
              '<div style="font-size:11.5px;font-weight:900;color:#0369a1;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">' +
                '<span>📦 SOH Auto-Minus &amp; Stock Update</span>' +
                '<button type="button" id="ba42AddStockBtn" class="ba42-btn-sm">➕ Add New Stock Qty</button>' +
              '</div>' +
              '<div class="ba42-fgrid" style="margin-bottom:0;">' +
                '<div class="ba42-field"><label>Opening / Manual SOH (Editable)</label><input type="number" id="ba42InpSohOpen" class="is-soh" value="' + esc42(c.openingSohToday !== '' ? String(c.openingSohToday) : '') + '" placeholder="Enter SOH (e.g. 1238)"></div>' +
                '<div class="ba42-field"><label>Closing SOH (Auto Minus / Editable)</label><input type="number" id="ba42InpSohLive" class="is-soh" value="' + esc42(c.liveClosingSoh !== '' ? String(c.liveClosingSoh) : '') + '" placeholder="Auto = Opening - Day Qty"></div>' +
              '</div>' +
            '</div>' +

            '<h3 class="ba42-sec"><span>📊 MTD, YTD &amp; Targets (Auto-Fill + Editable)</span></h3>' +
            '<div class="ba42-fgrid">' +
              '<div class="ba42-field"><label>MTD Sale (₹ — Auto)</label><input type="number" id="ba42InpMtdSale" value="' + esc42(mtdSVal) + '"></div>' +
              '<div class="ba42-field"><label>MTD Qty (Auto)</label><input type="number" id="ba42InpMtdQty" value="' + esc42(mtdQVal) + '"></div>' +
              '<div class="ba42-field"><label>YTD Sale (₹ — Auto)</label><input type="number" id="ba42InpYtdSale" value="' + esc42(ytdSVal) + '"></div>' +
              '<div class="ba42-field"><label>YTD Qty (Auto)</label><input type="number" id="ba42InpYtdQty" value="' + esc42(ytdQVal) + '"></div>' +
              '<div class="ba42-field"><label>Month Target (₹)</label><input type="text" id="ba42InpTarget" value="' + esc42(FORM.monthTarget) + '" placeholder="e.g. 1259608"></div>' +
              '<div class="ba42-field"><label>LY Sale (₹)</label><input type="text" id="ba42InpLy" value="' + esc42(FORM.lySale) + '" placeholder="Optional"></div>' +
            '</div>' +

            '<h3 class="ba42-sec"><span>⚔️ Competition MTD (Editable)</span><button type="button" id="ba42AddCompBtn" class="ba42-btn-sm">➕ Add Brand</button></h3>' +
            '<div>' + compRowsHtml + '</div>' +

            '<div style="margin-top:12px;">' +
              '<button type="button" id="ba42SaveBtn" class="ba42-btn ba42-btn-save">💾 Save Today\'s Sale &amp; Sync Live</button>' +
              '<div id="ba42StatusBox" class="ba42-status"></div>' +
            '</div>' +
          '</div>' +

          '<div style="display:flex;flex-direction:column;gap:14px;">' +
            '<div class="ba42-card">' +
              '<h3 class="ba42-sec"><span>💬 Live WhatsApp Message Preview</span></h3>' +
              '<div class="ba42-wa-box"><div class="ba42-wa-bubble" id="ba42WaPreview">' + esc42(buildExactWhatsAppMessage42()) + '</div></div>' +
              '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">' +
                '<button type="button" id="ba42CopyBtn" class="ba42-btn ba42-btn-copy">📋 Copy Message</button>' +
                '<button type="button" id="ba42WaBtn" class="ba42-btn ba42-btn-wa">💬 Share on WhatsApp</button>' +
              '</div>' +
            '</div>' +
            '<div class="ba42-card">' +
              '<h3 class="ba42-sec"><span>📅 Saved Daily Entries (' + unitEntries.length + ' Days — Click to Edit)</span></h3>' +
              '<div style="max-height:260px;overflow:auto;">' +
                '<table class="ba42-hist-tbl"><thead><tr><th>Date</th><th>Qty</th><th>Day Sale</th><th>SOH</th><th>Staff</th></tr></thead><tbody>' + histRowsHtml + '</tbody></table>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var bind = function(id, field, resetAutos) {
      var el = document.getElementById(id);
      if (!el) return;
      el.oninput = function() {
        FORM[field] = this.value;
        if (resetAutos) {
          FORM.mtdSaleOverride = ''; FORM.mtdQtyOverride = '';
          FORM.ytdSaleOverride = ''; FORM.ytdQtyOverride = '';
        }
        saveProfileLocal42();
        updateLiveFieldsAndPreview42(id);
      };
    };
    bind('ba42InpName', 'staffName', false);
    bind('ba42InpEmp', 'empCode', false);
    bind('ba42InpUnit', 'unitDisplay', false);
    bind('ba42InpDaySale', 'daySale', true);
    bind('ba42InpDayQty', 'dayQty', true);
    bind('ba42InpTarget', 'monthTarget', false);
    bind('ba42InpLy', 'lySale', false);

    var sohOpenEl = document.getElementById('ba42InpSohOpen');
    if (sohOpenEl) sohOpenEl.oninput = function() {
      var v = String(this.value || '').trim();
      FORM.sohBaseVal = (v !== '') ? String(Math.round(parseNum42(v))) : '';
      FORM.sohBaseDate = FORM.dateIso;
      saveProfileLocal42();
      updateLiveFieldsAndPreview42('ba42InpSohOpen');
    };

    var sohLiveEl = document.getElementById('ba42InpSohLive');
    if (sohLiveEl) sohLiveEl.oninput = function() {
      var v = String(this.value || '').trim();
      if (v !== '') {
        var desiredClosing = Math.round(parseNum42(v));
        var curQ = Math.round(parseNum42(FORM.dayQty));
        FORM.sohBaseVal = String(desiredClosing + curQ);
        FORM.sohBaseDate = FORM.dateIso;
      } else {
        FORM.sohBaseVal = '';
      }
      saveProfileLocal42();
      updateLiveFieldsAndPreview42('ba42InpSohLive');
    };

    var addStkBtn = document.getElementById('ba42AddStockBtn');
    if (addStkBtn) addStkBtn.onclick = function() {
      var curCalc = computeAllAutoMetrics42();
      var baseOpen = curCalc.openingSohToday !== '' ? Number(curCalc.openingSohToday) : 0;
      var rawAdd = prompt('Naya kitna Stock (Pcs) aaya hai? (Current Opening SOH: ' + baseOpen + ' Pcs)\nAdd karne ke liye number daalein (e.g. 100):', '');
      if (rawAdd === null || String(rawAdd).trim() === '') return;
      var addNum = Math.round(parseNum42(rawAdd));
      if (!isFinite(addNum) || addNum === 0) return;
      FORM.sohBaseVal = String(baseOpen + addNum);
      FORM.sohBaseDate = FORM.dateIso;
      saveProfileLocal42();
      updateLiveFieldsAndPreview42('');
    };

    var bindOv = function(id, field) {
      var el = document.getElementById(id);
      if (!el) return;
      el.oninput = function() { FORM[field] = this.value; updateLiveFieldsAndPreview42(id); };
    };
    bindOv('ba42InpMtdSale', 'mtdSaleOverride');
    bindOv('ba42InpMtdQty', 'mtdQtyOverride');
    bindOv('ba42InpYtdSale', 'ytdSaleOverride');
    bindOv('ba42InpYtdQty', 'ytdQtyOverride');

    var dtEl = document.getElementById('ba42InpDate');
    if (dtEl) dtEl.onchange = function() { loadDateIntoForm42(this.value || getTodayIso42()); renderPortal42(); };

    var addComp = document.getElementById('ba42AddCompBtn');
    if (addComp) addComp.onclick = function() { FORM.comps.push({ name: '', val: '' }); saveProfileLocal42(); renderPortal42(); };

    var cRule = document.getElementById('ba42CopyRuleBtn');
    if (cRule) cRule.onclick = function() { STORE42.copyRule(); };

    async function doSaveCurrent42() {
      var calcNow = computeAllAutoMetrics42();
      saveProfileLocal42();
      return await STORE42.saveEntry({
        brand: FORM.brand,
        party: FORM.party,
        unit: initUnit || FORM.unitDisplay,
        unitDisplay: FORM.unitDisplay,
        dateIso: FORM.dateIso,
        dayQty: FORM.dayQty,
        daySale: FORM.daySale,
        monthTarget: FORM.monthTarget,
        lySale: FORM.lySale,
        soh: calcNow.liveClosingSoh !== '' ? String(calcNow.liveClosingSoh) : '',
        sohBaseVal: FORM.sohBaseVal,
        sohBaseDate: FORM.sohBaseDate,
        compJson: JSON.stringify(FORM.comps),
        staffName: FORM.staffName,
        empCode: FORM.empCode
      });
    }

    var saveBtn = document.getElementById('ba42SaveBtn');
    if (saveBtn) saveBtn.onclick = async function() {
      if (!String(FORM.staffName || '').trim()) {
        alert('⚠️ Pehle Staff Name bhar dein!');
        document.getElementById('ba42InpName').focus();
        return;
      }
      saveBtn.disabled = true;
      saveBtn.textContent = '⏳ Saving & Syncing...';
      var res = await doSaveCurrent42();
      renderPortal42();
      var stBox = document.getElementById('ba42StatusBox');
      if (stBox) {
        if (res.ok) {
          stBox.className = 'ba42-status ok';
          stBox.textContent = '✅ Saved & Synced Live! Ab aap WhatsApp par share kar sakte hain.';
        } else {
          stBox.className = 'ba42-status warn';
          stBox.textContent = '⚠️ Local saved (' + (res.error || 'Sync issue') + '). WhatsApp message ready hai.';
        }
      }
    };

    var copyBtn = document.getElementById('ba42CopyBtn');
    if (copyBtn) copyBtn.onclick = function() {
      var msg = buildExactWhatsAppMessage42();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg);
        copyBtn.textContent = '✅ Copied!';
        setTimeout(function() { copyBtn.textContent = '📋 Copy Message'; }, 1800);
      } else {
        prompt('Copy Message:', msg);
      }
    };

    var waBtn = document.getElementById('ba42WaBtn');
    if (waBtn) waBtn.onclick = async function() {
      if (String(FORM.daySale || '').trim() !== '' || String(FORM.dayQty || '').trim() !== '') {
        await doSaveCurrent42();
      }
      var msg = buildExactWhatsAppMessage42();
      window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
    };
  }

  root.addEventListener('input', function(ev) {
    var el = ev.target;
    if (!el) return;
    var cn = el.getAttribute('data-ba42-cname');
    if (cn !== null) { FORM.comps[Number(cn)].name = el.value; saveProfileLocal42(); updateLiveFieldsAndPreview42(''); return; }
    var cv = el.getAttribute('data-ba42-cval');
    if (cv !== null) { FORM.comps[Number(cv)].val = el.value; saveProfileLocal42(); updateLiveFieldsAndPreview42(''); }
  });

  root.addEventListener('click', function(ev) {
    var delBtn = ev.target && ev.target.closest ? ev.target.closest('[data-ba42-cdel]') : null;
    if (delBtn) {
      FORM.comps.splice(Number(delBtn.getAttribute('data-ba42-cdel')), 1);
      saveProfileLocal42();
      renderPortal42();
      return;
    }
    var pickTr = ev.target && ev.target.closest ? ev.target.closest('[data-ba42-pick]') : null;
    if (pickTr) {
      loadDateIntoForm42(pickTr.getAttribute('data-ba42-pick'));
      renderPortal42();
    }
  });

  (async function bootPortal42() {
    renderPortal42();
    try {
      var lr = await fetch('live_data.json?_cb=' + Date.now(), { cache: 'no-store' });
      if (lr.ok) LIVE_JSON_CACHE = await lr.json();
    } catch (e) {}
    await STORE42.fetchAll();
    loadDateIntoForm42(FORM.dateIso);
    renderPortal42();
  })();

})();

/* ===== BLOCK S029_fixBaPortalDarkBlueBlankScreenV1642Fix ===== */
(function fixBaPortalDarkBlueBlankScreenV1642Fix() {
  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') !== '1' && !sp.has('ba_unit')) return;
  var oldCss = document.getElementById('kritoBaPortalCssV1641B');
  if (oldCss) oldCss.remove();
  var oldRoot = document.getElementById('kritoBaPortalRootV1641');
  if (oldRoot) oldRoot.remove();
  var st = document.createElement('style');
  st.textContent = 'html body > #kritoBaPortalRootV1642{display:block !important;visibility:visible !important;opacity:1 !important;}';
  document.head.appendChild(st);
})();

/* ===== BLOCK S030_installBaUnitPopupColsHideRuleBtnAndBaRightSyncV1643 ===== */
(function installBaUnitPopupColsHideRuleBtnAndBaRightSyncV1643() {

  if (window._kritoBaV1643Installed) return;
  window._kritoBaV1643Installed = true;

  var css = [
    '[data-ba-copy-rule], #baCopyRuleBtn, #ba42CopyRuleBtn{display:none !important;}',
    'body.krito-ba-disabled-v1643 #kritoBaLinksBtnV1641, body.krito-ba-disabled-v1643 th.krito-ba-th-v1641, body.krito-ba-disabled-v1643 td.krito-ba-td-v1641{display:none !important;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1643Css';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit')) return;

  function esc43(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ43(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtI43(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function normKey43(s) {
    return String(s || '').trim().toUpperCase().replace(/\s+/g, ' ');
  }

  function isBaStaffAllowedV1643() {
    var lnk = (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) ? ACTIVE_LINK : null;
    var r = (lnk && lnk.rights) ? lnk.rights : {};
    return (r.showBaStaffLinks !== false);
  }

  function getActiveBrand43() {
    return normKey43(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW');
  }

  function getActivePeriod43() {
    return String(typeof ACTIVE_MONTH !== 'undefined' ? ACTIVE_MONTH : '').trim().toUpperCase();
  }

  function getUnitBaMapForActivePeriod43() {
    var store = window._kritoBaStoreV1641;
    var byUnit = {};
    if (!store || !Array.isArray(store.entries)) return byUnit;

    var br = getActiveBrand43();
    var pk = getActivePeriod43();
    var isFullFy = pk.indexOf('FULL_FY::') === 0;
    var fyTarget = isFullFy ? pk.replace('FULL_FY::', '') : '';

    for (var i = 0; i < store.entries.length; i++) {
      var e = store.entries[i];
      if (!e || normKey43(e.brand) !== br) continue;
      if (isFullFy) {
        if (String(e.fyKey || '').toUpperCase() !== fyTarget) continue;
      } else if (/^[A-Z]{3}-\d{4}$/.test(pk)) {
        if (String(e.monthKey || '').toUpperCase() !== pk) continue;
      }
      var q = Math.round(Number(e.dayQty) || 0);
      var v = Math.round(Number(e.daySale) || 0);
      var uKey1 = normKey43(e.unit || e.party);
      var uKey2 = normKey43(e.unitDisplay || '');
      if (uKey1) {
        if (!byUnit[uKey1]) byUnit[uKey1] = { qty: 0, val: 0, count: 0 };
        byUnit[uKey1].qty += q; byUnit[uKey1].val += v; byUnit[uKey1].count += 1;
      }
      if (uKey2 && uKey2 !== uKey1) {
        if (!byUnit[uKey2]) byUnit[uKey2] = { qty: 0, val: 0, count: 0 };
        byUnit[uKey2].qty += q; byUnit[uKey2].val += v; byUnit[uKey2].count += 1;
      }
    }
    return byUnit;
  }

  function enforceBaStaffLinkRightV1643() {
    var allowed = isBaStaffAllowedV1643();
    document.body.classList.toggle('krito-ba-disabled-v1643', !allowed);

    if (!allowed) {
      var btn = document.getElementById('kritoBaLinksBtnV1641');
      if (btn) btn.remove();

      var linksModal = document.getElementById('kritoBaLinksModalRootV1641');
      if (linksModal && linksModal.innerHTML) linksModal.innerHTML = '';

      var removedAny = false;
      var oldThs = document.querySelectorAll('th.krito-ba-th-v1641');
      if (oldThs.length > 0) {
        removedAny = true;
        for (var i = 0; i < oldThs.length; i++) oldThs[i].remove();
      }
      var oldTds = document.querySelectorAll('td.krito-ba-td-v1641');
      if (oldTds.length > 0) {
        removedAny = true;
        for (var j = 0; j < oldTds.length; j++) oldTds[j].remove();
      }
      if (removedAny) {
        try { window.dispatchEvent(new Event('resize')); } catch (e) {}
      }
      return false;
    }
    return true;
  }

  function formatBaValueInTfoot43(table, qIdx, vIdx) {
    if (!table) return;
    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (!tfoot || !tfoot.children[0]) return;
    var tr = tfoot.children[0];
    if (tr.children[qIdx]) tr.children[qIdx].style.color = '#065f46';
    var vCell = tr.children[vIdx];
    if (vCell) {
      var raw = String(vCell.textContent || '').trim();
      var num = parseFloat(raw.replace(/[₹,\s]/g, ''));
      if (!isNaN(num)) {
        vCell.innerHTML = '<span style="color:#047857;">' + fmtI43(num) + '</span>';
      }
    }
    if (typeof window.syncExcelFreezeAllTablesV1640 === 'function') {
      window.syncExcelFreezeAllTablesV1640();
    }
  }

  function injectBaColsIntoAllOpenUnitModalsV1643() {
    if (!enforceBaStaffLinkRightV1643()) return;

    var modals = document.querySelectorAll('.fs-modal-card');
    if (!modals || modals.length === 0) return;

    var byUnit = getUnitBaMapForActivePeriod43();

    for (var m = 0; m < modals.length; m++) {
      var card = modals[m];
      if (
        card.closest('#kritoBaLinksModalRootV1641') ||
        card.closest('#kritoBaDateModalRootV1641') ||
        card.closest('#kritoDateWiseDrillModalRootV1637') ||
        card.closest('#kritoDateUnitPopupRootV1637') ||
        card.closest('#kritoDateDetailModalRootV1626') ||
        card.closest('#kritoRep40PopupRoot') ||
        card.closest('#kritoRep40DateRoot')
      ) continue;

      var headEl = card.querySelector('.fs-modal-head');
      var headTxt = headEl ? String(headEl.textContent || '') : '';
      var isUnitModal = headTxt.indexOf('Active Stores Breakdown') !== -1 || headTxt.indexOf('Multi-Unit Locations') !== -1;
      if (!isUnitModal) continue;

      var isNonTertSingle = (headTxt.indexOf('Stock Data') !== -1 || headTxt.indexOf('Sell Out Data') !== -1 || headTxt.indexOf('Brand Order Data') !== -1 || headTxt.indexOf('Payment Coll Data') !== -1 || headTxt.indexOf('Target Sheet Data') !== -1);
      if (isNonTertSingle && headTxt.indexOf('Multi-Unit Locations') === -1) continue;

      var tbl = card.querySelector('table');
      if (!tbl || tbl.querySelector('th.krito-ba-th-v1641')) continue;

      var theadRow = tbl.querySelector('thead tr');
      var tbody = tbl.querySelector('tbody');
      if (!theadRow || !tbody) continue;

      var ths = Array.from(theadRow.children);
      var custIdx = -1, partyColIdx = -1;
      for (var c = 0; c < ths.length; c++) {
        var u = (ths[c].textContent || '').trim().toUpperCase();
        if (u.indexOf('CUSTOMER NAME') !== -1 || u.indexOf('UNIT / LOCATION') !== -1 || u.indexOf('ACTIVE STORE') !== -1) {
          custIdx = c;
        } else if (u.indexOf('PARTY / STORE') !== -1) {
          partyColIdx = c;
        }
      }
      if (custIdx < 0) continue;

      var modalParty = '';
      var tm = headTxt.match(/^\s*🏢?\s*(.+?)\s*[—–-]\s*Active Stores Breakdown/);
      if (tm) modalParty = tm[1].trim();

      var thVal = document.createElement('th');
      thVal.className = 'num krito-ba-th-v1641';
      thVal.setAttribute('data-orig-title-v1624', 'BA Value');
      thVal.setAttribute('data-orig-title-v1626', 'BA Val');
      thVal.textContent = 'BA Value';

      var thQty = document.createElement('th');
      thQty.className = 'num krito-ba-th-v1641';
      thQty.setAttribute('data-orig-title-v1624', 'BA Qty');
      thQty.setAttribute('data-orig-title-v1626', 'BA Qty');
      thQty.textContent = 'BA Qty';

      ths[custIdx].insertAdjacentElement('afterend', thVal);
      ths[custIdx].insertAdjacentElement('afterend', thQty);

      var rows = Array.from(tbody.children);
      var sumQ = 0, sumV = 0;
      var lastParty = modalParty;

      for (var r = 0; r < rows.length; r++) {
        var tr = rows[r];
        if (!tr || tr.tagName !== 'TR') continue;

        if (tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('expand-drawer-row')) {
          var dTd = tr.querySelector('td');
          if (dTd) dTd.setAttribute('colspan', String(theadRow.children.length));
          continue;
        }
        if (tr.children.length <= custIdx) continue;

        var isTot = tr.classList.contains('total-row') || tr.classList.contains('is-total-sub');
        var isSub = tr.classList.contains('krito-type-subrow-v1631');

        if (!isTot && !isSub && partyColIdx >= 0 && tr.children[partyColIdx]) {
          var pTxt = String(tr.children[partyColIdx].textContent || '').trim();
          if (pTxt && pTxt !== '↳') lastParty = pTxt;
        }

        var isNonTertSub = false;
        if (isSub) {
          var pill = tr.querySelector('.krito-type-pill-v1631');
          if (pill && !pill.classList.contains('krito-tp-TERTIARY')) isNonTertSub = true;
        }

        var tdQ = document.createElement('td');
        tdQ.className = 'num krito-ba-td-v1641';
        var tdV = document.createElement('td');
        tdV.className = 'num krito-ba-td-v1641';

        if (isTot) {
          tdQ.innerHTML = isNonTertSub ? '-' : ('<b>' + fmtQ43(sumQ) + '</b>');
          tdV.innerHTML = isNonTertSub ? '-' : ('<b>' + fmtI43(sumV) + '</b>');
        } else if (isNonTertSub) {
          tdQ.innerHTML = '-';
          tdV.innerHTML = '-';
        } else {
          var uCell = tr.children[custIdx];
          var bEl = uCell.querySelector('b');
          var uName = String(bEl ? bEl.textContent : uCell.textContent || '').trim();
          var rec = byUnit[normKey43(uName)];
          if (rec && (rec.qty > 0 || rec.val > 0 || rec.count > 0)) {
            sumQ += rec.qty;
            sumV += rec.val;
            tdQ.innerHTML = '<button type="button" class="krito-ba-pill-v1641" data-open-ba-dates-v1641="UNIT|' + esc43(lastParty || modalParty) + '|' + esc43(uName) + '" title="View Date-Wise BA Entries">' + fmtQ43(rec.qty) + '</button>';
            tdV.innerHTML = '<span class="krito-ba-val-v1641" data-open-ba-dates-v1641="UNIT|' + esc43(lastParty || modalParty) + '|' + esc43(uName) + '" title="View Date-Wise BA Entries">' + fmtI43(rec.val) + '</span>';
          } else {
            tdQ.innerHTML = '<span style="color:#94a3b8;font-weight:600;">0</span>';
            tdV.innerHTML = '<span style="color:#94a3b8;font-weight:600;">₹0</span>';
          }
        }

        tr.children[custIdx].insertAdjacentElement('afterend', tdV);
        tr.children[custIdx].insertAdjacentElement('afterend', tdQ);
      }

      var staleTf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
      if (staleTf) staleTf.remove();
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
      (function(targetTbl, qI, vI) {
        setTimeout(function() { formatBaValueInTfoot43(targetTbl, qI, vI); }, 50);
        setTimeout(function() { formatBaValueInTfoot43(targetTbl, qI, vI); }, 160);
      })(tbl, custIdx + 1, custIdx + 2);
    }
  }

  function fixMainStoreTableBaValueTotalCurrency43() {
    if (!isBaStaffAllowedV1643()) return;
    var tb = document.getElementById('liveStoreTbody');
    var tbl = tb ? tb.closest('table') : null;
    if (!tbl) return;
    var theadRow = tbl.querySelector('thead tr');
    if (!theadRow) return;
    var ths = Array.from(theadRow.children);
    var qIdx = -1, vIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      if (ths[i].classList.contains('krito-ba-th-v1641')) {
        if (qIdx < 0) qIdx = i;
        else if (vIdx < 0) vIdx = i;
      }
    }
    if (qIdx >= 0 && vIdx >= 0) {
      formatBaValueInTfoot43(tbl, qIdx, vIdx);
    }
  }

  function runAllV1643() {
    if (!enforceBaStaffLinkRightV1643()) return;
    injectBaColsIntoAllOpenUnitModalsV1643();
    setTimeout(fixMainStoreTableBaValueTotalCurrency43, 90);
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'runAllV1641C'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1643) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        runAllV1643();
        return res;
      };
      window[fn]._v1643 = true;
    }
  });

  window.addEventListener('click', function() {
    setTimeout(runAllV1643, 35);
    setTimeout(runAllV1643, 140);
  }, true);

  if (typeof MutationObserver === 'function') {
    var obs = new MutationObserver(function() {
      injectBaColsIntoAllOpenUnitModalsV1643();
    });
    obs.observe(document.body, { childList: true });
    var modalContainers = document.querySelectorAll('[id*="Modal"], [id*="modal"], [id*="Popup"]');
    for (var mc = 0; mc < modalContainers.length; mc++) {
      var mid = modalContainers[mc].id || '';
      if (mid !== 'kritoBaLinksModalRootV1641' && mid !== 'kritoBaDateModalRootV1641') {
        obs.observe(modalContainers[mc], { childList: true });
      }
    }
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    runAllV1643();
  }

})();

/* ===== BLOCK S031_fixLinkDefaultDataEverywhereOnlyV1647 ===== */
(function fixLinkDefaultDataEverywhereOnlyV1647() {

  if (window._kritoLinkDefaultFixV1647Installed) return;
  window._kritoLinkDefaultFixV1647Installed = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit')) return;

  var css = [
    '#kritoHeaderDataModeBtnV1638{display:none !important;}',
    '.krito-hdrmode-btn-v1647{display:inline-flex;align-items:center;gap:6px;margin-left:8px;padding:5px 11px;border-radius:8px;border:1.5px solid #059669;background:#ecfdf5;color:#065f46;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;vertical-align:middle;}',
    '.krito-hdrmode-btn-v1647:hover{filter:brightness(0.96);}',
    '.krito-hdrmode-btn-v1647.is-all{border-color:#2563eb;background:#eff6ff;color:#1d4ed8;box-shadow:0 2px 8px rgba(37,99,235,0.2);}',
    '.krito-hdrmode-tag-v1647{font-size:10px;font-weight:900;padding:1px 6px;border-radius:99px;background:rgba(15,23,42,0.08);}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1647Css';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var ALL_TYPES = ['TERTIARY', 'STOCK', 'SELL_OUT', 'BRAND_ORDER', 'PAYMENT_COLL', 'TARGET_SHEET'];

  window._kritoHeaderModeV1647 = 'DEFAULT';
  window._kritoHeaderModeV1641 = 'DEFAULT';

  var ORIG_LINK_CACHE = {};
  var isEnforcing = false;

  function esc47(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function fmtQ47(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function normValUp47(v) {
    var s = String(v == null ? '' : v).trim().toUpperCase().replace(/\s+/g, ' ');
    if (s === '' || s === '(BLANK)' || s === 'BLANK' || s === '(ENTER ATTRIBUTES)' || s === 'ENTER ATTRIBUTES' || s === '⚠️ (ENTER ATTRIBUTES)') {
      return '__BLANK_ATTR__';
    }
    return s;
  }

  function getCaseEntry47(obj, key) {
    if (!obj || typeof obj !== 'object' || !key) return null;
    if (key in obj) return obj[key];
    var up = String(key).trim().toUpperCase();
    var ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return obj[ks[i]];
    }
    return null;
  }

  function getActiveLinkObj47() {
    try {
      if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && typeof ACTIVE_LINK === 'object') {
        return ACTIVE_LINK;
      }
    } catch (e) {}
    try {
      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.links) {
        var qs = new URLSearchParams(window.location.search || '');
        var id = qs.get('id') || qs.get('link') || qs.get('l') || '';
        if (id && LIVE_PAYLOAD.links[id]) return LIVE_PAYLOAD.links[id];
      }
    } catch (e) {}
    return null;
  }

  function getActiveLinkKey47(lnk) {
    if (!lnk) return '';
    if (lnk.id) return String(lnk.id);
    if (lnk.title) return 'TITLE:' + String(lnk.title);
    var qs = new URLSearchParams(window.location.search || '');
    return 'URL:' + (qs.get('id') || qs.get('link') || 'DEFAULT');
  }

  function captureOriginalLinkPermissions47() {
    var lnk = getActiveLinkObj47();
    if (!lnk) return null;
    var key = getActiveLinkKey47(lnk);
    if (!(key in ORIG_LINK_CACHE)) {
      ORIG_LINK_CACHE[key] = {
        allowedHeaders: Array.isArray(lnk.allowedHeaders) ? lnk.allowedHeaders.slice() : [],
        defaultHeader: String(lnk.defaultHeader || ''),
        allowedHeaderValues: (lnk.allowedHeaderValues && typeof lnk.allowedHeaderValues === 'object')
          ? JSON.parse(JSON.stringify(lnk.allowedHeaderValues))
          : {}
      };
    }
    return ORIG_LINK_CACHE[key];
  }

  function getAllHeadersAcrossBrandDatasets47() {
    var set = new Set();
    try {
      var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
        ALL_TYPES.forEach(function(tk) {
          var bObj = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br];
          if (!bObj) return;
          Object.keys(bObj).forEach(function(pk) {
            var p = bObj[pk];
            if (p && p.attributes) {
              Object.keys(p.attributes).forEach(function(h) { if (h) set.add(h); });
            }
          });
        });
        if (LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) {
          Object.keys(LIVE_PAYLOAD.brands[br]).forEach(function(pk) {
            var p = LIVE_PAYLOAD.brands[br][pk];
            if (p && p.attributes) {
              Object.keys(p.attributes).forEach(function(h) { if (h) set.add(h); });
            }
          });
        }
      }
    } catch (e) {}
    return Array.from(set).sort();
  }

  function getAllValuesForHeaderAcrossBrand47(headerName) {
    var set = new Set();
    try {
      var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets) {
        ALL_TYPES.forEach(function(tk) {
          var bObj = LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br];
          if (!bObj) return;
          Object.keys(bObj).forEach(function(pk) {
            var aObj = bObj[pk] && bObj[pk].attributes ? getCaseEntry47(bObj[pk].attributes, headerName) : null;
            if (!aObj) return;
            if (Array.isArray(aObj.values)) aObj.values.forEach(function(v) { set.add(v); });
            if (aObj.totals) Object.keys(aObj.totals).forEach(function(v) { set.add(v); });
          });
        });
      }
    } catch (e) {}
    return Array.from(set);
  }

  function getPeriodDataForType47(typeKey) {
    try {
      if ((typeKey === 'STOCK' || typeKey === 'SELL_OUT' || typeKey === 'TARGET_SHEET') && typeof window.getAggregatedDataForTypeV1640 === 'function') {
        var agg = window.getAggregatedDataForTypeV1640(typeKey);
        if (agg) return agg;
      }
      var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : '';
      var pk = (typeof ACTIVE_MONTH !== 'undefined') ? ACTIVE_MONTH : '';
      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
        var ds = LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[typeKey];
        if (ds && ds[br] && ds[br][pk]) return ds[br][pk];
        if (typeKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br] && LIVE_PAYLOAD.brands[br][pk]) {
          return LIVE_PAYLOAD.brands[br][pk];
        }
      }
    } catch (e) {}
    return null;
  }

  function readManualPartialTickSetFromDom47(headerName) {
    try {
      var bar = document.querySelector('.attr-bar');
      if (!bar) return null;
      var hUp = String(headerName || '').trim().toUpperCase();
      var divs = bar.querySelectorAll('div');
      for (var i = 0; i < divs.length; i++) {
        var box = divs[i];
        var chks = box.querySelectorAll('input[type="checkbox"]');
        if (chks.length === 0) continue;
        var firstTxt = (box.firstElementChild ? box.firstElementChild.textContent : '').toUpperCase();
        if (firstTxt.indexOf(hUp) === -1 || firstTxt.indexOf('TICKED') === -1) continue;

        var checkedCount = 0;
        var tickedNormSet = new Set();
        for (var j = 0; j < chks.length; j++) {
          if (!chks[j].checked) continue;
          checkedCount++;
          var rawVal = '';
          var oc = chks[j].getAttribute('onchange') || chks[j].getAttribute('onclick') || '';
          var mOc = oc.match(/['"]([^'"]+)['"]\s*,\s*['"]([^'"]*)['"]/);
          if (mOc) {
            rawVal = mOc[2];
          } else if (chks[j].getAttribute('data-val') !== null) {
            rawVal = chks[j].getAttribute('data-val');
          } else if (chks[j].value && chks[j].value !== 'on') {
            rawVal = chks[j].value;
          } else {
            var lbl = chks[j].closest('label') || chks[j].parentElement;
            if (lbl) {
              var fullT = lbl.getAttribute('title') || '';
              if (!fullT) {
                var sp = lbl.querySelector('span');
                fullT = sp ? sp.textContent : lbl.textContent;
              }
              rawVal = String(fullT || '').replace(/\+\s*[\d,]+/g, '').replace(/⚠️|📌/g, '').trim();
            }
          }
          tickedNormSet.add(normValUp47(rawVal));
        }

        if (checkedCount === chks.length) return null;
        return tickedNormSet;
      }
    } catch (e) {}
    return null;
  }

  // =========================================================================
  // AUTHORITATIVE FILTER ENGINE (TABLES, TOP TOTALS, DRAWERS, SELL THRU, KPI'S)
  // =========================================================================
  function getAuthoritativeAllowedSet47(headerName) {
    var orig = captureOriginalLinkPermissions47();
    var mode = window._kritoHeaderModeV1647 || 'DEFAULT';
    var manualPartial = readManualPartialTickSetFromDom47(headerName);

    if (mode === 'ALL') {
      return manualPartial; // null = 100% ALL values shown
    }

    var permArr = (orig && orig.allowedHeaderValues) ? getCaseEntry47(orig.allowedHeaderValues, headerName) : null;

    if (Array.isArray(permArr) && permArr.length > 0) {
      var permSet = new Set();
      for (var i = 0; i < permArr.length; i++) {
        permSet.add(normValUp47(permArr[i]));
      }
      if (manualPartial) {
        var inter = new Set();
        permSet.forEach(function(v) { if (manualPartial.has(v)) inter.add(v); });
        return inter;
      }
      return permSet;
    }

    if (manualPartial) return manualPartial;
    try {
      if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS) {
        var s = getCaseEntry47(SELECTED_ATTR_SUBVALS, headerName);
        if (s instanceof Set && s.size > 0) {
          var out = new Set();
          s.forEach(function(v) { out.add(normValUp47(v)); });
          return out;
        }
      }
    } catch (e) {}
    return null;
  }

  function sumAttrMapV1647(valMap, headerName) {
    if (!valMap || typeof valMap !== 'object') return { qty: 0, count: 0, entries: [] };
    var allowSet = getAuthoritativeAllowedSet47(headerName);
    var sum = 0, entries = [];
    var ks = Object.keys(valMap);
    for (var i = 0; i < ks.length; i++) {
      var v = ks[i];
      if (allowSet !== null && !allowSet.has(normValUp47(v))) continue;
      var q = Number(valMap[v]) || 0;
      if (q === 0) continue;
      sum += q;
      entries.push({ val: v, qty: q });
    }
    entries.sort(function(a, b) { return b.qty - a.qty; });
    return { qty: sum, count: entries.length, entries: entries };
  }

  window.getStrictAllowedHeaderSetV1641 = getAuthoritativeAllowedSet47;
  window.sumAttrMapStrictV1641 = sumAttrMapV1647;
  window.sumAttrMapV1647 = sumAttrMapV1647;

  // =========================================================================
  // TOGGLE BETWEEN "🔒 Link Default Data" AND "🌐 All Header Data"
  // =========================================================================
  function syncActiveLinkPermissionsToCurrentMode47() {
    var lnk = getActiveLinkObj47();
    var orig = captureOriginalLinkPermissions47();
    if (!lnk || !orig) return;

    var isAll = (window._kritoHeaderModeV1647 === 'ALL');
    window._kritoHeaderModeV1641 = window._kritoHeaderModeV1647;

    if (isAll) {
      lnk.allowedHeaders = getAllHeadersAcrossBrandDatasets47();
      lnk.allowedHeaderValues = {};
      try {
        if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS) {
          lnk.allowedHeaders.forEach(function(h) {
            var allVals = getAllValuesForHeaderAcrossBrand47(h);
            if (allVals.length > 0) SELECTED_ATTR_SUBVALS[h] = new Set(allVals);
          });
        }
      } catch (e) {}
    } else {
      lnk.allowedHeaders = orig.allowedHeaders.slice();
      lnk.allowedHeaderValues = JSON.parse(JSON.stringify(orig.allowedHeaderValues));
      try {
        if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS) {
          Object.keys(orig.allowedHeaderValues).forEach(function(h) {
            var arr = orig.allowedHeaderValues[h];
            if (Array.isArray(arr) && arr.length > 0) {
              SELECTED_ATTR_SUBVALS[h] = new Set(arr);
            }
          });
        }
        if (orig.allowedHeaders.length > 0) {
          var allowedHSet = new Set(orig.allowedHeaders);
          if (typeof SELECTED_ATTR_HEADERS !== 'undefined' && Array.isArray(SELECTED_ATTR_HEADERS)) {
            var kept = SELECTED_ATTR_HEADERS.filter(function(h) { return allowedHSet.has(h); });
            if (kept.length === 0 && orig.allowedHeaders[0]) kept = [orig.defaultHeader || orig.allowedHeaders[0]];
            SELECTED_ATTR_HEADERS.length = 0;
            kept.forEach(function(h) { SELECTED_ATTR_HEADERS.push(h); });
          }
          if (typeof ACTIVE_ATTR_HEADERS !== 'undefined' && Array.isArray(ACTIVE_ATTR_HEADERS)) {
            var kept2 = ACTIVE_ATTR_HEADERS.filter(function(h) { return allowedHSet.has(h); });
            if (kept2.length === 0 && orig.allowedHeaders[0]) kept2 = [orig.defaultHeader || orig.allowedHeaders[0]];
            ACTIVE_ATTR_HEADERS.length = 0;
            kept2.forEach(function(h) { ACTIVE_ATTR_HEADERS.push(h); });
          }
        }
      } catch (e) {}
    }
  }

  function toggleLinkDefaultModeV1647() {
    captureOriginalLinkPermissions47();
    window._kritoHeaderModeV1647 = (window._kritoHeaderModeV1647 === 'ALL') ? 'DEFAULT' : 'ALL';
    syncActiveLinkPermissionsToCurrentMode47();

    if (typeof window.renderApp === 'function') {
      window.renderApp();
    }
    enforceAllTablesTotalsAndDrawers47();
    setTimeout(enforceAllTablesTotalsAndDrawers47, 80);
    setTimeout(enforceAllTablesTotalsAndDrawers47, 220);
  }
  window.toggleLinkDefaultModeV1647 = toggleLinkDefaultModeV1647;

  // =========================================================================
  // MOUNT CLEAN BUTTON IN .attr-bar & TAKE OVER REPORT MODE BUTTONS
  // =========================================================================
  function mountCleanModeButton47() {
    var isAll = (window._kritoHeaderModeV1647 === 'ALL');
    var labelHtml = isAll
      ? '<span>🌐 All Header Data</span><span class="krito-hdrmode-tag-v1647">⇄ Link Default</span>'
      : '<span>🔒 Link Default Data</span><span class="krito-hdrmode-tag-v1647">⇄ Show All</span>';

    var attrBar = document.querySelector('.attr-bar');
    if (attrBar) {
      var btn = document.getElementById('kritoHeaderDataModeBtnV1647');
      var anchor = document.getElementById('kritoHeaderDataModeBtnV1638')
        || document.getElementById('kritoHeaderLayoutToggleBtnV1624')
        || attrBar.querySelector('select');
      if (anchor) {
        if (!btn) {
          btn = document.createElement('button');
          btn.id = 'kritoHeaderDataModeBtnV1647';
          btn.type = 'button';
          btn.className = 'krito-hdrmode-btn-v1647';
          btn.setAttribute('data-hdrmode-v1647', '1');
        }
        btn.classList.toggle('is-all', isAll);
        btn.innerHTML = labelHtml;
        btn.title = isAll
          ? 'Showing ALL Headers & ALL Sub-Values (Click to switch back to Link Default permissions)'
          : 'Showing ONLY Permitted Link Default Headers & Sub-Values (Click to Show All Data)';
        if (btn.previousElementSibling !== anchor) {
          anchor.insertAdjacentElement('afterend', btn);
        }
      }
    }

    var repBtns = document.querySelectorAll('[data-rep41-act*="TOGGLE_HDR_MODE"], [data-rep40-act*="TOGGLE_HDR_MODE"], [data-hdrmode-rep-v1647]');
    for (var i = 0; i < repBtns.length; i++) {
      repBtns[i].removeAttribute('data-rep41-act');
      repBtns[i].removeAttribute('data-rep40-act');
      repBtns[i].setAttribute('data-hdrmode-v1647', '1');
      repBtns[i].setAttribute('data-hdrmode-rep-v1647', '1');
      repBtns[i].classList.toggle('is-all', isAll);
      repBtns[i].innerHTML = isAll
        ? '<span>🌐 All Header Data</span><span class="krito-hdrmode-tag-v1638">⇄ Link Default</span>'
        : '<span>🔒 Link Default</span><span class="krito-hdrmode-tag-v1638">⇄ Show All</span>';
    }
  }

  // =========================================================================
  // ENFORCE ON ALL TABLES + TOP STICKY TOTALS + OPEN INLINE DRAWERS
  // =========================================================================
  function getTableHeaderColsInfo47(theadRow) {
    var partyIdx = -1;
    var hdrCols = [];
    if (!theadRow) return { partyIdx: -1, hdrCols: [] };
    var ths = Array.from(theadRow.children);
    for (var c = 0; c < ths.length; c++) {
      var raw = (ths[c].getAttribute('data-orig-title-v1626') || ths[c].getAttribute('data-orig-title-v1624') || ths[c].textContent || '')
        .replace(/❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim();
      var up = raw.toUpperCase();
      if (up.indexOf('PARTY / STORE') !== -1 || up.indexOf('CUSTOMER NAME') !== -1 || up.indexOf('UNIT / LOCATION') !== -1) {
        if (partyIdx < 0) partyIdx = c;
      }
      if ((ths[c].textContent || '').indexOf('📌') !== -1 || raw.replace(/📌/g, '').trim().indexOf('Master_') === 0) {
        hdrCols.push({ idx: c, hName: raw.replace(/📌/g, '').trim() });
      }
    }
    return { partyIdx: partyIdx, hdrCols: hdrCols };
  }

  function extractRowTypeKey47(tr, fallbackType) {
    var pill = tr.querySelector('.krito-type-pill-v1631');
    if (pill) {
      var cls = String(pill.className || '').split(/\s+/).find(function(x) { return x.indexOf('krito-tp-') === 0; });
      if (cls) return cls.slice('krito-tp-'.length);
    }
    return fallbackType;
  }

  function enforceOnSingleTable47(table, isStoreTable) {
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var info = getTableHeaderColsInfo47(theadRow);
    if (info.hdrCols.length === 0) return;

    var primaryType = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
    var rows = Array.from(tbody.children);
    var lastEntity = '';
    var computedTotalsByType = {};

    for (var i = 0; i < rows.length; i++) {
      var tr = rows[i];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('krito-gfilt-unit-row-v1637') || tr.classList.contains('krito-sub-unit-drawer-v1633')) continue;

      var isSub = tr.classList.contains('krito-type-subrow-v1631');
      var isTot = tr.classList.contains('total-row') || tr.classList.contains('is-total-sub');
      var rowType = isSub ? extractRowTypeKey47(tr, primaryType) : primaryType;

      if (!isSub && !isTot) {
        if (isStoreTable && info.partyIdx >= 0 && tr.children[info.partyIdx]) {
          var b = tr.children[info.partyIdx].querySelector('b');
          lastEntity = String(b ? b.textContent : tr.children[info.partyIdx].textContent || '').trim();
        } else if (!isStoreTable && tr.children[0]) {
          lastEntity = String(tr.children[0].textContent || '').trim();
        }
      }

      var pData = getPeriodDataForType47(rowType);
      if (!pData || !pData.attributes) continue;

      var isHiddenRow = (tr.style.display === 'none' && !tr.classList.contains('krito-bottom-tot-hidden-v1639'));
      if (!computedTotalsByType[rowType]) computedTotalsByType[rowType] = {};

      for (var h = 0; h < info.hdrCols.length; h++) {
        var hc = info.hdrCols[h];
        var td = tr.children[hc.idx];
        if (!td) continue;

        var attrObj = getCaseEntry47(pData.attributes, hc.hName);
        if (!attrObj) continue;

        if (isTot) {
          var totQty = (computedTotalsByType[rowType][hc.idx] !== undefined)
            ? computedTotalsByType[rowType][hc.idx]
            : sumAttrMapV1647(attrObj.totals, hc.hName).qty;
          var newTotHtml = totQty > 0 ? ('<b>' + fmtQ47(totQty) + ' Qty</b>') : '<span style="color:#94a3b8;">-</span>';
          if (td.innerHTML !== newTotHtml) td.innerHTML = newTotHtml;
        } else {
          var srcMap = isStoreTable
            ? getCaseEntry47(attrObj.byStore, lastEntity)
            : getCaseEntry47(attrObj.byManager, lastEntity);
          var sm = sumAttrMapV1647(srcMap, hc.hName);

          if (!isHiddenRow) {
            computedTotalsByType[rowType][hc.idx] = (computedTotalsByType[rowType][hc.idx] || 0) + sm.qty;
          }

          var existingBtn = td.querySelector('button');
          var isCurrentlyOpen = !!(existingBtn && (existingBtn.classList.contains('is-open-v1634') || (existingBtn.textContent || '').indexOf('−') !== -1));

          if (isSub || td.querySelector('[data-open-sub-attr-v1633]')) {
            var newBtnHtml = sm.count > 0
              ? ('<button type="button" class="krito-sub-attr-btn-v1633' + (isCurrentlyOpen ? ' is-open-v1634' : '') + '" data-open-sub-attr-v1633="1" data-type="' + esc47(rowType) + '" data-scope="' + (isStoreTable ? 'STORE' : 'MANAGER') + '" data-entity="' + esc47(lastEntity) + '" data-hdr="' + esc47(hc.hName) + '"><span class="krito-sub-attr-ico-v1633">' + (isCurrentlyOpen ? '−' : '+') + '</span><span>' + fmtQ47(sm.qty) + ' Qty</span><span class="krito-sub-attr-cnt-v1633">(' + sm.count + ')</span></button>')
              : '<span style="color:#94a3b8;">-</span>';
            if (td.innerHTML !== newBtnHtml) td.innerHTML = newBtnHtml;
          } else if (existingBtn) {
            var curTxt = existingBtn.textContent || '';
            if (curTxt.indexOf(fmtQ47(sm.qty) + ' Qty') === -1) {
              var spans = existingBtn.querySelectorAll('span');
              if (spans.length >= 2) {
                spans[1].textContent = fmtQ47(sm.qty) + ' Qty';
                if (spans[2]) spans[2].textContent = '(' + sm.count + ')';
              }
            }
          }
        }
      }
    }

    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (tfoot) {
      var tfRows = Array.from(tfoot.children);
      for (var t = 0; t < tfRows.length; t++) {
        var tfTr = tfRows[t];
        var tfType = extractRowTypeKey47(tfTr, primaryType);
        var tfData = getPeriodDataForType47(tfType);
        if (!tfData || !tfData.attributes) continue;
        for (var h2 = 0; h2 < info.hdrCols.length; h2++) {
          var hc2 = info.hdrCols[h2];
          var tfTd = tfTr.children[hc2.idx];
          if (!tfTd) continue;
          var aObj2 = getCaseEntry47(tfData.attributes, hc2.hName);
          if (!aObj2) continue;
          var finalTot = (computedTotalsByType[tfType] && computedTotalsByType[tfType][hc2.idx] !== undefined)
            ? computedTotalsByType[tfType][hc2.idx]
            : sumAttrMapV1647(aObj2.totals, hc2.hName).qty;
          var tfHtml = finalTot > 0 ? ('<b>' + fmtQ47(finalTot) + ' Qty</b>') : '<span style="color:#94a3b8;">-</span>';
          if (tfTd.innerHTML !== tfHtml) tfTd.innerHTML = tfHtml;
        }
      }
    }
  }

  function enforceOnAllOpenInlineDrawers47() {
    var drawers = document.querySelectorAll('tr.krito-inline-attr-drawer-v1634[data-iad-key]');
    for (var i = 0; i < drawers.length; i++) {
      var dr = drawers[i];
      var key = dr.getAttribute('data-iad-key') || '';
      var pts = key.split('|');
      if (pts.length < 4) continue;
      var typeKey = pts[0], scope = pts[1], entity = pts[2], hdrName = pts.slice(3).join('|');
      var pData = getPeriodDataForType47(typeKey);
      var attrObj = (pData && pData.attributes) ? getCaseEntry47(pData.attributes, hdrName) : null;
      if (!attrObj) continue;

      var srcMap = (scope === 'MANAGER')
        ? getCaseEntry47(attrObj.byManager, entity)
        : getCaseEntry47(attrObj.byStore, entity);
      var sumObj = sumAttrMapV1647(srcMap, hdrName);

      var totPill = dr.querySelector('.krito-iad-tot-pill-v1634');
      var targetTotTxt = 'Total Qty: ' + fmtQ47(sumObj.qty);
      if (totPill && totPill.textContent !== targetTotTxt) {
        totPill.textContent = targetTotTxt;
      }

      var grid = dr.querySelector('.krito-iad-grid-v1634');
      if (grid) {
        var newGridHtml = sumObj.entries.map(function(e) {
          var pct = sumObj.qty ? ((e.qty / sumObj.qty) * 100).toFixed(1) : '0.0';
          return '<div class="krito-iad-pill-v1634"><span>' + esc47(e.val) + '</span><span class="krito-iad-pill-qty-v1634">' + fmtQ47(e.qty) + '</span><span class="krito-iad-pill-pct-v1634">(' + pct + '%)</span></div>';
        }).join('') || '<span style="font-size:11.5px;color:#64748b;font-weight:700;">No permitted header data in Link Default mode (Click "Show All" above to view all).</span>';
        if (grid.innerHTML !== newGridHtml) {
          grid.innerHTML = newGridHtml;
        }
      }
    }
  }

  function enforceAllTablesTotalsAndDrawers47() {
    if (isEnforcing) return;
    isEnforcing = true;
    try {
      captureOriginalLinkPermissions47();
      mountCleanModeButton47();

      var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
      if (bar) {
        var mCard = bar.parentElement;
        while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
        if (mCard) enforceOnSingleTable47(mCard.querySelector('table'), false);
      }

      var sTb = document.getElementById('liveStoreTbody');
      if (sTb) enforceOnSingleTable47(sTb.closest('table'), true);

      enforceOnAllOpenInlineDrawers47();
    } finally {
      isEnforcing = false;
    }
  }
  window.enforceLinkDefaultEverywhereV1647 = enforceAllTablesTotalsAndDrawers47;

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var myBtn = t.closest('#kritoHeaderDataModeBtnV1647, [data-hdrmode-v1647]');
    if (myBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      toggleLinkDefaultModeV1647();
      return;
    }

    if (t.closest('[data-open-sub-attr-v1633]') || t.closest('.attr-bar') || t.closest('#kritoMultiTypeBtnBarV1631') || t.closest('.krito-mtmon-wrap-v1640')) {
      setTimeout(enforceAllTablesTotalsAndDrawers47, 0);
      setTimeout(enforceAllTablesTotalsAndDrawers47, 65);
      setTimeout(enforceAllTablesTotalsAndDrawers47, 170);
    }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.closest && (el.closest('.attr-bar') || el.closest('.krito-mtmon-wrap-v1640'))) {
      setTimeout(enforceAllTablesTotalsAndDrawers47, 20);
      setTimeout(enforceAllTablesTotalsAndDrawers47, 90);
    }
  }, true);

  if (typeof MutationObserver === 'function') {
    var rafPending = false;
    var obs = new MutationObserver(function() {
      if (isEnforcing || rafPending) return;
      rafPending = true;
      requestAnimationFrame(function() {
        rafPending = false;
        enforceAllTablesTotalsAndDrawers47();
      });
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'runAllV1640A', 'runAllV1641A', 'runAllV1641C'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1647) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        enforceAllTablesTotalsAndDrawers47();
        return res;
      };
      window[fn]._v1647 = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    enforceAllTablesTotalsAndDrawers47();
  }

})();

/* ===== BLOCK S032_installHero4LyDetailsAndTopCalendarViewV1648 ===== */
(function installHero4LyDetailsAndTopCalendarViewV1648() {

  if (window._kritoV1648Installed) return;
  window._kritoV1648Installed = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit')) return;

  var css = [
    '.krito-ly4-wrap-v1648{margin-top:8px;padding-top:7px;border-top:1px dashed rgba(148,163,184,0.32);display:flex;flex-direction:column;gap:4px;font-size:10.5px;line-height:1.25;}',
    '.krito-ly4-row-v1648{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:3px 6px;border-radius:6px;background:rgba(15,23,42,0.48);border:1px solid rgba(148,163,184,0.16);}',
    '.krito-ly4-lbl-v1648{color:#cbd5e1;font-weight:700;font-size:9.8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1 1 auto;min-width:0;}',
    '.krito-ly4-lbl-v1648 b{color:#e2e8f0;font-weight:800;}',
    '.krito-ly4-subcur-v1648{display:block;font-size:8.8px;color:#38bdf8;font-weight:700;margin-top:1px;}',
    '.krito-ly4-right-v1648{display:inline-flex;align-items:center;gap:5px;flex-shrink:0;white-space:nowrap;}',
    '.krito-ly4-val-v1648{color:#f8fafc;font-weight:800;font-size:10.2px;}',
    '.krito-ly4-pct-v1648{display:inline-block;padding:1px 5px;border-radius:4px;font-size:9.2px;font-weight:900;min-width:44px;text-align:center;}',
    '.krito-ly4-pct-v1648.is-up{background:rgba(22,163,74,0.22);color:#4ade80;border:1px solid rgba(74,222,128,0.35);}',
    '.krito-ly4-pct-v1648.is-dn{background:rgba(220,38,38,0.22);color:#fca5a5;border:1px solid rgba(252,165,165,0.35);}',
    '.krito-ly4-pct-v1648.is-new{background:rgba(14,165,233,0.22);color:#7dd3fc;border:1px solid rgba(125,211,252,0.35);}',
    '.krito-ly4-pct-v1648.is-na{background:rgba(100,116,139,0.25);color:#94a3b8;border:1px solid rgba(148,163,184,0.25);}',

    '.krito-cal-wrap-v1648{display:inline-flex;align-items:center;gap:4px;vertical-align:middle;}',
    '.krito-cal-btn-v1648{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:8px;border:1.5px solid #38bdf8;background:#ffffff;color:#0f172a;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;height:34px;box-sizing:border-box;}',
    '.krito-cal-btn-v1648:hover{background:#f0f9ff;border-color:#0284c7;}',
    '.krito-cal-btn-v1648.is-active{background:linear-gradient(135deg,#0284c7,#2563eb);color:#ffffff;border-color:#7dd3fc;box-shadow:0 2px 10px rgba(2,132,199,0.35);}',
    '.krito-cal-clr-v1648{display:inline-flex;align-items:center;justify-content:center;width:28px;height:34px;border-radius:8px;border:1.5px solid #fca5a5;background:#fee2e2;color:#b91c1c;font-size:12px;font-weight:900;cursor:pointer;}',
    '.krito-cal-clr-v1648:hover{background:#ef4444;color:#ffffff;}',

    '#kritoCalModalRootV1648 .krito-cal-backdrop-v1648{position:fixed;inset:0;background:rgba(15,23,42,0.72);backdrop-filter:blur(3px);z-index:100060;display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;}',
    '.krito-cal-card-v1648{background:#ffffff;width:820px;max-width:98vw;max-height:94vh;border-radius:16px;border:2px solid #0284c7;box-shadow:0 24px 60px rgba(15,23,42,0.45);display:flex;flex-direction:column;overflow:hidden;color:#0f172a;}',
    '.krito-cal-head-v1648{background:linear-gradient(135deg,#0f172a,#1e293b);color:#ffffff;padding:13px 16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;}',
    '.krito-cal-toolbar-v1648{background:#f8fafc;border-bottom:1.5px solid #e2e8f0;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;}',
    '.krito-cal-nav-v1648{display:inline-flex;align-items:center;gap:6px;}',
    '.krito-cal-nav-btn-v1648{padding:5px 10px;border-radius:7px;border:1.5px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:12px;font-weight:800;cursor:pointer;}',
    '.krito-cal-nav-btn-v1648:hover{background:#eef2ff;border-color:#6366f1;}',
    '.krito-cal-presets-v1648{display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:8px 14px;background:#ffffff;border-bottom:1px solid #e2e8f0;}',
    '.krito-cal-pre-btn-v1648{padding:4px 9px;border-radius:6px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11px;font-weight:800;cursor:pointer;}',
    '.krito-cal-pre-btn-v1648:hover{background:#e0f2fe;border-color:#0284c7;color:#0369a1;}',
    '.krito-cal-body-v1648{padding:12px 14px;overflow-y:auto;flex:1;background:#ffffff;}',
    '.krito-cal-dow-v1648{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-bottom:6px;text-align:center;font-size:11px;font-weight:900;color:#475569;text-transform:uppercase;}',
    '.krito-cal-grid-v1648{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;}',
    '.krito-cal-cell-v1648{min-height:68px;border:1.5px solid #e2e8f0;border-radius:9px;padding:5px 6px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;background:#ffffff;transition:0.12s;box-sizing:border-box;position:relative;}',
    '.krito-cal-cell-v1648:hover{border-color:#0284c7;background:#f0f9ff;transform:translateY(-1px);}',
    '.krito-cal-cell-v1648.is-empty{background:#f8fafc;border-color:#f1f5f9;cursor:default;pointer-events:none;}',
    '.krito-cal-cell-v1648.has-data{background:#f0fdf4;border-color:#86efac;}',
    '.krito-cal-cell-v1648.in-range{background:#dbeafe !important;border-color:#3b82f6 !important;}',
    '.krito-cal-cell-v1648.is-edge{background:linear-gradient(135deg,#2563eb,#1d4ed8) !important;border-color:#1e40af !important;color:#ffffff !important;box-shadow:0 3px 10px rgba(37,99,235,0.35);}',
    '.krito-cal-cell-v1648.is-edge .c-day, .krito-cal-cell-v1648.is-edge .c-qty, .krito-cal-cell-v1648.is-edge .c-val, .krito-cal-cell-v1648.is-edge .c-ly{color:#ffffff !important;}',
    '.krito-cal-cell-v1648 .c-top{display:flex;justify-content:space-between;align-items:center;}',
    '.krito-cal-cell-v1648 .c-day{font-size:12px;font-weight:900;color:#0f172a;}',
    '.krito-cal-cell-v1648 .c-qty{font-size:10.5px;font-weight:800;color:#047857;}',
    '.krito-cal-cell-v1648 .c-val{font-size:10px;font-weight:800;color:#0369a1;}',
    '.krito-cal-cell-v1648 .c-ly{font-size:8.8px;font-weight:700;color:#64748b;}',
    '.krito-cal-foot-v1648{background:#f1f5f9;border-top:1.5px solid #cbd5e1;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;}',
    '@media (max-width:640px){.krito-cal-cell-v1648{min-height:54px;padding:3px 4px;}.krito-cal-cell-v1648 .c-val,.krito-cal-cell-v1648 .c-ly{font-size:8.5px;}}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV1648Css';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var calModalRoot = document.getElementById('kritoCalModalRootV1648');
  if (!calModalRoot) {
    calModalRoot = document.createElement('div');
    calModalRoot.id = 'kritoCalModalRootV1648';
    document.body.appendChild(calModalRoot);
  }

  var FY_MON_ORDER = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR'];
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var NUM_MON = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var FULL_MON = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var CAL = {
    active: false,
    fromIso: '',
    toIso: '',
    modalOpen: false,
    viewYear: new Date().getFullYear(),
    viewMonth: new Date().getMonth() + 1,
    draftFrom: '',
    draftTo: '',
    lastContextKey: ''
  };
  window._kritoTopCalendarStateV1648 = CAL;

  var isPatchingDom = false;

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc48(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function fmtQ48(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function fmtI48(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function fmtCompactINR48(v) {
    var n = Math.round(Number(v) || 0);
    var abs = Math.abs(n);
    var sign = n < 0 ? '-' : '';
    if (abs >= 10000000) return sign + '₹' + (abs / 10000000).toFixed(2) + 'Cr';
    if (abs >= 100000) return sign + '₹' + (abs / 100000).toFixed(2) + 'L';
    if (abs >= 1000) return sign + '₹' + (abs / 1000).toFixed(1) + 'k';
    return sign + '₹' + abs;
  }
  function fmtIsoHuman48(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return iso || '';
    return m[3] + ' ' + (SHORT_MON[parseInt(m[2], 10)] || m[2]) + ' ' + m[1];
  }
  function shiftIsoYear48(iso, delta) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return '';
    return (parseInt(m[1], 10) + delta) + '-' + m[2] + '-' + m[3];
  }
  function monthToFy48(mKey) {
    var m = String(mKey || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m) return '';
    var y = parseInt(m[2], 10);
    var sy = (m[1] === 'JAN' || m[1] === 'FEB' || m[1] === 'MAR') ? (y - 1) : y;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftFy48(fyKey, delta) {
    var m = String(fyKey || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return '';
    var sy = parseInt(m[1], 10) + delta;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function getMonthsForFy48(fyKey) {
    var m = String(fyKey || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return [];
    var sy = parseInt(m[1], 10);
    return FY_MON_ORDER.map(function(mon) {
      var yr = (mon === 'JAN' || mon === 'FEB' || mon === 'MAR') ? (sy + 1) : sy;
      return mon + '-' + yr;
    });
  }
  function shiftMonthKey48(mKey, deltaYears) {
    var m = String(mKey || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m) return '';
    return m[1] + '-' + (parseInt(m[2], 10) + deltaYears);
  }

  function getActiveType48() {
    return (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
  }
  function getActiveBrand48() {
    return (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
  }
  function getActivePeriod48() {
    return (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
  }

  function getBrandDataset48(typeKeyOpt, brandOpt) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var tk = typeKeyOpt || getActiveType48();
      var br = brandOpt || getActiveBrand48();
      if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) {
        return LIVE_PAYLOAD.datasets[tk][br];
      }
      if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) {
        return LIVE_PAYLOAD.brands[br];
      }
    } catch (e) {}
    return null;
  }

  function getPeriodObj48(periodKey, typeKeyOpt, brandOpt) {
    var ds = getBrandDataset48(typeKeyOpt, brandOpt);
    return (ds && periodKey && ds[periodKey]) ? ds[periodKey] : null;
  }

  function isCompareLyOn48() {
    try {
      if (typeof COMPARE_LY !== 'undefined') return !!COMPARE_LY;
    } catch (e) {}
    var chks = document.querySelectorAll('input[type="checkbox"]');
    for (var i = 0; i < chks.length; i++) {
      var lbl = chks[i].closest('label') || chks[i].parentElement;
      if (lbl && (lbl.textContent || '').toUpperCase().indexOf('COMPARE LY') !== -1) {
        return !!chks[i].checked;
      }
    }
    return true;
  }

  function getActiveClusterAndPartyFilter48() {
    var clusterUp = '', partyLow = '';
    try {
      var gf = window._kritoGlobalFilterV1637;
      if (gf) {
        if (gf.cluster) clusterUp = String(gf.cluster).trim().toUpperCase();
        if (gf.party) partyLow = String(gf.party).trim().toLowerCase();
      }
    } catch (e) {}
    if (!clusterUp) {
      var sels = document.querySelectorAll('select');
      for (var i = 0; i < sels.length; i++) {
        var firstOpt = sels[i].options && sels[i].options[0] ? (sels[i].options[0].textContent || '') : '';
        if (firstOpt.toUpperCase().indexOf('ALL CLUSTERS') !== -1) {
          var v = String(sels[i].value || '').trim().toUpperCase();
          if (v && v !== 'ALL') clusterUp = v;
          break;
        }
      }
    }
    if (!partyLow) {
      var inps = document.querySelectorAll('input[type="text"], input[type="search"]');
      for (var j = 0; j < inps.length; j++) {
        var ph = (inps[j].getAttribute('placeholder') || '').toUpperCase();
        if (ph.indexOf('SEARCH PARTY') !== -1 && inps[j].value) {
          partyLow = String(inps[j].value).trim().toLowerCase();
          break;
        }
      }
    }
    return { clusterUp: clusterUp, partyLow: partyLow };
  }

  // =========================================================================
  // AGGREGATION ENGINE (FULL PERIOD + DAILY RANGE + FY YTD + FULL FY)
  // =========================================================================
  function sumPeriodFull48(pObj, flt) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!pObj) return out;

    var hasFilter = !!(flt && (flt.clusterUp || flt.partyLow));
    if (!hasFilter && pObj.grandTotal) {
      out.qty  = Number(pObj.grandTotal.qty) || 0;
      out.net  = Number(pObj.grandTotal.net) || 0;
      out.mrp  = Number(pObj.grandTotal.mrp) || 0;
      out.disc = Number(pObj.grandTotal.disc) || 0;
      out.hasData = true;
      return out;
    }

    if (Array.isArray(pObj.stores)) {
      for (var i = 0; i < pObj.stores.length; i++) {
        var s = pObj.stores[i];
        if (!s) continue;
        if (flt && flt.clusterUp && String(s.manager || '').trim().toUpperCase() !== flt.clusterUp) continue;
        if (flt && flt.partyLow && String(s.party || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
        out.qty  += Number(s.qty) || 0;
        out.net  += Number(s.net) || 0;
        out.mrp  += Number(s.mrp) || 0;
        out.disc += Number(s.disc) || 0;
        out.hasData = true;
      }
    }
    return out;
  }

  function sumPeriodDailyByDayRange48(pObj, minDay, maxDay, flt) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false, maxDaySeen: 0 };
    if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return out;
    var hasFilter = !!(flt && (flt.clusterUp || flt.partyLow));
    var pList = pObj.daily.p || [];
    var cList = pObj.daily.c || [];

    for (var i = 0; i < pObj.daily.r.length; i++) {
      var dr = pObj.daily.r[i];
      if (!dr) continue;
      var iso = String(dr[0] || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso === '9999-99-99') continue;
      var day = parseInt(iso.slice(8, 10), 10);
      if (day < minDay || day > maxDay) continue;

      if (!hasFilter) {
        out.qty  += Number(dr[2]) || 0;
        out.net  += Number(dr[3]) || 0;
        out.mrp  += Number(dr[4]) || 0;
        out.disc += Number(dr[5]) || 0;
        out.hasData = true;
        if (day > out.maxDaySeen) out.maxDaySeen = day;
      } else {
        var ents = Array.isArray(dr[6]) ? dr[6] : [];
        for (var j = 0; j < ents.length; j++) {
          var e = ents[j];
          var pNm = String(pList[e[0]] || '');
          var cNm = String(cList[e[1]] || '');
          if (flt.clusterUp && cNm.trim().toUpperCase() !== flt.clusterUp) continue;
          if (flt.partyLow && pNm.toLowerCase().indexOf(flt.partyLow) === -1) continue;
          out.qty  += Number(e[2]) || 0;
          out.net  += Number(e[3]) || 0;
          out.mrp  += Number(e[4]) || 0;
          out.disc += Number(e[5]) || 0;
          out.hasData = true;
          if (day > out.maxDaySeen) out.maxDaySeen = day;
        }
      }
    }
    return out;
  }

  function sumIsoDateRangeAcrossBrand48(fromIso, toIso, flt) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false, byMgr: {}, byStore: {}, activeStoresSet: new Set(), daysCount: 0 };
    var ds = getBrandDataset48();
    if (!ds || !fromIso || !toIso) return out;
    var hasFilter = !!(flt && (flt.clusterUp || flt.partyLow));
    var daysSet = new Set();

    var pKeys = Object.keys(ds).filter(function(pk) {
      var m = pk.match(/^([A-Z]{3})-(\d{4})$/);
      if (!m) return false;
      var ym = m[2] + '-' + pad2(MON_NUM[m[1]]);
      return ym >= fromIso.slice(0, 7) && ym <= toIso.slice(0, 7);
    });

    for (var k = 0; k < pKeys.length; k++) {
      var pObj = ds[pKeys[k]];
      if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) continue;
      var pList = pObj.daily.p || [];
      var cList = pObj.daily.c || [];

      for (var i = 0; i < pObj.daily.r.length; i++) {
        var dr = pObj.daily.r[i];
        if (!dr) continue;
        var iso = String(dr[0] || '');
        if (iso < fromIso || iso > toIso || iso === '9999-99-99') continue;
        var ents = Array.isArray(dr[6]) ? dr[6] : [];

        if (ents.length === 0 && !hasFilter) {
          out.qty += Number(dr[2]) || 0; out.net += Number(dr[3]) || 0;
          out.mrp += Number(dr[4]) || 0; out.disc += Number(dr[5]) || 0;
          out.hasData = true; daysSet.add(iso);
          continue;
        }

        for (var j = 0; j < ents.length; j++) {
          var e = ents[j];
          var pNm = String(pList[e[0]] || '').trim();
          var cNm = String(cList[e[1]] || 'Unassigned').trim();
          var pUp = pNm.toUpperCase(), cUp = cNm.toUpperCase();
          if (hasFilter) {
            if (flt.clusterUp && cUp !== flt.clusterUp) continue;
            if (flt.partyLow && pNm.toLowerCase().indexOf(flt.partyLow) === -1) continue;
          }
          var q = Number(e[2]) || 0, n = Number(e[3]) || 0, m = Number(e[4]) || 0, d = Number(e[5]) || 0;
          out.qty += q; out.net += n; out.mrp += m; out.disc += d;
          out.hasData = true;
          daysSet.add(iso);
          out.activeStoresSet.add(pUp);

          if (!out.byMgr[cUp]) out.byMgr[cUp] = { manager: cNm, storesSet: new Set(), qty: 0, net: 0, mrp: 0, disc: 0 };
          out.byMgr[cUp].storesSet.add(pUp);
          out.byMgr[cUp].qty += q; out.byMgr[cUp].net += n; out.byMgr[cUp].mrp += m; out.byMgr[cUp].disc += d;

          if (!out.byStore[pUp]) out.byStore[pUp] = { party: pNm, manager: cNm, qty: 0, net: 0, mrp: 0, disc: 0 };
          out.byStore[pUp].qty += q; out.byStore[pUp].net += n; out.byStore[pUp].mrp += m; out.byStore[pUp].disc += d;
        }
      }
    }
    out.daysCount = daysSet.size;
    return out;
  }

  function findLatestDateInMonthObj48(pObj) {
    if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return null;
    var maxIso = '';
    for (var i = 0; i < pObj.daily.r.length; i++) {
      var iso = String(pObj.daily.r[i][0] || '');
      if (/^\d{4}-\d{2}-\d{2}$/.test(iso) && iso !== '9999-99-99' && iso > maxIso) {
        maxIso = iso;
      }
    }
    if (!maxIso) return null;
    return { iso: maxIso, day: parseInt(maxIso.slice(8, 10), 10) };
  }

  function getLatestMonthInFy48(fyKey) {
    var ds = getBrandDataset48();
    if (!ds) return '';
    var fyMs = getMonthsForFy48(fyKey);
    for (var i = fyMs.length - 1; i >= 0; i--) {
      if (ds[fyMs[i]]) return fyMs[i];
    }
    return fyMs[0] || '';
  }

  function compute4LyRowsData48() {
    var flt = getActiveClusterAndPartyFilter48();
    var activeP = getActivePeriod48();

    var refMonth = '', refFy = '';
    var fromDay = 1, cutoffDay = 31;

    if (CAL.active && CAL.fromIso && CAL.toIso) {
      var mTo = CAL.toIso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      var mFr = CAL.fromIso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (mTo && mFr) {
        refMonth = NUM_MON[parseInt(mTo[2], 10)] + '-' + mTo[1];
        refFy = monthToFy48(refMonth);
        cutoffDay = parseInt(mTo[3], 10);
        fromDay = (CAL.fromIso.slice(0, 7) === CAL.toIso.slice(0, 7)) ? parseInt(mFr[3], 10) : 1;
      }
    } else if (/^[A-Z]{3}-\d{4}$/.test(activeP)) {
      refMonth = activeP;
      refFy = monthToFy48(activeP);
    } else if (activeP.indexOf('FULL_FY::') === 0) {
      refFy = activeP.replace('FULL_FY::', '');
      refMonth = getLatestMonthInFy48(refFy);
    }

    if (!refMonth) return null;

    var curMonthObj = getPeriodObj48(refMonth);
    var lyMonth = shiftMonthKey48(refMonth, -1);
    var lyMonthObj = getPeriodObj48(lyMonth);
    var lyFy = shiftFy48(refFy, -1);

    if (!CAL.active) {
      var latestDt = findLatestDateInMonthObj48(curMonthObj);
      if (latestDt) {
        cutoffDay = latestDt.day;
      } else {
        var now = new Date();
        var curCalM = NUM_MON[now.getMonth() + 1] + '-' + now.getFullYear();
        cutoffDay = (refMonth === curCalM) ? now.getDate() : 31;
      }
    }

    var refMonShort = SHORT_MON[MON_NUM[refMonth.slice(0, 3)] || 1] || refMonth.slice(0, 3);
    var tillDateTag = (CAL.active && fromDay > 1) ? (fromDay + '–' + cutoffDay + ' ' + refMonShort) : ('Till ' + cutoffDay + ' ' + refMonShort);

    // 1. Curr Month LY (Till Current Date)
    var curMthTill = (CAL.active && CAL.fromIso && CAL.toIso)
      ? sumIsoDateRangeAcrossBrand48(CAL.fromIso, CAL.toIso, flt)
      : sumPeriodFull48(curMonthObj, flt);
    var lyMthTill = (CAL.active && CAL.fromIso && CAL.toIso)
      ? sumIsoDateRangeAcrossBrand48(shiftIsoYear48(CAL.fromIso, -1), shiftIsoYear48(CAL.toIso, -1), flt)
      : sumPeriodDailyByDayRange48(lyMonthObj, 1, cutoffDay, flt);

    // 2. Curr Month LY (Full Month)
    var curMthFull = sumPeriodFull48(curMonthObj, flt);
    var lyMthFull  = sumPeriodFull48(lyMonthObj, flt);

    // 3. Curr Year LY (Till Current Date)
    var curFyMonths = getMonthsForFy48(refFy);
    var lyFyMonths  = getMonthsForFy48(lyFy);
    var refIdxInFy = curFyMonths.indexOf(refMonth);
    if (refIdxInFy < 0) refIdxInFy = curFyMonths.length - 1;

    var curYrTill = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    var lyYrTill  = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };

    for (var i = 0; i <= refIdxInFy; i++) {
      var cmObj = getPeriodObj48(curFyMonths[i]);
      var lmObj = getPeriodObj48(lyFyMonths[i]);

      var cPart = (i === refIdxInFy && CAL.active)
        ? sumPeriodDailyByDayRange48(cmObj, 1, cutoffDay, flt)
        : sumPeriodFull48(cmObj, flt);
      if (cPart.hasData) {
        curYrTill.qty += cPart.qty; curYrTill.net += cPart.net;
        curYrTill.mrp += cPart.mrp; curYrTill.disc += cPart.disc;
        curYrTill.hasData = true;
      }

      var lPart = (i === refIdxInFy)
        ? sumPeriodDailyByDayRange48(lmObj, 1, cutoffDay, flt)
        : sumPeriodFull48(lmObj, flt);
      if (lPart.hasData) {
        lyYrTill.qty += lPart.qty; lyYrTill.net += lPart.net;
        lyYrTill.mrp += lPart.mrp; lyYrTill.disc += lPart.disc;
        lyYrTill.hasData = true;
      }
    }

    // 4. Curr Year LY (Full Year)
    var curYrFullObj = getPeriodObj48('FULL_FY::' + refFy);
    var curYrFull = curYrFullObj ? sumPeriodFull48(curYrFullObj, flt) : curYrTill;
    var lyYrFullObj = getPeriodObj48('FULL_FY::' + lyFy);
    var lyYrFull = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (lyYrFullObj) {
      lyYrFull = sumPeriodFull48(lyYrFullObj, flt);
    } else {
      for (var j = 0; j < lyFyMonths.length; j++) {
        var p = sumPeriodFull48(getPeriodObj48(lyFyMonths[j]), flt);
        if (p.hasData) {
          lyYrFull.qty += p.qty; lyYrFull.net += p.net;
          lyYrFull.mrp += p.mrp; lyYrFull.disc += p.disc;
          lyYrFull.hasData = true;
        }
      }
    }

    return {
      refMonth: refMonth,
      lyMonth: lyMonth,
      refFy: refFy,
      lyFy: lyFy,
      tillDateTag: tillDateTag,
      curMthTill: curMthTill,
      lyMthTill: lyMthTill,
      curMthFull: curMthFull,
      lyMthFull: lyMthFull,
      curYrTill: curYrTill,
      lyYrTill: lyYrTill,
      curYrFull: curYrFull,
      lyYrFull: lyYrFull
    };
  }

  function pctBadgeHtml48(curV, lyV, lyHasData) {
    if (!lyHasData || !lyV) {
      if (curV > 0) return '<span class="krito-ly4-pct-v1648 is-new">★ NEW</span>';
      return '<span class="krito-ly4-pct-v1648 is-na">-</span>';
    }
    var p = ((curV - lyV) / Math.abs(lyV)) * 100;
    var cls = p >= 0 ? 'is-up' : 'is-dn';
    var arrow = p >= 0 ? '▲ +' : '▼ ';
    return '<span class="krito-ly4-pct-v1648 ' + cls + '">' + arrow + p.toFixed(1) + '%</span>';
  }

  function build4LyRowsHtmlForMetric48(data, metricKey) {
    var isQty = (metricKey === 'qty');
    var fmt = isQty ? fmtQ48 : fmtI48;

    function rowHtml(label, curSub, lyVal, curVal, lyHasData, tipText) {
      var valTxt = lyHasData ? fmt(lyVal) : '-';
      return '<div class="krito-ly4-row-v1648" title="' + esc48(tipText) + '">' +
        '<div class="krito-ly4-lbl-v1648">' + label + (curSub ? ('<span class="krito-ly4-subcur-v1648">' + curSub + '</span>') : '') + '</div>' +
        '<div class="krito-ly4-right-v1648">' +
          '<span class="krito-ly4-val-v1648">' + valTxt + '</span>' +
          pctBadgeHtml48(curVal, lyVal, lyHasData) +
        '</div>' +
      '</div>';
    }

    var mCurTill = data.curMthTill[metricKey] || 0;
    var mLyTill  = data.lyMthTill[metricKey] || 0;
    var mCurFull = data.curMthFull[metricKey] || 0;
    var mLyFull  = data.lyMthFull[metricKey] || 0;
    var yCurTill = data.curYrTill[metricKey] || 0;
    var yLyTill  = data.lyYrTill[metricKey] || 0;
    var yCurFull = data.curYrFull[metricKey] || 0;
    var yLyFull  = data.lyYrFull[metricKey] || 0;

    return '<div class="krito-ly4-wrap-v1648">' +
      rowHtml(
        'Curr Mth LY <b>(' + esc48(data.tillDateTag) + ')</b>',
        '',
        mLyTill, mCurTill, data.lyMthTill.hasData,
        'Curr Month (' + data.tillDateTag + '): ' + fmt(mCurTill) + ' vs LY (' + data.lyMonth + ' ' + data.tillDateTag + '): ' + fmt(mLyTill)
      ) +
      rowHtml(
        'Curr Mth LY <b>(Full ' + esc48(data.lyMonth) + ')</b>',
        '',
        mLyFull, mCurFull, data.lyMthFull.hasData,
        'Curr Month (' + data.refMonth + '): ' + fmt(mCurFull) + ' vs LY Full Month (' + data.lyMonth + '): ' + fmt(mLyFull)
      ) +
      rowHtml(
        'Curr Yr LY <b>(' + esc48(data.tillDateTag) + ')</b>',
        'YTD ' + esc48(data.refFy) + ': ' + fmt(yCurTill),
        yLyTill, yCurTill, data.lyYrTill.hasData,
        'Curr FY ' + data.refFy + ' (' + data.tillDateTag + '): ' + fmt(yCurTill) + ' vs LY FY ' + data.lyFy + ' (' + data.tillDateTag + '): ' + fmt(yLyTill)
      ) +
      rowHtml(
        'Curr Yr LY <b>(Full ' + esc48(data.lyFy) + ')</b>',
        '',
        yLyFull, yCurFull, data.lyYrFull.hasData,
        'Curr FY ' + data.refFy + ': ' + fmt(yCurFull) + ' vs LY Full FY ' + data.lyFy + ': ' + fmt(yLyFull)
      ) +
    '</div>';
  }

  function findHeroKpiCards48() {
    var result = [];
    var grids = document.querySelectorAll('div');
    for (var i = 0; i < grids.length; i++) {
      var el = grids[i];
      if (el.closest('#kritoCalModalRootV1648') || el.closest('#kritoReportsPanelV1631') || el.closest('.fs-modal-card')) continue;
      var kids = el.children;
      if (kids.length < 2 || kids.length > 5) continue;
      var txt0 = (kids[0].textContent || '').toUpperCase();
      var txtAll = (el.textContent || '').toUpperCase();
      if (txt0.indexOf('TOTAL QTY') !== -1 && (txtAll.indexOf('NET VALUE') !== -1 || txtAll.indexOf('SELL-OUT VALUE') !== -1 || txtAll.indexOf('VALUE') !== -1) && txtAll.indexOf('PER DAY SALE') === -1) {
        for (var k = 0; k < kids.length; k++) {
          var kt = (kids[k].textContent || '').toUpperCase();
          var mKey = '';
          if (kt.indexOf('DISCOUNT') !== -1) mKey = 'disc';
          else if (kt.indexOf('TOTAL MRP') !== -1) mKey = 'mrp';
          else if (kt.indexOf('VALUE') !== -1) mKey = 'net';
          else if (kt.indexOf('QTY') !== -1) mKey = 'qty';
          if (mKey) result.push({ el: kids[k], metric: mKey });
        }
        if (result.length >= 2) break;
        result = [];
      }
    }
    return result;
  }

  function render4LyRowsInHeroBoxes48() {
    var cards = findHeroKpiCards48();
    if (cards.length === 0) return;

    var showLy = isCompareLyOn48();
    if (!showLy) {
      cards.forEach(function(c) {
        var old = c.el.querySelector('.krito-ly4-wrap-v1648');
        if (old) old.remove();
      });
      return;
    }

    var data = compute4LyRowsData48();
    if (!data) return;

    cards.forEach(function(c) {
      var html = build4LyRowsHtmlForMetric48(data, c.metric);
      var old = c.el.querySelector('.krito-ly4-wrap-v1648');
      if (old) {
        if (old.outerHTML !== html) old.outerHTML = html;
      } else {
        c.el.insertAdjacentHTML('beforeend', html);
      }
    });
  }

  // =========================================================================
  // TOP BAR CALENDAR BUTTON + VISUAL CALENDAR FORMAT POPUP
  // =========================================================================
  function findTopMonthSelect48() {
    var sels = document.querySelectorAll('select');
    for (var i = 0; i < sels.length; i++) {
      var s = sels[i];
      if (s.closest('#kritoReportsPanelV1631') || s.closest('#kritoCalModalRootV1648') || s.closest('.fs-modal-card')) continue;
      var opts = s.options;
      for (var j = 0; j < opts.length; j++) {
        var v = String(opts[j].value || '');
        if (/^[A-Z]{3}-\d{4}$/.test(v) || v.indexOf('FULL_FY::') === 0) {
          return s;
        }
      }
    }
    return null;
  }

  function mountTopBarCalendarButton48() {
    var monthSel = findTopMonthSelect48();
    if (!monthSel || !monthSel.parentElement) return;

    var wrap = document.getElementById('kritoTopCalWrapV1648');
    if (!wrap) {
      wrap = document.createElement('span');
      wrap.id = 'kritoTopCalWrapV1648';
      wrap.className = 'krito-cal-wrap-v1648';
    }

    var lbl = '📆 Calendar';
    if (CAL.active && CAL.fromIso && CAL.toIso) {
      lbl = (CAL.fromIso === CAL.toIso)
        ? ('📆 ' + fmtIsoHuman48(CAL.fromIso))
        : ('📆 ' + fmtIsoHuman48(CAL.fromIso).slice(0, 6) + ' – ' + fmtIsoHuman48(CAL.toIso));
    }

    var desiredHtml =
      '<button type="button" id="kritoTopCalendarBtnV1648" class="krito-cal-btn-v1648' + (CAL.active ? ' is-active' : '') + '" title="Open Visual Calendar & Filter by Specific Date or Date Range">' + esc48(lbl) + '</button>' +
      (CAL.active ? '<button type="button" id="kritoTopCalendarClrV1648" class="krito-cal-clr-v1648" title="Clear Calendar Date Filter">✖</button>' : '');

    if (wrap.innerHTML !== desiredHtml) wrap.innerHTML = desiredHtml;
    if (wrap.previousElementSibling !== monthSel) {
      monthSel.insertAdjacentElement('afterend', wrap);
    }
  }

  function initCalendarViewMonthFromActivePeriod48() {
    if (CAL.active && CAL.toIso) {
      CAL.viewYear = parseInt(CAL.toIso.slice(0, 4), 10);
      CAL.viewMonth = parseInt(CAL.toIso.slice(5, 7), 10);
      return;
    }
    var p = getActivePeriod48();
    var m = p.match(/^([A-Z]{3})-(\d{4})$/);
    if (m && MON_NUM[m[1]]) {
      CAL.viewMonth = MON_NUM[m[1]];
      CAL.viewYear = parseInt(m[2], 10);
      return;
    }
    if (p.indexOf('FULL_FY::') === 0) {
      var latestM = getLatestMonthInFy48(p.replace('FULL_FY::', ''));
      var m2 = latestM.match(/^([A-Z]{3})-(\d{4})$/);
      if (m2 && MON_NUM[m2[1]]) {
        CAL.viewMonth = MON_NUM[m2[1]];
        CAL.viewYear = parseInt(m2[2], 10);
        return;
      }
    }
    var now = new Date();
    CAL.viewYear = now.getFullYear();
    CAL.viewMonth = now.getMonth() + 1;
  }

  function getDayMapForMonth48(year, monthNum, flt) {
    var mKey = NUM_MON[monthNum] + '-' + year;
    var pObj = getPeriodObj48(mKey);
    var map = {};
    if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return map;
    var hasFilter = !!(flt && (flt.clusterUp || flt.partyLow));
    var pList = pObj.daily.p || [];
    var cList = pObj.daily.c || [];

    for (var i = 0; i < pObj.daily.r.length; i++) {
      var dr = pObj.daily.r[i];
      var iso = String(dr[0] || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso === '9999-99-99') continue;
      var q = 0, n = 0, m = 0, d = 0;
      if (!hasFilter) {
        q = Number(dr[2]) || 0; n = Number(dr[3]) || 0; m = Number(dr[4]) || 0; d = Number(dr[5]) || 0;
      } else {
        var ents = Array.isArray(dr[6]) ? dr[6] : [];
        for (var j = 0; j < ents.length; j++) {
          var e = ents[j];
          if (flt.clusterUp && String(cList[e[1]] || '').trim().toUpperCase() !== flt.clusterUp) continue;
          if (flt.partyLow && String(pList[e[0]] || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
          q += Number(e[2]) || 0; n += Number(e[3]) || 0; m += Number(e[4]) || 0; d += Number(e[5]) || 0;
        }
      }
      if (q !== 0 || n !== 0) map[iso] = { qty: q, net: n, mrp: m, disc: d };
    }
    return map;
  }

  window.closeTopCalendarModalV1648 = function() {
    CAL.modalOpen = false;
    calModalRoot.innerHTML = '';
  };

  function renderCalendarModal48() {
    if (!CAL.modalOpen) { calModalRoot.innerHTML = ''; return; }
    var yr = CAL.viewYear, mo = CAL.viewMonth;
    var flt = getActiveClusterAndPartyFilter48();
    var showLy = isCompareLyOn48();

    var curDayMap = getDayMapForMonth48(yr, mo, flt);
    var lyDayMap = showLy ? getDayMapForMonth48(yr - 1, mo, flt) : {};

    var firstDow = new Date(yr, mo - 1, 1).getDay();
    var daysInMon = new Date(yr, mo, 0).getDate();

    var dFrom = CAL.draftFrom || '';
    var dTo = CAL.draftTo || dFrom;
    if (dFrom && dTo && dFrom > dTo) { var tmp = dFrom; dFrom = dTo; dTo = tmp; }

    var cellsHtml = '';
    for (var b = 0; b < firstDow; b++) {
      cellsHtml += '<div class="krito-cal-cell-v1648 is-empty"></div>';
    }

    var monthTotQ = 0, monthTotV = 0, selQ = 0, selV = 0, selLyQ = 0, selLyV = 0, selDays = 0;

    for (var day = 1; day <= daysInMon; day++) {
      var iso = yr + '-' + pad2(mo) + '-' + pad2(day);
      var lyIso = (yr - 1) + '-' + pad2(mo) + '-' + pad2(day);
      var rec = curDayMap[iso];
      var lRec = lyDayMap[lyIso];

      if (rec) { monthTotQ += rec.qty; monthTotV += rec.net; }

      var isEdge = (iso === dFrom || iso === dTo);
      var inRange = !!(dFrom && dTo && iso >= dFrom && iso <= dTo);
      if (inRange) {
        selDays++;
        if (rec) { selQ += rec.qty; selV += rec.net; }
        if (lRec) { selLyQ += lRec.qty; selLyV += lRec.net; }
      }

      var cls = 'krito-cal-cell-v1648';
      if (rec) cls += ' has-data';
      if (inRange) cls += ' in-range';
      if (isEdge) cls += ' is-edge';

      var lyHtml = (showLy && lRec) ? ('<div class="c-ly">LY: ' + fmtQ48(lRec.qty) + '</div>') : '';

      var tip = fmtIsoHuman48(iso) + (rec ? (' | Qty: ' + fmtQ48(rec.qty) + ' | Val: ' + fmtI48(rec.net)) : ' | No Sale') +
        (lRec ? (' | LY: ' + fmtQ48(lRec.qty) + ' / ' + fmtI48(lRec.net)) : '');

      cellsHtml += '<div class="' + cls + '" data-cal48-day="' + iso + '" title="' + esc48(tip) + '">' +
        '<div class="c-top"><span class="c-day">' + day + '</span>' + (rec ? ('<span class="c-qty">' + fmtQ48(rec.qty) + '</span>') : '') + '</div>' +
        '<div>' + (rec ? ('<div class="c-val">' + fmtCompactINR48(rec.net) + '</div>') : '<div class="c-ly" style="opacity:0.45;">-</div>') + lyHtml + '</div>' +
      '</div>';
    }

    if (dFrom && dTo && (dFrom.slice(0, 7) !== (yr + '-' + pad2(mo)) || dTo.slice(0, 7) !== (yr + '-' + pad2(mo)))) {
      var fullSel = sumIsoDateRangeAcrossBrand48(dFrom, dTo, flt);
      var fullLySel = showLy ? sumIsoDateRangeAcrossBrand48(shiftIsoYear48(dFrom, -1), shiftIsoYear48(dTo, -1), flt) : { qty: 0, net: 0 };
      selQ = fullSel.qty; selV = fullSel.net; selDays = fullSel.daysCount;
      selLyQ = fullLySel.qty; selLyV = fullLySel.net;
    }

    var footSummary = (dFrom && dTo)
      ? ('<b>Selected (' + fmtIsoHuman48(dFrom) + (dFrom !== dTo ? (' – ' + fmtIsoHuman48(dTo)) : '') + '):</b> ' +
         '<span style="color:#047857;font-weight:900;">' + fmtQ48(selQ) + ' Qty</span> • ' +
         '<span style="color:#0369a1;font-weight:900;">' + fmtI48(selV) + '</span>' +
         (showLy ? (' | <span style="color:#475569;">LY: ' + fmtQ48(selLyQ) + ' Qty (' + fmtI48(selLyV) + ')</span>') : ''))
      : ('<b>' + FULL_MON[mo] + ' ' + yr + ' Total:</b> <span style="color:#047857;font-weight:900;">' + fmtQ48(monthTotQ) + ' Qty</span> • <span style="color:#0369a1;font-weight:900;">' + fmtI48(monthTotV) + '</span> — Click 1 date (Single Day) or 2 dates (Range)');

    calModalRoot.innerHTML =
      '<div class="krito-cal-backdrop-v1648" onclick="if(event.target===this) window.closeTopCalendarModalV1648();">' +
        '<div class="krito-cal-card-v1648">' +
          '<div class="krito-cal-head-v1648">' +
            '<div>' +
              '<div style="font-size:16px;font-weight:900;">📆 Calendar View &amp; Date Filter — ' + esc48(getActiveBrand48()) + ' (' + esc48(getActiveType48().replace('_', ' ')) + ')</div>' +
              '<div style="font-size:11.5px;color:#cbd5e1;margin-top:2px;">Click 1 date for Single Day, or 2 dates for Date Range • Double-click date to Apply immediately</div>' +
            '</div>' +
            '<button type="button" onclick="window.closeTopCalendarModalV1648()" style="background:#ef4444;color:#fff;border:none;padding:6px 14px;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;">✖ Close</button>' +
          '</div>' +
          '<div class="krito-cal-toolbar-v1648">' +
            '<div class="krito-cal-nav-v1648">' +
              '<button type="button" class="krito-cal-nav-btn-v1648" data-cal48-nav="-1">◀ Prev</button>' +
              '<span style="font-size:14px;font-weight:900;min-width:140px;text-align:center;color:#0f172a;">' + FULL_MON[mo] + ' ' + yr + '</span>' +
              '<button type="button" class="krito-cal-nav-btn-v1648" data-cal48-nav="1">Next ▶</button>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
              '<span style="font-size:11px;font-weight:800;color:#475569;">From:</span>' +
              '<input type="date" id="kritoCalFromInpV1648" value="' + esc48(dFrom) + '" style="padding:4px 8px;border:1.5px solid #0284c7;border-radius:7px;font-size:12px;font-weight:700;">' +
              '<span style="font-size:11px;font-weight:800;color:#475569;">To:</span>' +
              '<input type="date" id="kritoCalToInpV1648" value="' + esc48(dTo) + '" style="padding:4px 8px;border:1.5px solid #0284c7;border-radius:7px;font-size:12px;font-weight:700;">' +
            '</div>' +
          '</div>' +
          '<div class="krito-cal-presets-v1648">' +
            '<span style="font-size:10.5px;font-weight:900;color:#64748b;">Quick Pick:</span>' +
            '<button type="button" class="krito-cal-pre-btn-v1648" data-cal48-preset="SLAB1">1 – 10</button>' +
            '<button type="button" class="krito-cal-pre-btn-v1648" data-cal48-preset="SLAB2">11 – 20</button>' +
            '<button type="button" class="krito-cal-pre-btn-v1648" data-cal48-preset="SLAB3">21 – ' + daysInMon + '</button>' +
            '<button type="button" class="krito-cal-pre-btn-v1648" data-cal48-preset="LAST7">Last 7 Active Days</button>' +
            '<button type="button" class="krito-cal-pre-btn-v1648" data-cal48-preset="FULLMON">Full ' + SHORT_MON[mo] + ' ' + yr + '</button>' +
          '</div>' +
          '<div class="krito-cal-body-v1648">' +
            '<div class="krito-cal-dow-v1648"><div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div></div>' +
            '<div class="krito-cal-grid-v1648">' + cellsHtml + '</div>' +
          '</div>' +
          '<div class="krito-cal-foot-v1648">' +
            '<div style="font-size:12px;color:#1e293b;">' + footSummary + '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<button type="button" data-cal48-action="CLEAR" style="padding:7px 12px;border-radius:8px;border:1.5px solid #fca5a5;background:#fee2e2;color:#b91c1c;font-size:12px;font-weight:800;cursor:pointer;">🔄 Full Month (Clear)</button>' +
              '<button type="button" data-cal48-action="APPLY" style="padding:7px 16px;border-radius:8px;border:none;background:linear-gradient(135deg,#0284c7,#2563eb);color:#ffffff;font-size:12px;font-weight:900;cursor:pointer;box-shadow:0 3px 10px rgba(37,99,235,0.3);">✅ Apply Calendar Filter</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function growthBadgeSimple48(cur, ly) {
    if (typeof calcGrowthBadgeHtml === 'function') return calcGrowthBadgeHtml(cur, ly);
    if (!ly) return cur > 0 ? '<span style="background:#e0f2fe;color:#0284c7;padding:2px 6px;border-radius:5px;font-size:10px;font-weight:800;">★ NEW</span>' : '0.0%';
    var p = (((cur - ly) / Math.abs(ly)) * 100).toFixed(1);
    return '<span style="color:' + (Number(p) >= 0 ? '#16a34a' : '#dc2626') + ';font-weight:800;">' + (Number(p) >= 0 ? '+' : '') + p + '%</span>';
  }

  function applyCalendarFilterToDashboard48() {
    if (!CAL.active || !CAL.fromIso || !CAL.toIso) return;
    var flt = getActiveClusterAndPartyFilter48();
    var cur = sumIsoDateRangeAcrossBrand48(CAL.fromIso, CAL.toIso, flt);
    var ly  = sumIsoDateRangeAcrossBrand48(shiftIsoYear48(CAL.fromIso, -1), shiftIsoYear48(CAL.toIso, -1), flt);

    var rangeLabel = (CAL.fromIso === CAL.toIso)
      ? fmtIsoHuman48(CAL.fromIso)
      : (fmtIsoHuman48(CAL.fromIso) + ' – ' + fmtIsoHuman48(CAL.toIso));
    var lyRangeLabel = (CAL.fromIso === CAL.toIso)
      ? fmtIsoHuman48(shiftIsoYear48(CAL.fromIso, -1))
      : (fmtIsoHuman48(shiftIsoYear48(CAL.fromIso, -1)) + ' – ' + fmtIsoHuman48(shiftIsoYear48(CAL.toIso, -1)));

    var cards = findHeroKpiCards48();
    if (cards.length > 0 && cards[0].el.parentElement) {
      var banner = document.getElementById('kritoCalActiveStripV1648');
      if (!banner) {
        banner = document.createElement('div');
        banner.id = 'kritoCalActiveStripV1648';
        banner.style.cssText = 'grid-column:1 / -1;background:linear-gradient(90deg,rgba(2,132,199,0.28),rgba(37,99,235,0.25));border:1.5px solid #38bdf8;border-radius:10px;padding:8px 12px;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;color:#ffffff;font-size:12px;font-weight:800;';
        cards[0].el.parentElement.insertAdjacentElement('beforebegin', banner);
      }
      banner.innerHTML =
        '<span>📆 Calendar Filter Active: <b style="color:#7dd3fc;">' + esc48(rangeLabel) + '</b> <span style="color:#cbd5e1;font-weight:700;">(vs LY: ' + esc48(lyRangeLabel) + ')</span> — ' +
        '<b style="color:#34d399;">' + fmtQ48(cur.qty) + ' Qty</b> | <b style="color:#38bdf8;">' + fmtI48(cur.net) + '</b> | MRP: <b style="color:#fbbf24;">' + fmtI48(cur.mrp) + '</b> | Dis: <b style="color:#fda4af;">' + fmtI48(cur.disc) + '</b></span>' +
        '<button type="button" id="kritoCalStripClrBtnV1648" style="background:#ef4444;color:#fff;border:none;padding:4px 10px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;">✖ Clear Date Filter</button>';
    }

    function patchTableForCal(table, isStoreTable) {
      if (!table) return;
      var theadRow = table.querySelector('thead tr');
      var tbody = table.querySelector('tbody');
      if (!theadRow || !tbody) return;

      var cols = Array.from(theadRow.children).map(function(th, idx) {
        var raw = (th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '')
          .replace(/❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim().toUpperCase();
        var kind = 'OTHER';
        if (raw.indexOf('PARTY / STORE') !== -1) kind = 'PARTY';
        else if (raw === 'STORES') kind = 'STORES';
        else if (raw.indexOf('LY QTY') === 0) kind = 'LY_QTY';
        else if (raw.indexOf('QTY GROWTH') !== -1) kind = 'QTY_GR';
        else if (raw.indexOf('LY ') === 0) kind = 'LY_VAL';
        else if (raw.indexOf('VAL GROWTH') !== -1) kind = 'VAL_GR';
        else if (raw === 'QTY') kind = 'QTY';
        else if (raw === 'MRP') kind = 'MRP';
        else if (raw.indexOf('DIS %') !== -1) kind = 'DIS_PCT';
        else if (raw.indexOf('VALUE') !== -1 && raw.indexOf('BA ') !== 0) kind = 'VALUE';
        return { idx: idx, kind: kind };
      });

      var partyCol = cols.find(function(c) { return c.kind === 'PARTY'; });
      var rows = Array.from(tbody.children);
      for (var i = 0; i < rows.length; i++) {
        var tr = rows[i];
        if (!tr || tr.tagName !== 'TR') continue;
        if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('expand-drawer-row')) continue;
        var isTot = tr.classList.contains('total-row');

        var entName = '';
        if (!isTot) {
          if (isStoreTable && partyCol && tr.children[partyCol.idx]) {
            var b = tr.children[partyCol.idx].querySelector('b');
            entName = String(b ? b.textContent : tr.children[partyCol.idx].textContent || '').trim().toUpperCase();
          } else if (!isStoreTable && tr.children[0]) {
            entName = String(tr.children[0].textContent || '').trim().toUpperCase();
          }
        }

        var cRec = isTot ? cur : (isStoreTable ? (cur.byStore[entName] || { qty:0, net:0, mrp:0, disc:0 }) : (cur.byMgr[entName] || { storesSet: new Set(), qty:0, net:0, mrp:0, disc:0 }));
        var lRec = isTot ? ly  : (isStoreTable ? (ly.byStore[entName]  || { qty:0, net:0 }) : (ly.byMgr[entName]  || { qty:0, net:0 }));

        for (var c = 0; c < cols.length; c++) {
          var cs = cols[c];
          var td = tr.children[cs.idx];
          if (!td) continue;
          if (cs.kind === 'STORES' && !isStoreTable) {
            td.innerHTML = String(isTot ? cur.activeStoresSet.size : (cRec.storesSet ? cRec.storesSet.size : 0));
          } else if (cs.kind === 'QTY') {
            td.innerHTML = '<b>' + fmtQ48(cRec.qty) + '</b>';
          } else if (cs.kind === 'VALUE') {
            td.innerHTML = '<b>' + fmtI48(cRec.net) + '</b>';
          } else if (cs.kind === 'LY_QTY') {
            td.innerHTML = fmtQ48(lRec.qty);
          } else if (cs.kind === 'QTY_GR') {
            td.innerHTML = growthBadgeSimple48(cRec.qty, lRec.qty);
          } else if (cs.kind === 'LY_VAL') {
            td.innerHTML = fmtI48(lRec.net);
          } else if (cs.kind === 'VAL_GR') {
            td.innerHTML = growthBadgeSimple48(cRec.net, lRec.net);
          } else if (cs.kind === 'MRP') {
            td.innerHTML = fmtI48(cRec.mrp);
          } else if (cs.kind === 'DIS_PCT') {
            var dp = (Number(cRec.mrp) || 0) > 0 ? (((Number(cRec.disc) || 0) / Number(cRec.mrp)) * 100).toFixed(2) : '0.00';
            td.innerHTML = dp + '%';
          }
        }
      }
    }

    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (bar) {
      var mCard = bar.parentElement;
      while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
      if (mCard) patchTableForCal(mCard.querySelector('table'), false);
    }
    var sTb = document.getElementById('liveStoreTbody');
    if (sTb) patchTableForCal(sTb.closest('table'), true);
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  }

  function clearCalendarFilter48() {
    CAL.active = false;
    CAL.fromIso = '';
    CAL.toIso = '';
    CAL.draftFrom = '';
    CAL.draftTo = '';
    CAL.modalOpen = false;
    calModalRoot.innerHTML = '';
    var strip = document.getElementById('kritoCalActiveStripV1648');
    if (strip) strip.remove();
    if (typeof window.renderApp === 'function') window.renderApp();
    else runAllV1648();
  }

  function runAllV1648() {
    if (isPatchingDom) return;
    isPatchingDom = true;
    try {
      var ctxKey = getActiveType48() + '|' + getActiveBrand48() + '|' + getActivePeriod48();
      if (CAL.lastContextKey && CAL.lastContextKey !== ctxKey && CAL.active) {
        CAL.active = false; CAL.fromIso = ''; CAL.toIso = '';
        var oldStrip = document.getElementById('kritoCalActiveStripV1648');
        if (oldStrip) oldStrip.remove();
      }
      CAL.lastContextKey = ctxKey;

      mountTopBarCalendarButton48();
      render4LyRowsInHeroBoxes48();
      if (CAL.active) {
        applyCalendarFilterToDashboard48();
      } else {
        var s = document.getElementById('kritoCalActiveStripV1648');
        if (s) s.remove();
      }
    } finally {
      isPatchingDom = false;
    }
  }
  window.runAllV1648 = runAllV1648;

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#kritoTopCalendarBtnV1648')) {
      ev.preventDefault(); ev.stopPropagation();
      initCalendarViewMonthFromActivePeriod48();
      CAL.draftFrom = CAL.fromIso || '';
      CAL.draftTo = CAL.toIso || '';
      CAL.modalOpen = true;
      renderCalendarModal48();
      return;
    }

    if (t.closest('#kritoTopCalendarClrV1648') || t.closest('#kritoCalStripClrBtnV1648')) {
      ev.preventDefault(); ev.stopPropagation();
      clearCalendarFilter48();
      return;
    }

    var navBtn = t.closest('[data-cal48-nav]');
    if (navBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var delta = parseInt(navBtn.getAttribute('data-cal48-nav'), 10) || 0;
      var d = new Date(CAL.viewYear, CAL.viewMonth - 1 + delta, 1);
      CAL.viewYear = d.getFullYear();
      CAL.viewMonth = d.getMonth() + 1;
      renderCalendarModal48();
      return;
    }

    var preBtn = t.closest('[data-cal48-preset]');
    if (preBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var p = preBtn.getAttribute('data-cal48-preset');
      var yr = CAL.viewYear, mo = CAL.viewMonth;
      var dim = new Date(yr, mo, 0).getDate();
      var ym = yr + '-' + pad2(mo);
      if (p === 'SLAB1') { CAL.draftFrom = ym + '-01'; CAL.draftTo = ym + '-10'; }
      else if (p === 'SLAB2') { CAL.draftFrom = ym + '-11'; CAL.draftTo = ym + '-20'; }
      else if (p === 'SLAB3') { CAL.draftFrom = ym + '-21'; CAL.draftTo = ym + '-' + pad2(dim); }
      else if (p === 'FULLMON') { CAL.draftFrom = ym + '-01'; CAL.draftTo = ym + '-' + pad2(dim); }
      else if (p === 'LAST7') {
        var map = getDayMapForMonth48(yr, mo, getActiveClusterAndPartyFilter48());
        var dates = Object.keys(map).sort();
        if (dates.length > 0) {
          CAL.draftTo = dates[dates.length - 1];
          CAL.draftFrom = dates[Math.max(0, dates.length - 7)];
        } else {
          CAL.draftFrom = ym + '-01'; CAL.draftTo = ym + '-' + pad2(Math.min(7, dim));
        }
      }
      renderCalendarModal48();
      return;
    }

    var dayCell = t.closest('[data-cal48-day]');
    if (dayCell) {
      ev.preventDefault(); ev.stopPropagation();
      var clickedIso = dayCell.getAttribute('data-cal48-day');
      if (!CAL.draftFrom || (CAL.draftFrom && CAL.draftTo && CAL.draftFrom !== CAL.draftTo)) {
        CAL.draftFrom = clickedIso;
        CAL.draftTo = clickedIso;
      } else if (clickedIso === CAL.draftFrom) {
        CAL.draftFrom = clickedIso;
        CAL.draftTo = clickedIso;
      } else if (clickedIso < CAL.draftFrom) {
        CAL.draftTo = CAL.draftFrom;
        CAL.draftFrom = clickedIso;
      } else {
        CAL.draftTo = clickedIso;
      }
      renderCalendarModal48();
      return;
    }

    var actBtn = t.closest('[data-cal48-action]');
    if (actBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var act = actBtn.getAttribute('data-cal48-action');
      if (act === 'CLEAR') {
        clearCalendarFilter48();
      } else if (act === 'APPLY') {
        var fEl = document.getElementById('kritoCalFromInpV1648');
        var tEl = document.getElementById('kritoCalToInpV1648');
        var f = (fEl && fEl.value) || CAL.draftFrom;
        var to = (tEl && tEl.value) || CAL.draftTo || f;
        if (!f && !to) { clearCalendarFilter48(); return; }
        if (f > to) { var sw = f; f = to; to = sw; }
        CAL.fromIso = f;
        CAL.toIso = to;
        CAL.active = true;
        CAL.modalOpen = false;
        calModalRoot.innerHTML = '';
        if (typeof window.renderApp === 'function') window.renderApp();
        else runAllV1648();
      }
      return;
    }
  }, true);

  window.addEventListener('dblclick', function(ev) {
    var dayCell = ev.target && ev.target.closest ? ev.target.closest('[data-cal48-day]') : null;
    if (!dayCell) return;
    ev.preventDefault(); ev.stopPropagation();
    var iso = dayCell.getAttribute('data-cal48-day');
    CAL.fromIso = iso;
    CAL.toIso = iso;
    CAL.active = true;
    CAL.modalOpen = false;
    calModalRoot.innerHTML = '';
    if (typeof window.renderApp === 'function') window.renderApp();
    else runAllV1648();
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoCalFromInpV1648') {
      CAL.draftFrom = el.value || '';
      if (!CAL.draftTo) CAL.draftTo = CAL.draftFrom;
      if (CAL.draftFrom) {
        CAL.viewYear = parseInt(CAL.draftFrom.slice(0, 4), 10);
        CAL.viewMonth = parseInt(CAL.draftFrom.slice(5, 7), 10);
      }
      renderCalendarModal48();
      return;
    }
    if (el.id === 'kritoCalToInpV1648') {
      CAL.draftTo = el.value || '';
      if (!CAL.draftFrom) CAL.draftFrom = CAL.draftTo;
      renderCalendarModal48();
      return;
    }
    setTimeout(runAllV1648, 40);
  }, true);

  window.addEventListener('input', function(ev) {
    var el = ev.target;
    if (el && el.getAttribute && (el.getAttribute('placeholder') || '').toUpperCase().indexOf('SEARCH PARTY') !== -1) {
      setTimeout(runAllV1648, 50);
    }
  });

  window.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && CAL.modalOpen) {
      ev.stopPropagation();
      window.closeTopCalendarModalV1648();
    }
  }, true);

  ['renderApp', 'updateStoreTableBodyOnly', 'applyGlobalFilterEverywhereV1637', 'enforceLinkDefaultEverywhereV1647'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1648) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        runAllV1648();
        return res;
      };
      window[fn]._v1648 = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    runAllV1648();
    setTimeout(runAllV1648, 300);
  }

})();

/* ===== BLOCK S033_installHeroHeaderDropdownAndWithoutPromoLyV1649 ===== */
(function installHeroHeaderDropdownAndWithoutPromoLyV1649() {

  if (window._kritoV1649BInstalled) return;
  window._kritoV1649BInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit')) return;

  var css = [
    '.krito-hero-hdr-wrap-v1649{display:inline-flex;align-items:center;gap:5px;margin:0 6px;vertical-align:middle;}',
    '.krito-hero-hdr-sel-v1649{margin:0;padding:5px 10px;border-radius:8px;border:1.5px solid #a855f7;background:#2e1065;color:#f3e8ff;font-size:11.5px;font-weight:800;cursor:pointer;outline:none;max-width:240px;height:32px;box-sizing:border-box;box-shadow:0 2px 8px rgba(168,85,247,0.28);}',
    '.krito-hero-hdr-sel-v1649:hover{background:#3b0764;border-color:#c084fc;}',
    '.krito-hero-hdr-sel-v1649.is-with-promo{border-color:#38bdf8;background:#0c4a6e;color:#e0f2fe;}',
    '.krito-ly4-hdrtag-v1649{display:flex;align-items:center;justify-content:space-between;font-size:9.2px;font-weight:900;color:#c4b5fd;padding:0 2px 2px 2px;letter-spacing:0.2px;}',
    '.krito-ly4-hdrtag-v1649.is-full{color:#7dd3fc;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV1649BCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var FY_MON_ORDER = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR'];
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var NUM_MON = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var STATE = {
    selectedHeader: localStorage.getItem('krito_hero_ly_header_v1649') || ''
  };
  window._kritoHeroLyHeaderStateV1649 = STATE;

  var isRunning = false;

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc49(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function fmtQ49(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function fmtI49(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function normValUp49(v) {
    var s = String(v == null ? '' : v).trim().toUpperCase().replace(/\s+/g, ' ');
    if (s === '' || s === '(BLANK)' || s === 'BLANK' || s === '(ENTER ATTRIBUTES)' || s === 'ENTER ATTRIBUTES' || s === '⚠️ (ENTER ATTRIBUTES)') {
      return '__BLANK_ATTR__';
    }
    return s;
  }
  function getCaseEntry49(obj, key) {
    if (!obj || typeof obj !== 'object' || !key) return null;
    if (key in obj) return obj[key];
    var up = String(key).trim().toUpperCase();
    var ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return obj[ks[i]];
    }
    return null;
  }
  function monthToFy49(mKey) {
    var m = String(mKey || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m) return '';
    var y = parseInt(m[2], 10);
    var sy = (m[1] === 'JAN' || m[1] === 'FEB' || m[1] === 'MAR') ? (y - 1) : y;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftFy49(fyKey, delta) {
    var m = String(fyKey || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return '';
    var sy = parseInt(m[1], 10) + delta;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function getMonthsForFy49(fyKey) {
    var m = String(fyKey || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return [];
    var sy = parseInt(m[1], 10);
    return FY_MON_ORDER.map(function(mon) {
      var yr = (mon === 'JAN' || mon === 'FEB' || mon === 'MAR') ? (sy + 1) : sy;
      return mon + '-' + yr;
    });
  }
  function shiftMonthKey49(mKey, deltaYears) {
    var m = String(mKey || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m) return '';
    return m[1] + '-' + (parseInt(m[2], 10) + deltaYears);
  }
  function shiftIsoYear49(iso, delta) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return '';
    return (parseInt(m[1], 10) + delta) + '-' + m[2] + '-' + m[3];
  }

  function getActiveType49() {
    return (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
  }
  function getActiveBrand49() {
    return (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
  }
  function getActivePeriod49() {
    return (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
  }

  function getBrandDataset49() {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var tk = getActiveType49(), br = getActiveBrand49();
      if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) {
        return LIVE_PAYLOAD.datasets[tk][br];
      }
      if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) {
        return LIVE_PAYLOAD.brands[br];
      }
    } catch (e) {}
    return null;
  }

  function getPeriodObj49(pKey) {
    var ds = getBrandDataset49();
    return (ds && pKey && ds[pKey]) ? ds[pKey] : null;
  }

  function isCompareLyOn49() {
    try { if (typeof COMPARE_LY !== 'undefined') return !!COMPARE_LY; } catch (e) {}
    var chks = document.querySelectorAll('input[type="checkbox"]');
    for (var i = 0; i < chks.length; i++) {
      var lbl = chks[i].closest('label') || chks[i].parentElement;
      if (lbl && (lbl.textContent || '').toUpperCase().indexOf('COMPARE LY') !== -1) return !!chks[i].checked;
    }
    return true;
  }

  function getActiveClusterAndPartyFilter49() {
    var clusterUp = '', partyLow = '';
    try {
      var gf = window._kritoGlobalFilterV1637;
      if (gf) {
        if (gf.cluster) clusterUp = String(gf.cluster).trim().toUpperCase();
        if (gf.party) partyLow = String(gf.party).trim().toLowerCase();
      }
    } catch (e) {}
    if (!clusterUp) {
      var sels = document.querySelectorAll('select');
      for (var i = 0; i < sels.length; i++) {
        var o0 = sels[i].options && sels[i].options[0] ? (sels[i].options[0].textContent || '') : '';
        if (o0.toUpperCase().indexOf('ALL CLUSTERS') !== -1) {
          var v = String(sels[i].value || '').trim().toUpperCase();
          if (v && v !== 'ALL') clusterUp = v;
          break;
        }
      }
    }
    if (!partyLow) {
      var inps = document.querySelectorAll('input[type="text"], input[type="search"]');
      for (var j = 0; j < inps.length; j++) {
        var ph = (inps[j].getAttribute('placeholder') || '').toUpperCase();
        if (ph.indexOf('SEARCH PARTY') !== -1 && inps[j].value) {
          partyLow = String(inps[j].value).trim().toLowerCase();
          break;
        }
      }
    }
    return { clusterUp: clusterUp, partyLow: partyLow };
  }

  function getAvailableHeaders49() {
    var set = new Set();
    var ds = getBrandDataset49();
    if (ds) {
      Object.keys(ds).forEach(function(pk) {
        var p = ds[pk];
        if (p && p.attributes) {
          Object.keys(p.attributes).forEach(function(h) { if (h) set.add(h); });
        }
      });
    }
    var arr = Array.from(set).sort();
    var g5 = arr.find(function(h) {
      var u = h.toUpperCase();
      return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5';
    });
    if (g5) arr = [g5].concat(arr.filter(function(h) { return h !== g5; }));
    return arr;
  }

  function getEffectiveSelectedHeader49() {
    var avail = getAvailableHeaders49();
    if (STATE.selectedHeader === 'ALL_WITH_PROMO') return 'ALL_WITH_PROMO';
    if (STATE.selectedHeader && avail.indexOf(STATE.selectedHeader) !== -1) return STATE.selectedHeader;
    if (avail.length > 0) {
      STATE.selectedHeader = avail[0];
      return avail[0];
    }
    return 'ALL_WITH_PROMO';
  }

  function getHeaderAllowedSet49(headerName) {
    if (!headerName || headerName === 'ALL_WITH_PROMO') return null;

    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s instanceof Set && s.size > 0) return s;
    }

    try {
      if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues) {
        var arr = getCaseEntry49(ACTIVE_LINK.allowedHeaderValues, headerName);
        if (Array.isArray(arr) && arr.length > 0) {
          var out = new Set();
          arr.forEach(function(v) { out.add(normValUp49(v)); });
          return out;
        }
      }
    } catch (e) {}

    try {
      if (typeof SELECTED_ATTR_SUBVALS !== 'undefined' && SELECTED_ATTR_SUBVALS) {
        var selSet = getCaseEntry49(SELECTED_ATTR_SUBVALS, headerName);
        if (selSet instanceof Set && selSet.size > 0) {
          var out2 = new Set();
          selSet.forEach(function(v) { out2.add(normValUp49(v)); });
          return out2;
        }
      }
    } catch (e) {}

    return null;
  }

  function isSubValAllowed49(valStr, allowSet) {
    if (allowSet instanceof Set) {
      return allowSet.has(normValUp49(valStr));
    }
    var u = String(valStr || '').trim().toUpperCase();
    return u.indexOf('PROMO') === -1;
  }

  // =========================================================================
  // 1. MOUNT HEADER DROPDOWN IN RED BOX (LEFT OF "All Clusters")
  // =========================================================================
  function findAllClustersSelect49() {
    var sels = document.querySelectorAll('select');
    for (var i = 0; i < sels.length; i++) {
      var s = sels[i];
      if (s.closest('#kritoReportsPanelV1631') || s.closest('#kritoCalModalRootV1648') || s.closest('.fs-modal-card')) continue;
      var o0 = s.options && s.options[0] ? (s.options[0].textContent || '') : '';
      if (o0.toUpperCase().indexOf('ALL CLUSTERS') !== -1) return s;
    }
    return null;
  }

  function mountHeroHeaderDropdown49() {
    var oldDraftWrap = document.getElementById('kritoHeroHdrSelWrapV1649');
    if (oldDraftWrap) oldDraftWrap.remove();

    var clSel = findAllClustersSelect49();
    if (!clSel || !clSel.parentElement) return;

    var avail = getAvailableHeaders49();
    if (avail.length === 0) return;

    var curSel = getEffectiveSelectedHeader49();
    var isFull = (curSel === 'ALL_WITH_PROMO');

    var wrap = document.getElementById('kritoHeroHdrWrapV1649');
    if (!wrap) {
      wrap = document.createElement('span');
      wrap.id = 'kritoHeroHdrWrapV1649';
      wrap.className = 'krito-hero-hdr-wrap-v1649';
    }

    var optsHtml = avail.map(function(h) {
      return '<option value="' + esc49(h) + '"' + (curSel === h ? ' selected' : '') + '>📌 ' + esc49(h) + ' (W/o Promo)</option>';
    }).join('') +
      '<option value="ALL_WITH_PROMO"' + (isFull ? ' selected' : '') + '>🌐 Full Total (With Promo)</option>';

    var selHtml = '<select id="kritoHeroHdrSelV1649" class="krito-hero-hdr-sel-v1649' + (isFull ? ' is-with-promo' : '') + '" title="Hero LY Header Filter — Without Promo (connected with Header permissions & chips)">' + optsHtml + '</select>';

    if (wrap.innerHTML !== selHtml) {
      wrap.innerHTML = selHtml;
    }

    if (wrap.nextElementSibling !== clSel) {
      clSel.insertAdjacentElement('beforebegin', wrap);
    }
  }

  // =========================================================================
  // 2. EXACT HEADER-FILTERED (WITHOUT PROMO) METRICS CALCULATOR
  // =========================================================================
  function sumPeriodFull49(pObj, flt) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!pObj) return out;
    var hasFilter = !!(flt && (flt.clusterUp || flt.partyLow));
    if (!hasFilter && pObj.grandTotal) {
      out.qty = Number(pObj.grandTotal.qty) || 0;
      out.net = Number(pObj.grandTotal.net) || 0;
      out.mrp = Number(pObj.grandTotal.mrp) || 0;
      out.disc = Number(pObj.grandTotal.disc) || 0;
      out.hasData = true;
      return out;
    }
    if (Array.isArray(pObj.stores)) {
      for (var i = 0; i < pObj.stores.length; i++) {
        var s = pObj.stores[i];
        if (!s) continue;
        if (flt && flt.clusterUp && String(s.manager || '').trim().toUpperCase() !== flt.clusterUp) continue;
        if (flt && flt.partyLow && String(s.party || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
        out.qty += Number(s.qty) || 0; out.net += Number(s.net) || 0;
        out.mrp += Number(s.mrp) || 0; out.disc += Number(s.disc) || 0;
        out.hasData = true;
      }
    }
    return out;
  }

  function sumPeriodByHeader49(pObj, headerName, flt) {
    if (!pObj) return { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!headerName || headerName === 'ALL_WITH_PROMO') return sumPeriodFull49(pObj, flt);

    var aObj = pObj.attributes ? getCaseEntry49(pObj.attributes, headerName) : null;
    if (!aObj) return sumPeriodFull49(pObj, flt);

    var allowSet = getHeaderAllowedSet49(headerName);
    var hasFilter = !!(flt && (flt.clusterUp || flt.partyLow));
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };

    if (!hasFilter && aObj.totalsMetrics) {
      var ks = Object.keys(aObj.totalsMetrics);
      for (var i = 0; i < ks.length; i++) {
        var v = ks[i];
        if (!isSubValAllowed49(v, allowSet)) continue;
        var m = aObj.totalsMetrics[v];
        if (!Array.isArray(m)) continue;
        out.qty  += Number(m[0]) || 0;
        out.net  += Number(m[1]) || 0;
        out.mrp  += Number(m[2]) || 0;
        out.disc += Number(m[3]) || 0;
        out.hasData = true;
      }
      return out;
    }

    if (Array.isArray(pObj.stores)) {
      for (var sIdx = 0; sIdx < pObj.stores.length; sIdx++) {
        var st = pObj.stores[sIdx];
        if (!st) continue;
        if (flt && flt.clusterUp && String(st.manager || '').trim().toUpperCase() !== flt.clusterUp) continue;
        if (flt && flt.partyLow && String(st.party || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;

        var stAttrMap = aObj.byStore ? getCaseEntry49(aObj.byStore, st.party) : null;
        if (!stAttrMap) continue;

        var stPermQty = 0;
        var vks = Object.keys(stAttrMap);
        for (var j = 0; j < vks.length; j++) {
          if (!isSubValAllowed49(vks[j], allowSet)) continue;
          stPermQty += Number(stAttrMap[vks[j]]) || 0;
        }
        out.qty += stPermQty;
        out.hasData = true;
        var stTotQ = Number(st.qty) || 0;
        if (stTotQ > 0) {
          var ratio = Math.min(1, Math.max(0, stPermQty / stTotQ));
          out.net  += (Number(st.net) || 0) * ratio;
          out.mrp  += (Number(st.mrp) || 0) * ratio;
          out.disc += (Number(st.disc) || 0) * ratio;
        }
      }
      out.qty = Math.round(out.qty); out.net = Math.round(out.net);
      out.mrp = Math.round(out.mrp); out.disc = Math.round(out.disc);
      return out;
    }

    return sumPeriodFull49(pObj, flt);
  }

  function sumPeriodDailyByDayRange49(pObj, minDay, maxDay, flt) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return out;
    var hasFilter = !!(flt && (flt.clusterUp || flt.partyLow));
    var pList = pObj.daily.p || [], cList = pObj.daily.c || [];

    for (var i = 0; i < pObj.daily.r.length; i++) {
      var dr = pObj.daily.r[i];
      if (!dr) continue;
      var iso = String(dr[0] || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso === '9999-99-99') continue;
      var day = parseInt(iso.slice(8, 10), 10);
      if (day < minDay || day > maxDay) continue;

      if (!hasFilter) {
        out.qty += Number(dr[2]) || 0; out.net += Number(dr[3]) || 0;
        out.mrp += Number(dr[4]) || 0; out.disc += Number(dr[5]) || 0;
        out.hasData = true;
      } else {
        var ents = Array.isArray(dr[6]) ? dr[6] : [];
        for (var j = 0; j < ents.length; j++) {
          var e = ents[j];
          if (flt.clusterUp && String(cList[e[1]] || '').trim().toUpperCase() !== flt.clusterUp) continue;
          if (flt.partyLow && String(pList[e[0]] || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
          out.qty += Number(e[2]) || 0; out.net += Number(e[3]) || 0;
          out.mrp += Number(e[4]) || 0; out.disc += Number(e[5]) || 0;
          out.hasData = true;
        }
      }
    }
    return out;
  }

  function scaleDailyByHeaderRatio49(dailyObj, pObj, headerName, flt) {
    if (!dailyObj || !dailyObj.hasData) return dailyObj;
    if (!headerName || headerName === 'ALL_WITH_PROMO' || !pObj) return dailyObj;
    var fullM = sumPeriodFull49(pObj, flt);
    var hdrM  = sumPeriodByHeader49(pObj, headerName, flt);
    if (!hdrM.hasData) return dailyObj;

    function scaleMetric(k) {
      if (fullM[k] <= 0) return dailyObj[k];
      var ratio = Math.min(1, Math.max(0, hdrM[k] / fullM[k]));
      return Math.round(dailyObj[k] * ratio);
    }
    return {
      qty: scaleMetric('qty'),
      net: scaleMetric('net'),
      mrp: scaleMetric('mrp'),
      disc: scaleMetric('disc'),
      hasData: true
    };
  }

  function sumIsoDateRangeFiltered49(fromIso, toIso, headerName, flt) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    var ds = getBrandDataset49();
    if (!ds || !fromIso || !toIso) return out;

    var pKeys = Object.keys(ds).filter(function(pk) {
      var m = pk.match(/^([A-Z]{3})-(\d{4})$/);
      if (!m) return false;
      var ym = m[2] + '-' + pad2(MON_NUM[m[1]]);
      return ym >= fromIso.slice(0, 7) && ym <= toIso.slice(0, 7);
    });

    for (var i = 0; i < pKeys.length; i++) {
      var pk = pKeys[i];
      var pObj = ds[pk];
      if (!pObj) continue;
      var m = pk.match(/^([A-Z]{3})-(\d{4})$/);
      var ym = m[2] + '-' + pad2(MON_NUM[m[1]]);
      var minD = (ym === fromIso.slice(0, 7)) ? parseInt(fromIso.slice(8, 10), 10) : 1;
      var maxD = (ym === toIso.slice(0, 7)) ? parseInt(toIso.slice(8, 10), 10) : 31;
      var rawDaily = sumPeriodDailyByDayRange49(pObj, minD, maxD, flt);
      var scaled = scaleDailyByHeaderRatio49(rawDaily, pObj, headerName, flt);
      if (scaled.hasData) {
        out.qty += scaled.qty; out.net += scaled.net;
        out.mrp += scaled.mrp; out.disc += scaled.disc;
        out.hasData = true;
      }
    }
    return out;
  }

  function findLatestDateInMonthObj49(pObj) {
    if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return null;
    var maxIso = '';
    for (var i = 0; i < pObj.daily.r.length; i++) {
      var iso = String(pObj.daily.r[i][0] || '');
      if (/^\d{4}-\d{2}-\d{2}$/.test(iso) && iso !== '9999-99-99' && iso > maxIso) maxIso = iso;
    }
    return maxIso ? { iso: maxIso, day: parseInt(maxIso.slice(8, 10), 10) } : null;
  }

  function getLatestMonthInFy49(fyKey) {
    var ds = getBrandDataset49();
    if (!ds) return '';
    var ms = getMonthsForFy49(fyKey);
    for (var i = ms.length - 1; i >= 0; i--) {
      if (ds[ms[i]]) return ms[i];
    }
    return ms[0] || '';
  }

  function computeHeaderConnected4LyData49(headerName) {
    var flt = getActiveClusterAndPartyFilter49();
    var activeP = getActivePeriod49();
    var cal = window._kritoTopCalendarStateV1648 || { active: false };

    var refMonth = '', refFy = '';
    var fromDay = 1, cutoffDay = 31;

    if (cal.active && cal.fromIso && cal.toIso) {
      var mTo = cal.toIso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      var mFr = cal.fromIso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (mTo && mFr) {
        refMonth = NUM_MON[parseInt(mTo[2], 10)] + '-' + mTo[1];
        refFy = monthToFy49(refMonth);
        cutoffDay = parseInt(mTo[3], 10);
        fromDay = (cal.fromIso.slice(0, 7) === cal.toIso.slice(0, 7)) ? parseInt(mFr[3], 10) : 1;
      }
    } else if (/^[A-Z]{3}-\d{4}$/.test(activeP)) {
      refMonth = activeP;
      refFy = monthToFy49(activeP);
    } else if (activeP.indexOf('FULL_FY::') === 0) {
      refFy = activeP.replace('FULL_FY::', '');
      refMonth = getLatestMonthInFy49(refFy);
    }

    if (!refMonth) return null;

    var curMonthObj = getPeriodObj49(refMonth);
    var lyMonth = shiftMonthKey49(refMonth, -1);
    var lyMonthObj = getPeriodObj49(lyMonth);
    var lyFy = shiftFy49(refFy, -1);

    if (!cal.active) {
      var latestDt = findLatestDateInMonthObj49(curMonthObj);
      if (latestDt) {
        cutoffDay = latestDt.day;
      } else {
        var now = new Date();
        var curCalM = NUM_MON[now.getMonth() + 1] + '-' + now.getFullYear();
        cutoffDay = (refMonth === curCalM) ? now.getDate() : 31;
      }
    }

    var refMonShort = SHORT_MON[MON_NUM[refMonth.slice(0, 3)] || 1] || refMonth.slice(0, 3);
    var tillDateTag = (cal.active && fromDay > 1) ? (fromDay + '–' + cutoffDay + ' ' + refMonShort) : ('Till ' + cutoffDay + ' ' + refMonShort);

    // 1. Curr Month LY (Till Current Date) — Header Filtered (Without Promo)
    var curMthTill = (cal.active && cal.fromIso && cal.toIso)
      ? sumIsoDateRangeFiltered49(cal.fromIso, cal.toIso, headerName, flt)
      : sumPeriodByHeader49(curMonthObj, headerName, flt);

    var lyMthTill = (cal.active && cal.fromIso && cal.toIso)
      ? sumIsoDateRangeFiltered49(shiftIsoYear49(cal.fromIso, -1), shiftIsoYear49(cal.toIso, -1), headerName, flt)
      : scaleDailyByHeaderRatio49(sumPeriodDailyByDayRange49(lyMonthObj, 1, cutoffDay, flt), lyMonthObj, headerName, flt);

    // 2. Curr Month LY (Full Month) — Header Filtered (Without Promo)
    var curMthFull = sumPeriodByHeader49(curMonthObj, headerName, flt);
    var lyMthFull  = sumPeriodByHeader49(lyMonthObj, headerName, flt);

    // 3. Curr Year LY (Till Current Date) — Header Filtered (Without Promo)
    var curFyMonths = getMonthsForFy49(refFy);
    var lyFyMonths  = getMonthsForFy49(lyFy);
    var refIdxInFy = curFyMonths.indexOf(refMonth);
    if (refIdxInFy < 0) refIdxInFy = curFyMonths.length - 1;

    var curYrTill = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    var lyYrTill  = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };

    for (var i = 0; i <= refIdxInFy; i++) {
      var cmObj = getPeriodObj49(curFyMonths[i]);
      var lmObj = getPeriodObj49(lyFyMonths[i]);

      var cPart = (i === refIdxInFy && cal.active)
        ? scaleDailyByHeaderRatio49(sumPeriodDailyByDayRange49(cmObj, 1, cutoffDay, flt), cmObj, headerName, flt)
        : sumPeriodByHeader49(cmObj, headerName, flt);
      if (cPart.hasData) {
        curYrTill.qty += cPart.qty; curYrTill.net += cPart.net;
        curYrTill.mrp += cPart.mrp; curYrTill.disc += cPart.disc;
        curYrTill.hasData = true;
      }

      var lPart = (i === refIdxInFy)
        ? scaleDailyByHeaderRatio49(sumPeriodDailyByDayRange49(lmObj, 1, cutoffDay, flt), lmObj, headerName, flt)
        : sumPeriodByHeader49(lmObj, headerName, flt);
      if (lPart.hasData) {
        lyYrTill.qty += lPart.qty; lyYrTill.net += lPart.net;
        lyYrTill.mrp += lPart.mrp; lyYrTill.disc += lPart.disc;
        lyYrTill.hasData = true;
      }
    }

    // 4. Curr Year LY (Full Year) — Header Filtered (Without Promo)
    var curYrFullObj = getPeriodObj49('FULL_FY::' + refFy);
    var curYrFull = curYrFullObj ? sumPeriodByHeader49(curYrFullObj, headerName, flt) : curYrTill;

    var lyYrFullObj = getPeriodObj49('FULL_FY::' + lyFy);
    var lyYrFull = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (lyYrFullObj) {
      lyYrFull = sumPeriodByHeader49(lyYrFullObj, headerName, flt);
    } else {
      for (var j = 0; j < lyFyMonths.length; j++) {
        var p = sumPeriodByHeader49(getPeriodObj49(lyFyMonths[j]), headerName, flt);
        if (p.hasData) {
          lyYrFull.qty += p.qty; lyYrFull.net += p.net;
          lyYrFull.mrp += p.mrp; lyYrFull.disc += p.disc;
          lyYrFull.hasData = true;
        }
      }
    }

    return {
      headerName: headerName,
      refMonth: refMonth, lyMonth: lyMonth,
      refFy: refFy, lyFy: lyFy,
      tillDateTag: tillDateTag,
      curMthTill: curMthTill, lyMthTill: lyMthTill,
      curMthFull: curMthFull, lyMthFull: lyMthFull,
      curYrTill: curYrTill, lyYrTill: lyYrTill,
      curYrFull: curYrFull, lyYrFull: lyYrFull
    };
  }

  function pctBadge49(curV, lyV, lyHasData) {
    if (!lyHasData || !lyV) {
      if (curV > 0) return '<span class="krito-ly4-pct-v1648 is-new">★ NEW</span>';
      return '<span class="krito-ly4-pct-v1648 is-na">-</span>';
    }
    var p = ((curV - lyV) / Math.abs(lyV)) * 100;
    var cls = p >= 0 ? 'is-up' : 'is-dn';
    var arrow = p >= 0 ? '▲ +' : '▼ ';
    return '<span class="krito-ly4-pct-v1648 ' + cls + '">' + arrow + p.toFixed(1) + '%</span>';
  }

  function buildConnected4LyHtml49(data, metricKey) {
    var isQty = (metricKey === 'qty');
    var fmt = isQty ? fmtQ49 : fmtI49;
    var isFullMode = (data.headerName === 'ALL_WITH_PROMO');
    var tagText = isFullMode
      ? '🌐 FULL TOTAL (WITH PROMO)'
      : ('📌 ' + data.headerName + ' (WITHOUT PROMO)');

    function rowHtml(label, curSub, lyVal, curVal, lyHasData, tipText) {
      var valTxt = lyHasData ? fmt(lyVal) : '-';
      return '<div class="krito-ly4-row-v1648" title="' + esc49(tipText) + '">' +
        '<div class="krito-ly4-lbl-v1648">' + label + (curSub ? ('<span class="krito-ly4-subcur-v1648">' + curSub + '</span>') : '') + '</div>' +
        '<div class="krito-ly4-right-v1648">' +
          '<span class="krito-ly4-val-v1648">' + valTxt + '</span>' +
          pctBadge49(curVal, lyVal, lyHasData) +
        '</div>' +
      '</div>';
    }

    var mCurTill = data.curMthTill[metricKey] || 0, mLyTill = data.lyMthTill[metricKey] || 0;
    var mCurFull = data.curMthFull[metricKey] || 0, mLyFull = data.lyMthFull[metricKey] || 0;
    var yCurTill = data.curYrTill[metricKey] || 0,  yLyTill = data.lyYrTill[metricKey] || 0;
    var yCurFull = data.curYrFull[metricKey] || 0,  yLyFull = data.lyYrFull[metricKey] || 0;

    return '<div class="krito-ly4-wrap-v1648" data-ly4-hdr-v1649="' + esc49(data.headerName) + '">' +
      '<div class="krito-ly4-hdrtag-v1649' + (isFullMode ? ' is-full' : '') + '"><span>' + esc49(tagText) + '</span></div>' +
      rowHtml(
        'Curr Mth LY <b>(' + esc49(data.tillDateTag) + ')</b>',
        '',
        mLyTill, mCurTill, data.lyMthTill.hasData,
        tagText + ' | Curr (' + data.tillDateTag + '): ' + fmt(mCurTill) + ' vs LY (' + data.lyMonth + ' ' + data.tillDateTag + '): ' + fmt(mLyTill)
      ) +
      rowHtml(
        'Curr Mth LY <b>(Full ' + esc49(data.lyMonth) + ')</b>',
        '',
        mLyFull, mCurFull, data.lyMthFull.hasData,
        tagText + ' | Curr (' + data.refMonth + '): ' + fmt(mCurFull) + ' vs LY Full (' + data.lyMonth + '): ' + fmt(mLyFull)
      ) +
      rowHtml(
        'Curr Yr LY <b>(' + esc49(data.tillDateTag) + ')</b>',
        'YTD ' + esc49(data.refFy) + ': ' + fmt(yCurTill),
        yLyTill, yCurTill, data.lyYrTill.hasData,
        tagText + ' | Curr FY ' + data.refFy + ' (' + data.tillDateTag + '): ' + fmt(yCurTill) + ' vs LY FY ' + data.lyFy + ' (' + data.tillDateTag + '): ' + fmt(yLyTill)
      ) +
      rowHtml(
        'Curr Yr LY <b>(Full ' + esc49(data.lyFy) + ')</b>',
        '',
        yLyFull, yCurFull, data.lyYrFull.hasData,
        tagText + ' | Curr FY ' + data.refFy + ': ' + fmt(yCurFull) + ' vs LY Full FY ' + data.lyFy + ': ' + fmt(yLyFull)
      ) +
    '</div>';
  }

  function findHeroKpiCards49() {
    var result = [];
    var grids = document.querySelectorAll('div');
    for (var i = 0; i < grids.length; i++) {
      var el = grids[i];
      if (el.closest('#kritoCalModalRootV1648') || el.closest('#kritoReportsPanelV1631') || el.closest('.fs-modal-card')) continue;
      var kids = el.children;
      if (kids.length < 2 || kids.length > 5) continue;
      var txt0 = (kids[0].textContent || '').toUpperCase();
      var txtAll = (el.textContent || '').toUpperCase();
      if (txt0.indexOf('TOTAL QTY') !== -1 && (txtAll.indexOf('NET VALUE') !== -1 || txtAll.indexOf('SELL-OUT VALUE') !== -1 || txtAll.indexOf('VALUE') !== -1) && txtAll.indexOf('PER DAY SALE') === -1) {
        for (var k = 0; k < kids.length; k++) {
          var kt = (kids[k].textContent || '').toUpperCase();
          var mKey = '';
          if (kt.indexOf('DISCOUNT') !== -1) mKey = 'disc';
          else if (kt.indexOf('TOTAL MRP') !== -1) mKey = 'mrp';
          else if (kt.indexOf('VALUE') !== -1) mKey = 'net';
          else if (kt.indexOf('QTY') !== -1) mKey = 'qty';
          if (mKey) result.push({ el: kids[k], metric: mKey });
        }
        if (result.length >= 2) break;
        result = [];
      }
    }
    return result;
  }

  function applyHeroHeaderConnectedLy49() {
    if (isRunning) return;
    isRunning = true;
    try {
      mountHeroHeaderDropdown49();
      var cards = findHeroKpiCards49();
      if (cards.length === 0) return;

      if (!isCompareLyOn49()) {
        cards.forEach(function(c) {
          var old = c.el.querySelector('.krito-ly4-wrap-v1648');
          if (old) old.remove();
        });
        return;
      }

      var selHdr = getEffectiveSelectedHeader49();
      var data = computeHeaderConnected4LyData49(selHdr);
      if (!data) return;

      cards.forEach(function(c) {
        var html = buildConnected4LyHtml49(data, c.metric);
        var old = c.el.querySelector('.krito-ly4-wrap-v1648');
        if (old) {
          if (old.outerHTML !== html) old.outerHTML = html;
        } else {
          c.el.insertAdjacentHTML('beforeend', html);
        }
      });
    } finally {
      isRunning = false;
    }
  }
  window.applyHeroHeaderConnectedLyV1649 = applyHeroHeaderConnectedLy49;

  // =========================================================================
  // 3. EVENT LISTENERS & HOOKS
  // =========================================================================
  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoHeroHdrSelV1649') {
      ev.stopPropagation();
      STATE.selectedHeader = el.value || 'ALL_WITH_PROMO';
      try { localStorage.setItem('krito_hero_ly_header_v1649', STATE.selectedHeader); } catch (e) {}
      applyHeroHeaderConnectedLy49();
      return;
    }
    setTimeout(applyHeroHeaderConnectedLy49, 45);
    setTimeout(applyHeroHeaderConnectedLy49, 140);
  }, true);

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('.attr-bar') || t.closest('#kritoHeaderDataModeBtnV1647') || t.closest('[data-hdrmode-v1647]') || t.closest('[data-cal48-action]') || t.closest('#kritoTopCalendarClrV1648') || t.closest('#kritoCalStripClrBtnV1648')) {
      setTimeout(applyHeroHeaderConnectedLy49, 45);
      setTimeout(applyHeroHeaderConnectedLy49, 180);
    }
  }, true);

  window.addEventListener('input', function(ev) {
    var el = ev.target;
    if (el && el.getAttribute && (el.getAttribute('placeholder') || '').toUpperCase().indexOf('SEARCH PARTY') !== -1) {
      setTimeout(applyHeroHeaderConnectedLy49, 60);
    }
  });

  ['renderApp', 'updateStoreTableBodyOnly', 'applyGlobalFilterEverywhereV1637', 'enforceLinkDefaultEverywhereV1647', 'runAllV1648'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1649) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        applyHeroHeaderConnectedLy49();
        return res;
      };
      window[fn]._v1649 = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    applyHeroHeaderConnectedLy49();
    setTimeout(applyHeroHeaderConnectedLy49, 250);
  }

})();

/* ===== BLOCK S034_installVisualGraphLabelsMobileViewSellOut3WayAndLyManagersV1650 ===== */
(function installVisualGraphLabelsMobileViewSellOut3WayAndLyManagersV1650() {

  if (window._kritoV1650Installed) return;
  window._kritoV1650Installed = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit')) return;

  // =========================================================================
  // 1. CSS: COMPACT MOBILE/DESKTOP TOGGLE, GRAPH HEADER BAR, SELL OUT 3-WAY, LY MGR
  // =========================================================================
  var css = [
    '.krito-viewmode-btn-v1650{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:8px;border:1.5px solid #475569;background:#1e293b;color:#e2e8f0;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;height:34px;box-sizing:border-box;margin-right:6px;}',
    '.krito-viewmode-btn-v1650:hover{background:#334155;border-color:#94a3b8;color:#ffffff;}',
    '.krito-viewmode-btn-v1650.is-mobile{background:linear-gradient(135deg,#0284c7,#2563eb);border-color:#7dd3fc;color:#ffffff;box-shadow:0 2px 8px rgba(2,132,199,0.35);}',

    'body.krito-mobile-view-v1650{max-width:450px !important;margin:0 auto !important;background:#0f172a !important;box-shadow:0 0 40px rgba(0,0,0,0.45);min-height:100vh;overflow-x:hidden !important;}',
    'body.krito-mobile-view-v1650 > div, body.krito-mobile-view-v1650 .container, body.krito-mobile-view-v1650 .wrap, body.krito-mobile-view-v1650 main{max-width:100% !important;padding-left:8px !important;padding-right:8px !important;box-sizing:border-box !important;}',
    'body.krito-mobile-view-v1650 .kpi-grid, body.krito-mobile-view-v1650 .hero-kpis, body.krito-mobile-view-v1650 .krito-rep-kpis-v1631{grid-template-columns:1fr !important;gap:8px !important;}',
    'body.krito-mobile-view-v1650 [class*="chart-grid"], body.krito-mobile-view-v1650 [class*="graph-grid"], body.krito-mobile-view-v1650 #kritoVisualDashRoot, body.krito-mobile-view-v1650 .visual-grid{grid-template-columns:1fr !important;}',
    'body.krito-mobile-view-v1650 .krito-mob-1col-v1650{grid-template-columns:1fr !important;display:grid !important;gap:10px !important;}',
    'body.krito-mobile-view-v1650 table{font-size:11px !important;}',
    'body.krito-mobile-view-v1650 th, body.krito-mobile-view-v1650 td{padding:5px 6px !important;}',
    'body.krito-mobile-view-v1650 .table-scroll{max-height:420px !important;-webkit-overflow-scrolling:touch;}',
    'body.krito-mobile-view-v1650 select, body.krito-mobile-view-v1650 input[type="text"], body.krito-mobile-view-v1650 button{font-size:11px !important;}',

    '.krito-vg-hdrbar-v1650{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;background:#ffffff;border:1.5px solid #c7d2fe;border-radius:12px;padding:9px 14px;margin-bottom:12px;box-shadow:0 2px 8px rgba(15,23,42,0.06);}',
    '.krito-vg-hdrsel-v1650{margin:0;padding:5px 10px;border-radius:8px;border:1.5px solid #7c3aed;background:#f5f3ff;color:#4c1d95;font-size:12px;font-weight:800;cursor:pointer;outline:none;}',
    '.krito-vg-hdrsel-v1650:hover{background:#ede9fe;}',

    '.krito-so3-bar-v1650{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;background:#ffffff;border:1.5px solid #ddd6fe;border-radius:12px;padding:10px 14px;margin:10px 0;box-shadow:0 2px 8px rgba(15,23,42,0.05);}',
    '.krito-so3-kpis-v1650{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
    '.krito-so3-kpi-v1650{display:flex;flex-direction:column;padding:6px 11px;border-radius:9px;background:#0f172a;color:#ffffff;min-width:130px;}',
    '.krito-so3-kpi-v1650 .sl{font-size:9.5px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.3px;}',
    '.krito-so3-kpi-v1650 .sq{font-size:14px;font-weight:900;margin-top:1px;}',
    '.krito-so3-kpi-v1650 .sv{font-size:11px;font-weight:700;color:#cbd5e1;}',
    '.krito-so3-pills-v1650{display:flex;align-items:center;gap:5px;flex-wrap:wrap;}',
    '.krito-so3-pill-v1650{padding:5px 11px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;}',
    '.krito-so3-pill-v1650.is-on{background:#6d28d9;color:#ffffff;border-color:#5b21b6;box-shadow:0 2px 6px rgba(109,40,217,0.28);}',
    'th.krito-so3-th-v1650{background:#f5f3ff !important;color:#4c1d95 !important;text-align:right !important;white-space:nowrap;}',
    'th.krito-so3-th-v1650.is-rtv{background:#fef2f2 !important;color:#b91c1c !important;}',
    'td.krito-so3-td-v1650{text-align:right !important;white-space:nowrap;font-weight:700;}',
    'td.krito-so3-td-v1650.is-rtv{color:#dc2626 !important;}',
    'td.krito-so3-td-v1650.is-net{color:#6d28d9 !important;font-weight:800;}',
    '.krito-so3-subnote-v1650{display:block;font-size:9.5px;font-weight:700;color:#64748b;margin-top:1px;line-height:1.2;}',
    '.krito-so3-subnote-v1650 .rtv-c{color:#dc2626;font-weight:800;}',

    '.krito-lymgr-badge-v1650{display:inline-block;margin-left:5px;padding:1px 6px;border-radius:99px;background:#fef3c7;color:#92400e;border:1px solid #fcd34d;font-size:9px;font-weight:900;vertical-align:middle;}',
    'tr.krito-lymgr-row-v1650{background:#fffbeb !important;}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV1650Css';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var FY_MON_ORDER = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR'];
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  // Desktop View is ALWAYS default on load
  var UI50 = {
    mobileView: false,
    graphHeader: '',
    sellOutMode: 'ALL'
  };
  window._kritoV1650State = UI50;

  var isApplying = false;

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc50(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function fmtQ50(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function fmtI50(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function fmtShortINR50(v) {
    var n = Number(v) || 0;
    var abs = Math.abs(n);
    var sign = n < 0 ? '-' : '';
    if (abs >= 10000000) return sign + '₹' + (abs / 10000000).toFixed(2) + 'Cr';
    if (abs >= 100000) return sign + '₹' + (abs / 100000).toFixed(2) + 'L';
    if (abs >= 1000) return sign + '₹' + (abs / 1000).toFixed(1) + 'k';
    return sign + '₹' + Math.round(abs);
  }
  function fmtShortQty50(v) {
    var n = Math.round(Number(v) || 0);
    var abs = Math.abs(n);
    var sign = n < 0 ? '-' : '';
    if (abs >= 100000) return sign + (abs / 100000).toFixed(2) + 'L';
    return n.toLocaleString('en-IN');
  }
  function normValUp50(v) {
    var s = String(v == null ? '' : v).trim().toUpperCase().replace(/\s+/g, ' ');
    if (s === '' || s === '(BLANK)' || s === 'BLANK' || s === '(ENTER ATTRIBUTES)' || s === 'ENTER ATTRIBUTES' || s === '⚠️ (ENTER ATTRIBUTES)') {
      return '__BLANK_ATTR__';
    }
    return s;
  }
  function getCaseEntry50(obj, key) {
    if (!obj || typeof obj !== 'object' || !key) return null;
    if (key in obj) return obj[key];
    var up = String(key).trim().toUpperCase();
    var ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return obj[ks[i]];
    }
    return null;
  }
  function getActiveType50() {
    return (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
  }
  function getActiveBrand50() {
    return (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
  }
  function getActivePeriod50() {
    return (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
  }
  function getLyPeriodKey50(pk) {
    if (!pk) return '';
    if (typeof getLastYearPeriodKey === 'function') return getLastYearPeriodKey(pk);
    var m = String(pk).match(/^([A-Z]{3})-(\d{4})$/);
    if (m) return m[1] + '-' + (parseInt(m[2], 10) - 1);
    var fy = String(pk).match(/^FULL_FY::(\d{4})-(\d{2})$/);
    if (fy) {
      var sy = parseInt(fy[1], 10) - 1;
      return 'FULL_FY::' + sy + '-' + pad2((sy + 1) % 100);
    }
    return '';
  }
  function getBrandDataset50(typeOpt, brandOpt) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var tk = typeOpt || getActiveType50();
      var br = brandOpt || getActiveBrand50();
      if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
      if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    } catch (e) {}
    return null;
  }
  function getPeriodObj50(periodKey, typeOpt, brandOpt) {
    var ds = getBrandDataset50(typeOpt, brandOpt);
    return (ds && periodKey && ds[periodKey]) ? ds[periodKey] : null;
  }
  function isCompareLyOn50() {
    try { if (typeof COMPARE_LY !== 'undefined') return !!COMPARE_LY; } catch (e) {}
    var chks = document.querySelectorAll('input[type="checkbox"]');
    for (var i = 0; i < chks.length; i++) {
      var lbl = chks[i].closest('label') || chks[i].parentElement;
      if (lbl && (lbl.textContent || '').toUpperCase().indexOf('COMPARE LY') !== -1) return !!chks[i].checked;
    }
    return true;
  }
  function getAvailableHeaders50() {
    var set = new Set();
    var ds = getBrandDataset50();
    if (ds) {
      Object.keys(ds).forEach(function(pk) {
        var p = ds[pk];
        if (p && p.attributes) Object.keys(p.attributes).forEach(function(h) { if (h) set.add(h); });
      });
    }
    var arr = Array.from(set).sort();
    var g5 = arr.find(function(h) {
      var u = h.toUpperCase();
      return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5';
    });
    if (g5) arr = [g5].concat(arr.filter(function(h) { return h !== g5; }));
    return arr;
  }
  function getEffectiveGraphHeader50() {
    var avail = getAvailableHeaders50();
    if (UI50.graphHeader === 'ALL_WITH_PROMO') return 'ALL_WITH_PROMO';
    if (UI50.graphHeader && avail.indexOf(UI50.graphHeader) !== -1) return UI50.graphHeader;
    if (avail.length > 0) {
      UI50.graphHeader = avail[0];
      return avail[0];
    }
    return 'ALL_WITH_PROMO';
  }
  function getHeaderAllowedSet50(hName) {
    if (!hName || hName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s = window.getStrictAllowedHeaderSetV1641(hName);
      if (s instanceof Set && s.size > 0) return s;
    }
    try {
      if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues) {
        var arr = getCaseEntry50(ACTIVE_LINK.allowedHeaderValues, hName);
        if (Array.isArray(arr) && arr.length > 0) {
          var out = new Set();
          arr.forEach(function(v) { out.add(normValUp50(v)); });
          return out;
        }
      }
    } catch (e) {}
    return null;
  }
  function isValAllowed50(valStr, allowSet) {
    if (allowSet instanceof Set) return allowSet.has(normValUp50(valStr));
    return String(valStr || '').toUpperCase().indexOf('PROMO') === -1;
  }

  // =========================================================================
  // POINT 1A: GLOBAL CHART.JS DATA VALUE LABELS PLUGIN
  // =========================================================================
  function isQtyChart50(chart) {
    try {
      var card = chart.canvas ? chart.canvas.closest('div') : null;
      var upCard = card && card.parentElement ? (card.parentElement.textContent || '').toUpperCase() : '';
      var dsLbl = (chart.data && chart.data.datasets && chart.data.datasets[0] && chart.data.datasets[0].label) ? String(chart.data.datasets[0].label).toUpperCase() : '';
      if (dsLbl.indexOf('QTY') !== -1 || dsLbl.indexOf('PCS') !== -1) return true;
      if (dsLbl.indexOf('VALUE') !== -1 || dsLbl.indexOf('VAL') !== -1 || dsLbl.indexOf('SALE') !== -1 || dsLbl.indexOf('MRP') !== -1) return false;
      if (chart.config && (chart.config.type === 'doughnut' || chart.config.type === 'pie')) return true;
      if (upCard.indexOf('QTY') !== -1 && upCard.indexOf('VALUE') === -1) return true;
    } catch (e) {}
    return false;
  }

  function registerChartValueLabelsPlugin50() {
    if (typeof window.Chart === 'undefined' || window._kritoChartPluginV1650Registered) return;
    window._kritoChartPluginV1650Registered = true;

    var plugin = {
      id: 'kritoDataLabelsV1650',
      beforeLayout: function(chart) {
        try {
          var t = (chart.config && chart.config.type) || '';
          var idxAxis = (chart.options && chart.options.indexAxis) || 'x';
          if (t === 'bar' || t === 'line') {
            if (!chart.options.layout) chart.options.layout = {};
            if (!chart.options.layout.padding || typeof chart.options.layout.padding !== 'object') {
              chart.options.layout.padding = { top: 22, right: (idxAxis === 'y' ? 56 : 8), bottom: 0, left: 0 };
            } else {
              if ((chart.options.layout.padding.top || 0) < 22) chart.options.layout.padding.top = 22;
              if (idxAxis === 'y' && (chart.options.layout.padding.right || 0) < 56) chart.options.layout.padding.right = 56;
            }
          }
        } catch (e) {}
      },
      afterDatasetsDraw: function(chart) {
        try {
          var ctx = chart.ctx;
          if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;
          var chartType = (chart.config && chart.config.type) || 'bar';
          var isHoriz = (chartType === 'horizontalBar') || (chart.options && chart.options.indexAxis === 'y');
          var isPie = (chartType === 'doughnut' || chartType === 'pie');
          var useQty = isQtyChart50(chart);
          var area = chart.chartArea || { left: 0, right: chart.width, top: 0, bottom: chart.height };

          ctx.save();
          ctx.textBaseline = 'middle';

          for (var dIdx = 0; dIdx < chart.data.datasets.length; dIdx++) {
            var meta = chart.getDatasetMeta(dIdx);
            if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
            var ds = chart.data.datasets[dIdx];
            var vals = ds.data || [];

            var pieTotal = 0;
            if (isPie) {
              for (var k = 0; k < vals.length; k++) pieTotal += Math.abs(Number(vals[k]) || 0);
            }

            for (var i = 0; i < meta.data.length; i++) {
              var rawV = Number(vals[i]);
              if (!isFinite(rawV) || rawV === 0) continue;
              var el = meta.data[i];
              if (!el) continue;

              if (isPie) {
                var startA = el.startAngle !== undefined ? el.startAngle : (el._model ? el._model.startAngle : 0);
                var endA   = el.endAngle !== undefined ? el.endAngle : (el._model ? el._model.endAngle : 0);
                var sweep  = Math.abs(endA - startA);
                if (sweep < 0.22) continue;
                var pos = (typeof el.tooltipPosition === 'function') ? el.tooltipPosition() : { x: el.x, y: el.y };
                var pct = pieTotal > 0 ? ((Math.abs(rawV) / pieTotal) * 100).toFixed(1) + '%' : '';
                var txtQ = useQty ? fmtShortQty50(rawV) : fmtShortINR50(rawV);

                ctx.font = '800 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
                ctx.textAlign = 'center';
                ctx.lineWidth = 3;
                ctx.strokeStyle = 'rgba(15,23,42,0.75)';
                ctx.fillStyle = '#ffffff';
                ctx.strokeText(txtQ, pos.x, pos.y - 5);
                ctx.fillText(txtQ, pos.x, pos.y - 5);
                if (pct && sweep >= 0.34) {
                  ctx.font = '700 9.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
                  ctx.strokeText(pct, pos.x, pos.y + 7);
                  ctx.fillText(pct, pos.x, pos.y + 7);
                }
              } else if (isHoriz) {
                var hx = el.x !== undefined ? el.x : (el._model ? el._model.x : 0);
                var hy = el.y !== undefined ? el.y : (el._model ? el._model.y : 0);
                var labelH = useQty ? fmtShortQty50(rawV) : fmtShortINR50(rawV);
                ctx.font = '800 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
                var tw = ctx.measureText(labelH).width;
                if (hx + tw + 10 > chart.width - 4) {
                  ctx.textAlign = 'right';
                  ctx.fillStyle = '#ffffff';
                  ctx.fillText(labelH, hx - 7, hy);
                } else {
                  ctx.textAlign = 'left';
                  ctx.fillStyle = '#0f172a';
                  ctx.fillText(labelH, hx + 6, hy);
                }
              } else {
                var bx = el.x !== undefined ? el.x : (el._model ? el._model.x : 0);
                var by = el.y !== undefined ? el.y : (el._model ? el._model.y : 0);
                var labelV = useQty ? fmtShortQty50(rawV) : fmtShortINR50(rawV);
                ctx.font = '800 10px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
                ctx.textAlign = 'center';
                var drawY = rawV >= 0 ? Math.max(area.top - 10, by - 8) : Math.min(area.bottom + 10, by + 10);
                ctx.fillStyle = '#0f172a';
                ctx.fillText(labelV, bx, drawY);
              }
            }
          }
          ctx.restore();
        } catch (e) {}
      }
    };

    try {
      if (typeof window.Chart.register === 'function') {
        window.Chart.register(plugin);
      } else if (window.Chart.plugins && typeof window.Chart.plugins.register === 'function') {
        window.Chart.plugins.register(plugin);
      }
    } catch (e) {}
  }

  function getAllActiveChartInstances50() {
    var list = [];
    if (typeof window.Chart === 'undefined') return list;
    try {
      if (window.Chart.instances) {
        if (Array.isArray(window.Chart.instances)) list = window.Chart.instances.slice();
        else list = Object.values(window.Chart.instances);
      }
      if (list.length === 0 && typeof window.Chart.getChart === 'function') {
        document.querySelectorAll('canvas').forEach(function(cv) {
          var ch = window.Chart.getChart(cv);
          if (ch) list.push(ch);
        });
      }
    } catch (e) {}
    return list.filter(Boolean);
  }

  // =========================================================================
  // POINT 1B: VISUAL GRAPH DASHBOARD HEADER SELECTOR + LIVE CHART UPDATER
  // =========================================================================
  function sumPeriodMetricByHeader50(pObj, headerName) {
    if (!pObj) return { qty: 0, net: 0 };
    if (!headerName || headerName === 'ALL_WITH_PROMO') {
      return {
        qty: (pObj.grandTotal ? Number(pObj.grandTotal.qty) : 0) || 0,
        net: (pObj.grandTotal ? Number(pObj.grandTotal.net) : 0) || 0
      };
    }
    var aObj = pObj.attributes ? getCaseEntry50(pObj.attributes, headerName) : null;
    if (!aObj || !aObj.totalsMetrics) {
      return {
        qty: (pObj.grandTotal ? Number(pObj.grandTotal.qty) : 0) || 0,
        net: (pObj.grandTotal ? Number(pObj.grandTotal.net) : 0) || 0
      };
    }
    var allowSet = getHeaderAllowedSet50(headerName);
    var q = 0, n = 0;
    Object.keys(aObj.totalsMetrics).forEach(function(v) {
      if (!isValAllowed50(v, allowSet)) return;
      var m = aObj.totalsMetrics[v];
      if (!Array.isArray(m)) return;
      q += Number(m[0]) || 0;
      n += Number(m[1]) || 0;
    });
    return { qty: Math.round(q), net: Math.round(n) };
  }

  function sumEntityValueByHeader50(pObj, headerName, entityName, isManager) {
    if (!pObj) return { qty: 0, net: 0 };
    var entUp = String(entityName || '').trim().toUpperCase();
    var fullQ = 0, fullN = 0;
    if (isManager && Array.isArray(pObj.managers)) {
      var m = pObj.managers.find(function(x) { return x && String(x.manager || '').trim().toUpperCase() === entUp; });
      if (m) { fullQ = Number(m.qty) || 0; fullN = Number(m.net) || 0; }
    } else if (!isManager && Array.isArray(pObj.stores)) {
      var s = pObj.stores.find(function(x) { return x && String(x.party || '').trim().toUpperCase() === entUp; });
      if (s) { fullQ = Number(s.qty) || 0; fullN = Number(s.net) || 0; }
    }
    if (!headerName || headerName === 'ALL_WITH_PROMO') return { qty: Math.round(fullQ), net: Math.round(fullN) };

    var aObj = pObj.attributes ? getCaseEntry50(pObj.attributes, headerName) : null;
    if (!aObj) return { qty: Math.round(fullQ), net: Math.round(fullN) };
    var srcMap = isManager ? getCaseEntry50(aObj.byManager, entityName) : getCaseEntry50(aObj.byStore, entityName);
    if (!srcMap) return { qty: 0, net: 0 };
    var allowSet = getHeaderAllowedSet50(headerName);
    var pq = 0;
    Object.keys(srcMap).forEach(function(v) {
      if (!isValAllowed50(v, allowSet)) return;
      pq += Number(srcMap[v]) || 0;
    });
    var ratio = fullQ > 0 ? Math.min(1, Math.max(0, pq / fullQ)) : 0;
    return { qty: Math.round(pq), net: Math.round(fullN * ratio) };
  }

  function mountAndSyncVisualGraphDashboard50() {
    registerChartValueLabelsPlugin50();
    var charts = getAllActiveChartInstances50();
    var visibleCharts = charts.filter(function(ch) {
      return ch && ch.canvas && ch.canvas.offsetParent !== null;
    });
    if (visibleCharts.length === 0) return;

    var topChartCanvas = visibleCharts[0].canvas;
    var firstCard = topChartCanvas.closest('div');
    while (firstCard && firstCard.parentElement && (firstCard.textContent || '').indexOf('Month-Wise') === -1 && (firstCard.textContent || '').indexOf('Manager-Wise') === -1 && (firstCard.textContent || '').indexOf('Share Breakdown') === -1) {
      firstCard = firstCard.parentElement;
    }

    var availHdrs = getAvailableHeaders50();
    var selHdr = getEffectiveGraphHeader50();

    if (firstCard && firstCard.parentElement && availHdrs.length > 0) {
      var bar = document.getElementById('kritoVgHdrBarV1650');
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'kritoVgHdrBarV1650';
        bar.className = 'krito-vg-hdrbar-v1650';
      }
      var optsHtml = availHdrs.map(function(h) {
        return '<option value="' + esc50(h) + '"' + (selHdr === h ? ' selected' : '') + '>📌 ' + esc50(h) + ' (Without Promo)</option>';
      }).join('') +
        '<option value="ALL_WITH_PROMO"' + (selHdr === 'ALL_WITH_PROMO' ? ' selected' : '') + '>🌐 All Items (With Promo)</option>';

      var barHtml =
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span style="font-size:12px;font-weight:900;color:#1e293b;">📊 Graph Header Filter:</span>' +
          '<select id="kritoVgHdrSelV1650" class="krito-vg-hdrsel-v1650">' + optsHtml + '</select>' +
          '<span style="font-size:11px;font-weight:700;color:#64748b;">(Default: Master_GROUP NAME5 • All graphs &amp; values synced)</span>' +
        '</div>' +
        '<span style="font-size:11px;font-weight:800;color:#059669;background:#ecfdf5;border:1px solid #a7f3d0;padding:3px 9px;border-radius:99px;">✅ Data Values ON</span>';

      if (bar.innerHTML !== barHtml) bar.innerHTML = barHtml;
      if (bar.nextElementSibling !== firstCard) {
        firstCard.insertAdjacentElement('beforebegin', bar);
      }
    }

    var activeP = getActivePeriod50();
    var lyP = getLyPeriodKey50(activeP);
    var curObj = getPeriodObj50(activeP);
    var lyObj  = isCompareLyOn50() ? getPeriodObj50(lyP) : null;
    var PALETTE = ['#4f46e5', '#10b981', '#0ea5e9', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6', '#ef4444', '#6366f1', '#84cc16', '#f97316', '#06b6d4'];

    for (var i = 0; i < visibleCharts.length; i++) {
      var ch = visibleCharts[i];
      var cardEl = ch.canvas.closest('div');
      while (cardEl && cardEl.parentElement && cardEl.parentElement.children.length === 1) cardEl = cardEl.parentElement;
      if (cardEl && cardEl.parentElement && (cardEl.textContent || '').trim().length < 20) cardEl = cardEl.parentElement;
      var cardTxt = (cardEl ? cardEl.textContent : '') || '';
      var chType = (ch.config && ch.config.type) || 'bar';

      if (cardTxt.indexOf('Month-Wise') !== -1 && chType === 'bar') {
        var labels = ch.data.labels || [];
        if (labels.length > 0 && ch.data.datasets && ch.data.datasets.length >= 1) {
          var cyVals = [], lyVals = [];
          for (var m = 0; m < labels.length; m++) {
            var mKey = String(labels[m] || '').trim().toUpperCase();
            var mCur = sumPeriodMetricByHeader50(getPeriodObj50(mKey), selHdr);
            var mLy  = sumPeriodMetricByHeader50(getPeriodObj50(getLyPeriodKey50(mKey)), selHdr);
            cyVals.push(mCur.net);
            lyVals.push(mLy.net);
          }
          ch.data.datasets[0].data = cyVals;
          if (ch.data.datasets[1]) ch.data.datasets[1].data = lyVals;
        }
      } else if (cardTxt.indexOf('Manager-Wise') !== -1 && chType === 'bar') {
        var mgrNamesMap = {};
        if (curObj && Array.isArray(curObj.managers)) {
          curObj.managers.forEach(function(m) {
            if (m && m.manager) mgrNamesMap[String(m.manager).trim().toUpperCase()] = String(m.manager).trim();
          });
        }
        if (lyObj && Array.isArray(lyObj.managers)) {
          lyObj.managers.forEach(function(m) {
            if (m && m.manager) {
              var mu = String(m.manager).trim().toUpperCase();
              if (!mgrNamesMap[mu]) mgrNamesMap[mu] = String(m.manager).trim() + ' (LY)';
            }
          });
        }
        var mgrKeys = Object.keys(mgrNamesMap);
        if (mgrKeys.length > 0) {
          var mgrItems = mgrKeys.map(function(mk) {
            var disp = mgrNamesMap[mk];
            var rawName = disp.replace(/\s*\(LY\)$/, '');
            return {
              label: disp,
              cy: sumEntityValueByHeader50(curObj, selHdr, rawName, true).net,
              ly: lyObj ? sumEntityValueByHeader50(lyObj, selHdr, rawName, true).net : 0
            };
          }).sort(function(a, b) { return (b.cy - a.cy) || (b.ly - a.ly); });

          ch.data.labels = mgrItems.map(function(x) { return x.label; });
          if (ch.data.datasets[0]) ch.data.datasets[0].data = mgrItems.map(function(x) { return x.cy; });
          if (ch.data.datasets[1]) ch.data.datasets[1].data = mgrItems.map(function(x) { return x.ly; });
        }
      } else if ((chType === 'doughnut' || chType === 'pie') && cardTxt.indexOf('Share Breakdown') !== -1) {
        var targetHdr = (selHdr && selHdr !== 'ALL_WITH_PROMO') ? selHdr : (availHdrs[0] || '');
        var aObj = (curObj && curObj.attributes && targetHdr) ? getCaseEntry50(curObj.attributes, targetHdr) : null;
        if (aObj && aObj.totals) {
          var allowSet = (selHdr === 'ALL_WITH_PROMO') ? null : getHeaderAllowedSet50(targetHdr);
          var ents = [];
          var sumQ = 0;
          Object.keys(aObj.totals).forEach(function(v) {
            if (allowSet && !allowSet.has(normValUp50(v))) return;
            var q = Math.round(Number(aObj.totals[v]) || 0);
            if (q <= 0) return;
            sumQ += q;
            ents.push({ val: v, qty: q });
          });
          ents.sort(function(a, b) { return b.qty - a.qty; });
          var topEnts = ents.slice(0, 12);
          if (ents.length > 12) {
            var rest = ents.slice(12).reduce(function(acc, x) { return acc + x.qty; }, 0);
            if (rest > 0) topEnts.push({ val: 'OTHERS', qty: rest });
          }

          ch.data.labels = topEnts.map(function(x) {
            var pct = sumQ > 0 ? ((x.qty / sumQ) * 100).toFixed(1) : '0.0';
            return x.val + ' (' + fmtQ50(x.qty) + ' • ' + pct + '%)';
          });
          if (ch.data.datasets[0]) {
            ch.data.datasets[0].data = topEnts.map(function(x) { return x.qty; });
            ch.data.datasets[0].backgroundColor = topEnts.map(function(_, idx) { return PALETTE[idx % PALETTE.length]; });
          }

          var titleEl = cardEl ? cardEl.querySelector('h3, h4, strong, div') : null;
          if (titleEl && (titleEl.textContent || '').indexOf('Share Breakdown') !== -1) {
            var pTag = activeP ? (' (📅 ' + activeP.replace('FULL_FY::', 'FY ') + ')') : '';
            titleEl.textContent = '🧩 ' + targetHdr + ' Share Breakdown' + pTag;
          }
        }
      } else if (cardTxt.indexOf('Top 10') !== -1 && curObj && Array.isArray(curObj.stores)) {
        var topStores = curObj.stores.map(function(s) {
          return { name: s.party, net: sumEntityValueByHeader50(curObj, selHdr, s.party, false).net };
        }).filter(function(x) { return x.net > 0; }).sort(function(a, b) { return b.net - a.net; }).slice(0, 10);

        if (topStores.length > 0) {
          ch.data.labels = topStores.map(function(x) { return x.name; });
          if (ch.data.datasets[0]) ch.data.datasets[0].data = topStores.map(function(x) { return x.net; });
        }
      }

      try { ch.update('none'); } catch (e) { try { ch.update(); } catch (e2) {} }
    }
  }

  // =========================================================================
  // POINT 2: NORMAL COMPACT MOBILE / DESKTOP VIEW TOGGLE IN RED BOX
  // =========================================================================
  function mountMobileDesktopToggleBtn50() {
    var dataViewBtn = Array.from(document.querySelectorAll('button')).find(function(b) {
      return (b.textContent || '').trim().indexOf('Data Table View') !== -1;
    });
    if (!dataViewBtn || !dataViewBtn.parentElement) return;

    var btn = document.getElementById('kritoViewModeBtnV1650');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'kritoViewModeBtnV1650';
      btn.type = 'button';
      btn.className = 'krito-viewmode-btn-v1650';
    }

    var isMob = !!UI50.mobileView;
    btn.classList.toggle('is-mobile', isMob);
    btn.innerHTML = isMob ? '🖥️ Desktop View' : '📱 Mobile View';
    btn.title = isMob
      ? 'Currently in Mobile View — Click to switch back to Desktop View (Default)'
      : 'Currently in Desktop View (Default) — Click to switch to Mobile View';

    if (btn.nextElementSibling !== dataViewBtn) {
      dataViewBtn.insertAdjacentElement('beforebegin', btn);
    }
  }

  function applyMobileViewMode50() {
    document.body.classList.toggle('krito-mobile-view-v1650', !!UI50.mobileView);
    var grids = document.querySelectorAll('div');
    for (var i = 0; i < grids.length; i++) {
      var el = grids[i];
      if (!el.style || !el.style.gridTemplateColumns) continue;
      if (el.closest('#kritoCalModalRootV1648')) continue;
      el.classList.toggle('krito-mob-1col-v1650', !!UI50.mobileView);
    }
    mountMobileDesktopToggleBtn50();
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    setTimeout(function() {
      getAllActiveChartInstances50().forEach(function(ch) { try { ch.resize(); ch.update('none'); } catch (e) {} });
    }, 120);
  }

  // =========================================================================
  // POINT 3: SELL OUT 3-WAY DISPLAY (BILLED, RTV & NET)
  // =========================================================================
  function getSellOutSplitLookup50(pObj) {
    var out = { bQ: 0, bV: 0, rQ: 0, rV: 0, nQ: 0, nV: 0, byMgr: {}, byStore: {} };
    if (!pObj) return out;

    function addBucket(map, key, bq, bv, rq, rv) {
      var k = String(key || '').trim().toUpperCase();
      if (!k) return;
      if (!map[k]) map[k] = { bQ: 0, bV: 0, rQ: 0, rV: 0, nQ: 0, nV: 0 };
      map[k].bQ += bq; map[k].bV += bv;
      map[k].rQ += rq; map[k].rV += rv;
      map[k].nQ += (bq + rq); map[k].nV += (bv + rv);
    }

    if (pObj.sellOutSplit && pObj.sellOutSplit.byStore) {
      out.bQ = Number(pObj.sellOutSplit.bQ) || 0;
      out.bV = Number(pObj.sellOutSplit.bV) || 0;
      out.rQ = Number(pObj.sellOutSplit.rQ) || 0;
      out.rV = Number(pObj.sellOutSplit.rV) || 0;
      out.nQ = (pObj.sellOutSplit.nQ !== undefined) ? Number(pObj.sellOutSplit.nQ) : (out.bQ + out.rQ);
      out.nV = (pObj.sellOutSplit.nV !== undefined) ? Number(pObj.sellOutSplit.nV) : (out.bV + out.rV);

      Object.keys(pObj.sellOutSplit.byStore || {}).forEach(function(sk) {
        var a = pObj.sellOutSplit.byStore[sk];
        if (Array.isArray(a)) addBucket(out.byStore, sk, Number(a[0]) || 0, Number(a[1]) || 0, Number(a[2]) || 0, Number(a[3]) || 0);
      });
      Object.keys(pObj.sellOutSplit.byMgr || {}).forEach(function(mk) {
        var a = pObj.sellOutSplit.byMgr[mk];
        if (Array.isArray(a)) addBucket(out.byMgr, mk, Number(a[0]) || 0, Number(a[1]) || 0, Number(a[2]) || 0, Number(a[3]) || 0);
      });
      return out;
    }

    if (Array.isArray(pObj.stores)) {
      pObj.stores.forEach(function(s) {
        if (!s) return;
        var q = Number(s.qty) || 0, v = Number(s.net) || 0;
        var isRtv = (q < 0 || (q === 0 && v < 0));
        var bq = isRtv ? 0 : q, bv = isRtv ? 0 : v;
        var rq = isRtv ? q : 0, rv = isRtv ? v : 0;
        out.bQ += bq; out.bV += bv; out.rQ += rq; out.rV += rv;
        out.nQ += q; out.nV += v;
        addBucket(out.byStore, s.party, bq, bv, rq, rv);
        addBucket(out.byMgr, s.manager || 'Unassigned', bq, bv, rq, rv);
      });
    }
    return out;
  }

  function removeSellOut3WayColsFromTable50(table) {
    if (!table) return;
    table.querySelectorAll('th.krito-so3-th-v1650, td.krito-so3-td-v1650').forEach(function(el) { el.remove(); });
  }

  function applySellOut3WayView50() {
    var isSellOutTab = (getActiveType50() === 'SELL_OUT');
    var existingBar = document.getElementById('kritoSo3BarV1650');

    var mgrBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    var mgrCard = mgrBar ? mgrBar.parentElement : null;
    while (mgrCard && mgrCard.parentElement && !mgrCard.querySelector('table')) mgrCard = mgrCard.parentElement;
    var mgrTbl = mgrCard ? mgrCard.querySelector('table') : null;

    var stTbody = document.getElementById('liveStoreTbody');
    var stTbl = stTbody ? stTbody.closest('table') : null;

    if (!isSellOutTab) {
      if (existingBar) existingBar.remove();
      removeSellOut3WayColsFromTable50(mgrTbl);
      removeSellOut3WayColsFromTable50(stTbl);
      enrichSellOutSubRowsInTertiary50(mgrTbl, false);
      enrichSellOutSubRowsInTertiary50(stTbl, true);
      return;
    }

    var pObj = getPeriodObj50(getActivePeriod50(), 'SELL_OUT');
    var split = getSellOutSplitLookup50(pObj);
    var mode = UI50.sellOutMode || 'ALL';

    var anchorCard = mgrCard || (stTbl ? stTbl.closest('div') : null);
    if (anchorCard && anchorCard.parentElement) {
      if (!existingBar) {
        existingBar = document.createElement('div');
        existingBar.id = 'kritoSo3BarV1650';
        existingBar.className = 'krito-so3-bar-v1650';
      }
      var barHtml =
        '<div class="krito-so3-kpis-v1650">' +
          '<div class="krito-so3-kpi-v1650"><span class="sl">📦 SELL OUT (BILLED)</span><span class="sq" style="color:#38bdf8;">' + fmtQ50(split.bQ) + ' Qty</span><span class="sv">' + fmtI50(split.bV) + '</span></div>' +
          '<div class="krito-so3-kpi-v1650"><span class="sl">↩️ RTV (NEGATIVE)</span><span class="sq" style="color:#fb7185;">' + fmtQ50(split.rQ) + ' Qty</span><span class="sv" style="color:#fda4af;">' + fmtI50(split.rV) + '</span></div>' +
          '<div class="krito-so3-kpi-v1650"><span class="sl">📊 SELL OUT (NET)</span><span class="sq" style="color:#c4b5fd;">' + fmtQ50(split.nQ) + ' Qty</span><span class="sv">' + fmtI50(split.nV) + '</span></div>' +
        '</div>' +
        '<div class="krito-so3-pills-v1650">' +
          '<button type="button" class="krito-so3-pill-v1650' + (mode === 'ALL' ? ' is-on' : '') + '" data-so3-mode="ALL">🔀 All 3 (Billed + RTV + Net)</button>' +
          '<button type="button" class="krito-so3-pill-v1650' + (mode === 'BILLED' ? ' is-on' : '') + '" data-so3-mode="BILLED">📦 Billed</button>' +
          '<button type="button" class="krito-so3-pill-v1650' + (mode === 'RTV' ? ' is-on' : '') + '" data-so3-mode="RTV">↩️ RTV</button>' +
          '<button type="button" class="krito-so3-pill-v1650' + (mode === 'NET' ? ' is-on' : '') + '" data-so3-mode="NET">📊 Net</button>' +
        '</div>';
      if (existingBar.innerHTML !== barHtml) existingBar.innerHTML = barHtml;
      if (existingBar.nextElementSibling !== anchorCard) anchorCard.insertAdjacentElement('beforebegin', existingBar);
    }

    var showB = (mode === 'ALL' || mode === 'BILLED');
    var showR = (mode === 'ALL' || mode === 'RTV');
    var showN = (mode === 'ALL' || mode === 'NET');

    function injectIntoSellOutTable(tbl, isStore) {
      if (!tbl) return;
      removeSellOut3WayColsFromTable50(tbl);
      var theadRow = tbl.querySelector('thead tr');
      var tbody = tbl.querySelector('tbody');
      if (!theadRow || !tbody) return;

      var ths = Array.from(theadRow.children);
      var qtyIdx = -1, partyIdx = -1;
      for (var c = 0; c < ths.length; c++) {
        var u = (ths[c].getAttribute('data-orig-title-v1626') || ths[c].getAttribute('data-orig-title-v1624') || ths[c].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
        if (u === 'QTY') qtyIdx = c;
        if (u.indexOf('PARTY / STORE') !== -1) partyIdx = c;
      }
      if (qtyIdx < 0) return;

      var colSpecs = [];
      if (showB) {
        colSpecs.push({ key: 'bQ', title: 'Billed Qty', orig26: 'Billed Qty', cls: '' });
        colSpecs.push({ key: 'bV', title: 'Billed Val', orig26: 'Billed Val', cls: '' });
      }
      if (showR) {
        colSpecs.push({ key: 'rQ', title: 'RTV Qty', orig26: 'RTV Qty', cls: ' is-rtv' });
        colSpecs.push({ key: 'rV', title: 'RTV Val', orig26: 'RTV Val', cls: ' is-rtv' });
      }
      if (showN) {
        colSpecs.push({ key: 'nQ', title: 'Net Qty', orig26: 'Net Qty', cls: '' });
        colSpecs.push({ key: 'nV', title: 'Net Val', orig26: 'Net Val', cls: '' });
      }

      var qtyTh = ths[qtyIdx];
      colSpecs.forEach(function(cs) {
        var th = document.createElement('th');
        th.className = 'num krito-so3-th-v1650' + cs.cls;
        th.setAttribute('data-orig-title-v1624', cs.title);
        th.setAttribute('data-orig-title-v1626', cs.orig26);
        th.textContent = cs.title;
        qtyTh.insertAdjacentElement('beforebegin', th);
      });

      var rows = Array.from(tbody.children);
      for (var r = 0; r < rows.length; r++) {
        var tr = rows[r];
        if (!tr || tr.tagName !== 'TR' || tr.children.length <= qtyIdx) continue;
        if (tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-inline-attr-drawer-v1634')) continue;
        var isTot = tr.classList.contains('total-row');
        var anchorTd = tr.children[qtyIdx];

        var rec = split;
        if (!isTot) {
          var ent = '';
          if (isStore && partyIdx >= 0 && tr.children[partyIdx]) {
            var bEl = tr.children[partyIdx].querySelector('b');
            ent = String(bEl ? bEl.textContent : tr.children[partyIdx].textContent || '').trim().toUpperCase();
          } else if (!isStore && tr.children[0]) {
            ent = String(tr.children[0].textContent || '').replace(/LY ONLY/gi, '').trim().toUpperCase();
          }
          rec = (isStore ? split.byStore[ent] : split.byMgr[ent]) || { bQ: 0, bV: 0, rQ: 0, rV: 0, nQ: 0, nV: 0 };
        }

        colSpecs.forEach(function(cs) {
          var td = document.createElement('td');
          td.className = 'num krito-so3-td-v1650' + (cs.key === 'rQ' || cs.key === 'rV' ? ' is-rtv' : (cs.key === 'nQ' || cs.key === 'nV' ? ' is-net' : ''));
          var isVal = (cs.key === 'bV' || cs.key === 'rV' || cs.key === 'nV');
          var valTxt = isVal ? fmtI50(rec[cs.key]) : fmtQ50(rec[cs.key]);
          td.innerHTML = isTot ? ('<b>' + valTxt + '</b>') : valTxt;
          anchorTd.insertAdjacentElement('beforebegin', td);
        });
      }

      var oldTf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
      if (oldTf) oldTf.remove();
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    }

    injectIntoSellOutTable(mgrTbl, false);
    injectIntoSellOutTable(stTbl, true);
  }

  function enrichSellOutSubRowsInTertiary50(tbl, isStore) {
    if (!tbl) return;
    var theadRow = tbl.querySelector('thead tr');
    var tbody = tbl.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var ths = Array.from(theadRow.children);
    var qtyIdx = -1, valIdx = -1, partyIdx = -1;
    for (var c = 0; c < ths.length; c++) {
      var u = (ths[c].getAttribute('data-orig-title-v1626') || ths[c].getAttribute('data-orig-title-v1624') || ths[c].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
      if (u === 'QTY') qtyIdx = c;
      else if (u.indexOf('VALUE') !== -1 && u.indexOf('LY ') !== 0 && u.indexOf('BA ') !== 0) valIdx = c;
      else if (u.indexOf('PARTY / STORE') !== -1) partyIdx = c;
    }
    if (qtyIdx < 0) return;

    var soData = (typeof window.getAggregatedDataForTypeV1640 === 'function')
      ? window.getAggregatedDataForTypeV1640('SELL_OUT')
      : getPeriodObj50(getActivePeriod50(), 'SELL_OUT');
    if (!soData) return;
    var split = getSellOutSplitLookup50(soData);

    var rows = Array.from(tbody.children);
    var lastEnt = '';
    for (var i = 0; i < rows.length; i++) {
      var tr = rows[i];
      if (!tr || tr.tagName !== 'TR') continue;
      var isSub = tr.classList.contains('krito-type-subrow-v1631');
      var isTot = tr.classList.contains('total-row') || tr.classList.contains('is-total-sub');
      if (!isSub && !isTot) {
        if (isStore && partyIdx >= 0 && tr.children[partyIdx]) {
          var bEl = tr.children[partyIdx].querySelector('b');
          lastEnt = String(bEl ? bEl.textContent : tr.children[partyIdx].textContent || '').trim().toUpperCase();
        } else if (!isStore && tr.children[0]) {
          lastEnt = String(tr.children[0].textContent || '').replace(/LY ONLY/gi, '').trim().toUpperCase();
        }
        continue;
      }
      if (!isSub || !tr.querySelector('.krito-tp-SELL_OUT')) continue;

      var rec = isTot ? split : (isStore ? split.byStore[lastEnt] : split.byMgr[lastEnt]);
      if (!rec) continue;

      var qTd = tr.children[qtyIdx];
      if (qTd && !qTd.querySelector('.krito-so3-subnote-v1650')) {
        qTd.insertAdjacentHTML('beforeend', '<span class="krito-so3-subnote-v1650">B:' + fmtQ50(rec.bQ) + ' | <span class="rtv-c">RTV:' + fmtQ50(rec.rQ) + '</span></span>');
      }
      if (valIdx >= 0 && tr.children[valIdx] && !tr.children[valIdx].querySelector('.krito-so3-subnote-v1650')) {
        tr.children[valIdx].insertAdjacentHTML('beforeend', '<span class="krito-so3-subnote-v1650">B:' + fmtShortINR50(rec.bV) + ' | <span class="rtv-c">RTV:' + fmtShortINR50(rec.rV) + '</span></span>');
      }
    }
  }

  // =========================================================================
  // POINT 4: INCLUDE LY-ONLY CLUSTER MANAGERS IN MANAGER-WISE SUMMARY & DROPDOWN
  // =========================================================================
  function injectLyOnlyClusterManagers50() {
    var mgrBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    var mgrCard = mgrBar ? mgrBar.parentElement : null;
    while (mgrCard && mgrCard.parentElement && !mgrCard.querySelector('table')) mgrCard = mgrCard.parentElement;
    var tbl = mgrCard ? mgrCard.querySelector('table') : null;
    if (!tbl) return;

    var theadRow = tbl.querySelector('thead tr');
    var tbody = tbl.querySelector('tbody');
    if (!theadRow || !tbody) return;

    tbody.querySelectorAll('tr.krito-lymgr-row-v1650').forEach(function(tr) { tr.remove(); });

    if (!isCompareLyOn50()) return;

    var activeP = getActivePeriod50();
    var lyP = getLyPeriodKey50(activeP);
    var lyObj = getPeriodObj50(lyP);
    if (!lyObj || !Array.isArray(lyObj.managers) || lyObj.managers.length === 0) return;

    var presentMgrs = new Set();
    var bottomTotRow = null;
    var rows = Array.from(tbody.children);
    for (var i = 0; i < rows.length; i++) {
      var tr = rows[i];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('total-row')) {
        if (!bottomTotRow) bottomTotRow = tr;
        continue;
      }
      if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('expand-drawer-row')) continue;
      var mName = String(tr.children[0] ? tr.children[0].textContent : '').replace(/LY ONLY/gi, '').trim().toUpperCase();
      if (mName) presentMgrs.add(mName);
    }

    var missingLyMgrs = lyObj.managers.filter(function(m) {
      if (!m || !m.manager) return false;
      var q = Number(m.qty) || 0, n = Number(m.net) || 0;
      if (q === 0 && n === 0) return false;
      return !presentMgrs.has(String(m.manager).trim().toUpperCase());
    }).sort(function(a, b) { return (Number(b.net) || 0) - (Number(a.net) || 0); });

    if (missingLyMgrs.length === 0) return;

    var cols = Array.from(theadRow.children).map(function(th, idx) {
      var raw = (th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '').replace(/❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').trim().toUpperCase();
      var kind = 'OTHER';
      if (idx === 0 || raw === 'MANAGER') kind = 'MGR';
      else if (th.classList.contains('krito-th-type-v1631') || raw === 'TYPE') kind = 'TYPE';
      else if (raw === 'STORES') kind = 'STORES';
      else if (raw.indexOf('LY QTY') === 0) kind = 'LY_QTY';
      else if (raw.indexOf('QTY GROWTH') !== -1) kind = 'QTY_GR';
      else if (raw.indexOf('LY ') === 0) kind = 'LY_VAL';
      else if (raw.indexOf('VAL GROWTH') !== -1) kind = 'VAL_GR';
      else if (raw === 'QTY') kind = 'QTY';
      else if (raw === 'MRP') kind = 'MRP';
      else if (raw.indexOf('DIS %') !== -1) kind = 'DIS_PCT';
      else if (raw.indexOf('VALUE') !== -1) kind = 'VALUE';
      else if ((th.textContent || '').indexOf('📌') !== -1) kind = 'PINNED';
      return { idx: idx, kind: kind, hidden: th.classList.contains('krito-col-hidden-v1626') };
    });

    var primaryType = getActiveType50();
    var primaryNice = primaryType.replace('_', ' ');

    missingLyMgrs.forEach(function(lm) {
      var lq = Math.round(Number(lm.qty) || 0);
      var lv = Math.round(Number(lm.net) || 0);

      var tr = document.createElement('tr');
      tr.className = 'krito-lymgr-row-v1650';
      tr.innerHTML = cols.map(function(cs) {
        var hCls = cs.hidden ? ' krito-col-hidden-v1626' : '';
        if (cs.kind === 'MGR') return '<td class="' + hCls + '"><b>' + esc50(lm.manager) + '</b><span class="krito-lymgr-badge-v1650">LY ONLY</span></td>';
        if (cs.kind === 'TYPE') return '<td class="' + hCls + '"><span class="krito-type-pill-v1631 krito-tp-' + esc50(primaryType) + '">' + esc50(primaryNice) + '</span></td>';
        if (cs.kind === 'STORES') return '<td class="num' + hCls + '">0</td>';
        if (cs.kind === 'PINNED') return '<td class="' + hCls + '" style="text-align:center;color:#94a3b8;">-</td>';
        if (cs.kind === 'QTY') return '<td class="num' + hCls + '"><b>0</b></td>';
        if (cs.kind === 'VALUE') return '<td class="num' + hCls + '"><b>₹0</b></td>';
        if (cs.kind === 'LY_QTY') return '<td class="num' + hCls + '" style="font-weight:800;color:#475569;">' + fmtQ50(lq) + '</td>';
        if (cs.kind === 'QTY_GR') return '<td class="num' + hCls + '"><span style="color:#dc2626;font-weight:800;">▼ -100.0%</span></td>';
        if (cs.kind === 'LY_VAL') return '<td class="num' + hCls + '" style="font-weight:800;color:#475569;">' + fmtI50(lv) + '</td>';
        if (cs.kind === 'VAL_GR') return '<td class="num' + hCls + '"><span style="color:#dc2626;font-weight:800;">▼ -100.0%</span></td>';
        if (cs.kind === 'MRP') return '<td class="num' + hCls + '">₹0</td>';
        if (cs.kind === 'DIS_PCT') return '<td class="num' + hCls + '">0.00%</td>';
        return '<td class="num' + hCls + '" style="color:#94a3b8;">-</td>';
      }).join('');

      if (bottomTotRow) bottomTotRow.insertAdjacentElement('beforebegin', tr);
      else tbody.appendChild(tr);
    });

    var totalMgrCount = presentMgrs.size + missingLyMgrs.length;
    var headEls = mgrCard.querySelectorAll('h3, h4, span, div');
    for (var hi = 0; hi < headEls.length; hi++) {
      var t = headEls[hi].textContent || '';
      if (t.indexOf('MANAGER-WISE SUMMARY') !== -1 && headEls[hi].children.length === 0) {
        headEls[hi].textContent = '👨‍💼 MANAGER-WISE SUMMARY (' + totalMgrCount + ')';
        break;
      }
    }

    var lyQCol = cols.find(function(c) { return c.kind === 'LY_QTY'; });
    var lyVCol = cols.find(function(c) { return c.kind === 'LY_VAL'; });
    var qGrCol = cols.find(function(c) { return c.kind === 'QTY_GR'; });
    var vGrCol = cols.find(function(c) { return c.kind === 'VAL_GR'; });
    var curQCol = cols.find(function(c) { return c.kind === 'QTY'; });
    var curVCol = cols.find(function(c) { return c.kind === 'VALUE'; });

    var trueLyTotQ = lyObj.grandTotal ? Math.round(Number(lyObj.grandTotal.qty) || 0) : 0;
    var trueLyTotV = lyObj.grandTotal ? Math.round(Number(lyObj.grandTotal.net) || 0) : 0;

    function syncTotalRowLy(totTr) {
      if (!totTr) return;
      var curQNum = curQCol && totTr.children[curQCol.idx] ? Number(String(totTr.children[curQCol.idx].textContent || '0').replace(/[^0-9.-]/g, '')) || 0 : 0;
      var curVNum = curVCol && totTr.children[curVCol.idx] ? Number(String(totTr.children[curVCol.idx].textContent || '0').replace(/[^0-9.-]/g, '')) || 0 : 0;
      if (lyQCol && totTr.children[lyQCol.idx]) totTr.children[lyQCol.idx].innerHTML = '<b>' + fmtQ50(trueLyTotQ) + '</b>';
      if (lyVCol && totTr.children[lyVCol.idx]) totTr.children[lyVCol.idx].innerHTML = '<b>' + fmtI50(trueLyTotV) + '</b>';
      if (qGrCol && totTr.children[qGrCol.idx] && trueLyTotQ > 0) {
        var qp = (((curQNum - trueLyTotQ) / Math.abs(trueLyTotQ)) * 100).toFixed(1);
        totTr.children[qGrCol.idx].innerHTML = '<span style="color:' + (Number(qp) >= 0 ? '#16a34a' : '#dc2626') + ';font-weight:800;">' + (Number(qp) >= 0 ? '+' : '') + qp + '%</span>';
      }
      if (vGrCol && totTr.children[vGrCol.idx] && trueLyTotV > 0) {
        var vp = (((curVNum - trueLyTotV) / Math.abs(trueLyTotV)) * 100).toFixed(1);
        totTr.children[vGrCol.idx].innerHTML = '<span style="color:' + (Number(vp) >= 0 ? '#16a34a' : '#dc2626') + ';font-weight:800;">' + (Number(vp) >= 0 ? '+' : '') + vp + '%</span>';
      }
    }

    syncTotalRowLy(bottomTotRow);
    var tf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (tf && tf.children[0]) syncTotalRowLy(tf.children[0]);

    var clSel = Array.from(document.querySelectorAll('select')).find(function(s) {
      var o0 = s.options && s.options[0] ? (s.options[0].textContent || '') : '';
      return o0.toUpperCase().indexOf('ALL CLUSTERS') !== -1;
    });
    if (clSel) {
      var existingVals = new Set(Array.from(clSel.options).map(function(o) { return String(o.value || '').trim().toUpperCase(); }));
      missingLyMgrs.forEach(function(lm) {
        var mu = String(lm.manager).trim().toUpperCase();
        if (!existingVals.has(mu)) {
          var opt = document.createElement('option');
          opt.value = lm.manager;
          opt.textContent = lm.manager + ' (LY Only)';
          opt.setAttribute('data-ly-only-v1650', '1');
          clSel.appendChild(opt);
        }
      });
    }
  }

  // =========================================================================
  // MASTER ORCHESTRATOR & EVENT LISTENERS
  // =========================================================================
  function runAllV1650() {
    if (isApplying) return;
    isApplying = true;
    try {
      registerChartValueLabelsPlugin50();
      mountMobileDesktopToggleBtn50();
      var mBar50 = document.getElementById('kritoMultiTypeBtnBarV1631');
      var mCard50 = mBar50 ? mBar50.parentElement : null;
      while (mCard50 && mCard50.parentElement && !mCard50.querySelector('table')) mCard50 = mCard50.parentElement;
      if (mCard50) removeSellOut3WayColsFromTable50(mCard50.querySelector('table'));
      injectLyOnlyClusterManagers50();
      applySellOut3WayView50();
      mountAndSyncVisualGraphDashboard50();
    } finally {
      isApplying = false;
    }
  }
  window.runAllV1650 = runAllV1650;

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#kritoViewModeBtnV1650')) {
      ev.preventDefault();
      ev.stopPropagation();
      UI50.mobileView = !UI50.mobileView;
      applyMobileViewMode50();
      return;
    }

    var soPill = t.closest('[data-so3-mode]');
    if (soPill) {
      ev.preventDefault();
      ev.stopPropagation();
      UI50.sellOutMode = soPill.getAttribute('data-so3-mode') || 'ALL';
      applySellOut3WayView50();
      return;
    }

    if (t.closest('button')) {
      var txt = (t.closest('button').textContent || '').trim();
      if (txt.indexOf('Visual Graph') !== -1 || txt.indexOf('Data Table') !== -1 || txt.indexOf('Sell Out') !== -1 || txt.indexOf('Tertiary') !== -1) {
        setTimeout(runAllV1650, 60);
        setTimeout(runAllV1650, 260);
      } else {
        setTimeout(runAllV1650, 80);
      }
    }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;

    if (el.id === 'kritoVgHdrSelV1650') {
      ev.stopPropagation();
      UI50.graphHeader = el.value || 'ALL_WITH_PROMO';
      mountAndSyncVisualGraphDashboard50();
      return;
    }

    setTimeout(runAllV1650, 60);
    setTimeout(runAllV1650, 220);
  }, true);

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'runAllV1640A', 'runAllV1641A', 'enforceLinkDefaultEverywhereV1647', 'runAllV1648', 'applyHeroHeaderConnectedLyV1649'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1650) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        runAllV1650();
        return res;
      };
      window[fn]._v1650 = true;
    }
  });

  registerChartValueLabelsPlugin50();
  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    runAllV1650();
    setTimeout(runAllV1650, 350);
  }

})();

/* ===== BLOCK S035_fixVisualGraphHdFontsAndTrueQtyModeV1652 ===== */
(function fixVisualGraphHdFontsAndTrueQtyModeV1652() {

  if (window._kritoV1652Installed) return;
  window._kritoV1652Installed = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit')) return;

  var PALETTE = ['#4f46e5', '#10b981', '#0ea5e9', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6', '#ef4444', '#6366f1', '#84cc16', '#f97316', '#06b6d4'];
  var isSyncing = false;
  var explicitMetricMode = '';

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }

  function normValUp52(v) {
    var s = String(v == null ? '' : v).trim().toUpperCase().replace(/\s+/g, ' ');
    if (s === '' || s === '(BLANK)' || s === 'BLANK' || s === '(ENTER ATTRIBUTES)' || s === 'ENTER ATTRIBUTES' || s === '⚠️ (ENTER ATTRIBUTES)') {
      return '__BLANK_ATTR__';
    }
    return s;
  }

  function getCaseEntry52(obj, key) {
    if (!obj || typeof obj !== 'object' || !key) return null;
    if (key in obj) return obj[key];
    var up = String(key).trim().toUpperCase();
    var ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return obj[ks[i]];
    }
    return null;
  }

  function fmtQ52(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }

  function fmtShortINR52(v) {
    var n = Number(v) || 0;
    var abs = Math.abs(n);
    var sign = n < 0 ? '-' : '';
    if (abs >= 10000000) return sign + '₹' + (abs / 10000000).toFixed(2) + 'Cr';
    if (abs >= 100000) return sign + '₹' + (abs / 100000).toFixed(2) + 'L';
    if (abs >= 1000) return sign + '₹' + (abs / 1000).toFixed(1) + 'k';
    return sign + '₹' + Math.round(abs);
  }

  function getActiveType52() {
    return (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
  }
  function getActiveBrand52() {
    return (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
  }
  function getActivePeriod52() {
    return (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
  }

  function getActiveTypeValueLabel52() {
    var t = getActiveType52();
    if (t === 'TERTIARY') return 'Tertiary Net Value';
    if (t === 'STOCK') return 'Stock Value';
    if (t === 'SELL_IN') return 'Sell-In Value';
    if (t === 'SELL_OUT') return 'Sell-Out Value';
    if (t === 'BRAND_ORDER') return 'Order Value';
    if (t === 'PAYMENT_COLL') return 'Collection Value';
    if (t === 'TARGET_SHEET') return 'Target Value';
    return 'Net Value';
  }

  function getLyPeriodKey52(pk) {
    if (!pk) return '';
    if (typeof getLastYearPeriodKey === 'function') return getLastYearPeriodKey(pk);
    var m = String(pk).match(/^([A-Z]{3})-(\d{4})$/);
    if (m) return m[1] + '-' + (parseInt(m[2], 10) - 1);
    var fy = String(pk).match(/^FULL_FY::(\d{4})-(\d{2})$/);
    if (fy) {
      var sy = parseInt(fy[1], 10) - 1;
      return 'FULL_FY::' + sy + '-' + pad2((sy + 1) % 100);
    }
    return '';
  }

  function getBrandDataset52() {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var tk = getActiveType52(), br = getActiveBrand52();
      if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
      if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    } catch (e) {}
    return null;
  }

  function getPeriodObj52(periodKey) {
    var ds = getBrandDataset52();
    return (ds && periodKey && ds[periodKey]) ? ds[periodKey] : null;
  }

  function isCompareLyOn52() {
    try { if (typeof COMPARE_LY !== 'undefined') return !!COMPARE_LY; } catch (e) {}
    var chks = document.querySelectorAll('input[type="checkbox"]');
    for (var i = 0; i < chks.length; i++) {
      var lbl = chks[i].closest('label') || chks[i].parentElement;
      if (lbl && (lbl.textContent || '').toUpperCase().indexOf('COMPARE LY') !== -1) return !!chks[i].checked;
    }
    return true;
  }

  // =========================================================================
  // 1. RELIABLE QTY vs VALUE METRIC DETECTOR
  // =========================================================================
  function isButtonVisuallyActive52(btn) {
    if (!btn) return false;
    if (btn.classList.contains('active') || btn.classList.contains('is-active') || btn.classList.contains('is-on')) return true;
    try {
      var cs = window.getComputedStyle(btn);
      var bg = String(cs.backgroundColor || '').toLowerCase();
      var col = String(cs.color || '').toLowerCase();
      if (col.indexOf('255, 255, 255') !== -1 && bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'rgb(255, 255, 255)') {
        return true;
      }
    } catch (e) {}
    return false;
  }

  function detectDashboardQtyMode52() {
    var btns = document.querySelectorAll('button');
    var qtyBtn = null, valBtn = null;
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.offsetParent === null) continue;
      var txt = (b.textContent || '').trim().toUpperCase();
      if (txt.indexOf('QUANTITY') !== -1 && (txt.indexOf('PCS') !== -1 || txt.indexOf('QTY') !== -1)) {
        qtyBtn = b;
      } else if ((txt.indexOf('NET VALUE') !== -1 || txt.indexOf('VALUE (₹)') !== -1 || txt.indexOf('VALUE (') !== -1) && txt.indexOf('BA ') === -1) {
        valBtn = b;
      }
    }
    if (qtyBtn && isButtonVisuallyActive52(qtyBtn)) return true;
    if (valBtn && isButtonVisuallyActive52(valBtn)) return false;

    var els = document.querySelectorAll('h3, h4, strong, div, span');
    for (var j = 0; j < els.length; j++) {
      var el = els[j];
      if (el.children.length > 1 || el.offsetParent === null) continue;
      var ht = (el.textContent || '').toUpperCase();
      if (ht.indexOf('MONTH-WISE PERFORMANCE') !== -1) {
        if (ht.indexOf('— QTY') !== -1 || ht.indexOf('- QTY') !== -1 || ht.indexOf('(QTY)') !== -1) return true;
        if (ht.indexOf('VALUE') !== -1) return false;
      }
    }

    if (explicitMetricMode === 'QTY') return true;
    if (explicitMetricMode === 'VAL') return false;
    return false;
  }

  function getAvailableHeaders52() {
    var set = new Set();
    var ds = getBrandDataset52();
    if (ds) {
      Object.keys(ds).forEach(function(pk) {
        var p = ds[pk];
        if (p && p.attributes) Object.keys(p.attributes).forEach(function(h) { if (h) set.add(h); });
      });
    }
    var arr = Array.from(set).sort();
    var g5 = arr.find(function(h) {
      var u = h.toUpperCase();
      return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'GROUP5';
    });
    if (g5) arr = [g5].concat(arr.filter(function(h) { return h !== g5; }));
    return arr;
  }

  function getEffectiveGraphHeader52() {
    var selEl = document.getElementById('kritoVgHdrSelV1650');
    if (selEl && selEl.value) return selEl.value;
    if (window._kritoV1650State && window._kritoV1650State.graphHeader) return window._kritoV1650State.graphHeader;
    var avail = getAvailableHeaders52();
    return avail[0] || 'ALL_WITH_PROMO';
  }

  function getHeaderAllowedSet52(hName) {
    if (!hName || hName === 'ALL_WITH_PROMO') return null;
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s = window.getStrictAllowedHeaderSetV1641(hName);
      if (s instanceof Set && s.size > 0) return s;
    }
    try {
      if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues) {
        var arr = getCaseEntry52(ACTIVE_LINK.allowedHeaderValues, hName);
        if (Array.isArray(arr) && arr.length > 0) {
          var out = new Set();
          arr.forEach(function(v) { out.add(normValUp52(v)); });
          return out;
        }
      }
    } catch (e) {}
    return null;
  }

  function isValAllowed52(valStr, allowSet) {
    if (allowSet instanceof Set) return allowSet.has(normValUp52(valStr));
    return String(valStr || '').toUpperCase().indexOf('PROMO') === -1;
  }

  function sumPeriodMetricByHeader52(pObj, headerName) {
    if (!pObj) return { qty: 0, net: 0 };
    if (!headerName || headerName === 'ALL_WITH_PROMO') {
      return {
        qty: (pObj.grandTotal ? Number(pObj.grandTotal.qty) : 0) || 0,
        net: (pObj.grandTotal ? Number(pObj.grandTotal.net) : 0) || 0
      };
    }
    var aObj = pObj.attributes ? getCaseEntry52(pObj.attributes, headerName) : null;
    if (!aObj || !aObj.totalsMetrics) {
      return {
        qty: (pObj.grandTotal ? Number(pObj.grandTotal.qty) : 0) || 0,
        net: (pObj.grandTotal ? Number(pObj.grandTotal.net) : 0) || 0
      };
    }
    var allowSet = getHeaderAllowedSet52(headerName);
    var q = 0, n = 0;
    Object.keys(aObj.totalsMetrics).forEach(function(v) {
      if (!isValAllowed52(v, allowSet)) return;
      var m = aObj.totalsMetrics[v];
      if (!Array.isArray(m)) return;
      q += Number(m[0]) || 0;
      n += Number(m[1]) || 0;
    });
    return { qty: Math.round(q), net: Math.round(n) };
  }

  function sumEntityValueByHeader52(pObj, headerName, entityName, isManager) {
    if (!pObj) return { qty: 0, net: 0 };
    var entUp = String(entityName || '').trim().toUpperCase();
    var fullQ = 0, fullN = 0;
    if (isManager && Array.isArray(pObj.managers)) {
      var m = pObj.managers.find(function(x) { return x && String(x.manager || '').trim().toUpperCase() === entUp; });
      if (m) { fullQ = Number(m.qty) || 0; fullN = Number(m.net) || 0; }
    } else if (!isManager && Array.isArray(pObj.stores)) {
      var s = pObj.stores.find(function(x) { return x && String(x.party || '').trim().toUpperCase() === entUp; });
      if (s) { fullQ = Number(s.qty) || 0; fullN = Number(s.net) || 0; }
    }
    if (!headerName || headerName === 'ALL_WITH_PROMO') return { qty: Math.round(fullQ), net: Math.round(fullN) };

    var aObj = pObj.attributes ? getCaseEntry52(pObj.attributes, headerName) : null;
    if (!aObj) return { qty: Math.round(fullQ), net: Math.round(fullN) };
    var srcMap = isManager ? getCaseEntry52(aObj.byManager, entityName) : getCaseEntry52(aObj.byStore, entityName);
    if (!srcMap) return { qty: 0, net: 0 };
    var allowSet = getHeaderAllowedSet52(headerName);
    var pq = 0;
    Object.keys(srcMap).forEach(function(v) {
      if (!isValAllowed52(v, allowSet)) return;
      pq += Number(srcMap[v]) || 0;
    });
    var ratio = fullQ > 0 ? Math.min(1, Math.max(0, pq / fullQ)) : 0;
    return { qty: Math.round(pq), net: Math.round(fullN * ratio) };
  }

  function getAllActiveCharts52() {
    var list = [];
    if (typeof window.Chart === 'undefined') return list;
    try {
      if (window.Chart.instances) {
        if (Array.isArray(window.Chart.instances)) list = window.Chart.instances.slice();
        else list = Object.values(window.Chart.instances);
      }
      if (list.length === 0 && typeof window.Chart.getChart === 'function') {
        document.querySelectorAll('canvas').forEach(function(cv) {
          var ch = window.Chart.getChart(cv);
          if (ch) list.push(ch);
        });
      }
    } catch (e) {}
    return list.filter(Boolean);
  }

  // =========================================================================
  // 2. NEUTRALIZE OLD v16.50 / v16.51 PLUGINS IN-PLACE (ZERO DOUBLE-DRAW!)
  // =========================================================================
  function disableLegacyLabelPlugins52() {
    if (typeof window.Chart === 'undefined') return;
    var oldIds = ['kritoDataLabelsV1650', 'kritoDataLabelsV1651'];
    oldIds.forEach(function(pid) {
      try {
        if (window.Chart.registry && window.Chart.registry.plugins) {
          var p = window.Chart.registry.plugins.get(pid);
          if (p) {
            p.beforeInit = function() {};
            p.beforeLayout = function() {};
            p.afterDatasetsDraw = function() {};
            if (typeof window.Chart.unregister === 'function') window.Chart.unregister(p);
          }
        }
      } catch (e) {}
      try {
        if (window.Chart.plugins && typeof window.Chart.plugins.getAll === 'function') {
          var all = window.Chart.plugins.getAll();
          for (var i = 0; i < all.length; i++) {
            if (all[i] && all[i].id === pid) {
              all[i].beforeInit = function() {};
              all[i].beforeLayout = function() {};
              all[i].afterDatasetsDraw = function() {};
              if (typeof window.Chart.plugins.unregister === 'function') window.Chart.plugins.unregister(all[i]);
            }
          }
        }
      } catch (e) {}
    });
  }

  function drawRoundedPill52(ctx, x, y, w, h, r) {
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

  // =========================================================================
  // 3. RAZOR-SHARP HD FONT DATA LABELS PLUGIN (NATIVE DPR + SEGOE UI SEMIBOLD)
  // =========================================================================
  function registerCleanHdPlugin52() {
    if (typeof window.Chart === 'undefined') return;
    disableLegacyLabelPlugins52();
    if (window._kritoHdPluginV1652Registered) return;
    window._kritoHdPluginV1652Registered = true;

    try {
      if (window.Chart.defaults && window.Chart.defaults.font) {
        window.Chart.defaults.font.family = '"Segoe UI", Roboto, -apple-system, BlinkMacSystemFont, Arial, sans-serif';
      }
    } catch (e) {}

    var plugin52 = {
      id: 'kritoDataLabelsV1652',
      beforeLayout: function(chart) {
        try {
          var nativeDpr = window.devicePixelRatio || 1;
          if (chart.options && chart.options.devicePixelRatio && chart.options.devicePixelRatio !== nativeDpr) {
            chart.options.devicePixelRatio = nativeDpr;
          }
          var t = (chart.config && chart.config.type) || '';
          var isHoriz = (t === 'horizontalBar') || (chart.options && chart.options.indexAxis === 'y');
          if (t === 'bar' || t === 'line') {
            if (!chart.options.layout) chart.options.layout = {};
            if (!chart.options.layout.padding || typeof chart.options.layout.padding !== 'object') {
              chart.options.layout.padding = { top: 24, right: (isHoriz ? 68 : 10), bottom: 0, left: 0 };
            } else {
              if ((chart.options.layout.padding.top || 0) < 24) chart.options.layout.padding.top = 24;
              if (isHoriz && (chart.options.layout.padding.right || 0) < 68) chart.options.layout.padding.right = 68;
            }
          }
        } catch (e) {}
      },
      afterDatasetsDraw: function(chart) {
        try {
          var ctx = chart.ctx;
          if (!ctx || !chart.data || !Array.isArray(chart.data.datasets)) return;

          var chartType = (chart.config && chart.config.type) || 'bar';
          var isHoriz = (chartType === 'horizontalBar') || (chart.options && chart.options.indexAxis === 'y');
          var isPie = (chartType === 'doughnut' || chartType === 'pie');
          var isQty = isPie ? true : detectDashboardQtyMode52();
          var area = chart.chartArea || { left: 0, right: chart.width, top: 0, bottom: chart.height };

          var BAR_FONT = '600 11.5px "Segoe UI", Roboto, -apple-system, BlinkMacSystemFont, Arial, sans-serif';
          var PIE_FONT_MAIN = '600 11px "Segoe UI", Roboto, -apple-system, BlinkMacSystemFont, Arial, sans-serif';
          var PIE_FONT_SUB  = '600 9.5px "Segoe UI", Roboto, -apple-system, BlinkMacSystemFont, Arial, sans-serif';

          ctx.save();
          ctx.shadowColor = 'transparent';
          ctx.shadowBlur = 0;

          for (var dIdx = 0; dIdx < chart.data.datasets.length; dIdx++) {
            var meta = chart.getDatasetMeta(dIdx);
            if (!meta || meta.hidden || !Array.isArray(meta.data)) continue;
            var ds = chart.data.datasets[dIdx];
            var vals = ds.data || [];

            var pieTotal = 0;
            if (isPie) {
              for (var k = 0; k < vals.length; k++) pieTotal += Math.abs(Number(vals[k]) || 0);
            }

            for (var i = 0; i < meta.data.length; i++) {
              var rawV = Number(vals[i]);
              if (!isFinite(rawV) || rawV === 0) continue;
              var el = meta.data[i];
              if (!el) continue;

              if (isPie) {
                var startA = el.startAngle !== undefined ? el.startAngle : (el._model ? el._model.startAngle : 0);
                var endA   = el.endAngle !== undefined ? el.endAngle : (el._model ? el._model.endAngle : 0);
                var sweep  = Math.abs(endA - startA);
                if (sweep < 0.24) continue;

                var pos = (typeof el.tooltipPosition === 'function') ? el.tooltipPosition() : { x: el.x, y: el.y };
                var px = Math.round(pos.x);
                var py = Math.round(pos.y);
                var mainTxt = fmtQ52(rawV);
                var subTxt  = (pieTotal > 0 && sweep >= 0.34) ? (((Math.abs(rawV) / pieTotal) * 100).toFixed(1) + '%') : '';

                ctx.font = PIE_FONT_MAIN;
                var w1 = ctx.measureText(mainTxt).width;
                var w2 = 0;
                if (subTxt) { ctx.font = PIE_FONT_SUB; w2 = ctx.measureText(subTxt).width; }
                var pillW = Math.ceil(Math.max(w1, w2)) + 10;
                var pillH = subTxt ? 26 : 16;

                ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
                drawRoundedPill52(ctx, Math.round(px - pillW / 2), Math.round(py - pillH / 2), pillW, pillH, 5);
                ctx.fill();

                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = '#ffffff';
                if (subTxt) {
                  ctx.font = PIE_FONT_MAIN;
                  ctx.fillText(mainTxt, px, py - 5);
                  ctx.font = PIE_FONT_SUB;
                  ctx.fillStyle = '#e2e8f0';
                  ctx.fillText(subTxt, px, py + 7);
                } else {
                  ctx.font = PIE_FONT_MAIN;
                  ctx.fillText(mainTxt, px, py);
                }
              } else if (isHoriz) {
                var hx = Math.round(el.x !== undefined ? el.x : (el._model ? el._model.x : 0));
                var hy = Math.round(el.y !== undefined ? el.y : (el._model ? el._model.y : 0));
                var labelH = isQty ? fmtQ52(rawV) : fmtShortINR52(rawV);

                ctx.font = BAR_FONT;
                ctx.textBaseline = 'middle';
                var tw = ctx.measureText(labelH).width;

                if (hx + tw + 10 > chart.width - 4) {
                  ctx.textAlign = 'right';
                  ctx.fillStyle = '#ffffff';
                  ctx.fillText(labelH, hx - 7, hy);
                } else {
                  ctx.textAlign = 'left';
                  ctx.fillStyle = '#0f172a';
                  ctx.fillText(labelH, hx + 7, hy);
                }
              } else {
                var bx = Math.round(el.x !== undefined ? el.x : (el._model ? el._model.x : 0));
                var by = Math.round(el.y !== undefined ? el.y : (el._model ? el._model.y : 0));
                var labelV = isQty ? fmtQ52(rawV) : fmtShortINR52(rawV);

                ctx.font = BAR_FONT;
                ctx.textAlign = 'center';
                ctx.textBaseline = rawV >= 0 ? 'bottom' : 'top';
                var drawY = rawV >= 0 ? Math.max(Math.round(area.top) - 6, by - 4) : Math.min(Math.round(area.bottom) + 6, by + 4);

                ctx.fillStyle = '#0f172a';
                ctx.fillText(labelV, bx, drawY);
              }
            }
          }
          ctx.restore();
        } catch (e) {}
      }
    };

    try {
      if (typeof window.Chart.register === 'function') {
        window.Chart.register(plugin52);
      } else if (window.Chart.plugins && typeof window.Chart.plugins.register === 'function') {
        window.Chart.plugins.register(plugin52);
      }
    } catch (e) {}
  }

  // =========================================================================
  // 4. SYNC ALL VISUAL GRAPHS WITH EXACT QTY OR VALUE + CLEAN AXIS TICKS
  // =========================================================================
  function syncVisualGraphsTrueQtyAndHd52() {
    if (isSyncing) return;
    isSyncing = true;
    try {
      registerCleanHdPlugin52();
      var charts = getAllActiveCharts52();
      var visibleCharts = charts.filter(function(ch) {
        return ch && ch.canvas && ch.canvas.offsetParent !== null;
      });
      if (visibleCharts.length === 0) return;

      var isQty = detectDashboardQtyMode52();
      var metricKey = isQty ? 'qty' : 'net';
      var valNiceLbl = getActiveTypeValueLabel52();
      var selHdr = getEffectiveGraphHeader52();
      var availHdrs = getAvailableHeaders52();
      var activeP = getActivePeriod52();
      var lyP = getLyPeriodKey52(activeP);
      var curObj = getPeriodObj52(activeP);
      var lyObj = isCompareLyOn52() ? getPeriodObj52(lyP) : null;
      var nativeDpr = window.devicePixelRatio || 1;

      for (var i = 0; i < visibleCharts.length; i++) {
        var ch = visibleCharts[i];
        var needsResize = false;
        try {
          if (ch.options && ch.options.devicePixelRatio && ch.options.devicePixelRatio !== nativeDpr) {
            ch.options.devicePixelRatio = nativeDpr;
            needsResize = true;
          }
        } catch (e) {}

        var cardEl = ch.canvas.closest('div');
        while (cardEl && cardEl.parentElement && cardEl.parentElement.children.length === 1) cardEl = cardEl.parentElement;
        if (cardEl && cardEl.parentElement && (cardEl.textContent || '').trim().length < 20) cardEl = cardEl.parentElement;
        var cardTxt = (cardEl ? cardEl.textContent : '') || '';
        var chType = (ch.config && ch.config.type) || 'bar';
        var isHoriz = (chType === 'horizontalBar') || (ch.options && ch.options.indexAxis === 'y');

        if (cardTxt.indexOf('Month-Wise') !== -1 && chType === 'bar') {
          var labels = ch.data.labels || [];
          if (labels.length > 0 && ch.data.datasets && ch.data.datasets.length >= 1) {
            var cyVals = [], lyVals = [];
            for (var m = 0; m < labels.length; m++) {
              var mKey = String(labels[m] || '').trim().toUpperCase();
              var mCur = sumPeriodMetricByHeader52(getPeriodObj52(mKey), selHdr);
              var mLy  = sumPeriodMetricByHeader52(getPeriodObj52(getLyPeriodKey52(mKey)), selHdr);
              cyVals.push(mCur[metricKey]);
              lyVals.push(mLy[metricKey]);
            }
            ch.data.datasets[0].data = cyVals;
            ch.data.datasets[0].label = isQty ? 'Current Year Qty' : ('Current Year ' + valNiceLbl);
            if (ch.data.datasets[1]) {
              ch.data.datasets[1].data = lyVals;
              ch.data.datasets[1].label = isQty ? 'Last Year Qty' : ('Last Year ' + valNiceLbl);
            }
          }
        } else if (cardTxt.indexOf('Manager-Wise') !== -1 && chType === 'bar') {
          var mgrMap = {};
          if (curObj && Array.isArray(curObj.managers)) {
            curObj.managers.forEach(function(m) {
              if (m && m.manager) mgrMap[String(m.manager).trim().toUpperCase()] = String(m.manager).trim();
            });
          }
          if (lyObj && Array.isArray(lyObj.managers)) {
            lyObj.managers.forEach(function(m) {
              if (m && m.manager) {
                var mu = String(m.manager).trim().toUpperCase();
                if (!mgrMap[mu]) mgrMap[mu] = String(m.manager).trim() + ' (LY)';
              }
            });
          }
          var mKeys = Object.keys(mgrMap);
          if (mKeys.length > 0) {
            var mItems = mKeys.map(function(mk) {
              var disp = mgrMap[mk];
              var rawNm = disp.replace(/\s*\(LY\)$/, '');
              return {
                label: disp,
                cy: sumEntityValueByHeader52(curObj, selHdr, rawNm, true)[metricKey],
                ly: lyObj ? sumEntityValueByHeader52(lyObj, selHdr, rawNm, true)[metricKey] : 0
              };
            }).sort(function(a, b) { return (b.cy - a.cy) || (b.ly - a.ly); });

            ch.data.labels = mItems.map(function(x) { return x.label; });
            if (ch.data.datasets[0]) {
              ch.data.datasets[0].data = mItems.map(function(x) { return x.cy; });
              ch.data.datasets[0].label = isQty ? 'CY Qty' : 'CY Value';
            }
            if (ch.data.datasets[1]) {
              ch.data.datasets[1].data = mItems.map(function(x) { return x.ly; });
              ch.data.datasets[1].label = isQty ? 'LY Qty' : 'LY Value';
            }
          }
        } else if ((chType === 'doughnut' || chType === 'pie') && cardTxt.indexOf('Share Breakdown') !== -1) {
          var targetHdr = (selHdr && selHdr !== 'ALL_WITH_PROMO') ? selHdr : (availHdrs[0] || '');
          var aObj = (curObj && curObj.attributes && targetHdr) ? getCaseEntry52(curObj.attributes, targetHdr) : null;
          if (aObj && aObj.totals) {
            var allowSet = (selHdr === 'ALL_WITH_PROMO') ? null : getHeaderAllowedSet52(targetHdr);
            var ents = [], sumQ = 0;
            Object.keys(aObj.totals).forEach(function(v) {
              if (allowSet && !allowSet.has(normValUp52(v))) return;
              var q = Math.round(Number(aObj.totals[v]) || 0);
              if (q <= 0) return;
              sumQ += q;
              ents.push({ val: v, qty: q });
            });
            ents.sort(function(a, b) { return b.qty - a.qty; });
            var topEnts = ents.slice(0, 12);
            if (ents.length > 12) {
              var rest = ents.slice(12).reduce(function(acc, x) { return acc + x.qty; }, 0);
              if (rest > 0) topEnts.push({ val: 'OTHERS', qty: rest });
            }
            ch.data.labels = topEnts.map(function(x) {
              var pct = sumQ > 0 ? ((x.qty / sumQ) * 100).toFixed(1) : '0.0';
              return x.val + ' (' + fmtQ52(x.qty) + ' • ' + pct + '%)';
            });
            if (ch.data.datasets[0]) {
              ch.data.datasets[0].data = topEnts.map(function(x) { return x.qty; });
              ch.data.datasets[0].backgroundColor = topEnts.map(function(_, idx) { return PALETTE[idx % PALETTE.length]; });
            }
          }
        } else if (cardTxt.indexOf('Top 10') !== -1 && curObj && Array.isArray(curObj.stores)) {
          var topStores = curObj.stores.map(function(s) {
            return { name: s.party, val: sumEntityValueByHeader52(curObj, selHdr, s.party, false)[metricKey] };
          }).filter(function(x) { return x.val > 0; }).sort(function(a, b) { return b.val - a.val; }).slice(0, 10);

          if (topStores.length > 0) {
            ch.data.labels = topStores.map(function(x) { return x.name; });
            if (ch.data.datasets[0]) {
              ch.data.datasets[0].data = topStores.map(function(x) { return x.val; });
              ch.data.datasets[0].label = isQty ? 'Qty' : valNiceLbl;
            }
          }
        }

        try {
          if (ch.options && ch.options.scales) {
            var numAxis = isHoriz ? ch.options.scales.x : ch.options.scales.y;
            if (numAxis && numAxis.ticks) {
              numAxis.ticks.callback = function(v) {
                return isQty ? fmtQ52(v) : fmtShortINR52(v);
              };
            }
          }
        } catch (e) {}

        try {
          if (needsResize && typeof ch.resize === 'function') ch.resize();
          ch.update('none');
        } catch (e) {
          try { ch.update(); } catch (e2) {}
        }
      }
    } finally {
      isSyncing = false;
    }
  }
  window.syncVisualGraphsTrueQtyAndHdV1652 = syncVisualGraphsTrueQtyAndHd52;

  // =========================================================================
  // 5. EVENT INTERCEPTORS (CAPTURE PHASE — BEATS v16.50's .net OVERWRITE)
  // =========================================================================
  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var btn = t.closest('button');
    if (!btn) return;
    var txt = (btn.textContent || '').trim().toUpperCase();

    if (txt.indexOf('QUANTITY') !== -1 && (txt.indexOf('PCS') !== -1 || txt.indexOf('QTY') !== -1)) {
      explicitMetricMode = 'QTY';
      setTimeout(syncVisualGraphsTrueQtyAndHd52, 25);
      setTimeout(syncVisualGraphsTrueQtyAndHd52, 110);
      setTimeout(syncVisualGraphsTrueQtyAndHd52, 310);
    } else if ((txt.indexOf('NET VALUE') !== -1 || txt.indexOf('VALUE (₹)') !== -1 || txt.indexOf('VALUE (') !== -1) && txt.indexOf('BA ') === -1) {
      explicitMetricMode = 'VAL';
      setTimeout(syncVisualGraphsTrueQtyAndHd52, 25);
      setTimeout(syncVisualGraphsTrueQtyAndHd52, 110);
      setTimeout(syncVisualGraphsTrueQtyAndHd52, 310);
    } else if (txt.indexOf('VISUAL GRAPH') !== -1) {
      setTimeout(syncVisualGraphsTrueQtyAndHd52, 80);
      setTimeout(syncVisualGraphsTrueQtyAndHd52, 310);
    }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoVgHdrSelV1650') {
      ev.stopImmediatePropagation();
      ev.stopPropagation();
      if (window._kritoV1650State) window._kritoV1650State.graphHeader = el.value || 'ALL_WITH_PROMO';
      syncVisualGraphsTrueQtyAndHd52();
      return;
    }
    setTimeout(syncVisualGraphsTrueQtyAndHd52, 90);
    setTimeout(syncVisualGraphsTrueQtyAndHd52, 310);
  }, true);

  ['renderApp', 'runAllV1650'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1652) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        syncVisualGraphsTrueQtyAndHd52();
        return res;
      };
      window[fn]._v1652 = true;
    }
  });

  registerCleanHdPlugin52();
  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    syncVisualGraphsTrueQtyAndHd52();
    setTimeout(syncVisualGraphsTrueQtyAndHd52, 320);
  }

})();

/* ===== BLOCK S036_installBaStaffSummaryBoxAndBaPortalLyTabV1653 ===== */
(function installBaStaffSummaryBoxAndBaPortalLyTabV1653() {

  if (window._kritoV1653LiveInstalled) return;
  window._kritoV1653LiveInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  var IS_BA_PORTAL = (sp.get('ba') === '1' || sp.has('ba_unit'));

  var FY_MON_ORDER = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR'];
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var NUM_MON = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc53(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp53(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
  }
  function compactKey53(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  }
  function canonBrand53(s) {
    var u = normUp53(s);
    if (!u) return '';
    if (u === 'FM' || u.indexOf('FLYING') !== -1) return 'FLYING MACHINE';
    if (u === 'ARW' || u.indexOf('ARROW') !== -1) return 'ARROW';
    if (u === 'BS' || u.indexOf('BEN') !== -1) return 'BENSHERMAN';
    return u;
  }
  function toNum53(v) {
    if (typeof v === 'number') return isFinite(v) ? v : 0;
    var n = parseFloat(String(v == null ? '0' : v).replace(/[₹,%\s]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmtQ53(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function fmtI53(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function getCalMonthKey53(dt) {
    var d = dt || new Date();
    return NUM_MON[d.getMonth() + 1] + '-' + d.getFullYear();
  }
  function getIsoDate53(dt) {
    var d = dt || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function fmtIsoNice53(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return iso || '';
    return m[3] + ' ' + (SHORT_MON[parseInt(m[2], 10)] || m[2]) + ' ' + m[1];
  }
  function parseAnyDateIso53(raw) {
    if (raw === null || raw === undefined || raw === '') return '';
    if (typeof raw === 'object' && typeof raw.toDate === 'function') {
      return getIsoDate53(raw.toDate());
    }
    if (typeof raw === 'number' && raw > 1000000000000) {
      return getIsoDate53(new Date(raw));
    }
    var s = String(raw).trim();
    var mIso = s.match(/^(\d{4})[-\/\.](\d{1,2})[-\/\.](\d{1,2})/);
    if (mIso) return mIso[1] + '-' + pad2(parseInt(mIso[2], 10)) + '-' + pad2(parseInt(mIso[3], 10));
    var mDmy = s.match(/^(\d{1,2})[-\/\.](\d{1,2})[-\/\.](\d{2,4})$/);
    if (mDmy) {
      var y = parseInt(mDmy[3], 10); if (y < 100) y += 2000;
      return y + '-' + pad2(parseInt(mDmy[2], 10)) + '-' + pad2(parseInt(mDmy[1], 10));
    }
    return '';
  }
  function parseMonthKeyFromAny53(raw, fallbackIso) {
    var s = String(raw || '').trim().toUpperCase();
    if (/^[A-Z]{3}-\d{4}$/.test(s) && MON_NUM[s.slice(0, 3)]) return s;
    var m1 = s.match(/^([A-Z]{3})[-\/\s_]+(\d{2,4})$/);
    if (m1 && MON_NUM[m1[1]]) {
      var y1 = parseInt(m1[2], 10); if (y1 < 100) y1 += 2000;
      return m1[1] + '-' + y1;
    }
    var mYm = s.match(/^(\d{4})[-\/](\d{1,2})$/);
    if (mYm) {
      var mi = parseInt(mYm[2], 10);
      if (mi >= 1 && mi <= 12) return NUM_MON[mi] + '-' + mYm[1];
    }
    var iso = fallbackIso || parseAnyDateIso53(raw);
    if (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso)) {
      var mi2 = parseInt(iso.slice(5, 7), 10);
      if (mi2 >= 1 && mi2 <= 12) return NUM_MON[mi2] + '-' + iso.slice(0, 4);
    }
    return '';
  }
  function monthToFy53(mKey) {
    var m = String(mKey || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m) return '';
    var y = parseInt(m[2], 10);
    var sy = (m[1] === 'JAN' || m[1] === 'FEB' || m[1] === 'MAR') ? (y - 1) : y;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftFy53(fyKey, delta) {
    var m = String(fyKey || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return '';
    var sy = parseInt(m[1], 10) + delta;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function getMonthsForFy53(fyKey) {
    var m = String(fyKey || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return [];
    var sy = parseInt(m[1], 10);
    return FY_MON_ORDER.map(function(mon) {
      var yr = (mon === 'JAN' || mon === 'FEB' || mon === 'MAR') ? (sy + 1) : sy;
      return mon + '-' + yr;
    });
  }
  function sortMonthsDesc53(arr) {
    return (arr || []).slice().sort(function(a, b) {
      var ma = String(a).match(/^([A-Z]{3})-(\d{4})$/);
      var mb = String(b).match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
  }

  // =========================================================================
  // PART 1: MAIN LIVE LINK DASHBOARD — BA STAFF LIVE DATA SUMMARY BOX (PIC 1)
  // =========================================================================
  if (!IS_BA_PORTAL) {
    var cssMain = [
      '#kritoBaSummaryBoxV1653{background:linear-gradient(135deg,#0f172a 0%,#172038 100%);border:1.5px solid #334155;border-radius:14px;padding:13px 16px;margin:12px 0;color:#f8fafc;box-shadow:0 8px 24px rgba(15,23,42,0.22);}',
      '.kba53-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-bottom:10px;margin-bottom:12px;border-bottom:1px solid rgba(148,163,184,0.22);}',
      '.kba53-title{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:900;color:#f8fafc;}',
      '.kba53-live-pill{background:rgba(16,185,129,0.18);color:#34d399;border:1px solid rgba(52,211,153,0.4);padding:2px 8px;border-radius:99px;font-size:10px;font-weight:800;}',
      '.kba53-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
      '.kba53-sel{margin:0;padding:5px 10px;border-radius:8px;border:1.5px solid #475569;background:#1e293b;color:#f8fafc;font-size:11.5px;font-weight:800;cursor:pointer;outline:none;height:32px;box-sizing:border-box;}',
      '.kba53-sel:hover{border-color:#38bdf8;}',
      '.kba53-sel.is-month{border-color:#10b981;background:#064e3b;color:#ecfdf5;}',
      '.kba53-refbtn{padding:5px 10px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#93c5fd;font-size:11px;font-weight:800;cursor:pointer;height:32px;box-sizing:border-box;}',
      '.kba53-refbtn:hover{background:#334155;color:#ffffff;}',
      '.kba53-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}',
      '.kba53-panel{background:rgba(30,41,59,0.72);border:1px solid rgba(148,163,184,0.22);border-radius:11px;padding:11px 13px;}',
      '.kba53-panel-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:9px;padding-bottom:6px;border-bottom:1px dashed rgba(148,163,184,0.28);}',
      '.kba53-panel-title{font-size:12px;font-weight:900;color:#e2e8f0;letter-spacing:0.2px;}',
      '.kba53-sub-badge{font-size:10px;font-weight:800;padding:2px 8px;border-radius:99px;background:rgba(56,189,248,0.16);color:#7dd3fc;border:1px solid rgba(56,189,248,0.32);}',
      '.kba53-metrics{display:grid;grid-template-columns:1fr 1fr;gap:8px;}',
      '.kba53-metric-grp{background:rgba(15,23,42,0.58);border:1px solid rgba(148,163,184,0.16);border-radius:9px;padding:8px 10px;display:flex;flex-direction:column;gap:5px;}',
      '.kba53-row{display:flex;align-items:center;justify-content:space-between;gap:6px;}',
      '.kba53-lbl{font-size:10.5px;font-weight:800;color:#94a3b8;text-transform:uppercase;}',
      '.kba53-val{font-size:14px;font-weight:900;color:#ffffff;}',
      '.kba53-val.is-qty{color:#34d399;}',
      '.kba53-val.is-inr{color:#38bdf8;}',
      '.kba53-val.is-mqty{color:#fbbf24;}',
      '.kba53-val.is-minr{color:#c084fc;}',
      '@media (max-width:860px){.kba53-grid{grid-template-columns:1fr;}.kba53-metrics{grid-template-columns:1fr;}}'
    ].join('\n');
    var stMain = document.createElement('style');
    stMain.id = 'kritoV1653MainCss';
    stMain.textContent = cssMain;
    document.head.appendChild(stMain);

    var BA_BOX_STATE = {
      cluster: 'ALL',
      month: getCalMonthKey53(new Date()),
      entries: [],
      loading: false,
      loadedOnce: false,
      lastSyncTxt: ''
    };
    window._kritoBaSummaryBoxStateV1653 = BA_BOX_STATE;

    function decodeFirestoreRestVal53(v) {
      if (!v || typeof v !== 'object') return null;
      if ('stringValue' in v) return v.stringValue;
      if ('integerValue' in v) return Number(v.integerValue);
      if ('doubleValue' in v) return Number(v.doubleValue);
      if ('booleanValue' in v) return !!v.booleanValue;
      if ('timestampValue' in v) return v.timestampValue;
      if ('nullValue' in v) return null;
      if ('arrayValue' in v) {
        return Array.isArray(v.arrayValue.values) ? v.arrayValue.values.map(decodeFirestoreRestVal53) : [];
      }
      if ('mapValue' in v) {
        var o = {};
        var f = v.mapValue.fields || {};
        Object.keys(f).forEach(function(k) { o[k] = decodeFirestoreRestVal53(f[k]); });
        return o;
      }
      return null;
    }

    function decodeFirestoreRestDoc53(doc) {
      var out = {};
      var fields = (doc && doc.fields) ? doc.fields : {};
      Object.keys(fields).forEach(function(k) { out[k] = decodeFirestoreRestVal53(fields[k]); });
      if (doc && doc.name) out._docId = String(doc.name).split('/').pop();
      return out;
    }

    function normalizeBaDocToEntries53(docId, d) {
      var list = [];
      if (!d || typeof d !== 'object') return list;

      var baseBrand = canonBrand53(d.brand || d.Brand || d.BRAND || '');
      var baseParty = normUp53(d.party || d.Party || d.partyName || d.customerName || '');
      var baseUnit  = normUp53(d.unit || d.store || d.storeName || d.unitName || d.customerNameActive || baseParty);
      var baseMgr   = String(d.manager || d.cluster || d.clusterManager || d.asm || '').trim();

      function pushEntry(obj, fallbackDateKey) {
        if (!obj || typeof obj !== 'object') return;
        var br = canonBrand53(obj.brand || obj.Brand || baseBrand);
        var pt = normUp53(obj.party || obj.Party || obj.partyName || baseParty);
        var un = normUp53(obj.unit || obj.store || obj.storeName || obj.unitName || baseUnit || pt);
        var mg = String(obj.manager || obj.cluster || obj.clusterManager || baseMgr || '').trim();

        var iso = parseAnyDateIso53(obj.dateIso || obj.saleDate || obj.date || obj.dateStr || obj.entryDate || fallbackDateKey || '');
        var mKey = parseMonthKeyFromAny53(obj.monthKey || obj.month || obj.Month || '', iso);
        if (!mKey && !iso) return;

        var dQty  = toNum53(obj.dayQty !== undefined ? obj.dayQty : (obj.todayQty !== undefined ? obj.todayQty : (obj.baQty !== undefined ? obj.baQty : (obj.qty !== undefined ? obj.qty : obj.pcs))));
        var dSale = toNum53(obj.daySale !== undefined ? obj.daySale : (obj.todaySale !== undefined ? obj.todaySale : (obj.baSale !== undefined ? obj.baSale : (obj.baVal !== undefined ? obj.baVal : (obj.sale !== undefined ? obj.sale : (obj.value !== undefined ? obj.value : obj.amount))))));
        var mQty  = toNum53(obj.mtdQty !== undefined ? obj.mtdQty : (obj.monthQty !== undefined ? obj.monthQty : 0));
        var mSale = toNum53(obj.mtdSale !== undefined ? obj.mtdSale : (obj.mtdVal !== undefined ? obj.mtdVal : (obj.monthSale !== undefined ? obj.monthSale : (obj.monthVal !== undefined ? obj.monthVal : 0))));
        var ts = Number(obj.updatedAtMs || obj.savedAtMs || obj.ts || d.updatedAtMs || 0) || 0;

        list.push({
          docId: docId || '',
          brand: br,
          party: pt,
          unit: un || pt || docId || 'UNIT',
          manager: mg,
          dateIso: iso,
          monthKey: mKey,
          dayQty: dQty,
          daySale: dSale,
          mtdQty: mQty,
          mtdSale: mSale,
          ts: ts
        });
      }

      var nestedMap = d.entries || d.days || d.dates || d.dailySales || d.byDate;
      if (nestedMap && typeof nestedMap === 'object' && !Array.isArray(nestedMap)) {
        Object.keys(nestedMap).forEach(function(dk) {
          pushEntry(nestedMap[dk], dk);
        });
      } else if (Array.isArray(d.entries || d.records || d.history)) {
        var arr = d.entries || d.records || d.history;
        for (var i = 0; i < arr.length; i++) pushEntry(arr[i], '');
      }

      if (list.length === 0) {
        pushEntry(d, '');
      }
      return list;
    }

    async function fetchAllBaSalesFromCloud53(silent) {
      if (BA_BOX_STATE.loading) return;
      BA_BOX_STATE.loading = true;
      if (!silent) renderBaSummaryBox53();

      var allNormalized = [];
      try {
        var collectionsToTry = ['krito_ba_sales', 'krito_ba_daily_sales'];
        var fetchedRaw = [];

        if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0 && typeof firebase.firestore === 'function') {
          var db = firebase.firestore();
          for (var c = 0; c < collectionsToTry.length; c++) {
            try {
              var snap = await db.collection(collectionsToTry[c]).get();
              if (snap && snap.size > 0) {
                snap.forEach(function(doc) { fetchedRaw.push({ id: doc.id, data: doc.data() || {} }); });
                break;
              }
            } catch (e1) {}
          }
        }

        if (fetchedRaw.length === 0) {
          for (var c2 = 0; c2 < collectionsToTry.length; c2++) {
            try {
              var baseUrl = 'https://firestore.googleapis.com/v1/projects/krito-8feb5/databases/(default)/documents/' + collectionsToTry[c2];
              var pageToken = '';
              var safety = 0;
              while (safety < 8) {
                safety++;
                var url = baseUrl + '?pageSize=500' + (pageToken ? ('&pageToken=' + encodeURIComponent(pageToken)) : '') + '&_cb=' + Date.now();
                var res = await fetch(url, { cache: 'no-store' });
                if (!res.ok) break;
                var j = await res.json();
                var docs = Array.isArray(j.documents) ? j.documents : [];
                for (var di = 0; di < docs.length; di++) {
                  var dec = decodeFirestoreRestDoc53(docs[di]);
                  fetchedRaw.push({ id: dec._docId || ('doc_' + di), data: dec });
                }
                if (j.nextPageToken) pageToken = j.nextPageToken;
                else break;
              }
              if (fetchedRaw.length > 0) break;
            } catch (e2) {}
          }
        }

        for (var i = 0; i < fetchedRaw.length; i++) {
          var recs = normalizeBaDocToEntries53(fetchedRaw[i].id, fetchedRaw[i].data);
          for (var r = 0; r < recs.length; r++) allNormalized.push(recs[r]);
        }

        BA_BOX_STATE.entries = allNormalized;
        BA_BOX_STATE.loadedOnce = true;
        BA_BOX_STATE.lastSyncTxt = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
      } catch (err) {
        console.warn('[KRITO v16.53 BA Summary Box Fetch Warning]', err);
      } finally {
        BA_BOX_STATE.loading = false;
        renderBaSummaryBox53();
      }
    }
    window.refreshBaSummaryBoxV1653 = function() { fetchAllBaSalesFromCloud53(false); };

    function isBaAllowedOnThisLink53() {
      try {
        if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.rights) {
          if (ACTIVE_LINK.rights.showBaStaffLinks === false) return false;
        }
      } catch (e) {}
      return true;
    }

    function buildBrandManagerLookup53(brand) {
      var unitToMgr = {};
      var partyToMgr = {};
      var mgrDisplayMap = {};

      function regMgr(m) {
        var clean = String(m || '').trim();
        if (!clean) return '';
        var up = normUp53(clean);
        if (!mgrDisplayMap[up]) mgrDisplayMap[up] = clean;
        return mgrDisplayMap[up];
      }

      try {
        if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
          var dsList = [];
          if (LIVE_PAYLOAD.datasets) {
            ['TERTIARY', 'STOCK', 'SELL_OUT', 'TARGET_SHEET'].forEach(function(tk) {
              if (LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][brand]) dsList.push(LIVE_PAYLOAD.datasets[tk][brand]);
            });
          }
          if (LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brand]) dsList.push(LIVE_PAYLOAD.brands[brand]);

          dsList.forEach(function(bObj) {
            Object.keys(bObj).forEach(function(pk) {
              var pObj = bObj[pk];
              if (!pObj) return;
              if (Array.isArray(pObj.managers)) {
                pObj.managers.forEach(function(m) { if (m && m.manager) regMgr(m.manager); });
              }
              if (Array.isArray(pObj.stores)) {
                pObj.stores.forEach(function(s) {
                  if (!s) return;
                  var mName = regMgr(s.manager || 'Unassigned');
                  if (s.party) {
                    partyToMgr[normUp53(s.party)] = mName;
                    partyToMgr[compactKey53(s.party)] = mName;
                  }
                  if (Array.isArray(s.subStores)) {
                    s.subStores.forEach(function(sub) {
                      if (sub && sub.store) {
                        var sm = regMgr(sub.manager || s.manager || 'Unassigned');
                        unitToMgr[normUp53(sub.store)] = sm;
                        unitToMgr[compactKey53(sub.store)] = sm;
                      }
                    });
                  }
                });
              }
            });
          });
        }
      } catch (e) {}

      return { unitToMgr: unitToMgr, partyToMgr: partyToMgr, mgrDisplayMap: mgrDisplayMap, regMgr: regMgr };
    }

    function findHeroSectionContainer53() {
      var divs = document.querySelectorAll('div');
      for (var i = divs.length - 1; i >= 0; i--) {
        var el = divs[i];
        if (el.id === 'kritoBaSummaryBoxV1653' || el.closest('#kritoBaSummaryBoxV1653') || el.closest('#kritoCalModalRootV1648') || el.closest('#kritoReportsPanelV1631')) continue;
        var txt = (el.textContent || '').toUpperCase();
        if (txt.indexOf('REFRESH LIVE') !== -1 || txt.indexOf('MANAGER-WISE SUMMARY') !== -1) continue;
        if (txt.indexOf('UPDATED STORES') !== -1 && txt.indexOf('TOTAL QTY') !== -1 && (txt.indexOf('PER DAY SALE') !== -1 || txt.indexOf('VALUE') !== -1)) {
          return el;
        }
      }
      for (var j = divs.length - 1; j >= 0; j--) {
        var el2 = divs[j];
        if (el2.id === 'kritoBaSummaryBoxV1653' || el2.closest('#kritoBaSummaryBoxV1653') || el2.closest('#kritoReportsPanelV1631')) continue;
        var kids = el2.children;
        if (kids.length >= 2 && kids.length <= 5 && (kids[0].textContent || '').toUpperCase().indexOf('TOTAL QTY') !== -1 && (el2.textContent || '').toUpperCase().indexOf('VALUE') !== -1) {
          return el2.parentElement || el2;
        }
      }
      return null;
    }

    function renderBaSummaryBox53() {
      var existing = document.getElementById('kritoBaSummaryBoxV1653');
      if (!isBaAllowedOnThisLink53()) {
        if (existing) existing.remove();
        return;
      }

      var heroEl = findHeroSectionContainer53();
      if (!heroEl || !heroEl.parentElement) return;

      var brand = canonBrand53(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW') || 'ARROW';
      var lookup = buildBrandManagerLookup53(brand);

      var brandEntries = [];
      var availMonthsSet = new Set();
      var curCalMonth = getCalMonthKey53(new Date());
      availMonthsSet.add(curCalMonth);

      try {
        if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && Array.isArray(LIVE_PAYLOAD.allMonths)) {
          LIVE_PAYLOAD.allMonths.forEach(function(m) {
            if (/^[A-Z]{3}-\d{4}$/.test(String(m || ''))) availMonthsSet.add(m);
          });
        }
      } catch (e) {}

      for (var i = 0; i < BA_BOX_STATE.entries.length; i++) {
        var e = BA_BOX_STATE.entries[i];
        if (!e) continue;
        if (e.brand && e.brand !== brand) continue;
        var resolvedMgr = e.manager
          || lookup.unitToMgr[normUp53(e.unit)]
          || lookup.unitToMgr[compactKey53(e.unit)]
          || lookup.partyToMgr[normUp53(e.party)]
          || lookup.partyToMgr[compactKey53(e.party)]
          || 'Unassigned';
        resolvedMgr = lookup.regMgr(resolvedMgr) || 'Unassigned';
        if (e.monthKey) availMonthsSet.add(e.monthKey);
        brandEntries.push(Object.assign({}, e, { resolvedMgr: resolvedMgr }));
      }

      var clusterList = Object.values(lookup.mgrDisplayMap).sort(function(a, b) { return a.localeCompare(b); });
      var selClusterUp = normUp53(BA_BOX_STATE.cluster);
      if (selClusterUp !== 'ALL' && !lookup.mgrDisplayMap[selClusterUp]) {
        BA_BOX_STATE.cluster = 'ALL';
        selClusterUp = 'ALL';
      }

      var filteredEntries = (selClusterUp === 'ALL')
        ? brandEntries
        : brandEntries.filter(function(x) { return normUp53(x.resolvedMgr) === selClusterUp; });

      var yestDt = new Date();
      yestDt.setDate(yestDt.getDate() - 1);
      var yestIso = getIsoDate53(yestDt);
      var yestNice = fmtIsoNice53(yestIso);
      var yestMonth = getCalMonthKey53(yestDt);

      var byUnitDate = {};
      for (var j = 0; j < filteredEntries.length; j++) {
        var rec = filteredEntries[j];
        var uKey = compactKey53(rec.unit || rec.party || rec.docId);
        var dKey = rec.dateIso || ('M:' + rec.monthKey);
        var combo = uKey + '||' + dKey;
        if (!byUnitDate[combo] || rec.ts >= byUnitDate[combo].ts) {
          byUnitDate[combo] = Object.assign({}, rec, { uKey: uKey });
        }
      }
      var cleanEntries = Object.values(byUnitDate);

      // 1. YESTERDAY DATE (Strictly BA Staff Link Data)
      var yestBaQty = 0, yestBaVal = 0, yestUnitsSet = new Set();
      var yestMonthUnits = {};

      for (var k = 0; k < cleanEntries.length; k++) {
        var ce = cleanEntries[k];
        if (ce.dateIso === yestIso) {
          yestBaQty += ce.dayQty;
          yestBaVal += ce.daySale;
          yestUnitsSet.add(ce.uKey);
        }
        if (ce.monthKey === yestMonth && (!ce.dateIso || ce.dateIso <= yestIso)) {
          var um = yestMonthUnits[ce.uKey];
          if (!um) { um = { sumQ: 0, sumV: 0, latestIso: '', latestMtdQ: 0, latestMtdV: 0 }; yestMonthUnits[ce.uKey] = um; }
          um.sumQ += ce.dayQty;
          um.sumV += ce.daySale;
          if ((ce.mtdQty > 0 || ce.mtdSale > 0) && ce.dateIso >= um.latestIso) {
            um.latestIso = ce.dateIso;
            um.latestMtdQ = ce.mtdQty;
            um.latestMtdV = ce.mtdSale;
          }
        }
      }

      var yestMonthQty = 0, yestMonthVal = 0;
      Object.values(yestMonthUnits).forEach(function(um) {
        yestMonthQty += (um.latestMtdQ > 0 ? um.latestMtdQ : um.sumQ);
        yestMonthVal += (um.latestMtdV > 0 ? um.latestMtdV : um.sumV);
      });

      // 2. CURRENT MONTH DROPDOWN (Strictly BA Staff Link Data)
      var sortedMonths = sortMonthsDesc53(Array.from(availMonthsSet));
      if (!BA_BOX_STATE.month || !availMonthsSet.has(BA_BOX_STATE.month)) {
        BA_BOX_STATE.month = curCalMonth;
      }
      var selMonth = BA_BOX_STATE.month;

      var curMonBaQty = 0, curMonBaVal = 0, curMonUnits = {};
      for (var k2 = 0; k2 < cleanEntries.length; k2++) {
        var ce2 = cleanEntries[k2];
        if (ce2.monthKey !== selMonth) continue;
        curMonBaQty += ce2.dayQty;
        curMonBaVal += ce2.daySale;
        var um2 = curMonUnits[ce2.uKey];
        if (!um2) { um2 = { sumQ: 0, sumV: 0, latestIso: '', latestMtdQ: 0, latestMtdV: 0 }; curMonUnits[ce2.uKey] = um2; }
        um2.sumQ += ce2.dayQty;
        um2.sumV += ce2.daySale;
        if ((ce2.mtdQty > 0 || ce2.mtdSale > 0) && ce2.dateIso >= um2.latestIso) {
          um2.latestIso = ce2.dateIso;
          um2.latestMtdQ = ce2.mtdQty;
          um2.latestMtdV = ce2.mtdSale;
        }
      }

      var curMonTotalQty = 0, curMonTotalVal = 0;
      var curMonUnitsCount = Object.keys(curMonUnits).length;
      Object.values(curMonUnits).forEach(function(um2) {
        curMonTotalQty += (um2.latestMtdQ > 0 ? um2.latestMtdQ : um2.sumQ);
        curMonTotalVal += (um2.latestMtdV > 0 ? um2.latestMtdV : um2.sumV);
      });

      var box = existing;
      if (!box) {
        box = document.createElement('div');
        box.id = 'kritoBaSummaryBoxV1653';
      }

      var clusterOptsHtml =
        '<option value="ALL"' + (selClusterUp === 'ALL' ? ' selected' : '') + '>👥 All Cluster Managers (' + clusterList.length + ')</option>' +
        clusterList.map(function(m) {
          return '<option value="' + esc53(m) + '"' + (selClusterUp === normUp53(m) ? ' selected' : '') + '>👨‍💼 ' + esc53(m) + '</option>';
        }).join('');

      var monthOptsHtml = sortedMonths.map(function(m) {
        return '<option value="' + esc53(m) + '"' + (selMonth === m ? ' selected' : '') + '>📅 ' + esc53(m) + (m === curCalMonth ? ' (Current)' : '') + '</option>';
      }).join('');

      var syncStatusText = BA_BOX_STATE.loading
        ? '⏳ Syncing BA...'
        : ('🟢 BA Live' + (BA_BOX_STATE.lastSyncTxt ? (' • ' + BA_BOX_STATE.lastSyncTxt) : ''));

      box.innerHTML =
        '<div class="kba53-head">' +
          '<div class="kba53-title">' +
            '<span>🧑‍💼 BA STAFF LIVE DATA — ' + esc53(brand) + '</span>' +
            '<span class="kba53-live-pill">' + esc53(syncStatusText) + '</span>' +
          '</div>' +
          '<div class="kba53-controls">' +
            '<select id="kritoBaBoxClusterSelV1653" class="kba53-sel" title="Filter BA Staff Data by Cluster Manager">' + clusterOptsHtml + '</select>' +
            '<button type="button" id="kritoBaBoxRefreshBtnV1653" class="kba53-refbtn" title="Refresh Live BA Staff Data Now">🔄 Refresh BA</button>' +
          '</div>' +
        '</div>' +
        '<div class="kba53-grid">' +
          '<div class="kba53-panel">' +
            '<div class="kba53-panel-head">' +
              '<span class="kba53-panel-title">📅 YESTERDAY DATE (' + esc53(yestNice) + ')</span>' +
              '<span class="kba53-sub-badge">' + yestUnitsSet.size + ' Unit(s) Reported</span>' +
            '</div>' +
            '<div class="kba53-metrics">' +
              '<div class="kba53-metric-grp">' +
                '<div class="kba53-row"><span class="kba53-lbl">BA QTY :-</span><span class="kba53-val is-qty">' + fmtQ53(yestBaQty) + '</span></div>' +
                '<div class="kba53-row"><span class="kba53-lbl">BA VALUE :-</span><span class="kba53-val is-inr">' + fmtI53(yestBaVal) + '</span></div>' +
              '</div>' +
              '<div class="kba53-metric-grp">' +
                '<div class="kba53-row"><span class="kba53-lbl">MONTH QTY :-</span><span class="kba53-val is-mqty">' + fmtQ53(yestMonthQty) + '</span></div>' +
                '<div class="kba53-row"><span class="kba53-lbl">MONTH VALUE :-</span><span class="kba53-val is-minr">' + fmtI53(yestMonthVal) + '</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="kba53-panel">' +
            '<div class="kba53-panel-head">' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span class="kba53-panel-title">📆 MONTH :-</span>' +
                '<select id="kritoBaBoxMonthSelV1653" class="kba53-sel is-month" title="Select Month for BA Staff Data (Default: Current Month)">' + monthOptsHtml + '</select>' +
              '</div>' +
              '<span class="kba53-sub-badge">' + curMonUnitsCount + ' Unit(s) Reported</span>' +
            '</div>' +
            '<div class="kba53-metrics">' +
              '<div class="kba53-metric-grp">' +
                '<div class="kba53-row"><span class="kba53-lbl">BA QTY :-</span><span class="kba53-val is-qty">' + fmtQ53(curMonBaQty) + '</span></div>' +
                '<div class="kba53-row"><span class="kba53-lbl">BA VALUE :-</span><span class="kba53-val is-inr">' + fmtI53(curMonBaVal) + '</span></div>' +
              '</div>' +
              '<div class="kba53-metric-grp">' +
                '<div class="kba53-row"><span class="kba53-lbl">MONTH QTY :-</span><span class="kba53-val is-mqty">' + fmtQ53(curMonTotalQty) + '</span></div>' +
                '<div class="kba53-row"><span class="kba53-lbl">MONTH VALUE :-</span><span class="kba53-val is-minr">' + fmtI53(curMonTotalVal) + '</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      if (box.previousElementSibling !== heroEl) {
        heroEl.insertAdjacentElement('afterend', box);
      }
    }

    window.addEventListener('change', function(ev) {
      var el = ev.target;
      if (!el) return;
      if (el.id === 'kritoBaBoxClusterSelV1653') {
        ev.stopPropagation();
        BA_BOX_STATE.cluster = el.value || 'ALL';
        renderBaSummaryBox53();
      } else if (el.id === 'kritoBaBoxMonthSelV1653') {
        ev.stopPropagation();
        BA_BOX_STATE.month = el.value || getCalMonthKey53(new Date());
        renderBaSummaryBox53();
      }
    }, true);

    window.addEventListener('click', function(ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest('#kritoBaBoxRefreshBtnV1653')) {
        ev.preventDefault(); ev.stopPropagation();
        fetchAllBaSalesFromCloud53(false);
      }
    }, true);

    ['renderApp', 'runAllV1648', 'applyHeroHeaderConnectedLyV1649', 'runAllV1650'].forEach(function(fn) {
      if (typeof window[fn] === 'function' && !window[fn]._v1653BaBox) {
        var orig = window[fn];
        window[fn] = function() {
          var res = orig.apply(this, arguments);
          renderBaSummaryBox53();
          return res;
        };
        window[fn]._v1653BaBox = true;
      }
    });

    fetchAllBaSalesFromCloud53(true);
    setTimeout(renderBaSummaryBox53, 500);
    setInterval(function() { fetchAllBaSalesFromCloud53(true); }, 45000);
    return;
  }

  // =========================================================================
  // PART 2: BA STAFF LINK PORTAL — 2 TABS (1. MAIN ENTRY | 2. UNIT FULL LY DATA)
  // =========================================================================
  var cssBa = [
    '#kritoBaTabsBarV1653{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0 12px 0;padding:7px 10px;background:rgba(15,23,42,0.88);border:1.5px solid #334155;border-radius:12px;}',
    '.kba-tab-btn-v1653{display:inline-flex;align-items:center;gap:7px;padding:9px 18px;border-radius:9px;border:1.5px solid #475569;background:#1e293b;color:#cbd5e1;font-size:13px;font-weight:800;cursor:pointer;transition:0.15s;white-space:nowrap;}',
    '.kba-tab-btn-v1653:hover{background:#334155;color:#ffffff;}',
    '.kba-tab-btn-v1653.is-active{background:linear-gradient(135deg,#2563eb,#4f46e5);border-color:#93c5fd;color:#ffffff;box-shadow:0 4px 14px rgba(37,99,235,0.4);}',
    '.kba-tab-btn-v1653.is-ly.is-active{background:linear-gradient(135deg,#059669,#0d9488);border-color:#6ee7b7;box-shadow:0 4px 14px rgba(5,150,105,0.4);}',
    '.kba-hidden-by-ly53{display:none !important;}',

    '#kritoBaLyViewV1653{display:none;color:#0f172a;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;}',
    '#kritoBaLyViewV1653.is-open{display:block;}',
    '.kly53-ctrl{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:11px 14px;margin-bottom:12px;box-shadow:0 4px 12px rgba(15,23,42,0.08);}',
    '.kly53-sel{margin:0;padding:6px 10px;border-radius:8px;border:1.5px solid #4f46e5;background:#eef2ff;color:#1e1b4b;font-size:12px;font-weight:800;cursor:pointer;}',
    '.kly53-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:12px;}',
    '.kly53-kpi{background:linear-gradient(135deg,#0f172a,#1e293b);color:#ffffff;border:1px solid #334155;border-radius:11px;padding:11px 13px;}',
    '.kly53-kpi .kl{font-size:10px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.3px;}',
    '.kly53-kpi .kv{font-size:18px;font-weight:900;margin-top:3px;color:#38bdf8;}',
    '.kly53-kpi .ks{font-size:11px;font-weight:700;color:#cbd5e1;margin-top:2px;}',
    '.kly53-card{background:#ffffff;border:1.5px solid #e2e8f0;border-radius:12px;padding:13px 15px;margin-bottom:12px;box-shadow:0 4px 12px rgba(15,23,42,0.06);}',
    '.kly53-card-title{font-size:13.5px;font-weight:900;color:#0f172a;margin:0 0 10px 0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;}',
    '.kly53-tbl-wrap{overflow-x:auto;border:1px solid #e2e8f0;border-radius:9px;}',
    '.kly53-tbl{width:100%;border-collapse:collapse;font-size:12px;min-width:620px;}',
    '.kly53-tbl th{background:#f1f5f9;color:#334155;font-weight:900;padding:8px 10px;text-align:right;border-bottom:2px solid #cbd5e1;white-space:nowrap;}',
    '.kly53-tbl th:first-child{text-align:left;}',
    '.kly53-tbl td{padding:7px 10px;text-align:right;border-bottom:1px solid #e2e8f0;font-weight:700;color:#1e293b;white-space:nowrap;}',
    '.kly53-tbl td:first-child{text-align:left;font-weight:800;}',
    '.kly53-tbl tbody tr{cursor:pointer;transition:0.1s;}',
    '.kly53-tbl tbody tr:hover{background:#eff6ff;}',
    '.kly53-tbl tbody tr.is-sel{background:#dbeafe !important;outline:1.5px solid #3b82f6;}',
    '.kly53-tbl tfoot td{background:#0f172a;color:#ffffff;font-weight:900;padding:9px 10px;border-top:2px solid #334155;}',
    '.kly53-pill-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(185px,1fr));gap:8px;}',
    '.kly53-pill{display:flex;align-items:center;justify-content:space-between;gap:6px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:7px 10px;font-size:11.5px;font-weight:800;color:#0f172a;}',
    '.kly53-pill .q{background:#4f46e5;color:#ffffff;padding:2px 7px;border-radius:6px;font-size:11px;font-weight:900;}',
    '.kly53-pill .p{color:#64748b;font-size:10.5px;font-weight:700;}',
    '.kly53-up{background:#dcfce7;color:#15803d;padding:2px 6px;border-radius:5px;font-size:10.5px;font-weight:900;}',
    '.kly53-dn{background:#fee2e2;color:#b91c1c;padding:2px 6px;border-radius:5px;font-size:10.5px;font-weight:900;}',
    '.kly53-new{background:#e0f2fe;color:#0369a1;padding:2px 6px;border-radius:5px;font-size:10.5px;font-weight:900;}',
    '@media (max-width:860px){.kly53-kpis{grid-template-columns:1fr 1fr;}}',
    '@media (max-width:520px){.kly53-kpis{grid-template-columns:1fr;}.kba-tab-btn-v1653{flex:1;justify-content:center;font-size:12px;padding:8px 10px;}}'
  ].join('\n');
  var stBa = document.createElement('style');
  stBa.id = 'kritoV1653BaCss';
  stBa.textContent = cssBa;
  document.head.appendChild(stBa);

  var BA_LY_STATE = {
    activeTab: 'MAIN',
    selectedLyFy: '',
    selectedLyMonth: '',
    selectedHeader: '',
    payloadCache: null,
    mainSiblings: []
  };

  function resolveBaPortalContext53() {
    var brand = canonBrand53(sp.get('brand') || sp.get('ba_brand') || '');
    var unit  = String(sp.get('unit') || sp.get('ba_unit') || '').trim();
    var party = String(sp.get('party') || sp.get('ba_party') || '').trim();

    if (!unit) {
      var inps = document.querySelectorAll('input[type="text"], input:not([type])');
      for (var i = 0; i < inps.length; i++) {
        var lbl = inps[i].previousElementSibling;
        if (lbl && (lbl.textContent || '').toUpperCase().indexOf('STORE / UNIT') !== -1 && inps[i].value) {
          unit = inps[i].value.trim();
          break;
        }
      }
    }
    if (!brand || !party) {
      var allText = document.body ? (document.body.textContent || '') : '';
      if (!brand) {
        if (allText.indexOf('FLYING MACHINE') !== -1) brand = 'FLYING MACHINE';
        else if (allText.indexOf('BENSHERMAN') !== -1) brand = 'BENSHERMAN';
        else brand = 'ARROW';
      }
      if (!party) {
        var pm = allText.match(/Party:\s*([^\n•]+)/i);
        if (pm) party = pm[1].replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN)\s*\)/gi, '').trim();
      }
    }
    return { brand: brand || 'ARROW', unit: unit, party: party || unit };
  }

  async function ensureLivePayloadForBa53() {
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && (LIVE_PAYLOAD.datasets || LIVE_PAYLOAD.brands)) {
      BA_LY_STATE.payloadCache = LIVE_PAYLOAD;
      return LIVE_PAYLOAD;
    }
    if (BA_LY_STATE.payloadCache) return BA_LY_STATE.payloadCache;
    try {
      var res = await fetch('./live_data.json?_cb=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        BA_LY_STATE.payloadCache = await res.json();
        return BA_LY_STATE.payloadCache;
      }
    } catch (e) {}
    return null;
  }

  function findUnitRecordInPeriod53(pObj, unitName, partyName) {
    if (!pObj || !Array.isArray(pObj.stores)) return null;
    var uNorm = normUp53(unitName), uComp = compactKey53(unitName);
    var pNorm = normUp53(partyName), pComp = compactKey53(partyName);

    for (var i = 0; i < pObj.stores.length; i++) {
      var st = pObj.stores[i];
      if (!st || !Array.isArray(st.subStores)) continue;
      for (var j = 0; j < st.subStores.length; j++) {
        var sub = st.subStores[j];
        if (!sub || !sub.store) continue;
        var sn = normUp53(sub.store), sc = compactKey53(sub.store);
        if ((uNorm && sn === uNorm) || (uComp && sc === uComp)) {
          return {
            matchedLevel: 'UNIT',
            party: st.party,
            store: sub.store,
            qty: Number(sub.qty) || 0,
            net: Number(sub.net) || 0,
            mrp: Number(sub.mrp) || 0,
            disc: Number(sub.disc) || 0,
            discPct: Number(sub.discPct) || 0,
            attrs: sub.attrs || null
          };
        }
      }
    }

    for (var k = 0; k < pObj.stores.length; k++) {
      var st2 = pObj.stores[k];
      if (!st2 || !st2.party) continue;
      var pn = normUp53(st2.party), pc = compactKey53(st2.party);
      if ((uNorm && pn === uNorm) || (uComp && pc === uComp) || (pNorm && pn === pNorm) || (pComp && pc === pComp)) {
        return {
          matchedLevel: 'PARTY',
          party: st2.party,
          store: st2.party,
          qty: Number(st2.qty) || 0,
          net: Number(st2.net) || 0,
          mrp: Number(st2.mrp) || 0,
          disc: Number(st2.disc) || 0,
          discPct: Number(st2.discPct) || 0,
          attrs: null
        };
      }
    }
    return null;
  }

  function extractUnitDailyRowsInPeriod53(pObj, partyName, unitName) {
    var rows = [];
    if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return rows;
    var pList = pObj.daily.p || [];
    var pComp = compactKey53(partyName), uComp = compactKey53(unitName);

    var targetIdxSet = new Set();
    for (var i = 0; i < pList.length; i++) {
      var pc = compactKey53(pList[i]);
      if (pc && (pc === pComp || pc === uComp || (pComp && pc.indexOf(pComp) !== -1) || (pComp && pComp.indexOf(pc) !== -1))) {
        targetIdxSet.add(i);
      }
    }
    if (targetIdxSet.size === 0) return rows;

    for (var r = 0; r < pObj.daily.r.length; r++) {
      var dr = pObj.daily.r[r];
      if (!dr || !Array.isArray(dr[6])) continue;
      var iso = String(dr[0] || '');
      if (iso === '9999-99-99') continue;
      var q = 0, n = 0, m = 0, d = 0;
      for (var j = 0; j < dr[6].length; j++) {
        var e = dr[6][j];
        if (!targetIdxSet.has(e[0])) continue;
        q += Number(e[2]) || 0;
        n += Number(e[3]) || 0;
        m += Number(e[4]) || 0;
        d += Number(e[5]) || 0;
      }
      if (q !== 0 || n !== 0) {
        rows.push({ iso: iso, label: dr[1] || fmtIsoNice53(iso), qty: q, net: n, mrp: m, disc: d });
      }
    }
    return rows;
  }

  function growthHtml53(cur, ly) {
    if (!ly) return cur > 0 ? '<span class="kly53-new">★ NEW</span>' : '<span style="color:#94a3b8;">-</span>';
    var p = ((cur - ly) / Math.abs(ly)) * 100;
    return '<span class="' + (p >= 0 ? 'kly53-up' : 'kly53-dn') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }

  async function renderBaLyView53() {
    var container = document.getElementById('kritoBaLyViewV1653');
    if (!container) return;
    if (BA_LY_STATE.activeTab !== 'LY') {
      container.classList.remove('is-open');
      return;
    }
    container.classList.add('is-open');

    var payload = await ensureLivePayloadForBa53();
    if (!payload) {
      container.innerHTML = '<div class="kly53-card" style="text-align:center;padding:30px;color:#64748b;font-weight:700;">⏳ Loading Last Year Data...</div>';
      return;
    }

    var ctx = resolveBaPortalContext53();
    var brandDs = (payload.datasets && payload.datasets.TERTIARY && payload.datasets.TERTIARY[ctx.brand])
      || (payload.brands && payload.brands[ctx.brand])
      || {};

    var fySet = new Set();
    Object.keys(brandDs).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) fySet.add(pk.replace('FULL_FY::', ''));
      else if (/^[A-Z]{3}-\d{4}$/.test(pk)) fySet.add(monthToFy53(pk));
    });
    var allFys = Array.from(fySet).filter(Boolean).sort().reverse();

    var curCalMonth = getCalMonthKey53(new Date());
    var curFy = monthToFy53(curCalMonth);
    var defaultLyFy = shiftFy53(curFy, -1);

    if (!BA_LY_STATE.selectedLyFy || allFys.indexOf(BA_LY_STATE.selectedLyFy) === -1) {
      BA_LY_STATE.selectedLyFy = (allFys.indexOf(defaultLyFy) !== -1) ? defaultLyFy : (allFys[1] || allFys[0] || defaultLyFy);
    }

    var lyFy = BA_LY_STATE.selectedLyFy;
    var cyFy = shiftFy53(lyFy, 1);
    var lyMonths = getMonthsForFy53(lyFy);
    var cyMonths = getMonthsForFy53(cyFy);

    var curMon3 = curCalMonth.slice(0, 3);
    var defaultLyMonth = lyMonths.find(function(m) { return m.slice(0, 3) === curMon3; }) || lyMonths[0] || '';
    if (!BA_LY_STATE.selectedLyMonth || (BA_LY_STATE.selectedLyMonth !== 'FULL_FY' && lyMonths.indexOf(BA_LY_STATE.selectedLyMonth) === -1)) {
      BA_LY_STATE.selectedLyMonth = defaultLyMonth;
    }
    var selLyM = BA_LY_STATE.selectedLyMonth;

    var rows12 = [];
    var totLy = { qty: 0, net: 0, mrp: 0, disc: 0 };
    var totCy = { qty: 0, net: 0, mrp: 0, disc: 0 };
    var ytdLy = { qty: 0, net: 0 };
    var ytdCy = { qty: 0, net: 0 };
    var curMonIdxInFy = FY_MON_ORDER.indexOf(curMon3);
    var bestM = null;
    var activeLyMonthsCount = 0;

    for (var i = 0; i < 12; i++) {
      var lmKey = lyMonths[i];
      var cmKey = cyMonths[i];
      var lyRec = findUnitRecordInPeriod53(brandDs[lmKey], ctx.unit, ctx.party);
      var cyRec = findUnitRecordInPeriod53(brandDs[cmKey], ctx.unit, ctx.party);

      var lq = lyRec ? lyRec.qty : 0, ln = lyRec ? lyRec.net : 0, lm = lyRec ? lyRec.mrp : 0, ld = lyRec ? lyRec.disc : 0;
      var cq = cyRec ? cyRec.qty : 0, cn = cyRec ? cyRec.net : 0;

      totLy.qty += lq; totLy.net += ln; totLy.mrp += lm; totLy.disc += ld;
      totCy.qty += cq; totCy.net += cn;
      if (i <= curMonIdxInFy) {
        ytdLy.qty += lq; ytdLy.net += ln;
        ytdCy.qty += cq; ytdCy.net += cn;
      }
      if (lq > 0 || ln > 0) {
        activeLyMonthsCount++;
        if (!bestM || ln > bestM.net) bestM = { month: lmKey, qty: lq, net: ln };
      }

      rows12.push({
        lmKey: lmKey, cmKey: cmKey,
        lyRec: lyRec, cyRec: cyRec,
        lq: lq, ln: ln, lm: lm, ld: ld,
        ldPct: lm > 0 ? ((ld / lm) * 100).toFixed(1) + '%' : '0.0%',
        cq: cq, cn: cn
      });
    }

    var focusRow = rows12.find(function(r) { return r.lmKey === selLyM; }) || rows12[curMonIdxInFy] || rows12[0];
    var focusPeriodKey = (selLyM === 'FULL_FY') ? ('FULL_FY::' + lyFy) : selLyM;
    var focusPeriodObj = brandDs[focusPeriodKey];
    var focusUnitRec = findUnitRecordInPeriod53(focusPeriodObj, ctx.unit, ctx.party);

    var availHeaders = [];
    if (focusUnitRec && focusUnitRec.attrs) {
      availHeaders = Object.keys(focusUnitRec.attrs);
    } else if (focusPeriodObj && focusPeriodObj.attributes) {
      availHeaders = Object.keys(focusPeriodObj.attributes);
    }
    var g5 = availHeaders.find(function(h) { return h.toUpperCase().indexOf('GROUP NAME5') !== -1; });
    if (g5) availHeaders = [g5].concat(availHeaders.filter(function(h) { return h !== g5; }));

    if (!BA_LY_STATE.selectedHeader || availHeaders.indexOf(BA_LY_STATE.selectedHeader) === -1) {
      BA_LY_STATE.selectedHeader = availHeaders[0] || '';
    }
    var selHdr = BA_LY_STATE.selectedHeader;

    var attrEntries = [];
    var attrTotQ = 0;
    if (selHdr) {
      var attrMap = null;
      if (focusUnitRec && focusUnitRec.attrs && focusUnitRec.attrs[selHdr]) {
        attrMap = focusUnitRec.attrs[selHdr];
      } else if (focusPeriodObj && focusPeriodObj.attributes && focusPeriodObj.attributes[selHdr] && focusPeriodObj.attributes[selHdr].byStore) {
        var bs = focusPeriodObj.attributes[selHdr].byStore;
        var matchKey = Object.keys(bs).find(function(k) {
          var ck = compactKey53(k);
          return ck === compactKey53(ctx.party) || ck === compactKey53(ctx.unit);
        });
        if (matchKey) attrMap = bs[matchKey];
      }
      if (attrMap) {
        Object.keys(attrMap).forEach(function(v) {
          var q = Math.round(Number(attrMap[v]) || 0);
          if (q > 0) { attrTotQ += q; attrEntries.push({ val: v, qty: q }); }
        });
        attrEntries.sort(function(a, b) { return b.qty - a.qty; });
      }
    }

    var dailyRows = (selLyM !== 'FULL_FY')
      ? extractUnitDailyRowsInPeriod53(brandDs[selLyM], (focusUnitRec ? focusUnitRec.party : ctx.party), ctx.unit)
      : [];

    var avgMonQty = activeLyMonthsCount > 0 ? Math.round(totLy.qty / activeLyMonthsCount) : 0;
    var avgMonVal = activeLyMonthsCount > 0 ? Math.round(totLy.net / activeLyMonthsCount) : 0;
    var fullLyDisPct = totLy.mrp > 0 ? ((totLy.disc / totLy.mrp) * 100).toFixed(2) + '%' : '0.00%';

    var fyOptsHtml = allFys.map(function(f) {
      return '<option value="' + esc53(f) + '"' + (f === lyFy ? ' selected' : '') + '>📂 FY ' + esc53(f) + (f === defaultLyFy ? ' (Last Year)' : '') + '</option>';
    }).join('');

    var monOptsHtml =
      '<option value="FULL_FY"' + (selLyM === 'FULL_FY' ? ' selected' : '') + '>📆 Full FY ' + esc53(lyFy) + '</option>' +
      lyMonths.map(function(m) {
        return '<option value="' + esc53(m) + '"' + (m === selLyM ? ' selected' : '') + '>📅 ' + esc53(m) + '</option>';
      }).join('');

    var hdrSelHtml = availHeaders.length > 0
      ? ('<select id="kritoBaLyHdrSelV1653" class="kly53-sel">' + availHeaders.map(function(h) {
          return '<option value="' + esc53(h) + '"' + (h === selHdr ? ' selected' : '') + '>📌 ' + esc53(h) + '</option>';
        }).join('') + '</select>')
      : '';

    var tableRowsHtml = rows12.map(function(r) {
      var isSel = (r.lmKey === selLyM);
      return '<tr class="' + (isSel ? 'is-sel' : '') + '" data-baly-mon="' + esc53(r.lmKey) + '">' +
        '<td>📅 ' + esc53(r.lmKey) + '</td>' +
        '<td style="color:#0369a1;font-weight:800;">' + fmtQ53(r.lq) + '</td>' +
        '<td style="color:#0f172a;font-weight:900;">' + fmtI53(r.ln) + '</td>' +
        '<td>' + fmtI53(r.lm) + '</td>' +
        '<td style="color:#b91c1c;">' + r.ldPct + '</td>' +
        '<td style="color:#64748b;">' + esc53(r.cmKey) + '</td>' +
        '<td>' + fmtQ53(r.cq) + '</td>' +
        '<td>' + fmtI53(r.cn) + '</td>' +
        '<td>' + growthHtml53(r.cn, r.ln) + '</td>' +
      '</tr>';
    }).join('');

    var attrHtml = attrEntries.length > 0
      ? ('<div class="kly53-pill-grid">' + attrEntries.map(function(a) {
          var pct = attrTotQ > 0 ? ((a.qty / attrTotQ) * 100).toFixed(1) : '0.0';
          return '<div class="kly53-pill"><span>' + esc53(a.val) + '</span><span><span class="q">' + fmtQ53(a.qty) + '</span> <span class="p">(' + pct + '%)</span></span></div>';
        }).join('') + '</div>')
      : '<div style="font-size:12px;color:#64748b;font-weight:700;padding:8px 0;">Is period ke liye category/header breakdown available nahi hai.</div>';

    var dailyHtml = '';
    if (selLyM !== 'FULL_FY') {
      if (dailyRows.length > 0) {
        var dTotQ = 0, dTotN = 0, dTotM = 0, dTotD = 0;
        var dBody = dailyRows.map(function(dr) {
          dTotQ += dr.qty; dTotN += dr.net; dTotM += dr.mrp; dTotD += dr.disc;
          var dp = dr.mrp > 0 ? ((dr.disc / dr.mrp) * 100).toFixed(1) + '%' : '0.0%';
          return '<tr><td>📅 ' + esc53(fmtIsoNice53(dr.iso)) + '</td><td style="color:#047857;font-weight:800;">' + fmtQ53(dr.qty) + '</td><td style="font-weight:900;">' + fmtI53(dr.net) + '</td><td>' + fmtI53(dr.mrp) + '</td><td style="color:#b91c1c;">' + dp + '</td></tr>';
        }).join('');
        var dTotDp = dTotM > 0 ? ((dTotD / dTotM) * 100).toFixed(2) + '%' : '0.00%';
        dailyHtml =
          '<div class="kly53-card">' +
            '<div class="kly53-card-title"><span>📆 Date-Wise LY Daily Sale — ' + esc53(selLyM) + ' (' + dailyRows.length + ' Active Days)</span></div>' +
            '<div class="kly53-tbl-wrap">' +
              '<table class="kly53-tbl" style="min-width:440px;">' +
                '<thead><tr><th>Date</th><th>LY Qty</th><th>LY Net Value</th><th>LY MRP</th><th>LY Dis %</th></tr></thead>' +
                '<tbody>' + dBody + '</tbody>' +
                '<tfoot><tr><td>TOTAL (' + dailyRows.length + ' Days)</td><td>' + fmtQ53(dTotQ) + '</td><td>' + fmtI53(dTotN) + '</td><td>' + fmtI53(dTotM) + '</td><td>' + dTotDp + '</td></tr></tfoot>' +
              '</table>' +
            '</div>' +
          '</div>';
      } else {
        dailyHtml = '<div class="kly53-card"><div class="kly53-card-title"><span>📆 Date-Wise LY Daily Sale — ' + esc53(selLyM) + '</span></div><div style="font-size:12px;color:#64748b;font-weight:700;">Is month ka date-wise LY record available nahi hai.</div></div>';
      }
    }

    container.innerHTML =
      '<div class="kly53-ctrl">' +
        '<div>' +
          '<div style="font-size:14.5px;font-weight:900;color:#0f172a;">📊 Last Year (LY) Complete Unit Report — ' + esc53(ctx.unit || ctx.party) + '</div>' +
          '<div style="font-size:11.5px;color:#475569;font-weight:700;margin-top:2px;">Brand: <b>' + esc53(ctx.brand) + '</b> • Party: <b>' + esc53(ctx.party) + '</b> • Click any month row below for Category &amp; Date-Wise LY details</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<select id="kritoBaLyFySelV1653" class="kly53-sel">' + fyOptsHtml + '</select>' +
          '<select id="kritoBaLyMonSelV1653" class="kly53-sel">' + monOptsHtml + '</select>' +
        '</div>' +
      '</div>' +

      '<div class="kly53-kpis">' +
        '<div class="kly53-kpi">' +
          '<div class="kl">📅 LY SELECTED MONTH (' + esc53(focusRow ? focusRow.lmKey : selLyM) + ')</div>' +
          '<div class="kv">' + fmtI53(focusRow ? focusRow.ln : 0) + '</div>' +
          '<div class="ks">' + fmtQ53(focusRow ? focusRow.lq : 0) + ' Pcs • MRP: ' + fmtI53(focusRow ? focusRow.lm : 0) + ' • Dis: ' + (focusRow ? focusRow.ldPct : '0.0%') + '</div>' +
        '</div>' +
        '<div class="kly53-kpi">' +
          '<div class="kl">📈 LY YTD (APR – ' + esc53(curMon3) + ' ' + esc53(lyFy) + ')</div>' +
          '<div class="kv" style="color:#34d399;">' + fmtI53(ytdLy.net) + '</div>' +
          '<div class="ks">' + fmtQ53(ytdLy.qty) + ' Pcs • CY YTD: ' + fmtI53(ytdCy.net) + ' ' + growthHtml53(ytdCy.net, ytdLy.net) + '</div>' +
        '</div>' +
        '<div class="kly53-kpi">' +
          '<div class="kl">🏆 LY FULL YEAR (FY ' + esc53(lyFy) + ')</div>' +
          '<div class="kv" style="color:#fbbf24;">' + fmtI53(totLy.net) + '</div>' +
          '<div class="ks">' + fmtQ53(totLy.qty) + ' Pcs • MRP: ' + fmtI53(totLy.mrp) + ' • Dis: ' + fullLyDisPct + '</div>' +
        '</div>' +
        '<div class="kly53-kpi">' +
          '<div class="kl">⭐ LY BEST MONTH &amp; AVG</div>' +
          '<div class="kv" style="color:#c084fc;">' + (bestM ? esc53(bestM.month) : '-') + '</div>' +
          '<div class="ks">' + (bestM ? (fmtI53(bestM.net) + ' (' + fmtQ53(bestM.qty) + ' Pcs)') : 'No Data') + ' • Avg: ' + fmtI53(avgMonVal) + '/m (' + fmtQ53(avgMonQty) + ')</div>' +
        '</div>' +
      '</div>' +

      '<div class="kly53-card">' +
        '<div class="kly53-card-title">' +
          '<span>📋 Month-Wise Complete LY Summary (FY ' + esc53(lyFy) + ' vs FY ' + esc53(cyFy) + ')</span>' +
          '<span style="font-size:11px;font-weight:700;color:#64748b;">Active LY Months: ' + activeLyMonthsCount + '/12</span>' +
        '</div>' +
        '<div class="kly53-tbl-wrap">' +
          '<table class="kly53-tbl">' +
            '<thead><tr><th>LY Month</th><th>LY Qty</th><th>LY Net Value</th><th>LY MRP</th><th>LY Dis %</th><th>CY Month</th><th>CY Qty</th><th>CY Net Value</th><th>Growth %</th></tr></thead>' +
            '<tbody>' + tableRowsHtml + '</tbody>' +
            '<tfoot><tr><td>FULL YEAR TOTAL</td><td>' + fmtQ53(totLy.qty) + '</td><td>' + fmtI53(totLy.net) + '</td><td>' + fmtI53(totLy.mrp) + '</td><td>' + fullLyDisPct + '</td><td>FY ' + esc53(cyFy) + '</td><td>' + fmtQ53(totCy.qty) + '</td><td>' + fmtI53(totCy.net) + '</td><td>' + growthHtml53(totCy.net, totLy.net) + '</td></tr></tfoot>' +
          '</table>' +
        '</div>' +
      '</div>' +

      '<div class="kly53-card">' +
        '<div class="kly53-card-title">' +
          '<span>🧩 Category / Header-Wise LY Breakdown — ' + esc53(selLyM === 'FULL_FY' ? ('FY ' + lyFy) : selLyM) + ' (Total: ' + fmtQ53(attrTotQ) + ' Pcs)</span>' +
          hdrSelHtml +
        '</div>' +
        attrHtml +
      '</div>' +

      dailyHtml;
  }

  function switchBaPortalTab53(tabName) {
    BA_LY_STATE.activeTab = (tabName === 'LY') ? 'LY' : 'MAIN';
    var isLy = (BA_LY_STATE.activeTab === 'LY');

    var b1 = document.getElementById('kritoBaTabMainBtnV1653');
    var b2 = document.getElementById('kritoBaTabLyBtnV1653');
    if (b1) b1.classList.toggle('is-active', !isLy);
    if (b2) b2.classList.toggle('is-active', isLy);

    BA_LY_STATE.mainSiblings.forEach(function(el) {
      if (el) el.classList.toggle('kba-hidden-by-ly53', isLy);
    });

    renderBaLyView53();
  }

  function mountBaPortalTabs53() {
    if (document.getElementById('kritoBaTabsBarV1653')) return true;

    var kpiRow = null;
    var divs = document.querySelectorAll('div');
    for (var i = divs.length - 1; i >= 0; i--) {
      var el = divs[i];
      var kids = el.children;
      if (kids.length >= 3 && kids.length <= 5) {
        var t0 = (kids[0].textContent || '').toUpperCase();
        var tAll = (el.textContent || '').toUpperCase();
        if (t0.indexOf('DAY SALE') !== -1 && tAll.indexOf('MTD SALE') !== -1 && tAll.indexOf('LIVE SOH') !== -1) {
          kpiRow = el;
          break;
        }
      }
    }
    if (!kpiRow || !kpiRow.parentElement) return false;

    var parent = kpiRow.parentElement;

    var siblings = [];
    var cur = kpiRow;
    while (cur) {
      if (cur.id !== 'kritoBaTabsBarV1653' && cur.id !== 'kritoBaLyViewV1653') {
        siblings.push(cur);
      }
      cur = cur.nextElementSibling;
    }
    BA_LY_STATE.mainSiblings = siblings;

    var tabBar = document.createElement('div');
    tabBar.id = 'kritoBaTabsBarV1653';
    tabBar.innerHTML =
      '<button type="button" id="kritoBaTabMainBtnV1653" class="kba-tab-btn-v1653 is-active">📝 Daily Sale &amp; WhatsApp</button>' +
      '<button type="button" id="kritoBaTabLyBtnV1653" class="kba-tab-btn-v1653 is-ly">📊 LY Data (Unit Full Details)</button>';

    var lyView = document.createElement('div');
    lyView.id = 'kritoBaLyViewV1653';

    parent.insertBefore(tabBar, kpiRow);
    parent.insertBefore(lyView, kpiRow);
    return true;
  }

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#kritoBaTabMainBtnV1653')) {
      ev.preventDefault(); ev.stopPropagation();
      switchBaPortalTab53('MAIN');
      return;
    }
    if (t.closest('#kritoBaTabLyBtnV1653')) {
      ev.preventDefault(); ev.stopPropagation();
      switchBaPortalTab53('LY');
      return;
    }
    var monRow = t.closest('tr[data-baly-mon]');
    if (monRow) {
      BA_LY_STATE.selectedLyMonth = monRow.getAttribute('data-baly-mon') || '';
      renderBaLyView53();
    }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoBaLyFySelV1653') {
      BA_LY_STATE.selectedLyFy = el.value || '';
      BA_LY_STATE.selectedLyMonth = '';
      renderBaLyView53();
    } else if (el.id === 'kritoBaLyMonSelV1653') {
      BA_LY_STATE.selectedLyMonth = el.value || '';
      renderBaLyView53();
    } else if (el.id === 'kritoBaLyHdrSelV1653') {
      BA_LY_STATE.selectedHeader = el.value || '';
      renderBaLyView53();
    }
  }, true);

  var baBootTries = 0;
  var baBootTimer = setInterval(function() {
    baBootTries++;
    if (mountBaPortalTabs53() || baBootTries > 40) {
      clearInterval(baBootTimer);
    }
  }, 200);

})();

/* ===== BLOCK S037_upgradeBaBoxLayoutCsvDownloadAndSmoothBaLyTabV1654 ===== */
(function upgradeBaBoxLayoutCsvDownloadAndSmoothBaLyTabV1654() {

  if (window._kritoV1654LiveInstalled) return;
  window._kritoV1654LiveInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  var IS_BA_PORTAL = (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name'));

  var FY_MON_ORDER = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR'];
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var NUM_MON = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc54(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp54(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
  }
  function compactKey54(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  }
  function canonBrand54(s) {
    var u = normUp54(s);
    if (!u) return '';
    if (u === 'FM' || u.indexOf('FLYING') !== -1) return 'FLYING MACHINE';
    if (u === 'ARW' || u.indexOf('ARROW') !== -1) return 'ARROW';
    if (u === 'BS' || u.indexOf('BEN') !== -1) return 'BENSHERMAN';
    return u;
  }
  function toNum54(v) {
    if (typeof v === 'number') return isFinite(v) ? v : 0;
    var n = parseFloat(String(v == null ? '0' : v).replace(/[₹,%\s]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmtQ54(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function fmtI54(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function getCalMonthKey54(dt) {
    var d = dt || new Date();
    return NUM_MON[d.getMonth() + 1] + '-' + d.getFullYear();
  }
  function getIsoDate54(dt) {
    var d = dt || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function fmtIsoNice54(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return iso || '';
    return m[3] + ' ' + (SHORT_MON[parseInt(m[2], 10)] || m[2]) + ' ' + m[1];
  }
  function parseAnyDateIso54(raw) {
    if (raw === null || raw === undefined || raw === '') return '';
    if (typeof raw === 'object' && typeof raw.toDate === 'function') return getIsoDate54(raw.toDate());
    if (typeof raw === 'number' && raw > 1000000000000) return getIsoDate54(new Date(raw));
    var s = String(raw).trim();
    var mIso = s.match(/(\d{4})[-\/\.](\d{1,2})[-\/\.](\d{1,2})/);
    if (mIso) {
      var mo = parseInt(mIso[2], 10), dy = parseInt(mIso[3], 10);
      if (mo >= 1 && mo <= 12 && dy >= 1 && dy <= 31) return mIso[1] + '-' + pad2(mo) + '-' + pad2(dy);
    }
    var mDmy = s.match(/(\d{1,2})[-\/\.](\d{1,2})[-\/\.](\d{2,4})/);
    if (mDmy) {
      var y = parseInt(mDmy[3], 10); if (y < 100) y += 2000;
      var mo2 = parseInt(mDmy[2], 10), dy2 = parseInt(mDmy[1], 10);
      if (mo2 >= 1 && mo2 <= 12 && dy2 >= 1 && dy2 <= 31) return y + '-' + pad2(mo2) + '-' + pad2(dy2);
    }
    return '';
  }
  function parseMonthKeyFromAny54(raw, fallbackIso) {
    var s = String(raw || '').trim().toUpperCase();
    if (/^[A-Z]{3}-\d{4}$/.test(s) && MON_NUM[s.slice(0, 3)]) return s;
    var m1 = s.match(/^([A-Z]{3})[-\/\s_]+(\d{2,4})$/);
    if (m1 && MON_NUM[m1[1]]) {
      var y1 = parseInt(m1[2], 10); if (y1 < 100) y1 += 2000;
      return m1[1] + '-' + y1;
    }
    var mYm = s.match(/^(\d{4})[-\/](\d{1,2})$/);
    if (mYm) {
      var mi = parseInt(mYm[2], 10);
      if (mi >= 1 && mi <= 12) return NUM_MON[mi] + '-' + mYm[1];
    }
    var iso = fallbackIso || parseAnyDateIso54(raw);
    if (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso)) {
      var mi2 = parseInt(iso.slice(5, 7), 10);
      if (mi2 >= 1 && mi2 <= 12) return NUM_MON[mi2] + '-' + iso.slice(0, 4);
    }
    return '';
  }
  function monthToFy54(mKey) {
    var m = String(mKey || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m) return '';
    var y = parseInt(m[2], 10);
    var sy = (m[1] === 'JAN' || m[1] === 'FEB' || m[1] === 'MAR') ? (y - 1) : y;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftFy54(fyKey, delta) {
    var m = String(fyKey || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return '';
    var sy = parseInt(m[1], 10) + delta;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function getMonthsForFy54(fyKey) {
    var m = String(fyKey || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return [];
    var sy = parseInt(m[1], 10);
    return FY_MON_ORDER.map(function(mon) {
      var yr = (mon === 'JAN' || mon === 'FEB' || mon === 'MAR') ? (sy + 1) : sy;
      return mon + '-' + yr;
    });
  }
  function sortMonthsDesc54(arr) {
    return (arr || []).slice().sort(function(a, b) {
      var ma = String(a).match(/^([A-Z]{3})-(\d{4})$/);
      var mb = String(b).match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
  }
  function csvCell54(v) {
    var s = String(v == null ? '' : v);
    if (s.indexOf('"') !== -1 || s.indexOf(',') !== -1 || s.indexOf('\n') !== -1 || s.indexOf('\r') !== -1) {
      return '"' + s.split('"').join('""') + '"';
    }
    return s;
  }
  function triggerCsvDownload54(filename, headers, rows) {
    var lines = [headers.map(csvCell54).join(',')];
    for (var i = 0; i < rows.length; i++) {
      lines.push(rows[i].map(csvCell54).join(','));
    }
    var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function() {
      try { a.remove(); URL.revokeObjectURL(url); } catch (e) {}
    }, 300);
  }

  // =========================================================================
  // AUTO-DISCOVER EXACT BA FIRESTORE COLLECTION USED BY THIS live.html
  // =========================================================================
  function discoverBaCollectionsInPage54() {
    var found = [];
    var seen = new Set();
    function addCol(name) {
      var c = String(name || '').trim();
      if (!c || c.length < 3 || c.length > 60) return;
      if (c === 'krito_link_logs') return;
      if (!seen.has(c)) { seen.add(c); found.push(c); }
    }
    try {
      var scripts = document.querySelectorAll('script');
      for (var i = 0; i < scripts.length; i++) {
        var txt = scripts[i].textContent || '';
        if (txt.indexOf('upgradeBaBoxLayoutCsvDownloadAndSmoothBaLyTabV1654') !== -1) continue;
        if (txt.indexOf('installBaStaffSummaryBoxAndBaPortalLyTabV1653') !== -1) continue;
        if (txt.toLowerCase().indexOf('ba') === -1 && txt.toLowerCase().indexOf('soh') === -1) continue;
        var re1 = /\.collection\(\s*['"]([a-zA-Z0-9_\-]+)['"]\s*\)/g;
        var m1;
        while ((m1 = re1.exec(txt)) !== null) {
          if (/ba|staff|sale|portal|unit|daily/i.test(m1[1])) addCol(m1[1]);
        }
        var re2 = /\/documents\/([a-zA-Z0-9_\-]+)/g;
        var m2;
        while ((m2 = re2.exec(txt)) !== null) {
          if (/ba|staff|sale|portal|unit|daily/i.test(m2[1])) addCol(m2[1]);
        }
        var re3 = /['"](krito_[a-zA-Z0-9_]*ba[a-zA-Z0-9_]*)['"]/gi;
        var m3;
        while ((m3 = re3.exec(txt)) !== null) addCol(m3[1]);
      }
    } catch (e) {}

    ['krito_ba_sales', 'krito_ba_daily_sales', 'krito_ba_portal_sales', 'krito_ba_entries', 'krito_ba_reports', 'krito_staff_sales'].forEach(addCol);
    return found;
  }

  function decodeFirestoreRestVal54(v) {
    if (!v || typeof v !== 'object') return null;
    if ('stringValue' in v) return v.stringValue;
    if ('integerValue' in v) return Number(v.integerValue);
    if ('doubleValue' in v) return Number(v.doubleValue);
    if ('booleanValue' in v) return !!v.booleanValue;
    if ('timestampValue' in v) return v.timestampValue;
    if ('nullValue' in v) return null;
    if ('arrayValue' in v) return Array.isArray(v.arrayValue.values) ? v.arrayValue.values.map(decodeFirestoreRestVal54) : [];
    if ('mapValue' in v) {
      var o = {};
      var f = v.mapValue.fields || {};
      Object.keys(f).forEach(function(k) { o[k] = decodeFirestoreRestVal54(f[k]); });
      return o;
    }
    return null;
  }

  function decodeFirestoreRestDoc54(doc) {
    var out = {};
    var fields = (doc && doc.fields) ? doc.fields : {};
    Object.keys(fields).forEach(function(k) { out[k] = decodeFirestoreRestVal54(fields[k]); });
    if (doc && doc.name) out._docId = String(doc.name).split('/').pop();
    return out;
  }

  function formatCompSummary54(comp) {
    if (!comp) return '';
    if (typeof comp === 'string') return comp;
    if (Array.isArray(comp)) {
      return comp.map(function(c) {
        if (!c) return '';
        if (typeof c === 'string') return c;
        return (c.brand || c.name || '') + ':' + (c.val || c.value || c.sale || '');
      }).filter(Boolean).join(' | ');
    }
    if (typeof comp === 'object') {
      return Object.keys(comp).map(function(k) {
        return comp[k] ? (k + ':' + comp[k]) : '';
      }).filter(Boolean).join(' | ');
    }
    return '';
  }

  function normalizeBaDocToRichEntries54(docId, d) {
    var list = [];
    if (!d || typeof d !== 'object') return list;

    var baseBrand = canonBrand54(d.brand || d.Brand || d.BRAND || '');
    var baseParty = normUp54(d.party || d.Party || d.partyName || d.customerName || '');
    var baseUnit  = normUp54(d.unit || d.unitName || d.unit_name || d.store || d.storeName || d.customerNameActive || baseParty);
    var baseMgr   = String(d.manager || d.cluster || d.clusterManager || d.asm || '').trim();
    var baseStaff = String(d.staffName || d.staff || d.baName || d.name || '').trim();
    var baseEmp   = String(d.empCode || d.emp_code || d.employeeCode || '').trim();

    function pushEntry(obj, fallbackDateKey) {
      if (!obj || typeof obj !== 'object') return;
      var br = canonBrand54(obj.brand || obj.Brand || baseBrand);
      var pt = normUp54(obj.party || obj.Party || obj.partyName || baseParty);
      var un = normUp54(obj.unit || obj.unitName || obj.unit_name || obj.store || obj.storeName || baseUnit || pt);
      var mg = String(obj.manager || obj.cluster || obj.clusterManager || baseMgr || '').trim();
      var stf = String(obj.staffName || obj.staff || obj.baName || obj.name || baseStaff || '').trim();
      var emp = String(obj.empCode || obj.emp_code || obj.employeeCode || baseEmp || '').trim();

      var iso = parseAnyDateIso54(
        obj.dateIso || obj.dateKey || obj.saleDate || obj.sale_date || obj.date || obj.dateStr || obj.entryDate || fallbackDateKey || docId || ''
      );
      var mKey = parseMonthKeyFromAny54(obj.monthKey || obj.month || obj.Month || '', iso);
      if (!mKey && !iso) return;

      var dQty  = toNum54(obj.dayQty !== undefined ? obj.dayQty : (obj.day_qty !== undefined ? obj.day_qty : (obj.todayQty !== undefined ? obj.todayQty : (obj.baQty !== undefined ? obj.baQty : (obj.qty !== undefined ? obj.qty : obj.pcs)))));
      var dSale = toNum54(obj.daySale !== undefined ? obj.daySale : (obj.day_sale !== undefined ? obj.day_sale : (obj.todaySale !== undefined ? obj.todaySale : (obj.baSale !== undefined ? obj.baSale : (obj.baVal !== undefined ? obj.baVal : (obj.sale !== undefined ? obj.sale : (obj.value !== undefined ? obj.value : obj.amount)))))));
      var mQty  = toNum54(obj.mtdQty !== undefined ? obj.mtdQty : (obj.mtd_qty !== undefined ? obj.mtd_qty : (obj.monthQty !== undefined ? obj.monthQty : 0)));
      var mSale = toNum54(obj.mtdSale !== undefined ? obj.mtdSale : (obj.mtd_sale !== undefined ? obj.mtd_sale : (obj.mtdVal !== undefined ? obj.mtdVal : (obj.monthSale !== undefined ? obj.monthSale : (obj.monthVal !== undefined ? obj.monthVal : 0)))));
      var yQty  = toNum54(obj.ytdQty !== undefined ? obj.ytdQty : (obj.ytd_qty !== undefined ? obj.ytd_qty : 0));
      var ySale = toNum54(obj.ytdSale !== undefined ? obj.ytdSale : (obj.ytd_sale !== undefined ? obj.ytd_sale : 0));
      var openSoh  = toNum54(obj.openingSoh !== undefined ? obj.openingSoh : (obj.openSoh !== undefined ? obj.openSoh : (obj.manualSoh !== undefined ? obj.manualSoh : 0)));
      var closeSoh = toNum54(obj.closingSoh !== undefined ? obj.closingSoh : (obj.closeSoh !== undefined ? obj.closeSoh : (obj.soh !== undefined ? obj.soh : (obj.liveSoh !== undefined ? obj.liveSoh : 0))));
      var mTgt  = toNum54(obj.monthTarget !== undefined ? obj.monthTarget : (obj.target !== undefined ? obj.target : 0));
      var lyS   = toNum54(obj.lySale !== undefined ? obj.lySale : (obj.ly_sale !== undefined ? obj.ly_sale : 0));
      var comp  = formatCompSummary54(obj.competition || obj.comp || obj.competitors || d.competition);
      var ts = Number(obj.updatedAtMs || obj.savedAtMs || obj.updatedAt || obj.ts || d.updatedAtMs || 0) || 0;

      list.push({
        docId: docId || '',
        brand: br,
        party: pt,
        unit: un || pt || docId || 'UNIT',
        manager: mg,
        staffName: stf,
        empCode: emp,
        dateIso: iso,
        monthKey: mKey,
        dayQty: dQty,
        daySale: dSale,
        mtdQty: mQty,
        mtdSale: mSale,
        ytdQty: yQty,
        ytdSale: ySale,
        openingSoh: openSoh,
        closingSoh: closeSoh,
        monthTarget: mTgt,
        lySale: lyS,
        competition: comp,
        ts: ts
      });
    }

    var nestedMap = d.dailyEntries || d.entries || d.days || d.dates || d.dailySales || d.salesByDate || d.byDate || d.daily;
    if (nestedMap && typeof nestedMap === 'object' && !Array.isArray(nestedMap)) {
      Object.keys(nestedMap).forEach(function(dk) { pushEntry(nestedMap[dk], dk); });
    } else if (Array.isArray(d.dailyEntries || d.entries || d.records || d.history)) {
      var arr = d.dailyEntries || d.entries || d.records || d.history;
      for (var i = 0; i < arr.length; i++) pushEntry(arr[i], '');
    }

    if (list.length === 0) {
      var topDateKeys = Object.keys(d).filter(function(k) { return /^\d{4}-\d{2}-\d{2}$/.test(k) || /^\d{2}-\d{2}-\d{4}$/.test(k); });
      if (topDateKeys.length > 0) {
        topDateKeys.forEach(function(dk) { pushEntry(d[dk], dk); });
      }
    }

    if (list.length === 0) pushEntry(d, '');
    return list;
  }

  async function fetchAllBaEntriesRich54() {
    var cols = discoverBaCollectionsInPage54();
    var fetchedRaw = [];

    if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0 && typeof firebase.firestore === 'function') {
      var db = firebase.firestore();
      for (var c = 0; c < cols.length; c++) {
        try {
          var snap = await db.collection(cols[c]).get();
          if (snap && snap.size > 0) {
            snap.forEach(function(doc) { fetchedRaw.push({ id: doc.id, data: doc.data() || {} }); });
            break;
          }
        } catch (e1) {}
      }
    }

    if (fetchedRaw.length === 0) {
      for (var c2 = 0; c2 < cols.length; c2++) {
        try {
          var baseUrl = 'https://firestore.googleapis.com/v1/projects/krito-8feb5/databases/(default)/documents/' + cols[c2];
          var pageToken = '';
          var safety = 0;
          while (safety < 8) {
            safety++;
            var url = baseUrl + '?pageSize=500' + (pageToken ? ('&pageToken=' + encodeURIComponent(pageToken)) : '') + '&_cb=' + Date.now();
            var res = await fetch(url, { cache: 'no-store' });
            if (!res.ok) break;
            var j = await res.json();
            var docs = Array.isArray(j.documents) ? j.documents : [];
            for (var di = 0; di < docs.length; di++) {
              var dec = decodeFirestoreRestDoc54(docs[di]);
              fetchedRaw.push({ id: dec._docId || ('doc_' + di), data: dec });
            }
            if (j.nextPageToken) pageToken = j.nextPageToken;
            else break;
          }
          if (fetchedRaw.length > 0) break;
        } catch (e2) {}
      }
    }

    var all = [];
    for (var i = 0; i < fetchedRaw.length; i++) {
      var recs = normalizeBaDocToRichEntries54(fetchedRaw[i].id, fetchedRaw[i].data);
      for (var r = 0; r < recs.length; r++) all.push(recs[r]);
    }
    return all;
  }

  function exportEntriesToCsv54(entries, filePrefix) {
    if (!entries || entries.length === 0) {
      alert('⚠️ Is filter mein abhi koi BA filled entry nahi mili!');
      return;
    }
    var sorted = entries.slice().sort(function(a, b) {
      return String(b.dateIso || '').localeCompare(String(a.dateIso || '')) || String(a.unit || '').localeCompare(String(b.unit || ''));
    });
    var headers = [
      'Date', 'Month', 'Brand', 'Cluster Manager', 'Party', 'Store / Unit',
      'Staff Name', 'Emp Code', 'Day Qty', 'Day Sale (INR)',
      'MTD Qty', 'MTD Sale (INR)', 'YTD Qty', 'YTD Sale (INR)',
      'Opening SOH', 'Closing SOH', 'Month Target (INR)', 'LY Sale (INR)', 'Competition'
    ];
    var rows = sorted.map(function(e) {
      return [
        e.dateIso || '', e.monthKey || '', e.brand || '', e.resolvedMgr || e.manager || '',
        e.party || '', e.unit || '', e.staffName || '', e.empCode || '',
        Math.round(e.dayQty || 0), Math.round(e.daySale || 0),
        Math.round(e.mtdQty || 0), Math.round(e.mtdSale || 0),
        Math.round(e.ytdQty || 0), Math.round(e.ytdSale || 0),
        Math.round(e.openingSoh || 0), Math.round(e.closingSoh || 0),
        Math.round(e.monthTarget || 0), Math.round(e.lySale || 0),
        e.competition || ''
      ];
    });
    var safe = String(filePrefix || 'BA_Staff_Data').replace(/[^a-zA-Z0-9_\-]+/g, '_');
    triggerCsvDownload54(safe + '_' + getIsoDate54(new Date()) + '.csv', headers, rows);
  }

  // =========================================================================
  // PART 1: MAIN LIVE LINK — SINGLE CLEAN BA BOX (REMOVE RED-CROSSED PANEL,
  //         MOVE MONTH DROPDOWN TO RED BOX SPOT, ADD BA CSV DOWNLOAD)
  // =========================================================================
  if (!IS_BA_PORTAL) {
    var cssMain54 = [
      '#kritoBaSummaryBoxV1653 .kba53-grid{grid-template-columns:1fr !important;}',
      '.kba54-head-mid{display:inline-flex;align-items:center;gap:7px;flex-wrap:wrap;}',
      '.kba54-csvbtn{padding:5px 11px;border-radius:8px;border:1.5px solid #10b981;background:linear-gradient(135deg,#059669,#10b981);color:#ffffff;font-size:11px;font-weight:900;cursor:pointer;height:32px;box-sizing:border-box;display:inline-flex;align-items:center;gap:5px;white-space:nowrap;}',
      '.kba54-csvbtn:hover{background:#047857;border-color:#6ee7b7;}'
    ].join('\n');
    var stMain54 = document.createElement('style');
    stMain54.id = 'kritoV1654MainCss';
    stMain54.textContent = cssMain54;
    document.head.appendChild(stMain54);

    var BA54 = {
      cluster: 'ALL',
      month: getCalMonthKey54(new Date()),
      entries: [],
      loading: false,
      lastSyncTxt: ''
    };
    window._kritoBaBoxV1654State = BA54;

    function buildBrandManagerLookup54(brand) {
      var unitToMgr = {}, partyToMgr = {}, mgrDisplayMap = {};
      function regMgr(m) {
        var clean = String(m || '').trim();
        if (!clean) return '';
        var up = normUp54(clean);
        if (!mgrDisplayMap[up]) mgrDisplayMap[up] = clean;
        return mgrDisplayMap[up];
      }
      try {
        if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
          var dsList = [];
          if (LIVE_PAYLOAD.datasets) {
            ['TERTIARY', 'STOCK', 'SELL_OUT', 'TARGET_SHEET'].forEach(function(tk) {
              if (LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][brand]) dsList.push(LIVE_PAYLOAD.datasets[tk][brand]);
            });
          }
          if (LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brand]) dsList.push(LIVE_PAYLOAD.brands[brand]);
          dsList.forEach(function(bObj) {
            Object.keys(bObj).forEach(function(pk) {
              var pObj = bObj[pk];
              if (!pObj) return;
              if (Array.isArray(pObj.managers)) pObj.managers.forEach(function(m) { if (m && m.manager) regMgr(m.manager); });
              if (Array.isArray(pObj.stores)) {
                pObj.stores.forEach(function(s) {
                  if (!s) return;
                  var mName = regMgr(s.manager || 'Unassigned');
                  if (s.party) { partyToMgr[normUp54(s.party)] = mName; partyToMgr[compactKey54(s.party)] = mName; }
                  if (Array.isArray(s.subStores)) {
                    s.subStores.forEach(function(sub) {
                      if (sub && sub.store) {
                        var sm = regMgr(sub.manager || s.manager || 'Unassigned');
                        unitToMgr[normUp54(sub.store)] = sm;
                        unitToMgr[compactKey54(sub.store)] = sm;
                      }
                    });
                  }
                });
              }
            });
          });
        }
      } catch (e) {}
      return { unitToMgr: unitToMgr, partyToMgr: partyToMgr, mgrDisplayMap: mgrDisplayMap, regMgr: regMgr };
    }

    function getFilteredBrandEntries54() {
      var brand = canonBrand54(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW') || 'ARROW';
      var lookup = buildBrandManagerLookup54(brand);
      var availMonthsSet = new Set();
      var curCalMonth = getCalMonthKey54(new Date());
      availMonthsSet.add(curCalMonth);

      try {
        if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && Array.isArray(LIVE_PAYLOAD.allMonths)) {
          LIVE_PAYLOAD.allMonths.forEach(function(m) {
            if (/^[A-Z]{3}-\d{4}$/.test(String(m || ''))) availMonthsSet.add(m);
          });
        }
      } catch (e) {}

      var brandEntries = [];
      for (var i = 0; i < BA54.entries.length; i++) {
        var e = BA54.entries[i];
        if (!e) continue;
        if (e.brand && e.brand !== brand) continue;
        var resolvedMgr = e.manager
          || lookup.unitToMgr[normUp54(e.unit)]
          || lookup.unitToMgr[compactKey54(e.unit)]
          || lookup.partyToMgr[normUp54(e.party)]
          || lookup.partyToMgr[compactKey54(e.party)]
          || 'Unassigned';
        resolvedMgr = lookup.regMgr(resolvedMgr) || 'Unassigned';
        if (e.monthKey) availMonthsSet.add(e.monthKey);
        brandEntries.push(Object.assign({}, e, { resolvedMgr: resolvedMgr }));
      }

      var clusterList = Object.values(lookup.mgrDisplayMap).sort(function(a, b) { return a.localeCompare(b); });
      var selClusterUp = normUp54(BA54.cluster);
      if (selClusterUp !== 'ALL' && !lookup.mgrDisplayMap[selClusterUp]) {
        BA54.cluster = 'ALL';
        selClusterUp = 'ALL';
      }
      var filtered = (selClusterUp === 'ALL')
        ? brandEntries
        : brandEntries.filter(function(x) { return normUp54(x.resolvedMgr) === selClusterUp; });

      var byUnitDate = {};
      for (var j = 0; j < filtered.length; j++) {
        var rec = filtered[j];
        var uKey = compactKey54(rec.unit || rec.party || rec.docId);
        var dKey = rec.dateIso || ('M:' + rec.monthKey);
        var combo = uKey + '||' + dKey;
        if (!byUnitDate[combo] || rec.ts >= byUnitDate[combo].ts) {
          byUnitDate[combo] = Object.assign({}, rec, { uKey: uKey });
        }
      }

      return {
        brand: brand,
        curCalMonth: curCalMonth,
        clusterList: clusterList,
        selClusterUp: selClusterUp,
        sortedMonths: sortMonthsDesc54(Array.from(availMonthsSet)),
        availMonthsSet: availMonthsSet,
        cleanEntries: Object.values(byUnitDate)
      };
    }

    function renderSingleCleanBaBox54() {
      var box = document.getElementById('kritoBaSummaryBoxV1653');
      if (!box) return;

      var info = getFilteredBrandEntries54();
      if (!BA54.month || !info.availMonthsSet.has(BA54.month)) BA54.month = info.curCalMonth;
      var selMonth = BA54.month;

      var yestDt = new Date();
      yestDt.setDate(yestDt.getDate() - 1);
      var yestIso = getIsoDate54(yestDt);
      var yestNice = fmtIsoNice54(yestIso);

      var yestBaQty = 0, yestBaVal = 0, yestUnitsSet = new Set();
      var monUnits = {};

      for (var i = 0; i < info.cleanEntries.length; i++) {
        var ce = info.cleanEntries[i];
        if (ce.dateIso === yestIso) {
          yestBaQty += ce.dayQty;
          yestBaVal += ce.daySale;
          yestUnitsSet.add(ce.uKey);
        }
        if (ce.monthKey === selMonth) {
          var um = monUnits[ce.uKey];
          if (!um) { um = { sumQ: 0, sumV: 0, latestIso: '', latestMtdQ: 0, latestMtdV: 0 }; monUnits[ce.uKey] = um; }
          um.sumQ += ce.dayQty;
          um.sumV += ce.daySale;
          if ((ce.mtdQty > 0 || ce.mtdSale > 0) && ce.dateIso >= um.latestIso) {
            um.latestIso = ce.dateIso;
            um.latestMtdQ = ce.mtdQty;
            um.latestMtdV = ce.mtdSale;
          }
        }
      }

      var monthQty = 0, monthVal = 0;
      var monUnitsCount = Object.keys(monUnits).length;
      Object.values(monUnits).forEach(function(um) {
        monthQty += (um.latestMtdQ > 0 ? um.latestMtdQ : um.sumQ);
        monthVal += (um.latestMtdV > 0 ? um.latestMtdV : um.sumV);
      });

      var clusterOptsHtml =
        '<option value="ALL"' + (info.selClusterUp === 'ALL' ? ' selected' : '') + '>👥 All Cluster Managers (' + info.clusterList.length + ')</option>' +
        info.clusterList.map(function(m) {
          return '<option value="' + esc54(m) + '"' + (info.selClusterUp === normUp54(m) ? ' selected' : '') + '>👨‍💼 ' + esc54(m) + '</option>';
        }).join('');

      var monthOptsHtml = info.sortedMonths.map(function(m) {
        return '<option value="' + esc54(m) + '"' + (selMonth === m ? ' selected' : '') + '>📅 ' + esc54(m) + (m === info.curCalMonth ? ' (Current)' : '') + '</option>';
      }).join('');

      var syncStatusText = BA54.loading
        ? '⏳ Syncing BA...'
        : ('🟢 BA Live' + (BA54.lastSyncTxt ? (' • ' + BA54.lastSyncTxt) : ''));

      box.setAttribute('data-v1654-clean', '1');
      box.innerHTML =
        '<div class="kba53-head">' +
          '<div class="kba53-title">' +
            '<span>🧑‍💼 BA STAFF LIVE DATA — ' + esc54(info.brand) + '</span>' +
            '<span class="kba53-live-pill">' + esc54(syncStatusText) + '</span>' +
          '</div>' +
          '<div class="kba53-controls">' +
            '<select id="kritoBaBoxClusterSelV1654" class="kba53-sel" title="Filter BA Staff Data by Cluster Manager">' + clusterOptsHtml + '</select>' +
            '<button type="button" id="kritoBaBoxRefreshBtnV1654" class="kba53-refbtn" title="Refresh Live BA Staff Data">🔄 Refresh BA</button>' +
            '<button type="button" id="kritoBaBoxCsvBtnV1654" class="kba54-csvbtn" title="Download BA Filled Entries as CSV">📥 BA CSV</button>' +
          '</div>' +
        '</div>' +
        '<div class="kba53-grid">' +
          '<div class="kba53-panel">' +
            '<div class="kba53-panel-head">' +
              '<span class="kba53-panel-title">📅 YESTERDAY DATE (' + esc54(yestNice) + ')</span>' +
              '<div class="kba54-head-mid">' +
                '<span class="kba53-panel-title">📆 MONTH :-</span>' +
                '<select id="kritoBaBoxMonthSelV1654" class="kba53-sel is-month" title="Select Month (Default: Current Month)">' + monthOptsHtml + '</select>' +
                '<span class="kba53-sub-badge">' + yestUnitsSet.size + ' Yesterday • ' + monUnitsCount + ' Month Unit(s)</span>' +
              '</div>' +
            '</div>' +
            '<div class="kba53-metrics">' +
              '<div class="kba53-metric-grp">' +
                '<div class="kba53-row"><span class="kba53-lbl">BA QTY :-</span><span class="kba53-val is-qty">' + fmtQ54(yestBaQty) + '</span></div>' +
                '<div class="kba53-row"><span class="kba53-lbl">BA VALUE :-</span><span class="kba53-val is-inr">' + fmtI54(yestBaVal) + '</span></div>' +
              '</div>' +
              '<div class="kba53-metric-grp">' +
                '<div class="kba53-row"><span class="kba53-lbl">MONTH QTY :-</span><span class="kba53-val is-mqty">' + fmtQ54(monthQty) + '</span></div>' +
                '<div class="kba53-row"><span class="kba53-lbl">MONTH VALUE :-</span><span class="kba53-val is-minr">' + fmtI54(monthVal) + '</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    function mountCsvBtnInBaLinksModal54() {
      var btns = document.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (b.offsetParent === null) continue;
        if ((b.textContent || '').indexOf('Refresh BA Data') !== -1 && b.parentElement) {
          if (!b.parentElement.querySelector('#kritoBaModalCsvBtnV1654')) {
            var cb = document.createElement('button');
            cb.type = 'button';
            cb.id = 'kritoBaModalCsvBtnV1654';
            cb.className = 'kba54-csvbtn';
            cb.style.marginLeft = '6px';
            cb.innerHTML = '📥 Download BA CSV';
            cb.title = 'Download all BA Staff filled entries as CSV';
            b.insertAdjacentElement('afterend', cb);
          }
          break;
        }
      }
    }

    async function refreshBa54(silent) {
      if (BA54.loading) return;
      BA54.loading = true;
      if (!silent) renderSingleCleanBaBox54();
      try {
        BA54.entries = await fetchAllBaEntriesRich54();
        BA54.lastSyncTxt = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
      } catch (e) {} finally {
        BA54.loading = false;
        renderSingleCleanBaBox54();
      }
    }

    async function downloadMainBaCsv54() {
      if (BA54.entries.length === 0) await refreshBa54(true);
      var info = getFilteredBrandEntries54();
      var selMonth = BA54.month || info.curCalMonth;
      var list = info.cleanEntries.filter(function(e) { return !selMonth || e.monthKey === selMonth; });
      if (list.length === 0) list = info.cleanEntries;
      exportEntriesToCsv54(list, 'BA_Staff_' + info.brand + '_' + selMonth);
    }

    window.addEventListener('change', function(ev) {
      var el = ev.target;
      if (!el) return;
      if (el.id === 'kritoBaBoxClusterSelV1654') {
        ev.stopPropagation();
        BA54.cluster = el.value || 'ALL';
        renderSingleCleanBaBox54();
      } else if (el.id === 'kritoBaBoxMonthSelV1654') {
        ev.stopPropagation();
        BA54.month = el.value || getCalMonthKey54(new Date());
        renderSingleCleanBaBox54();
      }
    }, true);

    window.addEventListener('click', function(ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest('#kritoBaBoxRefreshBtnV1654')) {
        ev.preventDefault(); ev.stopPropagation();
        refreshBa54(false);
        return;
      }
      if (t.closest('#kritoBaBoxCsvBtnV1654') || t.closest('#kritoBaModalCsvBtnV1654')) {
        ev.preventDefault(); ev.stopPropagation();
        downloadMainBaCsv54();
        return;
      }
      setTimeout(mountCsvBtnInBaLinksModal54, 150);
    }, true);

    var mainObs54 = new MutationObserver(function() {
      var box = document.getElementById('kritoBaSummaryBoxV1653');
      if (box && !box.querySelector('#kritoBaBoxMonthSelV1654')) {
        renderSingleCleanBaBox54();
      }
      mountCsvBtnInBaLinksModal54();
    });
    mainObs54.observe(document.body, { childList: true, subtree: true });

    ['renderApp', 'runAllV1648', 'applyHeroHeaderConnectedLyV1649', 'runAllV1650'].forEach(function(fn) {
      if (typeof window[fn] === 'function' && !window[fn]._v1654Main) {
        var orig = window[fn];
        window[fn] = function() {
          var res = orig.apply(this, arguments);
          renderSingleCleanBaBox54();
          return res;
        };
        window[fn]._v1654Main = true;
      }
    });

    refreshBa54(true);
    setTimeout(renderSingleCleanBaBox54, 300);
    setTimeout(renderSingleCleanBaBox54, 1000);
    setInterval(function() { refreshBa54(true); }, 45000);
    return;
  }

  // =========================================================================
  // PART 2: BA STAFF PORTAL (?ba=1) — ROCK-SOLID SMOOTH LY TAB (ZERO FLICKER /
  //         ZERO DISAPPEARING ON RE-RENDER) + CSV DOWNLOAD OF BA FILLED DATA
  // =========================================================================
  var cssBa54 = [
    '#kritoBaTabsBarV1653{display:none !important;}',
    '#kritoBaLyViewV1653{display:none !important;}',
    '#kritoBaTabsBarV1654{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:10px 0 12px 0;padding:7px 10px;background:rgba(15,23,42,0.92);border:1.5px solid #334155;border-radius:12px;}',
    '.kba54-tabs-left{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}',
    '.kba54-tab-btn{display:inline-flex;align-items:center;gap:7px;padding:9px 18px;border-radius:9px;border:1.5px solid #475569;background:#1e293b;color:#cbd5e1;font-size:13px;font-weight:800;cursor:pointer;transition:0.15s;white-space:nowrap;}',
    '.kba54-tab-btn:hover{background:#334155;color:#ffffff;}',
    '.kba54-tab-btn.is-active{background:linear-gradient(135deg,#2563eb,#4f46e5);border-color:#93c5fd;color:#ffffff;box-shadow:0 4px 14px rgba(37,99,235,0.4);}',
    '.kba54-tab-btn.is-ly.is-active{background:linear-gradient(135deg,#059669,#0d9488);border-color:#6ee7b7;box-shadow:0 4px 14px rgba(5,150,105,0.4);}',
    '.kba54-portal-csv-btn{display:inline-flex;align-items:center;gap:6px;padding:9px 15px;border-radius:9px;border:1.5px solid #10b981;background:linear-gradient(135deg,#059669,#10b981);color:#ffffff;font-size:12.5px;font-weight:900;cursor:pointer;white-space:nowrap;box-shadow:0 3px 10px rgba(16,185,129,0.35);}',
    '.kba54-portal-csv-btn:hover{background:#047857;border-color:#6ee7b7;}',
    '.kba-hidden-by-ly54{display:none !important;}',

    '#kritoBaLyViewV1654{display:none;color:#0f172a;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;}',
    '#kritoBaLyViewV1654.is-open{display:block;}',
    '.kly54-ctrl{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:11px 14px;margin-bottom:12px;box-shadow:0 4px 12px rgba(15,23,42,0.08);}',
    '.kly54-sel{margin:0;padding:6px 10px;border-radius:8px;border:1.5px solid #4f46e5;background:#eef2ff;color:#1e1b4b;font-size:12px;font-weight:800;cursor:pointer;}',
    '.kly54-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:12px;}',
    '.kly54-kpi{background:linear-gradient(135deg,#0f172a,#1e293b);color:#ffffff;border:1px solid #334155;border-radius:11px;padding:11px 13px;}',
    '.kly54-kpi .kl{font-size:10px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.3px;}',
    '.kly54-kpi .kv{font-size:18px;font-weight:900;margin-top:3px;color:#38bdf8;}',
    '.kly54-kpi .ks{font-size:11px;font-weight:700;color:#cbd5e1;margin-top:2px;}',
    '.kly54-card{background:#ffffff;border:1.5px solid #e2e8f0;border-radius:12px;padding:13px 15px;margin-bottom:12px;box-shadow:0 4px 12px rgba(15,23,42,0.06);}',
    '.kly54-card-title{font-size:13.5px;font-weight:900;color:#0f172a;margin:0 0 10px 0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;}',
    '.kly54-tbl-wrap{overflow-x:auto;border:1px solid #e2e8f0;border-radius:9px;}',
    '.kly54-tbl{width:100%;border-collapse:collapse;font-size:12px;min-width:620px;}',
    '.kly54-tbl th{background:#f1f5f9;color:#334155;font-weight:900;padding:8px 10px;text-align:right;border-bottom:2px solid #cbd5e1;white-space:nowrap;}',
    '.kly54-tbl th:first-child{text-align:left;}',
    '.kly54-tbl td{padding:7px 10px;text-align:right;border-bottom:1px solid #e2e8f0;font-weight:700;color:#1e293b;white-space:nowrap;}',
    '.kly54-tbl td:first-child{text-align:left;font-weight:800;}',
    '.kly54-tbl tbody tr{cursor:pointer;transition:0.1s;}',
    '.kly54-tbl tbody tr:hover{background:#eff6ff;}',
    '.kly54-tbl tbody tr.is-sel{background:#dbeafe !important;outline:1.5px solid #3b82f6;}',
    '.kly54-tbl tfoot td{background:#0f172a;color:#ffffff;font-weight:900;padding:9px 10px;border-top:2px solid #334155;}',
    '.kly54-pill-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(185px,1fr));gap:8px;}',
    '.kly54-pill{display:flex;align-items:center;justify-content:space-between;gap:6px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:7px 10px;font-size:11.5px;font-weight:800;color:#0f172a;}',
    '.kly54-pill .q{background:#4f46e5;color:#ffffff;padding:2px 7px;border-radius:6px;font-size:11px;font-weight:900;}',
    '.kly54-pill .p{color:#64748b;font-size:10.5px;font-weight:700;}',
    '.kly54-up{background:#dcfce7;color:#15803d;padding:2px 6px;border-radius:5px;font-size:10.5px;font-weight:900;}',
    '.kly54-dn{background:#fee2e2;color:#b91c1c;padding:2px 6px;border-radius:5px;font-size:10.5px;font-weight:900;}',
    '.kly54-new{background:#e0f2fe;color:#0369a1;padding:2px 6px;border-radius:5px;font-size:10.5px;font-weight:900;}',
    '@media (max-width:860px){.kly54-kpis{grid-template-columns:1fr 1fr;}}',
    '@media (max-width:520px){.kly54-kpis{grid-template-columns:1fr;}.kba54-tab-btn,.kba54-portal-csv-btn{flex:1;justify-content:center;font-size:12px;padding:8px 10px;}}'
  ].join('\n');
  var stBa54 = document.createElement('style');
  stBa54.id = 'kritoV1654BaCss';
  stBa54.textContent = cssBa54;
  document.head.appendChild(stBa54);

  var persistentTabBar54 = document.createElement('div');
  persistentTabBar54.id = 'kritoBaTabsBarV1654';
  persistentTabBar54.innerHTML =
    '<div class="kba54-tabs-left">' +
      '<button type="button" id="kritoBaTabMainBtnV1654" class="kba54-tab-btn is-active">📝 Daily Sale &amp; WhatsApp</button>' +
      '<button type="button" id="kritoBaTabLyBtnV1654" class="kba54-tab-btn is-ly">📊 LY Data (Unit Full Details)</button>' +
    '</div>' +
    '<button type="button" id="kritoBaPortalCsvBtnV1654" class="kba54-portal-csv-btn" title="Download all BA filled daily entries for this Unit as CSV">📥 Download CSV</button>';

  var persistentLyView54 = document.createElement('div');
  persistentLyView54.id = 'kritoBaLyViewV1654';

  var BA_PORTAL54 = {
    activeTab: 'MAIN',
    selectedLyFy: '',
    selectedLyMonth: '',
    selectedHeader: '',
    payloadCache: null,
    payloadPromise: null,
    renderedKey: '',
    isSyncingDom: false
  };

  function resolveBaCtx54() {
    var brand = canonBrand54(sp.get('brand') || sp.get('ba_brand') || '');
    var unit  = String(sp.get('unit_name') || sp.get('unit') || sp.get('ba_unit') || '').trim();
    var party = String(sp.get('party') || sp.get('ba_party') || '').trim();
    if (party) party = party.replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN)\s*\)/gi, '').trim();

    if (!unit) {
      var inps = document.querySelectorAll('input[type="text"], input:not([type])');
      for (var i = 0; i < inps.length; i++) {
        var lbl = inps[i].previousElementSibling;
        if (lbl && (lbl.textContent || '').toUpperCase().indexOf('STORE / UNIT') !== -1 && inps[i].value) {
          unit = inps[i].value.trim();
          break;
        }
      }
    }
    if (!brand || !party) {
      var allText = document.body ? (document.body.textContent || '') : '';
      if (!brand) {
        if (allText.indexOf('FLYING MACHINE') !== -1) brand = 'FLYING MACHINE';
        else if (allText.indexOf('BENSHERMAN') !== -1) brand = 'BENSHERMAN';
        else brand = 'ARROW';
      }
      if (!party) {
        var pm = allText.match(/Party:\s*([^\n•]+)/i);
        if (pm) party = pm[1].replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN)\s*\)/gi, '').trim();
      }
    }
    return { brand: brand || 'ARROW', unit: unit, party: party || unit };
  }

  function preloadPayloadForBa54() {
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && (LIVE_PAYLOAD.datasets || LIVE_PAYLOAD.brands)) {
      BA_PORTAL54.payloadCache = LIVE_PAYLOAD;
      return Promise.resolve(LIVE_PAYLOAD);
    }
    if (BA_PORTAL54.payloadCache) return Promise.resolve(BA_PORTAL54.payloadCache);
    if (!BA_PORTAL54.payloadPromise) {
      BA_PORTAL54.payloadPromise = fetch('./live_data.json?_cb=' + Date.now(), { cache: 'no-store' })
        .then(function(r) { return r.ok ? r.json() : null; })
        .then(function(j) {
          if (j) BA_PORTAL54.payloadCache = j;
          return BA_PORTAL54.payloadCache;
        })
        .catch(function() { return null; });
    }
    return BA_PORTAL54.payloadPromise;
  }

  function findUnitRecordInPeriod54(pObj, unitName, partyName) {
    if (!pObj || !Array.isArray(pObj.stores)) return null;
    var uNorm = normUp54(unitName), uComp = compactKey54(unitName);
    var pNorm = normUp54(partyName), pComp = compactKey54(partyName);

    for (var i = 0; i < pObj.stores.length; i++) {
      var st = pObj.stores[i];
      if (!st || !Array.isArray(st.subStores)) continue;
      for (var j = 0; j < st.subStores.length; j++) {
        var sub = st.subStores[j];
        if (!sub || !sub.store) continue;
        var sn = normUp54(sub.store), sc = compactKey54(sub.store);
        if ((uNorm && sn === uNorm) || (uComp && sc === uComp)) {
          return {
            party: st.party, store: sub.store,
            qty: Number(sub.qty) || 0, net: Number(sub.net) || 0,
            mrp: Number(sub.mrp) || 0, disc: Number(sub.disc) || 0,
            attrs: sub.attrs || null
          };
        }
      }
    }
    for (var k = 0; k < pObj.stores.length; k++) {
      var st2 = pObj.stores[k];
      if (!st2 || !st2.party) continue;
      var pn = normUp54(st2.party), pc = compactKey54(st2.party);
      if ((uNorm && pn === uNorm) || (uComp && pc === uComp) || (pNorm && pn === pNorm) || (pComp && pc === pComp)) {
        return {
          party: st2.party, store: st2.party,
          qty: Number(st2.qty) || 0, net: Number(st2.net) || 0,
          mrp: Number(st2.mrp) || 0, disc: Number(st2.disc) || 0,
          attrs: null
        };
      }
    }
    return null;
  }

  function extractUnitDailyRowsInPeriod54(pObj, partyName, unitName) {
    var rows = [];
    if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return rows;
    var pList = pObj.daily.p || [];
    var pComp = compactKey54(partyName), uComp = compactKey54(unitName);
    var idxSet = new Set();
    for (var i = 0; i < pList.length; i++) {
      var pc = compactKey54(pList[i]);
      if (pc && (pc === pComp || pc === uComp || (pComp && pc.indexOf(pComp) !== -1) || (pComp && pComp.indexOf(pc) !== -1))) idxSet.add(i);
    }
    if (idxSet.size === 0) return rows;
    for (var r = 0; r < pObj.daily.r.length; r++) {
      var dr = pObj.daily.r[r];
      if (!dr || !Array.isArray(dr[6])) continue;
      var iso = String(dr[0] || '');
      if (iso === '9999-99-99') continue;
      var q = 0, n = 0, m = 0, d = 0;
      for (var j = 0; j < dr[6].length; j++) {
        var e = dr[6][j];
        if (!idxSet.has(e[0])) continue;
        q += Number(e[2]) || 0; n += Number(e[3]) || 0; m += Number(e[4]) || 0; d += Number(e[5]) || 0;
      }
      if (q !== 0 || n !== 0) rows.push({ iso: iso, qty: q, net: n, mrp: m, disc: d });
    }
    return rows;
  }

  function growthHtml54(cur, ly) {
    if (!ly) return cur > 0 ? '<span class="kly54-new">★ NEW</span>' : '<span style="color:#94a3b8;">-</span>';
    var p = ((cur - ly) / Math.abs(ly)) * 100;
    return '<span class="' + (p >= 0 ? 'kly54-up' : 'kly54-dn') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }

  async function renderBaLyContent54(forceRedraw) {
    var isLy = (BA_PORTAL54.activeTab === 'LY');
    persistentLyView54.classList.toggle('is-open', isLy);
    if (!isLy) return;

    var payload = await preloadPayloadForBa54();
    if (!payload) {
      persistentLyView54.innerHTML = '<div class="kly54-card" style="text-align:center;padding:28px;color:#475569;font-weight:800;">⏳ Loading Last Year (LY) Unit Data...</div>';
      return;
    }

    var ctx = resolveBaCtx54();
    var rKey = ctx.brand + '|' + ctx.unit + '|' + BA_PORTAL54.selectedLyFy + '|' + BA_PORTAL54.selectedLyMonth + '|' + BA_PORTAL54.selectedHeader;
    if (!forceRedraw && BA_PORTAL54.renderedKey === rKey && persistentLyView54.innerHTML) return;

    var brandDs = (payload.datasets && payload.datasets.TERTIARY && payload.datasets.TERTIARY[ctx.brand])
      || (payload.brands && payload.brands[ctx.brand])
      || {};

    var fySet = new Set();
    Object.keys(brandDs).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) fySet.add(pk.replace('FULL_FY::', ''));
      else if (/^[A-Z]{3}-\d{4}$/.test(pk)) fySet.add(monthToFy54(pk));
    });
    var allFys = Array.from(fySet).filter(Boolean).sort().reverse();
    var curCalMonth = getCalMonthKey54(new Date());
    var curFy = monthToFy54(curCalMonth);
    var defaultLyFy = shiftFy54(curFy, -1);

    if (!BA_PORTAL54.selectedLyFy || allFys.indexOf(BA_PORTAL54.selectedLyFy) === -1) {
      BA_PORTAL54.selectedLyFy = (allFys.indexOf(defaultLyFy) !== -1) ? defaultLyFy : (allFys[1] || allFys[0] || defaultLyFy);
    }

    var lyFy = BA_PORTAL54.selectedLyFy;
    var cyFy = shiftFy54(lyFy, 1);
    var lyMonths = getMonthsForFy54(lyFy);
    var cyMonths = getMonthsForFy54(cyFy);
    var curMon3 = curCalMonth.slice(0, 3);
    var defaultLyMonth = lyMonths.find(function(m) { return m.slice(0, 3) === curMon3; }) || lyMonths[0] || '';

    if (!BA_PORTAL54.selectedLyMonth || (BA_PORTAL54.selectedLyMonth !== 'FULL_FY' && lyMonths.indexOf(BA_PORTAL54.selectedLyMonth) === -1)) {
      BA_PORTAL54.selectedLyMonth = defaultLyMonth;
    }
    var selLyM = BA_PORTAL54.selectedLyMonth;

    var rows12 = [];
    var totLy = { qty: 0, net: 0, mrp: 0, disc: 0 };
    var totCy = { qty: 0, net: 0 };
    var ytdLy = { qty: 0, net: 0 }, ytdCy = { qty: 0, net: 0 };
    var curMonIdx = FY_MON_ORDER.indexOf(curMon3);
    var bestM = null, activeLyMonths = 0;

    for (var i = 0; i < 12; i++) {
      var lmKey = lyMonths[i], cmKey = cyMonths[i];
      var lyRec = findUnitRecordInPeriod54(brandDs[lmKey], ctx.unit, ctx.party);
      var cyRec = findUnitRecordInPeriod54(brandDs[cmKey], ctx.unit, ctx.party);
      var lq = lyRec ? lyRec.qty : 0, ln = lyRec ? lyRec.net : 0, lm = lyRec ? lyRec.mrp : 0, ld = lyRec ? lyRec.disc : 0;
      var cq = cyRec ? cyRec.qty : 0, cn = cyRec ? cyRec.net : 0;

      totLy.qty += lq; totLy.net += ln; totLy.mrp += lm; totLy.disc += ld;
      totCy.qty += cq; totCy.net += cn;
      if (i <= curMonIdx) { ytdLy.qty += lq; ytdLy.net += ln; ytdCy.qty += cq; ytdCy.net += cn; }
      if (lq > 0 || ln > 0) {
        activeLyMonths++;
        if (!bestM || ln > bestM.net) bestM = { month: lmKey, qty: lq, net: ln };
      }
      rows12.push({
        lmKey: lmKey, cmKey: cmKey, lq: lq, ln: ln, lm: lm, ld: ld,
        ldPct: lm > 0 ? ((ld / lm) * 100).toFixed(1) + '%' : '0.0%',
        cq: cq, cn: cn
      });
    }

    var focusRow = rows12.find(function(r) { return r.lmKey === selLyM; }) || rows12[curMonIdx] || rows12[0];
    var focusPeriodKey = (selLyM === 'FULL_FY') ? ('FULL_FY::' + lyFy) : selLyM;
    var focusPeriodObj = brandDs[focusPeriodKey];
    var focusUnitRec = findUnitRecordInPeriod54(focusPeriodObj, ctx.unit, ctx.party);

    var availHeaders = [];
    if (focusUnitRec && focusUnitRec.attrs) availHeaders = Object.keys(focusUnitRec.attrs);
    else if (focusPeriodObj && focusPeriodObj.attributes) availHeaders = Object.keys(focusPeriodObj.attributes);
    var g5 = availHeaders.find(function(h) { return h.toUpperCase().indexOf('GROUP NAME5') !== -1; });
    if (g5) availHeaders = [g5].concat(availHeaders.filter(function(h) { return h !== g5; }));

    if (!BA_PORTAL54.selectedHeader || availHeaders.indexOf(BA_PORTAL54.selectedHeader) === -1) {
      BA_PORTAL54.selectedHeader = availHeaders[0] || '';
    }
    var selHdr = BA_PORTAL54.selectedHeader;

    var attrEntries = [], attrTotQ = 0;
    if (selHdr) {
      var attrMap = null;
      if (focusUnitRec && focusUnitRec.attrs && focusUnitRec.attrs[selHdr]) {
        attrMap = focusUnitRec.attrs[selHdr];
      } else if (focusPeriodObj && focusPeriodObj.attributes && focusPeriodObj.attributes[selHdr] && focusPeriodObj.attributes[selHdr].byStore) {
        var bs = focusPeriodObj.attributes[selHdr].byStore;
        var mk = Object.keys(bs).find(function(k) {
          var ck = compactKey54(k);
          return ck === compactKey54(ctx.party) || ck === compactKey54(ctx.unit);
        });
        if (mk) attrMap = bs[mk];
      }
      if (attrMap) {
        Object.keys(attrMap).forEach(function(v) {
          var q = Math.round(Number(attrMap[v]) || 0);
          if (q > 0) { attrTotQ += q; attrEntries.push({ val: v, qty: q }); }
        });
        attrEntries.sort(function(a, b) { return b.qty - a.qty; });
      }
    }

    var dailyRows = (selLyM !== 'FULL_FY')
      ? extractUnitDailyRowsInPeriod54(brandDs[selLyM], (focusUnitRec ? focusUnitRec.party : ctx.party), ctx.unit)
      : [];

    var avgMonQty = activeLyMonths > 0 ? Math.round(totLy.qty / activeLyMonths) : 0;
    var avgMonVal = activeLyMonths > 0 ? Math.round(totLy.net / activeLyMonths) : 0;
    var fullLyDisPct = totLy.mrp > 0 ? ((totLy.disc / totLy.mrp) * 100).toFixed(2) + '%' : '0.00%';

    var fyOptsHtml = allFys.map(function(f) {
      return '<option value="' + esc54(f) + '"' + (f === lyFy ? ' selected' : '') + '>📂 FY ' + esc54(f) + (f === defaultLyFy ? ' (Last Year)' : '') + '</option>';
    }).join('');

    var monOptsHtml =
      '<option value="FULL_FY"' + (selLyM === 'FULL_FY' ? ' selected' : '') + '>📆 Full FY ' + esc54(lyFy) + '</option>' +
      lyMonths.map(function(m) {
        return '<option value="' + esc54(m) + '"' + (m === selLyM ? ' selected' : '') + '>📅 ' + esc54(m) + '</option>';
      }).join('');

    var hdrSelHtml = availHeaders.length > 0
      ? ('<select id="kritoBaLyHdrSelV1654" class="kly54-sel">' + availHeaders.map(function(h) {
          return '<option value="' + esc54(h) + '"' + (h === selHdr ? ' selected' : '') + '>📌 ' + esc54(h) + '</option>';
        }).join('') + '</select>')
      : '';

    var tableRowsHtml = rows12.map(function(r) {
      return '<tr class="' + (r.lmKey === selLyM ? 'is-sel' : '') + '" data-baly54-mon="' + esc54(r.lmKey) + '">' +
        '<td>📅 ' + esc54(r.lmKey) + '</td>' +
        '<td style="color:#0369a1;font-weight:800;">' + fmtQ54(r.lq) + '</td>' +
        '<td style="color:#0f172a;font-weight:900;">' + fmtI54(r.ln) + '</td>' +
        '<td>' + fmtI54(r.lm) + '</td>' +
        '<td style="color:#b91c1c;">' + r.ldPct + '</td>' +
        '<td style="color:#64748b;">' + esc54(r.cmKey) + '</td>' +
        '<td>' + fmtQ54(r.cq) + '</td>' +
        '<td>' + fmtI54(r.cn) + '</td>' +
        '<td>' + growthHtml54(r.cn, r.ln) + '</td>' +
      '</tr>';
    }).join('');

    var attrHtml = attrEntries.length > 0
      ? ('<div class="kly54-pill-grid">' + attrEntries.map(function(a) {
          var pct = attrTotQ > 0 ? ((a.qty / attrTotQ) * 100).toFixed(1) : '0.0';
          return '<div class="kly54-pill"><span>' + esc54(a.val) + '</span><span><span class="q">' + fmtQ54(a.qty) + '</span> <span class="p">(' + pct + '%)</span></span></div>';
        }).join('') + '</div>')
      : '<div style="font-size:12px;color:#64748b;font-weight:700;padding:8px 0;">Is period ke liye category/header breakdown available nahi hai.</div>';

    var dailyHtml = '';
    if (selLyM !== 'FULL_FY') {
      if (dailyRows.length > 0) {
        var dQ = 0, dN = 0, dM = 0, dD = 0;
        var dBody = dailyRows.map(function(dr) {
          dQ += dr.qty; dN += dr.net; dM += dr.mrp; dD += dr.disc;
          var dp = dr.mrp > 0 ? ((dr.disc / dr.mrp) * 100).toFixed(1) + '%' : '0.0%';
          return '<tr><td>📅 ' + esc54(fmtIsoNice54(dr.iso)) + '</td><td style="color:#047857;font-weight:800;">' + fmtQ54(dr.qty) + '</td><td style="font-weight:900;">' + fmtI54(dr.net) + '</td><td>' + fmtI54(dr.mrp) + '</td><td style="color:#b91c1c;">' + dp + '</td></tr>';
        }).join('');
        var dTotDp = dM > 0 ? ((dD / dM) * 100).toFixed(2) + '%' : '0.00%';
        dailyHtml =
          '<div class="kly54-card">' +
            '<div class="kly54-card-title"><span>📆 Date-Wise LY Daily Sale — ' + esc54(selLyM) + ' (' + dailyRows.length + ' Active Days)</span></div>' +
            '<div class="kly54-tbl-wrap">' +
              '<table class="kly54-tbl" style="min-width:440px;">' +
                '<thead><tr><th>Date</th><th>LY Qty</th><th>LY Net Value</th><th>LY MRP</th><th>LY Dis %</th></tr></thead>' +
                '<tbody>' + dBody + '</tbody>' +
                '<tfoot><tr><td>TOTAL (' + dailyRows.length + ' Days)</td><td>' + fmtQ54(dQ) + '</td><td>' + fmtI54(dN) + '</td><td>' + fmtI54(dM) + '</td><td>' + dTotDp + '</td></tr></tfoot>' +
              '</table>' +
            '</div>' +
          '</div>';
      } else {
        dailyHtml = '<div class="kly54-card"><div class="kly54-card-title"><span>📆 Date-Wise LY Daily Sale — ' + esc54(selLyM) + '</span></div><div style="font-size:12px;color:#64748b;font-weight:700;">Is month ka date-wise LY record available nahi hai.</div></div>';
      }
    }

    persistentLyView54.innerHTML =
      '<div class="kly54-ctrl">' +
        '<div>' +
          '<div style="font-size:14.5px;font-weight:900;color:#0f172a;">📊 Last Year (LY) Complete Unit Report — ' + esc54(ctx.unit || ctx.party) + '</div>' +
          '<div style="font-size:11.5px;color:#475569;font-weight:700;margin-top:2px;">Brand: <b>' + esc54(ctx.brand) + '</b> • Party: <b>' + esc54(ctx.party) + '</b> • Click any month row for Category &amp; Date-Wise LY details</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<select id="kritoBaLyFySelV1654" class="kly54-sel">' + fyOptsHtml + '</select>' +
          '<select id="kritoBaLyMonSelV1654" class="kly54-sel">' + monOptsHtml + '</select>' +
        '</div>' +
      '</div>' +

      '<div class="kly54-kpis">' +
        '<div class="kly54-kpi">' +
          '<div class="kl">📅 LY SELECTED MONTH (' + esc54(focusRow ? focusRow.lmKey : selLyM) + ')</div>' +
          '<div class="kv">' + fmtI54(focusRow ? focusRow.ln : 0) + '</div>' +
          '<div class="ks">' + fmtQ54(focusRow ? focusRow.lq : 0) + ' Pcs • MRP: ' + fmtI54(focusRow ? focusRow.lm : 0) + ' • Dis: ' + (focusRow ? focusRow.ldPct : '0.0%') + '</div>' +
        '</div>' +
        '<div class="kly54-kpi">' +
          '<div class="kl">📈 LY YTD (APR – ' + esc54(curMon3) + ' ' + esc54(lyFy) + ')</div>' +
          '<div class="kv" style="color:#34d399;">' + fmtI54(ytdLy.net) + '</div>' +
          '<div class="ks">' + fmtQ54(ytdLy.qty) + ' Pcs • CY YTD: ' + fmtI54(ytdCy.net) + ' ' + growthHtml54(ytdCy.net, ytdLy.net) + '</div>' +
        '</div>' +
        '<div class="kly54-kpi">' +
          '<div class="kl">🏆 LY FULL YEAR (FY ' + esc54(lyFy) + ')</div>' +
          '<div class="kv" style="color:#fbbf24;">' + fmtI54(totLy.net) + '</div>' +
          '<div class="ks">' + fmtQ54(totLy.qty) + ' Pcs • MRP: ' + fmtI54(totLy.mrp) + ' • Dis: ' + fullLyDisPct + '</div>' +
        '</div>' +
        '<div class="kly54-kpi">' +
          '<div class="kl">⭐ LY BEST MONTH &amp; AVG</div>' +
          '<div class="kv" style="color:#c084fc;">' + (bestM ? esc54(bestM.month) : '-') + '</div>' +
          '<div class="ks">' + (bestM ? (fmtI54(bestM.net) + ' (' + fmtQ54(bestM.qty) + ' Pcs)') : 'No Data') + ' • Avg: ' + fmtI54(avgMonVal) + '/m (' + fmtQ54(avgMonQty) + ')</div>' +
        '</div>' +
      '</div>' +

      '<div class="kly54-card">' +
        '<div class="kly54-card-title">' +
          '<span>📋 Month-Wise Complete LY Summary (FY ' + esc54(lyFy) + ' vs FY ' + esc54(cyFy) + ')</span>' +
          '<span style="font-size:11px;font-weight:700;color:#64748b;">Active LY Months: ' + activeLyMonths + '/12</span>' +
        '</div>' +
        '<div class="kly54-tbl-wrap">' +
          '<table class="kly54-tbl">' +
            '<thead><tr><th>LY Month</th><th>LY Qty</th><th>LY Net Value</th><th>LY MRP</th><th>LY Dis %</th><th>CY Month</th><th>CY Qty</th><th>CY Net Value</th><th>Growth %</th></tr></thead>' +
            '<tbody>' + tableRowsHtml + '</tbody>' +
            '<tfoot><tr><td>FULL YEAR TOTAL</td><td>' + fmtQ54(totLy.qty) + '</td><td>' + fmtI54(totLy.net) + '</td><td>' + fmtI54(totLy.mrp) + '</td><td>' + fullLyDisPct + '</td><td>FY ' + esc54(cyFy) + '</td><td>' + fmtQ54(totCy.qty) + '</td><td>' + fmtI54(totCy.net) + '</td><td>' + growthHtml54(totCy.net, totLy.net) + '</td></tr></tfoot>' +
          '</table>' +
        '</div>' +
      '</div>' +

      '<div class="kly54-card">' +
        '<div class="kly54-card-title">' +
          '<span>🧩 Category / Header-Wise LY Breakdown — ' + esc54(selLyM === 'FULL_FY' ? ('FY ' + lyFy) : selLyM) + ' (Total: ' + fmtQ54(attrTotQ) + ' Pcs)</span>' +
          hdrSelHtml +
        '</div>' +
        attrHtml +
      '</div>' +

      dailyHtml;

    BA_PORTAL54.renderedKey = ctx.brand + '|' + ctx.unit + '|' + BA_PORTAL54.selectedLyFy + '|' + BA_PORTAL54.selectedLyMonth + '|' + BA_PORTAL54.selectedHeader;
  }

  function findBaPortalKpiRow54() {
    var divs = document.querySelectorAll('div');
    for (var i = divs.length - 1; i >= 0; i--) {
      var el = divs[i];
      if (el.id === 'kritoBaTabsBarV1654' || el.id === 'kritoBaLyViewV1654' || el.closest('#kritoBaLyViewV1654')) continue;
      var kids = el.children;
      if (kids.length >= 3 && kids.length <= 5) {
        var t0 = (kids[0].textContent || '').toUpperCase();
        var tAll = (el.textContent || '').toUpperCase();
        if (t0.indexOf('DAY SALE') !== -1 && tAll.indexOf('MTD SALE') !== -1 && tAll.indexOf('LIVE SOH') !== -1) {
          return el;
        }
      }
    }
    return null;
  }

  function ensureBaPortalUiSynced54() {
    if (BA_PORTAL54.isSyncingDom) return;
    BA_PORTAL54.isSyncingDom = true;
    try {
      var kpiRow = findBaPortalKpiRow54();
      if (!kpiRow || !kpiRow.parentElement) return;
      var parent = kpiRow.parentElement;

      if (persistentTabBar54.parentElement !== parent || persistentTabBar54.nextElementSibling !== persistentLyView54) {
        parent.insertBefore(persistentTabBar54, kpiRow);
      }
      if (persistentLyView54.parentElement !== parent || persistentLyView54.nextElementSibling !== kpiRow) {
        parent.insertBefore(persistentLyView54, kpiRow);
      }

      var isLy = (BA_PORTAL54.activeTab === 'LY');
      var b1 = persistentTabBar54.querySelector('#kritoBaTabMainBtnV1654');
      var b2 = persistentTabBar54.querySelector('#kritoBaTabLyBtnV1654');
      if (b1) b1.classList.toggle('is-active', !isLy);
      if (b2) b2.classList.toggle('is-active', isLy);

      persistentLyView54.classList.toggle('is-open', isLy);

      var cur = kpiRow;
      while (cur) {
        if (cur !== persistentTabBar54 && cur !== persistentLyView54 && cur.id !== 'kritoBaTabsBarV1653' && cur.id !== 'kritoBaLyViewV1653') {
          cur.classList.toggle('kba-hidden-by-ly54', isLy);
        }
        cur = cur.nextElementSibling;
      }
    } finally {
      BA_PORTAL54.isSyncingDom = false;
    }
  }

  async function downloadCurrentUnitBaCsv54() {
    var btn = persistentTabBar54.querySelector('#kritoBaPortalCsvBtnV1654');
    var oldTxt = btn ? btn.innerHTML : '';
    if (btn) btn.innerHTML = '⏳ Preparing CSV...';

    try {
      var ctx = resolveBaCtx54();
      var uComp = compactKey54(ctx.unit);
      var pComp = compactKey54(ctx.party);

      var allCloud = await fetchAllBaEntriesRich54();
      var unitMatches = allCloud.filter(function(e) {
        if (!e) return false;
        if (e.brand && ctx.brand && e.brand !== ctx.brand) return false;
        var eu = compactKey54(e.unit);
        var ep = compactKey54(e.party);
        var ed = compactKey54(e.docId);
        return (uComp && (eu === uComp || ed.indexOf(uComp) !== -1)) || (pComp && ep === pComp && (!eu || eu === pComp));
      });

      if (unitMatches.length === 0) {
        var formRec = {
          brand: ctx.brand, party: ctx.party, unit: ctx.unit,
          dateIso: getIsoDate54(new Date()), monthKey: getCalMonthKey54(new Date()),
          staffName: '', empCode: '', dayQty: 0, daySale: 0, mtdQty: 0, mtdSale: 0,
          ytdQty: 0, ytdSale: 0, openingSoh: 0, closingSoh: 0, monthTarget: 0, lySale: 0, competition: ''
        };
        document.querySelectorAll('input').forEach(function(inp) {
          var lbl = inp.previousElementSibling ? (inp.previousElementSibling.textContent || '').toUpperCase() : '';
          var v = String(inp.value || '').trim();
          if (!v) return;
          if (lbl.indexOf('STAFF NAME') !== -1) formRec.staffName = v;
          else if (lbl.indexOf('EMP CODE') !== -1) formRec.empCode = v;
          else if (lbl.indexOf('SALE DATE') !== -1) { var d = parseAnyDateIso54(v); if (d) { formRec.dateIso = d; formRec.monthKey = parseMonthKeyFromAny54('', d); } }
          else if (lbl.indexOf('DAY SALE') !== -1) formRec.daySale = toNum54(v);
          else if (lbl.indexOf('DAY QTY') !== -1) formRec.dayQty = toNum54(v);
          else if (lbl.indexOf('OPENING') !== -1) formRec.openingSoh = toNum54(v);
          else if (lbl.indexOf('CLOSING SOH') !== -1) formRec.closingSoh = toNum54(v);
          else if (lbl.indexOf('MTD SALE') !== -1) formRec.mtdSale = toNum54(v);
          else if (lbl.indexOf('MTD QTY') !== -1) formRec.mtdQty = toNum54(v);
          else if (lbl.indexOf('YTD SALE') !== -1) formRec.ytdSale = toNum54(v);
          else if (lbl.indexOf('YTD QTY') !== -1) formRec.ytdQty = toNum54(v);
          else if (lbl.indexOf('MONTH TARGET') !== -1) formRec.monthTarget = toNum54(v);
          else if (lbl.indexOf('LY SALE') !== -1) formRec.lySale = toNum54(v);
        });
        unitMatches.push(formRec);
      }

      exportEntriesToCsv54(unitMatches, 'BA_Filled_' + (ctx.unit || ctx.party) + '_' + ctx.brand);
    } catch (err) {
      alert('CSV Download Error: ' + (err && err.message ? err.message : err));
    } finally {
      if (btn) btn.innerHTML = oldTxt || '📥 Download CSV';
    }
  }

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#kritoBaTabMainBtnV1654')) {
      ev.preventDefault(); ev.stopPropagation();
      BA_PORTAL54.activeTab = 'MAIN';
      ensureBaPortalUiSynced54();
      return;
    }
    if (t.closest('#kritoBaTabLyBtnV1654')) {
      ev.preventDefault(); ev.stopPropagation();
      BA_PORTAL54.activeTab = 'LY';
      ensureBaPortalUiSynced54();
      renderBaLyContent54(false);
      return;
    }
    if (t.closest('#kritoBaPortalCsvBtnV1654')) {
      ev.preventDefault(); ev.stopPropagation();
      downloadCurrentUnitBaCsv54();
      return;
    }
    var monRow = t.closest('tr[data-baly54-mon]');
    if (monRow) {
      BA_PORTAL54.selectedLyMonth = monRow.getAttribute('data-baly54-mon') || '';
      renderBaLyContent54(true);
    }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoBaLyFySelV1654') {
      BA_PORTAL54.selectedLyFy = el.value || '';
      BA_PORTAL54.selectedLyMonth = '';
      renderBaLyContent54(true);
    } else if (el.id === 'kritoBaLyMonSelV1654') {
      BA_PORTAL54.selectedLyMonth = el.value || '';
      renderBaLyContent54(true);
    } else if (el.id === 'kritoBaLyHdrSelV1654') {
      BA_PORTAL54.selectedHeader = el.value || '';
      renderBaLyContent54(true);
    }
  }, true);

  var baPortalObs54 = new MutationObserver(function() {
    ensureBaPortalUiSynced54();
    if (BA_PORTAL54.activeTab === 'LY' && !persistentLyView54.innerHTML) {
      renderBaLyContent54(false);
    }
  });
  baPortalObs54.observe(document.body, { childList: true, subtree: true });

  preloadPayloadForBa54().then(function() {
    if (BA_PORTAL54.activeTab === 'LY') renderBaLyContent54(true);
  });
  ensureBaPortalUiSynced54();
  setTimeout(ensureBaPortalUiSynced54, 250);
  setTimeout(ensureBaPortalUiSynced54, 900);

})();

/* ===== BLOCK S038_installHeaderToMainQtyValuePowerButtonV1655 ===== */
(function installHeaderToMainQtyValuePowerButtonV1655() {

  if (window._kritoV1655LiveInstalled) return;
  window._kritoV1655LiveInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  // =========================================================================
  // 1. CSS: POWER BUTTON, ACTIVE BANNER, HEADER PICKER MODAL & HERO CONVERSION
  // =========================================================================
  var css = [
    '.khm55-btn-wrap{display:inline-flex;align-items:center;gap:4px;vertical-align:middle;margin:0 4px;}',
    '.khm55-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:8px;border:1.5px solid #a855f7;background:#ffffff;color:#4c1d95;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;height:34px;box-sizing:border-box;transition:0.15s;}',
    '.khm55-btn:hover{background:#f5f3ff;border-color:#7c3aed;}',
    '.khm55-btn.is-active{background:linear-gradient(135deg,#7c3aed,#db2777);color:#ffffff;border-color:#f0abfc;box-shadow:0 2px 12px rgba(124,58,237,0.42);}',
    '.khm55-clr-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:34px;border-radius:8px;border:1.5px solid #fca5a5;background:#fee2e2;color:#b91c1c;font-size:12px;font-weight:900;cursor:pointer;}',
    '.khm55-clr-btn:hover{background:#ef4444;color:#ffffff;}',

    '#kritoHdrMainActiveStripV1655{grid-column:1 / -1;background:linear-gradient(90deg,rgba(124,58,237,0.34),rgba(219,39,119,0.26));border:1.5px solid #c084fc;border-radius:10px;padding:8px 12px;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;color:#ffffff;font-size:12px;font-weight:800;}',
    '.khm55-strip-btns{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}',
    '.khm55-strip-btn{padding:4px 10px;border-radius:6px;border:none;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;}',

    '.khm55-hero-top{display:flex;flex-direction:column;gap:4px;}',
    '.khm55-hero-lbl{font-size:10.5px;font-weight:800;color:#c4b5fd;text-transform:uppercase;letter-spacing:0.3px;}',
    '.khm55-hero-val{font-size:22px;font-weight:900;line-height:1.15;color:#ffffff;}',
    '.khm55-hero-val.is-net{color:#38bdf8;}',
    '.khm55-hero-val.is-mrp{color:#fbbf24;}',
    '.khm55-hero-val.is-disc{color:#fb7185;}',
    '.khm55-hero-lyrow{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;font-weight:800;color:#cbd5e1;margin-top:2px;}',
    '.khm55-hero-orig{font-size:10px;font-weight:700;color:#94a3b8;margin-top:1px;}',
    '.khm55-pct{display:inline-block;padding:1px 6px;border-radius:5px;font-size:10.5px;font-weight:900;}',
    '.khm55-pct.is-up{background:rgba(22,163,74,0.25);color:#4ade80;border:1px solid rgba(74,222,128,0.4);}',
    '.khm55-pct.is-dn{background:rgba(220,38,38,0.25);color:#fca5a5;border:1px solid rgba(252,165,165,0.4);}',
    '.khm55-pct.is-new{background:rgba(14,165,233,0.25);color:#7dd3fc;border:1px solid rgba(125,211,252,0.4);}',

    '#kritoHdrMainModalRootV1655 .khm55-backdrop{position:fixed;inset:0;background:rgba(15,23,42,0.76);backdrop-filter:blur(3px);z-index:100080;display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;}',
    '.khm55-modal{background:#ffffff;width:640px;max-width:97vw;max-height:92vh;border-radius:16px;border:2px solid #7c3aed;box-shadow:0 24px 60px rgba(15,23,42,0.48);display:flex;flex-direction:column;overflow:hidden;color:#0f172a;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;}',
    '.khm55-mhead{background:linear-gradient(135deg,#3b0764,#6d28d9);color:#ffffff;padding:13px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;}',
    '.khm55-mbody{padding:14px 16px;overflow-y:auto;flex:1;}',
    '.khm55-mfield{margin-bottom:12px;}',
    '.khm55-mfield label{display:block;font-size:11.5px;font-weight:900;color:#334155;margin-bottom:5px;text-transform:uppercase;}',
    '.khm55-msel{width:100%;padding:9px 11px;border-radius:9px;border:2px solid #7c3aed;background:#f5f3ff;color:#1e1b4b;font-size:13px;font-weight:800;cursor:pointer;outline:none;box-sizing:border-box;}',
    '.khm55-qbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;}',
    '.khm55-qbtn{padding:4px 9px;border-radius:6px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11px;font-weight:800;cursor:pointer;}',
    '.khm55-qbtn:hover{background:#ede9fe;border-color:#7c3aed;color:#4c1d95;}',
    '.khm55-qbtn.is-prim{background:#7c3aed;border-color:#6d28d9;color:#ffffff;}',
    '.khm55-search{width:100%;padding:7px 10px;border-radius:8px;border:1.5px solid #cbd5e1;font-size:12px;font-weight:700;margin-bottom:8px;box-sizing:border-box;outline:none;}',
    '.khm55-search:focus{border-color:#7c3aed;}',
    '.khm55-chiplist{display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:6px;max-height:260px;overflow-y:auto;padding:8px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;}',
    '.khm55-chip{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border-radius:8px;border:1.5px solid #cbd5e1;background:#ffffff;cursor:pointer;font-size:11.5px;font-weight:800;color:#0f172a;user-select:none;}',
    '.khm55-chip.is-on{background:#f5f3ff;border-color:#7c3aed;color:#4c1d95;}',
    '.khm55-chip input{width:14px;height:14px;margin:0;cursor:pointer;accent-color:#7c3aed;}',
    '.khm55-chip-meta{font-size:10px;font-weight:800;color:#64748b;white-space:nowrap;}',
    '.khm55-preview{margin-top:12px;background:#0f172a;color:#ffffff;border-radius:10px;padding:10px 12px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;font-size:11px;}',
    '.khm55-preview .pl{font-size:9.5px;color:#94a3b8;font-weight:800;text-transform:uppercase;}',
    '.khm55-preview .pv{font-size:14px;font-weight:900;margin-top:2px;}',
    '.khm55-mfoot{background:#f1f5f9;border-top:1.5px solid #cbd5e1;padding:11px 16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;}',
    '@media (max-width:600px){.khm55-preview{grid-template-columns:1fr 1fr;}}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'kritoV1655Css';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var modalRoot = document.getElementById('kritoHdrMainModalRootV1655');
  if (!modalRoot) {
    modalRoot = document.createElement('div');
    modalRoot.id = 'kritoHdrMainModalRootV1655';
    document.body.appendChild(modalRoot);
  }

  var FY_MON_ORDER = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR'];
  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var NUM_MON = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var STATE = {
    active: false,
    headerName: '',
    mode: 'WITHOUT_PROMO',
    customVals: null,
    modalOpen: false,
    draftHeader: '',
    draftMode: 'WITHOUT_PROMO',
    draftVals: null,
    draftSearch: ''
  };
  window._kritoHeaderToMainStateV1655 = STATE;

  var isApplying55 = false;

  // =========================================================================
  // 2. HELPERS
  // =========================================================================
  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc55(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function fmtQ55(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function fmtI55(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function normValUp55(v) {
    var s = String(v == null ? '' : v).trim().toUpperCase().replace(/\s+/g, ' ');
    if (s === '' || s === '(BLANK)' || s === 'BLANK' || s === '(ENTER ATTRIBUTES)' || s === 'ENTER ATTRIBUTES' || s === '⚠️ (ENTER ATTRIBUTES)') {
      return '__BLANK_ATTR__';
    }
    return s;
  }
  function getCaseEntry55(obj, key) {
    if (!obj || typeof obj !== 'object' || !key) return null;
    if (key in obj) return obj[key];
    var up = String(key).trim().toUpperCase();
    var ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) {
      if (String(ks[i]).trim().toUpperCase() === up) return obj[ks[i]];
    }
    return null;
  }
  function getActiveType55() {
    return (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
  }
  function getActiveBrand55() {
    return (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
  }
  function getActivePeriod55() {
    return (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
  }
  function getLyPeriodKey55(pk) {
    if (!pk) return '';
    if (typeof getLastYearPeriodKey === 'function') return getLastYearPeriodKey(pk);
    var m = String(pk).match(/^([A-Z]{3})-(\d{4})$/);
    if (m) return m[1] + '-' + (parseInt(m[2], 10) - 1);
    var fy = String(pk).match(/^FULL_FY::(\d{4})-(\d{2})$/);
    if (fy) {
      var sy = parseInt(fy[1], 10) - 1;
      return 'FULL_FY::' + sy + '-' + pad2((sy + 1) % 100);
    }
    return '';
  }
  function monthToFy55(mKey) {
    var m = String(mKey || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m) return '';
    var y = parseInt(m[2], 10);
    var sy = (m[1] === 'JAN' || m[1] === 'FEB' || m[1] === 'MAR') ? (y - 1) : y;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftFy55(fyKey, delta) {
    var m = String(fyKey || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return '';
    var sy = parseInt(m[1], 10) + delta;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function getMonthsForFy55(fyKey) {
    var m = String(fyKey || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return [];
    var sy = parseInt(m[1], 10);
    return FY_MON_ORDER.map(function(mon) {
      var yr = (mon === 'JAN' || mon === 'FEB' || mon === 'MAR') ? (sy + 1) : sy;
      return mon + '-' + yr;
    });
  }
  function getBrandDataset55() {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
      var tk = getActiveType55(), br = getActiveBrand55();
      if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br]) return LIVE_PAYLOAD.datasets[tk][br];
      if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) return LIVE_PAYLOAD.brands[br];
    } catch (e) {}
    return null;
  }
  function getPeriodObj55(pk) {
    var ds = getBrandDataset55();
    return (ds && pk && ds[pk]) ? ds[pk] : null;
  }
  function isCompareLyOn55() {
    try { if (typeof COMPARE_LY !== 'undefined') return !!COMPARE_LY; } catch (e) {}
    var chks = document.querySelectorAll('input[type="checkbox"]');
    for (var i = 0; i < chks.length; i++) {
      var lbl = chks[i].closest('label') || chks[i].parentElement;
      if (lbl && (lbl.textContent || '').toUpperCase().indexOf('COMPARE LY') !== -1) return !!chks[i].checked;
    }
    return true;
  }
  function getActiveClusterAndPartyFilter55() {
    var clusterUp = '', partyLow = '';
    try {
      var gf = window._kritoGlobalFilterV1637;
      if (gf) {
        if (gf.cluster) clusterUp = String(gf.cluster).trim().toUpperCase();
        if (gf.party) partyLow = String(gf.party).trim().toLowerCase();
      }
    } catch (e) {}
    if (!clusterUp) {
      var sels = document.querySelectorAll('select');
      for (var i = 0; i < sels.length; i++) {
        var o0 = sels[i].options && sels[i].options[0] ? (sels[i].options[0].textContent || '') : '';
        if (o0.toUpperCase().indexOf('ALL CLUSTERS') !== -1) {
          var v = String(sels[i].value || '').trim().toUpperCase();
          if (v && v !== 'ALL') clusterUp = v;
          break;
        }
      }
    }
    if (!partyLow) {
      var inps = document.querySelectorAll('input[type="text"], input[type="search"]');
      for (var j = 0; j < inps.length; j++) {
        var ph = (inps[j].getAttribute('placeholder') || '').toUpperCase();
        if (ph.indexOf('SEARCH PARTY') !== -1 && inps[j].value) {
          partyLow = String(inps[j].value).trim().toLowerCase();
          break;
        }
      }
    }
    return { clusterUp: clusterUp, partyLow: partyLow };
  }

  function getAvailableHeaders55() {
    var set = new Set();
    var ds = getBrandDataset55();
    if (ds) {
      Object.keys(ds).forEach(function(pk) {
        var p = ds[pk];
        if (p && p.attributes) Object.keys(p.attributes).forEach(function(h) { if (h) set.add(h); });
      });
    }
    var arr = Array.from(set).sort();
    var g5 = arr.find(function(h) {
      var u = h.toUpperCase();
      return u === 'MASTER_GROUP NAME5' || u.indexOf('GROUP NAME5') !== -1 || u === 'MASTER_GROUP5' || u === 'GROUP5';
    });
    if (g5) arr = [g5].concat(arr.filter(function(h) { return h !== g5; }));
    return arr;
  }

  function getDefaultWithoutPromoSet55(headerName) {
    if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
      var s = window.getStrictAllowedHeaderSetV1641(headerName);
      if (s instanceof Set && s.size > 0) return new Set(s);
    }
    try {
      if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues) {
        var arr = getCaseEntry55(ACTIVE_LINK.allowedHeaderValues, headerName);
        if (Array.isArray(arr) && arr.length > 0) {
          var out = new Set();
          arr.forEach(function(v) { out.add(normValUp55(v)); });
          return out;
        }
      }
    } catch (e) {}
    return null;
  }

  function getAllSubValuesForHeader55(headerName) {
    var curObj = getPeriodObj55(getActivePeriod55());
    var lyObj  = getPeriodObj55(getLyPeriodKey55(getActivePeriod55()));
    var map = {};

    function ingest(pObj, isLy) {
      if (!pObj || !pObj.attributes) return;
      var aObj = getCaseEntry55(pObj.attributes, headerName);
      if (!aObj) return;
      var vals = Array.isArray(aObj.values) ? aObj.values : Object.keys(aObj.totals || {});
      vals.forEach(function(v) {
        var nk = normValUp55(v);
        if (!map[nk]) map[nk] = { norm: nk, raw: v, curQ: 0, curNet: 0, lyQ: 0, lyNet: 0 };
        var tm = aObj.totalsMetrics ? aObj.totalsMetrics[v] : null;
        var q = tm ? (Number(tm[0]) || 0) : (Number(aObj.totals && aObj.totals[v]) || 0);
        var n = tm ? (Number(tm[1]) || 0) : 0;
        if (isLy) { map[nk].lyQ += q; map[nk].lyNet += n; }
        else { map[nk].curQ += q; map[nk].curNet += n; }
      });
    }
    ingest(curObj, false);
    ingest(lyObj, true);

    return Object.values(map).sort(function(a, b) {
      return (b.curQ - a.curQ) || (b.lyQ - a.lyQ) || a.raw.localeCompare(b.raw);
    });
  }

  function isSubValSelected55(rawVal, mode, customSet, defaultSet) {
    var nk = normValUp55(rawVal);
    if (mode === 'CUSTOM' && customSet instanceof Set) {
      return customSet.has(nk);
    }
    if (defaultSet instanceof Set) {
      return defaultSet.has(nk);
    }
    return String(rawVal || '').trim().toUpperCase().indexOf('PROMO') === -1;
  }

  // =========================================================================
  // 3. EXACT HEADER AGGREGATOR (GRAND TOTAL + PER-MANAGER + PER-STORE)
  // =========================================================================
  function computePeriodHeaderBreakdown55(pObj, headerName, mode, customSet, flt) {
    var out = {
      qty: 0, net: 0, mrp: 0, disc: 0, hasData: false,
      origQty: 0, origNet: 0, origMrp: 0, origDisc: 0,
      byMgr: {},
      byStore: {}
    };
    if (!pObj) return out;

    var hasFilter = !!(flt && (flt.clusterUp || flt.partyLow));
    if (pObj.grandTotal && !hasFilter) {
      out.origQty  = Number(pObj.grandTotal.qty) || 0;
      out.origNet  = Number(pObj.grandTotal.net) || 0;
      out.origMrp  = Number(pObj.grandTotal.mrp) || 0;
      out.origDisc = Number(pObj.grandTotal.disc) || 0;
    }

    var aObj = (pObj.attributes && headerName) ? getCaseEntry55(pObj.attributes, headerName) : null;
    var defaultSet = (mode === 'WITHOUT_PROMO') ? getDefaultWithoutPromoSet55(headerName) : null;
    if (!aObj) return out;

    var unitW = {};
    var globalExact = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (aObj.totalsMetrics) {
      Object.keys(aObj.totalsMetrics).forEach(function(v) {
        var m = aObj.totalsMetrics[v];
        if (!Array.isArray(m)) return;
        var q = Number(m[0]) || 0, n = Number(m[1]) || 0, mr = Number(m[2]) || 0, d = Number(m[3]) || 0;
        var absQ = Math.abs(q) || 1;
        unitW[v] = { netPerQ: n / absQ, mrpPerQ: mr / absQ, discPerQ: d / absQ };

        if (isSubValSelected55(v, mode, customSet, defaultSet)) {
          globalExact.qty  += q;
          globalExact.net  += n;
          globalExact.mrp  += mr;
          globalExact.disc += d;
          globalExact.hasData = true;
        }
      });
    }

    function calcEntityFromAttrMap(attrMap, fullRec) {
      var fullQ = Number(fullRec.qty) || 0;
      var fullN = Number(fullRec.net) || 0;
      var fullM = Number(fullRec.mrp) || 0;
      var fullD = Number(fullRec.disc) || 0;
      if (!attrMap || typeof attrMap !== 'object') return { qty: 0, net: 0, mrp: 0, disc: 0 };

      var selQ = 0, totMapQ = 0;
      var selEstN = 0, totEstN = 0;
      var selEstM = 0, totEstM = 0;
      var selEstD = 0, totEstD = 0;

      var ks = Object.keys(attrMap);
      for (var i = 0; i < ks.length; i++) {
        var v = ks[i];
        var q = Number(attrMap[v]) || 0;
        if (q === 0) continue;
        var w = unitW[v];
        var eN = w ? (q * w.netPerQ) : q;
        var eM = w ? (q * w.mrpPerQ) : q;
        var eD = w ? (q * w.discPerQ) : q;

        totMapQ += q;
        totEstN += eN; totEstM += eM; totEstD += eD;

        if (isSubValSelected55(v, mode, customSet, defaultSet)) {
          selQ += q;
          selEstN += eN; selEstM += eM; selEstD += eD;
        }
      }

      if (selQ === 0) return { qty: 0, net: 0, mrp: 0, disc: 0 };
      if (selQ === totMapQ && Math.abs(totMapQ - fullQ) <= 1) {
        return { qty: Math.round(selQ), net: Math.round(fullN), mrp: Math.round(fullM), disc: Math.round(fullD) };
      }

      var rN = (Math.abs(totEstN) > 0.01) ? Math.min(1, Math.max(0, selEstN / totEstN)) : (fullQ ? Math.min(1, Math.max(0, selQ / fullQ)) : 0);
      var rM = (Math.abs(totEstM) > 0.01) ? Math.min(1, Math.max(0, selEstM / totEstM)) : rN;
      var rD = (Math.abs(totEstD) > 0.01) ? Math.min(1, Math.max(0, selEstD / totEstD)) : rN;

      var netV  = Math.round(fullN * rN);
      var mrpV  = Math.round(fullM * rM);
      var discV = Math.round(fullD * rD);
      if (discV === 0 && mrpV > netV && fullD > 0) discV = mrpV - netV;
      return { qty: Math.round(selQ), net: netV, mrp: mrpV, disc: discV };
    }

    var filteredSum = { qty: 0, net: 0, mrp: 0, disc: 0 };
    if (Array.isArray(pObj.stores)) {
      for (var si = 0; si < pObj.stores.length; si++) {
        var st = pObj.stores[si];
        if (!st) continue;
        var pUp = String(st.party || '').trim().toUpperCase();
        var mUp = String(st.manager || 'Unassigned').trim().toUpperCase();

        var stMap = aObj.byStore ? getCaseEntry55(aObj.byStore, st.party) : null;
        var stRes = calcEntityFromAttrMap(stMap, st);
        out.byStore[pUp] = stRes;

        var passFilter = true;
        if (flt && flt.clusterUp && mUp !== flt.clusterUp) passFilter = false;
        if (flt && flt.partyLow && pUp.toLowerCase().indexOf(flt.partyLow) === -1) passFilter = false;
        if (passFilter) {
          filteredSum.qty  += stRes.qty;
          filteredSum.net  += stRes.net;
          filteredSum.mrp  += stRes.mrp;
          filteredSum.disc += stRes.disc;
          if (hasFilter) {
            out.origQty  += Number(st.qty) || 0;
            out.origNet  += Number(st.net) || 0;
            out.origMrp  += Number(st.mrp) || 0;
            out.origDisc += Number(st.disc) || 0;
          }
        }

        if (!out.byMgr[mUp]) out.byMgr[mUp] = { qty: 0, net: 0, mrp: 0, disc: 0 };
        out.byMgr[mUp].qty  += stRes.qty;
        out.byMgr[mUp].net  += stRes.net;
        out.byMgr[mUp].mrp  += stRes.mrp;
        out.byMgr[mUp].disc += stRes.disc;
      }
    }

    if (Array.isArray(pObj.managers)) {
      for (var mi = 0; mi < pObj.managers.length; mi++) {
        var mg = pObj.managers[mi];
        if (!mg || !mg.manager) continue;
        var mu = String(mg.manager).trim().toUpperCase();
        if (!out.byMgr[mu]) {
          var mgMap = aObj.byManager ? getCaseEntry55(aObj.byManager, mg.manager) : null;
          out.byMgr[mu] = calcEntityFromAttrMap(mgMap, mg);
        }
      }
    }

    if (!hasFilter && globalExact.hasData) {
      out.qty  = Math.round(globalExact.qty);
      out.net  = Math.round(globalExact.net);
      out.mrp  = Math.round(globalExact.mrp);
      out.disc = Math.round(globalExact.disc);
      out.hasData = true;
    } else {
      out.qty  = Math.round(filteredSum.qty);
      out.net  = Math.round(filteredSum.net);
      out.mrp  = Math.round(filteredSum.mrp);
      out.disc = Math.round(filteredSum.disc);
      out.hasData = (out.qty !== 0 || out.net !== 0 || globalExact.hasData);
    }

    return out;
  }

  function sumPeriodDailyByDayRange55(pObj, minDay, maxDay, flt) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return out;
    var hasFilter = !!(flt && (flt.clusterUp || flt.partyLow));
    var pList = pObj.daily.p || [], cList = pObj.daily.c || [];
    for (var i = 0; i < pObj.daily.r.length; i++) {
      var dr = pObj.daily.r[i];
      if (!dr) continue;
      var iso = String(dr[0] || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso === '9999-99-99') continue;
      var day = parseInt(iso.slice(8, 10), 10);
      if (day < minDay || day > maxDay) continue;
      if (!hasFilter) {
        out.qty += Number(dr[2]) || 0; out.net += Number(dr[3]) || 0;
        out.mrp += Number(dr[4]) || 0; out.disc += Number(dr[5]) || 0;
        out.hasData = true;
      } else {
        var ents = Array.isArray(dr[6]) ? dr[6] : [];
        for (var j = 0; j < ents.length; j++) {
          var e = ents[j];
          if (flt.clusterUp && String(cList[e[1]] || '').trim().toUpperCase() !== flt.clusterUp) continue;
          if (flt.partyLow && String(pList[e[0]] || '').toLowerCase().indexOf(flt.partyLow) === -1) continue;
          out.qty += Number(e[2]) || 0; out.net += Number(e[3]) || 0;
          out.mrp += Number(e[4]) || 0; out.disc += Number(e[5]) || 0;
          out.hasData = true;
        }
      }
    }
    return out;
  }

  function scaleDailyToHeader55(dailyRaw, periodHdrBreak) {
    if (!dailyRaw || !dailyRaw.hasData) return { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    if (!periodHdrBreak || !periodHdrBreak.hasData) return { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
    function sc(k, origK) {
      var o = periodHdrBreak[origK] || 0;
      if (o <= 0) return 0;
      var r = Math.min(1, Math.max(0, (periodHdrBreak[k] || 0) / o));
      return Math.round((dailyRaw[k] || 0) * r);
    }
    return {
      qty: sc('qty', 'origQty'),
      net: sc('net', 'origNet'),
      mrp: sc('mrp', 'origMrp'),
      disc: sc('disc', 'origDisc'),
      hasData: true
    };
  }

  function findLatestDayInMonth55(pObj) {
    if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return 31;
    var maxIso = '';
    for (var i = 0; i < pObj.daily.r.length; i++) {
      var iso = String(pObj.daily.r[i][0] || '');
      if (/^\d{4}-\d{2}-\d{2}$/.test(iso) && iso !== '9999-99-99' && iso > maxIso) maxIso = iso;
    }
    return maxIso ? parseInt(maxIso.slice(8, 10), 10) : 31;
  }

  function getSelectionSummaryLabel55(headerName, mode, customSet) {
    if (mode === 'WITHOUT_PROMO') return headerName + ' (Without Promo)';
    if (customSet instanceof Set) {
      var arr = Array.from(customSet).map(function(v) { return v === '__BLANK_ATTR__' ? '(BLANK)' : v; });
      if (arr.length === 1) return headerName + ': ' + arr[0];
      if (arr.length <= 3) return headerName + ': ' + arr.join(', ');
      return headerName + ' (' + arr.length + ' Selected)';
    }
    return headerName;
  }

  function pctBadgeHero55(curV, lyV, lyHasData) {
    if (!lyHasData || !lyV) {
      if (curV > 0) return '<span class="khm55-pct is-new">★ NEW</span>';
      return '<span class="khm55-pct" style="background:rgba(100,116,139,0.25);color:#94a3b8;">0.0%</span>';
    }
    var p = ((curV - lyV) / Math.abs(lyV)) * 100;
    return '<span class="khm55-pct ' + (p >= 0 ? 'is-up' : 'is-dn') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }

  function pctBadgeTable55(curV, lyV) {
    if (typeof calcGrowthBadgeHtml === 'function') return calcGrowthBadgeHtml(curV, lyV);
    if (!lyV) return curV > 0 ? '<span style="background:#e0f2fe;color:#0284c7;padding:2px 6px;border-radius:5px;font-size:10px;font-weight:800;">★ NEW</span>' : '0.0%';
    var p = (((curV - lyV) / Math.abs(lyV)) * 100).toFixed(1);
    return '<span style="color:' + (Number(p) >= 0 ? '#16a34a' : '#dc2626') + ';font-weight:800;">' + (Number(p) >= 0 ? '+' : '') + p + '%</span>';
  }

  // =========================================================================
  // 4. MOUNT POWER BUTTON IN TOP BAR
  // =========================================================================
  function mountPowerButton55() {
    var anchor = document.getElementById('kritoTopCalWrapV1648');
    if (!anchor) {
      var sels = document.querySelectorAll('select');
      for (var i = 0; i < sels.length; i++) {
        var opts = sels[i].options;
        for (var j = 0; j < opts.length; j++) {
          var v = String(opts[j].value || '');
          if (/^[A-Z]{3}-\d{4}$/.test(v) || v.indexOf('FULL_FY::') === 0) {
            anchor = sels[i];
            break;
          }
        }
        if (anchor) break;
      }
    }
    if (!anchor || !anchor.parentElement) return;

    var wrap = document.getElementById('kritoHdrMainBtnWrapV1655');
    if (!wrap) {
      wrap = document.createElement('span');
      wrap.id = 'kritoHdrMainBtnWrapV1655';
      wrap.className = 'khm55-btn-wrap';
    }

    var lbl = STATE.active
      ? ('⚡ Main: ' + getSelectionSummaryLabel55(STATE.headerName, STATE.mode, STATE.customVals))
      : '⚡ Header ➔ Main Qty/Val';
    if (lbl.length > 34) lbl = lbl.slice(0, 32) + '…';

    var desiredHtml =
      '<button type="button" id="kritoHdrMainPowerBtnV1655" class="khm55-btn' + (STATE.active ? ' is-active' : '') + '" title="Convert selected Header Qty & Value into Main Qty, Value & Growth %">' + esc55(lbl) + '</button>' +
      (STATE.active ? '<button type="button" id="kritoHdrMainClrBtnV1655" class="khm55-clr-btn" title="Reset back to Normal Main Qty & Value">✖</button>' : '');

    if (wrap.innerHTML !== desiredHtml) wrap.innerHTML = desiredHtml;
    if (wrap.previousElementSibling !== anchor) {
      anchor.insertAdjacentElement('afterend', wrap);
    }
  }

  // =========================================================================
  // 5. HEADER SELECTION POPUP MODAL (DEFAULT: Master_GROUP NAME5)
  // =========================================================================
  function buildDraftDefaultSet55(headerName) {
    var allSubs = getAllSubValuesForHeader55(headerName);
    var defSet = getDefaultWithoutPromoSet55(headerName);
    var out = new Set();
    allSubs.forEach(function(item) {
      if (defSet instanceof Set) {
        if (defSet.has(item.norm)) out.add(item.norm);
      } else if (String(item.raw || '').toUpperCase().indexOf('PROMO') === -1) {
        out.add(item.norm);
      }
    });
    return out;
  }

  function openHeaderPickerModal55() {
    var avail = getAvailableHeaders55();
    if (avail.length === 0) {
      alert('⚠️ Is Brand / Tab mein abhi koi Header data available nahi hai.');
      return;
    }

    STATE.draftHeader = (STATE.active && STATE.headerName && avail.indexOf(STATE.headerName) !== -1)
      ? STATE.headerName
      : avail[0];

    STATE.draftMode = STATE.active ? STATE.mode : 'WITHOUT_PROMO';
    STATE.draftSearch = '';
    if (STATE.active && STATE.mode === 'CUSTOM' && STATE.customVals instanceof Set) {
      STATE.draftVals = new Set(STATE.customVals);
    } else {
      STATE.draftVals = buildDraftDefaultSet55(STATE.draftHeader);
    }
    STATE.modalOpen = true;
    renderHeaderPickerModal55();
  }

  window.closeHdrMainModalV1655 = function() {
    STATE.modalOpen = false;
    modalRoot.innerHTML = '';
  };

  function renderHeaderPickerModal55() {
    if (!STATE.modalOpen) { modalRoot.innerHTML = ''; return; }
    var avail = getAvailableHeaders55();
    var hdr = STATE.draftHeader || avail[0] || '';
    var allSubs = getAllSubValuesForHeader55(hdr);
    var qLow = String(STATE.draftSearch || '').trim().toLowerCase();
    var selSet = STATE.draftVals instanceof Set ? STATE.draftVals : new Set();

    var curObj = getPeriodObj55(getActivePeriod55());
    var lyObj  = getPeriodObj55(getLyPeriodKey55(getActivePeriod55()));
    var flt = getActiveClusterAndPartyFilter55();

    var previewCur = computePeriodHeaderBreakdown55(curObj, hdr, STATE.draftMode, selSet, flt);
    var previewLy  = computePeriodHeaderBreakdown55(lyObj,  hdr, STATE.draftMode, selSet, flt);

    var hdrOptsHtml = avail.map(function(h) {
      return '<option value="' + esc55(h) + '"' + (h === hdr ? ' selected' : '') + '>📌 ' + esc55(h) + '</option>';
    }).join('');

    var chipsHtml = allSubs.filter(function(item) {
      return !qLow || item.raw.toLowerCase().indexOf(qLow) !== -1;
    }).map(function(item) {
      var isOn = selSet.has(item.norm);
      return '<label class="khm55-chip' + (isOn ? ' is-on' : '') + '">' +
        '<span style="display:inline-flex;align-items:center;gap:6px;min-width:0;overflow:hidden;">' +
          '<input type="checkbox" data-khm55-val="' + esc55(item.norm) + '"' + (isOn ? ' checked' : '') + '>' +
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="' + esc55(item.raw) + '">' + esc55(item.raw) + '</span>' +
        '</span>' +
        '<span class="khm55-chip-meta">' + fmtQ55(item.curQ) + '</span>' +
      '</label>';
    }).join('');

    if (!chipsHtml) chipsHtml = '<div style="grid-column:1/-1;text-align:center;color:#64748b;font-size:12px;padding:12px;">No matching sub-values found.</div>';

    modalRoot.innerHTML =
      '<div class="khm55-backdrop" onclick="if(event.target===this) window.closeHdrMainModalV1655();">' +
        '<div class="khm55-modal">' +
          '<div class="khm55-mhead">' +
            '<div>' +
              '<div style="font-size:15.5px;font-weight:900;">⚡ Convert Header Qty &amp; Value ➔ Main Qty, Value &amp; Growth %</div>' +
              '<div style="font-size:11px;color:#e9d5ff;margin-top:2px;">Select Header (Default: Master_GROUP NAME5) — All Main Totals, Store Tables &amp; Growth % will update</div>' +
            '</div>' +
            '<button type="button" onclick="window.closeHdrMainModalV1655()" style="background:#ef4444;color:#fff;border:none;padding:5px 12px;border-radius:7px;font-size:12px;font-weight:800;cursor:pointer;">✖</button>' +
          '</div>' +
          '<div class="khm55-mbody">' +
            '<div class="khm55-mfield">' +
              '<label>1. Select Header (Default: Master_GROUP NAME5)</label>' +
              '<select id="khm55HeaderSel" class="khm55-msel">' + hdrOptsHtml + '</select>' +
            '</div>' +
            '<div class="khm55-qbar">' +
              '<span style="font-size:11.5px;font-weight:900;color:#334155;">2. Select Items (' + selSet.size + '/' + allSubs.length + ' Ticked):</span>' +
              '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
                '<button type="button" class="khm55-qbtn' + (STATE.draftMode === 'WITHOUT_PROMO' ? ' is-prim' : '') + '" data-khm55-quick="NO_PROMO">✅ Without Promo (Default)</button>' +
                '<button type="button" class="khm55-qbtn" data-khm55-quick="ALL">☑️ Select All</button>' +
                '<button type="button" class="khm55-qbtn" data-khm55-quick="NONE">⬜ Clear All</button>' +
              '</div>' +
            '</div>' +
            '<input type="text" id="khm55SearchInp" class="khm55-search" value="' + esc55(STATE.draftSearch) + '" placeholder="🔍 Search item (e.g. SHIRTS, TROUSERS, JACKETS)...">' +
            '<div class="khm55-chiplist">' + chipsHtml + '</div>' +
            '<div class="khm55-preview">' +
              '<div><div class="pl">Converted Main Qty</div><div class="pv" style="color:#34d399;">' + fmtQ55(previewCur.qty) + '</div><div style="font-size:10px;color:#94a3b8;">Full: ' + fmtQ55(previewCur.origQty) + '</div></div>' +
              '<div><div class="pl">Converted Main Value</div><div class="pv" style="color:#38bdf8;">' + fmtI55(previewCur.net) + '</div><div style="font-size:10px;color:#94a3b8;">Full: ' + fmtI55(previewCur.origNet) + '</div></div>' +
              '<div><div class="pl">LY Qty &amp; Growth</div><div class="pv" style="color:#fbbf24;">' + fmtQ55(previewLy.qty) + '</div><div style="margin-top:2px;">' + pctBadgeHero55(previewCur.qty, previewLy.qty, previewLy.hasData) + '</div></div>' +
              '<div><div class="pl">LY Value &amp; Growth</div><div class="pv" style="color:#c084fc;">' + fmtI55(previewLy.net) + '</div><div style="margin-top:2px;">' + pctBadgeHero55(previewCur.net, previewLy.net, previewLy.hasData) + '</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="khm55-mfoot">' +
            '<button type="button" data-khm55-act="RESET" style="padding:8px 13px;border-radius:8px;border:1.5px solid #fca5a5;background:#fee2e2;color:#b91c1c;font-size:12px;font-weight:800;cursor:pointer;">🔄 Normal Main Data (OFF)</button>' +
            '<div style="display:flex;gap:8px;">' +
              '<button type="button" onclick="window.closeHdrMainModalV1655()" style="padding:8px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;color:#334155;font-size:12px;font-weight:800;cursor:pointer;">Cancel</button>' +
              '<button type="button" data-khm55-act="APPLY" style="padding:8px 18px;border-radius:8px;border:none;background:linear-gradient(135deg,#7c3aed,#db2777);color:#ffffff;font-size:12.5px;font-weight:900;cursor:pointer;box-shadow:0 3px 12px rgba(124,58,237,0.35);">⚡ Apply to Main Qty &amp; Value</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // =========================================================================
  // 6. APPLY HEADER ➔ MAIN CONVERSION ACROSS HERO CARDS, 4-ROW LY & TABLES
  // =========================================================================
  function findHeroKpiCards55() {
    var result = [];
    var grids = document.querySelectorAll('div');
    for (var i = 0; i < grids.length; i++) {
      var el = grids[i];
      if (el.closest('#kritoHdrMainModalRootV1655') || el.closest('#kritoCalModalRootV1648') || el.closest('#kritoReportsPanelV1631') || el.closest('#kritoBaSummaryBoxV1653') || el.closest('.fs-modal-card')) continue;
      var kids = el.children;
      if (kids.length < 2 || kids.length > 5) continue;
      var txt0 = (kids[0].textContent || '').toUpperCase();
      var txtAll = (el.textContent || '').toUpperCase();
      if ((txt0.indexOf('TOTAL QTY') !== -1 || kids[0].getAttribute('data-khm55-metric') === 'qty') && (txtAll.indexOf('VALUE') !== -1 || txtAll.indexOf('MRP') !== -1) && txtAll.indexOf('PER DAY SALE') === -1) {
        for (var k = 0; k < kids.length; k++) {
          var kt = (kids[k].textContent || '').toUpperCase();
          var mKey = kids[k].getAttribute('data-khm55-metric') || '';
          if (!mKey) {
            if (kt.indexOf('DISCOUNT') !== -1) mKey = 'disc';
            else if (kt.indexOf('TOTAL MRP') !== -1) mKey = 'mrp';
            else if (kt.indexOf('VALUE') !== -1) mKey = 'net';
            else if (kt.indexOf('QTY') !== -1) mKey = 'qty';
          }
          if (mKey) {
            kids[k].setAttribute('data-khm55-metric', mKey);
            result.push({ el: kids[k], metric: mKey });
          }
        }
        if (result.length >= 2) break;
        result = [];
      }
    }
    return result;
  }

  function build4LyRowsHtml55(metricKey, hdrLbl, curMthTill, lyMthTill, curMthFull, lyMthFull, curYrTill, lyYrTill, curYrFull, lyYrFull, refMonth, lyMonth, refFy, lyFy, tillTag) {
    var isQty = (metricKey === 'qty');
    var fmt = isQty ? fmtQ55 : fmtI55;
    function rHtml(lbl, sub, lyV, curV, lyHas) {
      return '<div class="krito-ly4-row-v1648">' +
        '<div class="krito-ly4-lbl-v1648">' + lbl + (sub ? ('<span class="krito-ly4-subcur-v1648">' + sub + '</span>') : '') + '</div>' +
        '<div class="krito-ly4-right-v1648">' +
          '<span class="krito-ly4-val-v1648">' + (lyHas ? fmt(lyV) : '-') + '</span>' +
          pctBadgeHero55(curV, lyV, lyHas) +
        '</div>' +
      '</div>';
    }
    return '<div class="krito-ly4-wrap-v1648" data-khm55-ly4="1">' +
      '<div class="krito-ly4-hdrtag-v1649"><span>⚡ ' + esc55(hdrLbl) + '</span></div>' +
      rHtml('Curr Mth LY <b>(' + esc55(tillTag) + ')</b>', '', lyMthTill[metricKey], curMthTill[metricKey], lyMthTill.hasData) +
      rHtml('Curr Mth LY <b>(Full ' + esc55(lyMonth) + ')</b>', '', lyMthFull[metricKey], curMthFull[metricKey], lyMthFull.hasData) +
      rHtml('Curr Yr LY <b>(' + esc55(tillTag) + ')</b>', 'YTD ' + esc55(refFy) + ': ' + fmt(curYrTill[metricKey]), lyYrTill[metricKey], curYrTill[metricKey], lyYrTill.hasData) +
      rHtml('Curr Yr LY <b>(Full ' + esc55(lyFy) + ')</b>', '', lyYrFull[metricKey], curYrFull[metricKey], lyYrFull.hasData) +
    '</div>';
  }

  function patchTableToHeaderMain55(table, isStoreTable, curBreak, lyBreak) {
    if (!table) return;
    var theadRow = table.querySelector('thead tr');
    var tbody = table.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var cols = Array.from(theadRow.children).map(function(th, idx) {
      var raw = (th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '')
        .replace(/❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim().toUpperCase();
      var kind = 'OTHER';
      if (raw.indexOf('PARTY / STORE') !== -1) kind = 'PARTY';
      else if (raw.indexOf('LY QTY') === 0) kind = 'LY_QTY';
      else if (raw.indexOf('QTY GROWTH') !== -1) kind = 'QTY_GR';
      else if (raw.indexOf('LY ') === 0 && raw.indexOf('QTY') === -1) kind = 'LY_VAL';
      else if (raw.indexOf('VAL GROWTH') !== -1) kind = 'VAL_GR';
      else if (raw === 'QTY') kind = 'QTY';
      else if (raw === 'MRP') kind = 'MRP';
      else if (raw.indexOf('DIS %') !== -1) kind = 'DIS_PCT';
      else if (raw.indexOf('VALUE') !== -1 && raw.indexOf('BA ') !== 0 && raw.indexOf('BILLED') === -1 && raw.indexOf('RTV') === -1 && raw.indexOf('NET VAL') === -1) kind = 'VALUE';
      return { idx: idx, kind: kind };
    });

    var partyCol = cols.find(function(c) { return c.kind === 'PARTY'; });

    function updateSingleRow(tr, isTotal) {
      if (!tr || tr.tagName !== 'TR') return;
      if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('expand-drawer-row')) return;

      var entName = '';
      if (!isTotal) {
        if (isStoreTable && partyCol && tr.children[partyCol.idx]) {
          var b = tr.children[partyCol.idx].querySelector('b');
          entName = String(b ? b.textContent : tr.children[partyCol.idx].textContent || '').trim().toUpperCase();
        } else if (!isStoreTable && tr.children[0]) {
          entName = String(tr.children[0].textContent || '').replace(/LY ONLY/gi, '').trim().toUpperCase();
        }
      }

      var cRec = isTotal ? curBreak : (isStoreTable ? (curBreak.byStore[entName] || { qty:0, net:0, mrp:0, disc:0 }) : (curBreak.byMgr[entName] || { qty:0, net:0, mrp:0, disc:0 }));
      var lRec = isTotal ? lyBreak  : (isStoreTable ? (lyBreak.byStore[entName]  || { qty:0, net:0, mrp:0, disc:0 }) : (lyBreak.byMgr[entName]  || { qty:0, net:0, mrp:0, disc:0 }));

      for (var c = 0; c < cols.length; c++) {
        var cs = cols[c];
        var td = tr.children[cs.idx];
        if (!td) continue;
        if (cs.kind === 'QTY') {
          td.innerHTML = '<b>' + fmtQ55(cRec.qty) + '</b>';
        } else if (cs.kind === 'VALUE') {
          td.innerHTML = '<b>' + fmtI55(cRec.net) + '</b>';
        } else if (cs.kind === 'LY_QTY') {
          td.innerHTML = isTotal ? ('<b>' + fmtQ55(lRec.qty) + '</b>') : fmtQ55(lRec.qty);
        } else if (cs.kind === 'QTY_GR') {
          td.innerHTML = pctBadgeTable55(cRec.qty, lRec.qty);
        } else if (cs.kind === 'LY_VAL') {
          td.innerHTML = isTotal ? ('<b>' + fmtI55(lRec.net) + '</b>') : fmtI55(lRec.net);
        } else if (cs.kind === 'VAL_GR') {
          td.innerHTML = pctBadgeTable55(cRec.net, lRec.net);
        } else if (cs.kind === 'MRP') {
          td.innerHTML = isTotal ? ('<b>' + fmtI55(cRec.mrp) + '</b>') : fmtI55(cRec.mrp);
        } else if (cs.kind === 'DIS_PCT') {
          var dp = (Number(cRec.mrp) || 0) > 0 ? (((Number(cRec.disc) || 0) / Number(cRec.mrp)) * 100).toFixed(2) : '0.00';
          td.innerHTML = isTotal ? ('<b>' + dp + '%</b>') : (dp + '%');
        }
      }
    }

    var rows = Array.from(tbody.children);
    for (var i = 0; i < rows.length; i++) {
      updateSingleRow(rows[i], rows[i].classList.contains('total-row'));
    }

    var tf = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (tf && tf.children[0]) {
      updateSingleRow(tf.children[0], true);
    }
  }

  function applyHeaderToMainEverywhere55() {
    if (isApplying55) return;
    isApplying55 = true;
    try {
      mountPowerButton55();

      var oldStrip = document.getElementById('kritoHdrMainActiveStripV1655');
      if (!STATE.active) {
        if (oldStrip) oldStrip.remove();
        return;
      }

      var avail = getAvailableHeaders55();
      if (!STATE.headerName || avail.indexOf(STATE.headerName) === -1) {
        if (avail.length === 0) return;
        STATE.headerName = avail[0];
        STATE.mode = 'WITHOUT_PROMO';
        STATE.customVals = null;
      }

      var activeP = getActivePeriod55();
      var lyP     = getLyPeriodKey55(activeP);
      var curObj  = getPeriodObj55(activeP);
      var lyObj   = getPeriodObj55(lyP);
      var flt     = getActiveClusterAndPartyFilter55();
      var showLy  = isCompareLyOn55();

      var curBreak = computePeriodHeaderBreakdown55(curObj, STATE.headerName, STATE.mode, STATE.customVals, flt);
      var lyBreak  = computePeriodHeaderBreakdown55(lyObj,  STATE.headerName, STATE.mode, STATE.customVals, flt);
      var selLabel = getSelectionSummaryLabel55(STATE.headerName, STATE.mode, STATE.customVals);

      var cards = findHeroKpiCards55();
      if (cards.length > 0 && cards[0].el.parentElement) {
        var strip = oldStrip;
        if (!strip) {
          strip = document.createElement('div');
          strip.id = 'kritoHdrMainActiveStripV1655';
          cards[0].el.parentElement.insertAdjacentElement('beforebegin', strip);
        }
        strip.innerHTML =
          '<span>⚡ Header ➔ Main Active: <b style="color:#f0abfc;">' + esc55(selLabel) + '</b> — Main Qty, Value, LY &amp; Growth % converted!</span>' +
          '<span class="khm55-strip-btns">' +
            '<button type="button" id="khm55StripChangeBtn" class="khm55-strip-btn" style="background:#7c3aed;color:#fff;">⚙️ Change Header</button>' +
            '<button type="button" id="khm55StripOffBtn" class="khm55-strip-btn" style="background:#ef4444;color:#fff;">✖ Turn OFF (Normal Data)</button>' +
          '</span>';

        var refMonth = /^[A-Z]{3}-\d{4}$/.test(activeP) ? activeP : '';
        var refFy = refMonth ? monthToFy55(refMonth) : (activeP.indexOf('FULL_FY::') === 0 ? activeP.replace('FULL_FY::', '') : '');
        if (!refMonth && refFy) {
          var fyMsTmp = getMonthsForFy55(refFy);
          for (var tm = fyMsTmp.length - 1; tm >= 0; tm--) { if (getPeriodObj55(fyMsTmp[tm])) { refMonth = fyMsTmp[tm]; break; } }
        }
        var lyMonth = refMonth ? getLyPeriodKey55(refMonth) : '';
        var lyFy = refFy ? shiftFy55(refFy, -1) : '';
        var curMObj = getPeriodObj55(refMonth), lyMObj = getPeriodObj55(lyMonth);
        var cutDay = findLatestDayInMonth55(curMObj);
        var monShort = refMonth ? (SHORT_MON[MON_NUM[refMonth.slice(0, 3)] || 1] || refMonth.slice(0, 3)) : '';
        var tillTag = 'Till ' + cutDay + ' ' + monShort;

        var curMthFullB = computePeriodHeaderBreakdown55(curMObj, STATE.headerName, STATE.mode, STATE.customVals, flt);
        var lyMthFullB  = computePeriodHeaderBreakdown55(lyMObj,  STATE.headerName, STATE.mode, STATE.customVals, flt);
        var lyMthTillB  = scaleDailyToHeader55(sumPeriodDailyByDayRange55(lyMObj, 1, cutDay, flt), lyMthFullB);

        var curFyMs = getMonthsForFy55(refFy), lyFyMs = getMonthsForFy55(lyFy);
        var refIdx = curFyMs.indexOf(refMonth); if (refIdx < 0) refIdx = curFyMs.length - 1;
        var curYrTill = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
        var lyYrTill  = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
        for (var yi = 0; yi <= refIdx; yi++) {
          var cmB = computePeriodHeaderBreakdown55(getPeriodObj55(curFyMs[yi]), STATE.headerName, STATE.mode, STATE.customVals, flt);
          if (cmB.hasData) { curYrTill.qty += cmB.qty; curYrTill.net += cmB.net; curYrTill.mrp += cmB.mrp; curYrTill.disc += cmB.disc; curYrTill.hasData = true; }
          var lmObjI = getPeriodObj55(lyFyMs[yi]);
          var lmFullB = computePeriodHeaderBreakdown55(lmObjI, STATE.headerName, STATE.mode, STATE.customVals, flt);
          var lmPart = (yi === refIdx) ? scaleDailyToHeader55(sumPeriodDailyByDayRange55(lmObjI, 1, cutDay, flt), lmFullB) : lmFullB;
          if (lmPart.hasData) { lyYrTill.qty += lmPart.qty; lyYrTill.net += lmPart.net; lyYrTill.mrp += lmPart.mrp; lyYrTill.disc += lmPart.disc; lyYrTill.hasData = true; }
        }
        var curYrFullB = computePeriodHeaderBreakdown55(getPeriodObj55('FULL_FY::' + refFy), STATE.headerName, STATE.mode, STATE.customVals, flt);
        if (!curYrFullB.hasData) curYrFullB = curYrTill;
        var lyYrFullB = computePeriodHeaderBreakdown55(getPeriodObj55('FULL_FY::' + lyFy), STATE.headerName, STATE.mode, STATE.customVals, flt);
        if (!lyYrFullB.hasData) {
          lyYrFullB = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
          for (var lyi = 0; lyi < lyFyMs.length; lyi++) {
            var pLy = computePeriodHeaderBreakdown55(getPeriodObj55(lyFyMs[lyi]), STATE.headerName, STATE.mode, STATE.customVals, flt);
            if (pLy.hasData) { lyYrFullB.qty += pLy.qty; lyYrFullB.net += pLy.net; lyYrFullB.mrp += pLy.mrp; lyYrFullB.disc += pLy.disc; lyYrFullB.hasData = true; }
          }
        }

        var metaByMetric = {
          qty:  { title: 'TOTAL QTY', valCls: '', fmt: fmtQ55, origK: 'origQty' },
          net:  { title: getActiveType55().replace('_', ' ') + ' NET VALUE', valCls: ' is-net', fmt: fmtI55, origK: 'origNet' },
          mrp:  { title: 'TOTAL MRP', valCls: ' is-mrp', fmt: fmtI55, origK: 'origMrp' },
          disc: { title: 'DISCOUNT', valCls: ' is-disc', fmt: fmtI55, origK: 'origDisc' }
        };

        cards.forEach(function(c) {
          var meta = metaByMetric[c.metric];
          if (!meta) return;
          var cv = curBreak[c.metric] || 0;
          var lv = lyBreak[c.metric] || 0;
          var ov = curBreak[meta.origK] || 0;
          var extraPct = (c.metric === 'disc' && curBreak.mrp > 0) ? (' <span style="font-size:13px;font-weight:800;color:#fda4af;">(' + ((cv / curBreak.mrp) * 100).toFixed(2) + '%)</span>') : '';

          var lyLineHtml = showLy
            ? ('<div class="khm55-hero-lyrow"><span>LY: ' + meta.fmt(lv) + '</span>' + pctBadgeHero55(cv, lv, lyBreak.hasData) + '</div>')
            : '';

          var ly4Html = (showLy && refMonth)
            ? build4LyRowsHtml55(c.metric, selLabel, curMthFullB, lyMthTillB, curMthFullB, lyMthFullB, curYrTill, lyYrTill, curYrFullB, lyYrFullB, refMonth, lyMonth, refFy, lyFy, tillTag)
            : '';

          c.el.innerHTML =
            '<div class="khm55-hero-top">' +
              '<div class="khm55-hero-lbl">⚡ ' + esc55(meta.title) + ' (' + esc55(selLabel) + ')</div>' +
              '<div class="khm55-hero-val' + meta.valCls + '">' + meta.fmt(cv) + extraPct + '</div>' +
              lyLineHtml +
              '<div class="khm55-hero-orig">Original Full (With Promo): ' + meta.fmt(ov) + '</div>' +
            '</div>' +
            ly4Html;
        });
      }

      var mgrBar = document.getElementById('kritoMultiTypeBtnBarV1631');
      if (mgrBar) {
        var mCard = mgrBar.parentElement;
        while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
        if (mCard) patchTableToHeaderMain55(mCard.querySelector('table'), false, curBreak, lyBreak);
      }
      var sTb = document.getElementById('liveStoreTbody');
      if (sTb) patchTableToHeaderMain55(sTb.closest('table'), true, curBreak, lyBreak);

    } finally {
      isApplying55 = false;
    }
  }
  window.applyHeaderToMainEverywhereV1655 = applyHeaderToMainEverywhere55;

  function turnOffHeaderToMain55() {
    STATE.active = false;
    STATE.modalOpen = false;
    modalRoot.innerHTML = '';
    var strip = document.getElementById('kritoHdrMainActiveStripV1655');
    if (strip) strip.remove();
    if (typeof window.renderApp === 'function') window.renderApp();
    else applyHeaderToMainEverywhere55();
  }

  // =========================================================================
  // 7. EVENT LISTENERS & HOOKS
  // =========================================================================
  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#kritoHdrMainPowerBtnV1655') || t.closest('#khm55StripChangeBtn')) {
      ev.preventDefault(); ev.stopPropagation();
      openHeaderPickerModal55();
      return;
    }
    if (t.closest('#kritoHdrMainClrBtnV1655') || t.closest('#khm55StripOffBtn')) {
      ev.preventDefault(); ev.stopPropagation();
      turnOffHeaderToMain55();
      return;
    }

    var qBtn = t.closest('[data-khm55-quick]');
    if (qBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var qAct = qBtn.getAttribute('data-khm55-quick');
      var allSubs = getAllSubValuesForHeader55(STATE.draftHeader);
      if (qAct === 'NO_PROMO') {
        STATE.draftMode = 'WITHOUT_PROMO';
        STATE.draftVals = buildDraftDefaultSet55(STATE.draftHeader);
      } else if (qAct === 'ALL') {
        STATE.draftMode = 'CUSTOM';
        STATE.draftVals = new Set(allSubs.map(function(x) { return x.norm; }));
      } else if (qAct === 'NONE') {
        STATE.draftMode = 'CUSTOM';
        STATE.draftVals = new Set();
      }
      renderHeaderPickerModal55();
      return;
    }

    var actBtn = t.closest('[data-khm55-act]');
    if (actBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var act = actBtn.getAttribute('data-khm55-act');
      if (act === 'RESET') {
        turnOffHeaderToMain55();
      } else if (act === 'APPLY') {
        if (STATE.draftMode === 'CUSTOM' && (!STATE.draftVals || STATE.draftVals.size === 0)) {
          alert('⚠️ Kam se kam 1 item tick karein (ya "Without Promo" chunein).');
          return;
        }
        STATE.active = true;
        STATE.headerName = STATE.draftHeader;
        STATE.mode = STATE.draftMode;
        STATE.customVals = (STATE.draftMode === 'CUSTOM') ? new Set(STATE.draftVals) : null;
        STATE.modalOpen = false;
        modalRoot.innerHTML = '';
        if (typeof window.renderApp === 'function') window.renderApp();
        else applyHeaderToMainEverywhere55();
      }
      return;
    }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'khm55HeaderSel') {
      ev.stopPropagation();
      STATE.draftHeader = el.value || '';
      STATE.draftMode = 'WITHOUT_PROMO';
      STATE.draftSearch = '';
      STATE.draftVals = buildDraftDefaultSet55(STATE.draftHeader);
      renderHeaderPickerModal55();
      return;
    }
    if (el.hasAttribute && el.hasAttribute('data-khm55-val')) {
      ev.stopPropagation();
      var vNorm = el.getAttribute('data-khm55-val');
      if (!(STATE.draftVals instanceof Set)) STATE.draftVals = new Set();
      if (el.checked) STATE.draftVals.add(vNorm);
      else STATE.draftVals.delete(vNorm);
      STATE.draftMode = 'CUSTOM';
      renderHeaderPickerModal55();
      return;
    }
    if (STATE.active) {
      setTimeout(applyHeaderToMainEverywhere55, 60);
      setTimeout(applyHeaderToMainEverywhere55, 220);
    }
  }, true);

  window.addEventListener('input', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'khm55SearchInp') {
      STATE.draftSearch = el.value || '';
      var caret = el.selectionStart;
      renderHeaderPickerModal55();
      var nextInp = document.getElementById('khm55SearchInp');
      if (nextInp) {
        nextInp.focus();
        try { nextInp.setSelectionRange(caret, caret); } catch (e) {}
      }
      return;
    }
    if (STATE.active && el.getAttribute && (el.getAttribute('placeholder') || '').toUpperCase().indexOf('SEARCH PARTY') !== -1) {
      setTimeout(applyHeaderToMainEverywhere55, 65);
    }
  });

  window.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && STATE.modalOpen) {
      ev.stopPropagation();
      window.closeHdrMainModalV1655();
    }
  }, true);

  ['renderApp', 'updateStoreTableBodyOnly', 'applyGlobalFilterEverywhereV1637', 'enforceLinkDefaultEverywhereV1647', 'runAllV1648', 'applyHeroHeaderConnectedLyV1649', 'runAllV1650'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1655) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        applyHeaderToMainEverywhere55();
        return res;
      };
      window[fn]._v1655 = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    applyHeaderToMainEverywhere55();
    setTimeout(applyHeaderToMainEverywhere55, 350);
  }

})();

/* ===== BLOCK S039_upgradeBaBoxAutoDate2PmCutoffAndDatePickerV1656 ===== */
(function upgradeBaBoxAutoDate2PmCutoffAndDatePickerV1656() {

  if (window._kritoV1656LiveInstalled) return;
  window._kritoV1656LiveInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  // =========================================================================
  // 1. CSS FOR DATE PICKER INSIDE RED BOX AREA
  // =========================================================================
  var css = [
    '.kba56-date-wrap{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;}',
    '.kba56-date-inp{margin:0;padding:4px 9px;border-radius:8px;border:1.5px solid #38bdf8;background:#0f172a;color:#f8fafc;font-size:11.5px;font-weight:800;cursor:pointer;outline:none;height:30px;box-sizing:border-box;color-scheme:dark;}',
    '.kba56-date-inp:hover,.kba56-date-inp:focus{border-color:#7dd3fc;background:#1e293b;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1656LiveCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var SHORT_MON_56 = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var STATE56 = {
    manualDateIso: '',
    lastAutoDateIso: '',
    isApplying: false
  };
  window._kritoBaDate2PmStateV1656 = STATE56;

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function normUp56(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function compactKey56(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function canonBrand56(s) {
    var u = normUp56(s);
    if (!u) return '';
    if (u === 'FM' || u.indexOf('FLYING') !== -1) return 'FLYING MACHINE';
    if (u === 'ARW' || u.indexOf('ARROW') !== -1) return 'ARROW';
    if (u === 'BS' || u.indexOf('BEN') !== -1) return 'BENSHERMAN';
    return u;
  }
  function fmtQ56(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function fmtI56(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function fmtIsoNice56(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return iso || '';
    return m[3] + ' ' + (SHORT_MON_56[parseInt(m[2], 10)] || m[2]) + ' ' + m[1];
  }

  // =========================================================================
  // 2. EXACT 2:00 PM CUTOFF RULE:
  //    - Before 2:00 PM (hour < 14) -> Previous Day's Date
  //    - 2:00 PM onwards (hour >= 14) -> Current Date (stays till next day 2:00 PM)
  // =========================================================================
  function getAutoDateIso2PmCutoff56(nowDt) {
    var d = nowDt ? new Date(nowDt.getTime()) : new Date();
    if (d.getHours() < 14) {
      d.setDate(d.getDate() - 1);
    }
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function getActiveDateIso56() {
    if (STATE56.manualDateIso && /^\d{4}-\d{2}-\d{2}$/.test(STATE56.manualDateIso)) {
      return STATE56.manualDateIso;
    }
    var autoIso = getAutoDateIso2PmCutoff56();
    STATE56.lastAutoDateIso = autoIso;
    return autoIso;
  }

  function buildManagerLookup56(brand) {
    var unitToMgr = {}, partyToMgr = {};
    try {
      if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
        var dsList = [];
        if (LIVE_PAYLOAD.datasets) {
          ['TERTIARY', 'STOCK', 'SELL_OUT', 'TARGET_SHEET'].forEach(function(tk) {
            if (LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][brand]) dsList.push(LIVE_PAYLOAD.datasets[tk][brand]);
          });
        }
        if (LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[brand]) dsList.push(LIVE_PAYLOAD.brands[brand]);
        dsList.forEach(function(bObj) {
          Object.keys(bObj).forEach(function(pk) {
            var pObj = bObj[pk];
            if (!pObj || !Array.isArray(pObj.stores)) return;
            pObj.stores.forEach(function(s) {
              if (!s) return;
              var mName = String(s.manager || 'Unassigned').trim();
              if (s.party) {
                partyToMgr[normUp56(s.party)] = mName;
                partyToMgr[compactKey56(s.party)] = mName;
              }
              if (Array.isArray(s.subStores)) {
                s.subStores.forEach(function(sub) {
                  if (sub && sub.store) {
                    var sm = String(sub.manager || s.manager || 'Unassigned').trim();
                    unitToMgr[normUp56(sub.store)] = sm;
                    unitToMgr[compactKey56(sub.store)] = sm;
                  }
                });
              }
            });
          });
        });
      }
    } catch (e) {}
    return { unitToMgr: unitToMgr, partyToMgr: partyToMgr };
  }

  function computeBaMetricsForDate56(targetDateIso) {
    var srcState = window._kritoBaBoxV1654State || window._kritoBaSummaryBoxStateV1653;
    var entries = (srcState && Array.isArray(srcState.entries)) ? srcState.entries : [];
    var brand = canonBrand56(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW') || 'ARROW';

    var clusterSel = document.getElementById('kritoBaBoxClusterSelV1654') || document.getElementById('kritoBaBoxClusterSelV1653');
    var selClusterUp = normUp56(clusterSel ? clusterSel.value : (srcState ? srcState.cluster : 'ALL')) || 'ALL';

    var lookup = buildManagerLookup56(brand);
    var byUnitDate = {};

    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      if (!e || e.dateIso !== targetDateIso) continue;
      if (e.brand && canonBrand56(e.brand) !== brand) continue;

      if (selClusterUp !== 'ALL') {
        var mgr = e.manager
          || lookup.unitToMgr[normUp56(e.unit)]
          || lookup.unitToMgr[compactKey56(e.unit)]
          || lookup.partyToMgr[normUp56(e.party)]
          || lookup.partyToMgr[compactKey56(e.party)]
          || 'Unassigned';
        if (normUp56(mgr) !== selClusterUp) continue;
      }

      var uKey = compactKey56(e.unit || e.party || e.docId);
      var combo = uKey + '||' + e.dateIso;
      if (!byUnitDate[combo] || (Number(e.ts) || 0) >= (Number(byUnitDate[combo].ts) || 0)) {
        byUnitDate[combo] = Object.assign({}, e, { uKey: uKey });
      }
    }

    var qty = 0, val = 0, units = 0;
    Object.values(byUnitDate).forEach(function(rec) {
      qty += Number(rec.dayQty) || 0;
      val += Number(rec.daySale) || 0;
      units++;
    });

    return { qty: qty, val: val, units: units };
  }

  // =========================================================================
  // 3. APPLY STRICTLY TO RED BOX AREA & BA QTY / BA VALUE ONLY
  // =========================================================================
  function applyDateAndMetricsToBaBox56() {
    if (STATE56.isApplying) return;
    var box = document.getElementById('kritoBaSummaryBoxV1653');
    if (!box) return;

    var panelHead = box.querySelector('.kba53-panel-head');
    if (!panelHead) return;

    STATE56.isApplying = true;
    try {
      var activeIso = getActiveDateIso56();
      var niceDate = fmtIsoNice56(activeIso);
      var labelTxt = '📅 SALE DATE (' + niceDate + ')';

      var existingInp = panelHead.querySelector('#kritoBaBoxDateInpV1656');
      var existingLbl = panelHead.querySelector('#kritoBaBoxDateLblV1656');

      if (!existingInp) {
        var firstTitle = panelHead.querySelector('.kba53-panel-title');
        var wrap = document.createElement('div');
        wrap.className = 'kba56-date-wrap';

        var lblSpan = document.createElement('span');
        lblSpan.id = 'kritoBaBoxDateLblV1656';
        lblSpan.className = 'kba53-panel-title';
        lblSpan.textContent = labelTxt;

        var dateInp = document.createElement('input');
        dateInp.type = 'date';
        dateInp.id = 'kritoBaBoxDateInpV1656';
        dateInp.className = 'kba56-date-inp';
        dateInp.value = activeIso;
        dateInp.title = 'Auto current date till next day 2:00 PM (Select any date to view)';

        wrap.appendChild(lblSpan);
        wrap.appendChild(dateInp);

        if (firstTitle && firstTitle.parentElement === panelHead) {
          panelHead.replaceChild(wrap, firstTitle);
        } else {
          panelHead.insertBefore(wrap, panelHead.firstChild);
        }
      } else {
        if (existingLbl && existingLbl.textContent !== labelTxt) {
          existingLbl.textContent = labelTxt;
        }
        if (document.activeElement !== existingInp && existingInp.value !== activeIso) {
          existingInp.value = activeIso;
        }
      }

      var metrics = computeBaMetricsForDate56(activeIso);
      var qtyEl = box.querySelector('.kba53-val.is-qty');
      var valEl = box.querySelector('.kba53-val.is-inr');
      var qtyTxt = fmtQ56(metrics.qty);
      var valTxt = fmtI56(metrics.val);
      if (qtyEl && qtyEl.textContent !== qtyTxt) qtyEl.textContent = qtyTxt;
      if (valEl && valEl.textContent !== valTxt) valEl.textContent = valTxt;

      var badge = panelHead.querySelector('.kba53-sub-badge');
      if (badge) {
        var curBadgeTxt = badge.textContent || '';
        var nextBadgeTxt = curBadgeTxt.replace(/^\s*\d+\s+(Yesterday|Date|Selected)\b/i, metrics.units + ' Date');
        if (nextBadgeTxt !== curBadgeTxt) badge.textContent = nextBadgeTxt;
      }
    } finally {
      STATE56.isApplying = false;
    }
  }

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'kritoBaBoxDateInpV1656') {
      ev.stopPropagation();
      var chosen = String(el.value || '').trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(chosen)) {
        STATE56.manualDateIso = (chosen === getAutoDateIso2PmCutoff56()) ? '' : chosen;
      } else {
        STATE56.manualDateIso = '';
      }
      applyDateAndMetricsToBaBox56();
      return;
    }
    if (el.id === 'kritoBaBoxClusterSelV1654' || el.id === 'kritoBaBoxMonthSelV1654') {
      setTimeout(applyDateAndMetricsToBaBox56, 20);
    }
  }, true);

  var obs56 = new MutationObserver(function() {
    var box = document.getElementById('kritoBaSummaryBoxV1653');
    if (box && !box.querySelector('#kritoBaBoxDateInpV1656')) {
      applyDateAndMetricsToBaBox56();
    }
  });
  obs56.observe(document.body, { childList: true, subtree: true });

  setInterval(function() {
    if (!STATE56.manualDateIso) {
      var nowAuto = getAutoDateIso2PmCutoff56();
      if (nowAuto !== STATE56.lastAutoDateIso) {
        applyDateAndMetricsToBaBox56();
      }
    }
  }, 30000);

  applyDateAndMetricsToBaBox56();
  setTimeout(applyDateAndMetricsToBaBox56, 350);
  setTimeout(applyDateAndMetricsToBaBox56, 1200);

})();

/* ===== BLOCK S040_fixMissingLyOnlyPartiesWithSingleTotalRowV1660 ===== */
(function fixMissingLyOnlyPartiesWithSingleTotalRowV1660() {

  if (window._kritoV1660LiveInstalled) return;
  window._kritoV1660LiveInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  // =========================================================================
  // 1. MINIMAL CSS FOR LY-ONLY PARTY ROWS
  // =========================================================================
  var css = [
    'tr.krito-lyonly-row-v1657{display:none !important;}',
    'tr.krito-lyonly-row-v1660 td{background:#fffbeb !important;color:#334155;font-weight:700;}',
    'tr.krito-lyonly-row-v1660:hover td{background:#fef3c7 !important;}',
    '.krito-lyonly-pill-v1660{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:5px;background:#fef3c7;color:#b45309;border:1px solid #fcd34d;font-size:9.5px;font-weight:900;vertical-align:middle;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1660LiveCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var isRunning60 = false;

  // =========================================================================
  // 2. HELPERS
  // =========================================================================
  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function esc60(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp60(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrandSuffix60(s) {
    return normUp60(s).replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|USPA|US\s*POLO)\s*\)/g, '').replace(/\s+/g, ' ').trim();
  }
  function compactKey60(s) { return stripBrandSuffix60(s).replace(/[^A-Z0-9]/g, ''); }
  function parseDispNum60(txt) {
    var s = String(txt == null ? '' : txt).replace(/[₹,%\s]/g, '').replace(/Qty/gi, '').trim();
    if (!s || s === '-' || s === '—') return 0;
    var n = parseFloat(s);
    return isFinite(n) ? n : 0;
  }
  function fmtQ60(v) {
    if (typeof fmtNum === 'function') return fmtNum(Math.round(Number(v) || 0));
    return Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function fmtI60(v) {
    if (typeof fmtINR === 'function') return fmtINR(Math.round(Number(v) || 0));
    return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
  }
  function growthBadgeHtml60(curV, lyV) {
    if (typeof calcGrowthBadgeHtml === 'function') return calcGrowthBadgeHtml(curV, lyV);
    var c = Number(curV) || 0, l = Number(lyV) || 0;
    if (!l) {
      if (c > 0) return '<span style="background:#e0f2fe;color:#0284c7;padding:2px 7px;border-radius:6px;font-size:11px;font-weight:800;">★ NEW</span>';
      return '<span style="color:#64748b;font-weight:700;">0.0%</span>';
    }
    var p = ((c - l) / Math.abs(l)) * 100;
    var up = p >= 0;
    return '<span style="background:' + (up ? '#dcfce7' : '#fee2e2') + ';color:' + (up ? '#15803d' : '#b91c1c') + ';padding:2px 7px;border-radius:6px;font-size:11px;font-weight:800;">' + (up ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function getCaseEntry60(obj, key) {
    if (!obj || typeof obj !== 'object' || !key) return null;
    if (key in obj) return obj[key];
    var up = normUp60(key);
    var ks = Object.keys(obj);
    for (var i = 0; i < ks.length; i++) {
      if (normUp60(ks[i]) === up) return obj[ks[i]];
    }
    return null;
  }

  function getActiveType60() { return (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY'; }
  function getActiveBrand60() { return (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW'; }
  function getActivePeriod60() { return (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : ''; }
  function getLyPeriodKey60(pk) {
    if (!pk) return '';
    if (typeof getLastYearPeriodKey === 'function') return getLastYearPeriodKey(pk);
    var m = String(pk).match(/^([A-Z]{3})-(\d{4})$/);
    if (m) return m[1] + '-' + (parseInt(m[2], 10) - 1);
    var fy = String(pk).match(/^FULL_FY::(\d{4})-(\d{2})$/);
    if (fy) {
      var sy = parseInt(fy[1], 10) - 1;
      return 'FULL_FY::' + sy + '-' + pad2((sy + 1) % 100);
    }
    return '';
  }
  function getPeriodObj60(pk) {
    try {
      if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD || !pk) return null;
      var tk = getActiveType60(), br = getActiveBrand60();
      if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tk] && LIVE_PAYLOAD.datasets[tk][br] && LIVE_PAYLOAD.datasets[tk][br][pk]) {
        return LIVE_PAYLOAD.datasets[tk][br][pk];
      }
      if (tk === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br] && LIVE_PAYLOAD.brands[br][pk]) {
        return LIVE_PAYLOAD.brands[br][pk];
      }
    } catch (e) {}
    return null;
  }
  function isCompareLyEnabled60() {
    try { if (typeof COMPARE_LY !== 'undefined') return !!COMPARE_LY; } catch (e) {}
    var chks = document.querySelectorAll('input[type="checkbox"]');
    for (var i = 0; i < chks.length; i++) {
      var lbl = chks[i].closest('label') || chks[i].parentElement;
      if (lbl && (lbl.textContent || '').toUpperCase().indexOf('COMPARE LY') !== -1) return !!chks[i].checked;
    }
    return true;
  }

  function getActiveFilters60() {
    var clusterUp = '', globalPartyLow = '', tableSearchLow = '', multiUnitOnly = false;
    try {
      var gf = window._kritoGlobalFilterV1637;
      if (gf) {
        if (gf.cluster) clusterUp = normUp60(gf.cluster);
        if (gf.party) globalPartyLow = String(gf.party).trim().toLowerCase();
      }
    } catch (e) {}

    if (!clusterUp) {
      var sels = document.querySelectorAll('select');
      for (var i = 0; i < sels.length; i++) {
        var o0 = sels[i].options && sels[i].options[0] ? (sels[i].options[0].textContent || '') : '';
        if (o0.toUpperCase().indexOf('ALL CLUSTERS') !== -1) {
          var v = normUp60(sels[i].value);
          if (v && v !== 'ALL') clusterUp = v;
          break;
        }
      }
    }

    var inps = document.querySelectorAll('input[type="text"], input[type="search"]');
    for (var j = 0; j < inps.length; j++) {
      var ph = (inps[j].getAttribute('placeholder') || '').toUpperCase();
      var val = String(inps[j].value || '').trim().toLowerCase();
      if (!val) continue;
      if (ph.indexOf('SEARCH PARTY OR MANAGER') !== -1) tableSearchLow = val;
      else if (ph.indexOf('SEARCH PARTY') !== -1 && !globalPartyLow) globalPartyLow = val;
    }

    var btns = document.querySelectorAll('button');
    for (var k = 0; k < btns.length; k++) {
      var bt = (btns[k].textContent || '').toUpperCase();
      if (bt.indexOf('MULTI-UNIT') !== -1) {
        var cls = (btns[k].className || '').toLowerCase();
        var bg = (btns[k].style && btns[k].style.background) ? btns[k].style.background.toLowerCase() : '';
        if (cls.indexOf('active') !== -1 || bg.indexOf('linear-gradient') !== -1 || bg.indexOf('#2563eb') !== -1 || bg.indexOf('rgb(37, 99, 235)') !== -1) {
          multiUnitOnly = true;
        }
        break;
      }
    }

    var allowedMgrs = null, allowedParties = null;
    try {
      if (typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK) {
        if (Array.isArray(ACTIVE_LINK.allowedManagers) && ACTIVE_LINK.allowedManagers.length > 0 && ACTIVE_LINK.allowedManagers.indexOf('ALL') === -1) {
          allowedMgrs = new Set(ACTIVE_LINK.allowedManagers.map(normUp60));
        }
        if (Array.isArray(ACTIVE_LINK.allowedParties) && ACTIVE_LINK.allowedParties.length > 0 && ACTIVE_LINK.allowedParties.indexOf('ALL') === -1) {
          allowedParties = new Set(ACTIVE_LINK.allowedParties.map(compactKey60));
        }
      }
    } catch (e) {}

    return {
      clusterUp: clusterUp,
      globalPartyLow: globalPartyLow,
      tableSearchLow: tableSearchLow,
      multiUnitOnly: multiUnitOnly,
      allowedMgrs: allowedMgrs,
      allowedParties: allowedParties,
      hasAnyFilter: !!(clusterUp || globalPartyLow || tableSearchLow || multiUnitOnly || allowedMgrs || allowedParties)
    };
  }

  function passesStoreFilters60(storeObj, flt) {
    var pUp = normUp60(storeObj.party);
    var mUp = normUp60(storeObj.manager || 'Unassigned');
    var units = Array.isArray(storeObj.subStores) ? storeObj.subStores.length : 1;

    if (flt.allowedMgrs && !flt.allowedMgrs.has(mUp)) return false;
    if (flt.allowedParties && !flt.allowedParties.has(compactKey60(storeObj.party))) return false;
    if (flt.clusterUp && mUp !== flt.clusterUp) return false;
    if (flt.globalPartyLow && pUp.toLowerCase().indexOf(flt.globalPartyLow) === -1) return false;
    if (flt.tableSearchLow && pUp.toLowerCase().indexOf(flt.tableSearchLow) === -1 && mUp.toLowerCase().indexOf(flt.tableSearchLow) === -1) return false;
    if (flt.multiUnitOnly && units <= 1) return false;
    return true;
  }

  // =========================================================================
  // 3. TRUE COLUMN HEADER DETECTOR + SINGLE TOTAL ROW DEDUPLICATOR
  // =========================================================================
  function isRealColumnHeaderRow60(tr) {
    if (!tr || tr.tagName !== 'TR') return false;
    var txt = (tr.textContent || '').toUpperCase();
    if (txt.indexOf('TOTAL (') !== -1 || txt.indexOf('GRAND TOTAL') !== -1 || txt.indexOf('Σ') !== -1) return false;
    var hasMetric = (txt.indexOf('LY QTY') !== -1 || txt.indexOf('QTY') !== -1);
    var hasEntity = (txt.indexOf('PARTY / STORE') !== -1 || txt.indexOf('MANAGER') !== -1 || txt.indexOf('TERTIARY') !== -1 || txt.indexOf('VALUE') !== -1);
    return hasMetric && hasEntity;
  }

  function isRealTotalRow60(tr, hdrRow) {
    if (!tr || tr.tagName !== 'TR' || tr === hdrRow) return false;
    if (isRealColumnHeaderRow60(tr)) return false;
    if (tr.classList.contains('total-row') || tr.classList.contains('krito-top-total-row')) return true;
    var txt = (tr.textContent || '').toUpperCase();
    return txt.indexOf('TOTAL (') !== -1 || txt.indexOf('GRAND TOTAL') !== -1 || txt.indexOf('Σ') !== -1;
  }

  function scoreTotalRow60(tr) {
    var txt = (tr.textContent || '').trim();
    var score = 0;
    if (txt.indexOf('Σ') !== -1) score += 100000;
    var m = txt.match(/TOTAL\s*\(\s*(\d+)\s*/i);
    if (m) score += parseInt(m[1], 10);
    return score;
  }

  function getCellAtLogicalCol60(tr, targetLogicalIdx) {
    if (!tr || targetLogicalIdx === undefined || targetLogicalIdx < 0) return null;
    var cells = tr.children;
    var logical = 0;
    for (var i = 0; i < cells.length; i++) {
      var cs = Math.max(1, parseInt(cells[i].getAttribute('colspan') || '1', 10) || 1);
      if (targetLogicalIdx >= logical && targetLogicalIdx < logical + cs) return cells[i];
      logical += cs;
    }
    return null;
  }

  function analyzeTableStructure60(table) {
    if (!table) return null;

    Array.from(table.querySelectorAll('tr.krito-lyonly-row-v1657')).forEach(function(r) { r.remove(); });

    var hdrRow = null;
    var thead = table.querySelector('thead');
    if (thead) {
      var thRows = Array.from(thead.children);
      for (var i = 0; i < thRows.length; i++) {
        if (isRealColumnHeaderRow60(thRows[i])) { hdrRow = thRows[i]; break; }
      }
    }
    if (!hdrRow) {
      var allTrs = table.querySelectorAll('tr');
      for (var j = 0; j < Math.min(allTrs.length, 6); j++) {
        if (isRealColumnHeaderRow60(allTrs[j])) { hdrRow = allTrs[j]; break; }
      }
    }
    if (!hdrRow) return null;

    var cols = [];
    var idx = {};
    var cells = Array.from(hdrRow.children);
    var logicalCol = 0;

    for (var c = 0; c < cells.length; c++) {
      var cell = cells[c];
      var cs = Math.max(1, parseInt(cell.getAttribute('colspan') || '1', 10) || 1);
      var raw = (cell.getAttribute('data-orig-title-v1626') || cell.getAttribute('data-orig-title-v1624') || cell.textContent || '')
        .replace(/❄️|Frozen|Freeze/g, '').replace(/\+\s*$/, '').replace(/\s+/g, ' ').trim().toUpperCase();

      var kind = 'OTHER';
      if (raw === '#' || raw === 'S.NO' || raw === 'SR') kind = 'SERIAL';
      else if (raw.indexOf('PARTY / STORE') !== -1 || raw === 'PARTY' || raw === 'STORE') kind = 'PARTY';
      else if (raw.indexOf('UNIT / LOCATION') !== -1) kind = 'UNIT';
      else if (raw === 'MANAGER' || raw.indexOf('CLUSTER MANAGER') !== -1) kind = 'MANAGER';
      else if (raw.indexOf('LY QTY') === 0) kind = 'LY_QTY';
      else if (raw.indexOf('QTY GROWTH') !== -1) kind = 'QTY_GR';
      else if (raw.indexOf('LY ') === 0 && raw.indexOf('QTY') === -1 && raw.indexOf('GROWTH') === -1) kind = 'LY_VAL';
      else if (raw.indexOf('VAL GROWTH') !== -1) kind = 'VAL_GR';
      else if (raw === 'QTY') kind = 'QTY';
      else if (raw === 'MRP') kind = 'MRP';
      else if (raw.indexOf('DIS %') !== -1) kind = 'DIS_PCT';
      else if (
        raw.indexOf('VALUE') !== -1 &&
        raw.indexOf('LY ') !== 0 &&
        raw.indexOf('BA ') !== 0 &&
        raw.indexOf('GROWTH') === -1 &&
        raw.indexOf('BILLED') === -1 &&
        raw.indexOf('RTV') === -1 &&
        raw.indexOf('MRP') === -1 &&
        raw.indexOf('DISCOUNT') === -1 &&
        raw.indexOf('TARGET') === -1 &&
        raw.indexOf('PER DAY') === -1
      ) {
        kind = 'VALUE';
      }

      cols.push({ logicalCol: logicalCol, kind: kind, th: cell });
      if (kind !== 'OTHER' && idx[kind] === undefined) idx[kind] = logicalCol;
      logicalCol += cs;
    }

    var tfoots = Array.from(table.querySelectorAll('tfoot'));
    var primaryFoot = null;
    if (tfoots.length > 0) {
      primaryFoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639') || tfoots[0];
      for (var fi = 0; fi < tfoots.length; fi++) {
        if (tfoots[fi] !== primaryFoot) tfoots[fi].remove();
      }
    }

    var topCandidates = [];
    if (primaryFoot) {
      Array.from(primaryFoot.children).forEach(function(tr) {
        if (tr.tagName === 'TR' && tr !== hdrRow) topCandidates.push(tr);
      });
    }
    if (thead) {
      Array.from(thead.children).forEach(function(tr) {
        if (isRealTotalRow60(tr, hdrRow)) topCandidates.push(tr);
      });
    }

    var topTotalTr = null;
    if (topCandidates.length > 0) {
      topCandidates.sort(function(a, b) { return scoreTotalRow60(b) - scoreTotalRow60(a); });
      topTotalTr = topCandidates[0];
      for (var ti = 1; ti < topCandidates.length; ti++) topCandidates[ti].remove();
    }

    var tbody = table.querySelector('tbody');
    var bottomTotalTr = null;
    if (tbody) {
      var bodyTotals = Array.from(tbody.children).filter(function(tr) { return tr.classList.contains('total-row'); });
      if (bodyTotals.length > 0) {
        bodyTotals.sort(function(a, b) { return scoreTotalRow60(b) - scoreTotalRow60(a); });
        bottomTotalTr = bodyTotals[0];
        for (var bi = 1; bi < bodyTotals.length; bi++) bodyTotals[bi].remove();
      }
    }

    return { hdrRow: hdrRow, cols: cols, idx: idx, topTotalTr: topTotalTr, bottomTotalTr: bottomTotalTr };
  }

  function extractRowPartyName60(tr, partyIdx) {
    var td = getCellAtLogicalCol60(tr, partyIdx);
    if (!td) return '';
    var dp = tr.getAttribute('data-party') || td.getAttribute('data-party');
    if (dp) return String(dp).trim();
    var b = td.querySelector('b');
    var raw = b ? (b.textContent || '') : (td.textContent || '');
    return raw.replace(/LY ONLY/gi, '').replace(/NEW/gi, '').replace(/\s+/g, ' ').trim();
  }

  function setCellHtmlIfChanged60(td, html, plainExpected) {
    if (!td) return;
    if (plainExpected !== undefined && String(td.textContent || '').trim() === plainExpected) return;
    if (td.innerHTML !== html) td.innerHTML = html;
  }

  // =========================================================================
  // 4. EXACT LY STORE METRICS (SUPPORTS NORMAL + v16.55 HEADER-TO-MAIN)
  // =========================================================================
  function buildExactLyStoreList60(lyObj) {
    if (!lyObj || !Array.isArray(lyObj.stores)) return [];

    var hdrSt = window._kritoHeaderToMainStateV1655;
    var useHdrMain = !!(hdrSt && hdrSt.active && hdrSt.headerName);
    var aObj = (useHdrMain && lyObj.attributes) ? getCaseEntry60(lyObj.attributes, hdrSt.headerName) : null;

    var unitW = {};
    var defAllowSet = null;
    if (useHdrMain && aObj) {
      if (hdrSt.mode === 'WITHOUT_PROMO' && typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
        var s = window.getStrictAllowedHeaderSetV1641(hdrSt.headerName);
        if (s instanceof Set && s.size > 0) defAllowSet = s;
      }
      if (aObj.totalsMetrics) {
        Object.keys(aObj.totalsMetrics).forEach(function(v) {
          var m = aObj.totalsMetrics[v];
          if (!Array.isArray(m)) return;
          var q = Number(m[0]) || 0, n = Number(m[1]) || 0;
          var absQ = Math.abs(q) || 1;
          unitW[v] = { netPerQ: n / absQ };
        });
      }
    }

    function isSubValOn60(rawVal) {
      var up = normUp60(rawVal);
      if (up === '' || up === '(BLANK)' || up === 'BLANK' || up.indexOf('ENTER ATTRIBUTES') !== -1) up = '__BLANK_ATTR__';
      if (hdrSt.mode === 'CUSTOM' && hdrSt.customVals instanceof Set) return hdrSt.customVals.has(up);
      if (defAllowSet instanceof Set) return defAllowSet.has(up);
      return String(rawVal || '').toUpperCase().indexOf('PROMO') === -1;
    }

    return lyObj.stores.map(function(st, idx) {
      var qty = Number(st.qty) || 0;
      var net = Number(st.net) || 0;

      if (useHdrMain) {
        if (!aObj || !aObj.byStore) {
          qty = 0; net = 0;
        } else {
          var sMap = getCaseEntry60(aObj.byStore, st.party);
          if (!sMap) {
            qty = 0; net = 0;
          } else {
            var selQ = 0, totQ = 0, selN = 0, totN = 0;
            Object.keys(sMap).forEach(function(v) {
              var qv = Number(sMap[v]) || 0;
              if (!qv) return;
              var w = unitW[v];
              var en = w ? qv * w.netPerQ : qv;
              totQ += qv; totN += en;
              if (isSubValOn60(v)) { selQ += qv; selN += en; }
            });
            if (selQ === 0) { qty = 0; net = 0; }
            else if (selQ === totQ && Math.abs(totQ - qty) <= 1) { qty = Math.round(selQ); }
            else {
              var rn = Math.abs(totN) > 0.01 ? Math.min(1, Math.max(0, selN / totN)) : (qty ? Math.min(1, Math.max(0, selQ / qty)) : 0);
              qty = Math.round(selQ);
              net = Math.round(net * rn);
            }
          }
        }
      }

      return {
        idx: idx,
        party: st.party || '',
        partyUp: normUp60(st.party),
        partyStrip: stripBrandSuffix60(st.party),
        partyComp: compactKey60(st.party),
        manager: st.manager || 'Unassigned',
        managerUp: normUp60(st.manager || 'Unassigned'),
        units: Array.isArray(st.subStores) ? st.subStores.length : 1,
        qty: Math.round(qty),
        net: Math.round(net),
        rawStore: st
      };
    });
  }

  // =========================================================================
  // 5. BUILD CLEAN LY-ONLY STORE ROW (EXACT COLUMN ALIGNMENT & FREEZE SYNC)
  // =========================================================================
  function createLyOnlyRow60(lyItem, serialNum, info, templateCyRow) {
    var tr = document.createElement('tr');
    tr.className = 'krito-lyonly-row-v1660';
    tr.setAttribute('data-krito-lyonly-v1660', lyItem.partyUp);

    var cols = info.cols;
    for (var i = 0; i < cols.length; i++) {
      var cs = cols[i];
      var td = document.createElement('td');

      var tmplTd = templateCyRow ? getCellAtLogicalCol60(templateCyRow, cs.logicalCol) : null;
      if (tmplTd) {
        if (tmplTd.className) td.className = tmplTd.className;
        if (tmplTd.style.display === 'none' || (cs.th && cs.th.style.display === 'none')) td.style.display = 'none';
        if (tmplTd.style.position) td.style.position = tmplTd.style.position;
        if (tmplTd.style.left) td.style.left = tmplTd.style.left;
        if (tmplTd.style.zIndex) td.style.zIndex = tmplTd.style.zIndex;
        if (tmplTd.style.textAlign) td.style.textAlign = tmplTd.style.textAlign;
        if (tmplTd.style.minWidth) td.style.minWidth = tmplTd.style.minWidth;
        if (tmplTd.style.width) td.style.width = tmplTd.style.width;
      } else if (cs.th && cs.th.style.display === 'none') {
        td.style.display = 'none';
      }

      if (cs.kind === 'SERIAL') {
        td.textContent = String(serialNum);
      } else if (cs.kind === 'PARTY') {
        td.innerHTML = '<b>' + esc60(lyItem.party) + '</b><span class="krito-lyonly-pill-v1660">LY ONLY</span>';
      } else if (cs.kind === 'UNIT') {
        td.innerHTML = '<span style="color:#64748b;font-weight:700;">' + lyItem.units + '</span>';
      } else if (cs.kind === 'MANAGER') {
        td.textContent = lyItem.manager;
      } else if (cs.kind === 'QTY') {
        td.innerHTML = '<span style="color:#94a3b8;">0</span>';
      } else if (cs.kind === 'VALUE') {
        td.innerHTML = '<span style="color:#94a3b8;">₹0</span>';
      } else if (cs.kind === 'LY_QTY') {
        td.textContent = fmtQ60(lyItem.qty);
      } else if (cs.kind === 'QTY_GR') {
        td.innerHTML = growthBadgeHtml60(0, lyItem.qty);
      } else if (cs.kind === 'LY_VAL') {
        td.textContent = fmtI60(lyItem.net);
      } else if (cs.kind === 'VAL_GR') {
        td.innerHTML = growthBadgeHtml60(0, lyItem.net);
      } else if (cs.kind === 'MRP') {
        td.innerHTML = '<span style="color:#94a3b8;">₹0</span>';
      } else if (cs.kind === 'DIS_PCT') {
        td.innerHTML = '<span style="color:#94a3b8;">0.00%</span>';
      } else {
        td.innerHTML = '<span style="color:#94a3b8;">-</span>';
      }
      tr.appendChild(td);
    }
    return tr;
  }

  function syncLyOnlyRowStyles60(lyRows, info, templateCyRow) {
    if (!templateCyRow || lyRows.length === 0) return;
    var cols = info.cols;
    for (var r = 0; r < lyRows.length; r++) {
      var tr = lyRows[r];
      for (var i = 0; i < cols.length && i < tr.children.length; i++) {
        var cs = cols[i];
        var td = tr.children[i];
        var tmplTd = getCellAtLogicalCol60(templateCyRow, cs.logicalCol);
        var shouldHide = (tmplTd && tmplTd.style.display === 'none') || (cs.th && cs.th.style.display === 'none');
        td.style.display = shouldHide ? 'none' : '';
        if (tmplTd) {
          td.style.position = tmplTd.style.position || '';
          td.style.left = tmplTd.style.left || '';
          td.style.zIndex = tmplTd.style.zIndex || '';
        }
      }
    }
  }

  // =========================================================================
  // 6. RECONCILE INDIVIDUAL STORE DATA TABLE
  // =========================================================================
  function reconcileStoreTable60(lyObj, lyList, flt) {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;

    var info = analyzeTableStructure60(table);
    if (!info || info.idx.LY_QTY === undefined) return;
    var idx = info.idx;

    var byUp = {}, byStrip = {}, byComp = {};
    for (var i = 0; i < lyList.length; i++) {
      var item = lyList[i];
      if (!byUp[item.partyUp]) byUp[item.partyUp] = [];
      byUp[item.partyUp].push(item);
      if (!byStrip[item.partyStrip]) byStrip[item.partyStrip] = [];
      byStrip[item.partyStrip].push(item);
      if (!byComp[item.partyComp]) byComp[item.partyComp] = [];
      byComp[item.partyComp].push(item);
    }

    var allChildren = Array.from(tbody.children);
    var cyRows = [];
    var existingLyOnlyRows = [];
    var templateCyRow = null;

    for (var r = 0; r < allChildren.length; r++) {
      var tr = allChildren[r];
      if (tr.classList.contains('total-row')) continue;
      if (tr.classList.contains('krito-lyonly-row-v1660')) { existingLyOnlyRows.push(tr); continue; }
      if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('expand-drawer-row')) continue;
      if (!templateCyRow) templateCyRow = tr;
      if (tr.style.display === 'none') continue;
      cyRows.push(tr);
    }

    var consumedLy = new Set();
    var matchedByRow = new Map();

    function claim(bucket) {
      if (!bucket) return null;
      var hits = [];
      for (var k = 0; k < bucket.length; k++) {
        if (!consumedLy.has(bucket[k].idx)) {
          consumedLy.add(bucket[k].idx);
          hits.push(bucket[k]);
        }
      }
      return hits.length > 0 ? hits : null;
    }

    for (var p1 = 0; p1 < cyRows.length; p1++) {
      var hit1 = claim(byUp[normUp60(extractRowPartyName60(cyRows[p1], idx.PARTY))]);
      if (hit1) matchedByRow.set(cyRows[p1], hit1);
    }
    for (var p2 = 0; p2 < cyRows.length; p2++) {
      if (matchedByRow.has(cyRows[p2])) continue;
      var pn2 = extractRowPartyName60(cyRows[p2], idx.PARTY);
      var hit2 = claim(byStrip[stripBrandSuffix60(pn2)]) || claim(byComp[compactKey60(pn2)]);
      if (hit2) matchedByRow.set(cyRows[p2], hit2);
    }

    var sumCurQ = 0, sumCurV = 0, sumLyQ = 0, sumLyV = 0;

    for (var c = 0; c < cyRows.length; c++) {
      var trC = cyRows[c];
      var qtyTd = getCellAtLogicalCol60(trC, idx.QTY);
      var valTd = getCellAtLogicalCol60(trC, idx.VALUE);
      var curQ = qtyTd ? parseDispNum60(qtyTd.textContent) : 0;
      var curV = valTd ? parseDispNum60(valTd.textContent) : 0;
      sumCurQ += curQ;
      sumCurV += curV;

      var mArr = matchedByRow.get(trC);
      var rLyQ = 0, rLyV = 0;
      if (mArr) {
        for (var m = 0; m < mArr.length; m++) { rLyQ += mArr[m].qty; rLyV += mArr[m].net; }
      }
      sumLyQ += rLyQ;
      sumLyV += rLyV;

      var lyQTd = getCellAtLogicalCol60(trC, idx.LY_QTY);
      var grQTd = getCellAtLogicalCol60(trC, idx.QTY_GR);
      var lyVTd = getCellAtLogicalCol60(trC, idx.LY_VAL);
      var grVTd = getCellAtLogicalCol60(trC, idx.VAL_GR);

      if (lyQTd && Math.round(parseDispNum60(lyQTd.textContent)) !== Math.round(rLyQ)) {
        lyQTd.textContent = fmtQ60(rLyQ);
      }
      if (grQTd) setCellHtmlIfChanged60(grQTd, growthBadgeHtml60(curQ, rLyQ));
      if (lyVTd && Math.round(parseDispNum60(lyVTd.textContent)) !== Math.round(rLyV)) {
        lyVTd.textContent = fmtI60(rLyV);
      }
      if (grVTd) setCellHtmlIfChanged60(grVTd, growthBadgeHtml60(curV, rLyV));
    }

    var missingLyItems = [];
    for (var u = 0; u < lyList.length; u++) {
      var li = lyList[u];
      if (consumedLy.has(li.idx)) continue;
      if (li.qty === 0 && li.net === 0) continue;
      if (!passesStoreFilters60(li.rawStore, flt)) continue;
      missingLyItems.push(li);
    }
    missingLyItems.sort(function(a, b) { return (b.net - a.net) || (b.qty - a.qty) || a.party.localeCompare(b.party); });

    for (var ml = 0; ml < missingLyItems.length; ml++) {
      sumLyQ += missingLyItems[ml].qty;
      sumLyV += missingLyItems[ml].net;
    }

    var desiredLySig = cyRows.length + '|' + info.cols.length + '|' + missingLyItems.map(function(x) {
      return x.partyUp + ':' + x.qty + ':' + x.net;
    }).join(';');

    var curLySig = existingLyOnlyRows.length > 0 ? (tbody.getAttribute('data-krito-ly60-sig') || '') : '';
    if (curLySig !== desiredLySig || existingLyOnlyRows.length !== missingLyItems.length) {
      existingLyOnlyRows.forEach(function(rEl) { rEl.remove(); });
      if (missingLyItems.length > 0) {
        var frag = document.createDocumentFragment();
        var startNum = cyRows.length + 1;
        for (var mi = 0; mi < missingLyItems.length; mi++) {
          frag.appendChild(createLyOnlyRow60(missingLyItems[mi], startNum + mi, info, templateCyRow));
        }
        if (info.bottomTotalTr && info.bottomTotalTr.parentElement === tbody) {
          tbody.insertBefore(frag, info.bottomTotalTr);
        } else {
          tbody.appendChild(frag);
        }
      }
      tbody.setAttribute('data-krito-ly60-sig', desiredLySig);
    } else if (existingLyOnlyRows.length > 0) {
      syncLyOnlyRowStyles60(existingLyOnlyRows, info, templateCyRow);
    }

    var totalLabelTxt = missingLyItems.length > 0
      ? ('TOTAL (' + cyRows.length + ' + ' + missingLyItems.length + ' LY)')
      : ('TOTAL (' + cyRows.length + ')');

    function patchTotalTr60(tRow) {
      if (!tRow) return;
      var tParty = getCellAtLogicalCol60(tRow, idx.PARTY);
      var tLyQ = getCellAtLogicalCol60(tRow, idx.LY_QTY);
      var tGrQ = getCellAtLogicalCol60(tRow, idx.QTY_GR);
      var tLyV = getCellAtLogicalCol60(tRow, idx.LY_VAL);
      var tGrV = getCellAtLogicalCol60(tRow, idx.VAL_GR);

      if (tParty && (tParty.textContent || '').toUpperCase().indexOf('TOTAL') !== -1) {
        setCellHtmlIfChanged60(tParty, '<b>' + totalLabelTxt + '</b>', totalLabelTxt);
      }
      if (tLyQ) setCellHtmlIfChanged60(tLyQ, '<b>' + fmtQ60(sumLyQ) + '</b>', fmtQ60(sumLyQ));
      if (tGrQ) setCellHtmlIfChanged60(tGrQ, growthBadgeHtml60(sumCurQ, sumLyQ));
      if (tLyV) setCellHtmlIfChanged60(tLyV, '<b>' + fmtI60(sumLyV) + '</b>', fmtI60(sumLyV));
      if (tGrV) setCellHtmlIfChanged60(tGrV, growthBadgeHtml60(sumCurV, sumLyV));
    }

    patchTotalTr60(info.topTotalTr);
    patchTotalTr60(info.bottomTotalTr);
  }

  // =========================================================================
  // 7. RECONCILE MANAGER-WISE SUMMARY TABLE
  // =========================================================================
  function reconcileManagerTable60(lyObj, lyList, flt) {
    var mgrBar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (!mgrBar) return;
    var card = mgrBar.parentElement;
    while (card && card.parentElement && !card.querySelector('table')) card = card.parentElement;
    var table = card ? card.querySelector('table') : null;
    if (!table) return;

    var info = analyzeTableStructure60(table);
    if (!info || info.idx.LY_QTY === undefined) return;
    var idx = info.idx;
    var tbody = table.querySelector('tbody');
    if (!tbody) return;

    var lyByMgr = {};
    var grandLyQ = 0, grandLyV = 0;
    for (var i = 0; i < lyList.length; i++) {
      var li = lyList[i];
      if (!passesStoreFilters60(li.rawStore, flt)) continue;
      if (!lyByMgr[li.managerUp]) lyByMgr[li.managerUp] = { qty: 0, net: 0 };
      lyByMgr[li.managerUp].qty += li.qty;
      lyByMgr[li.managerUp].net += li.net;
      grandLyQ += li.qty;
      grandLyV += li.net;
    }

    var sumCurQ = 0, sumCurV = 0;
    var rows = Array.from(tbody.children);
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (tr.classList.contains('total-row')) continue;
      if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('krito-inline-attr-drawer-v1634') || tr.classList.contains('expand-drawer-row')) continue;
      if (tr.style.display === 'none') continue;

      var mgrTd = getCellAtLogicalCol60(tr, 0);
      var mgrTxt = mgrTd ? normUp60((mgrTd.textContent || '').replace(/LY ONLY/gi, '')) : '';
      var qtyTd = getCellAtLogicalCol60(tr, idx.QTY);
      var valTd = getCellAtLogicalCol60(tr, idx.VALUE);
      var curQ = qtyTd ? parseDispNum60(qtyTd.textContent) : 0;
      var curV = valTd ? parseDispNum60(valTd.textContent) : 0;
      sumCurQ += curQ;
      sumCurV += curV;

      var mLy = lyByMgr[mgrTxt] || { qty: 0, net: 0 };
      var lyQTd = getCellAtLogicalCol60(tr, idx.LY_QTY);
      var grQTd = getCellAtLogicalCol60(tr, idx.QTY_GR);
      var lyVTd = getCellAtLogicalCol60(tr, idx.LY_VAL);
      var grVTd = getCellAtLogicalCol60(tr, idx.VAL_GR);

      if (lyQTd && Math.round(parseDispNum60(lyQTd.textContent)) !== Math.round(mLy.qty)) lyQTd.textContent = fmtQ60(mLy.qty);
      if (grQTd) setCellHtmlIfChanged60(grQTd, growthBadgeHtml60(curQ, mLy.qty));
      if (lyVTd && Math.round(parseDispNum60(lyVTd.textContent)) !== Math.round(mLy.net)) lyVTd.textContent = fmtI60(mLy.net);
      if (grVTd) setCellHtmlIfChanged60(grVTd, growthBadgeHtml60(curV, mLy.net));
    }

    function patchMgrTot60(tRow) {
      if (!tRow) return;
      var tLyQ = getCellAtLogicalCol60(tRow, idx.LY_QTY);
      var tGrQ = getCellAtLogicalCol60(tRow, idx.QTY_GR);
      var tLyV = getCellAtLogicalCol60(tRow, idx.LY_VAL);
      var tGrV = getCellAtLogicalCol60(tRow, idx.VAL_GR);

      if (tLyQ) setCellHtmlIfChanged60(tLyQ, '<b>' + fmtQ60(grandLyQ) + '</b>', fmtQ60(grandLyQ));
      if (tGrQ) setCellHtmlIfChanged60(tGrQ, growthBadgeHtml60(sumCurQ, grandLyQ));
      if (tLyV) setCellHtmlIfChanged60(tLyV, '<b>' + fmtI60(grandLyV) + '</b>', fmtI60(grandLyV));
      if (tGrV) setCellHtmlIfChanged60(tGrV, growthBadgeHtml60(sumCurV, grandLyV));
    }

    patchMgrTot60(info.topTotalTr);
    patchMgrTot60(info.bottomTotalTr);
  }

  // =========================================================================
  // 8. MASTER RUNNER + SELF-HEALING OBSERVER
  // =========================================================================
  function runFullLyPartiesAndSingleTotal60() {
    if (isRunning60) return;
    isRunning60 = true;
    try {
      var sTb = document.getElementById('liveStoreTbody');
      var sTbl = sTb ? sTb.closest('table') : null;
      if (sTbl) analyzeTableStructure60(sTbl);

      if (!isCompareLyEnabled60()) {
        if (sTb) {
          Array.from(sTb.querySelectorAll('tr.krito-lyonly-row-v1660')).forEach(function(r) { r.remove(); });
          sTb.removeAttribute('data-krito-ly60-sig');
        }
        return;
      }

      try {
        if (window._kritoCalStateV1648 && window._kritoCalStateV1648.active) {
          if (sTb) {
            Array.from(sTb.querySelectorAll('tr.krito-lyonly-row-v1660')).forEach(function(r) { r.remove(); });
            sTb.removeAttribute('data-krito-ly60-sig');
          }
          return;
        }
      } catch (e) {}

      var activeP = getActivePeriod60();
      var lyP = getLyPeriodKey60(activeP);
      var lyObj = getPeriodObj60(lyP);
      if (!lyObj || !Array.isArray(lyObj.stores)) return;

      var flt = getActiveFilters60();
      var lyList = buildExactLyStoreList60(lyObj);
      reconcileStoreTable60(lyObj, lyList, flt);
      reconcileManagerTable60(lyObj, lyList, flt);
    } finally {
      isRunning60 = false;
    }
  }
  window.runFullLyPartiesAndSingleTotalV1660 = runFullLyPartiesAndSingleTotal60;

  var timer60 = null;
  function schedule60(ms) {
    if (timer60) clearTimeout(timer60);
    timer60 = setTimeout(function() {
      timer60 = null;
      runFullLyPartiesAndSingleTotal60();
    }, ms || 95);
  }

  var queuedMicro60 = false;
  var obs60 = new MutationObserver(function() {
    if (isRunning60 || queuedMicro60) return;
    queuedMicro60 = true;
    Promise.resolve().then(function() {
      queuedMicro60 = false;
      runFullLyPartiesAndSingleTotal60();
    });
  });
  obs60.observe(document.body, { childList: true, subtree: true });

  ['renderApp', 'updateStoreTableBodyOnly', 'applyGlobalFilterEverywhereV1637', 'enforceLinkDefaultEverywhereV1647', 'runAllV1648', 'applyHeroHeaderConnectedLyV1649', 'runAllV1650', 'applyHeaderToMainEverywhereV1655', 'runCleanSingleTotalAndLyV1658', 'runMasterLyFixV1659'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1660) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        schedule60(120);
        return res;
      };
      window[fn]._v1660 = true;
    }
  });

  window.addEventListener('input', function(ev) {
    if (ev.target && ev.target.tagName === 'INPUT' && ((ev.target.getAttribute('placeholder') || '').toUpperCase().indexOf('SEARCH') !== -1)) {
      schedule60(140);
    }
  }, true);

  window.addEventListener('change', function(ev) {
    if (ev.target && (ev.target.tagName === 'SELECT' || ev.target.type === 'checkbox')) {
      schedule60(140);
    }
  }, true);

  window.addEventListener('click', function(ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!btn) return;
    var bt = (btn.textContent || '').toUpperCase();
    if (bt.indexOf('MULTI-UNIT') !== -1 || bt.indexOf('HIDE COLUMNS') !== -1 || bt.indexOf('FREEZE') !== -1 || bt.indexOf('REFRESH') !== -1 || bt.indexOf('APPLY') !== -1 || bt.indexOf('OFF') !== -1) {
      schedule60(150);
    }
  }, true);

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    runFullLyPartiesAndSingleTotal60();
    setTimeout(runFullLyPartiesAndSingleTotal60, 220);
    setTimeout(runFullLyPartiesAndSingleTotal60, 900);
  }

})();

/* ===== BLOCK S041_fixHeaderBlinkRootCauseOnLyOnlyRowsV1662 ===== */
(function fixHeaderBlinkRootCauseOnLyOnlyRowsV1662() {

  if (window._kritoV1662LiveInstalled) return;
  window._kritoV1662LiveInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var watchedTbody62 = null;
  var tbodyObs62 = null;

  function syncLyOnlyTypeCellAndHeaderTop62() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var table = tbody.closest('table');
    if (!table) return;

    var theadRow = table.querySelector('thead tr');
    if (!theadRow) return;

    // 1. Locate exact "Type" column index in Individual Store Data
    var ths = Array.from(theadRow.children);
    var typeColIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var th = ths[i];
      if (th.classList.contains('krito-th-type-v1631')) { typeColIdx = i; break; }
      var raw = (th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '')
        .replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
      if (raw === 'TYPE') { typeColIdx = i; break; }
    }

    // 2. Copy active CY row's Type pill (e.g. TERTIARY) into every LY-ONLY row
    if (typeColIdx >= 0) {
      var typeHidden = ths[typeColIdx].classList.contains('krito-col-hidden-v1626');
      var rows = Array.from(tbody.children);
      var templateTypeHtml = '';

      for (var r = 0; r < rows.length; r++) {
        var tr = rows[r];
        if (!tr || tr.tagName !== 'TR') continue;
        if (tr.classList.contains('total-row') || tr.classList.contains('krito-lyonly-row-v1660') || tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row')) continue;
        var tdT = tr.children[typeColIdx];
        if (tdT && tdT.querySelector('.krito-type-pill-v1631')) {
          templateTypeHtml = tdT.innerHTML;
          break;
        }
      }

      if (!templateTypeHtml) {
        var tKey = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
        templateTypeHtml = '<span class="krito-type-pill-v1631 krito-tp-' + tKey + '">' + String(tKey).replace('_', ' ') + '</span>';
      }

      for (var j = 0; j < rows.length; j++) {
        var lTr = rows[j];
        if (!lTr || !lTr.classList.contains('krito-lyonly-row-v1660')) continue;
        var lTd = lTr.children[typeColIdx];
        if (!lTd) continue;
        if (!lTd.querySelector('.krito-type-pill-v1631')) {
          lTd.className = 'krito-td-type-v1631' + (typeHidden ? ' krito-col-hidden-v1626' : '');
          lTd.innerHTML = templateTypeHtml;
        }
      }
    }

    // 3. Keep thead th sticky top synced to actual tfoot height
    var tfoot = table.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (tfoot && tfoot.children.length > 0) {
      var tfH = 0;
      for (var k = 0; k < tfoot.children.length; k++) {
        var rowH = Math.round(tfoot.children[k].getBoundingClientRect().height || tfoot.children[k].offsetHeight || 35);
        if (rowH > 0) tfH += rowH;
      }
      if (tfH > 0) {
        var targetTop = tfH + 'px';
        for (var h = 0; h < ths.length; h++) {
          if (ths[h].style.top !== targetTop) {
            ths[h].style.setProperty('top', targetTop, 'important');
          }
        }
      }
    }

    // 4. Observe ONLY #liveStoreTbody childList (0% interference with PIN screen or thead styles)
    if (watchedTbody62 !== tbody) {
      if (tbodyObs62) { try { tbodyObs62.disconnect(); } catch (e) {} }
      watchedTbody62 = tbody;
      tbodyObs62 = new MutationObserver(function() {
        syncLyOnlyTypeCellAndHeaderTop62();
      });
      tbodyObs62.observe(tbody, { childList: true });
    }
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'applyAllMultiTypeTablesV1631', 'runFullLyPartiesAndSingleTotalV1660'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1662) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        syncLyOnlyTypeCellAndHeaderTop62();
        setTimeout(syncLyOnlyTypeCellAndHeaderTop62, 160);
        return res;
      };
      window[fn]._v1662 = true;
    }
  });

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    syncLyOnlyTypeCellAndHeaderTop62();
    setTimeout(syncLyOnlyTypeCellAndHeaderTop62, 260);
    setTimeout(syncLyOnlyTypeCellAndHeaderTop62, 950);
  }

})();

/* ===== BLOCK S042_installBaStaffLinkPermissionsV1663A ===== */
(function installBaStaffLinkPermissionsV1663A() {

  if (window._kritoV1663ABaPermsInstalled) return;
  window._kritoV1663ABaPermsInstalled = true;

  var FB_PROJECT = 'krito-8feb5';
  var FB_KEY     = 'AIzaSyA6mTlRGDuCcAYhxe10XzfXhv3JzETAxSw';
  var FS_COL     = 'krito_ba_sales';
  var DOC_ID     = '__CFG_BA_PERMS_V1663__';
  var LS_KEY     = 'krito_ba_link_perms_v1663';

  var sp = new URLSearchParams(window.location.search || '');
  var IS_BA_PORTAL = (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name'));

  // =========================================================================
  // 1. SHARED HELPERS & FIRESTORE CLOUD SYNC (WORKS ON ALL PHONES & PCS)
  // =========================================================================
  function esc63A(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp63A(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
  }
  function compactKey63A(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  }
  function canonBrand63A(s) {
    var u = normUp63A(s);
    if (!u) return 'ARROW';
    if (u === 'FM' || u.indexOf('FLYING') !== -1) return 'FLYING MACHINE';
    if (u === 'ARW' || u.indexOf('ARROW') !== -1) return 'ARROW';
    if (u === 'BS' || u.indexOf('BEN') !== -1) return 'BENSHERMAN';
    return u;
  }
  function makeUnitPermKey63A(brand, unit) {
    return canonBrand63A(brand) + '||' + compactKey63A(unit);
  }

  var PERMS_STATE = {
    updatedAtMs: 0,
    units: {}
  };

  function loadPermsLocal63A() {
    try {
      var raw = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (raw && typeof raw === 'object' && raw.units && typeof raw.units === 'object') {
        PERMS_STATE.updatedAtMs = Number(raw.updatedAtMs) || 0;
        PERMS_STATE.units = raw.units;
      }
    } catch (e) {}
  }

  function savePermsLocal63A() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({
        updatedAtMs: PERMS_STATE.updatedAtMs,
        units: PERMS_STATE.units
      }));
    } catch (e) {}
  }

  function getUnitPerm63A(brand, unit) {
    var k1 = makeUnitPermKey63A(brand, unit);
    var rec = PERMS_STATE.units[k1];
    if (!rec) {
      var uComp = compactKey63A(unit);
      if (uComp) {
        var ks = Object.keys(PERMS_STATE.units);
        for (var i = 0; i < ks.length; i++) {
          if (ks[i].split('||')[1] === uComp) { rec = PERMS_STATE.units[ks[i]]; break; }
        }
      }
    }
    return {
      blocked: !!(rec && rec.blocked === true),
      tab_main: !(rec && rec.tab_main === false),
      tab_ly: !(rec && rec.tab_ly === false),
      tab_future: !(rec && rec.tab_future === false)
    };
  }

  function setUnitPermField63A(brand, unit, field, val) {
    var k = makeUnitPermKey63A(brand, unit);
    var cur = getUnitPerm63A(brand, unit);
    cur[field] = !!val;
    if (!cur.blocked && cur.tab_main && cur.tab_ly && cur.tab_future) {
      delete PERMS_STATE.units[k];
    } else {
      PERMS_STATE.units[k] = cur;
    }
    PERMS_STATE.updatedAtMs = Date.now();
    savePermsLocal63A();
  }

  async function fetchPermsFromCloud63A() {
    try {
      var url = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT +
        '/databases/(default)/documents/' + FS_COL + '/' + encodeURIComponent(DOC_ID) +
        '?key=' + encodeURIComponent(FB_KEY) + '&_t=' + Date.now();
      var res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) return false;
      var doc = await res.json();
      if (!doc || !doc.fields || !doc.fields.payloadJson || !doc.fields.payloadJson.stringValue) return false;
      var parsed = JSON.parse(doc.fields.payloadJson.stringValue);
      if (parsed && parsed.units && typeof parsed.units === 'object') {
        var cloudTs = Number(parsed.updatedAtMs) || 0;
        if (cloudTs >= PERMS_STATE.updatedAtMs || Object.keys(PERMS_STATE.units).length === 0) {
          PERMS_STATE.updatedAtMs = cloudTs;
          PERMS_STATE.units = parsed.units;
          savePermsLocal63A();
          return true;
        }
      }
    } catch (e) {}
    return false;
  }

  async function savePermsToCloud63A() {
    PERMS_STATE.updatedAtMs = Date.now();
    savePermsLocal63A();
    try {
      var url = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT +
        '/databases/(default)/documents/' + FS_COL + '/' + encodeURIComponent(DOC_ID) +
        '?key=' + encodeURIComponent(FB_KEY);
      var body = {
        fields: {
          brand: { stringValue: '__CONFIG__' },
          configType: { stringValue: 'BA_LINK_PERMISSIONS_V1663' },
          updatedAtMs: { integerValue: String(PERMS_STATE.updatedAtMs) },
          payloadJson: { stringValue: JSON.stringify({ updatedAtMs: PERMS_STATE.updatedAtMs, units: PERMS_STATE.units }) }
        }
      };
      var res = await fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      return res.ok;
    } catch (e) {
      return false;
    }
  }

  loadPermsLocal63A();

  // =========================================================================
  // 2. BA STAFF PORTAL ENFORCEMENT (?ba=1): BLOCK LINK & TAB PERMISSIONS
  // =========================================================================
  if (IS_BA_PORTAL) {
    var pCss = [
      '#kritoBaBlockedOverlayV1663{position:fixed;inset:0;z-index:9999999;background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%);color:#f8fafc;display:flex;align-items:center;justify-content:center;padding:20px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;}',
      '.kba63-blk-card{max-width:440px;width:100%;background:#1e293b;border:2px solid #ef4444;border-radius:16px;padding:28px 24px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,0.55);}',
      '.kba63-blk-card h2{margin:0 0 8px 0;font-size:21px;font-weight:900;color:#fca5a5;}',
      '.kba63-blk-card p{margin:0;font-size:13px;color:#cbd5e1;line-height:1.55;}',
      '.kba63-perm-hide{display:none !important;}'
    ].join('\n');
    var pSt = document.createElement('style');
    pSt.id = 'kritoV1663APortalCss';
    pSt.textContent = pCss;
    document.head.appendChild(pSt);

    function getPortalBrandUnit63A() {
      var br = canonBrand63A(sp.get('brand') || sp.get('ba_brand') || '');
      var un = String(sp.get('unit_name') || sp.get('unit') || sp.get('ba_unit') || '').trim();
      if (!un) {
        var inps = document.querySelectorAll('input[type="text"], input:not([type])');
        for (var i = 0; i < inps.length; i++) {
          var lbl = inps[i].previousElementSibling;
          if (lbl && (lbl.textContent || '').toUpperCase().indexOf('STORE / UNIT') !== -1 && inps[i].value) {
            un = inps[i].value.trim(); break;
          }
        }
      }
      return { brand: br, unit: un };
    }

    function enforceBaPortalPermissions63A() {
      var ctx = getPortalBrandUnit63A();
      if (!ctx.unit) return;
      var perm = getUnitPerm63A(ctx.brand, ctx.unit);

      var blkEl = document.getElementById('kritoBaBlockedOverlayV1663');
      if (perm.blocked) {
        if (!blkEl) {
          blkEl = document.createElement('div');
          blkEl.id = 'kritoBaBlockedOverlayV1663';
          blkEl.innerHTML =
            '<div class="kba63-blk-card">' +
              '<div style="font-size:44px;margin-bottom:8px;">🚫</div>' +
              '<h2>Link Access Blocked</h2>' +
              '<p>Admin ne <b>' + esc63A(ctx.unit) + '</b> (' + esc63A(ctx.brand) + ') ka BA Staff Link temporarily block kar diya hai.<br><br>Access ke liye apne Manager / Admin se contact karein.</p>' +
            '</div>';
          document.body.appendChild(blkEl);
        }
        return;
      } else if (blkEl) {
        blkEl.remove();
      }

      var mainBtn54 = document.getElementById('kritoBaTabMainBtnV1654');
      var lyBtn54   = document.getElementById('kritoBaTabLyBtnV1654');
      var mainBtn53 = document.getElementById('kritoBaTabMainBtnV1653');
      var lyBtn53   = document.getElementById('kritoBaTabLyBtnV1653');
      var lyView54  = document.getElementById('kritoBaLyViewV1654');
      var lyView53  = document.getElementById('kritoBaLyViewV1653');

      if (mainBtn54) mainBtn54.classList.toggle('kba63-perm-hide', !perm.tab_main);
      if (mainBtn53) mainBtn53.classList.toggle('kba63-perm-hide', !perm.tab_main);
      if (lyBtn54)   lyBtn54.classList.toggle('kba63-perm-hide', !perm.tab_ly);
      if (lyBtn53)   lyBtn53.classList.toggle('kba63-perm-hide', !perm.tab_ly);

      var bar54 = document.getElementById('kritoBaTabsBarV1654');
      if (bar54) {
        var extraBtns = bar54.querySelectorAll('.kba54-tabs-left button');
        for (var b = 0; b < extraBtns.length; b++) {
          var eb = extraBtns[b];
          if (eb.id === 'kritoBaTabMainBtnV1654' || eb.id === 'kritoBaTabLyBtnV1654') continue;
          eb.classList.toggle('kba63-perm-hide', !perm.tab_future);
        }
      }

      if (!perm.tab_ly) {
        if (lyView54) lyView54.classList.add('kba63-perm-hide');
        if (lyView53) lyView53.classList.add('kba63-perm-hide');
        if (mainBtn54 && lyBtn54 && lyBtn54.classList.contains('is-active') && perm.tab_main) {
          mainBtn54.click();
        }
      } else {
        if (lyView54) lyView54.classList.remove('kba63-perm-hide');
        if (lyView53) lyView53.classList.remove('kba63-perm-hide');
      }

      if (!perm.tab_main && perm.tab_ly && lyBtn54 && !lyBtn54.classList.contains('is-active')) {
        lyBtn54.click();
      }

      var noTabEl = document.getElementById('kritoBaNoTabsNoticeV1663');
      if (!perm.tab_main && !perm.tab_ly) {
        if (!noTabEl) {
          noTabEl = document.createElement('div');
          noTabEl.id = 'kritoBaNoTabsNoticeV1663';
          noTabEl.style.cssText = 'position:fixed;inset:0;z-index:9999990;background:#0f172a;color:#f8fafc;display:flex;align-items:center;justify-content:center;padding:20px;font-family:system-ui,sans-serif;';
          noTabEl.innerHTML = '<div style="max-width:420px;background:#1e293b;border:2px solid #f59e0b;border-radius:14px;padding:24px;text-align:center;"><div style="font-size:36px;">🔒</div><h3 style="margin:8px 0;color:#fde68a;">No Tabs Enabled</h3><p style="margin:0;font-size:13px;color:#cbd5e1;">Admin ne <b>' + esc63A(ctx.unit) + '</b> ke liye abhi koi bhi tab enable nahi kiya hai.</p></div>';
          document.body.appendChild(noTabEl);
        }
      } else if (noTabEl) {
        noTabEl.remove();
      }
    }

    enforceBaPortalPermissions63A();
    fetchPermsFromCloud63A().then(enforceBaPortalPermissions63A);
    setTimeout(enforceBaPortalPermissions63A, 600);
    setTimeout(enforceBaPortalPermissions63A, 1500);
    setInterval(function() {
      fetchPermsFromCloud63A().then(enforceBaPortalPermissions63A);
    }, 45000);
    return;
  }

  // =========================================================================
  // 3. LIVE DASHBOARD: RED BOX "🔐 Link Permissions" BUTTON & PERMISSIONS MODAL
  // =========================================================================
  var adminCss = [
    '.kba63-perm-trigger{display:inline-flex;align-items:center;gap:6px;margin-left:8px;padding:5px 12px;border-radius:7px;border:1.5px solid #f59e0b;background:linear-gradient(135deg,#b45309,#d97706);color:#ffffff;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;box-shadow:0 2px 8px rgba(217,119,6,0.35);transition:0.15s;}',
    '.kba63-perm-trigger:hover{filter:brightness(1.08);}',
    '.kba63-perm-badge{background:#dc2626;color:#fff;padding:1px 6px;border-radius:99px;font-size:10px;font-weight:900;}',

    '#kritoBaPermsModalRootV1663 .fs-modal-backdrop{z-index:100065 !important;}',
    '.kba63-toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;background:#ffffff;border:1px solid #cbd5e1;border-radius:10px;padding:9px 12px;}',
    '.kba63-qbtn{padding:5px 10px;border-radius:7px;border:1px solid #cbd5e1;background:#f8fafc;color:#1e293b;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;}',
    '.kba63-qbtn:hover{background:#e2e8f0;}',
    '.kba63-qbtn.is-active{background:#4f46e5;color:#fff;border-color:#4338ca;}',
    '.kba63-blk-btn{padding:4px 10px;border-radius:7px;border:1.5px solid #16a34a;background:#dcfce7;color:#166534;font-size:11px;font-weight:900;cursor:pointer;min-width:92px;}',
    '.kba63-blk-btn.is-blocked{border-color:#dc2626;background:#fee2e2;color:#b91c1c;}',
    '.kba63-chk{width:16px;height:16px;cursor:pointer;accent-color:#4f46e5;margin:0;vertical-align:middle;}',
    'tr.kba63-row-blocked td{background:#fef2f2 !important;}'
  ].join('\n');
  var aSt = document.createElement('style');
  aSt.id = 'kritoV1663AAdminCss';
  aSt.textContent = adminCss;
  document.head.appendChild(aSt);

  var permModalRoot = document.getElementById('kritoBaPermsModalRootV1663');
  if (!permModalRoot) {
    permModalRoot = document.createElement('div');
    permModalRoot.id = 'kritoBaPermsModalRootV1663';
    document.body.appendChild(permModalRoot);
  }

  var MODAL63A = {
    open: false,
    brand: 'ARROW',
    search: '',
    filter: 'ALL',
    saving: false,
    statusMsg: ''
  };

  function getModalActiveBrand63A() {
    var root = document.getElementById('kritoBaLinksModalRootV1641');
    if (root) {
      var activeBrandBtn = root.querySelector('.fs-modal-head button[style*="10b981"], .fs-modal-head button[style*="rgb(16, 185, 129)"]');
      if (activeBrandBtn) return canonBrand63A(activeBrandBtn.textContent);
    }
    return canonBrand63A(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW');
  }

  function getUnitsDirectoryForBrand63A(brand) {
    var br = canonBrand63A(brand);
    var map = {};
    try {
      var tertBr = (LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.TERTIARY && LIVE_PAYLOAD.datasets.TERTIARY[br])
        || (LIVE_PAYLOAD && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) || {};
      Object.keys(tertBr).forEach(function(pk) {
        var pObj = tertBr[pk];
        if (!pObj || !Array.isArray(pObj.stores)) return;
        for (var i = 0; i < pObj.stores.length; i++) {
          var st = pObj.stores[i];
          if (!st || !st.party) continue;
          var subs = (Array.isArray(st.subStores) && st.subStores.length > 0) ? st.subStores : [{ store: st.party, manager: st.manager }];
          for (var j = 0; j < subs.length; j++) {
            var su = subs[j];
            if (!su || !su.store) continue;
            var uKey = compactKey63A(su.store);
            if (!uKey || map[uKey]) continue;
            map[uKey] = {
              unit: String(su.store).trim(),
              party: String(st.party).trim(),
              manager: String(su.manager || st.manager || 'Unassigned').trim()
            };
          }
        }
      });
    } catch (e) {}
    return Object.values(map).sort(function(a, b) {
      return a.unit.localeCompare(b.unit) || a.party.localeCompare(b.party);
    });
  }

  function countBlockedForBrand63A(brand) {
    var br = canonBrand63A(brand);
    var cnt = 0;
    Object.keys(PERMS_STATE.units).forEach(function(k) {
      if (k.indexOf(br + '||') === 0 && PERMS_STATE.units[k] && PERMS_STATE.units[k].blocked) cnt++;
    });
    return cnt;
  }

  function mountRedBoxPermissionButton63A() {
    var root = document.getElementById('kritoBaLinksModalRootV1641');
    if (!root || !root.firstElementChild) return;
    var head = root.querySelector('.fs-modal-head');
    if (!head) return;

    var anchorBtn = head.querySelector('#kritoBaModalCsvBtnV1654') || head.querySelector('[data-ba-refresh-cloud="1"]');
    if (!anchorBtn || !anchorBtn.parentElement) return;

    var br = getModalActiveBrand63A();
    var blkCnt = countBlockedForBrand63A(br);

    var btn = head.querySelector('#kritoBaLinkPermsBtnV1663');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'kritoBaLinkPermsBtnV1663';
      btn.className = 'kba63-perm-trigger';
      anchorBtn.insertAdjacentElement('afterend', btn);
    }
    var desiredHtml = '<span>🔐 Link Permissions</span>' + (blkCnt > 0 ? ('<span class="kba63-perm-badge">' + blkCnt + ' Blocked</span>') : '');
    if (btn.innerHTML !== desiredHtml) btn.innerHTML = desiredHtml;
  }

  function renderPermissionsModal63A() {
    if (!MODAL63A.open) {
      permModalRoot.innerHTML = '';
      return;
    }
    var br = canonBrand63A(MODAL63A.brand);
    var allUnits = getUnitsDirectoryForBrand63A(br);
    var q = String(MODAL63A.search || '').trim().toLowerCase();

    var filtered = allUnits.filter(function(item) {
      var perm = getUnitPerm63A(br, item.unit);
      if (MODAL63A.filter === 'BLOCKED' && !perm.blocked) return false;
      if (MODAL63A.filter === 'RESTRICTED' && (!perm.blocked && perm.tab_main && perm.tab_ly && perm.tab_future)) return false;
      if (!q) return true;
      return item.unit.toLowerCase().indexOf(q) !== -1 || item.party.toLowerCase().indexOf(q) !== -1 || item.manager.toLowerCase().indexOf(q) !== -1;
    });

    var brandsList = ['ARROW', 'FLYING MACHINE', 'BENSHERMAN'];
    var brandBtnsHtml = brandsList.map(function(b) {
      var isA = (b === br);
      return '<button type="button" data-p63-brand="' + b + '" style="padding:5px 11px;border-radius:7px;border:1px solid ' + (isA ? '#34d399' : '#475569') + ';background:' + (isA ? '#10b981' : '#1e293b') + ';color:#fff;font-size:11px;font-weight:800;cursor:pointer;">' + b + '</button>';
    }).join('');

    var rowsHtml = filtered.map(function(item, idx) {
      var perm = getUnitPerm63A(br, item.unit);
      var uEsc = esc63A(item.unit);
      return '<tr class="' + (perm.blocked ? 'kba63-row-blocked' : '') + '">' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + uEsc + '</b>' + (perm.blocked ? ' <span style="background:#dc2626;color:#fff;padding:1px 5px;border-radius:4px;font-size:9.5px;font-weight:900;margin-left:4px;">BLOCKED</span>' : '') + '</td>' +
        '<td>' + esc63A(item.party) + '</td>' +
        '<td>' + esc63A(item.manager) + '</td>' +
        '<td style="text-align:center;"><input type="checkbox" class="kba63-chk" data-p63-chk="tab_main" data-p63-unit="' + uEsc + '"' + (perm.tab_main ? ' checked' : '') + '></td>' +
        '<td style="text-align:center;"><input type="checkbox" class="kba63-chk" data-p63-chk="tab_ly" data-p63-unit="' + uEsc + '"' + (perm.tab_ly ? ' checked' : '') + '></td>' +
        '<td style="text-align:center;"><input type="checkbox" class="kba63-chk" data-p63-chk="tab_future" data-p63-unit="' + uEsc + '"' + (perm.tab_future ? ' checked' : '') + '></td>' +
        '<td style="text-align:center;"><button type="button" class="kba63-blk-btn' + (perm.blocked ? ' is-blocked' : '') + '" data-p63-block="' + uEsc + '">' + (perm.blocked ? '🚫 Blocked' : '✅ Active') + '</button></td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="8" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No matching units found.</td></tr>';

    var activeFocus = (document.activeElement && document.activeElement.id === 'kritoBaPermsSearchV1663') ? (document.activeElement.selectionStart || 0) : -1;

    permModalRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeBaPermsModalV1663();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:17px;font-weight:900;color:#fff;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span>🔐 BA Staff Unit / Location Link Permissions (' + filtered.length + ' / ' + allUnits.length + ' Units)</span>' +
              '</div>' +
              '<div style="display:flex;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap;">' +
                brandBtnsHtml +
                '<button type="button" id="kritoBaPermsSaveBtnV1663" style="margin-left:8px;padding:6px 14px;border-radius:7px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-size:11.5px;font-weight:900;cursor:pointer;">' + (MODAL63A.saving ? '⏳ Saving...' : '💾 Save & Apply Live') + '</button>' +
                (MODAL63A.statusMsg ? ('<span style="font-size:11.5px;font-weight:800;color:#6ee7b7;margin-left:6px;">' + esc63A(MODAL63A.statusMsg) + '</span>') : '') +
              '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<input type="text" id="kritoBaPermsSearchV1663" value="' + esc63A(MODAL63A.search) + '" placeholder="🔍 Search Unit / Party / Manager..." style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:240px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeBaPermsModalV1663()" style="background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-size:12.5px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            '<div class="kba63-toolbar">' +
              '<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">' +
                '<span style="font-size:11.5px;font-weight:800;color:#475569;">Filter:</span>' +
                '<button type="button" class="kba63-qbtn' + (MODAL63A.filter === 'ALL' ? ' is-active' : '') + '" data-p63-flt="ALL">All (' + allUnits.length + ')</button>' +
                '<button type="button" class="kba63-qbtn' + (MODAL63A.filter === 'BLOCKED' ? ' is-active' : '') + '" data-p63-flt="BLOCKED">🚫 Blocked Only (' + countBlockedForBrand63A(br) + ')</button>' +
                '<button type="button" class="kba63-qbtn' + (MODAL63A.filter === 'RESTRICTED' ? ' is-active' : '') + '" data-p63-flt="RESTRICTED">🔒 Restricted Only</button>' +
              '</div>' +
              '<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">' +
                '<span style="font-size:11px;font-weight:800;color:#475569;">Bulk (Visible ' + filtered.length + '):</span>' +
                '<button type="button" class="kba63-qbtn" data-p63-bulk="LY_ON">☑️ LY Tab ON</button>' +
                '<button type="button" class="kba63-qbtn" data-p63-bulk="LY_OFF">⬜ LY Tab OFF</button>' +
                '<button type="button" class="kba63-qbtn" data-p63-bulk="UNBLOCK_ALL" style="border-color:#16a34a;color:#166534;">✅ Unblock All</button>' +
                '<button type="button" class="kba63-qbtn" data-p63-bulk="BLOCK_ALL" style="border-color:#dc2626;color:#b91c1c;">🚫 Block All</button>' +
              '</div>' +
            '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table><thead><tr>' +
                '<th>#</th>' +
                '<th>Unit / Location</th>' +
                '<th>Party Name</th>' +
                '<th>Manager</th>' +
                '<th style="text-align:center;">📝 Daily Sale Tab</th>' +
                '<th style="text-align:center;">📊 LY Data Tab</th>' +
                '<th style="text-align:center;">🆕 Future Tabs</th>' +
                '<th style="text-align:center;">🚫 Link Access</th>' +
              '</tr></thead><tbody>' + rowsHtml + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (activeFocus >= 0) {
      var sInp = document.getElementById('kritoBaPermsSearchV1663');
      if (sInp) { sInp.focus(); try { sInp.setSelectionRange(activeFocus, activeFocus); } catch (e) {} }
    }
  }

  window.closeBaPermsModalV1663 = function() {
    MODAL63A.open = false;
    permModalRoot.innerHTML = '';
    mountRedBoxPermissionButton63A();
  };

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#kritoBaLinkPermsBtnV1663')) {
      ev.preventDefault(); ev.stopPropagation();
      MODAL63A.brand = getModalActiveBrand63A();
      MODAL63A.search = '';
      MODAL63A.filter = 'ALL';
      MODAL63A.statusMsg = '';
      MODAL63A.open = true;
      renderPermissionsModal63A();
      fetchPermsFromCloud63A().then(function(changed) {
        if (changed && MODAL63A.open) renderPermissionsModal63A();
      });
      return;
    }

    if (!MODAL63A.open) return;

    var brBtn = t.closest('[data-p63-brand]');
    if (brBtn) {
      ev.preventDefault(); ev.stopPropagation();
      MODAL63A.brand = brBtn.getAttribute('data-p63-brand') || 'ARROW';
      MODAL63A.statusMsg = '';
      renderPermissionsModal63A();
      return;
    }

    var fltBtn = t.closest('[data-p63-flt]');
    if (fltBtn) {
      ev.preventDefault(); ev.stopPropagation();
      MODAL63A.filter = fltBtn.getAttribute('data-p63-flt') || 'ALL';
      renderPermissionsModal63A();
      return;
    }

    var blkBtn = t.closest('[data-p63-block]');
    if (blkBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var uName = blkBtn.getAttribute('data-p63-block');
      var curP = getUnitPerm63A(MODAL63A.brand, uName);
      setUnitPermField63A(MODAL63A.brand, uName, 'blocked', !curP.blocked);
      MODAL63A.statusMsg = 'Unsaved changes — click Save & Apply Live';
      renderPermissionsModal63A();
      return;
    }

    var bulkBtn = t.closest('[data-p63-bulk]');
    if (bulkBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var act = bulkBtn.getAttribute('data-p63-bulk');
      var br = canonBrand63A(MODAL63A.brand);
      var q = String(MODAL63A.search || '').trim().toLowerCase();
      var targets = getUnitsDirectoryForBrand63A(br).filter(function(item) {
        if (!q) return true;
        return item.unit.toLowerCase().indexOf(q) !== -1 || item.party.toLowerCase().indexOf(q) !== -1 || item.manager.toLowerCase().indexOf(q) !== -1;
      });
      targets.forEach(function(item) {
        if (act === 'LY_ON') setUnitPermField63A(br, item.unit, 'tab_ly', true);
        else if (act === 'LY_OFF') setUnitPermField63A(br, item.unit, 'tab_ly', false);
        else if (act === 'BLOCK_ALL') setUnitPermField63A(br, item.unit, 'blocked', true);
        else if (act === 'UNBLOCK_ALL') setUnitPermField63A(br, item.unit, 'blocked', false);
      });
      MODAL63A.statusMsg = 'Updated ' + targets.length + ' unit(s) — click Save & Apply Live';
      renderPermissionsModal63A();
      return;
    }

    if (t.closest('#kritoBaPermsSaveBtnV1663')) {
      ev.preventDefault(); ev.stopPropagation();
      if (MODAL63A.saving) return;
      MODAL63A.saving = true;
      MODAL63A.statusMsg = '';
      renderPermissionsModal63A();
      savePermsToCloud63A().then(function(ok) {
        MODAL63A.saving = false;
        MODAL63A.statusMsg = ok ? '✅ Saved Live to Cloud (Applies on all Staff Phones)!' : '⚠️ Saved locally (Cloud sync failed)';
        renderPermissionsModal63A();
        mountRedBoxPermissionButton63A();
      });
      return;
    }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el || !el.getAttribute) return;
    var fld = el.getAttribute('data-p63-chk');
    var un = el.getAttribute('data-p63-unit');
    if (fld && un) {
      ev.stopPropagation();
      setUnitPermField63A(MODAL63A.brand, un, fld, !!el.checked);
      MODAL63A.statusMsg = 'Unsaved changes — click Save & Apply Live';
      renderPermissionsModal63A();
    }
  }, true);

  window.addEventListener('input', function(ev) {
    if (ev.target && ev.target.id === 'kritoBaPermsSearchV1663') {
      MODAL63A.search = ev.target.value || '';
      renderPermissionsModal63A();
    }
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && MODAL63A.open) window.closeBaPermsModalV1663();
  });

  function attachLinksModalObserver63A() {
    var root = document.getElementById('kritoBaLinksModalRootV1641');
    if (!root || root._v1663Obs) return;
    root._v1663Obs = true;
    var obs = new MutationObserver(function() {
      mountRedBoxPermissionButton63A();
    });
    obs.observe(root, { childList: true, subtree: true });
    mountRedBoxPermissionButton63A();
  }

  attachLinksModalObserver63A();
  setTimeout(attachLinksModalObserver63A, 800);
  fetchPermsFromCloud63A().then(mountRedBoxPermissionButton63A);

})();

/* ===== BLOCK S043_installManagerMergeAndByDefaultV1663B ===== */
(function installManagerMergeAndByDefaultV1663B() {

  if (window._kritoV1663BMgrMergeInstalled) return;
  window._kritoV1663BMgrMergeInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var FB_PROJECT = 'krito-8feb5';
  var FB_KEY     = 'AIzaSyA6mTlRGDuCcAYhxe10XzfXhv3JzETAxSw';
  var FS_COL     = 'krito_ba_sales';
  var DOC_ID     = '__CFG_MGR_MERGE_V1663__';
  var LS_KEY     = 'krito_mgr_merge_v1663';

  // =========================================================================
  // 1. MINIMAL CSS STRICTLY FOR THE 2 BUTTONS BESIDE KPI's & MERGE POPUP
  // =========================================================================
  var css = [
    '.kmg63-btn{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:7px;border:1.5px solid #0284c7;background:#f0f9ff;color:#0369a1;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;line-height:1.2;}',
    '.kmg63-btn:hover{background:#e0f2fe;}',
    '.kmg63-btn.is-on{background:linear-gradient(135deg,#0284c7,#2563eb);color:#ffffff;border-color:#1d4ed8;box-shadow:0 2px 6px rgba(37,99,235,0.3);}',
    '.kmg63-def-btn{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:7px;border:1.5px solid #d97706;background:#fffbeb;color:#92400e;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:0.15s;line-height:1.2;}',
    '.kmg63-def-btn:hover{background:#fef3c7;}',
    '.kmg63-def-btn.is-on{background:linear-gradient(135deg,#059669,#10b981);color:#ffffff;border-color:#047857;box-shadow:0 2px 6px rgba(16,185,129,0.3);}',

    '#kritoMgrMergeModalRootV1663{position:fixed;inset:0;z-index:100070;display:none;align-items:center;justify-content:center;background:rgba(15,23,42,0.72);backdrop-filter:blur(3px);padding:14px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;}',
    '#kritoMgrMergeModalRootV1663.is-open{display:flex;}',
    '.kmg63-card{width:100%;max-width:580px;background:#ffffff;border:2px solid #4f46e5;border-radius:16px;overflow:hidden;box-shadow:0 24px 60px rgba(15,23,42,0.4);}',
    '.kmg63-head{background:linear-gradient(135deg,#0f172a,#1e1b4b);color:#fff;padding:14px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;}',
    '.kmg63-body{padding:16px 18px;display:flex;flex-direction:column;gap:12px;max-height:78vh;overflow-y:auto;}',
    '.kmg63-row{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;align-items:end;}',
    '.kmg63-sel{width:100%;padding:8px 10px;border-radius:8px;border:1.5px solid #cbd5e1;font-size:12.5px;font-weight:700;color:#0f172a;background:#f8fafc;}',
    '.kmg63-pair{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;border-radius:9px;background:#f0f9ff;border:1.5px solid #7dd3fc;}',
    '.kmg63-foot{padding:12px 18px;background:#f8fafc;border-top:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1663BCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var modalRoot = document.getElementById('kritoMgrMergeModalRootV1663');
  if (!modalRoot) {
    modalRoot = document.createElement('div');
    modalRoot.id = 'kritoMgrMergeModalRootV1663';
    document.body.appendChild(modalRoot);
  }

  function esc63B(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp63B(s) {
    return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
  }

  // =========================================================================
  // 2. MERGE STATE + LOCALSTORAGE & FIRESTORE BY-DEFAULT PERSISTENCE
  // =========================================================================
  var MERGE_STATE = {
    active: false,
    isDefaultOn: false,
    updatedAtMs: 0,
    rules: [],
    modalOpen: false,
    savingCloud: false,
    statusMsg: ''
  };

  function loadMergeLocal63B() {
    try {
      var raw = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (raw && Array.isArray(raw.rules)) {
        MERGE_STATE.rules = raw.rules;
        MERGE_STATE.isDefaultOn = !!raw.isDefaultOn;
        MERGE_STATE.updatedAtMs = Number(raw.updatedAtMs) || 0;
        MERGE_STATE.active = MERGE_STATE.isDefaultOn && MERGE_STATE.rules.length > 0;
      }
    } catch (e) {}
  }

  function saveMergeLocal63B() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({
        isDefaultOn: MERGE_STATE.isDefaultOn,
        updatedAtMs: MERGE_STATE.updatedAtMs,
        rules: MERGE_STATE.rules
      }));
    } catch (e) {}
  }

  async function fetchMergeFromCloud63B() {
    try {
      var url = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT +
        '/databases/(default)/documents/' + FS_COL + '/' + encodeURIComponent(DOC_ID) +
        '?key=' + encodeURIComponent(FB_KEY) + '&_t=' + Date.now();
      var res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) return false;
      var doc = await res.json();
      if (!doc || !doc.fields || !doc.fields.payloadJson || !doc.fields.payloadJson.stringValue) return false;
      var parsed = JSON.parse(doc.fields.payloadJson.stringValue);
      if (parsed && Array.isArray(parsed.rules)) {
        var cloudTs = Number(parsed.updatedAtMs) || 0;
        if (cloudTs > MERGE_STATE.updatedAtMs || (MERGE_STATE.rules.length === 0 && parsed.rules.length > 0)) {
          MERGE_STATE.updatedAtMs = cloudTs;
          MERGE_STATE.rules = parsed.rules;
          MERGE_STATE.isDefaultOn = !!parsed.isDefaultOn;
          MERGE_STATE.active = MERGE_STATE.isDefaultOn && MERGE_STATE.rules.length > 0;
          saveMergeLocal63B();
          return true;
        }
      }
    } catch (e) {}
    return false;
  }

  async function saveMergeToCloud63B() {
    MERGE_STATE.updatedAtMs = Date.now();
    saveMergeLocal63B();
    try {
      var url = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT +
        '/databases/(default)/documents/' + FS_COL + '/' + encodeURIComponent(DOC_ID) +
        '?key=' + encodeURIComponent(FB_KEY);
      var body = {
        fields: {
          brand: { stringValue: '__CONFIG__' },
          configType: { stringValue: 'MANAGER_MERGE_DEFAULT_V1663' },
          updatedAtMs: { integerValue: String(MERGE_STATE.updatedAtMs) },
          payloadJson: { stringValue: JSON.stringify({ isDefaultOn: MERGE_STATE.isDefaultOn, updatedAtMs: MERGE_STATE.updatedAtMs, rules: MERGE_STATE.rules }) }
        }
      };
      var res = await fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      return res.ok;
    } catch (e) {
      return false;
    }
  }

  loadMergeLocal63B();

  // =========================================================================
  // 3. NON-DESTRUCTIVE DATA-LAYER PROJECTION (100% REVERSIBLE, ZERO DRIFT)
  // =========================================================================
  function getActiveRulesSig63B() {
    if (!MERGE_STATE.active || MERGE_STATE.rules.length === 0) return 'OFF';
    return 'ON|' + MERGE_STATE.rules.map(function(r) {
      return normUp63B(r.target) + '+' + normUp63B(r.source) + '=' + (r.display || '');
    }).join(';');
  }

  function buildMgrRenameMap63B() {
    var map = {};
    if (!MERGE_STATE.active || !Array.isArray(MERGE_STATE.rules)) return map;
    for (var i = 0; i < MERGE_STATE.rules.length; i++) {
      var r = MERGE_STATE.rules[i];
      if (!r || !r.target || !r.source) continue;
      var tUp = normUp63B(r.target);
      var sUp = normUp63B(r.source);
      if (!tUp || !sUp || tUp === sUp) continue;
      var disp = String(r.display || (r.target + ' / ' + r.source)).trim();
      map[tUp] = disp;
      map[sUp] = disp;
    }
    return map;
  }

  function collectUniquePeriodObjects63B(payload) {
    var list = [];
    var seen = typeof WeakSet === 'function' ? new WeakSet() : null;
    function visitBrandMap(brandMap) {
      if (!brandMap || typeof brandMap !== 'object') return;
      Object.keys(brandMap).forEach(function(br) {
        var periods = brandMap[br];
        if (!periods || typeof periods !== 'object') return;
        Object.keys(periods).forEach(function(pk) {
          var pObj = periods[pk];
          if (!pObj || typeof pObj !== 'object') return;
          if (seen) {
            if (seen.has(pObj)) return;
            seen.add(pObj);
          }
          list.push(pObj);
        });
      });
    }
    if (payload && payload.datasets) {
      Object.keys(payload.datasets).forEach(function(tk) { visitBrandMap(payload.datasets[tk]); });
    }
    if (payload && payload.brands) {
      visitBrandMap(payload.brands);
    }
    return list;
  }

  function backupPeriodOriginals63B(pObj) {
    if (!pObj || pObj._kritoOrigMgrSnapV1663) return;
    var snap = {
      managers: Array.isArray(pObj.managers) ? pObj.managers.map(function(m) { return Object.assign({}, m); }) : null,
      storeMgrs: Array.isArray(pObj.stores) ? pObj.stores.map(function(s) {
        return {
          mgr: s ? s.manager : '',
          subMgrs: (s && Array.isArray(s.subStores)) ? s.subStores.map(function(su) { return su ? su.manager : ''; }) : null
        };
      }) : null,
      pendingMgrs: Array.isArray(pObj.pending) ? pObj.pending.map(function(p) { return p ? p.manager : ''; }) : null,
      dailyClusters: (pObj.daily && Array.isArray(pObj.daily.c)) ? pObj.daily.c.slice() : null,
      sellOutByMgr: (pObj.sellOutSplit && pObj.sellOutSplit.byMgr) ? JSON.parse(JSON.stringify(pObj.sellOutSplit.byMgr)) : null,
      billsByMgr: (pObj.bills && pObj.bills.byMgr) ? Object.assign({}, pObj.bills.byMgr) : null,
      attrByMgr: {}
    };
    var rawAttrs = pObj._rawAttrsV1617 || pObj.attributes;
    if (rawAttrs && typeof rawAttrs === 'object') {
      Object.keys(rawAttrs).forEach(function(h) {
        if (rawAttrs[h] && rawAttrs[h].byManager) {
          snap.attrByMgr[h] = JSON.parse(JSON.stringify(rawAttrs[h].byManager));
        }
      });
    }
    pObj._kritoOrigMgrSnapV1663 = snap;
  }

  function projectPeriodWithMerge63B(pObj, renameMap) {
    backupPeriodOriginals63B(pObj);
    var snap = pObj._kritoOrigMgrSnapV1663;
    if (!snap) return;

    var hasMap = Object.keys(renameMap).length > 0;
    function mapMgr(name) {
      var orig = String(name || 'Unassigned').trim() || 'Unassigned';
      if (!hasMap) return orig;
      return renameMap[normUp63B(orig)] || orig;
    }

    if (snap.managers) {
      if (!hasMap) {
        pObj.managers = snap.managers.map(function(m) { return Object.assign({}, m); });
      } else {
        var mAgg = {};
        for (var i = 0; i < snap.managers.length; i++) {
          var m = snap.managers[i];
          if (!m) continue;
          var newName = mapMgr(m.manager);
          var key = normUp63B(newName);
          if (!mAgg[key]) {
            mAgg[key] = { manager: newName, stores: 0, qty: 0, mrp: 0, net: 0, disc: 0, discPct: 0 };
          }
          mAgg[key].stores += Number(m.stores) || 0;
          mAgg[key].qty    += Number(m.qty) || 0;
          mAgg[key].mrp    += Number(m.mrp) || 0;
          mAgg[key].net    += Number(m.net) || 0;
          mAgg[key].disc   += Number(m.disc) || 0;
        }
        pObj.managers = Object.values(mAgg).map(function(x) {
          x.discPct = x.mrp > 0 ? Number(((x.disc / x.mrp) * 100).toFixed(2)) : 0;
          return x;
        }).sort(function(a, b) { return (b.net || b.mrp) - (a.net || a.mrp); });
      }
    }

    if (snap.storeMgrs && Array.isArray(pObj.stores)) {
      for (var s = 0; s < pObj.stores.length && s < snap.storeMgrs.length; s++) {
        var st = pObj.stores[s];
        var sm = snap.storeMgrs[s];
        if (!st || !sm) continue;
        st.manager = mapMgr(sm.mgr);
        if (sm.subMgrs && Array.isArray(st.subStores)) {
          for (var u = 0; u < st.subStores.length && u < sm.subMgrs.length; u++) {
            if (st.subStores[u]) st.subStores[u].manager = mapMgr(sm.subMgrs[u]);
          }
        }
      }
    }

    if (snap.pendingMgrs && Array.isArray(pObj.pending)) {
      for (var p = 0; p < pObj.pending.length && p < snap.pendingMgrs.length; p++) {
        if (pObj.pending[p]) pObj.pending[p].manager = mapMgr(snap.pendingMgrs[p]);
      }
    }

    if (snap.dailyClusters && pObj.daily && Array.isArray(pObj.daily.c)) {
      pObj.daily.c = snap.dailyClusters.map(mapMgr);
    }

    function applyAttrByMgr(attrBag) {
      if (!attrBag || typeof attrBag !== 'object') return;
      Object.keys(snap.attrByMgr).forEach(function(h) {
        if (!attrBag[h]) return;
        var origByM = snap.attrByMgr[h];
        if (!hasMap) {
          attrBag[h].byManager = JSON.parse(JSON.stringify(origByM));
          return;
        }
        var merged = {};
        Object.keys(origByM).forEach(function(mName) {
          var targetM = mapMgr(mName);
          if (!merged[targetM]) merged[targetM] = {};
          var valsMap = origByM[mName] || {};
          Object.keys(valsMap).forEach(function(v) {
            merged[targetM][v] = (merged[targetM][v] || 0) + (Number(valsMap[v]) || 0);
          });
        });
        attrBag[h].byManager = merged;
      });
    }
    applyAttrByMgr(pObj._rawAttrsV1617);
    applyAttrByMgr(pObj.attributes);

    if (snap.sellOutByMgr && pObj.sellOutSplit) {
      if (!hasMap) {
        pObj.sellOutSplit.byMgr = JSON.parse(JSON.stringify(snap.sellOutByMgr));
      } else {
        var soM = {};
        Object.keys(snap.sellOutByMgr).forEach(function(mName) {
          var tm = mapMgr(mName);
          var tup = snap.sellOutByMgr[mName] || [0, 0, 0, 0];
          if (!soM[tm]) soM[tm] = [0, 0, 0, 0];
          for (var x = 0; x < 4; x++) soM[tm][x] += Number(tup[x]) || 0;
        });
        pObj.sellOutSplit.byMgr = soM;
      }
    }

    if (snap.billsByMgr && pObj.bills) {
      if (!hasMap) {
        pObj.bills.byMgr = Object.assign({}, snap.billsByMgr);
      } else {
        var bM = {};
        Object.keys(snap.billsByMgr).forEach(function(mName) {
          var tm = mapMgr(mName);
          bM[tm] = (bM[tm] || 0) + (Number(snap.billsByMgr[mName]) || 0);
        });
        pObj.bills.byMgr = bM;
      }
    }
  }

  function applyManagerMergeToLivePayload63B() {
    if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return;
    var sig = getActiveRulesSig63B();
    if (LIVE_PAYLOAD._v1663MergeAppliedSig === sig) return;

    var renameMap = buildMgrRenameMap63B();
    var periods = collectUniquePeriodObjects63B(LIVE_PAYLOAD);
    for (var i = 0; i < periods.length; i++) {
      projectPeriodWithMerge63B(periods[i], renameMap);
    }
    LIVE_PAYLOAD._v1663MergeAppliedSig = sig;
  }

  function getAllOriginalManagersList63B() {
    var set = {};
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
      var periods = collectUniquePeriodObjects63B(LIVE_PAYLOAD);
      for (var i = 0; i < periods.length; i++) {
        var p = periods[i];
        var snap = p._kritoOrigMgrSnapV1663;
        var mgrs = snap ? snap.managers : p.managers;
        if (Array.isArray(mgrs)) {
          for (var j = 0; j < mgrs.length; j++) {
            var nm = String((mgrs[j] && mgrs[j].manager) || '').trim();
            if (nm && !set[normUp63B(nm)]) set[normUp63B(nm)] = nm;
          }
        }
      }
    }
    return Object.values(set).sort(function(a, b) { return a.localeCompare(b); });
  }

  // =========================================================================
  // 4. MOUNT STRICTLY 2 BUTTONS RIGHT AFTER "📈 KPI's" IN MANAGER-WISE SUMMARY
  // =========================================================================
  function mountTwoManagerButtons63B() {
    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (!bar) return;

    var mixBtn = bar.querySelector('#kritoMixMgrBtnV1663');
    if (!mixBtn) {
      mixBtn = document.createElement('button');
      mixBtn.type = 'button';
      mixBtn.id = 'kritoMixMgrBtnV1663';
      mixBtn.className = 'kmg63-btn';
      bar.appendChild(mixBtn);
    }

    var defBtn = bar.querySelector('#kritoMixMgrDefaultBtnV1663');
    if (!defBtn) {
      defBtn = document.createElement('button');
      defBtn.type = 'button';
      defBtn.id = 'kritoMixMgrDefaultBtnV1663';
      defBtn.className = 'kmg63-def-btn';
      bar.appendChild(defBtn);
    }

    var rCount = MERGE_STATE.rules.length;
    mixBtn.classList.toggle('is-on', MERGE_STATE.active && rCount > 0);
    var mixTxt = (MERGE_STATE.active && rCount > 0)
      ? ('🔀 Mix Manager (' + rCount + ' ON)')
      : (rCount > 0 ? ('🔀 Mix Manager (' + rCount + ')') : '🔀 Mix Manager');
    if (mixBtn.textContent !== mixTxt) mixBtn.textContent = mixTxt;
    mixBtn.title = 'Ek Manager ka data doosre Manager ke saath mix karein (dono naam ke saath)';

    var defOn = MERGE_STATE.isDefaultOn && rCount > 0;
    defBtn.classList.toggle('is-on', defOn);
    var defTxt = defOn ? '⭐ By Default: ON' : '⭐ By Default: OFF';
    if (defBtn.textContent !== defTxt) defBtn.textContent = defTxt;
    defBtn.title = defOn
      ? 'By Default ON hai — Har baar open karne par Manager Merge auto-apply hoga (Click to turn OFF)'
      : 'Click karke current Manager Merge ko By Default save karein';

    if (!bar._v1663Obs) {
      bar._v1663Obs = true;
      var barObs = new MutationObserver(function() {
        if (!bar.querySelector('#kritoMixMgrBtnV1663')) {
          mountTwoManagerButtons63B();
        }
      });
      barObs.observe(bar, { childList: true });
    }
  }

  // =========================================================================
  // 5. MIX MANAGER MODAL UI
  // =========================================================================
  function renderMixManagerModal63B() {
    modalRoot.classList.toggle('is-open', MERGE_STATE.modalOpen);
    if (!MERGE_STATE.modalOpen) {
      modalRoot.innerHTML = '';
      return;
    }

    var allMgrs = getAllOriginalManagersList63B();
    var optsHtml = '<option value="">-- Select Manager --</option>' +
      allMgrs.map(function(m) { return '<option value="' + esc63B(m) + '">' + esc63B(m) + '</option>'; }).join('');

    var pairsHtml = MERGE_STATE.rules.map(function(r, idx) {
      return '<div class="kmg63-pair">' +
        '<div>' +
          '<div style="font-size:12.5px;font-weight:900;color:#0c4a6e;">🔗 ' + esc63B(r.display || (r.target + ' / ' + r.source)) + '</div>' +
          '<div style="font-size:11px;color:#475569;margin-top:2px;"><b>' + esc63B(r.target) + '</b> + <b>' + esc63B(r.source) + '</b> (CY + LY Sale, Qty, Value &amp; Growth % Mix)</div>' +
        '</div>' +
        '<button type="button" data-kmg63-del="' + idx + '" style="background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;padding:4px 9px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;">✖ Remove</button>' +
      '</div>';
    }).join('') || '<div style="text-align:center;padding:16px;color:#64748b;font-size:12px;font-weight:700;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:9px;">Abhi koi Manager pair add nahi hai.<br>Upar se 2 Managers select karke <b>➕ Add Pair</b> dabayein (e.g. MUNIT + Pankaj).</div>';

    modalRoot.innerHTML =
      '<div class="kmg63-card">' +
        '<div class="kmg63-head">' +
          '<div>' +
            '<div style="font-size:16px;font-weight:900;">🔀 Mix / Merge Manager Sale</div>' +
            '<div style="font-size:11.5px;color:#cbd5e1;margin-top:2px;">Old aur New Manager ka CY + LY data combine karein (dono naam ek saath dikhenge)</div>' +
          '</div>' +
          '<button type="button" data-kmg63-act="CLOSE" style="background:#ef4444;color:#fff;border:none;padding:6px 12px;border-radius:7px;font-size:12px;font-weight:800;cursor:pointer;">✖</button>' +
        '</div>' +
        '<div class="kmg63-body">' +
          '<div class="kmg63-row">' +
            '<div>' +
              '<label style="display:block;font-size:11px;font-weight:800;color:#334155;margin-bottom:4px;">1st Manager (Current / New)</label>' +
              '<select id="kmg63TargetSel" class="kmg63-sel">' + optsHtml + '</select>' +
            '</div>' +
            '<div>' +
              '<label style="display:block;font-size:11px;font-weight:800;color:#334155;margin-bottom:4px;">2nd Manager (Old / Mix With)</label>' +
              '<select id="kmg63SourceSel" class="kmg63-sel">' + optsHtml + '</select>' +
            '</div>' +
            '<button type="button" data-kmg63-act="ADD" style="padding:8px 13px;border-radius:8px;border:none;background:#4f46e5;color:#fff;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;">➕ Add Pair</button>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:7px;">' + pairsHtml + '</div>' +
          (MERGE_STATE.statusMsg ? ('<div style="font-size:11.5px;font-weight:800;color:#047857;background:#ecfdf5;border:1px solid #6ee7b7;padding:7px 10px;border-radius:8px;">' + esc63B(MERGE_STATE.statusMsg) + '</div>') : '') +
        '</div>' +
        '<div class="kmg63-foot">' +
          '<button type="button" data-kmg63-act="TOGGLE_ACTIVE" style="padding:7px 12px;border-radius:8px;border:1.5px solid ' + (MERGE_STATE.active ? '#dc2626' : '#0284c7') + ';background:' + (MERGE_STATE.active ? '#fef2f2' : '#f0f9ff') + ';color:' + (MERGE_STATE.active ? '#b91c1c' : '#0369a1') + ';font-size:11.5px;font-weight:800;cursor:pointer;">' + (MERGE_STATE.active ? '⏸️ Turn Mix OFF' : '▶️ Apply Mix Now') + '</button>' +
          '<div style="display:flex;gap:7px;flex-wrap:wrap;">' +
            '<button type="button" data-kmg63-act="SAVE_DEFAULT" style="padding:7px 14px;border-radius:8px;border:none;background:linear-gradient(135deg,#059669,#10b981);color:#fff;font-size:12px;font-weight:900;cursor:pointer;">' + (MERGE_STATE.savingCloud ? '⏳ Saving...' : '⭐ Save & Set By Default') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function triggerFullReRender63B() {
    applyManagerMergeToLivePayload63B();
    if (typeof window.renderApp === 'function') {
      window.renderApp();
    }
    mountTwoManagerButtons63B();
  }

  // =========================================================================
  // 6. EVENT HANDLERS & HOOKS
  // =========================================================================
  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#kritoMixMgrBtnV1663')) {
      ev.preventDefault(); ev.stopPropagation();
      MERGE_STATE.statusMsg = '';
      MERGE_STATE.modalOpen = true;
      renderMixManagerModal63B();
      return;
    }

    if (t.closest('#kritoMixMgrDefaultBtnV1663')) {
      ev.preventDefault(); ev.stopPropagation();
      if (MERGE_STATE.rules.length === 0) {
        MERGE_STATE.statusMsg = '';
        MERGE_STATE.modalOpen = true;
        renderMixManagerModal63B();
        return;
      }
      MERGE_STATE.isDefaultOn = !MERGE_STATE.isDefaultOn;
      MERGE_STATE.active = MERGE_STATE.isDefaultOn;
      saveMergeToCloud63B();
      triggerFullReRender63B();
      return;
    }

    if (!MERGE_STATE.modalOpen) return;

    if (t === modalRoot) {
      MERGE_STATE.modalOpen = false;
      renderMixManagerModal63B();
      return;
    }

    var delBtn = t.closest('[data-kmg63-del]');
    if (delBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var idx = parseInt(delBtn.getAttribute('data-kmg63-del'), 10);
      if (idx >= 0 && idx < MERGE_STATE.rules.length) {
        MERGE_STATE.rules.splice(idx, 1);
        if (MERGE_STATE.rules.length === 0) {
          MERGE_STATE.active = false;
          MERGE_STATE.isDefaultOn = false;
        }
        saveMergeLocal63B();
        triggerFullReRender63B();
        MERGE_STATE.statusMsg = 'Pair removed. Click "Save & Set By Default" to sync Cloud.';
        renderMixManagerModal63B();
      }
      return;
    }

    var actBtn = t.closest('[data-kmg63-act]');
    if (actBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var act = actBtn.getAttribute('data-kmg63-act');
      if (act === 'CLOSE') {
        MERGE_STATE.modalOpen = false;
        renderMixManagerModal63B();
      } else if (act === 'ADD') {
        var tVal = document.getElementById('kmg63TargetSel') ? document.getElementById('kmg63TargetSel').value.trim() : '';
        var sVal = document.getElementById('kmg63SourceSel') ? document.getElementById('kmg63SourceSel').value.trim() : '';
        if (!tVal || !sVal) { alert('⚠️ Dono Managers select karein.'); return; }
        if (normUp63B(tVal) === normUp63B(sVal)) { alert('⚠️ Dono alag Managers select karein.'); return; }
        var dup = MERGE_STATE.rules.some(function(r) {
          return (normUp63B(r.target) === normUp63B(tVal) && normUp63B(r.source) === normUp63B(sVal))
              || (normUp63B(r.target) === normUp63B(sVal) && normUp63B(r.source) === normUp63B(tVal));
        });
        if (!dup) {
          MERGE_STATE.rules.push({ target: tVal, source: sVal, display: tVal + ' / ' + sVal });
        }
        MERGE_STATE.active = true;
        saveMergeLocal63B();
        triggerFullReRender63B();
        MERGE_STATE.statusMsg = '✅ "' + tVal + ' / ' + sVal + '" mixed live! Permanent rakhne ke liye "⭐ Save & Set By Default" dabayein.';
        renderMixManagerModal63B();
      } else if (act === 'TOGGLE_ACTIVE') {
        if (!MERGE_STATE.active && MERGE_STATE.rules.length === 0) {
          alert('⚠️ Pehle kam se kam 1 Manager pair add karein.');
          return;
        }
        MERGE_STATE.active = !MERGE_STATE.active;
        triggerFullReRender63B();
        MERGE_STATE.statusMsg = MERGE_STATE.active ? '✅ Manager Mix ON!' : '⏸️ Manager Mix temporarily OFF.';
        renderMixManagerModal63B();
      } else if (act === 'SAVE_DEFAULT') {
        MERGE_STATE.isDefaultOn = MERGE_STATE.rules.length > 0;
        MERGE_STATE.active = MERGE_STATE.isDefaultOn;
        MERGE_STATE.savingCloud = true;
        renderMixManagerModal63B();
        saveMergeToCloud63B().then(function(ok) {
          MERGE_STATE.savingCloud = false;
          triggerFullReRender63B();
          MERGE_STATE.statusMsg = ok
            ? (MERGE_STATE.isDefaultOn ? '⭐ By Default Saved Live (Har device par auto-apply hoga)!' : '✅ Default cleared & synced!')
            : '⚠️ Saved in browser (Cloud sync warning)';
          renderMixManagerModal63B();
        });
      }
    }
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && MERGE_STATE.modalOpen) {
      MERGE_STATE.modalOpen = false;
      renderMixManagerModal63B();
    }
  });

  if (typeof window.renderApp === 'function' && !window.renderApp._v1663B) {
    var origRender63B = window.renderApp;
    window.renderApp = function() {
      applyManagerMergeToLivePayload63B();
      var res = origRender63B.apply(this, arguments);
      mountTwoManagerButtons63B();
      return res;
    };
    window.renderApp._v1663B = true;
  }

  if (typeof window.applyAllMultiTypeTablesV1631 === 'function' && !window.applyAllMultiTypeTablesV1631._v1663B) {
    var origMT63B = window.applyAllMultiTypeTablesV1631;
    window.applyAllMultiTypeTablesV1631 = function() {
      var res = origMT63B.apply(this, arguments);
      mountTwoManagerButtons63B();
      return res;
    };
    window.applyAllMultiTypeTablesV1631._v1663B = true;
  }

  if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
    if (MERGE_STATE.active) triggerFullReRender63B();
    else mountTwoManagerButtons63B();
  }
  fetchMergeFromCloud63B().then(function(changed) {
    if (changed && typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
      triggerFullReRender63B();
    } else {
      mountTwoManagerButtons63B();
    }
  });

})();

/* ===== BLOCK S044_fixBaStaffLiveDataFirestoreSyncV1664 ===== */
(function fixBaStaffLiveDataFirestoreSyncV1664() {

  if (window._kritoV1664BaSyncFixInstalled) return;
  window._kritoV1664BaSyncFixInstalled = true;

  var FS_HOST = 'firestore.googleapis.com';
  var FS_PROJECT = 'krito-8feb5';
  var FS_COL = 'krito_ba_sales';
  var FS_BASE = 'https://firestore.googleapis.com/v1/projects/' + FS_PROJECT + '/databases/(default)/documents/' + FS_COL;
  var LS_BA_CACHE = 'krito_ba_sales_cache_v1641';

  var sp = new URLSearchParams(window.location.search || '');
  var IS_BA_PORTAL = (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name'));

  // =========================================================================
  // 1. SANITIZE ALL FIRESTORE REST API URLS (FIXES HTTP 400 CAUSED BY _cb / _t)
  // =========================================================================
  function cleanFirestoreUrl64(rawUrl) {
    if (typeof rawUrl !== 'string' || rawUrl.indexOf(FS_HOST) === -1) return rawUrl;
    try {
      var u = new URL(rawUrl);
      u.searchParams.delete('_cb');
      u.searchParams.delete('_t');
      u.searchParams.delete('cb');
      u.searchParams.delete('ts');
      return u.toString();
    } catch (e) {
      return rawUrl
        .replace(/([?&])(_cb|_t)=[^&]*/g, '$1')
        .replace(/[?&]+$/, '')
        .replace(/\?&/, '?')
        .replace(/&&+/g, '&');
    }
  }

  if (typeof window.fetch === 'function' && !window.fetch._v1664FsClean) {
    var origFetch64 = window.fetch.bind(window);
    window.fetch = function(input, init) {
      try {
        if (typeof input === 'string' && input.indexOf(FS_HOST) !== -1) {
          var cleanUrl = cleanFirestoreUrl64(input);
          var nextInit = init ? Object.assign({ cache: 'no-store' }, init) : { cache: 'no-store' };
          return origFetch64(cleanUrl, nextInit);
        }
        if (input && typeof input === 'object' && typeof input.url === 'string' && input.url.indexOf(FS_HOST) !== -1) {
          var cleaned = cleanFirestoreUrl64(input.url);
          if (cleaned !== input.url) {
            var nextInit2 = init ? Object.assign({ cache: 'no-store' }, init) : { cache: 'no-store' };
            return origFetch64(cleaned, nextInit2);
          }
        }
      } catch (e) {}
      return origFetch64(input, init);
    };
    window.fetch._v1664FsClean = true;
  }

  // =========================================================================
  // 2. BA STAFF PORTAL (?ba=1): AUTO-SYNC ON "COPY MESSAGE" + RETRY LOCAL-ONLY
  // =========================================================================
  if (IS_BA_PORTAL) {
    function toFsFields64(obj) {
      var f = {};
      Object.keys(obj || {}).forEach(function(k) {
        if (k.charAt(0) === '_') return;
        var v = obj[k];
        if (v === null || v === undefined) f[k] = { stringValue: '' };
        else if (typeof v === 'number' && isFinite(v)) {
          f[k] = Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
        } else if (typeof v === 'boolean') f[k] = { booleanValue: v };
        else f[k] = { stringValue: String(v) };
      });
      return f;
    }

    async function retryLocalOnlyBaEntries64() {
      try {
        var cached = JSON.parse(localStorage.getItem(LS_BA_CACHE) || '[]');
        if (!Array.isArray(cached) || cached.length === 0) return;
        var changed = false;
        for (var i = 0; i < cached.length; i++) {
          var rec = cached[i];
          if (!rec || !rec._docId || !rec._localOnly) continue;
          if (String(rec._docId).indexOf('__CFG_') === 0 || rec.brand === '__CONFIG__') continue;
          try {
            var res = await fetch(FS_BASE + '/' + encodeURIComponent(rec._docId), {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ fields: toFsFields64(rec) })
            });
            if (res && res.ok) {
              delete rec._localOnly;
              changed = true;
            }
          } catch (e1) {}
        }
        if (changed) {
          localStorage.setItem(LS_BA_CACHE, JSON.stringify(cached));
        }
      } catch (e) {}
    }

    document.addEventListener('click', function(ev) {
      var copyBtn = ev.target && ev.target.closest ? ev.target.closest('#ba42CopyBtn') : null;
      if (!copyBtn) return;
      var daySaleEl = document.getElementById('ba42InpDaySale');
      var dayQtyEl  = document.getElementById('ba42InpDayQty');
      var nameEl    = document.getElementById('ba42InpName');
      var saveBtn   = document.getElementById('ba42SaveBtn');
      var hasSale = (daySaleEl && String(daySaleEl.value || '').trim() !== '' && Number(daySaleEl.value) !== 0)
                 || (dayQtyEl && String(dayQtyEl.value || '').trim() !== '' && Number(dayQtyEl.value) !== 0);
      var hasName = nameEl && String(nameEl.value || '').trim() !== '';
      if (hasSale && hasName && saveBtn && !saveBtn.disabled) {
        setTimeout(function() {
          try { saveBtn.click(); } catch (e) {}
        }, 180);
      }
    }, true);

    setTimeout(retryLocalOnlyBaEntries64, 1500);
    return;
  }

  // =========================================================================
  // 3. MAIN LIVE LINK: CLEAN RE-SYNC OF BA STAFF DATA (v16.54 + v16.56 + v16.41C)
  // =========================================================================
  function stripConfigDocsFromBaStores64() {
    try {
      if (window._kritoBaBoxV1654State && Array.isArray(window._kritoBaBoxV1654State.entries)) {
        window._kritoBaBoxV1654State.entries = window._kritoBaBoxV1654State.entries.filter(function(e) {
          return e && e.brand !== '__CONFIG__' && String(e.docId || '').indexOf('__CFG_') !== 0;
        });
      }
      if (window._kritoBaStoreV1641 && Array.isArray(window._kritoBaStoreV1641.entries)) {
        window._kritoBaStoreV1641.entries = window._kritoBaStoreV1641.entries.filter(function(e) {
          return e && e.brand !== '__CONFIG__' && String(e._docId || '').indexOf('__CFG_') !== 0;
        });
      }
    } catch (e) {}
  }

  function triggerCleanBaBoxRefresh64() {
    var refBtn = document.getElementById('kritoBaBoxRefreshBtnV1654');
    if (refBtn) {
      if (window._kritoBaBoxV1654State) window._kritoBaBoxV1654State.loading = false;
      refBtn.click();
    }

    if (window._kritoBaStoreV1641 && typeof window._kritoBaStoreV1641.fetchAll === 'function') {
      window._kritoBaStoreV1641.fetchAll(true).then(function() {
        stripConfigDocsFromBaStores64();
        if (typeof window.runAllV1641C === 'function') window.runAllV1641C();
      }).catch(function() {});
    }

    setTimeout(stripConfigDocsFromBaStores64, 900);
    setTimeout(stripConfigDocsFromBaStores64, 2200);
  }

  var bootDone64 = false;
  function waitForBaBoxAndRefresh64() {
    if (bootDone64) return;
    var refBtn = document.getElementById('kritoBaBoxRefreshBtnV1654');
    if (refBtn) {
      bootDone64 = true;
      triggerCleanBaBoxRefresh64();
      return;
    }
    setTimeout(waitForBaBoxAndRefresh64, 450);
  }

  setTimeout(waitForBaBoxAndRefresh64, 350);

})();

/* ===== BLOCK S045_fixBaData1SecDisappearRaceConditionV1665 ===== */
(function fixBaData1SecDisappearRaceConditionV1665() {

  if (window._kritoV1665BaRaceFixInstalled) return;
  window._kritoV1665BaRaceFixInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var FS_HOST = 'firestore.googleapis.com';

  function isRealBaEntry65(e) {
    if (!e || typeof e !== 'object') return false;
    if (e.brand === '__CONFIG__' || e.configType) return false;
    var id = String(e.docId || e._docId || '');
    if (id.indexOf('__CFG_') === 0) return false;
    return true;
  }

  function shieldEntriesProp65(targetObj, mirrorObj) {
    if (!targetObj || targetObj._v1665EntriesShielded) return;
    var _store = Array.isArray(targetObj.entries) ? targetObj.entries.filter(isRealBaEntry65) : [];
    try {
      Object.defineProperty(targetObj, 'entries', {
        configurable: true,
        enumerable: true,
        get: function() { return _store; },
        set: function(nextVal) {
          var clean = Array.isArray(nextVal) ? nextVal.filter(isRealBaEntry65) : [];
          // Never allow a stale/failed call returning [] to wipe already-loaded BA entries
          if (clean.length === 0 && _store.length > 0) return;
          _store = clean;
          if (mirrorObj && clean.length > 0) {
            mirrorObj.entries = clean;
          }
        }
      });
      targetObj._v1665EntriesShielded = true;
    } catch (e) {}
  }

  // 1. Shield BA54, BA53 & BA41 stores from stale T=0 empty overwrites
  var ba54 = window._kritoBaBoxV1654State;
  var ba53 = window._kritoBaSummaryBoxStateV1653;
  var ba41 = window._kritoBaStoreV1641;

  shieldEntriesProp65(ba54, ba53);
  shieldEntriesProp65(ba41, null);

  // 2. Skip dummy localStorage-name collections so boot probe finishes immediately
  if (typeof window.fetch === 'function' && !window.fetch._v1665DummySkip) {
    var prevFetch65 = window.fetch.bind(window);
    window.fetch = function(input, init) {
      var u = (typeof input === 'string') ? input : (input && input.url ? String(input.url) : '');
      if (u.indexOf(FS_HOST) !== -1 && u.indexOf('/documents/') !== -1) {
        if (
          u.indexOf('/documents/krito_ba_sales_cache_') !== -1 ||
          u.indexOf('/documents/krito_ba_profile_') !== -1
        ) {
          return Promise.resolve(new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } }));
        }
      }
      return prevFetch65(input, init);
    };
    window.fetch._v1665DummySkip = true;
  }

  // 3. Ensure clean refresh after boot race settles if BA54 is still empty
  var tries65 = 0;
  function ensureBaDataLoaded65() {
    tries65++;
    var refBtn = document.getElementById('kritoBaBoxRefreshBtnV1654');
    if (refBtn) {
      if (!ba54 || !ba54.entries || ba54.entries.length === 0) {
        if (ba54) ba54.loading = false;
        refBtn.click();
      }
      if (tries65 < 4 && (!ba54 || !ba54.entries || ba54.entries.length === 0)) {
        setTimeout(ensureBaDataLoaded65, 1600);
      }
      return;
    }
    if (tries65 < 25) {
      setTimeout(ensureBaDataLoaded65, 500);
    }
  }

  setTimeout(ensureBaDataLoaded65, 1600);

})();

/* ===== BLOCK S046_fixBaQtyValueInStoreTableAndUnitLinksV1666A ===== */
(function fixBaQtyValueInStoreTableAndUnitLinksV1666A() {

  if (window._kritoV1666ABaSaleFixInstalled) return;
  window._kritoV1666ABaSaleFixInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var NUM_MON = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  function esc66(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp66(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBr66(s) { return normUp66(s).replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN)\s*\)/g, '').replace(/\s+/g, ' ').trim(); }
  function comp66(s) { return stripBr66(s).replace(/[^A-Z0-9]/g, ''); }
  function canonBr66(s) {
    var u = normUp66(s);
    if (!u) return 'ARROW';
    if (u === 'FM' || u.indexOf('FLYING') !== -1) return 'FLYING MACHINE';
    if (u === 'ARW' || u.indexOf('ARROW') !== -1) return 'ARROW';
    if (u === 'BS' || u.indexOf('BEN') !== -1) return 'BENSHERMAN';
    return u;
  }
  function fmtQ66(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI66(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function curCalMon66() { var d = new Date(); return NUM_MON[d.getMonth() + 1] + '-' + d.getFullYear(); }
  function monFromIso66(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return '';
    var mi = parseInt(m[2], 10);
    return (mi >= 1 && mi <= 12) ? (NUM_MON[mi] + '-' + m[1]) : '';
  }
  function sortMsDesc66(arr) {
    return (arr || []).slice().sort(function(a, b) {
      var ma = String(a).match(/^([A-Z]{3})-(\d{4})$/), mb = String(b).match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
  }

  function getCleanBaEntries66(brand) {
    var br = canonBr66(brand);
    var raw = [];
    if (window._kritoBaBoxV1654State && Array.isArray(window._kritoBaBoxV1654State.entries)) raw = raw.concat(window._kritoBaBoxV1654State.entries);
    if (window._kritoBaStoreV1641 && Array.isArray(window._kritoBaStoreV1641.entries)) raw = raw.concat(window._kritoBaStoreV1641.entries);

    var dedup = {};
    for (var i = 0; i < raw.length; i++) {
      var e = raw[i];
      if (!e || typeof e !== 'object') continue;
      var docId = String(e.docId || e._docId || '');
      if (e.brand === '__CONFIG__' || e.configType || docId.indexOf('__CFG_') === 0) continue;
      if (e.brand && canonBr66(e.brand) !== br) continue;

      var unit = String(e.unit || e.unitDisplay || e.party || '').trim();
      var party = String(e.party || unit || '').trim();
      var dateIso = String(e.dateIso || '').trim();
      var mKey = normUp66(e.monthKey || '') || monFromIso66(dateIso);
      if (!mKey && !dateIso) continue;

      var uC = comp66(unit), pC = comp66(party);
      var key = (uC || docId) + '||' + (dateIso || mKey);
      var ts = Number(e.updatedAtMs || e.ts || 0) || 0;
      var dq = Math.round(Number(e.dayQty) || 0), dv = Math.round(Number(e.daySale) || 0);
      var mq = Math.round(Number(e.mtdQty) || 0), mv = Math.round(Number(e.mtdSale) || 0);

      if (!dedup[key] || ts >= dedup[key].ts) {
        dedup[key] = {
          docId: docId, brand: br, unit: unit, party: party, uC: uC, pC: pC,
          dateIso: dateIso, monthKey: mKey, dayQty: dq, daySale: dv, mtdQty: mq, mtdSale: mv,
          staffName: String(e.staffName || '').trim(), empCode: String(e.empCode || '').trim(), ts: ts
        };
      }
    }
    return Object.values(dedup);
  }

  function buildUnitToPartyMap66(brand) {
    var br = canonBr66(brand), u2p = {};
    try {
      var ds = (LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.TERTIARY && LIVE_PAYLOAD.datasets.TERTIARY[br])
        || (LIVE_PAYLOAD && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) || {};
      Object.keys(ds).forEach(function(pk) {
        var stores = ds[pk] && ds[pk].stores;
        if (!Array.isArray(stores)) return;
        for (var i = 0; i < stores.length; i++) {
          var st = stores[i];
          if (!st || !st.party) continue;
          var pC = comp66(st.party);
          u2p[pC] = pC;
          if (Array.isArray(st.subStores)) {
            for (var j = 0; j < st.subStores.length; j++) {
              if (st.subStores[j] && st.subStores[j].store) u2p[comp66(st.subStores[j].store)] = pC;
            }
          }
        }
      });
    } catch (e) {}
    return u2p;
  }

  function getEffectiveBaMonth66(entries) {
    var baBoxSel = document.getElementById('kritoBaBoxMonthSelV1654');
    var boxM = baBoxSel ? normUp66(baBoxSel.value) : '';
    var actM = (typeof ACTIVE_MONTH !== 'undefined') ? normUp66(ACTIVE_MONTH) : '';
    var hasBox = boxM && entries.some(function(e) { return e.monthKey === boxM && (e.dayQty > 0 || e.daySale > 0 || e.mtdQty > 0 || e.mtdSale > 0); });
    if (hasBox) return boxM;
    var hasAct = actM && entries.some(function(e) { return e.monthKey === actM && (e.dayQty > 0 || e.daySale > 0 || e.mtdQty > 0 || e.mtdSale > 0); });
    if (hasAct) return actM;
    var ms = sortMsDesc66(Array.from(new Set(entries.filter(function(e) { return e.monthKey && (e.dayQty > 0 || e.daySale > 0 || e.mtdQty > 0 || e.mtdSale > 0); }).map(function(e) { return e.monthKey; }))));
    return ms[0] || boxM || curCalMon66();
  }

  function aggregateBaByPartyAndUnit66(brand, targetMonth) {
    var entries = getCleanBaEntries66(brand);
    var mKey = targetMonth || getEffectiveBaMonth66(entries);
    var filtered = (mKey === 'ALL') ? entries : entries.filter(function(e) { return e.monthKey === mKey; });
    var u2p = buildUnitToPartyMap66(brand);

    var byUnit = {};
    for (var i = 0; i < filtered.length; i++) {
      var e = filtered[i];
      var uC = e.uC || e.pC;
      if (!uC) continue;
      if (!byUnit[uC]) byUnit[uC] = { sumQ: 0, sumV: 0, mtdQ: 0, mtdV: 0, lastIso: '', staff: '', emp: '', ts: -1, pC: u2p[uC] || e.pC || uC, rows: [] };
      var u = byUnit[uC];
      u.sumQ += e.dayQty; u.sumV += e.daySale;
      if ((e.mtdQty > 0 || e.mtdSale > 0) && e.dateIso >= u.lastIso) { u.lastIso = e.dateIso; u.mtdQ = e.mtdQty; u.mtdV = e.mtdSale; }
      if ((e.staffName || e.empCode) && e.ts >= u.ts) { u.ts = e.ts; if (e.staffName) u.staff = e.staffName; if (e.empCode) u.emp = e.empCode; }
      u.rows.push(e);
    }

    var byParty = {};
    var grandQ = 0, grandV = 0, totalEntries = 0, unitCount = 0;
    Object.keys(byUnit).forEach(function(uC) {
      var u = byUnit[uC];
      u.qty = u.sumQ > 0 ? u.sumQ : u.mtdQ;
      u.val = u.sumV > 0 ? u.sumV : u.mtdV;
      if (u.qty > 0 || u.val > 0) unitCount++;
      grandQ += u.qty; grandV += u.val; totalEntries += u.rows.length;

      var pC = u.pC;
      if (!byParty[pC]) byParty[pC] = { qty: 0, val: 0, rows: [] };
      byParty[pC].qty += u.qty;
      byParty[pC].val += u.val;
      byParty[pC].rows = byParty[pC].rows.concat(u.rows);
    });

    return { month: mKey, byUnit: byUnit, byParty: byParty, grandQ: grandQ, grandV: grandV, unitCount: unitCount, totalEntries: totalEntries };
  }

  // 1. FIX BA Qty & BA Value in Individual Store Data Table + Top TOTAL Row
  function patchMainStoreTableBaCols66() {
    var tbody = document.getElementById('liveStoreTbody');
    if (!tbody) return;
    var tbl = tbody.closest('table');
    if (!tbl) return;
    var theadRow = tbl.querySelector('thead tr');
    if (!theadRow) return;

    var ths = Array.from(theadRow.children);
    var pIdx = -1, qIdx = -1, vIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var raw = (ths[i].getAttribute('data-orig-title-v1626') || ths[i].getAttribute('data-orig-title-v1624') || ths[i].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
      if (raw.indexOf('PARTY / STORE') !== -1) pIdx = i;
      else if (raw === 'BA QTY') qIdx = i;
      else if (raw === 'BA VALUE' || raw === 'BA VAL') vIdx = i;
    }
    if (pIdx < 0 || qIdx < 0 || vIdx < 0) return;

    var br = canonBr66(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW');
    var agg = aggregateBaByPartyAndUnit66(br, '');
    if (agg.grandQ === 0 && agg.grandV === 0) return;

    var visQ = 0, visV = 0;
    var rows = Array.from(tbody.children);
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR' || tr.style.display === 'none') continue;
      if (tr.classList.contains('total-row') || tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-lyonly-row-v1660')) continue;
      if (tr.children.length <= Math.max(pIdx, qIdx, vIdx)) continue;

      var bEl = tr.children[pIdx].querySelector('b');
      var pName = String(bEl ? bEl.textContent : tr.children[pIdx].textContent || '').trim();
      var pC = comp66(pName);
      var rec = agg.byParty[pC] || agg.byUnit[pC] || null;
      var q = rec ? rec.qty : 0, v = rec ? rec.val : 0;
      visQ += q; visV += v;

      if (q > 0 || v > 0) {
        var qHtml = '<button type="button" class="krito-ba-pill-v1641" data-open-ba-dates-v1641="PARTY|' + esc66(pName) + '|" title="BA Sale (' + esc66(agg.month) + ')">' + fmtQ66(q) + '</button>';
        var vHtml = '<span class="krito-ba-val-v1641" data-open-ba-dates-v1641="PARTY|' + esc66(pName) + '|" title="BA Sale (' + esc66(agg.month) + ')">' + fmtI66(v) + '</span>';
        if (tr.children[qIdx].innerHTML !== qHtml) tr.children[qIdx].innerHTML = qHtml;
        if (tr.children[vIdx].innerHTML !== vHtml) tr.children[vIdx].innerHTML = vHtml;
      }
    }

    var tfoot = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (tfoot && tfoot.children[0]) {
      var totTr = tfoot.children[0];
      if (totTr.children[qIdx]) totTr.children[qIdx].innerHTML = '<b style="color:#065f46;">' + fmtQ66(visQ) + '</b>';
      if (totTr.children[vIdx]) totTr.children[vIdx].innerHTML = '<b style="color:#047857;">' + fmtI66(visV) + '</b>';
    }
  }

  // 2. FIX Unit / Location-Wise BA Sale inside "BA Staff Unit-Wise Sale Links" Modal
  var isPatchingLinks66 = false;
  function patchBaLinksModalUnits66() {
    if (isPatchingLinks66) return;
    var root = document.getElementById('kritoBaLinksModalRootV1641');
    if (!root || !root.firstElementChild) return;
    var tbl = root.querySelector('table');
    if (!tbl) return;

    isPatchingLinks66 = true;
    try {
      var br = canonBr66(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW');
      var activeBrBtn = root.querySelector('.fs-modal-head button[style*="10b981"], .fs-modal-head button[style*="rgb(16, 185, 129)"]');
      if (activeBrBtn) br = canonBr66(activeBrBtn.getAttribute('data-ba-link-brand') || activeBrBtn.textContent);

      var agg = aggregateBaByPartyAndUnit66(br, '');
      var tbody = tbl.querySelector('tbody');
      if (!tbody) return;

      var rows = Array.from(tbody.children);
      for (var r = 0; r < rows.length; r++) {
        var tr = rows[r];
        if (!tr || tr.tagName !== 'TR' || tr.classList.contains('total-row') || tr.children.length < 7) continue;
        var uName = String(tr.children[1].textContent || '').trim();
        var uRec = agg.byUnit[comp66(uName)];
        if (!uRec) continue;

        if (uRec.staff && tr.children[4]) {
          var sHtml = '<b>' + esc66(uRec.staff) + '</b>' + (uRec.emp ? (' <span style="color:#64748b;font-size:10.5px;">(' + esc66(uRec.emp) + ')</span>') : '');
          if (tr.children[4].innerHTML !== sHtml) tr.children[4].innerHTML = sHtml;
        }
        if (uRec.qty > 0 || uRec.val > 0) {
          var qHtml = '<button type="button" class="krito-ba-pill-v1641">' + fmtQ66(uRec.qty) + '</button>';
          if (tr.children[5].innerHTML !== qHtml) tr.children[5].innerHTML = qHtml;
          var vTxt = fmtI66(uRec.val);
          if (tr.children[6].textContent !== vTxt) tr.children[6].textContent = vTxt;
        }
      }

      var kpis = root.querySelectorAll('.krito-rep-kpi-box-v1631');
      if (kpis.length >= 4) {
        var s0 = kpis[0].querySelector('.ksub'); if (s0) s0.textContent = agg.month;
        var v2 = kpis[2].querySelector('.kval'), s2 = kpis[2].querySelector('.ksub');
        if (v2) v2.textContent = fmtQ66(agg.grandQ) + ' Pcs';
        if (s2) s2.textContent = agg.unitCount + ' Units • ' + agg.totalEntries + ' Daily Entries';
        var v3 = kpis[3].querySelector('.kval'); if (v3) v3.textContent = fmtI66(agg.grandV);
      }

      var tf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
      if (tf && tf.children[0] && tf.children[0].children.length >= 7) {
        tf.children[0].children[5].innerHTML = '<b>' + fmtQ66(agg.grandQ) + '</b>';
        tf.children[0].children[6].innerHTML = '<b style="color:#047857;">' + fmtI66(agg.grandV) + '</b>';
      }
    } finally {
      isPatchingLinks66 = false;
    }
  }

  function runAll66A() {
    patchMainStoreTableBaCols66();
    patchBaLinksModalUnits66();
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'runAllV1641C', 'runFullLyPartiesAndSingleTotalV1660'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1666A) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(runAll66A, 60);
        return res;
      };
      window[fn]._v1666A = true;
    }
  });

  window.addEventListener('change', function(ev) {
    if (ev.target && ev.target.id === 'kritoBaBoxMonthSelV1654') {
      setTimeout(runAll66A, 80);
    }
  }, true);

  setTimeout(runAll66A, 1200);
  setTimeout(runAll66A, 2600);
  setInterval(runAll66A, 4000);

})();

/* ===== BLOCK S047_installUpgradedBaStockPermissionsV1666B ===== */
(function installUpgradedBaStockPermissionsV1666B() {

  if (window._kritoV1666BPermsInstalled) return;
  window._kritoV1666BPermsInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var FB_PROJECT = 'krito-8feb5';
  var FB_KEY     = 'AIzaSyA6mTlRGDuCcAYhxe10XzfXhv3JzETAxSw';
  var FS_COL     = 'krito_ba_sales';
  var DOC_ID     = '__CFG_BA_PERMS_V1663__';
  var LS_KEY     = 'krito_ba_link_perms_v1663';
  var MON_NUM    = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  var css = [
    '.kba66-scope-btn{padding:4px 9px;border-radius:7px;border:1.5px solid #0284c7;background:#f0f9ff;color:#0369a1;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;}',
    '.kba66-scope-btn:hover{background:#e0f2fe;}',
    '.kba66-scope-btn.is-multi{border-color:#7c3aed;background:#f5f3ff;color:#5b21b6;}',
    '.kba66-scope-btn.is-all{border-color:#059669;background:#ecfdf5;color:#047857;}',
    '#kritoBaPermsModalRootV1666 .fs-modal-backdrop{z-index:100075 !important;}',
    '#kritoBaStockSubRootV1666{position:fixed;inset:0;z-index:100090;display:none;align-items:center;justify-content:center;background:rgba(15,23,42,0.74);backdrop-filter:blur(3px);padding:14px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;}',
    '#kritoBaStockSubRootV1666.is-open{display:flex;}',
    '.kba66-subcard{width:100%;max-width:740px;max-height:90vh;background:#fff;border:2px solid #4f46e5;border-radius:15px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(15,23,42,0.45);}',
    '.kba66-subhead{background:linear-gradient(135deg,#0f172a,#1e1b4b);color:#fff;padding:13px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;}',
    '.kba66-subbody{padding:14px 16px;overflow-y:auto;display:flex;flex-direction:column;gap:12px;flex:1;}',
    '.kba66-subfoot{padding:11px 16px;background:#f8fafc;border-top:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}',
    '.kba66-tabs{display:flex;gap:7px;flex-wrap:wrap;}',
    '.kba66-tab{padding:7px 12px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:12px;font-weight:800;cursor:pointer;}',
    '.kba66-tab.is-on{background:#4f46e5;color:#fff;border-color:#4338ca;}',
    '.kba66-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:6px;max-height:230px;overflow-y:auto;padding:4px;border:1px solid #e2e8f0;border-radius:9px;background:#f8fafc;}',
    '.kba66-pill{display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:7px;border:1px solid #cbd5e1;background:#fff;font-size:11px;font-weight:700;color:#1e293b;cursor:pointer;user-select:none;margin:0;}',
    '.kba66-pill.is-on{border-color:#4f46e5;background:#eef2ff;color:#312e81;}',
    '.kba66-pill input{width:14px;height:14px;margin:0;flex-shrink:0;accent-color:#4f46e5;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1666BCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  function esc66B(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp66B(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function comp66B(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function canonBr66B(s) {
    var u = normUp66B(s);
    if (!u) return 'ARROW';
    if (u === 'FM' || u.indexOf('FLYING') !== -1) return 'FLYING MACHINE';
    if (u === 'ARW' || u.indexOf('ARROW') !== -1) return 'ARROW';
    if (u === 'BS' || u.indexOf('BEN') !== -1) return 'BENSHERMAN';
    return u;
  }
  function sortMs66B(arr) {
    return (arr || []).slice().sort(function(a, b) {
      var ma = String(a).match(/^([A-Z]{3})-(\d{4})$/), mb = String(b).match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
  }

  var PERMS = { updatedAtMs: 0, units: {} };

  function loadLocal66B() {
    try {
      var raw = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (raw && raw.units && typeof raw.units === 'object') {
        PERMS.updatedAtMs = Number(raw.updatedAtMs) || 0;
        PERMS.units = raw.units;
      }
    } catch (e) {}
  }
  function saveLocal66B() {
    try { localStorage.setItem(LS_KEY, JSON.stringify({ updatedAtMs: PERMS.updatedAtMs, units: PERMS.units })); } catch (e) {}
  }
  function pKey66B(brand, unit) { return canonBr66B(brand) + '||' + comp66B(unit); }

  function getPerm66B(brand, unit) {
    var rec = PERMS.units[pKey66B(brand, unit)];
    return {
      blocked: !!(rec && rec.blocked === true),
      tab_main: !(rec && rec.tab_main === false),
      tab_ly: !(rec && rec.tab_ly === false),
      tab_stock: !(rec && rec.tab_stock === false),
      tab_future: !(rec && rec.tab_future === false),
      stockScope: (rec && (rec.stockScope === 'ALL' || rec.stockScope === 'CUSTOM')) ? rec.stockScope : 'OWN',
      stockAllowedUnits: (rec && Array.isArray(rec.stockAllowedUnits)) ? rec.stockAllowedUnits.slice() : [],
      stockAllowedHeaders: (rec && Array.isArray(rec.stockAllowedHeaders)) ? rec.stockAllowedHeaders.slice() : []
    };
  }
  function setPerm66B(brand, unit, patch) {
    var k = pKey66B(brand, unit);
    var cur = Object.assign(getPerm66B(brand, unit), patch || {});
    var isDef = (!cur.blocked && cur.tab_main && cur.tab_ly && cur.tab_stock && cur.tab_future
      && cur.stockScope === 'OWN' && cur.stockAllowedUnits.length === 0 && cur.stockAllowedHeaders.length === 0);
    if (isDef) delete PERMS.units[k];
    else PERMS.units[k] = cur;
    PERMS.updatedAtMs = Date.now();
    saveLocal66B();
  }

  async function fetchCloud66B() {
    try {
      var url = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT + '/databases/(default)/documents/' + FS_COL + '/' + encodeURIComponent(DOC_ID) + '?key=' + encodeURIComponent(FB_KEY);
      var res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) return false;
      var doc = await res.json();
      if (!doc || !doc.fields || !doc.fields.payloadJson || !doc.fields.payloadJson.stringValue) return false;
      var parsed = JSON.parse(doc.fields.payloadJson.stringValue);
      if (parsed && parsed.units && typeof parsed.units === 'object') {
        var ts = Number(parsed.updatedAtMs) || 0;
        if (ts >= PERMS.updatedAtMs || Object.keys(PERMS.units).length === 0) {
          PERMS.updatedAtMs = ts; PERMS.units = parsed.units; saveLocal66B(); return true;
        }
      }
    } catch (e) {}
    return false;
  }

  async function saveCloud66B() {
    PERMS.updatedAtMs = Date.now(); saveLocal66B();
    try {
      var url = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT + '/databases/(default)/documents/' + FS_COL + '/' + encodeURIComponent(DOC_ID) + '?key=' + encodeURIComponent(FB_KEY);
      var body = {
        fields: {
          brand: { stringValue: '__CONFIG__' },
          configType: { stringValue: 'BA_LINK_PERMISSIONS_V1663' },
          updatedAtMs: { integerValue: String(PERMS.updatedAtMs) },
          payloadJson: { stringValue: JSON.stringify({ updatedAtMs: PERMS.updatedAtMs, units: PERMS.units }) }
        }
      };
      var res = await fetch(url, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      return res.ok;
    } catch (e) { return false; }
  }

  function getModalBrand66B() {
    var root = document.getElementById('kritoBaLinksModalRootV1641');
    if (root) {
      var b = root.querySelector('.fs-modal-head button[style*="10b981"], .fs-modal-head button[style*="rgb(16, 185, 129)"]');
      if (b) return canonBr66B(b.getAttribute('data-ba-link-brand') || b.textContent);
    }
    return canonBr66B(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW');
  }

  function getUnitsList66B(brand) {
    var br = canonBr66B(brand), map = {};
    try {
      var ds = (LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.TERTIARY && LIVE_PAYLOAD.datasets.TERTIARY[br])
        || (LIVE_PAYLOAD && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) || {};
      Object.keys(ds).forEach(function(pk) {
        var stores = ds[pk] && ds[pk].stores;
        if (!Array.isArray(stores)) return;
        for (var i = 0; i < stores.length; i++) {
          var st = stores[i];
          if (!st || !st.party) continue;
          var subs = (Array.isArray(st.subStores) && st.subStores.length > 0) ? st.subStores : [{ store: st.party, manager: st.manager }];
          for (var j = 0; j < subs.length; j++) {
            var su = subs[j];
            if (!su || !su.store) continue;
            var c = comp66B(su.store);
            if (!c || map[c]) continue;
            map[c] = { unit: String(su.store).trim(), uComp: c, party: String(st.party).trim(), manager: String(su.manager || st.manager || 'Unassigned').trim() };
          }
        }
      });
    } catch (e) {}
    return Object.values(map).sort(function(a, b) { return a.unit.localeCompare(b.unit); });
  }

  function getStockHeaders66B(brand) {
    var br = canonBr66B(brand), set = new Set();
    try {
      var stkBr = LIVE_PAYLOAD && LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets.STOCK && LIVE_PAYLOAD.datasets.STOCK[br];
      if (stkBr) {
        var ms = sortMs66B(Object.keys(stkBr).filter(function(k) { return /^[A-Z]{3}-\d{4}$/.test(k); }));
        for (var i = 0; i < Math.min(ms.length, 3); i++) {
          var pObj = stkBr[ms[i]];
          if (pObj && pObj.attributes) Object.keys(pObj.attributes).forEach(function(h) { set.add(h); });
          if (pObj && Array.isArray(pObj.stores)) {
            pObj.stores.forEach(function(st) {
              if (st && Array.isArray(st.subStores)) {
                st.subStores.forEach(function(su) { if (su && su.attrs) Object.keys(su.attrs).forEach(function(h) { set.add(h); }); });
              }
            });
          }
        }
      }
    } catch (e) {}
    return Array.from(set).sort();
  }

  loadLocal66B();

  var permsRoot = document.getElementById('kritoBaPermsModalRootV1666');
  if (!permsRoot) { permsRoot = document.createElement('div'); permsRoot.id = 'kritoBaPermsModalRootV1666'; document.body.appendChild(permsRoot); }
  var subRoot = document.getElementById('kritoBaStockSubRootV1666');
  if (!subRoot) { subRoot = document.createElement('div'); subRoot.id = 'kritoBaStockSubRootV1666'; document.body.appendChild(subRoot); }

  var PM = { open: false, brand: 'ARROW', search: '', filter: 'ALL', saving: false, msg: '' };
  var SB = { open: false, brand: 'ARROW', unit: '', scope: 'OWN', unitsSet: new Set(), hdrsSet: new Set(), allHdrs: true, search: '' };

  function renderMainPerms66B() {
    if (!PM.open) { permsRoot.innerHTML = ''; return; }
    var br = canonBr66B(PM.brand);
    var all = getUnitsList66B(br);
    var q = String(PM.search || '').trim().toLowerCase();
    var blkCnt = 0;
    all.forEach(function(it) { if (getPerm66B(br, it.unit).blocked) blkCnt++; });

    var vis = all.filter(function(it) {
      var p = getPerm66B(br, it.unit);
      if (PM.filter === 'BLOCKED' && !p.blocked) return false;
      if (PM.filter === 'RESTRICTED' && (!p.blocked && p.tab_main && p.tab_ly && p.tab_stock && p.tab_future && p.stockScope === 'OWN' && p.stockAllowedHeaders.length === 0)) return false;
      return !q || it.unit.toLowerCase().indexOf(q) !== -1 || it.party.toLowerCase().indexOf(q) !== -1 || it.manager.toLowerCase().indexOf(q) !== -1;
    });

    var bBtns = ['ARROW', 'FLYING MACHINE', 'BENSHERMAN'].map(function(b) {
      var a = (b === br);
      return '<button type="button" data-p66-br="' + b + '" style="padding:5px 11px;border-radius:7px;border:1px solid ' + (a ? '#34d399' : '#475569') + ';background:' + (a ? '#10b981' : '#1e293b') + ';color:#fff;font-size:11px;font-weight:800;cursor:pointer;">' + b + '</button>';
    }).join('');

    var rows = vis.map(function(it, idx) {
      var p = getPerm66B(br, it.unit), uE = esc66B(it.unit);
      var scCls = 'kba66-scope-btn', scTxt = '🏠 Own Only';
      if (p.stockScope === 'ALL') { scCls += ' is-all'; scTxt = '🌐 All Stores'; }
      else if (p.stockScope === 'CUSTOM' && p.stockAllowedUnits.length > 0) { scCls += ' is-multi'; scTxt = '🏬 Own + ' + p.stockAllowedUnits.length; }
      if (p.stockAllowedHeaders.length > 0) scTxt += ' • ' + p.stockAllowedHeaders.length + ' Hdr';

      return '<tr class="' + (p.blocked ? 'kba63-row-blocked' : '') + '">' +
        '<td>' + (idx + 1) + '</td>' +
        '<td><b>' + uE + '</b>' + (p.blocked ? ' <span style="background:#dc2626;color:#fff;padding:1px 5px;border-radius:4px;font-size:9.5px;font-weight:900;margin-left:4px;">BLOCKED</span>' : '') + '</td>' +
        '<td>' + esc66B(it.party) + '</td><td>' + esc66B(it.manager) + '</td>' +
        '<td style="text-align:center;"><input type="checkbox" class="kba63-chk" data-p66-chk="tab_main" data-p66-u="' + uE + '"' + (p.tab_main ? ' checked' : '') + '></td>' +
        '<td style="text-align:center;"><input type="checkbox" class="kba63-chk" data-p66-chk="tab_ly" data-p66-u="' + uE + '"' + (p.tab_ly ? ' checked' : '') + '></td>' +
        '<td style="text-align:center;"><input type="checkbox" class="kba63-chk" data-p66-chk="tab_stock" data-p66-u="' + uE + '"' + (p.tab_stock ? ' checked' : '') + '></td>' +
        '<td style="text-align:center;"><button type="button" class="' + scCls + '" data-p66-cfg="' + uE + '">' + scTxt + '</button></td>' +
        '<td style="text-align:center;"><input type="checkbox" class="kba63-chk" data-p66-chk="tab_future" data-p66-u="' + uE + '"' + (p.tab_future ? ' checked' : '') + '></td>' +
        '<td style="text-align:center;"><button type="button" class="kba63-blk-btn' + (p.blocked ? ' is-blocked' : '') + '" data-p66-blk="' + uE + '">' + (p.blocked ? '🚫 Blocked' : '✅ Active') + '</button></td>' +
      '</tr>';
    }).join('') || '<tr><td colspan="10" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">No matching units.</td></tr>';

    var fPos = (document.activeElement && document.activeElement.id === 'kritoP66Search') ? (document.activeElement.selectionStart || 0) : -1;
    permsRoot.innerHTML =
      '<div class="fs-modal-backdrop" onclick="if(event.target===this) window.closeBaPermsV1666B();">' +
        '<div class="fs-modal-card">' +
          '<div class="fs-modal-head">' +
            '<div>' +
              '<div style="font-size:17px;font-weight:900;color:#fff;">🔐 BA Staff Link &amp; Stock Permissions (' + vis.length + ' / ' + all.length + ' Units)</div>' +
              '<div style="display:flex;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap;">' + bBtns +
                '<button type="button" id="kritoP66SaveBtn" style="margin-left:8px;padding:6px 14px;border-radius:7px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-size:11.5px;font-weight:900;cursor:pointer;">' + (PM.saving ? '⏳ Saving...' : '💾 Save & Apply Live') + '</button>' +
                (PM.msg ? ('<span style="font-size:11.5px;font-weight:800;color:#6ee7b7;margin-left:6px;">' + esc66B(PM.msg) + '</span>') : '') +
              '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<input type="text" id="kritoP66Search" value="' + esc66B(PM.search) + '" placeholder="🔍 Search Unit / Party / Manager..." style="padding:7px 12px;border-radius:8px;border:1px solid #6366f1;font-size:12.5px;width:230px;background:#fff;color:#0f172a;">' +
              '<button type="button" onclick="window.closeBaPermsV1666B()" style="background:#ef4444;color:#fff;border:none;padding:8px 15px;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;">✖ Close</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-modal-body">' +
            '<div class="kba63-toolbar">' +
              '<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">' +
                '<button type="button" class="kba63-qbtn' + (PM.filter === 'ALL' ? ' is-active' : '') + '" data-p66-flt="ALL">All (' + all.length + ')</button>' +
                '<button type="button" class="kba63-qbtn' + (PM.filter === 'BLOCKED' ? ' is-active' : '') + '" data-p66-flt="BLOCKED">🚫 Blocked (' + blkCnt + ')</button>' +
                '<button type="button" class="kba63-qbtn' + (PM.filter === 'RESTRICTED' ? ' is-active' : '') + '" data-p66-flt="RESTRICTED">🔒 Custom Perms</button>' +
              '</div>' +
              '<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">' +
                '<button type="button" class="kba63-qbtn" data-p66-bulk="STK_ON">☑️ Stock Tab ON</button>' +
                '<button type="button" class="kba63-qbtn" data-p66-bulk="STK_OFF">⬜ Stock Tab OFF</button>' +
                '<button type="button" class="kba63-qbtn" data-p66-bulk="LY_ON">☑️ LY ON</button>' +
                '<button type="button" class="kba63-qbtn" data-p66-bulk="LY_OFF">⬜ LY OFF</button>' +
                '<button type="button" class="kba63-qbtn" data-p66-bulk="UNBLOCK_ALL" style="border-color:#16a34a;color:#166534;">✅ Unblock All</button>' +
                '<button type="button" class="kba63-qbtn" data-p66-bulk="BLOCK_ALL" style="border-color:#dc2626;color:#b91c1c;">🚫 Block All</button>' +
              '</div>' +
            '</div>' +
            '<div class="table-scroll" style="flex:1;max-height:none;background:#fff;">' +
              '<table><thead><tr><th>#</th><th>Unit / Location</th><th>Party Name</th><th>Manager</th><th style="text-align:center;">📝 Daily Sale</th><th style="text-align:center;">📊 LY Tab</th><th style="text-align:center;">📦 Stock Tab</th><th style="text-align:center;">🏬 Other Store Stock</th><th style="text-align:center;">🆕 Future Tabs</th><th style="text-align:center;">🚫 Access</th></tr></thead><tbody>' + rows + '</tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (fPos >= 0) { var inp = document.getElementById('kritoP66Search'); if (inp) { inp.focus(); try { inp.setSelectionRange(fPos, fPos); } catch (e) {} } }
  }

  function renderSubPicker66B() {
    subRoot.classList.toggle('is-open', SB.open);
    if (!SB.open) { subRoot.innerHTML = ''; return; }
    var br = canonBr66B(SB.brand), ownC = comp66B(SB.unit);
    var others = getUnitsList66B(br).filter(function(it) { return it.uComp !== ownC; });
    var q = String(SB.search || '').trim().toLowerCase();
    var visO = others.filter(function(it) { return !q || it.unit.toLowerCase().indexOf(q) !== -1 || it.manager.toLowerCase().indexOf(q) !== -1; });
    var hdrs = getStockHeaders66B(br);

    var hdrHtml = hdrs.map(function(h) {
      var on = SB.allHdrs || SB.hdrsSet.has(h);
      return '<label class="kba66-pill' + (on ? ' is-on' : '') + '"><input type="checkbox" data-sb66-h="' + esc66B(h) + '"' + (on ? ' checked' : '') + '><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📌 ' + esc66B(h) + '</span></label>';
    }).join('') || '<div style="font-size:11.5px;color:#64748b;padding:6px;">All Stock headers auto-enabled.</div>';

    var customHtml = (SB.scope === 'CUSTOM') ? (
      '<div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
          '<span style="font-size:12px;font-weight:900;">🏬 Select Extra Stores (' + SB.unitsSet.size + ' Selected):</span>' +
          '<input type="text" id="kritoSb66Search" value="' + esc66B(SB.search) + '" placeholder="🔍 Search other store..." style="padding:5px 10px;border:1.5px solid #cbd5e1;border-radius:7px;font-size:11.5px;width:210px;">' +
        '</div>' +
        '<div class="kba66-grid">' + visO.map(function(it) {
          var on = SB.unitsSet.has(it.unit);
          return '<label class="kba66-pill' + (on ? ' is-on' : '') + '"><input type="checkbox" data-sb66-u="' + esc66B(it.unit) + '"' + (on ? ' checked' : '') + '><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="' + esc66B(it.unit) + '">' + esc66B(it.unit) + '</span></label>';
        }).join('') + '</div>' +
      '</div>'
    ) : '';

    var fPos = (document.activeElement && document.activeElement.id === 'kritoSb66Search') ? (document.activeElement.selectionStart || 0) : -1;
    subRoot.innerHTML =
      '<div class="kba66-subcard">' +
        '<div class="kba66-subhead">' +
          '<div><div style="font-size:15.5px;font-weight:900;">🏬 Other Store Stock &amp; Header Permission</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:2px;">Unit: <b style="color:#fde68a;">' + esc66B(SB.unit) + '</b> (' + esc66B(br) + ')</div></div>' +
          '<button type="button" data-sb66-act="CLOSE" style="background:#ef4444;color:#fff;border:none;padding:6px 12px;border-radius:7px;font-size:12px;font-weight:800;cursor:pointer;">✖</button>' +
        '</div>' +
        '<div class="kba66-subbody">' +
          '<div><div style="font-size:12px;font-weight:900;margin-bottom:6px;">1. Which Stores\' Stock can this Unit see?</div>' +
            '<div class="kba66-tabs">' +
              '<button type="button" class="kba66-tab' + (SB.scope === 'OWN' ? ' is-on' : '') + '" data-sb66-sc="OWN">🏠 Only Own Store</button>' +
              '<button type="button" class="kba66-tab' + (SB.scope === 'CUSTOM' ? ' is-on' : '') + '" data-sb66-sc="CUSTOM">🏬 Own + Selected Other Stores</button>' +
              '<button type="button" class="kba66-tab' + (SB.scope === 'ALL' ? ' is-on' : '') + '" data-sb66-sc="ALL">🌐 All ' + esc66B(br) + ' Stores</button>' +
            '</div>' +
          '</div>' + customHtml +
          '<div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;"><span style="font-size:12px;font-weight:900;">2. Allowed Stock Headers:</span><button type="button" data-sb66-act="ALL_HDRS" class="kba63-qbtn' + (SB.allHdrs ? ' is-active' : '') + '">☑️ Allow All Headers</button></div><div class="kba66-grid" style="max-height:140px;">' + hdrHtml + '</div></div>' +
        '</div>' +
        '<div class="kba66-subfoot"><button type="button" data-sb66-act="CLOSE" class="kba63-qbtn">Cancel</button><button type="button" data-sb66-act="APPLY" style="padding:7px 16px;border-radius:8px;border:none;background:linear-gradient(135deg,#2563eb,#4f46e5);color:#fff;font-size:12px;font-weight:900;cursor:pointer;">✅ Apply to Unit</button></div>' +
      '</div>';

    if (fPos >= 0) { var inp2 = document.getElementById('kritoSb66Search'); if (inp2) { inp2.focus(); try { inp2.setSelectionRange(fPos, fPos); } catch (e) {} } }
  }

  window.closeBaPermsV1666B = function() { SB.open = false; PM.open = false; renderSubPicker66B(); permsRoot.innerHTML = ''; };

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#kritoBaLinkPermsBtnV1663')) {
      ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
      PM.brand = getModalBrand66B(); PM.search = ''; PM.filter = 'ALL'; PM.msg = ''; PM.open = true;
      loadLocal66B(); renderMainPerms66B();
      fetchCloud66B().then(function(ok) { if (ok && PM.open) renderMainPerms66B(); });
      return;
    }

    if (SB.open) {
      if (t === subRoot) { SB.open = false; renderSubPicker66B(); return; }
      var sc = t.closest('[data-sb66-sc]');
      if (sc) { ev.preventDefault(); ev.stopPropagation(); SB.scope = sc.getAttribute('data-sb66-sc'); renderSubPicker66B(); return; }
      var sa = t.closest('[data-sb66-act]');
      if (sa) {
        ev.preventDefault(); ev.stopPropagation();
        var a = sa.getAttribute('data-sb66-act');
        if (a === 'CLOSE') { SB.open = false; renderSubPicker66B(); }
        else if (a === 'ALL_HDRS') { SB.allHdrs = true; SB.hdrsSet = new Set(); renderSubPicker66B(); }
        else if (a === 'APPLY') {
          setPerm66B(SB.brand, SB.unit, {
            stockScope: SB.scope,
            stockAllowedUnits: SB.scope === 'CUSTOM' ? Array.from(SB.unitsSet) : [],
            stockAllowedHeaders: SB.allHdrs ? [] : Array.from(SB.hdrsSet)
          });
          SB.open = false; PM.msg = 'Updated — click "💾 Save & Apply Live"';
          renderSubPicker66B(); renderMainPerms66B();
        }
      }
      return;
    }

    if (!PM.open) return;
    var brB = t.closest('[data-p66-br]');
    if (brB) { ev.preventDefault(); ev.stopPropagation(); PM.brand = brB.getAttribute('data-p66-br'); PM.msg = ''; renderMainPerms66B(); return; }
    var flB = t.closest('[data-p66-flt]');
    if (flB) { ev.preventDefault(); ev.stopPropagation(); PM.filter = flB.getAttribute('data-p66-flt'); renderMainPerms66B(); return; }
    var bkB = t.closest('[data-p66-blk]');
    if (bkB) {
      ev.preventDefault(); ev.stopPropagation();
      var u = bkB.getAttribute('data-p66-blk');
      setPerm66B(PM.brand, u, { blocked: !getPerm66B(PM.brand, u).blocked });
      PM.msg = 'Unsaved — click "💾 Save & Apply Live"'; renderMainPerms66B(); return;
    }
    var cgB = t.closest('[data-p66-cfg]');
    if (cgB) {
      ev.preventDefault(); ev.stopPropagation();
      var u2 = cgB.getAttribute('data-p66-cfg'), p2 = getPerm66B(PM.brand, u2);
      SB.brand = PM.brand; SB.unit = u2; SB.scope = p2.stockScope;
      SB.unitsSet = new Set(p2.stockAllowedUnits || []);
      SB.allHdrs = (!p2.stockAllowedHeaders || p2.stockAllowedHeaders.length === 0);
      SB.hdrsSet = new Set(p2.stockAllowedHeaders || []);
      SB.search = ''; SB.open = true; renderSubPicker66B(); return;
    }
    var blB = t.closest('[data-p66-bulk]');
    if (blB) {
      ev.preventDefault(); ev.stopPropagation();
      var ba = blB.getAttribute('data-p66-bulk'), q = String(PM.search || '').trim().toLowerCase();
      var list = getUnitsList66B(PM.brand).filter(function(it) { return !q || it.unit.toLowerCase().indexOf(q) !== -1 || it.party.toLowerCase().indexOf(q) !== -1 || it.manager.toLowerCase().indexOf(q) !== -1; });
      list.forEach(function(it) {
        if (ba === 'STK_ON') setPerm66B(PM.brand, it.unit, { tab_stock: true });
        else if (ba === 'STK_OFF') setPerm66B(PM.brand, it.unit, { tab_stock: false });
        else if (ba === 'LY_ON') setPerm66B(PM.brand, it.unit, { tab_ly: true });
        else if (ba === 'LY_OFF') setPerm66B(PM.brand, it.unit, { tab_ly: false });
        else if (ba === 'BLOCK_ALL') setPerm66B(PM.brand, it.unit, { blocked: true });
        else if (ba === 'UNBLOCK_ALL') setPerm66B(PM.brand, it.unit, { blocked: false });
      });
      PM.msg = 'Updated ' + list.length + ' unit(s) — click "💾 Save & Apply Live"'; renderMainPerms66B(); return;
    }
    if (t.closest('#kritoP66SaveBtn')) {
      ev.preventDefault(); ev.stopPropagation();
      if (PM.saving) return;
      PM.saving = true; PM.msg = ''; renderMainPerms66B();
      saveCloud66B().then(function(ok) {
        PM.saving = false; PM.msg = ok ? '✅ Saved Live to Cloud!' : '⚠️ Saved locally';
        renderMainPerms66B();
      });
    }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target; if (!el || !el.getAttribute) return;
    var f = el.getAttribute('data-p66-chk'), u = el.getAttribute('data-p66-u');
    if (f && u) { ev.stopPropagation(); var pt = {}; pt[f] = !!el.checked; setPerm66B(PM.brand, u, pt); PM.msg = 'Unsaved — click "💾 Save & Apply Live"'; renderMainPerms66B(); return; }
    var su = el.getAttribute('data-sb66-u');
    if (su) { ev.stopPropagation(); if (el.checked) SB.unitsSet.add(su); else SB.unitsSet.delete(su); renderSubPicker66B(); return; }
    var sh = el.getAttribute('data-sb66-h');
    if (sh) {
      ev.stopPropagation();
      if (SB.allHdrs) { SB.allHdrs = false; SB.hdrsSet = new Set(getStockHeaders66B(SB.brand)); }
      if (el.checked) SB.hdrsSet.add(sh); else SB.hdrsSet.delete(sh);
      renderSubPicker66B();
    }
  }, true);

  window.addEventListener('input', function(ev) {
    if (!ev.target) return;
    if (ev.target.id === 'kritoP66Search') { PM.search = ev.target.value || ''; renderMainPerms66B(); }
    else if (ev.target.id === 'kritoSb66Search') { SB.search = ev.target.value || ''; renderSubPicker66B(); }
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key !== 'Escape') return;
    if (SB.open) { SB.open = false; renderSubPicker66B(); }
    else if (PM.open) window.closeBaPermsV1666B();
  });

  fetchCloud66B();

})();

/* ===== BLOCK S048_installBaPortalLastStockTabAndMultiStoreViewV1666C ===== */
(function installBaPortalLastStockTabAndMultiStoreViewV1666C() {

  if (window._kritoV1666CStockTabInstalled) return;
  window._kritoV1666CStockTabInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  var IS_BA_PORTAL = (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name'));
  if (!IS_BA_PORTAL) return;

  var FB_PROJECT = 'krito-8feb5';
  var FB_KEY     = 'AIzaSyA6mTlRGDuCcAYhxe10XzfXhv3JzETAxSw';
  var FS_COL     = 'krito_ba_sales';
  var DOC_ID     = '__CFG_BA_PERMS_V1663__';
  var LS_KEY     = 'krito_ba_link_perms_v1663';
  var MON_NUM    = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };

  var css = [
    '#kritoBaTabStockBtnV1666.kba63-perm-hide{display:inline-flex !important;}',
    '#kritoBaTabStockBtnV1666.kba66-stock-perm-hide{display:none !important;}',
    '#kritoBaTabStockBtnV1666{border-color:#0d9488 !important;background:#134e4a;color:#ccfbf1;}',
    '#kritoBaTabStockBtnV1666.is-active{background:linear-gradient(135deg,#0d9488,#059669) !important;color:#fff !important;border-color:#5eead4 !important;box-shadow:0 4px 12px rgba(13,148,136,0.4) !important;}',
    '.kba-hidden-by-stk66{display:none !important;}',
    '#kritoBaStockViewV1666{display:none;color:#0f172a;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;}',
    '#kritoBaStockViewV1666.is-open{display:block !important;}',
    '.kstk66-card{background:#fff;border:1.5px solid #cbd5e1;border-radius:14px;padding:15px 16px;margin-bottom:13px;box-shadow:0 4px 16px rgba(15,23,42,0.08);}',
    '.kstk66-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-bottom:10px;margin-bottom:12px;border-bottom:1.5px dashed #cbd5e1;}',
    '.kstk66-title{font-size:15.5px;font-weight:900;color:#0f172a;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
    '.kstk66-upd-pill{background:#fef3c7;border:1px solid #f59e0b;color:#92400e;padding:2px 9px;border-radius:99px;font-size:11px;font-weight:800;}',
    '.kstk66-sel{padding:6px 11px;border-radius:8px;border:1.5px solid #0d9488;background:#f0fdfa;color:#115e59;font-size:12px;font-weight:800;cursor:pointer;max-width:100%;}',
    '.kstk66-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;margin-bottom:13px;}',
    '.kstk66-kpi{background:linear-gradient(135deg,#0f172a,#1e293b);color:#f8fafc;border-radius:11px;padding:11px 13px;border:1px solid #334155;}',
    '.kstk66-kpi-lbl{font-size:10px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.4px;}',
    '.kstk66-kpi-val{font-size:19px;font-weight:900;margin-top:3px;color:#5eead4;}',
    '.kstk66-kpi-sub{font-size:11px;color:#cbd5e1;font-weight:700;margin-top:2px;}',
    '.kstk66-tbl-wrap{overflow-x:auto;border:1px solid #e2e8f0;border-radius:10px;max-height:460px;overflow-y:auto;}',
    '.kstk66-tbl{width:100%;border-collapse:collapse;font-size:12px;}',
    '.kstk66-tbl th{background:#f1f5f9;color:#1e293b;padding:8px 10px;font-weight:900;border-bottom:2px solid #cbd5e1;text-align:left;white-space:nowrap;position:sticky;top:0;z-index:3;}',
    '.kstk66-tbl td{padding:7px 10px;border-bottom:1px solid #e2e8f0;white-space:nowrap;}',
    '.kstk66-tbl tr:hover td{background:#f0fdfa;}',
    '.kstk66-tbl tr.is-tot td{background:#ecfdf5 !important;font-weight:900;border-top:2px solid #0d9488;color:#065f46;}',
    '.kstk66-bar-bg{width:80px;height:7px;background:#e2e8f0;border-radius:99px;overflow:hidden;display:inline-block;vertical-align:middle;margin-left:6px;}',
    '.kstk66-bar-fill{height:100%;background:linear-gradient(90deg,#0d9488,#2563eb);border-radius:99px;}',
    '.kstk66-store-row{cursor:pointer;}',
    '.kstk66-store-row.is-sel td{background:#ccfbf1 !important;font-weight:800;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1666CPortalStockCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  function esc66C(s) { return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;'); }
  function normUp66C(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function comp66C(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function canonBr66C(s) {
    var u = normUp66C(s);
    if (!u) return 'ARROW';
    if (u === 'FM' || u.indexOf('FLYING') !== -1) return 'FLYING MACHINE';
    if (u === 'ARW' || u.indexOf('ARROW') !== -1) return 'ARROW';
    if (u === 'BS' || u.indexOf('BEN') !== -1) return 'BENSHERMAN';
    return u;
  }
  function fmtQ66C(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI66C(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function sortMs66C(arr) {
    return (arr || []).slice().sort(function(a, b) {
      var ma = String(a).match(/^([A-Z]{3})-(\d{4})$/), mb = String(b).match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
  }

  function resolveCtx66C() {
    var br = canonBr66C(sp.get('brand') || sp.get('ba_brand') || '');
    var un = String(sp.get('unit_name') || sp.get('unit') || sp.get('ba_unit') || '').trim();
    var pt = String(sp.get('party') || sp.get('ba_party') || '').trim();
    if (!un) {
      var inps = document.querySelectorAll('input[type="text"], input:not([type])');
      for (var i = 0; i < inps.length; i++) {
        var lbl = inps[i].previousElementSibling;
        if (lbl && (lbl.textContent || '').toUpperCase().indexOf('STORE / UNIT') !== -1 && inps[i].value) {
          un = inps[i].value.trim(); break;
        }
      }
    }
    return { brand: br || 'ARROW', unit: un, party: pt || un };
  }

  var PERMS_C = { updatedAtMs: 0, units: {} };
  function loadLocalPerms66C() {
    try {
      var raw = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (raw && raw.units) { PERMS_C.updatedAtMs = Number(raw.updatedAtMs) || 0; PERMS_C.units = raw.units; }
    } catch (e) {}
  }
  async function fetchCloudPerms66C() {
    try {
      var url = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT + '/databases/(default)/documents/' + FS_COL + '/' + encodeURIComponent(DOC_ID) + '?key=' + encodeURIComponent(FB_KEY);
      var res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) return false;
      var doc = await res.json();
      if (!doc || !doc.fields || !doc.fields.payloadJson || !doc.fields.payloadJson.stringValue) return false;
      var parsed = JSON.parse(doc.fields.payloadJson.stringValue);
      if (parsed && parsed.units && typeof parsed.units === 'object') {
        PERMS_C.updatedAtMs = Number(parsed.updatedAtMs) || 0;
        PERMS_C.units = parsed.units;
        try { localStorage.setItem(LS_KEY, JSON.stringify(PERMS_C)); } catch (e) {}
        return true;
      }
    } catch (e) {}
    return false;
  }
  function getOwnPerm66C(brand, unit) {
    var k1 = canonBr66C(brand) + '||' + comp66C(unit);
    var rec = PERMS_C.units[k1];
    if (!rec) {
      var uc = comp66C(unit), ks = Object.keys(PERMS_C.units);
      for (var i = 0; i < ks.length; i++) {
        if (ks[i].split('||')[1] === uc) { rec = PERMS_C.units[ks[i]]; break; }
      }
    }
    return {
      tab_stock: !(rec && rec.tab_stock === false),
      stockScope: (rec && (rec.stockScope === 'ALL' || rec.stockScope === 'CUSTOM')) ? rec.stockScope : 'OWN',
      stockAllowedUnits: (rec && Array.isArray(rec.stockAllowedUnits)) ? rec.stockAllowedUnits : [],
      stockAllowedHeaders: (rec && Array.isArray(rec.stockAllowedHeaders)) ? rec.stockAllowedHeaders : []
    };
  }
  loadLocalPerms66C();

  var STK = { active: false, payload: null, promise: null, month: '', unitComp: '', header: '', hdrSearch: '', storeSearch: '' };

  function loadPayload66C() {
    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.datasets) {
      STK.payload = LIVE_PAYLOAD; return Promise.resolve(LIVE_PAYLOAD);
    }
    if (STK.payload) return Promise.resolve(STK.payload);
    if (!STK.promise) {
      STK.promise = fetch('./live_data.json?_cb=' + Date.now(), { cache: 'no-store' })
        .then(function(r) { return r.ok ? r.json() : null; })
        .then(function(j) { if (j) STK.payload = j; return STK.payload; })
        .catch(function() { return null; });
    }
    return STK.promise;
  }

  function extractUnitsStock66C(pObj) {
    var byC = {};
    if (!pObj || !Array.isArray(pObj.stores)) return [];
    for (var i = 0; i < pObj.stores.length; i++) {
      var st = pObj.stores[i];
      if (!st || !st.party) continue;
      var subs = (Array.isArray(st.subStores) && st.subStores.length > 0) ? st.subStores : null;
      if (subs) {
        for (var j = 0; j < subs.length; j++) {
          var su = subs[j]; if (!su || !su.store) continue;
          var uc = comp66C(su.store); if (!uc) continue;
          byC[uc] = {
            unit: String(su.store).trim(), uComp: uc, party: String(st.party).trim(), pComp: comp66C(st.party),
            manager: String(su.manager || st.manager || 'Unassigned').trim(), lastUpd: String(st.lastUpd || '').trim(),
            qty: Math.round(Number(su.qty) || 0), net: Math.round(Number(su.net) || 0),
            mrp: Math.round(Number(su.mrp) || 0), disc: Math.round(Number(su.disc) || 0),
            attrs: su.attrs || null, isSingleUnitParty: (subs.length === 1)
          };
        }
      } else {
        var pc = comp66C(st.party); if (!pc) continue;
        byC[pc] = {
          unit: String(st.party).trim(), uComp: pc, party: String(st.party).trim(), pComp: pc,
          manager: String(st.manager || 'Unassigned').trim(), lastUpd: String(st.lastUpd || '').trim(),
          qty: Math.round(Number(st.qty) || 0), net: Math.round(Number(st.net) || 0),
          mrp: Math.round(Number(st.mrp) || 0), disc: Math.round(Number(st.disc) || 0),
          attrs: null, isSingleUnitParty: true
        };
      }
    }
    return Object.values(byC).sort(function(a, b) { return (b.qty - a.qty) || a.unit.localeCompare(b.unit); });
  }

  function getHeaderMap66C(pObj, uRec, hName) {
    if (!uRec || !hName) return null;
    if (uRec.attrs) {
      if (uRec.attrs[hName]) return uRec.attrs[hName];
      var hUp = normUp66C(hName), ks = Object.keys(uRec.attrs);
      for (var i = 0; i < ks.length; i++) { if (normUp66C(ks[i]) === hUp) return uRec.attrs[ks[i]]; }
    }
    if (uRec.isSingleUnitParty && pObj && pObj.attributes && pObj.attributes[hName] && pObj.attributes[hName].byStore) {
      var bs = pObj.attributes[hName].byStore;
      var mk = Object.keys(bs).find(function(k) { var ck = comp66C(k); return ck === uRec.pComp || ck === uRec.uComp; });
      if (mk) return bs[mk];
    }
    return null;
  }

  var stockBtn = document.createElement('button');
  stockBtn.type = 'button';
  stockBtn.id = 'kritoBaTabStockBtnV1666';
  stockBtn.className = 'kba54-tab-btn';
  stockBtn.innerHTML = '📦 Last Stock Update';

  var stockView = document.createElement('div');
  stockView.id = 'kritoBaStockViewV1666';

  function syncDom66C() {
    var ctx = resolveCtx66C(), perm = getOwnPerm66C(ctx.brand, ctx.unit);
    var tabBar = document.getElementById('kritoBaTabsBarV1654');
    var tabsLeft = tabBar ? tabBar.querySelector('.kba54-tabs-left') : null;
    if (tabsLeft && stockBtn.parentElement !== tabsLeft) tabsLeft.appendChild(stockBtn);

    stockBtn.classList.toggle('kba66-stock-perm-hide', !perm.tab_stock);
    if (!perm.tab_stock && STK.active) {
      STK.active = false;
      var mb = document.getElementById('kritoBaTabMainBtnV1654');
      if (mb) mb.click();
    }

    var lyView = document.getElementById('kritoBaLyViewV1654');
    if (lyView && lyView.parentElement && stockView.parentElement !== lyView.parentElement) {
      lyView.insertAdjacentElement('afterend', stockView);
    }

    stockBtn.classList.toggle('is-active', STK.active);
    stockView.classList.toggle('is-open', STK.active);

    if (STK.active) {
      var b1 = document.getElementById('kritoBaTabMainBtnV1654'), b2 = document.getElementById('kritoBaTabLyBtnV1654');
      if (b1) b1.classList.remove('is-active');
      if (b2) b2.classList.remove('is-active');
      if (lyView) lyView.classList.remove('is-open');
    }

    if (tabBar && tabBar.parentElement) {
      var cur = tabBar.nextElementSibling;
      while (cur) {
        if (cur !== stockView && cur !== lyView && cur.id !== 'kritoBaTabsBarV1653' && cur.id !== 'kritoBaLyViewV1653') {
          cur.classList.toggle('kba-hidden-by-stk66', STK.active);
        }
        cur = cur.nextElementSibling;
      }
    }
  }

  async function renderStockView66C() {
    syncDom66C();
    if (!STK.active) return;

    var payload = await loadPayload66C();
    if (!payload) {
      stockView.innerHTML = '<div class="kstk66-card" style="text-align:center;padding:28px;color:#475569;font-weight:800;">⏳ Loading Last Updated Stock Data...</div>';
      return;
    }

    var ctx = resolveCtx66C(), perm = getOwnPerm66C(ctx.brand, ctx.unit);
    var ownC = comp66C(ctx.unit), ownPC = comp66C(ctx.party);
    var stkBr = (payload.datasets && payload.datasets.STOCK && payload.datasets.STOCK[ctx.brand]) ? payload.datasets.STOCK[ctx.brand] : null;
    if (!stkBr) {
      stockView.innerHTML = '<div class="kstk66-card" style="text-align:center;padding:28px;color:#64748b;font-weight:800;">📦 ' + esc66C(ctx.brand) + ' ke liye abhi koi Stock data Live Link par upload nahi hai.</div>';
      return;
    }

    var stkMs = sortMs66C(Object.keys(stkBr).filter(function(k) { return /^[A-Z]{3}-\d{4}$/.test(k); }));
    if (stkMs.length === 0) {
      stockView.innerHTML = '<div class="kstk66-card" style="text-align:center;padding:28px;color:#64748b;font-weight:800;">📦 Koi Stock month data available nahi hai.</div>';
      return;
    }

    if (!STK.month || stkMs.indexOf(STK.month) === -1) {
      var foundM = '';
      for (var mi = 0; mi < stkMs.length; mi++) {
        var ul = extractUnitsStock66C(stkBr[stkMs[mi]]);
        if (ul.some(function(u) { return u.uComp === ownC || (u.isSingleUnitParty && u.pComp === ownPC); })) { foundM = stkMs[mi]; break; }
      }
      STK.month = foundM || stkMs[0];
    }

    var selM = STK.month, pObj = stkBr[selM];
    var allUnits = extractUnitsStock66C(pObj);

    var allowSet = new Set([ownC]);
    if (perm.stockScope === 'CUSTOM' && Array.isArray(perm.stockAllowedUnits)) {
      perm.stockAllowedUnits.forEach(function(un) { var c = comp66C(un); if (c) allowSet.add(c); });
    }
    var permUnits = allUnits.filter(function(u) {
      if (perm.stockScope === 'ALL') return true;
      if (u.uComp === ownC || (u.isSingleUnitParty && u.pComp === ownPC)) return true;
      return allowSet.has(u.uComp);
    }).sort(function(a, b) {
      var aO = (a.uComp === ownC || (a.isSingleUnitParty && a.pComp === ownPC)) ? 0 : 1;
      var bO = (b.uComp === ownC || (b.isSingleUnitParty && b.pComp === ownPC)) ? 0 : 1;
      return (aO - bO) || (b.qty - a.qty) || a.unit.localeCompare(b.unit);
    });

    var hasOthers = (perm.stockScope === 'ALL' || (perm.stockScope === 'CUSTOM' && perm.stockAllowedUnits.length > 0));
    var ownRec = permUnits.find(function(u) { return u.uComp === ownC || (u.isSingleUnitParty && u.pComp === ownPC); }) || permUnits[0] || null;
    if (!STK.unitComp || (STK.unitComp !== '__ALL__' && !permUnits.some(function(u) { return u.uComp === STK.unitComp; }))) {
      STK.unitComp = ownRec ? ownRec.uComp : (hasOthers ? '__ALL__' : '');
    }

    var isAllView = (hasOthers && STK.unitComp === '__ALL__');
    var activeUnits = isAllView ? permUnits : permUnits.filter(function(u) { return u.uComp === STK.unitComp; });

    var totQ = 0, totN = 0, totM = 0, latestUpd = '';
    activeUnits.forEach(function(u) { totQ += u.qty; totN += u.net; totM += u.mrp; if (u.lastUpd && !latestUpd) latestUpd = u.lastUpd; });
    var updLbl = latestUpd || (payload.generatedAtHuman || selM);
    var titleTxt = isAllView ? ('All Permitted Stores (' + permUnits.length + ' Units)') : (activeUnits[0] ? activeUnits[0].unit : ctx.unit);

    var hdrSet = new Set();
    activeUnits.forEach(function(u) { if (u.attrs) Object.keys(u.attrs).forEach(function(h) { hdrSet.add(h); }); });
    if (pObj && pObj.attributes) Object.keys(pObj.attributes).forEach(function(h) { hdrSet.add(h); });
    var allHdrs = Array.from(hdrSet);
    if (Array.isArray(perm.stockAllowedHeaders) && perm.stockAllowedHeaders.length > 0) {
      var aH = new Set(perm.stockAllowedHeaders.map(normUp66C));
      allHdrs = allHdrs.filter(function(h) { return aH.has(normUp66C(h)); });
    }
    var g5 = allHdrs.find(function(h) { return h.toUpperCase().indexOf('GROUP NAME5') !== -1; });
    if (g5) allHdrs = [g5].concat(allHdrs.filter(function(h) { return h !== g5; }));
    if (!STK.header || allHdrs.indexOf(STK.header) === -1) STK.header = allHdrs[0] || '';
    var selH = STK.header;

    var vMap = {}, sumHQ = 0;
    if (selH) {
      activeUnits.forEach(function(u) {
        var hm = getHeaderMap66C(pObj, u, selH);
        if (!hm) return;
        Object.keys(hm).forEach(function(v) {
          var q = Math.round(Number(hm[v]) || 0);
          if (q > 0) { vMap[v] = (vMap[v] || 0) + q; sumHQ += q; }
        });
      });
    }

    var tm = (selH && pObj && pObj.attributes && pObj.attributes[selH] && pObj.attributes[selH].totalsMetrics) ? pObj.attributes[selH].totalsMetrics : null;
    var hRows = Object.keys(vMap).map(function(v) {
      var q = vMap[v], en = 0, em = 0;
      if (tm && Array.isArray(tm[v]) && Number(tm[v][0]) > 0) {
        en = q * (Number(tm[v][1]) / Number(tm[v][0]));
        em = q * (Number(tm[v][2]) / Number(tm[v][0]));
      } else if (sumHQ > 0) { en = (q / sumHQ) * totN; em = (q / sumHQ) * totM; }
      return { val: v, qty: q, estN: en, estM: em };
    }).sort(function(a, b) { return b.qty - a.qty; });

    var rN = hRows.reduce(function(a, r) { return a + r.estN; }, 0), rM = hRows.reduce(function(a, r) { return a + r.estM; }, 0);
    if (rN > 0 && totN > 0 && Math.abs(sumHQ - totQ) <= Math.max(2, totQ * 0.05)) {
      var fn = totN / rN, fm = rM > 0 ? (totM / rM) : 0;
      hRows.forEach(function(r) { r.estN = Math.round(r.estN * fn); r.estM = Math.round(r.estM * fm); });
    } else {
      hRows.forEach(function(r) { r.estN = Math.round(r.estN); r.estM = Math.round(r.estM); });
    }

    var hq = String(STK.hdrSearch || '').trim().toLowerCase();
    var visH = hq ? hRows.filter(function(r) { return r.val.toLowerCase().indexOf(hq) !== -1; }) : hRows;
    var vHQ = 0, vHN = 0, vHM = 0;
    visH.forEach(function(r) { vHQ += r.qty; vHN += r.estN; vHM += r.estM; });

    var monOpts = stkMs.map(function(m) { return '<option value="' + m + '"' + (m === selM ? ' selected' : '') + '>📅 ' + m + (m === stkMs[0] ? ' (Latest)' : '') + '</option>'; }).join('');
    var storeSel = (hasOthers && permUnits.length > 1) ? (
      '<select id="kritoStkStoreSel66C" class="kstk66-sel">' +
        '<option value="__ALL__"' + (isAllView ? ' selected' : '') + '>🌐 All Permitted Stores (' + permUnits.length + ')</option>' +
        permUnits.map(function(u) {
          var isO = (u.uComp === ownC || (u.isSingleUnitParty && u.pComp === ownPC));
          return '<option value="' + esc66C(u.uComp) + '"' + (STK.unitComp === u.uComp ? ' selected' : '') + '>' + (isO ? '🏠 ' : '🏬 ') + esc66C(u.unit) + ' (' + fmtQ66C(u.qty) + ' Pcs)</option>';
        }).join('') +
      '</select>'
    ) : '';
    var hdrSel = allHdrs.length > 0 ? ('<select id="kritoStkHdrSel66C" class="kstk66-sel">' + allHdrs.map(function(h) { return '<option value="' + esc66C(h) + '"' + (h === selH ? ' selected' : '') + '>📌 ' + esc66C(h) + '</option>'; }).join('') + '</select>') : '';

    var multiCard = '';
    if (hasOthers && permUnits.length > 1) {
      var sq = String(STK.storeSearch || '').trim().toLowerCase();
      var visS = sq ? permUnits.filter(function(u) { return u.unit.toLowerCase().indexOf(sq) !== -1 || u.manager.toLowerCase().indexOf(sq) !== -1; }) : permUnits;
      var mQ = 0, mN = 0, mM = 0;
      var sRows = visS.map(function(u, idx) {
        mQ += u.qty; mN += u.net; mM += u.mrp;
        var isO = (u.uComp === ownC || (u.isSingleUnitParty && u.pComp === ownPC));
        return '<tr class="kstk66-store-row' + (STK.unitComp === u.uComp ? ' is-sel' : '') + '" data-stk66c-u="' + esc66C(u.uComp) + '">' +
          '<td>' + (idx + 1) + '</td><td><b>' + esc66C(u.unit) + '</b>' + (isO ? ' <span style="background:#dcfce7;color:#166534;padding:1px 5px;border-radius:4px;font-size:9.5px;font-weight:900;margin-left:4px;">MY STORE</span>' : '') + '</td>' +
          '<td>' + esc66C(u.manager) + '</td><td>' + (u.lastUpd ? ('🕒 ' + esc66C(u.lastUpd)) : '-') + '</td>' +
          '<td style="text-align:right;font-weight:900;color:#0f766e;">' + fmtQ66C(u.qty) + '</td>' +
          '<td style="text-align:right;font-weight:800;color:#0284c7;">' + fmtI66C(u.net) + '</td>' +
          '<td style="text-align:right;">' + fmtI66C(u.mrp) + '</td></tr>';
      }).join('');
      multiCard =
        '<div class="kstk66-card">' +
          '<div class="kstk66-head"><div class="kstk66-title">🏬 Permitted Stores Stock (' + visS.length + ' Units) <span style="font-size:11px;font-weight:700;color:#64748b;">• Click store for Header Details</span></div>' +
            '<input type="text" id="kritoStkStoreSearch66C" value="' + esc66C(STK.storeSearch) + '" placeholder="🔍 Search store..." style="padding:6px 10px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:12px;width:200px;"></div>' +
          '<div class="kstk66-tbl-wrap" style="max-height:270px;"><table class="kstk66-tbl"><thead><tr><th>#</th><th>Unit / Location</th><th>Manager</th><th>Last Updated</th><th style="text-align:right;">Stock Qty</th><th style="text-align:right;">Stock Net Val</th><th style="text-align:right;">MRP</th></tr></thead><tbody>' +
            '<tr class="is-tot"><td>Σ</td><td>TOTAL (' + visS.length + ' Stores)</td><td>-</td><td>-</td><td style="text-align:right;">' + fmtQ66C(mQ) + '</td><td style="text-align:right;">' + fmtI66C(mN) + '</td><td style="text-align:right;">' + fmtI66C(mM) + '</td></tr>' + sRows +
          '</tbody></table></div>' +
        '</div>';
    }

    var hTableRows = visH.map(function(r, idx) {
      var sh = sumHQ > 0 ? ((r.qty / sumHQ) * 100) : 0;
      return '<tr><td>' + (idx + 1) + '</td><td><b>' + esc66C(r.val) + '</b></td>' +
        '<td style="text-align:right;font-weight:900;color:#0f766e;">' + fmtQ66C(r.qty) + '</td>' +
        '<td style="text-align:right;font-weight:700;color:#475569;">' + sh.toFixed(1) + '%<span class="kstk66-bar-bg"><span class="kstk66-bar-fill" style="width:' + Math.min(100, sh).toFixed(1) + '%;"></span></span></td>' +
        '<td style="text-align:right;font-weight:800;color:#0284c7;">' + fmtI66C(r.estN) + '</td>' +
        '<td style="text-align:right;">' + fmtI66C(r.estM) + '</td></tr>';
    }).join('') || '<tr><td colspan="6" style="text-align:center;padding:22px;color:#64748b;font-weight:700;">Is store / header ke liye stock breakdown available nahi hai.</td></tr>';

    var fId = document.activeElement ? document.activeElement.id : '';
    var fPos = (fId === 'kritoStkHdrSearch66C' || fId === 'kritoStkStoreSearch66C') ? (document.activeElement.selectionStart || 0) : -1;

    stockView.innerHTML =
      '<div class="kstk66-card">' +
        '<div class="kstk66-head">' +
          '<div class="kstk66-title"><span>📦 LAST STOCK UPDATE — ' + esc66C(titleTxt) + '</span><span class="kstk66-upd-pill">🕒 Last Updated: ' + esc66C(updLbl) + '</span></div>' +
          '<div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center;">' + storeSel + '<select id="kritoStkMonSel66C" class="kstk66-sel">' + monOpts + '</select></div>' +
        '</div>' +
        '<div class="kstk66-kpis">' +
          '<div class="kstk66-kpi"><div class="kstk66-kpi-lbl">📦 TOTAL STOCK QTY</div><div class="kstk66-kpi-val">' + fmtQ66C(totQ) + ' Pcs</div><div class="kstk66-kpi-sub">' + esc66C(selM) + ' • ' + activeUnits.length + ' Unit(s)</div></div>' +
          '<div class="kstk66-kpi"><div class="kstk66-kpi-lbl">💰 STOCK NET VALUE</div><div class="kstk66-kpi-val" style="color:#38bdf8;">' + fmtI66C(totN) + '</div><div class="kstk66-kpi-sub">Brand: ' + esc66C(ctx.brand) + '</div></div>' +
          '<div class="kstk66-kpi"><div class="kstk66-kpi-lbl">🏷️ TOTAL STOCK MRP</div><div class="kstk66-kpi-val" style="color:#fbbf24;">' + fmtI66C(totM) + '</div><div class="kstk66-kpi-sub">Avg MRP/Pc: ' + (totQ > 0 ? fmtI66C(totM / totQ) : '₹0') + '</div></div>' +
          '<div class="kstk66-kpi"><div class="kstk66-kpi-lbl">🕒 LAST STOCK UPDATE</div><div class="kstk66-kpi-val" style="font-size:15px;color:#fde68a;">' + esc66C(updLbl) + '</div><div class="kstk66-kpi-sub">' + (activeUnits[0] ? ('Manager: ' + esc66C(activeUnits[0].manager)) : '') + '</div></div>' +
        '</div>' +
      '</div>' + multiCard +
      '<div class="kstk66-card">' +
        '<div class="kstk66-head">' +
          '<div class="kstk66-title">🧩 Stock Header Breakdown (' + visH.length + ' Items)</div>' +
          '<div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center;">' + hdrSel +
            '<input type="text" id="kritoStkHdrSearch66C" value="' + esc66C(STK.hdrSearch) + '" placeholder="🔍 Search inside header..." style="padding:6px 10px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:12px;width:190px;"></div>' +
        '</div>' +
        '<div class="kstk66-tbl-wrap"><table class="kstk66-tbl"><thead><tr><th>#</th><th>' + esc66C(selH || 'Header') + '</th><th style="text-align:right;">Stock Qty</th><th style="text-align:right;">Share %</th><th style="text-align:right;">Est. Stock Value</th><th style="text-align:right;">Est. MRP</th></tr></thead><tbody>' +
          (visH.length > 0 ? ('<tr class="is-tot"><td>Σ</td><td>TOTAL (' + visH.length + ' Items)</td><td style="text-align:right;">' + fmtQ66C(vHQ) + '</td><td style="text-align:right;">100.0%</td><td style="text-align:right;">' + fmtI66C(vHN) + '</td><td style="text-align:right;">' + fmtI66C(vHM) + '</td></tr>') : '') + hTableRows +
        '</tbody></table></div>' +
      '</div>';

    if (fPos >= 0) { var fe = document.getElementById(fId); if (fe) { fe.focus(); try { fe.setSelectionRange(fPos, fPos); } catch (e) {} } }
  }

  window.addEventListener('click', function(ev) {
    var t = ev.target; if (!t || !t.closest) return;
    if (t.closest('#kritoBaTabStockBtnV1666')) { ev.preventDefault(); ev.stopPropagation(); STK.active = true; renderStockView66C(); return; }
    if (t.closest('#kritoBaTabMainBtnV1654') || t.closest('#kritoBaTabLyBtnV1654')) {
      if (STK.active) { STK.active = false; syncDom66C(); }
      return;
    }
    var tr = t.closest('[data-stk66c-u]');
    if (tr) { STK.unitComp = tr.getAttribute('data-stk66c-u') || ''; renderStockView66C(); }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target; if (!el) return;
    if (el.id === 'kritoStkMonSel66C') { STK.month = el.value || ''; renderStockView66C(); }
    else if (el.id === 'kritoStkStoreSel66C') { STK.unitComp = el.value || ''; renderStockView66C(); }
    else if (el.id === 'kritoStkHdrSel66C') { STK.header = el.value || ''; STK.hdrSearch = ''; renderStockView66C(); }
  }, true);

  window.addEventListener('input', function(ev) {
    if (!ev.target) return;
    if (ev.target.id === 'kritoStkHdrSearch66C') { STK.hdrSearch = ev.target.value || ''; renderStockView66C(); }
    else if (ev.target.id === 'kritoStkStoreSearch66C') { STK.storeSearch = ev.target.value || ''; renderStockView66C(); }
  }, true);

  function boot66C() {
    syncDom66C();
    if (!document.getElementById('kritoBaTabsBarV1654')) setTimeout(boot66C, 350);
  }
  boot66C();
  loadPayload66C();
  fetchCloudPerms66C().then(function() { syncDom66C(); if (STK.active) renderStockView66C(); });
  setInterval(function() { fetchCloudPerms66C().then(function() { syncDom66C(); if (STK.active) renderStockView66C(); }); }, 45000);

})();

/* ===== BLOCK S051_fixBaUnitWiseAndDateWiseModalsWithAutoDateRowsV1669 ===== */
(function fixBaUnitWiseAndDateWiseModalsWithAutoDateRowsV1669() {

  if (window._kritoV1669BaModalsFixInstalled) return;
  window._kritoV1669BaModalsFixInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var NUM_MON = ['', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var css = [
    '.kba69-only-tag{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:4px;background:#dcfce7;border:1px solid #86efac;color:#166534;font-size:9.5px;font-weight:900;vertical-align:middle;}',
    'tr.kba69-auto-date-row td{background:#f0fdf4 !important;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1669Css';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  function esc69(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp69(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBr69(s) { return normUp69(s).replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN)\s*\)/g, '').replace(/\s+/g, ' ').trim(); }
  function comp69(s) { return stripBr69(s).replace(/[^A-Z0-9]/g, ''); }
  function canonBr69(s) {
    var u = normUp69(s);
    if (!u) return 'ARROW';
    if (u === 'FM' || u.indexOf('FLYING') !== -1) return 'FLYING MACHINE';
    if (u === 'ARW' || u.indexOf('ARROW') !== -1) return 'ARROW';
    if (u === 'BS' || u.indexOf('BEN') !== -1) return 'BENSHERMAN';
    return u;
  }
  function fmtQ69(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI69(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }

  function monFromIso69(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return '';
    var mi = parseInt(m[2], 10);
    return (mi >= 1 && mi <= 12) ? (NUM_MON[mi] + '-' + m[1]) : '';
  }

  function isoToNiceDate69(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return iso || '';
    var mi = parseInt(m[2], 10);
    return m[3] + ' ' + (SHORT_MON[mi] || m[2]) + ' ' + m[1];
  }

  function parseTableDateToIso69(txt) {
    var s = String(txt || '').replace(/BA ONLY/gi, '').trim();
    var mIso = s.match(/(\d{4})-(\d{2})-(\d{2})/);
    if (mIso) return mIso[1] + '-' + mIso[2] + '-' + mIso[3];
    var mDmy = s.match(/^(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})/);
    if (mDmy) {
      var mon = MON_NUM[mDmy[2].slice(0, 3).toUpperCase()];
      if (mon) return mDmy[3] + '-' + pad2(mon) + '-' + pad2(parseInt(mDmy[1], 10));
    }
    var mSlash = s.match(/^(\d{1,2})[-\/](\d{1,2})[-\/](\d{2,4})/);
    if (mSlash) {
      var y = parseInt(mSlash[3], 10); if (y < 100) y += 2000;
      return y + '-' + pad2(parseInt(mSlash[2], 10)) + '-' + pad2(parseInt(mSlash[1], 10));
    }
    return '';
  }

  function sortMsDesc69(arr) {
    return (arr || []).slice().sort(function(a, b) {
      var ma = String(a).match(/^([A-Z]{3})-(\d{4})$/), mb = String(b).match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
  }

  function getCleanBaEntries69(brand) {
    var br = canonBr69(brand);
    var raw = [];
    if (window._kritoBaBoxV1654State && Array.isArray(window._kritoBaBoxV1654State.entries)) raw = raw.concat(window._kritoBaBoxV1654State.entries);
    if (window._kritoBaStoreV1641 && Array.isArray(window._kritoBaStoreV1641.entries)) raw = raw.concat(window._kritoBaStoreV1641.entries);

    var dedup = {};
    for (var i = 0; i < raw.length; i++) {
      var e = raw[i];
      if (!e || typeof e !== 'object') continue;
      var docId = String(e.docId || e._docId || '');
      if (e.brand === '__CONFIG__' || e.configType || docId.indexOf('__CFG_') === 0) continue;
      if (e.brand && canonBr69(e.brand) !== br) continue;

      var unit = String(e.unit || e.unitDisplay || e.party || '').trim();
      var unitDisp = String(e.unitDisplay || e.unit || '').trim();
      var party = String(e.party || unit || '').trim();
      var dateIso = String(e.dateIso || '').trim();
      var mKey = normUp69(e.monthKey || '') || monFromIso69(dateIso);
      if (!mKey && !dateIso) continue;

      var uC = comp69(unit), uDC = comp69(unitDisp), pC = comp69(party);
      var key = (uC || docId) + '||' + (dateIso || mKey);
      var ts = Number(e.updatedAtMs || e.ts || 0) || 0;
      var dq = Math.round(Number(e.dayQty) || 0), dv = Math.round(Number(e.daySale) || 0);
      var mq = Math.round(Number(e.mtdQty) || 0), mv = Math.round(Number(e.mtdSale) || 0);

      if (!dedup[key] || ts >= dedup[key].ts) {
        dedup[key] = {
          docId: docId, brand: br, unit: unit, unitDisp: unitDisp, party: party,
          uC: uC, uDC: uDC, pC: pC, dateIso: dateIso, monthKey: mKey,
          dayQty: dq, daySale: dv, mtdQty: mq, mtdSale: mv, ts: ts
        };
      }
    }
    return Object.values(dedup);
  }

  function getEffectiveBaMonth69(entries) {
    var baBoxSel = document.getElementById('kritoBaBoxMonthSelV1654');
    var boxM = baBoxSel ? normUp69(baBoxSel.value) : '';
    var actM = (typeof ACTIVE_MONTH !== 'undefined') ? normUp69(ACTIVE_MONTH) : '';
    var hasBox = boxM && entries.some(function(e) { return e.monthKey === boxM && (e.dayQty > 0 || e.daySale > 0 || e.mtdQty > 0 || e.mtdSale > 0); });
    if (hasBox) return boxM;
    var hasAct = actM && entries.some(function(e) { return e.monthKey === actM && (e.dayQty > 0 || e.daySale > 0 || e.mtdQty > 0 || e.mtdSale > 0); });
    if (hasAct) return actM;
    var ms = sortMsDesc69(Array.from(new Set(entries.filter(function(e) { return e.monthKey && (e.dayQty > 0 || e.daySale > 0 || e.mtdQty > 0 || e.mtdSale > 0); }).map(function(e) { return e.monthKey; }))));
    return ms[0] || boxM || actM;
  }

  function unitMatchesEntry69(e, targetComp) {
    if (!targetComp) return false;
    if (e.uC === targetComp || e.uDC === targetComp) return true;
    if (e.uC && targetComp.length >= 10 && e.uC.length >= 10) {
      if (e.uC.indexOf(targetComp) === 0 || targetComp.indexOf(e.uC) === 0) return true;
    }
    return false;
  }

  // 1. FIX UNIT-WISE BA QTY & BA VALUE IN "Active Stores Breakdown" / "Multi-Unit"
  function patchActiveStoresModal69(card, tbl, headTxt) {
    var theadRow = tbl.querySelector('thead tr');
    var tbody = tbl.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var ths = Array.from(theadRow.children);
    var uIdx = -1, qIdx = -1, vIdx = -1;
    for (var i = 0; i < ths.length; i++) {
      var raw = (ths[i].getAttribute('data-orig-title-v1626') || ths[i].getAttribute('data-orig-title-v1624') || ths[i].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
      if (raw.indexOf('CUSTOMER NAME') !== -1 || raw.indexOf('UNIT / LOCATION') !== -1 || raw.indexOf('ACTIVE STORE') !== -1) uIdx = i;
      else if (raw === 'BA QTY') qIdx = i;
      else if (raw === 'BA VALUE' || raw === 'BA VAL') vIdx = i;
    }
    if (uIdx < 0 || qIdx < 0 || vIdx < 0) return;

    var br = canonBr69(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW');
    var allEntries = getCleanBaEntries69(br);
    var effM = getEffectiveBaMonth69(allEntries);
    var periodEntries = effM ? allEntries.filter(function(e) { return e.monthKey === effM; }) : allEntries;

    var sumQ = 0, sumV = 0;
    var rows = Array.from(tbody.children);
    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR' || tr.classList.contains('total-row') || tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-type-subrow-v1631')) continue;
      if (tr.children.length <= Math.max(uIdx, qIdx, vIdx)) continue;

      var uName = String(tr.children[uIdx].textContent || '').trim();
      var uComp = comp69(uName);
      var dQ = 0, dV = 0, mQ = 0, mV = 0, lastIso = '';
      for (var k = 0; k < periodEntries.length; k++) {
        var e = periodEntries[k];
        if (!unitMatchesEntry69(e, uComp)) continue;
        dQ += e.dayQty; dV += e.daySale;
        if ((e.mtdQty > 0 || e.mtdSale > 0) && e.dateIso >= lastIso) { lastIso = e.dateIso; mQ = e.mtdQty; mV = e.mtdSale; }
      }
      var finalQ = dQ > 0 ? dQ : mQ;
      var finalV = dV > 0 ? dV : mV;
      sumQ += finalQ; sumV += finalV;

      if (finalQ > 0 || finalV > 0) {
        var qHtml = '<b style="color:#065f46;">' + fmtQ69(finalQ) + '</b>';
        var vHtml = '<b style="color:#047857;">' + fmtI69(finalV) + '</b>';
        if (tr.children[qIdx].innerHTML !== qHtml) tr.children[qIdx].innerHTML = qHtml;
        if (tr.children[vIdx].innerHTML !== vHtml) tr.children[vIdx].innerHTML = vHtml;
      }
    }

    var tf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
    var botTot = tbody.querySelector('tr.total-row');
    [tf ? tf.children[0] : null, botTot].forEach(function(totTr) {
      if (!totTr) return;
      if (totTr.children[qIdx]) totTr.children[qIdx].innerHTML = '<b style="color:#065f46;">' + fmtQ69(sumQ) + '</b>';
      if (totTr.children[vIdx]) totTr.children[vIdx].innerHTML = '<b style="color:#047857;">' + fmtI69(sumV) + '</b>';
    });
  }

  // 2. FIX DATE-WISE BA QTY & BA VALUE + AUTO-CREATE MISSING BA DATE ROWS
  function patchDateWiseModal69(card, tbl, headTxt) {
    var theadRow = tbl.querySelector('thead tr');
    var tbody = tbl.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var ths = Array.from(theadRow.children);
    var dIdx = -1, qIdx = -1, vIdx = -1;
    var colKinds = ths.map(function(th, idx) {
      var raw = (th.getAttribute('data-orig-title-v1626') || th.getAttribute('data-orig-title-v1624') || th.textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
      if (raw === 'DATE') dIdx = idx;
      else if (raw === 'BA QTY') qIdx = idx;
      else if (raw === 'BA VALUE' || raw === 'BA VAL') vIdx = idx;
      return raw;
    });
    if (dIdx < 0 || qIdx < 0 || vIdx < 0) return;

    var titleEl = card.querySelector('.fs-modal-head');
    var firstLine = titleEl ? String(titleEl.textContent || '').split('\n')[0] : headTxt;
    var targetRaw = '';
    var mTitle = firstLine.match(/Date\s*Wise\s*Report\s*[—\-:]\s*([^\n|]+)/i);
    if (mTitle) {
      targetRaw = mTitle[1].replace(/\bTERTIARY\b|\bSTOCK\b|\bSELL\s*OUT\b|\bBRAND\s*ORDER\b/gi, '').trim();
    }
    var unitPart = targetRaw.replace(/\([^()]*\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN)\s*\)[^()]*\)\s*$/i, '').trim();
    var targetComp = comp69(unitPart || targetRaw);
    var fullComp = comp69(targetRaw);

    var br = canonBr69(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW');
    var allEntries = getCleanBaEntries69(br);
    var effM = getEffectiveBaMonth69(allEntries);
    var periodEntries = effM ? allEntries.filter(function(e) { return e.monthKey === effM; }) : allEntries;

    var baByDate = {};
    for (var i = 0; i < periodEntries.length; i++) {
      var e = periodEntries[i];
      if (!e.dateIso) continue;
      if (!unitMatchesEntry69(e, targetComp) && !unitMatchesEntry69(e, fullComp) && e.pC !== targetComp && e.pC !== fullComp) continue;
      if (!baByDate[e.dateIso]) baByDate[e.dateIso] = { qty: 0, val: 0 };
      baByDate[e.dateIso].qty += e.dayQty;
      baByDate[e.dateIso].val += e.daySale;
    }

    var baDates = Object.keys(baByDate).filter(function(d) { return baByDate[d].qty > 0 || baByDate[d].val > 0; }).sort();
    if (baDates.length === 0) return;

    var existingDates = new Set();
    var rows = Array.from(tbody.children);
    var bottomTotRow = null;
    var existingDataCount = 0;

    for (var r = 0; r < rows.length; r++) {
      var tr = rows[r];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('total-row')) { bottomTotRow = tr; continue; }
      if (tr.classList.contains('kba69-auto-date-row')) continue;
      if (tr.children.length <= Math.max(dIdx, qIdx, vIdx)) continue;
      existingDataCount++;

      var iso = parseTableDateToIso69(tr.children[dIdx].textContent);
      if (iso) {
        existingDates.add(iso);
        var rec = baByDate[iso];
        if (rec && (rec.qty > 0 || rec.val > 0)) {
          var qH = '<b style="color:#065f46;">' + fmtQ69(rec.qty) + '</b>';
          var vH = '<b style="color:#047857;">' + fmtI69(rec.val) + '</b>';
          if (tr.children[qIdx].innerHTML !== qH) tr.children[qIdx].innerHTML = qH;
          if (tr.children[vIdx].innerHTML !== vH) tr.children[vIdx].innerHTML = vH;
        }
      }
    }

    var missingDates = baDates.filter(function(d) { return !existingDates.has(d); });
    var existingAutoSig = missingDates.map(function(d) { return d + ':' + baByDate[d].qty + ':' + baByDate[d].val; }).join('|');

    if (tbody.getAttribute('data-kba69-autosig') !== existingAutoSig) {
      Array.from(tbody.querySelectorAll('tr.kba69-auto-date-row')).forEach(function(x) { x.remove(); });
      var serial = existingDataCount;

      missingDates.forEach(function(iso) {
        serial++;
        var rec = baByDate[iso];
        var newTr = document.createElement('tr');
        newTr.className = 'kba69-auto-date-row';
        newTr.setAttribute('data-kba69-iso', iso);

        for (var c = 0; c < colKinds.length; c++) {
          var td = document.createElement('td');
          var k = colKinds[c];
          if (c === 0 || k === '#') {
            td.textContent = String(serial);
          } else if (c === dIdx) {
            td.innerHTML = '<b>' + esc69(isoToNiceDate69(iso)) + '</b><span class="kba69-only-tag">BA ONLY</span>';
          } else if (c === qIdx) {
            td.className = 'num krito-ba-td-v1641';
            td.innerHTML = '<b style="color:#065f46;">' + fmtQ69(rec.qty) + '</b>';
          } else if (c === vIdx) {
            td.className = 'num krito-ba-td-v1641';
            td.innerHTML = '<b style="color:#047857;">' + fmtI69(rec.val) + '</b>';
          } else if (k === 'QTY') {
            td.className = 'num';
            td.innerHTML = '<span style="color:#94a3b8;">0</span>';
          } else if (k.indexOf('VALUE') !== -1 || k === 'MRP') {
            td.className = 'num';
            td.innerHTML = '<span style="color:#94a3b8;">₹0</span>';
          } else if (k.indexOf('%') !== -1) {
            td.className = 'num';
            td.innerHTML = '<span style="color:#94a3b8;">0.0%</span>';
          } else {
            td.innerHTML = '<span style="color:#94a3b8;">-</span>';
          }
          newTr.appendChild(td);
        }

        if (bottomTotRow) bottomTotRow.insertAdjacentElement('beforebegin', newTr);
        else tbody.appendChild(newTr);
      });
      tbody.setAttribute('data-kba69-autosig', existingAutoSig);
    }

    var totBaQ = 0, totBaV = 0;
    baDates.forEach(function(d) { totBaQ += baByDate[d].qty; totBaV += baByDate[d].val; });
    var totalDaysCount = existingDataCount + missingDates.length;

    var tf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
    [tf ? tf.children[0] : null, bottomTotRow].forEach(function(totTr) {
      if (!totTr) return;
      if (totTr.children[qIdx]) totTr.children[qIdx].innerHTML = '<b style="color:#065f46;">' + fmtQ69(totBaQ) + '</b>';
      if (totTr.children[vIdx]) totTr.children[vIdx].innerHTML = '<b style="color:#047857;">' + fmtI69(totBaV) + '</b>';
      if (missingDates.length > 0 && totTr.children[dIdx]) {
        var curLbl = String(totTr.children[dIdx].textContent || '');
        if (curLbl.indexOf('TOTAL') !== -1 && curLbl.indexOf('BA') === -1) {
          totTr.children[dIdx].textContent = 'TOTAL (' + totalDaysCount + ' Days • +' + missingDates.length + ' BA)';
        }
      }
    });
  }

  function scanOpenModals69() {
    var cards = document.querySelectorAll('.fs-modal-card');
    if (!cards || cards.length === 0) return;
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.closest('#kritoBaLinksModalRootV1641') || card.closest('#kritoBaPermsModalRootV1666')) continue;
      var head = card.querySelector('.fs-modal-head');
      var tbl = card.querySelector('table');
      if (!head || !tbl) continue;
      var hTxt = String(head.textContent || '');
      if (hTxt.indexOf('Active Stores Breakdown') !== -1 || hTxt.indexOf('Multi-Unit Locations') !== -1) {
        patchActiveStoresModal69(card, tbl, hTxt);
      } else if (hTxt.indexOf('Date Wise Report') !== -1) {
        patchDateWiseModal69(card, tbl, hTxt);
      }
    }
  }

  window.addEventListener('click', function() {
    setTimeout(scanOpenModals69, 120);
    setTimeout(scanOpenModals69, 380);
  }, true);

  setInterval(scanOpenModals69, 1500);

})();

/* ===== BLOCK S052_syncPendingStatusSummaryAndCountsOnLiveLinkV1670B ===== */
(function syncPendingStatusSummaryAndCountsOnLiveLinkV1670B() {

  if (window._kritoV1670BPendingStatusInstalled) return;
  window._kritoV1670BPendingStatusInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var css = [
    '.kpend70-sumbar{display:flex;align-items:center;gap:7px;flex-wrap:wrap;padding:7px 11px;margin:6px 0 8px 0;background:#fff7ed;border:1px solid #fed7aa;border-radius:9px;font-size:11.5px;font-weight:800;color:#7c2d12;}',
    '.kpend70-chip{display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:99px;font-size:11px;font-weight:800;border:1px solid #fdba74;background:#ffedd5;color:#9a3412;}',
    '.kpend70-chip.is-closed{background:#fee2e2;border-color:#fca5a5;color:#b91c1c;}',
    '.kpend70-chip.is-nosale{background:#fef9c3;border-color:#fde047;color:#854d0e;}',
    '.kpend70-chip.is-temp{background:#ffe4e6;border-color:#fda4af;color:#be123c;}',
    '.kpend70-st-tag{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:5px;font-size:10px;font-weight:900;background:#fef3c7;border:1px solid #f59e0b;color:#92400e;vertical-align:middle;}',
    '.kpend70-st-tag.is-temp{background:#ffe4e6;border-color:#fb7185;color:#be123c;}',
    '.kpend70-marked-pill{background:#fffbeb !important;border-color:#fcd34d !important;color:#78350f !important;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1670BCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  function esc70(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp70(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function stripBrand70(s) {
    return normUp70(s).replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/g, '').replace(/\s+/g, ' ').trim();
  }
  function isClosedBand70(statusStr) {
    var u = normUp70(statusStr);
    if (!u || u === 'PENDING' || u === 'ACTIVE' || u === 'OPEN') return false;
    if (u.indexOf('TEMP') !== -1) return false;
    return (u.indexOf('CLOSED') !== -1 || u.indexOf('BAND') !== -1 || u.indexOf('SHUT') !== -1);
  }
  function isStatusMarked70(statusStr) {
    var u = normUp70(statusStr);
    return !!(u && u !== 'PENDING' && u !== 'ACTIVE' && u !== 'OPEN' && u !== 'NONE' && u !== '-');
  }

  function getStatusMap70() {
    return (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD && LIVE_PAYLOAD.pendingPartyStatuses && typeof LIVE_PAYLOAD.pendingPartyStatuses === 'object')
      ? LIVE_PAYLOAD.pendingPartyStatuses
      : {};
  }

  function lookupStatus70(partyName, inlineStatus) {
    if (isStatusMarked70(inlineStatus)) return String(inlineStatus).trim();
    var map = getStatusMap70();
    var pUp = normUp70(partyName);
    if (map[pUp]) return map[pUp];
    var pSt = stripBrand70(partyName);
    if (pSt && map[pSt]) return map[pSt];
    return '';
  }

  function findPendingCard70() {
    var divs = document.querySelectorAll('div, section');
    for (var i = 0; i < divs.length; i++) {
      var box = divs[i];
      if (box.classList.contains('krito-pending-cluster-wrap-v1623') || box.id === 'kritoPendSwBarV1637') continue;
      if (box.querySelector('table')) continue;
      var kids = Array.from(box.children);
      for (var k = 0; k < kids.length; k++) {
        if ((kids[k].textContent || '').toUpperCase().indexOf('PENDING STORES') !== -1 && kids[k].id !== 'kritoPendSwBarV1637') {
          return { card: box, headEl: kids[k] };
        }
      }
    }
    return null;
  }

  function applyPendingStatusSummaryAndFiltering70() {
    var found = findPendingCard70();
    if (!found || !found.card) return;

    var statusMap = getStatusMap70();
    var wrap = found.card.querySelector('.krito-pending-cluster-wrap-v1623');
    if (!wrap) return;

    var uniquePartyStatus = {};
    Object.keys(statusMap).forEach(function(pk) {
      var st = statusMap[pk];
      if (!isStatusMarked70(st)) return;
      var base = stripBrand70(pk) || normUp70(pk);
      uniquePartyStatus[base] = st;
    });

    var totalTruePending = 0;
    var clusterCards = Array.from(wrap.querySelectorAll('.krito-pending-cluster-card-v1623'));

    for (var c = 0; c < clusterCards.length; c++) {
      var cCard = clusterCards[c];
      var pills = Array.from(cCard.querySelectorAll('.krito-pending-store-pill-v1623'));
      var clusterPending = 0;
      var clusterMarked = 0;

      for (var p = 0; p < pills.length; p++) {
        var pill = pills[p];
        var rawTxt = String(pill.getAttribute('data-orig-party-v1670') || pill.textContent || '').replace(/^[•\s]+/, '').trim();
        if (!pill.getAttribute('data-orig-party-v1670')) pill.setAttribute('data-orig-party-v1670', rawTxt);

        var st = lookupStatus70(rawTxt, '');
        if (isClosedBand70(st)) {
          pill.style.display = 'none';
          continue;
        }
        pill.style.display = '';

        if (isStatusMarked70(st)) {
          clusterMarked++;
          pill.classList.add('kpend70-marked-pill');
          var isTemp = normUp70(st).indexOf('TEMP') !== -1;
          var desiredHtml = '• ' + esc70(rawTxt) + '<span class="kpend70-st-tag' + (isTemp ? ' is-temp' : '') + '">' + esc70(st) + '</span>';
          if (pill.innerHTML !== desiredHtml) pill.innerHTML = desiredHtml;
        } else {
          clusterPending++;
          totalTruePending++;
          pill.classList.remove('kpend70-marked-pill');
        }
      }

      if (clusterPending === 0 && clusterMarked === 0) {
        cCard.style.display = 'none';
      } else {
        cCard.style.display = '';
        var cntEl = cCard.querySelector('.krito-pending-cluster-count-v1623');
        if (cntEl) {
          var cntTxt = clusterPending + ' Pending' + (clusterMarked > 0 ? (' • ' + clusterMarked + ' Status') : '');
          if (cntEl.textContent !== cntTxt) cntEl.textContent = cntTxt;
        }
      }
    }

    var sumCounts = {};
    Object.values(uniquePartyStatus).forEach(function(st) {
      sumCounts[st] = (sumCounts[st] || 0) + 1;
    });
    var sumKeys = Object.keys(sumCounts).sort();

    var sumBar = found.card.querySelector('#kritoPendStatusSumBarV1670');
    if (sumKeys.length > 0) {
      if (!sumBar) {
        sumBar = document.createElement('div');
        sumBar.id = 'kritoPendStatusSumBarV1670';
        sumBar.className = 'kpend70-sumbar';
        found.headEl.insertAdjacentElement('afterend', sumBar);
      }
      var chipsHtml = sumKeys.map(function(st) {
        var u = normUp70(st);
        var cls = 'kpend70-chip' + (isClosedBand70(st) ? ' is-closed' : (u.indexOf('NO SALE') !== -1 ? ' is-nosale' : (u.indexOf('TEMP') !== -1 ? ' is-temp' : '')));
        var ico = isClosedBand70(st) ? '🚫 ' : (u.indexOf('NO SALE') !== -1 ? '🟡 ' : (u.indexOf('TEMP') !== -1 ? '🔴 ' : '🏷️ '));
        return '<span class="' + cls + '">' + ico + esc70(st) + ': ' + sumCounts[st] + '</span>';
      }).join('');
      var barHtml = '<span>📊 Status Summary:</span>' + chipsHtml;
      if (sumBar.innerHTML !== barHtml) sumBar.innerHTML = barHtml;
    } else if (sumBar) {
      sumBar.remove();
    }

    if (found.headEl && clusterCards.length > 0) {
      var curH = found.headEl.innerHTML;
      var updatedH = curH.replace(/\(\s*\d+\s+Stores Not Uploaded Yet\s*\)/i, '(' + totalTruePending + ' Stores Not Uploaded Yet)');
      if (updatedH !== curH) found.headEl.innerHTML = updatedH;
    }
  }

  ['renderApp', 'applyGlobalFilterEverywhereV1637'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1670B) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(applyPendingStatusSummaryAndFiltering70, 60);
        return res;
      };
      window[fn]._v1670B = true;
    }
  });

  document.addEventListener('click', function(ev) {
    if (ev.target && ev.target.closest && (ev.target.closest('[data-pend-type-v1637]') || ev.target.closest('[data-pend-brand-v1637]'))) {
      setTimeout(applyPendingStatusSummaryAndFiltering70, 60);
    }
  }, true);

  setTimeout(applyPendingStatusSummaryAndFiltering70, 450);
  setTimeout(applyPendingStatusSummaryAndFiltering70, 1400);

})();

/* ===== BLOCK S053_upgradeUnifiedCalendarWithFyMonthAndFullDataSyncV1671 ===== */
(function upgradeUnifiedCalendarWithFyMonthAndFullDataSyncV1671() {

  if (window._kritoV1671CalendarInstalled) return;
  window._kritoV1671CalendarInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var MON_NUM   = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var FY_ORDER  = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];

  var css = [
    '.kcal71-hidden-ctrl{display:none !important;}',
    '#kritoUnifiedCalBtnV1671{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:9px;border:1.5px solid #38bdf8;background:#ffffff;color:#0f172a;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;box-shadow:0 2px 8px rgba(56,189,248,0.22);transition:0.15s;}',
    '#kritoUnifiedCalBtnV1671:hover{background:#f0f9ff;border-color:#0284c7;}',
    '#kritoUnifiedCalBtnV1671.has-date{background:linear-gradient(135deg,#0284c7,#2563eb);color:#ffffff;border-color:#7dd3fc;}',
    '#kritoUnifiedCalBtnV1671 .kcal71-pill{background:#fef3c7;color:#92400e;padding:1px 7px;border-radius:6px;font-size:10.5px;font-weight:900;}',
    '#kritoUnifiedCalBtnV1671.has-date .kcal71-pill{background:rgba(255,255,255,0.22);color:#ffffff;}',

    '#kritoCalModalRootV1671{position:fixed;inset:0;z-index:100085;display:none;align-items:center;justify-content:center;background:rgba(15,23,42,0.75);backdrop-filter:blur(3px);padding:12px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;}',
    '#kritoCalModalRootV1671.is-open{display:flex;}',
    '.kcal71-card{width:100%;max-width:960px;max-height:92vh;background:#ffffff;border:2px solid #0284c7;border-radius:16px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 25px 65px rgba(15,23,42,0.5);}',
    '.kcal71-head{background:linear-gradient(135deg,#0f172a,#1e1b4b);color:#fff;padding:13px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}',
    '.kcal71-body{display:grid;grid-template-columns:145px 155px 1fr;gap:0;flex:1;overflow:hidden;min-height:410px;}',
    '@media (max-width:780px){.kcal71-body{grid-template-columns:1fr;overflow-y:auto;}}',
    '.kcal71-col{border-right:1.5px solid #e2e8f0;padding:10px;overflow-y:auto;background:#f8fafc;display:flex;flex-direction:column;gap:5px;}',
    '.kcal71-col-title{font-size:10.5px;font-weight:900;color:#475569;text-transform:uppercase;letter-spacing:0.4px;padding:2px 4px 6px 4px;border-bottom:1px dashed #cbd5e1;margin-bottom:4px;}',
    '.kcal71-list-btn{width:100%;text-align:left;padding:7px 9px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;color:#1e293b;font-size:11.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:4px;transition:0.12s;}',
    '.kcal71-list-btn:hover{border-color:#0284c7;background:#f0f9ff;}',
    '.kcal71-list-btn.is-on{background:linear-gradient(135deg,#0284c7,#2563eb);color:#ffffff;border-color:#1d4ed8;box-shadow:0 2px 6px rgba(37,99,235,0.28);}',
    '.kcal71-list-btn.is-fy.is-on{background:linear-gradient(135deg,#d97706,#f59e0b);color:#ffffff;border-color:#b45309;}',
    '.kcal71-dates-pane{padding:11px 14px;overflow-y:auto;background:#ffffff;display:flex;flex-direction:column;gap:8px;}',
    '.kcal71-dow{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center;font-size:10.5px;font-weight:800;color:#64748b;}',
    '.kcal71-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;}',
    '.kcal71-cell{min-height:54px;border:1.5px solid #e2e8f0;border-radius:9px;padding:4px 6px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;background:#f8fafc;transition:0.12s;user-select:none;}',
    '.kcal71-cell.is-empty{background:transparent;border-color:transparent;cursor:default;}',
    '.kcal71-cell.has-data{background:#ffffff;border-color:#cbd5e1;}',
    '.kcal71-cell:not(.is-empty):hover{border-color:#0284c7;background:#f0f9ff;}',
    '.kcal71-cell.in-range{background:#dbeafe !important;border-color:#3b82f6 !important;}',
    '.kcal71-cell.is-edge{background:linear-gradient(135deg,#0284c7,#2563eb) !important;border-color:#1d4ed8 !important;color:#ffffff !important;}',
    '.kcal71-cell.is-edge *{color:#ffffff !important;}',
    '.kcal71-foot{padding:11px 16px;background:#f8fafc;border-top:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;}',
    'tr.kcal71-zero-hidden{display:none !important;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1671CalCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  var modalRoot71 = document.getElementById('kritoCalModalRootV1671');
  if (!modalRoot71) {
    modalRoot71 = document.createElement('div');
    modalRoot71.id = 'kritoCalModalRootV1671';
    document.body.appendChild(modalRoot71);
  }

  function esc71(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp71(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function fmtQ71(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI71(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtShort71(v) {
    var a = Math.abs(Number(v) || 0);
    if (a >= 100000) return '₹' + (a / 100000).toFixed(1) + 'L';
    if (a >= 1000) return '₹' + (a / 1000).toFixed(1) + 'K';
    return '₹' + Math.round(a);
  }
  function growthBadge71(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function monthToFy71(mKey) {
    if (!mKey) return '';
    if (String(mKey).indexOf('FULL_FY::') === 0) return String(mKey).slice(9);
    var m = String(mKey).match(/^([A-Z]{3})-(\d{4})$/);
    if (!m) return '';
    var y = parseInt(m[2], 10);
    var sy = (m[1] === 'JAN' || m[1] === 'FEB' || m[1] === 'MAR') ? (y - 1) : y;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function fmtIsoNice71(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? (m[3] + ' ' + (SHORT_MON[parseInt(m[2], 10)] || m[2]) + ' ' + m[1]) : (iso || '');
  }
  function shiftIsoYear71(iso, delta) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? ((parseInt(m[1], 10) + delta) + '-' + m[2] + '-' + m[3]) : '';
  }

  var CAL71 = {
    open: false,
    active: false,
    fromIso: '',
    toIso: '',
    draftFrom: '',
    draftTo: '',
    viewFy: '',
    viewMonthKey: ''
  };
  window._kritoCalStateV1671 = CAL71;

  function getBrandPeriods71() {
    var bucket = (typeof getActiveDatasetBucket === 'function') ? getActiveDatasetBucket() : {};
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : 'ARROW';
    return bucket[br] || {};
  }

  function getAvailableFysAndMonths71() {
    var bp = getBrandPeriods71();
    var fyMap = {};
    Object.keys(bp).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) {
        var f = pk.slice(9);
        if (!fyMap[f]) fyMap[f] = new Set();
      } else if (/^[A-Z]{3}-\d{4}$/.test(pk)) {
        var fy = monthToFy71(pk);
        if (fy) {
          if (!fyMap[fy]) fyMap[fy] = new Set();
          fyMap[fy].add(pk);
        }
      }
    });
    return { fys: Object.keys(fyMap).sort().reverse(), fyMap: fyMap, brandPeriods: bp };
  }

  function sumRangeFromDaily71(fromIso, toIso) {
    var bp = getBrandPeriods71();
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, days: 0, byParty: {}, byMgr: {}, byDate: {} };
    if (!fromIso || !toIso) return out;
    if (fromIso > toIso) { var t = fromIso; fromIso = toIso; toIso = t; }

    var startM = fromIso.slice(0, 7), endM = toIso.slice(0, 7);
    var seenDays = new Set();

    Object.keys(bp).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) return;
      var m = pk.match(/^([A-Z]{3})-(\d{4})$/);
      if (!m) return;
      var ym = m[2] + '-' + pad2(MON_NUM[m[1]] || 0);
      if (ym < startM || ym > endM) return;

      var pObj = bp[pk];
      if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return;
      var pDict = pObj.daily.p || [];
      var cDict = pObj.daily.c || [];

      for (var i = 0; i < pObj.daily.r.length; i++) {
        var row = pObj.daily.r[i];
        var iso = String(row[0] || '');
        if (!iso || iso < fromIso || iso > toIso || iso === '9999-99-99') continue;
        seenDays.add(iso);

        var entries = Array.isArray(row[6]) ? row[6] : [];
        for (var j = 0; j < entries.length; j++) {
          var pe = entries[j];
          var pName = normUp71(pDict[pe[0]] || 'UNKNOWN');
          var cName = normUp71(cDict[pe[1]] || 'UNASSIGNED');
          var q = Number(pe[2]) || 0, n = Number(pe[3]) || 0, mr = Number(pe[4]) || 0, d = Number(pe[5]) || 0;

          out.qty += q; out.net += n; out.mrp += mr; out.disc += d;

          if (!out.byParty[pName]) out.byParty[pName] = { qty: 0, net: 0, mrp: 0, disc: 0 };
          out.byParty[pName].qty += q; out.byParty[pName].net += n; out.byParty[pName].mrp += mr; out.byParty[pName].disc += d;

          if (!out.byMgr[cName]) out.byMgr[cName] = { qty: 0, net: 0, mrp: 0, disc: 0, parties: new Set() };
          out.byMgr[cName].qty += q; out.byMgr[cName].net += n; out.byMgr[cName].mrp += mr; out.byMgr[cName].disc += d;
          if (q !== 0 || n !== 0) out.byMgr[cName].parties.add(pName);

          if (!out.byDate[iso]) out.byDate[iso] = { qty: 0, net: 0, mrp: 0, disc: 0 };
          out.byDate[iso].qty += q; out.byDate[iso].net += n; out.byDate[iso].mrp += mr; out.byDate[iso].disc += d;
        }
      }
    });
    out.days = seenDays.size;
    return out;
  }

  function mountUnifiedTopBarBtn71() {
    var topCard = document.querySelector('.top-card');
    if (!topCard) return;

    var fySel = null, monSel = null;
    var sels = topCard.querySelectorAll('select.ctrl-select');
    for (var i = 0; i < sels.length; i++) {
      var oc = String(sels[i].getAttribute('onchange') || '');
      if (oc.indexOf('ACTIVE_YEAR2') !== -1) fySel = sels[i];
      else if (oc.indexOf('ACTIVE_MONTH') !== -1) monSel = sels[i];
    }
    var oldCalBtn = document.getElementById('kritoTopCalendarBtnV1648');

    var curMon = (typeof ACTIVE_MONTH !== 'undefined') ? String(ACTIVE_MONTH) : '';
    var autoFy = monthToFy71(curMon);

    if (fySel) fySel.classList.add('kcal71-hidden-ctrl');
    if (monSel) monSel.classList.add('kcal71-hidden-ctrl');
    if (oldCalBtn) oldCalBtn.classList.add('kcal71-hidden-ctrl');

    var anchor = oldCalBtn || monSel || fySel;
    if (!anchor || !anchor.parentElement) return;

    var btn = document.getElementById('kritoUnifiedCalBtnV1671');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'kritoUnifiedCalBtnV1671';
      anchor.insertAdjacentElement('afterend', btn);
    }

    var periodDisp = curMon.indexOf('FULL_FY::') === 0 ? ('FULL FY ' + curMon.slice(9)) : (curMon || 'Select Month');
    var datePart = '';
    if (CAL71.active && CAL71.fromIso && CAL71.toIso) {
      datePart = ' • ' + (CAL71.fromIso === CAL71.toIso ? fmtIsoNice71(CAL71.fromIso) : (fmtIsoNice71(CAL71.fromIso) + ' – ' + fmtIsoNice71(CAL71.toIso)));
    }
    btn.classList.toggle('has-date', CAL71.active);
    var html = '<span>📅</span>' +
      (autoFy ? ('<span class="kcal71-pill">FY ' + esc71(autoFy) + '</span>') : '') +
      '<span>' + esc71(periodDisp + datePart) + ' ▾</span>';
    if (btn.innerHTML !== html) btn.innerHTML = html;
  }

  function renderUnifiedCalendarModal71() {
    modalRoot71.classList.toggle('is-open', CAL71.open);
    if (!CAL71.open) { modalRoot71.innerHTML = ''; return; }

    var avail = getAvailableFysAndMonths71();
    var curMon = (typeof ACTIVE_MONTH !== 'undefined') ? String(ACTIVE_MONTH) : '';
    var defaultFy = monthToFy71(curMon) || avail.fys[0] || '';

    if (!CAL71.viewFy || avail.fys.indexOf(CAL71.viewFy) === -1) {
      CAL71.viewFy = defaultFy;
    }

    var fyMonthsSet = avail.fyMap[CAL71.viewFy] || new Set();
    var fyStartYr = parseInt(String(CAL71.viewFy).split('-')[0], 10) || new Date().getFullYear();
    var orderedFyMonths = FY_ORDER.map(function(mon) {
      var yr = (mon === 'JAN' || mon === 'FEB' || mon === 'MAR') ? (fyStartYr + 1) : fyStartYr;
      return mon + '-' + yr;
    }).filter(function(mk) { return fyMonthsSet.has(mk); });

    if (!CAL71.viewMonthKey || orderedFyMonths.indexOf(CAL71.viewMonthKey) === -1) {
      CAL71.viewMonthKey = (orderedFyMonths.indexOf(curMon) !== -1) ? curMon : (orderedFyMonths[orderedFyMonths.length - 1] || '');
    }

    var mMatch = String(CAL71.viewMonthKey).match(/^([A-Z]{3})-(\d{4})$/);
    var yr = mMatch ? parseInt(mMatch[2], 10) : new Date().getFullYear();
    var mo = mMatch ? (MON_NUM[mMatch[1]] || 1) : (new Date().getMonth() + 1);
    var firstDow = new Date(yr, mo - 1, 1).getDay();
    var daysInMon = new Date(yr, mo, 0).getDate();

    var monthStartIso = yr + '-' + pad2(mo) + '-01';
    var monthEndIso = yr + '-' + pad2(mo) + '-' + pad2(daysInMon);
    var monthSum = sumRangeFromDaily71(monthStartIso, monthEndIso);

    var dFrom = CAL71.draftFrom || '';
    var dTo = CAL71.draftTo || dFrom;
    if (dFrom && dTo && dFrom > dTo) { var t = dFrom; dFrom = dTo; dTo = t; }

    var fyColHtml = avail.fys.map(function(f) {
      var on = (f === CAL71.viewFy);
      return '<button type="button" class="kcal71-list-btn is-fy' + (on ? ' is-on' : '') + '" data-cal71-fy="' + esc71(f) + '"><span>📅 FY ' + esc71(f) + '</span>' + (on ? '<span>●</span>' : '') + '</button>';
    }).join('');

    var fullFyKey = 'FULL_FY::' + CAL71.viewFy;
    var monColHtml =
      (avail.brandPeriods[fullFyKey] ? ('<button type="button" class="kcal71-list-btn' + (curMon === fullFyKey && !CAL71.active ? ' is-on' : '') + '" data-cal71-fullfy="' + esc71(fullFyKey) + '"><span>📆 FULL FY</span></button>') : '') +
      orderedFyMonths.slice().reverse().map(function(mk) {
        var on = (mk === CAL71.viewMonthKey);
        return '<button type="button" class="kcal71-list-btn' + (on ? ' is-on' : '') + '" data-cal71-mon="' + esc71(mk) + '"><span>🗓️ ' + esc71(mk) + '</span>' + (on ? '<span>▸</span>' : '') + '</button>';
      }).join('');

    var cellsHtml = '';
    for (var b = 0; b < firstDow; b++) cellsHtml += '<div class="kcal71-cell is-empty"></div>';

    for (var d = 1; d <= daysInMon; d++) {
      var iso = yr + '-' + pad2(mo) + '-' + pad2(d);
      var rec = monthSum.byDate[iso];
      var isEdge = (iso === dFrom || iso === dTo);
      var inRange = !!(dFrom && dTo && iso >= dFrom && iso <= dTo);
      var cls = 'kcal71-cell' + (rec ? ' has-data' : '') + (inRange ? ' in-range' : '') + (isEdge ? ' is-edge' : '');
      cellsHtml += '<div class="' + cls + '" data-cal71-day="' + iso + '" title="' + esc71(fmtIsoNice71(iso) + (rec ? (' | ' + fmtQ71(rec.qty) + ' Qty | ' + fmtI71(rec.net)) : ' | No Sale')) + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:12px;font-weight:900;">' + d + '</span>' + (rec ? ('<span style="font-size:10px;font-weight:800;color:#059669;">' + fmtQ71(rec.qty) + '</span>') : '') + '</div>' +
        '<div style="font-size:10px;font-weight:800;color:#0369a1;">' + (rec ? fmtShort71(rec.net) : '-') + '</div>' +
      '</div>';
    }

    var selSum = (dFrom && dTo) ? sumRangeFromDaily71(dFrom, dTo) : null;
    var footTxt = selSum
      ? ('<b>Selected (' + fmtIsoNice71(dFrom) + (dFrom !== dTo ? (' – ' + fmtIsoNice71(dTo)) : '') + '):</b> <span style="color:#047857;font-weight:900;">' + fmtQ71(selSum.qty) + ' Qty</span> • <span style="color:#0369a1;font-weight:900;">' + fmtI71(selSum.net) + '</span> <span style="color:#64748b;font-size:11px;">(Click selected date again to deselect)</span>')
      : ('<b>' + esc71(CAL71.viewMonthKey) + ' Full Month:</b> <span style="color:#047857;font-weight:900;">' + fmtQ71(monthSum.qty) + ' Qty</span> • <span style="color:#0369a1;font-weight:900;">' + fmtI71(monthSum.net) + '</span>');

    modalRoot71.innerHTML =
      '<div class="kcal71-card">' +
        '<div class="kcal71-head">' +
          '<div>' +
            '<div style="font-size:16px;font-weight:900;">📆 Calendar (FY • Month • Date Filter) — ' + esc71(typeof ACTIVE_BRAND !== 'undefined' ? ACTIVE_BRAND : 'ARROW') + '</div>' +
            '<div style="font-size:11.5px;color:#cbd5e1;margin-top:2px;">FY &amp; Month yahan se select karein • 1 Date click = Single Day, 2 Dates = Range, same date click = Deselect</div>' +
          '</div>' +
          '<button type="button" data-cal71-act="CLOSE" style="background:#ef4444;color:#fff;border:none;padding:6px 13px;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;">✖ Close</button>' +
        '</div>' +
        '<div class="kcal71-body">' +
          '<div class="kcal71-col"><div class="kcal71-col-title">📂 Financial Year</div>' + fyColHtml + '</div>' +
          '<div class="kcal71-col"><div class="kcal71-col-title">🗓️ Month (' + esc71(CAL71.viewFy) + ')</div>' + monColHtml + '</div>' +
          '<div class="kcal71-dates-pane">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">' +
              '<span style="font-size:14px;font-weight:900;color:#0f172a;">📅 ' + esc71(CAL71.viewMonthKey) + '</span>' +
              '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
                '<button type="button" data-cal71-pre="1_10" style="padding:3px 8px;border-radius:6px;border:1px solid #cbd5e1;background:#f8fafc;font-size:11px;font-weight:800;cursor:pointer;">1–10</button>' +
                '<button type="button" data-cal71-pre="11_20" style="padding:3px 8px;border-radius:6px;border:1px solid #cbd5e1;background:#f8fafc;font-size:11px;font-weight:800;cursor:pointer;">11–20</button>' +
                '<button type="button" data-cal71-pre="21_END" style="padding:3px 8px;border-radius:6px;border:1px solid #cbd5e1;background:#f8fafc;font-size:11px;font-weight:800;cursor:pointer;">21–' + daysInMon + '</button>' +
                '<button type="button" data-cal71-act="DESELECT" style="padding:3px 9px;border-radius:6px;border:1px solid #fca5a5;background:#fef2f2;color:#b91c1c;font-size:11px;font-weight:800;cursor:pointer;">✖ Deselect Date</button>' +
              '</div>' +
            '</div>' +
            '<div class="kcal71-dow"><div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div></div>' +
            '<div class="kcal71-grid">' + cellsHtml + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="kcal71-foot">' +
          '<div style="font-size:12px;color:#1e293b;">' + footTxt + '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;">' +
            '<button type="button" data-cal71-act="FULL_MONTH" style="padding:7px 12px;border-radius:8px;border:1.5px solid #fca5a5;background:#fee2e2;color:#b91c1c;font-size:12px;font-weight:800;cursor:pointer;">🔄 Full Month (Clear)</button>' +
            '<button type="button" data-cal71-act="APPLY" style="padding:7px 16px;border-radius:8px;border:none;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;font-size:12px;font-weight:900;cursor:pointer;">✅ Apply Date Filter</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function applyFullCalendarSyncToPage71() {
    mountUnifiedTopBarBtn71();

    var oldBanner = document.getElementById('kritoCalActiveStripV1671');
    if (!CAL71.active || !CAL71.fromIso || !CAL71.toIso) {
      if (oldBanner) oldBanner.remove();
      Array.from(document.querySelectorAll('tr.kcal71-zero-hidden')).forEach(function(tr) { tr.classList.remove('kcal71-zero-hidden'); });
      return;
    }

    var cur = sumRangeFromDaily71(CAL71.fromIso, CAL71.toIso);
    var ly  = sumRangeFromDaily71(shiftIsoYear71(CAL71.fromIso, -1), shiftIsoYear71(CAL71.toIso, -1));
    var rangeLbl = (CAL71.fromIso === CAL71.toIso) ? fmtIsoNice71(CAL71.fromIso) : (fmtIsoNice71(CAL71.fromIso) + ' – ' + fmtIsoNice71(CAL71.toIso));
    var lyLbl    = (CAL71.fromIso === CAL71.toIso) ? fmtIsoNice71(shiftIsoYear71(CAL71.fromIso, -1)) : (fmtIsoNice71(shiftIsoYear71(CAL71.fromIso, -1)) + ' – ' + fmtIsoNice71(shiftIsoYear71(CAL71.toIso, -1)));
    var curDisPct = cur.mrp > 0 ? ((cur.disc / cur.mrp) * 100).toFixed(2) : '0.00';

    var grandCard = document.querySelector('.grand-card');
    if (grandCard) {
      var kpiGrid = grandCard.querySelector('.kpi-grid');
      if (kpiGrid) {
        if (!oldBanner || !grandCard.contains(oldBanner)) {
          if (oldBanner) oldBanner.remove();
          oldBanner = document.createElement('div');
          oldBanner.id = 'kritoCalActiveStripV1671';
          oldBanner.style.cssText = 'background:linear-gradient(90deg,rgba(2,132,199,0.35),rgba(37,99,235,0.3));border:1.5px solid #38bdf8;border-radius:10px;padding:8px 12px;margin-top:10px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;color:#fff;font-size:12px;font-weight:800;';
          kpiGrid.insertAdjacentElement('beforebegin', oldBanner);
        }
        oldBanner.innerHTML =
          '<span>📆 Date Filter Active: <b style="color:#7dd3fc;">' + esc71(rangeLbl) + '</b> <span style="color:#cbd5e1;">(vs LY: ' + esc71(lyLbl) + ')</span></span>' +
          '<button type="button" id="kritoCalClearBannerBtnV1671" style="background:#ef4444;color:#fff;border:none;padding:4px 11px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;">✖ Deselect Date (Full Month)</button>';

        var boxes = kpiGrid.querySelectorAll('.kpi-box');
        var valsSpec = [
          { v: fmtQ71(cur.qty), ly: fmtQ71(ly.qty), gr: growthBadge71(cur.qty, ly.qty) },
          { v: fmtI71(cur.net), ly: fmtI71(ly.net), gr: growthBadge71(cur.net, ly.net) },
          { v: fmtI71(cur.mrp), ly: fmtI71(ly.mrp), gr: growthBadge71(cur.mrp, ly.mrp) },
          { v: fmtI71(cur.disc) + ' <span style="font-size:12px;">(' + curDisPct + '%)</span>', ly: fmtI71(ly.disc), gr: growthBadge71(cur.disc, ly.disc) }
        ];
        for (var bi = 0; bi < boxes.length && bi < valsSpec.length; bi++) {
          var vMain = boxes[bi].querySelector('.kpi-val');
          var vSm   = boxes[bi].querySelector('.kpi-val-sm');
          if (vMain) vMain.innerHTML = valsSpec[bi].v;
          if (vSm) vSm.innerHTML = valsSpec[bi].v;
          var subs = boxes[bi].querySelectorAll('.kpi-sub');
          for (var si = 0; si < subs.length; si++) {
            subs[si].innerHTML = '<span>LY: ' + valsSpec[bi].ly + '</span> ' + valsSpec[bi].gr;
          }
        }
      }
    }

    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (bar) {
      var mCard = bar.parentElement;
      while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
      var mTbl = mCard ? mCard.querySelector('table') : null;
      if (mTbl) patchTableForDateRange71(mTbl, false, cur, ly);
    }

    var sTb = document.getElementById('liveStoreTbody');
    if (sTb) patchTableForDateRange71(sTb.closest('table'), true, cur, ly);

    var baDateInp = document.getElementById('kritoBaBoxDateInpV1656');
    if (baDateInp && baDateInp.value !== CAL71.toIso) {
      baDateInp.value = CAL71.toIso;
      try { baDateInp.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {}
    }
  }

  function patchTableForDateRange71(tbl, isStore, cur, ly) {
    if (!tbl) return;
    var theadRow = tbl.querySelector('thead tr');
    var tbody = tbl.querySelector('tbody');
    if (!theadRow || !tbody) return;

    var ths = Array.from(theadRow.children);
    var pIdx = -1, stIdx = -1, qIdx = -1, vIdx = -1, lqIdx = -1, qgIdx = -1, lvIdx = -1, vgIdx = -1, mIdx = -1, dIdx = -1;
    for (var c = 0; c < ths.length; c++) {
      var raw = (ths[c].getAttribute('data-orig-title-v1626') || ths[c].getAttribute('data-orig-title-v1624') || ths[c].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
      if (raw.indexOf('PARTY / STORE') !== -1) pIdx = c;
      else if (raw === 'STORES') stIdx = c;
      else if (raw.indexOf('LY QTY') === 0) lqIdx = c;
      else if (raw.indexOf('QTY GROWTH') !== -1) qgIdx = c;
      else if (raw.indexOf('LY ') === 0 && raw.indexOf('QTY') === -1) lvIdx = c;
      else if (raw.indexOf('VAL GROWTH') !== -1) vgIdx = c;
      else if (raw === 'QTY') qIdx = c;
      else if (raw === 'MRP') mIdx = c;
      else if (raw.indexOf('DIS %') !== -1) dIdx = c;
      else if (raw.indexOf('VALUE') !== -1 && raw.indexOf('LY ') !== 0 && raw.indexOf('BA ') !== 0 && raw.indexOf('GROWTH') === -1) vIdx = c;
    }

    function applyRowCells(tr, cR, lR, isTot) {
      var dp = cR.mrp > 0 ? ((cR.disc / cR.mrp) * 100).toFixed(2) + '%' : '0.00%';
      if (stIdx >= 0 && tr.children[stIdx] && !isTot && cR.parties) tr.children[stIdx].textContent = String(cR.parties.size);
      if (qIdx >= 0 && tr.children[qIdx]) tr.children[qIdx].innerHTML = '<b>' + fmtQ71(cR.qty) + '</b>';
      if (vIdx >= 0 && tr.children[vIdx]) tr.children[vIdx].innerHTML = '<b style="color:#0284c7;">' + fmtI71(cR.net) + '</b>';
      if (lqIdx >= 0 && tr.children[lqIdx]) tr.children[lqIdx].innerHTML = isTot ? ('<b>' + fmtQ71(lR.qty) + '</b>') : fmtQ71(lR.qty);
      if (qgIdx >= 0 && tr.children[qgIdx]) tr.children[qgIdx].innerHTML = growthBadge71(cR.qty, lR.qty);
      if (lvIdx >= 0 && tr.children[lvIdx]) tr.children[lvIdx].innerHTML = isTot ? ('<b>' + fmtI71(lR.net) + '</b>') : fmtI71(lR.net);
      if (vgIdx >= 0 && tr.children[vgIdx]) tr.children[vgIdx].innerHTML = growthBadge71(cR.net, lR.net);
      if (mIdx >= 0 && tr.children[mIdx]) tr.children[mIdx].innerHTML = isTot ? ('<b>' + fmtI71(cR.mrp) + '</b>') : fmtI71(cR.mrp);
      if (dIdx >= 0 && tr.children[dIdx]) tr.children[dIdx].innerHTML = isTot ? ('<b>' + dp + '</b>') : dp;
    }

    var rows = Array.from(tbody.children);
    for (var i = 0; i < rows.length; i++) {
      var tr = rows[i];
      if (!tr || tr.tagName !== 'TR') continue;
      if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row')) continue;
      if (tr.classList.contains('total-row')) { applyRowCells(tr, cur, ly, true); continue; }

      var ent = '';
      if (isStore && pIdx >= 0 && tr.children[pIdx]) {
        var b = tr.children[pIdx].querySelector('b');
        ent = normUp71(b ? b.textContent : tr.children[pIdx].textContent);
      } else if (!isStore && tr.children[0]) {
        ent = normUp71((tr.children[0].textContent || '').replace(/LY ONLY/gi, ''));
      }

      var cR = isStore ? (cur.byParty[ent] || { qty:0, net:0, mrp:0, disc:0 }) : (cur.byMgr[ent] || { qty:0, net:0, mrp:0, disc:0, parties: new Set() });
      var lR = isStore ? (ly.byParty[ent]  || { qty:0, net:0, mrp:0, disc:0 }) : (ly.byMgr[ent]  || { qty:0, net:0, mrp:0, disc:0 });

      if (isStore && cR.qty === 0 && cR.net === 0 && lR.qty === 0 && lR.net === 0) {
        tr.classList.add('kcal71-zero-hidden');
      } else {
        tr.classList.remove('kcal71-zero-hidden');
        applyRowCells(tr, cR, lR, false);
      }
    }

    var tf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
    if (tf && tf.children[0]) applyRowCells(tf.children[0], cur, ly, true);
  }

  function clearDateFilterAndRedraw71() {
    CAL71.active = false;
    CAL71.fromIso = '';
    CAL71.toIso = '';
    CAL71.draftFrom = '';
    CAL71.draftTo = '';
    if (typeof window.renderApp === 'function') window.renderApp();
  }

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#kritoUnifiedCalBtnV1671')) {
      ev.preventDefault(); ev.stopPropagation();
      var curM = (typeof ACTIVE_MONTH !== 'undefined') ? String(ACTIVE_MONTH) : '';
      CAL71.viewFy = monthToFy71(curM) || CAL71.viewFy;
      if (/^[A-Z]{3}-\d{4}$/.test(curM)) CAL71.viewMonthKey = curM;
      CAL71.draftFrom = CAL71.active ? CAL71.fromIso : '';
      CAL71.draftTo   = CAL71.active ? CAL71.toIso : '';
      CAL71.open = true;
      renderUnifiedCalendarModal71();
      return;
    }

    if (t.closest('#kritoCalClearBannerBtnV1671')) {
      ev.preventDefault(); ev.stopPropagation();
      clearDateFilterAndRedraw71();
      return;
    }

    if (!CAL71.open) return;

    if (t === modalRoot71) { CAL71.open = false; renderUnifiedCalendarModal71(); return; }

    var fyBtn = t.closest('[data-cal71-fy]');
    if (fyBtn) {
      ev.preventDefault(); ev.stopPropagation();
      CAL71.viewFy = fyBtn.getAttribute('data-cal71-fy') || '';
      CAL71.viewMonthKey = '';
      renderUnifiedCalendarModal71();
      return;
    }

    var fullFyBtn = t.closest('[data-cal71-fullfy]');
    if (fullFyBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var fk = fullFyBtn.getAttribute('data-cal71-fullfy');
      CAL71.active = false; CAL71.fromIso = ''; CAL71.toIso = ''; CAL71.open = false;
      renderUnifiedCalendarModal71();
      if (typeof ACTIVE_YEAR2 !== 'undefined') ACTIVE_YEAR2 = CAL71.viewFy;
      if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = fk;
      if (typeof window.renderApp === 'function') window.renderApp();
      return;
    }

    var monBtn = t.closest('[data-cal71-mon]');
    if (monBtn) {
      ev.preventDefault(); ev.stopPropagation();
      CAL71.viewMonthKey = monBtn.getAttribute('data-cal71-mon') || '';
      CAL71.draftFrom = ''; CAL71.draftTo = '';
      renderUnifiedCalendarModal71();
      return;
    }

    var dayCell = t.closest('[data-cal71-day]');
    if (dayCell) {
      ev.preventDefault(); ev.stopPropagation();
      var iso = dayCell.getAttribute('data-cal71-day');
      if (!iso) return;
      if (CAL71.draftFrom === iso && (!CAL71.draftTo || CAL71.draftTo === iso)) {
        CAL71.draftFrom = ''; CAL71.draftTo = '';
      } else if (!CAL71.draftFrom || (CAL71.draftFrom && CAL71.draftTo && CAL71.draftFrom !== CAL71.draftTo)) {
        CAL71.draftFrom = iso; CAL71.draftTo = iso;
      } else {
        CAL71.draftTo = iso;
      }
      renderUnifiedCalendarModal71();
      return;
    }

    var preBtn = t.closest('[data-cal71-pre]');
    if (preBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var p = preBtn.getAttribute('data-cal71-pre');
      var m = String(CAL71.viewMonthKey).match(/^([A-Z]{3})-(\d{4})$/);
      if (m) {
        var y = parseInt(m[2], 10), mo = MON_NUM[m[1]] || 1, lastD = new Date(y, mo, 0).getDate();
        var pref = y + '-' + pad2(mo) + '-';
        if (p === '1_10') { CAL71.draftFrom = pref + '01'; CAL71.draftTo = pref + '10'; }
        else if (p === '11_20') { CAL71.draftFrom = pref + '11'; CAL71.draftTo = pref + '20'; }
        else if (p === '21_END') { CAL71.draftFrom = pref + '21'; CAL71.draftTo = pref + pad2(lastD); }
        renderUnifiedCalendarModal71();
      }
      return;
    }

    var actBtn = t.closest('[data-cal71-act]');
    if (actBtn) {
      ev.preventDefault(); ev.stopPropagation();
      var act = actBtn.getAttribute('data-cal71-act');
      if (act === 'CLOSE') {
        CAL71.open = false; renderUnifiedCalendarModal71();
      } else if (act === 'DESELECT') {
        CAL71.draftFrom = ''; CAL71.draftTo = '';
        renderUnifiedCalendarModal71();
      } else if (act === 'FULL_MONTH') {
        CAL71.open = false; renderUnifiedCalendarModal71();
        if (CAL71.viewMonthKey) {
          if (typeof ACTIVE_YEAR2 !== 'undefined') ACTIVE_YEAR2 = monthToFy71(CAL71.viewMonthKey) || CAL71.viewFy;
          if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = CAL71.viewMonthKey;
        }
        clearDateFilterAndRedraw71();
      } else if (act === 'APPLY') {
        CAL71.open = false; renderUnifiedCalendarModal71();
        if (CAL71.viewMonthKey) {
          if (typeof ACTIVE_YEAR2 !== 'undefined') ACTIVE_YEAR2 = monthToFy71(CAL71.viewMonthKey) || CAL71.viewFy;
          if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = CAL71.viewMonthKey;
        }
        if (CAL71.draftFrom) {
          var f = CAL71.draftFrom, to = CAL71.draftTo || f;
          if (f > to) { var sw = f; f = to; to = sw; }
          CAL71.fromIso = f; CAL71.toIso = to; CAL71.active = true;
          if (typeof window.renderApp === 'function') window.renderApp();
          setTimeout(applyFullCalendarSyncToPage71, 80);
          setTimeout(applyFullCalendarSyncToPage71, 280);
        } else {
          clearDateFilterAndRedraw71();
        }
      }
    }
  }, true);

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && CAL71.open) { CAL71.open = false; renderUnifiedCalendarModal71(); }
  });

  ['renderApp', 'updateStoreTableBodyOnly', 'runAllV1648', 'runAllV1650', 'runFullLyPartiesAndSingleTotalV1660'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1671) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(applyFullCalendarSyncToPage71, 70);
        return res;
      };
      window[fn]._v1671 = true;
    }
  });

  setTimeout(applyFullCalendarSyncToPage71, 400);
  setTimeout(applyFullCalendarSyncToPage71, 1200);

})();

/* ===== BLOCK S054_upgradeCalendarCustomDateRangeAndFullSyncV1672 ===== */
(function upgradeCalendarCustomDateRangeAndFullSyncV1672() {

  if (window._kritoV1672CalRangeInstalled) return;
  window._kritoV1672CalRangeInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var MON_NUM   = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var css = [
    '.kcal72-range-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 10px;background:#f0f9ff;border:1.5px solid #7dd3fc;border-radius:9px;margin-bottom:4px;}',
    '.kcal72-range-bar label{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:800;color:#0c4a6e;margin:0;}',
    '.kcal72-date-inp{padding:4px 8px;border:1.5px solid #0284c7;border-radius:7px;font-size:12px;font-weight:800;color:#0f172a;background:#ffffff;cursor:pointer;}',
    '.kcal72-range-info{font-size:11px;font-weight:800;color:#0369a1;margin-left:auto;}',
    'tr.kcal72-date-hidden{display:none !important;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1672CalCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function fmtQ72(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI72(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtIsoNice72(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? (m[3] + ' ' + (SHORT_MON[parseInt(m[2], 10)] || m[2]) + ' ' + m[1]) : (iso || '');
  }
  function shiftIsoYear72(iso, delta) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? ((parseInt(m[1], 10) + delta) + '-' + m[2] + '-' + m[3]) : '';
  }

  function getCalState72() {
    return window._kritoCalStateV1671 || null;
  }

  function getBrandPeriods72() {
    var bucket = (typeof getActiveDatasetBucket === 'function') ? getActiveDatasetBucket() : {};
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : 'ARROW';
    return bucket[br] || {};
  }

  function sumRangeQuick72(fromIso, toIso) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, days: 0, parties: new Set() };
    if (!fromIso || !toIso) return out;
    if (fromIso > toIso) { var t = fromIso; fromIso = toIso; toIso = t; }
    var bp = getBrandPeriods72();
    var startM = fromIso.slice(0, 7), endM = toIso.slice(0, 7);
    var seenDays = new Set();

    Object.keys(bp).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) return;
      var m = pk.match(/^([A-Z]{3})-(\d{4})$/);
      if (!m) return;
      var ym = m[2] + '-' + pad2(MON_NUM[m[1]] || 0);
      if (ym < startM || ym > endM) return;

      var pObj = bp[pk];
      if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return;
      var pDict = pObj.daily.p || [];
      for (var i = 0; i < pObj.daily.r.length; i++) {
        var row = pObj.daily.r[i];
        var iso = String(row[0] || '');
        if (!iso || iso < fromIso || iso > toIso || iso === '9999-99-99') continue;
        seenDays.add(iso);
        var entries = Array.isArray(row[6]) ? row[6] : [];
        for (var j = 0; j < entries.length; j++) {
          var pe = entries[j];
          var q = Number(pe[2]) || 0, n = Number(pe[3]) || 0, mr = Number(pe[4]) || 0, d = Number(pe[5]) || 0;
          out.qty += q; out.net += n; out.mrp += mr; out.disc += d;
          if (q !== 0 || n !== 0) out.parties.add(pDict[pe[0]] || pe[0]);
        }
      }
    });
    out.days = seenDays.size;
    return out;
  }

  function injectCustomRangeInputsInCalendar72() {
    var modalRoot = document.getElementById('kritoCalModalRootV1671');
    if (!modalRoot || !modalRoot.classList.contains('is-open')) return;
    var pane = modalRoot.querySelector('.kcal71-dates-pane');
    if (!pane) return;

    var CAL = getCalState72();
    var dFrom = (CAL && CAL.draftFrom) ? CAL.draftFrom : '';
    var dTo   = (CAL && (CAL.draftTo || CAL.draftFrom)) ? (CAL.draftTo || CAL.draftFrom) : '';
    if (dFrom && dTo && dFrom > dTo) { var sw = dFrom; dFrom = dTo; dTo = sw; }

    var bar = pane.querySelector('#kritoCal72RangeBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'kritoCal72RangeBar';
      bar.className = 'kcal72-range-bar';
      bar.innerHTML =
        '<label><span>From:</span><input type="date" id="kritoCal72FromInp" class="kcal72-date-inp"></label>' +
        '<label><span>To:</span><input type="date" id="kritoCal72ToInp" class="kcal72-date-inp"></label>' +
        '<span id="kritoCal72RangeInfo" class="kcal72-range-info"></span>';
      pane.insertBefore(bar, pane.firstChild);
    }

    var fInp = bar.querySelector('#kritoCal72FromInp');
    var tInp = bar.querySelector('#kritoCal72ToInp');
    if (fInp && document.activeElement !== fInp && fInp.value !== dFrom) fInp.value = dFrom;
    if (tInp && document.activeElement !== tInp && tInp.value !== dTo) tInp.value = dTo;

    updateCalendarFooterAndInfo72(modalRoot, dFrom, dTo);
  }

  function updateCalendarFooterAndInfo72(modalRoot, dFrom, dTo) {
    var infoEl = modalRoot ? modalRoot.querySelector('#kritoCal72RangeInfo') : null;
    if (dFrom && dTo) {
      var s = sumRangeQuick72(dFrom, dTo);
      var lyS = sumRangeQuick72(shiftIsoYear72(dFrom, -1), shiftIsoYear72(dTo, -1));
      if (infoEl) {
        infoEl.textContent = s.days + ' Active Day(s) • ' + fmtQ72(s.qty) + ' Qty • ' + fmtI72(s.net);
      }
      var footLeft = modalRoot.querySelector('.kcal71-foot > div:first-child');
      if (footLeft) {
        footLeft.innerHTML =
          '<b>Selected (' + fmtIsoNice72(dFrom) + (dFrom !== dTo ? (' – ' + fmtIsoNice72(dTo)) : '') + '):</b> ' +
          '<span style="color:#047857;font-weight:900;">' + fmtQ72(s.qty) + ' Qty</span> • ' +
          '<span style="color:#0369a1;font-weight:900;">' + fmtI72(s.net) + '</span>' +
          ' | <span style="color:#475569;">LY: ' + fmtQ72(lyS.qty) + ' Qty (' + fmtI72(lyS.net) + ')</span>';
      }
    } else if (infoEl) {
      infoEl.textContent = 'Koi bhi From – To date daalein (e.g. 01 Apr – 30 Sep)';
    }
  }

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var monBtn = t.closest('[data-cal71-mon]');
    if (monBtn) {
      var CAL = getCalState72();
      if (CAL && CAL.draftFrom) {
        var keepFrom = CAL.draftFrom, keepTo = CAL.draftTo;
        setTimeout(function() {
          CAL.draftFrom = keepFrom;
          CAL.draftTo = keepTo;
          injectCustomRangeInputsInCalendar72();
        }, 15);
      }
    }
  }, true);

  window.addEventListener('change', function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id !== 'kritoCal72FromInp' && el.id !== 'kritoCal72ToInp') return;
    ev.stopPropagation();

    var CAL = getCalState72();
    if (!CAL) return;
    var fInp = document.getElementById('kritoCal72FromInp');
    var tInp = document.getElementById('kritoCal72ToInp');
    var fv = fInp ? String(fInp.value || '').trim() : '';
    var tv = tInp ? String(tInp.value || '').trim() : '';

    if (fv && !tv) { tv = fv; if (tInp) tInp.value = tv; }
    if (tv && !fv) { fv = tv; if (fInp) fInp.value = fv; }
    if (fv && tv && fv > tv) { var sw = fv; fv = tv; tv = sw; if (fInp) fInp.value = fv; if (tInp) tInp.value = tv; }

    CAL.draftFrom = fv;
    CAL.draftTo   = tv;
    updateCalendarFooterAndInfo72(document.getElementById('kritoCalModalRootV1671'), fv, tv);
  }, true);

  function syncExtraWidgetsWithDateRange72() {
    var CAL = getCalState72();
    var dateTbl = document.getElementById('kritoDateReportTableV1626');

    if (!CAL || !CAL.active || !CAL.fromIso || !CAL.toIso) {
      if (dateTbl) {
        Array.from(dateTbl.querySelectorAll('tr.kcal72-date-hidden')).forEach(function(r) { r.classList.remove('kcal72-date-hidden'); });
      }
      return;
    }

    var fromIso = CAL.fromIso, toIso = CAL.toIso;
    var cur = sumRangeQuick72(fromIso, toIso);

    var paceBar = document.getElementById('kritoPaceClosingBarV1632') || document.getElementById('kritoPaceClosingBarV1631');
    if (paceBar && cur.days > 0) {
      var cards = paceBar.querySelectorAll('.krito-pace-card-v1631');
      if (cards.length > 0) {
        var perDayQ = cur.qty / cur.days;
        var perDayV = cur.net / cur.days;
        var qEl = cards[0].querySelector('.pv-qty');
        var aEl = cards[0].querySelector('.pv-amt');
        var sEl = cards[0].querySelector('.krito-pace-sub-v1631');
        if (qEl) qEl.textContent = fmtQ72(perDayQ) + ' Qty';
        if (aEl) aEl.textContent = fmtI72(perDayV);
        if (sEl) sEl.textContent = 'Avg of ' + cur.days + ' Selected Day(s)';
      }
    }

    if (dateTbl) {
      var tbody = dateTbl.querySelector('tbody');
      if (tbody) {
        var rows = Array.from(tbody.children);
        for (var i = 0; i < rows.length; i++) {
          var tr = rows[i];
          if (!tr || tr.classList.contains('total-row') || tr.classList.contains('krito-type-subrow-v1631')) continue;
          var btn = tr.querySelector('[data-iso]');
          var iso = btn ? String(btn.getAttribute('data-iso') || '') : '';
          if (iso && (iso < fromIso || iso > toIso)) {
            tr.classList.add('kcal72-date-hidden');
          } else {
            tr.classList.remove('kcal72-date-hidden');
          }
        }
      }
    }
  }

  function attachCalModalObs72() {
    var root = document.getElementById('kritoCalModalRootV1671');
    if (!root || root._v1672Obs) return;
    root._v1672Obs = true;
    var obs = new MutationObserver(function() {
      if (root.classList.contains('is-open')) {
        injectCustomRangeInputsInCalendar72();
      }
    });
    obs.observe(root, { childList: true, attributes: true, attributeFilter: ['class'] });
  }

  attachCalModalObs72();
  setTimeout(attachCalModalObs72, 600);

  ['renderApp', 'updateStoreTableBodyOnly'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1672) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(syncExtraWidgetsWithDateRange72, 110);
        return res;
      };
      window[fn]._v1672 = true;
    }
  });

  window.addEventListener('click', function(ev) {
    if (ev.target && ev.target.closest && (ev.target.closest('[data-cal71-act="APPLY"]') || ev.target.closest('[data-krito-tab-v1626="DATE"]'))) {
      setTimeout(syncExtraWidgetsWithDateRange72, 120);
      setTimeout(syncExtraWidgetsWithDateRange72, 350);
    }
  }, true);

})();

/* ===== BLOCK S055_fixCalendarLastYearDataSyncEverywhereV1673 ===== */
(function fixCalendarLastYearDataSyncEverywhereV1673() {

  if (window._kritoV1673CalLyFixInstalled) return;
  window._kritoV1673CalLyFixInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var LS_MGR_KEY = 'krito_mgr_merge_v1663';

  function normUp73(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function fmtQ73(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI73(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }

  function shiftIsoYear73(iso, delta) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return '';
    var y = parseInt(m[1], 10) + delta;
    var mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    var maxD = new Date(y, mo, 0).getDate();
    return y + '-' + pad2(mo) + '-' + pad2(Math.min(d, maxD));
  }

  function growthBadge73(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }

  function getActiveMgrRenameMap73() {
    var map = {};
    try {
      var mixBtn = document.getElementById('kritoMixMgrBtnV1663');
      var btnOn = mixBtn ? mixBtn.classList.contains('is-on') : null;
      var raw = JSON.parse(localStorage.getItem(LS_MGR_KEY) || 'null');
      if (!raw || !Array.isArray(raw.rules) || raw.rules.length === 0) return map;
      if (btnOn === false || (btnOn === null && !raw.isDefaultOn)) return map;
      raw.rules.forEach(function(r) {
        if (!r || !r.target || !r.source) return;
        var disp = String(r.display || (r.target + ' / ' + r.source)).trim();
        map[normUp73(r.target)] = normUp73(disp);
        map[normUp73(r.source)] = normUp73(disp);
        map[normUp73(disp)] = normUp73(disp);
      });
    } catch (e) {}
    return map;
  }

  function sumRangeWithMergedMgrs73(fromIso, toIso) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, byParty: {}, byMgr: {} };
    if (!fromIso || !toIso) return out;
    if (fromIso > toIso) { var t = fromIso; fromIso = toIso; toIso = t; }

    var bucket = (typeof getActiveDatasetBucket === 'function') ? getActiveDatasetBucket() : {};
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : 'ARROW';
    var bp = bucket[br] || {};
    var mgrRename = getActiveMgrRenameMap73();
    var startM = fromIso.slice(0, 7), endM = toIso.slice(0, 7);

    Object.keys(bp).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) return;
      var m = pk.match(/^([A-Z]{3})-(\d{4})$/);
      if (!m) return;
      var ym = m[2] + '-' + pad2(MON_NUM[m[1]] || 0);
      if (ym < startM || ym > endM) return;

      var pObj = bp[pk];
      if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return;
      var pDict = pObj.daily.p || [];
      var cDict = pObj.daily.c || [];

      for (var i = 0; i < pObj.daily.r.length; i++) {
        var row = pObj.daily.r[i];
        var iso = String(row[0] || '');
        if (!iso || iso < fromIso || iso > toIso || iso === '9999-99-99') continue;
        var entries = Array.isArray(row[6]) ? row[6] : [];
        for (var j = 0; j < entries.length; j++) {
          var pe = entries[j];
          var pName = normUp73(pDict[pe[0]] || 'UNKNOWN');
          var rawMgr = normUp73(cDict[pe[1]] || 'UNASSIGNED');
          var cName = mgrRename[rawMgr] || rawMgr;
          var q = Number(pe[2]) || 0, n = Number(pe[3]) || 0, mr = Number(pe[4]) || 0, d = Number(pe[5]) || 0;

          out.qty += q; out.net += n; out.mrp += mr; out.disc += d;
          if (!out.byParty[pName]) out.byParty[pName] = { qty: 0, net: 0 };
          out.byParty[pName].qty += q; out.byParty[pName].net += n;
          if (!out.byMgr[cName]) out.byMgr[cName] = { qty: 0, net: 0 };
          out.byMgr[cName].qty += q; out.byMgr[cName].net += n;
        }
      }
    });
    return out;
  }

  function applyLyDateRangeSync73() {
    var CAL = window._kritoCalStateV1671;
    var isOn = !!(CAL && CAL.active && CAL.fromIso && CAL.toIso);

    if (window._kritoCalStateV1648) {
      window._kritoCalStateV1648.active = isOn;
      if (isOn) {
        window._kritoCalStateV1648.fromIso = CAL.fromIso;
        window._kritoCalStateV1648.toIso = CAL.toIso;
      }
    }
    if (!isOn) return;

    var lyFrom = shiftIsoYear73(CAL.fromIso, -1);
    var lyTo   = shiftIsoYear73(CAL.toIso, -1);
    var cur = sumRangeWithMergedMgrs73(CAL.fromIso, CAL.toIso);
    var ly  = sumRangeWithMergedMgrs73(lyFrom, lyTo);

    var grandCard = document.querySelector('.grand-card');
    if (grandCard) {
      var boxes = grandCard.querySelectorAll('.kpi-box');
      var specs = [
        { c: cur.qty, l: ly.qty, lTxt: fmtQ73(ly.qty) },
        { c: cur.net, l: ly.net, lTxt: fmtI73(ly.net) },
        { c: cur.mrp, l: ly.mrp, lTxt: fmtI73(ly.mrp) },
        { c: cur.disc, l: ly.disc, lTxt: fmtI73(ly.disc) }
      ];
      for (var bi = 0; bi < boxes.length && bi < specs.length; bi++) {
        var spItem = specs[bi];
        var grHtml = growthBadge73(spItem.c, spItem.l);
        var lyStrip = boxes[bi].querySelector('.krito-ly4-strip-v1648');
        if (lyStrip) {
          var stripHtml = '<span style="color:#cbd5e1;font-weight:700;">LY (' + lyFrom.slice(0, 4) + '): <b style="color:#fde68a;">' + spItem.lTxt + '</b></span> ' + grHtml;
          if (lyStrip.innerHTML !== stripHtml) lyStrip.innerHTML = stripHtml;
        }
        var subs = boxes[bi].querySelectorAll('.kpi-sub');
        for (var si = 0; si < subs.length; si++) {
          var subHtml = '<span>LY: ' + spItem.lTxt + '</span> ' + grHtml;
          if (subs[si].innerHTML !== subHtml) subs[si].innerHTML = subHtml;
        }
      }
    }

    function patchTableLy(tbl, isStore) {
      if (!tbl) return;
      var theadRow = tbl.querySelector('thead tr');
      var tbody = tbl.querySelector('tbody');
      if (!theadRow || !tbody) return;

      var ths = Array.from(theadRow.children);
      var pIdx = -1, lqIdx = -1, qgIdx = -1, lvIdx = -1, vgIdx = -1;
      for (var c = 0; c < ths.length; c++) {
        var raw = (ths[c].getAttribute('data-orig-title-v1626') || ths[c].getAttribute('data-orig-title-v1624') || ths[c].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
        if (raw.indexOf('PARTY / STORE') !== -1) pIdx = c;
        else if (raw.indexOf('LY QTY') === 0) lqIdx = c;
        else if (raw.indexOf('QTY GROWTH') !== -1) qgIdx = c;
        else if (raw.indexOf('LY ') === 0 && raw.indexOf('QTY') === -1) lvIdx = c;
        else if (raw.indexOf('VAL GROWTH') !== -1) vgIdx = c;
      }
      if (lqIdx < 0 && lvIdx < 0) return;

      function setLyCells(tr, cR, lR, isTot) {
        if (lqIdx >= 0 && tr.children[lqIdx]) {
          var qT = isTot ? ('<b>' + fmtQ73(lR.qty) + '</b>') : fmtQ73(lR.qty);
          if (tr.children[lqIdx].innerHTML !== qT) tr.children[lqIdx].innerHTML = qT;
        }
        if (qgIdx >= 0 && tr.children[qgIdx]) {
          var qG = growthBadge73(cR.qty, lR.qty);
          if (tr.children[qgIdx].innerHTML !== qG) tr.children[qgIdx].innerHTML = qG;
        }
        if (lvIdx >= 0 && tr.children[lvIdx]) {
          var vT = isTot ? ('<b>' + fmtI73(lR.net) + '</b>') : fmtI73(lR.net);
          if (tr.children[lvIdx].innerHTML !== vT) tr.children[lvIdx].innerHTML = vT;
        }
        if (vgIdx >= 0 && tr.children[vgIdx]) {
          var vG = growthBadge73(cR.net, lR.net);
          if (tr.children[vgIdx].innerHTML !== vG) tr.children[vgIdx].innerHTML = vG;
        }
      }

      var rows = Array.from(tbody.children);
      for (var i = 0; i < rows.length; i++) {
        var tr = rows[i];
        if (!tr || tr.tagName !== 'TR') continue;
        if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row')) continue;
        if (tr.classList.contains('total-row')) { setLyCells(tr, cur, ly, true); continue; }

        var ent = '';
        if (isStore && pIdx >= 0 && tr.children[pIdx]) {
          var b = tr.children[pIdx].querySelector('b');
          ent = normUp73(b ? b.textContent : tr.children[pIdx].textContent);
        } else if (!isStore && tr.children[0]) {
          ent = normUp73((tr.children[0].textContent || '').replace(/LY ONLY/gi, ''));
        }
        var cR = isStore ? (cur.byParty[ent] || { qty:0, net:0 }) : (cur.byMgr[ent] || { qty:0, net:0 });
        var lR = isStore ? (ly.byParty[ent]  || { qty:0, net:0 }) : (ly.byMgr[ent]  || { qty:0, net:0 });
        setLyCells(tr, cR, lR, false);
      }

      var tf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
      if (tf && tf.children[0]) setLyCells(tf.children[0], cur, ly, true);
    }

    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (bar) {
      var mCard = bar.parentElement;
      while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
      if (mCard) patchTableLy(mCard.querySelector('table'), false);
    }
    var sTb = document.getElementById('liveStoreTbody');
    if (sTb) patchTableLy(sTb.closest('table'), true);
  }

  ['renderApp', 'updateStoreTableBodyOnly', 'runAllV1648', 'applyHeroHeaderConnectedLyV1649', 'runAllV1650', 'runFullLyPartiesAndSingleTotalV1660'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1673) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(applyLyDateRangeSync73, 120);
        return res;
      };
      window[fn]._v1673 = true;
    }
  });

  window.addEventListener('click', function(ev) {
    if (ev.target && ev.target.closest && (ev.target.closest('[data-cal71-act="APPLY"]') || ev.target.closest('[data-cal71-act="FULL_MONTH"]') || ev.target.closest('#kritoCalClearBannerBtnV1671'))) {
      setTimeout(applyLyDateRangeSync73, 140);
      setTimeout(applyLyDateRangeSync73, 450);
    }
  }, true);

  setInterval(applyLyDateRangeSync73, 1500);

})();

/* ===== BLOCK S056_lockPureCalendarDateModeEverywhereV1674 ===== */
(function lockPureCalendarDateModeEverywhereV1674() {

  if (window._kritoV1674PureCalModeInstalled) return;
  window._kritoV1674PureCalModeInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var MON_NUM   = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var LS_MGR_KEY = 'krito_mgr_merge_v1663';

  var css = [
    'body.kcal74-date-mode .krito-ly4-wrap-v1648, body.kcal74-date-mode .krito-ly4-box-v1648, body.kcal74-date-mode .krito-ly4-strip-v1648, body.kcal74-date-mode [class*="krito-ly4-"]{display:none !important;}',
    'body.kcal74-date-mode tr.krito-lyonly-row-v1660{display:none !important;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1674PureCalCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  function normUp74(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function fmtQ74(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI74(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtIsoNice74(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? (m[3] + ' ' + (SHORT_MON[parseInt(m[2], 10)] || m[2]) + ' ' + m[1]) : (iso || '');
  }
  function shiftIsoYear74(iso, delta) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return '';
    var y = parseInt(m[1], 10) + delta, mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    var maxD = new Date(y, mo, 0).getDate();
    return y + '-' + pad2(mo) + '-' + pad2(Math.min(d, maxD));
  }
  function growthBadge74(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }

  function getActiveMgrRenameMap74() {
    var map = {};
    try {
      var mixBtn = document.getElementById('kritoMixMgrBtnV1663');
      var btnOn = mixBtn ? mixBtn.classList.contains('is-on') : null;
      var raw = JSON.parse(localStorage.getItem(LS_MGR_KEY) || 'null');
      if (!raw || !Array.isArray(raw.rules) || raw.rules.length === 0) return map;
      if (btnOn === false || (btnOn === null && !raw.isDefaultOn)) return map;
      raw.rules.forEach(function(r) {
        if (!r || !r.target || !r.source) return;
        var disp = String(r.display || (r.target + ' / ' + r.source)).trim();
        map[normUp74(r.target)] = normUp74(disp);
        map[normUp74(r.source)] = normUp74(disp);
        map[normUp74(disp)] = normUp74(disp);
      });
    } catch (e) {}
    return map;
  }

  function sumRangeFull74(fromIso, toIso) {
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, byParty: {}, byMgr: {} };
    if (!fromIso || !toIso) return out;
    if (fromIso > toIso) { var t = fromIso; fromIso = toIso; toIso = t; }

    var bucket = (typeof getActiveDatasetBucket === 'function') ? getActiveDatasetBucket() : {};
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : 'ARROW';
    var bp = bucket[br] || {};
    var mgrRename = getActiveMgrRenameMap74();
    var startM = fromIso.slice(0, 7), endM = toIso.slice(0, 7);

    Object.keys(bp).forEach(function(pk) {
      if (pk.indexOf('FULL_FY::') === 0) return;
      var m = pk.match(/^([A-Z]{3})-(\d{4})$/);
      if (!m) return;
      var ym = m[2] + '-' + pad2(MON_NUM[m[1]] || 0);
      if (ym < startM || ym > endM) return;

      var pObj = bp[pk];
      if (!pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return;
      var pDict = pObj.daily.p || [];
      var cDict = pObj.daily.c || [];

      for (var i = 0; i < pObj.daily.r.length; i++) {
        var row = pObj.daily.r[i];
        var iso = String(row[0] || '');
        if (!iso || iso < fromIso || iso > toIso || iso === '9999-99-99') continue;
        var entries = Array.isArray(row[6]) ? row[6] : [];
        for (var j = 0; j < entries.length; j++) {
          var pe = entries[j];
          var pName = normUp74(pDict[pe[0]] || 'UNKNOWN');
          var rawMgr = normUp74(cDict[pe[1]] || 'UNASSIGNED');
          var cName = mgrRename[rawMgr] || rawMgr;
          var q = Number(pe[2]) || 0, n = Number(pe[3]) || 0, mr = Number(pe[4]) || 0, d = Number(pe[5]) || 0;

          out.qty += q; out.net += n; out.mrp += mr; out.disc += d;
          if (!out.byParty[pName]) out.byParty[pName] = { qty: 0, net: 0, mrp: 0, disc: 0 };
          out.byParty[pName].qty += q; out.byParty[pName].net += n; out.byParty[pName].mrp += mr; out.byParty[pName].disc += d;

          if (!out.byMgr[cName]) out.byMgr[cName] = { qty: 0, net: 0, mrp: 0, disc: 0, parties: new Set() };
          out.byMgr[cName].qty += q; out.byMgr[cName].net += n; out.byMgr[cName].mrp += mr; out.byMgr[cName].disc += d;
          if (q !== 0 || n !== 0) out.byMgr[cName].parties.add(pName);
        }
      }
    });
    return out;
  }

  function applyPureDateRangeMode74() {
    var CAL = window._kritoCalStateV1671;
    var isOn = !!(CAL && CAL.active && CAL.fromIso && CAL.toIso);
    document.body.classList.toggle('kcal74-date-mode', isOn);

    if (window._kritoCalStateV1648) {
      window._kritoCalStateV1648.active = isOn;
      if (isOn) { window._kritoCalStateV1648.fromIso = CAL.fromIso; window._kritoCalStateV1648.toIso = CAL.toIso; }
    }
    if (!isOn) return;

    var rangeLbl = (CAL.fromIso === CAL.toIso) ? fmtIsoNice74(CAL.fromIso) : (fmtIsoNice74(CAL.fromIso) + ' – ' + fmtIsoNice74(CAL.toIso));
    var lyFrom = shiftIsoYear74(CAL.fromIso, -1);
    var lyTo   = shiftIsoYear74(CAL.toIso, -1);
    var lyLbl  = (lyFrom === lyTo) ? fmtIsoNice74(lyFrom) : (fmtIsoNice74(lyFrom) + ' – ' + fmtIsoNice74(lyTo));

    var calBtn = document.getElementById('kritoUnifiedCalBtnV1671');
    if (calBtn) {
      var pureBtnHtml = '<span>📅 ' + rangeLbl + ' ▾</span>';
      if (calBtn.innerHTML !== pureBtnHtml) calBtn.innerHTML = pureBtnHtml;
    }

    var grandCard = document.querySelector('.grand-card');
    if (grandCard) {
      var spans = grandCard.querySelectorAll('span');
      for (var s = 0; s < spans.length; s++) {
        var spEl = spans[s];
        if (spEl.children.length > 0) continue;
        var tx = String(spEl.textContent || '').trim();
        if (/^🗓️\s*[A-Z]{3}-\d{4}$|^📅\s*FULL FY/i.test(tx)) {
          spEl.textContent = '📆 ' + rangeLbl;
        } else if (/^vs LY:/i.test(tx)) {
          spEl.textContent = 'vs LY: ' + lyLbl;
        }
      }
    }

    var cur = sumRangeFull74(CAL.fromIso, CAL.toIso);
    var ly  = sumRangeFull74(lyFrom, lyTo);

    function enforceTableDateRange74(tbl, isStore) {
      if (!tbl) return;
      var theadRow = tbl.querySelector('thead tr');
      var tbody = tbl.querySelector('tbody');
      if (!theadRow || !tbody) return;

      var ths = Array.from(theadRow.children);
      var pIdx = -1, stIdx = -1, qIdx = -1, vIdx = -1, lqIdx = -1, qgIdx = -1, lvIdx = -1, vgIdx = -1, mIdx = -1, dIdx = -1;
      for (var c = 0; c < ths.length; c++) {
        var raw = (ths[c].getAttribute('data-orig-title-v1626') || ths[c].getAttribute('data-orig-title-v1624') || ths[c].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
        if (raw.indexOf('PARTY / STORE') !== -1) pIdx = c;
        else if (raw === 'STORES') stIdx = c;
        else if (raw.indexOf('LY QTY') === 0) {
          lqIdx = c;
          var tNode = ths[c].firstChild;
          if (tNode && tNode.nodeType === 3 && tNode.textContent.indexOf('(') !== -1) {
            tNode.textContent = 'LY Qty (Date) ';
          }
        }
        else if (raw.indexOf('QTY GROWTH') !== -1) qgIdx = c;
        else if (raw.indexOf('LY ') === 0 && raw.indexOf('QTY') === -1) lvIdx = c;
        else if (raw.indexOf('VAL GROWTH') !== -1) vgIdx = c;
        else if (raw === 'QTY') qIdx = c;
        else if (raw === 'MRP') mIdx = c;
        else if (raw.indexOf('DIS %') !== -1) dIdx = c;
        else if (raw.indexOf('VALUE') !== -1 && raw.indexOf('LY ') !== 0 && raw.indexOf('BA ') !== 0 && raw.indexOf('GROWTH') === -1) vIdx = c;
      }

      function writeCells(tr, cR, lR, isTot) {
        var dp = cR.mrp > 0 ? ((cR.disc / cR.mrp) * 100).toFixed(2) + '%' : '0.00%';
        if (stIdx >= 0 && tr.children[stIdx] && !isTot && cR.parties) tr.children[stIdx].textContent = String(cR.parties.size);
        if (qIdx >= 0 && tr.children[qIdx]) {
          var qH = '<b>' + fmtQ74(cR.qty) + '</b>';
          if (tr.children[qIdx].innerHTML !== qH) tr.children[qIdx].innerHTML = qH;
        }
        if (vIdx >= 0 && tr.children[vIdx]) {
          var vH = '<b style="color:#0284c7;">' + fmtI74(cR.net) + '</b>';
          if (tr.children[vIdx].innerHTML !== vH) tr.children[vIdx].innerHTML = vH;
        }
        if (lqIdx >= 0 && tr.children[lqIdx]) {
          var lqH = isTot ? ('<b>' + fmtQ74(lR.qty) + '</b>') : fmtQ74(lR.qty);
          if (tr.children[lqIdx].innerHTML !== lqH) tr.children[lqIdx].innerHTML = lqH;
        }
        if (qgIdx >= 0 && tr.children[qgIdx]) {
          var qgH = growthBadge74(cR.qty, lR.qty);
          if (tr.children[qgIdx].innerHTML !== qgH) tr.children[qgIdx].innerHTML = qgH;
        }
        if (lvIdx >= 0 && tr.children[lvIdx]) {
          var lvH = isTot ? ('<b>' + fmtI74(lR.net) + '</b>') : fmtI74(lR.net);
          if (tr.children[lvIdx].innerHTML !== lvH) tr.children[lvIdx].innerHTML = lvH;
        }
        if (vgIdx >= 0 && tr.children[vgIdx]) {
          var vgH = growthBadge74(cR.net, lR.net);
          if (tr.children[vgIdx].innerHTML !== vgH) tr.children[vgIdx].innerHTML = vgH;
        }
        if (mIdx >= 0 && tr.children[mIdx]) {
          var mH = isTot ? ('<b>' + fmtI74(cR.mrp) + '</b>') : fmtI74(cR.mrp);
          if (tr.children[mIdx].innerHTML !== mH) tr.children[mIdx].innerHTML = mH;
        }
        if (dIdx >= 0 && tr.children[dIdx]) {
          var dH = isTot ? ('<b>' + dp + '</b>') : dp;
          if (tr.children[dIdx].innerHTML !== dH) tr.children[dIdx].innerHTML = dH;
        }
      }

      var rows = Array.from(tbody.children);
      for (var i = 0; i < rows.length; i++) {
        var tr = rows[i];
        if (!tr || tr.tagName !== 'TR') continue;
        if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-lyonly-row-v1660')) continue;
        if (tr.classList.contains('total-row')) { writeCells(tr, cur, ly, true); continue; }

        var ent = '';
        if (isStore && pIdx >= 0 && tr.children[pIdx]) {
          var b = tr.children[pIdx].querySelector('b');
          ent = normUp74(b ? b.textContent : tr.children[pIdx].textContent);
        } else if (!isStore && tr.children[0]) {
          ent = normUp74((tr.children[0].textContent || '').replace(/LY ONLY/gi, ''));
        }
        var cR = isStore ? (cur.byParty[ent] || { qty:0, net:0, mrp:0, disc:0 }) : (cur.byMgr[ent] || { qty:0, net:0, mrp:0, disc:0, parties: new Set() });
        var lR = isStore ? (ly.byParty[ent]  || { qty:0, net:0, mrp:0, disc:0 }) : (ly.byMgr[ent]  || { qty:0, net:0, mrp:0, disc:0 });
        writeCells(tr, cR, lR, false);
      }

      var tf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
      if (tf && tf.children[0]) writeCells(tf.children[0], cur, ly, true);
    }

    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (bar) {
      var mCard = bar.parentElement;
      while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
      if (mCard) enforceTableDateRange74(mCard.querySelector('table'), false);
    }
    var sTb = document.getElementById('liveStoreTbody');
    if (sTb) enforceTableDateRange74(sTb.closest('table'), true);
  }

  ['renderApp', 'updateStoreTableBodyOnly'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1674) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(applyPureDateRangeMode74, 180);
        setTimeout(applyPureDateRangeMode74, 550);
        return res;
      };
      window[fn]._v1674 = true;
    }
  });

  window.addEventListener('click', function(ev) {
    if (ev.target && ev.target.closest && (ev.target.closest('[data-cal71-act="APPLY"]') || ev.target.closest('[data-cal71-act="FULL_MONTH"]') || ev.target.closest('#kritoCalClearBannerBtnV1671'))) {
      setTimeout(applyPureDateRangeMode74, 180);
      setTimeout(applyPureDateRangeMode74, 600);
    }
  }, true);

  setInterval(applyPureDateRangeMode74, 900);

})();

/* ===== BLOCK S057_addMultiTickFyAndMonthInCalendarV1675 ===== */
(function addMultiTickFyAndMonthInCalendarV1675() {

  if (window._kritoV1675CalMultiTickInstalled) return;
  window._kritoV1675CalMultiTickInstalled = true;

  var sp = new URLSearchParams(window.location.search || '');
  if (sp.get('ba') === '1' || sp.has('ba_unit') || sp.has('unit_name')) return;

  var MON_NUM    = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  var LS_MGR_KEY = 'krito_mgr_merge_v1663';

  var css = [
    '.kcal75-chk{width:14px;height:14px;margin:0 6px 0 0;cursor:pointer;accent-color:#10b981;flex-shrink:0;vertical-align:middle;}',
    '.kcal71-list-btn.is-ticked{border-color:#10b981 !important;background:#ecfdf5 !important;color:#065f46 !important;}',
    '.kcal71-list-btn.is-on.is-ticked{background:linear-gradient(135deg,#059669,#0284c7) !important;color:#ffffff !important;border-color:#047857 !important;}',
    'body.kcal75-multi-mode .krito-ly4-wrap-v1648, body.kcal75-multi-mode .krito-ly4-box-v1648, body.kcal75-multi-mode .krito-ly4-strip-v1648, body.kcal75-multi-mode [class*="krito-ly4-"]{display:none !important;}',
    'body.kcal75-multi-mode tr.krito-lyonly-row-v1660{display:none !important;}',
    'tr.kcal75-zero-hidden{display:none !important;}'
  ].join('\n');
  var stEl = document.createElement('style');
  stEl.id = 'kritoV1675MultiCss';
  stEl.textContent = css;
  document.head.appendChild(stEl);

  function esc75(s) {
    if (typeof escHtml === 'function') return escHtml(s);
    return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }
  function normUp75(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
  function fmtQ75(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function fmtI75(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
  function growthBadge75(cy, ly) {
    var c = Number(cy) || 0, l = Number(ly) || 0;
    if (l <= 0 && c > 0) return '<span class="gr-new">★ NEW</span>';
    if (l <= 0 && c <= 0) return '<span class="gr-flat">0.0%</span>';
    var p = ((c - l) / Math.abs(l)) * 100;
    return '<span class="' + (p >= 0 ? 'gr-pos' : 'gr-neg') + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
  }
  function monthToFy75(mKey) {
    var m = String(mKey || '').match(/^([A-Z]{3})-(\d{4})$/);
    if (!m) return '';
    var y = parseInt(m[2], 10);
    var sy = (m[1] === 'JAN' || m[1] === 'FEB' || m[1] === 'MAR') ? (y - 1) : y;
    return sy + '-' + pad2((sy + 1) % 100);
  }
  function shiftMonthYear75(mKey, delta) {
    var m = String(mKey || '').match(/^([A-Z]{3})-(\d{4})$/);
    return m ? (m[1] + '-' + (parseInt(m[2], 10) + delta)) : '';
  }
  function sortMonthsDesc75(arr) {
    return (arr || []).slice().sort(function(a, b) {
      var ma = String(a).match(/^([A-Z]{3})-(\d{4})$/), mb = String(b).match(/^([A-Z]{3})-(\d{4})$/);
      var ka = ma ? (parseInt(ma[2], 10) * 100 + (MON_NUM[ma[1]] || 0)) : 0;
      var kb = mb ? (parseInt(mb[2], 10) * 100 + (MON_NUM[mb[1]] || 0)) : 0;
      return kb - ka;
    });
  }

  function getBrandPeriods75() {
    var bucket = (typeof getActiveDatasetBucket === 'function') ? getActiveDatasetBucket() : {};
    var br = (typeof ACTIVE_BRAND !== 'undefined') ? ACTIVE_BRAND : 'ARROW';
    return bucket[br] || {};
  }

  function getMonthsForFyInDataset75(fyKey) {
    var bp = getBrandPeriods75();
    var list = [];
    Object.keys(bp).forEach(function(pk) {
      if (/^[A-Z]{3}-\d{4}$/.test(pk) && monthToFy75(pk) === fyKey) list.push(pk);
    });
    return sortMonthsDesc75(list);
  }

  function getActiveMgrRenameMap75() {
    var map = {};
    try {
      var mixBtn = document.getElementById('kritoMixMgrBtnV1663');
      var btnOn = mixBtn ? mixBtn.classList.contains('is-on') : null;
      var raw = JSON.parse(localStorage.getItem(LS_MGR_KEY) || 'null');
      if (!raw || !Array.isArray(raw.rules) || raw.rules.length === 0) return map;
      if (btnOn === false || (btnOn === null && !raw.isDefaultOn)) return map;
      raw.rules.forEach(function(r) {
        if (!r || !r.target || !r.source) return;
        var disp = String(r.display || (r.target + ' / ' + r.source)).trim();
        map[normUp75(r.target)] = normUp75(disp);
        map[normUp75(r.source)] = normUp75(disp);
        map[normUp75(disp)] = normUp75(disp);
      });
    } catch (e) {}
    return map;
  }

  var MULTI75 = {
    active: false,
    months: [],
    draftSet: new Set()
  };
  window._kritoMultiCalStateV1675 = MULTI75;

  function aggregateMonthsList75(monthKeys) {
    var bp = getBrandPeriods75();
    var mgrRename = getActiveMgrRenameMap75();
    var out = { qty: 0, net: 0, mrp: 0, disc: 0, byParty: {}, byMgr: {} };

    for (var i = 0; i < monthKeys.length; i++) {
      var pObj = bp[monthKeys[i]];
      if (!pObj) continue;

      if (Array.isArray(pObj.stores) && pObj.stores.length > 0) {
        for (var s = 0; s < pObj.stores.length; s++) {
          var st = pObj.stores[s];
          if (!st || !st.party) continue;
          var pName = normUp75(st.party);
          var rawM  = normUp75(st.manager || 'Unassigned');
          var mName = mgrRename[rawM] || rawM;
          var q = Number(st.qty) || 0, n = Number(st.net) || 0, mr = Number(st.mrp) || 0, d = Number(st.disc) || 0;

          out.qty += q; out.net += n; out.mrp += mr; out.disc += d;
          if (!out.byParty[pName]) out.byParty[pName] = { qty: 0, net: 0, mrp: 0, disc: 0 };
          out.byParty[pName].qty += q; out.byParty[pName].net += n; out.byParty[pName].mrp += mr; out.byParty[pName].disc += d;

          if (!out.byMgr[mName]) out.byMgr[mName] = { qty: 0, net: 0, mrp: 0, disc: 0, parties: new Set() };
          out.byMgr[mName].qty += q; out.byMgr[mName].net += n; out.byMgr[mName].mrp += mr; out.byMgr[mName].disc += d;
          if (q !== 0 || n !== 0) out.byMgr[mName].parties.add(pName);
        }
      } else if (pObj.grandTotal) {
        out.qty  += Number(pObj.grandTotal.qty) || 0;
        out.net  += Number(pObj.grandTotal.net) || 0;
        out.mrp  += Number(pObj.grandTotal.mrp) || 0;
        out.disc += Number(pObj.grandTotal.disc) || 0;
      }
    }
    return out;
  }

  function formatSelectionLabel75(monthsArr) {
    if (!monthsArr || monthsArr.length === 0) return '';
    if (monthsArr.length <= 3) return monthsArr.join(', ');
    return monthsArr.length + ' Months (' + monthsArr[monthsArr.length - 1] + ' … ' + monthsArr[0] + ')';
  }

  function injectMultiCheckboxesInCalendar75() {
    var root = document.getElementById('kritoCalModalRootV1671');
    if (!root || !root.classList.contains('is-open')) return;

    var fyBtns = root.querySelectorAll('[data-cal71-fy]');
    for (var i = 0; i < fyBtns.length; i++) {
      var btn = fyBtns[i];
      var fyKey = btn.getAttribute('data-cal71-fy') || '';
      var fyMs = getMonthsForFyInDataset75(fyKey);
      var tickedCnt = fyMs.filter(function(m) { return MULTI75.draftSet.has(m); }).length;
      var allTicked = (fyMs.length > 0 && tickedCnt === fyMs.length);
      var someTicked = (tickedCnt > 0 && tickedCnt < fyMs.length);

      var chk = btn.querySelector('input.kcal75-chk');
      if (!chk) {
        chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.className = 'kcal75-chk';
        chk.setAttribute('data-cal75-fychk', fyKey);
        chk.title = 'Tick to select/unselect all months of FY ' + fyKey;
        btn.insertBefore(chk, btn.firstChild);
      }
      chk.checked = allTicked;
      chk.indeterminate = someTicked;
      btn.classList.toggle('is-ticked', allTicked || someTicked);
    }

    var monBtns = root.querySelectorAll('[data-cal71-mon]');
    for (var j = 0; j < monBtns.length; j++) {
      var mBtn = monBtns[j];
      var mKey = mBtn.getAttribute('data-cal71-mon') || '';
      var isT = MULTI75.draftSet.has(mKey);

      var mChk = mBtn.querySelector('input.kcal75-chk');
      if (!mChk) {
        mChk = document.createElement('input');
        mChk.type = 'checkbox';
        mChk.className = 'kcal75-chk';
        mChk.setAttribute('data-cal75-monchk', mKey);
        mChk.title = 'Tick to include ' + mKey + ' in multi-month view';
        mBtn.insertBefore(mChk, mBtn.firstChild);
      }
      mChk.checked = isT;
      mBtn.classList.toggle('is-ticked', isT);
    }

    if (MULTI75.draftSet.size > 0) {
      var selArr = sortMonthsDesc75(Array.from(MULTI75.draftSet));
      var lyArr  = selArr.map(function(m) { return shiftMonthYear75(m, -1); }).filter(Boolean);
      var cur = aggregateMonthsList75(selArr);
      var ly  = aggregateMonthsList75(lyArr);

      var footLeft = root.querySelector('.kcal71-foot > div:first-child');
      if (footLeft) {
        footLeft.innerHTML =
          '<b>☑️ Multi-Selected (' + esc75(formatSelectionLabel75(selArr)) + '):</b> ' +
          '<span style="color:#047857;font-weight:900;">' + fmtQ75(cur.qty) + ' Qty</span> • ' +
          '<span style="color:#0369a1;font-weight:900;">' + fmtI75(cur.net) + '</span>' +
          ' | <span style="color:#475569;">LY: ' + fmtQ75(ly.qty) + ' Qty (' + fmtI75(ly.net) + ')</span>';
      }
      var applyBtn = root.querySelector('[data-cal71-act="APPLY"]');
      if (applyBtn) {
        applyBtn.textContent = '✅ Apply (' + selArr.length + ' Month' + (selArr.length > 1 ? 's' : '') + ')';
      }
    }
  }

  function applyMultiMonthDataToDashboard75() {
    var oldBanner = document.getElementById('kritoMultiCalStripV1675');
    if (!MULTI75.active || MULTI75.months.length === 0) {
      document.body.classList.remove('kcal75-multi-mode');
      if (oldBanner) oldBanner.remove();
      Array.from(document.querySelectorAll('tr.kcal75-zero-hidden')).forEach(function(tr) { tr.classList.remove('kcal75-zero-hidden'); });
      return;
    }

    document.body.classList.add('kcal75-multi-mode');
    if (window._kritoCalStateV1648) window._kritoCalStateV1648.active = true;

    var selArr = MULTI75.months;
    var lyArr  = selArr.map(function(m) { return shiftMonthYear75(m, -1); }).filter(Boolean);
    var cur = aggregateMonthsList75(selArr);
    var ly  = aggregateMonthsList75(lyArr);
    var lbl = formatSelectionLabel75(selArr);
    var lyLbl = formatSelectionLabel75(lyArr);
    var disPct = cur.mrp > 0 ? ((cur.disc / cur.mrp) * 100).toFixed(2) : '0.00';

    var calBtn = document.getElementById('kritoUnifiedCalBtnV1671');
    if (calBtn) {
      calBtn.classList.add('has-date');
      var btnHtml = '<span>☑️ ' + esc75(lbl) + ' ▾</span>';
      if (calBtn.innerHTML !== btnHtml) calBtn.innerHTML = btnHtml;
    }

    var grandCard = document.querySelector('.grand-card');
    if (grandCard) {
      var spans = grandCard.querySelectorAll('span');
      for (var s = 0; s < spans.length; s++) {
        var spEl = spans[s];
        if (spEl.children.length > 0) continue;
        var tx = String(spEl.textContent || '').trim();
        if (/^🗓️\s*[A-Z]{3}-\d{4}$|^📅\s*FULL FY|^📆/i.test(tx)) spEl.textContent = '☑️ ' + lbl;
        else if (/^vs LY:/i.test(tx)) spEl.textContent = 'vs LY: ' + lyLbl;
      }

      var kpiGrid = grandCard.querySelector('.kpi-grid');
      if (kpiGrid) {
        if (!oldBanner || !grandCard.contains(oldBanner)) {
          if (oldBanner) oldBanner.remove();
          oldBanner = document.createElement('div');
          oldBanner.id = 'kritoMultiCalStripV1675';
          oldBanner.style.cssText = 'background:linear-gradient(90deg,rgba(5,150,105,0.38),rgba(2,132,199,0.34));border:1.5px solid #34d399;border-radius:10px;padding:8px 12px;margin-top:10px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;color:#fff;font-size:12px;font-weight:800;';
          kpiGrid.insertAdjacentElement('beforebegin', oldBanner);
        }
        oldBanner.innerHTML =
          '<span>☑️ Multi-Month Active: <b style="color:#6ee7b7;">' + esc75(lbl) + '</b> <span style="color:#cbd5e1;">(vs LY: ' + esc75(lyLbl) + ')</span></span>' +
          '<button type="button" id="kritoMultiCalClearBtnV1675" style="background:#ef4444;color:#fff;border:none;padding:4px 11px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;">✖ Clear Multi-Select</button>';

        var boxes = kpiGrid.querySelectorAll('.kpi-box');
        var specs = [
          { v: fmtQ75(cur.qty), ly: fmtQ75(ly.qty), gr: growthBadge75(cur.qty, ly.qty) },
          { v: fmtI75(cur.net), ly: fmtI75(ly.net), gr: growthBadge75(cur.net, ly.net) },
          { v: fmtI75(cur.mrp), ly: fmtI75(ly.mrp), gr: growthBadge75(cur.mrp, ly.mrp) },
          { v: fmtI75(cur.disc) + ' <span style="font-size:12px;">(' + disPct + '%)</span>', ly: fmtI75(ly.disc), gr: growthBadge75(cur.disc, ly.disc) }
        ];
        for (var bi = 0; bi < boxes.length && bi < specs.length; bi++) {
          var vMain = boxes[bi].querySelector('.kpi-val');
          var vSm   = boxes[bi].querySelector('.kpi-val-sm');
          if (vMain && vMain.innerHTML !== specs[bi].v) vMain.innerHTML = specs[bi].v;
          if (vSm && vSm.innerHTML !== specs[bi].v) vSm.innerHTML = specs[bi].v;
          var subs = boxes[bi].querySelectorAll('.kpi-sub');
          var subH = '<span>LY: ' + specs[bi].ly + '</span> ' + specs[bi].gr;
          for (var si = 0; si < subs.length; si++) {
            if (subs[si].innerHTML !== subH) subs[si].innerHTML = subH;
          }
        }
      }
    }

    function patchTable75(tbl, isStore) {
      if (!tbl) return;
      var theadRow = tbl.querySelector('thead tr');
      var tbody = tbl.querySelector('tbody');
      if (!theadRow || !tbody) return;

      var ths = Array.from(theadRow.children);
      var pIdx = -1, stIdx = -1, qIdx = -1, vIdx = -1, lqIdx = -1, qgIdx = -1, lvIdx = -1, vgIdx = -1, mIdx = -1, dIdx = -1;
      for (var c = 0; c < ths.length; c++) {
        var raw = (ths[c].getAttribute('data-orig-title-v1626') || ths[c].getAttribute('data-orig-title-v1624') || ths[c].textContent || '').replace(/❄️|Frozen|Freeze/g, '').trim().toUpperCase();
        if (raw.indexOf('PARTY / STORE') !== -1) pIdx = c;
        else if (raw === 'STORES') stIdx = c;
        else if (raw.indexOf('LY QTY') === 0) {
          lqIdx = c;
          var tn = ths[c].firstChild;
          if (tn && tn.nodeType === 3 && tn.textContent.indexOf('(') !== -1) tn.textContent = 'LY Qty (Multi) ';
        }
        else if (raw.indexOf('QTY GROWTH') !== -1) qgIdx = c;
        else if (raw.indexOf('LY ') === 0 && raw.indexOf('QTY') === -1) lvIdx = c;
        else if (raw.indexOf('VAL GROWTH') !== -1) vgIdx = c;
        else if (raw === 'QTY') qIdx = c;
        else if (raw === 'MRP') mIdx = c;
        else if (raw.indexOf('DIS %') !== -1) dIdx = c;
        else if (raw.indexOf('VALUE') !== -1 && raw.indexOf('LY ') !== 0 && raw.indexOf('BA ') !== 0 && raw.indexOf('GROWTH') === -1) vIdx = c;
      }

      function setCells(tr, cR, lR, isTot) {
        var dp = cR.mrp > 0 ? ((cR.disc / cR.mrp) * 100).toFixed(2) + '%' : '0.00%';
        if (stIdx >= 0 && tr.children[stIdx] && !isTot && cR.parties) tr.children[stIdx].textContent = String(cR.parties.size);
        if (qIdx >= 0 && tr.children[qIdx]) { var qH = '<b>' + fmtQ75(cR.qty) + '</b>'; if (tr.children[qIdx].innerHTML !== qH) tr.children[qIdx].innerHTML = qH; }
        if (vIdx >= 0 && tr.children[vIdx]) { var vH = '<b style="color:#0284c7;">' + fmtI75(cR.net) + '</b>'; if (tr.children[vIdx].innerHTML !== vH) tr.children[vIdx].innerHTML = vH; }
        if (lqIdx >= 0 && tr.children[lqIdx]) { var lqH = isTot ? ('<b>' + fmtQ75(lR.qty) + '</b>') : fmtQ75(lR.qty); if (tr.children[lqIdx].innerHTML !== lqH) tr.children[lqIdx].innerHTML = lqH; }
        if (qgIdx >= 0 && tr.children[qgIdx]) { var qgH = growthBadge75(cR.qty, lR.qty); if (tr.children[qgIdx].innerHTML !== qgH) tr.children[qgIdx].innerHTML = qgH; }
        if (lvIdx >= 0 && tr.children[lvIdx]) { var lvH = isTot ? ('<b>' + fmtI75(lR.net) + '</b>') : fmtI75(lR.net); if (tr.children[lvIdx].innerHTML !== lvH) tr.children[lvIdx].innerHTML = lvH; }
        if (vgIdx >= 0 && tr.children[vgIdx]) { var vgH = growthBadge75(cR.net, lR.net); if (tr.children[vgIdx].innerHTML !== vgH) tr.children[vgIdx].innerHTML = vgH; }
        if (mIdx >= 0 && tr.children[mIdx]) { var mH = isTot ? ('<b>' + fmtI75(cR.mrp) + '</b>') : fmtI75(cR.mrp); if (tr.children[mIdx].innerHTML !== mH) tr.children[mIdx].innerHTML = mH; }
        if (dIdx >= 0 && tr.children[dIdx]) { var dH = isTot ? ('<b>' + dp + '</b>') : dp; if (tr.children[dIdx].innerHTML !== dH) tr.children[dIdx].innerHTML = dH; }
      }

      var rows = Array.from(tbody.children);
      for (var i = 0; i < rows.length; i++) {
        var tr = rows[i];
        if (!tr || tr.tagName !== 'TR') continue;
        if (tr.classList.contains('krito-type-subrow-v1631') || tr.classList.contains('expand-drawer-row') || tr.classList.contains('krito-lyonly-row-v1660')) continue;
        if (tr.classList.contains('total-row')) { setCells(tr, cur, ly, true); continue; }

        var ent = '';
        if (isStore && pIdx >= 0 && tr.children[pIdx]) {
          var b = tr.children[pIdx].querySelector('b');
          ent = normUp75(b ? b.textContent : tr.children[pIdx].textContent);
        } else if (!isStore && tr.children[0]) {
          ent = normUp75((tr.children[0].textContent || '').replace(/LY ONLY/gi, ''));
        }
        var cR = isStore ? (cur.byParty[ent] || { qty:0, net:0, mrp:0, disc:0 }) : (cur.byMgr[ent] || { qty:0, net:0, mrp:0, disc:0, parties: new Set() });
        var lR = isStore ? (ly.byParty[ent]  || { qty:0, net:0, mrp:0, disc:0 }) : (ly.byMgr[ent]  || { qty:0, net:0, mrp:0, disc:0 });

        if (isStore && cR.qty === 0 && cR.net === 0 && lR.qty === 0 && lR.net === 0) {
          tr.classList.add('kcal75-zero-hidden');
        } else {
          tr.classList.remove('kcal75-zero-hidden');
          setCells(tr, cR, lR, false);
        }
      }

      var tf = tbl.querySelector('tfoot.krito-top-total-tfoot-v1639');
      if (tf && tf.children[0]) setCells(tf.children[0], cur, ly, true);
    }

    var bar = document.getElementById('kritoMultiTypeBtnBarV1631');
    if (bar) {
      var mCard = bar.parentElement;
      while (mCard && mCard.parentElement && !mCard.querySelector('table')) mCard = mCard.parentElement;
      if (mCard) patchTable75(mCard.querySelector('table'), false);
    }
    var sTb = document.getElementById('liveStoreTbody');
    if (sTb) patchTable75(sTb.closest('table'), true);
  }

  function clearMultiAndRedraw75() {
    MULTI75.active = false;
    MULTI75.months = [];
    MULTI75.draftSet.clear();
    if (window._kritoCalStateV1648) window._kritoCalStateV1648.active = false;
    if (typeof window.renderApp === 'function') window.renderApp();
  }

  window.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest('#kritoUnifiedCalBtnV1671')) {
      MULTI75.draftSet = new Set(MULTI75.active ? MULTI75.months : []);
      setTimeout(injectMultiCheckboxesInCalendar75, 30);
      return;
    }

    if (t.closest('#kritoMultiCalClearBtnV1675')) {
      ev.preventDefault(); ev.stopPropagation();
      clearMultiAndRedraw75();
      return;
    }

    if (t.classList && t.classList.contains('kcal75-chk')) {
      ev.stopPropagation();
      var fyK = t.getAttribute('data-cal75-fychk');
      var mK  = t.getAttribute('data-cal75-monchk');
      if (fyK) {
        var fyMs = getMonthsForFyInDataset75(fyK);
        if (t.checked) fyMs.forEach(function(m) { MULTI75.draftSet.add(m); });
        else fyMs.forEach(function(m) { MULTI75.draftSet.delete(m); });
      } else if (mK) {
        if (t.checked) MULTI75.draftSet.add(mK);
        else MULTI75.draftSet.delete(mK);
      }
      if (MULTI75.draftSet.size > 0 && window._kritoCalStateV1671) {
        window._kritoCalStateV1671.draftFrom = '';
        window._kritoCalStateV1671.draftTo = '';
      }
      injectMultiCheckboxesInCalendar75();
      return;
    }

    if (t.closest('[data-cal71-act="APPLY"]')) {
      if (MULTI75.draftSet.size > 0) {
        ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
        var CAL = window._kritoCalStateV1671;
        if (CAL) {
          CAL.open = false; CAL.active = false; CAL.fromIso = ''; CAL.toIso = '';
          CAL.draftFrom = ''; CAL.draftTo = '';
        }
        var root = document.getElementById('kritoCalModalRootV1671');
        if (root) { root.classList.remove('is-open'); root.innerHTML = ''; }

        MULTI75.months = sortMonthsDesc75(Array.from(MULTI75.draftSet));
        MULTI75.active = true;
        if (typeof window.renderApp === 'function') window.renderApp();
        setTimeout(applyMultiMonthDataToDashboard75, 120);
        setTimeout(applyMultiMonthDataToDashboard75, 480);
      } else {
        MULTI75.active = false;
        MULTI75.months = [];
      }
      return;
    }

    if (t.closest('[data-cal71-act="FULL_MONTH"]') || t.closest('[data-cal71-fullfy]')) {
      MULTI75.active = false; MULTI75.months = []; MULTI75.draftSet.clear();
      return;
    }
    if (t.closest('[data-cal71-act="DESELECT"]')) {
      MULTI75.draftSet.clear();
      setTimeout(injectMultiCheckboxesInCalendar75, 30);
    }
  }, true);

  function watchCalModal75() {
    var root = document.getElementById('kritoCalModalRootV1671');
    if (!root || root._v1675Obs) return;
    root._v1675Obs = true;
    var obs = new MutationObserver(function() {
      if (root.classList.contains('is-open')) injectMultiCheckboxesInCalendar75();
    });
    obs.observe(root, { childList: true, attributes: true, attributeFilter: ['class'] });
  }

  watchCalModal75();
  setTimeout(watchCalModal75, 600);

  ['renderApp', 'updateStoreTableBodyOnly'].forEach(function(fn) {
    if (typeof window[fn] === 'function' && !window[fn]._v1675) {
      var orig = window[fn];
      window[fn] = function() {
        var res = orig.apply(this, arguments);
        setTimeout(applyMultiMonthDataToDashboard75, 200);
        return res;
      };
      window[fn]._v1675 = true;
    }
  });

  setInterval(applyMultiMonthDataToDashboard75, 1000);

})();

/* ===== BLOCK S058_fixBaPermissionsCloudSyncDocIdV1677 ===== */
(function fixBaPermissionsCloudSyncDocIdV1677() {

  if (window._kritoV1677BaPermSyncFixInstalled) return;
  window._kritoV1677BaPermSyncFixInstalled = true;

  var BAD_DOC_ID  = '__CFG_BA_PERMS_V1663__';
  var GOOD_DOC_ID = 'CFG_BA_PERMS_V1663';

  function rewritePermUrl77(rawUrl, stripKey) {
    if (typeof rawUrl !== 'string' || rawUrl.indexOf('firestore.googleapis.com') === -1) return rawUrl;
    if (rawUrl.indexOf(BAD_DOC_ID) === -1 && rawUrl.indexOf(encodeURIComponent(BAD_DOC_ID)) === -1) return rawUrl;

    var out = rawUrl
      .split(encodeURIComponent(BAD_DOC_ID)).join(GOOD_DOC_ID)
      .split(BAD_DOC_ID).join(GOOD_DOC_ID);

    try {
      var u = new URL(out);
      u.searchParams.delete('_cb');
      u.searchParams.delete('_t');
      if (stripKey) u.searchParams.delete('key');
      return u.toString();
    } catch (e) {
      return out;
    }
  }

  if (typeof window.fetch === 'function' && !window.fetch._v1677PermSync) {
    var origFetch77 = window.fetch.bind(window);
    window.fetch = async function(input, init) {
      var urlStr = (typeof input === 'string') ? input : (input && input.url ? String(input.url) : '');
      var isPermReq = (
        urlStr.indexOf('firestore.googleapis.com') !== -1 &&
        (urlStr.indexOf(BAD_DOC_ID) !== -1 || urlStr.indexOf(encodeURIComponent(BAD_DOC_ID)) !== -1)
      );

      if (isPermReq) {
        var cleanUrlNoKey = rewritePermUrl77(urlStr, true);
        var nextInit = init ? Object.assign({ cache: 'no-store' }, init) : { cache: 'no-store' };
        var res = await origFetch77(cleanUrlNoKey, nextInit);
        if (res && res.ok) return res;

        var cleanUrlWithKey = rewritePermUrl77(urlStr, false);
        if (cleanUrlWithKey !== cleanUrlNoKey) {
          return await origFetch77(cleanUrlWithKey, nextInit);
        }
        return res;
      }

      return origFetch77(input, init);
    };
    window.fetch._v1677PermSync = true;
  }

})();

/* ===== BLOCK S059_installYearWiseSplitLiveLoaderV1686B ===== */
(function installYearWiseSplitLiveLoaderV1686B() {

    if (window._kritoV1686BYearSplitLoaderInstalled) return;
    window._kritoV1686BYearSplitLoaderInstalled = true;

    var origFetch86 = (typeof window.fetch === 'function') ? window.fetch.bind(window) : null;
    var cachedMergedIso = '';
    var cachedMergedObj = null;
    var cachedMergedJsonStr = '';
    var inflightIso = '';
    var inflightPromise = null;

    function isMainLiveDataGet86(urlStr, method) {
        var m = String(method || 'GET').toUpperCase();
        if (m !== 'GET') return false;
        var clean = String(urlStr || '').split('?')[0].split('#')[0].toLowerCase();
        return clean === 'live_data.json' || clean === './live_data.json' || clean.slice(-15) === '/live_data.json';
    }

    function mergeShardDatasets86(targetDs, shardDs) {
        if (!shardDs || typeof shardDs !== 'object') return;
        Object.keys(shardDs).forEach(function(tKey) {
            var tObj = shardDs[tKey];
            if (!tObj || typeof tObj !== 'object') return;
            if (!targetDs[tKey]) targetDs[tKey] = {};
            Object.keys(tObj).forEach(function(br) {
                var bObj = tObj[br];
                if (!bObj || typeof bObj !== 'object') return;
                if (!targetDs[tKey][br]) targetDs[tKey][br] = {};
                Object.keys(bObj).forEach(function(pk) {
                    targetDs[tKey][br][pk] = bObj[pk];
                });
            });
        });
    }

    async function hydrateSplitManifestObj86(manifest, baseManifestUrl) {
        if (!manifest || typeof manifest !== 'object') return manifest;
        var meta = manifest._kritoSplitV1686;
        if (!meta || !Array.isArray(meta.files) || meta.files.length === 0) {
            if (!manifest.brands && manifest.datasets && manifest.datasets.TERTIARY) {
                manifest.brands = manifest.datasets.TERTIARY;
            }
            return manifest;
        }

        var verKey = String(meta.generatedAtIso || manifest.generatedAtIso || '');
        if (verKey && cachedMergedIso === verKey && cachedMergedObj) {
            return cachedMergedObj;
        }
        if (verKey && inflightIso === verKey && inflightPromise) {
            return await inflightPromise;
        }

        var work = (async function() {
            var baseUrlObj;
            try {
                baseUrlObj = new URL(baseManifestUrl || './live_data.json', window.location.href);
            } catch (e) {
                baseUrlObj = new URL('./live_data.json', window.location.href);
            }

            var mergedDatasets = {};
            if (manifest.datasets && typeof manifest.datasets === 'object') {
                mergeShardDatasets86(mergedDatasets, manifest.datasets);
            }

            var shardPromises = meta.files.map(function(fEntry) {
                if (!fEntry || !fEntry.path) return Promise.resolve(null);
                var shardUrl = new URL(fEntry.path, baseUrlObj);
                shardUrl.searchParams.set('_v', verKey || String(Date.now()));
                return origFetch86(shardUrl.toString(), { cache: 'no-store' })
                    .then(function(r) { return r && r.ok ? r.json() : null; })
                    .catch(function() { return null; });
            });

            var shardResults = await Promise.all(shardPromises);
            for (var i = 0; i < shardResults.length; i++) {
                var sh = shardResults[i];
                if (sh && sh.datasets) mergeShardDatasets86(mergedDatasets, sh.datasets);
            }

            var assembled = Object.assign({}, manifest, {
                datasets: mergedDatasets,
                brands: mergedDatasets.TERTIARY || {},
                _kritoSplitMergedV1686: true
            });

            if (verKey) {
                cachedMergedIso = verKey;
                cachedMergedObj = assembled;
                cachedMergedJsonStr = '';
            }
            return assembled;
        })();

        inflightIso = verKey;
        inflightPromise = work;
        try {
            return await work;
        } finally {
            if (inflightPromise === work) {
                inflightPromise = null;
                inflightIso = '';
            }
        }
    }

    // 1. TRANSPARENT window.fetch INTERCEPTOR (30s refresh, 60s poll, BA Portal & Stock tab)
    if (origFetch86 && !window.fetch._v1686B) {
        window.fetch = async function(input, init) {
            var urlStr = (typeof input === 'string') ? input : (input && input.url ? String(input.url) : '');
            var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();

            if (isMainLiveDataGet86(urlStr, method)) {
                var res = await origFetch86(input, init);
                if (!res || !res.ok) return res;

                var rawTxt = await res.text();
                var parsed = null;
                try { parsed = JSON.parse(rawTxt); } catch (e) {}

                if (!parsed || !parsed._kritoSplitV1686 || !Array.isArray(parsed._kritoSplitV1686.files)) {
                    return new Response(rawTxt, {
                        status: res.status,
                        statusText: res.statusText,
                        headers: { 'Content-Type': 'application/json' }
                    });
                }

                var assembled = await hydrateSplitManifestObj86(parsed, urlStr);
                var verKey = String((parsed._kritoSplitV1686 && parsed._kritoSplitV1686.generatedAtIso) || parsed.generatedAtIso || '');
                var outStr = (verKey && cachedMergedIso === verKey && cachedMergedJsonStr)
                    ? cachedMergedJsonStr
                    : JSON.stringify(assembled);
                if (verKey && cachedMergedIso === verKey && !cachedMergedJsonStr) {
                    cachedMergedJsonStr = outStr;
                }

                return new Response(outStr, {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            return origFetch86(input, init);
        };
        window.fetch._v1686B = true;
    }

    // 2. CATCH EARLY PAGE-LOAD FETCH FROM LINE 2040 IF IT RETURNED THE UNMERGED MANIFEST
    var earlyHydrating = false;

    function checkAndHydrateLivePayloadNow86() {
        if (earlyHydrating) return false;
        if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return false;
        if (!LIVE_PAYLOAD._kritoSplitV1686 || LIVE_PAYLOAD._kritoSplitMergedV1686) return false;

        earlyHydrating = true;
        var manifestCopy = LIVE_PAYLOAD;
        var fCount = (manifestCopy._kritoSplitV1686 && Array.isArray(manifestCopy._kritoSplitV1686.files))
            ? manifestCopy._kritoSplitV1686.files.length
            : 0;
        var appEl = document.getElementById('app');
        if (appEl && (!appEl.querySelector('table') || appEl.textContent.indexOf('Loading') !== -1)) {
            appEl.innerHTML = '<div class="lock-screen">⏳ Loading Full Multi-Year Live Data (' + fCount + ' Year Files)...</div>';
        }

        hydrateSplitManifestObj86(manifestCopy, './live_data.json').then(function(assembled) {
            LIVE_PAYLOAD = assembled;
            if (typeof ACTIVE_MONTH !== 'undefined') ACTIVE_MONTH = '';
            earlyHydrating = false;
            if (typeof window.renderApp === 'function') window.renderApp();
        }).catch(function(err) {
            earlyHydrating = false;
            console.error('[v16.86B] Year-wise split load failed:', err);
        });
        return true;
    }

    if (typeof window.renderApp === 'function' && !window.renderApp._v1686B) {
        var origRender86 = window.renderApp;
        window.renderApp = renderApp = function() {
            if (checkAndHydrateLivePayloadNow86()) return;
            return origRender86.apply(this, arguments);
        };
        window.renderApp._v1686B = true;
    }

    checkAndHydrateLivePayloadNow86();

})();

/* ===== BLOCK S060_fixTillDateAndLyTrendClosingV1687 ===== */
(function fixTillDateAndLyTrendClosingV1687() {

    if (window._kritoV1687TillDateAndLyTrendInstalled) return;
    window._kritoV1687TillDateAndLyTrendInstalled = true;

    var sp87 = new URLSearchParams(window.location.search || '');
    if (sp87.get('ba') === '1' || sp87.has('ba_unit') || sp87.has('unit_name')) return;

    var MON_NUM = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
    var SHORT_MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
    function esc87(s) {
        return String(s == null ? '' : s)
            .split('&').join('&amp;').split('<').join('&lt;')
            .split('>').join('&gt;').split('"').join('&quot;');
    }
    function fmtQ87(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }
    function fmtI87(v) { return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN'); }
    function daysInMonth87(yr, mon1to12) { return new Date(yr, mon1to12, 0).getDate(); }

    function parseMonKey87(pk) {
        var m = String(pk || '').match(/^([A-Z]{3})-(\d{4})$/);
        if (!m || !MON_NUM[m[1]]) return null;
        return { mon3: m[1], monNum: MON_NUM[m[1]], year: parseInt(m[2], 10) };
    }

    function monthToFy87(pk) {
        var p = parseMonKey87(pk);
        if (!p) return '';
        var sy = (p.monNum <= 3) ? (p.year - 1) : p.year;
        return sy + '-' + pad2((sy + 1) % 100);
    }

    function shiftMonthKey87(pk, deltaYears) {
        var p = parseMonKey87(pk);
        if (!p) return '';
        return p.mon3 + '-' + (p.year + deltaYears);
    }

    function shiftFy87(fyStr, deltaYears) {
        var m = String(fyStr || '').match(/^(\d{4})-(\d{2})$/);
        if (!m) return '';
        var sy = parseInt(m[1], 10) + deltaYears;
        return sy + '-' + pad2((sy + 1) % 100);
    }

    function getMonthsForFy87(fyStr) {
        var m = String(fyStr || '').match(/^(\d{4})-(\d{2})$/);
        if (!m) return [];
        var sy = parseInt(m[1], 10);
        return [
            'APR-' + sy, 'MAY-' + sy, 'JUN-' + sy, 'JUL-' + sy, 'AUG-' + sy, 'SEP-' + sy,
            'OCT-' + sy, 'NOV-' + sy, 'DEC-' + sy,
            'JAN-' + (sy + 1), 'FEB-' + (sy + 1), 'MAR-' + (sy + 1)
        ];
    }

    function getCurrentCalYm87() {
        var now = new Date();
        return { year: now.getFullYear(), monNum: now.getMonth() + 1, day: now.getDate() };
    }

    function isMonthClosed87(pk) {
        var p = parseMonKey87(pk);
        if (!p) return false;
        var now = getCurrentCalYm87();
        return (p.year < now.year) || (p.year === now.year && p.monNum < now.monNum);
    }

    function getStrictCutoffDayForMonth87(pk, pObj) {
        var p = parseMonKey87(pk);
        if (!p) return { day: 31, totalDays: 31, isClosed: true };
        var totalDays = daysInMonth87(p.year, p.monNum);
        var closed = isMonthClosed87(pk);
        if (closed) {
            return { day: totalDays, totalDays: totalDays, isClosed: true };
        }

        var ymPrefix = p.year + '-' + pad2(p.monNum) + '-';
        var maxDay = 0;
        if (pObj && pObj.daily && Array.isArray(pObj.daily.r)) {
            var rows = pObj.daily.r;
            for (var i = 0; i < rows.length; i++) {
                var iso = String(rows[i][0] || '');
                if (iso.indexOf(ymPrefix) === 0 && iso.length >= 10) {
                    var dd = parseInt(iso.slice(8, 10), 10);
                    if (dd >= 1 && dd <= totalDays && dd > maxDay) maxDay = dd;
                }
            }
        }
        var now = getCurrentCalYm87();
        var isCurrentMonth = (p.year === now.year && p.monNum === now.monNum);
        var fallbackDay = isCurrentMonth ? Math.min(now.day, totalDays) : totalDays;
        var finalDay = maxDay > 0 ? Math.min(maxDay, totalDays) : Math.max(1, fallbackDay);
        return { day: finalDay, totalDays: totalDays, isClosed: (finalDay >= totalDays) };
    }

    function getBrandDataset87(typeKeyOpt) {
        if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
        var tKey = typeKeyOpt || (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE ? ACTIVE_DATA_TYPE : 'TERTIARY');
        var br = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
        if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tKey] && LIVE_PAYLOAD.datasets[tKey][br]) {
            return LIVE_PAYLOAD.datasets[tKey][br];
        }
        if (tKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br]) {
            return LIVE_PAYLOAD.brands[br];
        }
        return null;
    }

    function getPeriodObj87(pk, typeKeyOpt) {
        var ds = getBrandDataset87(typeKeyOpt);
        return (ds && pk && ds[pk]) ? ds[pk] : null;
    }

    function getActiveFilter87() {
        var clUp = '';
        var pLow = '';
        try {
            if (window._kritoGlobalFilterStateV1637) {
                clUp = String(window._kritoGlobalFilterStateV1637.cluster || '').trim().toUpperCase();
                pLow = String(window._kritoGlobalFilterStateV1637.party || '').trim().toLowerCase();
            }
        } catch (e) {}
        if (!pLow) {
            var pInp = document.querySelector('input[placeholder*="Search Party" i]');
            if (pInp && pInp.value) pLow = pInp.value.trim().toLowerCase();
        }
        return { clusterUp: clUp, partyLow: pLow, hasFilter: !!(clUp || pLow) };
    }

    function pctBadge87(cur, ly, hasLy) {
        if (!hasLy || Number(ly) === 0) {
            return (Number(cur) > 0) ? '<span class="krito-ly4-badge-v1648 is-new">★ NEW</span>' : '<span class="krito-ly4-badge-v1648 is-flat">0.0%</span>';
        }
        var p = ((Number(cur) - Number(ly)) / Math.abs(Number(ly))) * 100;
        if (!isFinite(p)) return '<span class="krito-ly4-badge-v1648 is-flat">0.0%</span>';
        var cls = p >= 0 ? 'is-pos' : 'is-neg';
        return '<span class="krito-ly4-badge-v1648 ' + cls + '">' + (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '%</span>';
    }

    function sumPeriodFull87(pObj, flt) {
        var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
        if (!pObj) return out;
        if (!flt || !flt.hasFilter) {
            var gt = pObj.grandTotal || pObj.summary;
            if (gt && (Number(gt.qty) || Number(gt.net) || Number(gt.mrp))) {
                return {
                    qty: Number(gt.qty) || 0,
                    net: Number(gt.net) || 0,
                    mrp: Number(gt.mrp) || 0,
                    disc: Number(gt.disc) || 0,
                    hasData: true
                };
            }
        }
        if (Array.isArray(pObj.stores)) {
            for (var i = 0; i < pObj.stores.length; i++) {
                var st = pObj.stores[i];
                if (!st) continue;
                var pNm = String(st.party || '').trim();
                var cNm = String(st.manager || 'Unassigned').trim().toUpperCase();
                if (flt && flt.clusterUp && cNm !== flt.clusterUp) continue;
                if (flt && flt.partyLow && pNm.toLowerCase().indexOf(flt.partyLow) === -1) continue;
                out.qty  += Number(st.qty) || 0;
                out.net  += Number(st.net) || 0;
                out.mrp  += Number(st.mrp) || 0;
                out.disc += Number(st.disc) || 0;
                out.hasData = true;
            }
        }
        return out;
    }

    function sumPeriodDailyStrict87(pk, pObj, fromDay, toDay, flt) {
        var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
        var p = parseMonKey87(pk);
        if (!p || !pObj || !pObj.daily || !Array.isArray(pObj.daily.r)) return out;
        var ymPrefix = p.year + '-' + pad2(p.monNum) + '-';
        var pList = pObj.daily.p || [];
        var cList = pObj.daily.c || [];
        var rows = pObj.daily.r;

        for (var i = 0; i < rows.length; i++) {
            var dr = rows[i];
            var iso = String(dr[0] || '');
            if (iso.indexOf(ymPrefix) !== 0 || iso.length < 10) continue;
            var dNum = parseInt(iso.slice(8, 10), 10);
            if (dNum < fromDay || dNum > toDay) continue;

            var ents = Array.isArray(dr[6]) ? dr[6] : [];
            if (!flt || !flt.hasFilter) {
                out.qty += Number(dr[2]) || 0; out.net += Number(dr[3]) || 0;
                out.mrp += Number(dr[4]) || 0; out.disc += Number(dr[5]) || 0;
                out.hasData = true;
                continue;
            }
            for (var j = 0; j < ents.length; j++) {
                var e = ents[j];
                var pNm = String(pList[e[0]] || '').trim();
                var cUp = String(cList[e[1]] || 'Unassigned').trim().toUpperCase();
                if (flt.clusterUp && cUp !== flt.clusterUp) continue;
                if (flt.partyLow && pNm.toLowerCase().indexOf(flt.partyLow) === -1) continue;
                out.qty  += Number(e[2]) || 0;
                out.net  += Number(e[3]) || 0;
                out.mrp  += Number(e[4]) || 0;
                out.disc += Number(e[5]) || 0;
                out.hasData = true;
            }
        }
        return out;
    }

    function getHeaderFilteredPeriodSum87(pObj, headerName, flt) {
        if (!pObj) return { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
        if (!headerName || headerName === 'ALL_WITH_PROMO') {
            return sumPeriodFull87(pObj, flt);
        }

        var allowedSet = null;
        if (typeof window.getStrictAllowedHeaderSetV1641 === 'function') {
            var s41 = window.getStrictAllowedHeaderSetV1641(headerName);
            if (s41 instanceof Set && s41.size > 0) allowedSet = s41;
        }
        if (!allowedSet && typeof ACTIVE_LINK !== 'undefined' && ACTIVE_LINK && ACTIVE_LINK.allowedHeaderValues) {
            var arr = ACTIVE_LINK.allowedHeaderValues[headerName];
            if (Array.isArray(arr) && arr.length > 0) {
                allowedSet = new Set(arr.map(function(x) { return String(x).trim().toUpperCase(); }));
            }
        }

        var attrs = pObj.attributes || {};
        var aObj = attrs[headerName];
        if (!aObj) {
            var hUp = String(headerName).trim().toUpperCase();
            var ks = Object.keys(attrs);
            for (var k = 0; k < ks.length; k++) {
                if (ks[k].trim().toUpperCase() === hUp) { aObj = attrs[ks[k]]; break; }
            }
        }

        if (!aObj) return sumPeriodFull87(pObj, flt);

        if ((!flt || !flt.hasFilter) && aObj.totalsMetrics) {
            var out = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
            var vals = Array.isArray(aObj.values) ? aObj.values : Object.keys(aObj.totalsMetrics);
            for (var i = 0; i < vals.length; i++) {
                var v = vals[i];
                var vUp = String(v || '').trim().toUpperCase();
                if (allowedSet) {
                    if (!allowedSet.has(vUp)) continue;
                } else if (vUp.indexOf('PROMO') !== -1) {
                    continue;
                }
                var mArr = aObj.totalsMetrics[v];
                if (Array.isArray(mArr)) {
                    out.qty  += Number(mArr[0]) || 0;
                    out.net  += Number(mArr[1]) || 0;
                    out.mrp  += Number(mArr[2]) || 0;
                    out.disc += Number(mArr[3]) || 0;
                    out.hasData = true;
                }
            }
            return out;
        }

        var fullUnf = sumPeriodFull87(pObj, null);
        var hdrUnf = getHeaderFilteredPeriodSum87(pObj, headerName, null);
        var fltFull = sumPeriodFull87(pObj, flt);
        if (!fltFull.hasData || !hdrUnf.hasData || !fullUnf.hasData) return fltFull;
        return {
            qty:  fullUnf.qty  > 0 ? Math.round(fltFull.qty  * (hdrUnf.qty  / fullUnf.qty))  : 0,
            net:  fullUnf.net  > 0 ? Math.round(fltFull.net  * (hdrUnf.net  / fullUnf.net))  : 0,
            mrp:  fullUnf.mrp  > 0 ? Math.round(fltFull.mrp  * (hdrUnf.mrp  / fullUnf.mrp))  : 0,
            disc: fullUnf.disc > 0 ? Math.round(fltFull.disc * (hdrUnf.disc / fullUnf.disc)) : 0,
            hasData: true
        };
    }

    function scaleDailyByHeaderRatio87(dailySum, fullPeriodObj, headerName, flt) {
        if (!dailySum || !dailySum.hasData) return dailySum;
        if (!headerName || headerName === 'ALL_WITH_PROMO') return dailySum;
        var fullAll = sumPeriodFull87(fullPeriodObj, flt);
        var fullHdr = getHeaderFilteredPeriodSum87(fullPeriodObj, headerName, flt);
        if (!fullAll.hasData || !fullHdr.hasData) return dailySum;
        return {
            qty:  fullAll.qty  > 0 ? Math.round(dailySum.qty  * (fullHdr.qty  / fullAll.qty))  : 0,
            net:  fullAll.net  > 0 ? Math.round(dailySum.net  * (fullHdr.net  / fullAll.net))  : 0,
            mrp:  fullAll.mrp  > 0 ? Math.round(dailySum.mrp  * (fullHdr.mrp  / fullAll.mrp))  : 0,
            disc: fullAll.disc > 0 ? Math.round(dailySum.disc * (fullHdr.disc / fullAll.disc)) : 0,
            hasData: true
        };
    }

    // =========================================================================
    // FIX 1: HERO 4 KPI CARDS — STRICT MONTH-SCOPED TILL DATE
    // =========================================================================
    function fixHeroTillDateRows87() {
        var cal = window._kritoTopCalendarStateV1648 || { active: false };
        if (cal.active && cal.fromIso && cal.toIso) return;

        var activeP = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
        if (!activeP) return;

        var refMonth = '', refFy = '';
        if (parseMonKey87(activeP)) {
            refMonth = activeP;
            refFy = monthToFy87(activeP);
        } else if (activeP.indexOf('FULL_FY::') === 0) {
            refFy = activeP.replace('FULL_FY::', '');
            var fyMs = getMonthsForFy87(refFy);
            for (var fi = fyMs.length - 1; fi >= 0; fi--) {
                if (getPeriodObj87(fyMs[fi])) { refMonth = fyMs[fi]; break; }
            }
        }
        if (!refMonth) return;

        var curMObj = getPeriodObj87(refMonth);
        var lyMonth = shiftMonthKey87(refMonth, -1);
        var lyMObj = getPeriodObj87(lyMonth);
        var lyFy = shiftFy87(refFy, -1);
        var flt = getActiveFilter87();

        var cutInfo = getStrictCutoffDayForMonth87(refMonth, curMObj);
        var pMeta = parseMonKey87(refMonth);
        var refMonShort = SHORT_MON[pMeta.monNum] || pMeta.mon3;
        var tillTag = 'Till ' + cutInfo.day + ' ' + refMonShort;

        var wraps = document.querySelectorAll('.krito-ly4-wrap-v1648');
        if (!wraps || wraps.length === 0) return;

        var hdrSel = document.getElementById('kritoHeroHdrSelV1649');
        var activeHdr = (hdrSel && hdrSel.value) ? hdrSel.value : '';

        var curMthFull = getHeaderFilteredPeriodSum87(curMObj, activeHdr, flt);
        var lyMthFull  = getHeaderFilteredPeriodSum87(lyMObj,  activeHdr, flt);
        var lyMthTill  = cutInfo.isClosed
            ? lyMthFull
            : scaleDailyByHeaderRatio87(sumPeriodDailyStrict87(lyMonth, lyMObj, 1, cutInfo.day, flt), lyMObj, activeHdr, flt);

        var curFyMonths = getMonthsForFy87(refFy);
        var lyFyMonths  = getMonthsForFy87(lyFy);
        var refIdx = curFyMonths.indexOf(refMonth);
        if (refIdx < 0) refIdx = curFyMonths.length - 1;

        var curYrTill = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };
        var lyYrTill  = { qty: 0, net: 0, mrp: 0, disc: 0, hasData: false };

        for (var i = 0; i <= refIdx; i++) {
            var cmObj = getPeriodObj87(curFyMonths[i]);
            var lmObj = getPeriodObj87(lyFyMonths[i]);

            var cPart = getHeaderFilteredPeriodSum87(cmObj, activeHdr, flt);
            if (cPart.hasData) {
                curYrTill.qty += cPart.qty; curYrTill.net += cPart.net;
                curYrTill.mrp += cPart.mrp; curYrTill.disc += cPart.disc;
                curYrTill.hasData = true;
            }

            var lPart = (i === refIdx && !cutInfo.isClosed)
                ? scaleDailyByHeaderRatio87(sumPeriodDailyStrict87(lyFyMonths[i], lmObj, 1, cutInfo.day, flt), lmObj, activeHdr, flt)
                : getHeaderFilteredPeriodSum87(lmObj, activeHdr, flt);
            if (lPart.hasData) {
                lyYrTill.qty += lPart.qty; lyYrTill.net += lPart.net;
                lyYrTill.mrp += lPart.mrp; lyYrTill.disc += lPart.disc;
                lyYrTill.hasData = true;
            }
        }

        for (var wi = 0; wi < wraps.length; wi++) {
            var wrap = wraps[wi];
            var card = wrap.parentElement;
            if (!card) continue;

            var kt = (card.textContent || '').toUpperCase();
            var mKey = '';
            if (kt.indexOf('DISCOUNT') !== -1) mKey = 'disc';
            else if (kt.indexOf('TOTAL MRP') !== -1) mKey = 'mrp';
            else if (kt.indexOf('VALUE') !== -1) mKey = 'net';
            else if (kt.indexOf('QTY') !== -1) mKey = 'qty';
            if (!mKey) continue;

            var fmt = (mKey === 'qty') ? fmtQ87 : fmtI87;
            var rows = wrap.querySelectorAll('.krito-ly4-row-v1648');
            if (rows.length < 3) continue;

            // Row 0: Curr Mth LY (Till ...) — hide on closed months (Full Month row already shows complete LY)
            var r0 = rows[0];
            if (cutInfo.isClosed) {
                r0.style.display = 'none';
            } else {
                r0.style.display = '';
                var l0 = r0.querySelector('.krito-ly4-lbl-v1648');
                var rt0 = r0.querySelector('.krito-ly4-right-v1648');
                if (l0) l0.innerHTML = 'Curr Mth LY <b>(' + esc87(tillTag) + ')</b>';
                if (rt0) {
                    var lyV0 = lyMthTill[mKey] || 0;
                    var cyV0 = curMthFull[mKey] || 0;
                    rt0.innerHTML = '<span class="krito-ly4-val-v1648">' + (lyMthTill.hasData ? fmt(lyV0) : '-') + '</span>' + pctBadge87(cyV0, lyV0, lyMthTill.hasData);
                }
            }

            // Row 2: Curr Yr LY (Till ...) — exact Apr..refMonth YTD
            var r2 = rows[2];
            if (r2) {
                var l2 = r2.querySelector('.krito-ly4-lbl-v1648');
                var rt2 = r2.querySelector('.krito-ly4-right-v1648');
                var cyYtd = curYrTill[mKey] || 0;
                var lyYtd = lyYrTill[mKey] || 0;
                if (l2) {
                    l2.innerHTML = 'Curr Yr LY <b>(' + esc87(tillTag) + ')</b><span class="krito-ly4-subcur-v1648">YTD ' + esc87(refFy) + ': ' + fmt(cyYtd) + '</span>';
                }
                if (rt2) {
                    rt2.innerHTML = '<span class="krito-ly4-val-v1648">' + (lyYrTill.hasData ? fmt(lyYtd) : '-') + '</span>' + pctBadge87(cyYtd, lyYtd, lyYrTill.hasData);
                }
            }
        }
    }

    // =========================================================================
    // FIX 2: EXPECTED CLOSING (LY TREND) — STRICTLY DRIVEN BY LY SALE
    // =========================================================================
    function fixExpectedClosingLyTrend87() {
        var isTert = (typeof ACTIVE_DATA_TYPE === 'undefined' || ACTIVE_DATA_TYPE === 'TERTIARY');
        if (!isTert) return;

        var paceBar = document.getElementById('kritoPaceClosingBarV1632') || document.getElementById('kritoPaceClosingBarV1631');
        if (!paceBar) return;
        var cards = paceBar.querySelectorAll('.krito-pace-card-v1631');
        if (cards.length < 4) return;

        var lyCard = cards[3];
        var valEl = lyCard.querySelector('.krito-pace-val-v1631');
        var subEl = lyCard.querySelector('.krito-pace-sub-v1631');
        if (!valEl || !subEl) return;

        var pKey = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? String(ACTIVE_MONTH) : '';
        if (!pKey) return;

        var flt = getActiveFilter87();
        var isFullFy = (pKey.indexOf('FULL_FY::') === 0);

        if (!isFullFy) {
            var curObj = getPeriodObj87(pKey, 'TERTIARY');
            var lyKey = shiftMonthKey87(pKey, -1);
            var lyObj = getPeriodObj87(lyKey, 'TERTIARY');

            var curTot = sumPeriodFull87(curObj, flt);
            var lyTot  = sumPeriodFull87(lyObj, flt);

            if (!lyTot.hasData || (lyTot.qty === 0 && lyTot.net === 0)) {
                valEl.innerHTML = '<span style="color:#94a3b8;font-size:12px;">No LY Data</span>';
                subEl.textContent = 'No LY Data (' + lyKey + ')';
                return;
            }

            var cutInfo = getStrictCutoffDayForMonth87(pKey, curObj);
            var grVal = lyTot.net > 0 ? (((curTot.net - lyTot.net) / lyTot.net) * 100).toFixed(1) : '0.0';
            var grSign = Number(grVal) >= 0 ? '+' : '';

            if (cutInfo.isClosed) {
                valEl.innerHTML = '<span class="pv-qty">' + fmtQ87(lyTot.qty) + ' Qty</span><span class="pv-amt">' + fmtI87(lyTot.net) + '</span>';
                subEl.textContent = 'LY ' + lyKey + ' Actual Closing | Cur vs LY: ' + grSign + grVal + '%';
            } else {
                var remDays = Math.max(0, cutInfo.totalDays - cutInfo.day);
                var lyTill = sumPeriodDailyStrict87(lyKey, lyObj, 1, cutInfo.day, flt);
                var lyRemQty = 0, lyRemVal = 0;

                if (lyTill.hasData && (lyTill.qty > 0 || lyTill.net > 0)) {
                    lyRemQty = Math.max(0, lyTot.qty - lyTill.qty);
                    lyRemVal = Math.max(0, lyTot.net - lyTill.net);
                } else {
                    lyRemQty = (lyTot.qty / cutInfo.totalDays) * remDays;
                    lyRemVal = (lyTot.net / cutInfo.totalDays) * remDays;
                }

                var expQty = curTot.qty + lyRemQty;
                var expVal = curTot.net + lyRemVal;

                valEl.innerHTML = '<span class="pv-qty">' + fmtQ87(expQty) + ' Qty</span><span class="pv-amt">' + fmtI87(expVal) + '</span>';
                subEl.textContent = 'Cur (' + cutInfo.day + 'd) + LY Rem (' + remDays + 'd) | LY Full: ' + fmtI87(lyTot.net);
            }
            return;
        }

        // FULL FINANCIAL YEAR (FULL_FY::YYYY-YY)
        var fyStr = pKey.replace('FULL_FY::', '');
        var lyFyStr = shiftFy87(fyStr, -1);
        var curFyTot = sumPeriodFull87(getPeriodObj87(pKey, 'TERTIARY'), flt);
        var lyFyTot  = sumPeriodFull87(getPeriodObj87('FULL_FY::' + lyFyStr, 'TERTIARY'), flt);

        if (!lyFyTot.hasData || (lyFyTot.qty === 0 && lyFyTot.net === 0)) {
            valEl.innerHTML = '<span style="color:#94a3b8;font-size:12px;">No LY Data</span>';
            subEl.textContent = 'No LY Data (FY ' + lyFyStr + ')';
            return;
        }

        var curFyMonths = getMonthsForFy87(fyStr);
        var lyFyMonths  = getMonthsForFy87(lyFyStr);
        var lastClosedMonth = isMonthClosed87(curFyMonths[curFyMonths.length - 1]);
        var grFy = lyFyTot.net > 0 ? (((curFyTot.net - lyFyTot.net) / lyFyTot.net) * 100).toFixed(1) : '0.0';
        var grFySign = Number(grFy) >= 0 ? '+' : '';

        if (lastClosedMonth) {
            valEl.innerHTML = '<span class="pv-qty">' + fmtQ87(lyFyTot.qty) + ' Qty</span><span class="pv-amt">' + fmtI87(lyFyTot.net) + '</span>';
            subEl.textContent = 'LY FY ' + lyFyStr + ' Actual Closing | Cur vs LY: ' + grFySign + grFy + '%';
            return;
        }

        var remLyQty = 0, remLyVal = 0, remMonthsCnt = 0;
        var now = getCurrentCalYm87();
        for (var mi = 0; mi < curFyMonths.length; mi++) {
            var cmk = curFyMonths[mi];
            var lmk = lyFyMonths[mi];
            var cmMeta = parseMonKey87(cmk);
            if (!cmMeta) continue;
            var isPast = (cmMeta.year < now.year) || (cmMeta.year === now.year && cmMeta.monNum < now.monNum);
            if (isPast) continue;

            var lmObj = getPeriodObj87(lmk, 'TERTIARY');
            var lmFull = sumPeriodFull87(lmObj, flt);
            if (!lmFull.hasData) continue;

            if (cmMeta.year === now.year && cmMeta.monNum === now.monNum) {
                var cObj = getPeriodObj87(cmk, 'TERTIARY');
                var cCut = getStrictCutoffDayForMonth87(cmk, cObj);
                var lmTill = sumPeriodDailyStrict87(lmk, lmObj, 1, cCut.day, flt);
                var rDays = Math.max(0, cCut.totalDays - cCut.day);
                remLyQty += lmTill.hasData ? Math.max(0, lmFull.qty - lmTill.qty) : ((lmFull.qty / cCut.totalDays) * rDays);
                remLyVal += lmTill.hasData ? Math.max(0, lmFull.net - lmTill.net) : ((lmFull.net / cCut.totalDays) * rDays);
                remMonthsCnt++;
            } else {
                remLyQty += lmFull.qty;
                remLyVal += lmFull.net;
                remMonthsCnt++;
            }
        }

        var expFyQty = curFyTot.qty + remLyQty;
        var expFyVal = curFyTot.net + remLyVal;
        valEl.innerHTML = '<span class="pv-qty">' + fmtQ87(expFyQty) + ' Qty</span><span class="pv-amt">' + fmtI87(expFyVal) + '</span>';
        subEl.textContent = 'Cur YTD + LY Rem (' + remMonthsCnt + 'M) | LY Full: ' + fmtI87(lyFyTot.net);
    }

    function runBothFixes87() {
        try { fixHeroTillDateRows87(); } catch (e) {}
        try { fixExpectedClosingLyTrend87(); } catch (e) {}
    }

    ['renderApp', 'updateStoreTableBodyOnly', 'applyHeroHeaderConnectedLyV1649', 'applyAllMultiTypeTablesV1631', 'applyGlobalFilterEverywhereV1637', 'runAllV1648'].forEach(function(fn) {
        if (typeof window[fn] === 'function' && !window[fn]._v1687) {
            var orig = window[fn];
            window[fn] = function() {
                var res = orig.apply(this, arguments);
                runBothFixes87();
                setTimeout(runBothFixes87, 80);
                setTimeout(runBothFixes87, 220);
                return res;
            };
            window[fn]._v1687 = true;
        }
    });

    window.addEventListener('change', function() {
        setTimeout(runBothFixes87, 60);
        setTimeout(runBothFixes87, 200);
    }, true);

    window.addEventListener('click', function(ev) {
        var t = ev.target;
        if (t && t.closest && (t.closest('#kritoHeroHdrSelV1649') || t.closest('.attr-bar') || t.closest('[data-cal71-act]') || t.closest('.brand-btn') || t.closest('.dtype-btn'))) {
            setTimeout(runBothFixes87, 80);
            setTimeout(runBothFixes87, 240);
        }
    }, true);

    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
        runBothFixes87();
        setTimeout(runBothFixes87, 300);
    }

})();

/* ===== BLOCK S061_syncHeroBannerPendingCountV1688 ===== */
(function syncHeroBannerPendingCountV1688() {

    if (window._kritoV1688HeroPendingSyncInstalled) return;
    window._kritoV1688HeroPendingSyncInstalled = true;

    var sp88 = new URLSearchParams(window.location.search || '');
    if (sp88.get('ba') === '1' || sp88.has('ba_unit') || sp88.has('unit_name')) return;

    function normUp88(s) {
        return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
    }
    function stripBrand88(s) {
        return normUp88(s)
            .replace(/\(\s*(ARROW|FLYING\s*MACHINE|FM|BENSHERMAN|BEN\s*SHERMAN)\s*\)/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    }
    function isClosedBand88(statusStr) {
        var u = normUp88(statusStr);
        if (!u || u === 'PENDING' || u === 'ACTIVE' || u === 'OPEN') return false;
        if (u.indexOf('TEMP') !== -1) return false;
        return (u.indexOf('CLOSED') !== -1 || u.indexOf('BAND') !== -1 || u.indexOf('SHUT') !== -1);
    }
    function isStatusMarked88(statusStr) {
        var u = normUp88(statusStr);
        return !!(u && u !== 'PENDING' && u !== 'ACTIVE' && u !== 'OPEN' && u !== 'NONE' && u !== '-');
    }
    function lookupStatus88(statusMap, partyName, inlineStatus) {
        if (isStatusMarked88(inlineStatus)) return String(inlineStatus).trim();
        if (!statusMap || !partyName) return '';
        var pUp = normUp88(partyName);
        if (statusMap[pUp]) return statusMap[pUp];
        var pSt = stripBrand88(partyName);
        if (pSt && statusMap[pSt]) return statusMap[pSt];
        return '';
    }

    function getActivePeriodObj88() {
        if (typeof LIVE_PAYLOAD === 'undefined' || !LIVE_PAYLOAD) return null;
        var tKey = (typeof ACTIVE_DATA_TYPE !== 'undefined' && ACTIVE_DATA_TYPE) ? ACTIVE_DATA_TYPE : 'TERTIARY';
        var br   = (typeof ACTIVE_BRAND !== 'undefined' && ACTIVE_BRAND) ? ACTIVE_BRAND : 'ARROW';
        var pk   = (typeof ACTIVE_MONTH !== 'undefined' && ACTIVE_MONTH) ? ACTIVE_MONTH : '';
        if (!pk) return null;
        if (LIVE_PAYLOAD.datasets && LIVE_PAYLOAD.datasets[tKey] && LIVE_PAYLOAD.datasets[tKey][br] && LIVE_PAYLOAD.datasets[tKey][br][pk]) {
            return LIVE_PAYLOAD.datasets[tKey][br][pk];
        }
        if (tKey === 'TERTIARY' && LIVE_PAYLOAD.brands && LIVE_PAYLOAD.brands[br] && LIVE_PAYLOAD.brands[br][pk]) {
            return LIVE_PAYLOAD.brands[br][pk];
        }
        return null;
    }

    function syncHeroPendingCount88() {
        var grandCard = document.querySelector('.grand-card');
        if (!grandCard) return;

        var mData = getActivePeriodObj88();
        if (!mData) return;

        var pendingArr = Array.isArray(mData.pending) ? mData.pending : [];
        var statusMap = (LIVE_PAYLOAD && LIVE_PAYLOAD.pendingPartyStatuses && typeof LIVE_PAYLOAD.pendingPartyStatuses === 'object')
            ? LIVE_PAYLOAD.pendingPartyStatuses
            : {};

        var activeClusterUp = '';
        try {
            if (window._kritoGlobalFilterStateV1637 && window._kritoGlobalFilterStateV1637.cluster) {
                activeClusterUp = normUp88(window._kritoGlobalFilterStateV1637.cluster);
            }
        } catch (e) {}

        var truePending = 0;
        var markedStatus = 0;

        for (var i = 0; i < pendingArr.length; i++) {
            var item = pendingArr[i];
            if (!item || !item.party) continue;

            if (activeClusterUp) {
                var itemCl = normUp88(item.cluster || item.subCluster || item.manager || 'Unassigned');
                if (itemCl !== activeClusterUp) continue;
            }

            var st = lookupStatus88(statusMap, item.party, item.status || '');
            if (isClosedBand88(st)) continue;

            if (isStatusMarked88(st)) {
                markedStatus++;
            } else {
                truePending++;
            }
        }

        var suffix = '';
        if (truePending > 0 && markedStatus > 0) {
            suffix = ' | ' + truePending + ' Pending • ' + markedStatus + ' Status';
        } else if (truePending > 0) {
            suffix = ' | ' + truePending + ' Pending';
        } else if (markedStatus > 0) {
            suffix = ' | 0 Pending • ' + markedStatus + ' Status';
        }

        var headRow = grandCard.firstElementChild;
        if (!headRow) return;

        var divs = headRow.querySelectorAll('div');
        for (var d = 0; d < divs.length; d++) {
            var el = divs[d];
            if (el.children.length > 0) continue;
            var txt = String(el.textContent || '');
            if (txt.indexOf('Updated Stores') === -1) continue;

            var updatedTxt = txt.replace(/\((\d+)\s+Updated Stores(?:\s*\|\s*[^)]*)?\)/i, '($1 Updated Stores' + suffix + ')');
            if (updatedTxt !== txt) {
                el.textContent = updatedTxt;
            }
            break;
        }
    }

    ['renderApp', 'applyGlobalFilterEverywhereV1637', 'updateStoreTableBodyOnly'].forEach(function(fn) {
        if (typeof window[fn] === 'function' && !window[fn]._v1688) {
            var orig = window[fn];
            window[fn] = function() {
                var res = orig.apply(this, arguments);
                syncHeroPendingCount88();
                setTimeout(syncHeroPendingCount88, 90);
                return res;
            };
            window[fn]._v1688 = true;
        }
    });

    if (typeof LIVE_PAYLOAD !== 'undefined' && LIVE_PAYLOAD) {
        syncHeroPendingCount88();
        setTimeout(syncHeroPendingCount88, 200);
    }

})();

/* ===== BLOCK S062_installBaStaffExcelPivotStockTabV1690B ===== */
(function installBaStaffExcelPivotStockTabV1690B() {

    if (window._kritoV1690BBaPivotStockInstalled) return;
    window._kritoV1690BBaPivotStockInstalled = true;

    var sp90 = new URLSearchParams(window.location.search || '');
    var IS_BA_PORTAL = (sp90.get('ba') === '1' || sp90.has('ba_unit') || sp90.has('unit_name'));
    if (!IS_BA_PORTAL) return;

    var FB_PROJECT = 'krito-8feb5';
    var FS_COL     = 'krito_ba_sales';
    var DOC_ID     = 'CFG_BA_PERMS_V1663';
    var LS_KEY     = 'krito_ba_link_perms_v1663';

    var css = [
        'body.kba90-pivot-ready #kritoBaStockViewV1666.is-open{display:none !important;}',
        '#kritoBaPivotStockViewV1690{display:none;color:#0f172a;font-family:Calibri,system-ui,-apple-system,"Segoe UI",sans-serif;}',
        'body.kba90-pivot-ready #kritoBaPivotStockViewV1690.is-open{display:block !important;}',
        '.kpiv90-card{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;margin-bottom:12px;box-shadow:0 4px 14px rgba(15,23,42,0.08);}',
        '.kpiv90-topgrid{display:grid;grid-template-columns:minmax(180px,280px) minmax(160px,240px) 1fr;gap:8px;align-items:end;margin-bottom:10px;}',
        '@media (max-width:760px){.kpiv90-topgrid{grid-template-columns:1fr;}}',
        '.kpiv90-fbox{display:flex;align-items:center;border:1px solid #94a3b8;border-radius:6px;overflow:hidden;background:#fff;}',
        '.kpiv90-flbl{background:#f1f5f9;color:#0f172a;font-size:11.5px;font-weight:900;padding:6px 10px;border-right:1px solid #cbd5e1;min-width:68px;white-space:nowrap;}',
        '.kpiv90-fsel{flex:1;border:none;outline:none;padding:6px 8px;font-size:12px;font-weight:800;color:#0f172a;background:#fff;cursor:pointer;min-width:0;}',
        '.kpiv90-toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;}',
        '.kpiv90-btn{background:#f8fafc;color:#1e293b;border:1px solid #94a3b8;padding:5px 10px;border-radius:6px;font-size:11.5px;font-weight:800;cursor:pointer;}',
        '.kpiv90-btn:hover{background:#e2e8f0;}',
        '.kpiv90-upd{background:#fef3c7;border:1px solid #f59e0b;color:#92400e;padding:3px 9px;border-radius:99px;font-size:11px;font-weight:800;}',
        '.kpiv90-wrap{overflow:auto;max-height:70vh;border:1px solid #94a3b8;border-radius:6px;background:#fff;}',
        '.kpiv90-tbl{width:100%;border-collapse:collapse;font-size:12px;font-variant-numeric:tabular-nums;}',
        '.kpiv90-tbl th,.kpiv90-tbl td{border:1px solid #cbd5e1;padding:4px 8px;white-space:nowrap;}',
        '.kpiv90-tbl thead tr.kpiv90-r1 th{background:#f8fafc;color:#0f172a;font-weight:800;text-align:left;position:sticky;top:0;z-index:6;border-bottom:1px solid #94a3b8;}',
        '.kpiv90-tbl thead tr.kpiv90-r2 th{background:#e2e8f0;color:#0f172a;font-weight:900;position:sticky;top:27px;z-index:6;border-bottom:2px solid #64748b;}',
        '.kpiv90-tbl thead tr.kpiv90-r2 th.num{text-align:right;}',
        '.kpiv90-tbl tbody tr:hover td{background:#f0f9ff;}',
        '.kpiv90-tbl td.num{text-align:right;font-weight:600;color:#0f172a;}',
        '.kpiv90-tbl td.gt{text-align:right;font-weight:900;color:#0f172a;background:#f8fafc;}',
        '.kpiv90-tbl tr.kpiv90-sub td{background:#f1f5f9 !important;font-weight:800 !important;}',
        '.kpiv90-tbl tr.kpiv90-dept-sep td{border-top:1.5px solid #94a3b8;}',
        '.kpiv90-tbl tr.kpiv90-item-sep td:nth-child(n+2){border-top:1px solid #94a3b8;}',
        '.kpiv90-tbl tfoot tr td{background:#e2e8f0;color:#0f172a;font-weight:900;border-top:2px solid #475569;position:sticky;bottom:0;z-index:5;}',
        '.kpiv90-tbl tfoot tr td.num{text-align:right;}',
        '.kpiv90-tog{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;margin-right:5px;border:1px solid #64748b;background:#fff;color:#0f172a;font-size:11px;font-weight:900;line-height:1;cursor:pointer;border-radius:2px;vertical-align:middle;padding:0;}',
        '.kpiv90-tog:hover{background:#dbeafe;border-color:#2563eb;}',
        '.kpiv90-th-sel{margin-left:4px;font-size:10.5px;font-weight:800;border:1px solid #94a3b8;border-radius:4px;padding:1px 4px;background:#fff;color:#0f172a;max-width:125px;cursor:pointer;}'
    ].join('\n');

    var stEl = document.createElement('style');
    stEl.id = 'kritoV1690BPivotStockCss';
    stEl.textContent = css;
    document.head.appendChild(stEl);

    function esc90(s) {
        return String(s == null ? '' : s)
            .split('&').join('&amp;').split('<').join('&lt;')
            .split('>').join('&gt;').split('"').join('&quot;');
    }
    function normUp90(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' '); }
    function comp90(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/[^A-Z0-9]/g, ''); }
    function canonBr90(s) {
        var u = normUp90(s);
        if (!u) return 'ARROW';
        if (u === 'FM' || u.indexOf('FLYING') !== -1) return 'FLYING MACHINE';
        if (u === 'ARW' || u.indexOf('ARROW') !== -1) return 'ARROW';
        if (u === 'BS' || u.indexOf('BEN') !== -1) return 'BENSHERMAN';
        return u;
    }
    function fmtQ90(v) { return Math.round(Number(v) || 0).toLocaleString('en-IN'); }

    var SIZE_ORDER_90 = {
        'XXS':1, '2XS':1, 'XS':2, 'S':3, 'SMALL':3, 'M':4, 'MEDIUM':4, 'L':5, 'LARGE':5,
        'XL':6, 'XXL':7, '2XL':7, '3XL':8, 'XXXL':8, '4XL':9, '5XL':10, '6XL':11, 'FREE':99, 'OS':99
    };

    function sortSizes90(arr) {
        return (arr || []).slice().sort(function(a, b) {
            var ua = normUp90(a), ub = normUp90(b);
            var oa = SIZE_ORDER_90[ua], ob = SIZE_ORDER_90[ub];
            if (oa !== undefined && ob !== undefined) return oa - ob;
            var na = parseFloat(ua), nb = parseFloat(ub);
            var aIsNum = /^\d+(\.\d+)?$/.test(ua), bIsNum = /^\d+(\.\d+)?$/.test(ub);
            if (aIsNum && bIsNum) return na - nb;
            if (oa !== undefined && bIsNum) return -1;
            if (ob !== undefined && aIsNum) return 1;
            return ua.localeCompare(ub);
        });
    }

    function resolveBaCtx90() {
        var br = canonBr90(sp90.get('brand') || sp90.get('ba_brand') || '');
        var un = String(sp90.get('unit_name') || sp90.get('unit') || sp90.get('ba_unit') || '').trim();
        var pt = String(sp90.get('party') || sp90.get('ba_party') || '').trim();
        if (!un) {
            var inps = document.querySelectorAll('input[type="text"], input:not([type])');
            for (var i = 0; i < inps.length; i++) {
                var lbl = inps[i].previousElementSibling;
                if (lbl && (lbl.textContent || '').toUpperCase().indexOf('STORE / UNIT') !== -1 && inps[i].value) {
                    un = inps[i].value.trim(); break;
                }
            }
        }
        return { brand: br || 'ARROW', unit: un, party: pt || un };
    }

    var PERMS90 = { units: {} };
    function loadLocalPerms90() {
        try {
            var raw = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
            if (raw && raw.units) PERMS90.units = raw.units;
        } catch (e) {}
    }
    async function fetchCloudPerms90() {
        try {
            var url = 'https://firestore.googleapis.com/v1/projects/' + FB_PROJECT +
                      '/databases/(default)/documents/' + FS_COL + '/' + encodeURIComponent(DOC_ID);
            var res = await fetch(url, { cache: 'no-store' });
            if (!res.ok) return;
            var doc = await res.json();
            if (doc && doc.fields && doc.fields.payloadJson && doc.fields.payloadJson.stringValue) {
                var parsed = JSON.parse(doc.fields.payloadJson.stringValue);
                if (parsed && parsed.units) PERMS90.units = parsed.units;
            }
        } catch (e) {}
    }
    function getOwnPerm90(brand, unit) {
        var k1 = canonBr90(brand) + '||' + comp90(unit);
        var rec = PERMS90.units[k1];
        if (!rec) {
            var uc = comp90(unit), ks = Object.keys(PERMS90.units);
            for (var i = 0; i < ks.length; i++) {
                if (ks[i].split('||')[1] === uc) { rec = PERMS90.units[ks[i]]; break; }
            }
        }
        return {
            tab_stock: !(rec && rec.tab_stock === false),
            stockScope: (rec && (rec.stockScope === 'ALL' || rec.stockScope === 'CUSTOM')) ? rec.stockScope : 'OWN',
            stockAllowedUnits: (rec && Array.isArray(rec.stockAllowedUnits)) ? rec.stockAllowedUnits : []
        };
    }
    loadLocalPerms90();

    var MATRIX = {
        data: null,
        loaded: false,
        loading: false,
        selBrand: '',
        selUnit: '',
        selDept: 'ALL',
        selItem: 'ALL',
        selSize: 'ALL',
        search: '',
        collapsedDepts: new Set(),
        collapsedItems: new Set()
    };

    async function loadMatrixFile90(forceReload) {
        if (MATRIX.loading) return MATRIX.data;
        if (MATRIX.loaded && MATRIX.data && !forceReload) return MATRIX.data;
        MATRIX.loading = true;
        try {
            var res = await fetch('./live_stock_matrix.json?_cb=' + Date.now(), { cache: 'no-store' });
            if (res && res.ok) {
                var json = await res.json();
                if (json && json.brands && Array.isArray(json.d)) {
                    MATRIX.data = json;
                    MATRIX.loaded = true;
                    document.body.classList.add('kba90-pivot-ready');
                }
            }
        } catch (e) {} finally {
            MATRIX.loading = false;
        }
        return MATRIX.data;
    }

    var pivotView = document.createElement('div');
    pivotView.id = 'kritoBaPivotStockViewV1690';

    function ensurePivotContainerMounted90() {
        var oldView = document.getElementById('kritoBaStockViewV1666');
        if (!oldView || !oldView.parentElement) return null;
        if (pivotView.parentElement !== oldView.parentElement) {
            oldView.insertAdjacentElement('afterend', pivotView);
        }
        var isOpen = oldView.classList.contains('is-open');
        pivotView.classList.toggle('is-open', isOpen);
        return { oldView: oldView, isOpen: isOpen };
    }

    function renderPivotStockView90() {
        var st = ensurePivotContainerMounted90();
        if (!st || !st.isOpen) return;
        if (!MATRIX.data) {
            loadMatrixFile90(false).then(function(d) {
                if (d) renderPivotStockView90();
            });
            return;
        }

        var M = MATRIX.data;
        var ctx = resolveBaCtx90();
        var perm = getOwnPerm90(ctx.brand, ctx.unit);
        var ownC = comp90(ctx.unit);
        var ownPC = comp90(ctx.party);

        var allowSet = new Set([ownC]);
        if (perm.stockScope === 'CUSTOM' && Array.isArray(perm.stockAllowedUnits)) {
            perm.stockAllowedUnits.forEach(function(u) { var c = comp90(u); if (c) allowSet.add(c); });
        }

        function isUnitPermitted(uObj) {
            if (!uObj) return false;
            if (perm.stockScope === 'ALL') return true;
            var uc = comp90(uObj.u);
            var pc = comp90(uObj.p);
            if (uc === ownC || (ownPC && pc === ownPC && uc === ownPC)) return true;
            return allowSet.has(uc);
        }

        var allBrandKeys = Object.keys(M.brands || {}).sort();
        var availBrands = allBrandKeys.filter(function(br) {
            var uMap = (M.brands[br] && M.brands[br].units) ? M.brands[br].units : {};
            return Object.keys(uMap).some(function(uk) { return isUnitPermitted(uMap[uk]); });
        });
        if (availBrands.length === 0) availBrands = allBrandKeys;

        if (!MATRIX.selBrand || (MATRIX.selBrand !== 'ALL' && availBrands.indexOf(MATRIX.selBrand) === -1)) {
            MATRIX.selBrand = availBrands.indexOf(ctx.brand) !== -1 ? ctx.brand : (availBrands[0] || 'ALL');
        }

        var activeBrandKeys = (MATRIX.selBrand === 'ALL') ? availBrands : [MATRIX.selBrand];

        // Gather permitted units (STRICTLY CustomerNameActive) for selected Brand(s)
        var unitEntriesMap = {};
        for (var bi = 0; bi < activeBrandKeys.length; bi++) {
            var bKey = activeBrandKeys[bi];
            var uMap = (M.brands[bKey] && M.brands[bKey].units) ? M.brands[bKey].units : {};
            Object.keys(uMap).forEach(function(uk) {
                var uObj = uMap[uk];
                if (!isUnitPermitted(uObj)) return;
                if (!unitEntriesMap[uObj.u]) {
                    unitEntriesMap[uObj.u] = { name: uObj.u, comp: comp90(uObj.u), qty: 0, upd: uObj.upd || '', mth: uObj.mth || '', sources: [] };
                }
                unitEntriesMap[uObj.u].qty += Number(uObj.q) || 0;
                if (uObj.upd && !unitEntriesMap[uObj.u].upd) unitEntriesMap[uObj.u].upd = uObj.upd;
                unitEntriesMap[uObj.u].sources.push(uObj);
            });
        }

        var permUnitNames = Object.keys(unitEntriesMap).sort(function(a, b) {
            var aOwn = (comp90(a) === ownC) ? 0 : 1;
            var bOwn = (comp90(b) === ownC) ? 0 : 1;
            return (aOwn - bOwn) || a.localeCompare(b);
        });

        var hasMultiUnits = (permUnitNames.length > 1);
        var ownUnitName = permUnitNames.find(function(n) { return comp90(n) === ownC; }) || permUnitNames[0] || '';
        if (!MATRIX.selUnit || (MATRIX.selUnit !== 'ALL' && !unitEntriesMap[MATRIX.selUnit])) {
            MATRIX.selUnit = ownUnitName || (hasMultiUnits ? 'ALL' : '');
        }

        var selectedUnitNames = (MATRIX.selUnit === 'ALL' && hasMultiUnits) ? permUnitNames : (MATRIX.selUnit && unitEntriesMap[MATRIX.selUnit] ? [MATRIX.selUnit] : []);

        var dDict = M.d || [], iDict = M.i || [], gDict = M.g || [], zDict = M.z || [];
        var allDeptsSet = new Set();
        var allItemsSet = new Set();
        var allSizesSet = new Set();
        var rawTriples = {};
        var latestUpd = '';
        var activeMth = '';

        for (var ui = 0; ui < selectedUnitNames.length; ui++) {
            var uInfo = unitEntriesMap[selectedUnitNames[ui]];
            if (!uInfo) continue;
            if (uInfo.upd && !latestUpd) latestUpd = uInfo.upd;
            if (uInfo.mth && !activeMth) activeMth = uInfo.mth;

            for (var si = 0; si < uInfo.sources.length; si++) {
                var src = uInfo.sources[si];
                var rArr = Array.isArray(src.r) ? src.r : [];
                for (var ri = 0; ri < rArr.length; ri++) {
                    var tup = rArr[ri];
                    var dept = dDict[tup[0]] || '(BLANK)';
                    var item = iDict[tup[1]] || '(BLANK)';
                    var des  = gDict[tup[2]] || '(BLANK)';
                    var szPairs = tup[3] || [];

                    allDeptsSet.add(dept);
                    if (MATRIX.selDept === 'ALL' || MATRIX.selDept === dept) allItemsSet.add(item);

                    var k = dept + '\x01' + item + '\x01' + des;
                    var rec = rawTriples[k];
                    if (!rec) {
                        rec = { dept: dept, item: item, design: des, sz: {}, total: 0 };
                        rawTriples[k] = rec;
                    }
                    for (var zi = 0; zi < szPairs.length; zi++) {
                        var szName = zDict[szPairs[zi][0]] || 'FREE';
                        var qv = Number(szPairs[zi][1]) || 0;
                        if (qv <= 0) continue;
                        allSizesSet.add(szName);
                        rec.sz[szName] = (rec.sz[szName] || 0) + qv;
                        rec.total += qv;
                    }
                }
            }
        }

        var allDepts = Array.from(allDeptsSet).sort();
        if (MATRIX.selDept !== 'ALL' && allDepts.indexOf(MATRIX.selDept) === -1) MATRIX.selDept = 'ALL';
        var allItems = Array.from(allItemsSet).sort();
        if (MATRIX.selItem !== 'ALL' && allItems.indexOf(MATRIX.selItem) === -1) MATRIX.selItem = 'ALL';
        var allSizesMaster = sortSizes90(Array.from(allSizesSet));
        if (MATRIX.selSize !== 'ALL' && allSizesMaster.indexOf(MATRIX.selSize) === -1) MATRIX.selSize = 'ALL';

        var qLow = String(MATRIX.search || '').trim().toLowerCase();
        var filtered = Object.values(rawTriples).filter(function(r) {
            if (MATRIX.selDept !== 'ALL' && r.dept !== MATRIX.selDept) return false;
            if (MATRIX.selItem !== 'ALL' && r.item !== MATRIX.selItem) return false;
            if (MATRIX.selSize !== 'ALL' && !(r.sz[MATRIX.selSize] > 0)) return false;
            if (qLow) {
                return r.dept.toLowerCase().indexOf(qLow) !== -1 ||
                       r.item.toLowerCase().indexOf(qLow) !== -1 ||
                       r.design.toLowerCase().indexOf(qLow) !== -1;
            }
            return true;
        });

        var visSizesSet = new Set();
        filtered.forEach(function(r) {
            Object.keys(r.sz).forEach(function(sn) {
                if (MATRIX.selSize !== 'ALL' && sn !== MATRIX.selSize) return;
                if (r.sz[sn] > 0) visSizesSet.add(sn);
            });
        });
        var visSizes = sortSizes90(Array.from(visSizesSet));

        var tree = {};
        filtered.forEach(function(r) {
            if (!tree[r.dept]) tree[r.dept] = { dept: r.dept, items: {}, sz: {}, total: 0 };
            var dNode = tree[r.dept];
            if (!dNode.items[r.item]) dNode.items[r.item] = { item: r.item, rows: [], sz: {}, total: 0 };
            var iNode = dNode.items[r.item];

            var rowTotal = 0;
            for (var s = 0; s < visSizes.length; s++) {
                var sn = visSizes[s];
                var q = r.sz[sn] || 0;
                if (q > 0) {
                    rowTotal += q;
                    iNode.sz[sn] = (iNode.sz[sn] || 0) + q;
                    dNode.sz[sn] = (dNode.sz[sn] || 0) + q;
                }
            }
            if (rowTotal > 0) {
                iNode.rows.push({ dept: r.dept, item: r.item, design: r.design, sz: r.sz, total: rowTotal });
                iNode.total += rowTotal;
                dNode.total += rowTotal;
            }
        });

        var sortedDepts = Object.keys(tree).sort();
        var grandSizeTotals = {};
        var grandTotalQty = 0;
        var tbodyParts = [];

        for (var di = 0; di < sortedDepts.length; di++) {
            var dKey = sortedDepts[di];
            var dNode = tree[dKey];
            grandTotalQty += dNode.total;
            for (var zs = 0; zs < visSizes.length; zs++) {
                var szK = visSizes[zs];
                grandSizeTotals[szK] = (grandSizeTotals[szK] || 0) + (dNode.sz[szK] || 0);
            }

            var isDeptCollapsed = MATRIX.collapsedDepts.has(dKey);
            if (isDeptCollapsed) {
                var dCells = visSizes.map(function(sn) {
                    var v = dNode.sz[sn] || 0;
                    return '<td class="num">' + (v > 0 ? fmtQ90(v) : '') + '</td>';
                }).join('');
                tbodyParts.push(
                    '<tr class="kpiv90-sub kpiv90-dept-sep">' +
                      '<td><button type="button" class="kpiv90-tog" data-piv90-dept="' + esc90(dKey) + '">+</button>' + esc90(dKey) + '</td>' +
                      '<td style="color:#64748b;">(' + Object.keys(dNode.items).length + ' Items)</td>' +
                      '<td style="color:#64748b;">Total</td>' +
                      dCells +
                      '<td class="gt">' + fmtQ90(dNode.total) + '</td>' +
                    '</tr>'
                );
                continue;
            }

            var sortedItems = Object.keys(dNode.items).sort();
            var isFirstRowOfDept = true;

            for (var ii = 0; ii < sortedItems.length; ii++) {
                var iKey = sortedItems[ii];
                var iNode = dNode.items[iKey];
                var itemCompKey = dKey + '\x01' + iKey;
                var isItemCollapsed = MATRIX.collapsedItems.has(itemCompKey);

                if (isItemCollapsed) {
                    var iCells = visSizes.map(function(sn) {
                        var v = iNode.sz[sn] || 0;
                        return '<td class="num">' + (v > 0 ? fmtQ90(v) : '') + '</td>';
                    }).join('');
                    var deptCellHtml = isFirstRowOfDept
                        ? ('<button type="button" class="kpiv90-tog" data-piv90-dept="' + esc90(dKey) + '">−</button>' + esc90(dKey))
                        : esc90(dKey);
                    tbodyParts.push(
                        '<tr class="kpiv90-sub' + (isFirstRowOfDept ? ' kpiv90-dept-sep' : ' kpiv90-item-sep') + '">' +
                          '<td>' + deptCellHtml + '</td>' +
                          '<td><button type="button" class="kpiv90-tog" data-piv90-item="' + esc90(itemCompKey) + '">+</button>' + esc90(iKey) + '</td>' +
                          '<td style="color:#64748b;">(' + iNode.rows.length + ' Designs)</td>' +
                          iCells +
                          '<td class="gt">' + fmtQ90(iNode.total) + '</td>' +
                        '</tr>'
                    );
                    isFirstRowOfDept = false;
                    continue;
                }

                iNode.rows.sort(function(a, b) { return a.design.localeCompare(b.design); });

                for (var ri2 = 0; ri2 < iNode.rows.length; ri2++) {
                    var rowObj = iNode.rows[ri2];
                    var isFirstOfItem = (ri2 === 0);
                    var sepCls = isFirstRowOfDept ? ' class="kpiv90-dept-sep"' : (isFirstOfItem ? ' class="kpiv90-item-sep"' : '');
                    var deptCol = isFirstRowOfDept
                        ? ('<button type="button" class="kpiv90-tog" data-piv90-dept="' + esc90(dKey) + '">−</button>' + esc90(dKey))
                        : esc90(dKey);
                    var itemCol = isFirstOfItem
                        ? ('<button type="button" class="kpiv90-tog" data-piv90-item="' + esc90(itemCompKey) + '">−</button>' + esc90(iKey))
                        : esc90(iKey);

                    var szTds = visSizes.map(function(sn) {
                        var v = rowObj.sz[sn] || 0;
                        return '<td class="num">' + (v > 0 ? fmtQ90(v) : '') + '</td>';
                    }).join('');

                    tbodyParts.push(
                        '<tr' + sepCls + '>' +
                          '<td>' + deptCol + '</td>' +
                          '<td>' + itemCol + '</td>' +
                          '<td><b>' + esc90(rowObj.design) + '</b></td>' +
                          szTds +
                          '<td class="gt">' + fmtQ90(rowObj.total) + '</td>' +
                        '</tr>'
                    );
                    isFirstRowOfDept = false;
                }
            }
        }

        var nameOptsHtml = (hasMultiUnits ? '<option value="ALL"' + (MATRIX.selUnit === 'ALL' ? ' selected' : '') + '>(All — ' + permUnitNames.length + ' Stores)</option>' : '') +
            permUnitNames.map(function(u) {
                return '<option value="' + esc90(u) + '"' + (MATRIX.selUnit === u ? ' selected' : '') + '>' + esc90(u) + '</option>';
            }).join('');

        var brandOptsHtml = (availBrands.length > 1 ? '<option value="ALL"' + (MATRIX.selBrand === 'ALL' ? ' selected' : '') + '>(All)</option>' : '') +
            availBrands.map(function(b) {
                return '<option value="' + esc90(b) + '"' + (MATRIX.selBrand === b ? ' selected' : '') + '>' + esc90(b) + '</option>';
            }).join('');

        var deptOptsHtml = '<option value="ALL"' + (MATRIX.selDept === 'ALL' ? ' selected' : '') + '>All</option>' +
            allDepts.map(function(d) { return '<option value="' + esc90(d) + '"' + (MATRIX.selDept === d ? ' selected' : '') + '>' + esc90(d) + '</option>'; }).join('');

        var itemOptsHtml = '<option value="ALL"' + (MATRIX.selItem === 'ALL' ? ' selected' : '') + '>All</option>' +
            allItems.map(function(it) { return '<option value="' + esc90(it) + '"' + (MATRIX.selItem === it ? ' selected' : '') + '>' + esc90(it) + '</option>'; }).join('');

        var sizeOptsHtml = '<option value="ALL"' + (MATRIX.selSize === 'ALL' ? ' selected' : '') + '>All</option>' +
            allSizesMaster.map(function(sz) { return '<option value="' + esc90(sz) + '"' + (MATRIX.selSize === sz ? ' selected' : '') + '>' + esc90(sz) + '</option>'; }).join('');

        var sizeThsHtml = visSizes.map(function(sn) { return '<th class="num">' + esc90(sn) + '</th>'; }).join('');
        var footSizeTds = visSizes.map(function(sn) {
            var v = grandSizeTotals[sn] || 0;
            return '<td class="num">' + (v > 0 ? fmtQ90(v) : '') + '</td>';
        }).join('');

        var activeElId = document.activeElement ? document.activeElement.id : '';
        var caretPos = (activeElId === 'kpiv90SearchInp') ? (document.activeElement.selectionStart || 0) : -1;

        var updBadgeText = latestUpd || M.generatedAtHuman || activeMth || 'Latest';

        pivotView.innerHTML =
            '<div class="kpiv90-card">' +
              '<div class="kpiv90-topgrid">' +
                '<div class="kpiv90-fbox">' +
                  '<span class="kpiv90-flbl">NAME</span>' +
                  '<select id="kpiv90NameSel" class="kpiv90-fsel">' + (nameOptsHtml || '<option>' + esc90(ctx.unit || 'No Store') + '</option>') + '</select>' +
                '</div>' +
                '<div class="kpiv90-fbox">' +
                  '<span class="kpiv90-flbl">BRAND</span>' +
                  '<select id="kpiv90BrandSel" class="kpiv90-fsel">' + (brandOptsHtml || '<option>' + esc90(ctx.brand) + '</option>') + '</select>' +
                '</div>' +
                '<div style="display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;">' +
                  '<span class="kpiv90-upd">🕒 Last Stock Update: ' + esc90(updBadgeText) + (activeMth ? (' (' + esc90(activeMth) + ')') : '') + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="kpiv90-toolbar">' +
                '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                  '<input type="text" id="kpiv90SearchInp" value="' + esc90(MATRIX.search) + '" placeholder="🔍 Search Design / Item / Dept..." style="padding:5px 10px;border:1.5px solid #94a3b8;border-radius:6px;font-size:12px;width:230px;font-weight:700;">' +
                  '<button type="button" id="kpiv90ExpAllBtn" class="kpiv90-btn">+ Expand All</button>' +
                  '<button type="button" id="kpiv90ColAllBtn" class="kpiv90-btn">− Collapse All</button>' +
                  ((MATRIX.selDept !== 'ALL' || MATRIX.selItem !== 'ALL' || MATRIX.selSize !== 'ALL' || MATRIX.search) ? '<button type="button" id="kpiv90ResetBtn" class="kpiv90-btn" style="background:#fee2e2;border-color:#fca5a5;color:#b91c1c;">✖ Clear Filter</button>' : '') +
                '</div>' +
                '<div style="font-size:12px;font-weight:900;color:#0f766e;">Total Closing Stock: ' + fmtQ90(grandTotalQty) + ' Pcs (' + filtered.length + ' Designs)</div>' +
              '</div>' +
              '<div class="kpiv90-wrap">' +
                '<table class="kpiv90-tbl">' +
                  '<thead>' +
                    '<tr class="kpiv90-r1">' +
                      '<th colspan="3">Sum of CLOSING_STOCK_QUANTITY</th>' +
                      '<th colspan="' + Math.max(1, visSizes.length + 1) + '">SIZE <select id="kpiv90SizeSel" class="kpiv90-th-sel">' + sizeOptsHtml + '</select></th>' +
                    '</tr>' +
                    '<tr class="kpiv90-r2">' +
                      '<th>DEPARTMENT <select id="kpiv90DeptSel" class="kpiv90-th-sel">' + deptOptsHtml + '</select></th>' +
                      '<th>ITEM NAME <select id="kpiv90ItemSel" class="kpiv90-th-sel">' + itemOptsHtml + '</select></th>' +
                      '<th>DESIGN</th>' +
                      sizeThsHtml +
                      '<th class="num">Grand Total</th>' +
                    '</tr>' +
                  '</thead>' +
                  '<tbody>' +
                    (tbodyParts.length > 0 ? tbodyParts.join('') : '<tr><td colspan="' + (visSizes.length + 4) + '" style="text-align:center;padding:24px;color:#64748b;font-weight:700;">Is filter ke liye koi Closing Stock nahi mila.</td></tr>') +
                  '</tbody>' +
                  '<tfoot>' +
                    '<tr>' +
                      '<td colspan="3">Grand Total</td>' +
                      footSizeTds +
                      '<td class="num">' + fmtQ90(grandTotalQty) + '</td>' +
                    '</tr>' +
                  '</tfoot>' +
                '</table>' +
              '</div>' +
            '</div>';

        if (caretPos >= 0) {
            var sInp = document.getElementById('kpiv90SearchInp');
            if (sInp) { sInp.focus(); try { sInp.setSelectionRange(caretPos, caretPos); } catch (e) {} }
        }
    }

    window.addEventListener('change', function(ev) {
        var el = ev.target;
        if (!el) return;
        if (el.id === 'kpiv90NameSel') {
            MATRIX.selUnit = el.value; MATRIX.selDept = 'ALL'; MATRIX.selItem = 'ALL'; MATRIX.selSize = 'ALL';
            renderPivotStockView90();
        } else if (el.id === 'kpiv90BrandSel') {
            MATRIX.selBrand = el.value; MATRIX.selUnit = ''; MATRIX.selDept = 'ALL'; MATRIX.selItem = 'ALL'; MATRIX.selSize = 'ALL';
            renderPivotStockView90();
        } else if (el.id === 'kpiv90DeptSel') {
            MATRIX.selDept = el.value; MATRIX.selItem = 'ALL';
            renderPivotStockView90();
        } else if (el.id === 'kpiv90ItemSel') {
            MATRIX.selItem = el.value;
            renderPivotStockView90();
        } else if (el.id === 'kpiv90SizeSel') {
            MATRIX.selSize = el.value;
            renderPivotStockView90();
        }
    }, true);

    window.addEventListener('input', function(ev) {
        if (ev.target && ev.target.id === 'kpiv90SearchInp') {
            MATRIX.search = ev.target.value || '';
            renderPivotStockView90();
        }
    }, true);

    window.addEventListener('click', function(ev) {
        var t = ev.target;
        if (!t || !t.closest) return;

        var dBtn = t.closest('[data-piv90-dept]');
        if (dBtn) {
            var dk = dBtn.getAttribute('data-piv90-dept');
            if (MATRIX.collapsedDepts.has(dk)) MATRIX.collapsedDepts.delete(dk);
            else MATRIX.collapsedDepts.add(dk);
            renderPivotStockView90();
            return;
        }
        var iBtn = t.closest('[data-piv90-item]');
        if (iBtn) {
            var ik = iBtn.getAttribute('data-piv90-item');
            if (MATRIX.collapsedItems.has(ik)) MATRIX.collapsedItems.delete(ik);
            else MATRIX.collapsedItems.add(ik);
            renderPivotStockView90();
            return;
        }
        if (t.id === 'kpiv90ExpAllBtn') {
            MATRIX.collapsedDepts.clear(); MATRIX.collapsedItems.clear();
            renderPivotStockView90();
            return;
        }
        if (t.id === 'kpiv90ColAllBtn') {
            var btns = pivotView.querySelectorAll('[data-piv90-dept]');
            for (var i = 0; i < btns.length; i++) MATRIX.collapsedDepts.add(btns[i].getAttribute('data-piv90-dept'));
            renderPivotStockView90();
            return;
        }
        if (t.id === 'kpiv90ResetBtn') {
            MATRIX.selDept = 'ALL'; MATRIX.selItem = 'ALL'; MATRIX.selSize = 'ALL'; MATRIX.search = '';
            renderPivotStockView90();
            return;
        }
        if (t.closest('#kritoBaTabStockBtnV1666')) {
            setTimeout(function() {
                loadMatrixFile90(false).then(function() { renderPivotStockView90(); });
            }, 60);
        }
    }, true);

    function attachStockObserver90() {
        var oldView = document.getElementById('kritoBaStockViewV1666');
        if (!oldView) {
            setTimeout(attachStockObserver90, 350);
            return;
        }
        ensurePivotContainerMounted90();
        if (!oldView._v1690Obs) {
            oldView._v1690Obs = true;
            var obs = new MutationObserver(function() {
                var st = ensurePivotContainerMounted90();
                if (st && st.isOpen) renderPivotStockView90();
            });
            obs.observe(oldView, { attributes: true, attributeFilter: ['class'] });
        }
    }

    attachStockObserver90();
    loadMatrixFile90(false);
    fetchCloudPerms90().then(function() { renderPivotStockView90(); });

})();
