---
title: Bienvenido al blog
description: Qué es este proyecto, cómo está organizado y por dónde empezar a leer.
pubDate: 2026-11-18
tags:
  - astro
  - presentación
draft: false
---

Este es un blog de ejemplo construido con **Astro**, **Tailwind CSS** y **Pages CMS**. La idea es
tener una base pequeña pero completa: una página de about, un listado de posts, páginas de
etiquetas y contenido editable sin tocar código.

## Qué hay dentro

- **Astro** genera el sitio de forma estática, así que carga rápido y no necesita servidor.
- **Tailwind CSS 4** se encarga de los estilos, con el plugin de tipografía para el contenido.
- **Pages CMS** ofrece una interfaz visual para editar los Markdown del repositorio.

## Por dónde empezar

Si acabas de clonar el proyecto, ejecuta:

```bash
npm install
npm run dev
```

Y abre [http://localhost:4321](http://localhost:4321). A partir de ahí puedes crear posts nuevos en
`src/content/posts/` o conectar el repositorio a Pages CMS.

> Los borradores se quedan fuera del build: si un post tiene `draft: true`, no se publica.

## Siguiente paso

En los otros posts cuento cómo encajan Astro y Tailwind, y cómo configurar Pages CMS para editar
todo el contenido desde el navegador.
