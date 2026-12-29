// Inicialización interactiva del portafolio
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initTheme(): void {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('portfolio-theme');

  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  }

  toggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });
}

function initNavigation(): void {
  const navbar = document.getElementById('mainNav');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link');

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 40) {
        navbar?.classList.add('scrolled');
      } else {
        navbar?.classList.remove('scrolled');
      }
    },
    { passive: true }
  );

  navToggle?.addEventListener('click', () => {
    const isOpen = navMenu?.classList.toggle('open') ?? false;
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu?.classList.remove('open');
      navToggle?.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });
}

function initCursorGlow(): void {
  if (prefersReducedMotion) return;
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;

  window.addEventListener(
    'mousemove',
    (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    },
    { passive: true }
  );
}

function initDynamicWord(): void {
  if (prefersReducedMotion) return;
  const target = document.getElementById('hero-dynamic-word');
  if (!target) return;

  let words: string[] = [];
  try {
    words = JSON.parse(target.dataset.words || '[]');
  } catch {
    return;
  }
  if (words.length < 2) return;

  let idx = 0;
  window.setInterval(() => {
    idx = (idx + 1) % words.length;
    target.style.opacity = '0';
    window.setTimeout(() => {
      target.textContent = words[idx];
      target.style.opacity = '1';
    }, 240);
  }, 3000);
}

function initScrollRevealAndKpis(): void {
  const animated = document.querySelectorAll<HTMLElement>('.scroll-anim');

  if (prefersReducedMotion) {
    animated.forEach((el) => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('active');

        if (entry.target.classList.contains('kpi-strip')) {
          animateKpis(entry.target);
        }

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  animated.forEach((el) => observer.observe(el));
}

function animateKpis(container: Element): void {
  const values = container.querySelectorAll<HTMLElement>('[data-kpi-target]');
  values.forEach((el) => {
    const target = Number(el.dataset.kpiTarget);
    if (!Number.isFinite(target)) return;
    const prefix = el.dataset.kpiPrefix ?? '';
    const suffix = el.dataset.kpiSuffix ?? '';
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  });
}

function initGitTimeline(): void {
  const graph = document.getElementById('timelineGraph');
  const svg = document.getElementById('timelineSvg');
  const trackMain = document.getElementById('timelineTrackMain') as SVGPathElement | null;
  const trackBranch = document.getElementById('timelineTrackBranch') as SVGPathElement | null;
  const mainPath = document.getElementById('timelinePathMain') as SVGPathElement | null;
  const branchPath = document.getElementById('timelinePathBranch') as SVGPathElement | null;
  if (!graph || !svg || !mainPath || !branchPath) return;

  const items = Array.from(graph.querySelectorAll<HTMLElement>('.timeline-item'));
  if (items.length === 0) return;

  let mainLen = 0;
  let branchLen = 0;
  let firstY = 0;
  let lastY = 1;
  let forkY = 0;
  let mergeY = 1;
  let dotYs: number[] = [];

  const drawPaths = () => {
    const graphRect = graph.getBoundingClientRect();
    const isMobile = window.innerWidth <= 768;

    const dotCoords = items.map((item) => {
      const dot = item.querySelector<HTMLElement>('.timeline-dot');
      const card = item.querySelector<HTMLElement>('.card-glow');
      if (!dot) return { x: 28, y: 28, bottomY: 120, parallel: false };
      const r = dot.getBoundingClientRect();
      const c = card?.getBoundingClientRect();
      return {
        x: Math.round((r.left - graphRect.left + r.width / 2) * 10) / 10,
        y: Math.round((r.top - graphRect.top + r.height / 2) * 10) / 10,
        bottomY: c ? Math.round((c.bottom - graphRect.top) * 10) / 10 : r.bottom - graphRect.top,
        parallel: item.dataset.branch === 'parallel',
      };
    });

    dotYs = dotCoords.map((d) => d.y);

    const mainDots = dotCoords.filter((d) => !d.parallel);
    const parallelDot = dotCoords.find((d) => d.parallel);

    let mainD = '';
    if (mainDots.length >= 2) {
      const first = mainDots[0];
      const last = mainDots[mainDots.length - 1];
      firstY = first.y;
      lastY = last.y;
      mainD = `M ${first.x} ${first.y} L ${first.x} ${last.y}`;
    }

    let branchD = '';
    if (parallelDot && mainDots.length >= 2 && !isMobile) {
      const start = mainDots[0];
      const rejoin = mainDots[1];
      forkY = Math.max(start.y + 28, parallelDot.y - 54);
      const straightEndY = Math.max(parallelDot.y + 24, Math.min(parallelDot.bottomY - 20, rejoin.y - 46));
      mergeY = Math.min(straightEndY + 40, rejoin.y - 14);

      branchD = [
        `M ${start.x} ${forkY}`,
        `C ${start.x} ${forkY + 28}, ${parallelDot.x} ${parallelDot.y - 28}, ${parallelDot.x} ${parallelDot.y}`,
        `L ${parallelDot.x} ${straightEndY}`,
        `C ${parallelDot.x} ${straightEndY + 22}, ${start.x} ${mergeY - 22}, ${start.x} ${mergeY}`,
      ].join(' ');
    }

    mainPath.setAttribute('d', mainD);
    branchPath.setAttribute('d', branchD);
    trackMain?.setAttribute('d', mainD);
    trackBranch?.setAttribute('d', branchD);

    mainLen = mainPath.getTotalLength();
    branchLen = branchPath.getTotalLength();

    if (prefersReducedMotion) {
      mainPath.style.strokeDasharray = 'none';
      mainPath.style.strokeDashoffset = '0';
      branchPath.style.strokeDasharray = 'none';
      branchPath.style.strokeDashoffset = '0';
      items.forEach((item) => item.classList.add('dot-lit'));
    } else {
      mainPath.style.strokeDasharray = `${mainLen}`;
      branchPath.style.strokeDasharray = `${branchLen}`;
      updateScrollDraw();
    }
  };

  const updateScrollDraw = () => {
    if (prefersReducedMotion) return;
    const rect = graph.getBoundingClientRect();
    const viewH = window.innerHeight;
    const triggerY = viewH * 0.68 - rect.top;
    const span = Math.max(lastY - firstY, 1);
    const progress = Math.min(Math.max((triggerY - firstY) / span, 0), 1);
    const drawnY = firstY + span * progress;

    mainPath.style.strokeDashoffset = `${mainLen * (1 - progress)}`;

    if (branchLen > 0) {
      const branchSpan = Math.max(mergeY - forkY, 1);
      const branchProgress = Math.min(Math.max((drawnY - forkY) / branchSpan, 0), 1);
      branchPath.style.strokeDashoffset = `${branchLen * (1 - branchProgress)}`;
    }

    items.forEach((item, idx) => {
      const isLit = drawnY >= (dotYs[idx] ?? 0) - 6;
      item.classList.toggle('dot-lit', isLit);
    });
  };

  drawPaths();

  if ('fonts' in document) {
    document.fonts.ready.then(drawPaths);
  }

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(drawPaths);
    ro.observe(graph);
  }

  window.addEventListener('resize', drawPaths, { passive: true });
  window.addEventListener('scroll', updateScrollDraw, { passive: true });
}

function initProgressiveToggles(): void {
  const priorBtn = document.getElementById('priorToggle');
  const priorPanel = document.getElementById('priorEngineeringPanel');
  priorBtn?.addEventListener('click', () => {
    if (!priorPanel) return;
    const isHidden = priorPanel.hasAttribute('hidden');
    if (isHidden) {
      priorPanel.removeAttribute('hidden');
      priorBtn.setAttribute('aria-expanded', 'true');
      const label = priorBtn.dataset.labelHide;
      const span = priorBtn.querySelector('span');
      if (span && label) span.textContent = label;
    } else {
      priorPanel.setAttribute('hidden', '');
      priorBtn.setAttribute('aria-expanded', 'false');
      const label = priorBtn.dataset.labelShow;
      const span = priorBtn.querySelector('span');
      if (span && label) span.textContent = label;
    }
  });

  const certBtn = document.getElementById('certToggle');
  const extraCerts = document.querySelectorAll<HTMLElement>('#certGrid .cert-card.is-extra');
  certBtn?.addEventListener('click', () => {
    const expanded = certBtn.getAttribute('aria-expanded') === 'true';
    const next = !expanded;
    certBtn.setAttribute('aria-expanded', String(next));
    extraCerts.forEach((card) => {
      if (next) {
        card.removeAttribute('hidden');
      } else {
        card.setAttribute('hidden', '');
      }
    });
    const span = certBtn.querySelector('span');
    const label = next ? certBtn.dataset.labelHide : certBtn.dataset.labelShow;
    if (span && label) span.textContent = label;
  });
}

function initCopyEmail(): void {
  const btn = document.getElementById('copyEmailBtn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const email = btn.dataset.email ?? '';
    const copyLabel = btn.dataset.copyLabel ?? 'COPIAR';
    const copiedLabel = btn.dataset.copiedLabel ?? '¡COPIADO!';
    const span = btn.querySelector('span');

    try {
      await navigator.clipboard.writeText(email);
      btn.classList.add('copied');
      if (span) span.textContent = copiedLabel;

      window.setTimeout(() => {
        btn.classList.remove('copied');
        if (span) span.textContent = copyLabel;
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

function initScrollSpy(): void {
  const quickLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-quick-target]'));
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-link'));
  const sectionIds = ['about', 'projects', 'experience', 'skills', 'education', 'contact'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));

  const updateActive = () => {
    const offset = window.scrollY + 180;
    let activeId = sections[0]?.id ?? 'about';

    for (const sec of sections) {
      if (sec.offsetTop <= offset) {
        activeId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });

    quickLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.quickTarget === activeId);
    });
  };

  updateActive();
  window.addEventListener('scroll', updateActive, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initCursorGlow();
  initDynamicWord();
  initScrollRevealAndKpis();
  initGitTimeline();
  initProgressiveToggles();
  initCopyEmail();
  initScrollSpy();
});
