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

problemCards.forEach(card => {
  const button = card.querySelector(".problem-toggle");
  card.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") activateProblem(card);
  });
  card.addEventListener("pointerleave", event => {
    if (event.pointerType === "mouse") activateProblem(null);
  });
  button.addEventListener("click", event => {
    if (event.pointerType === "mouse" && card.matches(":hover")) return;
    activateProblem(button.getAttribute("aria-expanded") === "true" ? null : card);
  });
});

const pilotVideo = document.querySelector('.pilot-video');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (pilotVideo && 'IntersectionObserver' in window) {
  let visible = false;
  function syncPilotPlayback() {
    if (visible && !document.hidden && !reducedMotion.matches) {
      pilotVideo.play().catch(() => {});
    } else {
      pilotVideo.pause();
    }
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPilotPlayback();
  }, { threshold: 0.25 }).observe(pilotVideo);
  document.addEventListener('visibilitychange', syncPilotPlayback);
  reducedMotion.addEventListener('change', syncPilotPlayback);
}
