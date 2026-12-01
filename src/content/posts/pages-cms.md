---
title: Editar el blog con Pages CMS
description: Un recorrido por el archivo .pages.yml y los campos que puede editar el equipo.
pubDate: 2026-12-01
tags:
  - cms
  - pages-cms
draft: false
---

Pages CMS es un CMS basado en Git: no tiene base de datos propia. Lee y escribe los archivos del
repositorio, así que el contenido sigue siendo Markdown versionado como cualquier otro cambio de
código.

## El archivo .pages.yml

Toda la configuración vive en `.pages.yml`, en la raíz del proyecto. Ahí se declara qué carpetas y
archivos se pueden editar, con qué campos:

```yaml
content:
  - name: posts
    label: Posts
    type: collection
    path: src/content/posts
    fields:
      - name: title
        type: string
        required: true
      - name: body
        type: rich-text
```

Cada campo del CMS se corresponde con una clave del frontmatter. El campo `body` es especial: es el
cuerpo Markdown del archivo, no una clave más.

## Conectar el repositorio

1. Entra en [app.pagescms.org](https://app.pagescms.org) e inicia sesión con GitHub.
2. Instala la GitHub App y dale acceso al repositorio del blog.
3. Selecciona el repositorio y la rama. Pages CMS detecta `.pages.yml` automáticamente.

A partir de ahí, cada guardado crea un commit. Si el sitio está desplegado en Netlify o Vercel, ese
commit dispara un nuevo deploy.

## Medios

Las imágenes se suben a `public/images/` y se guardan en el contenido como `/images/archivo.jpg`.
Así funcionan tanto en el editor como en el sitio estático, sin configurar un servicio externo.

> Consejo: mantén nombres de archivo cortos y sin espacios. El CMS los usa tal cual en las rutas.
