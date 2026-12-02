// Homepage polish: cursor spotlight on the question cards and a one-time
// fade-up for blocks that start below the fold. Styles live in _sass/_home-polish.scss.
(function () {
  // Spotlight: pass the cursor position to CSS.
  document.querySelectorAll(".question-card").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", event.clientX - rect.left + "px");
      card.style.setProperty("--my", event.clientY - rect.top + "px");
    });
  });

  // Scroll reveal. Anything already on screen is left alone.
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches || !window.IntersectionObserver) return;

  function show(element) {
    element.classList.remove("reveal-pending");
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        show(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );

  const targets = document.querySelectorAll("[data-reveal]");
  targets.forEach(function (element) {
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add("reveal-pending");
    // Add the transition one frame later so the hidden state itself does not animate.
    requestAnimationFrame(function () {
      element.classList.add("reveal-ready");
    });
    observer.observe(element);
  });

  // Keyboard focus and in-page jumps must never land on hidden content.
  document.addEventListener("focusin", function (event) {
    targets.forEach(function (element) {
      if (element.contains(event.target)) show(element);
    });
  });
  window.addEventListener("hashchange", function () {
    targets.forEach(show);
  });
  reducedMotion.addEventListener("change", function () {
    if (reducedMotion.matches) targets.forEach(show);
  });
})();
