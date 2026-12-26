/* ═══════════════════════════════════════════════════════════
   CC ENTERTAINMENT · propuesta de rediseño
   Todo el movimiento pasa por un solo bucle de animación, y
   todas las fotos se montan desde aquí para que ninguna lleve
   recorte: la fila fija el alto, el mosaico fija el ancho.
   ═══════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const limitar = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = '../assets/img/tematicas';

  /* ── el catálogo completo ── */
  const TEMAS = [
    { c: 'espejos', n: 'Disco Ball' },
    { c: 'dorado', n: 'Dorado' },
    { c: 'brasil-plata', n: 'Brazil plateado' },
    { c: 'led-show', n: 'Show LED' },
    { c: 'carnaval', n: 'Carnaval dominicano' },
    { c: 'cabezones', n: 'Cabezones' },
    { c: 'vegas', n: 'Viva las Vegas' },
    { c: 'gatsby', n: 'Gatsby' },
    { c: 'neon', n: 'Neón' },
    { c: 'samba', n: 'Samba' },
    { c: 'brazil', n: 'Brazil' },
    { c: 'catrinas', n: 'Catrinas' },
    { c: 'vogue', n: 'Vogue' },
    { c: 'safari', n: 'Safari' },
    { c: 'zanqueros-rd', n: 'Zancos dominicanos' },
    { c: 'anos-80', n: 'Años 80' },
    { c: 'africa', n: 'África' },
    { c: 'alas-led', n: 'Alas LED' },
    { c: 'anos-90', n: 'Años 90' },
    { c: 'astronauta', n: 'Astronauta y alien' },
    { c: 'bar-neon', n: 'Bar Neón' },
    { c: 'bienvenida', n: 'Personajes de bienvenida' },
    { c: 'blanca-navidad', n: 'Blanca Navidad' },
    { c: 'brigeston', n: 'Bridgerton' },
    { c: 'cocineros-show', n: 'Cocineros' },
    { c: 'corazon', n: 'Personaje de corazón' },
    { c: 'disco', n: 'Disco años 70' },
    { c: 'dominicana', n: 'Dominicana' },
    { c: 'feria-circo', n: 'Feria y circo' },
    { c: 'hadas', n: 'Hadas' },
    { c: 'hawaii', n: 'Hawái' },
    { c: 'ingenieros', n: 'Ingenieros' },
    { c: 'marchantas', n: 'Marchantas' },
    { c: 'marineros', n: 'Marineros' },
    { c: 'mimos', n: 'Mimos' },
    { c: 'navidad', n: 'Navidad' },
    { c: 'neon-2000', n: 'Neón 2000' },
    { c: 'pelota', n: 'Pelota dominicana' },
    { c: 'personaje-playa', n: 'Personaje de playa' },
    { c: 'pilotos', n: 'Pilotos F1' },
    { c: 'playa', n: 'Playa' },
    { c: 'porristas', n: 'Porristas' },
    { c: 'robot-espejo', n: 'Robot de espejos' },
    { c: 'salsa', n: 'Salsa' },
    { c: 'shine-gold', n: 'Shine Gold' },
    { c: 'tropical', n: 'Tropical' },
    { c: 'tropical-cuba', n: 'Tropical Cuba' },
    { c: 'vaqueros', n: 'Vaqueros' }
  ];

  /* ── los tres paquetes destacados (fotos tal cual, sin recorte) ── */
  const DESTACADOS = [
    { img: '../assets/img/destacado/dorado-4.jpg',      n: 'Gold',   s: 'El paquete dorado completo' },
    { img: `${T}/espejos/main.jpg`,                     n: 'Disco Ball', s: 'El paquete plateado completo' },
    { img: `${T}/brasil-plata/grupo.jpg`, n: 'Brazil Blanco con Plateado', s: 'Carnaval blanco y plateado completo' },
  ];

  /* los que van en la tira de arriba: los 16 primeros del catálogo */
  const TIRA = TEMAS.slice(0, 16);

  /* ─────────── nav ─────────── */
  const nav = $('#nav'), navProgreso = $('#navProgreso');
  const burger = $('#burger'), enlaces = $('#navLinks');
  burger.addEventListener('click', () => {
    const abierto = enlaces.classList.toggle('abierto');
    burger.setAttribute('aria-expanded', String(abierto));
  });
  $$('#navLinks a').forEach((a) => a.addEventListener('click', () => {
    enlaces.classList.remove('abierto');
    burger.setAttribute('aria-expanded', 'false');
  }));

  /* ─────────── destacados ─────────── */
  $('#filaDestacados').innerHTML = DESTACADOS.map((d) =>
    `<a class="foto" href="../cotiza/" aria-label="Ordenar el paquete ${d.n}">` +
    `<img src="${d.img}" alt="Paquete ${d.n}" loading="lazy" decoding="async">` +
    `<span class="foto-pie"><b>${d.n}</b><span>${d.s}</span></span></a>`).join('');

  /* ─────────── tira ─────────── */
  const tira = $('#tira'), tiraPista = $('#tiraPista'), tiraBarra = $('#tiraBarra');
  tira.innerHTML = TIRA.map((t) =>
    `<a class="tt" href="../cotiza/" aria-label="Ver ${t.n} en el cotizador">` +
    `<img src="${T}/${t.c}/t-01.jpg" srcset="${T}/${t.c}/t-01.jpg 1x, ${T}/${t.c}/01.jpg 2x"` +
    ` alt="Temática ${t.n}" loading="lazy" decoding="async">` +
    `<span class="tt-pie"><b>${t.n}</b></span></a>`).join('');
  const tarjetas = $$('.tt', tira);

  /* ─────────── mosaico del catálogo ─────────── */
  const mosaico = $('#mosaico'), vacio = $('#catVacio');
  mosaico.innerHTML = TEMAS.map((t, i) =>
    `<figure class="mt" data-i="${i}" data-busca="${t.n.toLowerCase()} ${t.c}" tabindex="0" role="button"` +
    ` aria-label="Ver la foto de ${t.n}">` +
    `<img src="${T}/${t.c}/t-01.jpg" alt="Temática ${t.n}" loading="lazy" decoding="async">` +
    `<figcaption>${t.n}</figcaption></figure>`).join('');

  const buscar = $('#catBuscar');
  buscar.addEventListener('input', () => {
    const q = buscar.value.trim().toLowerCase();
    let vistos = 0;
    $$('.mt', mosaico).forEach((f) => {
      const ok = !q || f.dataset.busca.includes(q);
      f.style.display = ok ? '' : 'none';
      if (ok) vistos++;
    });
    vacio.hidden = vistos > 0;
  });

  /* ─────────── visor: la foto grande, entera ─────────── */
  const visor = $('#visor'), visorImg = $('#visorImg'), visorPie = $('#visorPie');
  let actual = 0;
  const abrir = (i) => {
    actual = (i + TEMAS.length) % TEMAS.length;
    const t = TEMAS[actual];
    visorImg.src = `${T}/${t.c}/01.jpg`;
    visorImg.alt = `Temática ${t.n}`;
    visorPie.textContent = t.n;
    visor.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const cerrar = () => { visor.hidden = true; document.body.style.overflow = ''; };
  mosaico.addEventListener('click', (e) => {
    const f = e.target.closest('.mt');
    if (f) abrir(Number(f.dataset.i));
  });
  mosaico.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const f = e.target.closest('.mt');
    if (!f) return;
    e.preventDefault();
    abrir(Number(f.dataset.i));
  });
  $('#visorX').addEventListener('click', cerrar);
  $('#visorAnt').addEventListener('click', () => abrir(actual - 1));
  $('#visorSig').addEventListener('click', () => abrir(actual + 1));
  visor.addEventListener('click', (e) => { if (e.target === visor) cerrar(); });
  addEventListener('keydown', (e) => {
    if (visor.hidden) return;
    if (e.key === 'Escape') cerrar();
    if (e.key === 'ArrowLeft') abrir(actual - 1);
    if (e.key === 'ArrowRight') abrir(actual + 1);
  });

  /* ─────────── entradas al aparecer ─────────── */
  if ('IntersectionObserver' in window) {
    const ob = new IntersectionObserver((filas) => {
      filas.forEach((f) => {
        if (!f.isIntersecting) return;
        f.target.classList.add('dentro');
        ob.unobserve(f.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    $$('[data-sube]').forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      ob.observe(el);
    });
  } else {
    $$('[data-sube]').forEach((el) => el.classList.add('dentro'));
  }

  /* ─────────── cifras que suben ─────────── */
  const contar = (el) => {
    const fin = Number(el.dataset.contar), dur = 1500, t0 = performance.now();
    const paso = (t) => {
      const k = limitar((t - t0) / dur);
      el.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };
  if ('IntersectionObserver' in window && !quieto) {
    const obN = new IntersectionObserver((filas) => {
      filas.forEach((f) => { if (f.isIntersecting) { contar(f.target); obN.unobserve(f.target); } });
    }, { threshold: 0.6 });
    $$('[data-contar]').forEach((el) => obN.observe(el));
  } else {
    $$('[data-contar]').forEach((el) => { el.textContent = el.dataset.contar; });
  }

  /* ─────────── el bucle del scroll ─────────── */
  const portada = $('.portada'), pistaPortada = $('.portada-pista');
  let recorrido = 0, ultimoCentro = -1;

  const medir = () => {
    recorrido = Math.max(0, tira.scrollWidth - innerWidth + innerWidth * 0.05);
    tiraPista.style.height = `${innerHeight + recorrido * 1.1}px`;
  };

  const dibujar = () => {
    const y = scrollY;
    const alto = document.documentElement.scrollHeight - innerHeight;
    navProgreso.style.width = `${(y / Math.max(alto, 1)) * 100}%`;
    nav.classList.toggle('pegado', y > innerHeight * 0.55);

    if (!quieto) {
      const rp = pistaPortada.getBoundingClientRect();
      portada.style.setProperty('--p', limitar(-rp.top / Math.max(rp.height - innerHeight, 1)).toFixed(4));
    }

    const rt = tiraPista.getBoundingClientRect();
    if (rt.top < innerHeight && rt.bottom > 0) {
      const p = limitar(-rt.top / Math.max(rt.height - innerHeight, 1));
      tira.style.transform = `translate3d(${-p * recorrido}px,0,0)`;
      tiraBarra.style.width = `${p * 100}%`;

      const mitad = innerWidth / 2;
      let cerca = 0, dist = Infinity;
      tarjetas.forEach((t, i) => {
        const r = t.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - mitad);
        if (d < dist) { dist = d; cerca = i; }
      });
      if (cerca !== ultimoCentro) {
        tarjetas.forEach((t, i) => t.classList.toggle('centro', i === cerca));
        ultimoCentro = cerca;
      }
    }
  };

  let pedido = false;
  addEventListener('scroll', () => {
    if (pedido) return;
    pedido = true;
    requestAnimationFrame(() => { pedido = false; dibujar(); });
  }, { passive: true });
  addEventListener('resize', () => { medir(); dibujar(); });
  /* las fotos de la tira llegan con su propio ancho: hay que volver a medir */
  addEventListener('load', () => { medir(); dibujar(); });
  $$('img', tira).forEach((im) => im.addEventListener('load', medir, { once: true }));
  medir();
  dibujar();

  /* ─────────── selector de tipografía (solo en la propuesta) ─────────── */
  const guardada = localStorage.getItem('cce-tipo') || '1';
  document.documentElement.dataset.tipo = guardada;
  $$('#tipos button').forEach((b) => {
    b.classList.toggle('on', b.dataset.tipo === guardada);
    b.addEventListener('click', () => {
      document.documentElement.dataset.tipo = b.dataset.tipo;
      localStorage.setItem('cce-tipo', b.dataset.tipo);
      $$('#tipos button').forEach((o) => o.classList.toggle('on', o === b));
    });
  });

  /* el video de la portada: en móvil a veces no arranca hasta el primer toque */
  const video = $('#video');
  const arrancar = () => video.play().catch(() => {});
  arrancar();
  addEventListener('touchstart', arrancar, { once: true, passive: true });
})();
