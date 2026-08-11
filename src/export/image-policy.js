/* ==================== Image Policy ==================== */
/* Ensures images maintain aspect ratio and don't stretch in export. */

/** Apply safe image styling to all images in a container. */
export function processImages(container) {
  if (!container) return;
  const imgs = container.querySelectorAll('img');
  imgs.forEach(img => {
    // Enforce proportional scaling — never stretch both axes
    img.style.maxWidth = '100%';
    img.style.height = 'auto';
    img.style.objectFit = 'contain';
    // Remove any fixed width+height that could cause stretching
    if (img.style.width && img.style.height) {
      img.style.height = 'auto';
    }
  });
}
