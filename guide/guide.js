// field packs guide: cards from packs.json, a line drawing of the OP-1 Field, steps played on it.
// The layout is the Field's own grid: 17 key columns, 6 rows (photo of the unit; key names as the probe's).
const U = 40, PAD = 20, NS = "http://www.w3.org/2000/svg";
const STEP_MS = 2600;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
const parts = {};            // name -> element that takes held / press / turn

function key(svg, name, col, row, glyph, w = 1, h = 1, fill) {
  const g = el("g", {}, svg);
  parts[name] = el("rect", { class: "key", x: PAD + col * U + 3, y: PAD + row * U + 3, width: w * U - 6, height: h * U - 6, rx: 7 }, g);
  if (glyph) {
    const t = el("text", { class: "glyph", x: PAD + (col + w / 2) * U, y: PAD + (row + h / 2) * U }, g);
    if (fill) t.style.fill = fill;
    if (glyph.length > 2) t.style.fontSize = "8px";
    t.textContent = glyph;
  }
}

function drawDevice() {
  const W = 17 * U + 2 * PAD, H = 6 * U + 2 * PAD;
  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "OP-1 Field" });
  el("rect", { class: "body", x: 1, y: 1, width: W - 2, height: H - 2, rx: 18 }, svg);
  // speaker
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++)
    el("circle", { class: "grill", cx: PAD + 14 + i * 9, cy: PAD + 13 + j * 9, r: 2 }, svg);
  // volume knob (not a key) and the flat square under it
  el("circle", { class: "key", cx: PAD + 2.5 * U, cy: PAD + 0.5 * U, r: 12 }, svg);
  el("rect", { class: "key", x: PAD + 3 * U + 7, y: PAD + 7, width: U - 14, height: U - 14, rx: 4 }, svg);
  key(svg, "help", 2, 1, "?");
  key(svg, "metro", 3, 1, "△");
  // screen
  const scr = el("g", { id: "screen" }, svg);   // a button while it shows a shot: enlarges it
  el("rect", { class: "screen", x: PAD + 4 * U + 3, y: PAD + 3, width: 4 * U - 6, height: 2 * U - 6, rx: 4 }, scr);
  parts.shot = el("image", { x: PAD + 4 * U + 6, y: PAD + 6, width: 4 * U - 12, height: 2 * U - 12, preserveAspectRatio: "xMidYMid meet" }, scr);
  scr.addEventListener("click", () => scr.classList.contains("zoom") && enlarge());
  scr.addEventListener("keydown", (e) => { if (scr.classList.contains("zoom") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); enlarge(); } });
  // the four knobs: blue, green, white, orange
  for (let k = 1; k <= 4; k++) {
    const cx = PAD + (8 + 2 * (k - 1) + 1) * U, cy = PAD + U;
    const g = el("g", { class: "knob" }, svg);
    el("rect", { class: "key", x: cx - U + 3, y: cy - U + 3, width: 2 * U - 6, height: 2 * U - 6, rx: 9 }, g);
    el("circle", { class: "ring", cx, cy, r: 24 }, g);
    el("circle", { class: "cap", cx, cy, r: 11, fill: `var(--cap${k})` }, g);
    const t = el("g", { transform: `translate(${cx} ${cy})` }, g);
    for (const dir of ["up", "down"]) {
      const m = el("g", { class: "turn-" + dir, transform: dir === "down" ? "scale(-1 1)" : "" }, t);
      // an arc of 300 degrees, clockwise, its arrowhead at the end
      const r = 32, a0 = -150, a1 = 150, p = (a) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)];
      const [x0, y0] = p(a0), [x1, y1] = p(a1);
      const path = el("path", { class: "turn", d: `M${x0} ${y0} A${r} ${r} 0 1 1 ${x1} ${y1} M${x1} ${y1} l-1 -9 M${x1} ${y1} l8 -4` }, m);
      if (!still) el("animateTransform", { attributeName: "transform", type: "rotate", from: "0", to: "360", dur: "1.6s", repeatCount: "indefinite" }, path);
    }
    parts["k" + k] = g;
  }
  key(svg, "mic", 16, 0, "•", 1, 1, "#e5452e");
  key(svg, "com", 16, 1, "COM");
  // row 3: modes, T1-T4, the eight sound keys, the sequencer
  ["synth", "drum", "tape", "mixer"].forEach((n, i) => key(svg, n, i, 2, ["∿", "◎", "∞", "≡"][i]));
  for (let i = 1; i <= 4; i++) key(svg, "t" + i, 3 + i, 2, String(i));
  for (let i = 1; i <= 8; i++) key(svg, "s" + i, 7 + i, 2, String(i));
  key(svg, "seq", 16, 2, "⋮");
  ["lift", "drop", "cut"].forEach((n, i) => key(svg, n, i, 3, ["↑", "↓", "✂"][i]));
  ["rec", "play", "stop"].forEach((n, i) => key(svg, n, i, 4, ["●", "▶", "■"][i], 1, 1, i ? null : "#e5452e"));
  ["left", "right", "shift"].forEach((n, i) => key(svg, n, i, 5, ["←", "→", "shift"][i]));
  // the keyboard, F3..E5: 14 white keys over two rows, the black keys on the row above, between them
  const whites = ["f", "g", "a", "b", "c", "d", "e"];
  for (let i = 0; i < 14; i++) {
    const n = whites[i % 7], oct = 3 + Math.floor((i + 3) / 7);
    key(svg, n + oct, 3 + i, 4, "", 1, 2);
    if (!"be".includes(n) && i < 13) {
      const c = el("circle", { class: "key", cx: PAD + (4 + i) * U, cy: PAD + 3.5 * U, r: 12 }, svg);
      parts[n + "#" + oct] = c;
    }
  }
  document.getElementById("device").appendChild(svg);
}

// ---- text: knob ordinals take their knob's colour
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ink = (s) => esc(s).replace(/\b(1st|2nd|3rd|4th)\b/g, (m) => `<b class="kw k${"1234"["1st2nd3rd4th".indexOf(m) / 3]}">${m}</b>`);

// ---- the player
let gesture = null, step = 0, playing = false, timer = 0, button = null;
const $ = (id) => document.getElementById(id);

function show() {
  for (const n in parts) parts[n].classList?.remove("held", "press", "turn-up", "turn-down");
  const s = gesture.steps[step];
  for (const n of s.hold || []) parts[n]?.classList.add("held");
  for (const n of s.press || []) parts[n]?.classList.add("press");
  for (const t of s.turn || []) parts[t.slice(0, 2)]?.classList.add(t.endsWith("-") ? "turn-down" : "turn-up");
  parts.shot.setAttribute("href", s.shot || "");
  const scr = $("screen");
  scr.classList.toggle("zoom", !!s.shot);
  for (const [k, v] of Object.entries({ tabindex: "0", role: "button", "aria-label": "Enlarge the screen" }))
    s.shot ? scr.setAttribute(k, v) : scr.removeAttribute(k);
  if ($("big").open) {
    $("bigshot").hidden = !s.shot;
    if (s.shot) $("bigshot").src = s.shot;
    $("bigsay").innerHTML = `${step + 1} / ${gesture.steps.length} &middot; ${ink(s.say)}`;
  }
  $("count").textContent = `Step ${step + 1} of ${gesture.steps.length}`;
  $("say").innerHTML = ink(s.say);
  $("why").innerHTML = s.why ? ink(s.why) : "";
  $("pause").innerHTML = playing ? "&#10074;&#10074;" : "&#9654;";
  $("pause").setAttribute("aria-label", playing ? "Pause" : "Play");
  clearTimeout(timer);
  const last = step === gesture.steps.length - 1;
  if (playing && last) { playing = false; $("pause").innerHTML = "&#9654;"; $("pause").setAttribute("aria-label", "Play"); }
  if (playing) timer = setTimeout(() => { step++; show(); }, STEP_MS + 35 * ((s.say || "").length + (s.why || "").length));
}

function start(g, b, p) {
  $("who").innerHTML = `${esc(p.name)}${p.beta ? ' <span class="beta">beta</span>' : ""} &middot; ${esc(g.title)}`;
  if (button) button.setAttribute("aria-pressed", "false");
  gesture = g; step = 0; playing = !still; button = b;
  b.setAttribute("aria-pressed", "true");
  document.querySelector(".ctl").hidden = false;
  show();
  if (innerWidth <= 900) $("stage").scrollIntoView({ behavior: still ? "auto" : "smooth" });
}
$("prev").onclick = () => { step = (step + gesture.steps.length - 1) % gesture.steps.length; playing = false; show(); };
$("next").onclick = () => { step = (step + 1) % gesture.steps.length; playing = false; show(); };
$("pause").onclick = () => { if (!playing && step === gesture.steps.length - 1) step = 0; playing = !playing; show(); };
// ---- the screen, large
function enlarge() {
  playing = false;
  $("big").showModal();
  show();
}
$("big").addEventListener("click", (e) => { if (!e.target.closest("button")) $("big").close(); });   // the shot, the text, outside: close
$("big").addEventListener("close", () => ($("screen").hasAttribute("tabindex") ? $("screen") : $("pause")).focus());
$("bigprev").onclick = () => $("prev").click();
$("bignext").onclick = () => $("next").click();
$("bigclose").onclick = () => $("big").close();

document.addEventListener("keydown", (e) => {
  if (!gesture || e.altKey || e.metaKey || e.ctrlKey || e.target.id === "find") return;
  if (e.key === "ArrowLeft") $("prev").click();
  else if (e.key === "ArrowRight") $("next").click();
});

// ---- cards, under their section's heading
const readme = (p) => `https://github.com/hasis/field-packs-releases/blob/${p.doc || `main/packs/${encodeURIComponent(p.id)}/README.md`}`;
const pic = (src, alt) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">`;
Promise.all([fetch("packs.json").then((r) => r.json()), fetch("catalog.json").then((r) => r.json()).catch(() => [])]).then(([{ packs }, cat]) => {
  const released = Object.fromEntries(cat.map((c) => [c.id, c.version]));
  for (const p of [...packs, ...packs.flatMap((p) => p.looks || [])]) if (released[p.id] != null && !p.beta) p.version = released[p.id];
  const host = $("packs");
  let section = null;
  for (const p of packs) {
    if (p.section !== section) {
      section = p.section;
      const h = document.createElement("h2");
      h.className = "section"; h.textContent = section;
      host.appendChild(h);
    }
    const d = document.createElement("details");
    d.className = "pack"; d.id = p.id;
    const looks = (p.looks || []).map((l) => `<li id="${esc(l.id)}">${l.shot ? pic(l.shot, l.name) : ""}<b>${esc(l.name)}</b> <span class="v">${l.version}</span><span>${ink(l.line)}</span></li>`).join("");
    d.innerHTML = `<summary><h3>${esc(p.name)}${p.beta ? ' <span class="beta">beta</span>' : ""}</h3><span class="v">${p.version}</span><p>${ink(p.line)}</p></summary>
      ${p.beta ? '<p class="betanote">Beta: on the beta channel, may change.</p>' : ""}${p.shot ? `<div class="shot">${pic(p.shot, p.name)}</div>` : ""}${looks ? `<ul class="looks">${looks}</ul>` : ""}<ul class="gestures"></ul>
      <a class="readme" href="${readme(p)}">${p.doc ? "manual" : "README"}</a>`;
    const ul = d.querySelector(".gestures");
    for (const g of p.gestures || []) {
      const li = document.createElement("li");
      li.innerHTML = `<button type="button" class="step" aria-pressed="false"><span class="t">${esc(g.title)}</span><span class="d">${ink(g.does)}</span></button>`;
      li.querySelector("button").onclick = (e) => start(g, e.currentTarget, p);
      ul.appendChild(li);
    }
    host.appendChild(d);
  }
  // find: cards narrow by name (and a look's name) as you type; Enter opens the first, Escape clears
  const find = $("find");
  find.oninput = () => {
    const q = find.value.trim().toLowerCase();
    for (const d of host.querySelectorAll("details.pack"))
      d.hidden = !!q && ![...d.querySelectorAll("summary h3, .looks b")].some((e) => e.textContent.toLowerCase().includes(q));
    for (const h of host.querySelectorAll("h2.section")) {
      let n = h.nextElementSibling;
      while (n && n.matches(".pack") && n.hidden) n = n.nextElementSibling;
      h.hidden = !n || !n.matches(".pack");
    }
  };
  find.onkeydown = (e) => {
    const d = e.key === "Enter" && find.value.trim() && host.querySelector("details.pack:not([hidden])");
    if (d) { d.open = true; d.scrollIntoView(); find.blur(); }
  };
  const first = location.hash && document.getElementById(location.hash.slice(1));
  const card = first?.closest("details");
  if (card) { card.open = true; first.scrollIntoView(); }
});
drawDevice();

// ---- light / dark: the system's, or the toggle's (kept); index.html's head sets it before the first paint
const dark = matchMedia("(prefers-color-scheme: dark)");
function theme(t) {
  document.documentElement.dataset.theme = t;
  $("theme").textContent = t === "dark" ? "light" : "dark";
  $("theme").setAttribute("aria-label", `Switch to ${$("theme").textContent} mode`);
}
theme(document.documentElement.dataset.theme);
$("theme").onclick = () => { const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; localStorage.setItem("theme", t); theme(t); };
dark.addEventListener("change", (e) => { if (!localStorage.getItem("theme")) theme(e.matches ? "dark" : "light"); });
