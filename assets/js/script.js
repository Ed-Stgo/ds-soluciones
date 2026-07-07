// ============================================================
// DS Solución de Negocios · script.js
// Función compartida por todas las páginas del sitio: menú móvil
// (El formulario de contacto se envía solo, vía Formspree — ver README)
// ============================================================

document.addEventListener('DOMContentLoaded', function () {

  var toggle = document.querySelector('.nav-toggle');
  var header = document.querySelector('header.site');

  if (toggle && header) {
    toggle.addEventListener('click', function () {
      var isOpen = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Cierra el menú al elegir un enlace (útil en móvil)
    document.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('open');
      });
    });
  }

});
