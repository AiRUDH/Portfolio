/* ─────────────────────────────────────────────
   main.js — Enhanced v2 Engine
   Haptics · Typewriter · Richer Particles ·
   Loader · Connect Hub · SEO-ready
   ───────────────────────────────────────────── */

/* ═══ HAPTIC FEEDBACK ═══ */
function haptic(ms = 10) {
  if ('vibrate' in navigator) navigator.vibrate(ms);
}

/* ═══ LOADER ═══ */
(function () {
  const loader = document.getElementById('loader');
  if (!loader) return;
  const fill = loader.querySelector('.loader-fill');
  let w = 0;
  const iv = setInterval(() => {
    w += Math.random() * 18 + 5;
    if (w > 100) w = 100;
    if (fill) fill.style.width = w + '%';
    if (w >= 100) {
      clearInterval(iv);
      setTimeout(() => {
        loader.classList.add('done');
        haptic(25);
        // Start hero animations after loader
        document.dispatchEvent(new Event('loaderDone'));
        setTimeout(() => loader.remove(), 600);
      }, 300);
    }
  }, 120);
})();

/* ═══ CUSTOM CURSOR ═══ */
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

if (cur && ring) {
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.left = mx + 'px'; cur.style.top = my + 'px';
  });
  (function lerpRing() {
    rx += (mx - rx) * .1; ry += (my - ry) * .1;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(lerpRing);
  })();

  const hoverEls = 'a, button, .project-card, .filter-tab, .nav-cta, .btn-accent, .btn-outline, .social-icon, .submit-btn, .ca-btn, .skill-tag, .hero-cta, .hero-cta-sec, .form-toggle';
  document.querySelectorAll(hoverEls).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
  document.addEventListener('mousedown', () => ring.classList.add('click'));
  document.addEventListener('mouseup', () => ring.classList.remove('click'));
}

/* ═══ ENHANCED PARTICLES ═══ */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  const particles = [];
  const COUNT = Math.min(80, Math.round(innerWidth / 15));

  function resize() {
    W = canvas.width = canvas.parentElement.offsetWidth;
    H = canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 2 + .5;
      this.vx = (Math.random() - .5) * .35;
      this.vy = (Math.random() - .5) * .35;
      this.alpha = 0;
      this.maxAlpha = Math.random() * .45 + .1;
      this.fadeSpeed = Math.random() * .006 + .003;
      this.fadingIn = true;
      // Color variation — accent green or cool blue
      this.hue = Math.random() > .7 ? 200 : 155;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.fadingIn) { this.alpha += this.fadeSpeed; if (this.alpha >= this.maxAlpha) this.fadingIn = false; }
      else { this.alpha -= this.fadeSpeed * .4; if (this.alpha <= 0) this.reset(); }
      if (this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) this.reset();
    }
    draw() {
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue},100%,50%,${this.alpha})`;
      ctx.fill();
      // Glow
      if (this.r > 1.5) {
        ctx.beginPath(); ctx.arc(this.x, this.y, this.r * 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue},100%,50%,${this.alpha * .1})`;
        ctx.fill();
      }
    }
  }

  for (let i = 0; i < COUNT; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          const a = (1 - dist / 130) * .06;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,255,136,${a})`;
          ctx.lineWidth = .4;
          ctx.stroke();
        }
      }
    }
  }

  // Mouse interaction
  let pmx = -1000, pmy = -1000;
  canvas.parentElement.addEventListener('mousemove', e => {
    const r = canvas.parentElement.getBoundingClientRect();
    pmx = e.clientX - r.left; pmy = e.clientY - r.top;
  });
  canvas.parentElement.addEventListener('mouseleave', () => { pmx = -1000; pmy = -1000; });

  (function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      // Repel from mouse
      const dx = p.x - pmx, dy = p.y - pmy;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 120) { p.x += dx / d * 1.5; p.y += dy / d * 1.5; }
      p.update(); p.draw();
    });
    drawLines();
    requestAnimationFrame(animate);
  })();
})();

/* ═══ NAVIGATION ═══ */
const nav = document.getElementById('nav');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    haptic(8);
  });
  navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  }));
}

// Active page
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link[data-page]').forEach(link => {
  if (link.dataset.page === currentPage) link.classList.add('active');
});

window.addEventListener('scroll', () => {
  if (nav) nav.classList.toggle('scrolled', scrollY > 60);
}, { passive: true });

/* ═══ SCROLL PROGRESS ═══ */
const scrollBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  if (scrollBar) scrollBar.style.width = (scrollY / (document.body.scrollHeight - innerHeight) * 100) + '%';
}, { passive: true });

/* ═══ FAB ═══ */
const fab = document.getElementById('fab');
if (fab) {
  window.addEventListener('scroll', () => fab.classList.toggle('show', scrollY > 500), { passive: true });
  fab.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); haptic(12); });
}

/* ═══ HERO TEXT STAGGER ═══ */
function initHeroStagger() {
  const hero = document.querySelector('.hero-headline');
  if (!hero) return;
  const words = hero.querySelectorAll('.word');
  words.forEach((w, i) => {
    setTimeout(() => {
      w.style.transition = 'opacity .8s cubic-bezier(.25,.46,.45,.94), transform .8s cubic-bezier(.25,.46,.45,.94), filter .8s ease';
      w.style.opacity = '1'; w.style.transform = 'scale(1) translateY(0)';
      w.style.filter = 'blur(0)';
    }, 400 + i * 100);
  });
}
// If loader exists, wait; otherwise start immediately
if (document.getElementById('loader')) {
  document.addEventListener('loaderDone', initHeroStagger);
} else { initHeroStagger(); }

/* ═══ TYPEWRITER EFFECT ═══ */
(function () {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const phrases = (el.dataset.phrases || '').split('|');
  if (!phrases.length) return;
  let pi = 0, ci = 0, deleting = false;
  function type() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.substring(0, ++ci);
      if (ci === phrase.length) { setTimeout(() => { deleting = true; type(); }, 2000); return; }
    } else {
      el.textContent = phrase.substring(0, --ci);
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
    }
    setTimeout(type, deleting ? 40 : 80);
  }
  // Delay start until after loader
  const start = () => setTimeout(type, 1200);
  if (document.getElementById('loader')) document.addEventListener('loaderDone', start);
  else start();
})();

/* ═══ SCROLL REVEAL ═══ */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
  });
}, { threshold: .08, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ═══ PARALLAX ═══ */
(function () {
  const heroEl = document.querySelector('.hero, .page-hero');
  const canvas = document.getElementById('particles-canvas');
  if (!heroEl || !canvas) return;
  window.addEventListener('scroll', () => {
    const p = Math.min(scrollY / heroEl.offsetHeight, 1);
    canvas.style.transform = `translateY(${p * 20}px)`;
  }, { passive: true });
})();

/* ═══ COUNTERS ═══ */
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, suffix = el.dataset.suffix || '';
    let start = 0;
    const run = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1600, 1);
      el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * to) + suffix;
      if (p < 1) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
    counterObs.unobserve(el);
  });
}, { threshold: .5 });
document.querySelectorAll('[data-to]').forEach(el => counterObs.observe(el));

/* ═══ PROJECT FILTER ═══ */
(function () {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.project-card');
  if (!tabs.length || !cards.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      haptic(6);
      const cat = tab.dataset.filter;
      cards.forEach((card, i) => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.style.display = match ? '' : 'none';
        if (match) {
          card.style.opacity = '0'; card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity .5s, transform .5s';
            card.style.opacity = '1'; card.style.transform = 'none';
          }, i * 50);
        }
      });
    });
  });
})();

/* ═══ SKILL BARS ═══ */
(function () {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.sk-fill').forEach(bar => { bar.style.transform = `scaleX(${bar.dataset.w})`; });
        obs.unobserve(e.target);
      }
    });
  }, { threshold: .2 });
  obs.observe(grid);
})();

/* ═══ PAGE TRANSITIONS ═══ */
(function () {
  const overlay = document.getElementById('page-overlay');
  if (!overlay) return;
  overlay.classList.add('leave');
  overlay.addEventListener('animationend', function h() { overlay.classList.remove('leave'); overlay.removeEventListener('animationend', h); });
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('http') || a.target === '_blank') return;
    a.addEventListener('click', e => {
      e.preventDefault(); haptic(15);
      overlay.classList.remove('leave'); overlay.classList.add('enter');
      setTimeout(() => { location.href = href; }, 450);
    });
  });
})();

/* ═══ COLLAPSIBLE FORM TOGGLE ═══ */
(function () {
  const toggle = document.querySelector('.form-toggle');
  const form = document.querySelector('.collapsible-form');
  if (!toggle || !form) return;
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    form.classList.toggle('open');
    haptic(8);
  });
})();

/* ═══ CONTACT FORM ═══ */
const formEl = document.getElementById('contact-form');
if (formEl) {
  formEl.addEventListener('submit', e => {
    e.preventDefault(); haptic(15);
    const btn = formEl.querySelector('.submit-btn');
    const original = btn.innerHTML;
    btn.innerHTML = '<span>Sending…</span>'; btn.style.pointerEvents = 'none';

    const formData = new FormData(formEl);
    const accessKey = formData.get('access_key');

    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      // Simulated response for local development/testing when no live key is set
      setTimeout(() => {
        btn.classList.add('sent');
        btn.innerHTML = '<span style="font-size:1.4rem">✓</span> [Simulated] Sent!';
        formEl.reset(); haptic(30);
        setTimeout(() => { btn.classList.remove('sent'); btn.innerHTML = original; btn.style.pointerEvents = ''; }, 4000);
      }, 1000);
      return;
    }

    const json = JSON.stringify(Object.fromEntries(formData));

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: json
    })
    .then(async (response) => {
      let res = await response.json();
      if (response.status == 200) {
        btn.classList.add('sent');
        btn.innerHTML = '<span style="font-size:1.4rem">✓</span> Message sent!';
        formEl.reset(); haptic(30);
      } else {
        console.error(res);
        btn.innerHTML = '<span>Error Occurred</span>';
        haptic([50, 50, 50]);
      }
    })
    .catch(error => {
      console.error(error);
      btn.innerHTML = '<span>Submission Failed</span>';
      haptic([50, 50, 50]);
    })
    .then(() => {
      setTimeout(() => {
        btn.classList.remove('sent');
        btn.innerHTML = original;
        btn.style.pointerEvents = '';
      }, 4000);
    });
  });
}

/* ═══ MAGNETIC HOVER ═══ */
document.querySelectorAll('.mag').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * .2;
    const y = (e.clientY - r.top - r.height / 2) * .2;
    el.style.transform = `translate(${x}px,${y}px)`;
  });
  el.addEventListener('mouseleave', () => el.style.transform = '');
});

/* ═══ HAPTIC ON ALL BUTTONS ═══ */
document.querySelectorAll('button, .btn-accent, .btn-outline, .nav-cta, .ca-btn').forEach(el => {
  el.addEventListener('click', () => haptic(10));
  el.addEventListener('touchstart', () => haptic(6), { passive: true });
});

/* ═══ ACTIVE STATE FOR TOUCH ═══ */
if ('ontouchstart' in window) {
  document.querySelectorAll('.project-card, .ca-btn, .btn-accent, .btn-outline, .stat-cell, .val-row, .proc-card').forEach(el => {
    el.addEventListener('touchstart', () => el.style.transform = 'scale(.97)', { passive: true });
    el.addEventListener('touchend', () => el.style.transform = '', { passive: true });
  });
}

/* ═══ DYNAMIC CONTENT FETCH ENGINE ═══ */
document.addEventListener('DOMContentLoaded', () => {
  // Load featured projects for home page (index.html)
  const featContainer = document.getElementById('featured-projects-container');
  if (featContainer) {
    fetch('content/projects.json')
      .then(res => res.json())
      .then(projects => {
        featContainer.innerHTML = '';
        // Only show first 3
        projects.slice(0, 3).forEach((proj, idx) => {
          const card = createProjectCard(proj, idx);
          featContainer.appendChild(card);
        });
        // Reinstate reveal observer and magnetic effects on new elements
        observeDynamicElements();
      })
      .catch(err => {
        console.error('Error loading projects:', err);
        featContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:red;">Failed to load projects.</p>';
      });
  }

  // Load all projects for work page (work.html)
  const projectsContainer = document.getElementById('projects-container');
  if (projectsContainer) {
    fetch('content/projects.json')
      .then(res => res.json())
      .then(projects => {
        window.allProjectsData = projects; // Cache for filters
        renderProjectsGrid(projects);
        observeDynamicElements();
        initProjectFilters();
      })
      .catch(err => {
        console.error('Error loading projects:', err);
        projectsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:red;">Failed to load projects.</p>';
      });
  }

  // Load blog posts for blog page (blog.html)
  const blogListContainer = document.getElementById('blog-list-container');
  const blogDetailContainer = document.getElementById('blog-detail-container');
  if (blogListContainer && blogDetailContainer) {
    fetch('content/blog.json')
      .then(res => res.json())
      .then(data => {
        const posts = data.posts || [];
        window.blogPostsData = posts; // Cache posts
        
        // Router check
        handleBlogRouting();
        window.addEventListener('popstate', handleBlogRouting);
      })
      .catch(err => {
        console.error('Error loading blog:', err);
        blogListContainer.innerHTML = '<p style="text-align:center; color:red;">Failed to load journal entries.</p>';
      });
  }
});

function createProjectCard(proj, idx) {
  const card = document.createElement('a');
  card.href = proj.link || '#';
  card.className = `project-card reveal ${idx > 0 ? 'rd' + idx : ''}`;
  card.dataset.cat = proj.category;
  card.setAttribute('aria-label', proj.title);
  
  card.innerHTML = `
    <div style="width:100%;height:100%;background:${proj.bg_style || 'linear-gradient(145deg,#0d1020,#0a1a30,#061820)'};display:flex;align-items:center;justify-content:center;">
      <span style="font-weight:900;font-size:clamp(2rem,5vw,3rem);letter-spacing:-.04em;opacity:.12;">${proj.label_text || 'Work'}</span>
    </div>
    <div class="card-overlay">
      <h3>${proj.title}</h3>
      <p>${proj.description}</p>
      <div class="card-tags">
        ${(proj.tags || []).map(tag => `<span class="card-tag">${tag}</span>`).join('')}
      </div>
    </div>
    <div class="card-arrow">↗</div>
  `;
  return card;
}

function renderProjectsGrid(projects) {
  const container = document.getElementById('projects-container');
  if (!container) return;
  container.innerHTML = '';
  projects.forEach((proj, idx) => {
    const card = createProjectCard(proj, idx);
    container.appendChild(card);
  });
}

function initProjectFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  if (!tabs.length) return;
  tabs.forEach(tab => {
    // Replace old click handlers
    const newTab = tab.cloneNode(true);
    tab.parentNode.replaceChild(newTab, tab);
    
    newTab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      newTab.classList.add('active');
      haptic(6);
      const cat = newTab.dataset.filter;
      const projects = window.allProjectsData || [];
      const filtered = cat === 'all' ? projects : projects.filter(p => p.category === cat);
      renderProjectsGrid(filtered);
      observeDynamicElements();
    });
  });
}

function observeDynamicElements() {
  // Observe reveals
  const dynamicReveals = document.querySelectorAll('.reveal');
  if (typeof revealObs !== 'undefined' && revealObs) {
    dynamicReveals.forEach(el => revealObs.observe(el));
  } else if (typeof IntersectionObserver !== 'undefined') {
    // Fallback observer if global not loaded yet
    const localObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); localObs.unobserve(e.target); }
      });
    }, { threshold: .08, rootMargin: '0px 0px -50px 0px' });
    dynamicReveals.forEach(el => localObs.observe(el));
  }

  // Setup magnet effects
  document.querySelectorAll('.mag').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * .2;
      const y = (e.clientY - r.top - r.height / 2) * .2;
      el.style.transform = `translate(${x}px,${y}px)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });

  // Setup cursor rings
  const ringEl = document.getElementById('cursor-ring');
  if (ringEl) {
    const hoverEls = 'a, button, .project-card, .filter-tab, .nav-cta, .btn-accent, .btn-outline, .social-icon, .submit-btn, .ca-btn, .skill-tag, .hero-cta, .hero-cta-sec, .form-toggle';
    document.querySelectorAll(hoverEls).forEach(el => {
      el.addEventListener('mouseenter', () => ringEl.classList.add('hover'));
      el.addEventListener('mouseleave', () => ringEl.classList.remove('hover'));
    });
  }
}

function handleBlogRouting() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('post');
  const listContainer = document.getElementById('blog-list-container');
  const detailContainer = document.getElementById('blog-detail-container');
  const heroTitle = document.getElementById('hero-title');
  const heroSubtitle = document.getElementById('hero-subtitle');

  if (slug) {
    // Show single post
    const post = (window.blogPostsData || []).find(p => p.slug === slug);
    if (post) {
      document.getElementById('detail-title').textContent = post.title;
      document.getElementById('detail-date').textContent = formatDate(post.date);
      document.getElementById('detail-tags').innerHTML = (post.tags || []).map(t => `#${t}`).join(' &nbsp; ');
      document.getElementById('detail-content').innerHTML = parseSimpleMarkdown(post.content);
      
      listContainer.style.display = 'none';
      detailContainer.classList.add('active');
      
      if (heroTitle) heroTitle.innerHTML = `Blog<br><span class="ph-ghost">Entry</span>`;
      if (heroSubtitle) heroSubtitle.textContent = `Deep dive into ${post.title}.`;
      
      // Update SEO title and append BlogPosting Schema
      document.title = `${post.title} — AiRUDH™ Tech Insights`;
      updateBlogPostSchema(post);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
  }

  // Show list view
  if (listContainer) listContainer.style.display = 'grid';
  if (detailContainer) detailContainer.classList.remove('active');
  if (heroTitle) heroTitle.innerHTML = `The<br><span class="ph-ghost">Journal</span>`;
  if (heroSubtitle) heroSubtitle.textContent = `Exploring the intersection of product delivery and machine intelligence.`;
  document.title = `Blog — Anirudh Jindal | AiRUDH™ Tech Insights & PM Strategy`;
  
  // Render list
  renderBlogList(window.blogPostsData || []);
}

function renderBlogList(posts) {
  const container = document.getElementById('blog-list-container');
  if (!container) return;
  container.innerHTML = '';
  if (posts.length === 0) {
    container.innerHTML = '<p style="text-align:center; color: var(--muted); padding: 4rem 0;">No journal entries found.</p>';
    return;
  }
  posts.forEach((post, idx) => {
    const card = document.createElement('a');
    card.className = `blog-card reveal ${idx > 0 ? 'rd' + idx : ''}`;
    card.href = `?post=${post.slug}`;
    card.addEventListener('click', e => {
      e.preventDefault();
      history.pushState(null, '', `?post=${post.slug}`);
      handleBlogRouting();
    });

    card.innerHTML = `
      <div class="bc-meta">
        <span>${formatDate(post.date)}</span>
        <div class="bc-tags">
          ${(post.tags || []).map(t => `<span class="bc-tag">${t}</span>`).join('')}
        </div>
      </div>
      <h3 class="bc-title">${post.title}</h3>
      <p class="bc-excerpt">${post.excerpt}</p>
      <span class="bc-link">Read Entry &rarr;</span>
    `;
    container.appendChild(card);
  });
  observeDynamicElements();
}

function formatDate(dateStr) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateStr).toLocaleDateString('en-US', options);
}

function parseSimpleMarkdown(md) {
  if (!md) return '';
  return md
    .replace(/### (.*)/g, '<h3>$1</h3>')
    .replace(/## (.*)/g, '<h2>$1</h2>')
    .replace(/# (.*)/g, '<h1>$1</h1>')
    .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/- (.*)/g, '<li>$1</li>')
    .replace(/<\/li>\s*<li>/g, '</li><li>') // wrap in lists
    .replace(/\n\n/g, '</p><p>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>')
    .replace(/<p><li>/g, '<ul><li>')
    .replace(/<\/li><\/p>/g, '</li></ul>')
    .replace(/<p><h3>/g, '<h3>').replace(/<\/h3><\/p>/g, '</h3>')
    .replace(/<p><h2>/g, '<h2>').replace(/<\/h2><\/p>/g, '</h2>');
}

function updateBlogPostSchema(post) {
  let schemaEl = document.getElementById('blog-posting-schema');
  if (schemaEl) schemaEl.remove();

  schemaEl = document.createElement('script');
  schemaEl.type = 'application/ld+json';
  schemaEl.id = 'blog-posting-schema';
  schemaEl.text = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "datePublished": post.date,
    "description": post.excerpt,
    "articleBody": post.content,
    "author": {
      "@type": "Person",
      "name": "Anirudh Jindal",
      "url": "https://airudh.in"
    }
  });
  document.head.appendChild(schemaEl);
}

/* ═══════════════════════════════════════════════════
   MOBILE CINEMATIC SCRUBBER & HAPTICS
   Target elements read from actual DOM:
   - Hero:   section.hero  → animating .hero-content
             (avoids blur breaking section layout)
   - Next:   section#about.section
   Scroll root: window  (body has overflow-x:hidden
             only — vertical scroll fires on window)
   Haptic trigger: IntersectionObserver on #about
             (reliable on mobile, no scroll math bugs)
═══════════════════════════════════════════════════ */
(function () {

  /* ── 0. Only run on mobile ── */
  if (window.innerWidth > 768) return;

  /* ── 1. Grab the REAL elements ── */
  const heroSection  = document.querySelector('.hero');          // section.hero
  const heroContent  = document.querySelector('.hero-content');  // the inner div we blur
  const aboutSection = document.getElementById('about');         // section#about

  if (!heroSection || !heroContent || !aboutSection) return;

  /* ── 2. Haptic engine: silent init on first touchstart ── */
  let hapticsReady   = false;
  let snapFired      = false;

  document.addEventListener('touchstart', function boot() {
    if ('vibrate' in navigator) {
      navigator.vibrate(1);   // zero-perceptible pulse clears browser interaction gate
      hapticsReady = true;
    }
  }, { once: true, passive: true });

  /* ── 3. IntersectionObserver → haptic double-pulse when #about snaps into view ── */
  const hapticObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
        if (!snapFired && hapticsReady) {
          navigator.vibrate([30, 50, 30]);   // double-pulse snap
          snapFired = true;
        }
      } else {
        snapFired = false;   // reset so it fires again if they scroll back up
      }
    });
  }, { threshold: 0.3 });

  hapticObs.observe(aboutSection);

  /* ── 4. Scroll → cinematic physics scrub ── */
  // Easing: ease-out cubic (smooth deceleration, not cheap linear)
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  // We animate ONLY the inner .hero-content so the section
  // retains its layout height (scroll math stays valid)
  heroContent.style.willChange   = 'opacity, filter, transform';
  aboutSection.style.willChange  = 'opacity, filter, transform';

  // Give about section a starting state for the pull-to-focus
  aboutSection.style.opacity    = '0.15';
  aboutSection.style.filter     = 'blur(14px)';
  aboutSection.style.transform  = 'scale(0.93)';
  aboutSection.style.transition = 'none';   // JS-driven, no CSS transition competing

  var rafPending = false;

  window.addEventListener('scroll', function () {
    if (window.innerWidth > 768) {
      // Desktop shield: clear all inline styles and abort
      heroContent.style.opacity   = '';
      heroContent.style.filter    = '';
      heroContent.style.transform = '';
      aboutSection.style.opacity   = '';
      aboutSection.style.filter    = '';
      aboutSection.style.transform = '';
      return;
    }
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(function () {
        rafPending = false;
        tick();
      });
    }
  }, { passive: true });

  function tick() {
    var scrollY    = window.scrollY;
    var heroH      = heroSection.offsetHeight;   // real measured height, not assumed
    var winH       = window.innerHeight;

    /* ── HERO fade-out scrub ── */
    // Progress 0→1 over the first 80% of the hero height
    var heroProgress = Math.min(scrollY / (heroH * 0.8), 1);
    var heroEased    = easeOutCubic(heroProgress);

    heroContent.style.opacity   = String(Math.max(1 - heroEased, 0));
    heroContent.style.filter    = 'blur(' + (heroEased * 12) + 'px)';
    heroContent.style.transform = 'translateY(' + (heroEased * 30) + 'px)';

    /* ── ABOUT pull-into-focus scrub ── */
    var aboutTop      = aboutSection.getBoundingClientRect().top;
    // When aboutTop == winH → progress 0; when aboutTop == 0 → progress 1
    var aboutProgress = Math.min(Math.max(1 - (aboutTop / winH), 0), 1);
    var aboutEased    = easeOutCubic(aboutProgress);

    aboutSection.style.opacity   = String(0.15 + aboutEased * 0.85);
    aboutSection.style.filter    = 'blur(' + ((1 - aboutEased) * 14) + 'px)';
    aboutSection.style.transform = 'scale(' + (0.93 + aboutEased * 0.07) + ')';
  }

  /* ── 5. Reset all styles cleanly if viewport resizes above mobile ── */
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      heroContent.style.cssText    = '';
      aboutSection.style.cssText   = '';
      hapticObs.disconnect();
    }
  }, { passive: true });

})();
