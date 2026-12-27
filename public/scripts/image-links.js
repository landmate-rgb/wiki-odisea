function wrapImagesWithLinks() {
  // Selecciona todas las imágenes dentro del contenido de tus artículos en Starlight
  const images = document.querySelectorAll('.sl-markdown-content img');

  images.forEach((img) => {
    // Si la imagen ya está dentro de un enlace <a>, no hacemos nada
    if (img.closest('a')) return;

    // Creamos la etiqueta de enlace <a>
    const link = document.createElement('a');
    link.href = img.currentSrc || img.src;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.title = 'Haz clic para ver la imagen a tamaño completo en una pestaña nueva';
    link.style.cursor = 'zoom-in';

    // Insertamos el enlace justo antes de la imagen y metemos la imagen dentro
    img.parentNode.insertBefore(link, img);
    link.appendChild(img);
  });
}

// Se ejecuta al cargar la página por primera vez
wrapImagesWithLinks();

// Se ejecuta cada vez que cambias de página usando la navegación rápida de Astro
document.addEventListener('astro:after-swap', wrapImagesWithLinks);