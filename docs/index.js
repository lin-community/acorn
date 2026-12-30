import { setupRepair } from "./demo.js";
import { formats, codecLabels, options, commandLines, libraryCode, parity } from "./commands.js";

const root = document.documentElement;
const zh = root.lang === "zh-CN";
const t = (en, cn) => zh ? cn : en;
const byId = id => document.getElementById(id);
const controls = byId("config");
const menu = byId("mainNav");
const menuButton = byId("menuBtn");
const language = byId("langLink");
let selectedMask;
let saved = {};

function remember(key, value) {
  try { localStorage.setItem("acorn-doc-" + key, value); } catch {}
}

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", e => {
  const open = !menu.classList.contains("open");
  setMenu(open);
  if (open && e.detail === 0) menu.querySelector("a").focus();
});
document.addEventListener("click", e => {
  if (!menuButton.contains(e.target)) setMenu(false);
});
document.addEventListener("focusin", e => {
  if (!menu.contains(e.target) && !menuButton.contains(e.target)) setMenu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

byId("themeBtn").addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  remember("theme", theme);
  try { sessionStorage.removeItem("acorn-preview-theme"); } catch {}
  const url = new URL(location.href);
  if (url.searchParams.has("theme")) {
    url.searchParams.set("theme", theme);
    history.replaceState(null, "", url);
  }
});

// Pass only non-sensitive controls to the other language page, once.
const handoff = "acorn-doc-selection";
try {
  const data = JSON.parse(sessionStorage.getItem(handoff));
  sessionStorage.removeItem(handoff);
  if (data?.path === location.pathname) saved = data;
} catch {}

language.addEventListener("click", () => {
  const url = new URL(language.href);
  url.hash = location.hash;
  url.searchParams.set("theme", root.dataset.theme);
  language.href = url.href;
  remember("lang-v2", zh ? "en" : "zh");
  const data = {
    path: url.pathname,
    mask: selectedMask?.(),
    choices: controls ? {
      ...Object.fromEntries(new FormData(controls)),
      hide: controls.elements.hide.checked ? "on" : ""
    } : null,
    desktop: byId("desktopTarget")?.value,
    tabs: Array.from(document.querySelectorAll('[role="tab"][aria-selected="true"]'), b => b.id)
  };
  try { sessionStorage.setItem(handoff, JSON.stringify(data)); } catch {}
});

function bindTabs(group) {
  const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
  const vertical = group.getAttribute("aria-orientation") === "vertical";
  function show(tab) {
    for (const other of tabs) {
      const on = other === tab;
      other.tabIndex = on ? 0 : -1;
      other.setAttribute("aria-selected", String(on));
      byId(other.getAttribute("aria-controls")).hidden = !on;
    }
    if (vertical && group.dataset.ready && /^#(start-|desktopInstall)/.test(location.hash)) {
      history.replaceState(null, "", "#" + tab.getAttribute("aria-controls"));
    }
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => show(tab));
    tab.addEventListener("keydown", e => {
      const moves = { Home: 0, End: tabs.length - 1, ArrowLeft: i - 1, ArrowRight: i + 1 };
      if (vertical) {
        moves.ArrowUp = i - 1;
        moves.ArrowDown = i + 1;
      }
      if (!Object.hasOwn(moves, e.key)) return;
      e.preventDefault();
      const target = tabs[(moves[e.key] + tabs.length) % tabs.length];
      show(target);
      target.focus();
    });
  });
  show(tabs.find(b => saved.tabs?.includes(b.id)) || tabs.find(b => b.getAttribute("aria-selected") === "true"));
  group.dataset.ready = "true";
}

let toastTimer;
function notify(message) {
  const toast = byId("toast");
  toast.textContent = message;
  toast.classList.add("shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("shown"), 2000);
}

async function copy(btn) {
  const text = btn.closest(".install, .snippet, .code-window, [role=tabpanel]").querySelector("code").textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.append(field);
    try {
      field.select();
      if (!document.execCommand("copy")) throw new Error();
    } catch {
      notify(t("Select the code to copy it manually.", "请选中代码手动复制"));
      return;
    } finally {
      field.remove();
      btn.focus({ preventScroll: true });
    }
  }
  btn.classList.add("copied");
  clearTimeout(btn.copyTimer);
  btn.copyTimer = setTimeout(() => btn.classList.remove("copied"), 1700);
  notify(t("Copied to clipboard", "已复制到剪贴板"));
}

document.addEventListener("click", e => {
  const btn = e.target.closest(".copy");
  if (btn) copy(btn);
});

// Color only the original tokens. Visible code and clipboard text stay identical.
function highlight(node, src, lang = "sh") {
  const pattern = lang === "sh"
    ? /(^|\s)(--?[\w-]+|lin\b|acorn\b|ACORN_PW\b)|#.*$/gm
    : /\/\/.*$|"[^"\n]*"|\b(?:import|let|var|fun|return|match|try|true|false)\b|\b[A-Z]\w*|\b\d[\d_]*/gm;
  const fragment = document.createDocumentFragment();
  let end = 0;
  for (const match of src.matchAll(pattern)) {
    const word = match[2] || match[0];
    const index = match.index + (match[1]?.length || 0);
    fragment.append(src.slice(end, index));
    const token = document.createElement("span");
    token.className = word.startsWith("#") || word.startsWith("//") ? "comment" :
      word.startsWith("-") || /^\d/.test(word) ? "number" :
      word.startsWith('"') || word === "ACORN_PW" ? "string" :
      lang === "sh" ? "command" : /^[A-Z]/.test(word) ? "type" : "keyword";
    token.textContent = word;
    fragment.append(token);
    end = index + word.length;
  }
  fragment.append(src.slice(end));
  node.replaceChildren(fragment);
  node.parentElement.scrollTop = 0;
  node.parentElement.scrollLeft = 0;
}

function setupDesktop() {
  const select = byId("desktopTarget");
  const host = byId("desktopCommands");
  const labels = [t("Preview", "预览变更"), t("Install", "安装菜单"), t("Remove", "移除菜单")];
  const snippets = labels.map(label => {
    const item = document.createElement("div");
    const title = document.createElement("span");
    title.textContent = label;
    const block = document.querySelector("#start-cli .snippet").cloneNode(true);
    block.querySelector("button").setAttribute("aria-label", t("Copy ", "复制") + label);
    item.append(title, block);
    host.append(item);
    return block.querySelector("code");
  });
  function update() {
    const args = " --target " + select.value;
    const commands = ["install" + args + " --dry-run", "install" + args, "uninstall" + args];
    snippets.forEach((node, i) => highlight(node, "acorn desktop " + commands[i]));
  }
  if (Array.from(select.options).some(o => o.value === saved.desktop)) select.value = saved.desktop;
  select.addEventListener("change", update);
  update();
}

function setupBuilder() {
  const form = controls.elements;
  const codecs = byId("codecs");
  const preferred = { acorn: "zstd", zip: "deflate" };
  let current;
  function selectCodec(format) {
    const values = formats[format].codecs;
    const chosen = preferred[format] || values[0];
    codecs.replaceChildren(...values.map(codec => {
      const option = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "codec";
      input.value = codec;
      input.checked = codec === chosen;
      input.disabled = values.length === 1;
      const text = document.createElement("span");
      text.textContent = codecLabels[codec];
      option.append(input, text);
      return option;
    }));
    current = format;
  }

  function update() {
    const format = form.format.value;
    if (format !== current) selectCodec(format);
    const opts = options({
      format,
      codec: form.codec.value,
      level: form.level.value,
      recovery: form.recovery.value,
      solid: form.solid.checked,
      encrypt: form.encrypt.checked,
      hide: form.hide.checked,
      limit: form.limit.checked
    });
    if (opts.spec.codecs.length > 1) preferred[format] = opts.codec;
    byId("levelField").hidden = !opts.level;
    byId("levelValue").value = form.level.value;
    byId("recoveryField").hidden = !opts.native;
    byId("compatNote").hidden = opts.native;
    form.solid.closest("label").hidden = !opts.native;
    form.encrypt.closest("label").hidden = !opts.native;
    form.hide.closest("label").hidden = !opts.native;
    form.hide.disabled = !opts.encrypt;
    byId("passwordNote").hidden = !opts.encrypt || byId("cliOutput").hidden;

    const counts = [20, 40, 80].map(data => parity(data, opts.recovery)).join(" / ");
    byId("parityHint").textContent = opts.recovery
      ? t(`20 / 40 / 80 data blocks get ${counts} parity blocks respectively.`,
          `20 / 40 / 80 个数据块分别配 ${counts} 个恢复块。`)
      : t("Damage can be detected but not repaired without recovery records.", "关闭后仍可检测损坏，但无法使用恢复记录修复。");

    const lines = commandLines(opts);
    byId("op-repair").hidden = !lines.repair;
    for (const [name, text] of Object.entries(lines)) {
      highlight(byId("op-" + name).querySelector("code"), text);
    }
    highlight(byId("apiOutput").querySelector("code"), libraryCode(opts), "lin");
    byId("configNote").textContent = byId("cliOutput").hidden
      ? t("Add Acorn with lin add lin-community/acorn. These helpers operate on files in memory.", "用 lin add lin-community/acorn 添加依赖。示例函数在内存中处理文件。")
      : t("Run individual commands from the folder containing src/. Change the paths to match your project.", "在包含 src/ 的目录中按需执行各条命令，路径可替换为自己的文件或目录。");
  }

  const state = saved.choices;
  if (state && Object.hasOwn(formats, state.format)) {
    form.format.value = state.format;
    if (formats[state.format].codecs.includes(state.codec)) preferred[state.format] = state.codec;
    if (state.level) form.level.value = state.level;
    if (["0", "5", "10", "20", "50"].includes(state.recovery)) form.recovery.value = state.recovery;
    for (const key of ["solid", "encrypt", "hide", "limit"]) form[key].checked = state[key] === "on";
  }
  controls.addEventListener("input", event => {
    if (event.target === form.encrypt && !form.encrypt.checked) form.hide.checked = false;
    update();
  });
  controls.addEventListener("reset", () => {
    preferred.acorn = "zstd";
    preferred.zip = "deflate";
    current = null;
    requestAnimationFrame(update);
  });
  document.querySelectorAll("[data-format]").forEach(link => {
    link.addEventListener("click", () => {
      form.format.value = link.dataset.format;
      update();
    });
  });
  const tabs = byId("cliTab").parentElement;
  tabs.addEventListener("click", update);
  tabs.addEventListener("keydown", e => { if (e.defaultPrevented) update(); });
  update();
}

function updateLocation() {
  const target = byId(location.hash.slice(1));
  if (!target) return;
  if (target.id === "cli") target.open = true;
  const step = target.closest(".step-content [role=tabpanel]");
  if (step?.hidden) byId(step.getAttribute("aria-labelledby")).click();
}

document.querySelectorAll("[role=tablist]").forEach(bindTabs);
document.querySelectorAll("code[data-code]").forEach(el => highlight(el, el.textContent, el.dataset.code));
if (controls) {
  setupDesktop();
  setupBuilder();
  selectedMask = setupRepair(zh, saved.mask);
  updateLocation();
  window.addEventListener("hashchange", updateLocation);
}

const outline = controls ? menu : document.querySelector(".article-nav");
if (outline) {
  const anchors = Array.from(outline.querySelectorAll('a[href^="#"]'));
  const sections = anchors.map(link => document.querySelector(link.hash));
  function markLocation() {
    const atBottom = innerHeight + scrollY >= root.scrollHeight - 2;
    const current = atBottom ? sections.length - 1 :
      sections.findLastIndex(section => section.getBoundingClientRect().top < 125);
    anchors.forEach((link, i) => {
      if (i === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", markLocation, { passive: true });
  window.addEventListener("resize", markLocation);
  markLocation();
}
