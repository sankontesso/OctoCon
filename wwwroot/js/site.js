// FAQ-Akkordeon
document.addEventListener("DOMContentLoaded", function () {
  var questions = document.querySelectorAll(".faq-question");

  questions.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var answer = document.getElementById(btn.getAttribute("aria-controls"));

      btn.setAttribute("aria-expanded", String(!expanded));
      if (answer) {
        answer.classList.toggle("open", !expanded);
      }
    });
  });
});

// Sticky-Navbar: Glass-Effekt verstärken sobald gescrollt wird
document.addEventListener("DOMContentLoaded", function () {
  var header = document.querySelector(".site-header");
  if (!header) return;

  var ticking = false;

  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
    ticking = false;
  }

  document.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateHeader();
});

// Scroll-Reveal: Sektionen faden beim Scrollen ins Bild ein
document.addEventListener("DOMContentLoaded", function () {
  var targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach(function (el) {
      el.classList.add("in-view");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });
});
