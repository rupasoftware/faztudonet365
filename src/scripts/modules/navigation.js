export function initNavigation() {
  const views = [...document.querySelectorAll('[data-page]')]
  const links = [...document.querySelectorAll('[data-nav]')]
  const pageTitles = Object.fromEntries(
    views.map((view) => [view.dataset.page, view.dataset.title]).filter(([, title]) => title),
  )
  const validPages = new Set(Object.keys(pageTitles))

  if (!views.length || !links.length) return

  function resolvePage() {
    const page = location.hash.replace(/^#\/?/, '').toLowerCase()
    return validPages.has(page) ? page : 'inicio'
  }

  function renderPage(page, { updateHash = false, scrollTop = false } = {}) {
    const currentPage = validPages.has(page) ? page : 'inicio'

    for (const view of views) {
      const active = view.dataset.page === currentPage
      view.hidden = !active
      view.classList.toggle('is-active', active)
    }

    for (const link of links) {
      if (link.dataset.nav === currentPage) link.setAttribute('aria-current', 'page')
      else link.removeAttribute('aria-current')
    }

    document.title = pageTitles[currentPage]

    if (updateHash && location.hash !== `#${currentPage}`) {
      history.pushState(null, '', `#${currentPage}`)
    }
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-nav]')
    const page = link?.dataset.nav
    if (!page || !validPages.has(page)) return
    event.preventDefault()
    renderPage(page, { updateHash: true, scrollTop: true })
  })

  const syncPage = () => renderPage(resolvePage(), { scrollTop: true })
  window.addEventListener('hashchange', syncPage)
  window.addEventListener('popstate', syncPage)
  renderPage(resolvePage())
}
