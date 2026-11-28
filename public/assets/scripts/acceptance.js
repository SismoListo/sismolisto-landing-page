/* Landing Page acceptance interactions: HU-003, HU-004, HU-005, HU-006, HU-008, HU-009, HU-012, HU-013, HU-016, HU-018, HU-023. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const ACCOUNT_KEY = 'sismolisto_demo_account_v1';
  const SESSION_KEY = 'sismolisto_demo_session_v1';

  const accountDialog = $('#account-dialog');
  let account = null;
  try {
    const raw = localStorage.getItem(ACCOUNT_KEY);
    if (raw) account = JSON.parse(raw);
  } catch { account = null; }

  const demoVerifier = value => {
    let n = 2166136261;
    for (const ch of `academic-demo-only:${value}`) {
      n ^= ch.charCodeAt(0);
      n = Math.imul(n, 16777619);
    }
    return (n >>> 0).toString(16);
  };

  const clearFeedback = s => { const el = $(s); if (el) el.textContent = ''; };
  const clearProblems = form => form.querySelectorAll('.is-invalid').forEach(el => {
    el.classList.remove('is-invalid');
    el.removeAttribute('aria-invalid');
  });
  const fieldProblem = (input, msg, fb) => {
    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
    $(fb).textContent = msg;
    input.focus();
  };

  /* HU-005 & HU-006: Registro e Inicio de sesión */
  function switchAccount(mode) {
    const isReg = mode === 'register';
    $('#register-form').hidden = !isReg;
    $('#login-form').hidden = isReg;
    $('#account-title').textContent = isReg ? 'Crea tu cuenta' : 'Inicia sesión';
    $('#account-subtitle').textContent = isReg
      ? 'Empieza tu preparación en menos de 2 minutos.'
      : 'Accede a tu progreso y actividades guardadas.';
    clearFeedback('#register-feedback');
    clearFeedback('#login-feedback');
  }

  function openAccount(mode = null) {
    const targetMode = mode || (account ? 'login' : 'register');
    switchAccount(targetMode);
    if (!accountDialog.open) accountDialog.showModal();
  }

  $$('.open-register-trigger').forEach(btn => btn.addEventListener('click', () => {
    closeMobileDrawer();
    openAccount('register');
  }));
  $$('.open-login-trigger').forEach(btn => btn.addEventListener('click', () => {
    closeMobileDrawer();
    openAccount('login');
  }));
  $('#switch-to-login').addEventListener('click', () => switchAccount('login'));
  $('#switch-to-register').addEventListener('click', () => switchAccount('register'));
  $('#account-close').addEventListener('click', () => accountDialog.close());

  /* HU-016 E2: Abrir política desde registro conserva datos */
  $('#register-policy').addEventListener('click', () => $('#privacy-dialog').showModal());
  $('#privacy-close-x')?.addEventListener('click', () => $('#privacy-dialog').close());

  /* Pills de rol en registro */
  $$('[data-register-role]').forEach(btn => btn.addEventListener('click', () => {
    $$('[data-register-role]').forEach(b => b.classList.toggle('is-selected', b === btn));
    $('#register-role').value = btn.dataset.registerRole;
  }));

  /* HU-018: CTA principal Comenzar mi preparación */
  $$('.primary-cta-trigger').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    openAccount(account ? 'login' : 'register');
  }));

  document.addEventListener('sismolisto:open-account', e => {
    openAccount(e.detail?.mode || 'register');
  });

  function closeMobileDrawer() {
    const nav = $('#site-nav');
    const toggle = $('#menu-toggle');
    const backdrop = $('#nav-backdrop');
    nav?.classList.remove('is-open');
    backdrop?.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
  }

  $('#register-form').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    clearProblems(form);
    clearFeedback('#register-feedback');
    const name = $('#register-name').value.trim();
    const email = $('#register-email').value.trim().toLowerCase();
    const password = $('#register-password').value;
    const role = $('#register-role').value;

    if (name.length < 2) return fieldProblem($('#register-name'), 'Ingresa tu nombre completo (mínimo 2 letras).', '#register-feedback');
    if (!$('#register-email').validity.valid || !email) return fieldProblem($('#register-email'), 'Ingresa un correo electrónico válido.', '#register-feedback');
    if (account?.email === email) return fieldProblem($('#register-email'), 'Este correo ya está registrado. Inicia sesión o usa otro correo.', '#register-feedback');
    if (password.length < 8) return fieldProblem($('#register-password'), 'La contraseña debe tener al menos 8 caracteres.', '#register-feedback');
    if (!$('#register-privacy-check').checked) return fieldProblem($('#register-privacy-check'), 'Debes aceptar la Política de privacidad para continuar.', '#register-feedback');

    account = { name, email, role, verifier: demoVerifier(password), demo: true };
    try { localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account)); } catch {}
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch {}
    form.reset();
    accountDialog.close();
    document.dispatchEvent(new CustomEvent('sismolisto:account-ready', { detail: { name, role, isNew: true } }));
  });

  $('#login-form').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    clearProblems(form);
    clearFeedback('#login-feedback');
    const email = $('#login-email').value.trim().toLowerCase();
    const password = $('#login-password').value;

    if (!account || email !== account.email || demoVerifier(password) !== account.verifier) {
      $('#login-email').classList.add('is-invalid');
      $('#login-password').classList.add('is-invalid');
      $('#login-feedback').textContent = 'Correo o contraseña incorrectos';
      return;
    }
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch {}
    $('#login-password').value = '';
    accountDialog.close();
    document.dispatchEvent(new CustomEvent('sismolisto:account-ready', { detail: { name: account.name, role: account.role, isNew: false } }));
  });

  $('#forgot-demo').addEventListener('click', () => {
    $('#login-feedback').style.color = 'var(--blue)';
    $('#login-feedback').textContent = 'Simulación académica: crea una nueva cuenta de demostración para restablecer el acceso local.';
  });

  for (const id of ['register-name', 'register-email', 'register-password', 'login-email', 'login-password']) {
    $(`#${id}`)?.addEventListener('input', e => {
      e.target.classList.remove('is-invalid');
      e.target.removeAttribute('aria-invalid');
    });
  }

  /* HU-003: Cómo funciona — detalle interactivo de los 4 pasos */
  const STEP_DETAILS = [
    {
      title: 'Paso 1: Elige tu espacio',
      text: 'Indica tu sede, pabellón, piso y ambiente habitual (aula, laboratorio u oficina). Si no aparece en la lista, puedes agregar uno nuevo en segundos.',
      phone: '<div style="font-weight:800;margin-bottom:6px;">Elegir espacio</div><div style="background:#e3f2fd;color:#1565c0;padding:6px;border-radius:8px;margin-bottom:6px;font-weight:700;">Sede Monterrico</div><div style="border:1px solid #e0e6ed;padding:6px;border-radius:8px;margin-bottom:5px;">Pabellón A · Piso 4</div><div style="border:1.5px solid #1565c0;background:#f4f8fd;padding:6px;border-radius:8px;font-weight:700;">✓ Aula A-402</div>'
    },
    {
      title: 'Paso 2: Evalúa riesgos y zonas seguras',
      text: 'Desde Inicio eliges “Evaluar espacio”. La app te hace 5 preguntas sobre tu espacio: objetos que pueden caer, vidrios, salidas y zonas seguras. Al terminar, ves tus riesgos marcados en el mapa.',
      phone: '<div style="font-size:0.62rem;color:#5f6368;margin-bottom:4px;">Paso 1 de 5</div><div style="width:26px;height:26px;border-radius:50%;background:#fff3e0;color:#f57c00;display:grid;place-items:center;margin-bottom:6px;font-weight:800;">▲</div><div style="font-weight:800;margin-bottom:6px;line-height:1.25;">¿Hay objetos que puedan caer cerca de ti?</div><div style="border:1px solid #1565c0;background:#e3f2fd;padding:4px 6px;border-radius:6px;margin-bottom:4px;font-weight:600;">Sí, hay objetos</div><div style="border:1px solid #e0e6ed;padding:4px 6px;border-radius:6px;margin-bottom:4px;">No</div><div style="border:1px solid #e0e6ed;padding:4px 6px;border-radius:6px;">No estoy seguro</div>'
    },
    {
      title: 'Paso 3: Practica con micro-simulacros',
      text: 'Enfrenta imprevistos reales como salidas bloqueadas o cortes de luz en ejercicios de 60 segundos con temporizador y retroalimentación inmediata.',
      phone: '<div style="background:#e3f2fd;color:#1565c0;padding:5px 7px;border-radius:8px;font-weight:800;margin-bottom:6px;">⏱ 00:41</div><div style="background:#ffebee;padding:6px;border-radius:8px;margin-bottom:6px;"><strong style="color:#d32f2f;display:block;font-size:0.6rem;">IMPREVISTO</strong>Salida principal bloqueada</div><div style="border:1px solid #e0e6ed;padding:4px 6px;border-radius:6px;margin-bottom:4px;">A · Ir hacia Salida A</div><div style="border:1px solid #e0e6ed;padding:4px 6px;border-radius:6px;">B · Esperar en el lugar</div>'
    },
    {
      title: 'Paso 4: Revisa tu progreso',
      text: 'Consulta tu porcentaje de preparación por categoría (entorno, simulacros y checklist), tu historial de prácticas y recomendaciones priorizadas.',
      phone: '<div style="text-align:center;font-size:1.3rem;font-weight:800;color:#1565c0;margin:4px 0;">65 %</div><div style="text-align:center;font-size:0.62rem;color:#5f6368;margin-bottom:8px;">Nivel intermedio</div><div style="border:1px solid #e0e6ed;padding:5px;border-radius:6px;margin-bottom:5px;">Entorno · 80 %</div><div style="border:1px solid #e0e6ed;padding:5px;border-radius:6px;margin-bottom:5px;">Simulacros · 50 %</div><div style="border:1px solid #e0e6ed;padding:5px;border-radius:6px;">Checklist · 60 %</div>'
    }
  ];

  $$('.step-card').forEach(card => card.addEventListener('click', () => {
    const idx = Number(card.dataset.step);
    const info = STEP_DETAILS[idx];
    if (!info) return;
    $$('.step-card').forEach(c => {
      const active = c === card;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-expanded', String(active));
    });
    $('#step-detail-title').textContent = info.title;
    $('#step-detail-text').textContent = info.text;
    $('#step-detail-phone').innerHTML = info.phone;
    $('#step-detail').hidden = false;
    $('#how-next-action').hidden = false;
  }));

  // HU-025: el CTA de continuidad pertenece al recorrido de la acción secundaria.
  document.querySelectorAll('.hero a[href="#como-funciona"]').forEach(a => a.addEventListener('click', () => { $('#how-next-action').hidden = false; }));

  /* HU-004: Funcionalidades — modal vista previa pantalla móvil */
  const FEATURE_PREVIEWS = {
    evaluar: {
      icon: '✓',
      title: 'Evaluación del entorno',
      text: 'Recorre 5 preguntas guiadas adaptadas a tu aula, laboratorio u oficina para detectar objetos que pueden caer, vidrios y obstáculos en salidas.',
      phone: '<p class="hero-phone-greeting" style="font-size:0.88rem;">Evaluación del entorno</p><p class="small muted" style="margin:0;">Aula A-402 · Paso 1 de 5</p><div class="hero-phone-bar"><span style="width:20%"></span></div><p style="font-weight:700;font-size:0.84rem;margin:4px 0;">¿Hay objetos que puedan caer cerca de ti?</p><div style="border:1.5px solid #1565c0;background:#e3f2fd;padding:7px;border-radius:8px;font-size:0.78rem;font-weight:600;">A · Sí, hay objetos</div><div style="border:1px solid #e0e6ed;padding:7px;border-radius:8px;font-size:0.78rem;">B · No</div><div style="border:1px solid #e0e6ed;padding:7px;border-radius:8px;font-size:0.78rem;">C · No estoy seguro</div>'
    },
    zonas: {
      icon: '⌖',
      title: 'Mapa de zonas seguras y rutas',
      text: 'Mira las zonas seguras de tu aula, el punto de reunión más cercano y la ruta de evacuación. Si una ruta se bloquea, la app te propone otra.',
      phone: '<p class="hero-phone-greeting" style="font-size:0.88rem;">Zonas seguras</p><div class="hero-phone-map"><svg viewBox="0 0 240 160"><rect x="6" y="6" width="74" height="58" fill="#fff" stroke="#90a4ae" stroke-width="1.5" rx="3"/><rect x="80" y="6" width="76" height="58" fill="#fff" stroke="#90a4ae" stroke-width="1.5" rx="3"/><rect x="156" y="6" width="78" height="58" fill="#fff" stroke="#90a4ae" stroke-width="1.5" rx="3"/><rect x="6" y="96" width="110" height="58" fill="#fff" stroke="#90a4ae" stroke-width="1.5" rx="3"/><rect x="124" y="96" width="110" height="58" fill="#fff" stroke="#90a4ae" stroke-width="1.5" rx="3"/><rect x="3" y="68" width="5" height="24" fill="#2e7d32"/><rect x="232" y="68" width="5" height="24" fill="#2e7d32"/><rect x="126" y="14" width="22" height="20" fill="#c8e6c9" stroke="#2e7d32" stroke-width="1.5" rx="3"/><polyline points="112,42 112,80 232,80" fill="none" stroke="#2e7d32" stroke-width="3"/><circle cx="43" cy="36" r="6" fill="#d32f2f"/><circle cx="112" cy="42" r="4.5" fill="#1565c0"/><circle cx="188" cy="126" r="6" fill="#f57c00"/></svg></div><p style="color:#2e7d32;font-weight:700;font-size:0.76rem;margin:0;">Zona segura interna – Columna B3</p><p class="muted" style="font-size:0.7rem;margin:0;">Punto de reunión P-2 · 85 m</p>'
    },
    practica: {
      icon: '▶',
      title: 'Micro-simulacros',
      text: 'Entrena tu toma de decisiones bajo presión simulada con escenarios de 60 segundos, imprevistos y retroalimentación inmediata.',
      phone: '<p class="hero-phone-greeting" style="font-size:0.88rem;">Salida bloqueada</p><div style="background:#e3f2fd;color:#1565c0;padding:8px;border-radius:8px;font-weight:800;">⏱ 00:41</div><div style="background:#ffebee;padding:8px;border-radius:8px;font-size:0.76rem;"><strong style="color:#d32f2f;display:block;">IMPREVISTO</strong>Se fue la luz y la salida principal está bloqueada.</div><div style="border:1px solid #e0e6ed;padding:7px;border-radius:8px;font-size:0.74rem;">A · Uso la linterna y voy hacia Salida A</div>'
    },
    progreso: {
      icon: '↺',
      title: 'Seguimiento de progreso',
      text: 'Visualiza tu nivel general de preparación, checklist personal, historial de actividades y recomendaciones priorizadas según tus riesgos.',
      phone: '<p class="hero-phone-greeting" style="font-size:0.88rem;">Mi preparación</p><div style="text-align:center;font-size:1.7rem;font-weight:800;color:#1565c0;">65 %</div><div style="border:1px solid #e0e6ed;padding:8px;border-radius:8px;font-size:0.76rem;"><strong>Entorno</strong> · 80 %</div><div style="border:1px solid #e0e6ed;padding:8px;border-radius:8px;font-size:0.76rem;"><strong>Simulacros</strong> · 50 %</div><div style="border:1px solid #e0e6ed;padding:8px;border-radius:8px;font-size:0.76rem;"><strong>Checklist</strong> · 60 %</div>'
    }
  };

  let activePreviewFeature = 'zonas';
  $$('.open-feature-preview').forEach(btn => btn.addEventListener('click', () => {
    const key = btn.dataset.feature;
    const item = FEATURE_PREVIEWS[key];
    if (!item) return;
    activePreviewFeature = key;
    $('#preview-icon').textContent = item.icon;
    $('#preview-title').textContent = item.title;
    $('#preview-text').textContent = item.text;
    $('#preview-phone-mockup').innerHTML = item.phone;
    $('#preview-dialog').showModal();
  }));
  $('#preview-close').addEventListener('click', () => $('#preview-dialog').close());
  $('#preview-cta').addEventListener('click', () => {
    $('#preview-dialog').close();
    document.dispatchEvent(new CustomEvent('sismolisto:goto-panel', { detail: { panel: activePreviewFeature === 'progreso' ? 'perfil' : activePreviewFeature } }));
  });

  /* HU-013: Selección de perfil objetivo */
  $$('.select-segment-btn').forEach(btn => btn.addEventListener('click', () => {
    const role = btn.dataset.role;
    $$('.audience-card').forEach(c => c.classList.toggle('is-selected', c.dataset.segment === role));
    const isStu = role === 'estudiante';
    $('#segment-feedback-title').textContent = isStu
      ? 'Funciones destacadas para Estudiantes universitarios'
      : 'Funciones destacadas para Trabajadores de oficina';
    $('#segment-feedback-text').textContent = isStu
      ? 'Evaluación rápida al cambiar de aula o laboratorio, zonas seguras por pabellón y micro-simulacros de 60 segundos entre clases.'
      : 'Auditoría de estantes y monitores en tu puesto, rutas alternas por piso elevado y checklist de oficina.';
    $('#segment-feedback').hidden = false;
    document.dispatchEvent(new CustomEvent('sismolisto:set-role', { detail: { role } }));
  }));

  /* HU-008: Beneficios filtro Todos / Estudiantes / Oficinas */
  $$('[data-benefit]').forEach(btn => btn.addEventListener('click', () => {
    const filter = btn.dataset.benefit;
    $$('[data-benefit]').forEach(b => b.classList.toggle('is-selected', b === btn));
    $$('#benefits-grid .benefit-card').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.segment !== filter;
    });
  }));

  /* HU-009: Carrusel de Testimonios (3 por vista + flechas + dots) */
  const TESTIMONIALS = [
    { quote: '“Ahora sé exactamente a dónde ir desde mi laboratorio.”', name: 'Valeria R.', role: 'Estudiante de Ingeniería' },
    { quote: '“Aseguré el estante que tenía sobre mi escritorio.”', name: 'Jorge M.', role: 'Asistente administrativo' },
    { quote: '“Los simulacros de 60 segundos se sienten reales.”', name: 'Camila T.', role: 'Estudiante de Arquitectura' },
    { quote: '“Identifiqué una salida alterna en mi piso que no conocía.”', name: 'Diego P.', role: 'Analista de operaciones' },
    { quote: '“El checklist me ayudó a revisar mi mochila de emergencia.”', name: 'Lucía S.', role: 'Estudiante de Psicología' },
    { quote: '“Es rápido, directo y sin textos largos que nadie lee.”', name: 'Andrea C.', role: 'Coordinadora administrativa' }
  ];
  let testPage = 0;
  const pageCount = Math.ceil(TESTIMONIALS.length / 3);

  function renderTestimonials() {
    const slice = TESTIMONIALS.slice(testPage * 3, testPage * 3 + 3);
    $('#testimonials-track').innerHTML = slice.map(t => `
      <article class="testimonial-card">
        <p class="testimonial-quote">${t.quote}</p>
        <div class="testimonial-author">
          <span class="testimonial-avatar" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4 0-8 2-8 4v2h16v-2c0-2-4-4-8-4z"/></svg></span>
          <div><strong>${t.name}</strong><span>${t.role}</span></div>
        </div>
      </article>
    `).join('');
    $('#testimonials-dots').innerHTML = Array.from({ length: pageCount }, (_, i) =>
      `<button type="button" class="carousel-dot ${i === testPage ? 'is-active' : ''}" data-test-page="${i}" aria-label="Página ${i + 1} de testimonios"></button>`
    ).join('');
  }
  $('#testimonial-prev').addEventListener('click', () => { testPage = (testPage + pageCount - 1) % pageCount; renderTestimonials(); });
  $('#testimonial-next').addEventListener('click', () => { testPage = (testPage + 1) % pageCount; renderTestimonials(); });
  $('#testimonials-dots').addEventListener('click', e => {
    const dot = e.target.closest('[data-test-page]');
    if (!dot) return;
    testPage = Number(dot.dataset.testPage);
    renderTestimonials();
  });
  renderTestimonials();

  /* HU-023: Modal Demostración interactiva de Micro-simulacro */
  const DEMO_SCENARIOS = {
    blocked: {
      title: 'La salida principal está bloqueada, ¿qué haces?',
      options: [
        { letter: 'A', text: 'Uso la linterna y voy hacia la Salida A', correct: true },
        { letter: 'B', text: 'Espero a que alguien me diga qué hacer', correct: false },
        { letter: 'C', text: 'Intento mover lo que bloquea la salida', correct: false }
      ],
      ok: 'Con la salida bloqueada, usa la ruta alterna hacia la Salida A. La linterna te ayuda a ver obstáculos.',
      bad: 'Evita permanecer pasivo o intentar mover escombros pesados. Usa la ruta alterna segura hacia la Salida A.'
    },
    lights: {
      title: 'Se corta la luz durante la clase en pleno sismo, ¿qué haces?',
      options: [
        { letter: 'A', text: 'Corro a oscuras hacia las escaleras', correct: false },
        { letter: 'B', text: 'Me ubico en la zona segura interna y uso linterna al evacuar', correct: true },
        { letter: 'C', text: 'Me quedo junto a los ventanales para tener luz', correct: false }
      ],
      ok: 'Protégete primero en la zona segura interna (lejos de vidrios) y evacúa con calma usando linterna al terminar el movimiento.',
      bad: 'Correr a oscuras o acercarse a ventanales aumenta el riesgo de caídas y cortes. Ubícate en la zona segura interna.'
    },
    objects: {
      title: 'Comienzan a caer objetos de un estante en la oficina, ¿qué haces?',
      options: [
        { letter: 'A', text: 'Me alejo de estantes y vidrios hacia la zona segura interna', correct: true },
        { letter: 'B', text: 'Intento sostener el estante con las manos', correct: false },
        { letter: 'C', text: 'Me quedo debajo del estante recogiendo mis cosas', correct: false }
      ],
      ok: 'Prioriza tu integridad física alejándote de muebles altos no asegurados hacia una zona segura señalizada.',
      bad: 'Nunca intentes sujetar muebles pesados durante un sismo. Aléjate inmediatamente hacia una zona segura interna.'
    }
  };

  let demoTimer = null;
  let demoSec = 60;
  let activeDemo = null;
  const demoDialog = $('#demo-sim-dialog');

  function formatClock(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function openDemoSim(key = 'blocked') {
    activeDemo = DEMO_SCENARIOS[key] || DEMO_SCENARIOS.blocked;
    demoSec = 60;
    clearInterval(demoTimer);
    $('#demo-sim-title').textContent = activeDemo.title;
    $('#demo-sim-timer').textContent = `⏱ ${formatClock(demoSec)}`;
    $('#demo-sim-feedback').hidden = true;
    $('#demo-sim-cta-wrap').hidden = true;
    $('#demo-sim-choices').innerHTML = activeDemo.options.map((opt, idx) => `
      <button type="button" class="choice-card" data-demo-choice="${idx}">
        <span class="choice-badge">${opt.letter}</span>
        <span>${opt.text}</span>
      </button>
    `).join('');
    demoDialog.showModal();
    demoTimer = setInterval(() => {
      demoSec = Math.max(0, demoSec - 1);
      $('#demo-sim-timer').textContent = `⏱ ${formatClock(demoSec)}`;
      if (demoSec <= 0) {
        clearInterval(demoTimer);
        finishDemoChoice(-1);
      }
    }, 1000);
  }

  function finishDemoChoice(idx) {
    clearInterval(demoTimer);
    const buttons = $$('[data-demo-choice]', demoDialog);
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (activeDemo.options[i].correct) b.classList.add('is-correct');
      else if (i === idx) b.classList.add('is-wrong');
    });
    const isOk = idx >= 0 && activeDemo.options[idx]?.correct;
    const fb = $('#demo-sim-feedback');
    fb.className = `demo-feedback-box ${isOk ? 'is-correct' : 'is-wrong'}`;
    fb.innerHTML = isOk
      ? `<strong>¡Correcto!</strong><p style="margin:6px 0 0;font-size:0.9rem;">${activeDemo.ok}</p>`
      : `<strong>${idx < 0 ? 'Tiempo agotado · Sin respuesta' : 'Respuesta por mejorar'}</strong><p style="margin:6px 0 0;font-size:0.9rem;">${activeDemo.bad}</p>`;
    fb.hidden = false;
    $('#demo-sim-cta-wrap').hidden = false;
  }

  $('#demo-sim-choices').addEventListener('click', e => {
    const btn = e.target.closest('[data-demo-choice]');
    if (!btn || btn.disabled) return;
    finishDemoChoice(Number(btn.dataset.demoChoice));
  });
  $('#demo-sim-close').addEventListener('click', () => { clearInterval(demoTimer); demoDialog.close(); });
  demoDialog.addEventListener('close', () => clearInterval(demoTimer));
  $('#demo-sim-register').addEventListener('click', () => {
    clearInterval(demoTimer);
    demoDialog.close();
    openAccount('register');
  });

  $('#try-demo').addEventListener('click', () => openDemoSim('blocked'));
  $$('.scenario-demo-trigger').forEach(card => {
    card.addEventListener('click', () => openDemoSim(card.dataset.scenario));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDemoSim(card.dataset.scenario); } });
  });

  /* HU-012: Descarga de guías educativas en PDF (generado localmente como documento descargable) */
  $$('.download-guide-btn').forEach(btn => btn.addEventListener('click', () => {
    const id = btn.dataset.guide;
    const title = id === 'plan-evacuacion-aulas' ? 'Plan de evacuacion para aulas - SismoListo' : 'Guia de preparacion ante sismos - SismoListo';
    const content = `${title}\n\nMaterial didactico academico de SismoListo (UPC - 1ASI0385).\n1. Reconoce zonas seguras internas lejos de vidrios y estantes.\n2. Identifica dos rutas de salida desde tu aula u oficina.\n3. Practica micro-simulacros de 60 segundos.\n4. Sigue siempre los protocolos oficiales de INDECI y brigadas.\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${id}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    document.dispatchEvent(new CustomEvent('sismolisto:toast', { detail: { message: `Descarga iniciada: ${title}` } }));
  }));
})();
