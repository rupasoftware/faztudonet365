<p align="center">
  <img src="public/img/faztudonet365-logo.png" alt="FazTudoNet365 logo" width="180" />
</p>

<h1 align="center">FazTudoNet365</h1>

<p align="center">
  On-demand digital services to make everyday tasks easier.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-20.19%2B%20%7C%2022.12%2B-339933?logo=node.js&logoColor=white" alt="Node.js 20.19+ or 22.12+" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/frontend-Vanilla%20JavaScript-F7DF1E?logo=javascript&logoColor=222222" alt="Vanilla JavaScript" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-proprietary-blue" alt="Proprietary license" /></a>
</p>

---

## Overview

FazTudoNet365 is a static website for on-demand digital services. It uses Vite and vanilla JavaScript, with site information stored in one JSON file and rendered into the initial HTML during development and production builds.

The generated pages keep their content in the HTML for search indexing. Editing service details does not require changing page markup or styles.

## Contents

- [Local Installation](#local-installation)
- [Usage](#usage)
- [Project Data](#project-data)
- [SEO and Social Sharing](#seo-and-social-sharing)
- [Build and Preview](#build-and-preview)
- [Development](#development)
- [End-to-End Tests](#end-to-end-tests)
- [Project Structure](#project-structure)
- [License](#license)

---

## Local Installation

Install Node.js 20.19 or later in the 20.x line, or Node.js 22.12 or later. From the project directory, install dependencies and start Vite:

```sh
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Usage

The site has four views: Home, Services, How it works, and Contact. Use the navigation to switch views. Service requests open the FazTudoNet365 Instagram profile.

## Project Data

Edit `src/data/site-data.json` to update the brand, navigation, page titles, hero, benefits, services, process steps, contact details, and SEO metadata.

Each service stores its name, numeric price, feature list, and optional display flags. The service count used in the process description is generated from the services array.

The Vite HTML transform reads this data and generates the page markup for both the dev server and production build. `scripts/render-site.js` contains the markup templates; `src/styles/main.css` controls presentation.

## SEO and Social Sharing

The build generates the title, description, Open Graph tags, Twitter card tags, favicon, and social image reference from `src/data/site-data.json`.

Set `VITE_SITE_URL` to the public site origin during the build to generate absolute `canonical`, `og:url`, and image URLs. On macOS or Linux:

```sh
VITE_SITE_URL="https://www.example.com" npm run build
```

In PowerShell:

```powershell
$env:VITE_SITE_URL = "https://www.example.com"
npm run build
```

Without this variable, the social image uses its public path and no canonical URL is emitted.

## Build and Preview

Create the production site and serve it locally:

```sh
npm run build
npm run preview
```

The static output is written to `dist/` and can be deployed to a static hosting provider.

## Development

| Task | Command |
|---|---|
| Start the dev server | `npm run dev` |
| Check JavaScript syntax | `npm run check` |
| Create a production build | `npm run build` |
| Preview the production build | `npm run preview` |
| Run end-to-end tests | `npm run test:e2e` |

## End-to-End Tests

Install Playwright Chromium once:

```sh
npx playwright install chromium
```

Run the Playwright suite:

```sh
npm run test:e2e
```

The suite checks page navigation, service cards, local font loading, and hero image priority.

## Project Structure

| Path | Purpose |
|---|---|
| `index.html` | HTML shell and SEO metadata placeholders |
| `src/data/site-data.json` | Editable site content and metadata |
| `scripts/render-site.js` | Static HTML rendering from site data |
| `src/scripts/main.js` | Browser entry point |
| `src/scripts/modules/` | Navigation, carousel, and image fallbacks |
| `src/styles/main.css` | Layout, components, and font-face declarations |
| `public/fonts/` | Locally hosted text and icon fonts with licenses |
| `public/img/` | Optimized site images |
| `tests/` | Playwright end-to-end tests |
| `vite.config.js` | HTML rendering and SEO build configuration |

## License

FazTudoNet365 is distributed under the [proprietary license](LICENSE).
