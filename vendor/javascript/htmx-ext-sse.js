// htmx-ext-sse@2.2.4 downloaded from https://ga.jspm.io/npm:htmx-ext-sse@2.2.4/dist/sse.esm.js

import e from "htmx.org";
(function () {
  /** @type {import("../htmx").HtmxInternalApi} */
  var t;
  e.defineExtension("sse", {
    /**
     * Init saves the provided reference to the internal HTMX API.
     *
     * @param {import("../htmx").HtmxInternalApi} api
     * @returns void
     */
    init: function (r) {
      t = r;
      e.createEventSource == void 0 && (e.createEventSource = n);
    },
    getSelectors: function () {
      return [
        "[sse-connect]",
        "[data-sse-connect]",
        "[sse-swap]",
        "[data-sse-swap]",
      ];
    },
    /**
     * onEvent handles all events passed to this extension.
     *
     * @param {string} name
     * @param {Event} evt
     * @returns void
     */
    onEvent: function (e, n) {
      var r = n.target || n.detail.elt;
      switch (e) {
        case "htmx:beforeCleanupElement":
          var a = t.getInternalData(r);
          var i = a.sseEventSource;
          if (i) {
            t.triggerEvent(r, "htmx:sseClose", {
              source: i,
              type: "nodeReplaced",
            });
            a.sseEventSource.close();
          }
          return;
        case "htmx:afterProcessNode":
          s(r);
      }
    },
  });
  /**
   * createEventSource is the default method for creating new EventSource objects.
   * it is hoisted into htmx.config.createEventSource to be overridden by the user, if needed.
   *
   * @param {string} url
   * @returns EventSource
   */ function n(e) {
    return new EventSource(e, { withCredentials: true });
  }
  /**
   * registerSSE looks for attributes that can contain sse events, right
   * now hx-trigger and sse-swap and adds listeners based on these attributes too
   * the closest event source
   *
   * @param {HTMLElement} elt
   */ function r(n) {
    if (t.getAttributeValue(n, "sse-swap")) {
      var r = t.getClosestMatch(n, u);
      if (r == null) return null;
      var s = t.getInternalData(r);
      var a = s.sseEventSource;
      var c = t.getAttributeValue(n, "sse-swap");
      var g = c.split(",");
      for (var l = 0; l < g.length; l++) {
        const e = g[l].trim();
        const s = function (u) {
          if (!i(r))
            if (t.bodyContains(n)) {
              if (t.triggerEvent(n, "htmx:sseBeforeMessage", u)) {
                o(n, u.data);
                t.triggerEvent(n, "htmx:sseMessage", u);
              }
            } else a.removeEventListener(e, s);
        };
        t.getInternalData(n).sseEventListener = s;
        a.addEventListener(e, s);
      }
    }
    if (t.getAttributeValue(n, "hx-trigger")) {
      r = t.getClosestMatch(n, u);
      if (r == null) return null;
      s = t.getInternalData(r);
      a = s.sseEventSource;
      var v = t.getTriggerSpecs(n);
      v.forEach(function (s) {
        if (s.trigger.slice(0, 4) === "sse:") {
          var o = function (u) {
            if (!i(r)) {
              t.bodyContains(n) || a.removeEventListener(s.trigger.slice(4), o);
              e.trigger(n, s.trigger, u);
              e.trigger(n, "htmx:sseMessage", u);
            }
          };
          t.getInternalData(n).sseEventListener = o;
          a.addEventListener(s.trigger.slice(4), o);
        }
      });
    }
  }
  /**
   * ensureEventSourceOnElement creates a new EventSource connection on the provided element.
   * If a usable EventSource already exists, then it is returned.  If not, then a new EventSource
   * is created and stored in the element's internalData.
   * @param {HTMLElement} elt
   * @param {number} retryCount
   * @returns {EventSource | null}
   */ function s(e, n) {
    if (e == null) return null;
    if (t.getAttributeValue(e, "sse-connect")) {
      var s = t.getAttributeValue(e, "sse-connect");
      if (s == null) return;
      a(e, s, n);
    }
    r(e);
  }
  function a(n, a, o) {
    var u = e.createEventSource(a);
    u.onerror = function (e) {
      t.triggerErrorEvent(n, "htmx:sseError", { error: e, source: u });
      if (!i(n) && u.readyState === EventSource.CLOSED) {
        o = o || 0;
        o = Math.max(Math.min(o * 2, 128), 1);
        var r = o * 500;
        window.setTimeout(function () {
          s(n, o);
        }, r);
      }
    };
    u.onopen = function (e) {
      t.triggerEvent(n, "htmx:sseOpen", { source: u });
      if (o && o > 0) {
        const e = n.querySelectorAll(
          "[sse-swap], [data-sse-swap], [hx-trigger], [data-hx-trigger]",
        );
        for (let t = 0; t < e.length; t++) r(e[t]);
        o = 0;
      }
    };
    t.getInternalData(n).sseEventSource = u;
    var c = t.getAttributeValue(n, "sse-close");
    c &&
      u.addEventListener(c, function () {
        t.triggerEvent(n, "htmx:sseClose", { source: u, type: "message" });
        u.close();
      });
  }
  /**
   * maybeCloseSSESource confirms that the parent element still exists.
   * If not, then any associated SSE source is closed and the function returns true.
   *
   * @param {HTMLElement} elt
   * @returns boolean
   */ function i(e) {
    if (!t.bodyContains(e)) {
      var n = t.getInternalData(e).sseEventSource;
      if (n != void 0) {
        t.triggerEvent(e, "htmx:sseClose", { source: n, type: "nodeMissing" });
        n.close();
        return true;
      }
    }
    return false;
  }
  /**
   * @param {HTMLElement} elt
   * @param {string} content
   */ function o(e, n) {
    t.withExtensions(e, function (t) {
      n = t.transformResponse(n, null, e);
    });
    var r = t.getSwapSpecification(e);
    var s = t.getTarget(e);
    t.swap(s, n, r, { contextElement: e });
  }
  function u(e) {
    return t.getInternalData(e).sseEventSource != null;
  }
})();
