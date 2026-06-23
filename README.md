# Portafolio Personal - Octavio Torres

Este repositorio contiene el código fuente de mi sitio web de portafolio y currículum (CV) personal, alojado en GitHub Pages en [octa022.github.io](https://octa022.github.io/).

El sitio ha sido completamente rediseñado y modernizado en **junio de 2026** para ofrecer una experiencia estética premium, interactiva y ultra rápida.

---

## 🎨 Características del Diseño

*   **Dark-First & Glow:** Estética oscura predeterminada con sutiles efectos de brillo neón en contornos y tarjetas interactivas.
*   **Modo Claro / Oscuro:** Alternador de tema funcional ubicado en el menú superior con almacenamiento de preferencia local (`localStorage`).
*   **Efecto Cursor Glow:** Un sutil gradiente radial sigue el puntero del mouse en pantallas de escritorio para aportar dinamismo.
*   **Efecto Máquina de Escribir:** Animación nativa sobre el subtítulo de la presentación para alternar dinámicamente los roles profesionales.
*   **Animaciones de Scroll:** Los elementos de la trayectoria y habilidades se deslizan con suavidad al entrar en el campo de visión del usuario mediante `IntersectionObserver`.
*   **Navegación Inteligente (ScrollSpy):** El menú superior flotante tiene efecto esmerilado (*glassmorphism*) y detecta automáticamente en qué sección te encuentras para resaltarla.

---

## 🛠️ Tecnologías y Rendimiento

Para maximizar la velocidad y simplificar el mantenimiento, se eliminaron todas las dependencias pesadas:
*   **Sin jQuery:** Toda la interactividad está construida en **Vanilla JavaScript** (ES6+).
*   **Sin Bootstrap:** Estilos construidos a medida con **Vanilla CSS** utilizando variables de CSS, Flexbox y CSS Grid.
*   **Iconografía:** FontAwesome cargado de forma optimizada mediante CDN.
*   **Tipografía:** Fuentes premium `Outfit` e `Inter` provistas por Google Fonts.

---

## 📁 Estructura del Proyecto

```
├── css/
│   └── resume.css         # Hoja de estilos con variables de diseño, temas y animaciones
├── js/
│   └── resume.js          # Lógica en JS nativo (ScrollSpy, temas, typewriter, cursor glow)
├── img/
│   └── octa.jpeg          # Fotografía de perfil profesional
├── index.html             # Estructura del sitio y contenido del currículum (junio 2026)
├── LICENSE                # Licencia MIT del proyecto
└── README.md              # Documentación del portafolio
```

---

## 🚀 Uso Local y Despliegue

### Previsualización Local
Dado que el proyecto utiliza módulos estándar y archivos estáticos, puedes abrir `index.html` directamente en tu navegador o levantar un servidor web local liviano. Por ejemplo:

```bash
# Usando Python (cualquier versión 3)
python3 -m http.server 8080
```
Luego navega a `http://localhost:8080`.

### Despliegue en GitHub Pages
Los cambios en la rama `master` se publican automáticamente en GitHub Pages.
