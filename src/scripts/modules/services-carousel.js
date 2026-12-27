export function initServicesCarousel() {
  const track = document.getElementById('services-carousel')
  const dots = [...document.querySelectorAll('#carousel-dots button')]
  if (!track || !dots.length) return

  const slides = [...track.children]
  let locked = false
  let unlockTimer
  let scrollTimer

  function updateDots(index) {
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === index
      dot.classList.toggle('is-active', active)
      dot.setAttribute('aria-pressed', String(active))
    })
  }

  function getSlideCenterOffset(slide) {
    const trackRect = track.getBoundingClientRect()
    const slideRect = slide.getBoundingClientRect()
    return slideRect.left - trackRect.left + track.scrollLeft + slideRect.width / 2
  }

  function findClosestSlideIndex() {
    const center = track.scrollLeft + track.clientWidth / 2
    let closestIndex = 0
    let closestDistance = Infinity
    slides.forEach((slide, index) => {
      const distance = Math.abs(center - getSlideCenterOffset(slide))
      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = index
      }
    })
    return closestIndex
  }

  function scrollToSlide(index) {
    const slide = slides[index]
    if (!slide) return
    const left = getSlideCenterOffset(slide) - track.clientWidth / 2

    locked = true
    clearTimeout(unlockTimer)
    updateDots(index)

    track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
    unlockTimer = window.setTimeout(() => {
      locked = false
    }, 550)
  }

  dots.forEach((dot, index) => dot.addEventListener('click', () => scrollToSlide(index)))

  track.addEventListener('scroll', () => {
    if (locked) return
    clearTimeout(scrollTimer)
    scrollTimer = window.setTimeout(() => {
      updateDots(findClosestSlideIndex())
    }, 80)
  }, { passive: true })

  track.addEventListener('scrollend', () => {
    clearTimeout(unlockTimer)
    locked = false
    updateDots(findClosestSlideIndex())
  })

  window.addEventListener('resize', () => {
    if (track.scrollWidth > track.clientWidth) {
      updateDots(findClosestSlideIndex())
    }
  }, { passive: true })
}
