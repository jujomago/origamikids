# Taller de Origami — Landing page

Landing page responsive para promocionar un taller presencial de origami para niños de 6 a 12 años. El objetivo principal es que las familias conozcan el taller y reserven su cupo por WhatsApp.

**Fechas del taller:** miércoles 16, jueves 17 y viernes 18 de diciembre de 2026 · 4:00 a 6:00 PM.

---

## Stack

- [React 18](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- JavaScript (sin TypeScript)
- [Tailwind CSS 3](https://tailwindcss.com/) con configuración personalizada
- [Lucide React](https://lucide.dev/) para iconografía
- Ilustraciones de origami propias en SVG (sin imágenes externas)
- Sin backend, sin base de datos y sin formularios

---

## Requisitos

- Node.js 20.19 o superior (recomendado 22)
- npm 9 o superior

## Ejecutar en local

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar el servidor de desarrollo
npm run dev
```

Abre `http://localhost:5173`.

### Scripts disponibles

| Comando           | Descripción                                     |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en caliente  |
| `npm run build`   | Genera la versión de producción en `dist/`      |
| `npm run preview` | Sirve localmente el resultado de `npm run build` |

---

## Estructura del proyecto

```text
curso-origami/
├─ public/
│  ├─ favicon.svg
│  ├─ apple-touch-icon.png
│  ├─ og-image.svg
│  ├─ og-image.png
│  ├─ videoHero.mp4           # Video original (no se sirve en la página)
│  ├─ videoHero-web.mp4       # Versión optimizada usada en el hero
│  ├─ videoHero-poster.jpg    # Poster que se muestra mientras carga el video
│  └─ robots.txt
├─ src/
│  ├─ components/
│  │  ├─ art/
│  │  │  └─ Figures.jsx        # Ilustraciones SVG: grulla, rana, mariposa, zorro...
│  │  ├─ ui/
│  │  │  ├─ Logo.jsx
│  │  │  ├─ Reveal.jsx         # Animación de aparición con IntersectionObserver
│  │  │  └─ SectionHeading.jsx
│  │  ├─ Navbar.jsx
│  │  ├─ Hero.jsx
│  │  ├─ LearnSection.jsx      # ¿Qué aprenderán?
│  │  ├─ StyleSection.jsx      # ¡Dale tu propio estilo!
│  │  ├─ InfoSection.jsx       # Información del taller
│  │  ├─ IncludesSection.jsx   # ¿Qué incluye?
│  │  ├─ PricingSection.jsx    # Precios
│  │  ├─ CtaSection.jsx        # Inscripciones
│  │  ├─ Footer.jsx
│  │  ├─ WhatsAppFloat.jsx     # Botón flotante de WhatsApp
│  │  └─ WhatsAppIcon.jsx
│  ├─ lib/
│  │  └─ whatsapp.js           # Número, mensajes y generador de enlaces wa.me
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ index.html
├─ tailwind.config.js
├─ postcss.config.js
├─ vite.config.js
├─ vercel.json
└─ package.json
```

---

## Configurar WhatsApp

Toda la lógica está centralizada en `src/lib/whatsapp.js`:

```js
export const WHATSAPP_NUMBER = '59167967091'
export const WHATSAPP_DISPLAY = '679 67091'

export const WHATSAPP_ALT_NUMBER = '59172948528'
export const WHATSAPP_ALT_DISPLAY = '729 48528'
```

El número principal (`679 67091`) se usa en todos los botones de inscripción y precios. El número alternativo (`729 48528`) aparece como contacto adicional en la sección de inscripciones y en el pie de página.

Los mensajes predefinidos están en `WA_MESSAGES`:

- `taller`: opción de Bs 80.
- `merienda`: opción de Bs 90.
- `general`: consulta general / botones de la página.

Para cambiar un número, edita su constante (formato internacional, sin `+` ni espacios) y su versión visible en `WHATSAPP_DISPLAY` / `WHATSAPP_ALT_DISPLAY`.

Los enlaces se generan con:

```js
waLink(WA_MESSAGES.taller)
// https://wa.me/59167967091?text=...

waLink(WA_MESSAGES.general, WHATSAPP_ALT_NUMBER)
// https://wa.me/59172948528?text=...
```

Los botones abren WhatsApp en una pestaña nueva con el mensaje ya escrito.

---

## Personalizar el diseño

### Colores y tipografías

- Paleta, sombras, radios y animaciones: `tailwind.config.js`.
- Estilos base, textura de papel, botones y utilidades: `src/index.css`.
- Tipografías de Google Fonts: `index.html`
  - **Bricolage Grotesque** (títulos)
  - **Manrope** (texto)
  - **Caveat** (detalles escritos a mano)

### Contenido

Cada sección vive en su propio componente dentro de `src/components/`. Los textos, precios y beneficios se editan directamente ahí. Las tarjetas de “¿Qué aprenderán?” y los planes de precios usan arreglos de datos al inicio del archivo.

### Ilustraciones

Las figuras de origami están construidas con polígonos SVG en `src/components/art/Figures.jsx`, por lo que se ven nítidas en cualquier pantalla y no requieren lazy loading.

### Video del hero

El video de presentación ocupa la columna derecha del hero, dentro de un marco de papel:

- `public/videoHero-web.mp4`: versión optimizada (1280×720, H.264 + AAC, ~2.6 MB) que carga la página.
- `public/videoHero-poster.jpg`: imagen que se muestra mientras el video carga o si no se reproduce.
- `public/videoHero.mp4`: archivo original de ~9 MB. No se usa en la página; puedes reemplazarlo o eliminarlo si no lo necesitas.

Se reproduce automáticamente en silencio, en bucle y sin salir de la página. Los controles nativos permiten activar el sonido. Si el usuario tiene activado `prefers-reduced-motion`, el video no se reproduce automáticamente y queda el poster con los controles disponibles.

Para reemplazarlo, coloca el nuevo archivo en `public/` y actualiza las rutas en `src/components/Hero.jsx` (etiquetas `<source>` y `poster`). Para optimizarlo con ffmpeg:

```bash
ffmpeg -i public/videoHero.mp4 -c:v libx264 -preset slow -crf 27 -vf "scale=1280:720" -c:a aac -b:a 96k -movflags +faststart public/videoHero-web.mp4
ffmpeg -ss 5 -i public/videoHero.mp4 -frames:v 1 -q:v 3 public/videoHero-poster.jpg
```

---

## Despliegue en Vercel

### Opción A — Desde el panel de Vercel

1. Sube el proyecto a un repositorio de GitHub, GitLab o Bitbucket.
2. En [vercel.com](https://vercel.com), elige **Add New → Project** e importa el repositorio.
3. Vercel detecta Vite automáticamente:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Pulsa **Deploy**.

### Opción B — Con la CLI

```bash
npm install -g vercel
vercel
# Para producción:
vercel --prod
```

`vercel.json` ya incluye la configuración de build y caché de assets.

### Antes de publicar

1. Las URLs de SEO y Open Graph ya apuntan a `https://origamikids.vercel.app/`. Si publicas en otro dominio, actualízalas en `index.html`:
   ```html
   <link rel="canonical" href="https://origamikids.vercel.app/" />
   <meta property="og:url" content="https://origamikids.vercel.app/" />
   <meta property="og:image" content="https://origamikids.vercel.app/og-image.png" />
   <meta name="twitter:image" content="https://origamikids.vercel.app/og-image.png" />
   ```
2. Verifica que el número de WhatsApp sea el correcto.
3. Comprueba las fechas, precios y mensajes.
4. Ejecuta `npm run build` y revisa `npm run preview` antes de desplegar.

> `public/og-image.png` se puede regenerar desde `public/og-image.svg` con cualquier editor de SVG o herramienta de conversión.

---

## Accesibilidad y SEO

- Un solo `<h1>`, jerarquía de encabezados y landmarks (`header`, `main`, `nav`, `footer`).
- Enlace “Saltar al contenido”.
- Navegación por teclado con `focus-visible` visible.
- Menú móvil con `aria-expanded`, `aria-controls`, cierre con `Escape` y al elegir un enlace.
- Ilustraciones SVG con `role="img"` y `aria-label`; elementos decorativos con `aria-hidden`.
- Contraste revisado para textos y botones sobre fondos claros y oscuros.
- `prefers-reduced-motion`: desactiva animaciones y transiciones, y evita el autoplay del video.
- Metadatos de título, descripción, Open Graph, Twitter Card, favicon y `theme-color`.
- El video tiene `aria-label`, controles nativos y poster; las ilustraciones SVG usan `role="img"` o `aria-hidden` según corresponda.

## Rendimiento

- Solo React, React DOM y lucide-react como dependencias de producción.
- Sin librerías de animación: las apariciones usan `IntersectionObserver` + CSS.
- Sin fuentes ni imágenes de terceros más allá de Google Fonts.
- Video local optimizado (~2.6 MB) con poster de ~90 KB y `preload="metadata"`.
- CSS y JS minificados por Vite; assets con hash y caché inmutable en Vercel.
- Animaciones limitadas a `transform` y `opacity` para evitar repintados costosos.

---

## Notas

- El proyecto no incluye backend, base de datos ni envío de correos.
- No se muestra dirección física ni disponibilidad de cupos, tal como se solicitó.
- Las ilustraciones de origami son originales y forman parte del código del proyecto.
