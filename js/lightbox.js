const Lightbox = {
  photos: [], index: 0, el: null,

  init() {
    this.el = document.getElementById('lightbox');
    if (!this.el) return;

    if (!document.getElementById('lightboxCounter')) {
      const c = document.createElement('div');
      c.id = 'lightboxCounter';
      c.className = 'lightbox-counter';
      this.el.appendChild(c);
    }

    document.getElementById('lightboxClose').addEventListener('click', () => this.close());
    document.getElementById('lightboxPrev').addEventListener('click', () => this.prev());
    document.getElementById('lightboxNext').addEventListener('click', () => this.next());
    this.el.addEventListener('click', e => { if (e.target === this.el) this.close(); });

    const img = document.getElementById('lightboxImg');
    img.addEventListener('click', e => { e.stopPropagation(); img.classList.toggle('zoomed'); });

    document.addEventListener('keydown', e => {
      if (this.el.hidden) return;
      if (e.key === 'Escape') this.close();
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });

    let sx = 0, sy = 0;
    this.el.addEventListener('touchstart', e => { sx = e.changedTouches[0].screenX; sy = e.changedTouches[0].screenY; }, { passive: true });
    this.el.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].screenX - sx;
      const dy = e.changedTouches[0].screenY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) this.next(); else this.prev();
      }
    }, { passive: true });
  },

  open(photos, index) {
    if (!photos || !photos.length) return;
    this.photos = photos;
    this.index = index;
    this.render();
    this.el.hidden = false;
    requestAnimationFrame(() => this.el.classList.add('active'));
    document.body.style.overflow = 'hidden';
  },

  close() {
    const img = document.getElementById('lightboxImg');
    if (img) img.classList.remove('zoomed');
    this.el.classList.remove('active');
    setTimeout(() => { this.el.hidden = true; document.body.style.overflow = ''; }, 280);
  },

  prev() { this.index = (this.index - 1 + this.photos.length) % this.photos.length; this.render(); },
  next() { this.index = (this.index + 1) % this.photos.length; this.render(); },

  render() {
    const p = this.photos[this.index];
    if (!p) return;
    const img = document.getElementById('lightboxImg');
    img.classList.remove('zoomed');
    img.src = p.image;
    img.alt = p.title || '';
    const t = document.getElementById('lightboxTitle');
    const c = document.getElementById('lightboxCaption');
    if (t) t.textContent = p.title || '';
    if (c) c.textContent = p.caption || '';
    const counter = document.getElementById('lightboxCounter');
    if (counter) counter.textContent = (this.index + 1) + ' / ' + this.photos.length;
    img.style.animation = 'none'; img.offsetHeight; img.style.animation = '';
  }
};
