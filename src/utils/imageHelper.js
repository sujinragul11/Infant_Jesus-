/**
 * Handles image loading errors by systematically trying .jpeg, .png, .webp extensions
 * before reverting to the online high-resolution fallback placeholder.
 */
export const handleImageError = (e, fallback) => {
  const target = e.currentTarget;
  const currentSrc = target.src;

  // Avoid infinite loops
  if (target.dataset.triedAll === 'true') {
    if (fallback && target.src !== fallback) {
      target.src = fallback;
    }
    return;
  }

  if (currentSrc.endsWith('.jpg')) {
    target.src = currentSrc.replace(/\.jpg$/, '.jpeg');
  } else if (currentSrc.endsWith('.jpeg')) {
    target.src = currentSrc.replace(/\.jpeg$/, '.png');
  } else if (currentSrc.endsWith('.png')) {
    target.src = currentSrc.replace(/\.png$/, '.webp');
  } else {
    target.dataset.triedAll = 'true';
    if (fallback) {
      target.src = fallback;
    }
  }
};
