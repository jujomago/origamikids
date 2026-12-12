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
- Animaciones con CSS, `IntersectionObserver` y `requestAnimationFrame` (sin librerías)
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
│  ├─ otroog.jpg                 # Póster actual en alta resolución (2720×1530)
│  ├─ otroog-1200x630.jpg        # Imagen actual para Open Graph
│  ├─ og-image2.jpg              # Póster anterior (respaldo)
│  ├─ og-image2-1200x630.jpg     # Versión OG anterior (respaldo)
│  ├─ bgm-origami.mp3         # Música ambiental opcional (se activa a mano)
│  ├─ videoHero.mp4           # Video original (no se sirve en la página)
│  ├─ videoHero-web.mp4       # Versión optimizada usada en el hero
│  ├─ videoHero-poster.jpg    # Poster que se muestra mientras carga el video
│  ├─ robots.txt
│  └─ sitemap.xml             # Sitemap con la URL pública del taller
├─ src/
│  ├─ components/
│  │  ├─ art/
│  │  │  └─ Figures.jsx        # Ilustraciones SVG: grulla, rana, mariposa, zorro...
│  │  ├─ ui/
│  │  │  ├─ Logo.jsx
│  │  │  ├─ PaperShapes.jsx    # Figuras geométricas + paralaje al hacer scroll
│  │  │  ├─ Reveal.jsx         # Animación de aparición con IntersectionObserver
│  │  │  └─ SectionHeading.jsx
│  │  ├─ AreaMap.jsx           # Mapa de la zona con tiles de OpenStreetMap
│  │  ├─ BackgroundAudio.jsx   # Reproductor de música ambiental
│  │  ├─ FlightPlane.jsx       # Avión de papel que vuela por toda la página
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
│  │  ├─ analytics.js          # Google Analytics 4 y eventos
│  │  ├─ location.js           # Zona del taller y enlaces a Google Maps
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

### Paleta y tipografías

- Paleta, sombras, radios y animaciones: `tailwind.config.js`.
- Estilos base, cuadrícula de papel, botones y utilidades: `src/index.css`.
- Tipografías de Google Fonts: `index.html`
  - **Baloo 2** (títulos)
  - **Manrope** (texto)
  - **Caveat** (detalles escritos a mano)

| Color    | Hex       | Uso                                        |
| -------- | --------- | ------------------------------------------ |
| Papel    | `#FFFFFF` | Fondo general                              |
| Tinta    | `#122033` | Textos y bordes                            |
| Sol      | `#FFC21F` | CTA principal y resaltado «Origami!»       |
| Coral    | `#FF3B63` | Acentos pequeños                           |
| Hoja     | `#2F9E5B` | WhatsApp, precios y detalles naturales     |
| Cielo    | `#1F5FA8` | Líneas de la cuadrícula y acentos          |
| Uva      | `#7B5AE0` | Detalles decorativos                       |

El fondo es blanco con una cuadrícula fina azul (26 px) y una cuadrícula mayor (130 px), simulando una hoja de papel. Encima hay un grano muy sutil generado con SVG.

### Geometría de papel y paralaje

- Las figuras (triángulos, cuadrados, rombos y triángulos lavanda) viven en `src/components/ui/PaperShapes.jsx`.
- `ParallaxShape` las desplaza y gira levemente con el scroll. Todas comparten un único listener y un único `requestAnimationFrame` para no castigar el rendimiento.
- El hero usa las cuatro figuras; «¿Qué aprenderán?» y «Precios» reutilizan algunas en los márgenes (visibles desde 1280 px).
- Con `prefers-reduced-motion` las figuras se quedan quietas.

### Avión de papel animado

`src/components/FlightPlane.jsx` dibuja un dardo de origami amarillo que cruza la pantalla de izquierda a derecha de forma autónoma (sin depender del scroll). Vuela en un ciclo de 17 s con una trayectoria ondulada y rota siguiendo la dirección del movimiento. Es decorativo (`aria-hidden`), no bloquea clics y se oculta con `prefers-reduced-motion`.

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

### Música ambiental

`src/components/BackgroundAudio.jsx` reproduce `public/bgm-origami.mp3` en bucle al 24 % de volumen:

- El navegador puede bloquear el autoplay; en ese caso la música empieza con la primera interacción de la persona.
- El botón flotante «Música / Música off» permite silenciarla o volver a activarla.
- Si alguien activa el sonido del video del hero, la música se pausa sola y se reanuda al silenciarlo.

### Google Analytics

La analítica se carga de forma directa (sin banner) porque el público es local. Solo se activa si existe la variable `VITE_GA_ID`:

1. Crea una propiedad **GA4** en [analytics.google.com](https://analytics.google.com) y un flujo de datos web para `https://origamikids.vercel.app`.
2. Copia el **ID de medición** (`G-XXXXXXXXXX`).
3. En local, crea `.env.local` con:
   ```bash
   VITE_GA_ID=G-XXXXXXXXXX
   ```
4. En Vercel, agrega `VITE_GA_ID` en **Settings → Environment Variables** (producción) y vuelve a desplegar.

Eventos personalizados que envía la página:

| Evento           | Parámetros                          | Cuándo se dispara                          |
| ---------------- | ----------------------------------- | ------------------------------------------ |
| `whatsapp_click` | `placement`, `plan`                 | Clic en cualquier enlace a WhatsApp        |
| `cta_click`      | `placement`, `target`               | Clic en CTAs internos (hero, navbar)       |
| `maps_click`     | `placement`                         | Clic en «Ver zona en Google Maps»          |

Para verlos como conversiones, marca `whatsapp_click` como evento clave en GA4 → Administrar → Eventos. Si quieres usarlos en informes, regístralos como dimensiones personalizadas.

> Si en el futuro la página empieza a recibir público de la UE o se usan anuncios internacionales, conviene añadir un banner de consentimiento y cargar GA solo tras la aceptación.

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
   <meta property="og:image" content="https://origamikids.vercel.app/otroog-1200x630.jpg" />
   <meta name="twitter:image" content="https://origamikids.vercel.app/otroog-1200x630.jpg" />
   ```
2. Verifica que el número de WhatsApp sea el correcto.
3. Comprueba las fechas, precios y mensajes.
4. Ejecuta `npm run build` y revisa `npm run preview` antes de desplegar.

> `public/otroog-1200x630.jpg` es la imagen que se comparte en WhatsApp y redes. Se genera desde el póster raster `public/otroog.jpg` (2720×1530). No conviene convertirla a SVG: al ser una ilustración raster, la vectorización automática pierde detalle, y las vistas previas de WhatsApp/Facebook no admiten SVG. Para regenerarla:
>
> ```bash
> ffmpeg -y -i public/otroog.jpg -vf "scale=1200:-1:flags=lanczos,crop=1200:630:0:45" -frames:v 1 -q:v 2 public/otroog-1200x630.jpg
> ```
>
> El recorte quita solo una franja del borde superior para pasar de 16:9 a 1.91:1; el texto y las figuras se conservan. El antiguo `public/og-image.svg` (diseño vectorial hecho a mano) y su export `og-image.png` se conservan como respaldo.

---

## Accesibilidad y SEO

- Un solo `<h1>`, jerarquía de encabezados y landmarks (`header`, `main`, `nav`, `footer`).
- Enlace “Saltar al contenido”.
- Navegación por teclado con `focus-visible` visible.
- Menú móvil con `aria-expanded`, `aria-controls`, cierre con `Escape` y al elegir un enlace.
- Ilustraciones SVG con `role="img"` y `aria-label`; elementos decorativos con `aria-hidden`.
- Contraste revisado para textos y botones sobre fondos claros y oscuros.
- `prefers-reduced-motion`: desactiva animaciones y transiciones, el paralaje, el avión de papel y el autoplay del video.
- El avión y las figuras geométricas son `aria-hidden` y no interfieren con el foco ni con los clics.
- Título (55 caracteres) y descripción (156) con «Tarija» en español; Open Graph y Twitter Card replican el título y adaptan la descripción.
- `canonical`, `robots`, `geo.region` (BO-T), `geo.placename`, `geo.position` y `ICBM` para SEO local.
- Datos estructurados JSON-LD de tipo `Event` con fechas, ubicación, edades y las dos opciones de precio.
- `public/sitemap.xml` referenciado desde `public/robots.txt`.
- Los 9 tiles del mapa usan `alt=""` a propósito: son decorativos y el contenedor ya expone `role="img"` con un `aria-label` descriptivo.
- El video tiene `aria-label`, controles nativos y poster; las ilustraciones SVG usan `role="img"` o `aria-hidden` según corresponda.

## Rendimiento

- Solo React, React DOM y lucide-react como dependencias de producción.
- Sin librerías de animación: las apariciones usan `IntersectionObserver` + CSS.
- El paralaje comparte un único listener de scroll y un solo `requestAnimationFrame` entre todas las figuras.
- Sin fuentes ni imágenes de terceros más allá de Google Fonts.
- Video local optimizado (~2.6 MB) con poster de ~90 KB y `preload="metadata"`.
- CSS y JS minificados por Vite; assets con hash y caché inmutable en Vercel.
- Animaciones limitadas a `transform` y `opacity` para evitar repintados costosos.

---

## Notas

- El proyecto no incluye backend, base de datos ni envío de correos.
- Se muestra la zona del taller (Barrio Juan XXIII, Tarija) y un mapa aproximado; la ubicación exacta se comparte por WhatsApp al confirmar la inscripción.
- No se muestra disponibilidad de cupos.
- Las ilustraciones de origami son originales y forman parte del código del proyecto.
