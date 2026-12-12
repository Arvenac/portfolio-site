(() => {
  if (!('IntersectionObserver' in window) || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const observer = new IntersectionObserver((items) => {
    for (const item of items) {
      if (!item.isIntersecting) continue;
      item.target.classList.add('motion-in');
      observer.unobserve(item.target);
    }
  }, { threshold: 0.17 });
  document.querySelectorAll('.section-head, .feature-copy, .project, .timeline li').forEach((block) => {
    // Text already in view stays visible rather than flashing as scripts load.
    if (block.getBoundingClientRect().top > innerHeight) observer.observe(block);
  });
})();
