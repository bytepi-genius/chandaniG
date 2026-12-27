const Gallery = {
  albums: [], photos: [], currentAlbum: 'all',

  async init() {
    const a = await DataLoader.loadAlbums();
    const g = await DataLoader.loadGallery();
    this.albums = a.albums || [];
    this.photos = g.photos || [];
    this.renderFilters();
    this.renderAlbums();
    this.renderFeatured();
    this.setupSearch();
    this.setupBackButton();
  },

  renderFilters() {
    const c = document.getElementById('albumFilters');
    if (!c) return;
    c.innerHTML = '';
    const all = document.createElement('button');
    all.className = 'filter-btn active';
    all.textContent = 'All';
    all.dataset.filter = 'all';
    all.addEventListener('click', () => this.filterAlbums('all'));
    c.appendChild(all);
    this.albums.forEach(al => {
      if (al.id === 'all') return;
      const b = document.createElement('button');
      b.className = 'filter-btn';
      b.textContent = al.title;
      b.dataset.filter = al.id;
      b.addEventListener('click', () => this.filterAlbums(al.id));
      c.appendChild(b);
    });
  },

  filterAlbums(filter) {
    this.currentAlbum = filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
    const grid = document.getElementById('albumsGrid');
    const view = document.getElementById('galleryView');
    if (grid) grid.hidden = false;
    if (view) view.hidden = true;
    this.renderAlbums(filter);
  },

  renderAlbums(filter = 'all') {
    const grid = document.getElementById('albumsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const list = filter === 'all'
      ? this.albums.filter(a => a.id !== 'all')
      : this.albums.filter(a => a.id === filter);

    list.forEach(album => {
      const count = this.photos.filter(p => p.albumId === album.id).length;
      const card = document.createElement('article');
      card.className = 'album-card';
      card.innerHTML = `
        <img src="${album.cover}" alt="${album.title}" loading="lazy" onerror="this.style.opacity='0'">
        <span class="album-count">${count} photos</span>
        <div class="album-meta">
          <h3>${album.title}</h3>
          <p>${album.description || ''}</p>
        </div>`;
      card.addEventListener('click', () => this.openAlbum(album.id));
      grid.appendChild(card);
    });
  },

  openAlbum(id) {
    const album = this.albums.find(a => a.id === id);
    if (!album) return;
    const photos = this.photos.filter(p => p.albumId === id);
    this.renderGallery(album, photos);
  },

  renderGallery(album, photos) {
    const ag = document.getElementById('albumsGrid');
    const gv = document.getElementById('galleryView');
    const gg = document.getElementById('galleryGrid');
    const gt = document.getElementById('galleryTitle');
    const gc = document.getElementById('galleryCount');
    const ge = document.getElementById('galleryEmpty');
    if (ag) ag.hidden = true;
    if (gv) gv.hidden = false;
    if (gt) gt.textContent = album.title;
    if (gc) gc.textContent = photos.length + ' photographs';
    if (gg) gg.innerHTML = '';
    if (photos.length === 0) { if (ge) ge.hidden = false; return; }
    if (ge) ge.hidden = true;
    photos.forEach(photo => {
      const item = document.createElement('div');
      item.className = 'gallery-item';
      item.innerHTML = `
        <img src="${photo.image}" alt="${photo.title}" loading="lazy" onerror="this.parentElement.style.display='none'">
        <div class="gallery-item-caption"><h5>${photo.title}</h5><p>${photo.caption || ''}</p></div>`;
      item.addEventListener('click', () => Lightbox.open(photos, photos.indexOf(photo)));
      gg.appendChild(item);
    });
    gv.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  renderFeatured() {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const f = this.photos.filter(p => p.featured).slice(0, 4);
    f.forEach(photo => {
      const item = document.createElement('div');
      item.className = 'featured-item';
      item.innerHTML = `
        <img src="${photo.image}" alt="${photo.title}" loading="lazy" onerror="this.parentElement.style.display='none'">
        <div class="featured-cap"><h5>${photo.title}</h5><p>${photo.caption || ''}</p></div>`;
      item.addEventListener('click', () => Lightbox.open(f, f.indexOf(photo)));
      grid.appendChild(item);
    });
  },

  setupSearch() {
    const input = document.getElementById('searchInput');
    if (!input) return;
    let t;
    input.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => this.applySearch(input.value.trim().toLowerCase()), 220);
    });
  },

  applySearch(q) {
    const ag = document.getElementById('albumsGrid');
    const gv = document.getElementById('galleryView');
    if (!q) { if (ag) ag.hidden = false; if (gv) gv.hidden = true; return; }
    const m = this.photos.filter(p =>
      (p.title && p.title.toLowerCase().includes(q)) ||
      (p.caption && p.caption.toLowerCase().includes(q)));
    if (ag) ag.hidden = true;
    if (gv) gv.hidden = false;
    const gt = document.getElementById('galleryTitle');
    const gc = document.getElementById('galleryCount');
    if (gt) gt.textContent = 'Search: "' + q + '"';
    if (gc) gc.textContent = m.length + ' results';
    const gg = document.getElementById('galleryGrid');
    if (gg) gg.innerHTML = '';
    const ge = document.getElementById('galleryEmpty');
    if (m.length === 0) { if (ge) ge.hidden = false; return; }
    if (ge) ge.hidden = true;
    m.forEach(photo => {
      const item = document.createElement('div');
      item.className = 'gallery-item';
      item.innerHTML = `
        <img src="${photo.image}" alt="${photo.title}" loading="lazy" onerror="this.parentElement.style.display='none'">
        <div class="gallery-item-caption"><h5>${photo.title}</h5><p>${photo.caption || ''}</p></div>`;
      item.addEventListener('click', () => Lightbox.open(m, m.indexOf(photo)));
      gg.appendChild(item);
    });
  },

  setupBackButton() {
    const b = document.getElementById('backToAlbums');
    if (!b) return;
    b.addEventListener('click', () => {
      const ag = document.getElementById('albumsGrid');
      const gv = document.getElementById('galleryView');
      if (ag) ag.hidden = false;
      if (gv) gv.hidden = true;
      this.currentAlbum = 'all';
      document.querySelectorAll('.filter-btn').forEach(x => x.classList.toggle('active', x.dataset.filter === 'all'));
      this.renderAlbums();
    });
  }
};
