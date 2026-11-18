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
