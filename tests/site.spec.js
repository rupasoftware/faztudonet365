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

  await page.getByRole('link', { name: 'Contato', exact: true }).first().click()
  await expect(page).toHaveURL(/#contato$/)
  await expect(page.getByRole('heading', { name: 'Vamos resolver isso juntos?' })).toBeVisible()
})

test('mostra os oito serviços e seus indicadores', async ({ page }) => {
  await page.goto('/#servicos')

  await expect(page.locator('#services-carousel .service-card')).toHaveCount(8)
  await expect(page.locator('#carousel-dots [role="tab"]')).toHaveCount(8)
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
