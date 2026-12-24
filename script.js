(() => {
  const thumbs = Array.from(document.querySelectorAll('.thumb'));
  const mainImage = document.getElementById('mainImage');
  const stageButton = document.getElementById('stageButton');
  const galleryCaption = document.getElementById('galleryCaption');
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  const images = thumbs.map((btn) => ({
    full: btn.dataset.full,
    caption: btn.dataset.caption || '',
    alt: btn.dataset.alt || ''
  }));

  // Preload full-size images so switching between them feels instant.
  const cache = new Map();
  images.forEach(({ full }, i) => {
    if (i === 0) return;
    const img = new Image();
    img.src = full;
    cache.set(full, img);
  });

  let activeIndex = 0;
  let returnFocusTo = null;
  let touchStartX = 0;

  function renderMain(index) {
    const item = images[index];
    if (!item) return;
    activeIndex = index;

    stageButton.classList.add('is-loading');
    const loader = cache.get(item.full) || new Image();
    if (!cache.has(item.full)) {
      loader.src = item.full;
      cache.set(item.full, loader);
    }

    const show = () => {
      if (images[activeIndex].full !== item.full) return;
      mainImage.src = item.full;
      mainImage.alt = item.alt;
      galleryCaption.textContent = item.caption;
      stageButton.classList.remove('is-loading');
    };

    if (loader.complete && loader.naturalWidth) show();
    else loader.addEventListener('load', show, { once: true });
    loader.addEventListener('error', () => stageButton.classList.remove('is-loading'), { once: true });

    thumbs.forEach((btn, i) => {
      const isActive = i === index;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function renderLightbox(index) {
    activeIndex = (index + images.length) % images.length;
    const item = images[activeIndex];
    lbImage.src = item.full;
    lbImage.alt = item.alt;
    lbCaption.textContent = `${item.caption} · ${activeIndex + 1} / ${images.length}`;
    renderMain(activeIndex);
  }

  function openLightbox(index, trigger) {
    returnFocusTo = trigger || document.activeElement;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (returnFocusTo && typeof returnFocusTo.focus === 'function') returnFocusTo.focus();
  }

  thumbs.forEach((btn, i) => {
    btn.addEventListener('click', () => renderMain(i));
  });

  stageButton.addEventListener('click', () => openLightbox(activeIndex, stageButton));
  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => renderLightbox(activeIndex - 1));
  lbNext.addEventListener('click', () => renderLightbox(activeIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') renderLightbox(activeIndex - 1);
    else if (e.key === 'ArrowRight') renderLightbox(activeIndex + 1);
  });

  lightbox.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    if (e.changedTouches.length !== 1) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 50) renderLightbox(activeIndex + (delta < 0 ? 1 : -1));
  }, { passive: true });
})();
