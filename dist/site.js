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
  document.querySelectorAll(".motion-hero ~ section .section-heading, .motion-hero ~ section article, .closing-inner").forEach((item) => {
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
