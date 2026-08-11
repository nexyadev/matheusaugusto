const WHATSAPP_LINKS = {
  principal:
    "https://wa.me/5541996989769?text=Olá%20Matheus!%20Vim%20pelo%20seu%20site%20e%20quero%20conhecer%20as%20possibilidades.",
  imovel:
    "https://wa.me/5541996989769?text=Olá%20Matheus!%20Quero%20planejar%20a%20conquista%20do%20meu%20imóvel.",
  veiculo:
    "https://wa.me/5541996989769?text=Olá%20Matheus!%20Quero%20planejar%20a%20conquista%20do%20meu%20veículo.",
  patrimonio:
    "https://wa.me/5541996989769?text=Olá%20Matheus!%20Quero%20conhecer%20as%20possibilidades%20de%20planejamento%20patrimonial.",
};
function initializeWhatsAppLinks() {
  document.querySelectorAll("[data-wa]").forEach((link) => {
    link.href = WHATSAPP_LINKS[link.dataset.wa] || WHATSAPP_LINKS.principal;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

function initializeHeader() {
  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (!header || !menuButton || !mobileMenu) return;

  const close = () => {
    mobileMenu.classList.remove("open");
    menuButton.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };
  menuButton.addEventListener("click", () => {
    const open = !mobileMenu.classList.contains("open");
    mobileMenu.classList.toggle("open", open);
    menuButton.classList.toggle("active", open);
    menuButton.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  });
  mobileMenu
    .querySelectorAll("a")
    .forEach((link) => link.addEventListener("click", close));
  addEventListener("resize", () => {
    if (innerWidth > 1020) close();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
  const scroll = () => header.classList.toggle("scrolled", scrollY > 8);
  scroll();
  addEventListener("scroll", scroll, { passive: true });
}
function initializeRevealAnimations() {
  const elements = document.querySelectorAll(".fade-up, .reveal");
  if (
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const o = new IntersectionObserver(
    (entries) =>
      entries.forEach((x) => {
        if (x.isIntersecting) {
          x.target.classList.add("is-visible");
          o.unobserve(x.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -30px" },
  );
  elements.forEach((element) => o.observe(element));
}

function initializeTestimonials() {
  const track = document.querySelector(".testimonial-track"),
    cards = [...document.querySelectorAll(".testimonial-card")],
    dots = document.querySelector(".carousel-dots"),
    prev = document.querySelector(".prev"),
    next = document.querySelector(".next");

  if (!track || !dots || !prev || !next || cards.length === 0) return;

  let current = 0,
    start = 0;
  const visible = () => (innerWidth <= 760 ? 1 : innerWidth <= 1000 ? 2 : 3);
  const gap = () => (innerWidth <= 760 ? 14 : 18);
  cards.forEach((_, i) => {
    const d = document.createElement("button");
    d.className = "carousel-dot";
    d.setAttribute("aria-label", `Ir para depoimento ${i + 1}`);
    d.onclick = () => go(i);
    dots.append(d);
  });
  function go(i) {
    const max = Math.max(0, cards.length - visible());
    current = Math.max(0, Math.min(i, max));
    track.style.transform = `translateX(-${current * (cards[0].getBoundingClientRect().width + gap())}px)`;
    [...dots.children].forEach((d, n) => {
      d.classList.toggle("active", n === current);
      d.hidden = n > max;
    });
    prev.disabled = current === 0;
    next.disabled = current === max;
  }
  prev.onclick = () => go(current - 1);
  next.onclick = () => go(current + 1);
  track.addEventListener("touchstart", (e) => (start = e.touches[0].clientX), {
    passive: true,
  });
  track.addEventListener(
    "touchend",
    (e) => {
      const d = e.changedTouches[0].clientX - start;
      if (Math.abs(d) > 45) go(current + (d < 0 ? 1 : -1));
    },
    { passive: true },
  );
  let timer;
  addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => go(0), 120);
  });
  go(0);
}
document.addEventListener("DOMContentLoaded", () => {
  initializeWhatsAppLinks();
  initializeHeader();
  initializeRevealAnimations();
  initializeTestimonials();
});
