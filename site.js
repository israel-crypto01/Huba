// Shared across every page: mobile menu toggle.
(function () {
  const whatsapp = document.createElement('a');
  whatsapp.className = 'whatsapp-float';
  whatsapp.href = 'whatsapp://send?phone=255654182387&text=Hello%20HUBA%20FURNITURE%20DECORATION!%20%F0%9F%91%8B%0A%0AI%27m%20interested%20in%20your%20furniture%20and%20interior%20decoration%20services.%20Please%20share%20more%20details%20with%20me.';
  whatsapp.setAttribute('aria-label', 'Wasiliana na Huba Furniture kupitia WhatsApp');
  whatsapp.title = 'Wasiliana nasi WhatsApp';
  whatsapp.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16 .8A15 15 0 0 0 3.1 23.5L1 31l7.7-2A15 15 0 1 0 16 .8Zm0 27.3a12.2 12.2 0 0 1-6.2-1.7l-.5-.3-4.6 1.2 1.2-4.5-.3-.5A12.2 12.2 0 1 1 16 28.1Zm6.7-9.1c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2s-1 1.2-1.2 1.5-.4.3-.8.1a10 10 0 0 1-3-1.8 11.2 11.2 0 0 1-2.1-2.6c-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.3 0-.5 0-.7l-1.1-2.7c-.3-.7-.6-.6-.8-.6h-.7c-.3 0-.7.1-1 .5s-1.3 1.3-1.3 3.2 1.4 3.7 1.6 3.9c.2.3 2.7 4.2 6.6 5.9 1 .4 1.7.7 2.3.8 1 .3 1.8.3 2.5.2.8-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.3-.3-.7-.5Z"/></svg>';
  document.body.appendChild(whatsapp);

  const toggle = document.querySelector('.top-toggle');
  const menu = document.querySelector('#top-menu');
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Funga menyu' : 'Fungua menyu');
    toggle.textContent = open ? '×' : '☰';
  }

  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setOpen(false); });
  window.matchMedia('(min-width: 801px)').addEventListener('change', event => { if (event.matches) setOpen(false); });
})();
