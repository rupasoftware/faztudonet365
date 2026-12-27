# Changelog

Alterações relevantes do FazTudoNet365.

## [1.1.0] - 2026-12-26

### Adicionado

- Novo design das 4 telas principais (**Início**, **Serviços**, **Como funciona** e **Contato**) com destaque para os 4 serviços principais e banner para demandas sob medida.
- 4 páginas de detalhes de serviço (*Cadastro de Produtos*, *Configuração do WhatsApp Business*, *Configuração de Planilhas Simples* e *Configuração do Google Forms*) com ícones SVG locais, plataformas, passo a passo, condições e carrossel interativo de **Benefícios** (setas, indicadores, teclado e gesto *swipe*).
- Suporte a `data-nav-section` na navegação para manter a aba *Serviços* destacada dentro das páginas de detalhes.
- Recarregamento automático em `vite dev` ao editar `src/data/site-data.json` ou `scripts/render-site.js`.
- Testes E2E ampliados cobrindo `skip-link`, hash inválido, preço formatado, carrossel de benefícios e viewport mobile.

### Corrigido

- `skip-link` (`#content`) não redireciona mais o usuário de volta para `#inicio`.
- Contraste do anel de foco (`:focus-visible`) corrigido no cartão azul de Benefícios e no cartão escuro de serviço popular.
- Conflito de scroll suave e *flicker* nos indicadores do carrossel de serviços mobile eliminados (`scrollend` + trava temporária + `getBoundingClientRect()`).
- Foco programático no `<h1>` após clique não exibe mais contorno indevido.
- Hashes inválidos na URL agora são normalizados para `#inicio` e Voltar/Avançar do navegador não forçam scroll suave.
- Fallback de imagem agora cobre falhas ocorridas antes do registro do listener `error`.
- Alinhamento de `base: '/'` com os caminhos de fontes e imagens.

### Melhorado

- Preço único como fonte da verdade em `src/data/site-data.json` (formatação `R$ XX,00` feita automaticamente via `Intl.NumberFormat`).
- Alvos de toque ampliados nos dots dos carrosséis e largura responsiva dos cards em telas de 320px.
- Região `aria-live="polite"` no carrossel de Benefícios e altura mínima para evitar *layout shift*.
- Remoção de ícone SVG não utilizado (`file-text`), classes sem regra CSS e estilos legados da timeline antiga.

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
