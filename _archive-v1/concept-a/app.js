// ASCEN-T — Concept A (Editorial Advisory) Interactions
(function () {
  // Sticky header elevation
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });
  }

  // Mobile menu toggle
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('mobileMenu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = 'Menu';
      });
    });
  }

  // Subtle scroll reveals (respects prefers-reduced-motion)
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

  // Capabilities accordion
  document.querySelectorAll('.cap-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.cap-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // Homepage split industry directory
  const industryData = {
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

  const indButtons = document.querySelectorAll('.industry-btn');
  const indTitle = document.getElementById('indTitle');
  const indLead = document.getElementById('indLead');
  const indList = document.getElementById('indList');

  if (indButtons.length && indTitle && indLead && indList) {
    indButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        indButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const data = industryData[btn.dataset.ind];
        if (data) {
          indTitle.textContent = data.title;
          indLead.textContent = data.lead;
          indList.innerHTML = data.items.map(i => `<li>${i}</li>`).join('');
        }
      });
    });
  }

  // Contact form validation & demo confirmation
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
        status.textContent = 'Please review the highlighted fields before submitting your enquiry.';
        return;
      }

      status.style.display = 'block';
      status.style.borderLeftColor = '#3e9e3a';
      status.textContent = 'Thank you. Your enquiry has been validated in this concept preview. On the production website, this will deliver directly to savio@ascen-t.com with spam protection enabled.';
      form.reset();
    });
  }
})();
