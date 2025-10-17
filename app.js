(function(){
  const DATA = window.PORTFOLIO_DATA;

  // DOM refs
  const mapSvg = document.getElementById('mapSvg');
  const overlays = document.getElementById('mapOverlays');
  const projectGrid = document.getElementById('projectGrid');
  const legend = document.querySelector('.legend');
  const chips = document.querySelectorAll('.chip');
  const stationPanel = document.getElementById('stationPanel');
  const stationTitle = document.getElementById('stationTitle');
  const stationBody = document.getElementById('stationBody');
  const closePanelBtn = document.getElementById('closePanelBtn');
  const trainEl = document.createElement('img');
  trainEl.src = '/assets/train.svg';
  trainEl.alt = '';
  trainEl.className = 'train';
  overlays.appendChild(trainEl);

  const resumeModal = document.getElementById('resumeModal');
  const openResumeBtn = document.getElementById('openResumeBtn');
  const closeResumeBtn = document.getElementById('closeResumeBtn');
  const dropzone = document.getElementById('dropzone');
  const browseBtn = document.getElementById('browseBtn');
  const resumeInput = document.getElementById('resumeInput');
  const fileMeta = document.getElementById('fileMeta');
  const pdfEmbed = document.getElementById('pdfEmbed');
  const openPdf = document.getElementById('openPdf');
  const downloadPdf = document.getElementById('downloadPdf');
  const printPdf = document.getElementById('printPdf');
  const pdfFallback = document.getElementById('pdfFallback');

  const linkedinLink = document.getElementById('linkedinLink');
  const githubLink = document.getElementById('githubLink');
  const emailBtn = document.getElementById('emailBtn');
  const qrLink = document.getElementById('qrLink');
  const qrImg = document.getElementById('qrImg');

  // Legend
  function renderLegend(){
    legend.innerHTML='';
    const items=[
      {name:'Experience', color:'#4F46E5', shape:'circle'},
      {name:'Projects', color:'#10B981', shape:'diamond'}
    ];
    items.forEach(it=>{
      const el=document.createElement('div');
      el.className='legend__item';
      const sw=document.createElement('span');
      sw.className='legend__swatch';
      sw.style.background=it.color;
      if(it.shape==='diamond'){
        sw.style.borderRadius='2px';
        sw.style.transform='rotate(45deg)';
      }
      const label=document.createElement('span');
      label.textContent=it.name;
      el.appendChild(sw); el.appendChild(label);
      legend.appendChild(el);
    });
  }

  // Filters
  let activeFilter='all';
  chips.forEach(chip=>{
    chip.addEventListener('click',()=>{
      chips.forEach(c=>c.setAttribute('aria-pressed','false'));
      chip.setAttribute('aria-pressed','true');
      activeFilter=chip.dataset.filter;
      updateFilter();
    });
  });

  function updateFilter(){
    document.querySelectorAll('.station').forEach(st => {
      const tag = st.getAttribute('data-domain');
      const shouldFade = activeFilter!=='all' && tag!==activeFilter;
      st.classList.toggle('fade', shouldFade);
    });
    document.querySelectorAll('.project-card').forEach(card=>{
      const tags = (card.getAttribute('data-tags')||'').split(',');
      const shouldHide = activeFilter!=='all' && !tags.includes(activeFilter);
      card.style.opacity = shouldHide ? 0.2 : 1;
    });
  }

  // Map layout (simple positions; could be responsive calc)
  function layoutStations(){
    const w = mapSvg.viewBox.baseVal.width || 1200;
    const h = mapSvg.viewBox.baseVal.height || 600;
    const margin = 80;
    const count = DATA.stations.length;
    const step = (w - margin*2) / (count-1);

    // line path
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    const y = h*0.5;
    let d = `M ${margin} ${y}`;
    for(let i=1;i<count;i++){
      d += ` L ${margin + step*i} ${y}`;
    }
    path.setAttribute('d', d);
    path.setAttribute('class','line');
    mapSvg.appendChild(path);

    // stations
    overlays.innerHTML='';
    overlays.appendChild(trainEl);
    DATA.stations.forEach((st, idx)=>{
      const x = margin + step*idx;
      const el = document.createElement('button');
      el.className='station';
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.setAttribute('data-id', st.id);
      el.setAttribute('data-shape', 'circle');
      el.setAttribute('data-domain', domainFromStation(st));
      el.title = `${st.title} — ${st.org}`;
      el.setAttribute('aria-label', `${st.title} at ${st.org}, ${st.dates}. Metric ${st.metricHeadline}`);
      el.tabIndex = 0;

      el.addEventListener('mouseenter', (e)=> showTooltip(e.currentTarget, st));
      el.addEventListener('mouseleave', hideTooltip);
      el.addEventListener('focus', (e)=> showTooltip(e.currentTarget, st));
      el.addEventListener('blur', hideTooltip);
      el.addEventListener('click', ()=> openStation(st));
      el.addEventListener('keydown', (ev)=>{
        if(ev.key==='Enter'){ openStation(st); }
        if(ev.key==='ArrowRight' && idx < count-1){
          document.querySelector(`.station[data-id="${DATA.stations[idx+1].id}"]`).focus();
        }
        if(ev.key==='ArrowLeft' && idx > 0){
          document.querySelector(`.station[data-id="${DATA.stations[idx-1].id}"]`).focus();
        }
      });

      overlays.appendChild(el);
      observer.observe(el);
    });

    // train follow scroll segment (simplified: follow focus)
    document.addEventListener('focusin', (e)=>{
      const btn = e.target.closest('.station');
      if(!btn) return;
      const rect = btn.getBoundingClientRect();
      const parentRect = overlays.getBoundingClientRect();
      const tx = rect.left - parentRect.left;
      const ty = rect.top - parentRect.top;
      trainEl.style.transform = `translate(${tx-9}px, ${ty-24}px)`;
    });
  }

  function domainFromStation(st){
    // naive mapping from content
    const text = (st.title + ' ' + st.org).toLowerCase();
    if(text.includes('ai') || text.includes('ml')) return 'AI/ML';
    if(text.includes('state farm') || text.includes('aws') || text.includes('kubernetes')) return 'Backend';
    if(text.includes('frontend') || text.includes('react') || text.includes('next')) return 'Frontend';
    if(text.includes('web3') || text.includes('solidity')) return 'Blockchain';
    return 'PM';
  }

  // tooltip
  const tooltipTpl = document.getElementById('tooltipTpl');
  let tooltipEl = null;
  function showTooltip(target, st){
    hideTooltip();
    tooltipEl = tooltipTpl.content.firstElementChild.cloneNode(true);
    tooltipEl.querySelector('.tooltip__title').textContent = `${st.title}`;
    tooltipEl.querySelector('.tooltip__meta').textContent = `${st.org} • ${st.dates}`;
    tooltipEl.querySelector('.tooltip__metric').textContent = st.metricHeadline;
    overlays.appendChild(tooltipEl);
    const rect = target.getBoundingClientRect();
    const parentRect = overlays.getBoundingClientRect();
    tooltipEl.style.left = `${rect.left - parentRect.left}px`;
    tooltipEl.style.top = `${rect.top - parentRect.top}px`;
  }
  function hideTooltip(){
    if(tooltipEl){ tooltipEl.remove(); tooltipEl=null; }
  }

  // panel
  function openStation(st){
    stationTitle.textContent = `${st.title} • ${st.org}`;
    stationBody.innerHTML = `
      <p><strong>${st.metricHeadline}</strong></p>
      <ul>
        <li>${st.bullets[0]}</li>
        <li>${st.bullets[1]}</li>
        <li>${st.bullets[2]}</li>
      </ul>
    `;
    stationPanel.hidden = false;
    stationPanel.setAttribute('open','');
    lastFocus = document.activeElement;
    closePanelBtn.focus();
  }
  function closeStation(){
    stationPanel.hidden = true;
    stationPanel.removeAttribute('open');
    if(lastFocus && lastFocus.focus){ lastFocus.focus(); }
  }
  closePanelBtn.addEventListener('click', closeStation);
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape' && !resumeModal.hidden){ closeResume(); } else if(e.key==='Escape' && !stationPanel.hidden){ closeStation(); } });
  let lastFocus = null;

  // intersection pop
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ entry.target.classList.add('pop'); }
    });
  }, { root: null, threshold: 0.5 });

  // projects
  function renderProjects(){
    projectGrid.innerHTML='';
    DATA.stops.forEach(st=>{
      const card = document.createElement('article');
      card.className = 'project-card';
      card.setAttribute('role','listitem');
      card.setAttribute('data-tags', (st.techTags||[]).join(','));
      card.innerHTML = `
        <h3>${st.title}</h3>
        <div class="meta">${st.techTags.join(' • ')}</div>
        <p>${st.problem}</p>
        <ul>
          ${st.approachBullets.map(b=>`<li>${b}</li>`).join('')}
        </ul>
        <p><strong>${st.resultMetric}</strong></p>
        <div class="links">
          <a href="${st.links.repo}" target="_blank" rel="noopener">Repo</a>
          <a href="${st.links.demo}" target="_blank" rel="noopener">Demo</a>
        </div>
      `;
      projectGrid.appendChild(card);
    });
  }

  // resume modal + upload
  function openResume(){
    resumeModal.hidden = false;
    updateResume(DATA.resume);
  }
  function closeResume(){ resumeModal.hidden = true; }
  openResumeBtn.addEventListener('click', openResume);
  closeResumeBtn.addEventListener('click', closeResume);

  function updateResume(meta){
    if(!meta) return;
    const sizeMB = (meta.size/1000000).toFixed(2);
    fileMeta.textContent = `${meta.fileName} • ${sizeMB} MB • updated ${meta.updatedAt}`;
    pdfEmbed.src = meta.url;
    openPdf.href = meta.url;
    downloadPdf.href = meta.url;
    try {
      pdfFallback.hidden = !!pdfEmbed.contentDocument;
    } catch(_) { pdfFallback.hidden = true; }
  }

  ;['dragenter','dragover','dragleave','drop'].forEach(evt=>{
    dropzone.addEventListener(evt, e=>{ e.preventDefault(); e.stopPropagation(); });
  });
  dropzone.addEventListener('drop', (e)=>{
    const file = e.dataTransfer.files[0];
    if(!file) return;
    if(file.type!=='application/pdf' || file.size>10*1024*1024){
      alert('Upload a PDF ≤ 10 MB');
      return;
    }
    const url = URL.createObjectURL(file);
    DATA.resume = { fileName: file.name, size: file.size, updatedAt: new Date().toISOString().slice(0,10), url };
    updateResume(DATA.resume);
  });
  browseBtn.addEventListener('click', ()=> resumeInput.click());
  resumeInput.addEventListener('change', ()=>{
    const file = resumeInput.files[0];
    if(!file) return;
    if(file.type!=='application/pdf' || file.size>10*1024*1024){
      alert('Upload a PDF ≤ 10 MB');
      return;
    }
    const url = URL.createObjectURL(file);
    DATA.resume = { fileName: file.name, size: file.size, updatedAt: new Date().toISOString().slice(0,10), url };
    updateResume(DATA.resume);
  });
  printPdf.addEventListener('click', ()=>{
    if(pdfEmbed && pdfEmbed.src){ window.open(pdfEmbed.src).print?.(); }
  });

  // contacts
  function wireContacts(){
    linkedinLink.href = DATA.contacts.linkedin;
    githubLink.href = DATA.contacts.github;
    qrLink.href = DATA.contacts.linkedin;
    qrImg.src = DATA.contacts.qrUrl;
    emailBtn.addEventListener('click', async ()=>{
      try{ await navigator.clipboard.writeText(DATA.contacts.email); }catch(_){ /* ignore */ }
      window.location.href = `mailto:${DATA.contacts.email}`;
    });
  }

  // init
  function init(){
    renderLegend();
    renderProjects();
    wireContacts();
    layoutStations();
    updateFilter();
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();


