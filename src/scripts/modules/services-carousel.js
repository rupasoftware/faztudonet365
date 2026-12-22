export function initServicesCarousel() {
  const track = document.getElementById('services-carousel')
  const dots = [...document.querySelectorAll('#carousel-dots button')]
  if (!track || !dots.length) return

  const slides = [...track.children]

  function updateDots(index) {
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === index
      dot.classList.toggle('is-active', active)
      dot.setAttribute('aria-selected', String(active))
    })
  }

  function scrollToSlide(index) {
    const slide = slides[index]
    if (!slide) return
    const left = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2
    track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
    updateDots(index)
  }

  dots.forEach((dot, index) => dot.addEventListener('click', () => scrollToSlide(index)))

  let scrollTimer
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimer)
    scrollTimer = window.setTimeout(() => {
      const center = track.scrollLeft + track.clientWidth / 2
      let closestIndex = 0
      let closestDistance = Infinity
      slides.forEach((slide, index) => {
        const distance = Math.abs(center - (slide.offsetLeft + slide.offsetWidth / 2))
        if (distance < closestDistance) {
          closestDistance = distance
          closestIndex = index
        }
      })
      updateDots(closestIndex)
    }, 60)
  }, { passive: true })
}
