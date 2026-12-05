const DEFAULTS = { enabled: true, showBox: true, showSim: true, highlight: true, showPanel: true, sortRisk: true, threshold: 75, custom: {} };
chrome.storage.local.get("settings", (res) => {
  const S = Object.assign({}, DEFAULTS, res.settings || {});
  const save = () => chrome.storage.local.set({ settings: S });
  for (const k of ["enabled", "showBox", "showSim", "highlight", "showPanel", "sortRisk"]) {
    const el = document.getElementById(k);
    el.checked = !!S[k];
    el.onchange = () => { S[k] = el.checked; save(); };
  }
  const th = document.getElementById("threshold");
  th.value = S.threshold;
  th.onchange = () => { S.threshold = Math.min(99, Math.max(1, +th.value || 75)); th.value = S.threshold; save(); };
});
