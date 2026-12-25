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

  // Miniövning – Utforska ert nuläge
  const exerciseData = [
    {
      name: 'Pedagogisk utveckling och processledning',
      prompts: {
        utforska: 'Vilken del av vår pedagogiska vardag fungerar redan riktigt bra – och var känner vi att vår gemensamma energi inte riktigt räcker till?',
        riktning: 'Om vi om ett år ser tillbaka och känner att det här utvecklingsarbetet gjorde skillnad för barnen – vad märks då i vardagen?',
        forankra: 'Vilka konkreta strukturer eller rutiner behöver vi värna för att våra nya arbetssätt ska hålla även när vardagen är intensiv?'
      },
      steps: {
        utforska: 'Avsätt 15 minuter på nästa möte där varje pedagog skriver ner en sak som ger energi och en sak som skaver i undervisningen. Leta efter mönster tillsammans.',
        riktning: 'Formulera högst två gemensamma fokusmål för terminen och bestäm hur ni märker att ni närmar er dem i barngruppen.',
        forankra: 'Välj ett pågående arbetssätt och stäm av i arbetslaget: vad behöver vi förenkla för att det ska bli naturligt varje vecka?'
      },
      support: 'Spinora Nova kan gå in som extern processledare och stötta er från kartläggning och gemensam målbild till handledning och uppföljning.'
    },
    {
      name: 'Ledarskap och organisationsutveckling',
      prompts: {
        utforska: 'Hur ser våra forum för pedagogisk dialog ut idag – ger de utrymme för reflektion, eller fylls de mest av praktisk drift?',
        riktning: 'Vad behöver vara tydligt i ansvarsfördelning och mandat för att alla i organisationen ska kunna driva utveckling tillsammans?',
        forankra: 'Hur skapar vi tillit och samsyn i ledningsgruppen så att förändringsarbetet känns begripligt och hållbart för arbetslagen?'
      },
      steps: {
        utforska: 'Gå igenom förra månadens mötesagendor och uppskatta hur stor andel av tiden som ägnades åt pedagogisk utveckling respektive drift.',
        riktning: 'Boka 30 minuter i ledningsgruppen enbart för att samskapa en gemensam bild av vad ni vill prioritera – och vad ni medvetet väljer bort.',
        forankra: 'Fråga två arbetslag vad de behöver från ledningen just nu för att känna stöd och tydlighet i pågående utvecklingsarbete.'
      },
      support: 'Vi erbjuder kvalificerat samtalsstöd för rektorer och ledare, workshops för ledningsgrupper samt stöd i att utveckla pedagogiska ledningsstrukturer.'
    },
    {
      name: 'Språk, kommunikation och lärande',
      prompts: {
        utforska: 'Vilka barn kommer oftast till tals under vår dag – och vilka barn behöver andra vägar eller mer tid för att göra sin röst hörd?',
        riktning: 'Hur kan vi låta barnens olika språk, erfarenheter och uttryckssätt bli en synlig och naturlig resurs i hela verksamheten?',
        forankra: 'Hur håller vi det språkutvecklande och läsfrämjande arbetet levande i vardagens alla rutinsituationer – inte bara vid samlingen?'
      },
      steps: {
        utforska: 'Observera en måltid eller hallsituation under 10 minuter med fokus på samspel: hur många öppna frågor och turtagningar får plats?',
        riktning: 'Välj en gemensam bok eller ett språkligt tema som hela avdelningen utforskar under två veckor genom samtal, lek och bilder.',
        forankra: 'Inventera vilka språk som finns representerade i barngruppen och hitta ett enkelt sätt att välkomna dem i miljön eller vid högläsning.'
      },
      support: 'Spinora Nova erbjuder verksamhetsnära stöd, föreläsningar och handledning kring språkutvecklande arbetssätt, flerspråkighet och barns delaktighet.'
    },
    {
      name: 'Musik och estetiska lärprocesser',
      prompts: {
        utforska: 'När under dagen använder vi idag musik och skapande – och hur skulle de kunna bli ett verktyg för fler barns kommunikation och lärande?',
        riktning: 'Hur kan vi väva samman musik och estetiska uttryck med språk, matematik eller ett pågående projekt i barngruppen?',
        forankra: 'Vad behövs för att musik och skapande ska bli en levande del av varje dag, snarare än enstaka planerade aktiviteter?'
      },
      steps: {
        utforska: 'Prova att inleda en vanlig övergång (t.ex. städning eller samling) med en enkel rytm, sång eller ljudlek och lägg märke till hur barnen svarar.',
        riktning: 'Välj ett begrepp ni arbetar med (t.ex. mönster, tempo eller berättande) och utforska det tillsammans med barnen genom både ljud och rörelse.',
        forankra: 'Skapa en tillgänglig liten musik- eller skapandestation där barnen själva kan initiera utforskande utan att alltid invänta en vuxen.'
      },
      support: 'Vi erbjuder inspirerande utbildningsdagar, workshops och konceptutveckling där musik och kreativitet samspelar med språk, matematik och lärande.'
    },
    {
      name: 'Lärmiljöer, material och pedagogisk inspiration',
      prompts: {
        utforska: 'Om vi sätter oss i barnens ögonhöjd i våra rum idag – vad bjuder miljön in till, och vad blir svårt att nå eller förstå?',
        riktning: 'Vilken lek, nyfikenhet och självständighet vill vi att våra inne- och utemiljöer ska göra möjlig för alla barn?',
        forankra: 'Hur följer vi upp hur barnen faktiskt använder rummen och materialet, så att lärmiljön fortsätter att utvecklas med barngruppen?'
      },
      steps: {
        utforska: 'Ta fem foton ur barnens ögonhöjd i olika rum och titta på dem tillsammans i arbetslaget: vad drar blicken till sig och vad skapar otydlighet?',
        riktning: 'Välj en enda hörna eller ateljéplats och prova att ta bort överflödigt material för att göra det som finns mer synligt och inbjudande.',
        forankra: 'Dokumentera under en vecka vilka platser barnen väljer oftast – och vilka som sällan används – som underlag för nästa justering.'
      },
      support: 'Spinora Nova stöttar er med analys av inne- och utemiljöer, pedagogisk översyn av material samt workshops kring tillgängliga och kreativa rum.'
    },
    {
      name: 'Specialpedagogiskt stöd och utveckling',
      prompts: {
        utforska: 'Var i dagens rutiner och lärmiljöer uppstår flest hinder för barnen – och vad händer om vi riktar blicken mot miljön innan vi ser svårigheten hos barnet?',
        riktning: 'Hur kan vi stärka vårt förebyggande och främjande arbete så att fler anpassningar blir en naturlig del av den gemensamma undervisningen?',
        forankra: 'Hur säkerställer vi att överenskomna anpassningar och förhållningssätt fungerar konsekvent för alla i arbetslaget under hela dagen?'
      },
      steps: {
        utforska: 'Kartlägg en typisk dag på avdelningen och ringa in en övergång eller situation där barn ofta tappar fokus eller behöver extra stöd.',
        riktning: 'Testa en enkel generell anpassning (t.ex. bildstöd, tydligare start/avslut eller lugnare ljudmiljö) som gynnar hela barngruppen under en vecka.',
        forankra: 'Avsätt 10 minuter i slutet av veckan för att gemensamt utvärdera en anpassning: vad hjälpte barnen till större delaktighet?'
      },
      support: 'Vi erbjuder specialpedagogisk konsultation, observationer, pedagogiska kartläggningar samt rådgivning kring tillgängliga lärmiljöer och extra anpassningar.'
    }
  ];

  const phaseLabels = {
    utforska: 'Utforska nuläget',
    riktning: 'Skapa riktning',
    forankra: 'Fördjupa och förankra'
  };

  const stage1 = document.getElementById('ovning-steg-1');
  const stage2 = document.getElementById('ovning-steg-2');
  const stage3 = document.getElementById('ovning-steg-3');
  const stepLabel = document.getElementById('ovning-steg-text');
  const resetBtn = document.getElementById('ovning-reset');
  const backBtn = document.getElementById('ovning-tillbaka');
  const chosenAreaEl = document.getElementById('ovning-valt-omrade');
  const resultHeadingEl = document.getElementById('ovning-resultat-rubrik');
  const promptEl = document.getElementById('ovning-fraga');
  const dailyStepEl = document.getElementById('ovning-steg-vardag');
  const supportEl = document.getElementById('ovning-stod');
  const carryToContactBtn = document.getElementById('ovning-ta-med');
  const copyPromptBtn = document.getElementById('ovning-kopiera');
  const exerciseFeedback = document.getElementById('ovning-feedback');

  let selectedAreaIndex = null;
  let selectedPhase = null;

  const showExerciseStage = (step) => {
    if (!stage1 || !stage2 || !stage3) return;
    stage1.hidden = step !== 1;
    stage2.hidden = step !== 2;
    stage3.hidden = step !== 3;
    if (resetBtn) resetBtn.hidden = step === 1;
    if (exerciseFeedback) exerciseFeedback.textContent = '';

    if (stepLabel) {
      if (step === 1) stepLabel.textContent = 'Steg 1 av 3 · Välj fokusområde';
      if (step === 2) stepLabel.textContent = 'Steg 2 av 3 · Ert nuläge';
      if (step === 3) stepLabel.textContent = 'Steg 3 av 3 · Er reflektion';
    }
  };

  document.querySelectorAll('.exercise-option[data-area]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedAreaIndex = Number(btn.getAttribute('data-area'));
      const area = exerciseData[selectedAreaIndex];
      if (!area) return;
      if (chosenAreaEl) chosenAreaEl.textContent = `Valt område: ${area.name}`;
      showExerciseStage(2);
    });
  });

  document.querySelectorAll('.exercise-option[data-phase]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPhase = btn.getAttribute('data-phase');
      const area = exerciseData[selectedAreaIndex];
      if (!area || !selectedPhase) return;

      if (resultHeadingEl) {
        resultHeadingEl.textContent = `${area.name} · ${phaseLabels[selectedPhase]}`;
      }
      if (promptEl) promptEl.textContent = `”${area.prompts[selectedPhase]}”`;
      if (dailyStepEl) dailyStepEl.textContent = area.steps[selectedPhase];
      if (supportEl) supportEl.textContent = area.support;

      showExerciseStage(3);
    });
  });

  if (backBtn) {
    backBtn.addEventListener('click', () => showExerciseStage(1));
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      selectedAreaIndex = null;
      selectedPhase = null;
      showExerciseStage(1);
    });
  }

  if (carryToContactBtn) {
    carryToContactBtn.addEventListener('click', () => {
      const area = exerciseData[selectedAreaIndex];
      if (!area) return;
      if (serviceSelect) serviceSelect.value = area.name;
      if (messageInput && !messageInput.value.trim()) {
        messageInput.value = `Vi gjorde miniövningen kring "${area.name}" (${phaseLabels[selectedPhase] || 'nuläge'}) och vill gärna samtala vidare om hur vi kan ta nästa steg i vår verksamhet.`;
      }
      if (messageInput) {
        setTimeout(() => messageInput.focus({ preventScroll: true }), 450);
      }
    });
  }

  if (copyPromptBtn) {
    copyPromptBtn.addEventListener('click', async () => {
      const area = exerciseData[selectedAreaIndex];
      if (!area || !selectedPhase) return;
      const text = [
        `Spinora Nova – Miniövning (${area.name})`,
        '',
        `Reflektionsfråga: ${area.prompts[selectedPhase]}`,
        '',
        `Första steg i vardagen: ${area.steps[selectedPhase]}`
      ].join('\n');

      try {
        await navigator.clipboard.writeText(text);
        if (exerciseFeedback) exerciseFeedback.textContent = 'Reflektionsfrågan är kopierad.';
      } catch {
        if (exerciseFeedback) exerciseFeedback.textContent = 'Kunde inte kopiera automatiskt.';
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
