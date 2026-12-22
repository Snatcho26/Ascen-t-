// ASCEN-T — Concept B: ARCHITECTURAL DIGITAL FLAGSHIP Interactions
(function () {
  // Reading progress bar
  const rail = document.getElementById('progressRail');
  if (rail) {
    window.addEventListener('scroll', () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      rail.style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`;
    }, { passive: true });
  }

  // Full-screen architectural INDEX overlay
  const idxOpen = document.getElementById('indexTrigger');
  const idxClose = document.getElementById('overlayClose');
  const overlay = document.getElementById('indexOverlay');

  function toggleOverlay(open) {
    if (!overlay) return;
    overlay.classList.toggle('open', open);
    overlay.setAttribute('aria-hidden', String(!open));
    if (idxOpen) idxOpen.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (idxOpen) idxOpen.addEventListener('click', () => toggleOverlay(true));
  if (idxClose) idxClose.addEventListener('click', () => toggleOverlay(false));
  if (overlay) {
    overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleOverlay(false)));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) toggleOverlay(false);
    });
  }

  // Reveal choreography (above-the-fold visible immediately)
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

  // Hero Phase Selector synced to 3D Monolith Sculpture
  const phases = {
    consult: {
      tag: 'Phase 01 · Strategic Alignment',
      title: 'Consult',
      color: '#F0B323',
      text: 'Understand business requirements, evaluate technology choices and align the right specialist expertise.'
    },
    build: {
      tag: 'Phase 02 · Ecosystem Delivery',
      title: 'Build',
      color: '#3E9E3A',
      text: 'Bring together complementary technology and engineering capabilities to design, develop and deliver enterprise solutions.'
    },
    transform: {
      tag: 'Phase 03 · Enterprise Modernisation',
      title: 'Transform',
      color: '#17808C',
      text: 'Enable organisations to modernise their technology landscape, improve operational effectiveness and create sustainable business value.'
    }
  };

  const phaseBtns = document.querySelectorAll('.phase-btn');
  const readout = document.getElementById('sculptureReadout');
  if (phaseBtns.length && readout) {
    phaseBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.phase;
        const p = phases[key];
        if (!p) return;
        phaseBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        document.getElementById('phaseTag').textContent = p.tag;
        document.getElementById('phaseTitle').textContent = p.title;
        document.getElementById('phaseText').textContent = p.text;
        readout.style.borderLeftColor = p.color;
        if (typeof window.setMonolithPhase === 'function') window.setMonolithPhase(key);
      });
    });
  }

  // Horizontal Expanding Architectural Accordion (Capabilities)
  const accPanels = document.querySelectorAll('.acc-panel');
  if (accPanels.length) {
    accPanels.forEach(panel => {
      const trigger = panel.querySelector('.acc-trigger');
      function activate() {
        accPanels.forEach(p => {
          p.classList.remove('active');
          const t = p.querySelector('.acc-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        });
        panel.classList.add('active');
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
      }
      if (trigger) trigger.addEventListener('click', activate);
      panel.addEventListener('click', (e) => {
        if (!panel.classList.contains('active') && !e.target.closest('a')) activate();
      });
    });
  }

  // Industry Curtain Gallery
  const industries = {
    bfsi: {
      title: 'Banking, Financial Services & Insurance',
      lead: 'Connected, intelligent and resilient financial services.',
      img: '../assets/b-industries-horizon.jpg',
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
      img: '../assets/b-hero-prism.jpg',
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
      img: '../assets/a-hero-architecture.jpg',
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
      img: '../assets/b-industries-horizon.jpg',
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
      img: '../assets/b-hero-prism.jpg',
      items: [
        'Enterprise application rollouts and support for logistics operations.',
        'Multi-country B2B distributor commerce and ERP pricing integration.',
        'Supplier, spare-parts and reverse logistics systems integration.'
      ]
    }
  };

  const curtainBtns = document.querySelectorAll('.curtain-btn');
  const curtainTitle = document.getElementById('curtainTitle');
  const curtainImg = document.getElementById('curtainImg');
  if (curtainBtns.length && curtainTitle) {
    curtainBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const d = industries[btn.dataset.ind];
        if (!d) return;
        curtainBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        if (curtainImg) {
          curtainImg.style.opacity = '0.35';
          setTimeout(() => {
            curtainImg.src = d.img;
            curtainImg.style.opacity = '1';
          }, 140);
        }
        curtainTitle.textContent = d.title;
        document.getElementById('curtainLead').textContent = d.lead;
        document.getElementById('curtainItems').innerHTML = d.items.map(i => `<li>${i}</li>`).join('');
      });
    });
  }

  // Honest contact form preview validation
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
        status.textContent = 'Please complete the highlighted fields before submitting.';
        return;
      }
      status.style.display = 'block';
      status.style.borderLeftColor = '#3e9e3a';
      status.textContent = 'Preview validation passed. Live delivery to savio@ascen-t.com with spam protection is not yet connected in this concept demo.';
      form.reset();
    });
  }
})();
