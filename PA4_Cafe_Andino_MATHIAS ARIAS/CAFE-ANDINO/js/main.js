// Pequeñas mejoras de interacción para el sitio Café Andino.
document.addEventListener('DOMContentLoaded', function () {
  // Cierra el menú móvil al elegir una sección o página.
  document.querySelectorAll('.navbar-collapse .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      var menu = document.querySelector('.navbar-collapse.show');
      if (menu && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
});
