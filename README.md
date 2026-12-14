# Ruben Onsurbe Heredia · Portfolio

Portfolio personal de **Ruben Onsurbe Heredia**, desarrollador web en Elche (España). Web: **[rohdev.es](https://www.rohdev.es/)**

Incluye presentación, experiencia, formación, proyectos, habilidades técnicas, formulario de contacto y **R.AI**, un asistente conversacional integrado en la web.

## Características

- Portfolio de una sola página con secciones de experiencia, formación, proyectos y habilidades.
- Formulario de contacto que envía los mensajes por correo (Nodemailer + Gmail).
- Asistente R.AI con respuestas generadas por la API de DeepSeek.
- SEO técnico: canonical, `robots.txt`, sitemap, Open Graph, Twitter Cards y datos estructurados JSON-LD (`Person`).
- Imágenes optimizadas (WebP) y caché de estáticos configurada para Vercel.
- Diseño oscuro con animaciones; se desactivan con `prefers-reduced-motion`.

## Stack

- [Astro 4](https://astro.build/) en modo `hybrid`, con adaptador de Vercel (serverless).
- Tailwind CSS 3 e iconos con `astro-icon`.
- Node.js 26 (ver `engines` en `package.json`).

## Puesta en marcha

Requisitos: Node.js 26 y npm.

```sh
npm install
npm run dev        # servidor local en http://localhost:4321
```

Comandos principales:

| Comando            | Acción                                              |
| :----------------- | :-------------------------------------------------- |
| `npm run dev`      | Servidor de desarrollo                              |
| `npm run build`    | Comprueba tipos (`astro check`) y genera la web     |
| `npm run preview`  | Previsualiza el build                               |

## Variables de entorno

Crea un fichero `.env` en la raíz (no se versiona) con:

```sh
GMAIL_USER=tu-correo@gmail.com
GMAIL_APP_PASSWORD=contraseña-de-aplicacion
DEEPSEEK_API_KEY=tu-clave-de-deepseek
```

- `GMAIL_USER` y `GMAIL_APP_PASSWORD` son necesarias para el formulario de contacto (`src/pages/api/contact.ts`).
- `DEEPSEEK_API_KEY` es necesaria para el asistente R.AI (`src/pages/api/chat.ts`).

## Estructura

```text
src/
├── components/   Secciones y componentes (Header, Projects, Experience, Chatbot…)
├── layouts/      Layout.astro: <head>, metadatos SEO y estilos globales
├── pages/
│   ├── index.astro     Página principal
│   └── api/            Endpoints: contact.ts y chat.ts
└── icons/        Iconos SVG como componentes
public/           Imágenes, PDFs y robots.txt
scripts/          Script de postbuild para el runtime de Vercel
vercel.json       Cabeceras de caché
```

## Despliegue

El proyecto se despliega automáticamente en **Vercel** al hacer push a `master`. El script `postbuild` ajusta la runtime de las funciones generadas.

## SEO

- Dominio canónico: `https://www.rohdev.es` (el dominio sin `www` redirige a esa URL).
- Sitemap: `https://www.rohdev.es/sitemap-index.xml`
- Búsqueda por nombre: los datos estructurados `Person` incluyen el nombre completo y variantes (`alternateName`).

## Contacto

- Web: [rohdev.es](https://www.rohdev.es/)
- LinkedIn: [ruben-onsurbe-heredia](https://www.linkedin.com/in/ruben-onsurbe-heredia-a7895a253/)
- GitHub: [RubenOnsurbe](https://github.com/RubenOnsurbe)
