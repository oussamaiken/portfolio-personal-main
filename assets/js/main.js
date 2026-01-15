// ===== Helpers =====
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ===== Year in footer =====
$("#year").textContent = new Date().getFullYear();

// ===== Mobile nav =====
const navToggle = $("#navToggle");
const navMenu = $("#navMenu");

navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

$$(".nav__link").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!navMenu.classList.contains("is-open")) return;
  const isClickInside = navMenu.contains(e.target) || navToggle.contains(e.target);
  if (!isClickInside) {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// ===== Topbar style on scroll =====
const topbar = $("#topbar");
const setTopbar = () => topbar.classList.toggle("is-solid", window.scrollY > 12);
setTopbar();
window.addEventListener("scroll", setTopbar, { passive: true });

// ===== Parallax (JS-driven, smooth) =====
const layers = $$(".layer[data-parallax]");
let latestY = 0;
let rafId = null;

function applyParallax() {
  rafId = null;
  const y = latestY;

  // Move layers at different speeds
  layers.forEach(layer => {
    const speed = parseFloat(layer.dataset.parallax || "0.3");
    // A little X drift for extra depth
    const x = (y * speed) * 0.06;
    layer.style.transform = `translate3d(${x}px, ${y * speed}px, 0)`;
  });
}

function onScroll() {
  latestY = window.scrollY;
  if (!rafId) rafId = requestAnimationFrame(applyParallax);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== Scroll Reveal (IntersectionObserver) =====
const revealEls = $$(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const delay = Number(el.dataset.revealDelay || 0);
    setTimeout(() => el.classList.add("is-visible"), delay);
    io.unobserve(el);
  });
}, { threshold: 0.12 });

revealEls.forEach(el => io.observe(el));

// ===== Project Filter =====
const pills = $$(".pill");
const projects = $$(".project");

pills.forEach(btn => {
  btn.addEventListener("click", () => {
    pills.forEach(p => p.classList.remove("is-active"));
    btn.classList.add("is-active");

    const filter = btn.dataset.filter;
    projects.forEach(card => {
      const cat = card.dataset.cat;
      const show = filter === "all" || filter === cat;
      card.style.display = show ? "" : "none";
    });
  });
});

// ===== Counters (smooth count-up once visible) =====
const counterSpans = $$("[data-counter]");
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    const target = Number(el.dataset.counter || 0);
    const duration = 900;
    const start = performance.now();

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const value = Math.floor(target * (0.15 + 0.85 * t));
      el.textContent = String(value);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = String(target);
    }

    requestAnimationFrame(tick);
    counterIO.unobserve(el);
  });
}, { threshold: 0.6 });

counterSpans.forEach(el => counterIO.observe(el));
// ===== Contact Form (mailto) =====
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const subject = `Contact from ${name}`;
  const body = `Name: ${name}%0AEmail: ${email}%0A%0AMessage:%0A${message}`;

  window.location.href = `mailto:oussama@example.com?subject=${subject}&body=${body}`;
});
