const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const counters = document.querySelectorAll(".counter");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector(".form-status");

// Keep the mobile menu accessible and close it after a section is selected.
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("nav-open", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  });
});

// Count up statistics only once, when the results panel enters the viewport.
const animateCounter = (counter) => {
  const target = Number(counter.dataset.target);
  const duration = 1700;
  const startTime = performance.now();

  const tick = (currentTime) => {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    counter.textContent = Math.floor(easedProgress * target).toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      counter.textContent = target.toLocaleString();
    }
  };

  requestAnimationFrame(tick);
};

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

counters.forEach((counter) => counterObserver.observe(counter));

// Demo form behavior confirms the UI is working without sending external data.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name").toString().trim();

  formStatus.textContent = `Thanks, ${name || "there"}. Your message is ready to send.`;
  contactForm.reset();
});
