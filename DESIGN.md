# Design System — Octavio Torres (`octa022.github.io`)

Sistema de diseño base del portafolio y CV web de **Octavio Torres**, construido con HTML semántico, Vanilla CSS y JavaScript. Define los tokens, tipografía, superficies, componentes y reglas de accesibilidad que mantienen consistencia entre el diseño en Stitch y el código fuente (`index.html` y `css/resume.css`).

---

## 1. Dirección Estética

- **Identidad:** Técnica, limpia y moderna, orientada a ingeniería de software Full Stack e IA.
- **Tema predeterminado:** **Dark Mode** (`#0a0c16`) con soporte completo para **Light Mode** (`[data-theme="light"]`).
- **Acento principal:** Degradado de **Azul Neón (`#2979ff`)** a **Violeta Eléctrico (`#8b5cf6`)**, usado con moderación en el nombre del Hero, subrayados de títulos, botón primario y resplandores suaves en hover.
- **Elevación:** Superficies oscuras planas separadas por contraste tonal y bordes sutiles de `1px` (`rgba(255, 255, 255, 0.08)`), evitando sombras pesadas innecesarias.

---

## 2. Sistema de Color

### Modo Oscuro (Predeterminado)

| Token CSS | Valor | Uso |
| :--- | :--- | :--- |
| `--bg-primary` | `#0a0c16` | Fondo principal de la página |
| `--bg-secondary` | `#111424` | Superficie de tarjetas y footer |
| `--bg-tertiary` | `#191c33` | Botón secundario, chips de empresa y tags de habilidades |
| `--bg-glass` | `rgba(17, 20, 36, 0.75)` | Navbar fija con `backdrop-filter: blur(12px)` |
| `--text-primary` | `#f8fafc` | Títulos, encabezados y texto de alto énfasis |
| `--text-secondary` | `#94a3b8` | Párrafos, enlaces inactivos y descripciones |
| `--text-muted` | `#8295ac` | Metadatos, ubicación, fechas secundarias y footer |
| `--color-accent` | `#2979ff` | Acento primario, enlaces, badges y timeline |
| `--color-secondary` | `#8b5cf6` | Acento secundario, degradados e iconos de certificados |
| `--color-accent-glow` | `rgba(41, 121, 255, 0.15)` | Fondo translúcido de badges e iconos primarios |
| `--border-color` | `rgba(255, 255, 255, 0.08)` | Borde estándar de tarjetas, botones y separadores |
| `--border-glow` | `rgba(41, 121, 255, 0.2)` | Borde iluminado en hover y elementos destacados |

### Modo Claro (`[data-theme="light"]`)

| Token CSS | Valor | Uso |
| :--- | :--- | :--- |
| `--bg-primary` | `#f8fafc` | Fondo principal |
| `--bg-secondary` | `#ffffff` | Tarjetas y footer |
| `--bg-tertiary` | `#f1f5f9` | Chips, tags y botón secundario |
| `--bg-glass` | `rgba(255, 255, 255, 0.8)` | Navbar fija |
| `--text-primary` | `#0f172a` | Títulos y texto principal |
| `--text-secondary` | `#475569` | Cuerpo y enlaces inactivos |
| `--text-muted` | `#4b5563` | Metadatos y pies de tarjeta |
| `--color-accent` | `#2563eb` | Acento primario |
| `--color-secondary` | `#7c3aed` | Acento secundario |
| `--border-color` | `rgba(0, 0, 0, 0.08)` | Borde estándar |

### Acentos Semánticos por Categoría (Habilidades)

- **Frontend & Móvil:** `#2979ff` (Azul)
- **Backend & Bases de Datos:** `#8b5cf6` (Violeta)
- **Arquitectura & Herramientas:** `#10b981` (Esmeralda)
- **Inteligencia Artificial:** `#f59e0b` (Ámbar)
- **Diseño:** `#ec4899` (Rosa)
- **Idiomas & Habilidades Blandas:** `#06b6d4` (Cian)

---

## 3. Tipografía

- **Display / Títulos / Botones (`--font-title`):** `Outfit`, `-apple-system, sans-serif` (pesos `400`, `500`, `600`, `700`, `800`).
- **Cuerpo / UI (`--font-body`):** `Inter`, `-apple-system, sans-serif` (pesos `300`, `400`, `500`, `600`, `700`).

| Nivel | Fuente | Tamaño | Peso | Line-height / Detalles |
| :--- | :--- | :--- | :--- | :--- |
| Hero H1 | `Outfit` | `4rem` (`3rem` en ≤992px) | `800` | `1.2`, `letter-spacing: -1px` |
| Hero Subtitle | `Outfit` | `1.75rem` | `700` | Cursor parpadeante en `--color-accent` |
| Section Title (H2) | `Outfit` | `2.5rem` | `700` | Subrayado degradado de `60px × 4px` |
| Section Tagline | `Inter` | `0.85rem` | `600` | Mayúsculas, `letter-spacing: 2px`, `--color-accent` |
| Card Title (H3) | `Outfit` | `1.3rem` – `1.4rem` | `700` | `1.2` |
| Body Copy | `Inter` | `1rem` (`1.15rem` en Hero) | `400` | `1.6` – `1.8` |
| Badges / Tags | `Inter` / `Outfit` | `0.8rem` – `0.85rem` | `500` – `700` | Compacto |

---

## 4. Layout, Espaciado y Breakpoints

- **Contenedor principal:** `max-width: 1200px`, centrado, padding horizontal `1.5rem`.
- **Secciones:** `padding: 80px 0`, encabezado de sección con `margin-bottom: 50px`.
- **Grid Gaps:** `2rem` (`32px`) en grillas principales (Hero, Habilidades, Educación), `1.5rem` (`24px`) en Certificaciones.
- **Radios de borde:**
  - Tarjetas: `12px` (`--border-radius`)
  - Botones: `8px`
  - Tags de habilidades: `6px`
  - Badges de disponibilidad y botones sociales: `50px` / `50%` (pill / circular)
- **Breakpoints responsivos:**
  - `≤ 992px`: Hero a 1 columna (tarjeta de perfil arriba con `order: -1`), texto centrado, Educación a 1 columna.
  - `≤ 768px`: Menú móvil desplegable full-height con glassmorphism, timeline compactado (`padding-left: 40px`), footer apilado.

---

## 5. Componentes Base

- **Navbar fija (`70px`, `60px` al hacer scroll):** Glassmorphism (`blur(12px)`), logo `Octavio.Torres` con punto azul, enlaces con subrayado animado en hover y botón circular de cambio de tema (`40×40px`).
- **Tarjeta interactiva (`.card-glow`):** Fondo `--bg-secondary`, borde `1px`, radio `12px`, padding `2rem`. En hover: `translateY(-5px)`, borde `--border-glow`, `--shadow-glow` y velo degradado sutil al `5%`.
- **Botón primario (`.btn-primary`):** Degradado `135deg` de `--color-accent` a `--color-secondary`, texto blanco, glow en hover.
- **Botón secundario (`.btn-secondary`):** Fondo `--bg-tertiary`, borde sutil, texto `--text-primary`; en hover cambia borde y texto a `--color-accent`.
- **Tarjeta de perfil (Hero):** `320×420px`, halo degradado posterior (`blur(15px)`), fotografía al 70% superior con transición suave de escala/saturación y bloque inferior con nombre, ubicación (`UTC-4`) y teléfono.
- **Timeline de Experiencia:** Contenedor `max-width: 900px`, riel vertical izquierdo de `2px` con degradado desde `--color-accent`, nodo circular hueco de `24px` con borde `4px` azul brillante, fecha en mayúsculas arriba de cada tarjeta y chip de empresa en `--bg-tertiary`.
- **Certificaciones:** Tarjetas horizontales compactas (`padding: 1.25rem`) con ícono de medalla en `--color-secondary`.

---

## 6. Accesibilidad y Movimiento

- Enlace `.skip-link` visible al recibir foco por teclado para saltar directo a `#main-content`.
- Enfoque visible en teclado (`:focus-visible` con `outline: 2px solid var(--color-accent)` y `scroll-margin-top: 80px`).
- Respeto estricto a `@media (prefers-reduced-motion: reduce)` desactivando animaciones y transiciones largas.
- Contraste mínimo WCAG AA en textos sobre `#0a0c16` y `#111424`.

---

## 7. Componentes v2 Implementados en Astro (`feat/rediseno`)

Implementados en `src/styles/global.css` y `src/components/*.astro` respetando esta paleta y tipografía:

- **Navbar con `ES | EN` y QuickNav lateral:** Switch de idioma estático (`/` y `/en/`) y dock flotante derecho visible en pantallas `≥ 1460px` sin solapar el contenido principal.
- **Hero Atmosférico + Action Dock:** Aurora radial sutil azul-violeta, frase dinámica de posicionamiento, 3 micro-pilares y dock compacto con botón primario `Descargar CV (PDF)`, `Contactar` y redes sociales.
- **Tira de KPIs:** 3 métricas (`+8`, `4`, `100%`) con conteo animado al entrar en vista.
- **Proyectos / Casos Destacados (`Projects.astro`):** Componente maquetado y listo bajo la bandera `features.showProjects` (actualmente `false` hasta completar capturas y enlaces reales).
- **Timeline con rama Git animada (`Timeline.astro`):** Trazo SVG principal azul + bifurcación curva violeta (`En paralelo · feature/freelance`) dibujados al hacer scroll, chips de stack por puesto y botón plegable para trayectoria previa (`2012–2017`).
- **Skills jerarquizadas (`Skills.astro`):** Bloque superior `Core Stack` (8 tecnologías) + 4 acordeones accesibles (`<details>`).
- **Certificaciones compactas (`Certifications.astro`):** 3 visibles inicialmente + botón `Ver todas las certificaciones (8)`.
- **Sección de Contacto (`Contact.astro`):** Cierre editorial sin formulario con correo clicable, botón `COPIAR` con feedback visual, enlaces y botón volver arriba (`↑`).
