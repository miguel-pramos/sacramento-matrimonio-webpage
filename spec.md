# Especificação Técnica de Arquitetura: Site Jurídico (SSG)

Este documento detalha a implementação técnica da arquitetura baseada em Astro SSG para o site de advocacia, com foco na configuração de infraestrutura, gestão de conteúdo e otimização para motores de busca (SEO).

## 1. Stack Tecnológico Padrão

*   **Framework Principal:** Astro (Static Site Generation - SSG).
*   **Estilização:** Tailwind CSS (integrado via `@astrojs/tailwind` para compilação estática de estilos).
*   **Hospedagem & CDN:** Cloudflare Pages.
*   **Gerenciador de Pacotes:** `pnpm` ou `npm`.
*   **CMS:** Sveltia CMS (Git-based CMS, rodando no cliente).

## 2. Estrutura do Repositório (Git)

A organização de diretórios deve seguir a convenção do Astro para roteamento e separação de lógica:

```text
/
├── public/
│   ├── admin/
│   │   ├── index.html        # Entrypoint do Sveltia CMS
│   │   └── config.yml        # Configuração das coleções do CMS
│   ├── images/               # Assets estáticos
│   └── robots.txt            # Regras de indexação
├── src/
│   ├── components/           # Componentes UI (Header, Footer, Formulários)
│   ├── layouts/              # Layouts base (BaseLayout, BlogPostLayout, LandingPageLayout)
│   ├── pages/                # Roteamento baseado em arquivos
│   │   ├── index.astro       # Home
│   │   ├── links.astro       # Rota de links (ex-Linktree)
│   │   ├── blog/
│   │   │   ├── [...slug].astro # Geração dinâmica das rotas do blog
│   │   │   └── index.astro   # Listagem de artigos
│   │   └── lp/               # Subdiretório para Landing Pages futuras
│   └── content/              # Dados geridos pelo CMS
│       ├── blog/             # Arquivos .md / .mdx
│       └── config.ts         # Zod schema para validação de frontmatter
├── astro.config.mjs          # Configuração do build e integrações
└── package.json
```

## 3. Configuração do CMS (Sveltia/Decap)

O arquivo `public/admin/config.yml` mapeará a estrutura de dados para o painel visual, garantindo que os metadados de SEO sejam preenchidos em toda publicação.

```yaml
backend:
  name: github
  repo: usuario/repo-site-advocacia
  branch: main

media_folder: "public/images/uploads"
public_folder: "/images/uploads"

collections:
  - name: "blog"
    label: "Artigos Jurídicos"
    folder: "src/content/blog"
    create: true
    slug: "{{year}}-{{month}}-{{day}}-{{slug}}"
    fields:
      - { label: "Título", name: "title", widget: "string" }
      - { label: "Data de Publicação", name: "pubDate", widget: "datetime" }
      - { label: "Autor", name: "author", widget: "string", default: "Nome do Advogado" }
      - { label: "Meta Description (SEO)", name: "description", widget: "text", pattern: ['.{10,160}', "Deve ter entre 10 e 160 caracteres"] }
      - { label: "Imagem de Destaque", name: "image", widget: "image", required: false }
      - { label: "Corpo do Texto", name: "body", widget: "markdown" }
```

## 4. Otimização Avançada para SEO e Performance

Para garantir a pontuação máxima no Core Web Vitals do Google, as seguintes integrações técnicas no `astro.config.mjs` são obrigatórias:

1.  **Sitemap Automático:** Utilizar a integração `@astrojs/sitemap` para gerar `sitemap-index.xml` em cada build, incluindo rotas do blog e landing pages.
2.  **Otimização de Imagens:** Uso estrito do componente `<Image />` nativo do Astro (baseado em `sharp`) para converter uploads do CMS automaticamente para `WebP`/`AVIF` e gerar atributos `srcset`.
3.  **Schema Markup (JSON-LD):** Injeção de tags de dados estruturados nos layouts.
    *   Layout do Blog: Schema `Article` e `LegalService`.
    *   Layout Base: Schema `Organization` / `LocalBusiness`.

## 5. Pipeline de CI/CD (Cloudflare Pages)

A implantação será automatizada. Quando o advogado publicar um artigo via CMS, um commit será feito na branch `main`.

*   **Trigger:** Push na branch `main`.
*   **Build Environment:** Node.js (versão 20.x ou superior).
*   **Build Command:** `npm run build`
*   **Build Output Directory:** `dist`

O Cloudflare Pages invalidará o cache da CDN automaticamente ao fim do build (geralmente < 60 segundos), colocando a versão nova no ar imediatamente.
