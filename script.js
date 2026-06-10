const root = document.documentElement;
const body = document.body;
const loader = document.querySelector('.page-loader');
const siteHeader = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const navPanel = document.querySelector('.nav-panel');
const navLinks = document.querySelectorAll('.nav-list a, .hero__actions a, .hero__scroll, .footer-bottom a, .contact-strip a, .search-suggestions a, .text-link');
const progressFill = document.querySelector('.progress-bar__fill');
const themeToggle = document.querySelector('.theme-toggle');
const searchToggle = document.querySelector('.search-toggle');
const searchModal = document.querySelector('.search-modal');
const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('#site-search');
const searchCloseButtons = document.querySelectorAll('.search-close');
const newsletterForm = document.querySelector('#newsletterForm');
const newsletterFeedback = document.querySelector('#newsletterFeedback');
const outerCursor = document.querySelector('.cursor--outer');
const innerCursor = document.querySelector('.cursor--inner');
const hero = document.querySelector('.hero');
const showcaseStage = document.querySelector('.showcase-stage');
const showcaseImage = document.querySelector('#showcaseImage');
const showcaseTitle = document.querySelector('#showcaseTitle');
const showcaseSubtitle = document.querySelector('#showcaseSubtitle');
const showcaseDescription = document.querySelector('#showcaseDescription');
const showcaseSpecs = document.querySelector('#showcaseSpecs');
const showcaseMetric = document.querySelector('#showcaseMetric');
const showcaseThumbs = document.querySelectorAll('.showcase-thumb');
const prevShowcase = document.querySelector('#prevShowcase');
const nextShowcase = document.querySelector('#nextShowcase');
const viewerDial = document.querySelector('#viewerDial');
const counters = document.querySelectorAll('.counter');
const tiltCards = document.querySelectorAll('.card-tilt');

const showcaseData = [
{
title:'Obsidian Apex',
subtitle:'Skeleton tourbillon architecture with midnight titanium framework.',
description:'A showpiece designed to feel mechanical and cinematic at once.',
image:'assets/showcase/showcase1.jpg',
metric:'72 hour reserve',
accent:'#d7b26d',
specs:[
'72 hour power reserve',
'Grade 5 titanium bridgework',
'Dual-layer sapphire crystal'
]
},

{
title:'Silver Meridian',
subtitle:'Instrument-grade clarity.',
description:'Luxury silver edition.',
image:'assets/showcase/showcase2.jpg',
metric:'32 component bezel',
accent:'#d7dde5',
specs:[
'Brushed alloy',
'Skeleton bridge',
'Blue lume'
]
},

{
title:'Golden Vector',
subtitle:'Warm-metal detailing.',
description:'Collector edition.',
image:'assets/showcase/showcase3.jpg',
metric:'18k finish',
accent:'#f0cb89',
specs:[
'Champagne sapphire',
'Gold accents',
'High frequency'
]
},

{
title:'Azure Pulse',
subtitle:'Sport luxury edition.',
description:'Performance watch.',
image:'assets/showcase/showcase4.jpg',
metric:'360° orbit',
accent:'#86ebff',
specs:[
'Ceramic case',
'Sport strap',
'Cyan indexing'
]
}
];

let showcaseIndex = 0;
let revealTransition;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const setTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('an-theme', theme);
  } catch (error) {
    console.warn('Theme storage unavailable.', error);
  }
};

const savedTheme = (() => {
  try {
    return localStorage.getItem('an-theme');
  } catch (error) {
    return null;
  }
})();

if (savedTheme) {
  setTheme(savedTheme);
}

window.addEventListener('load', () => {
  setTimeout(() => {
    loader?.classList.add('is-hidden');
    body.classList.add('is-ready');
  }, 700);
});

const handleHeaderState = () => {
  siteHeader?.classList.toggle('is-scrolled', window.scrollY > 24);
};

const updateScrollProgress = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  if (progressFill) progressFill.style.width = `${progress}%`;
};

const openMenu = () => {
  navToggle?.setAttribute('aria-expanded', 'true');
  navPanel?.classList.add('is-open');
  body.classList.add('menu-open');
};

const closeMenu = () => {
  navToggle?.setAttribute('aria-expanded', 'false');
  navPanel?.classList.remove('is-open');
  body.classList.remove('menu-open');
};

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  expanded ? closeMenu() : openMenu();
});

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (!targetId || !targetId.startsWith('#')) return;
    const target = document.querySelector(targetId);
    if (!target) return;
    event.preventDefault();
    closeMenu();
    flashPageTransition();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const flashPageTransition = () => {
  if (prefersReducedMotion || !window.gsap) return;
  const transitionEl = document.querySelector('.page-transition');
  if (!transitionEl) return;
  if (revealTransition) revealTransition.kill();
  revealTransition = gsap.fromTo(
    transitionEl,
    { opacity: 0 },
    { opacity: 1, duration: 0.18, repeat: 1, yoyo: true, ease: 'power1.out' }
  );
};

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
    closeSearch();
  }
});

themeToggle?.addEventListener('click', () => {
  const nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  setTheme(nextTheme);
});

const openSearch = () => {
  searchModal?.classList.add('is-open');
  searchModal?.setAttribute('aria-hidden', 'false');
  body.classList.add('modal-open');
  setTimeout(() => searchInput?.focus(), 150);
};

const closeSearch = () => {
  searchModal?.classList.remove('is-open');
  searchModal?.setAttribute('aria-hidden', 'true');
  body.classList.remove('modal-open');
};

searchToggle?.addEventListener('click', openSearch);
searchCloseButtons.forEach((button) => button.addEventListener('click', closeSearch));

searchForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = searchInput?.value.trim().toLowerCase();
  if (!query) return;

  const targets = ['collection', 'story', 'partners', 'showcase', 'news', 'contact'];
  const match = targets.find((target) => query.includes(target));
  const targetSection = document.querySelector(`#${match || 'collection'}`);
  closeSearch();
  flashPageTransition();
  targetSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  searchForm.reset();
});

newsletterForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.querySelector('#newsletterEmail')?.value.trim();
  if (!email) return;
  newsletterFeedback.textContent = 'Thank you — your subscription has been staged for concierge review.';
  newsletterForm.reset();
});

const initCursor = () => {
  if (!outerCursor || !innerCursor || window.matchMedia('(pointer: coarse)').matches) return;

  document.addEventListener('mousemove', (event) => {
    body.classList.add('cursor-active');
    const { clientX, clientY } = event;
    innerCursor.style.transform = `translate(${clientX}px, ${clientY}px)`;
    outerCursor.animate(
      { transform: `translate(${clientX}px, ${clientY}px)` },
      { duration: 220, fill: 'forwards' }
    );
  });

  document.querySelectorAll('a, button, input, .card-tilt').forEach((item) => {
    item.addEventListener('mouseenter', () => outerCursor.classList.add('is-hover'));
    item.addEventListener('mouseleave', () => outerCursor.classList.remove('is-hover'));
  });
};

const initHeroParallax = () => {
  if (!hero) return;

  hero.addEventListener('mousemove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty('--mouse-x', `${x}%`);
    hero.style.setProperty('--mouse-y', `${y}%`);
  });
};

const animateCounters = () => {
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const counter = entry.target;
        const target = Number(counter.dataset.target || 0);
        let current = 0;
        const duration = 1200;
        const start = performance.now();

        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          current = Math.floor(progress * target);
          counter.textContent = target >= 1000 ? current.toLocaleString() : current;
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            counter.textContent = target.toLocaleString();
          }
        };

        requestAnimationFrame(step);
        observer.unobserve(counter);
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
};

const updateShowcase = (index) => {
  const item = showcaseData[index];
  if (!item) return;

  showcaseIndex = index;
  showcaseThumbs.forEach((thumb) => {
    thumb.classList.toggle('is-active', Number(thumb.dataset.index) === index);
  });

  if (window.gsap && !prefersReducedMotion) {
    gsap.timeline({ defaults: { duration: 0.42, ease: 'power2.out' } })
      .to(['#showcaseImage', '#showcaseTitle', '#showcaseSubtitle', '#showcaseDescription', '#showcaseSpecs', '#showcaseMetric'], {
        opacity: 0,
        y: 18,
        stagger: 0.04
      })
      .add(() => {
        showcaseImage.src = item.image;
        showcaseImage.alt = item.title;
        showcaseTitle.textContent = item.title;
        showcaseSubtitle.textContent = item.subtitle;
        showcaseDescription.textContent = item.description;
        showcaseMetric.textContent = item.metric;
        showcaseSpecs.innerHTML = item.specs.map((spec) => `<li>${spec}</li>`).join('');
        showcaseStage?.style.setProperty('--accent-color', item.accent);
      })
      .to(['#showcaseImage', '#showcaseTitle', '#showcaseSubtitle', '#showcaseDescription', '#showcaseSpecs', '#showcaseMetric'], {
        opacity: 1,
        y: 0,
        stagger: 0.05
      });
  } else {
    showcaseImage.src = item.image;
    showcaseImage.alt = item.title;
    showcaseTitle.textContent = item.title;
    showcaseSubtitle.textContent = item.subtitle;
    showcaseDescription.textContent = item.description;
    showcaseMetric.textContent = item.metric;
    showcaseSpecs.innerHTML = item.specs.map((spec) => `<li>${spec}</li>`).join('');
  }
};

prevShowcase?.addEventListener('click', () => {
  updateShowcase((showcaseIndex - 1 + showcaseData.length) % showcaseData.length);
});

nextShowcase?.addEventListener('click', () => {
  updateShowcase((showcaseIndex + 1) % showcaseData.length);
});

showcaseThumbs.forEach((thumb) => {
  thumb.addEventListener('click', () => updateShowcase(Number(thumb.dataset.index)));
});

viewerDial?.addEventListener('input',(e)=>{

showcaseImage.style.transform=
`rotateY(${e.target.value}deg)
scale(1.08)`;

});
const initCardTilt = () => {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
      const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
};

const initShowcaseStageTilt = () => {
  if (!showcaseStage || window.matchMedia('(pointer: coarse)').matches) return;

  showcaseStage.addEventListener('mousemove', (event) => {
    const rect = showcaseStage.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -12;
    showcaseStage.style.transform = `perspective(1300px) rotateX(${y}deg) rotateY(${x}deg)`;
  });

  showcaseStage.addEventListener('mouseleave', () => {
    showcaseStage.style.transform = '';
  });
};

const initGsap = () => {
  if (!window.gsap || prefersReducedMotion) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.navbar', { y: -40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
  gsap.from('.hero__text > *', {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: 'power3.out',
    delay: 0.55
  });
  gsap.from('.hero__meta article', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power2.out',
    delay: 0.95
  });

  gsap.to('.hero__media', {
    yPercent: 12,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  gsap.to('.story__visual img', {
    yPercent: -10,
    ease: 'none',
    scrollTrigger: {
      trigger: '.story',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  gsap.utils.toArray('.collection-card, .partner-card, .news-card').forEach((card) => {
    gsap.from(card, {
      y: 42,
      opacity: 0,
      duration: 0.85,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 88%'
      }
    });
  });

  gsap.utils.toArray('.floating-card').forEach((card, index) => {
    gsap.to(card, {
      y: -12,
      duration: 2.2 + index * 0.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  });
};

const initAOS = () => {
  if (!window.AOS) return;
  AOS.init({
    duration: 900,
    once: true,
    offset: 80,
    easing: 'ease-out-cubic'
  });
};

updateShowcase(showcaseIndex);
handleHeaderState();
updateScrollProgress();
initCursor();
initHeroParallax();
animateCounters();
initCardTilt();
initShowcaseStageTilt();
initGsap();
initAOS();

window.addEventListener('scroll', () => {
  handleHeaderState();
  updateScrollProgress();
});
