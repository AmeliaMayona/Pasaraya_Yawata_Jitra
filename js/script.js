(() => {
  const el = document.getElementById('live-datetime');
  if (!el) return;

  const renderDateTime = () => {
    const now = new Date();
    el.textContent = now.toLocaleString('en-MY', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  renderDateTime();
  setInterval(renderDateTime, 1000);
})();

 
(() => {
  const slideshows = document.querySelectorAll('.card-slideshow');
  slideshows.forEach((slideshow) => {
    const slides = Array.from(slideshow.querySelectorAll('.card-slide'));
    if (slides.length <= 1) return;

    let current = Math.max(0, slides.findIndex((s) => s.classList.contains('is-active')));
    const intervalMs = Number(slideshow.dataset.interval) || 4000;
    const prevBtn = slideshow.querySelector('.card-slide-btn.prev');
    const nextBtn = slideshow.querySelector('.card-slide-btn.next');

    const showSlide = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
    };

    prevBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      showSlide(current - 1);
    });

    nextBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      showSlide(current + 1);
    });

    let timer = setInterval(() => showSlide(current + 1), intervalMs);
    const pause = () => clearInterval(timer);
    const resume = () => {
      clearInterval(timer);
      timer = setInterval(() => showSlide(current + 1), intervalMs);
    };

    slideshow.addEventListener('mouseenter', pause);
    slideshow.addEventListener('mouseleave', resume);
    slideshow.addEventListener('focusin', pause);
    slideshow.addEventListener('focusout', resume);
  });
})();

 
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'snow-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = null;

  const createFlake = (randomY = true) => ({
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -10,
    r: 1.4 + Math.random() * 2.8,
    speedY: 0.7 + Math.random() * 1.4,
    drift: (Math.random() - 0.5) * 0.6,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.45 + Math.random() * 0.45
  });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(140, Math.max(45, Math.floor(width / 12)));
    flakes = Array.from({ length: targetCount }, () => createFlake(true));
  };

  const tick = () => {
    ctx.clearRect(0, 0, width, height);

    for (const f of flakes) {
      f.phase += 0.015;
      f.y += f.speedY;
      f.x += f.drift + Math.sin(f.phase) * 0.35;

      if (f.y > height + 12) Object.assign(f, createFlake(false));
      if (f.x > width + 12) f.x = -12;
      if (f.x < -12) f.x = width + 12;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(tick);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  });

  window.addEventListener('resize', resize);
  resize();
  tick();
})();

 
(() => {
  const form = document.querySelector('.enquiry-form');
  if (!form) return;

  const statusEl = document.getElementById('form-status');
  const controls = Array.from(form.querySelectorAll('input, select, textarea'));

  controls.forEach((el) => {
    el.addEventListener('blur', () => el.classList.add('is-touched'));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    controls.forEach((el) => el.classList.add('is-touched'));

    if (!form.checkValidity()) {
      if (statusEl) statusEl.textContent = 'Please complete all required fields correctly.';
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.reportValidity();
      firstInvalid?.focus();
      return;
    }

    if (statusEl) {
      statusEl.textContent = 'Enquiry ready. For urgent corporate requests, you can also WhatsApp +60 16-556 6838.';
    }
    form.reset();
    controls.forEach((el) => el.classList.remove('is-touched'));
  });
})();

(() => {
  const openers = document.querySelectorAll('[data-open-modal]');
  if (!openers.length) return;

  let activeModal = null;
  let lastTrigger = null;

  const closeModal = () => {
    if (!activeModal) return;
    activeModal.hidden = true;
    document.body.style.overflow = '';
    activeModal = null;
    lastTrigger?.focus();
    lastTrigger = null;
  };

  openers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-modal');
      const modal = id ? document.getElementById(id) : null;
      if (!modal) return;
      lastTrigger = btn;
      activeModal = modal;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      modal.querySelector('.modal-close')?.focus();
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-close-modal]')) {
        closeModal();
      }
    });
    modal.querySelector('.modal-close')?.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModal) closeModal();
  });
})();

(() => {
  const fbFrame = document.querySelector('.facebook-embed[data-fb-page]');
  const wrap = fbFrame?.closest('.facebook-embed-wrap');
  if (!fbFrame || !wrap) return;

  const baseUrl = fbFrame.dataset.fbPage;
  let lastWidth = 0;

  const syncFbWidth = () => {
    const width = Math.max(280, Math.min(500, Math.floor(wrap.clientWidth)));
    if (width === lastWidth) return;
    lastWidth = width;
    const params = new URLSearchParams({
      href: baseUrl,
      tabs: 'timeline',
      width: String(width),
      height: '560',
      small_header: 'false',
      adapt_container_width: 'true',
      hide_cover: 'false',
      show_facepile: 'true'
    });
    fbFrame.width = String(width);
    fbFrame.src = `https://www.facebook.com/plugins/page.php?${params.toString()}`;
  };

  if ('ResizeObserver' in window) {
    new ResizeObserver(syncFbWidth).observe(wrap);
  } else {
    window.addEventListener('resize', syncFbWidth);
  }
})();