import { expect, test } from '@playwright/test'

test('carrega a página inicial e navega entre as telas', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /serviços digitais variados/i)
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', '/img/faztudonet365-logo.png')
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', '/img/faztudonet365-logo.png')
  await expect(page.getByRole('heading', { name: 'Precisou de uma solução digital? Conte com a gente!' })).toBeVisible()

  await page.getByRole('link', { name: 'Serviços', exact: true }).first().click()
  await expect(page).toHaveURL(/#servicos$/)
  await expect(page.getByRole('heading', { name: 'Soluções digitais para o seu dia a dia' })).toBeVisible()

  await page.getByRole('link', { name: 'Como funciona', exact: true }).first().click()
  await expect(page).toHaveURL(/#como-funciona$/)
  await expect(page.getByRole('heading', { name: 'Solicitar é simples' })).toBeVisible()
  await expect(page.locator('.step-card')).toHaveCount(3)

  await page.getByRole('link', { name: 'Contato', exact: true }).first().click()
  await expect(page).toHaveURL(/#contato$/)
  await expect(page.getByRole('heading', { name: 'Vamos resolver isso juntos?' })).toBeVisible()
})

test('normaliza hash inválido e preserva a página ao usar o skip-link', async ({ page }) => {
  await page.goto('/#pagina-inexistente')
  await expect(page).toHaveURL(/#inicio$/)
  await expect(page.getByRole('heading', { name: 'Precisou de uma solução digital? Conte com a gente!' })).toBeVisible()

  await page.goto('/#servicos')
  await page.locator('.skip-link').focus()
  await page.locator('.skip-link').click()
  await expect(page.getByRole('heading', { name: 'Soluções digitais para o seu dia a dia' })).toBeVisible()
  await expect(page.locator('#content')).toBeFocused()
})

test('mostra os quatro serviços principais e abre detalhes com carrossel de benefícios', async ({ page }) => {
  await page.goto('/#servicos')

  await expect(page.locator('#services-carousel .service-card')).toHaveCount(4)
  await expect(page.locator('#carousel-dots button')).toHaveCount(4)

  await page.locator('.service-card a[data-nav="planilhas-simples"]').click()
  await expect(page).toHaveURL(/#planilhas-simples$/)
  await expect(page.getByRole('heading', { name: 'Configuração de Planilhas Simples' })).toBeVisible()
  await expect(page.locator('.pill-nav a[data-nav="servicos"]')).toHaveAttribute('aria-current', 'page')
  await expect(page.locator('#planilhas-simples .detail-price-box__value')).toHaveText('R$ 49,00')

  const counter = page.locator('#planilhas-simples [data-benefit-counter]')
  await expect(counter).toHaveText('1/5')
  await page.locator('#planilhas-simples [data-benefit-next]').click()
  await expect(counter).toHaveText('2/5')
  await page.locator('#planilhas-simples [data-benefit-prev]').click()
  await expect(counter).toHaveText('1/5')
})

test('funciona em viewport mobile com navegação inferior e carrossel de serviços', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/#servicos')

  await expect(page.locator('.mobile-bottom-nav')).toBeVisible()
  await expect(page.locator('.mobile-bottom-nav a[data-nav="servicos"]')).toHaveAttribute('aria-current', 'page')

  const dots = page.locator('#carousel-dots button')
  await expect(dots).toHaveCount(4)
  await dots.nth(2).click()
  await expect(dots.nth(2)).toHaveAttribute('aria-pressed', 'true')
})

test('carrega as fontes localmente e prioriza a imagem principal', async ({ page }) => {
  const externalFontRequests = []
  page.on('request', (request) => {
    if (/fonts\.(googleapis|gstatic)\.com/.test(request.url())) {
      externalFontRequests.push(request.url())
    }
  })

  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)

  await expect(page.locator('.hero-visual__image')).toHaveAttribute('fetchpriority', 'high')
  expect(externalFontRequests).toEqual([])

  const loadedFonts = await page.evaluate(() =>
    [...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family),
  )
  expect(loadedFonts).toEqual(expect.arrayContaining([
    'Outfit',
    'Plus Jakarta Sans',
    'Material Symbols Outlined',
  ]))
})
