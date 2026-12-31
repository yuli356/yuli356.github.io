/* =========================================================
   💛 PARA PERSONALIZAR (opcional):
   Cambiá FIRMA por tu nombre o apodo, ej: "— Tu Gordito 💛"
   ========================================================= */
const FIRMA = "— Tu novio 💛";
document.getElementById('firmaTexto').textContent = FIRMA;

/* ---------- ESTRELLAS ---------- */
const est = document.getElementById('estrellas');
const ectx = est.getContext('2d');
let estrellas = [];
function initEstrellas() {
  est.width = innerWidth; est.height = innerHeight;
  estrellas = Array.from({ length: 120 }, () => ({
    x: Math.random() * est.width, y: Math.random() * est.height,
    r: Math.random() * 1.6 + .3, v: Math.random() * .03 + .008, f: Math.random() * Math.PI * 2
  }));
}
initEstrellas();
addEventListener('resize', initEstrellas);
(function dibujarEstrellas() {
  ectx.clearRect(0, 0, est.width, est.height);
  estrellas.forEach(s => {
    s.f += s.v;
    const op = (Math.sin(s.f) + 1) / 2 * .8 + .2;
    ectx.beginPath(); ectx.arc(s.x, s.y, s.r, 0, 7);
    ectx.fillStyle = `rgba(255,230,167,${op})`; ectx.fill();
  });
  requestAnimationFrame(dibujarEstrellas);
})();

/* ---------- APARICIÓN SUAVE AL SCROLLEAR ---------- */
document.body.classList.add('js-reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.04 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---------- MUSIQUITA (caja de música generada, sin archivos) ---------- */
let audioCtx = null, musicaOn = false, timerMusica = null, notaIdx = 0;
// Melodía suave tipo "Always with me" simplificada (notas en Hz)
const melodia = [659.25, 587.33, 523.25, 587.33, 659.25, 659.25, 659.25, 0,
                 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 587.33, 0,
                 523.25, 587.33, 523.25, 440.00, 392.00, 0, 440.00, 523.25, 587.33];
function tocarNota(freq) {
  if (!freq || !audioCtx) return;
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = 'sine'; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);
  o.connect(g); g.connect(audioCtx.destination);
  o.start(); o.stop(audioCtx.currentTime + 1.3);
}
function cicloMusica() {
  if (!musicaOn) return;
  tocarNota(melodia[notaIdx % melodia.length]);
  notaIdx++;
  timerMusica = setTimeout(cicloMusica, 430);
}
function toggleMusica(forzarOn = false) {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  musicaOn = forzarOn ? true : !musicaOn;
  clearTimeout(timerMusica);
  const btn = document.getElementById('btnMusica');
  btn.classList.toggle('activa', musicaOn);
  btn.textContent = musicaOn ? '🎵' : '🔇';
  if (musicaOn) cicloMusica();
}
document.getElementById('btnMusica').addEventListener('click', () => toggleMusica());

/* ---------- ESCÁNER DE PULGAR ---------- */
(function initEscaner() {
  const esc = document.getElementById('escaner');
  const wrap = document.getElementById('huellaWrap');
  const anillo = document.getElementById('anilloProg');
  const pct = document.getElementById('porcentaje');
  const estado = document.getElementById('estadoEscaner');
  const notif = document.getElementById('notificacion');
  const CIRC = 339.3;
  let presionando = false, progreso = 0, raf = null, ultimo = 0, completado = false;
  const frases = ['Leyendo tu huella…', 'Verificando que seas la más linda…', 'Analizando cuánto te amo…', 'Casi… encontrando el amor de tu vida ❤️'];
  function paso(t) {
    if (!presionando || completado) return;
    const dt = Math.min((t - ultimo) / 1000, 0.1); ultimo = t;
    progreso = Math.min(100, progreso + dt * 42);
    anillo.style.strokeDashoffset = CIRC * (1 - progreso / 100);
    pct.textContent = Math.floor(progreso) + '%';
    const f = Math.min(frases.length - 1, Math.floor(progreso / 26));
    estado.textContent = frases[f];
    if (progreso >= 100) {
      completado = true;
      esc.classList.remove('leyendo');
      esc.classList.add('ok');
      if (navigator.vibrate) navigator.vibrate([60, 40, 120]);
      estado.textContent = '✔ Identidad confirmada. Llegó un mensaje para vos…';
      setTimeout(() => {
        notif.classList.remove('oculto');
        esc.classList.add('oculto');
        lanzarFuegosRafaga(6);
      }, 650);
      return;
    }
    raf = requestAnimationFrame(paso);
  }
  wrap.addEventListener('pointerdown', e => {
    if (completado) return;
    e.preventDefault();
    wrap.setPointerCapture(e.pointerId);
    presionando = true;
    ultimo = performance.now();
    esc.classList.add('leyendo');
    if (navigator.vibrate) navigator.vibrate(30);
    raf = requestAnimationFrame(paso);
  });
  const soltar = () => {
    if (!presionando || completado) return;
    presionando = false;
    cancelAnimationFrame(raf);
    esc.classList.remove('leyendo');
    progreso = 0;
    anillo.style.strokeDashoffset = CIRC;
    pct.textContent = '100%';
    estado.textContent = 'No lo sueltes tan rápido, mi Yuli 😄 mantené el dedo…';
  };
  wrap.addEventListener('pointerup', soltar);
  wrap.addEventListener('pointercancel', soltar);
})();

/* ---------- BOTÓN ABRIR REGALO ---------- */
document.getElementById('btnAbrir').addEventListener('click', () => {
  document.getElementById('contenido').classList.remove('oculto');
  document.getElementById('portada').style.display = 'none';
  toggleMusica(true);
  prepararRascas();
  lanzarFuegosRafaga(8);
  window.scrollTo(0, 0);
});

/* ---------- RASCA Y DESCUBRE ---------- */
const tarjetasRasca = [
  { img: 'media/foto08.jpg', frase: 'Esa noche en la plaza, tan simple y tan felices ✨' },
  { img: 'media/foto19.jpg', frase: 'Miss Elegancia: ganamos juntos (pero yo gané más) 👑' },
  { img: 'media/foto07.jpg', frase: 'Egresados 2026… y yo con la mejor del mundo ❤️' },
  { img: 'media/foto04.jpg', frase: 'Mi lugar favorito siempre es donde estás vos 💫' },
  { img: 'media/foto06.jpg', frase: 'Tus ojos valen más que cualquier luz de esta ciudad 🌙' },
  { img: 'media/foto12.jpg', frase: 'Que el 2027 nos encuentre así, siempre juntos 🌻' }
];
let descubiertas = 0;
function prepararRascas() {
  const grilla = document.getElementById('grillaRasca');
  grilla.innerHTML = '';
  tarjetasRasca.forEach(t => {
    const card = document.createElement('div');
    card.className = 'tarjeta';
    card.innerHTML = `<div class="zona"><img src="${t.img}" alt="Recuerdo"><canvas></canvas></div><div class="frase">${t.frase}</div>`;
    grilla.appendChild(card);
    const canvas = card.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const pintar = () => {
      const r = card.querySelector('.zona').getBoundingClientRect();
      canvas.width = r.width; canvas.height = r.height;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#c8a34e'); g.addColorStop(.5, '#f6e2a7'); g.addColorStop(1, '#b3872c');
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(60,35,0,.55)';
      ctx.font = '600 16px Poppins, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('✨ Rascá acá ✨', canvas.width / 2, canvas.height / 2);
    };
    pintar();
    let raspando = false;
    const raspar = (e) => {
      if (!raspando || canvas.classList.contains('listo')) return;
      const r = canvas.getBoundingClientRect();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(e.clientX - r.left, e.clientY - r.top, 28, 0, 7);
      ctx.fill();
    };
    const revisar = () => {
      if (canvas.classList.contains('listo')) return;
      const datos = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparentes = 0, total = 0;
      for (let i = 3; i < datos.length; i += 40) { total++; if (datos[i] < 128) transparentes++; }
      if (transparentes / total > .35) {
        canvas.classList.add('listo');
        descubiertas++;
        document.getElementById('progresoRasca').textContent = `Descubiertas: ${descubiertas} / 6`;
        lanzarFuegosRafaga(3);
        if (descubiertas === 6) {
          document.getElementById('premioRasca').classList.remove('oculto');
          lanzarFuegosRafaga(20);
        }
      }
    };
    canvas.addEventListener('pointerdown', e => { raspando = true; canvas.setPointerCapture(e.pointerId); raspar(e); });
    canvas.addEventListener('pointermove', raspar);
    canvas.addEventListener('pointerup', () => { raspando = false; revisar(); });
  });
}
document.getElementById('btnIrFinal').addEventListener('click', () => {
  document.getElementById('final').scrollIntoView({ behavior: 'smooth' });
});

/* ---------- RULETA ---------- */
const premiosRuleta = [
  { texto: 'Una salida a cenar donde elijas', corto: 'Cena a tu elección' },
  { texto: 'Un ramo de girasoles sin motivo, solo porque te amo', corto: 'Girasoles sorpresa' },
  { texto: 'Un día entero juntos sin apuro (maratón de pelis incluida)', corto: 'Día juntos 24h' },
  { texto: 'Un regalo sorpresa de tu cumple o San Valentín por adelantado', corto: 'Regalo adelantado' },
  { texto: '1000 “te amo” dichos mirándote a los ojos (mínimo)', corto: '1000 te amo' },
  { texto: 'Un viaje o escapada a donde nos lleve el 2027 ✈️', corto: 'Escapada juntos' }
];
const ruletaEl = document.getElementById('ruleta');
premiosRuleta.forEach((p, i) => {
  const s = document.createElement('span');
  s.textContent = p.corto;
  const rad = ((i * 60 + 30) - 90) * Math.PI / 180;
  s.style.width = '92px';
  s.style.textAlign = 'center';
  s.style.paddingLeft = '0';
  s.style.left = (145 + 96 * Math.cos(rad)) + 'px';
  s.style.top = (145 + 96 * Math.sin(rad)) + 'px';
  s.style.transform = 'translate(-50%, -50%)';
  ruletaEl.appendChild(s);
});
let anguloActual = 0, girando = false;
document.getElementById('btnGirar').addEventListener('click', () => {
  if (girando) return;
  girando = true;
  const indice = Math.floor(Math.random() * premiosRuleta.length);
  // el premio ganador queda arriba (0deg)
  const destino = 3600 + (360 - indice * 60) % 360;
  const delta = destino - (anguloActual % 360);
  anguloActual += 3600 + delta;
  ruletaEl.style.transform = `rotate(${anguloActual}deg)`;
  document.getElementById('resultadoRuleta').textContent = '';
  setTimeout(() => {
    document.getElementById('resultadoRuleta').textContent = '🌻 ' + premiosRuleta[indice].texto + ' 🌻';
    lanzarFuegosRafaga(6);
    girando = false;
  }, 4100);
});

/* ---------- GALERÍA ---------- */
document.getElementById('fotoAnillo').addEventListener('click', () => abrirModal('<img src="media/foto20.jpg">'));

/* ---------- BONOS ---------- */
const bonos = [
  /* ---- BESOS, ABRAZOS Y AMOR ---- */
  { tipo: 'romantico', nivel: '💛 Abrazo', titulo: 'Abrazo eterno de 5 minutos', texto: 'Sin soltarnos, sin celulares, solo nosotros dos. Los que hacen falta.', canje: 'Abrazo eterno 🫂' },
  { tipo: 'romantico', nivel: '💛 Besitos', titulo: '10 besos a tu elección', texto: 'Donde y cuando quieras. Válido para canjear en tandas de a uno 😉', canje: '10 besitos 💋' },
  { tipo: 'romantico', nivel: '💛 Beso', titulo: 'Un beso en la frente y “todo va a salir bien”', texto: 'Para esos días en que estés bajoneada o cansada. Funciona siempre.', canje: 'Mi besito de calma 💛' },
  { tipo: 'romantico', nivel: '💛 Abrazo', titulo: 'Abrazo de oso por la espalda', texto: 'Te agarro de atrás mientras hacés lo que estés haciendo y no te dejo ir un rato 🐻', canje: 'Abrazo de oso 🐻' },
  { tipo: 'romantico', nivel: '💛 Mimosa', titulo: 'Tarde de mimos: abrazos sin límite', texto: 'Una tarde entera de apapachos, caricias en el pelo y “te amo” susurrado.', canje: 'Mimosa 🫶' },
  { tipo: 'romantico', nivel: '💛 Contrato de paz', titulo: 'Abrazo después de cada discusión', texto: 'Si peleamos, pase lo que pase nos damos este abrazo antes de dormir. Este vale doble.', canje: 'Hacemos las paces 🤝❤️' },
  { tipo: 'romantico', nivel: '💛 Beso', titulo: 'Beso apasionado de película', texto: 'De esos que me levantan del piso, con música de fondo de ensueño 🎶', canje: 'Beso de cine 🎬' },
  { tipo: 'romantico', nivel: '💛 Semana entera', titulo: 'Un beso por cada buenos días (7 días)', texto: 'Durante una semana seguida te saludo con beso y “buen día, mi princesita”.', canje: 'Semana de besos 💋' },
  { tipo: 'romantico', nivel: '💛 Sorpresa', titulo: '100 “te amo” escritos a mano', texto: 'En papelitos, uno por uno, para que los abras cuando me extrañes.', canje: 'Mis papelitos 💌' },
  { tipo: 'romantico', nivel: '💛 Salida', titulo: 'Salida a comer tu favorita', texto: 'Elegís el lugar vos y yo invito. Cero discusión, es tu noche.', canje: 'Una cena rica 🍝' },
  { tipo: 'romantico', nivel: '💛 Plan lindo', titulo: 'Maratón de pelis conmigo', texto: 'Sillón, mantita, tus pelis (aunque yo quiera ver otra cosa 😌).', canje: 'Cine en casa 🎬' },
  { tipo: 'romantico', nivel: '💛 Cheque especial', titulo: 'Un ramo de girasoles 🌻', texto: 'Sin fecha especial ni motivo. Solo porque sí. Este no tiene excusa.', canje: '¡Flores, porfa! 🌻' },

  /* ---- PLANES PARA EL 2027 ---- */
  { tipo: 'planes', nivel: '🌻 Plan 2027', titulo: 'Paseo de la mano por la plaza de noche', texto: 'Caminar sin rumbo, de la mano, hablando de todo como esa primera vez.', canje: 'Noche de plaza 🌙' },
  { tipo: 'planes', nivel: '🌻 Plan 2027', titulo: 'Picnic al aire libre', texto: 'Mantel, comida rica que hacemos juntos, mate y vos. Sos mi mejor plan.', canje: 'Picnic 🧺' },
  { tipo: 'planes', nivel: '🌻 Plan 2027', titulo: 'Ver el amanecer juntos', texto: 'Aunque tengamos que quedarnos despiertos toda la noche hablando. Eso también vale.', canje: 'Amanecer juntos 🌅' },
  { tipo: 'planes', nivel: '🌻 Plan 2027', titulo: 'Una escapada corta fuera de la ciudad', texto: 'Valijas livianas, ruta, tu mano en mi pierna y música para cantar.', canje: 'Mini viaje 🚗' },
  { tipo: 'planes', nivel: '🌻 Plan 2027', titulo: 'Cocinar una cena juntos (y lavar yo)', texto: 'Cocinamos tu plato favorito, yo pongo los besos y después lavo los platos.', canje: 'Cena casera 🍝' },
  { tipo: 'planes', nivel: '🌻 Plan 2027', titulo: 'Sesión de fotos para el recuerdo', texto: 'Nos ponemos lindos y nos sacamos mil fotos para el recuerdo de este año.', canje: 'Fotos nuestras 📸' },
  { tipo: 'planes', nivel: '🌻 Plan 2027', titulo: 'Noche de estrellas y abrazos', texto: 'Ir a un lugar oscuro y tranquilo, mirar el cielo y acurrucarse.', canje: 'Mirar estrellas ✨' },
  { tipo: 'planes', nivel: '🌻 Plan 2027', titulo: 'Un regalo sorpresa de aniversario', texto: 'Para el 05/05/27, dos años juntos: algo que te haga brillar los ojos.', canje: 'Nuestro aniversario ❤️' },
  { tipo: 'planes', nivel: '🌻 Plan 2027', titulo: 'Fiesta de disfraces… o de Halloween privada', texto: 'Nos disfrazamos para nosotros solos. Adiviná cuál disfraz me gusta más 😏', canje: 'Disfraz 🎭' },

  /* ---- PICANTES ---- */
  { tipo: 'picante', nivel: '🔥 Un poco más picante', titulo: 'Masaje de 30 minutos', texto: 'Espalda, hombros, lo que vos digas… con toda mi concentración.', canje: 'Masajito 💆' },
  { tipo: 'picante', nivel: '🔥 Picante', titulo: 'Masaje… con final abierto 😏', texto: 'Arranco con los masajes y después terminamos donde vos quieras.', canje: 'Canjear 😏' },
  { tipo: 'picante', nivel: '🔥 Picante', titulo: 'Besos por todo tu cuerpo', texto: 'Vos me decís el recorrido (o lo adivino yo), sin apuro y sin miedo.', canje: 'Besos 🔥' },
  { tipo: 'picante', nivel: '🔥 Picante', titulo: 'Besos en el cuello… sin permiso 😉', texto: 'Te agarro por sorpresa y te beso el cuello hasta que me digas basta.', canje: 'Ataque de besos 😘' },
  { tipo: 'picante', nivel: '🔥 Picante', titulo: 'Verdad o reto… sin ropa', texto: 'Dos rondas mínimo, pero los retos los elegís vos. Cero derecho a rezar.', canje: 'Jueguito 😳' },
  { tipo: 'picante', nivel: '🔥 Picante', titulo: 'Baño / ducha juntos 🚿', texto: 'Agua caliente, espuma y nosotros dos sin apuro. A veces solo mimos, a veces más.', canje: 'Ducha juntos 🚿' },
  { tipo: 'picante', nivel: '🔥🔥 Bien picante', titulo: 'Striptease privado 💃', texto: 'Poné la música que te guste y yo bailo solo para vos… después cobro 😏', canje: 'Un show privado 😏' },
  { tipo: 'picante', nivel: '🔥🔥 Bien picante', titulo: 'Yo mando esta noche 😈', texto: 'Esta noche estás a mi cargo: yo te guío, vos solo disfrutás.', canje: 'Que me guíes 😈' },
  { tipo: 'picante', nivel: '🔥🔥 Bien picante', titulo: 'Placer a tu gusto (solo vos recibís)', texto: 'Esta vez es 100% para vos: yo trabajo, vos solo cerrás los ojos y gozás.', canje: 'Solo para mí 😋' },
  { tipo: 'picante', nivel: '🔥🔥 Nivel fuego', titulo: 'Noche caliente tuya 😈', texto: 'Una noche de sexo a tu gusto: la luz, la música, el ritmo y todo lo que me pidas.', canje: 'Noche caliente 😈' },
  { tipo: 'picante', nivel: '🔥🔥 Nivel fuego', titulo: 'Reproducimos una peli… caliente', texto: 'Vemos una peli subida de tono y la segunda mitad la improvisamos nosotros 🎥🔥', canje: 'Cine + acción 🔥' },
  { tipo: 'picante', nivel: '🔥🔥 Cheque en blanco', titulo: 'Una fantasía tuya cumplida', texto: 'La fantasía que más te dé vergüenza contar en voz alta, esta vez me la escribís. Y la cumplo.', canje: 'Mi fantasía secreta 🤫' }
];
let canjeados = JSON.parse(localStorage.getItem('bonosCanjeados') || '[]');
function guardarBonos() { localStorage.setItem('bonosCanjeados', JSON.stringify(canjeados)); }
function renderBonos(filtro = 'todos') {
  const grilla = document.getElementById('grillaBonos');
  grilla.innerHTML = '';
  bonos.forEach((b, i) => {
    if (filtro !== 'todos' && b.tipo !== filtro) return;
    const esC = canjeados.includes(i);
    const div = document.createElement('div');
    div.className = `bono ${b.tipo === 'picante' ? 'picante' : (b.tipo === 'planes' ? 'planes' : '')} ${esC ? 'canjeado' : ''}`;
    div.innerHTML = `<div class="sello-canje">CANJEADO ✔</div>
      <div class="nivel">${b.nivel}</div>
      <h3>${b.titulo}</h3>
      <p>${b.texto}</p>
      <button>${esC ? 'Canjeado (tocá para reabrir)' : 'Canjear bono 💛'}</button>`;
    div.querySelector('button').addEventListener('click', () => {
      if (canjeados.includes(i)) { canjeados = canjeados.filter(x => x !== i); }
      else {
        canjeados.push(i);
        lanzarFuegosRafaga(5);
        alert('💖 Bono reclamado: ' + b.canje + '\n\nAcordate de reclamárselo en persona 😉');
      }
      guardarBonos();
      renderBonos(filtro);
    });
    grilla.appendChild(div);
  });
}
document.querySelectorAll('.filtro').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filtro').forEach(x => x.classList.remove('activo'));
    btn.classList.add('activo');
    renderBonos(btn.dataset.f);
  });
});
document.getElementById('btnResetBonos').addEventListener('click', () => {
  canjeados = []; guardarBonos(); renderBonos();
});
renderBonos();

const fotosTodas = Array.from({ length: 20 }, (_, i) => `media/foto${String(i + 1).padStart(2, '0')}.jpg`);
const videosTodos = Array.from({ length: 6 }, (_, i) => `media/vid${String(i + 1).padStart(2, '0')}.mp4`);
const galeria = document.getElementById('grillaGaleria');
fotosTodas.forEach(src => {
  const a = document.createElement('div'); a.className = 'item-galeria';
  a.innerHTML = `<img src="${src}" loading="lazy" alt="Nosotros">`;
  a.addEventListener('click', () => abrirModal(`<img src="${src}">`));
  galeria.appendChild(a);
});
videosTodos.forEach(src => {
  const a = document.createElement('div'); a.className = 'item-galeria';
  a.innerHTML = `<video src="${src}" muted playsinline preload="metadata"></video><span class="badge-video">▶ Tocar para ver</span>`;
  a.addEventListener('click', () => abrirModal(`<video src="${src}" controls autoplay playsinline></video>`));
  galeria.appendChild(a);
});
const modal = document.getElementById('modal');
function abrirModal(html) {
  document.getElementById('modalContenido').innerHTML = html;
  modal.classList.remove('oculto');
}
document.getElementById('cerrarModal').addEventListener('click', cerrarModal);
modal.addEventListener('click', e => { if (e.target === modal) cerrarModal(); });
function cerrarModal() {
  modal.classList.add('oculto');
  document.getElementById('modalContenido').innerHTML = '';
}

/* ---------- FUEGOS ARTIFICIALES ---------- */
const fc = document.getElementById('fuegos');
const fctx = fc.getContext('2d');
function sizeFuegos() { fc.width = fc.offsetWidth; fc.height = fc.offsetHeight; }
addEventListener('resize', sizeFuegos);
setTimeout(sizeFuegos, 200);
let particulas = [];
const colores = ['#f6c85f', '#ff8fab', '#ffe6a7', '#c77dff', '#ffffff', '#7ae582'];
function explosion(x, y) {
  const c = colores[Math.floor(Math.random() * colores.length)];
  for (let i = 0; i < 70; i++) {
    const ang = Math.random() * Math.PI * 2, vel = Math.random() * 5 + 1.5;
    particulas.push({ x, y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, vida: 1, color: c });
  }
}
function lanzarFuegosRafaga(n = 5) {
  sizeFuegos();
  for (let i = 0; i < n; i++) {
    setTimeout(() => explosion(Math.random() * fc.width * .9 + fc.width * .05, Math.random() * fc.height * .5 + 30), i * 280);
  }
}
(function loopFuegos() {
  fctx.clearRect(0, 0, fc.width, fc.height);
  particulas = particulas.filter(p => p.vida > 0);
  particulas.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .045; p.vida -= .012;
    fctx.globalAlpha = Math.max(p.vida, 0);
    fctx.fillStyle = p.color;
    fctx.beginPath(); fctx.arc(p.x, p.y, 2.3, 0, 7); fctx.fill();
  });
  fctx.globalAlpha = 1;
  requestAnimationFrame(loopFuegos);
})();
document.getElementById('btnFuegos').addEventListener('click', () => lanzarFuegosRafaga(25));

// Fuegos suaves cuando llega al final
const ioFinal = new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting) lanzarFuegosRafaga(12); });
}, { threshold: .3 });
ioFinal.observe(document.getElementById('final'));
