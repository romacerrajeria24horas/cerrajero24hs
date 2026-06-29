function trackContact(type) {
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion_click', {
        event_category: 'contacto',
        event_label: type
      });
    }
  } catch (error) {
    // No bloquea el clic si no hay etiqueta de Google instalada.
  }
}

document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(event) {
    var target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
