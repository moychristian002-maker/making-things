// Sketchbook motion: photos "settle" onto the page as they scroll into view, as if just
// taped down (lifted and a little more turned, then landing at their own tilt). Anything
// already on screen when the page loads is left alone. The handwritten titles' write-on
// is pure CSS (.write-on in style.css). All of it is skipped with reduced motion.
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const targets = [...document.querySelectorAll(".print, .section-text, .reflect, .index-card, .booklet")];
  const waiting = targets.filter((el) => el.getBoundingClientRect().top > innerHeight * 0.95);
  waiting.forEach((el) => el.classList.add("pending"));
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, k) => {
      setTimeout(() => e.target.classList.remove("pending"), k * 90);
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  waiting.forEach((el) => io.observe(el));
})();
