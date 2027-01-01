// Сдержанное появление блоков по мотивам Fade Content в React Bits.
// Без внешней библиотеки: демо остаётся статическим сайтом для GitHub Pages.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const items = [...document.querySelectorAll('.reveal')];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  document.documentElement.classList.add('js-motion');
  items.forEach((item) => observer.observe(item));
}

