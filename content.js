(() => {
  const DEFAULTS = { enabled: true, showBox: true, showSim: true, highlight: true, showPanel: true, sortRisk: true, threshold: 75, custom: {} };
  let S = Object.assign({}, DEFAULTS);
  let lastSig = "";
  const sim = {}; // subject name -> signed number (+ miss, - attend)

  const save = () => chrome.storage.local.set({ settings: S });
  const T = (d) => S.custom[d.name] || S.threshold;

  function calc(present, total, t) {
    const pct = total ? (present / total) * 100 : 0;
    if (pct >= t) {
      const x = Math.floor((present * 100) / t - total + 1e-9);
      return { pct, canMiss: Math.max(0, x), mustAttend: 0 };
    }
    const n = Math.ceil((t * total - 100 * present) / (100 - t) - 1e-9);
    return { pct, canMiss: 0, mustAttend: Math.max(1, n) };
  }

  function projected(d, n) {
    const k = Math.abs(n);
    return ((n < 0 ? d.present + k : d.present) / (d.total + k)) * 100;
  }

  function findCards() {
    const cards = new Set();
    for (const el of document.querySelectorAll("a,button,div,span")) {
      if (el.children.length > 2) continue;
      const t = el.textContent || "";
      if (t.length > 60 || !/view date wise attendance/i.test(t)) continue;
      let p = el.parentElement;
      while (p && p !== document.body) {
        if (/PRESENT\s*\d+\s*ABSENT\s*\d+\s*TOTAL\s*\d+/i.test(p.innerText || "")) { cards.add(p); break; }
        p = p.parentElement;
      }
    }
    return [...cards];
  }

  function parse(card) {
    const clone = card.cloneNode(true);
    clone.querySelectorAll(".bk-wrap").forEach(e => e.remove());
    const txt = clone.innerText || card.innerText || "";
    const m = txt.match(/PRESENT\s*(\d+)\s*ABSENT\s*(\d+)\s*TOTAL\s*(\d+)/i);
    if (!m) return null;
    const lines = txt.split("\n").map(s => s.trim()).filter(Boolean);
    return { name: lines[0] || "Subject", present: +m[1], absent: +m[2], total: +m[3] };
  }

  const cls = (r) => r.mustAttend ? "danger" : (r.canMiss <= 2 ? "warn" : "safe");
  const pctCls = (p, t) => p >= t + 5 ? "safe" : (p >= t ? "warn" : "danger");
  const label = (n) => n === 0 ? "No change" : n > 0 ? `Miss ${n}` : `Attend ${-n}`;
  const HL = ["bk-hl-safe", "bk-hl-warn", "bk-hl-danger"];

  function cleanup() {
    document.querySelectorAll(".bk-wrap,.bk-fab,.bk-panel").forEach(e => e.remove());
    HL.forEach(c => document.querySelectorAll("." + c).forEach(e => e.classList.remove(c)));
    lastSig = "";
  }

  function render(force) {
    if (!S.enabled) { cleanup(); return; }
    const cards = findCards();
    if (!cards.length) { cleanup(); return; }

    const data = cards.map(c => ({ c, d: parse(c) })).filter(x => x.d);
    const sig = JSON.stringify(S) + "|" + data.map(x => x.d.name + x.d.present + x.d.total).join(",");
    if (!force && sig === lastSig) return;
    lastSig = sig;

    const rows = [];
    for (const { c, d } of data) {
      const t = T(d);
      const r = calc(d.present, d.total, t);
      rows.push({ d, r, t });
      c.querySelectorAll(":scope > .bk-wrap").forEach(e => e.remove());
      HL.forEach(h => c.classList.remove(h));
      if (S.highlight) c.classList.add("bk-hl-" + cls(r));
      if (!S.showBox && !S.showSim) continue;

      const n = sim[d.name] || 0;
      const pp = projected(d, n);
      const wrap = document.createElement("div");
      wrap.className = "bk-wrap";
      wrap.innerHTML =
        (S.showBox ? `<div class="bk-box ${cls(r)}">${r.mustAttend
          ? `<div>Attend the next <b>${r.mustAttend}</b> class${r.mustAttend === 1 ? "" : "es"}<small>to reach ${t}%</small></div>`
          : `<div>You can miss <b>${r.canMiss}</b> class${r.canMiss === 1 ? "" : "es"}<small>and stay at or above ${t}%</small></div>`}</div>` : "") +
        (S.showSim ? `<div class="bk-sim">What if:
          <button data-d="1" title="Miss one more">−</button>
          <span class="cnt">${label(n)}</span>
          <button data-d="-1" title="Attend one more">+</button>
          <span class="res ${pctCls(pp, t)}">→ ${pp.toFixed(1)}%</span></div>` : "");
      wrap.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-d]");
        if (!b) return;
        e.stopPropagation(); e.preventDefault();
        sim[d.name] = (sim[d.name] || 0) + (+b.dataset.d);
        render(true);
      });
      c.appendChild(wrap);
    }

    if (!S.showPanel) { document.querySelectorAll(".bk-fab,.bk-panel").forEach(e => e.remove()); return; }

    let fab = document.querySelector(".bk-fab"), panel = document.querySelector(".bk-panel");
    const wasOpen = panel && panel.classList.contains("open");
    if (!fab) {
      fab = document.createElement("button");
      fab.className = "bk-fab"; fab.textContent = "🎯 Bunk Calculator";
      panel = document.createElement("div"); panel.className = "bk-panel";
      fab.onclick = () => panel.classList.toggle("open");
      document.body.append(fab, panel);
    }

    const totP = rows.reduce((s, x) => s + x.d.present, 0);
    const totT = rows.reduce((s, x) => s + x.d.total, 0);
    const tr = calc(totP, totT, S.threshold);
    const safe = rows.filter(x => !x.r.mustAttend).sort((a, b) => b.r.canMiss - a.r.canMiss)[0];
    const risky = rows.filter(x => x.r.mustAttend).sort((a, b) => b.r.mustAttend - a.r.mustAttend);
    const tips = [];
    if (safe && safe.r.canMiss > 0) tips.push(`Safest to skip: <b>${safe.d.name}</b> (${safe.r.canMiss} classes)`);
    if (risky.length) tips.push(`Needs attention: <b>${risky.map(x => x.d.name + " (" + x.r.mustAttend + ")").join(", ")}</b>`);

    const list = S.sortRisk
      ? [...rows].sort((a, b) => (b.r.mustAttend - a.r.mustAttend) || (a.r.canMiss - b.r.canMiss))
      : rows;

    panel.innerHTML = `
      <h3>Bunk Calculator</h3>
      <div class="bk-th">Minimum attendance % <input id="bk-th" type="number" min="1" max="99" value="${S.threshold}"></div>
      ${tips.map(t => `<div class="bk-tip">${t}</div>`).join("")}
      <div class="bk-row ${cls(tr)}"><span class="n">Overall (${tr.pct.toFixed(1)}%)<br><small>${totP}/${totT} classes</small></span>
        <span class="v ${cls(tr)}">${tr.mustAttend ? "Attend " + tr.mustAttend : "Can miss " + tr.canMiss}</span></div>
      ${list.map(({ d, r, t }, i) => `<div class="bk-row ${cls(r)}"><span class="n">${d.name}<br><small>${r.pct.toFixed(1)}% · ${d.present}/${d.total} · min
          <input class="bk-mini" data-i="${i}" type="number" min="1" max="99" value="${t}">%</small></span>
        <span class="v ${cls(r)}">${r.mustAttend ? "Attend " + r.mustAttend : "Can miss " + r.canMiss}</span></div>`).join("")}
      <button class="bk-copy" id="bk-copy">Copy summary</button>`;
    if (wasOpen) panel.classList.add("open");

    panel.querySelector("#bk-th").onchange = (e) => {
      S.threshold = Math.min(99, Math.max(1, +e.target.value || 75)); save();
    };
    panel.querySelectorAll(".bk-mini").forEach(inp => inp.onchange = () => {
      const name = list[+inp.dataset.i].d.name;
      const v = Math.min(99, Math.max(1, +inp.value || S.threshold));
      if (v === S.threshold) delete S.custom[name]; else S.custom[name] = v;
      save();
    });
    panel.querySelector("#bk-copy").onclick = (e) => {
      const text = `Attendance summary (min ${S.threshold}%)\n` +
        `Overall: ${tr.pct.toFixed(1)}% (${totP}/${totT}) - ${tr.mustAttend ? "attend " + tr.mustAttend : "can miss " + tr.canMiss}\n` +
        list.map(({ d, r, t }) => `${d.name}: ${r.pct.toFixed(1)}% (${d.present}/${d.total}) - ${r.mustAttend ? "attend " + r.mustAttend : "can miss " + r.canMiss} [min ${t}%]`).join("\n");
      navigator.clipboard.writeText(text).then(() => {
        e.target.textContent = "Copied ✓"; setTimeout(() => { e.target.textContent = "Copy summary"; }, 1500);
      });
    };
  }

  let timer;
  const schedule = () => { clearTimeout(timer); timer = setTimeout(() => render(false), 400); };

  chrome.storage.local.get("settings", (res) => {
    S = Object.assign({}, DEFAULTS, res.settings || {});
    render(true);
    new MutationObserver((muts) => {
      if (!S.enabled) return;
      if (muts.every(m => m.target.closest && m.target.closest(".bk-wrap,.bk-panel,.bk-fab"))) return;
      schedule();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  });

  chrome.storage.onChanged.addListener((ch, area) => {
    if (area === "local" && ch.settings) {
      const open = document.querySelector(".bk-panel.open");
      S = Object.assign({}, DEFAULTS, ch.settings.newValue || {});
      render(true);
      if (open) { const p = document.querySelector(".bk-panel"); if (p) p.classList.add("open"); }
    }
  });
})();
