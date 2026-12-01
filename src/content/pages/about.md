---
title: Sobre este proyecto
description: Un blog de ejemplo con Astro, Tailwind CSS y contenido editable desde Pages CMS.
---

## Hola 👋

Este sitio es una plantilla mínima para empezar a escribir. Tiene lo justo para publicar un blog
sin arrastrar un framework pesado: páginas estáticas, contenido en Markdown y un panel de edición
que trabaja directamente sobre el repositorio.

## El stack

- **Astro** para el build estático y las content collections.
- **Tailwind CSS 4** para los estilos, con el plugin de tipografía.
- **Pages CMS** para editar los archivos Markdown desde el navegador.

## Cómo está organizado

El contenido vive en `src/content/`:

```text
src/content/
├── pages/about.md      ← esta página
└── posts/*.md          ← los posts del blog
```

Cada post se valida con un schema de Zod (`src/content.config.ts`). Si falta un campo obligatorio o
una fecha no es válida, el build falla con un mensaje claro en lugar de publicar algo roto.

## Por qué Pages CMS

Porque no hace falta una base de datos. El CMS lee `.pages.yml`, muestra un formulario con los
campos declarados y hace commits con los cambios. El repositorio sigue siendo la única fuente de
verdad.

Si quieres adaptar esta plantilla, cambia el título, la descripción y el contenido de esta página
desde Pages CMS o editando `src/content/pages/about.md`.
