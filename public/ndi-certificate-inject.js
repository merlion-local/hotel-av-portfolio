(() => {
  const CERT_IMAGE = '/certificates/ndi-basics.svg';
  const CERT_ID = 'ndi-basics-certificate';

  const labels = {
    en: {
      title: 'NDI Basics Certification',
      issuer: 'NDI / AVIXA RU Provider',
      alt: 'NDI Basics Certification awarded to Mikhail Smokotnin',
      close: 'Close certificate preview',
    },
    ru: {
      title: 'NDI Basics Certification',
      issuer: 'NDI / AVIXA RU Provider',
      alt: 'Сертификат NDI Basics, выданный Михаилу Смокотнину',
      close: 'Закрыть просмотр сертификата',
    },
  };

  function getLanguage() {
    const activeButton = document.querySelector('.language-toggle button[aria-pressed="true"]');
    return activeButton?.textContent?.trim().toLowerCase() === 'ru' ? 'ru' : 'en';
  }

  function openCertificateModal(copy) {
    document.querySelector('[data-ndi-modal="true"]')?.remove();

    const modal = document.createElement('div');
    modal.className = 'certificate-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', copy.title);
    modal.dataset.ndiModal = 'true';

    modal.innerHTML = `
      <div class="certificate-modal-content">
        <button aria-label="${copy.close}" class="certificate-close" type="button">×</button>
        <img src="${CERT_IMAGE}" alt="${copy.alt}" />
        <div>
          <h3>${copy.title}</h3>
          <p>${copy.issuer}</p>
        </div>
      </div>
    `;

    modal.addEventListener('click', () => modal.remove());
    modal.querySelector('.certificate-modal-content')?.addEventListener('click', (event) => event.stopPropagation());
    modal.querySelector('.certificate-close')?.addEventListener('click', () => modal.remove());

    document.body.appendChild(modal);
  }

  function buildCertificateCard(copy) {
    const article = document.createElement('article');
    article.className = 'certificate';
    article.dataset.ndiCertificate = 'true';
    article.id = CERT_ID;

    const button = document.createElement('button');
    button.className = 'certificate-open';
    button.type = 'button';
    button.innerHTML = `
      <span class="certificate-preview">
        <img src="${CERT_IMAGE}" alt="${copy.alt}" loading="lazy" />
      </span>
      <span class="certificate-title">${copy.title}</span>
      <span class="certificate-issuer">${copy.issuer}</span>
    `;
    button.addEventListener('click', () => openCertificateModal(copy));

    article.appendChild(button);
    return article;
  }

  function injectCertificate() {
    const grid = document.querySelector('.certificate-grid');

    if (!grid) {
      return false;
    }

    const copy = labels[getLanguage()];
    const existing = document.getElementById(CERT_ID);

    if (existing) {
      const title = existing.querySelector('.certificate-title');
      const issuer = existing.querySelector('.certificate-issuer');
      const image = existing.querySelector('img');

      if (title) title.textContent = copy.title;
      if (issuer) issuer.textContent = copy.issuer;
      if (image) image.setAttribute('alt', copy.alt);

      if (grid.firstElementChild !== existing) {
        grid.prepend(existing);
      }

      return true;
    }

    grid.prepend(buildCertificateCard(copy));
    return true;
  }

  function scheduleInjection() {
    window.setTimeout(() => {
      if (injectCertificate()) {
        return;
      }

      window.setTimeout(injectCertificate, 500);
    }, 0);
  }

  function start() {
    scheduleInjection();

    document.querySelectorAll('.language-toggle button').forEach((button) => {
      button.addEventListener('click', () => window.setTimeout(injectCertificate, 100));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
