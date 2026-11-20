/* store-config.js — Delightpk per-seller store pages (Store.html?phone=03xxxxxxxxx)
   - STORE_CONFIG (phone / name / logo) URL ke ?phone se banta hai, seller ki info backend se aati hai
   - storeUrl(): store ke andar ke links me ?phone= apne aap lagata hai
   - THEME alag hai: themeEngine.js hamesha sirf seller 03133196595 ki theme lagata hai (store ki nahi) */
(function () {
  var API = "https://delight-backend--araindaniyalo2.replit.app";
  var PAGES = ["Store.html","Categories Stores.html","Cart Stores.html","Profile Stores.html",
               "Category Results Stores.html","Stores Login.html","Stores Signup.html",
               "Stores itemDetails.html","Stores Orders.html","Stores Cart Orders.html"];
  var phone = "";
  try { phone = new URLSearchParams(location.search).get("phone") || ""; } catch (e) {}
  try {
    if (phone) sessionStorage.setItem("dlpk_store_phone", phone);
    else phone = sessionStorage.getItem("dlpk_store_phone") || "";
  } catch (e) {}

  var cacheKey = "dlpk_store_info_" + phone, info = null;
  try { info = JSON.parse(localStorage.getItem(cacheKey) || "null"); } catch (e) {}
  if (info && info.data) info = info.data;           // purana Store.js cache format
  var cfg = { phone: phone,
              name: (info && info.name) || "Store",
              logo: (info && info.logo) || "Delight icons/store.png" };
  window.STORE_CONFIG = cfg;

  function baseOf(u) { return String(u).split("?")[0].split("#")[0]; }
  function isStorePage(u) { var b = baseOf(u); return b === "index.html" || PAGES.indexOf(b) !== -1; }
  window.storeUrl = function (u) {
    if (!u || !phone) return u;
    var base = baseOf(u);
    if (base === "index.html") u = "Store.html" + u.slice(base.length), base = "Store.html";
    if (PAGES.indexOf(base) === -1) return u;
    if (/[?&]phone=/.test(u)) return u;
    return u + (u.indexOf("?") === -1 ? "?" : "&") + "phone=" + encodeURIComponent(phone);
  };

  window.STORE_READY = fetch(API + "/all-stores").then(function (r) { return r.json(); }).then(function (list) {
    var s = (list || []).find(function (x) { return x.phone === phone; });
    if (s) {
      cfg.name = s.name || cfg.name; cfg.logo = s.logo || cfg.logo;
      try { localStorage.setItem(cacheKey, JSON.stringify({ name: cfg.name, logo: cfg.logo })); } catch (e) {}
    }
    return cfg;
  }).catch(function () { return cfg; });

  function fixLinks() {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (isStorePage(h)) a.setAttribute("href", window.storeUrl(h));
    });
    var wa = document.getElementById("waFloatBtn");
    if (wa && phone) wa.href = wa.href.replace(/wa\.me\/\d+/, "wa.me/92" + phone.replace(/^0/, ""));
  }
  document.addEventListener("DOMContentLoaded", fixLinks);
  document.addEventListener("click", function (e) {      // dynamic anchors
    var a = e.target.closest && e.target.closest("a[href]");
    if (a && isStorePage(a.getAttribute("href"))) a.setAttribute("href", window.storeUrl(a.getAttribute("href")));
  }, true);
})();
