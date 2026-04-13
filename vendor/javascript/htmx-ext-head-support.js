// htmx-ext-head-support@2.0.5 downloaded from https://ga.jspm.io/npm:htmx-ext-head-support@2.0.5/dist/head-support.esm.js

import e from "htmx.org";
(function () {
  var t = null;
  function r() {}
  function a(e, a) {
    if (e && e.indexOf("<head") > -1) {
      const x = document.createElement("html");
      var n = e.replace(/<svg(\s[^>]*>|>)([\s\S]*?)<\/svg>/gim, "");
      var d = n.match(/(<head(\s[^>]*>|>)([\s\S]*?)<\/head>)/im);
      if (d) {
        var o = [];
        var i = [];
        var h = [];
        var m = [];
        x.innerHTML = d;
        var u = x.querySelector("head");
        var s = document.head;
        if (u == null) return;
        var l = new Map();
        for (const e of u.children) l.set(e.outerHTML, e);
        var f = t.getAttributeValue(u, "hx-head") || a;
        for (const e of s.children) {
          var v = l.has(e.outerHTML);
          var c = e.getAttribute("hx-head") === "re-eval";
          var g = t.getAttributeValue(e, "hx-preserve") === "true";
          if (v || g)
            if (c) i.push(e);
            else {
              l.delete(e.outerHTML);
              h.push(e);
            }
          else if (f === "append") {
            if (c) {
              i.push(e);
              m.push(e);
            }
          } else
            t.triggerEvent(document.body, "htmx:removingHeadElement", {
              headElement: e,
            }) !== false && i.push(e);
        }
        m.push(...l.values());
        r("to append: ", m);
        for (const e of m) {
          r("adding: ", e);
          var p = document.createRange().createContextualFragment(e.outerHTML);
          r(p);
          if (
            t.triggerEvent(document.body, "htmx:addingHeadElement", {
              headElement: p,
            }) !== false
          ) {
            s.appendChild(p);
            o.push(p);
          }
        }
        for (const e of i)
          t.triggerEvent(document.body, "htmx:removingHeadElement", {
            headElement: e,
          }) !== false && s.removeChild(e);
        t.triggerEvent(document.body, "htmx:afterHeadMerge", {
          added: o,
          kept: h,
          removed: i,
        });
      }
    }
  }
  e.defineExtension("head-support", {
    init: function (r) {
      t = r;
      e.on("htmx:afterSwap", function (e) {
        let r = e.detail.xhr;
        if (r) {
          var n = r.response;
          t.triggerEvent(document.body, "htmx:beforeHeadMerge", e.detail) &&
            a(n, e.detail.boosted ? "merge" : "append");
        }
      });
      e.on("htmx:historyRestore", function (e) {
        t.triggerEvent(document.body, "htmx:beforeHeadMerge", e.detail) &&
          (e.detail.cacheMiss
            ? a(e.detail.serverResponse, "merge")
            : a(e.detail.item.head, "merge"));
      });
      e.on("htmx:historyItemCreated", function (e) {
        var t = e.detail.item;
        t.head = document.head.outerHTML;
      });
    },
  });
})();
