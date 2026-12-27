export function initBenefitsCarousel() {
  const carousels = document.querySelectorAll('[data-benefits-carousel]')
  const SWIPE_THRESHOLD = 40

  for (const carousel of carousels) {
    const slides = [...carousel.querySelectorAll('[data-benefit-slide]')]
    const dots = [...carousel.querySelectorAll('[data-benefit-dot]')]
    const counter = carousel.querySelector('[data-benefit-counter]')
    const prevBtn = carousel.querySelector('[data-benefit-prev]')
    const nextBtn = carousel.querySelector('[data-benefit-next]')
    const viewport = carousel.querySelector('.benefit-card__viewport')

    if (!slides.length) continue

    let currentIndex = 0
    let touchStartX = null
    let touchStartY = null

    function showSlide(targetIndex) {
      const total = slides.length
      currentIndex = ((targetIndex % total) + total) % total

      slides.forEach((slide, index) => {
        const active = index === currentIndex
        slide.hidden = !active
        slide.classList.toggle('is-active', active)
      })

      dots.forEach((dot, index) => {
        const active = index === currentIndex
        dot.classList.toggle('is-active', active)
        dot.setAttribute('aria-pressed', String(active))
      })

      if (counter) {
        counter.textContent = `${currentIndex + 1}/${total}`
      }
    }

    prevBtn?.addEventListener('click', () => showSlide(currentIndex - 1))
    nextBtn?.addEventListener('click', () => showSlide(currentIndex + 1))

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => showSlide(index))
    })

    carousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showSlide(currentIndex - 1)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        showSlide(currentIndex + 1)
      }
    })

    if (viewport) {
      viewport.addEventListener('touchstart', (event) => {
        const touch = event.changedTouches[0]
        touchStartX = touch.clientX
        touchStartY = touch.clientY
      }, { passive: true })

      viewport.addEventListener('touchend', (event) => {
        if (touchStartX === null || touchStartY === null) return
        const touch = event.changedTouches[0]
        const deltaX = touch.clientX - touchStartX
        const deltaY = touch.clientY - touchStartY
        touchStartX = null
        touchStartY = null

        if (Math.abs(deltaX) > SWIPE_THRESHOLD && Math.abs(deltaX) > Math.abs(deltaY)) {
          showSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1)
        }
      }, { passive: true })
    }

    showSlide(0)
  }
}
