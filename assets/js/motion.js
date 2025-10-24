// Smooth scroll (Lenis) and GSAP animations
import { initMagnetic } from './ui.js';

// initialize Lenis if available
let lenis;
if (window.Lenis) {
  lenis = new window.Lenis({
    duration: 1.2,
    easing: (t) => 1 - Math.pow(1 - t, 3),
    smoothWheel: true,
    smoothTouch: false,
  });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
} else {
  // fallback: let CSS smooth-behavior handle it
}

// Register GSAP / ScrollTrigger if present
const hasGSAP = typeof window.gsap !== 'undefined';
if (hasGSAP && window.ScrollTrigger) {
  window.gsap.registerPlugin(window.ScrollTrigger);
}

function fadeUpIn(selector) {
  const elements = Array.from(document.querySelectorAll(selector));
  if (!hasGSAP) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.transition = 'transform 700ms var(--ease-smooth), opacity 700ms var(--ease-smooth)';
          entry.target.style.transform = 'translateY(0)';
          entry.target.style.opacity = '1';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    elements.forEach((el) => io.observe(el));
    return;
  }
  window.gsap.utils.toArray(elements).forEach((el) => {
    window.gsap.to(el, {
      y: 0,
      autoAlpha: 1,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  });
}

function parallaxGroup(selector) {
  const groups = Array.from(document.querySelectorAll(selector));
  if (!hasGSAP) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const children = Array.from(entry.target.children);
          children.forEach((child, i) => {
            child.style.transition = `transform 800ms var(--ease-smooth) ${i * 40}ms, opacity 800ms var(--ease-smooth) ${i * 40}ms`;
            child.style.transform = `translateY(${i % 2 === 0 ? -20 : -10}px)`;
            child.style.opacity = '1';
          });
        }
      });
    }, { threshold: 0.2 });
    groups.forEach((g) => io.observe(g));
    return;
  }
  window.gsap.utils.toArray(groups).forEach((group) => {
    window.gsap.to(group.children, {
      y: (i) => i % 2 === 0 ? -20 : -10,
      autoAlpha: 1,
      duration: 1.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: group,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      stagger: 0.08,
    });
  });
}

function timelineReveal() {
  const items = Array.from(document.querySelectorAll('.timeline__item'));
  if (!hasGSAP) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.transition = 'transform 700ms var(--ease-smooth), opacity 700ms var(--ease-smooth)';
          entry.target.style.transform = 'translateY(0)';
          entry.target.style.opacity = '1';
          entry.target.classList.add('active');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    items.forEach((el) => io.observe(el));
    return;
  }
  window.gsap.utils.toArray(items).forEach((el, i) => {
    window.gsap.to(el, {
      y: 0,
      autoAlpha: 1,
      duration: 0.8,
      ease: 'power2.out',
      delay: i * 0.04,
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none reverse',
        onEnter: () => el.classList.add('active'),
        onLeaveBack: () => el.classList.remove('active'),
      },
    });
  });
}

function sectionParallax() {
  const sections = Array.from(document.querySelectorAll('[data-parallax-bg]'));
  if (sections.length === 0) return;
  if (hasGSAP) {
    sections.forEach((sec) => {
      window.gsap.to(sec, {
        '--parallaxY': 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sec,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress - 0.5; // -0.5..0.5
            sec.style.setProperty('--parallaxY', String(progress * 200));
          },
        }
      });
    });
    return;
  }
  const update = () => {
    sections.forEach((sec) => {
      const r = sec.getBoundingClientRect();
      const centerOffset = (r.top + r.height / 2) - (window.innerHeight / 2);
      sec.style.setProperty('--parallaxY', String(centerOffset * 0.1));
    });
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

function carouselInit() {
  const track = document.querySelector('.carousel__track');
  const slides = Array.from(document.querySelectorAll('.quote'));
  const dots = document.querySelector('.carousel__dots');
  if (!track || slides.length === 0 || !dots) return;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Go to slide ${i+1}`);
    dot.addEventListener('click', () => goTo(i));
    dots.appendChild(dot);
  });

  const dotEls = Array.from(dots.children);
  let index = 0;

  function update() {
    track.style.transform = `translateX(${-index * 100}%)`;
    dotEls.forEach((d, i) => d.setAttribute('aria-current', i === index ? 'true' : 'false'));
  }
  function goTo(i) { index = i; update(); }

  // Auto-advance with gentle gradient shift
  setInterval(() => {
    index = (index + 1) % slides.length;
    update();
    // Subtle accent pulse to create ambient shift
    const current = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--accent', current);
    });
  }, 6000);

  update();
}

window.addEventListener('DOMContentLoaded', () => {
  fadeUpIn('.card, .profile, .tile');
  parallaxGroup('[data-parallax-group]');
  timelineReveal();
  carouselInit();
  initMagnetic();
  sectionParallax();
});
