import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'

const dataPath = path.resolve(process.cwd(), 'src/data/site-data.json')
const rendererPath = path.resolve(process.cwd(), 'scripts/render-site.js')

function loadSiteData() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf8'))
}

async function loadRenderer(isDev) {
  const url = pathToFileURL(rendererPath).href
  return import(isDev ? `${url}?t=${Date.now()}` : url)
}

export default defineConfig(({ command, mode }) => {
  const isDev = command === 'serve'
  const env = loadEnv(mode, process.cwd(), '')
  const configuredSiteUrl = env.VITE_SITE_URL || env.APP_URL || ''
  const siteUrl = /^https?:\/\//i.test(configuredSiteUrl)
    ? configuredSiteUrl.replace(/\/+$/, '')
    : ''

  return {
    base: '/',
    appType: 'spa',
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true,
    },
    plugins: [
      {
        name: 'faztudonet365-render-site-data',
        configureServer(server) {
          server.watcher.add([dataPath, rendererPath])
          const triggerReload = (file) => {
            if (file === dataPath || file === rendererPath) {
              server.ws.send({ type: 'full-reload' })
            }
          }
          server.watcher.on('change', triggerReload)
        },
        transformIndexHtml: {
          order: 'pre',
          async handler(html) {
            const { renderSite } = await loadRenderer(isDev)
            return html.replace('<!-- SITE_CONTENT -->', renderSite(loadSiteData()))
          },
        },
      },
      {
        name: 'faztudonet365-seo-metadata',
        transformIndexHtml: {
          order: 'post',
          async handler(html) {
            const { renderSeo } = await loadRenderer(isDev)
            const seo = renderSeo(loadSiteData(), siteUrl)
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
