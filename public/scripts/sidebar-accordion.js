function syncSidebarState() {
  const sidebar = document.querySelector('#starlight__sidebar');
  if (!sidebar) return;

  // 1. Al cargar/cambiar de página: deja abierto SOLO el camino hacia la página actual
  const activeLink = sidebar.querySelector('a[aria-current="page"]');
  const allDetails = sidebar.querySelectorAll('details');

  allDetails.forEach((details) => {
    if (activeLink && details.contains(activeLink)) {
      details.setAttribute('open', '');
    } else {
      details.removeAttribute('open');
    }
  });

  // 2. Comportamiento de acordeón al hacer clic en otras secciones
  if (sidebar.dataset.accordionBound) return;
  sidebar.dataset.accordionBound = 'true';

  sidebar.addEventListener('click', (event) => {
    const summary = event.target.closest('summary');
    if (!summary) return;

    const currentDetails = summary.parentElement;
    if (!currentDetails || currentDetails.tagName !== 'DETAILS') return;

    // Si el usuario está abriendo una sección cerrada, cierra sus hermanas
    if (!currentDetails.open) {
      const parentList = currentDetails.closest('ul');
      if (!parentList) return;

      const siblingDetails = parentList.querySelectorAll(':scope > li > details[open]');
      siblingDetails.forEach((otherDetails) => {
        if (otherDetails !== currentDetails) {
          otherDetails.removeAttribute('open');
        }
      });
    }
  });
}

// Ejecutar al cargar por primera vez y tras cada transición de página de Astro
syncSidebarState();
document.addEventListener('astro:after-swap', syncSidebarState);
