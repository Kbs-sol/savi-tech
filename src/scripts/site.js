const menuButton = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-primary-navigation]');

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    menuButton.querySelector('.menu-toggle-label').textContent = 'Menu';
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
    menuButton.querySelector('.menu-toggle-label').textContent = isOpen ? 'Menu' : 'Close';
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
const checkButton = document.querySelector('[data-form-check]');
const formStatus = document.querySelector('[data-form-status]');

if (inquiryForm && checkButton && formStatus) {
  const requestedService = new URLSearchParams(window.location.search).get('service');
  if (requestedService) {
    const matchingOption = [...inquiryForm.querySelectorAll('[data-service-option]')]
      .find((option) => option.dataset.serviceOption.toLowerCase() === requestedService.toLowerCase());
    if (matchingOption) matchingOption.checked = true;
  }

  inquiryForm.addEventListener('submit', (event) => event.preventDefault());
  checkButton.addEventListener('click', () => {
    if (!inquiryForm.reportValidity()) {
      formStatus.dataset.state = 'invalid';
      formStatus.textContent = 'Please complete the required fields before reviewing your inquiry. Your entries remain on this page.';
      return;
    }

    checkButton.disabled = true;
    const originalLabel = checkButton.innerHTML;
    checkButton.textContent = 'Checking details…';
    formStatus.dataset.state = 'loading';
    formStatus.textContent = 'Checking the required information in your browser…';

    window.setTimeout(() => {
      checkButton.disabled = false;
      checkButton.innerHTML = originalLabel;
      formStatus.dataset.state = 'ready-not-sent';
      formStatus.textContent = 'Your details pass the local check. This prototype does not send or store inquiries; nothing has been sent. Please email saviytech@gmail.com instead.';
    }, 350);
  });

  inquiryForm.addEventListener('input', () => {
    if (formStatus.dataset.state === 'invalid') {
      formStatus.textContent = '';
      formStatus.dataset.state = '';
    }
  });
}
