(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    document.documentElement.classList.add('js-motion');
  }
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.section-heading, .project-card, .expertise-inner>div:first-child, .expertise-list, .about-side, .about-main, .reviews-head, .review-track figure, .contact>div');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
    targets.forEach((element, index) => {
      element.classList.add('motion-item');
      if (element.matches('.project-card:nth-child(2), .review-track figure:nth-child(2)')) {
        element.style.setProperty('--motion-delay', '90ms');
      }
      if (element.matches('.review-track figure:nth-child(3)')) {
        element.style.setProperty('--motion-delay', '180ms');
      }
      observer.observe(element);
    });
  }
  const items = [...document.querySelectorAll('.expertise-list details')];
  items.forEach(item => item.addEventListener('toggle', () => {
    if (!item.open) return;
    items.forEach(other => { if (other !== item) other.open = false; });
  }));
})();

