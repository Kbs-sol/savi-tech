import { buildInquiryMailto } from './inquiry-mailto.js';

const menuButton = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-primary-navigation]');

if (menuButton && navigation) {
  const menuLabel = menuButton.querySelector('.menu-toggle-label');
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    if (menuLabel) menuLabel.textContent = 'Menu';
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
    if (menuLabel) menuLabel.textContent = isOpen ? 'Menu' : 'Close';
  });

  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
}

const filterButtons = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('[data-project-card]');
const filterStatus = document.querySelector('[data-filter-status]');
const emptyState = document.querySelector('[data-empty-state]');

if (filterButtons.length && projectCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      let visible = 0;
      filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (filterStatus) {
        const categoryLabel = button.textContent.trim();
        filterStatus.textContent = visible
          ? `${visible} ${visible === 1 ? 'project' : 'projects'} shown for ${categoryLabel}.`
          : `No featured projects are listed for ${categoryLabel} yet.`;
      }
      emptyState?.classList.toggle('is-visible', visible === 0);
    });
  });
}

const inquiryForm = document.querySelector('[data-inquiry-form]');

if (inquiryForm) {
  const steps = [...inquiryForm.querySelectorAll('[data-form-step]')];
  const progress = inquiryForm.querySelector('[data-form-progress]');
  const progressCaption = inquiryForm.querySelector('[data-progress-caption]');
  const formStatus = inquiryForm.querySelector('[data-form-status]');
  const submitButton = inquiryForm.querySelector('[data-submit-email]');
  const retryButton = inquiryForm.querySelector('[data-email-retry]');
  const fallbackLink = inquiryForm.querySelector('[data-mailto-fallback]');
  const directEmail = 'saviytech@gmail.com';
  let currentStep = 0;
  let preparedMailto = '';

  const setStatus = (message, state = '') => {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.dataset.state = state;
  };

  const fieldError = (control) => {
    const error = control.id ? document.getElementById(`${control.id}-error`) : null;
    if (error && error.hasAttribute('data-field-error')) return error;
    return control.closest('.field')?.querySelector('[data-field-error]') ?? null;
  };

  const clearFieldError = (control) => {
    control.removeAttribute('aria-invalid');
    const error = fieldError(control);
    if (error) {
      error.textContent = '';
      error.hidden = true;
    }
  };

  const validateStep = (step) => {
    const requiredFields = [...step.querySelectorAll('input[required], textarea[required], select[required]')];
    let firstInvalid = null;

    requiredFields.forEach((control) => {
      control.value = control.value.trim();
      const missing = control.required && control.value.length === 0;
      const invalidFormat = !missing && !control.checkValidity();

      if (missing || invalidFormat) {
        const label = control.labels?.[0]?.textContent?.replace(/Required/i, '').trim().toLowerCase() || 'answer';
        const message = missing
          ? `Please enter your ${control.id === 'project-description' ? 'project description' : label}.`
          : control.type === 'email'
            ? 'Please enter a valid email address.'
            : control.validationMessage || 'Please check this answer.';
        control.setAttribute('aria-invalid', 'true');
        const error = fieldError(control);
        if (error) {
          error.textContent = message;
          error.hidden = false;
        }
        firstInvalid ??= control;
      } else {
        clearFieldError(control);
      }
    });

    if (firstInvalid) {
      setStatus('Please check the highlighted answer before continuing.', 'error');
      firstInvalid.focus();
      return false;
    }

    return true;
  };

  const focusStep = (step) => {
    const target = step.querySelector('[data-focus-start]')
      ?? step.querySelector('input:not([type="hidden"]), textarea, select, button');
    if (target) {
      try {
        target.focus({ preventScroll: true });
      } catch {
        target.focus();
      }
    }

    const rect = step.getBoundingClientRect();
    if (rect.top < 96 || rect.bottom > window.innerHeight - 24) {
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      step.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    }
  };

  const showStep = (index, direction = 'forward', moveFocus = true) => {
    currentStep = Math.max(0, Math.min(index, steps.length - 1));
    steps.forEach((step, stepIndex) => {
      step.hidden = stepIndex !== currentStep;
      step.classList.remove('is-entering');
    });

    const activeStep = steps[currentStep];
    activeStep.dataset.direction = direction;
    if (progress) {
      progress.value = currentStep + 1;
      progress.setAttribute('aria-valuetext', `Question ${currentStep + 1} of ${steps.length}`);
    }
    if (progressCaption) progressCaption.textContent = `Question ${currentStep + 1} of ${steps.length}`;
    activeStep.querySelectorAll('[data-back]').forEach((button) => {
      button.disabled = currentStep === 0;
    });

    window.requestAnimationFrame(() => {
      activeStep.classList.add('is-entering');
      window.setTimeout(() => activeStep.classList.remove('is-entering'), 320);
    });
    if (moveFocus) focusStep(activeStep);
    setStatus('');
  };

  const resetPreparedDraft = () => {
    if (!preparedMailto) return;
    preparedMailto = '';
    if (fallbackLink) {
      fallbackLink.href = `mailto:${directEmail}`;
      fallbackLink.innerHTML = 'Email us directly <span aria-hidden="true">↗</span>';
    }
    if (retryButton) retryButton.hidden = true;
    setStatus('');
  };

  const getAnswers = () => {
    const value = (name) => inquiryForm.elements.namedItem(name)?.value.trim() ?? '';
    const services = [...inquiryForm.querySelectorAll('[data-service-option]:checked')].map((option) => option.value);
    return [
      ['Name', value('name')],
      ['Email', value('email')],
      ['Company', value('company')],
      ['Service interest', services.join(', ')],
      ['Project description', value('projectDescription')],
      ['Budget range', value('budget')],
      ['Desired timeline', value('timeline')],
    ].filter(([, answer]) => answer.length > 0);
  };

  const openPreparedDraft = () => {
    if (!preparedMailto) return;
    inquiryForm.setAttribute('aria-busy', 'true');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Preparing email…';
    }
    if (retryButton) retryButton.disabled = true;
    setStatus('Preparing your email draft…', 'preparing');

    try {
      // Keep the handoff in the user-initiated click so browsers may open the email app.
      window.location.href = preparedMailto;
      setStatus('Your email app should open with a draft addressed to saviytech@gmail.com. This website cannot confirm that it opened or that you sent the email. If it did not open, use the prefilled-email link below or try again.', 'handoff');
      if (retryButton) retryButton.hidden = false;
    } catch {
      setStatus('We could not open an email draft from this page. Your answers are still here; use the prefilled-email link below or try again.', 'error');
      if (retryButton) retryButton.hidden = false;
    } finally {
      inquiryForm.removeAttribute('aria-busy');
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Prepare email draft <span aria-hidden="true">↗</span>';
      }
      if (retryButton) retryButton.disabled = false;
    }
  };

  inquiryForm.addEventListener('click', (event) => {
    const nextButton = event.target.closest('[data-next]');
    const backButton = event.target.closest('[data-back]');
    const retry = event.target.closest('[data-email-retry]');

    if (nextButton) {
      event.preventDefault();
      if (validateStep(steps[currentStep])) showStep(currentStep + 1, 'forward');
      return;
    }
    if (backButton) {
      event.preventDefault();
      showStep(currentStep - 1, 'back');
      return;
    }
    if (retry) {
      event.preventDefault();
      openPreparedDraft();
    }
  });

  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (currentStep < steps.length - 1) {
      if (validateStep(steps[currentStep])) showStep(currentStep + 1, 'forward');
      return;
    }

    if (!validateStep(steps[currentStep])) return;
    const earlierRequired = [
      { index: 0, name: 'name' },
      { index: 1, name: 'email' },
    ];
    for (const required of earlierRequired) {
      const input = inquiryForm.elements.namedItem(required.name);
      if (!input || !input.value.trim() || !input.checkValidity()) {
        showStep(required.index, 'back');
        validateStep(steps[required.index]);
        return;
      }
    }

    try {
      const answers = getAnswers();
      preparedMailto = buildInquiryMailto(answers, directEmail);
      if (fallbackLink) {
        fallbackLink.href = preparedMailto;
        fallbackLink.innerHTML = 'Open the prefilled email draft <span aria-hidden="true">↗</span>';
      }
      openPreparedDraft();
    } catch {
      setStatus('We could not prepare the email draft. Your answers remain on this page; email saviytech@gmail.com directly or try again.', 'error');
      if (retryButton) retryButton.hidden = true;
    }
  });

  inquiryForm.addEventListener('input', (event) => {
    if (event.target.matches('input, textarea, select')) {
      clearFieldError(event.target);
      resetPreparedDraft();
    }
  });

  const requestedService = new URLSearchParams(window.location.search).get('service');
  if (requestedService) {
    const match = [...inquiryForm.querySelectorAll('[data-service-option]')]
      .find((option) => option.dataset.serviceOption.toLowerCase() === requestedService.toLowerCase());
    if (match) match.checked = true;
  }

  if (steps.length) showStep(0, 'forward', false);
}

const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const revealSelector = [
  'main .hero-copy',
  'main .hero-commitment',
  'main .section-head',
  'main .journey-card',
  'main .project-card',
  'main .process-step',
  'main .cta-band',
  'main .service-row',
  'main .about-value',
  'main .faq-list > details',
  'main .detail-hero > div',
  'main .detail-content-grid',
  'main .project-next',
  'main .contact-aside',
  'main .contact-form-column',
].join(', ');

if (!reducedMotion && 'IntersectionObserver' in window) {
  const revealItems = [...document.querySelectorAll(revealSelector)];
  try {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    revealItems.forEach((item) => {
      item.classList.add('reveal-item');
      observer.observe(item);
    });
    document.documentElement.classList.add('motion-ready');
  } catch {
    revealItems.forEach((item) => item.classList.remove('reveal-item', 'is-visible'));
  }
}
