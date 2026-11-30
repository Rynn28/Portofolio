/**
 * ══════════════════════════════════════════════════════════════════
 *  🚀  PORTOFOLIO — MAIN APPLICATION SCRIPT
 *  Membaca data dari PROFILE_DATA (data/profile.js) dan
 *  merender seluruh isi halaman secara dinamis.
 * ══════════════════════════════════════════════════════════════════
 */

// ─── HELPER: Escape HTML ────────────────────────────────────────
function esc(str) {
  const el = document.createElement('span');
  el.textContent = str || '';
  return el.innerHTML;
}

// ─── SVG ICONS (inline) ─────────────────────────────────────────
const ICONS = {
  email:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  whatsapp:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  github:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
  linkedin:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
  cert:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
  link:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  code:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
};

// ═══════════════════════════════════════════════════════════════
//  RENDER FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function renderNavLogo() {
  const el = document.getElementById('navLogo');
  el.textContent = 'Portofolio';
}

function renderHero() {
  const p = PROFILE_DATA.personal;
  document.getElementById('heroName').textContent = p.namaLengkap;
  document.getElementById('heroTitle').textContent = p.judulProfesional;

  const statusEl = document.getElementById('heroStatus');
  if (statusEl && p.statusKetersediaan) {
    statusEl.querySelector('span:last-child').textContent = p.statusKetersediaan;
  }

  const heroCard = document.getElementById('heroCard');
  if (heroCard) {
    const initials = p.namaLengkap
      .split(' ')
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();
    const edu = PROFILE_DATA.pendidikan[0];
    const fokusTags = ['Web Full-Stack', 'Mobile Flutter', 'UI/UX Figma', 'SEO & AI'];

    heroCard.innerHTML = `
      <div class="hero__card-top">
        <div class="hero__avatar">
          ${p.fotoProfilUrl ? `<img src="${esc(p.fotoProfilUrl)}" alt="${esc(p.namaLengkap)}" />` : esc(initials)}
        </div>
        <div>
          <div class="hero__card-name">${esc(p.namaLengkap)}</div>
          <div class="hero__card-role">${esc(edu ? edu.institusi : 'Developer & Designer')}</div>
        </div>
      </div>
      <div class="hero__card-meta">
        <div class="hero__meta-row">
          <span class="hero__meta-label">Lokasi</span>
          <span class="hero__meta-val">${esc(p.lokasi)}</span>
        </div>
        ${
          edu
            ? `<div class="hero__meta-row">
                <span class="hero__meta-label">Pendidikan</span>
                <span class="hero__meta-val">D3 Manajemen Informatika</span>
              </div>
              ${
                edu.ipk
                  ? `<div class="hero__meta-row">
                      <span class="hero__meta-label">IPK</span>
                      <span class="hero__meta-val">${esc(edu.ipk)}</span>
                    </div>`
                  : ''
              }`
            : ''
        }
        <div class="hero__meta-row">
          <span class="hero__meta-label">Sertifikasi</span>
          <span class="hero__meta-val">${PROFILE_DATA.sertifikasi.length} Lisensi BNSP</span>
        </div>
      </div>
      <div class="hero__card-tags">
        ${fokusTags.map((t) => `<span class="hero__card-tag">${esc(t)}</span>`).join('')}
      </div>
    `;
  }

  // Update page title & meta
  document.title = `${p.namaLengkap} — Portofolio`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', p.ringkasanBio);
}

function renderAbout() {
  const textEl = document.getElementById('aboutText');
  textEl.innerHTML = `<p>${esc(PROFILE_DATA.personal.ringkasanBio)}</p>`;

  const highlightsEl = document.getElementById('aboutHighlights');
  if (highlightsEl && PROFILE_DATA.personal.sorotanFokus?.length) {
    highlightsEl.innerHTML = PROFILE_DATA.personal.sorotanFokus
      .map(
        (item, i) => `
      <div class="highlight-item stagger-item" style="--i:${i}">
        <div class="highlight-item__title">${esc(item.judul)}</div>
        <div class="highlight-item__desc">${esc(item.deskripsi)}</div>
      </div>`
      )
      .join('');
  }

  // Calculate stats dynamically
  const stats = [
    { value: PROFILE_DATA.proyek.length + '+', label: 'Proyek' },
    { value: PROFILE_DATA.sertifikasi.length, label: 'Sertifikasi' },
    {
      value: Object.values(PROFILE_DATA.keterampilan).flat().length + '+',
      label: 'Teknologi',
    },
    {
      value: PROFILE_DATA.pengalaman.length,
      label: 'Pengalaman',
    },
  ];

  const statsEl = document.getElementById('aboutStats');
  statsEl.innerHTML = stats
    .map(
      (s, i) => `
    <div class="stat-card reveal reveal-delay-${i + 1}">
      <div class="stat-card__value">${esc(String(s.value))}</div>
      <div class="stat-card__label">${esc(s.label)}</div>
    </div>`
    )
    .join('');
}

function renderExperience() {
  const container = document.getElementById('experienceTimeline');
  container.innerHTML = PROFILE_DATA.pengalaman
    .map(
      (exp, i) => `
    <div class="timeline__item stagger-item" style="--i:${i}">
      <div class="timeline__dot"></div>
      <div class="timeline__header">
        <h3 class="timeline__role">${esc(exp.posisi)}</h3>
        <span class="timeline__period">${esc(exp.periode)}</span>
      </div>
      <div class="timeline__company">
        ${esc(exp.perusahaan)}
        ${exp.keterangan ? `<span class="timeline__note">${esc(exp.keterangan)}</span>` : ''}
      </div>
      <ul class="timeline__tasks">
        ${exp.deskripsiTugas.map((t) => `<li>${esc(t)}</li>`).join('')}
      </ul>
    </div>`
    )
    .join('');
}

function renderEducation() {
  const container = document.getElementById('educationCards');
  container.innerHTML = PROFILE_DATA.pendidikan
    .map(
      (edu, i) => `
    <div class="edu-card stagger-item" style="--i:${i}">
      <div class="edu-card__header">
        <h3 class="edu-card__degree">${esc(edu.gelar)}</h3>
        <span class="edu-card__period">${esc(edu.periode)}</span>
      </div>
      <div class="edu-card__institution">${esc(edu.institusi)} — ${esc(edu.jurusan)}</div>
      ${edu.ipk ? `<div class="edu-card__ipk">IPK: ${esc(edu.ipk)}</div>` : ''}
      ${edu.deskripsi ? `<p class="edu-card__desc">${esc(edu.deskripsi)}</p>` : ''}
      ${
        edu.mataKuliahRelevan.length
          ? `<div class="edu-card__courses">${edu.mataKuliahRelevan.map((mk) => `<span class="edu-card__course-tag">${esc(mk)}</span>`).join('')}</div>`
          : ''
      }
    </div>`
    )
    .join('');
}

function renderProjects() {
  const container = document.getElementById('projectsGrid');
  container.innerHTML = PROFILE_DATA.proyek
    .map(
      (proj, i) => `
    <div class="project-card reveal" style="--stagger:${Math.min(i, 3)}">
      <div class="project-card__info">
        <div class="project-card__number">${esc(proj.nomor)}</div>
        <h3 class="project-card__title">${esc(proj.judul)}</h3>
        <div class="project-card__subtitle">${esc(proj.subjudul)}</div>
        <p class="project-card__desc">${esc(proj.deskripsi)}</p>
        ${
          proj.statistik
            ? `<div class="project-card__stats">
                ${Object.entries(proj.statistik).map(([k, v]) => `<div class="project-card__stat"><div class="project-card__stat-value">${esc(v)}</div><div class="project-card__stat-label">${esc(k)}</div></div>`).join('')}
              </div>`
            : ''
        }
        <div class="project-card__tech">
          ${proj.teknologi.map((t) => `<span class="project-card__tech-tag">${esc(t)}</span>`).join('')}
        </div>
        <div class="project-card__links">
          ${proj.linkDemo && proj.linkDemo !== '#' ? `<a href="${esc(proj.linkDemo)}" target="_blank" class="btn btn--primary" style="padding:0.5rem 1rem;font-size:0.8rem">Demo ${ICONS.link}</a>` : ''}
          ${proj.linkRepo && proj.linkRepo !== '#' ? `<a href="${esc(proj.linkRepo)}" target="_blank" class="btn btn--outline" style="padding:0.5rem 1rem;font-size:0.8rem">Kode ${ICONS.code}</a>` : ''}
          ${(!proj.linkDemo || proj.linkDemo === '#') && (!proj.linkRepo || proj.linkRepo === '#') ? '<span class="text-muted" style="font-size:0.8rem">Link akan ditambahkan</span>' : ''}
        </div>
      </div>
      <div class="project-card__image">
        ${
          proj.gambarUrl
            ? `<img src="${esc(proj.gambarUrl)}" alt="${esc(proj.judul)}" loading="lazy" />`
            : `<div class="project-card__preview">
                <div class="project-card__preview-num">${esc(proj.nomor)}</div>
                <div class="project-card__preview-body">
                  <span class="project-card__preview-label">${esc(proj.subjudul)}</span>
                  <div class="project-card__preview-title">${esc(proj.judul)}</div>
                  <div class="project-card__preview-pills">
                    ${proj.teknologi.slice(0, 3).map((t) => `<span class="project-card__preview-pill">${esc(t)}</span>`).join('')}
                  </div>
                </div>
              </div>`
        }
      </div>
    </div>`
    )
    .join('');
}

function renderSkills() {
  const groups = {
    bahasa: {
      label: 'Bahasa Pemrograman',
      desc: 'Bahasa inti untuk logika aplikasi web, mobile, dan skrip otomasi.',
    },
    framework: {
      label: 'Framework & Library',
      desc: 'Ekosistem pengembangan cepat untuk frontend, backend, dan IoT.',
    },
    tools: {
      label: 'Tools & Platform',
      desc: 'Alat kolaborasi, desain UI/UX, pengujian API, dan deployment.',
    },
    database: {
      label: 'Database',
      desc: 'Perancangan dan pengelolaan basis data relasional maupun NoSQL.',
    },
    lainnya: {
      label: 'Keterampilan Lainnya',
      desc: 'Metodologi pengembangan, arsitektur API, dan optimasi SEO.',
    },
  };

  const blackSkills = new Set(['Laravel', 'Java', 'Figma', 'MySQL']);
  const greenSkills = new Set(['JavaScript']);

  const container = document.getElementById('skillsGrid');
  container.innerHTML = Object.entries(groups)
    .filter(([key]) => PROFILE_DATA.keterampilan[key]?.length)
    .map(
      ([key, info], i) => `
    <div class="skill-group stagger-item" style="--i:${i}">
      <div class="skill-group__title">${esc(info.label)}</div>
      <p class="skill-group__desc">${esc(info.desc)}</p>
      <div class="skill-group__tags">
        ${PROFILE_DATA.keterampilan[key]
          .map((s) => {
            const variantClass = greenSkills.has(s)
              ? ' skill-tag--green'
              : blackSkills.has(s)
              ? ' skill-tag--black'
              : '';
            return `<span class="skill-tag${variantClass}">${esc(s)}</span>`;
          })
          .join('')}
      </div>
    </div>`
    )
    .join('');
}

function renderCertifications() {
  const container = document.getElementById('certsList');
  container.innerHTML = PROFILE_DATA.sertifikasi
    .map(
      (c, i) => `
    <div class="cert-item stagger-item" style="--i:${i}">
      <div class="cert-item__icon">${ICONS.cert}</div>
      <div>
        <div class="cert-item__name">${esc(c.nama)}</div>
        <div class="cert-item__issuer">${esc(c.penerbit)}</div>
        <div class="cert-item__year">${esc(c.tahun)}</div>
        ${c.deskripsi ? `<p class="cert-item__desc">${esc(c.deskripsi)}</p>` : ''}
      </div>
    </div>`
    )
    .join('');
}

function renderContact() {
  const channels = [];
  const k = PROFILE_DATA.kontak;
  if (k.email) channels.push({ icon: ICONS.email, label: 'Email', value: k.email, href: `mailto:${k.email}` });
  if (k.whatsapp) channels.push({ icon: ICONS.whatsapp, label: 'WhatsApp', value: k.whatsapp, href: `https://wa.me/${k.whatsapp.replace(/[^0-9]/g, '')}` });
  if (k.github) channels.push({ icon: ICONS.github, label: 'GitHub', value: k.githubUsername || 'GitHub', href: k.github });
  if (k.linkedin) channels.push({ icon: ICONS.linkedin, label: 'LinkedIn', value: 'LinkedIn Profile', href: k.linkedin });
  if (k.instagram) channels.push({ icon: ICONS.instagram, label: 'Instagram', value: k.instagramHandle || 'Instagram', href: k.instagram });

  const container = document.getElementById('contactChannels');
  container.innerHTML = channels
    .map(
      (ch, i) => `
    <a href="${esc(ch.href)}" target="_blank" class="contact-channel stagger-item" style="--i:${i}">
      <div class="contact-channel__icon">${ch.icon}</div>
      <div>
        <div class="contact-channel__label">${esc(ch.label)}</div>
        <div class="contact-channel__value">${esc(ch.value)}</div>
      </div>
    </a>`
    )
    .join('');
}

function renderFooter() {
  const year = new Date().getFullYear();
  document.getElementById('footerCopy').textContent = `© ${year} ${PROFILE_DATA.personal.namaLengkap}. Semua hak dilindungi.`;

  const socials = [];
  const k = PROFILE_DATA.kontak;
  if (k.github) socials.push({ icon: ICONS.github, href: k.github, label: 'GitHub' });
  if (k.linkedin) socials.push({ icon: ICONS.linkedin, href: k.linkedin, label: 'LinkedIn' });
  if (k.instagram) socials.push({ icon: ICONS.instagram, href: k.instagram, label: 'Instagram' });
  if (k.email) socials.push({ icon: ICONS.email, href: `mailto:${k.email}`, label: 'Email' });

  const container = document.getElementById('footerSocials');
  container.innerHTML = socials
    .map(
      (s) => `<a href="${esc(s.href)}" target="_blank" class="footer__social-link" aria-label="${esc(s.label)}">${s.icon}</a>`
    )
    .join('');
}

// ═══════════════════════════════════════════════════════════════
//  INTERACTIONS & BEHAVIORS
// ═══════════════════════════════════════════════════════════════

// ─── Scroll Reveal ──────────────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => {
    if (!el.closest('#hero')) {
      observer.observe(el);
    }
  });
}

function revealHero() {
  document.querySelectorAll('#hero .reveal').forEach((el) => {
    el.classList.add('visible');
  });
}

// ─── Scroll Progress Bar ────────────────────────────────────────
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  const update = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
    bar.style.transform = `scaleX(${progress})`;
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ─── Animated Stat Counters ─────────────────────────────────────
function initStatCounters() {
  const statsContainer = document.getElementById('aboutStats');
  if (!statsContainer) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);

        const values = entry.target.querySelectorAll('.stat-card__value');
        values.forEach((el) => {
          const raw = el.textContent.trim();
          const match = raw.match(/^(\d+)(.*)$/);
          if (!match || prefersReduced) return;

          const target = parseInt(match[1], 10);
          const suffix = match[2] || '';
          const duration = 900;
          const start = performance.now();

          const step = (now) => {
            const elapsed = now - start;
            const t = Math.min(elapsed / duration, 1);
            // easeOutExpo
            const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
            el.textContent = Math.round(eased * target) + suffix;
            if (t < 1) requestAnimationFrame(step);
          };

          el.textContent = '0' + suffix;
          requestAnimationFrame(step);
        });
      });
    },
    { threshold: 0.3 }
  );

  observer.observe(statsContainer);
}

// ─── Card Spotlight (Desktop) ───────────────────────────────────
function initCardSpotlight() {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const selector = '.project-card, .stat-card, .skill-group, .cert-item, .edu-card';
  document.querySelectorAll(selector).forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
}

// ─── Navbar scroll state ────────────────────────────────────────
function initNavScroll() {
  const nav = document.getElementById('mainNav');
  const links = document.querySelectorAll('.nav__link');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);

    // Active link tracking
    const sections = document.querySelectorAll('.section[id]');
    let current = '';
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 120) {
        current = sec.id;
      }
    });
    links.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
}

// ─── Mobile nav toggle ─────────────────────────────────────────
function initNavToggle() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });

  // Close on link click
  links.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

// ─── Back to top button ─────────────────────────────────────────
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─── Cursor glow (desktop, smooth lerp) ────────────────────────
function initCursorGlow() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const glow = document.getElementById('cursorGlow');
  if (!glow) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    const isInteractive = e.target.closest('a, button, .project-card, .stat-card, .skill-tag');
    glow.classList.toggle('active', Boolean(isInteractive));
  });

  function animate() {
    currentX += (targetX - currentX) * 0.14;
    currentY += (targetY - currentY) * 0.14;
    glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

// ─── Toast Notification ─────────────────────────────────────────
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
}

// ─── Contact form handler ───────────────────────────────────────
function handleContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('formName').value;
  const email = document.getElementById('formEmail').value;
  const message = document.getElementById('formMessage').value;

  // Create mailto link
  const subject = encodeURIComponent(`Pesan Portofolio dari ${name}`);
  const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
  window.open(`mailto:${PROFILE_DATA.kontak.email}?subject=${subject}&body=${body}`);

  showToast('Membuka aplikasi email untuk mengirim pesan...');

  // Reset form
  e.target.reset();
}

// ─── Page loader ────────────────────────────────────────────────
function hideLoader() {
  const loader = document.getElementById('pageLoader');
  loader.classList.add('hidden');
  revealHero();
  setTimeout(() => loader.remove(), 600);
}

// ═══════════════════════════════════════════════════════════════
//  INITIALIZE
// ═══════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  // Render all sections from data
  renderNavLogo();
  renderHero();
  renderAbout();
  renderExperience();
  renderEducation();
  renderProjects();
  renderSkills();
  renderCertifications();
  renderContact();
  renderFooter();

  // Init behaviors
  initScrollReveal();
  initScrollProgress();
  initStatCounters();
  initCardSpotlight();
  initNavScroll();
  initNavToggle();
  initBackToTop();
  initCursorGlow();

  // Hide loader after short delay
  setTimeout(hideLoader, 500);
});
