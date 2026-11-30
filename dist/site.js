const menu = document.querySelector(".menu");
const navigation = document.querySelector("#navigation");

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  navigation.classList.toggle("open", open);
}

menu.addEventListener("click", () => {
  toggleMenu(menu.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});

window.lucide?.createIcons();

const journeyTabs = [...document.querySelectorAll(".journey [role=tab]")];

function selectJourneyTab(selected) {
  for (const tab of journeyTabs) {
    const active = tab === selected;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
}

journeyTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectJourneyTab(tab));
  tab.addEventListener("keydown", (event) => {
    const offsets = { ArrowRight: 1, ArrowLeft: -1 };
    const offset = offsets[event.key];
    if (offset === undefined && !["Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const last = journeyTabs.length - 1;
    const next = event.key === "Home" ? 0 : event.key === "End" ? last :
      (index + offset + journeyTabs.length) % journeyTabs.length;
    selectJourneyTab(journeyTabs[next]);
    journeyTabs[next].focus();
  });
});

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add("in-view");
      reveal.unobserve(target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reference-hero ~ section .section-heading, .reference-hero ~ section article, .closing-inner").forEach((item) => {
    item.classList.add("reveal");
    reveal.observe(item);
  });
}

const deviceToggle = document.querySelector("[data-device]");
deviceToggle?.addEventListener("click", () => {
  const mobile = deviceToggle.getAttribute("aria-pressed") !== "true";
  deviceToggle.setAttribute("aria-pressed", String(mobile));
  deviceToggle.firstChild.textContent = mobile ? "Ver no computador " : "Ver no celular ";
  deviceToggle.closest(".signup-stage").classList.toggle("mobile-preview", mobile);
});

const runFlow = document.querySelector("[data-run]");
runFlow?.addEventListener("click", async () => {
  const stage = runFlow.closest(".flow-stage");
  const nodes = [...stage.querySelectorAll("li")];
  const progress = stage.querySelector("progress");
  const status = stage.querySelector(".flow-status");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  runFlow.disabled = true;
  progress.value = 0;
  nodes.forEach(node => node.classList.remove("done"));
  status.textContent = "Simulação em andamento";
  for (const node of nodes) {
    if (!reduce) await new Promise(resolve => setTimeout(resolve, 560));
    node.classList.add("done");
    progress.value += 1;
  }
  status.textContent = "Simulação concluída · 3 de 3 etapas";
  runFlow.disabled = false;
});

const metricSelect = document.querySelector("[data-metric]");
function showMetric() {
  const metrics = {
    audience: [["Inscrições", "1.250", 100], ["Presenças", "900", 72], ["Oferta vista", "430", 34]],
    sales: [["Oferta vista", "430", 100], ["Vendas", "125", 29]],
  };
  document.querySelector(".demo-bars").innerHTML = metrics[metricSelect.value].map(([label, value, percent]) =>
    `<div><span>${label}</span><strong>${value}</strong><i style="--percent:${percent}%" aria-hidden="true"></i></div>`
  ).join("");
}
if (metricSelect) {
  metricSelect.addEventListener("change", showMetric);
  showMetric();
}

const heroLayout = document.querySelector(".reference-hero");
document.querySelector("[data-layout-switch]")?.addEventListener("click", () => {
  heroLayout.dataset.layout = String((Number(heroLayout.dataset.layout) + 1) % 3);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroLayout.querySelector(".reference-visuals").animate(
      [{ opacity: .2, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
      { duration: 420, easing: "ease-out" }
    );
  }
});

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const counter = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    const formatter = new Intl.NumberFormat("pt-BR");
    const started = performance.now();
    const value = Number(element.dataset.count);
    function update(time) {
      const t = Math.min(1, (time - started) / 900);
      element.textContent = formatter.format(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
    counter.unobserve(element);
  }), { threshold: .5 });
  document.querySelectorAll("[data-count]").forEach(element => counter.observe(element));
}

const exampleSlides = [...document.querySelectorAll(".example-slide")];
let activeExample = 0;
document.querySelectorAll("[data-slide]").forEach(button => {
  button.addEventListener("click", () => {
    activeExample = (activeExample + Number(button.dataset.slide) + exampleSlides.length) % exampleSlides.length;
    exampleSlides.forEach((slide, index) => { slide.hidden = index !== activeExample; });
    document.querySelector(".slide-position").textContent = `${activeExample + 1} / ${exampleSlides.length}`;
  });
});

const scrollHeadline = document.querySelector(".scroll-headline");
if (scrollHeadline) {
  const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
  const words = [...scrollHeadline.children];
  let frame = null;
  const clamp = value => Math.max(0, Math.min(1, value));

  function paintHeadline() {
    frame = null;
    const { top, height } = scrollHeadline.getBoundingClientRect();
    const start = innerHeight * .85;
    const end = Math.max(innerHeight * .24 - height, 0);
    const progress = clamp((start - top) / (start - end));
    words.forEach((word, index) => {
      const intensity = motionPreference.matches ? 1 : clamp(progress * (words.length + 3) / 3 - index / 3);
      word.style.setProperty("--word-light", `${Math.round(56 + 44 * intensity)}%`);
    });
  }

  function queueHeadline() {
    if (frame === null) frame = requestAnimationFrame(paintHeadline);
  }

  addEventListener("scroll", queueHeadline, { passive: true });
  addEventListener("resize", queueHeadline);
  motionPreference.addEventListener("change", queueHeadline);
  queueHeadline();
}

const problemCards = [...document.querySelectorAll(".problem-card")];
function activateProblem(activeCard) {
  problemCards.forEach(card => {
    const expanded = card === activeCard;
    card.querySelector(".problem-toggle").setAttribute("aria-expanded", String(expanded));
    card.querySelector(".problem-description").setAttribute("aria-hidden", String(!expanded));
  });
}

// Hover só em computador com mouse. No celular, o toque no card abre e fecha.
const canHover = matchMedia("(hover: hover) and (pointer: fine)");
problemCards.forEach(card => {
  const button = card.querySelector(".problem-toggle");
  card.addEventListener("mouseenter", () => { if (canHover.matches) activateProblem(card); });
  card.addEventListener("mouseleave", () => { if (canHover.matches) activateProblem(null); });
  // O clique é ouvido no card inteiro (o toque no botão e o teclado também chegam aqui).
  card.addEventListener("click", () => {
    if (canHover.matches && card.matches(":hover")) return activateProblem(card);
    activateProblem(button.getAttribute("aria-expanded") === "true" ? null : card);
  });
});

const pilotVideo = document.querySelector(".pilot-video");
const pilotPlay = document.querySelector(".pilot-play");
if (pilotVideo) {
  pilotVideo.muted = true;
  let visible = false;
  let loading = null;

  // O Safari do iPhone só toca vídeo se o servidor aceitar pedidos parciais (HTTP 206).
  // Como a hospedagem não aceita, baixamos o arquivo e tocamos a partir da memória.
  const load = () => loading ||= fetch(pilotVideo.dataset.src)
    .then((response) => {
      if (!response.ok) throw new Error(response.status);
      return response.blob();
    })
    .then((blob) => { pilotVideo.src = URL.createObjectURL(new Blob([blob], { type: "video/mp4" })); })
    .catch(() => { pilotVideo.src = pilotVideo.dataset.src; });

  const play = () => pilotVideo.play()?.catch((error) => {
    // Mostra o botão se o celular bloquear o play automático (ex.: modo pouca energia).
    if (pilotPlay && error.name === "NotAllowedError") pilotPlay.hidden = false;
  });
  const sync = () => {
    if (visible && !document.hidden) load().then(() => { if (visible) play(); });
    else pilotVideo.pause();
  };
  // No toque, o play precisa acontecer na hora, sem esperar o download.
  const tap = () => { if (pilotVideo.src) play(); else load().then(play); };

  pilotVideo.addEventListener("playing", () => { if (pilotPlay) pilotPlay.hidden = true; });
  pilotPlay?.addEventListener("click", tap);
  pilotVideo.addEventListener("click", tap);
  document.addEventListener("visibilitychange", sync);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => { if (entry.isIntersecting) load(); }, { rootMargin: "800px 0px" }).observe(pilotVideo);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.2 }).observe(pilotVideo);
  } else {
    visible = true;
    sync();
  }
}

/* Marca em caracteres: a palavra é desenhada por uma grade de caracteres.
   Onde o mouse (ou o dedo) passa, os caracteres acendem e embaralham. */
document.querySelectorAll("canvas[data-glyph-text]").forEach((canvas) => {
  const ctx = canvas.getContext("2d");
  const text = canvas.dataset.glyphText;
  const box = canvas.parentElement;
  const host = box.closest(".closing") || box;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CHARS = "01<>/\\|[]{}=+*#%$@&?!:;~^";
  const pick = () => CHARS[(Math.random() * CHARS.length) | 0];
  let cols = 0, rows = 0, cell = 0, cells = [], w = 0, h = 0, dpr = 1;
  let pointer = null, visible = false, raf = 0;

  function build() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = box.clientWidth; h = box.clientHeight;
    if (!w || !h) return;
    canvas.width = w * dpr; canvas.height = h * dpr;
    cell = w < 640 ? 5 : 7;
    cols = Math.ceil(w / cell); rows = Math.ceil(h / cell);
    // Desenha a palavra numa tela pequena e mede quanto de cada célula ela cobre.
    const off = document.createElement("canvas");
    off.width = cols; off.height = rows;
    const o = off.getContext("2d");
    const family = getComputedStyle(document.querySelector(".closing h2") || document.body).fontFamily;
    let size = rows * 0.7;
    o.font = `400 ${size}px ${family}`;
    const fit = (cols * 0.98) / o.measureText(text).width;
    size = Math.min(size, size * fit);
    o.font = `400 ${size}px ${family}`;
    o.textAlign = "center"; o.textBaseline = "alphabetic";
    o.fillStyle = "#fff";
    o.textBaseline = "middle";
    o.fillText(text, cols / 2, rows * 0.55);
    const data = o.getImageData(0, 0, cols, rows).data;
    cells = Array.from({ length: cols * rows }, (_, i) => ({
      base: data[i * 4 + 3] / 255, glow: 0, ch: pick(),
    }));
    draw();
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.font = `600 ${cell * 1.05}px ui-monospace, Menlo, monospace`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (let i = 0; i < cells.length; i++) {
      const c = cells[i];
      const x = (i % cols) * cell + cell / 2, y = ((i / cols) | 0) * cell + cell / 2;
      if (c.glow > 0.02) {
        ctx.fillStyle = `rgba(148,239,206,${Math.min(1, 0.2 + c.glow) * (c.base > 0.08 ? 1 : 0.35)})`;
        ctx.fillText(c.ch, x, y);
      } else if (c.base > 0.08) {
        ctx.fillStyle = `rgba(218,230,225,${0.05 + c.base * 0.26})`;
        ctx.fillText(c.ch, x, y);
      } else {
        ctx.fillStyle = "rgba(218,230,225,.045)";
        ctx.fillRect(x - 0.5, y - 0.5, 1, 1);
      }
    }
  }

  function tick() {
    raf = 0;
    let active = false;
    if (pointer) {
      const R = Math.max(5, Math.round(60 / cell));
      const px = (pointer[0] / cell) | 0, py = (pointer[1] / cell) | 0;
      for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
        const cx = px + x, cy = py + y;
        if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) continue;
        const d = Math.hypot(x, y) / R;
        if (d > 1) continue;
        const c = cells[cy * cols + cx];
        c.glow = Math.max(c.glow, 1 - d);
        if (Math.random() < 0.5) c.ch = pick();
      }
    }
    for (const c of cells) {
      if (c.glow > 0.02) { c.glow *= 0.9; active = true; if (Math.random() < 0.15) c.ch = pick(); }
      else if (c.base > 0.08 && Math.random() < 0.004) c.ch = pick();
    }
    draw();
    if (visible) raf = requestAnimationFrame(tick);
  }

  const start = () => { if (!raf && !still && visible) raf = requestAnimationFrame(tick); };
  const move = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer = [e.clientX - r.left, e.clientY - r.top];
    if (still) { pointer = null; return; }
    start();
  };
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerdown", move);
  host.addEventListener("pointerleave", () => { pointer = null; });
  host.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") pointer = null; });
  host.addEventListener("pointercancel", () => { pointer = null; });

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) start(); else { cancelAnimationFrame(raf); raf = 0; }
  }).observe(host);
  new ResizeObserver(build).observe(box);
  (document.fonts?.ready || Promise.resolve()).then(build);
});
