// The two amber layers are the recovery shards in demo/logo.acorn.
// Each key in the diagram represents one data shard in the embedded sample.
const svgNS = "http://www.w3.org/2000/svg";
const initialDamage = (1 << 3) | (1 << 12);
const columns = 5;
const rows = 4;

function layer(y, depth, color) {
  return `<g transform="translate(0 ${y})" class="${color}">
    <path d="M55 119 254 19 501 142v${depth}q0 4-6 7L307 ${239 + depth}q-6 3-12 0L61 ${125 + depth}q-6-3-6-8Z" fill="url(#${color}Edge)"/>
    <path d="M61 112 247 19q7-3 14 0l234 117q12 6 0 12L307 241q-6 3-13 0L61 125q-12-6 0-13Z" fill="url(#${color}Face)" stroke="var(--plate-line)" stroke-width="1.2"/>
    <path d="m57 123 238 119q6 3 12 0l192-96" fill="none" stroke="#fff" stroke-opacity=".36" stroke-width="1.2"/>
  </g>`;
}

function keyCap(i) {
  const column = i % columns;
  const row = Math.floor(i / columns);
  const x = 254 + (column - row) * 47;
  const y = 48 + (column + row) * 23.5;
  return `<g transform="translate(${x} ${y})" data-index="${i}" role="button" tabindex="${i ? -1 : 0}">
    <path d="M-45 0 0-23 45 0v34L0 57l-45-23Z" fill="transparent"/>
    <g class="key-cap">
      <path d="M-44 0 0-21 44 0v27q0 4-5 7L6 50q-6 3-12 0l-33-16q-5-3-5-7Z" class="key-edge"/>
      <path d="M-44 0v27q0 4 5 7l33 16q3 1.5 6 1.5V20Z" fill="#002c25" opacity=".13"/>
      <path d="M0 21v28" stroke="#fff" stroke-opacity=".3"/>
      <path class="key-top" d="M-40-4-6-21q6-3 12 0L40-4q8 4 0 8L6 21q-6 3-12 0L-40 4q-8-4 0-8Z"/>
      <path d="M-42 3-6 21q6 3 12 0L42 3" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4"/>
      <path d="M-10-5 10 5M10-5-10 5" class="fault" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/>
      <g class="node"><ellipse rx="4" ry="2.1" cy=".9" fill="#fff" opacity=".45"/><ellipse rx="4" ry="2.1" fill="#068469" opacity=".6"/></g>
    </g>
  </g>`;
}

function draw(stack, zh) {
  const stops = (a, b) => `<stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/>`;
  const edge = (a, b, c) => `<stop stop-color="${a}"/><stop offset=".53" stop-color="${b}"/><stop offset=".56" stop-color="${c}"/><stop offset="1" stop-color="${a}"/>`;
  stack.innerHTML = `<defs>
    <linearGradient id="good" x1="0" x2=".95" y1="0" y2="1">${stops("#bcf7d5", "#49d3a2")}</linearGradient>
    <linearGradient id="goodEdge">${edge("#049979", "#007756", "#26be92")}</linearGradient>
    <linearGradient id="bad" x2=".85" y2="1">${stops("#ff9669", "#ff5742")}</linearGradient>
    <linearGradient id="badEdge">${edge("#d24124", "#bf331e", "#fc5d36")}</linearGradient>
    <linearGradient id="recordFace" x2=".95" y2="1">${stops("#cc760b", "#ffe395")}</linearGradient>
    <linearGradient id="recordEdge">${edge("#e48a09", "#f8ac23", "#ffc447")}</linearGradient>
    <linearGradient id="caseFace" x2=".9" y2="1">${stops("#0a2e2d", "#45746b")}</linearGradient>
    <linearGradient id="caseEdge">${edge("#163932", "#0b2922", "#2f574d")}</linearGradient>
    <filter id="soft" x="-25%" y="-60%" width="150%" height="240%" color-interpolation-filters="sRGB">
      <feGaussianBlur stdDeviation="12"/>
    </filter>
  </defs>
  <g aria-hidden="true">
    <path d="M61 226 245 128 510 257 309 357Z" filter="url(#soft)" fill="var(--stack-shadow)"/>
    ${layer(87, 21, "case")}
    <g transform="matrix(1 .5 0 1 140 265)" fill="#ccf3dd">
      <text font-family="var(--mono)" font-size="12" font-weight="600" letter-spacing="2">ACRN 01</text>
      <path d="M102-8h17m-17 3h32m-32 3h24" fill="none" stroke="#ccf3dd" opacity=".5"/>
    </g>
    <g transform="matrix(1 -.5 0 1 436 272)" fill="#95f9be">
      <circle r="2.5"/><circle cx="10" r="2.5"/><circle cx="20" r="2.5" opacity=".45"/>
    </g>
    ${layer(68, 12, "record")}
    ${layer(49, 12, "record")}
    ${layer(32, 8, "case")}
  </g>
  <g class="shards">${Array.from({ length: columns * rows }, (_, i) => keyCap(i)).join("")}</g>
  <g aria-hidden="true" class="leaders">
    <g><path d="M18 53h77l65 41"/><circle cx="160" cy="94" r="4"/>
      <text x="18" y="42">${zh ? "数据块 × 20" : "Data × 20"}</text></g>
    <g class="rec-label"><path d="M10 297h88l23-74"/><circle cx="121" cy="223" r="4"/>
      <text x="10" y="286">${zh ? "恢复块 × 2" : "Parity × 2"}</text></g>
    <g id="flag"><path/><circle r="4"/><text x="548" y="42" text-anchor="end"></text></g>
  </g>`;
}

let compiled;

async function runRepair(mask) {
  // Reuse the compiled module, never the heap or the mutated archive.
  if (!compiled) {
    const response = await fetch(new URL("./demo/repair.wasm", import.meta.url));
    if (!response.ok) throw new Error("Unable to load repair.wasm");
    compiled = await WebAssembly.compile(await response.arrayBuffer());
  }
  const instance = await WebAssembly.instantiate(compiled);
  return instance.exports.repair(mask);
}

export function setupRepair(zh, savedMask) {
  const stack = document.getElementById("archiveStack");
  const panel = document.getElementById("recoveryDemo");
  const title = document.getElementById("demoTitle");
  const hint = document.getElementById("demoHint");
  const button = document.getElementById("repair");
  const label = button.querySelector("span");
  const reset = document.getElementById("resetDemo");
  const t = (en, cn) => zh ? cn : en;
  draw(stack, zh);
  const keys = Array.from(stack.querySelectorAll("[data-index]"));
  let mask = Number.isInteger(savedMask) && savedMask >= 0 && savedMask < (1 << keys.length) ? savedMask : initialDamage;
  let cursor = 0;
  let busy = false;

  function update(mode) {
    const bad = [];
    keys.forEach((key, index) => {
      const damaged = !!(mask & (1 << index));
      if (damaged) bad.push(index);
      key.setAttribute("aria-pressed", String(damaged));
      key.setAttribute("aria-label", t(`Damage block ${index + 1}`, `损坏数据块 ${index + 1}`));
    });
    const n = bad.length;
    const flag = stack.querySelector("#flag");
    const points = bad.length ? bad : [3];
    const right = points.reduce((best, i) => {
      const offset = k => k % columns - Math.floor(k / columns);
      return offset(i) > offset(best) ? i : best;
    });
    const x = 254 + (right % columns - Math.floor(right / columns)) * 47;
    const y = 48 + (right % columns + Math.floor(right / columns)) * 23.5 - (n ? 25 : 0);
    const pin = flag.querySelector("circle");
    // A long line across the grid would obscure other selectable blocks.
    const showLine = x >= 301 && y >= 60 && y <= 139;
    pin.style.display = showLine ? "" : "none";
    pin.setAttribute("cx", x + 15);
    pin.setAttribute("cy", y - 8);
    flag.querySelector("path").setAttribute("d", showLine ? `M548 53H${Math.max(421, x + 32)}L${x + 15} ${y - 8}` : "");
    flag.querySelector("text").textContent = n ? t(`${n} damaged`, `受损 × ${n}`) : t("All intact", "全部完好");
    panel.dataset.state = mode || (n > 2 ? "over" : n ? "damaged" : "intact");
    title.textContent = n ? t(`${n} damaged ${n === 1 ? "block" : "blocks"}`, `${n} 个数据块受损`) : t("All blocks intact", "数据块全部完好");
    hint.textContent = t("Select blocks to damage.", "点选区块可模拟损坏");
    label.textContent = n ? t("Repair", "修复") : t("Damage", "模拟损坏");
    if (n > 2) {
      hint.textContent = t("Select at most 2 blocks.", "最多恢复 2 块，请取消部分选择");
    }
    if (mode === "busy") {
      label.textContent = t("Repairing…", "修复中…");
    } else if (mode === "done") {
      title.textContent = t("Repair verified", "修复成功");
      hint.textContent = t("Original bytes restored.", "逐字节比对与原文件一致");
    } else if (mode === "failed") {
      title.textContent = t("Repair failed", "修复失败");
      hint.textContent = t("Check WebAssembly support or retry.", "请检查 WebAssembly 支持或重试");
      label.textContent = t("Retry", "重试");
    }
    button.disabled = busy || n > 2;
    reset.disabled = busy;
  }

  function focus(index) {
    keys[cursor].setAttribute("tabindex", "-1");
    cursor = index;
    keys[cursor].setAttribute("tabindex", "0");
    keys[cursor].focus({ preventScroll: true });
  }

  keys.forEach((key, index) => {
    const toggle = () => {
      if (busy) return;
      mask ^= 1 << index;
      update();
    };
    key.addEventListener("click", () => { focus(index); toggle(); });
    key.addEventListener("keydown", event => {
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        if (!event.repeat) toggle();
        return;
      }
      const offset = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -columns, ArrowDown: columns };
      if (Object.hasOwn(offset, event.key)) {
        event.preventDefault();
        focus((index + offset[event.key] + keys.length) % keys.length);
      }
    });
  });

  reset.addEventListener("click", () => {
    mask = initialDamage;
    update();
  });
  button.addEventListener("click", async () => {
    if (!mask) {
      mask = initialDamage;
      update();
      return;
    }
    const damaged = keys.filter((_, i) => mask & (1 << i));
    busy = true;
    update("busy");
    try {
      const animations = matchMedia("(prefers-reduced-motion: reduce)").matches ? [] :
        damaged.map(el => el.querySelector(".key-cap").animate(
          [{ transform: "translateY(-25px)" }, { transform: "translateY(-37px)", offset: .4 },
            { transform: "translateY(0)" }], { duration: 480, easing: "ease-in-out" }
        ).finished);
      const [count] = await Promise.all([runRepair(mask), ...animations]);
      if (count !== damaged.length) throw new Error("Recovery check failed");
      mask = 0;
      busy = false;
      update("done");
    } catch {
      busy = false;
      update("failed");
    }
  });
  update();
  return () => mask;
}
