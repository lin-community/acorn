// Keep the canonical English and Chinese pages usable without JavaScript.
// An explicit URL wins over the saved language, then the browser's locales.
(() => {
  const root = document.documentElement;
  const query = new URLSearchParams(location.search);
  function read(key) {
    try { return localStorage.getItem("acorn-doc-" + key); } catch { return null; }
  }
  function detectLanguage() {
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
    if (langs.some(l => /^zh(?:$|[-_])/i.test(l?.trim()))) return "zh";
    try {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (/^Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Hong_Kong|Taipei|Macau)$/i.test(zone)) return "zh";
    } catch {}
    return "en";
  }

  const dark = matchMedia("(prefers-color-scheme: dark)").matches;
  let preview;
  try {
    const theme = query.get("theme");
    if (theme === "light" || theme === "dark") sessionStorage.setItem("acorn-preview-theme", theme);
    preview = sessionStorage.getItem("acorn-preview-theme");
  } catch {}
  const theme = [query.get("theme"), preview, read("theme")].find(v => v === "light" || v === "dark");
  root.dataset.theme = theme || (dark ? "dark" : "light");

  const current = root.lang === "zh-CN" ? "zh" : "en";
  const requested = query.get("lang");
  let desired = current;
  if (requested === "zh" || requested === "en") {
    desired = requested;
  } else if (current === "en" && !root.hasAttribute("data-article")) {
    const saved = read("lang-v2");
    desired = saved === "zh" || saved === "en" ? saved : detectLanguage();
  }
  if (desired !== current && location.protocol !== "file:") {
    const article = root.dataset.article || "";
    const prefix = (article ? "../../" : "") + (current === "zh" ? "../" : "zh/");
    const url = new URL(prefix + article, location.href);
    url.search = location.search;
    url.hash = location.hash;
    location.replace(url);
  }
})();
