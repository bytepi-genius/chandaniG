const Interactions = {
  photos: [],
  init() {
    this.backToTop();
    this.randomMemory();
    this.timeline();
  },
  backToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 500));
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  },
  randomMemory() {
    const btn = document.getElementById('randomMemory');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      if (!this.photos.length) {
        const d = await DataLoader.loadGallery();
        this.photos = d.photos || [];
      }
      if (!this.photos.length) return;
      Lightbox.open(this.photos, Math.floor(Math.random() * this.photos.length));
    });
  },
  async timeline() {
    const c = document.getElementById('timelineContainer');
    if (!c) return;
    const d = await DataLoader.loadTimeline();
    const items = d.timeline || [];
    c.innerHTML = '';
    items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'timeline-item reveal';
      el.innerHTML = `
        <div class="timeline-card">
          <img src="${item.image}" alt="${item.title}" loading="lazy" onerror="this.style.display='none'">
          <div class="timeline-body">
            <div class="timeline-date">${item.date}</div>
            <h4>${item.title}</h4>
            <p>${item.caption}</p>
          </div>
        </div>`;
      c.appendChild(el);
    });
    if (typeof Animations !== 'undefined') Animations.reveal();
  }
};
