const AUTOPLAY_INTERVAL_MS = 4500

export function initBenefitsCarousel() {
  const carousels = document.querySelectorAll('[data-benefits-carousel]')
  const SWIPE_THRESHOLD = 40
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

  for (const carousel of carousels) {
    const slides = [...carousel.querySelectorAll('[data-benefit-slide]')]
    const dots = [...carousel.querySelectorAll('[data-benefit-dot]')]
    const counter = carousel.querySelector('[data-benefit-counter]')
    const prevBtn = carousel.querySelector('[data-benefit-prev]')
    const nextBtn = carousel.querySelector('[data-benefit-next]')
    const viewport = carousel.querySelector('.benefit-card__viewport')
    const pageView = carousel.closest('[data-page]')

    if (!slides.length) continue

    let currentIndex = 0
    let touchStartX = null
    let touchStartY = null
    let autoplayTimer = null
    let isHovered = false
    let isFocused = false
    let isTouching = false

    function isPageVisible() {
      return !pageView || !pageView.hidden
    }

    function canAutoplay() {
      return (
        slides.length > 1 &&
        !reducedMotionQuery.matches &&
        document.visibilityState === 'visible' &&
        isPageVisible() &&
        !isHovered &&
        !isFocused &&
        !isTouching
      )
    }

    function stopAutoplay() {
      if (autoplayTimer !== null) {
        window.clearInterval(autoplayTimer)
        autoplayTimer = null
      }
    }

    function startAutoplay() {
      stopAutoplay()
      if (!canAutoplay()) return

      autoplayTimer = window.setInterval(() => {
        showSlide(currentIndex + 1, { direction: 'next', isAuto: true })
      }, AUTOPLAY_INTERVAL_MS)
    }

    function restartAutoplay() {
      startAutoplay()
    }

    function showSlide(targetIndex, { direction = 'next', isAuto = false, animate = true } = {}) {
      const total = slides.length
      const nextIndex = ((targetIndex % total) + total) % total
      currentIndex = nextIndex

      carousel.dataset.direction = direction

      if (viewport) {
        viewport.setAttribute('aria-live', isAuto ? 'off' : 'polite')
      }

      slides.forEach((slide, index) => {
        const active = index === currentIndex
        slide.hidden = !active
        slide.classList.remove('is-active', 'is-entering')
        if (active) {
          slide.classList.add('is-active')
          if (animate && !reducedMotionQuery.matches) {
            void slide.offsetWidth
            slide.classList.add('is-entering')
          }
        }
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

    function goTo(targetIndex, direction) {
      showSlide(targetIndex, { direction, isAuto: false, animate: true })
      restartAutoplay()
    }

    prevBtn?.addEventListener('click', () => goTo(currentIndex - 1, 'prev'))
    nextBtn?.addEventListener('click', () => goTo(currentIndex + 1, 'next'))

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        if (index === currentIndex) return
        goTo(index, index > currentIndex ? 'next' : 'prev')
      })
    })

    carousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goTo(currentIndex - 1, 'prev')
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        goTo(currentIndex + 1, 'next')
      }
    })

    carousel.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') {
        isHovered = true
        stopAutoplay()
      }
    })

    carousel.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'mouse') {
        isHovered = false
        startAutoplay()
      }
    })

    carousel.addEventListener('focusin', () => {
      isFocused = true
      stopAutoplay()
    })

    carousel.addEventListener('focusout', (event) => {
      if (!carousel.contains(event.relatedTarget)) {
        isFocused = false
        startAutoplay()
      }
    })

    if (viewport) {
      viewport.addEventListener('touchstart', (event) => {
        const touch = event.changedTouches[0]
        touchStartX = touch.clientX
        touchStartY = touch.clientY
        isTouching = true
        stopAutoplay()
      }, { passive: true })

      viewport.addEventListener('touchend', (event) => {
        isTouching = false
        if (touchStartX === null || touchStartY === null) {
          startAutoplay()
          return
        }
        const touch = event.changedTouches[0]
        const deltaX = touch.clientX - touchStartX
        const deltaY = touch.clientY - touchStartY
        touchStartX = null
        touchStartY = null

        if (Math.abs(deltaX) > SWIPE_THRESHOLD && Math.abs(deltaX) > Math.abs(deltaY)) {
          goTo(deltaX < 0 ? currentIndex + 1 : currentIndex - 1, deltaX < 0 ? 'next' : 'prev')
        } else {
          startAutoplay()
        }
      }, { passive: true })

      viewport.addEventListener('touchcancel', () => {
        isTouching = false
        touchStartX = null
        touchStartY = null
        startAutoplay()
      }, { passive: true })
    }

    if (pageView) {
      const visibilityObserver = new MutationObserver(() => {
        if (isPageVisible()) {
          startAutoplay()
        } else {
          stopAutoplay()
        }
      })
      visibilityObserver.observe(pageView, { attributes: true, attributeFilter: ['hidden'] })
    }

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') startAutoplay()
      else stopAutoplay()
    })

    reducedMotionQuery.addEventListener?.('change', () => {
      if (reducedMotionQuery.matches) stopAutoplay()
      else startAutoplay()
    })

    showSlide(0, { animate: false })
    startAutoplay()
  }
}
