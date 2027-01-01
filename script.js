const GROUPS = { all: "All", ai: "AI", web: "Web", games: "Games", systems: "Systems and tools" };
const COLORS = { ai: "#f5b942", web: "#5fd4f4", games: "#ff7d6b", systems: "#9be27a" };
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};

/* ---------- Project cards ---------- */
PROJECTS.sort((a, b) => !!b.image - !!a.image); // photos first
const grid = document.getElementById("grid");
const cards = PROJECTS.map((p) => {
  const card = el("article", "card" + (p.big ? " big" : ""));
  card.id = "p-" + p.id;
  card.style.setProperty("--tone", COLORS[p.group]);

  if (p.image) {
    const pic = el("div", "pic");
    const img = el("img");
    img.loading = "lazy";
    img.width = 1120;
    img.height = 700;
    img.alt = "Screenshot of " + p.name;
    img.src = "assets/projects/" + p.image + ".webp";
    pic.append(img);
    card.append(pic);
  }

  const body = el("div", "body");
  const tech = el("ul", "tech");
  p.tech.forEach((t) => tech.append(el("li", "", t)));
  const title = el("h3");
  const open = el("button", "open", p.name);
  open.type = "button";
  open.setAttribute("aria-haspopup", "dialog");
  title.append(open);
  body.append(title, el("p", "kind", p.kind), el("p", "text", p.text), tech);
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
  card.append(body);
  // The whole card opens the project; its own links keep working.
  card.addEventListener("click", (e) => { if (!e.target.closest("a")) openProject(PROJECTS.indexOf(p)); });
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
  if (COLORS[key]) b.style.setProperty("--tone", COLORS[key]);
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
  if (quiet) return;
  count.textContent = shown + " projects shown";
  if (calm.matches) return;
  cards.filter((c) => !c.hidden).forEach((c, i) => {
    c.classList.remove("wait");
    c.animate([{ opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1 }], { duration: 380, delay: Math.min(i, 8) * 40, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" });
  });
}
setGroup("all", true);

/* ---------- Project viewer ---------- */
const viewer = document.getElementById("viewer");
const part = (id) => document.getElementById("v-" + id);
let current = 0;
function openProject(i) {
  current = i;
  const p = PROJECTS[i];
  viewer.style.setProperty("--tone", COLORS[p.group]);
  part("img").src = "assets/projects/" + p.image + ".webp";
  part("img").alt = "Screenshot of " + p.name;
  part("img").hidden = !p.image;
  part("name").textContent = p.name;
  part("kind").textContent = p.kind;
  part("text").textContent = p.text;
  part("tech").replaceChildren(...p.tech.map((t) => el("li", "", t)));
  const names = { Open: "Open the website", Code: "View the source code", Documents: "View the documents" };
  part("links").replaceChildren(...p.links.map(([label, url], n) => {
    const a = el("a", "btn " + (n ? "line" : "solid"), names[label] || label);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }));
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
  if (!calm.matches) [part("img"), viewer.querySelector(".v-body")].forEach((n, k) =>
    n.animate([{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }], { duration: 420, delay: k * 90, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }));
}
function step(by) {
  let i = current;
  do i = (i + by + PROJECTS.length) % PROJECTS.length; while (cards[i].hidden && i !== current);
  openProject(i);
}
part("prev").addEventListener("click", () => step(-1));
part("next").addEventListener("click", () => step(1));
part("close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

/* ---------- Intro: letters arrive one by one, and the "I build" line changes ---------- */
if (!calm.matches) {
  const h1 = document.querySelector(".hero h1");
  const words = h1.textContent.split(" ");
  h1.setAttribute("aria-label", words.join(" "));
  h1.textContent = "";
  let n = 0;
  words.forEach((word, i) => {
    const box = el("span", "word");
    box.setAttribute("aria-hidden", "true");
    [...word].forEach((ch) => { const c = el("span", "ch", ch); c.style.animationDelay = 0.1 + n++ * 0.045 + "s"; box.append(c); });
    h1.append(box, i < words.length - 1 ? " " : "");
  });

  const swap = document.getElementById("swap");
  const lines = ["AI agents", "web apps", "voice tools", "simulators", "3D games"];
  const line = swap.parentElement;
  const said = el("span", "sr", line.textContent);
  const shown = el("span");
  shown.setAttribute("aria-hidden", "true");
  while (line.firstChild) shown.append(line.firstChild);
  line.append(said, shown);
  let k = 0, chars = 0, back = false;
  swap.textContent = "";
  swap.classList.add("typing");
  (function type() {
    const full = lines[k];
    chars += back ? -1 : 1;
    swap.textContent = full.slice(0, chars);
    let wait = back ? 35 : 75;
    if (!back && chars === full.length) { back = true; wait = 1700; }
    else if (back && chars === 0) { back = false; k = (k + 1) % lines.length; wait = 250; }
    setTimeout(type, wait);
  })();
}

/* ---------- Particle landscape behind the intro ---------- */
(function field() {
  const canvas = document.getElementById("field");
  const ctx = canvas.getContext("2d");
  const hero = canvas.parentElement;
  const TONES = ["#ffe3a3", "#5fd4f4", "#f5b942"];
  const batch = Array.from({ length: 27 }, () => []);
  let w = 0, h = 0, t = 0, last = 0, on = true, frame = 0, mx = 0, aim = 0;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    const cols = w < 700 ? 44 : 92, rows = 34, horizon = h * 0.56;
    for (let r = 0; r < rows; r++) {
      const z = 1 + (rows - r - ((t * 0.9) % 1)) * 0.17; // rows drift toward the viewer
      const row = r + Math.floor(t * 0.9) * -1;
      const near = 1 / z;
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1) - 0.5;
        const wave = Math.sin(c * 0.33 + t * 0.8) * 0.5 + Math.cos(row * 0.55 + c * 0.14) * 0.6;
        const x = w / 2 + (u * 2.7 - mx * 0.18) * w * near;
        if (x < -4 || x > w + 4) continue;
        const y = horizon + (h * 0.62 - wave * h * 0.1) * near;
        const crest = Math.max(0, (wave + 1.1) / 2.2);
        const fade = Math.min(1, Math.max(0, (y / h - 0.6) / 0.16)) * Math.min(1, Math.max(0, (1 - y / h) / 0.08));
        const level = Math.round(Math.min(1, near * 1.25) * (0.22 + crest * 0.95) * fade * 8);
        if (level < 1) continue;
        const tone = crest > 0.72 ? 0 : u > 0.08 ? 1 : 2;
        const size = 0.9 + near * 2.3;
        batch[tone * 9 + Math.min(8, level)].push(x, y, size);
      }
    }
    // One fill per colour and brightness is far cheaper than one per particle.
    batch.forEach((dots, n) => {
      if (!dots.length) return;
      ctx.globalAlpha = (n % 9) / 8;
      ctx.fillStyle = TONES[Math.floor(n / 9)];
      ctx.beginPath();
      for (let i = 0; i < dots.length; i += 3) ctx.rect(dots[i], dots[i + 1], dots[i + 2], dots[i + 2]);
      ctx.fill();
      dots.length = 0;
    });
    ctx.globalAlpha = 1;
  }
  function tick(now) {
    frame = 0;
    if (now - last > 30) { // about 30 drawings a second is smooth enough for a slow wave
      t += Math.min(60, now - last) / 1000;
      last = now;
      mx += (aim - mx) * 0.08;
      draw();
    }
    if (on && !calm.matches) ask();
  }
  const ask = () => { if (!frame) frame = requestAnimationFrame(tick); };
  new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio || 1, 1.25);
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = w * d; canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    draw();
  }).observe(hero);
  hero.addEventListener("pointermove", (e) => { aim = e.clientX / w - 0.5; });
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) ask(); }).observe(hero);
  calm.addEventListener("change", ask);
})();

/* ---------- Motion ---------- */
if (!calm.matches) {
  // Items below the fold wait, then rise in as they are reached.
  const items = document.querySelectorAll(".band h2, .filters, .card, .portrait, .about-text > p, .about-text > .btn, .sub, .edu li, .rows > div, .services article, .contact > div > p, .ways li, #contact-form");
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.transitionDelay = i * 70 + "ms";
      e.target.classList.remove("wait");
      seen.unobserve(e.target);
      setTimeout(() => { e.target.style.transitionDelay = ""; e.target.classList.remove("rise"); }, 900 + i * 70);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach((n) => {
    if (n.getBoundingClientRect().top < innerHeight) return;
    n.classList.add("rise", "wait");
    seen.observe(n);
  });

  // Cards lean toward the cursor, with a glow that follows it.
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) cards.forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const b = c.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      c.style.setProperty("--x", x * 100 + "%");
      c.style.setProperty("--y", y * 100 + "%");
      c.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 5}deg)`;
    });
    c.addEventListener("pointerleave", () => { c.style.transform = ""; });
  });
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
  let visible = true, frame = 0, last = 0, screen = [], grow = calm.matches ? 1 : 0, clock = 0;

  const turn = (p) => {
    const x = p.x * Math.cos(yaw) + p.z * Math.sin(yaw);
    const z = -p.x * Math.sin(yaw) + p.z * Math.cos(yaw);
    const y = p.y * Math.cos(pitch) - z * Math.sin(pitch);
    const z2 = p.y * Math.sin(pitch) + z * Math.cos(pitch);
    const k = 1 / (1 - z2 * 0.22);
    const r = R * (1 - (1 - grow) ** 3);
    return { x: w / 2 + x * r * k, y: h / 2 + y * r * k, z: z2 };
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
      ctx.globalAlpha = lit ? 0.4 + depth * 0.5 : 0.06 + depth * 0.32;
      ctx.strokeStyle = COLORS[PROJECTS[i].group];
      ctx.beginPath(); ctx.moveTo(screen[i].x, screen[i].y); ctx.lineTo(screen[j].x, screen[j].y); ctx.stroke();
    });
    ctx.globalAlpha = 1;
    // Two orbits, each with a satellite and a fading tail.
    [[0.42, 1.16, 5200, COLORS.ai], [-0.62, 1.25, 7600, COLORS.web]].forEach(([tilt, far, time, tone]) => {
      const at = (a) => {
        const x = Math.cos(a) * far, z = Math.sin(a) * far;
        return { x: w / 2 + (x * Math.cos(tilt) - z * 0.3 * Math.sin(tilt)) * R * grow, y: h / 2 + (x * Math.sin(tilt) + z * 0.3 * Math.cos(tilt)) * R * grow };
      };
      ctx.strokeStyle = "rgba(236,232,222,.1)";
      ctx.beginPath();
      for (let k = 0; k <= 90; k++) { const p = at((k / 90) * Math.PI * 2); k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }
      ctx.stroke();
      const head = (clock / time) * Math.PI * 2;
      ctx.fillStyle = tone;
      for (let k = 22; k >= 0; k--) {
        const p = at(head - k * 0.035);
        ctx.globalAlpha = (1 - k / 23) ** 2;
        ctx.beginPath(); ctx.arc(p.x, p.y, k ? 1.6 : 3.4, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
    });
    if (!calm.matches) joins.forEach(([i, j], n) => {
      const t = (clock / 2600 + n * 0.37) % 3; // each line lights up one third of the time
      if (t > 1) return;
      const a = screen[i], b = screen[j];
      ctx.globalAlpha = Math.sin(t * Math.PI) * (0.25 + 0.75 * ((a.z + b.z + 2) / 4));
      ctx.fillStyle = "#fff3d6";
      ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 1.9, 0, 7); ctx.fill();
    });
    ctx.globalAlpha = 1;
    screen.forEach((s, i) => {
      const depth = (s.z + 1) / 2;
      ctx.globalAlpha = i === hover ? 1 : 0.2 + depth * 0.8;
      ctx.fillStyle = i === hover ? "#fff" : COLORS[PROJECTS[i].group];
      if (depth > 0.5) {
        const a = ctx.globalAlpha;
        ctx.globalAlpha = 0.16;
        ctx.beginPath(); ctx.arc(s.x, s.y, PROJECTS[i].big ? 13 : 8, 0, 7); ctx.fill();
        ctx.globalAlpha = a;
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, (PROJECTS[i].big ? 4.5 : 2.8) * (0.6 + depth * 0.6) + (i === hover ? 3 : 0), 0, 7);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    // Name the four big projects when they face the viewer, and the hovered one.
    ctx.font = "500 13px 'Exo 2', 'Segoe UI', sans-serif";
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
    clock += dt;
    grow = Math.min(1, grow + dt / 1500);
    if (calm.matches) grow = 1;
    if (!drag && hover < 0 && !calm.matches) yaw += dt * (0.00013 + 0.0016 * (1 - grow));
    draw();
    if (visible && !calm.matches) ask();
  }
  const ask = () => { if (!frame) frame = requestAnimationFrame(tick); };

  function size() {
    const box = canvas.getBoundingClientRect();
    const d = Math.min(devicePixelRatio || 1, 2);
    w = box.width; h = box.height;
    R = Math.min(w, h) * 0.385;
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
    status.textContent = "The message was not sent. Try again, or email aahadrazaq@gmail.com.";
  } finally {
    btn.disabled = false;
  }
});
