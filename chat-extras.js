/* Buyer chat: reply notifications + apne message delete (message par lambi press / right click) */
(function () {
  var API = "https://delight-lilac.vercel.app", tok = function () { return localStorage.getItem("token_customer"); };
  var head = function () { return { "Content-Type": "application/json", Authorization: "Bearer " + tok() }; };
  document.addEventListener("contextmenu", function (e) {
    var el = e.target.closest("[data-mid]"); if (!el || !tok()) return;
    e.preventDefault();
    if (!confirm("Delete this message?")) return;
    fetch(API + "/chat/message/" + threadId + "/" + el.dataset.mid, { method: "DELETE", headers: head() })
      .then(function (r) { return r.json(); }).then(function (r) { if (r.success) { el.remove(); loadMessages(); } else alert(r.message); });
  });
  if (!tok() || !("PushManager" in window) || !("Notification" in window) || Notification.permission === "denied") return;
  async function subscribe() {
    var reg = await navigator.serviceWorker.register("sw.js"); await navigator.serviceWorker.ready;
    var k = await fetch(API + "/push/public-key").then(function (r) { return r.json(); });
    if (!k.success) return;
    var raw = atob((k.key + "=".repeat((4 - k.key.length % 4) % 4)).replace(/-/g, "+").replace(/_/g, "/"));
    var sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(raw, function (c) { return c.charCodeAt(0); }) });
    await fetch(API + "/push/buyer-subscribe", { method: "POST", headers: head(), body: JSON.stringify({ subscription: sub.toJSON() }) });
  }
  if (Notification.permission === "granted") return void subscribe().catch(function () {});
  var b = document.createElement("button");
  b.textContent = "Notify me when the seller replies";
  b.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:999;border:0;border-radius:99px;padding:10px 16px;background:var(--chat-header-bg,#111827);color:#fff;font:600 13px system-ui";
  b.onclick = function () { b.remove(); Notification.requestPermission().then(function (p) { if (p === "granted") subscribe().catch(function () {}); }); };
  document.body.appendChild(b);
})();
