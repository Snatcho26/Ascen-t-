// ASCEN-T — Concept A: IMMERSIVE INTELLIGENCE Interactions
(function () {
  // Header elevation & scroll depth telemetry rail
  const header = document.querySelector('.site-header');
  const rail = document.getElementById('depthRail');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 18);
    if (rail) {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      rail.style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`;
    }
  }, { passive: true });

  // Mobile menu
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('mobileMenu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
    }));
  }

  // Reveal choreography (immediate for above-the-fold elements)
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      reveals.forEach(el => el.classList.add('in-view'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px 40px 0px' });
      reveals.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight + 40) el.classList.add('in-view');
        else io.observe(el);
      });
    }
  }

  // Chapter 01 — Pinned Scroll Storytelling (Consult / Build / Transform)
  const storySteps = document.querySelectorAll('.story-step');
  const storyPhaseLabel = document.getElementById('storyPhaseLabel');
  const storyPhaseDesc = document.getElementById('storyPhaseDesc');
  const phaseMeta = {
    consult: { label: 'Phase 01 — Consult', desc: 'Advisory & Alignment' },
    build: { label: 'Phase 02 — Build', desc: 'Ecosystem Delivery' },
    transform: { label: 'Phase 03 — Transform', desc: 'Sustained Value' }
  };

  function activatePhase(phase) {
    storySteps.forEach(s => s.classList.toggle('active', s.dataset.phase === phase));
    document.querySelectorAll('.phase-shape').forEach(sh => {
      sh.classList.toggle('dim', sh.dataset.phase !== phase);
    });
    if (storyPhaseLabel && phaseMeta[phase]) storyPhaseLabel.textContent = phaseMeta[phase].label;
    if (storyPhaseDesc && phaseMeta[phase]) storyPhaseDesc.textContent = phaseMeta[phase].desc;
  }

  if (storySteps.length) {
    storySteps.forEach(step => {
      step.addEventListener('click', () => activatePhase(step.dataset.phase));
    });
    if ('IntersectionObserver' in window) {
      const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) activatePhase(entry.target.dataset.phase);
        });
      }, { threshold: 0.55, rootMargin: '-10% 0px -25% 0px' });
      storySteps.forEach(s => stepObserver.observe(s));
    }
  }

  // Chapter 02 — Interactive Capability Constellation (exact Content Master v1.0)
  const pillarData = {
    '01': {
      group: 'Technology Foundations',
      color: '#C9780B',
      title: 'Enterprise Integration & API Economy',
      lead: 'Connect applications, services, data and business ecosystems through modern integration architectures.',
      items: [
        'Enterprise application integration, messaging and middleware modernisation — IBM App Connect Enterprise, IBM MQ, Oracle SOA Suite and WebLogic.',
        'API design, management, integration and governance — IBM API Connect, IBM webMethods, WSO2, MuleSoft, Kong and Apigee.',
        'B2B and EDI integration — IBM Sterling B2B Integration.',
        'Integration platform upgrades, migration, engineering and support.'
      ]
    },
    '02': {
      group: 'Technology Foundations',
      color: '#C9780B',
      title: 'Data Engineering & Intelligence',
      lead: 'Build connected, governed and actionable data foundations for enterprise decision-making.',
      items: [
        'Data engineering and pipeline development — IBM DataStage and Apache Spark.',
        'Event streaming and change data capture — Apache Kafka, Confluent and IBM CDC.',
        'Modern data platforms and lakehouse architectures — IBM watsonx.data, Microsoft Fabric, Azure Synapse and Apache Iceberg.',
        'Database engineering — PostgreSQL, EDB and Microsoft SQL Server.',
        'Data governance, business intelligence and analytics — Microsoft Power BI, IBM Cognos Analytics and Tableau.'
      ]
    },
    '05': {
      group: 'Technology Foundations',
      color: '#C9780B',
      title: 'Platform Engineering & Modernisation',
      lead: 'Engineer and modernise scalable, distributed and mission-critical enterprise platforms.',
      items: [
        'High-throughput application and distributed platform engineering.',
        'Cloud-native application modernisation, microservices and application engineering — Microsoft Azure and .NET.',
        'Enterprise open-source and database platforms — PostgreSQL, MongoDB, YugabyteDB, Elasticsearch and NGINX.',
        'Containerisation, DevOps and infrastructure automation — Kubernetes, Docker and Terraform.'
      ]
    },
    '03': {
      group: 'Business Transformation',
      color: '#3E9E3A',
      title: 'Enterprise AI & Intelligent Automation',
      lead: 'Apply enterprise AI and automation to improve decisions, productivity and business workflows.',
      items: [
        'AI assistants, agentic AI and enterprise knowledge solutions, including retrieval-augmented generation (RAG).',
        'Intelligent workflow automation — IBM watsonx Orchestrate, Microsoft Copilot and Power Platform.',
        'AI development and governance — IBM watsonx.ai and watsonx.governance.',
        'Use-case design across finance, procurement, sales, HR, IT and executive functions.'
      ]
    },
    '04': {
      group: 'Business Transformation',
      color: '#3E9E3A',
      title: 'Enterprise Business Applications',
      lead: 'Modernise core business processes and customer engagement through enterprise application platforms.',
      items: [
        'ERP and supply chain applications — Microsoft Dynamics 365 Finance & Operations, Business Central and Supply Chain Management.',
        'Customer engagement — Dynamics 365 Sales and Customer Service; Salesforce Sales, Service, Marketing, Experience and Financial Services Clouds.',
        'Subscription business enablement — Zuora.',
        'Workplace collaboration and low-code development — Microsoft 365, SharePoint, Teams, Power Platform and Salesforce Platform.',
        'Application implementation, upgrades, migration, integration and ongoing support.'
      ]
    },
    '06': {
      group: 'Business Transformation',
      color: '#3E9E3A',
      title: 'Digital Commerce & Order Management',
      lead: 'Enable connected commerce experiences and integrated order fulfilment across channels.',
      items: [
        'Enterprise and composable commerce — HCL Commerce, commercetools, Shopify Plus, Spryker, Emporix and Elastic Path.',
        'Order management and orchestration — IBM Sterling Order Management and Fluent Commerce.',
        'Marketplace enablement — Mirakl.',
        'Commerce replatforming, storefront engineering, omnichannel integration and fulfilment process enablement.'
      ]
    },
    '07': {
      group: 'Operational Excellence',
      color: '#17808C',
      title: 'Intelligent Asset Management & Industrial Transformation',
      lead: 'Enable asset-centric operations and industrial transformation through connected enterprise platforms.',
      items: [
        'Enterprise asset management — IBM Maximo Application Suite.',
        'Asset monitoring, predictive maintenance and industrial IoT solutions.',
        'Industrial vision analytics and connected operational processes.',
        'Environmental, health and safety workflows and sustainability management — IBM Envizi.'
      ]
    },
    '08': {
      group: 'Operational Excellence',
      color: '#17808C',
      title: 'Enterprise Resilience & Governance',
      lead: 'Enhance visibility, reliability and governance across enterprise technology and business operations.',
      items: [
        'Application and infrastructure observability, monitoring and performance management — Dynatrace.',
        'Governance, risk and compliance platforms — MetricStream.',
        'Platform implementation, integration and ongoing optimisation.'
      ]
    }
  };

  const dossierTitle = document.getElementById('dossierTitle');
  const dossierGroup = document.getElementById('dossierGroup');
  const dossierNum = document.getElementById('dossierNum');
  const dossierLead = document.getElementById('dossierLead');
  const dossierList = document.getElementById('dossierList');
  const dossierAccent = document.getElementById('dossierAccent');

  function selectPillar(id) {
    const d = pillarData[id];
    if (!d || !dossierTitle) return;
    dossierTitle.textContent = d.title;
    dossierGroup.textContent = d.group;
    dossierNum.textContent = `Pillar ${id}`;
    dossierLead.textContent = d.lead;
    dossierAccent.style.background = d.color;
    dossierList.innerHTML = d.items.map(i => `<li>${i}</li>`).join('');

    document.querySelectorAll('.c-node').forEach(n => {
      const active = n.dataset.pillar === id;
      const core = n.querySelector('circle.core');
      if (core) {
        core.setAttribute('fill', active ? '#0E2F38' : '#FFFFFF');
        core.setAttribute('stroke', active ? d.color : '#0E2F38');
        core.setAttribute('r', active ? '23' : '19');
      }
      const label = n.querySelector('text.num-label');
      if (label) label.setAttribute('fill', active ? '#FFFFFF' : '#0E2F38');
    });

    document.querySelectorAll('.c-edge').forEach(edge => {
      edge.classList.toggle('active', edge.dataset.pillar === id);
    });

    document.querySelectorAll('.constellation-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.pillar === id);
    });
  }

  document.querySelectorAll('.c-node, .constellation-pill').forEach(el => {
    el.addEventListener('click', () => selectPillar(el.dataset.pillar));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPillar(el.dataset.pillar);
      }
    });
  });
  if (dossierTitle) selectPillar('01');

  // Chapter 03 — Layered Industry Cinema Index
  const industries = {
    bfsi: {
      title: 'Banking, Financial Services & Insurance',
      lead: 'Connected, intelligent and resilient financial services.',
      img: '../assets/a-hero-architecture.jpg',
      items: [
        'Banking API and integration modernisation.',
        'Digital lending, loan servicing and financial services CRM.',
        'Insurance new-business workflow integration and payment connectivity.',
        'Real-time data streaming, change data capture and governed data foundations.',
        'Financial services application observability.'
      ]
    },
    capital: {
      title: 'Capital Markets',
      lead: 'Mission-critical platforms and market infrastructure modernisation.',
      img: '../assets/b-industries-horizon.jpg',
      items: [
        'Securities depository application engineering.',
        'Investment reporting platform optimisation.',
        'Real-time trading operations monitoring and event-streaming platforms.'
      ]
    },
    telecom: {
      title: 'Telecommunications',
      lead: 'Connected platforms and integrated business and operational systems.',
      img: '../assets/a-ecosystem-detail.jpg',
      items: [
        'BSS/OSS integration.',
        'Customer and service lifecycle systems integration, including billing, order activation and CRM connectivity.',
        'Enterprise integration modernisation and connected logistics processes.'
      ]
    },
    mfg: {
      title: 'Manufacturing & Industrial',
      lead: 'Modern enterprise applications and connected industrial operations.',
      img: '../assets/b-hero-prism.jpg',
      items: [
        'Manufacturing ERP implementations, multinational rollouts and process harmonisation.',
        'Supplier connectivity and EDI integration.',
        'ERP–MES integration and manufacturing systems connectivity.',
        'Automotive enterprise integration platform implementation.'
      ]
    },
    retail: {
      title: 'Retail & Digital Commerce',
      lead: 'Connected commerce and seamless customer experiences.',
      img: '../assets/a-hero-architecture.jpg',
      items: [
        'Omnichannel retail commerce and enterprise commerce implementation.',
        'Order orchestration, inventory visibility, fulfilment and returns.',
        'Commerce payment verification integration.',
        'Multi-brand commerce and personalised shopping experiences.'
      ]
    },
    logistics: {
      title: 'Trading, Distribution & Logistics',
      lead: 'Integrated business operations and connected supply chains.',
      img: '../assets/b-industries-horizon.jpg',
      items: [
        'Enterprise application rollouts and support for logistics operations.',
        'Multi-country B2B distributor commerce and ERP pricing integration.',
        'Supplier, spare-parts and reverse logistics systems integration.'
      ]
    }
  };

  const indBtns = document.querySelectorAll('.ind-index-btn');
  const indTitle = document.getElementById('indTitle');
  if (indBtns.length && indTitle) {
    indBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const d = industries[btn.dataset.ind];
        if (!d) return;
        indBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        indTitle.textContent = d.title;
        document.getElementById('indLead').textContent = d.lead;
        document.getElementById('indList').innerHTML = d.items.map(i => `<li>${i}</li>`).join('');
        const img = document.getElementById('indStageImg');
        if (img) img.src = d.img;
      });
    });
  }

  // Capabilities page accordion
  document.querySelectorAll('.cap-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.cap-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // Contact form validation (honest concept preview state)
  const form = document.getElementById('enquiryForm');
  const status = document.getElementById('formStatus');
  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('.field').forEach(f => f.classList.remove('invalid'));
      const name = form.querySelector('#name');
      const org = form.querySelector('#organisation');
      const email = form.querySelector('#email');
      const type = form.querySelector('#enquiryType');
      const msg = form.querySelector('#message');
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name.value.trim()) { name.closest('.field').classList.add('invalid'); valid = false; }
      if (!org.value.trim()) { org.closest('.field').classList.add('invalid'); valid = false; }
      if (!re.test(email.value.trim())) { email.closest('.field').classList.add('invalid'); valid = false; }
      if (!type.value) { type.closest('.field').classList.add('invalid'); valid = false; }
      if (msg.value.trim().length < 10) { msg.closest('.field').classList.add('invalid'); valid = false; }

      if (!valid) {
        status.style.display = 'block';
        status.style.borderLeftColor = '#a63222';
        status.textContent = 'Please review the highlighted fields before submitting.';
        return;
      }
      status.style.display = 'block';
      status.style.borderLeftColor = '#3e9e3a';
      status.textContent = 'Preview validation passed. Live delivery to savio@ascen-t.com with spam protection is not yet connected in this concept demo.';
      form.reset();
    });
  }
})();
