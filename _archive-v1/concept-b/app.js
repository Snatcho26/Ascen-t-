// ASCEN-T — Concept B (Flagship Digital Experience) Interactions
(function () {
  // Scroll progress rail
  const rail = document.getElementById('progressRail');
  if (rail) {
    window.addEventListener('scroll', () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      rail.style.width = `${pct}%`;
    }, { passive: true });
  }

  // Mobile drawer
  const mobileBtn = document.getElementById('mobileBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
      mobileBtn.textContent = open ? 'Close' : 'Menu';
    });
    mobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileBtn.textContent = 'Menu';
    }));
  }

  // Scroll reveals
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
      }, { threshold: 0.05, rootMargin: '0px 0px 40px 0px' });
      reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 40) {
          el.classList.add('in-view');
        } else {
          io.observe(el);
        }
      });
    }
  }

  // Subtle architectural parallax tilt on hero render (desktop pointer only, reduced-motion safe)
  const renderWrap = document.getElementById('heroRenderWrap');
  const renderImg = renderWrap ? renderWrap.querySelector('img') : null;
  if (renderWrap && renderImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    renderWrap.addEventListener('pointermove', (e) => {
      const r = renderWrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      renderImg.style.transform = `scale(1.04) translate(${(-x * 12).toFixed(1)}px, ${(-y * 10).toFixed(1)}px)`;
    });
    renderWrap.addEventListener('pointerleave', () => {
      renderImg.style.transform = 'scale(1)';
    });
  }

  // Hero Consult / Build / Transform switcher
  const modes = {
    consult: {
      title: 'Consult',
      color: '#F0B323',
      chip: 'Phase 01 · Strategic Alignment',
      text: 'Understand business requirements, evaluate technology choices and align the right specialist expertise.'
    },
    build: {
      title: 'Build',
      color: '#3E9E3A',
      chip: 'Phase 02 · Ecosystem Delivery',
      text: 'Bring together complementary technology and engineering capabilities to design, develop and deliver enterprise solutions.'
    },
    transform: {
      title: 'Transform',
      color: '#17808C',
      chip: 'Phase 03 · Enterprise Modernisation',
      text: 'Enable organisations to modernise their technology landscape, improve operational effectiveness and create sustainable business value.'
    }
  };

  const modePills = document.querySelectorAll('.mode-pill');
  const modeTitle = document.getElementById('modeTitle');
  const modeText = document.getElementById('modeText');
  const modeReadout = document.getElementById('modeReadout');
  const modeChip = document.getElementById('modeChip');

  if (modePills.length && modeTitle && modeText) {
    modePills.forEach(pill => {
      pill.addEventListener('click', () => {
        const m = modes[pill.dataset.mode];
        if (!m) return;
        modePills.forEach(p => {
          p.classList.remove('active');
          p.setAttribute('aria-selected', 'false');
        });
        pill.classList.add('active');
        pill.setAttribute('aria-selected', 'true');
        modeTitle.textContent = m.title;
        modeText.textContent = m.text;
        if (modeReadout) modeReadout.style.borderLeftColor = m.color;
        if (modeChip) modeChip.textContent = m.chip;
      });
    });
  }

  // Interactive Capability Studio (index.html)
  const capData = {
    foundations: {
      title: 'Technology Foundations',
      desc: 'Building connected, scalable and modern enterprise technology landscapes.',
      accent: '#F0B323',
      pillars: [
        {
          num: '01',
          name: 'Enterprise Integration & API Economy',
          desc: 'Connect applications, services, data and business ecosystems through modern integration architectures.',
          items: [
            'Enterprise application integration, messaging and middleware modernisation — IBM App Connect Enterprise, IBM MQ, Oracle SOA Suite and WebLogic.',
            'API design, management, integration and governance — IBM API Connect, IBM webMethods, WSO2, MuleSoft, Kong and Apigee.',
            'B2B and EDI integration — IBM Sterling B2B Integration.',
            'Integration platform upgrades, migration, engineering and support.'
          ]
        },
        {
          num: '02',
          name: 'Data Engineering & Intelligence',
          desc: 'Build connected, governed and actionable data foundations for enterprise decision-making.',
          items: [
            'Data engineering and pipeline development — IBM DataStage and Apache Spark.',
            'Event streaming and change data capture — Apache Kafka, Confluent and IBM CDC.',
            'Modern data platforms and lakehouse architectures — IBM watsonx.data, Microsoft Fabric, Azure Synapse and Apache Iceberg.',
            'Database engineering — PostgreSQL, EDB and Microsoft SQL Server.',
            'Data governance, business intelligence and analytics — Microsoft Power BI, IBM Cognos Analytics and Tableau.'
          ]
        },
        {
          num: '05',
          name: 'Platform Engineering & Modernisation',
          desc: 'Engineer and modernise scalable, distributed and mission-critical enterprise platforms.',
          items: [
            'High-throughput application and distributed platform engineering.',
            'Cloud-native application modernisation, microservices and application engineering — Microsoft Azure and .NET.',
            'Enterprise open-source and database platforms — PostgreSQL, MongoDB, YugabyteDB, Elasticsearch and NGINX.',
            'Containerisation, DevOps and infrastructure automation — Kubernetes, Docker and Terraform.'
          ]
        }
      ]
    },
    transformation: {
      title: 'Business Transformation',
      desc: 'Enabling intelligent, digitally connected and agile business operations.',
      accent: '#3E9E3A',
      pillars: [
        {
          num: '03',
          name: 'Enterprise AI & Intelligent Automation',
          desc: 'Apply enterprise AI and automation to improve decisions, productivity and business workflows.',
          items: [
            'AI assistants, agentic AI and enterprise knowledge solutions, including retrieval-augmented generation (RAG).',
            'Intelligent workflow automation — IBM watsonx Orchestrate, Microsoft Copilot and Power Platform.',
            'AI development and governance — IBM watsonx.ai and watsonx.governance.',
            'Use-case design across finance, procurement, sales, HR, IT and executive functions.'
          ]
        },
        {
          num: '04',
          name: 'Enterprise Business Applications',
          desc: 'Modernise core business processes and customer engagement through enterprise application platforms.',
          items: [
            'ERP and supply chain applications — Microsoft Dynamics 365 Finance & Operations, Business Central and Supply Chain Management.',
            'Customer engagement — Dynamics 365 Sales and Customer Service; Salesforce Sales, Service, Marketing, Experience and Financial Services Clouds.',
            'Subscription business enablement — Zuora.',
            'Workplace collaboration and low-code development — Microsoft 365, SharePoint, Teams, Power Platform and Salesforce Platform.',
            'Application implementation, upgrades, migration, integration and ongoing support.'
          ]
        },
        {
          num: '06',
          name: 'Digital Commerce & Order Management',
          desc: 'Enable connected commerce experiences and integrated order fulfilment across channels.',
          items: [
            'Enterprise and composable commerce — HCL Commerce, commercetools, Shopify Plus, Spryker, Emporix and Elastic Path.',
            'Order management and orchestration — IBM Sterling Order Management and Fluent Commerce.',
            'Marketplace enablement — Mirakl.',
            'Commerce replatforming, storefront engineering, omnichannel integration and fulfilment process enablement.'
          ]
        }
      ]
    },
    excellence: {
      title: 'Operational Excellence',
      desc: 'Enhancing asset performance, operational resilience and enterprise governance.',
      accent: '#17808C',
      pillars: [
        {
          num: '07',
          name: 'Intelligent Asset Management & Industrial Transformation',
          desc: 'Enable asset-centric operations and industrial transformation through connected enterprise platforms.',
          items: [
            'Enterprise asset management — IBM Maximo Application Suite.',
            'Asset monitoring, predictive maintenance and industrial IoT solutions.',
            'Industrial vision analytics and connected operational processes.',
            'Environmental, health and safety workflows and sustainability management — IBM Envizi.'
          ]
        },
        {
          num: '08',
          name: 'Enterprise Resilience & Governance',
          desc: 'Enhance visibility, reliability and governance across enterprise technology and business operations.',
          items: [
            'Application and infrastructure observability, monitoring and performance management — Dynatrace.',
            'Governance, risk and compliance platforms — MetricStream.',
            'Platform implementation, integration and ongoing optimisation.'
          ]
        }
      ]
    }
  };

  const capRows = document.getElementById('capRows');
  const capTabs = document.querySelectorAll('.cap-tab');
  function renderCap(key) {
    const g = capData[key];
    if (!g || !capRows) return;
    document.getElementById('capGroupTitle').textContent = g.title;
    document.getElementById('capGroupDesc').textContent = g.desc;
    document.getElementById('capAccent').style.background = g.accent;
    capRows.innerHTML = g.pillars.map(p => `
      <div class="cap-row">
        <div class="cap-row-head">
          <span class="cap-row-num">${p.num}</span>
          <h4>${p.name}</h4>
        </div>
        <p class="desc">${p.desc}</p>
        <ul>${p.items.map(i => `<li>${i}</li>`).join('')}</ul>
      </div>
    `).join('');
  }
  if (capTabs.length && capRows) {
    capTabs.forEach(tab => tab.addEventListener('click', () => {
      capTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderCap(tab.dataset.cap);
    }));
    renderCap('foundations');
  }

  // Interactive Industry Matrix (index.html)
  const indData = {
    bfsi: {
      title: 'Banking, Financial Services & Insurance',
      lead: 'Connected, intelligent and resilient financial services.',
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
      items: [
        'Securities depository application engineering.',
        'Investment reporting platform optimisation.',
        'Real-time trading operations monitoring and event-streaming platforms.'
      ]
    },
    telecom: {
      title: 'Telecommunications',
      lead: 'Connected platforms and integrated business and operational systems.',
      items: [
        'BSS/OSS integration.',
        'Customer and service lifecycle systems integration, including billing, order activation and CRM connectivity.',
        'Enterprise integration modernisation and connected logistics processes.'
      ]
    },
    mfg: {
      title: 'Manufacturing & Industrial',
      lead: 'Modern enterprise applications and connected industrial operations.',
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
      items: [
        'Enterprise application rollouts and support for logistics operations.',
        'Multi-country B2B distributor commerce and ERP pricing integration.',
        'Supplier, spare-parts and reverse logistics systems integration.'
      ]
    }
  };

  const indTiles = document.querySelectorAll('.ind-tile');
  const indItems = document.getElementById('indItems');
  function renderInd(key) {
    const d = indData[key];
    if (!d || !indItems) return;
    document.getElementById('indTitle').textContent = d.title;
    document.getElementById('indLead').textContent = d.lead;
    indItems.innerHTML = d.items.map(i => `<li>${i}</li>`).join('');
  }
  if (indTiles.length && indItems) {
    indTiles.forEach(tile => tile.addEventListener('click', () => {
      indTiles.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tile.classList.add('active');
      tile.setAttribute('aria-selected', 'true');
      renderInd(tile.dataset.ind);
    }));
    renderInd('bfsi');
  }

  // Contact form validation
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
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name.value.trim()) { name.closest('.field').classList.add('invalid'); valid = false; }
      if (!org.value.trim()) { org.closest('.field').classList.add('invalid'); valid = false; }
      if (!emailRegex.test(email.value.trim())) { email.closest('.field').classList.add('invalid'); valid = false; }
      if (!type.value) { type.closest('.field').classList.add('invalid'); valid = false; }
      if (msg.value.trim().length < 10) { msg.closest('.field').classList.add('invalid'); valid = false; }

      if (!valid) {
        status.style.display = 'block';
        status.style.borderLeftColor = '#a63222';
        status.textContent = 'Please complete the highlighted fields before submitting your enquiry.';
        return;
      }

      status.style.display = 'block';
      status.style.borderLeftColor = '#3e9e3a';
      status.textContent = 'Thank you. Your enquiry has been validated in this concept preview. On production launch, submissions will deliver directly to savio@ascen-t.com.';
      form.reset();
    });
  }
})();
