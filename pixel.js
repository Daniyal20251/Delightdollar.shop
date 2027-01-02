/* Per-seller Meta Pixel: har event sirf usi seller ke pixel par jata hai */
(function () {
  var API = "https://delight-lilac.vercel.app", cache = {};
  function json(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function load() {
    if (window.fbq) return;
    var f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
    f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
    var s = document.createElement("script"); s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.appendChild(s);
  }
  function track(phone, ev, data) {
    if (!phone) return;
    cache[phone] = cache[phone] || fetch(API + "/seller/meta-pixel/" + encodeURIComponent(phone)).then(function (r) { return r.json(); }).then(function (r) {
      if (!r.pixelId) return "";
      load(); fbq("set", "autoConfig", false, r.pixelId); fbq("init", r.pixelId); fbq("trackSingle", r.pixelId, "PageView");
      return r.pixelId;
    }).catch(function () { return ""; });
    return cache[phone].then(function (id) { if (id && ev) fbq("trackSingle", id, ev, data || {}); });
  }
  var q = new URLSearchParams(location.search), page = decodeURIComponent(location.pathname);
  var item = /itemDetails/i.test(page) ? json("selectedItem") : null;
  if (item) track(item.sellerPhone, "ViewContent", { content_name: item.title, value: parseFloat(item.finalPrice || item.price) || 0, currency: "PKR" });
  else if (q.get("phone")) track(q.get("phone"));
  var set = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) {
    var before = k === "cart" ? (json("cart") || []).length : 0;
    set.apply(this, arguments);
    try { var c = k === "cart" && JSON.parse(v); if (c && c.length > before) { var x = c[c.length - 1]; track(x.sellerPhone, "AddToCart", { content_name: x.title, currency: "PKR", value: parseFloat(x.finalPrice || x.price) || 0 }); } } catch (e) {}
  };
  var f0 = window.fetch;
  window.fetch = function (u, o) {
    var p = f0.apply(this, arguments);
    if (String(u).indexOf("/place-order") < 0) return p;
    return p.then(async function (res) {
      try {
        var b = JSON.parse(o.body), pr = b.product || {};
        // order page redirect hone se pehle event nikal jaye (max 1.5s)
        if (res.ok) await Promise.race([track(b.sellerPhone, "Purchase", { currency: "PKR", value: (parseFloat(pr.price) || 0) + (parseFloat(pr.delivery) || 0) }), new Promise(function (r) { setTimeout(r, 1500); })]);
      } catch (e) {}
      return res;
    });
  };
})();
