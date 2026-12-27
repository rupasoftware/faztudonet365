export function initNavigation() {
  const views = [...document.querySelectorAll('[data-page]')]
  const links = [...document.querySelectorAll('[data-nav]')]
  const mainContent = document.getElementById('content')
  const pageTitles = Object.fromEntries(
    views.map((view) => [view.dataset.page, view.dataset.title]).filter(([, title]) => title),
  )
  const navSections = Object.fromEntries(
    views.map((view) => [view.dataset.page, view.dataset.navSection || view.dataset.page]),
  )
  const validPages = new Set(views.map((view) => view.dataset.page).filter(Boolean))

  if (!views.length || !links.length) return

  function getRawHash() {
    return location.hash.replace(/^#\/?/, '').toLowerCase()
  }

  function resolvePage() {
    const page = getRawHash()
    return validPages.has(page) ? page : 'inicio'
  }

  function renderPage(
    page,
    { updateHash = false, replaceHash = false, scrollTop = false, smoothScroll = false, focusHeading = false } = {},
  ) {
    const currentPage = validPages.has(page) ? page : 'inicio'
    const activeSection = navSections[currentPage] || currentPage
    let activeView = null

    for (const view of views) {
      const active = view.dataset.page === currentPage
      view.hidden = !active
      view.classList.toggle('is-active', active)
      if (active) activeView = view
    }

    for (const link of links) {
      const isMatch = link.dataset.nav === activeSection &&
        (link.closest('.pill-nav') || link.closest('.mobile-bottom-nav'))
      if (isMatch) link.setAttribute('aria-current', 'page')
      else link.removeAttribute('aria-current')
    }

    if (pageTitles[currentPage]) {
      document.title = pageTitles[currentPage]
    }

    const nextHash = `#${currentPage}`
    if (replaceHash && location.hash !== nextHash) {
      history.replaceState(null, '', nextHash)
    } else if (updateHash && location.hash !== nextHash) {
      history.pushState(null, '', nextHash)
    }

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: smoothScroll ? 'smooth' : 'auto' })
    }

    if (focusHeading && activeView) {
      const heading = activeView.querySelector('h1')
      if (heading) {
        heading.setAttribute('tabindex', '-1')
        heading.focus({ preventScroll: true })
      }
    }
  }

  document.addEventListener('click', (event) => {
    const skipLink = event.target.closest('a[href="#content"]')
    if (skipLink && mainContent) {
      event.preventDefault()
      mainContent.setAttribute('tabindex', '-1')
      mainContent.focus({ preventScroll: false })
      return
    }

    const link = event.target.closest('a[data-nav]')
    const page = link?.dataset.nav
    if (!page || !validPages.has(page)) return
    event.preventDefault()
    renderPage(page, { updateHash: true, scrollTop: true, smoothScroll: true, focusHeading: true })
  })

  const syncPage = () => {
    const rawHash = getRawHash()
    if (rawHash === 'content') return
    const resolved = resolvePage()
    renderPage(resolved, {
      replaceHash: Boolean(rawHash) && !validPages.has(rawHash),
      scrollTop: true,
      smoothScroll: false,
    })
  }

  window.addEventListener('hashchange', syncPage)
  window.addEventListener('popstate', syncPage)

  const initialHash = getRawHash()
  renderPage(resolvePage(), {
    replaceHash: Boolean(initialHash) && initialHash !== 'content' && !validPages.has(initialHash),
  })
}
