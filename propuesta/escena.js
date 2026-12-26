/* ═══════════════════════════════════════════════════════════
   CC ENTERTAINMENT · propuesta de rediseño
   Todo el movimiento pasa por un solo bucle de animación, y
   todas las fotos se montan desde aquí para que ninguna lleve
   recorte: cada foto conserva su forma. Nada se desplaza de lado.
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
    { c: 'espejos', n: 'Disco Ball', w: 390, h: 520 },
    { c: 'dorado', n: 'Dorado', w: 390, h: 520 },
    { c: 'brasil-plata', n: 'Brazil plateado', w: 520, h: 223 },
    { c: 'led-show', n: 'Show LED', w: 390, h: 520 },
    { c: 'carnaval', n: 'Carnaval dominicano', w: 512, h: 342 },
    { c: 'matrix', n: 'Matrix', w: 416, h: 520 },
    { c: 'vaca-inflable', n: 'Vaca inflable', w: 390, h: 520 },
    { c: 'italiana', n: 'Italiana', w: 390, h: 520 },
    { c: 'cabezones', n: 'Cabezones', w: 390, h: 520 },
    { c: 'vegas', n: 'Viva las Vegas', w: 390, h: 520 },
    { c: 'gatsby', n: 'Gatsby', w: 390, h: 520 },
    { c: 'neon', n: 'Neón', w: 240, h: 520 },
    { c: 'samba', n: 'Samba', w: 520, h: 516 },
    { c: 'brazil', n: 'Brazil', w: 390, h: 520 },
    { c: 'catrinas', n: 'Catrinas', w: 390, h: 520 },
    { c: 'vogue', n: 'Vogue', w: 416, h: 520 },
    { c: 'safari', n: 'Safari', w: 346, h: 520 },
    { c: 'zanqueros-rd', n: 'Zancos dominicanos', w: 390, h: 520 },
    { c: 'anos-80', n: 'Años 80', w: 296, h: 520 },
    { c: 'africa', n: 'África', w: 331, h: 520 },
    { c: 'alas-led', n: 'Alas LED', w: 390, h: 520 },
    { c: 'anos-90', n: 'Años 90', w: 390, h: 520 },
    { c: 'astronauta', n: 'Astronauta y alien', w: 390, h: 520 },
    { c: 'bar-neon', n: 'Bar Neón', w: 390, h: 520 },
    { c: 'bienvenida', n: 'Personajes de bienvenida', w: 390, h: 520 },
    { c: 'blanca-navidad', n: 'Blanca Navidad', w: 390, h: 520 },
    { c: 'brigeston', n: 'Bridgerton', w: 347, h: 520 },
    { c: 'cocineros-show', n: 'Cocineros', w: 390, h: 520 },
    { c: 'corazon', n: 'Personaje de corazón', w: 330, h: 520 },
    { c: 'disco', n: 'Disco años 70', w: 390, h: 520 },
    { c: 'dominicana', n: 'Dominicana', w: 411, h: 520 },
    { c: 'feria-circo', n: 'Feria y circo', w: 416, h: 520 },
    { c: 'hadas', n: 'Hadas', w: 347, h: 520 },
    { c: 'hawaii', n: 'Hawái', w: 296, h: 520 },
    { c: 'ingenieros', n: 'Ingenieros', w: 390, h: 520 },
    { c: 'marchantas', n: 'Marchantas', w: 512, h: 342 },
    { c: 'marineros', n: 'Marineros', w: 390, h: 520 },
    { c: 'mimos', n: 'Mimos', w: 390, h: 520 },
    { c: 'navidad', n: 'Navidad', w: 520, h: 506 },
    { c: 'neon-2000', n: 'Neón 2000', w: 390, h: 520 },
    { c: 'pelota', n: 'Pelota dominicana', w: 390, h: 520 },
    { c: 'personaje-playa', n: 'Personaje de playa', w: 390, h: 520 },
    { c: 'pilotos', n: 'Pilotos F1', w: 390, h: 520 },
    { c: 'playa', n: 'Playa', w: 390, h: 520 },
    { c: 'porristas', n: 'Porristas', w: 520, h: 398 },
    { c: 'robot-espejo', n: 'Robot de espejos', w: 390, h: 520 },
    { c: 'salsa', n: 'Salsa', w: 390, h: 520 },
    { c: 'shine-gold', n: 'Shine Gold', w: 390, h: 520 },
    { c: 'tropical', n: 'Tropical', w: 390, h: 520 },
    { c: 'tropical-cuba', n: 'Tropical Cuba', w: 390, h: 520 },
    { c: 'vaqueros', n: 'Vaqueros' }
  ];

  /* ── los tres paquetes destacados (fotos tal cual, sin recorte) ── */
  const DESTACADOS = [
    { img: '../assets/img/destacado/dorado-4.jpg', w: 900, h: 675,      n: 'Gold',   s: 'El paquete dorado completo' },
    { img: `${T}/espejos/main.jpg`, w: 1200, h: 675,                     n: 'Disco Ball', s: 'El paquete plateado completo' },
    { img: `${T}/brasil-plata/grupo.jpg`, w: 1402, h: 1122, anclaje: 'arriba', n: 'Brazil Blanco con Plateado', s: 'Carnaval blanco y plateado completo' },
  ];

  $('#filaDestacados').innerHTML = DESTACADOS.map((d) =>
    `<a class="foto" href="../cotiza/" aria-label="Ordenar el paquete ${d.n}"` +
    `${d.anclaje ? ` data-anclaje="${d.anclaje}"` : ''}>` +
    `<img src="${d.img}" alt="Paquete ${d.n}" width="${d.w}" height="${d.h}" loading="lazy" decoding="async">` +
    `<span class="foto-pie"><b>${d.n}</b><span>${d.s}</span></span></a>`).join('');

  /* ─────────── mosaico del catálogo ─────────── */
  const mosaico = $('#mosaico'), vacio = $('#catVacio');
  mosaico.innerHTML = TEMAS.map((t, i) =>
    `<figure class="mt" data-i="${i}" data-busca="${t.n.toLowerCase()} ${t.c}" tabindex="0" role="button"` +
    ` aria-label="Ver la foto de ${t.n}">` +
    `<img src="${T}/${t.c}/t-01.jpg" alt="Temática ${t.n}" width="${t.w}" height="${t.h}" loading="lazy" decoding="async">` +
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
  let vuelveA = null;   /* a donde devolver el foco al cerrar */
  let actual = 0;
  const abrir = (i) => {
    actual = (i + TEMAS.length) % TEMAS.length;
    const t = TEMAS[actual];
    visorImg.src = `${T}/${t.c}/01.jpg`;
    visorImg.alt = `Temática ${t.n}`;
    visorPie.textContent = t.n;
    if (visor.hidden) vuelveA = document.activeElement;
    visor.hidden = false;
    /* el resto de la pagina queda fuera del foco mientras el visor esta abierto */
    $$('body > *:not(#visor)').forEach((e) => e.setAttribute('inert', ''));
    $('#visorX').focus();
    document.body.style.overflow = 'hidden';
  };
  const cerrar = () => {
    visor.hidden = true;
    document.body.style.overflow = '';
    $$('body > *[inert]').forEach((e) => e.removeAttribute('inert'));
    if (vuelveA && vuelveA.isConnected) vuelveA.focus();
    vuelveA = null;
  };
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


  /* ─────────── el menú del móvil ─────────── */
  const burger = $('#burger'), navLinks = $('#navLinks');
  const menu = (abierto) => {
    navLinks.classList.toggle('abierto', abierto);
    burger.setAttribute('aria-expanded', String(abierto));
  };
  burger.addEventListener('click', () => menu(!navLinks.classList.contains('abierto')));
  $$('a', navLinks).forEach((a) => a.addEventListener('click', () => menu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') menu(false); });

  /* ─────────── el scroll de la página: solo baja, nunca se traba ─────────── */
  const portada = $('.portada');

  const dibujar = () => {
    const y = scrollY;
    const alto = document.documentElement.scrollHeight - innerHeight;
    navProgreso.style.width = `${(y / Math.max(alto, 1)) * 100}%`;
    nav.classList.toggle('pegado', y > innerHeight * 0.55);
    /* la portada se aleja mientras la dejas atrás; al salir de pantalla, quieta */
    if (!quieto) portada.style.setProperty('--p', limitar(y / innerHeight).toFixed(4));
  };

  let pedido = false;
  addEventListener('scroll', () => {
    if (pedido) return;
    pedido = true;
    requestAnimationFrame(() => { pedido = false; dibujar(); });
  }, { passive: true });
  addEventListener('resize', dibujar);
  addEventListener('load', dibujar);
  dibujar();

  /* el video de la portada: en móvil a veces no arranca hasta el primer toque */
  const video = $('#video');
  const arrancar = () => video.play().catch(() => {});
  arrancar();
  addEventListener('touchstart', arrancar, { once: true, passive: true });
})();
