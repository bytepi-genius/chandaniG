const Animations = {
  init() {
    this.reveal();
    this.imageStates();
  },
  reveal() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  },
  imageStates() {
    setTimeout(() => {
      document.querySelectorAll('.hero-frame img, .about-visual img, .professional-visual img').forEach(img => {
        if (img.complete && img.naturalWidth > 0) img.classList.add('loaded');
        else img.addEventListener('load', () => img.classList.add('loaded'));
      });
    }, 120);
  }
};
