function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function icon(name, className = '', filled = false) {
  const classes = ['material-symbols-outlined', className, filled ? 'is-filled' : '']
    .filter(Boolean)
    .join(' ')
  return `<span class="${classes}" aria-hidden="true">${escapeHtml(name)}</span>`
}

function pageLink(page, label, className = '') {
  return `<a href="#${escapeHtml(page)}" class="${escapeHtml(className)}" data-nav="${escapeHtml(page)}">${escapeHtml(label)}</a>`
}

function pageLinkMarkup(page, markup, className = '') {
  return `<a href="#${escapeHtml(page)}" class="${escapeHtml(className)}" data-nav="${escapeHtml(page)}">${markup}</a>`
}

function externalLink(url, label, className) {
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="${escapeHtml(className)}">${escapeHtml(label)}</a>`
}

function externalLinkMarkup(url, markup, className) {
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="${escapeHtml(className)}">${markup}</a>`
}

function renderDataText(value, data) {
  return escapeHtml(String(value).replaceAll('{serviceCount}', String(data.servicesPage.services.length)))
}

function renderBrand(data, ui, size) {
  const mobile = size === 'mobile'
  const logoClass = mobile ? 'brand-logo brand-logo--mobile' : 'brand-logo brand-logo--desktop'
  return `<a href="#inicio" class="brand-link" data-nav="inicio" aria-label="${escapeHtml(data.name)} — ${escapeHtml(ui.homeLinkLabel)}">
    <img src="${escapeHtml(data.logo)}" alt="${escapeHtml(data.logoAlt)}" class="${logoClass}" data-fallback="logo" referrerpolicy="no-referrer" />
    <span class="brand-name">${escapeHtml(data.namePrefix)}<span class="brand-accent">${escapeHtml(data.nameSuffix)}</span></span>
  </a>`
}

function renderNavigationItems(items, mobile = false) {
  return items.map(({ id, label, icon: symbol }) => {
    const itemClass = mobile ? 'mobile-bottom-nav__item' : 'pill-nav__item'
    const labelClass = mobile ? 'mobile-bottom-nav__label' : 'pill-nav__label'
    const current = id === 'inicio' ? ' aria-current="page"' : ''
    return `<a href="#${escapeHtml(id)}" class="${itemClass}" data-nav="${escapeHtml(id)}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}"${current}>${icon(symbol)}<span class="${labelClass}">${escapeHtml(label)}</span></a>`
  }).join('\n')
}

function renderPillars(pillars) {
  return pillars.map((pillar, index) => {
    const divided = index < pillars.length - 1 ? ' pillar-item--divided' : ''
    const desktopLink = pageLink(pillar.linkPage, pillar.linkLabel, 'inline-link inline-link--desktop')
    const mobileLink = pageLink(pillar.linkPage, pillar.linkLabel, 'inline-link inline-link--mobile')
    return `<article class="pillar-item${divided}">
      <div class="pillar-item__head">${icon(pillar.icon)}<h2>${escapeHtml(pillar.title)}</h2></div>
      <p class="pillar-item__text">${escapeHtml(pillar.description)} ${desktopLink}</p>
      ${mobileLink}
    </article>`
  }).join('\n')
}

function renderService(service, data) {
  const cardClass = service.popular ? 'service-card service-card--popular' : 'service-card'
  const titleClass = service.balanceTitle ? ' class="text-balance"' : ''
  const buttonClass = service.popular ? 'btn btn-light btn-card' : 'btn btn-primary btn-card'
  const features = service.features.map((feature) => `<li>${icon(data.ui.icons.check, '', true)}<span>${escapeHtml(feature)}</span></li>`).join('\n')
  const popularBadge = service.popular ? `<span class="popular-badge">${escapeHtml(data.ui.popularBadge)}</span>` : ''
  return `<article class="${cardClass}">
    ${popularBadge}
    <div class="service-card__top">
      <div class="service-card__heading">
        <h2${titleClass}>${escapeHtml(service.name)}</h2>
        <div class="service-price"><span class="service-price__value">${escapeHtml(data.ui.servicePricePrefix)} ${escapeHtml(service.price)}</span><span class="service-price__unit">${escapeHtml(data.ui.servicePriceUnit)}</span></div>
      </div>
      <ul class="feature-list">${features}</ul>
    </div>
    ${externalLink(data.brand.instagramUrl, data.servicesPage.requestLabel, buttonClass)}
  </article>`
}

function renderStepCopy(step, index, data) {
  const number = index + 1
  const link = step.linkPage
    ? ` ${pageLink(step.linkPage, step.linkLabel, 'inline-link')}`
    : ''
  const numberMarkup = index === 2
    ? `<span class="step-num step-num--right">${number}</span>`
    : `<span class="step-num">${number}</span>`
  const title = index === 2
    ? `${escapeHtml(step.title)} ${numberMarkup}`
    : `${numberMarkup} ${escapeHtml(step.title)}`
  return `<div class="timeline-copy timeline-copy--step${number}"><h2>${title}</h2><p>${renderDataText(step.description, data)}${link}</p></div>`
}

function renderDesktopSteps(steps, data) {
  const first = steps[0]
  const second = steps[1]
  const third = steps[2]
  return `<div class="timeline-desktop" aria-label="${escapeHtml(data.ui.processStepsLabel)}">
    <div class="timeline-row"><div></div><div class="timeline-row__span2"><div class="timeline-track timeline-track--tall"><span class="timeline-dot timeline-dot--left"></span><div class="timeline-curve timeline-curve--bl"></div><div class="timeline-curve timeline-curve--tr"></div></div>${renderStepCopy(first, 0, data)}</div></div>
    <div class="timeline-row"><div></div><div class="timeline-track timeline-track--short"><span class="timeline-dot timeline-dot--right"></span><div class="timeline-curve timeline-curve--tl"></div><div class="timeline-curve timeline-curve--br"></div></div>${renderStepCopy(second, 1, data)}</div>
    <div class="timeline-row">${renderStepCopy(third, 2, data)}<div class="timeline-track--end"><span class="timeline-dot timeline-dot--left"></span></div><div></div></div>
  </div>`
}

function renderMobileSteps(steps, data) {
  return `<div class="timeline-mobile" aria-label="${escapeHtml(data.ui.processStepsLabel)}">${steps.map((step, index) => {
    const link = step.linkPage ? pageLink(step.linkPage, step.linkLabel, 'inline-link') : ''
    return `<article class="timeline-mobile__step"><span class="timeline-mobile__dot"></span><h2><span class="step-num">${index + 1}</span> ${escapeHtml(step.title)}</h2><p>${renderDataText(step.description, data)}</p>${link}</article>`
  }).join('\n')}</div>`
}

function renderContactHighlights(highlights, ui) {
  return highlights.map((item) => `<li>${icon(ui.icons.check, '', true)}<span>${escapeHtml(item)}</span></li>`).join('\n')
}

export function renderSite(data) {
  const navItems = renderNavigationItems(data.navigation)
  const mobileNavItems = renderNavigationItems(data.navigation, true)
  const services = data.servicesPage.services.map((service) => renderService(service, data)).join('\n')
  const dots = data.servicesPage.services.map((service, index) => {
    const current = index === 0 ? 'true' : 'false'
    const active = index === 0 ? ' is-active' : ''
    const label = data.ui.serviceSlideLabel.replace('{number}', String(index + 1)).replace('{name}', service.name)
    return `<button type="button" role="tab" aria-selected="${current}" data-slide="${index}" aria-label="${escapeHtml(label)}" class="carousel-dot${active}"></button>`
  }).join('\n')

  return `<a class="skip-link" href="#content">${escapeHtml(data.ui.skipToContent)}</a>
  <header class="masthead">
    <div class="header-desktop">
      ${renderBrand(data.brand, data.ui, 'desktop')}
      <nav class="pill-nav" aria-label="${escapeHtml(data.ui.mainNavigationLabel)}">${navItems}</nav>
      ${externalLink(data.brand.instagramUrl, data.home.requestLabel, 'btn btn-primary btn-sm header-cta')}
    </div>
    <div class="header-mobile">${renderBrand(data.brand, data.ui, 'mobile')}</div>
  </header>

  <main id="content" class="main-shell">
    <section id="inicio" class="page-view is-active" data-page="inicio" data-title="${escapeHtml(data.pageTitles.inicio)}" aria-labelledby="titulo-inicio">
      <div class="home-layout">
        <div class="hero-section">
          <div class="hero-visual"><div class="hero-visual__frame"><img src="${escapeHtml(data.home.image)}" alt="${escapeHtml(data.home.imageAlt)}" class="hero-visual__image animate-float-3d" data-fallback="hero" referrerpolicy="no-referrer" fetchpriority="high" /></div></div>
          <div class="hero-copy"><div class="hero-copy__text"><h1 id="titulo-inicio" class="hero-title">${escapeHtml(data.home.title)}</h1><p class="hero-subtitle">${escapeHtml(data.home.description)}</p></div>
            <div class="hero-actions">${externalLink(data.brand.instagramUrl, data.home.requestLabel, 'btn btn-primary btn-lg hero-actions__primary')}${pageLinkMarkup('servicos', `<span>${escapeHtml(data.home.servicesLabel)}</span>${icon(data.ui.icons.arrow)}`, 'text-action text-action--lg')}</div>
          </div>
        </div>
        <div class="pillars-section"><div class="pillars-grid">${renderPillars(data.home.pillars)}</div></div>
      </div>
    </section>

    <section id="servicos" class="page-view" data-page="servicos" data-title="${escapeHtml(data.pageTitles.servicos)}" aria-labelledby="titulo-servicos" hidden>
      <div class="services-layout">
        <div class="services-header"><div class="services-header__copy"><h1 id="titulo-servicos" class="section-title">${escapeHtml(data.servicesPage.title)}</h1><p class="section-subtitle">${escapeHtml(data.servicesPage.description)} ${pageLink('contato', data.servicesPage.customLabel, 'inline-link inline-link--desktop')}</p>${pageLink('contato', data.servicesPage.customLabel, 'inline-link inline-link--mobile')}<div class="services-mobile-hint">${pageLinkMarkup('como-funciona', `<span>${escapeHtml(data.servicesPage.howItWorksLabel)}</span>${icon(data.ui.icons.arrow)}`, 'text-action text-action--sm')}<span class="swipe-hint"><span>${escapeHtml(data.servicesPage.swipeLabel)}</span>${icon(data.ui.icons.swipe)}</span></div></div>${pageLinkMarkup('como-funciona', `<span>${escapeHtml(data.servicesPage.howItWorksLabel)}</span>${icon(data.ui.icons.arrow)}`, 'text-action text-action--md services-header__cta')}</div>
        <div id="services-carousel" class="services-grid">${services}</div>
        <div class="carousel-dots-wrap"><div class="carousel-dots" role="tablist" aria-label="${escapeHtml(data.ui.serviceIndicatorsLabel)}" id="carousel-dots">${dots}</div></div>
      </div>
    </section>

    <section id="como-funciona" class="page-view" data-page="como-funciona" data-title="${escapeHtml(data.pageTitles['como-funciona'])}" aria-labelledby="titulo-como-funciona" hidden>
      <div class="steps-layout"><div class="steps-header"><h1 id="titulo-como-funciona" class="section-title">${escapeHtml(data.process.title)}</h1><p class="section-subtitle section-subtitle--measure">${escapeHtml(data.process.description)}</p></div>
        ${renderDesktopSteps(data.process.steps, data)}
        ${renderMobileSteps(data.process.steps, data)}
        <div class="guarantee-banner"><div class="guarantee-banner__info">${icon(data.ui.icons.guarantee, 'guarantee-banner__icon')}<div class="guarantee-banner__copy"><h2>${escapeHtml(data.process.guaranteeTitle)}</h2><p>${escapeHtml(data.process.guaranteeDescription)} ${pageLink('contato', data.process.guaranteeLinkLabel, 'inline-link inline-link--desktop')}</p>${pageLink('contato', data.process.guaranteeLinkLabel, 'inline-link inline-link--mobile')}</div></div>${externalLinkMarkup(data.brand.instagramUrl, `<span>${escapeHtml(data.process.requestLabel)}</span>${icon(data.ui.icons.arrow)}`, 'btn btn-primary btn-md guarantee-banner__cta')}</div>
      </div>
    </section>

    <section id="contato" class="page-view" data-page="contato" data-title="${escapeHtml(data.pageTitles.contato)}" aria-labelledby="titulo-contato" hidden>
      <div class="contact-layout"><div class="contact-hero">${externalLink(data.brand.instagramUrl, data.contact.handle, 'contact-handle')}<h1 id="titulo-contato" class="contact-title">${escapeHtml(data.contact.title)}</h1><p class="contact-subtitle">${escapeHtml(data.contact.description)}</p><div class="contact-cta-wrap">${externalLinkMarkup(data.brand.instagramUrl, `<span>${escapeHtml(data.contact.requestLabel)}</span>${icon(data.ui.icons.arrow)}`, 'btn btn-primary btn-xl contact-cta')}</div></div>
        <div class="contact-details"><ul class="contact-highlights">${renderContactHighlights(data.contact.highlights, data.ui)}</ul><p class="contact-note">${escapeHtml(data.contact.note)}</p><div class="contact-links">${pageLink('servicos', data.contact.servicesLinkLabel, 'inline-link')}${pageLink('como-funciona', data.contact.processLinkLabel, 'inline-link')}</div></div>
      </div>
    </section>
  </main>
  <footer class="site-footer" aria-hidden="true"></footer>
  <nav class="mobile-bottom-nav" aria-label="${escapeHtml(data.ui.mobileNavigationLabel)}"><div class="mobile-bottom-nav__pill">${mobileNavItems}</div></nav>`
}

export function renderSeo(data, siteUrl = '') {
  const description = escapeHtml(data.seo.description)
  const title = escapeHtml(data.seo.title)
  const logoAlt = escapeHtml(data.seo.ogImageAlt)
  const origin = /^https?:\/\//i.test(siteUrl) ? siteUrl.replace(/\/+$/, '') : ''
  const imageUrl = `${origin}${data.brand.logo}`
  const canonical = origin
    ? `<link rel="canonical" href="${origin}/" />\n    <meta property="og:url" content="${origin}/" />`
    : ''

  return {
    title,
    description,
    siteName: escapeHtml(data.brand.name),
    themeColor: escapeHtml(data.seo.themeColor),
    locale: escapeHtml(data.seo.locale),
    imageUrl: escapeHtml(imageUrl),
    logo: escapeHtml(data.brand.logo),
    imageAlt: logoAlt,
    canonical,
  }
}
