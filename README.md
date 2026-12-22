# FazTudoNet365

Projeto estático em JavaScript puro com Vite, organizado a partir do template `vite-vanilla`.

## Estrutura

- `index.html`: shell da página
- `src/data/site-data.json`: textos, links, serviços, preços, etapas e dados de SEO
- `scripts/render-site.js`: renderização estática dos dados no HTML durante o dev/build
- `src/scripts/main.js`: ponto de entrada
- `src/scripts/modules/`: navegação, carrossel e fallbacks de imagens
- `src/styles/main.css`: estilos existentes do projeto
- `public/img/`: imagens estáticas
- `tests/`: testes E2E com Playwright

## Desenvolvimento

Requer Node.js 20.19+ ou 22.12+.

```sh
npm install
npm run dev
```

Defina `VITE_SITE_URL` com a origem pública do site no ambiente de build para gerar URLs absolutas de canonical, Open Graph e imagem social. Sem essa variável, as imagens OG usam o caminho público relativo.

Edite os dados do site em `src/data/site-data.json`. O Vite usa esses dados tanto para gerar o HTML inicial quanto para atualizar os títulos da navegação; os dados não precisam ser duplicados no markup.

`npm run check` verifica a sintaxe JavaScript e as configurações. `npm run build` gera `dist/` e `npm run preview` serve a build localmente.

## Testes E2E

Instale o navegador Chromium do Playwright uma vez:

```sh
npx playwright install chromium
```

Execute os testes:

```sh
npm run test:e2e
```
