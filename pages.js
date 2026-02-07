(function() {
  const DATA = window.PORTFOLIO_DATA;

  function send(event, data) {
    try {
      navigator.sendBeacon('/analytics', new Blob([JSON.stringify({ event, data, path: location.pathname })], { type: 'application/json' }));
    } catch (_) {
      fetch('/analytics', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event, data, path: location.pathname }) }).catch(() => {});
    }
  }
  send('page_view', { page: window.PAGE_ID });

  if (window.PAGE_ID === 'projects') {
    const grid = document.getElementById('projectGrid');
    if (grid) {
      grid.innerHTML = DATA.stops.map(st => `
        <article class="netflix-grid-card">
          <h3>${st.title}</h3>
          <div class="meta">${st.techTags.join(' • ')}</div>
          <p>${st.problem}</p>
          <ul>${st.approachBullets.map(b => `<li>${b}</li>`).join('')}</ul>
          <p><strong>${st.resultMetric}</strong></p>
          <div>
            <a href="${st.links.repo}" target="_blank" rel="noopener">Repo</a>
            <a href="${st.links.demo}" target="_blank" rel="noopener" style="margin-left:12px;">Demo</a>
          </div>
        </article>
      `).join('');
    }
  }

  if (window.PAGE_ID === 'experiences') {
    const list = document.getElementById('experienceList');
    if (list) {
      list.innerHTML = DATA.stations.map(st => `
        <article class="netflix-grid-card">
          <h3>${st.title} @ ${st.org}</h3>
          <div class="meta">${st.dates} • ${st.location}</div>
          <p><strong>${st.metricHeadline}</strong></p>
          <ul>
            <li>${st.bullets[0]}</li>
            <li>${st.bullets[1]}</li>
            <li>${st.bullets[2]}</li>
          </ul>
        </article>
      `).join('');
    }
  }

  if (window.PAGE_ID === 'contact') {
    const linkedinLink = document.getElementById('linkedinLink');
    const githubLink = document.getElementById('githubLink');
    const emailBtn = document.getElementById('emailBtn');
    const qrLink = document.getElementById('qrLink');
    const qrImg = document.getElementById('qrImg');
    if (linkedinLink) linkedinLink.href = DATA.contacts.linkedin;
    if (githubLink) githubLink.href = DATA.contacts.github;
    if (qrLink) qrLink.href = DATA.contacts.linkedin;
    if (qrImg) qrImg.src = DATA.contacts.qrUrl || '';
    if (emailBtn) {
      emailBtn.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(DATA.contacts.email); } catch (_) {}
        window.location.href = `mailto:${DATA.contacts.email}`;
        send('email_click');
      });
    }
  }

  // Header scroll effect on subpages
  const header = document.getElementById('header');
  function onScroll() {
    if (window.scrollY > 50) header?.classList.add('scrolled');
    else header?.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();
