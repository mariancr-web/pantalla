/* Pantalla de clase · MARIANCR
   Todo se guarda en este navegador (localStorage). Nada sale del ordenador. */
(() => {
'use strict';

// ---------- Utilidades ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const leer = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const barajar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dos = n => String(n).padStart(2, '0');

const K_ESTADO = 'pantalla-estado', K_CLASES = 'pantalla-clases', K_ESCENAS = 'pantalla-escenas';

// ---------- Iconos (trazo) ----------
const P = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICO = {
  temporizador: P('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6M12 2v3"/>'),
  cronometro: P('<circle cx="12" cy="13" r="8"/><path d="M12 13V8M10 2h4M19 6l1.5-1.5"/>'),
  reloj: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  semaforo: P('<rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="7" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="17" r="1.6"/>'),
  ruido: P('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>'),
  aleatorio: P('<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>'),
  dados: P('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/><circle cx="16" cy="16" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>'),
  texto: P('<path d="M4 6V4h16v2M12 4v16M9 20h6"/>'),
  pasos: P('<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>'),
  qr: P('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M17 21h4v-4M14 18v3"/>'),
  modo: P('<circle cx="8" cy="7" r="3"/><circle cx="17" cy="8" r="2.5"/><path d="M2 21v-2a5 5 0 0 1 10 0v2M14 21v-1.5a4 4 0 0 1 8 0V21"/>'),
  clases: P('<path d="M3 5h18v12H3zM8 21h8M12 17v4"/><path d="M7 9h6M7 12h4"/>'),
  fondo: P('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>'),
  escenas: P('<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>'),
  sonido: P('<path d="M11 5 6 9H3v6h3l5 4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>'),
  completa: P('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  ocultar: P('<path d="m6 9 6 6 6-6"/>'),
  cerrar: P('<path d="M6 6l12 12M18 6 6 18"/>'),
  ajustes: P('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  play: P('<path d="M7 4v16l13-8z" fill="currentColor"/>'),
  pausa: P('<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor"/>'),
  reinicio: P('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>'),
  mas: P('<path d="M12 5v14M5 12h14"/>'),
  menos: P('<path d="M5 12h14"/>'),
  marco: P('<rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="3 3"/>'),
};
$$('[data-ico]').forEach(e => e.innerHTML = ICO[e.dataset.ico] || '');

// ---------- Cursos (color) ----------
const CURSOS = [
  { id: 'general', nombre: 'General', color: '#2563EB' },
  { id: '1eso', nombre: '1.º ESO', color: '#10B981' },
  { id: '2eso', nombre: '2.º ESO', color: '#8B5CF6' },
  { id: '4eso', nombre: '4.º ESO', color: '#F97316' },
  { id: '1bach', nombre: '1.º Bach', color: '#06B6D4' },
  { id: '2bach', nombre: '2.º Bach', color: '#E11D48' },
];

// ---------- Estado ----------
let estado = leer(K_ESTADO, null) || { fondo: 'tinta', imagen: '', curso: 'general', clase: '', sonido: true, widgets: [] };
let clases = leer(K_CLASES, []);
let guardarT = 0;
const guardar = () => { clearTimeout(guardarT); guardarT = setTimeout(() => {
  if (!escribir(K_ESTADO, estado)) { estado.imagen = ''; escribir(K_ESTADO, estado); aviso('La imagen de fondo era demasiado grande y no se ha guardado.'); }
}, 250); };
const guardarClases = () => escribir(K_CLASES, clases);
const claseActiva = () => clases.find(c => c.id === estado.clase) || null;

// ---------- Sonido ----------
let actx = null;
const ctxAudio = () => (actx = actx || new (window.AudioContext || window.webkitAudioContext)());
function pitido(frec = 880, dur = 0.18, vol = 0.25, tipo = 'sine', cuando = 0) {
  if (!estado.sonido) return;
  try {
    const c = ctxAudio(), t = c.currentTime + cuando, o = c.createOscillator(), g = c.createGain();
    o.type = tipo; o.frequency.value = frec; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  } catch {}
}
const alarma = () => { for (let i = 0; i < 3; i++) { pitido(988, .16, .3, 'square', i * .5); pitido(784, .16, .3, 'square', i * .5 + .2); } };
const tic = () => pitido(1400, .03, .08, 'square');

// ---------- Avisos breves ----------
function aviso(txt) {
  const d = document.createElement('div');
  d.textContent = txt;
  Object.assign(d.style, { position: 'fixed', left: '50%', top: '18px', transform: 'translateX(-50%)', background: '#1E293B', color: '#fff', padding: '10px 16px', borderRadius: '8px', zIndex: 9999, font: '600 14px var(--font-cuerpo)', boxShadow: '0 10px 30px -10px rgba(0,0,0,.5)' });
  document.body.append(d); setTimeout(() => d.remove(), 3200);
}

// ---------- Tablero ----------
const tablero = $('#tablero'), capa = $('#capa');
const OSCUROS = ['tinta', 'acento', 'pizarra', 'noche', 'imagen'];
function aplicarAspecto() {
  document.body.className = `mcr mcr-app curso-${estado.curso}`;
  tablero.dataset.fondo = estado.fondo;
  tablero.style.backgroundImage = estado.fondo === 'imagen' && estado.imagen ? `url(${estado.imagen})` : '';
  tablero.classList.toggle('oscuro', OSCUROS.includes(estado.fondo));
  const c = claseActiva();
  $('#marcaClase').textContent = c ? c.nombre : '';
  $('#bienvenida').hidden = estado.widgets.length > 0;
  const bs = $('[data-accion="sonido"]'); bs.setAttribute('aria-pressed', estado.sonido ? 'true' : 'false');
}

// ---------- Tipos de widget ----------
const TIPOS = {};
const tipo = (id, def) => (TIPOS[id] = { id, ...def });

// Temporizador
tipo('temporizador', {
  titulo: 'Temporizador', w: 420, h: 300,
  datos: () => ({ total: 300, resta: 300, fin: 0 }),
  montar(c, d, g) {
    c.innerHTML = `<div class="centro tmp">
      <div class="dig" title="Toca para cambiar el tiempo"></div>
      <div class="tmp-barra"><i></i></div>
      <div class="ctr"><button class="bt bt--prim" data-a="play"></button><button class="bt" data-a="reset" title="Volver a empezar">${ICO.reinicio}</button>
        <button class="bt" data-a="m1" title="−1 min">−1</button><button class="bt" data-a="p1" title="+1 min">+1</button></div>
      <div class="tmp-pre">${[1, 2, 3, 5, 10, 15, 20].map(m => `<button class="bt bt--peq" data-m="${m}">${m} min</button>`).join('')}</div>
    </div>`;
    const caja = $('.tmp', c), dig = $('.dig', c), barra = $('.tmp-barra i', c), bPlay = $('[data-a=play]', c);
    let iv = 0, sonado = false;
    const resta = () => d.fin ? Math.max(0, (d.fin - Date.now()) / 1000) : d.resta;
    const pinta = () => {
      const r = Math.ceil(resta()), m = Math.floor(r / 60), s = r % 60;
      if (!caja.classList.contains('editando')) dig.textContent = `${dos(m)}:${dos(s)}`;
      barra.style.width = (d.total ? (resta() / d.total) * 100 : 0) + '%';
      caja.classList.toggle('aviso', r > 0 && r <= 10 && d.total > 20);
      caja.classList.toggle('fin', r === 0 && d.total > 0 && (d.fin || d.acabado));
      bPlay.innerHTML = d.fin ? `${ICO.pausa} Pausa` : `${ICO.play} Empezar`;
      if (d.fin && r === 0) { d.fin = 0; d.resta = 0; d.acabado = true; g(); if (!sonado) { sonado = true; alarma(); } bPlay.innerHTML = `${ICO.play} Empezar`; }
      if (d.fin && r <= 3 && r > 0 && r !== pinta.ult) { tic(); } pinta.ult = r;
    };
    const fijar = s => { d.total = d.resta = clamp(Math.round(s), 0, 359999); d.fin = 0; d.acabado = false; sonado = false; g(); pinta(); };
    c.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.m) return fijar(b.dataset.m * 60);
      const a = b.dataset.a;
      if (a === 'play') { if (d.fin) { d.resta = resta(); d.fin = 0; } else { if (resta() <= 0) d.resta = d.total; if (d.resta > 0) { d.fin = Date.now() + d.resta * 1000; d.acabado = false; sonado = false; ctxAudio(); } } g(); pinta(); }
      if (a === 'reset') fijar(d.total);
      if (a === 'm1' || a === 'p1') { const delta = a === 'p1' ? 60 : -60; if (d.fin) { d.fin = Math.max(Date.now(), d.fin + delta * 1000); d.total = Math.max(d.total + delta, 1); } else { d.resta = Math.max(0, resta() + delta); d.total = Math.max(d.resta, 1); } d.acabado = false; g(); pinta(); }
    });
    dig.addEventListener('click', () => {
      if (caja.classList.contains('editando')) return;
      const r = Math.ceil(resta()); caja.classList.add('editando');
      dig.innerHTML = `<span class="tmp-edit"><input inputmode="numeric" maxlength="3" value="${dos(Math.floor(r / 60))}" aria-label="Minutos">:<input inputmode="numeric" maxlength="2" value="${dos(r % 60)}" aria-label="Segundos"></span>`;
      const [im, is] = $$('input', dig); im.select(); im.focus();
      const ok = () => { if (!caja.classList.contains('editando')) return; caja.classList.remove('editando'); fijar((parseInt(im.value) || 0) * 60 + (parseInt(is.value) || 0)); };
      [im, is].forEach(i => { i.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); if (e.key === 'Escape') { caja.classList.remove('editando'); pinta(); } }); i.addEventListener('blur', () => setTimeout(() => { if (!dig.contains(document.activeElement)) ok(); }, 50)); });
    });
    pinta(); iv = setInterval(pinta, 200);
    return () => clearInterval(iv);
  }
});

// Cronómetro
tipo('cronometro', {
  titulo: 'Cronómetro', w: 400, h: 260,
  datos: () => ({ acum: 0, desde: 0, vueltas: [] }),
  montar(c, d, g) {
    c.innerHTML = `<div class="centro crono"><div class="dig"></div><div class="ctr"><button class="bt bt--prim" data-a="play"></button><button class="bt" data-a="vuelta">Vuelta</button><button class="bt" data-a="reset" title="Poner a cero">${ICO.reinicio}</button></div><div class="vueltas"></div></div>`;
    const dig = $('.dig', c), bp = $('[data-a=play]', c), vu = $('.vueltas', c);
    const t = () => d.acum + (d.desde ? Date.now() - d.desde : 0);
    const fmt = ms => { const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return `${h ? h + ':' : ''}${dos(m)}:${dos(s % 60)}<small>,${Math.floor(ms / 100) % 10}</small>`; };
    const pinta = () => { dig.innerHTML = fmt(t()); bp.innerHTML = d.desde ? `${ICO.pausa} Pausa` : `${ICO.play} ${d.acum ? 'Seguir' : 'Empezar'}`; };
    const pintaV = () => vu.innerHTML = d.vueltas.map((v, i) => `<span>${i + 1}. ${fmt(v).replace(/<\/?small>/g, '')}</span>`).join('');
    c.addEventListener('click', e => { const a = e.target.closest('button')?.dataset.a; if (!a) return;
      if (a === 'play') { if (d.desde) { d.acum = t(); d.desde = 0; } else d.desde = Date.now(); }
      if (a === 'reset') { d.acum = 0; d.desde = 0; d.vueltas = []; }
      if (a === 'vuelta' && t() > 0) d.vueltas.push(t());
      g(); pinta(); pintaV(); });
    pinta(); pintaV(); const iv = setInterval(pinta, 100); return () => clearInterval(iv);
  }
});

// Reloj
tipo('reloj', {
  titulo: 'Reloj', w: 380, h: 220,
  datos: () => ({ analogico: false, segundos: true }),
  ajustes: d => `<label><span><input type="checkbox" data-k="analogico" ${d.analogico ? 'checked' : ''}> Reloj de agujas</span></label><label><span><input type="checkbox" data-k="segundos" ${d.segundos ? 'checked' : ''}> Mostrar segundos</span></label>`,
  montar(c, d) {
    c.innerHTML = d.analogico
      ? `<div class="centro reloj"><svg class="reloj-ana" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="var(--papel)" stroke="var(--tinta)" stroke-width="5"/>${Array.from({ length: 60 }, (_, i) => { const a = i * 6 * Math.PI / 180, l = i % 5 ? 6 : 14, r1 = 88, r2 = r1 - l; return `<line x1="${100 + r1 * Math.sin(a)}" y1="${100 - r1 * Math.cos(a)}" x2="${100 + r2 * Math.sin(a)}" y2="${100 - r2 * Math.cos(a)}" stroke="var(--tinta)" stroke-width="${i % 5 ? 1.2 : 3.5}"/>`; }).join('')}${Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${100 + 62 * Math.sin(a)}" y="${100 - 62 * Math.cos(a) + 6}" text-anchor="middle" font-family="Barlow" font-weight="700" font-size="17" fill="var(--tinta)">${i + 1}</text>`; }).join('')}<line class="h" x1="100" y1="100" x2="100" y2="52" stroke="var(--tinta)" stroke-width="7" stroke-linecap="round"/><line class="m" x1="100" y1="100" x2="100" y2="30" stroke="var(--tinta)" stroke-width="4.5" stroke-linecap="round"/><line class="s" x1="100" y1="112" x2="100" y2="24" stroke="var(--acento)" stroke-width="2" stroke-linecap="round" ${d.segundos ? '' : 'visibility="hidden"'}/><circle cx="100" cy="100" r="5" fill="var(--acento)"/></svg></div>`
      : `<div class="centro reloj"><div class="dig"></div><div class="reloj-fecha"></div></div>`;
    const pinta = () => {
      const n = new Date();
      if (d.analogico) {
        const rot = (el, g) => el.setAttribute('transform', `rotate(${g} 100 100)`);
        rot($('.h', c), (n.getHours() % 12) * 30 + n.getMinutes() / 2); rot($('.m', c), n.getMinutes() * 6 + n.getSeconds() / 10); rot($('.s', c), n.getSeconds() * 6);
      } else {
        $('.dig', c).innerHTML = `${n.getHours()}:${dos(n.getMinutes())}${d.segundos ? `<span>:${dos(n.getSeconds())}</span>` : ''}`;
        const f = n.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }); $('.reloj-fecha', c).textContent = f[0].toUpperCase() + f.slice(1);
      }
    };
    pinta(); const iv = setInterval(pinta, 1000); return () => clearInterval(iv);
  }
});

// Semáforo de trabajo
const SEM = { r: ['Silencio', 'Trabajo individual sin hablar'], a: ['En voz baja', 'Podemos susurrar con el compañero'], v: ['Podemos hablar', 'Trabajo en grupo, voz normal'] };
tipo('semaforo', {
  titulo: 'Semáforo', w: 440, h: 330,
  datos: () => ({ luz: 'r', textos: true }),
  ajustes: d => `<label><span><input type="checkbox" data-k="textos" ${d.textos ? 'checked' : ''}> Mostrar el texto</span></label>`,
  montar(c, d, g) {
    c.innerHTML = `<div class="sem"><div class="sem__caja">${['r', 'a', 'v'].map(k => `<button class="sem__luz" data-c="${k}" aria-label="${SEM[k][0]}"></button>`).join('')}</div>${d.textos ? '<div class="sem__txt"><div class="sem__titulo"></div><div class="sem__sub"></div></div>' : ''}</div>`;
    const pinta = () => { $$('.sem__luz', c).forEach(b => b.classList.toggle('on', b.dataset.c === d.luz)); if (d.textos) { $('.sem__titulo', c).textContent = SEM[d.luz][0]; $('.sem__sub', c).textContent = SEM[d.luz][1]; } };
    c.addEventListener('click', e => { const b = e.target.closest('.sem__luz'); if (b) { d.luz = b.dataset.c; g(); pinta(); pitido(660, .08, .12); } });
    pinta();
  }
});

// Medidor de ruido
tipo('ruido', {
  titulo: 'Medidor de ruido', w: 480, h: 320,
  datos: () => ({ sens: 50, umbral: 75 }),
  ajustes: d => `<label>Sensibilidad del micrófono <input type="range" min="10" max="100" data-k="sens" value="${d.sens}"></label><label>Límite de ruido (la marca negra) <input type="range" min="40" max="95" data-k="umbral" value="${d.umbral}"></label><p class="ayuda mcr-suave">El sonido no se graba ni sale del ordenador: solo se mide el volumen.</p>`,
  montar(c, d) {
    c.innerHTML = `<div class="centro"><div class="ruido-fila"><svg class="ruido-cara" viewBox="0 0 100 100"></svg><div><div class="ruido-estado">Micrófono apagado</div><div class="ruido-medidor"><div class="tapa" style="left:0"></div><div class="umbral" style="left:${d.umbral}%"></div></div></div></div>
      <div class="ctr"><button class="bt bt--prim" data-a="mic">${ICO.ruido} Activar micrófono</button></div><div class="ruido-info"></div></div>`;
    const tapa = $('.tapa', c), est = $('.ruido-estado', c), cara = $('.ruido-cara', c), info = $('.ruido-info', c), bm = $('[data-a=mic]', c);
    const CARAS = {
      ok: ['#22C55E', 'M32 62 Q50 78 68 62'], medio: ['#F59E0B', 'M34 66 H66'], alto: ['#EF4444', 'M32 72 Q50 56 68 72'], off: ['#CBD5E1', 'M36 66 H64'] };
    const ponCara = k => { const [col, boca] = CARAS[k]; cara.innerHTML = `<circle cx="50" cy="50" r="46" fill="${col}"/><circle cx="36" cy="40" r="6" fill="#1E293B"/><circle cx="64" cy="40" r="6" fill="#1E293B"/><path d="${boca}" stroke="#1E293B" stroke-width="6" fill="none" stroke-linecap="round"/>`; };
    ponCara('off');
    let stream = null, raf = 0, nivel = 0, avisos = 0, sobre = 0, ultAviso = 0;
    const parar = () => { cancelAnimationFrame(raf); stream?.getTracks().forEach(t => t.stop()); stream = null; };
    bm.addEventListener('click', async () => {
      if (stream) { parar(); bm.innerHTML = `${ICO.ruido} Activar micrófono`; est.textContent = 'Micrófono apagado'; est.className = 'ruido-estado'; tapa.style.left = '0'; ponCara('off'); return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
        const ac = ctxAudio(); await ac.resume(); const src = ac.createMediaStreamSource(stream), an = ac.createAnalyser(); an.fftSize = 1024; src.connect(an);
        const buf = new Float32Array(an.fftSize); bm.innerHTML = 'Apagar micrófono';
        const bucle = t => {
          an.getFloatTimeDomainData(buf); let s = 0; for (const v of buf) s += v * v; const rms = Math.sqrt(s / buf.length);
          const db = 20 * Math.log10(rms + 1e-8); // de −100 a 0
          const v = clamp((db + 100 - (100 - d.sens) * 0.5) * 1.6, 0, 100);
          nivel = nivel * 0.85 + v * 0.15; tapa.style.left = nivel + '%';
          const k = nivel >= d.umbral ? 'alto' : nivel >= d.umbral * 0.7 ? 'medio' : 'ok';
          if (k === 'alto') { sobre += 1; } else sobre = Math.max(0, sobre - 2);
          if (sobre > 45 && Date.now() - ultAviso > 4000) { avisos++; ultAviso = Date.now(); est.className = 'ruido-estado alto'; void est.offsetWidth; pitido(330, .35, .25, 'triangle'); }
          if (Date.now() - ultAviso > 2500) est.className = 'ruido-estado';
          est.textContent = k === 'alto' ? '¡Demasiado ruido!' : k === 'medio' ? 'Un poco alto' : 'Bien';
          ponCara(k); info.textContent = avisos ? `Avisos: ${avisos}` : '';
          raf = requestAnimationFrame(bucle);
        };
        raf = requestAnimationFrame(bucle);
      } catch { stream = null; aviso('No se pudo usar el micrófono. Permite el acceso en el navegador.'); }
    });
    return parar;
  }
});

// Alumno al azar y grupos
tipo('aleatorio', {
  titulo: 'Al azar', w: 520, h: 360,
  datos: () => ({ clase: '', vista: 'nombre', sinRepetir: true, usados: [], ultimo: '', tamGrupo: 4, modoGrupo: 'tam', grupos: [] }),
  montar(c, d, g, w) {
    const lista = () => { const cl = clases.find(x => x.id === (d.clase || estado.clase)) || clases[0]; return cl ? cl : null; };
    const pinta = () => {
      const cl = lista();
      w.tituloEl.textContent = cl ? `Al azar · ${cl.nombre}` : 'Al azar';
      c.innerHTML = `<div class="pestanas"><button data-v="nombre" aria-selected="${d.vista === 'nombre'}">Alumno al azar</button><button data-v="grupos" aria-selected="${d.vista === 'grupos'}">Hacer grupos</button>
        <select class="campo" data-a="clase" style="margin-left:auto;width:auto;padding:3px 6px;font-size:13px;margin-bottom:4px">${clases.length ? clases.map(x => `<option value="${x.id}" ${cl && x.id === cl.id ? 'selected' : ''}>${esc(x.nombre)}</option>`).join('') : '<option>Sin clases</option>'}</select></div>
        <div class="vista"></div>`;
      const v = $('.vista', c);
      if (!cl || !cl.alumnos.length) { v.innerHTML = `<div class="centro"><p class="alea-info" style="font-size:15px">Añade una clase con sus nombres para elegir al azar.</p><button class="bt bt--prim" data-a="clases">${ICO.clases} Mis clases</button></div>`; return; }
      if (d.vista === 'nombre') {
        const quedan = cl.alumnos.filter(n => !d.usados.includes(n));
        v.innerHTML = `<div class="centro"><div class="alea-nombre ${d.ultimo ? 'elegido' : ''}">${esc(d.ultimo || '¿Quién será?')}</div>
          <div class="ctr"><button class="bt bt--prim" data-a="elegir">${ICO.aleatorio} Elegir</button>
          <button class="bt" data-a="sinrep" aria-pressed="${d.sinRepetir}" title="No repetir hasta que salgan todos">Sin repetir</button>
          ${d.sinRepetir ? `<button class="bt" data-a="reiniciar" title="Volver a meter a todos">${ICO.reinicio}</button>` : ''}</div>
          <div class="alea-info">${d.sinRepetir ? `Quedan ${quedan.length} de ${cl.alumnos.length}` : `${cl.alumnos.length} alumnos`}</div></div>`;
      } else {
        v.innerHTML = `<div class="grupos">${d.grupos.length ? d.grupos.map((gr, i) => `<div class="grupo"><b>Grupo ${i + 1}</b>${gr.map(n => `<span>${esc(n)}</span>`).join('')}</div>`).join('') : '<p class="alea-info" style="grid-column:1/-1;padding-top:20px">Elige cómo hacer los grupos y pulsa «Hacer grupos».</p>'}</div>
          <div class="grupos-ctr"><select class="campo" data-a="modo" style="width:auto"><option value="tam" ${d.modoGrupo === 'tam' ? 'selected' : ''}>Alumnos por grupo</option><option value="num" ${d.modoGrupo === 'num' ? 'selected' : ''}>Número de grupos</option></select>
          <input class="campo" type="number" min="1" max="30" value="${d.tamGrupo}" data-a="tam"><button class="bt bt--prim" data-a="hacer">${ICO.aleatorio} Hacer grupos</button></div>`;
      }
    };
    c.addEventListener('click', e => {
      const b = e.target.closest('[data-v],[data-a]'); if (!b || b.tagName === 'SELECT' || b.tagName === 'INPUT') return;
      if (b.dataset.v) { d.vista = b.dataset.v; g(); return pinta(); }
      const a = b.dataset.a, cl = lista();
      if (a === 'clases') return abrirClases();
      if (a === 'sinrep') { d.sinRepetir = !d.sinRepetir; d.usados = []; g(); return pinta(); }
      if (a === 'reiniciar') { d.usados = []; d.ultimo = ''; g(); return pinta(); }
      if (a === 'hacer') {
        const n = cl.alumnos.length, k = clamp(parseInt($('[data-a=tam]', c).value) || 1, 1, n);
        d.tamGrupo = k; const ng = d.modoGrupo === 'tam' ? Math.max(1, Math.round(n / k)) : k;
        const gr = Array.from({ length: ng }, () => []); barajar(cl.alumnos).forEach((x, i) => gr[i % ng].push(x));
        d.grupos = gr; g(); pitido(880, .1, .15); return pinta();
      }
      if (a === 'elegir') {
        let pool = d.sinRepetir ? cl.alumnos.filter(n => !d.usados.includes(n)) : cl.alumnos.slice();
        if (!pool.length) { d.usados = []; pool = cl.alumnos.slice(); }
        const fin = pool[Math.floor(Math.random() * pool.length)];
        const el = $('.alea-nombre', c); b.disabled = true; let i = 0; const pasos = 18;
        const paso = () => {
          if (i < pasos) { el.className = 'alea-nombre girando'; el.textContent = cl.alumnos[Math.floor(Math.random() * cl.alumnos.length)]; tic(); i++; setTimeout(paso, 40 + i * i * 1.1); }
          else { d.ultimo = fin; if (d.sinRepetir) d.usados.push(fin); g(); pitido(1046, .25, .2, 'triangle'); pinta(); }
        };
        paso();
      }
    });
    c.addEventListener('change', e => {
      const a = e.target.dataset.a;
      if (a === 'clase') { d.clase = e.target.value; d.usados = []; d.ultimo = ''; d.grupos = []; g(); pinta(); }
      if (a === 'modo') { d.modoGrupo = e.target.value; g(); }
      if (a === 'tam') { d.tamGrupo = parseInt(e.target.value) || 1; g(); }
    });
    pinta();
    return { refrescar: pinta };
  }
});

// Dados
const PIPS = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[28, 26], [72, 26], [28, 50], [72, 50], [28, 74], [72, 74]] };
tipo('dados', {
  titulo: 'Dados', w: 420, h: 280,
  datos: () => ({ n: 2, valores: [6, 6] }),
  montar(c, d, g) {
    const pinta = (rodar) => {
      c.innerHTML = `<div class="centro"><div class="dados" style="--dw:${Math.floor(80 / Math.max(d.n, 1))}cqw">${d.valores.slice(0, d.n).map(v => `<svg class="dado ${rodar ? 'rueda' : ''}" viewBox="0 0 100 100">${PIPS[v].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#1E293B"/>`).join('')}</svg>`).join('')}</div>
      ${d.n > 1 ? `<div class="dados-suma">Suma: ${d.valores.slice(0, d.n).reduce((a, b) => a + b, 0)}</div>` : ''}
      <div class="ctr"><button class="bt" data-a="menos" title="Quitar un dado">${ICO.menos}</button><button class="bt bt--prim" data-a="tirar">${ICO.dados} Tirar</button><button class="bt" data-a="mas" title="Añadir un dado">${ICO.mas}</button></div></div>`;
    };
    c.addEventListener('click', e => { const a = e.target.closest('button')?.dataset.a; if (!a) return;
      if (a === 'mas') d.n = Math.min(6, d.n + 1); if (a === 'menos') d.n = Math.max(1, d.n - 1);
      while (d.valores.length < 6) d.valores.push(1);
      if (a === 'tirar') { d.valores = d.valores.map(() => 1 + Math.floor(Math.random() * 6)); for (let i = 0; i < 4; i++) pitido(300 + Math.random() * 300, .04, .1, 'square', i * .07); }
      g(); pinta(a === 'tirar'); });
    pinta();
  }
});

// Texto / instrucciones
tipo('texto', {
  titulo: 'Texto', w: 460, h: 280,
  datos: () => ({ html: '', tam: 32, tono: '', alin: 'left' }),
  montar(c, d, g, w) {
    w.el.dataset.tono = d.tono;
    c.innerHTML = `<div class="texto" contenteditable="true" spellcheck="true" data-ph="Escribe aquí las instrucciones…" style="font-size:${d.tam}px;text-align:${d.alin}">${d.html}</div>
      <div class="texto-barra"><button class="bt bt--peq" data-a="menos" title="Letra más pequeña">A−</button><button class="bt bt--peq" data-a="mas" title="Letra más grande">A+</button>
      <button class="bt bt--peq" data-a="alin" title="Alinear">≡</button><button class="bt bt--peq" data-a="lista" title="Lista con puntos">•</button><button class="bt bt--peq" data-a="tono" title="Color de la nota">◐</button></div>`;
    const t = $('.texto', c);
    t.addEventListener('input', () => { d.html = t.innerHTML === '<br>' ? '' : t.innerHTML; g(); });
    t.addEventListener('pointerdown', e => e.stopPropagation());
    const TONOS = ['', 'amarillo', 'verde', 'azul', 'rosa', 'tinta'], AL = ['left', 'center'];
    $('.texto-barra', c).addEventListener('click', e => { const a = e.target.closest('button')?.dataset.a; if (!a) return;
      if (a === 'mas') d.tam = Math.min(140, Math.round(d.tam * 1.15)); if (a === 'menos') d.tam = Math.max(12, Math.round(d.tam / 1.15));
      if (a === 'alin') d.alin = AL[(AL.indexOf(d.alin) + 1) % AL.length];
      if (a === 'tono') { d.tono = TONOS[(TONOS.indexOf(d.tono) + 1) % TONOS.length]; w.el.dataset.tono = d.tono; }
      if (a === 'lista') { t.focus(); document.execCommand('insertUnorderedList'); d.html = t.innerHTML; }
      t.style.fontSize = d.tam + 'px'; t.style.textAlign = d.alin; g(); });
  }
});

// Lista de pasos
tipo('pasos', {
  titulo: 'Hoy toca', w: 420, h: 340,
  datos: () => ({ items: [{ t: 'Copia la fecha y el título', h: false }, { t: 'Lee la página del libro', h: false }, { t: 'Haz los ejercicios', h: false }], numerar: true }),
  ajustes: d => `<label><span><input type="checkbox" data-k="numerar" ${d.numerar ? 'checked' : ''}> Numerar los pasos</span></label>`,
  montar(c, d, g) {
    const pinta = () => {
      c.innerHTML = `<div class="pasos">${d.items.map((it, i) => `<div class="paso ${it.h ? 'hecho' : ''}" data-i="${i}">${d.numerar ? `<span class="pasos-n" style="flex:0">${i + 1}.</span>` : ''}<input type="checkbox" ${it.h ? 'checked' : ''}><span contenteditable="true">${esc(it.t)}</span><button class="w__b" data-a="borrar" title="Quitar">${ICO.cerrar}</button></div>`).join('')}</div>
        <div class="pasos-ctr"><input class="campo" placeholder="Nuevo paso…" data-a="nuevo"><button class="bt bt--prim" data-a="add">${ICO.mas}</button><button class="bt" data-a="limpiar" title="Desmarcar todo">${ICO.reinicio}</button></div>`;
    };
    c.addEventListener('pointerdown', e => { if (e.target.closest('[contenteditable],input')) e.stopPropagation(); });
    c.addEventListener('change', e => { const p = e.target.closest('.paso'); if (p && e.target.type === 'checkbox') { d.items[p.dataset.i].h = e.target.checked; g(); p.classList.toggle('hecho', e.target.checked); if (e.target.checked) pitido(1200, .08, .1); } });
    c.addEventListener('input', e => { const p = e.target.closest('.paso'); if (p && e.target.isContentEditable) { d.items[p.dataset.i].t = e.target.textContent; g(); } });
    const anadir = () => { const i = $('[data-a=nuevo]', c); if (i.value.trim()) { d.items.push({ t: i.value.trim(), h: false }); g(); pinta(); $('[data-a=nuevo]', c).focus(); } };
    c.addEventListener('keydown', e => { if (e.target.dataset.a === 'nuevo' && e.key === 'Enter') anadir(); if (e.target.isContentEditable && e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
    c.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a;
      if (a === 'add') anadir();
      if (a === 'borrar') { d.items.splice(b.closest('.paso').dataset.i, 1); g(); pinta(); }
      if (a === 'limpiar') { d.items.forEach(x => x.h = false); g(); pinta(); } });
    pinta();
    return { refrescar: pinta };
  }
});

// QR
tipo('qr', {
  titulo: 'Código QR', w: 340, h: 400,
  datos: () => ({ url: 'https://clases.mariancr.es' }),
  montar(c, d, g) {
    const pinta = () => {
      let svg = '';
      try { const q = qrcode(0, 'M'); q.addData(d.url || ' '); q.make(); svg = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch { svg = '<p>Texto demasiado largo</p>'; }
      c.innerHTML = `<div class="centro" style="gap:2cqh"><div class="qr-img" title="Toca para cambiar el enlace">${svg}</div><div class="qr-url">${esc(d.url.replace(/^https?:\/\//, ''))}</div></div>`;
      $('.qr-img', c).addEventListener('click', () => pedir('Enlace o texto del QR', d.url, v => { d.url = v.trim(); g(); pinta(); }));
    };
    pinta();
  }
});

// Modo de trabajo
const persona = (x, y, s = 1, mano = false) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-22" r="9" fill="currentColor"/><path d="M-15 12v-8a15 15 0 0 1 30 0v8z" fill="currentColor"/>${mano ? '<path d="M11 -4 L20 -34" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>' : ''}</g>`;
const MODOS = {
  solo: ['Trabajo individual', persona(50, 58, 1.5)],
  parejas: ['En parejas', persona(32, 58, 1.2) + persona(68, 58, 1.2)],
  grupo: ['En grupo', persona(30, 44, .95) + persona(70, 44, .95) + persona(30, 82, .95) + persona(70, 82, .95)],
  clase: ['Toda la clase', [0, 1, 2].map(r => [0, 1, 2].map(cc => persona(22 + cc * 28, 30 + r * 28, .6)).join('')).join('')],
  mano: ['Levanta la mano', persona(50, 62, 1.5, true)],
  escucha: ['Escuchamos', '<path d="M36 30a20 20 0 0 1 36 12c0 12-10 14-10 24a10 10 0 0 1-18 4" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M46 44a7 7 0 0 1 12 0" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>'],
};
tipo('modo', {
  titulo: 'Cómo trabajamos', w: 380, h: 360,
  datos: () => ({ modo: 'solo' }),
  montar(c, d, g) {
    const pinta = () => {
      c.innerHTML = `<div class="centro" style="gap:2cqh"><svg class="modo-ico" viewBox="0 0 100 100">${MODOS[d.modo][1]}</svg><div class="modo-tit">${MODOS[d.modo][0]}</div>
        <div class="modo-opc">${Object.entries(MODOS).map(([k, [t, s]]) => `<button data-m="${k}" title="${t}" aria-pressed="${k === d.modo}"><svg viewBox="0 0 100 100">${s}</svg></button>`).join('')}</div></div>`;
    };
    c.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { d.modo = b.dataset.m; g(); pinta(); } });
    pinta();
  }
});

// ---------- Marco de widget (arrastrar, redimensionar, cerrar) ----------
const vivos = new Map(); // id -> {el, limpiar, api}
let zTop = Math.max(10, ...estado.widgets.map(w => w.z || 0));

function crearWidget(def) {
  const T = TIPOS[def.tipo]; if (!T) return;
  const el = document.createElement('section');
  el.className = 'w' + (def.sinMarco ? ' sin-marco' : '');
  el.setAttribute('aria-label', T.titulo);
  el.innerHTML = `<header class="w__cab"><span class="w__ico">${ICO[def.tipo]}</span><span class="w__tit">${T.titulo}</span>
    ${T.ajustes ? `<button class="w__b" data-w="ajustes" title="Ajustes">${ICO.ajustes}</button>` : ''}
    <button class="w__b" data-w="marco" title="Con o sin marco">${ICO.marco}</button>
    <button class="w__b" data-w="cerrar" title="Quitar">${ICO.cerrar}</button></header>
    <div class="w__cuerpo"></div>${T.ajustes ? '<div class="w__ajustes" hidden></div>' : ''}<div class="w__redim" title="Cambiar el tamaño"></div>`;
  capa.append(el);
  const obj = { el, def, tituloEl: $('.w__tit', el) };
  vivos.set(def.id, obj);
  colocar(obj);
  montar(obj);

  // Traer al frente
  el.addEventListener('pointerdown', () => alFrente(obj), true);

  // Arrastrar
  const cab = $('.w__cab', el);
  cab.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    e.preventDefault(); cab.setPointerCapture(e.pointerId);
    const x0 = e.clientX - def.x, y0 = e.clientY - def.y;
    const mover = ev => { def.x = clamp(ev.clientX - x0, -def.w + 80, innerWidth - 80); def.y = clamp(ev.clientY - y0, 0, innerHeight - 40); colocar(obj); };
    const soltar = () => { cab.removeEventListener('pointermove', mover); cab.removeEventListener('pointerup', soltar); cab.removeEventListener('pointercancel', soltar); guardar(); };
    cab.addEventListener('pointermove', mover); cab.addEventListener('pointerup', soltar); cab.addEventListener('pointercancel', soltar);
  });
  // Redimensionar
  const rz = $('.w__redim', el);
  rz.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation(); rz.setPointerCapture(e.pointerId);
    const x0 = e.clientX, y0 = e.clientY, w0 = def.w, h0 = def.h;
    const mover = ev => { def.w = clamp(w0 + ev.clientX - x0, 180, innerWidth); def.h = clamp(h0 + ev.clientY - y0, 140, innerHeight); colocar(obj); };
    const soltar = () => { rz.removeEventListener('pointermove', mover); rz.removeEventListener('pointerup', soltar); guardar(); };
    rz.addEventListener('pointermove', mover); rz.addEventListener('pointerup', soltar);
  });
  // Botones del marco
  cab.addEventListener('click', e => {
    const a = e.target.closest('[data-w]')?.dataset.w; if (!a) return;
    if (a === 'cerrar') quitarWidget(def.id);
    if (a === 'marco') { def.sinMarco = !def.sinMarco; el.classList.toggle('sin-marco', def.sinMarco); guardar(); }
    if (a === 'ajustes') abrirAjustes(obj);
  });
  return obj;
}
function montar(obj) {
  const T = TIPOS[obj.def.tipo], cuerpo = $('.w__cuerpo', obj.el);
  if (typeof obj.limpiar === 'function') obj.limpiar();
  const nuevo = cuerpo.cloneNode(false); cuerpo.replaceWith(nuevo); // quita escuchadores antiguos
  const r = T.montar(nuevo, obj.def.datos, guardar, obj);
  obj.limpiar = typeof r === 'function' ? r : null; obj.api = typeof r === 'object' ? r : null;
}
function abrirAjustes(obj) {
  const T = TIPOS[obj.def.tipo], p = $('.w__ajustes', obj.el);
  if (!p.hidden) { p.hidden = true; return; }
  p.innerHTML = T.ajustes(obj.def.datos) + `<div class="aj-fila"><button class="bt bt--prim" data-ok>Listo</button></div>`;
  p.hidden = false;
  p.oninput = p.onchange = e => { const k = e.target.dataset.k; if (!k) return; obj.def.datos[k] = e.target.type === 'checkbox' ? e.target.checked : Number(e.target.value); guardar(); if (obj.def.tipo !== 'ruido') montar(obj); };
  p.onclick = e => { if (e.target.closest('[data-ok]')) { p.hidden = true; montar(obj); } };
  p.onpointerdown = e => e.stopPropagation();
}
function colocar({ el, def }) { Object.assign(el.style, { left: def.x + 'px', top: def.y + 'px', width: def.w + 'px', height: def.h + 'px', zIndex: def.z || 10 }); }
function alFrente(obj) {
  vivos.forEach(o => o.el.classList.toggle('activo', o === obj));
  if ((obj.def.z || 0) < zTop) { obj.def.z = ++zTop; colocar(obj); guardar(); }
}
function anadirWidget(t) {
  const T = TIPOS[t], n = estado.widgets.length;
  const w = Math.min(T.w, innerWidth - 40), h = Math.min(T.h, innerHeight - 140);
  const def = { id: uid(), tipo: t, x: Math.round(clamp(innerWidth / 2 - w / 2 + (n % 6) * 28 - 70, 10, innerWidth - w - 10)), y: Math.round(clamp(innerHeight / 2 - h / 2 + (n % 6) * 24 - 80, 60, innerHeight - h - 100)), w, h, z: ++zTop, datos: T.datos() };
  estado.widgets.push(def); const o = crearWidget(def); alFrente(o); guardar(); aplicarAspecto();
}
function quitarWidget(id) {
  const o = vivos.get(id); if (!o) return;
  if (o.limpiar) o.limpiar(); o.el.remove(); vivos.delete(id);
  estado.widgets = estado.widgets.filter(w => w.id !== id); guardar(); aplicarAspecto();
}
function pintarTodo() {
  vivos.forEach(o => { if (o.limpiar) o.limpiar(); o.el.remove(); }); vivos.clear();
  estado.widgets.forEach(d => { if (!TIPOS[d.tipo]) return; d.datos = { ...TIPOS[d.tipo].datos(), ...d.datos }; crearWidget(d); });
  aplicarAspecto();
}
const refrescarClases = () => vivos.forEach(o => o.api?.refrescar?.());

// ---------- Dock ----------
const ORDEN = ['temporizador', 'cronometro', 'reloj', 'semaforo', 'ruido', 'aleatorio', 'dados', 'texto', 'pasos', 'qr', 'modo'];
const CORTO = { temporizador: 'Tiempo', cronometro: 'Crono', reloj: 'Reloj', semaforo: 'Semáforo', ruido: 'Ruido', aleatorio: 'Al azar', dados: 'Dados', texto: 'Texto', pasos: 'Pasos', qr: 'QR', modo: 'Trabajo' };
$('#dockWidgets').innerHTML = ORDEN.map(t => `<button class="dock__btn" data-anadir="${t}" title="Añadir: ${TIPOS[t].titulo}"><span class="ico">${ICO[t]}</span><span>${CORTO[t]}</span></button>`).join('');
const dock = $('#dock');
dock.insertAdjacentHTML('beforeend', `<button class="dock__btn" data-accion="ocultar" title="Ocultar la barra (H)"><span class="ico">${ICO.ocultar}</span><span>Ocultar</span></button>`);
const mostrarDock = v => { dock.classList.toggle('oculto', !v); $('#dockMostrar').hidden = v; };
dock.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.anadir) return anadirWidget(b.dataset.anadir);
  const a = b.dataset.accion;
  if (a === 'clases') abrirClases();
  if (a === 'fondo') abrirFondo();
  if (a === 'escenas') abrirEscenas();
  if (a === 'sonido') { estado.sonido = !estado.sonido; guardar(); aplicarAspecto(); if (estado.sonido) pitido(880, .1, .15); }
  if (a === 'completa') pantallaCompleta();
  if (a === 'ocultar') mostrarDock(false);
});
$('#dockMostrar').addEventListener('click', () => mostrarDock(true));
const pantallaCompleta = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {});
document.addEventListener('keydown', e => {
  if (e.target.closest('input,textarea,select,[contenteditable="true"]') || $('#dlg').open) return;
  if (e.key === 'f' || e.key === 'F') pantallaCompleta();
  if (e.key === 'h' || e.key === 'H') mostrarDock(dock.classList.contains('oculto'));
});
capa.addEventListener('pointerdown', e => { if (e.target === capa) vivos.forEach(o => o.el.classList.remove('activo')); });

// ---------- Diálogos ----------
const dlg = $('#dlg');
function dialogo(titulo, html, alMontar) {
  dlg.innerHTML = `<div class="dlg__cab"><h2>${titulo}</h2><button class="w__b" data-cerrar title="Cerrar">${ICO.cerrar}</button></div><div class="dlg__cuerpo">${html}</div>`;
  dlg.onclick = e => { if (e.target.closest('[data-cerrar]') || e.target === dlg) dlg.close(); };
  if (!dlg.open) dlg.showModal();
  alMontar?.(dlg);
}
function pedir(titulo, valor, ok) {
  dialogo(titulo, `<input class="campo" id="pv" value="${esc(valor)}"><div class="dlg__pie"><button class="bt" data-cerrar>Cancelar</button><button class="bt bt--prim" id="pok">Aceptar</button></div>`, d => {
    const i = $('#pv', d); i.select(); i.focus();
    const f = () => { ok(i.value); dlg.close(); };
    $('#pok', d).onclick = f; i.onkeydown = e => { if (e.key === 'Enter') f(); };
  });
}

// Mis clases
function abrirClases(editarId) {
  if (editarId !== undefined) return editarClase(editarId);
  const activa = estado.clase;
  dialogo('Mis clases', `
    <p class="ayuda">Guarda aquí las listas de tus grupos para elegir alumnos al azar y hacer grupos. Se guardan solo en este ordenador.</p>
    ${clases.length ? `<ul class="lista-dlg">${clases.map(c => `<li class="curso-${c.curso}"><b>${esc(c.nombre)}</b><small>${c.alumnos.length} alumnos</small>
      <button class="bt bt--peq" data-usar="${c.id}" aria-pressed="${c.id === activa}">${c.id === activa ? 'En pantalla' : 'Usar'}</button>
      <button class="bt bt--peq" data-editar="${c.id}">Editar</button></li>`).join('')}</ul>` : '<div class="vacio-dlg">Aún no tienes clases.</div>'}
    <div class="dlg__pie">${activa ? '<button class="bt" data-usar="">Sin clase en pantalla</button>' : ''}<button class="bt bt--prim" data-editar="">${ICO.mas} Nueva clase</button></div>`, d => {
    d.querySelector('.dlg__cuerpo').onclick = e => {
      const u = e.target.closest('[data-usar]'), ed = e.target.closest('[data-editar]');
      if (u) { estado.clase = u.dataset.usar; const c = claseActiva(); if (c) estado.curso = c.curso; guardar(); aplicarAspecto(); refrescarClases(); abrirClases(); }
      if (ed) editarClase(ed.dataset.editar);
    };
  });
}
function editarClase(id) {
  const c = clases.find(x => x.id === id) || { id: '', nombre: '', curso: estado.curso, alumnos: [] };
  dialogo(c.id ? 'Editar clase' : 'Nueva clase', `
    <label>Nombre <input class="campo" id="cn" placeholder="Por ejemplo: 2.º ESO A" value="${esc(c.nombre)}"></label>
    <div><b>Curso (color)</b><div class="cursos" id="cc" style="margin-top:6px">${CURSOS.map(k => `<button class="chip-curso" style="--pc:${k.color}" data-c="${k.id}" aria-pressed="${k.id === c.curso}">${k.nombre}</button>`).join('')}</div></div>
    <label>Alumnos <span class="ayuda">Uno por línea. Puedes pegarlos desde una hoja de cálculo o desde Classroom.</span><textarea class="campo" id="ca" rows="10" placeholder="Ana García&#10;Bruno López&#10;…">${esc(c.alumnos.join('\n'))}</textarea></label>
    <div class="dlg__pie">${c.id ? '<button class="bt" id="cb" style="margin-right:auto;color:var(--error)">Borrar clase</button>' : ''}<button class="bt" id="cv">Volver</button><button class="bt bt--prim" id="cg">Guardar</button></div>`, d => {
    let curso = c.curso;
    $('#cc', d).onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; curso = b.dataset.c; $$('[data-c]', d).forEach(x => x.setAttribute('aria-pressed', x === b)); };
    $('#cv', d).onclick = () => abrirClases();
    $('#cg', d).onclick = () => {
      const nombre = $('#cn', d).value.trim() || 'Mi clase';
      const alumnos = [...new Set($('#ca', d).value.split(/\r?\n/).map(s => s.replace(/\t/g, ' ').trim()).filter(Boolean))];
      if (c.id) Object.assign(clases.find(x => x.id === c.id), { nombre, curso, alumnos });
      else { const n = { id: uid(), nombre, curso, alumnos }; clases.push(n); if (!estado.clase) { estado.clase = n.id; estado.curso = curso; } }
      if (estado.clase === c.id) estado.curso = curso;
      guardarClases(); guardar(); aplicarAspecto(); refrescarClases(); abrirClases();
    };
    if (c.id) $('#cb', d).onclick = () => {
      if (!confirmarDoble($('#cb', d))) return;
      clases = clases.filter(x => x.id !== c.id); if (estado.clase === c.id) estado.clase = '';
      guardarClases(); guardar(); aplicarAspecto(); refrescarClases(); abrirClases();
    };
  });
}
// Confirmación sin diálogos del navegador: primer toque avisa, segundo confirma
function confirmarDoble(b) {
  if (b.dataset.seguro) return true;
  b.dataset.seguro = '1'; const t = b.textContent; b.textContent = '¿Seguro? Toca otra vez';
  setTimeout(() => { delete b.dataset.seguro; b.textContent = t; }, 3000); return false;
}

// Fondo y color
const FONDOS = [
  ['tinta', 'Tinta milimetrada', 'background:#1E293B', true], ['papel', 'Papel', 'background:#F1F5F9'], ['cuadricula', 'Cuadrícula', 'background:#fff;background-image:linear-gradient(#cbd5e1 1px,transparent 1px),linear-gradient(90deg,#cbd5e1 1px,transparent 1px);background-size:12px 12px'],
  ['suave', 'Suave del curso', 'background:var(--suave)'], ['acento', 'Color del curso', 'background:var(--acento)', true], ['pizarra', 'Pizarra', 'background:#1f3d31', true], ['noche', 'Noche', 'background:#0f172a', true], ['imagen', 'Mi imagen…', 'background:#475569', true],
];
function abrirFondo() {
  dialogo('Fondo y color', `
    <div class="fondos">${FONDOS.map(([k, n, s, os]) => `<button class="fondo-op ${os ? 'os' : ''}" data-f="${k}" style="${k === 'imagen' && estado.imagen ? `background:url(${estado.imagen}) center/cover` : s}" aria-pressed="${estado.fondo === k}">${n}</button>`).join('')}</div>
    <input type="file" accept="image/*" id="fimg" hidden>
    <div><b>Color del curso</b><div class="cursos" style="margin-top:6px">${CURSOS.map(k => `<button class="chip-curso" style="--pc:${k.color}" data-c="${k.id}" aria-pressed="${k.id === estado.curso}">${k.nombre}</button>`).join('')}</div></div>`, d => {
    $('.dlg__cuerpo', d).onclick = e => {
      const f = e.target.closest('[data-f]'), c = e.target.closest('[data-c]');
      if (f) { if (f.dataset.f === 'imagen') return $('#fimg', d).click(); estado.fondo = f.dataset.f; }
      if (c) estado.curso = c.dataset.c;
      if (f || c) { guardar(); aplicarAspecto(); abrirFondo(); }
    };
    $('#fimg', d).onchange = e => { const file = e.target.files[0]; if (!file) return; reducirImagen(file, url => { estado.imagen = url; estado.fondo = 'imagen'; guardar(); aplicarAspecto(); abrirFondo(); }); };
  });
}
function reducirImagen(file, ok) {
  const img = new Image(); img.onload = () => {
    const k = Math.min(1, 1920 / img.width, 1080 / img.height), cv = document.createElement('canvas');
    cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    URL.revokeObjectURL(img.src); ok(cv.toDataURL('image/jpeg', 0.82));
  }; img.src = URL.createObjectURL(file);
}

// Pantallas guardadas (escenas)
const PLANTILLAS = {
  'Inicio de clase': [['reloj', .03, .1, .3, .28], ['pasos', .35, .1, .32, .5], ['temporizador', .7, .1, .27, .36]],
  'Trabajo en grupo': [['modo', .04, .1, .25, .45], ['semaforo', .31, .1, .3, .4], ['temporizador', .64, .1, .32, .4], ['ruido', .31, .54, .34, .34]],
  'Examen': [['reloj', .05, .12, .4, .35], ['temporizador', .52, .12, .43, .45], ['texto', .05, .52, .4, .3, { html: 'Escribe tu <b>nombre</b> en todas las hojas.<br>Móviles apagados.', tam: 30 }]],
};
function abrirEscenas() {
  const esc_ = leer(K_ESCENAS, []);
  dialogo('Pantallas', `
    <p class="ayuda">Guarda cómo tienes la pantalla ahora (herramientas, fondo y clase) para abrirla otro día con un toque.</p>
    <div class="aj-fila"><input class="campo" id="en" placeholder="Nombre, por ejemplo: Laboratorio 2.º ESO" style="flex:1"><button class="bt bt--prim" id="eg">Guardar la actual</button></div>
    ${esc_.length ? `<ul class="lista-dlg">${esc_.map((s, i) => `<li><b>${esc(s.nombre)}</b><small>${s.estado.widgets.length} herramientas</small><button class="bt bt--peq" data-abrir="${i}">Abrir</button><button class="bt bt--peq" data-borrar="${i}">Borrar</button></li>`).join('')}</ul>` : '<div class="vacio-dlg">Aún no has guardado ninguna pantalla.</div>'}
    <div><b>Para empezar</b><div class="aj-fila" style="margin-top:6px">${Object.keys(PLANTILLAS).map(k => `<button class="bt" data-plant="${k}">${k}</button>`).join('')}<button class="bt" data-vaciar style="margin-left:auto">Vaciar la pantalla</button></div></div>`, d => {
    const n = $('#en', d);
    $('#eg', d).onclick = () => { const l = leer(K_ESCENAS, []); l.push({ nombre: n.value.trim() || `Pantalla ${l.length + 1}`, estado: JSON.parse(JSON.stringify({ ...estado, imagen: estado.fondo === 'imagen' ? estado.imagen : '' })) }); if (!escribir(K_ESCENAS, l)) aviso('No hay espacio para guardarla (quizá por la imagen de fondo).'); abrirEscenas(); };
    $('.dlg__cuerpo', d).onclick = e => {
      const a = e.target.closest('[data-abrir]'), b = e.target.closest('[data-borrar]'), p = e.target.closest('[data-plant]'), v = e.target.closest('[data-vaciar]');
      if (a) { estado = JSON.parse(JSON.stringify(leer(K_ESCENAS, [])[a.dataset.abrir].estado)); guardar(); pintarTodo(); dlg.close(); }
      if (b) { if (!confirmarDoble(b)) return; const l = leer(K_ESCENAS, []); l.splice(b.dataset.borrar, 1); escribir(K_ESCENAS, l); abrirEscenas(); }
      if (p) { cargarPlantilla(p.dataset.plant); dlg.close(); }
      if (v) { if (!confirmarDoble(v)) return; estado.widgets = []; guardar(); pintarTodo(); dlg.close(); }
    };
  });
}
function cargarPlantilla(nombre) {
  const W = innerWidth, H = innerHeight - 90;
  estado.widgets = PLANTILLAS[nombre].map(([t, x, y, w, h, datos]) => ({ id: uid(), tipo: t, x: Math.round(x * W), y: Math.round(y * H), w: Math.round(w * W), h: Math.round(h * H), z: ++zTop, datos: { ...TIPOS[t].datos(), ...(datos || {}) } }));
  guardar(); pintarTodo();
}

// ---------- Arranque ----------
if (!leer(K_ESTADO, null)) cargarPlantilla('Inicio de clase');
pintarTodo();
addEventListener('resize', () => vivos.forEach(o => { const d = o.def; d.x = clamp(d.x, -d.w + 80, innerWidth - 80); d.y = clamp(d.y, 0, innerHeight - 40); colocar(o); }));
window.Pantalla = { estado: () => estado, cargarPlantilla, anadirWidget }; // para pruebas
})();
