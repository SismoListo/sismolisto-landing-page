/* SismoListo — Core mobile experience & landing interactions (HU-001 a HU-050).
   Academic interactive simulation; no backend, GPS or official emergency validation. */
(() => {
  'use strict';
  const STORAGE = 'sismolisto_academic_demo_v3';

  /* Iconos SVG vectoriales estilo Material Symbols (sin emojis del sistema operativo) */
  const ICONS = {
    back: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1 14.5l-4-4 1.4-1.4L11 13.7l5.6-5.6 1.4 1.4z"/></svg>',
    walk: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7"/></svg>',
    play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    warn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z"/></svg>',
    pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z"/></svg>',
    clock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2h6m-3 0v3m6.5 1.5 1.5-1.5"/><circle cx="12" cy="14" r="8"/><path d="M12 10v4"/></svg>',
    user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4 0-8 2-8 4v2h16v-2c0-2-4-4-8-4z"/></svg>',
    history: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6a7 7 0 1 1 2.05 4.95l-1.42 1.42A9 9 0 1 0 13 3zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8z"/></svg>',
    bulb: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 21h6v-1.5H9V21zm3-19a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2z"/></svg>',
    more: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 8a2 2 0 1 0-2-2 2 2 0 0 0 2 2zm0 2a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm0 6a2 2 0 1 0 2 2 2 2 0 0 0-2-2z"/></svg>',
    camera: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>'
  };

  const SAMPLE_SPACES = [
    { id: 'a402', sede: 'Monterrico', pabellon: 'Pabellón A', piso: '4', ambiente: 'Aula A-402', tipo: 'Aula' },
    { id: 'a401', sede: 'Monterrico', pabellon: 'Pabellón A', piso: '4', ambiente: 'Aula A-401', tipo: 'Aula' },
    { id: 'a403', sede: 'Monterrico', pabellon: 'Pabellón A', piso: '4', ambiente: 'Aula A-403', tipo: 'Aula' },
    { id: 'c1', sede: 'Monterrico', pabellon: 'Pabellón C', piso: '2', ambiente: 'Lab C-1', tipo: 'Laboratorio' },
    { id: 'of2', sede: 'San Isidro', pabellon: 'Torre B', piso: '5', ambiente: 'Oficina 2', tipo: 'Oficina' },
    { id: 'of3', sede: 'San Isidro', pabellon: 'Torre B', piso: '5', ambiente: 'Sala B-501', tipo: 'Oficina' }
  ];

  const EVAL_QUESTIONS = [
    { q: '¿Hay objetos que puedan caer cerca de ti?', hint: 'Estantes, monitores, lámparas o cuadros sobre tu lugar.', opts: ['Sí, hay objetos', 'No', 'No estoy seguro'] },
    { q: '¿Las rutas de salida están despejadas?', hint: 'Pasillos sin cajas, mochilas ni sillas obstruyendo el paso.', opts: ['Sí, despejadas', 'No, hay obstáculos', 'No estoy seguro'] },
    { q: '¿Hay ventanales o vidrios sin lámina de seguridad cerca?', hint: 'Ventanas amplias o mamparas junto a tu asiento.', opts: ['Sí, hay vidrios cerca', 'No', 'No estoy seguro'] },
    { q: '¿Reconoces la zona segura interna señalizada?', hint: 'Columnas estructurales o muros con señal verde "S".', opts: ['Sí, la ubico', 'No la ubico', 'No estoy seguro'] },
    { q: '¿Conoces el punto de reunión exterior más cercano?', hint: 'Patio, explanada o círculo de seguridad del campus u oficina.', opts: ['Sí, lo conozco', 'No lo conozco', 'No estoy seguro'] }
  ];

  const BASE_CHECKLIST = [
    { id: 'mochila', text: 'Mochila de emergencia lista', done: true },
    { id: 'zona', text: 'Conozco mi zona segura', done: true },
    { id: 'objetos', text: 'Objetos altos asegurados', done: false },
    { id: 'linterna', text: 'Linterna a la mano', done: false },
    { id: 'contactos', text: 'Contactos de emergencia guardados', done: true }
  ];

  const BLOCKED_INITIAL = {
    situation: 'Empieza a temblar fuerte mientras estás en clase en el Aula A-402.',
    choices: ['Me agacho, me cubro y me sujeto junto a la columna B3', 'Corro hacia la puerta', 'Me quedo sentado en mi carpeta'],
    correct: 0,
    explain: 'Durante el movimiento, protégete en una zona segura identificada y sigue las indicaciones de seguridad del lugar.'
  };
  const SIM_SCENARIOS = {
    blocked: {
      title: 'Salida principal bloqueada',
      space: 'Aula A-402',
      imprevisto: 'Se fue la luz y la salida principal está bloqueada.',
      choices: [
        'Uso la linterna del celular y voy hacia la Salida A',
        'Espero a que vuelva la luz',
        'Intento mover lo que bloquea la salida'
      ],
      correct: 0,
      explain: 'En esta simulación, cuando termina el movimiento y se autoriza la evacuación, la alternativa representada es la Salida A; sigue las indicaciones oficiales del lugar.'
    },
    lights: {
      title: 'Corte de luz durante la clase',
      space: 'Aula A-402',
      imprevisto: 'El movimiento detiene la energía eléctrica del pabellón.',
      choices: [
        'Corro a oscuras hacia las escaleras',
        'Me ubico en la zona segura interna (Columna B3) y espero a que pase el sismo',
        'Me acerco a los ventanales para tener visibilidad'
      ],
      correct: 1,
      explain: 'Durante el movimiento fuerte debes protegerte en la zona segura interna y evacuar ordenadamente cuando termine.'
    },
    objects: {
      title: 'Objetos cayendo en la oficina',
      space: 'Oficina 2',
      imprevisto: 'Un archivador alto sin asegurar comienza a inclinarse cerca de tu escritorio.',
      choices: [
        'Me alejo inmediatamente hacia la zona segura lejos de muebles altos',
        'Intento sostener el archivador mientras dura el movimiento',
        'Tomo una foto del riesgo antes de moverme'
      ],
      correct: 0,
      explain: 'Aléjate de objetos que puedan caer y dirígete a una zona segura señalizada.'
    }
  };

  const makeState = () => ({
    userName: 'Jan',
    fullName: 'Jan Álvarez',
    role: 'estudiante',
    space: { ...SAMPLE_SPACES[0] },
    addedSpaces: [],
    evaluatedSpaces: ['a402', 'c1'],
    evalDraft: null,
    risks: [
      { id: 'r1', spaceId: 'a402', type: 'Ruta obstruida', level: 'Crítico', location: 'Pasillo hacia Escalera B', desc: 'Muebles apilados bloquean el pasillo hacia la Escalera B.', status: 'Activo', photo: null, updated: Date.now() - 86400000 },
      { id: 'r2', spaceId: 'a402', type: 'Objeto que puede caer', level: 'Precaución', location: 'Aula A-402 · junto a la ventana', desc: 'Estante con cajas pesadas en la parte superior.', status: 'Activo', photo: null, updated: Date.now() - 172800000 }
    ],
    checklist: structuredClone(BASE_CHECKLIST),
    sim: null,
    history: [
      { type: 'Simulacro', title: 'Micro-simulacro · Salida bloqueada', status: '2 de 3 aciertos', ok: true, at: Date.now() - 3600000 },
      { type: 'Evaluación', title: 'Evaluación · Aula A-402', status: '2 riesgos identificados', ok: true, at: Date.now() - 7200000 },
      { type: 'Simulacro', title: 'Micro-simulacro · Corte de luz', status: '3 de 3 aciertos', ok: true, at: Date.now() - 172800000 }
    ],
    doneRecommendations: [],
    offlineMode: false,
    syncPending: false,
    profileConfigured: true,
    sentMessages: []
  });

  const readState = () => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (!raw) return makeState();
      const v = JSON.parse(raw);
      const restored = { ...makeState(), ...v, fullName: v.fullName || v.userName || 'Jan Álvarez', checklist: Array.isArray(v.checklist) ? v.checklist : structuredClone(BASE_CHECKLIST) };
      if (restored.sim?.status === 'running') { restored.sim.status = 'paused'; restored.sim.endAt = 0; }
      return restored;
    } catch { return makeState(); }
  };

  const ROOT_TABS = new Set(['inicio', 'zonas', 'alertas', 'perfil']);

  let state = readState();
  let panel = 'inicio';
  let mapFilter = 'all';
  let mapZoom = 1;
  let historyFilter = 'all';
  let recTab = 'pending';
  let riskEditingId = null;
  const newRiskDraft = () => ({ type: 'Objeto que puede caer', level: 'Precaución', photo: null, desc: '', location: '', skipPhoto: false });
  let riskFormDraft = newRiskDraft();
  let addSpaceDraft = { ambiente: '', tipo: 'Laboratorio', pabellon: 'Pabellón B', piso: '3' };
  let evalError = '';
  let chooseDraft = { sede: 'Monterrico', pabellon: 'Pabellón A', piso: '4', ambienteId: 'a402' };
  let simTimer = null;
  let toastTimeout = null;
  let deletedRisk = null;
  let confirmIntent = null;
  let activeShareUrl = '';
  let experienceInView = false;

  const resolveRoot = r => (typeof r === 'string' ? document.querySelector(r) : r);
  const $ = (s, r = document) => resolveRoot(r)?.querySelector(s) || null;
  const $$ = (s, r = document) => Array.from(resolveRoot(r)?.querySelectorAll(s) || []);
  const esc = x => String(x ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const fmtDate = ts => new Date(ts).toLocaleString('es-PE', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  const pct = (v, t) => (t ? Math.round((v / t) * 100) : 0);
  const allSpaces = () => [...SAMPLE_SPACES, ...state.addedSpaces];

  function safeSave() {
    try {
      if (state.offlineMode || !navigator.onLine) state.syncPending = true;
      localStorage.setItem(STORAGE, JSON.stringify(state));
    } catch {}
    updateSyncStatus();
  }

  function updateSyncStatus() {
    const el = $('#sync-status');
    const net = $('#mobile-net-badge');
    if (net) net.textContent = state.offlineMode ? 'Sin conexión' : '5G 100%';
    if (!el) return;
    if (state.offlineMode) el.textContent = 'Modo sin conexión simulado: tu avance se guarda en este dispositivo.';
    else if (state.syncPending) el.textContent = 'Pendiente de sincronización local.';
    else el.textContent = 'Datos guardados localmente en este navegador.';
  }

  function notify(msg, undo = false) {
    const box = $('#toast');
    if (!box) return;
    box.hidden = false;
    box.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button" data-action="undo-delete">Deshacer</button>' : ''}`;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      box.hidden = true;
      deletedRisk = null;
    }, undo ? 5000 : 3500);
  }

  /* Cálculo determinista y transparente del progreso (inicia en 60 % con 2 espacios, 2 simulacros y 2/5 checklist) */
  function computeMetrics() {
    const envPct = Math.min(100, state.evaluatedSpaces.length * 40);
    const simsDone = state.history.filter(h => h.type === 'Simulacro').length;
    const simPct = Math.min(100, Math.round((simsDone / 4) * 100));
    const checkDone = state.checklist.filter(i => i.done).length;
    const checkPct = pct(checkDone, state.checklist.length);
    const recBonus = Math.min(10, state.doneRecommendations.length * 2);
    const total = Math.min(100, Math.round((envPct * 0.4) + (simPct * 0.3) + (checkPct * 0.3)) + recBonus);
    return { envPct, simPct, checkPct, checkDone, simsDone, total };
  }

  function getRecommendations() {
    const list = [];
    state.risks.filter(r => r.status !== 'Resuelto').forEach(r => {
      if (r.type === 'Objeto que puede caer') {
        list.push({ id: `rec-${r.id}`, prio: 'Prioridad alta', cls: 'danger', title: 'Asegura el estante junto a tu escritorio', sub: `Por tu riesgo: objeto que puede caer · ${r.location}` });
      } else if (r.type === 'Ruta obstruida') {
        list.push({ id: `rec-${r.id}`, prio: 'Prioridad alta', cls: 'danger', title: 'Despeja la salida o pasillo obstruido', sub: `Por tu riesgo: ruta obstruida · ${r.location}` });
      } else {
        list.push({ id: `rec-${r.id}`, prio: 'Prioridad media', cls: 'warm', title: `Atiende el riesgo: ${r.type}`, sub: r.location });
      }
    });
    if (state.history.some(h => h.type === 'Simulacro' && !h.ok)) {
      list.push({ id: 'rec-sim-retry', prio: 'Prioridad media', cls: 'warm', title: 'Practica el escenario de corte de luz', sub: 'Por tu último resultado en micro-simulacro' });
    }
    if (state.checklist.some(i => !i.done)) {
      list.push({ id: 'rec-check', prio: 'Prioridad baja', cls: '', title: 'Completa los ítems pendientes de tu checklist', sub: 'Pendiente en Mi checklist' });
    }
    return list;
  }

  function hasCriticalRouteBlock() {
    return state.risks.some(r => r.type === 'Ruta obstruida' && r.level === 'Crítico' && r.status !== 'Resuelto');
  }

  /* Sincronizar selectores dependientes de HU-031 */
  function syncChooseDraft() {
    const spaces = allSpaces();
    const sedes = [...new Set(spaces.map(s => s.sede))];
    if (!sedes.includes(chooseDraft.sede)) chooseDraft.sede = sedes[0];
    const pabs = [...new Set(spaces.filter(s => s.sede === chooseDraft.sede).map(s => s.pabellon))];
    if (!pabs.includes(chooseDraft.pabellon)) chooseDraft.pabellon = pabs[0];
    const pisos = [...new Set(spaces.filter(s => s.sede === chooseDraft.sede && s.pabellon === chooseDraft.pabellon).map(s => s.piso))];
    if (!pisos.includes(chooseDraft.piso)) chooseDraft.piso = pisos[0];
    const ambs = spaces.filter(s => s.sede === chooseDraft.sede && s.pabellon === chooseDraft.pabellon && s.piso === chooseDraft.piso);
    if (!ambs.some(a => a.id === chooseDraft.ambienteId)) chooseDraft.ambienteId = ambs[0]?.id || '';
    return { sedes, pabs, pisos, ambs };
  }

  /* Plano SVG de 5 recintos fiel a HU-033, HU-034 y HU-045 */
  function renderFloorPlanSVG({ showRoute = false, interactive = true } = {}) {
    const blocked = hasCriticalRouteBlock();
    const showZones = showRoute || mapFilter === 'all' || mapFilter === 'zonas';
    const showRisks = !showRoute && (mapFilter === 'all' || mapFilter === 'riesgos');
    const showRoutes = showRoute || mapFilter === 'rutas';

    const riskCoords = [
      { x: 205, y: 80 },
      { x: 43, y: 36 },
      { x: 75, y: 126 },
      { x: 188, y: 126 }
    ];

    const riskPins = showRisks ? state.risks.map((r, i) => {
      const pos = r.type === 'Ruta obstruida' ? riskCoords[0] : riskCoords[(i + 1) % riskCoords.length];
      const fill = r.status === 'Resuelto' ? '#2e7d32' : r.level === 'Crítico' ? '#d32f2f' : '#f57c00';
      const label = r.status === 'Resuelto' ? '✓' : '!';
      return `<g class="${interactive ? 'map-svg-hit' : ''}" data-action="map-detail" data-kind="risk" data-id="${esc(r.id)}" ${interactive ? 'role="button" tabindex="0"' : ''} aria-label="${esc(r.type)}">
        <circle cx="${pos.x}" cy="${pos.y}" r="9.5" fill="${fill}" stroke="#fff" stroke-width="2"/>
        <text x="${pos.x}" y="${pos.y + 3.5}" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">${label}</text>
      </g>`;
    }).join('') : '';

    const routePaths = showRoutes
      ? (blocked
          ? `<polyline points="112,42 112,80 12,80" fill="none" stroke="#2e7d32" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
             <line x1="112" y1="80" x2="230" y2="80" stroke="#d32f2f" stroke-width="3.5" stroke-dasharray="6 5" stroke-linecap="round"/>`
          : `<polyline points="112,42 112,80 230,80" fill="none" stroke="#2e7d32" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`)
      : '';

    const zoneBoxes = showZones ? `
      <rect class="${interactive ? 'map-svg-hit' : ''}" data-action="map-detail" data-kind="zone" data-id="col-b3" ${interactive ? 'role="button" tabindex="0"' : ''} aria-label="Zona segura Columna B3" x="128" y="14" width="22" height="22" fill="#c8e6c9" stroke="#2e7d32" stroke-width="1.8" rx="4"/>
      <rect class="${interactive ? 'map-svg-hit' : ''}" data-action="map-detail" data-kind="zone" data-id="lab-c1" ${interactive ? 'role="button" tabindex="0"' : ''} aria-label="Zona segura Lab C-1" x="88" y="124" width="22" height="22" fill="#c8e6c9" stroke="#2e7d32" stroke-width="1.8" rx="4"/>
    ` : '';

    return `<svg viewBox="0 0 240 162" role="img" aria-label="Plano esquemático de ${esc(state.space?.ambiente || 'Aula A-402')}">
      <rect x="6" y="6" width="74" height="58" fill="#fff" stroke="#90a4ae" stroke-width="1.5" rx="3"/>
      <text x="11" y="18" fill="#5f6368" font-size="8.5" font-weight="600">A-401</text>
      <rect x="80" y="6" width="76" height="58" fill="#fff" stroke="#90a4ae" stroke-width="1.5" rx="3"/>
      <text x="85" y="18" fill="#5f6368" font-size="8.5" font-weight="600">A-402</text>
      <rect x="156" y="6" width="78" height="58" fill="#fff" stroke="#90a4ae" stroke-width="1.5" rx="3"/>
      <text x="161" y="18" fill="#5f6368" font-size="8.5" font-weight="600">A-403</text>
      <rect x="6" y="96" width="110" height="58" fill="#fff" stroke="#90a4ae" stroke-width="1.5" rx="3"/>
      <text x="11" y="108" fill="#5f6368" font-size="8.5" font-weight="600">Lab C-1</text>
      <rect x="124" y="96" width="110" height="58" fill="#fff" stroke="#90a4ae" stroke-width="1.5" rx="3"/>
      <text x="129" y="108" fill="#5f6368" font-size="8.5" font-weight="600">Oficina 2</text>
      <rect x="3" y="68" width="5" height="24" fill="#2e7d32" rx="1"/>
      <text x="12" y="92" fill="#5f6368" font-size="8" font-weight="700">Salida A</text>
      <rect x="232" y="68" width="5" height="24" fill="#2e7d32" rx="1"/>
      <text x="195" y="92" fill="#5f6368" font-size="8" font-weight="700">Salida B</text>
      ${zoneBoxes}
      ${routePaths}
      <circle cx="112" cy="42" r="10" fill="rgba(21,101,192,0.18)"/>
      <circle cx="112" cy="42" r="4.5" fill="#1565c0" stroke="#fff" stroke-width="1.5"/>
      ${riskPins}
    </svg>`;
  }

  function setPanel(next, scroll = false) {
    panel = next;
    evalError = '';
    render();
    if (scroll) {
      $('#experiencia')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function render() {
    const m = computeMetrics();
    if ($('#hero-phone-greeting')) $('#hero-phone-greeting').textContent = `Hola, ${state.userName}`;
    if ($('#hero-phone-pct')) $('#hero-phone-pct').textContent = String(m.total);
    if ($('#hero-phone-bar-fill')) $('#hero-phone-bar-fill').style.width = `${m.total}%`;

    const shell = $('.app-shell');
    if (shell) { shell.classList.toggle('is-flow-screen', !ROOT_TABS.has(panel)); shell.dataset.panel = panel; }

    const bottomActive = ['zonas', 'ruta'].includes(panel) ? 'zonas'
      : panel === 'alertas' ? 'alertas'
      : ['perfil', 'mi-preparacion', 'checklist', 'historial', 'recomendaciones', 'reportes', 'ajustes', 'resumen'].includes(panel) ? 'perfil'
      : 'inicio';

    $$('[data-tab]', '#app-tabs').forEach(b => b.classList.toggle('is-active', b.dataset.tab === panel || (b.dataset.tab === 'perfil' && bottomActive === 'perfil')));
    $$('[data-tab]', '#mobile-app-nav').forEach(b => b.setAttribute('aria-current', b.dataset.tab === bottomActive ? 'page' : 'false'));

    const fab = $('#mobile-fab-sim');
    if (fab) fab.hidden = panel !== 'inicio';

    const views = {
      inicio: renderHome,
      evaluar: renderEvaluate,
      'add-space': renderAddSpace,
      riesgos: renderRisks,
      zonas: renderZones,
      ruta: renderRoute,
      practica: renderPractice,
      alertas: renderAlerts,
      perfil: renderProfile,
      'mi-preparacion': renderMyPreparation,
      checklist: renderChecklist,
      historial: renderHistory,
      recomendaciones: renderRecommendations,
      reportes: renderMyReports,
      ajustes: renderSettings,
      resumen: renderSessionSummary
    };

    $('#app-content').innerHTML = (views[panel] || renderHome)();
    if (panel === 'practica' && state.sim?.status === 'running') runSimTimer();
    else clearInterval(simTimer);
    updateSyncStatus();
  }

  /* HU-031, HU-044, HU-048: Inicio móvil fiel a Figma */
  function renderHome() {
    const m = computeMetrics();
    const sp = state.space || SAMPLE_SPACES[0];
    const draft = state.evalDraft;
    return `
      <h3 class="m-home-greeting">Hola, ${esc(state.userName)}</h3>
      <p class="m-sub">${esc(sp.ambiente)} · ${esc(sp.pabellon)}, piso ${esc(sp.piso)} · Sede ${esc(sp.sede)}</p>

      <div class="m-progress-card">
        <div class="m-progress-head"><span>Tu preparación</span><span class="m-progress-pct">${m.total} %</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${m.total}%"></div></div>
        <p class="small muted m-home-progress-help">Evalúa tu espacio y practica para subir tu nivel.</p>
        <button type="button" class="btn btn-primary btn-full" data-action="goto-evaluar">${ICONS.check} <span>Iniciar evaluación</span></button>
      </div>

      ${draft ? `
        <div class="m-resume-card">
          <div class="m-resume-kicker">Continúa donde te quedaste</div>
          <strong>Evaluación · ${esc(draft.space.ambiente)}</strong>
          <div class="m-resume-meta"><span>Paso ${draft.step + 1} de 5</span><strong>${Math.round(((draft.step + 1) / 5) * 100)} % completado</strong></div>
          <div class="progress-track"><div class="progress-fill is-orange" style="width:${((draft.step + 1) / 5) * 100}%"></div></div>
          <div class="m-resume-actions">
            <button type="button" class="btn btn-ghost btn-mini" data-action="discard-eval">Descartar</button>
            <button type="button" class="btn btn-primary btn-mini" data-action="resume-eval">Continuar</button>
          </div>
        </div>
      ` : ''}

      ${state.sim?.status === 'paused' ? `
        <div class="m-resume-card">
          <div class="m-resume-kicker">Simulacro interrumpido</div>
          <strong>${esc(SIM_SCENARIOS[state.sim.id]?.title || 'Micro-simulacro')}</strong>
          <p class="small muted" style="margin:4px 0 8px;">Quedan ${state.sim.remaining} s disponibles.</p>
          <div class="m-resume-actions">
            <button type="button" class="btn btn-ghost btn-mini" data-action="restart-sim">Reiniciar</button>
            <button type="button" class="btn btn-primary btn-mini" data-action="resume-sim">Continuar</button>
          </div>
        </div>
      ` : ''}

      <h4>Accesos rápidos</h4>
      <div class="quick-grid">
        <button type="button" class="quick-card" data-action="goto-evaluar">
          <span class="quick-icon blue">${ICONS.check}</span>
          <strong>Evaluar espacio</strong>
        </button>
        <button type="button" class="quick-card" data-action="goto-ruta">
          <span class="quick-icon green">${ICONS.walk}</span>
          <strong>Ver mi ruta</strong>
        </button>
        <button type="button" class="quick-card" data-action="goto-practica">
          <span class="quick-icon orange">${ICONS.play}</span>
          <strong>Micro-simulacro</strong>
        </button>
        <button type="button" class="quick-card" data-action="goto-riesgos">
          <span class="quick-icon red">${ICONS.warn}</span>
          <strong>Reportar riesgo</strong>
        </button>
      </div>
    `;
  }

  /* HU-031 & HU-042: Elegir espacio (4 selectores dependientes) + Evaluación guiada 5 pasos con validación */
  function renderEvaluate() {
    if (state.evalDraft) {
      const d = state.evalDraft;
      const q = EVAL_QUESTIONS[d.step];
      const letters = ['A', 'B', 'C'];
      return `
        <div class="m-topbar">
          <div class="m-topbar-left">
            <button type="button" class="m-back-btn" data-action="eval-back" aria-label="Atrás">${ICONS.back}</button>
            <h3 style="font-size:1.06rem;margin:0;white-space:nowrap;">Evaluación del entorno</h3>
          </div>
          <button type="button" class="text-link" data-action="eval-save">Guardar</button>
        </div>
        <p class="m-sub" style="margin-bottom:8px;">${esc(d.space.ambiente)} · Paso ${d.step + 1} de 5</p>
        <div class="progress-track" style="margin-bottom:18px;"><div class="progress-fill" style="width:${((d.step + 1) / 5) * 100}%"></div></div>
        <div class="quick-icon orange m-eval-icon">${ICONS.warn}</div>
        <h3 class="m-eval-question">${esc(q.q)}</h3>
        <p class="m-sub m-eval-hint">${esc(q.hint)}</p>
        <div class="choice-list">
          ${q.opts.map((opt, idx) => `
            <button type="button" class="choice-card ${d.answers[d.step] === opt ? 'is-selected' : ''}" data-action="eval-pick" data-val="${esc(opt)}">
              <span class="choice-badge">${letters[idx]}</span>
              <span>${esc(opt)}</span>
            </button>
          `).join('')}
        </div>
        ${evalError ? `<p class="m-eval-error" role="alert">${esc(evalError)}</p>` : ''}
        <button type="button" class="btn btn-primary btn-full" data-action="eval-next">${d.step === 4 ? 'Finalizar evaluación' : 'Siguiente'}</button>
      `;
    }

    const { sedes, pabs, pisos, ambs } = syncChooseDraft();
    return `
      <div class="m-topbar">
        <div class="m-topbar-left">
          <button type="button" class="m-back-btn" data-action="goto-inicio" aria-label="Volver">${ICONS.back}</button>
          <h3 style="font-size:1.1rem;margin:0;">Elegir espacio</h3>
        </div>
      </div>
      <h3 class="m-choose-question">¿Dónde te encuentras?</h3>
      <p class="m-sub m-choose-hint">Elige el espacio que vas a evaluar.</p>

      <form id="choose-space-form" class="stack">
        <div class="field-group">
          <label for="sel-sede">Sede</label>
          <select id="sel-sede" name="sede" class="field">
            ${sedes.map(s => `<option value="${esc(s)}" ${chooseDraft.sede === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
          </select>
        </div>
        <div class="field-group">
          <label for="sel-pabellon">Pabellón</label>
          <select id="sel-pabellon" name="pabellon" class="field">
            ${pabs.map(p => `<option value="${esc(p)}" ${chooseDraft.pabellon === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}
          </select>
        </div>
        <div class="field-group">
          <label for="sel-piso">Piso</label>
          <select id="sel-piso" name="piso" class="field">
            ${pisos.map(fl => `<option value="${esc(fl)}" ${chooseDraft.piso === fl ? 'selected' : ''}>Piso ${esc(fl)}</option>`).join('')}
          </select>
        </div>
        <div class="field-group">
          <label for="sel-ambiente">Ambiente</label>
          <select id="sel-ambiente" name="ambienteId" class="field" style="border:2px solid var(--blue);">
            ${ambs.map(a => `<option value="${esc(a.id)}" ${chooseDraft.ambienteId === a.id ? 'selected' : ''}>${esc(a.ambiente)}</option>`).join('')}
          </select>
        </div>

        <button type="button" class="text-link" data-action="goto-add-space" style="font-size:0.86rem;">¿No encuentras tu espacio? Agregar espacio</button>
        <button type="submit" class="btn btn-primary btn-full">Comenzar evaluación</button>
      </form>
    `;
  }

  /* HU-031 E2: Agregar espacio fiel a HU-031 · 5 */
  function renderAddSpace() {
    const types = ['Aula', 'Laboratorio', 'Oficina'];
    const pabs = ['Pabellón A', 'Pabellón B', 'Pabellón C', 'Torre B'];
    const floors = ['1', '2', '3', '4', '5'];
    return `
      <div class="m-topbar">
        <div class="m-topbar-left">
          <button type="button" class="m-back-btn" data-action="goto-evaluar" aria-label="Volver">${ICONS.back}</button>
          <h3 style="font-size:1.1rem;margin:0;">Agregar espacio</h3>
        </div>
      </div>
      <form id="add-space-form" class="stack">
        <div class="field-group">
          <label for="new-name">Nombre del ambiente</label>
          <input id="new-name" name="ambiente" required maxlength="60" value="${esc(addSpaceDraft.ambiente)}" placeholder="Ej. Lab B-305" style="border:2px solid var(--blue);">
        </div>
        <div>
          <label style="font-size:0.84rem;font-weight:700;color:#35495e;">Tipo de ambiente</label>
          <div class="m-chips-wrap">
            ${types.map(t => `<button type="button" class="m-chip ${addSpaceDraft.tipo === t ? 'is-selected' : ''}" data-action="pick-space-type" data-val="${t}">${addSpaceDraft.tipo === t ? '✓ ' : ''}${t}</button>`).join('')}
          </div>
        </div>
        <div class="field-group">
          <label for="new-pab">Pabellón</label>
          <select id="new-pab" name="pabellon" class="field">
            ${pabs.map(p => `<option ${addSpaceDraft.pabellon === p ? 'selected' : ''}>${p}</option>`).join('')}
          </select>
        </div>
        <div class="field-group">
          <label for="new-floor">Piso</label>
          <select id="new-floor" name="piso" class="field">
            ${floors.map(fl => `<option value="${fl}" ${addSpaceDraft.piso === fl ? 'selected' : ''}>Piso ${fl}</option>`).join('')}
          </select>
        </div>
        <button type="submit" class="btn btn-primary btn-full">Guardar y continuar</button>
      </form>
    `;
  }

  /* HU-032 & HU-046: Reportar / Editar riesgo */
  function rememberRiskFields() {
    const loc = $('#risk-location'); const desc = $('#risk-desc');
    if (loc) riskFormDraft.location = loc.value;
    if (desc) riskFormDraft.desc = desc.value;
  }

  function renderRisks() {
    const editing = riskEditingId ? state.risks.find(r => r.id === riskEditingId) : null;
    const selType = riskFormDraft.type;
    const selLevel = riskFormDraft.level;
    const photo = riskFormDraft.photo;
    const withoutPhoto = !photo && riskFormDraft.skipPhoto;
    const types = ['Objeto que puede caer', 'Ruta obstruida', 'Vidrio', 'Señalización defectuosa'];

    return `
      <div class="m-topbar">
        <div class="m-topbar-left">
          <button type="button" class="m-back-btn" data-action="${editing ? 'goto-reportes' : 'goto-inicio'}" aria-label="Volver">${ICONS.back}</button>
          <h3 style="font-size:1.1rem;margin:0;">${editing ? 'Editar riesgo' : 'Reportar riesgo'}</h3>
        </div>
      </div>

      <label class="m-photo-box ${photo ? 'has-photo' : 'is-empty'}" for="risk-photo-input">
        ${photo ? `<img src="${photo}" alt="Foto del riesgo">` : `${ICONS.camera}<span>Agregar foto (opcional)</span>`}
        <input id="risk-photo-input" type="file" accept="image/*" style="display:none;">
      </label>

      ${!editing && !photo ? `<button type="button" class="text-link m-skip-photo" data-action="skip-risk-photo" aria-pressed="${withoutPhoto}">Omitir foto</button>` : ''}
      <form id="risk-form" class="stack">
        ${!editing ? `
          <div>
            <label style="font-size:0.84rem;font-weight:700;">Tipo de riesgo</label>
            <div class="m-chips-wrap">
              ${types.map(t => `<button type="button" class="m-chip ${selType === t ? 'is-selected' : ''}" data-action="pick-risk-type" data-val="${esc(t)}">${selType === t ? '✓ ' : ''}${esc(t)}</button>`).join('')}
            </div>
          </div>
        ` : ''}
        <div>
          <label style="font-size:0.84rem;font-weight:700;">Gravedad</label>
          <div class="m-chips-wrap">
            <button type="button" class="m-chip ${selLevel === 'Precaución' ? 'is-caution' : ''}" data-action="pick-risk-level" data-val="Precaución">${selLevel === 'Precaución' ? '✓ ' : ''}Precaución</button>
            <button type="button" class="m-chip ${selLevel === 'Crítico' ? 'is-critical' : ''}" data-action="pick-risk-level" data-val="Crítico">${selLevel === 'Crítico' ? '✓ ' : ''}Crítico</button>
          </div>
        </div>
        <div class="field-group" ${withoutPhoto && !editing ? 'hidden' : ''}>
          <label for="risk-location">Ubicación</label>
          <input id="risk-location" name="location" required value="${esc(riskFormDraft.location || editing?.location || `${state.space?.ambiente || 'Aula A-402'} · junto a la ventana`)}">
        </div>
        ${editing || withoutPhoto ? `<div class="field-group">
          <label for="risk-desc">Descripción</label>
          <textarea id="risk-desc" name="desc" rows="2" ${!photo ? 'required' : ''} placeholder="Describe el riesgo observado">${esc(riskFormDraft.desc ?? '')}</textarea>
        </div>` : ''}
        <button type="submit" class="btn btn-primary btn-full">${editing ? 'Guardar cambios' : 'Guardar riesgo'}</button>
      </form>
    `;
  }

  /* HU-033, HU-034 & HU-045: Zonas seguras y mapa interactivo */
  function renderZones() {
    const sp = state.space;
    const isEval = sp && state.evaluatedSpaces.includes(sp.id);
    if (!isEval) {
      return `
        <h3>Zonas seguras</h3>
        <div class="app-card spacer-top" style="text-align:center;padding:28px 18px;">
          <div class="quick-icon blue" style="margin:0 auto 12px;">${ICONS.shield}</div>
          <h4>Este espacio aún no tiene zonas seguras</h4>
          <p class="m-sub">Evalúa ${esc(sp?.ambiente || 'tu espacio')} para identificar zonas seguras y rutas.</p>
          <button type="button" class="btn btn-primary btn-full" data-action="goto-evaluar">Evaluar este espacio</button>
        </div>
      `;
    }

    const filters = [
      { id: 'all', label: 'Todo' },
      { id: 'riesgos', label: 'Riesgos' },
      { id: 'zonas', label: 'Zonas seguras' },
      { id: 'rutas', label: 'Rutas' }
    ];

    return `
      <div class="m-topbar">
        <h3 style="margin:0;">Zonas seguras</h3>
        <button type="button" class="text-link" data-action="goto-riesgos">+ Riesgo</button>
      </div>
      <div class="m-chips-wrap" style="margin-top:0;">
        ${filters.map(f => `<button type="button" class="m-chip ${mapFilter === f.id ? 'is-selected' : ''}" data-action="set-map-filter" data-val="${f.id}" aria-pressed="${mapFilter === f.id}">${mapFilter === f.id ? '✓ ' : ''}${f.label}</button>`).join('')}
      </div>
      <div class="map-shell">
        <div class="map-canvas" style="--zoom:${mapZoom}">${renderFloorPlanSVG({ interactive: true })}</div>
        <div class="map-zoom-stack">
          <button type="button" data-action="zoom-in" aria-label="Acercar mapa">+</button>
          <button type="button" data-action="zoom-out" aria-label="Alejar mapa">−</button>
        </div>
      </div>
      <div class="map-legend">
        <span class="legend-dot green">Zonas seguras</span>
        <span class="legend-dot orange">Precaución</span>
        <span class="legend-dot red">Crítico</span>
      </div>
      <div class="m-list">
        <div class="m-row-card is-safe">
          <div class="m-row-left">
            <span class="quick-icon green">${ICONS.shield}</span>
            <div class="m-row-text"><strong>Zona segura interna – Columna B3</strong><small>${esc(sp.ambiente)} · a 3 m de ti</small></div>
          </div>
        </div>
        <div class="m-row-card is-safe">
          <div class="m-row-left"><span class="quick-icon green">${ICONS.shield}</span><div class="m-row-text"><strong>Zona segura – Lab C-1</strong><small>Piso 4 · a 18 m</small></div></div>
        </div>
        <div class="m-row-card m-meeting-card">
          <div class="m-row-left"><span class="quick-icon blue">${ICONS.pin}</span><div class="m-row-text"><strong>Punto de reunión P-2</strong><small>Exterior · a 85 m</small></div></div>
          <button type="button" class="text-link m-route-link" aria-label="Ver ruta de evacuación" data-action="goto-ruta">Ver ruta</button>
        </div>
      </div>
    `;
  }

  /* HU-034: Ruta de evacuación */
  function renderRoute() {
    const blocked = hasCriticalRouteBlock();
    return `
      <div class="m-topbar">
        <div class="m-topbar-left">
          <button type="button" class="m-back-btn" data-action="goto-zonas" aria-label="Volver">${ICONS.back}</button>
          <h3 style="font-size:1.1rem;margin:0;">Ruta de evacuación</h3>
        </div>
      </div>
      ${blocked ? `
        <div class="m-banner danger m-route-warning"><span class="m-alert-symbol">${ICONS.warn}</span><div>
          <strong>Tramo bloqueado: pasillo hacia Escalera B</strong>
          <p style="margin:4px 0 0;font-size:0.82rem;">Te proponemos una ruta alterna simulada.</p>
        </div></div>
      ` : ''}
      <div class="map-shell">
        <div class="map-canvas">${renderFloorPlanSVG({ showRoute: true, interactive: true })}</div>
      </div>
      <div class="map-legend">
        ${blocked ? '<span class="legend-dot red">Tramo bloqueado</span><span class="legend-dot green">Ruta alterna</span>' : '<span class="legend-dot green">Ruta más corta</span><span class="legend-dot blue">Tu ubicación</span>'}
      </div>
      <div class="m-banner safe m-route-summary">
        <strong style="font-size:1.35rem;white-space:nowrap;">${blocked ? '3 min' : '2 min'}</strong>
        <span>${blocked ? '110 m · Ruta alterna por la Salida A' : '85 m · hacia el Punto de reunión P-2 · Ruta más corta'}</span>
      </div>
      <div class="route-steps-card">
        <div class="route-step-item"><span class="route-step-num">1</span><span>Sal del ${esc(state.space?.ambiente || 'Aula A-402')} por la puerta principal</span></div>
        <div class="route-step-item"><span class="route-step-num">2</span><span>${blocked ? 'Gira a la izquierda por el pasillo' : 'Gira a la derecha por el pasillo principal'}</span></div>
        <div class="route-step-item"><span class="route-step-num">3</span><span>${blocked ? 'Baja por la Escalera A (Salida A) hasta P-2' : 'Baja por la Escalera B (Salida B)'}</span></div>
        ${!blocked ? '<div class="route-step-item"><span class="route-step-num">4</span><span>Camina hasta el Punto de reunión P-2</span></div>' : ''}
      </div>
    `;
  }

  /* HU-035, HU-036, HU-037: Micro-simulacro móvil */
  function renderPractice() {
    const s = state.sim;
    if (s?.status === 'running') {
      const sc = SIM_SCENARIOS[s.id];
      const initial = s.id === 'blocked' && s.stage === 'initial';
      const question = initial ? BLOCKED_INITIAL : sc;
      const letters = ['A', 'B', 'C'];
      return `
        <div class="m-topbar">
          <h3 style="font-size:1.05rem;margin:0;">${esc(sc.title)}</h3>
          <button type="button" class="m-back-btn" data-action="pause-sim" aria-label="Pausar y salir">${ICONS.close}</button>
        </div>
        <div class="m-progress-card">
          <div class="m-progress-head">
            <span class="m-sim-clock">${ICONS.clock}<span class="m-progress-pct" id="sim-clock">${formatSimTime(s.remaining)}</span></span>
            <span class="small muted">Tiempo restante</span>
          </div>
          <div class="progress-track"><div class="progress-fill" id="sim-bar" style="width:${(s.remaining / 60) * 100}%"></div></div>
        </div>
        <div class="m-banner ${initial ? 'situation' : 'danger'}">
          <strong class="m-sim-label">${initial ? 'SITUACIÓN' : 'IMPREVISTO'}</strong>
          <p class="m-sim-situation">${esc(initial ? question.situation : sc.imprevisto)}</p>
        </div>
        <h4 class="m-sim-question">${initial ? '¿Qué haces primero?' : '¿Qué haces?'}</h4>
        <div class="choice-list">
          ${question.choices.map((c, i) => `
            <button type="button" class="choice-card" data-action="answer-sim" data-choice="${i}">
              <span class="choice-badge">${letters[i]}</span>
              <span>${esc(c)}</span>
            </button>
          `).join('')}
        </div>
      `;
    }

    if (s?.status === 'result') {
      const sc = SIM_SCENARIOS[s.id];
      const question = s.id === 'blocked' && s.stage === 'initial' ? BLOCKED_INITIAL : sc;
      const hasFirst = s.id === 'blocked' && s.stage === 'unexpected' && Number.isInteger(s.firstAnswer);
      const okCount = (s.correct ? 1 : 0) + (hasFirst && s.firstAnswer === BLOCKED_INITIAL.correct ? 1 : 0);
      const questionCount = hasFirst ? 2 : 1;
      return `
        <div class="m-topbar">
          <h3 style="margin:0;">Resultados</h3>
          <button type="button" class="m-back-btn" data-action="clear-sim" aria-label="Cerrar">${ICONS.close}</button>
        </div>
        <div style="text-align:center;margin:6px 0 12px;">
          <div class="quick-icon ${s.correct ? 'green' : 'red'}" style="margin:0 auto 8px;width:48px;height:48px;">${s.correct ? ICONS.check : ICONS.close}</div>
          <h3 style="margin:0;">${s.correct ? '¡Buen trabajo!' : (s.answer === null ? 'Sin respuesta' : 'Puedes mejorar')}</h3>
          <p class="m-sub" style="margin:4px 0 0;">${esc(sc.title)} · ${esc(state.space?.ambiente || 'Aula A-402')}</p>
        </div>
        <div class="m-kpi-grid">
          <div class="m-kpi-card"><span class="m-kpi-val green">${okCount}</span><small>Aciertos</small></div>
          <div class="m-kpi-card"><span class="m-kpi-val red">${questionCount - okCount}</span><small>Error</small></div>
          <div class="m-kpi-card"><span class="m-kpi-val blue">${s.used} s</span><small>Tiempo de respuesta</small></div>
        </div>
        <div class="m-banner ${s.correct ? 'safe' : 'danger'}">
          <strong>Acción recomendada</strong>
          <p style="margin:6px 0 0;font-size:0.84rem;">${esc(question.explain)}</p>
        </div>
        <div class="stack">
          <button type="button" class="btn btn-primary btn-full" data-action="restart-sim">Repetir escenario</button>
          <a href="#recursos" class="btn btn-outline btn-full">Ver recurso preventivo</a>
        </div>
      `;
    }

    return `
      <div class="m-topbar">
        <div class="m-topbar-left">
          <button type="button" class="m-back-btn" data-action="goto-inicio" aria-label="Volver">${ICONS.back}</button>
          <h3 style="font-size:1.1rem;margin:0;">Elegir escenario</h3>
        </div>
      </div>
      <p class="m-sub">Simulaciones interactivas de máximo 60 segundos.</p>
      <div class="m-list">
        ${Object.entries(SIM_SCENARIOS).map(([id, sc]) => `
          <button type="button" class="m-row-card is-clickable" data-action="start-sim" data-scenario="${id}">
            <div class="m-row-left">
              <span class="quick-icon orange">${ICONS.play}</span>
              <div class="m-row-text"><strong>${esc(sc.title)}</strong><small>${esc(sc.space)} · 60 s</small></div>
            </div>
            <span aria-hidden="true">›</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  /* HU-044: Alertas */
  function renderAlerts() {
    const blocked = hasCriticalRouteBlock();
    return `
      <h3>Alertas</h3>
      <p class="m-sub">Avisos educativos y reportes de tu espacio.</p>
      <div class="m-list">
        ${blocked ? `
          <div class="m-row-card">
            <div class="m-row-left">
              <span class="quick-icon red">${ICONS.warn}</span>
              <div class="m-row-text"><strong>Ruta principal bloqueada</strong><small>Escalera B · hace 10 min</small></div>
            </div>
          </div>
        ` : ''}
        <div class="m-row-card">
          <div class="m-row-left">
            <span class="quick-icon blue">${ICONS.clock}</span>
            <div class="m-row-text"><strong>Recordatorio de práctica</strong><small>Haz un micro-simulacro hoy · hace 1 h</small></div>
          </div>
        </div>
        <div class="m-row-card">
          <div class="m-row-left">
            <span class="quick-icon green">${ICONS.check}</span>
            <div class="m-row-text"><strong>Tu reporte fue revisado</strong><small>“Vidrio roto en Lab C-1” · ayer</small></div>
          </div>
        </div>
      </div>
    `;
  }

  /* Perfil */
  function renderProfile() {
    const m = computeMetrics();
    const pendingRecs = getRecommendations().filter(r => !state.doneRecommendations.includes(r.id)).length;
    return `
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
        <span class="quick-icon blue m-profile-avatar">${ICONS.user}</span>
        <div>
          <h3 style="margin:0;font-size:1.15rem;">${esc(state.fullName || state.userName)}</h3>
          <p class="m-sub" style="margin:2px 0 0;">${state.role === 'estudiante' ? 'Estudiante' : 'Trabajador de oficina'} · Sede ${esc(state.space?.sede || 'Monterrico')}</p>
        </div>
      </div>
      <div class="m-list">
        <button type="button" class="m-row-card is-clickable" data-action="goto-mi-preparacion">
          <div class="m-row-left"><span class="quick-icon blue">${ICONS.check}</span><div class="m-row-text"><strong>Mi preparación</strong><small>${m.total} % completado</small></div></div><span>›</span>
        </button>
        <button type="button" class="m-row-card is-clickable" data-action="goto-checklist">
          <div class="m-row-left"><span class="quick-icon blue">${ICONS.check}</span><div class="m-row-text"><strong>Mi checklist</strong><small>${m.checkDone} de ${state.checklist.length} ítems</small></div></div><span>›</span>
        </button>
        <button type="button" class="m-row-card is-clickable" data-action="goto-historial">
          <div class="m-row-left"><span class="quick-icon blue">${ICONS.history}</span><div class="m-row-text"><strong>Historial</strong><small>${state.history.length} actividades</small></div></div><span>›</span>
        </button>
        <button type="button" class="m-row-card is-clickable" data-action="goto-recomendaciones">
          <div class="m-row-left"><span class="quick-icon blue">${ICONS.bulb}</span><div class="m-row-text"><strong>Recomendaciones</strong><small>${pendingRecs} pendientes</small></div></div><span>›</span>
        </button>
        <button type="button" class="m-row-card is-clickable" data-action="goto-reportes">
          <div class="m-row-left"><span class="quick-icon blue">${ICONS.warn}</span><div class="m-row-text"><strong>Mis reportes</strong><small>${state.risks.length} riesgos registrados</small></div></div><span>›</span>
        </button>
        <button type="button" class="m-row-card is-clickable" data-action="goto-ajustes">
          <div class="m-row-left"><span class="quick-icon blue">${ICONS.more}</span><div class="m-row-text"><strong>Ajustes</strong><small>Espacio, modo sin conexión y sesión</small></div></div><span>›</span>
        </button>
      </div>
    `;
  }

  /* HU-050: Mi preparación */
  function renderMyPreparation() {
    const m = computeMetrics();
    if (m.total === 0) {
      return `
        <div class="m-topbar"><div class="m-topbar-left"><button type="button" class="m-back-btn" data-action="goto-perfil" aria-label="Volver">${ICONS.back}</button><h3 style="margin:0;font-size:1.1rem;">Mi preparación</h3></div></div>
        <div style="text-align:center;padding:28px 10px;">
          <div style="font-size:2.8rem;font-weight:600;color:var(--blue);">0 %</div>
          <p class="m-sub">Aún no tienes actividades registradas.</p>
          <button type="button" class="btn btn-primary btn-full" data-action="goto-evaluar">Empieza tu primera evaluación</button>
        </div>
      `;
    }
    return `
      <div class="m-topbar"><div class="m-topbar-left"><button type="button" class="m-back-btn" data-action="goto-perfil" aria-label="Volver">${ICONS.back}</button><h3 style="margin:0;font-size:1.1rem;">Mi preparación</h3></div></div>
      <div class="m-prep-summary">
        <div class="m-prep-total">${m.total} %</div>
        <p class="m-sub m-prep-level" style="margin:4px 0 0;">Nivel general · ${m.total >= 80 ? 'Avanzado' : m.total >= 40 ? 'Intermedio' : 'Inicial'}</p>
      </div>
      <div class="m-list">
        <div class="app-card">
          <div class="m-progress-head"><span>Entorno</span><span class="m-progress-pct">${m.envPct} %</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${m.envPct}%"></div></div>
          <p class="small" style="color:var(--green);margin:8px 0 2px;">Completado: ${state.evaluatedSpaces.length} espacio(s) evaluado(s)</p>
          <p class="small" style="color:var(--warning);margin:0;">Pendiente: evaluar nuevos ambientes</p>
        </div>
        <div class="app-card">
          <div class="m-progress-head"><span>Simulacros</span><span style="color:var(--warning);font-weight:800;">${m.simPct} %</span></div>
          <div class="progress-track"><div class="progress-fill is-orange" style="width:${m.simPct}%"></div></div>
          <p class="small" style="color:var(--green);margin:8px 0 2px;">Completado: ${m.simsDone} de 4 escenarios</p>
          <p class="small" style="color:var(--warning);margin:0;">Pendiente: ${Math.max(0, 4 - m.simsDone)} escenarios por practicar</p>
        </div>
        <div class="app-card">
          <div class="m-progress-head"><span>Checklist</span><span style="color:var(--green);font-weight:800;">${m.checkPct} %</span></div>
          <div class="progress-track"><div class="progress-fill is-green" style="width:${m.checkPct}%"></div></div>
          <p class="small" style="color:var(--green);margin:8px 0 2px;">Completado: ${m.checkDone} de ${state.checklist.length} ítems</p>
          <p class="small" style="color:var(--warning);margin:0;">Pendiente: ${state.checklist.length - m.checkDone} ítems</p>
        </div>
      </div>
    `;
  }

  /* HU-038: Mi checklist */
  function renderChecklist() {
    const done = state.checklist.filter(i => i.done).length;
    const p = pct(done, state.checklist.length);
    return `
      <div class="m-topbar"><div class="m-topbar-left"><button type="button" class="m-back-btn" data-action="goto-perfil" aria-label="Volver">${ICONS.back}</button><h3 style="margin:0;font-size:1.1rem;">Mi checklist</h3></div></div>
      <div class="m-progress-card">
        <div class="m-progress-head"><span class="m-progress-pct" style="font-size:1.3rem;">${p} %</span><span class="small muted">${done} de ${state.checklist.length} ítems</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
      </div>
      <div>
        ${state.checklist.map(i => `
          <label class="check-item-card ${i.done ? 'is-done' : ''}">
            <input type="checkbox" data-check="${esc(i.id)}" ${i.done ? 'checked' : ''}>
            <span>${esc(i.text)}</span>
          </label>
        `).join('')}
      </div>
      <button type="button" class="btn btn-outline btn-full m-add-check" data-action="open-add-check" aria-haspopup="dialog">+ Agregar ítem</button>
      <dialog id="add-check-dialog" aria-labelledby="add-check-title">
        <div class="m-sheet-handle" aria-hidden="true"></div>
        <h3 id="add-check-title">Agregar ítem</h3>
        <p class="m-sub">Crea un ítem que necesites para tu preparación.</p>
        <form id="add-check-form" class="stack">
          <div class="field-group"><label for="new-check">Nombre del ítem</label><input id="new-check" class="field" name="item" required maxlength="80"></div>
          <button type="submit" class="btn btn-primary btn-full">+ Agregar al checklist</button>
          <button type="button" class="btn btn-outline btn-full m-check-cancel" data-action="cancel-add-check">Cancelar</button>
        </form>
      </dialog>
    `;
  }

  /* HU-040: Historial */
  function renderHistory() {
    const items = state.history
      .filter(h => historyFilter === 'all' || h.type === historyFilter)
      .slice()
      .sort((a, b) => b.at - a.at);
    return `
      <div class="m-topbar"><div class="m-topbar-left"><button type="button" class="m-back-btn" data-action="goto-perfil" aria-label="Volver">${ICONS.back}</button><h3 style="margin:0;font-size:1.1rem;">Historial</h3></div></div>
      <div class="m-chips-wrap" style="margin-top:0;">
        <button type="button" class="m-chip ${historyFilter === 'all' ? 'is-selected' : ''}" data-action="set-hist-filter" data-val="all">${historyFilter === 'all' ? '✓ ' : ''}Todos</button>
        <button type="button" class="m-chip ${historyFilter === 'Evaluación' ? 'is-selected' : ''}" data-action="set-hist-filter" data-val="Evaluación">${historyFilter === 'Evaluación' ? '✓ ' : ''}Evaluaciones</button>
        <button type="button" class="m-chip ${historyFilter === 'Simulacro' ? 'is-selected' : ''}" data-action="set-hist-filter" data-val="Simulacro">${historyFilter === 'Simulacro' ? '✓ ' : ''}Simulacros</button>
      </div>
      <div class="m-list">
        ${items.length ? items.map(h => `
          <div class="m-row-card">
            <div class="m-row-left">
              <span class="quick-icon ${h.type === 'Simulacro' ? 'orange' : 'blue'}">${h.type === 'Simulacro' ? ICONS.play : ICONS.check}</span>
              <div class="m-row-text"><strong>${esc(h.title || h.type)}</strong><small>${fmtDate(h.at)} · ${esc(h.status)}</small></div>
            </div>
          </div>
        `).join('') : '<p class="small muted">No hay actividades en esta categoría.</p>'}
      </div>
    `;
  }

  /* HU-043: Recomendaciones */
  function renderRecommendations() {
    const all = getRecommendations();
    const pending = all.filter(r => !state.doneRecommendations.includes(r.id));
    const done = all.filter(r => state.doneRecommendations.includes(r.id));
    const list = recTab === 'pending' ? pending : done;
    return `
      <div class="m-topbar"><div class="m-topbar-left"><button type="button" class="m-back-btn" data-action="goto-perfil" aria-label="Volver">${ICONS.back}</button><h3 style="margin:0;font-size:1.1rem;">Recomendaciones</h3></div></div>
      <div class="m-chips-wrap" style="margin-top:0;">
        <button type="button" class="m-chip ${recTab === 'pending' ? 'is-selected' : ''}" data-action="set-rec-tab" data-val="pending">${recTab === 'pending' ? '✓ ' : ''}Pendientes (${pending.length})</button>
        <button type="button" class="m-chip ${recTab === 'done' ? 'is-selected' : ''}" data-action="set-rec-tab" data-val="done">${recTab === 'done' ? '✓ ' : ''}Completadas (${done.length})</button>
      </div>
      <p class="m-sub">Ordenadas por prioridad según tus riesgos y resultados.</p>
      <div class="m-list">
        ${list.length ? list.map(r => `
          <div class="app-card">
            <span class="tag ${r.cls}" style="margin-bottom:8px;">${esc(r.prio)}</span>
            <h4 style="margin:0 0 4px;">${esc(r.title)}</h4>
            <p class="small muted" style="margin:0 0 10px;">${esc(r.sub)}</p>
            ${recTab === 'pending' ? `<button type="button" class="btn btn-outline btn-mini" data-action="mark-rec-done" data-id="${esc(r.id)}">Marcar como hecho</button>` : '<span class="tag safe">Completada</span>'}
          </div>
        `).join('') : '<p class="small muted">No hay recomendaciones en esta pestaña.</p>'}
      </div>
    `;
  }

  /* HU-046 & HU-047: Mis reportes */
  function renderMyReports() {
    return `
      <div class="m-topbar">
        <div class="m-topbar-left"><button type="button" class="m-back-btn" data-action="goto-perfil" aria-label="Volver">${ICONS.back}</button><h3 style="margin:0;font-size:1.1rem;">Mis reportes</h3></div>
        <button type="button" class="text-link" data-action="goto-riesgos">+ Nuevo</button>
      </div>
      <div class="m-list">
        ${state.risks.length ? state.risks.map(r => `
          <div class="app-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
              <strong>${esc(r.type)}</strong>
              <span class="tag ${r.status === 'Resuelto' ? 'safe' : r.level === 'Crítico' ? 'danger' : 'warm'}">${esc(r.status === 'Resuelto' ? 'Resuelto' : r.level)}</span>
            </div>
            <p class="small muted" style="margin:0 0 4px;">${esc(r.location)} · Actualizado ${fmtDate(r.updated)}</p>
            <p class="small" style="margin:0 0 10px;">${esc(r.desc)}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-mini" data-action="edit-risk" data-id="${esc(r.id)}">Editar</button>
              ${r.status !== 'Resuelto' ? `<button type="button" class="btn btn-ghost btn-mini" data-action="resolve-risk" data-id="${esc(r.id)}">Resuelto</button>` : ''}
              <button type="button" class="btn btn-danger btn-mini" data-action="delete-risk" data-id="${esc(r.id)}">Eliminar</button>
            </div>
          </div>
        `).join('') : '<p class="small muted">No tienes riesgos registrados.</p>'}
      </div>
    `;
  }

  /* HU-041, HU-039, HU-047, HU-049: Ajustes */
  function renderSettings() {
    const spaces = allSpaces();
    return `
      <div class="m-topbar"><div class="m-topbar-left"><button type="button" class="m-back-btn" data-action="goto-perfil" aria-label="Volver">${ICONS.back}</button><h3 style="margin:0;font-size:1.1rem;">Ajustes</h3></div></div>
      <form id="profile-form" class="stack">
        <div class="field-group">
          <label for="profile-role">Perfil</label>
          <select id="profile-role" name="role" class="field">
            <option value="estudiante" ${state.role === 'estudiante' ? 'selected' : ''}>Estudiante universitario</option>
            <option value="oficina" ${state.role === 'oficina' ? 'selected' : ''}>Trabajador de oficina</option>
          </select>
        </div>
        <div class="field-group">
          <label for="profile-space">Espacio habitual</label>
          <select id="profile-space" name="space" class="field">
            ${spaces.map(s => `<option value="${esc(s.id)}" ${state.space?.id === s.id ? 'selected' : ''}>${esc(s.ambiente)} · Sede ${esc(s.sede)}</option>`).join('')}
          </select>
        </div>
        <button type="submit" class="btn btn-primary btn-full">Guardar cambios</button>
      </form>

      <div class="app-card spacer-top">
        <h4>Conexión (HU-039)</h4>
        <label class="checkbox-row" style="border:0;padding:4px 0;">
          <input type="checkbox" id="offline-toggle" ${state.offlineMode ? 'checked' : ''}>
          <span>Simular modo sin conexión</span>
        </label>
      </div>

      <div class="stack spacer-top">
        <button type="button" class="btn btn-outline btn-full" data-action="finish-session">Finalizar sesión de preparación</button>
        <button type="button" class="btn btn-danger btn-full" data-action="reset-progress">Reiniciar progreso</button>
      </div>
    `;
  }

  /* HU-049: Resumen de sesión finalizada */
  function renderSessionSummary() {
    const crit = state.risks.filter(r => r.level === 'Crítico' && r.status !== 'Resuelto').length;
    const prec = state.risks.filter(r => r.level === 'Precaución' && r.status !== 'Resuelto').length;
    const sims = state.history.filter(h => h.type === 'Simulacro').length;
    return `
      <div class="m-topbar">
        <h3 style="margin:0;">Resumen</h3>
        <button type="button" class="m-back-btn" data-action="goto-inicio">${ICONS.close}</button>
      </div>
      <div style="text-align:center;margin:6px 0 14px;">
        <div class="quick-icon green" style="margin:0 auto 8px;width:48px;height:48px;">${ICONS.check}</div>
        <h3 style="margin:0;">Sesión finalizada</h3>
        <p class="m-sub" style="margin:4px 0 0;">${esc(state.space?.ambiente || 'Aula A-402')} · hoy</p>
      </div>
      <div class="m-kpi-grid">
        <div class="m-kpi-card"><span class="m-kpi-val red">${state.risks.length}</span><small>Riesgos registrados</small></div>
        <div class="m-kpi-card"><span class="m-kpi-val green">2</span><small>Zonas seguras</small></div>
        <div class="m-kpi-card"><span class="m-kpi-val blue">${sims}</span><small>Simulacros</small></div>
      </div>
      <div class="m-list">
        <div class="m-row-card"><div class="m-row-left"><span class="quick-icon red">${ICONS.warn}</span><div class="m-row-text"><strong>Riesgos registrados</strong><small>${crit} crítico · ${prec} de precaución</small></div></div></div>
        <div class="m-row-card"><div class="m-row-left"><span class="quick-icon green">${ICONS.shield}</span><div class="m-row-text"><strong>Zonas seguras identificadas</strong><small>Columna B3 · Lab C-1</small></div></div></div>
        <div class="m-row-card"><div class="m-row-left"><span class="quick-icon orange">${ICONS.play}</span><div class="m-row-text"><strong>Resultado del simulacro</strong><small>${sims} práctica(s) registrada(s)</small></div></div></div>
      </div>
      <button type="button" class="btn btn-primary btn-full spacer-top" data-action="goto-inicio">Volver al inicio</button>
    `;
  }

  /* Timer del micro-simulacro móvil */
  function startSim(id) {
    if (!SIM_SCENARIOS[id]) return;
    state.sim = { id, stage: id === 'blocked' ? 'initial' : 'unexpected', firstAnswer: null, status: 'running', remaining: 60, endAt: Date.now() + 60000, answer: null, correct: false, used: 0 };
    safeSave();
    setPanel('practica');
  }

  function formatSimTime(seconds) { return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`; }

  function runSimTimer() {
    clearInterval(simTimer);
    const s = state.sim;
    if (!s || s.status !== 'running') return;
    if (!s.endAt) s.endAt = Date.now() + s.remaining * 1000;
    simTimer = setInterval(() => {
      if (state.sim !== s || panel !== 'practica') return clearInterval(simTimer);
      s.remaining = Math.max(0, Math.ceil((s.endAt - Date.now()) / 1000));
      const clock = $('#sim-clock');
      const bar = $('#sim-bar');
      if (clock) clock.textContent = formatSimTime(s.remaining);
      if (bar) bar.style.width = `${(s.remaining / 60) * 100}%`;
      if (s.remaining <= 0) finishSim(null);
      else if (s.remaining !== s.lastSavedRemaining) { s.lastSavedRemaining = s.remaining; safeSave(); }
    }, 250);
  }

  function finishSim(choice) {
    clearInterval(simTimer);
    const s = state.sim;
    if (!s || s.status !== 'running') return;
    const sc = SIM_SCENARIOS[s.id];
    const question = s.id === 'blocked' && s.stage === 'initial' ? BLOCKED_INITIAL : sc;
    s.remaining = Math.max(0, Math.ceil((s.endAt - Date.now()) / 1000));
    s.used = Math.max(1, 60 - s.remaining);
    s.answer = choice;
    s.correct = choice === question.correct;
    s.status = 'result';
    s.endAt = 0;
    state.history.unshift({
      type: 'Simulacro',
      title: `Micro-simulacro · ${sc.title}`,
      status: choice === null ? 'Sin respuesta' : (s.correct ? 'Acierto' : 'Revisar'),
      ok: s.correct,
      at: Date.now()
    });
    safeSave();
    render();
    notify(state.offlineMode ? 'Guardado sin conexión en tu dispositivo.' : `Progreso actualizado (${computeMetrics().total} %)`);
  }

  function completeSession(force = false) {
    const pending = [];
    if (!state.evaluatedSpaces.length) pending.push('Evaluar al menos un espacio');
    if (!state.history.some(h => h.type === 'Simulacro')) pending.push('Completar un micro-simulacro');
    if (state.checklist.some(i => !i.done)) pending.push('Completar ítems pendientes del checklist');
    if (pending.length && !force) {
      $('#session-pending-list').innerHTML = pending.map(x => `<li>${esc(x)}</li>`).join('');
      $('#session-pending-dialog').showModal();
      return;
    }
    setPanel('resumen');
  }

  function requestConfirm(type, id = null) {
    confirmIntent = { type, id };
    if (type === 'risk') {
      const r = state.risks.find(x => x.id === id);
      $('#confirm-title').textContent = '¿Eliminar este riesgo?';
      $('#confirm-description').textContent = `Se quitará “${r?.type || 'el riesgo'}” del mapa y de tus reportes.`;
      $('#confirm-execute').textContent = 'Eliminar';
    } else if (type === 'draft') {
      $('#confirm-title').textContent = '¿Descartar evaluación pendiente?';
      $('#confirm-description').textContent = 'Se eliminará el avance guardado de esta evaluación.';
      $('#confirm-execute').textContent = 'Descartar';
    } else if (type === 'reset') {
      $('#confirm-title').textContent = '¿Reiniciar progreso?';
      $('#confirm-description').textContent = 'Tu preparación volverá a 0 % en esta demostración.';
      $('#confirm-execute').textContent = 'Reiniciar';
    }
    $('#confirm-dialog').showModal();
  }

  function openShare(title, fragment = '') {
    const base = ['http:', 'https:'].includes(location.protocol) ? `${location.origin}${location.pathname}` : 'https://sismolisto.pe/';
    activeShareUrl = base + (fragment ? `#${fragment}` : '');
    $('#share-title').textContent = fragment ? 'Compartir recurso' : 'Compartir SismoListo';
    $('#share-description').textContent = fragment ? `Comparte “${title}” con otras personas.` : 'Ayuda a que más personas se preparen ante sismos.';
    $('#share-link-preview').textContent = activeShareUrl;
    $('#share-whatsapp').href = `https://wa.me/?text=${encodeURIComponent(title + ' — ' + activeShareUrl)}`;
    $('#share-facebook').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(activeShareUrl)}`;
    $('#share-linkedin').href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(activeShareUrl)}`;
    $('#share-email').href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(activeShareUrl)}`;
    $('#share-feedback').textContent = '';
    $('#share-dialog').showModal();
  }

  function updateBackTopVisibility() {
    const backTop = $('#back-to-top');
    if (!backTop) return;
    const scrolled = (window.scrollY || document.documentElement.scrollTop) >= 360;
    backTop.hidden = !scrolled || experienceInView;
  }

  /* Listeners globales */
  function initGlobal() {
    // HU-024 E2: un solo panel abierto, incluso sin soporte de details[name].
    $$('.faq-list details').forEach(item => item.addEventListener('toggle', () => {
      if (item.open) $$('.faq-list details').forEach(other => { if (other !== item) other.open = false; });
    }));
    const toggle = $('#menu-toggle');
    const nav = $('#site-nav');
    const backdrop = $('#nav-backdrop');
    const closeDrawer = () => {
      nav.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    $('#drawer-close')?.addEventListener('click', closeDrawer);
    backdrop?.addEventListener('click', closeDrawer);
    let navLockUntil = 0;
    const setActiveNav = href => $$('a', nav).forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === href ? 'location' : 'false'));

    $$('a', nav).forEach(a => a.addEventListener('click', () => {
      closeDrawer();
      navLockUntil = Date.now() + 900;
      setActiveNav(a.getAttribute('href'));
    }));
    window.addEventListener('wheel', () => { navLockUntil = 0; }, { passive: true });
    window.addEventListener('touchstart', () => { navLockUntil = 0; }, { passive: true });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) closeDrawer(); });

    /* Scrollspy para mantener el menú del header sincronizado con la sección visible */
    if ('IntersectionObserver' in window) {
      const navSections = [
        { id: 'problema', href: '#problema' },
        { id: 'como-funciona', href: '#como-funciona' },
        { id: 'funcionalidades', href: '#como-funciona' },
        { id: 'simulacros', href: '#simulacros' },
        { id: 'beneficios', href: '#beneficios' },
        { id: 'comparacion', href: '#beneficios' },
        { id: 'testimonios', href: '#beneficios' },
        { id: 'recursos', href: '#recursos' },
        { id: 'contacto', href: '#contacto' },
        { id: 'preguntas', href: '#contacto' }
      ];
      const spy = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.target.id === 'experiencia') {
            experienceInView = entry.isIntersecting;
            updateBackTopVisibility();
            return;
          }
          if (!entry.isIntersecting || Date.now() < navLockUntil) return;
          const map = navSections.find(s => s.id === entry.target.id);
          if (!map) return;
          setActiveNav(map.href);
        });
      }, { rootMargin: '-25% 0px -55% 0px', threshold: 0.01 });

      navSections.forEach(s => { const el = document.getElementById(s.id); if (el) spy.observe(el); });
      const expEl = document.getElementById('experiencia');
      if (expEl) spy.observe(expEl);
    }

    window.addEventListener('scroll', () => {
      if (Date.now() >= navLockUntil && (window.scrollY || document.documentElement.scrollTop) < 160) {
        setActiveNav('#inicio');
      }
      updateBackTopVisibility();
    }, { passive: true });
    updateBackTopVisibility();

    $('#hero-start-sim')?.addEventListener('click', () => { setPanel('practica', true); startSim('blocked'); });

    /* Compartir (HU-015 & HU-026) */
    $('#header-share-btn')?.addEventListener('click', () => openShare('SismoListo'));
    $$('.share-resource').forEach(b => b.addEventListener('click', () => openShare(b.dataset.resource, b.closest('.resource-card')?.id)));
    $('#share-cancel')?.addEventListener('click', () => $('#share-dialog').close());
    $('#share-close-x')?.addEventListener('click', () => $('#share-dialog').close());
    $('#share-copy')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(activeShareUrl);
        $('#share-feedback').textContent = 'Enlace copiado';
        notify('Enlace copiado');
      } catch {
        $('#share-feedback').textContent = 'Enlace copiado (simulado)';
      }
    });

    /* Filtro recursos (HU-011) */
    $$('[data-resource-topic]').forEach(btn => btn.addEventListener('click', () => {
      const topic = btn.dataset.resourceTopic;
      $$('[data-resource-topic]').forEach(b => b.classList.toggle('is-selected', b === btn));
      $$('#resource-list .resource-card').forEach(c => {
        c.hidden = topic !== 'all' && c.dataset.topic !== topic;
      });
    }));

    /* Privacidad & Descarga */
    $('#privacy-open')?.addEventListener('click', () => $('#privacy-dialog').showModal());
    $('#privacy-close')?.addEventListener('click', () => $('#privacy-dialog').close());
    $('#download-open')?.addEventListener('click', () => { $('#download-feedback').textContent = ''; $('#download-dialog').showModal(); });
    $('#download-close')?.addEventListener('click', () => $('#download-dialog').close());
    $$('#download-dialog [data-demo-store]').forEach(btn => btn.addEventListener('click', () => {
      $('#download-feedback').textContent = `Vista previa de ${btn.dataset.demoStore}: la app nativa aún no está publicada; usa la versión web interactiva.`;
    }));

    /* Contacto (HU-021) */
    $('#contact-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const form = e.currentTarget;
      $$('.is-invalid', form).forEach(x => x.classList.remove('is-invalid'));
      const name = $('#contact-name');
      const email = $('#contact-email');
      const msg = $('#contact-message');
      let bad = false;
      if (!name.value.trim()) { name.classList.add('is-invalid'); bad = true; }
      if (!email.value.trim() || !email.validity.valid) { email.classList.add('is-invalid'); bad = true; }
      if (!msg.value.trim()) { msg.classList.add('is-invalid'); bad = true; }
      if (bad) {
        $('#contact-feedback').style.color = 'var(--danger)';
        $('#contact-feedback').textContent = 'Completa todos los campos obligatorios con un correo válido.';
        return;
      }
      state.sentMessages.push({ id: uid(), name: name.value.trim(), email: email.value.trim(), message: msg.value.trim(), at: Date.now() });
      safeSave();
      form.reset();
      $('#contact-feedback').style.color = 'var(--green)';
      $('#contact-feedback').textContent = 'Mensaje enviado. Te responderemos en un plazo de 48 horas (simulación académica local).';
      notify('Mensaje enviado correctamente.');
    });

    /* Volver arriba (HU-022) */
    $('#back-to-top')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));

    /* Navegación del simulador móvil */
    const switchTab = e => {
      const b = e.target.closest('[data-tab]');
      if (!b) return;
      riskEditingId = null;
      if (b.dataset.tab === 'riesgos') riskFormDraft = newRiskDraft();
      setPanel(b.dataset.tab);
    };
    $('#app-tabs')?.addEventListener('click', switchTab);
    $('#mobile-app-nav')?.addEventListener('click', switchTab);
    $('#mobile-fab-sim')?.addEventListener('click', () => setPanel('practica'));

    /* Diálogos de la app móvil */
    $('#leave-eval-cancel')?.addEventListener('click', () => $('#leave-eval-dialog').close());
    $('#leave-eval-save')?.addEventListener('click', () => { $('#leave-eval-dialog').close(); safeSave(); setPanel('inicio'); notify('Avance guardado'); });
    $('#leave-eval-discard')?.addEventListener('click', () => { $('#leave-eval-dialog').close(); state.evalDraft = null; safeSave(); setPanel('inicio'); notify('Evaluación descartada'); });

    $('#map-detail-close')?.addEventListener('click', () => $('#map-detail-dialog').close());
    $('#map-detail-close-x')?.addEventListener('click', () => $('#map-detail-dialog').close());
    $('#map-detail-route')?.addEventListener('click', () => { $('#map-detail-dialog').close(); setPanel('ruta'); });

    $('#confirm-cancel')?.addEventListener('click', () => { confirmIntent = null; $('#confirm-dialog').close(); });
    $('#confirm-execute')?.addEventListener('click', () => {
      const intent = confirmIntent;
      confirmIntent = null;
      $('#confirm-dialog').close();
      if (intent?.type === 'risk') {
        const idx = state.risks.findIndex(r => r.id === intent.id);
        if (idx >= 0) {
          const [risk] = state.risks.splice(idx, 1);
          deletedRisk = { index: idx, risk };
          safeSave();
          render();
          notify('Registro eliminado', true);
        }
      } else if (intent?.type === 'draft') {
        state.evalDraft = null;
        safeSave();
        render();
        notify('Actividad eliminada de pendientes');
      } else if (intent?.type === 'reset') {
        state.evaluatedSpaces = [];
        state.risks = [];
        state.history = [];
        state.checklist.forEach(i => { i.done = false; });
        state.doneRecommendations = [];
        state.evalDraft = null;
        safeSave();
        setPanel('mi-preparacion');
        notify('Progreso reiniciado a 0 %');
      }
    });

    $('#session-pending-close')?.addEventListener('click', () => $('#session-pending-dialog').close());
    $('#session-pending-continue')?.addEventListener('click', () => { $('#session-pending-dialog').close(); setPanel('inicio'); });
    $('#session-pending-finish')?.addEventListener('click', () => { $('#session-pending-dialog').close(); completeSession(true); });

    /* Undo delete 5s (HU-047 E2) */
    $('#toast')?.addEventListener('click', e => {
      if (e.target.dataset.action === 'undo-delete' && deletedRisk) {
        state.risks.splice(deletedRisk.index, 0, deletedRisk.risk);
        deletedRisk = null;
        safeSave();
        render();
        $('#toast').hidden = true;
        notify('Registro restaurado');
      }
    });

    /* Eventos desde acceptance.js */
    document.addEventListener('sismolisto:toast', e => notify(e.detail?.message || ''));
    document.addEventListener('sismolisto:goto-panel', e => setPanel(e.detail?.panel || 'inicio', true));
    document.addEventListener('sismolisto:set-role', e => {
      state.role = e.detail?.role || 'estudiante';
      state.space = state.role === 'oficina' ? { ...SAMPLE_SPACES[4] } : { ...SAMPLE_SPACES[0] };
      safeSave();
      render();
    });
    document.addEventListener('sismolisto:account-ready', e => {
      const { name, role, isNew } = e.detail;
      state.fullName = String(name || '').trim() || 'Jan Álvarez';
      state.userName = state.fullName.split(/\s+/)[0];
      state.role = role || 'estudiante';
      state.space = role === 'oficina' ? { ...SAMPLE_SPACES[4] } : { ...SAMPLE_SPACES[0] };
      safeSave();
      setPanel(isNew ? 'evaluar' : 'inicio', true);
      notify(isNew ? `Cuenta creada. Configura tu espacio, ${state.userName}.` : `Bienvenido de vuelta, ${state.userName}.`);
    });

    /* Delegación dentro de #app-content */
    const content = $('#app-content');
    content.addEventListener('keydown', e => {
      const marker = e.target.closest('[data-action="map-detail"]');
      if (marker && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        marker.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      }
    });
    content.addEventListener('click', e => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const a = target.dataset.action;

      if (a === 'open-add-check') { $('#add-check-dialog').showModal(); return; }
      if (a === 'cancel-add-check') { $('#add-check-dialog').close(); return; }
      if (a.startsWith('goto-')) {
        riskEditingId = null;
        if (a === 'goto-riesgos') riskFormDraft = newRiskDraft();
        return setPanel(a.replace('goto-', ''));
      }
      if (a === 'pick-space-type') {
        addSpaceDraft.ambiente = $('#new-name')?.value ?? addSpaceDraft.ambiente;
        addSpaceDraft.pabellon = $('#new-pab')?.value ?? addSpaceDraft.pabellon;
        addSpaceDraft.piso = $('#new-floor')?.value ?? addSpaceDraft.piso;
        addSpaceDraft.tipo = target.dataset.val;
        return render();
      }
      if (a === 'eval-pick') {
        if (!state.evalDraft) return;
        state.evalDraft.answers[state.evalDraft.step] = target.dataset.val;
        evalError = '';
        safeSave();
        return render();
      }
      if (a === 'eval-next') {
        if (!state.evalDraft) return;
        const step = state.evalDraft.step;
        /* Validación obligatoria: no avanzar ni completar sin respuesta */
        if (!state.evalDraft.answers[step]) {
          evalError = 'Selecciona una opción para continuar (puedes elegir "No estoy seguro").';
          return render();
        }
        evalError = '';
        if (step < 4) {
          state.evalDraft.step += 1;
          safeSave();
          return render();
        }
        const allAnswered = [0, 1, 2, 3, 4].every(idx => Boolean(state.evalDraft.answers[idx]));
        if (!allAnswered) {
          evalError = 'Responde las 5 preguntas antes de finalizar la evaluación.';
          return render();
        }
        const sp = state.evalDraft.space;
        if (!state.evaluatedSpaces.includes(sp.id)) state.evaluatedSpaces.push(sp.id);
        state.history.unshift({ type: 'Evaluación', title: `Evaluación · ${sp.ambiente}`, status: 'Completada (5/5)', ok: true, at: Date.now() });
        state.evalDraft = null;
        safeSave();
        setPanel('inicio');
        notify(state.offlineMode ? 'Evaluación guardada sin conexión.' : `Evaluación completada · Progreso: ${computeMetrics().total} %`);
        return;
      }
      if (a === 'eval-back') {
        evalError = '';
        if (state.evalDraft && state.evalDraft.step > 0) {
          state.evalDraft.step -= 1;
          safeSave();
          return render();
        }
        return $('#leave-eval-dialog').showModal();
      }
      if (a === 'eval-save') {
        safeSave();
        setPanel('inicio');
        return notify('Avance guardado');
      }
      if (a === 'resume-eval') return setPanel('evaluar');
      if (a === 'discard-eval') return requestConfirm('draft');

      if (a === 'skip-risk-photo') { rememberRiskFields(); riskFormDraft.skipPhoto = true; riskFormDraft.photo = null; return render(); }
      if (a === 'pick-risk-type') { rememberRiskFields(); riskFormDraft.type = target.dataset.val; return render(); }
      if (a === 'pick-risk-level') {
        rememberRiskFields();
        riskFormDraft.level = target.dataset.val;
        return render();
      }

      if (a === 'set-map-filter') { mapFilter = target.dataset.val; return render(); }
      if (a === 'zoom-in') { mapZoom = Math.min(1.4, +(mapZoom + 0.15).toFixed(2)); return render(); }
      if (a === 'zoom-out') { mapZoom = Math.max(0.85, +(mapZoom - 0.15).toFixed(2)); return render(); }

      if (a === 'map-detail') {
        const kind = target.dataset.kind;
        if (kind === 'risk') {
          const r = state.risks.find(x => x.id === target.dataset.id);
          if (!r) return;
          $('#map-detail-badge').className = `tag ${r.status === 'Resuelto' ? 'safe' : r.level === 'Crítico' ? 'danger' : 'warm'}`;
          $('#map-detail-badge').textContent = r.status === 'Resuelto' ? 'Resuelto' : `Riesgo ${r.level.toLowerCase()}`;
          $('#map-detail-title').textContent = r.type;
          $('#map-detail-meta').textContent = `${r.location} · actualizado ${fmtDate(r.updated)}`;
          $('#map-detail-text').textContent = r.desc;
        } else {
          $('#map-detail-badge').className = 'tag safe';
          $('#map-detail-badge').textContent = 'Zona segura interna';
          $('#map-detail-title').textContent = target.dataset.id === 'col-b3' ? 'Columna estructural B3' : 'Zona segura – Lab C-1';
          $('#map-detail-meta').textContent = `${state.space?.ambiente || 'Aula A-402'} · Representación educativa`;
          $('#map-detail-text').textContent = 'Zona señalizada de referencia para resguardo durante el movimiento sísmico.';
        }
        return $('#map-detail-dialog').showModal();
      }

      if (a === 'start-sim') return startSim(target.dataset.scenario);
      if (a === 'answer-sim') {
        const sim = state.sim;
        if (!sim || sim.status !== 'running') return;
        const choice = Number(target.dataset.choice);
        if (sim.endAt <= Date.now()) return finishSim(null);
        if (sim.id === 'blocked' && sim.stage === 'initial') {
          sim.firstAnswer = choice;
          sim.stage = 'unexpected';
          safeSave();
          return render();
        }
        return finishSim(choice);
      }
      if (a === 'pause-sim') {
        clearInterval(simTimer);
        if (state.sim?.status === 'running') {
          state.sim.status = 'paused';
          state.sim.endAt = 0;
          safeSave();
        }
        setPanel('inicio');
        return notify('Simulacro pausado. Puedes continuarlo o reiniciarlo.');
      }
      if (a === 'resume-sim') {
        if (state.sim?.status === 'paused') {
          state.sim.status = 'running';
          state.sim.endAt = Date.now() + state.sim.remaining * 1000;
          safeSave();
          return setPanel('practica');
        }
      }
      if (a === 'restart-sim') return startSim(state.sim?.id || 'blocked');
      if (a === 'clear-sim') { state.sim = null; safeSave(); return setPanel('inicio'); }

      if (a === 'set-hist-filter') { historyFilter = target.dataset.val; return render(); }
      if (a === 'set-rec-tab') { recTab = target.dataset.val; return render(); }
      if (a === 'mark-rec-done') {
        const before = computeMetrics().total;
        if (!state.doneRecommendations.includes(target.dataset.id)) state.doneRecommendations.push(target.dataset.id);
        safeSave();
        render();
        const after = computeMetrics().total;
        return notify(`Recomendación completada · Progreso: ${after} %${after > before ? ` (+${after - before} %)` : ''}`);
      }

      if (a === 'edit-risk') {
        const item = state.risks.find(x => x.id === target.dataset.id);
        if (!item) return;
        riskEditingId = item.id;
        riskFormDraft = { ...newRiskDraft(), type:item.type, level:item.level, photo:item.photo, desc:item.desc || '', location:item.location || '', skipPhoto: !item.photo };
        return setPanel('riesgos');
      }
      if (a === 'resolve-risk') {
        const r = state.risks.find(x => x.id === target.dataset.id);
        if (r) { r.status = 'Resuelto'; r.updated = Date.now(); safeSave(); render(); notify('Riesgo marcado como resuelto'); }
        return;
      }
      if (a === 'delete-risk') return requestConfirm('risk', target.dataset.id);
      if (a === 'finish-session') return completeSession(false);
      if (a === 'reset-progress') return requestConfirm('reset');
    });

    content.addEventListener('change', e => {
      if (e.target.id === 'sel-sede') { chooseDraft.sede = e.target.value; return render(); }
      if (e.target.id === 'sel-pabellon') { chooseDraft.pabellon = e.target.value; return render(); }
      if (e.target.id === 'sel-piso') { chooseDraft.piso = e.target.value; return render(); }
      if (e.target.id === 'sel-ambiente') { chooseDraft.ambienteId = e.target.value; return; }

      if (e.target.matches('[data-check]')) {
        const before = computeMetrics().total;
        const item = state.checklist.find(i => i.id === e.target.dataset.check);
        if (!item) return;
        item.done = e.target.checked;
        safeSave();
        render();
        const done = state.checklist.filter(i => i.done).length;
        const after = computeMetrics().total;
        const delta = after - before;
        notify(`¡Bien! Tu checklist subió a ${pct(done, state.checklist.length)} %${delta > 0 ? ` (+${delta} % en preparación)` : ''}`);
      }
      if (e.target.id === 'offline-toggle') {
        state.offlineMode = e.target.checked;
        if (!state.offlineMode && state.syncPending) {
          state.syncPending = false;
          notify('Conexión recuperada y progreso sincronizado (simulado).');
        } else if (state.offlineMode) {
          notify('Modo sin conexión activado (simulado).');
        }
        safeSave();
      }
      if (e.target.id === 'risk-photo-input' && e.target.files?.[0]) {
        rememberRiskFields();
        const reader = new FileReader();
        reader.onload = () => {
          riskFormDraft.photo = reader.result;
          riskFormDraft.skipPhoto = false;
          render();
        };
        reader.readAsDataURL(e.target.files[0]);
      }
    });

    content.addEventListener('submit', e => {
      e.preventDefault();
      if (e.target.id === 'choose-space-form') {
        const sp = allSpaces().find(x => x.id === chooseDraft.ambienteId) || SAMPLE_SPACES[0];
        state.space = { ...sp };
        state.evalDraft = { space: { ...sp }, step: 0, answers: {} };
        evalError = '';
        safeSave();
        return render();
      }
      if (e.target.id === 'add-space-form') {
        const f = new FormData(e.target);
        const ambiente = String(f.get('ambiente') || '').trim();
        if (!ambiente) return;
        const sp = {
          id: uid(),
          ambiente,
          tipo: addSpaceDraft.tipo,
          sede: chooseDraft.sede || 'Monterrico',
          pabellon: String(f.get('pabellon') || 'Pabellón B').trim(),
          piso: String(f.get('piso') || '3').trim()
        };
        addSpaceDraft = { ambiente: '', tipo: 'Laboratorio', pabellon: 'Pabellón B', piso: '3' };
        state.addedSpaces.push(sp);
        state.space = { ...sp };
        chooseDraft = { sede: sp.sede, pabellon: sp.pabellon, piso: sp.piso, ambienteId: sp.id };
        state.evalDraft = { space: { ...sp }, step: 0, answers: {} };
        evalError = '';
        safeSave();
        setPanel('evaluar');
        return notify(`Espacio “${sp.ambiente}” agregado`);
      }
      if (e.target.id === 'risk-form') {
        const f = new FormData(e.target);
        const location = String(f.get('location') || '').trim();
        const desc = String(f.get('desc') ?? riskFormDraft.desc ?? '').trim();
        if (!riskEditingId && !riskFormDraft.photo && !riskFormDraft.skipPhoto) { rememberRiskFields(); riskFormDraft.skipPhoto = true; render(); $('#risk-desc')?.focus(); return; }
        if (!riskEditingId && !riskFormDraft.photo && !desc) { const field = $('#risk-desc'); if (field) { field.setCustomValidity('Escribe una descripción del riesgo cuando no adjuntas una foto.'); field.reportValidity(); field.addEventListener('input', () => field.setCustomValidity(''), {once:true}); } return; }
        if (riskEditingId) {
          const r = state.risks.find(x => x.id === riskEditingId);
          if (r) { r.location = location; r.desc = desc; r.level = riskFormDraft.level; r.photo = riskFormDraft.photo; r.updated = Date.now(); }
          riskEditingId = null;
          riskFormDraft = newRiskDraft();
          safeSave();
          setPanel('reportes');
          return notify('Riesgo actualizado');
        }
        state.risks.unshift({
          id: uid(),
          spaceId: state.space?.id || 'a402',
          type: riskFormDraft.type,
          level: riskFormDraft.level,
          location,
          desc,
          status: 'Activo',
          photo: riskFormDraft.photo,
          updated: Date.now()
        });
        riskFormDraft = newRiskDraft();
        safeSave();
        setPanel('zonas');
        return notify('Riesgo guardado y visible en el mapa');
      }
      if (e.target.id === 'add-check-form') {
        const text = String(new FormData(e.target).get('item') || '').trim();
        if (!text) return;
        state.checklist.push({ id: uid(), text, done: false });
        $('#add-check-dialog')?.close();
        safeSave();
        render();
        return notify('Ítem agregado al checklist');
      }
      if (e.target.id === 'profile-form') {
        const f = new FormData(e.target);
        state.role = String(f.get('role'));
        const sp = allSpaces().find(x => x.id === f.get('space'));
        if (sp) state.space = { ...sp };
        safeSave();
        setPanel('inicio');
        return notify('Espacio habitual actualizado');
      }
    });
  }

  initGlobal();
  render();
})();
