# Changelog

Alterações relevantes do FazTudoNet365.

## [1.0.0] - 2026-12-22

### Adicionado

- Site estático com as páginas Início, Serviços, Como funciona e Contato, construído com Vite e JavaScript puro.
- Dados de marca, navegação, conteúdo, preços, etapas e SEO centralizados em `src/data/site-data.json`.
- Geração do HTML inicial a partir dos dados durante desenvolvimento e build, mantendo o conteúdo renderizado para indexação.
- Metadados Open Graph, Twitter Card e canonical configurável por `VITE_SITE_URL`.
- Testes E2E com Playwright para navegação, serviços, fontes locais e prioridade da imagem principal.

### Melhorado

- Imagens do site otimizadas com Touro e verificadas: redução conjunta de aproximadamente 84% no tamanho original.
- Fontes Outfit e Plus Jakarta Sans hospedadas localmente; Material Symbols limitado aos ícones usados.
- Imagem principal configurada com prioridade alta de carregamento.
- Scripts, configuração, documentação e estrutura alinhados ao template `vite-vanilla`.
