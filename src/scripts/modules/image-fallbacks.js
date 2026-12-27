function applyFallback(image) {
  const kind = image.dataset.fallback
  const fallback = document.createElement(kind === 'hero' ? 'div' : 'span')
  fallback.className = kind === 'hero'
    ? 'hero-fallback animate-float-3d'
    : `logo-fallback ${image.classList.contains('brand-logo--mobile') ? 'logo-fallback--mobile' : 'logo-fallback--desktop'}`
  fallback.setAttribute('aria-hidden', 'true')

  if (kind === 'hero') {
    for (let index = 0; index < 3; index += 1) fallback.append(document.createElement('span'))
  } else {
    const icon = document.createElement('span')
    icon.className = 'material-symbols-outlined is-filled'
    icon.textContent = 'bolt'
    fallback.append(icon)
  }
  image.replaceWith(fallback)
}

export function initImageFallbacks() {
  for (const image of document.querySelectorAll('img[data-fallback]')) {
    if (image.complete && image.naturalWidth === 0) {
      applyFallback(image)
      continue
    }
    image.addEventListener('error', () => applyFallback(image), { once: true })
  }
}
