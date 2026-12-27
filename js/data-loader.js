// data-loader.js - loads all JSON data using Fetch API
const DataLoader = {
  async loadProfile() {
    const res = await fetch('data/profile.json');
    if (!res.ok) throw new Error('Failed to load profile.json');
    return res.json();
  },
  async loadAlbums() {
    const res = await fetch('data/albums.json');
    if (!res.ok) throw new Error('Failed to load albums.json');
    return res.json();
  },
  async loadGallery() {
    const res = await fetch('data/gallery.json');
    if (!res.ok) throw new Error('Failed to load gallery.json');
    return res.json();
  },
  async loadTimeline() {
    const res = await fetch('data/timeline.json');
    if (!res.ok) throw new Error('Failed to load timeline.json');
    return res.json();
  },
  async loadSocial() {
    const res = await fetch('data/social.json');
    if (!res.ok) throw new Error('Failed to load social.json');
    return res.json();
  }
};
