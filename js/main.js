/* ============================================================
   AI-Enhanced Professional — Main JavaScript
   Scroll animations, navigation, smooth scrolling, interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initMobileNav();
  initSmoothScroll();
  initRevealAnimations();
  initWorkbenchInteraction();
});

/* ----- Sticky nav background ----- */
function initNavScroll() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const updateNav = () => {
    if (window.scrollY > 10) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  };

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav(); // initial state
}

/* ----- Mobile navigation toggle ----- */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const navLinks = links?.querySelectorAll('.nav__link');
  if (!toggle || !links) return;

  const open = () => {
    toggle.classList.add('nav__toggle--active');
    links.classList.add('nav__links--open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    toggle.classList.remove('nav__toggle--active');
    links.classList.remove('nav__links--open');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.contains('nav__links--open');
    isOpen ? close() : open();
  });

  // Close on link click
  navLinks?.forEach(link => {
    link.addEventListener('click', close);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/* ----- Smooth scroll for anchor links ----- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navHeight = document.getElementById('nav')?.offsetHeight || 64;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    });
  });
}

/* ----- Scroll-triggered reveal animations ----- */
function initRevealAnimations() {
  // If user prefers reduced motion, show everything immediately
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('reveal--visible');
    });
    return;
  }

  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          // Optionally unobserve after revealing
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1,
    }
  );

  revealElements.forEach(el => observer.observe(el));
}

/* ----- AI Workbench interactive hover ----- */
function initWorkbenchInteraction() {
  const nodes = document.querySelectorAll('.workbench__node');
  const lines = document.querySelectorAll('.workbench__line');

  nodes.forEach(node => {
    node.addEventListener('mouseenter', () => {
      // Highlight connected lines
      lines.forEach(line => {
        line.style.stroke = 'var(--primary-light)';
        line.style.strokeWidth = '2';
      });
    });

    node.addEventListener('mouseleave', () => {
      lines.forEach(line => {
        line.style.stroke = 'var(--border)';
        line.style.strokeWidth = '1.5';
      });
    });
  });
}

/* ----- Active nav link highlighting based on scroll position ----- */
(function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.style.color = '';
            link.style.background = '';
            if (link.getAttribute('href') === `#${id}`) {
              link.style.color = 'var(--primary)';
              link.style.background = 'var(--primary-lighter)';
            }
          });
        }
      });
    },
    {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    }
  );

  sections.forEach(section => observer.observe(section));
})();
