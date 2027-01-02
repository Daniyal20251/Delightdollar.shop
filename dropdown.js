// Styled dropdowns for the filter <select>s
document.addEventListener("DOMContentLoaded", () => {
  const all = [];
  const close = () => all.forEach(d => d.classList.remove("open"));
  document.querySelectorAll(".filters select").forEach(sel => {
    const box = document.createElement("div"), btn = document.createElement("button"), list = document.createElement("div");
    box.className = "dd"; btn.type = "button"; btn.className = "dd-btn"; list.className = "dd-list";
    const label = () => btn.textContent = sel.options[sel.selectedIndex].text;
    btn.onclick = e => {
      e.preventDefault(); e.stopPropagation();
      const open = !box.classList.contains("open"); close(); if (!open) return;
      list.innerHTML = "";
      [...sel.options].forEach(o => {
        const item = document.createElement("button");
        item.type = "button"; item.textContent = o.text; item.className = o.value === sel.value ? "sel" : "";
        item.onclick = ev => { ev.preventDefault(); sel.value = o.value; label(); close(); sel.dispatchEvent(new Event("input")); };
        list.appendChild(item);
      });
      box.classList.add("open");
    };
    sel.hidden = true; sel.after(box); box.append(btn, list); all.push(box); label();
    document.getElementById("fReset").addEventListener("click", () => setTimeout(label));
  });
  document.addEventListener("click", close);
});
