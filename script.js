const GROUPS = { all: "All", ai: "AI", web: "Web", games: "Games", systems: "Systems and tools" };
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};

/* ---------- Project cards ---------- */
const grid = document.getElementById("grid");
const cards = PROJECTS.map((p) => {
  const card = el("article", "card" + (p.big ? " big" : ""));
  card.id = "p-" + p.id;
  card.tabIndex = -1;

  const pic = el("div", "pic");
  if (p.image) {
    const img = el("img");
    img.loading = "lazy";
    img.width = 1120;
    img.height = 700;
    img.alt = "Screenshot of " + p.name;
    img.src = "assets/projects/" + p.image + ".webp";
    pic.append(img);
  } else {
    pic.classList.add("plate");
    pic.setAttribute("aria-hidden", "true");
    pic.append(el("span", "", p.plate));
  }

  const body = el("div", "body");
  const tech = el("ul", "tech");
  p.tech.forEach((t) => tech.append(el("li", "", t)));
  body.append(el("h3", "", p.name), el("p", "kind", p.kind), el("p", "text", p.text), tech);
  if (p.links.length) {
    const links = el("p", "links");
    p.links.forEach(([label, url]) => {
      const a = el("a", "", label);
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", label + ": " + p.name);
      links.append(a);
    });
    body.append(links);
  }
  card.append(pic, body);
  grid.append(card);
  return card;
});

/* ---------- Filters ---------- */
let group = "all";
const filters = document.getElementById("filters");
const count = document.getElementById("count");
Object.entries(GROUPS).forEach(([key, label]) => {
  const b = el("button", "", label);
  b.type = "button";
  b.dataset.group = key;
  const total = key === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.group === key).length;
  b.append(el("span", "", String(total)));
  b.addEventListener("click", () => setGroup(key));
  filters.append(b);
});
function setGroup(key, quiet) {
  group = key;
  let shown = 0;
  PROJECTS.forEach((p, i) => {
    const on = key === "all" || p.group === key;
    cards[i].hidden = !on;
    if (on) shown++;
  });
  filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.group === key)));
  if (!quiet) count.textContent = shown + " projects shown";
}
setGroup("all", true);

function openProject(i) {
  if (cards[i].hidden) setGroup("all");
  cards[i].scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "center" });
  cards[i].focus({ preventScroll: true });
}

/* ---------- Menu ---------- */
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
};
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* ---------- Globe: one point per project, lines join the same group ---------- */
(function globe() {
  const canvas = document.getElementById("globe");
  const note = document.getElementById("globe-note");
  const ctx = canvas.getContext("2d");
  const idle = note.textContent;
  const N = PROJECTS.length;
  const golden = Math.PI * (3 - Math.sqrt(5));
  // Slots near the equator go to the big projects, so their names are easy to see.
  const slots = PROJECTS.map((p, i) => i).sort((a, b) => Math.abs(a - N / 2) - Math.abs(b - N / 2));
  const pts = PROJECTS.map((p, n) => {
    const i = slots[n];
    const y = 1 - (2 * (i + 0.5)) / N;
    const r = Math.sqrt(1 - y * y);
    return { x: Math.cos(i * golden) * r, y, z: Math.sin(i * golden) * r };
  });
  // Join each point to its two nearest neighbours of the same group.
  const joins = [];
  pts.forEach((a, i) => {
    pts.map((b, j) => [j, (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2])
      .filter(([j]) => j !== i && PROJECTS[j].group === PROJECTS[i].group)
      .sort((m, n) => m[1] - n[1]).slice(0, 2)
      .forEach(([j]) => joins.push([i, j]));
  });

  let w = 0, h = 0, R = 0, yaw = 0.4, pitch = -0.32, hover = -1, drag = null, moved = 0;
  let visible = true, frame = 0, last = 0, screen = [];

  const turn = (p) => {
    const x = p.x * Math.cos(yaw) + p.z * Math.sin(yaw);
    const z = -p.x * Math.sin(yaw) + p.z * Math.cos(yaw);
    const y = p.y * Math.cos(pitch) - z * Math.sin(pitch);
    const z2 = p.y * Math.sin(pitch) + z * Math.cos(pitch);
    const k = 1 / (1 - z2 * 0.22);
    return { x: w / 2 + x * R * k, y: h / 2 + y * R * k, z: z2 };
  };
  const ring = (fn) => {
    let prev = null;
    for (let i = 0; i <= 72; i++) {
      const p = turn(fn((i / 72) * Math.PI * 2));
      if (prev) {
        ctx.strokeStyle = "rgba(236,232,222," + (0.035 + 0.1 * ((p.z + 1) / 2)) + ")";
        ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      prev = p;
    }
  };

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    for (let a = -2; a <= 2; a++) {
      const lat = (a * Math.PI) / 6;
      ring((t) => ({ x: Math.cos(t) * Math.cos(lat), y: Math.sin(lat), z: Math.sin(t) * Math.cos(lat) }));
    }
    for (let m = 0; m < 6; m++) {
      const lon = (m * Math.PI) / 6;
      ring((t) => ({ x: Math.cos(t) * Math.cos(lon), y: Math.sin(t), z: Math.cos(t) * Math.sin(lon) }));
    }
    screen = pts.map(turn);
    joins.forEach(([i, j]) => {
      const lit = hover >= 0 && PROJECTS[hover].group === PROJECTS[i].group;
      const depth = (screen[i].z + screen[j].z + 2) / 4;
      ctx.strokeStyle = "rgba(245,185,66," + (lit ? 0.35 + depth * 0.5 : 0.05 + depth * 0.25) + ")";
      ctx.beginPath(); ctx.moveTo(screen[i].x, screen[i].y); ctx.lineTo(screen[j].x, screen[j].y); ctx.stroke();
    });
    screen.forEach((s, i) => {
      const depth = (s.z + 1) / 2;
      ctx.globalAlpha = i === hover ? 1 : 0.2 + depth * 0.8;
      ctx.fillStyle = i === hover ? "#fff" : "#f5b942";
      ctx.beginPath();
      ctx.arc(s.x, s.y, (PROJECTS[i].big ? 4.5 : 2.8) * (0.6 + depth * 0.6) + (i === hover ? 3 : 0), 0, 7);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    // Name the four big projects when they face the viewer, and the hovered one.
    ctx.font = "500 13px 'Albert Sans', 'Segoe UI', sans-serif";
    screen.forEach((s, i) => {
      if (i !== hover && !(PROJECTS[i].big && s.z > 0.25 && hover < 0)) return;
      const name = PROJECTS[i].name;
      const tw = ctx.measureText(name).width;
      const left = s.x + 12 + tw > w - 6;
      ctx.fillStyle = "#f3efe5";
      ctx.fillText(name, left ? s.x - 12 - tw : s.x + 12, s.y + 4);
    });
  }

  function tick(t) {
    frame = 0;
    const dt = Math.min(50, t - last || 16);
    last = t;
    if (!drag && hover < 0 && !calm.matches) yaw += dt * 0.00013;
    draw();
    if (visible && !calm.matches) ask();
  }
  const ask = () => { if (!frame) frame = requestAnimationFrame(tick); };

  function size() {
    const box = canvas.getBoundingClientRect();
    const d = Math.min(devicePixelRatio || 1, 2);
    w = box.width; h = box.height;
    R = Math.min(w, h) * 0.39;
    canvas.width = w * d; canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    draw();
  }
  function pick(e, reach) {
    const box = canvas.getBoundingClientRect();
    const x = e.clientX - box.left, y = e.clientY - box.top;
    let best = -1, bd = reach * reach;
    screen.forEach((s, i) => {
      if (s.z < -0.2) return;
      const d = (s.x - x) ** 2 + (s.y - y) ** 2;
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  }
  function setHover(i) {
    if (i === hover) return;
    hover = i;
    canvas.style.cursor = i < 0 ? "grab" : "pointer";
    note.textContent = i < 0 ? idle : PROJECTS[i].name + ": " + PROJECTS[i].kind;
    ask();
  }
  canvas.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX, y: e.clientY };
    moved = 0;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) return setHover(pick(e, 20));
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    moved += Math.abs(dx) + Math.abs(dy);
    yaw += dx * 0.006;
    if (e.pointerType === "mouse") pitch = Math.max(-1.2, Math.min(1.2, pitch - dy * 0.006));
    drag = { x: e.clientX, y: e.clientY };
    ask();
  });
  canvas.addEventListener("pointerup", (e) => {
    drag = null;
    if (moved < 8) {
      const i = pick(e, 28);
      if (i >= 0) openProject(i);
    }
    if (e.pointerType !== "mouse") setHover(-1);
  });
  canvas.addEventListener("pointercancel", () => { drag = null; });
  canvas.addEventListener("pointerleave", () => setHover(-1));

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) ask(); }).observe(canvas);
  new ResizeObserver(size).observe(canvas);
  calm.addEventListener("change", ask);
  size();
  ask();
})();

/* ---------- Contact form: send without leaving the page ---------- */
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = form.querySelector("button");
  btn.disabled = true;
  status.textContent = "Sending…";
  try {
    const res = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
    if (!res.ok) throw new Error(String(res.status));
    form.reset();
    status.textContent = "Message sent. Thank you, I'll reply soon.";
  } catch {
    status.textContent = "The message was not sent. Try again, or email malikahad257@gmail.com.";
  } finally {
    btn.disabled = false;
  }
});
