document.documentElement.classList.replace('no-js', 'js-enabled');

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  mainNav?.classList.toggle('open', !isOpen);
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menú');
    mainNav.classList.remove('open');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
    mainNav?.classList.remove('open');
    menuToggle.focus();
  }
});

const form = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const configuredNumber = String(window.RIVIC_CONFIG?.whatsappNumber || '').trim();
  const whatsappNumber = configuredNumber.replace(/\D/g, '');
  if (whatsappNumber.length < 8 || whatsappNumber.length > 15) {
    contactStatus.textContent = 'WhatsApp está pendiente de configuración. Edita el teléfono en assets/js/rivic-settings.js.';
    return;
  }

  const fields = new FormData(form);
  const name = String(fields.get('name') || '').trim();
  const phone = String(fields.get('phone') || '').trim();
  const message = String(fields.get('message') || '').trim();
  const text = [
    'Hola, quiero consultar sobre un servicio de control de plagas.',
    `Nombre: ${name}`,
    phone ? `Teléfono de contacto: ${phone}` : '',
    `Consulta: ${message}`
  ].filter(Boolean).join('\n');

  contactStatus.textContent = 'Abriendo WhatsApp con tu mensaje preparado…';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});

document.querySelector('#year')?.replaceChildren(String(new Date().getFullYear()));
