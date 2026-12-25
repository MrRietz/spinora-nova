(() => {
  'use strict';

  // Subtle header border on scroll
  const header = document.querySelector('.site-header');
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Mobile navigation
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (navToggle && siteNav) {
    const closeMenu = () => {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Öppna meny');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Stäng meny' : 'Öppna meny');
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // Toggle all service details ("Visa alla detaljer" / "Stäng alla")
  const toggleAllBtn = document.getElementById('toggle-all-services');
  const serviceItems = Array.from(document.querySelectorAll('.service-item'));

  if (toggleAllBtn && serviceItems.length > 0) {
    const syncToggleLabel = () => {
      const allOpen = serviceItems.every((item) => item.open);
      toggleAllBtn.textContent = allOpen ? 'Stäng alla' : 'Visa alla detaljer';
      toggleAllBtn.setAttribute('aria-expanded', String(allOpen));
    };

    toggleAllBtn.addEventListener('click', () => {
      const shouldOpen = !serviceItems.every((item) => item.open);
      serviceItems.forEach((item) => {
        item.open = shouldOpen;
      });
      syncToggleLabel();
    });

    serviceItems.forEach((item) => {
      item.addEventListener('toggle', syncToggleLabel);
    });
  }

  // Pre-select service area from inline links
  const serviceSelect = document.getElementById('f-omrade');
  const messageInput = document.getElementById('f-meddelande');

  document.querySelectorAll('.inline-link[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const selected = link.getAttribute('data-service');
      if (serviceSelect && selected) {
        serviceSelect.value = selected;
      }
      if (messageInput) {
        setTimeout(() => messageInput.focus({ preventScroll: true }), 450);
      }
    });
  });

  // Contact form: compose mailto or copy message
  const form = document.getElementById('kontaktformular');
  const feedback = document.getElementById('form-feedback');
  const copyBtn = document.getElementById('kopiera-knapp');
  const emailLink = document.getElementById('contact-email-link');

  const getRecipientEmail = () => {
    if (!emailLink) return 'maria@spinoranova.se';
    const href = emailLink.getAttribute('href') || '';
    return href.replace(/^mailto:/i, '').trim() || 'maria@spinoranova.se';
  };

  const buildInquiry = () => {
    const namn = (document.getElementById('f-namn')?.value || '').trim();
    const verksamhet = (document.getElementById('f-verksamhet')?.value || '').trim();
    const omrade = (serviceSelect?.value || 'Allmän förfrågan').trim();
    const meddelande = (messageInput?.value || '').trim();

    if (!namn || !meddelande) {
      return {
        error: 'Fyll gärna i ditt namn och ett kort meddelande.'
      };
    }

    const subject = `Förfrågan till Spinora Nova – ${omrade}`;
    const bodyLines = [
      'Hej,',
      '',
      meddelande,
      '',
      '---',
      `Namn: ${namn}`,
      verksamhet ? `Verksamhet: ${verksamhet}` : null,
      `Utvecklingsområde: ${omrade}`
    ].filter((line) => line !== null);

    return {
      subject,
      body: bodyLines.join('\n')
    };
  };

  const showFeedback = (text, isError = false) => {
    if (!feedback) return;
    feedback.textContent = text;
    feedback.classList.toggle('is-error', isError);
  };

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = buildInquiry();
      if (result.error) {
        showFeedback(result.error, true);
        return;
      }

      const recipient = getRecipientEmail();
      const mailtoUrl = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(result.subject)}&body=${encodeURIComponent(result.body)}`;
      showFeedback('Öppnar ditt e-postprogram...');
      window.location.href = mailtoUrl;
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const result = buildInquiry();
      if (result.error) {
        showFeedback(result.error, true);
        return;
      }

      const fullText = `Till: ${getRecipientEmail()}\nÄmne: ${result.subject}\n\n${result.body}`;
      try {
        await navigator.clipboard.writeText(fullText);
        showFeedback('Texten är kopierad.');
      } catch {
        showFeedback('Kunde inte kopiera automatiskt. Använd "Skicka förfrågan" istället.', true);
      }
    });
  }

  // Dynamic copyright year
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    const currentYear = new Date().getFullYear();
    if (currentYear > 2026) {
      yearEl.textContent = String(currentYear);
    }
  }
})();
