// Content model data
window.PORTFOLIO_DATA = {
  lines: [
    { id: 'exp', name: 'Experience', color: '#4F46E5', domainTag: 'Experience' },
    { id: 'proj', name: 'Projects', color: '#10B981', domainTag: 'Projects' }
  ],
  stations: [
    {
      id: 'exp-amazon', lineId: 'exp', type: 'experience',
      title: 'Technology Extern Consultant', org: 'Amazon (via Extern Inc.)', dates: 'Oct 2025 – Present', location: 'Dallas, TX',
      metricHeadline: 'Surfaced top 10 pain points from 250+ reviews',
      bullets: [
        'Problem: Unstructured employee feedback obscured root-cause insights',
        'Action: NLTK/spaCy pipeline; TextBlob + keyword extraction; KPI mapping',
        'Outcome: 50% faster triage; 10K-word topic map for ops reporting'
      ],
      links: []
    },
    {
      id: 'exp-palantir', lineId: 'exp', type: 'experience',
      title: 'AI Engineer Tech Fellow', org: 'Palantir Technologies', dates: 'Sep 2025 – Oct 2025', location: 'Dallas, TX',
      metricHeadline: 'Cut synthesis time by 50% with AIP automations',
      bullets: [
        'Problem: Disorganized PDFs and fragmented data slowed investigations',
        'Action: Built AIP pipelines; Ontology SDK; Vector Search + RAG',
        'Outcome: Context-aware semantic search; reproducible workflows across CRMs'
      ],
      links: []
    },
    {
      id: 'exp-statefarm', lineId: 'exp', type: 'experience',
      title: 'Software Engineering Intern', org: 'State Farm', dates: 'May 2025 – Aug 2025', location: 'Bloomington, IL',
      metricHeadline: 'Migrated 5/16 services; 8M+ annual eSignatures',
      bullets: [
        'Problem: Legacy infra and rate limits impacting reliability and scale',
        'Action: ROSA/AWS migration; OAuth2 APIs; Lambda events; Redis cache',
        'Outcome: Lower latency; sturdier exceptions; 90%+ test coverage'
      ],
      links: []
    },
    {
      id: 'exp-nobe', lineId: 'exp', type: 'experience',
      title: 'PM/Software Developer', org: 'NOBE', dates: 'Sep 2024 – Sep 2025', location: 'Champaign, IL',
      metricHeadline: '+16% forecast accuracy; +10% reliability',
      bullets: [
        'Problem: Household energy budgets lacked predictive guidance',
        'Action: ML pipeline; Flask/React app; weather features',
        'Outcome: $200/year savings on $1,200 energy spend'
      ],
      links: []
    },
    {
      id: 'exp-undp', lineId: 'exp', type: 'experience',
      title: 'Software Developer Intern', org: 'UNDP', dates: 'May 2023 – Sep 2023', location: 'New York, NY',
      metricHeadline: 'Helped 45k farmers; −25% discrepancies; +30% efficiency',
      bullets: [
        'Problem: Fragmented reporting impeded pricing and supply',
        'Action: Power BI REST + ASP.NET; SQL analytics; R standardization',
        'Outcome: Faster insights; compliance improvements'
      ],
      links: []
    },
    {
      id: 'exp-uiuc', lineId: 'exp', type: 'education',
      title: 'AI/ML Research Assistant', org: 'UIUC', dates: 'Feb 2025 – Present', location: 'Urbana, IL',
      metricHeadline: 'VLM-enabled accessibility for lectures',
      bullets: [
        'Problem: Accessibility gaps in lecture consumption',
        'Action: LLaVA/MiniGPT-4 on Raspberry Pi; ClassTranscribe',
        'Outcome: Improved accessibility; presented to 20k visitors'
      ],
      links: []
    },
    {
      id: 'exp-n2n', lineId: 'exp', type: 'experience',
      title: 'Technology Intern', org: 'Nurses to Nannies', dates: 'Aug 2024 – Nov 2024', location: 'Charlotte, NC',
      metricHeadline: '+20% page speed; +10% daily users',
      bullets: [
        'Problem: Slow pages, weak SEO, noisy inputs',
        'Action: GSC audits; compression; security filters; Amplify',
        'Outcome: Faster loads; safer flows; growth'
      ],
      links: []
    },
    {
      id: 'exp-solis', lineId: 'exp', type: 'experience',
      title: 'Software Engineering Intern', org: 'Solis', dates: 'Jul 2024 – Aug 2024', location: 'New York, NY',
      metricHeadline: '~15% efficiency gain via test automation',
      bullets: [
        'Problem: UX friction and manual QA slowed iteration',
        'Action: Tailwind/Next.js polish; Selenium tests; Firebase',
        'Outcome: Smoother onboarding; SEO improvements'
      ],
      links: []
    }
    ,
    {
      id: 'exp-webacy', lineId: 'exp', type: 'experience',
      title: 'Web3 Security Extern Analyst', org: 'Webacy (via Extern Inc.)', dates: 'Jul 2024 – Aug 2024', location: 'San Francisco, CA',
      metricHeadline: 'Improved triage precision; fewer false positives',
      bullets: [
        'Problem: Users exposed to DeFi/self-custody risks across Ethereum/L2',
        'Action: Built risk-tag taxonomy; SQL/Python dashboards; Web3 API rules',
        'Outcome: Flagged anomalous transfers and high-risk bursts; mapped mitigations'
      ],
      links: []
    }
  ],
  stops: [
    {
      id: 'proj-classcompass', parentLineId: 'exp', title: 'ClassCompass',
      problem: 'Students lacked a reliable, data-backed way to rank UIUC courses.',
      approachBullets: [
        'Hybrid search (Elasticsearch + vectors); scrape GPA/metrics with Playwright/BS4',
        'Aggregate Piazza/Reddit sentiment; KV caching; MCP schema to verify rankings'
      ],
      resultMetric: 'Ranked 60–80 courses for 50 students; faster lookups with CF KV',
      techTags: ['Next.js','FastAPI','Supabase','Cloudflare KV','Snowflake'],
      links: { repo: '#', demo: '#' },
      thumb: '/assets/thumbs/classcompass.jpg'
    },
    {
      id: 'proj-neurobot', parentLineId: 'exp', title: 'NeuroBot @ NeuroTech UIUC',
      problem: 'No real-time feedback loop connecting EEG signals to personalized therapy.',
      approachBullets: [
        'Fuse EEG biomarkers with EI models; privacy-by-design with OAuth and audit logs',
        'Live neurofeedback via WebSockets/SSE; CI tests; S3 artifact storage'
      ],
      resultMetric: 'Surpassed prior 83% accuracy; secure client–server chatbot',
      techTags: ['OpenAI','NumPy','Django','WebSockets','AWS'],
      links: { repo: '#', demo: '#' },
      thumb: '/assets/thumbs/neurobot.jpg'
    },
    {
      id: 'proj-pocketpad', parentLineId: 'exp', title: 'PocketPad',
      problem: 'Students juggled fragmented schedules, menus, and task lists across apps.',
      approachBullets: [
        'Full-stack Android app with 10+ pages using ObjectProperty patterns',
        'User research-led UI; CI/CD and IaC packaging for releases'
      ],
      resultMetric: 'Reduced scheduling conflicts; centralized planning',
      techTags: ['Python','Kivy','SQLite','Android'],
      links: { repo: '#', demo: '#' },
      thumb: '/assets/thumbs/pocketpad.jpg'
    },
    {
      id: 'proj-unicef', parentLineId: 'exp', title: 'UNICEF GitHub Insights',
      problem: 'Hard to measure and visualize collaboration in GitHub orgs for education.',
      approachBullets: [
        'GitHub OAuth; async fetch with Celery/Redis; REST API aggregation',
        'React dashboards for contribution graphs; role-based filters and exports'
      ],
      resultMetric: 'Clear collaboration insights; faster reporting',
      techTags: ['ASP.NET','Flask','React','Celery','Redis','MySQL'],
      links: { repo: '#', demo: '#' },
      thumb: '/assets/thumbs/unicef.jpg'
    }
  ],
  resume: {
    fileName: 'resume.pdf', size: 1200000, updatedAt: '2025-10-16', url: '/assets/resume.pdf'
  },
  contacts: {
    linkedin: 'https://linkedin.com/in/aditsaxena9',
    email: 'adits2@illinois.edu',
    github: 'https://github.com/adits9',
    qrUrl: '/assets/qr-link.svg'
  },
  interchanges: [
    'AI + PM: shipped forecasting MVP to 50 students with measurable ranking gains.',
    'Backend + Frontend: delivered ROSA migrations with UI/QA to improve SLOs.',
    'Data + UX: transformed unstructured reviews into readable KPIs for decision-makers.',
    'Security + AI: enforced privacy-by-design in EEG chatbot with audit and OAuth.'
  ]
};


