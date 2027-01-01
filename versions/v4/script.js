(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Split Text-inspired two-line reveal: only wrap existing headline lines.
  const title = document.querySelector('.hero h1');
  if (title && !reduceMotion) {
    title.innerHTML = title.innerHTML.split(/<br\s*\/?\s*>/i).map((line) => `<span class="line"><span>${line}</span></span>`).join('');
  }

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
    document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
    const heroImage = document.querySelector('.hero-visual');
    if (heroImage) requestAnimationFrame(() => heroImage.classList.add('is-ready'));
  }

  // Magnet interaction follows the React Bits idea; it runs only for mouse/trackpad.
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.header-link, .contact-button').forEach((button) => {
      button.classList.add('magnet');
      button.addEventListener('pointermove', (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        button.style.setProperty('--mx', `${x * 0.08}px`);
        button.style.setProperty('--my', `${y * 0.12}px`);
      }, { passive: true });
      button.addEventListener('pointerleave', () => {
        button.style.setProperty('--mx', '0px');
        button.style.setProperty('--my', '0px');
      }, { passive: true });
    });
  }

  document.documentElement.classList.add('js-motion');
})();

