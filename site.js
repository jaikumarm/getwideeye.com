const PHOTOS = [
  {
    id: '01',
    filename: 'hvitserkur-surf.jpg',
    title: 'Basalt sea stack',
    alt: 'Black volcanic basalt sea stack rising from North Atlantic surf on a dark sand beach',
    webp: '/img/photo-01.webp',
    jpg: '/img/photo-01.jpg',
    thumb: '/img/thumb-01.webp',
    exif: {
      camera: 'Sony A7R V',
      lens: 'FE 24-70mm f/2.8 GM II',
      focal: '52 mm',
      iso: '100',
      aperture: 'f/11',
      shutter: '1/4 s',
      location: 'Vatnsnes, IS',
      captured: '2026-02-11',
      dimensions: '6336 x 7920'
    }
  },
  {
    id: '02',
    filename: 'vatnajokull-ice-cave.jpg',
    title: 'Glacial ice cave',
    alt: 'Translucent cobalt and cyan glacial ice arches looking out onto snow',
    webp: '/img/photo-02.webp',
    jpg: '/img/photo-02.jpg',
    thumb: '/img/thumb-02.webp',
    exif: {
      camera: 'Sony A7R V',
      lens: 'FE 16-35mm f/2.8 GM',
      focal: '18 mm',
      iso: '200',
      aperture: 'f/8',
      shutter: '1/15 s',
      location: 'Vatnajokull, IS',
      captured: '2026-02-13',
      dimensions: '6336 x 7920'
    }
  },
  {
    id: '03',
    filename: 'gullfoss-rim-light.jpg',
    title: 'Glacial canyon waterfall',
    alt: 'Glacial waterfall plunging into a misty volcanic canyon lit by low golden sun',
    webp: '/img/photo-03.webp',
    jpg: '/img/photo-03.jpg',
    thumb: '/img/thumb-03.webp',
    exif: {
      camera: 'Sony A7R V',
      lens: 'FE 24-70mm f/2.8 GM II',
      focal: '35 mm',
      iso: '100',
      aperture: 'f/9',
      shutter: '1/60 s',
      location: 'South Highlands, IS',
      captured: '2026-02-14',
      dimensions: '6336 x 7920'
    }
  },
  {
    id: '04',
    filename: 'aurora-kirkjufell.jpg',
    title: 'Aurora reflection',
    alt: 'Emerald aurora borealis ribbons sweeping over a dark starry sky and mirrored coastal water',
    webp: '/img/photo-04.webp',
    jpg: '/img/photo-04.jpg',
    thumb: '/img/thumb-04.webp',
    exif: {
      camera: 'Sony A7R V',
      lens: 'FE 16-35mm f/2.8 GM',
      focal: '20 mm',
      iso: '1600',
      aperture: 'f/2.8',
      shutter: '8 s',
      location: 'Snaefellsnes, IS',
      captured: '2026-02-15',
      dimensions: '6336 x 7920'
    }
  },
  {
    id: '05',
    filename: 'haifoss-basalt-cliff.jpg',
    title: 'Highland basalt falls',
    alt: 'Tall slender waterfall dropping down a sheer dark basalt cliff with snow and moss',
    webp: '/img/photo-05.webp',
    jpg: '/img/photo-05.jpg',
    thumb: '/img/thumb-05.webp',
    exif: {
      camera: 'Sony A7R V',
      lens: 'FE 24-70mm f/2.8 GM II',
      focal: '40 mm',
      iso: '125',
      aperture: 'f/10',
      shutter: '1/10 s',
      location: 'Thjorsardalur, IS',
      captured: '2026-02-17',
      dimensions: '6336 x 7920'
    }
  },
  {
    id: '06',
    filename: 'fjadrargljufur-river.jpg',
    title: 'Moss canyon river',
    alt: 'Winding teal glacial river threading between steep moss-covered basalt canyon walls',
    webp: '/img/photo-06.webp',
    jpg: '/img/photo-06.jpg',
    thumb: '/img/thumb-06.webp',
    exif: {
      camera: 'Sony A7R V',
      lens: 'FE 24-70mm f/2.8 GM II',
      focal: '28 mm',
      iso: '100',
      aperture: 'f/8',
      shutter: '1/50 s',
      location: 'Kirkjubaejarklaustur, IS',
      captured: '2026-02-19',
      dimensions: '6336 x 7920'
    }
  },
  {
    id: '07',
    filename: 'stokksnes-blue-hour.jpg',
    title: 'Twilight volcanic ridge',
    alt: 'Snow-laced volcanic mountain ridge under deep twilight sky with drifting mist over black plains',
    webp: '/img/photo-07.webp',
    jpg: '/img/photo-07.jpg',
    thumb: '/img/thumb-07.webp',
    exif: {
      camera: 'Sony A7R V',
      lens: 'FE 70-200mm f/2.8 GM II',
      focal: '78 mm',
      iso: '400',
      aperture: 'f/5.6',
      shutter: '1/8 s',
      location: 'Stokksnes, IS',
      captured: '2026-02-20',
      dimensions: '6336 x 7920'
    }
  }
];

const SHORTCUT_DESCRIPTIONS = {
  ArrowLeft: 'Previous image',
  ArrowRight: 'Next image',
  Space: 'Next image',
  ShiftArrowLeft: 'Jump back ten images',
  ShiftArrowRight: 'Jump forward ten images',
  Home: 'First image',
  End: 'Last image',
  '1': 'Single pane',
  '2': 'Two panes',
  '3': 'Three panes',
  '5': 'Five panes',
  i: 'Toggle EXIF',
  b: 'Toggle thumbnails',
  f: 'Fullscreen',
  Escape: 'Close overlay or exit fullscreen (quits if enabled in Settings)',
  p: 'Start or stop slideshow',
  r: 'Refresh folder',
  MetaO: 'Open folder',
  Backspace: 'Move to Trash (if enabled in Settings)',
  MetaZ: 'Put back the last trashed image',
  ShiftMetaR: 'Reveal in Finder'
};

function initStickyHeader() {
  const header = document.querySelector('.site-header');
  const sentinel = document.getElementById('top-sentinel');
  if (!header || !sentinel || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      header.classList.toggle('is-scrolled', !entry.isIntersecting);
    },
    { threshold: 0 }
  );
  observer.observe(sentinel);
}

function mod(n, m) {
  return ((n % m) + m) % m;
}

function initViewerStage() {
  const stageWindow = document.getElementById('we-stage');
  const viewport = document.getElementById('we-viewport');
  const panesWrap = document.getElementById('we-panes');
  if (!stageWindow || !viewport || !panesWrap) return;

  const state = {
    activeIndex: 3,
    paneCount: 3,
    lastMultiPane: 3,
    showExif: false,
    showThumbs: true,
    slideshow: false
  };

  let slideshowTimer = null;
  let preloadScheduled = false;
  let paneButtons = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const exifPanel = document.getElementById('we-exif-panel');
  const exifFields = {
    camera: document.getElementById('exif-camera'),
    lens: document.getElementById('exif-lens'),
    focal: document.getElementById('exif-focal'),
    iso: document.getElementById('exif-iso'),
    aperture: document.getElementById('exif-aperture'),
    shutter: document.getElementById('exif-shutter'),
    location: document.getElementById('exif-location'),
    captured: document.getElementById('exif-captured'),
    dimensions: document.getElementById('exif-dimensions')
  };
  const exifCloseBtn = document.getElementById('we-exif-close');
  const hudFile = document.getElementById('we-hud-file');
  const hudCount = document.getElementById('we-hud-count');
  const titlebarStatus = document.getElementById('we-titlebar-status');
  const filmstrip = document.getElementById('we-filmstrip');
  const paneRadios = Array.from(document.querySelectorAll('[data-pane-value]'));
  const exifBtn = document.getElementById('we-btn-exif');
  const thumbsBtn = document.getElementById('we-btn-thumbs');
  const slideshowBtn = document.getElementById('we-btn-slideshow');
  const fullscreenBtn = document.getElementById('we-btn-fullscreen');
  const prevBtn = document.getElementById('we-btn-prev');
  const nextBtn = document.getElementById('we-btn-next');
  const stageHint = document.getElementById('we-stage-hint');

  function schedulePreloadNeighbors() {
    if (preloadScheduled) return;
    preloadScheduled = true;
    const run = () => {
      [-2, -1, 1, 2].forEach((offset) => {
        const photo = PHOTOS[mod(state.activeIndex + offset, PHOTOS.length)];
        const img = new Image();
        img.src = photo.webp;
      });
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(run, { timeout: 1200 });
    } else {
      window.setTimeout(run, 600);
    }
  }

  function getOffsets(count) {
    if (count === 1) return [{ offset: 0, role: 'center' }];
    if (count === 2) return [{ offset: 0, role: 'pair' }, { offset: 1, role: 'pair' }];
    if (count === 5) {
      return [
        { offset: -2, role: 'outer' },
        { offset: -1, role: 'inner' },
        { offset: 0, role: 'center' },
        { offset: 1, role: 'inner' },
        { offset: 2, role: 'outer' }
      ];
    }
    return [
      { offset: -1, role: 'inner' },
      { offset: 0, role: 'center' },
      { offset: 1, role: 'inner' }
    ];
  }

  function buildPanes() {
    panesWrap.textContent = '';
    paneButtons = PHOTOS.map((photo, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'we-pane';
      btn.hidden = true;
      btn.dataset.photoIndex = String(idx);

      const picture = document.createElement('picture');
      const source = document.createElement('source');
      source.srcset = photo.webp;
      source.type = 'image/webp';
      const img = document.createElement('img');
      img.src = photo.jpg;
      img.alt = photo.alt;
      img.width = 720;
      img.height = 900;
      img.draggable = false;
      if (idx === 3) {
        img.fetchPriority = 'high';
      } else if (idx !== 2 && idx !== 4) {
        img.loading = 'lazy';
      }

      picture.append(source, img);
      btn.appendChild(picture);

      let clickTimer = null;
      btn.addEventListener('click', () => {
        const offset = Number(btn.dataset.offset || '0');
        if (offset !== 0) {
          goToPhoto(idx, 'Selected pane.');
          return;
        }
        if (clickTimer) window.clearTimeout(clickTimer);
        clickTimer = window.setTimeout(() => {
          clickTimer = null;
          goToPhoto(mod(state.activeIndex + 1, PHOTOS.length), 'Next image.');
        }, 180);
      });

      btn.addEventListener('dblclick', (e) => {
        const offset = Number(btn.dataset.offset || '0');
        if (offset !== 0) return;
        e.preventDefault();
        if (clickTimer) {
          window.clearTimeout(clickTimer);
          clickTimer = null;
        }
        const nextPanes = state.paneCount === 1 ? state.lastMultiPane : 1;
        setPaneCount(nextPanes);
      });

      panesWrap.appendChild(btn);
      return btn;
    });
  }

  function renderPanes() {
    if (paneButtons.length === 0) buildPanes();

    const slots = getOffsets(state.paneCount);
    const slotMap = new Map();
    slots.forEach((slot, orderIdx) => {
      const photoIndex = mod(state.activeIndex + slot.offset, PHOTOS.length);
      slotMap.set(photoIndex, { ...slot, orderIdx });
    });

    const animate = !reducedMotion.matches && panesWrap.childElementCount > 0;
    const prevRects = new Map();
    if (animate) {
      paneButtons.forEach((btn, idx) => {
        if (!btn.hidden) {
          prevRects.set(idx, btn.getBoundingClientRect());
        }
      });
    }

    viewport.dataset.panes = String(state.paneCount);

    paneButtons.forEach((btn, idx) => {
      btn.classList.remove('is-entering');
      const slot = slotMap.get(idx);
      if (!slot) {
        btn.hidden = true;
        btn.style.order = '';
        delete btn.dataset.role;
        delete btn.dataset.offset;
        return;
      }

      const photo = PHOTOS[idx];
      btn.hidden = false;
      btn.style.order = String(slot.orderIdx);
      btn.dataset.role = slot.role;
      btn.dataset.offset = String(slot.offset);
      btn.setAttribute(
        'aria-label',
        slot.offset === 0
          ? `${photo.title} (${idx + 1} of ${PHOTOS.length}). Double-click to toggle single pane.`
          : `View ${photo.title}`
      );
      btn.title = slot.offset === 0 ? 'Click for next, double-click to toggle 1-pane zoom' : `View ${photo.title}`;
    });

    if (animate && prevRects.size > 0) {
      const moved = [];
      paneButtons.forEach((btn, idx) => {
        if (btn.hidden) return;
        const oldRect = prevRects.get(idx);
        if (!oldRect) {
          btn.classList.add('is-entering');
          return;
        }
        const newRect = btn.getBoundingClientRect();
        const dx = oldRect.left + oldRect.width / 2 - (newRect.left + newRect.width / 2);
        const dy = oldRect.top + oldRect.height / 2 - (newRect.top + newRect.height / 2);
        const sx = oldRect.width / Math.max(newRect.width, 1);
        const sy = oldRect.height / Math.max(newRect.height, 1);
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5 || Math.abs(sx - 1) > 0.01) {
          btn.style.transition = 'none';
          btn.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
          moved.push(btn);
        }
      });

      if (moved.length > 0) {
        void panesWrap.offsetWidth;
        moved.forEach((btn) => {
          btn.style.transition = '';
          btn.style.transform = '';
        });
      }
    }
  }

  function renderExif() {
    const photo = PHOTOS[state.activeIndex];
    if (!exifPanel) return;
    exifPanel.hidden = !state.showExif;
    Object.entries(exifFields).forEach(([key, el]) => {
      if (el) el.textContent = photo.exif[key];
    });
  }

  function renderFilmstrip() {
    if (!filmstrip) return;
    filmstrip.hidden = !state.showThumbs;
    const buttons = filmstrip.querySelectorAll('.we-thumb');
    buttons.forEach((btn, idx) => {
      btn.setAttribute('aria-current', idx === state.activeIndex ? 'true' : 'false');
    });
  }

  function buildFilmstrip() {
    if (!filmstrip) return;
    filmstrip.textContent = '';
    PHOTOS.forEach((photo, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'we-thumb';
      btn.setAttribute('aria-label', `Select ${photo.title}`);
      const img = document.createElement('img');
      img.src = photo.thumb;
      img.alt = '';
      img.width = 160;
      img.height = 200;
      img.draggable = false;
      btn.appendChild(img);
      btn.addEventListener('click', () => goToPhoto(idx, `Jumped to ${photo.title}`));
      filmstrip.appendChild(btn);
    });
  }

  function isFullscreen() {
    return document.fullscreenElement === stageWindow || stageWindow.classList.contains('is-theater');
  }

  function renderControls() {
    paneRadios.forEach((btn) => {
      const val = Number(btn.dataset.paneValue);
      const checked = val === state.paneCount;
      btn.setAttribute('aria-checked', String(checked));
      btn.tabIndex = checked ? 0 : -1;
    });

    if (exifBtn) exifBtn.setAttribute('aria-pressed', String(state.showExif));
    if (thumbsBtn) thumbsBtn.setAttribute('aria-pressed', String(state.showThumbs));
    if (slideshowBtn) slideshowBtn.setAttribute('aria-pressed', String(state.slideshow));
    if (fullscreenBtn) fullscreenBtn.setAttribute('aria-pressed', String(isFullscreen()));

    const photo = PHOTOS[state.activeIndex];
    if (hudFile) hudFile.textContent = photo.filename;
    if (hudCount) hudCount.textContent = `${state.activeIndex + 1} / ${PHOTOS.length}`;
    if (titlebarStatus) {
      titlebarStatus.textContent = state.slideshow ? 'Slideshow on' : '';
    }
  }

  function announce(message) {
    if (stageHint && message) {
      stageHint.textContent = message;
    }
  }

  function renderAll() {
    renderPanes();
    renderExif();
    renderFilmstrip();
    renderControls();
    schedulePreloadNeighbors();
  }

  function goToPhoto(index, message) {
    state.activeIndex = mod(index, PHOTOS.length);
    renderAll();
    if (message) announce(message);
  }

  function setPaneCount(count) {
    if (![1, 2, 3, 5].includes(count)) return;
    if (count !== 1) state.lastMultiPane = count;
    state.paneCount = count;
    renderAll();
    announce(`${count} ${count === 1 ? 'pane' : 'panes'} active.`);
  }

  function toggleExif(force) {
    state.showExif = typeof force === 'boolean' ? force : !state.showExif;
    renderExif();
    renderControls();
    announce(state.showExif ? 'EXIF inspector shown.' : 'EXIF inspector hidden.');
  }

  function toggleThumbs(force) {
    state.showThumbs = typeof force === 'boolean' ? force : !state.showThumbs;
    renderFilmstrip();
    renderControls();
    announce(state.showThumbs ? 'Thumbnails shown.' : 'Thumbnails hidden.');
  }

  function stopSlideshow() {
    if (slideshowTimer) {
      window.clearInterval(slideshowTimer);
      slideshowTimer = null;
    }
    state.slideshow = false;
    renderControls();
  }

  function toggleSlideshow() {
    if (state.slideshow) {
      stopSlideshow();
      announce('Slideshow stopped.');
      return;
    }
    if (reducedMotion.matches) {
      announce('Slideshow timer paused while Reduce Motion is enabled. Use arrow keys to step.');
      return;
    }
    state.slideshow = true;
    renderControls();
    announce('Slideshow started.');
    slideshowTimer = window.setInterval(() => {
      state.activeIndex = mod(state.activeIndex + 1, PHOTOS.length);
      renderAll();
    }, 3200);
  }

  async function toggleFullscreen() {
    if (document.fullscreenElement === stageWindow) {
      try {
        await document.exitFullscreen();
      } catch (_) {
        stageWindow.classList.remove('is-theater');
      }
    } else if (stageWindow.classList.contains('is-theater')) {
      stageWindow.classList.remove('is-theater');
    } else if (typeof stageWindow.requestFullscreen === 'function') {
      try {
        await stageWindow.requestFullscreen();
      } catch (_) {
        stageWindow.classList.add('is-theater');
      }
    } else {
      stageWindow.classList.add('is-theater');
    }
    renderControls();
  }

  function handleEscape() {
    if (state.showExif) {
      toggleExif(false);
      return true;
    }
    if (isFullscreen()) {
      if (document.fullscreenElement === stageWindow) {
        document.exitFullscreen().catch(() => {});
      }
      stageWindow.classList.remove('is-theater');
      renderControls();
      announce('Exited fullscreen.');
      return true;
    }
    return false;
  }

  // Wire segmented pane control
  paneRadios.forEach((btn, idx) => {
    btn.addEventListener('click', () => setPaneCount(Number(btn.dataset.paneValue)));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const next = paneRadios[mod(idx + 1, paneRadios.length)];
        next.focus();
        setPaneCount(Number(next.dataset.paneValue));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = paneRadios[mod(idx - 1, paneRadios.length)];
        prev.focus();
        setPaneCount(Number(prev.dataset.paneValue));
      }
    });
  });

  if (exifBtn) exifBtn.addEventListener('click', () => toggleExif());
  if (exifCloseBtn) exifCloseBtn.addEventListener('click', () => toggleExif(false));
  if (thumbsBtn) thumbsBtn.addEventListener('click', () => toggleThumbs());
  if (slideshowBtn) slideshowBtn.addEventListener('click', () => toggleSlideshow());
  if (fullscreenBtn) fullscreenBtn.addEventListener('click', () => toggleFullscreen());
  if (prevBtn) prevBtn.addEventListener('click', () => goToPhoto(state.activeIndex - 1, 'Previous image.'));
  if (nextBtn) nextBtn.addEventListener('click', () => goToPhoto(state.activeIndex + 1, 'Next image.'));

  document.addEventListener('fullscreenchange', renderControls);

  // Touch / pointer swipe on viewport
  let pointerStartX = null;
  viewport.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') pointerStartX = e.clientX;
  });
  viewport.addEventListener('pointerup', (e) => {
    if (pointerStartX === null) return;
    const dx = e.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(dx) > 40) {
      goToPhoto(state.activeIndex + (dx < 0 ? 1 : -1), dx < 0 ? 'Next image.' : 'Previous image.');
    }
  });

  // Viewer keyboard handler
  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (['1', '2', '3', '5'].includes(e.key)) {
      setPaneCount(Number(e.key));
      return;
    }

    const activeInsideStage = stageWindow.contains(document.activeElement);
    if (e.key === ' ' && activeInsideStage) {
      e.preventDefault();
      goToPhoto(state.activeIndex + 1, 'Space: Next image.');
      return;
    }

    if (e.key === 'ArrowLeft') {
      if (e.shiftKey) {
        goToPhoto(state.activeIndex - 3, 'Shift + Left jumps by ten in folders with 10+ photos.');
      } else {
        goToPhoto(state.activeIndex - 1, 'Previous image.');
      }
      return;
    }

    if (e.key === 'ArrowRight') {
      if (e.shiftKey) {
        goToPhoto(state.activeIndex + 3, 'Shift + Right jumps by ten in folders with 10+ photos.');
      } else {
        goToPhoto(state.activeIndex + 1, 'Next image.');
      }
      return;
    }

    if (e.key === 'Home') {
      if (activeInsideStage) e.preventDefault();
      goToPhoto(0, 'First image.');
      return;
    }

    if (e.key === 'End') {
      if (activeInsideStage) e.preventDefault();
      goToPhoto(PHOTOS.length - 1, 'Last image.');
      return;
    }

    const lower = e.key.toLowerCase();
    if (lower === 'i') {
      toggleExif();
    } else if (lower === 'b') {
      toggleThumbs();
    } else if (lower === 'p') {
      toggleSlideshow();
    } else if (lower === 'f') {
      toggleFullscreen();
    } else if (e.key === 'Escape') {
      handleEscape();
    }
  });

  buildFilmstrip();
  renderAll();
}

function initShortcutResponder() {
  const rows = Array.from(document.querySelectorAll('.shortcut-row[data-shortcut-ids], .shortcut-row[data-shortcut-id]'));
  const readout = document.getElementById('shortcut-readout');
  if (rows.length === 0) return;

  const KEY_NAMES = {
    ArrowLeft: 'Left Arrow',
    ArrowRight: 'Right Arrow',
    Space: 'Space',
    ShiftArrowLeft: 'Shift + Left',
    ShiftArrowRight: 'Shift + Right',
    Home: 'Home',
    End: 'End',
    '1': '1',
    '2': '2',
    '3': '3',
    '5': '5',
    i: 'I',
    b: 'B',
    f: 'F',
    Escape: 'Esc',
    p: 'P',
    r: 'R',
    MetaO: 'Cmd + O',
    Backspace: 'Delete',
    MetaZ: 'Cmd + Z',
    ShiftMetaR: 'Shift + Cmd + R'
  };

  function getRowIds(row) {
    const raw = row.dataset.shortcutIds || row.dataset.shortcutId || '';
    return raw.split(',').map((s) => s.trim()).filter(Boolean);
  }

  function activateRow(id) {
    let matchedText = '';
    rows.forEach((row) => {
      const ids = getRowIds(row);
      const match = ids.includes(id);
      row.classList.toggle('is-active', match);
      if (match && !matchedText) {
        matchedText = KEY_NAMES[id] || row.dataset.shortcutLabel || id;
      }
    });
    if (readout && matchedText) {
      readout.innerHTML = '';
      const strong = document.createElement('strong');
      strong.textContent = matchedText;
      readout.append(strong);
      const desc = SHORTCUT_DESCRIPTIONS[id];
      if (desc) {
        readout.append(` : ${desc}`);
      }
    }
  }

  rows.forEach((row) => {
    const primaryId = getRowIds(row)[0] || '';
    row.addEventListener('click', () => activateRow(primaryId));
    row.addEventListener('focus', () => activateRow(primaryId));
  });

  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;

    let id = '';
    if (e.metaKey && e.shiftKey && e.key.toLowerCase() === 'r') id = 'ShiftMetaR';
    else if (e.metaKey && e.key.toLowerCase() === 'o') id = 'MetaO';
    else if (e.metaKey && e.key.toLowerCase() === 'z') id = 'MetaZ';
    else if (e.shiftKey && e.key === 'ArrowLeft') id = 'ShiftArrowLeft';
    else if (e.shiftKey && e.key === 'ArrowRight') id = 'ShiftArrowRight';
    else if (!e.metaKey && !e.ctrlKey && !e.altKey) {
      if (e.key === ' ') id = 'Space';
      else if (['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Escape', 'Backspace'].includes(e.key)) {
        id = e.key;
      } else if (['1', '2', '3', '5'].includes(e.key)) {
        id = e.key;
      } else if (['i', 'b', 'f', 'p', 'r'].includes(e.key.toLowerCase())) {
        id = e.key.toLowerCase();
      }
    }

    if (id) activateRow(id);
  });

  // Category filter on /shortcuts.html
  const filterButtons = Array.from(document.querySelectorAll('[data-shortcut-filter]'));
  const groups = Array.from(document.querySelectorAll('.shortcut-group[data-group]'));
  if (filterButtons.length > 0 && groups.length > 0) {
    filterButtons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.shortcutFilter;
        filterButtons.forEach((b, i) => {
          const active = b === btn;
          b.setAttribute('aria-checked', String(active));
          b.tabIndex = active ? 0 : -1;
        });
        groups.forEach((group) => {
          group.hidden = val !== 'all' && group.dataset.group !== val;
        });
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const dir = e.key === 'ArrowRight' ? 1 : -1;
          const next = filterButtons[mod(idx + dir, filterButtons.length)];
          next.focus();
          next.click();
        }
      });
    });
  }
}

initStickyHeader();
initViewerStage();
initShortcutResponder();
