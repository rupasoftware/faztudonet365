import { defineConfig, loadEnv } from 'vite'
import siteData from './src/data/site-data.json' with { type: 'json' }
import { renderSeo, renderSite } from './scripts/render-site.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const configuredSiteUrl = env.VITE_SITE_URL || env.APP_URL || ''
  const siteUrl = /^https?:\/\//i.test(configuredSiteUrl)
    ? configuredSiteUrl.replace(/\/+$/, '')
    : ''

  return {
    base: './',
    appType: 'spa',
    plugins: [
      {
        name: 'faztudonet365-render-site-data',
        transformIndexHtml: {
          order: 'pre',
          handler(html) {
            return html.replace('<!-- SITE_CONTENT -->', renderSite(siteData))
          },
        },
      },
      {
        name: 'faztudonet365-seo-metadata',
        transformIndexHtml: {
          order: 'post',
          handler(html) {
            const seo = renderSeo(siteData, siteUrl)
            const replacements = {
              __SITE_TITLE__: seo.title,
              __SITE_DESCRIPTION__: seo.description,
              __SITE_THEME_COLOR__: seo.themeColor,
              __SITE_NAME__: seo.siteName,
              __SITE_LOCALE__: seo.locale,
              __SITE_OG_IMAGE__: seo.imageUrl,
              __SITE_OG_IMAGE_ALT__: seo.imageAlt,
              __SITE_LOGO__: seo.logo,
              __SITE_CANONICAL__: seo.canonical,
            }
            return Object.entries(replacements).reduce(
              (result, [token, value]) => result.replaceAll(token, value),
              html,
            )
          },
        },
      },
    ],
    build: {
      assetsInlineLimit: 0,
    },
  }
})
