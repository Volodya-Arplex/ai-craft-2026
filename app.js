// ============================================================================
// AI CRAFT 2026 — Interactive Logic, Animations & Canvas Engine
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  initAnimatedFavicon();
  initAmbientCanvas();
  initScrollEffects();
  initHeroTilt();
  initMagneticButtons();
  renderCourses('all');
  initCourseFilters();
  renderPdfLibrary();
  initPromptLab();
  renderStackMatrix();
  initTrackQuiz();
  renderFAQ();
  initModal();
  initScrollReveal();
});

// ----------------------------------------------------------------------------
// 0. Animated AI-DNA Browser Tab Favicon (64x64 Canvas -> DataURL)
// ----------------------------------------------------------------------------
function initAnimatedFavicon() {
  const link = document.getElementById('dynamic-favicon') || (() => {
    const el = document.createElement('link');
    el.id = 'dynamic-favicon';
    el.rel = 'icon';
    document.head.appendChild(el);
    return el;
  })();

  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return;

  let phase = 0;

  function drawFrame() {
    phase += 0.16;
    ctx.clearRect(0, 0, size, size);

    // Rounded dark neumorphic badge
    const r = 16;
    ctx.beginPath();
    ctx.moveTo(r + 3, 3);
    ctx.lineTo(size - r - 3, 3);
    ctx.quadraticCurveTo(size - 3, 3, size - 3, r + 3);
    ctx.lineTo(size - 3, size - r - 3);
    ctx.quadraticCurveTo(size - 3, size - 3, size - r - 3, size - 3);
    ctx.lineTo(r + 3, size - 3);
    ctx.quadraticCurveTo(3, size - 3, 3, size - r - 3);
    ctx.lineTo(3, r + 3);
    ctx.quadraticCurveTo(3, 3, r + 3, 3);
    ctx.closePath();

    const bgGrad = ctx.createLinearGradient(0, 0, size, size);
    bgGrad.addColorStop(0, '#2a2c34');
    bgGrad.addColorStop(1, '#16171b');
    ctx.fillStyle = bgGrad;
    ctx.fill();

    // Rotating neon gradient border
    const gx = 32 + Math.cos(phase * 0.7) * 32;
    const gy = 32 + Math.sin(phase * 0.7) * 32;
    const borderGrad = ctx.createLinearGradient(gx, gy, 64 - gx, 64 - gy);
    borderGrad.addColorStop(0, '#ff2a70');
    borderGrad.addColorStop(0.5, '#a855f7');
    borderGrad.addColorStop(1, '#3ee4ff');
    ctx.lineWidth = 4;
    ctx.strokeStyle = borderGrad;
    ctx.stroke();

    // Animated 3D mini AI-DNA double helix inside the icon
    const rows = 5;
    for (let i = 0; i < rows; i++) {
      const y = 14 + i * 9;
      const t = phase + i * 0.95;
      const x1 = 32 + Math.sin(t) * 14;
      const z1 = Math.cos(t);
      const x2 = 32 + Math.sin(t + Math.PI) * 14;
      const z2 = Math.cos(t + Math.PI);

      // Glowing rung
      const rungGrad = ctx.createLinearGradient(x1, y, x2, y);
      rungGrad.addColorStop(0, '#ff2a70');
      rungGrad.addColorStop(0.5, '#c084fc');
      rungGrad.addColorStop(1, '#3ee4ff');
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
      ctx.strokeStyle = rungGrad;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Depth-sorted nucleotides
      const pair = [
        { x: x1, z: z1, color: '#ff2a70' },
        { x: x2, z: z2, color: '#3ee4ff' }
      ].sort((a, b) => a.z - b.z);

      for (const n of pair) {
        const nr = 3.2 + (n.z + 1) * 1.4;
        ctx.beginPath();
        ctx.arc(n.x, y, nr, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();

        if (n.z > 0) {
          ctx.beginPath();
          ctx.arc(n.x, y, nr * 0.42, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
      }
    }

    link.type = 'image/png';
    link.href = c.toDataURL('image/png');
  }

  drawFrame();
  setInterval(drawFrame, 130);
}

// ----------------------------------------------------------------------------
// 1. 3D AI-DNA Double Helix + Neural Synapses Ambient Canvas
// ----------------------------------------------------------------------------
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: width * 0.5, y: height * 0.5, active: false };
  let smoothMouseX = width * 0.5;
  let smoothMouseY = height * 0.5;
  let scrollY = window.scrollY || 0;
  let smoothScroll = scrollY;
  let time = 0;

  // Floating neural background nodes
  const particleCount = Math.min(68, Math.floor((width * height) / 21000));
  const particles = [];
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      r: Math.random() * 1.8 + 0.7,
      hue: Math.random() > 0.5 ? 'cyan' : 'pink',
      phase: Math.random() * Math.PI * 2
    });
  }

  // Neural data pulses traveling along the DNA strands
  const pulses = Array.from({ length: 8 }, (_, idx) => ({
    t: Math.random(),
    speed: 0.0022 + Math.random() * 0.0025,
    strand: idx % 2,
    helixIdx: idx % 2
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY || 0;
  }, { passive: true });

  function drawHelix(cfg) {
    const {
      centerX,
      angle,
      radius,
      nodeCount,
      twistSpeed,
      phaseOffset,
      alphaScale,
      helixIdx
    } = cfg;

    const span = height + 260;
    const startY = -130;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);

    // Subtle mouse parallax shift
    const mxShift = ((smoothMouseX / width) - 0.5) * 28 * alphaScale;
    const myShift = ((smoothMouseY / height) - 0.5) * 18 * alphaScale;

    const strandA = [];
    const strandB = [];

    for (let i = 0; i < nodeCount; i++) {
      const frac = i / (nodeCount - 1);
      const localY = startY + frac * span;
      const theta = frac * Math.PI * 4.4 + time * twistSpeed + smoothScroll * 0.0032 + phaseOffset;

      const x1 = Math.sin(theta) * radius;
      const z1 = Math.cos(theta); // -1..1 depth
      const x2 = Math.sin(theta + Math.PI) * radius;
      const z2 = Math.cos(theta + Math.PI);

      // Rotate around canvas center for diagonal editorial flow
      const cy = localY - height * 0.5;
      const px1 = centerX + mxShift + x1 * cosA - cy * sinA;
      const py1 = height * 0.5 + myShift + x1 * sinA + cy * cosA;

      const px2 = centerX + mxShift + x2 * cosA - cy * sinA;
      const py2 = height * 0.5 + myShift + x2 * sinA + cy * cosA;

      strandA.push({ x: px1, y: py1, z: z1, frac });
      strandB.push({ x: px2, y: py2, z: z2, frac });
    }

    // 1. Draw glowing base-pair rungs connecting the two strands
    for (let i = 0; i < nodeCount; i++) {
      const a = strandA[i];
      const b = strandB[i];
      const depthAvg = (a.z + b.z) * 0.5;
      const rungAlpha = (0.16 + (depthAvg + 1) * 0.14) * alphaScale;

      const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      grad.addColorStop(0, `rgba(255, 42, 112, ${rungAlpha})`);
      grad.addColorStop(0.5, `rgba(168, 85, 247, ${rungAlpha * 0.85})`);
      grad.addColorStop(1, `rgba(62, 228, 255, ${rungAlpha})`);

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Tiny midpoint synapse dot on every second rung
      if (i % 2 === 0) {
        const midX = (a.x + b.x) * 0.5;
        const midY = (a.y + b.y) * 0.5;
        ctx.beginPath();
        ctx.arc(midX, midY, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${rungAlpha * 0.9})`;
        ctx.fill();
      }
    }

    // 2. Draw smooth backbone curves for both strands
    const drawBackbone = (pts, rgb) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const depth = (p1.z + 1) * 0.5; // 0..1
        const alpha = (0.15 + depth * 0.42) * alphaScale;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
        ctx.lineWidth = 1.1 + depth * 1.8;
        ctx.stroke();
      }
    };

    drawBackbone(strandA, '255, 42, 112');
    drawBackbone(strandB, '62, 228, 255');

    // 3. Draw 3D depth-sorted nucleotide nodes
    const allNodes = [
      ...strandA.map((p) => ({ ...p, color: '255, 42, 112' })),
      ...strandB.map((p) => ({ ...p, color: '62, 228, 255' }))
    ].sort((u, v) => u.z - v.z);

    for (const n of allNodes) {
      const depth = (n.z + 1) * 0.5; // 0 (far) -> 1 (near)
      const r = (1.8 + depth * 3.4) * alphaScale;
      const alpha = (0.22 + depth * 0.68) * alphaScale;

      // Soft outer halo for near nodes
      if (depth > 0.45) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.color}, ${alpha * 0.16})`;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${n.color}, ${alpha})`;
      ctx.fill();

      // Bright core glint
      ctx.beginPath();
      ctx.arc(n.x, n.y, r * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.85})`;
      ctx.fill();
    }

    // 4. Draw traveling AI data pulses along this helix
    for (const pulse of pulses) {
      if (pulse.helixIdx !== helixIdx) continue;
      pulse.t = (pulse.t + pulse.speed) % 1;
      const pts = pulse.strand === 0 ? strandA : strandB;
      const idxFloat = pulse.t * (pts.length - 1);
      const i0 = Math.floor(idxFloat);
      const i1 = Math.min(pts.length - 1, i0 + 1);
      const localF = idxFloat - i0;

      const px = pts[i0].x + (pts[i1].x - pts[i0].x) * localF;
      const py = pts[i0].y + (pts[i1].y - pts[i0].y) * localF;
      const pColor = pulse.strand === 0 ? '255, 42, 112' : '62, 228, 255';

      const glow = ctx.createRadialGradient(px, py, 0, px, py, 16 * alphaScale);
      glow.addColorStop(0, `rgba(255, 255, 255, ${0.95 * alphaScale})`);
      glow.addColorStop(0.35, `rgba(${pColor}, ${0.7 * alphaScale})`);
      glow.addColorStop(1, `rgba(${pColor}, 0)`);

      ctx.beginPath();
      ctx.arc(px, py, 16 * alphaScale, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();
    }
  }

  function draw() {
    time += 0.016;
    smoothMouseX += (mouse.x - smoothMouseX) * 0.05;
    smoothMouseY += (mouse.y - smoothMouseY) * 0.05;
    smoothScroll += (scrollY - smoothScroll) * 0.08;

    ctx.clearRect(0, 0, width, height);

    // Background neural particles & interactive synapses
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      if (mouse.active) {
        const dxm = mouse.x - p.x;
        const dym = mouse.y - p.y;
        const distM = Math.hypot(dxm, dym);
        if (distM < 190) {
          p.x += dxm * 0.0028;
          p.y += dym * 0.0028;
        }
      }

      const pulseA = 0.24 + Math.sin(time * 2 + p.phase) * 0.14;
      const rgb = p.hue === 'cyan' ? '62, 228, 255' : '255, 42, 112';

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${pulseA})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.12;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(62, 228, 255, ${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    // Primary AI-DNA Double Helix (Right-side sweeping diagonal)
    drawHelix({
      centerX: width > 900 ? width * 0.84 : width * 0.88,
      angle: -0.22,
      radius: width > 900 ? 84 : 52,
      nodeCount: 34,
      twistSpeed: 0.75,
      phaseOffset: 0,
      alphaScale: 1,
      helixIdx: 0
    });

    // Secondary Deeper AI-DNA Helix (Left-side subtle counter-twist)
    if (width > 760) {
      drawHelix({
        centerX: width * 0.12,
        angle: 0.24,
        radius: 60,
        nodeCount: 28,
        twistSpeed: -0.52,
        phaseOffset: 2.1,
        alphaScale: 0.65,
        helixIdx: 1
      });
    }

    requestAnimationFrame(draw);
  }

  draw();
}

// ----------------------------------------------------------------------------
// 2. Navbar Scroll State & Progress Bar
// ----------------------------------------------------------------------------
function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  const progress = document.getElementById('scrollProgress');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progress) progress.style.width = `${pct}%`;
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 24);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu simple smooth jump toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      const target = document.getElementById('courses');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

// ----------------------------------------------------------------------------
// 3. Subtle 3D Tilt on Hero Image
// ----------------------------------------------------------------------------
function initHeroTilt() {
  const card = document.getElementById('heroTiltCard');
  if (!card) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  });
}

// ----------------------------------------------------------------------------
// 4. Magnetic Buttons
// ----------------------------------------------------------------------------
function initMagneticButtons() {
  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ----------------------------------------------------------------------------
// 5. Render Courses Grid with Cursor Spotlight
// ----------------------------------------------------------------------------
let currentCourseFilter = 'all';
let currentCourseQuery = '';

function renderCourses(filter = currentCourseFilter, query = currentCourseQuery) {
  const grid = document.getElementById('coursesGrid');
  if (!grid) return;

  currentCourseFilter = filter;
  currentCourseQuery = query.trim().toLowerCase();

  let list = filter === 'all'
    ? COURSES_DATA
    : COURSES_DATA.filter((c) => c.level === filter);

  if (currentCourseQuery) {
    list = list.filter((c) => {
      const hay = [
        c.title,
        c.shortDesc,
        c.levelLabel,
        ...c.tools,
        ...c.syllabus.map((s) => `${s.title} ${s.desc}`)
      ].join(' ').toLowerCase();
      return hay.includes(currentCourseQuery);
    });
  }

  if (list.length === 0) {
    grid.innerHTML = `<div class="courses-empty">Ничего не найдено по запросу «${query}». Попробуй «видео», «промпт», «фото» или «Cursor».</div>`;
    return;
  }

  grid.innerHTML = list.map((course) => {
    const badgeClass =
      course.level === 'pro' ? 'level-badge level-pro' :
      course.level === 'mid' ? 'level-badge level-mid' :
      'level-badge';

    return `
      <article class="course-card reveal visible" data-course-id="${course.id}" tabindex="0" role="button" aria-label="Открыть программу курса ${course.title}">
        <div class="course-thumb">
          <img src="${course.image}" alt="${course.title}" loading="lazy" />
          <div class="course-thumb-overlay">
            <span class="course-num">КУРС ${course.num}</span>
            <span class="${badgeClass}">${course.levelLabel}</span>
          </div>
        </div>
        <div class="course-body">
          <h3 class="course-title">${course.title}</h3>
          <p class="course-desc">${course.shortDesc}</p>
          <div class="course-tools">
            ${course.tools.slice(0, 4).map((t) => `<span class="mini-tag">${t}</span>`).join('')}
          </div>
          <div class="course-footer">
            <span>${course.duration}</span>
            <span class="course-open-link">Программа <span>→</span></span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Attach spotlight & modal triggers
  grid.querySelectorAll('.course-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });

    const open = () => openCourseModal(card.dataset.courseId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function renderPdfLibrary() {
  const grid = document.getElementById('libraryGrid');
  if (!grid) return;

  grid.innerHTML = COURSES_DATA.map((course) => `
    <article class="library-card reveal visible">
      <div class="library-head">
        <div>
          <span class="library-kicker">КУРС ${course.num} · ${course.levelLabel}</span>
          <h3 class="library-title">${course.title}</h3>
        </div>
        <a href="${course.fullPdf}" download class="btn btn-primary btn-sm" title="Скачать полный учебник курса ${course.num}">
          ↓ Весь PDF
        </a>
      </div>

      <div class="library-chapters">
        ${course.syllabus.map((ch, idx) => {
          const chPdf = `assets/pdfs/${course.num}-ch${idx + 1}.pdf`;
          return `
            <div class="library-ch-row">
              <div class="library-ch-info">
                <span class="library-ch-title">${ch.title}</span>
                <span class="library-ch-tag">${ch.tag}</span>
              </div>
              <a href="${chPdf}" download class="pdf-chip" title="Скачать PDF главы ${idx + 1}">↓ PDF</a>
            </div>
          `;
        }).join('')}
      </div>
    </article>
  `).join('');
}

function initCourseFilters() {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCourses(btn.dataset.filter, currentCourseQuery);
    });
  });

  const searchInput = document.getElementById('courseSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderCourses(currentCourseFilter, e.target.value);
    });
  }
}

// ----------------------------------------------------------------------------
// 6. Interactive Prompt Lab
// ----------------------------------------------------------------------------
function initPromptLab() {
  const tabsEl = document.getElementById('labTabs');
  const breakdownEl = document.getElementById('labBreakdown');
  const badgeEl = document.getElementById('labBadge');
  const codeEl = document.getElementById('labCode');
  const tipEl = document.getElementById('labTip');
  const copyBtn = document.getElementById('labCopyBtn');

  if (!tabsEl) return;

  let currentPromptText = '';

  const renderTab = (id) => {
    const item = PROMPT_LAB_DATA.find((x) => x.id === id) || PROMPT_LAB_DATA[0];
    currentPromptText = item.code;

    tabsEl.querySelectorAll('.lab-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.id === item.id);
    });

    breakdownEl.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <div class="formula-list">
        ${item.formula.map((f) => `
          <div class="formula-item">
            <div class="formula-key">${f.key}</div>
            <div class="formula-val">${f.val}</div>
          </div>
        `).join('')}
      </div>
    `;

    badgeEl.textContent = item.badge;
    codeEl.textContent = item.code;
    tipEl.innerHTML = `<strong>${item.tip.split(':')[0]}:</strong>${item.tip.split(':').slice(1).join(':')}`;
  };

  tabsEl.innerHTML = PROMPT_LAB_DATA.map((item, idx) => `
    <button class="lab-tab ${idx === 0 ? 'active' : ''}" data-id="${item.id}" type="button">
      ${item.label}
    </button>
  `).join('');

  tabsEl.querySelectorAll('.lab-tab').forEach((btn) => {
    btn.addEventListener('click', () => renderTab(btn.dataset.id));
  });

  copyBtn.addEventListener('click', () => copyTextToClipboard(currentPromptText, copyBtn));
  renderTab(PROMPT_LAB_DATA[0].id);
}

// ----------------------------------------------------------------------------
// 7. 2026 AI Stack Matrix
// ----------------------------------------------------------------------------
function renderStackMatrix() {
  const grid = document.getElementById('matrixGrid');
  if (!grid) return;

  grid.innerHTML = STACK_MATRIX.map((block) => `
    <article class="matrix-card reveal">
      <div class="matrix-top">
        <h3 class="matrix-cat">${block.category}</h3>
        <span class="matrix-year">${block.year}</span>
      </div>
      <div class="matrix-rows">
        ${block.items.map((row) => `
          <div class="matrix-row">
            <span class="matrix-tool">${row.tool}</span>
            <span class="matrix-why">${row.why}</span>
          </div>
        `).join('')}
      </div>
    </article>
  `).join('');
}

// ----------------------------------------------------------------------------
// 8. Interactive Track Finder Quiz
// ----------------------------------------------------------------------------
function initTrackQuiz() {
  const options = document.querySelectorAll('.quiz-opt');
  const resultBox = document.getElementById('quizResult');
  if (!resultBox) return;

  const renderTrack = (key) => {
    const rec = TRACK_RECOMMENDATIONS[key] || TRACK_RECOMMENDATIONS.content;
    resultBox.innerHTML = `
      <div class="quiz-result-label">${rec.label}</div>
      <h3>${rec.title}</h3>
      <p>${rec.desc}</p>
      <div class="quiz-steps">
        ${rec.steps.map((s, idx) => `
          <div class="quiz-step-row">
            <span class="quiz-step-num">${idx + 1}</span>
            <span>${s}</span>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-primary btn-sm" type="button" id="quizOpenCourseBtn">
        Открыть главный курс трека →
      </button>
    `;

    const openBtn = document.getElementById('quizOpenCourseBtn');
    if (openBtn) {
      openBtn.addEventListener('click', () => openCourseModal(rec.courseId));
    }
  };

  options.forEach((btn) => {
    btn.addEventListener('click', () => {
      options.forEach((o) => o.classList.remove('active'));
      btn.classList.add('active');
      renderTrack(btn.dataset.track);
    });
  });

  renderTrack('content');
}

// ----------------------------------------------------------------------------
// 9. FAQ Accordion
// ----------------------------------------------------------------------------
function renderFAQ() {
  const list = document.getElementById('faqList');
  if (!list) return;

  list.innerHTML = FAQ_DATA.map((item, idx) => `
    <div class="faq-item reveal ${idx === 0 ? 'open' : ''}">
      <button class="faq-question" type="button" aria-expanded="${idx === 0 ? 'true' : 'false'}">
        <span>${item.q}</span>
        <span class="faq-plus">+</span>
      </button>
      <div class="faq-answer" style="${idx === 0 ? 'max-height: 260px;' : ''}">
        <div class="faq-answer-inner">${item.a}</div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      list.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('open');
        el.querySelector('.faq-answer').style.maxHeight = null;
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// ----------------------------------------------------------------------------
// 10. Full Course Detail Modal
// ----------------------------------------------------------------------------
let activeModalPrompt = '';

function initModal() {
  const backdrop = document.getElementById('courseModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const copyBtn = document.getElementById('modalCopyBtn');

  if (!backdrop) return;

  const close = () => {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
  });

  copyBtn.addEventListener('click', () => copyTextToClipboard(activeModalPrompt, copyBtn));
}

function openCourseModal(courseId) {
  const course = COURSES_DATA.find((c) => c.id === courseId);
  const backdrop = document.getElementById('courseModal');
  if (!course || !backdrop) return;

  document.getElementById('modalImage').src = course.image;
  document.getElementById('modalImage').alt = course.title;
  document.getElementById('modalNum').textContent = `КУРС ${course.num}`;
  document.getElementById('modalLevel').textContent = course.levelLabel;
  document.getElementById('modalDuration').textContent = course.duration;
  document.getElementById('modalTitle').textContent = course.title;

  const fullPdfBtn = document.getElementById('modalFullPdfBtn');
  if (fullPdfBtn && course.fullPdf) {
    fullPdfBtn.href = course.fullPdf;
    fullPdfBtn.setAttribute('download', `${course.num}-${course.id}-full.pdf`);
  }

  document.getElementById('modalTools').innerHTML = course.tools
    .map((t) => `<span class="mini-tag">${t}</span>`)
    .join('');

  document.getElementById('modalSyllabus').innerHTML = course.syllabus
    .map((s, idx) => {
      const chPdf = `assets/pdfs/${course.num}-ch${idx + 1}.pdf`;
      return `
      <div class="syllabus-item">
        <div class="syllabus-head">
          <span class="syllabus-title">${s.title}</span>
          <div class="syllabus-actions">
            <span class="syllabus-tag">${s.tag}</span>
            <a href="${chPdf}" download class="pdf-chip" onclick="event.stopPropagation()">↓ PDF главы</a>
          </div>
        </div>
        <p class="syllabus-desc">${s.desc}</p>
      </div>
    `;
    }).join('');

  document.getElementById('modalPromptTitle').textContent = course.promptTitle;
  document.getElementById('modalPromptCode').textContent = course.promptCode;
  activeModalPrompt = course.promptCode;

  document.getElementById('modalMistakes').innerHTML = course.mistakes
    .map((m) => `
      <div class="mistake-card">
        <strong>✕ ${m.title}</strong>
        <span>${m.text}</span>
      </div>
    `).join('');

  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalPanel').scrollTop = 0;
}

// ----------------------------------------------------------------------------
// 11. Scroll Reveal Observer & Clipboard Helper
// ----------------------------------------------------------------------------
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
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function copyTextToClipboard(text, buttonEl) {
  const done = () => {
    const prev = buttonEl.textContent;
    buttonEl.classList.add('copied');
    buttonEl.textContent = '✓ Скопировано';
    setTimeout(() => {
      buttonEl.classList.remove('copied');
      buttonEl.textContent = prev;
    }, 1800);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (_) {}
  document.body.removeChild(ta);
  cb();
}
