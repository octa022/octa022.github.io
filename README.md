# Portafolio Personal — Octavio Torres

Código fuente del portafolio y CV web de **Octavio Torres** ([octa022.github.io](https://octa022.github.io/)), construido con **Astro**, **TypeScript** y **CSS modular** para desplegarse como sitio estático en GitHub Pages.

---

## Características principales

- **Bilingüe estático (`ES` / `EN`):** rutas independientes `/` y `/en/` con etiquetas `hreflang`, `canonical`, Open Graph bilingüe y datos estructurados JSON-LD (`ProfilePage` + `Person`).
- **Tema Oscuro / Claro sin parpadeo:** estética dark-first (`#0a0c16` + azul `#2979ff` y violeta `#8b5cf6`) con preferencia persistida en `localStorage`.
- **Rendimiento optimizado:** generación 100% estática, iconos SVG inline (sin CDN externos), foto del Hero convertida automáticamente a WebP (`fetchpriority="high"`) y ~2.4 kB gzip de JS cliente.
- **Timeline con rama Git animada:** trazado SVG sincronizado al scroll que representa visualmente roles en paralelo (`feature/freelance`) y se adapta a móvil automáticamente.
- **Divulgación progresiva y accesibilidad:** bloque *Core Stack* + acordeones de habilidades, trayectoria previa (2012–2017) y certificaciones plegables, contacto con botón `COPIAR`, WhatsApp, enlace al CV en PDF, `skip-link`, `:focus-visible` y soporte `prefers-reduced-motion`.

---

## Estructura del proyecto

```text
├── .github/workflows/deploy.yml   # Despliegue automático a GitHub Pages
├── public/                        # Assets estáticos (favicon, OG image, robots.txt, sitemap.xml)
├── src/
│   ├── assets/                    # Imágenes procesadas por Astro (WebP)
│   ├── components/                # Componentes modulares (.astro) e iconos SVG inline
│   ├── data/                      # Datos tipados por idioma (cv.es.ts, cv.en.ts, types.ts)
│   ├── layouts/                   # BaseLayout.astro (SEO, JSON-LD y tema inicial)
│   ├── pages/                     # Rutas / (ES) y /en/ (EN)
│   ├── scripts/                   # Interactividad cliente en TypeScript (portfolio.ts)
│   └── styles/                    # Sistema de diseño y variables CSS (global.css)
├── DESIGN.md                      # Documentación del sistema de diseño
└── astro.config.mjs               # Configuración de Astro e i18n
```

---

## Desarrollo local

Requisitos: **Node.js 20+** y **npm**.

```bash
# Instalar dependencias
npm install

# Levantar servidor de desarrollo (http://localhost:4321)
npm run dev

# Compilar sitio estático en dist/
npm run build

# Previsualizar el build de producción
npm run preview
```

---

## Despliegue en GitHub Pages

El proyecto incluye [.github/workflows/deploy.yml](.github/workflows/deploy.yml) usando `withastro/action`. En la configuración del repositorio (**Settings → Pages → Build and deployment**), selecciona **GitHub Actions** como fuente para publicar automáticamente al actualizar la rama `dev`.
