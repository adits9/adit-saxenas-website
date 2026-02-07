(function() {
  const DATA = window.PORTFOLIO_DATA;
  const experiencesCarousel = document.getElementById('experiencesCarousel');
  const projectsCarousel = document.getElementById('projectsCarousel');
  const contactSection = document.getElementById('contactSection');
  const detailModal = document.getElementById('detailModal');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModal');
  const header = document.getElementById('header');

  // Header scroll effect
  function onScroll() {
    if (window.scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Experience card HTML
  function renderExperienceCard(st, rank) {
    const badge = rank <= 3 ? `<span class="netflix-badge">Top ${rank}</span>` : '';
    const gradientColor = ['#E50914', '#1a1a2e', '#16213e'][(rank - 1) % 3] || '#2f2f2f';
    const initial = st.org ? st.org.charAt(0) : st.title.charAt(0);
    return `
      <article class="netflix-card netflix-card--ranked" data-type="experience" data-id="${st.id}">
        <div class="netflix-card__poster netflix-card__poster--gradient" data-rank="${rank}" style="background: linear-gradient(135deg, ${gradientColor}22, #1a1a2e);">
          ${badge}
          <span>${initial}</span>
        </div>
        <h3 class="netflix-card__title">${st.title} @ ${st.org}</h3>
        <p class="netflix-card__meta">${st.dates}</p>
      </article>
    `;
  }

  // Project card HTML
  function renderProjectCard(st, index) {
    const badge = index < 2 ? '<span class="netflix-badge">New</span>' : '';
    const thumb = st.thumb || '';
    const posterClass = thumb ? 'netflix-card__poster' : 'netflix-card__poster netflix-card__poster--gradient';
    const posterContent = thumb
      ? `<img src="${thumb}" alt="${st.title}" loading="lazy">${badge}`
      : `<span>${st.title.charAt(0)}</span>${badge}`;
    return `
      <article class="netflix-card" data-type="project" data-id="${st.id}">
        <div class="${posterClass}">${posterContent}</div>
        <h3 class="netflix-card__title">${st.title}</h3>
        <p class="netflix-card__meta">${st.techTags.join(' • ')}</p>
      </article>
    `;
  }

  // Contact cards
  function renderContact() {
    const c = DATA.contacts;
    contactSection.innerHTML = `
      <div class="netflix-contact__card">
        <h4>LinkedIn</h4>
        <a href="${c.linkedin}" target="_blank" rel="noopener">${c.linkedin}</a>
      </div>
      <div class="netflix-contact__card">
        <h4>Email</h4>
        <a href="mailto:${c.email}">${c.email}</a>
      </div>
      <div class="netflix-contact__card">
        <h4>GitHub</h4>
        <a href="${c.github}" target="_blank" rel="noopener">${c.github}</a>
      </div>
    `;
  }

  // Detail modal content
  function openExperienceModal(st) {
    modalBody.innerHTML = `
      <h3 id="modalTitle">${st.title} @ ${st.org}</h3>
      <p class="meta">${st.dates} • ${st.location}</p>
      <p><strong>${st.metricHeadline}</strong></p>
      <ul>
        ${st.bullets.map(b => `<li>${b}</li>`).join('')}
      </ul>
    `;
    detailModal.hidden = false;
    detailModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function openProjectModal(st) {
    modalBody.innerHTML = `
      <h3 id="modalTitle">${st.title}</h3>
      <p class="meta">${st.techTags.join(' • ')}</p>
      <p>${st.problem}</p>
      <ul>
        ${st.approachBullets.map(b => `<li>${b}</li>`).join('')}
      </ul>
      <p><strong>${st.resultMetric}</strong></p>
      ${st.links?.repo || st.links?.demo ? `<p><a href="${st.links.repo || '#'}" target="_blank" rel="noopener">Repo</a>${st.links.demo ? ` • <a href="${st.links.demo}" target="_blank" rel="noopener">Demo</a>` : ''}</p>` : ''}
    `;
    detailModal.hidden = false;
    detailModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    detailModal.hidden = true;
    detailModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Populate carousels
  function init() {
    if (experiencesCarousel) {
      experiencesCarousel.innerHTML = DATA.stations
        .slice(0, 10)
        .map((st, i) => renderExperienceCard(st, i + 1))
        .join('');
      experiencesCarousel.querySelectorAll('.netflix-card').forEach(card => {
        card.addEventListener('click', () => {
          const st = DATA.stations.find(s => s.id === card.dataset.id);
          if (st) openExperienceModal(st);
        });
      });
    }

    if (projectsCarousel) {
      projectsCarousel.innerHTML = DATA.stops
        .map((st, i) => renderProjectCard(st, i))
        .join('');
      projectsCarousel.querySelectorAll('.netflix-card').forEach(card => {
        card.addEventListener('click', () => {
          const st = DATA.stops.find(s => s.id === card.dataset.id);
          if (st) openProjectModal(st);
        });
      });
    }

    if (contactSection) renderContact();

    closeModalBtn?.addEventListener('click', closeModal);
    detailModal?.addEventListener('click', (e) => {
      if (e.target === detailModal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // Scroll-triggered animations
    const animateEls = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    animateEls.forEach((el) => observer.observe(el));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
