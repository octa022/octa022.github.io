document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. TEMA OSCURO / CLARO (DARK/LIGHT MODE)
  // ==========================================
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  // Cargar preferencia guardada o detectar del sistema
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let defaultTheme = 'dark';

  if (savedTheme) {
    defaultTheme = savedTheme;
  } else if (systemPrefersDark) {
    defaultTheme = 'dark';
  } else {
    defaultTheme = 'light';
  }
  
  body.setAttribute('data-theme', defaultTheme);
  themeToggle.setAttribute('aria-label', defaultTheme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');

  // Event Listener para alternar el tema
  themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.setAttribute('aria-label', newTheme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
  });

  // ==========================================
  // 2. MENÚ MÓVIL (NAVBAR TOGGLE)
  // ==========================================
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Inicializar estados aria
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Abrir menú');

  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cerrar menú al hacer clic en un enlace
  const closeNavMenu = () => {
    navToggle.classList.remove('open');
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
  };

  navLinks.forEach(link => {
    link.addEventListener('click', closeNavMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      closeNavMenu();
      navToggle.focus();
    }
  });

  // Cambiar tamaño de la barra al hacer scroll
  const navbar = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ==========================================
  // 3. EFECTO CURSOR GLOW (BRILLO DE CURSOR)
  // ==========================================
  const cursorGlow = document.getElementById('cursor-glow');

  // Solo activar en dispositivos con puntero (no táctiles)
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  } else {
    cursorGlow.style.display = 'none';
  }

  // ==========================================
  // 4. ANIMACIÓN AL HACER SCROLL (SCROLL OBSERVER)
  // ==========================================
  const animItems = document.querySelectorAll('.scroll-anim');

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Dejar de observar una vez animado
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  animItems.forEach(item => {
    scrollObserver.observe(item);
  });

  // ==========================================
  // 5. SCROLLSPY (NAVEGACIÓN ACTIVA)
  // ==========================================
  const sections = document.querySelectorAll('.section');
  const menuLinks = document.querySelectorAll('.nav-link');

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        menuLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active-link');
            link.setAttribute('aria-current', 'location');
            link.style.color = 'var(--text-primary)';
          } else {
            link.classList.remove('active-link');
            link.removeAttribute('aria-current');
            link.style.color = '';
          }
        });
      }
    });
  }, {
    threshold: 0.5,
    rootMargin: '-70px 0px -50% 0px'
  });

  sections.forEach(section => {
    activeObserver.observe(section);
  });

  // Agregar estilos CSS para active-link dinámicamente si es necesario
  const style = document.createElement('style');
  style.innerHTML = `
    .nav-link.active-link::after {
      width: 100% !important;
    }
  `;
  document.head.appendChild(style);

  // ==========================================
  // 6. EFECTO MÁQUINA DE ESCRIBIR (TYPEWRITER)
  // ==========================================
  class TypeWriter {
    constructor(txtElement, words, wait = 3000) {
      this.txtElement = txtElement;
      this.words = words;
      this.wordIndex = 0;
      this.wait = parseInt(wait, 10);
      const initialText = txtElement.textContent.trim();
      if (initialText && initialText === words[0]) {
        this.txt = initialText;
        this.isDeleting = true;
        setTimeout(() => this.type(), this.wait);
      } else {
        this.txt = '';
        this.isDeleting = false;
        this.type();
      }
    }

    type() {
      // Índice de palabra actual
      const current = this.wordIndex % this.words.length;
      // Obtener texto completo de la palabra actual
      const fullTxt = this.words[current];

      // Verificar si se está borrando
      if (this.isDeleting) {
        // Quitar caracter
        this.txt = fullTxt.substring(0, this.txt.length - 1);
      } else {
        // Agregar caracter
        this.txt = fullTxt.substring(0, this.txt.length + 1);
      }

      // Insertar texto en el elemento html
      this.txtElement.innerHTML = `${this.txt}`;

      // Velocidad de tipeo
      let typeSpeed = 100;

      if (this.isDeleting) {
        typeSpeed /= 2; // Borrado más rápido
      }

      // Si la palabra está completa
      if (!this.isDeleting && this.txt === fullTxt) {
        // Pausar al final de la palabra escrita
        typeSpeed = this.wait;
        this.isDeleting = true;
      } else if (this.isDeleting && this.txt === '') {
        this.isDeleting = false;
        // Avanzar a la siguiente palabra
        this.wordIndex++;
        // Pequeña pausa antes de volver a escribir
        typeSpeed = 500;
      }

      setTimeout(() => this.type(), typeSpeed);
    }
  }

  const typewriterElement = document.getElementById('typewriter-text');
  if (typewriterElement && !prefersReducedMotion) {
    const words = JSON.parse(typewriterElement.getAttribute('data-words'));
    new TypeWriter(typewriterElement, words, 2000);
  }

});
