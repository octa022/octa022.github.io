document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. TEMA OSCURO / CLARO (DARK/LIGHT MODE)
  // ==========================================
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  // Cargar preferencia guardada o detectar del sistema
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
  } else if (systemPrefersDark) {
    body.setAttribute('data-theme', 'dark');
  } else {
    body.setAttribute('data-theme', 'light');
  }

  // Event Listener para alternar el tema
  themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // ==========================================
  // 2. MENÚ MÓVIL (NAVBAR TOGGLE)
  // ==========================================
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Cerrar menú al hacer clic en un enlace
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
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
  if (window.matchMedia('(pointer: fine)').matches) {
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
            // Estilo extra para el enlace activo
            link.style.color = 'var(--text-primary)';
          } else {
            link.classList.remove('active-link');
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
      this.txt = '';
      this.wordIndex = 0;
      this.wait = parseInt(wait, 10);
      this.type();
      this.isDeleting = false;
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
  if (typewriterElement) {
    const words = JSON.parse(typewriterElement.getAttribute('data-words'));
    new TypeWriter(typewriterElement, words, 2000);
  }

});
