/* ============================================================================
   KRITO LIVE V2 - ZERO-BLINK RUNTIME KERNEL & BUG-FIX BRIDGE (v2.0)
   1. Pauses & coalesces MutationObserver storms during render passes
   2. Auto-debounces whole-body subtree observers (180ms) & pauses when tab hidden
   3. Calms 900ms-1800ms polling loops (visibility + scroll aware, 0% hidden CPU)
   4. Coalesces synthetic resize bursts into 1 animation frame
   5. Bridges UNCHECKED_ATTR_VALS <-> SELECTED_ATTR_SUBVALS for 8 legacy modules
   ============================================================================ */
(function initKritoLiveV2Kernel() {
  if (window._kritoLiveV2KernelInstalled) return;
  window._kritoLiveV2KernelInstalled = true;

  var NativeSetTimeout = window.setTimeout.bind(window);
  var NativeSetInterval = window.setInterval.bind(window);

  // Preserve dead-patch disable flags (those 5 blocks are stripped from V2 bundles)
  window._kritoV1667MgrMixFixInstalled = true;
  window._kritoV1668MgrMixLockInstalled = true;
  window._kritoV16106TillDatePermanentFixInstalled = true;
  window._kritoV16107TillDateLyAvgHeaderYearInstalled = true;
  window._kritoV16115ExcelSubtotalFreezeInstalled = true;
  // Disable redundant 60s S007 poller (S093 silent timer + S092 shard loader handle refresh)
  window._kritoLiveAutoFetchV1621Installed = true;
  window._kritoLiveAutoFetchV1620Installed = true;

  window._kritoV2Rendering = 0;
  window._kritoV2Stats = {
    bodyObserversDebounced: 0,
    nodeObserversCoalesced: 0,
    intervalsGoverned: 0,
    resizesCoalesced: 0
  };

  var lastScrollMs = 0;
  window.addEventListener('scroll', function() {
    lastScrollMs = Date.now();
  }, { passive: true, capture: true });

  // 1. MUTATION OBSERVER GOVERNOR (Stops cascading DOM ping-pong & blinking)
  var NativeMO = window.MutationObserver || window.WebKitMutationObserver;
  if (typeof NativeMO === 'function') {
    function KritoV2MutationObserver(callback) {
      var self = this;
      self._cb = callback;
      self._isBodySubtree = false;
      self._timer = null;
      self._raf = 0;
      self._pending = [];

      function flushRecords() {
        self._timer = null;
        self._raf = 0;
        if (document.hidden) {
          self._pending.length = 0;
          return;
        }
        if (window._kritoV2Rendering > 0) {
          self._timer = NativeSetTimeout(flushRecords, 40);
          return;
        }
        var recs = self._pending.splice(0, self._pending.length);
        if (recs.length === 0) return;
        try {
          self._cb.call(self, recs, self);
        } catch (e) {}
      }

      self._native = new NativeMO(function(records) {
        if (document.hidden) return;
        if (records && records.length) {
          for (var i = 0; i < records.length && self._pending.length < 60; i++) {
            self._pending.push(records[i]);
          }
        }
        if (self._isBodySubtree) {
          if (self._timer) clearTimeout(self._timer);
          self._timer = NativeSetTimeout(flushRecords, 180);
        } else {
          if (window._kritoV2Rendering > 0) {
            if (!self._timer) self._timer = NativeSetTimeout(flushRecords, 36);
          } else if (!self._raf) {
            self._raf = requestAnimationFrame(flushRecords);
          }
        }
      });
    }

    KritoV2MutationObserver.prototype.observe = function(target, options) {
      var isWholePage = !!(
        options &&
        options.subtree &&
        (target === document.body || target === document.documentElement || target === document)
      );
      if (isWholePage) {
        this._isBodySubtree = true;
        window._kritoV2Stats.bodyObserversDebounced++;
      } else {
        window._kritoV2Stats.nodeObserversCoalesced++;
      }
      return this._native.observe(target, options);
    };

    KritoV2MutationObserver.prototype.disconnect = function() {
      if (this._timer) { clearTimeout(this._timer); this._timer = null; }
      if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; }
      this._pending.length = 0;
      return this._native.disconnect();
    };

    KritoV2MutationObserver.prototype.takeRecords = function() {
      return this._native.takeRecords();
    };

    window.MutationObserver = KritoV2MutationObserver;
  }

  // 2. VISIBILITY & SCROLL-AWARE setInterval GOVERNOR (Cuts idle CPU & chart jitter)
  window.setInterval = function(fn, delay) {
    var args = Array.prototype.slice.call(arguments, 2);
    var ms = Number(delay) || 0;
    if (typeof fn !== 'function') {
      return NativeSetInterval.apply(window, arguments);
    }

    // Boot / Lock-Screen fast pollers (<= 250ms) stay native for instant unlock
    if (ms <= 250) {
      return NativeSetInterval.apply(window, arguments);
    }

    var src = '';
    try { src = Function.prototype.toString.call(fn); } catch (e) {}
    var isCoreClock =
      src.indexOf('TIMER_SECONDS') !== -1 ||
      src.indexOf('activeSeconds') !== -1 ||
      src.indexOf('lastTickMs') !== -1 ||
      src.indexOf('showIdx(') !== -1;

    if (isCoreClock) {
      return NativeSetInterval(function() {
        if (document.hidden && src.indexOf('TIMER_SECONDS') !== -1) return;
        fn.apply(window, args);
      }, ms);
    }

    // High-frequency DOM/Chart sync loops (800ms - 2500ms) -> calm & visibility/scroll safe
    if (ms >= 800 && ms <= 2500) {
      window._kritoV2Stats.intervalsGoverned++;
      var calmMs = Math.max(ms, 2200);
      return NativeSetInterval(function() {
        if (document.hidden) return;
        if (window._kritoV2Rendering > 0) return;
        if ((Date.now() - lastScrollMs) < 260) return;
        try { fn.apply(window, args); } catch (e) {}
      }, calmMs);
    }

    // Slow background cloud polls (>= 15s) -> pause when tab hidden
    if (ms >= 15000) {
      window._kritoV2Stats.intervalsGoverned++;
      return NativeSetInterval(function() {
        if (document.hidden) return;
        try { fn.apply(window, args); } catch (e) {}
      }, ms);
    }

    return NativeSetInterval.apply(window, arguments);
  };

  // 3. SYNTHETIC RESIZE EVENT COALESCER (Stops 3x getBoundingClientRect layout thrashing)
  var NativeDispatchEvent = window.dispatchEvent.bind(window);
  var pendingResizeRaf = 0;
  window.dispatchEvent = function(ev) {
    if (ev && ev.type === 'resize' && ev.isTrusted === false) {
      window._kritoV2Stats.resizesCoalesced++;
      if (!pendingResizeRaf) {
        pendingResizeRaf = requestAnimationFrame(function() {
          pendingResizeRaf = 0;
          try { NativeDispatchEvent(new Event('resize')); } catch (e) {}
        });
      }
      return true;
    }
    return NativeDispatchEvent(ev);
  };

  // 4. SELECTED_ATTR_SUBVALS <-> UNCHECKED_ATTR_VALS LIVE BRIDGE (Fixes 8 modules)
  window.SELECTED_ATTR_SUBVALS = window.SELECTED_ATTR_SUBVALS || {};
  window._kritoSyncAttrSubvalsV2 = function() {
    try {
      if (typeof getActiveDatasetBucket !== 'function' || typeof ACTIVE_BRAND === 'undefined' || typeof ACTIVE_MONTH === 'undefined') return;
      var bucket = getActiveDatasetBucket();
      var mData = (bucket && bucket[ACTIVE_BRAND]) ? bucket[ACTIVE_BRAND][ACTIVE_MONTH] : null;
      if (!mData) return;
      var rawAttrs = mData._rawAttrsV1617 || mData.attributes || {};
      var unchkMap = (typeof UNCHECKED_ATTR_VALS !== 'undefined' && UNCHECKED_ATTR_VALS) ? UNCHECKED_ATTR_VALS : {};
      var keys = Object.keys(rawAttrs);
      for (var i = 0; i < keys.length; i++) {
        var h = keys[i];
        var permitted = (typeof getAdminPermittedSubValues === 'function')
          ? getAdminPermittedSubValues(mData, h)
          : ((rawAttrs[h] && Array.isArray(rawAttrs[h].values)) ? rawAttrs[h].values : []);
        var unchk = unchkMap[h] || new Set();
        var sel = [];
        for (var j = 0; j < permitted.length; j++) {
          if (!unchk.has(permitted[j])) sel.push(permitted[j]);
        }
        window.SELECTED_ATTR_SUBVALS[h] = new Set(sel);
      }
    } catch (e) {}
  };
})();
;window._kritoUnifiedCalGuardsV1695=true;window._kritoV1671CalendarInstalled=true;window._kritoV1672CalRangeInstalled=true;window._kritoV1673CalLyFixInstalled=true;window._kritoV1674PureCalModeInstalled=true;window._kritoV1675CalMultiTickInstalled=true;
;window._kritoV1670BPendingStatusInstalled=true;
