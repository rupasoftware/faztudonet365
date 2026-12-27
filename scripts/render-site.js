function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

const SVG_ICONS = {
  inventory: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  options: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  store: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
  message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  'user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
  chart: '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
  clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  speed: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  touch: '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  'check-square': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',
  'list-checks': '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  layout: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
}

const BRL_FORMATTER = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function formatCurrency(price, prefix = 'R$') {
  return `${prefix} ${BRL_FORMATTER.format(Number(price))}`
}

function svgIcon(name, className = '') {
  const path = SVG_ICONS[name] || SVG_ICONS.layers
  const classes = ['svg-icon', className].filter(Boolean).join(' ')
  return `<svg class="${escapeHtml(classes)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`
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
  const detailsClass = service.popular ? 'service-card__details service-card__details--light' : 'service-card__details'
  const features = service.features
    .map((feature) => `<li>${icon(data.ui.icons.check, '', true)}<span>${escapeHtml(feature)}</span></li>`)
    .join('\n')
  const popularBadge = service.popular ? `<span class="popular-badge">${escapeHtml(data.ui.popularBadge)}</span>` : ''
  const summary = service.summary ? `<p class="service-card__summary">${escapeHtml(service.summary)}</p>` : ''
  return `<article class="${cardClass}">
    ${popularBadge}
    <div class="service-card__top">
      <div class="service-card__heading">
        <h2${titleClass}>${escapeHtml(service.name)}</h2>
        <div class="service-price"><span class="service-price__value">${escapeHtml(data.ui.servicePricePrefix)} ${escapeHtml(service.price)}</span><span class="service-price__unit">${escapeHtml(data.ui.servicePriceUnit)}</span></div>
        ${summary}
      </div>
      <ul class="feature-list">${features}</ul>
    </div>
    <div class="service-card__footer">
      ${pageLink(service.id, data.ui.viewDetailsLabel, detailsClass)}
      ${externalLink(data.brand.instagramUrl, data.servicesPage.requestLabel, buttonClass)}
    </div>
  </article>`
}

function renderCustomBanner(banner) {
  if (!banner) return ''
  return `<div class="custom-banner">
    <div class="custom-banner__copy">
      <h2>${escapeHtml(banner.title)}</h2>
      <p>${escapeHtml(banner.description)}</p>
    </div>
    ${pageLink(banner.ctaPage, banner.ctaLabel, 'btn btn-outline btn-sm custom-banner__cta')}
  </div>`
}

function renderStepCards(steps, data) {
  return `<div class="steps-grid" aria-label="${escapeHtml(data.ui.processStepsLabel)}">
    ${steps.map((step, index) => {
      const footer = step.linkPage
        ? pageLink(step.linkPage, step.linkLabel, 'inline-link step-card__link')
        : step.note
          ? `<span class="step-card__note">${escapeHtml(step.note)}</span>`
          : ''
      return `<article class="step-card">
        <div class="step-card__top">
          <span class="step-card__badge" aria-hidden="true">${index + 1}</span>
          <span class="step-card__icon" aria-hidden="true">${icon(step.icon)}</span>
        </div>
        <div class="step-card__body">
          <h2>${escapeHtml(step.title)}</h2>
          <p>${renderDataText(step.description, data)}</p>
        </div>
        <div class="step-card__footer">${footer}</div>
      </article>`
    }).join('\n')}
  </div>`
}

function renderServiceDetailPage(service, data) {
  const { detail } = service
  const isDense = detail.items.length > 5
  const itemsGridClass = isDense ? 'detail-items-grid detail-items-grid--4' : 'detail-items-grid detail-items-grid--5'

  const itemsMarkup = detail.items.map((item) => `
    <article class="detail-item-card">
      <div class="detail-item-card__head">
        <span class="detail-item-card__icon">${svgIcon(item.icon)}</span>
        <h3>${escapeHtml(item.title)}</h3>
      </div>
      <p>${escapeHtml(item.description)}</p>
    </article>`).join('\n')

  const includedMarkup = detail.included
    .map((line) => `<li><span>${escapeHtml(line)}</span></li>`)
    .join('\n')

  const platformsMarkup = detail.platforms
    .map((platform) => `<span class="platform-chip">${escapeHtml(platform)}</span>`)
    .join('\n')

  const platformsNote = detail.platformsNote
    ? `<p class="detail-card__note">${escapeHtml(detail.platformsNote)}</p>`
    : ''

  const benefitsSlidesMarkup = detail.benefits.map((benefit, index) => {
    const activeClass = index === 0 ? ' is-active' : ''
    const hiddenAttr = index === 0 ? '' : ' hidden'
    return `<div class="benefit-slide${activeClass}" data-benefit-slide="${index}"${hiddenAttr}>
      <span class="benefit-slide__icon">${svgIcon(benefit.icon)}</span>
      <h3 class="benefit-slide__title">${escapeHtml(benefit.title)}</h3>
      <p class="benefit-slide__text">${escapeHtml(benefit.description)}</p>
    </div>`
  }).join('\n')

  const benefitsDotsMarkup = detail.benefits.map((benefit, index) => {
    const activeClass = index === 0 ? ' is-active' : ''
    const label = data.ui.benefitSlideLabel
      .replace('{number}', String(index + 1))
      .replace('{title}', benefit.title)
    return `<button type="button" class="benefit-dot${activeClass}" data-benefit-dot="${index}" aria-label="${escapeHtml(label)}" aria-pressed="${index === 0 ? 'true' : 'false'}"></button>`
  }).join('\n')

  const hireStepsMarkup = detail.steps
    .map((step, index) => `<li><span class="hire-step__num">${index + 1}</span><span>${escapeHtml(step)}</span></li>`)
    .join('\n')

  const conditionsMarkup = detail.conditions
    .map((condition) => `<li><span>${escapeHtml(condition)}</span></li>`)
    .join('\n')

  return `<section id="${escapeHtml(service.id)}" class="page-view" data-page="${escapeHtml(service.id)}" data-nav-section="servicos" data-title="${escapeHtml(service.pageTitle)}" aria-labelledby="titulo-${escapeHtml(service.id)}" hidden>
    <div class="detail-layout">
      <div class="detail-back-wrap">
        ${pageLinkMarkup('servicos', `${svgIcon('arrow-left')}<span>${escapeHtml(data.ui.backToServicesLabel)}</span>`, 'detail-back-link')}
      </div>

      <header class="detail-header">
        <div class="detail-header__copy">
          <h1 id="titulo-${escapeHtml(service.id)}" class="detail-title">${escapeHtml(service.name)}</h1>
          <p class="detail-subtitle">${escapeHtml(detail.subtitle)}</p>
        </div>
        <div class="detail-price-box">
          <div class="detail-price-box__row">
            <span class="detail-price-box__prefix">${escapeHtml(data.ui.servicePriceUnit)}</span>
            <span class="detail-price-box__value">${escapeHtml(formatCurrency(service.price, data.ui.servicePricePrefix))}</span>
          </div>
          <p class="detail-price-box__note">${escapeHtml(service.priceNote)}</p>
        </div>
      </header>

      <section class="detail-section" aria-label="${escapeHtml(detail.itemsTitle)}">
        <h2 class="detail-section__title">${escapeHtml(detail.itemsTitle)}</h2>
        <div class="${itemsGridClass}">${itemsMarkup}</div>
      </section>

      <div class="detail-bento">
        <article class="detail-card">
          <div class="detail-card__top">
            <h2>${escapeHtml(data.ui.includedTitle)}</h2>
            <ul class="detail-bullet-list">${includedMarkup}</ul>
          </div>
          <div class="detail-card__platforms">
            <h3>${escapeHtml(detail.platformsTitle)}</h3>
            <div class="platform-chips">${platformsMarkup}</div>
            ${platformsNote}
          </div>
        </article>

        <article class="benefit-card" data-benefits-carousel aria-label="${escapeHtml(data.ui.benefitsTitle)}">
          <div class="benefit-card__header">
            <div class="benefit-card__titles">
              <h2>${escapeHtml(data.ui.benefitsTitle)}</h2>
              <p>${escapeHtml(data.ui.benefitsSubtitle)}</p>
            </div>
            <span class="benefit-card__counter" data-benefit-counter>1/${detail.benefits.length}</span>
          </div>
          <div class="benefit-card__viewport" aria-live="polite" aria-atomic="true">${benefitsSlidesMarkup}</div>
          <div class="benefit-card__controls">
            <button type="button" class="benefit-arrow" data-benefit-prev aria-label="${escapeHtml(data.ui.benefitPrevLabel)}">${svgIcon('chevron-left')}</button>
            <div class="benefit-dots">${benefitsDotsMarkup}</div>
            <button type="button" class="benefit-arrow" data-benefit-next aria-label="${escapeHtml(data.ui.benefitNextLabel)}">${svgIcon('chevron-right')}</button>
          </div>
        </article>

        <article class="detail-card">
          <div class="detail-card__top">
            <h2>${escapeHtml(data.ui.howToHireTitle)}</h2>
            <ol class="hire-steps">${hireStepsMarkup}</ol>
          </div>
          <div class="detail-card__actions">
            <div class="deadline-box">
              <span class="deadline-box__label">${escapeHtml(data.ui.deadlineLabel)}</span>
              <strong class="deadline-box__value">${escapeHtml(detail.deadline)}</strong>
              <span class="deadline-box__note">${escapeHtml(detail.deadlineNote)}</span>
            </div>
            ${externalLink(data.brand.instagramUrl, data.servicesPage.requestLabel, 'btn btn-primary btn-card')}
          </div>
        </article>
      </div>

      <article class="detail-conditions">
        <h2>${escapeHtml(data.ui.conditionsTitle)}</h2>
        <ul class="detail-conditions__grid">${conditionsMarkup}</ul>
      </article>
    </div>
  </section>`
}

export function renderSite(data) {
  const navItems = renderNavigationItems(data.navigation)
  const mobileNavItems = renderNavigationItems(data.navigation, true)
  const services = data.servicesPage.services.map((service) => renderService(service, data)).join('\n')
  const serviceDetailPages = data.servicesPage.services
    .map((service) => renderServiceDetailPage(service, data))
    .join('\n')
  const dots = data.servicesPage.services.map((service, index) => {
    const current = index === 0 ? 'true' : 'false'
    const active = index === 0 ? ' is-active' : ''
    const label = data.ui.serviceSlideLabel.replace('{number}', String(index + 1)).replace('{name}', service.name)
    return `<button type="button" data-slide="${index}" aria-label="${escapeHtml(label)}" aria-pressed="${current}" class="carousel-dot${active}"></button>`
  }).join('\n')

  return `<a class="skip-link" href="#content">${escapeHtml(data.ui.skipToContent)}</a>
  <header class="masthead">
    <div class="header-desktop">
      ${renderBrand(data.brand, data.ui, 'desktop')}
      <nav class="pill-nav" aria-label="${escapeHtml(data.ui.mainNavigationLabel)}">${navItems}</nav>
      ${externalLink(data.brand.instagramUrl, data.home.requestLabel, 'btn btn-primary btn-sm')}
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
        <div class="services-header">
          <div class="services-header__copy">
            <h1 id="titulo-servicos" class="section-title">${escapeHtml(data.servicesPage.title)}</h1>
            <p class="section-subtitle">${renderDataText(data.servicesPage.description, data)}</p>
            <div class="services-mobile-hint">${pageLinkMarkup('como-funciona', `<span>${escapeHtml(data.servicesPage.howItWorksLabel)}</span>${icon(data.ui.icons.arrow)}`, 'text-action text-action--sm')}<span class="swipe-hint"><span>${escapeHtml(data.servicesPage.swipeLabel)}</span>${icon(data.ui.icons.swipe)}</span></div>
          </div>
          ${pageLinkMarkup('como-funciona', `<span>${escapeHtml(data.servicesPage.howItWorksLabel)}</span>${icon(data.ui.icons.arrow)}`, 'text-action text-action--md services-header__cta')}
        </div>
        <div id="services-carousel" class="services-grid">${services}</div>
        <div class="carousel-dots-wrap"><div class="carousel-dots" aria-label="${escapeHtml(data.ui.serviceIndicatorsLabel)}" id="carousel-dots">${dots}</div></div>
        ${renderCustomBanner(data.servicesPage.customBanner)}
      </div>
    </section>

    ${serviceDetailPages}

    <section id="como-funciona" class="page-view" data-page="como-funciona" data-title="${escapeHtml(data.pageTitles['como-funciona'])}" aria-labelledby="titulo-como-funciona" hidden>
      <div class="steps-layout">
        <div class="steps-header">
          <h1 id="titulo-como-funciona" class="section-title">${escapeHtml(data.process.title)}</h1>
          <p class="section-subtitle section-subtitle--measure">${escapeHtml(data.process.description)}</p>
        </div>
        ${renderStepCards(data.process.steps, data)}
        <div class="guarantee-banner"><div class="guarantee-banner__info">${icon(data.ui.icons.guarantee, 'guarantee-banner__icon')}<div class="guarantee-banner__copy"><h2>${escapeHtml(data.process.guaranteeTitle)}</h2><p>${escapeHtml(data.process.guaranteeDescription)} ${pageLink('contato', data.process.guaranteeLinkLabel, 'inline-link inline-link--desktop')}</p>${pageLink('contato', data.process.guaranteeLinkLabel, 'inline-link inline-link--mobile')}</div></div>${externalLinkMarkup(data.brand.instagramUrl, `<span>${escapeHtml(data.process.requestLabel)}</span>${icon(data.ui.icons.arrow)}`, 'btn btn-primary btn-md guarantee-banner__cta')}</div>
      </div>
    </section>

    <section id="contato" class="page-view" data-page="contato" data-title="${escapeHtml(data.pageTitles.contato)}" aria-labelledby="titulo-contato" hidden>
      <div class="contact-layout"><div class="contact-hero">${externalLink(data.brand.instagramUrl, data.contact.handle, 'contact-handle')}<h1 id="titulo-contato" class="contact-title">${escapeHtml(data.contact.title)}</h1><p class="contact-subtitle">${escapeHtml(data.contact.description)}</p><div class="contact-cta-wrap">${externalLinkMarkup(data.brand.instagramUrl, `<span>${escapeHtml(data.contact.requestLabel)}</span>${icon(data.ui.icons.arrow)}`, 'btn btn-primary btn-xl contact-cta')}</div></div>
        <div class="contact-details"><ul class="contact-highlights">${data.contact.highlights.map((item) => `<li>${icon(data.ui.icons.check, '', true)}<span>${escapeHtml(item)}</span></li>`).join('\n')}</ul><p class="contact-note">${escapeHtml(data.contact.note)}</p><div class="contact-links">${pageLink('servicos', data.contact.servicesLinkLabel, 'inline-link')}${pageLink('como-funciona', data.contact.processLinkLabel, 'inline-link')}</div></div>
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
