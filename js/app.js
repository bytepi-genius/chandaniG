document.addEventListener('DOMContentLoaded', async () => {
  try {
    const profile = await DataLoader.loadProfile();
    const social = await DataLoader.loadSocial();

    const setText = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };

    setText('heroName', profile.fullName?.split(' ')[0]);
    setText('heroTagline', profile.shortIntro);
    setText('aboutName', profile.fullName);
    setText('aboutRole', (profile.designation || '') + (profile.company ? ' | ' + profile.company : ''));
    setText('aboutText', profile.about);
    setText('profName', profile.fullName);
    setText('profRole', profile.designation);
    setText('profCompany', profile.company);

    const hp = document.getElementById('heroProfileImg');
    if (hp && profile.profileImage) hp.src = profile.profileImage;
    const ai = document.getElementById('aboutImg');
    if (ai && profile.profileSecondaryImage) ai.src = profile.profileSecondaryImage;

    const il = document.getElementById('interestsList');
    if (il && Array.isArray(profile.interests)) {
      il.innerHTML = profile.interests.map(i => `<span>${i}</span>`).join('');
    }

    const ig = document.getElementById('instagramLink');
    if (ig && social.instagram) ig.href = social.instagram;
    const gh = document.getElementById('githubLink');
    if (gh && social.github) gh.href = social.github;

    if (typeof Lightbox !== 'undefined') Lightbox.init();
    if (typeof Animations !== 'undefined') Animations.init();
    if (typeof Gallery !== 'undefined') await Gallery.init();
    if (typeof Interactions !== 'undefined') Interactions.init();

    const loader = document.getElementById('loader');
    if (loader) setTimeout(() => loader.classList.add('hidden'), 350);
  } catch (err) {
    console.error('Init error:', err);
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }
});
