(function(){
  const DATA = window.PORTFOLIO_DATA;
  const messageList = document.getElementById('messageList');
  const homeHero = document.getElementById('homeHero');
  const bubbleChart = document.getElementById('bubbleChart');
  const pills = document.querySelectorAll('.pill');
  const chips = document.querySelectorAll('.chip');
  const input = document.getElementById('composerInput');
  const sendBtn = document.getElementById('sendBtn');
  const statusText = document.querySelector('.status-text');
  const brand = document.querySelector('.sidebar__brand');
  const sidebarToggle = document.querySelector('.sidebar__toggle');
  const transformersReady = typeof window.transformers !== 'undefined';
  let textGen = null;
  let loadingModel = false;

  const AVATARS = {
    assistant: '/assets/headshot.jpg',
    user: 'https://api.dicebear.com/7.x/shapes/svg?seed=user'
  };

  const routes = {
    home: { label: 'Home', responder: renderHome },
    experiences: { label: 'Experiences', responder: renderExperiences },
    projects: { label: 'Projects', responder: renderProjects },
    contact: { label: 'Contact', responder: renderContact }
  };
  let activeRoute = 'home';

  function toggleHome(isHome){
    if(!homeHero || !messageList) return;
    homeHero.classList.toggle('hidden', !isHome);
    messageList.classList.toggle('hidden', isHome);
  }

  function setRoute(route, reason){
    activeRoute = route;
    pills.forEach(p=> p.setAttribute('aria-pressed', String(p.dataset.route===route)));
    if(route==='home'){
      toggleHome(true);
      statusText.textContent = 'Home';
      return;
    }
    toggleHome(false);
    statusText.textContent = `Showing ${routes[route].label}${reason ? ` • ${reason}` : ''}`;
  }

  function addMessage(role, content, meta){
    const item = document.createElement('article');
    item.className = `message message--${role}`;
    const avatar = document.createElement('img');
    avatar.className = 'message__avatar';
    avatar.src = role==='assistant' ? AVATARS.assistant : AVATARS.user;
    avatar.alt = role==='assistant' ? 'Adit avatar' : 'User avatar';

    const body = document.createElement('div');
    body.className = 'message__body';
    if(meta){
      const metaEl = document.createElement('div');
      metaEl.className = 'message__meta';
      metaEl.textContent = meta;
      body.appendChild(metaEl);
    }
    const contentEl = document.createElement('div');
    contentEl.innerHTML = content;
    body.appendChild(contentEl);

    item.appendChild(avatar);
    item.appendChild(body);
    messageList.appendChild(item);
    item.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }

  function sanitize(text){
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function renderExperiences(){
    const cards = DATA.stations.map(st=>`
      <div class="info-card">
        <div class="badge">${st.dates} • ${st.location}</div>
        <h4>${st.title} @ ${st.org}</h4>
        <p>${st.metricHeadline}</p>
        <ul>
          <li>${st.bullets[0]}</li>
          <li>${st.bullets[1]}</li>
          <li>${st.bullets[2]}</li>
        </ul>
      </div>
    `).join('');
    return `<p>I can summarize any internship, externship, or research role.</p><div class="card-grid">${cards}</div>`;
  }

  function renderProjects(query){
    const q = (query||'').toLowerCase();
    const intentOnly = !q || /project/.test(q); // generic asks should show everything
    const keywords = ['backend','ai','ml','data','frontend','react','next','django','python','cloud','aws'];
    const hits = DATA.stops.filter(st=>{
      if(intentOnly) return true;
      const haystack = `${st.title} ${st.problem} ${st.techTags.join(' ')}`.toLowerCase();
      return keywords.some(k=> q.includes(k) && haystack.includes(k));
    });
    const list = hits.length ? hits : DATA.stops; // fallback to all if nothing matched
    const cards = list.map(st=>`
        <div class="info-card">
          <div class="badge">${st.techTags.join(' • ')}</div>
          <h4>${st.title}</h4>
          <p>${st.problem}</p>
          <ul>
            <li>${st.approachBullets[0]}</li>
            <li>${st.approachBullets[1]}</li>
          </ul>
          <p><strong>${st.resultMetric}</strong></p>
          <p><a href="${st.links.repo}" target="_blank" rel="noopener">Repo</a> • <a href="${st.links.demo}" target="_blank" rel="noopener">Demo</a></p>
        </div>
      `).join('');
    return `<p>Here are projects that fit your request.</p><div class="card-grid">${cards}</div>`;
  }

  function renderContact(){
    return `
      <p>Reach me anytime — I’ll copy the email if your browser allows.</p>
      <div class="card-grid">
        <div class="info-card"><h4>LinkedIn</h4><p><a href="${DATA.contacts.linkedin}" target="_blank" rel="noopener">${DATA.contacts.linkedin}</a></p></div>
        <div class="info-card"><h4>Email</h4><p>${DATA.contacts.email}</p></div>
        <div class="info-card"><h4>GitHub</h4><p><a href="${DATA.contacts.github}" target="_blank" rel="noopener">${DATA.contacts.github}</a></p></div>
      </div>
    `;
  }

  function renderHome(){
    toggleHome(true);
    renderBubbles();
    return '';
  }

  function renderBubbles(){
    if(!bubbleChart) return;
    bubbleChart.innerHTML='';
    const items = [
      { route:'experiences', label:'Experiences', className:'bubble--exp' },
      { route:'projects', label:'Projects', className:'bubble--proj' },
      { route:'contact', label:'Contact', className:'bubble--contact' }
    ];
    const rect = bubbleChart.getBoundingClientRect();
    const cx = rect.width ? rect.width/2 : 240;
    const cy = rect.height ? rect.height/2 : 160;
    const radius = 100; // edges nearly touching
    items.forEach((it, idx)=>{
      const size = 172; // slight increase for snug fit
      const angle = (idx * 2 * Math.PI / items.length) - Math.PI/2;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);

      const btn = document.createElement('button');
      btn.className = `bubble ${it.className}`;
      btn.style.width = `${size}px`;
      btn.style.height = `${size}px`;
      btn.style.left = `${x}px`;
      btn.style.top = `${y}px`;
      btn.dataset.route = it.route;
      btn.innerHTML = `<span>${it.label}</span>`;
      btn.addEventListener('click', ()=>{
        setRoute(it.route, 'from home');
        const responder = routes[it.route].responder;
        addMessage('user', it.label);
        addMessage('assistant', responder(''), routes[it.route].label);
      });
      bubbleChart.appendChild(btn);
    });
  }

  function detectRoute(prompt){
    const text = prompt.toLowerCase();
    if(/contact|reach|email|phone|linkedin/.test(text)) return 'contact';
    if(/project|build|demo|tech|stack/.test(text)) return 'projects';
    if(/experience|intern|extern|role|work|job|resume/.test(text)) return 'experiences';
    return 'home';
  }

  function respond(prompt){
    const route = detectRoute(prompt);
    setRoute(route, 'auto-routed');

    if(route==='home'){
      renderHome();
      return;
    }

    // If model available, try AI reply; fallback to scripted responder
    if(textGen){
      addMessage('assistant', '<p>Thinking…</p>', 'AI');
      generateAI(prompt, route);
      return;
    }

    // If transformers is present but not loaded, kick off lazy load once
    if(transformersReady && !loadingModel){
      loadModel();
    }

    const responder = routes[route].responder;
    const payload = responder(prompt);
    addMessage('assistant', payload, routes[route].label);
  }

  function handleSend(){
    const text = (input.value || '').trim();
    if(!text) return;
    addMessage('user', sanitize(text));
    input.value = '';
    respond(text);
  }

  async function loadModel(){
    if(loadingModel || textGen) return;
    loadingModel = true;
    statusText.textContent = 'Loading local model…';
    try{
      const { pipeline } = window.transformers;
      textGen = await pipeline('text-generation', 'Xenova/distilgpt2');
      statusText.textContent = 'Ready (local AI)';
    }catch(err){
      console.error('Model load failed', err);
      statusText.textContent = 'Ready (fallback)';
    }finally{
      loadingModel = false;
    }
  }

  async function generateAI(prompt, route){
    try{
      const prefix = route==='projects' ? 'Project info:' : route==='contact' ? 'Contact info:' : 'Experience info:';
      const result = await textGen(`${prefix} ${prompt}\nAnswer succinctly:`, { max_new_tokens: 120, temperature: 0.8, top_p: 0.95 });
      const text = sanitize(result?.[0]?.generated_text || '');
      addMessage('assistant', `<p>${text}</p>`, 'AI');
    }catch(err){
      console.error('AI generation failed', err);
      addMessage('assistant', routes[route].responder(prompt), routes[route].label);
    }
  }

  function init(){
    setRoute(activeRoute);
    renderHome();
    pills.forEach(p=> p.addEventListener('click', ()=>{
      setRoute(p.dataset.route, 'manual');
      addMessage('assistant', routes[p.dataset.route].responder(''), routes[p.dataset.route].label);
    }));
    brand?.addEventListener('click', ()=>{
      setRoute('home', 'sidebar');
      renderHome();
    });
    sidebarToggle?.addEventListener('click', ()=>{
      // Collapse disabled; keep button present for UI symmetry.
      document.body.classList.remove('sidebar-collapsed');
      sidebarToggle.setAttribute('aria-pressed', 'false');
    });
    chips.forEach(c=> c.addEventListener('click', ()=>{ input.value = c.dataset.example; handleSend(); }));
    sendBtn.addEventListener('click', handleSend);
    input.addEventListener('keydown', (e)=>{
      if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); handleSend(); }
    });

    window.addEventListener('resize', ()=>{
      if(activeRoute==='home'){
        renderBubbles();
      }
    });

    // Ensure layout starts expanded if previously collapsed
    document.body.classList.remove('sidebar-collapsed');
    sidebarToggle?.setAttribute('aria-pressed','false');
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();


