// Jab tak pehli product image load na ho, skeleton dikhao
(function () {
  var slider = document.getElementById("imageSlider");
  if (!slider) return;
  var box = slider.parentElement;
  function done() { box.classList.remove("sk"); }
  function check() {
    var m = slider.querySelector(".slide");
    if (!m) return;
    if (m.tagName !== "IMG" || m.complete) return done();
    m.addEventListener("load", done, { once: true });
    m.addEventListener("error", done, { once: true });
  }
  box.classList.add("sk");
  new MutationObserver(check).observe(slider, { childList: true });
  check();
  setTimeout(done, 12000);
})();
