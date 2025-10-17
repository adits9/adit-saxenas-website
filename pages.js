(function(){
  const DATA = window.PORTFOLIO_DATA;

  // analytics
  function send(event, data){
    try{
      navigator.sendBeacon('/analytics', new Blob([JSON.stringify({ event, data, path: location.pathname })], { type: 'application/json' }));
    }catch(_){
      fetch('/analytics', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ event, data, path: location.pathname }) }).catch(()=>{});
    }
  }
  send('page_view', { page: window.PAGE_ID });


  // page-specific rendering
  if(window.PAGE_ID==='projects' || window.PAGE_ID==='home'){
    const grid = document.getElementById('projectGrid');
    grid.innerHTML='';
    DATA.stops.forEach(st=>{
      const card = document.createElement('article');
      card.className = 'project-card';
      card.setAttribute('role','listitem');
      card.innerHTML = `
        <h3>${st.title}</h3>
        <div class="meta">${st.techTags.join(' • ')}</div>
        <p>${st.problem}</p>
        <ul>${st.approachBullets.map(b=>`<li>${b}</li>`).join('')}</ul>
        <p><strong>${st.resultMetric}</strong></p>
        <div class="links">
          <a href="${st.links.repo}" target="_blank" rel="noopener">Repo</a>
          <a href="${st.links.demo}" target="_blank" rel="noopener">Demo</a>
        </div>`;
      card.addEventListener('click', ()=> send('project_open', { id: st.id }));
      grid.appendChild(card);
    });
  }

  if(window.PAGE_ID==='experiences' || window.PAGE_ID==='home'){
    const list = document.getElementById('experienceList');
    list.innerHTML='';
    DATA.stations.forEach(st=>{
      const card = document.createElement('article');
      card.className = 'project-card';
      card.setAttribute('role','listitem');
      card.innerHTML = `
        <h3>${st.title} • ${st.org}</h3>
        <div class="meta">${st.dates} • ${st.location}</div>
        <p><strong>${st.metricHeadline}</strong></p>
        <ul>
          <li>${st.bullets[0]}</li>
          <li>${st.bullets[1]}</li>
          <li>${st.bullets[2]}</li>
        </ul>`;
      card.addEventListener('click', ()=> send('experience_open', { id: st.id }));
      list.appendChild(card);
    });
  }

  if(window.PAGE_ID==='contact'){
    const linkedinLink = document.getElementById('linkedinLink');
    const githubLink = document.getElementById('githubLink');
    const emailBtn = document.getElementById('emailBtn');
    const qrLink = document.getElementById('qrLink');
    const qrImg = document.getElementById('qrImg');
    linkedinLink.href = DATA.contacts.linkedin;
    githubLink.href = DATA.contacts.github;
    qrLink.href = DATA.contacts.linkedin;
    qrImg.src = DATA.contacts.qrUrl;
    emailBtn.addEventListener('click', async ()=>{
      try{ await navigator.clipboard.writeText(DATA.contacts.email); }catch(_){ }
      window.location.href = `mailto:${DATA.contacts.email}`;
      send('email_click');
    });
  }

  // SPA toggling on home page
  if(window.PAGE_ID==='home'){
    const tabs = Array.from(document.querySelectorAll('.tab[data-section]'));
    const sections = {
      experiences: document.getElementById('experiencesSec'),
      projects: document.getElementById('projectsSec'),
      contact: document.getElementById('contactSec')
    };
    function show(name){
      Object.keys(sections).forEach(k=>{
        sections[k].classList.toggle('hidden', k!==name);
        if(k===name){
          requestAnimationFrame(()=> sections[k].classList.add('show'));
        } else {
          sections[k].classList.remove('show');
        }
      });
      tabs.forEach(t=> t.setAttribute('aria-pressed', String(t.dataset.section===name)));
      send('tab_switch', { tab: name });
    }
    tabs.forEach(t=> t.addEventListener('click', ()=> show(t.dataset.section)));
    show('experiences');

    // wire contact tiles
    const tileLinkedIn = document.getElementById('tileLinkedIn');
    const tileGitHub = document.getElementById('tileGitHub');
    const tileEmail = document.getElementById('tileEmail');
    tileLinkedIn.href = DATA.contacts.linkedin;
    tileGitHub.href = DATA.contacts.github;
    tileEmail.href = `mailto:${DATA.contacts.email}`;
    tileEmail.setAttribute('target','_self');
    tileEmail.setAttribute('rel','noopener');
    tileEmail.addEventListener('click', ()=> send('email_click'));

    // reveal animations for cards/tiles
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); observer.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.project-card, .contact-tile').forEach(el=> observer.observe(el));
  }
})();


