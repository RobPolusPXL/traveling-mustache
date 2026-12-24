// Kop van de site: krijgt een achtergrond bij het scrollen; de uitklapmenu's openen met een tik
// op smalle schermen en op toestellen zonder muis. Met een muis opent css ze bij hover.
const bijScroll = () => document.body.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", bijScroll, { passive: true });
bijScroll();

const metTik = window.matchMedia("(max-width: 960px), (hover: none)");
const menus = [...document.querySelectorAll<HTMLElement>(".nav-dd")].map((el) => ({ el, link: el.querySelector("a")! }));

function open(menu?: HTMLElement) {
  document.body.classList.toggle("menu-open", !!menu);
  for (const { el, link } of menus) {
    el.classList.toggle("open", el === menu);
    link.setAttribute("aria-expanded", String(el === menu));
  }
}

for (const { el, link } of menus) {
  link.addEventListener("click", (e) => {
    if (!metTik.matches) return;
    e.preventDefault();
    open(el.classList.contains("open") ? undefined : el);
  });
}
document.addEventListener("click", (e) => {
  const doel = e.target as Element;
  if (!doel.closest(".nav-dd") || doel.closest(".nav-dd-panel a")) open();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") open(); });
metTik.addEventListener("change", () => open());
