# astro · cms

Blog de ejemplo con **Astro**, **Tailwind CSS** y **Pages CMS**: página de about, estructura de
posts con etiquetas y contenido editable desde el navegador.

## Stack

- [Astro 7](https://astro.build) — build estático y content collections.
- [Tailwind CSS 4](https://tailwindcss.com) — estilos y plugin de tipografía.
- [Pages CMS](https://pagescms.org) — panel de edición basado en Git.

## Requisitos

- Node.js 22.23 o superior.
- npm (o pnpm/yarn, si lo prefieres).

## Puesta en marcha

```bash
npm install
npm run dev
```

El sitio queda disponible en `http://localhost:4321`.

## Comandos

| Comando           | Qué hace                                        |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo.                         |
| `npm run build`   | Type check (`astro check`) y build a `dist/`.   |
| `npm run preview` | Sirve el resultado del build en local.          |
| `npm run astro`   | Acceso directo a la CLI de Astro.               |

## Estructura

```text
.
├── .pages.yml                  # Configuración de Pages CMS
├── astro.config.mjs            # Astro + plugin de Tailwind
├── public/
│   ├── favicon.svg
│   └── images/                 # Imágenes subidas desde el CMS
└── src/
    ├── components/             # Header, Footer, PostCard
    ├── content/
    │   ├── pages/about.md      # Página de about
    │   └── posts/*.md          # Posts del blog
    ├── content.config.ts       # Schemas de las collections
    ├── layouts/BaseLayout.astro
    ├── lib/format.ts
    ├── pages/
    │   ├── index.astro         # Home con los últimos posts
    │   ├── about.astro
    │   ├── posts/index.astro
    │   ├── posts/[...slug].astro
    │   ├── tags/[tag].astro
    │   └── 404.astro
    └── styles/global.css       # Tailwind y estilos base
```

## Escribir un post

Crea un archivo Markdown en `src/content/posts/` con este frontmatter:

```yaml
---
title: Título del post
description: Una frase que resuma el contenido.
pubDate: 2026-12-01
updatedDate: 2026-12-05 # opcional
cover: /images/portada.jpg # opcional
tags:
  - astro
draft: false
---

El contenido va aquí, en Markdown.
```

- La URL se genera a partir del nombre del archivo: `mi-post.md` → `/posts/mi-post/`.
- Los posts con `draft: true` no se incluyen en el build.
- `cover` apunta a un archivo de `public/` (normalmente `/images/...`).

La página de about vive en `src/content/pages/about.md` y se renderiza en `/about/`.

## Pages CMS

Pages CMS es un CMS basado en Git: no necesita base de datos ni servidor propio. Cada cambio se
guarda como un commit en el repositorio.

1. Entra en [app.pagescms.org](https://app.pagescms.org) e inicia sesión con GitHub.
2. Instala la GitHub App y da acceso al repositorio.
3. Selecciona el repositorio y la rama. Pages CMS lee `.pages.yml` automáticamente.

Desde el panel podrás:

- Crear, editar y borrar posts.
- Editar la página de about (sin poder renombrarla ni eliminarla).
- Subir imágenes a `public/images/` y usarlas como portada.

La configuración de `.pages.yml` está pensada para coincidir con los schemas de
`src/content.config.ts`. Si añades un campo nuevo, actualiza ambos archivos.

## Despliegue

El sitio es completamente estático. En Netlify, Vercel o Cloudflare Pages:

- **Build command:** `npm run build`
- **Output directory:** `dist`

Cada commit que haga Pages CMS dispara un nuevo despliegue si el repositorio está conectado.

## Personalización

- Cambia `site` en `astro.config.mjs` por tu dominio real (se usa en la URL canónica).
- Ajusta los textos del `Header`, `Footer` y la home en `src/components/` y `src/pages/`.
- Cambia los colores base retocando las clases de Tailwind o añadiendo tokens en
  `src/styles/global.css`.
- Sustituye `public/favicon.svg` por tu propio icono.
