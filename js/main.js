/* ═══════════════════════════════════════════
   CC ENTERTAINMENT — Horas Locas
   JS compartido entre index.html y cotiza.html
   (cada bloque comprueba si sus elementos existen).
   Cotización a la medida: sin precios fijos.
   ═══════════════════════════════════════════ */

const WHATSAPP = '18293435460';

/* pos = object-position del recorte (sube o baja el encuadre de la foto)
   themed = al agregarlo se elige la temática */
const SERVICES = [
  { id: 'hora-loca',   img: 'assets/img/destacado/dorado-4.jpg', pos: '50% 40%', themed: true, name: 'Hora Loca', desc: 'Personajes, cotillón y 45–60 minutos de pura energía. Elige tu temática.' },
  { id: 'coreografia', img: 'assets/img/promo/bailarines.jpg', pos: '50% 38%', name: 'Coreografía personalizada', desc: 'Montaje profesional para tu entrada, apertura o sorpresa.' },
  { id: 'zanqueros',   img: 'assets/img/promo/zancos.jpg',     pos: '50% 20%', name: 'Zanqueros',                 desc: 'Altura y espectáculo que llenan la pista.' },
  { id: 'percusion',   img: 'assets/img/promo/musicos.jpg',        pos: '50% 42%', name: 'Percusión en vivo',      desc: 'Tambores en vivo que encienden la fiesta junto al DJ.' },
  { id: 'robot-led',   img: 'assets/img/promo/robot-espejo.jpg',   pos: '50% 0%', name: 'Robot LED',              desc: 'Show futurista iluminado para el punto alto de la noche.' },
  { id: 'bailarines',  img: 'assets/img/ig/white-dancers.jpg', pos: '50% 28%', name: 'Bailarines adicionales', desc: 'Refuerza el cuerpo de baile de tu show.' },
];

/* temáticas de la Hora Loca (fotos reales del catálogo de Carolina).
   imgs[0] = portada; si hay más de una foto la tarjeta rota en slideshow.
   more:true = oculta hasta pulsar "Ver todas las temáticas". */
const T = 'assets/img/tematicas';
const seq = (dir, n) => Array.from({ length: n }, (_, i) => `${T}/${dir}/${String(i + 1).padStart(2, '0')}.jpg`);
const THEMES = [
  /* ── Disco Ball ── */
  { id: 'led', sec: 'disco', tags: 'espejos disco ball plateado bola',         name: 'Disco Ball',      imgs: [`${T}/espejos/main.jpg`, `${T}/espejos/09.jpg`, `${T}/espejos/10.jpg`, `${T}/espejos/11.jpg`, ...seq('espejos', 8)] },
  { id: 'bar-neon', sec: 'disco', tags: 'bar neon bandeja canapes pasabocas hostess luces led mesa humana recibimiento', name: 'Bar Neón', desc: 'Hostess iluminada con bandeja de canapés', imgs: [`${T}/bar-neon/01.jpg`], more: true },
  { id: 'chicas-espejos', sec: 'disco', tags: 'espejos bola cabeza plateado capa chicas', name: 'Chicas de espejos', desc: 'Cabezas de bola y capas plateadas', imgs: ['assets/img/destacado/plata-1.jpg', 'assets/img/destacado/plata-4.jpg'], more: true },
  { id: 'hombre-led', sec: 'disco', tags: 'hombre led traje luces espejo plateado', name: 'Hombre LED', desc: 'Traje iluminado y traje de espejos', imgs: ['assets/img/destacado/plata-2.jpg', 'assets/img/destacado/plata-3.jpg'], more: true },
  /* ── Temáticas ── */
  { id: 'gold', sec: 'tematicas', tags: 'dorado oro gold show girls plumas',        name: 'Dorado',          imgs: ['assets/img/destacado/dorado-4.jpg', `${T}/dorado/06.jpg`, `${T}/dorado/09.jpg`, `${T}/dorado/10.jpg`, `${T}/dorado/08.jpg`, `${T}/dorado/04.jpg`, `${T}/dorado/05.jpg`, `${T}/dorado/11.jpg`, `${T}/dorado/07.jpg`, ...seq('dorado', 3)] },
  { id: 'shine-gold', sec: 'tematicas', tags: 'dorado oro brillo',  name: 'Shine Gold',      imgs: seq('shine-gold', 2), more: true },
  { id: 'brasil', sec: 'tematicas', tags: 'brazil plateada plumas carnaval',      name: 'Brazil plateada', imgs: [`${T}/brasil-plata/grupo.jpg`, ...seq('brasil-plata', 3), 'assets/img/destacado/brasil-1.jpg'] },
  { id: 'brazil', sec: 'tematicas', tags: 'brasil samba plumas carnaval rio',      name: 'Brazil',          imgs: [...seq('brazil', 6), { v: 'assets/video/brazil.mp4' }] },
  { id: 'samba', sec: 'tematicas', tags: 'brasil rio plumas',       name: 'Samba',           imgs: seq('samba', 1), more: true },
  { id: 'tropical', sec: 'tematicas', tags: 'verano flores colores',    name: 'Tropical',        imgs: ['assets/img/ig/tropical-sunset.jpg', ...seq('tropical', 4)] },
  { id: 'tropical-cuba', sec: 'tematicas', tags: 'cuba habana caribe', name: 'Tropical Cuba', imgs: seq('tropical-cuba', 3), more: true },
  { id: 'salsa', sec: 'tematicas', tags: 'salsa baile bailarines latino cuba caribe', name: 'Salsa', imgs: seq('salsa', 2), more: true },
  { id: 'africa', sec: 'tematicas', tags: 'jungla safari selva animal print',      name: 'África',          imgs: seq('africa', 4), more: true },
  { id: 'safari', sec: 'tematicas', tags: 'safari jungla exploradores aventura africa selva', name: 'Safari', desc: 'Exploradores', imgs: [`${T}/safari/03.jpg`, `${T}/safari/01.jpg`, `${T}/safari/02.jpg`], more: true },
  { id: 'vegas', sec: 'tematicas', tags: 'casino show girls plumas blanco',       name: 'Viva las Vegas',  desc: 'Show girls', imgs: seq('vegas', 4) },
  { id: 'neon', sec: 'tematicas', tags: 'fluorescente luces glow',        name: 'Neón',            imgs: [`${T}/neon/05.jpg`, `${T}/neon/06.jpg`, ...seq('neon', 4)] },
  { id: 'gatsby', sec: 'tematicas', tags: 'anos 20 vintage elegante charleston',      name: 'Gatsby',          imgs: [`${T}/gatsby/08.jpg`, ...seq('gatsby', 7)] },
  { id: 'brigeston', sec: 'tematicas', tags: 'bridgerton epoca vintage realeza',   name: 'Bridgerton',       imgs: seq('brigeston', 1), more: true },
  { id: 'porristas', sec: 'tematicas', tags: 'cheerleaders animadoras deporte',   name: 'Porristas',       imgs: seq('porristas', 1), more: true },
  { id: 'ingenieros', sec: 'tematicas', tags: 'construccion casco obra',  name: 'Ingenieros',      imgs: seq('ingenieros', 4), more: true },
  { id: 'cocineros-show', sec: 'tematicas', tags: 'chef cocina comida', name: 'Cocineros',    imgs: seq('cocineros-show', 3), more: true },
  { id: 'hadas', sec: 'tematicas', tags: 'hada fantasia alas',       name: 'Hadas',           imgs: [`${T}/hadas/02.jpg`, `${T}/hadas/01.jpg`], more: true },
  { id: 'astronauta', sec: 'tematicas', tags: 'espacio alien galaxia',  name: 'Astronauta y alien', imgs: seq('astronauta', 6), more: true },
  { id: 'cabezones', sec: 'tematicas', tags: 'bad bunny karol g daddy yankee artistas cabezas',   name: 'Cabezones',       desc: 'Bad Bunny, Karol G y Daddy Yankee', imgs: ['assets/img/promo/artistas.jpg', `${T}/cabezones/03.jpg`, `${T}/cabezones/02.jpg`, `${T}/cabezones/01.jpg`, `${T}/cabezones/main.jpg`], more: true },
  { id: 'disco', sec: 'tematicas', tags: 'setenta 70 retro disco fiebre sabado noche', name: 'Disco años 70',   imgs: seq('disco', 1), more: true },
  { id: 'anos-80', sec: 'tematicas', tags: '80 ochenta retro',     name: 'Años 80',         imgs: seq('anos-80', 2), more: true },
  { id: 'anos-90', sec: 'tematicas', tags: '90 noventa retro',     name: 'Años 90',         imgs: seq('anos-90', 1), more: true },
  { id: 'pilotos', sec: 'tematicas', tags: 'formula 1 carreras autos f1',     name: 'Pilotos Formula 1', imgs: [`${T}/pilotos/05.jpg`, `${T}/pilotos/04.jpg`, `${T}/pilotos/03.jpg`, `${T}/pilotos/01.jpg`, `${T}/pilotos/02.jpg`], more: true },
  { id: 'vaca-inflable', sec: 'tematicas', tags: 'vaca inflable granja animal divertido comico botarga', name: 'Vaca inflable', desc: 'El inflable que rompe el hielo', imgs: seq('vaca-inflable', 1), more: true },
  { id: 'matrix', sec: 'tematicas', tags: 'matrix cine pelicula negro gabardinas lentes codigo verde futurista neo', name: 'Matrix', desc: 'Gabardinas negras y lluvia de código', imgs: seq('matrix', 1), more: true },
  { id: 'italiana', sec: 'tematicas', tags: 'italia italiana tarantela pizza napoles panderetas rojo blanco verde', name: 'Italiana', desc: 'Tarantela con panderetas', imgs: seq('italiana', 2), more: true },
  { id: 'feria-circo', sec: 'tematicas', tags: 'payasos mimos circo feria carpa', name: 'Feria/Circo',     desc: 'Payasos y carpa de feria', imgs: seq('feria-circo', 5), more: true },
  { id: 'mimos', sec: 'tematicas', tags: 'mimo circo blanco',       name: 'Mimos',           imgs: seq('mimos', 1), more: true },
  { id: 'vaqueros', sec: 'tematicas', tags: 'cowboy oeste western texas',    name: 'Vaqueros',        imgs: seq('vaqueros', 3), more: true },
  { id: 'venezia', sec: 'tematicas', tags: 'venecia mascaras italia',     name: 'Venezia',         imgs: ['assets/img/ig/venetian.jpg', 'assets/img/ig/venetian-2.jpg', 'assets/img/ig/venetian-3.jpg'], more: true },
  { id: 'catrinas', sec: 'tematicas', tags: 'muertos mexico calaveras',    name: 'Catrinas',        imgs: ['assets/img/catrinas.jpg', `${T}/catrinas/01.jpg`, `${T}/catrinas/02.jpg`], more: true },
  { id: 'playa', sec: 'tematicas', tags: 'verano mar arena',       name: 'Playa',           imgs: seq('playa', 1), more: true },
  { id: 'personaje-playa', sec: 'tematicas', tags: 'playa verano recibimiento', name: 'Personaje de playa', imgs: seq('personaje-playa', 1), more: true },
  { id: 'hawaii', sec: 'tematicas', tags: 'hula isla verano',      name: 'Hawaii',          imgs: seq('hawaii', 1), more: true },
  { id: 'marineros', sec: 'tematicas', tags: 'marinos barco nautico',   name: 'Marineros',       imgs: seq('marineros', 1), more: true },
  { id: 'otra', sec: 'tematicas', tags: 'personalizada medida idea',        name: 'Otra / por definir', imgs: ['assets/img/ig/troupe.jpg'] },
  /* ── Personajes de Bienvenida ── */
  { id: 'vegas-host', sec: 'bienvenida', tags: 'vegas casino host anfitriona plumas negro recibimiento entrada', name: 'Host de Viva las Vegas', desc: 'Anfitriona de entrada', imgs: [`${T}/vegas/05.jpg`, `${T}/vegas/06.jpg`, `${T}/vegas/07.jpg`, `${T}/vegas/08.jpg`], more: true },
  { id: 'vogue', sec: 'bienvenida', tags: 'vogue recibimiento bienvenida rosas flores blanco rojo jaula host entrada anfitriones lentejuelas', name: 'Vogue', desc: 'Recibimiento en blanco y rojo', imgs: [`${T}/vogue/12.jpg`, `${T}/vogue/10.jpg`, `${T}/vogue/11.jpg`, `${T}/vogue/01.jpg`, `${T}/vogue/04.jpg`, `${T}/vogue/02.jpg`, `${T}/vogue/03.jpg`, `${T}/vogue/05.jpg`, `${T}/vogue/06.jpg`, `${T}/vogue/07.jpg`, `${T}/vogue/08.jpg`, `${T}/vogue/09.jpg`], more: true },
  { id: 'corazon', sec: 'bienvenida', tags: 'amor san valentin recibimiento',     name: 'Personaje de corazón', imgs: seq('corazon', 1), more: true },
  { id: 'bienvenida', sec: 'bienvenida', tags: 'recibimiento host entrada hostess',  name: 'Personajes para bienvenida', imgs: seq('bienvenida', 3), more: true },
  /* ── Show LED ── */
  { id: 'led-show', sec: 'led', tags: 'led robots zancos luces trajes escenario', name: 'Show LED', desc: 'Trajes LED y robot de zancos', imgs: [`${T}/led-show/03.jpg`, `${T}/led-show/04.jpg`, { v: 'assets/video/led-show.mp4' }], more: true },
  { id: 'led-evento', sec: 'led', tags: 'led tambores percusion evento luces trajes', name: 'Show LED en evento', desc: 'Tambores LED en vivo', imgs: [`${T}/led-show/02.jpg`, `${T}/led-show/01.jpg`], more: true },
  { id: 'alas-led', sec: 'led', tags: 'alas angel luces',    name: 'Alas LED',        imgs: seq('alas-led', 4) },
  { id: 'robot-espejo', sec: 'led', tags: 'robot espejo futurista', name: 'Robot de espejos', imgs: [`${T}/robot-espejo/02.jpg`, `${T}/robot-espejo/01.jpg`, `${T}/robot-espejo/03.jpg`], more: true },
  /* ── Ritmo Dominicano ── */
  { id: 'carnaval', sec: 'dominicano', tags: 'diablos cojuelos lechones vegano',    name: 'Carnaval Dominicano', desc: 'Con diablos cojuelos y lechones', imgs: ['assets/img/ig/carnaval.jpg', `${T}/carnaval/04.jpg`, `${T}/carnaval/02.jpg`, `${T}/carnaval/03.jpg`, 'assets/img/ig/carnaval-2.jpg', `${T}/carnaval/01.jpg`], more: true },
  { id: 'zanqueros-rd', sec: 'dominicano', tags: 'zancos zanqueros bandera patria dominicana altura', name: 'Zancos dominicanos', desc: 'Con la bandera en alto', imgs: seq('zanqueros-rd', 1), more: true },
  { id: 'dominicana', sec: 'dominicano', tags: 'bandera republica dominicana merengue',  name: 'Dominicana',      imgs: [`${T}/dominicana/08.jpg`, `${T}/dominicana/01.jpg`, `${T}/dominicana/07.jpg`, `${T}/dominicana/06.jpg`, `${T}/dominicana/02.jpg`, `${T}/dominicana/05.jpg`, `${T}/dominicana/03.jpg`, `${T}/dominicana/04.jpg`] },
  { id: 'marchantas', sec: 'dominicano', tags: 'mercado tipico campo',  name: 'Marchantas',      imgs: seq('marchantas', 5), more: true },
  { id: 'pelota', sec: 'dominicano', tags: 'beisbol baseball deporte licey leones mascotas', name: 'Pelota dominicana', imgs: [`${T}/pelota/03.jpg`, ...seq('pelota', 2)], more: true },
  /* ── Navidad ──
     Ojo al clasificar: las ELFAS llevan peluca roja, mangas verdes y corse;
     las SRAS. CLAUS van de rojo con gorro de Santa. No es lo mismo. */
  { id: 'navidad', sec: 'navidad', tags: 'santa grinch galleta regalos diciembre navideno papa noel show completo elenco', name: 'Show completo de Navidad', desc: 'Santa, el Grinch, la galleta y los Regalos', imgs: [`${T}/navidad/12.jpg`, `${T}/navidad/09.jpg`, `${T}/navidad/10.jpg`, `${T}/navidad/11.jpg`], more: true },
  { id: 'santa-navidad', sec: 'navidad', tags: 'santa claus papa noel sra senora chicas navidad', name: 'Santa y la Sra. Claus', desc: 'El clásico que nunca falla', imgs: [`${T}/navidad/22.jpg`, `${T}/navidad/13.jpg`, `${T}/navidad/02.jpg`, `${T}/navidad/08.jpg`, `${T}/navidad/07.jpg`], more: true },
  { id: 'grinch-navidad', sec: 'navidad', tags: 'grinch galleta jengibre verde navidad', name: 'El Grinch y la galleta', desc: 'Los que se roban el show', imgs: [`${T}/navidad/11.jpg`, `${T}/navidad/01.jpg`], more: true },
  { id: 'chicas-navidad', sec: 'navidad', tags: 'regalos regalo cajas lazos peluca roja verde navidad chicas', name: 'Regalos', desc: 'Vestidas de regalo de Navidad', imgs: [`${T}/navidad/17.jpg`, `${T}/navidad/16.jpg`, `${T}/navidad/20.jpg`, `${T}/navidad/21.jpg`], more: true },
  { id: 'duendes-navidad', sec: 'navidad', tags: 'duendes elfos ayudantes santa taller rojo verde navidad', name: 'Duendes de Navidad', desc: 'Los ayudantes de Santa', imgs: [`${T}/navidad/14.jpg`], more: true },
  { id: 'baston-navidad', sec: 'navidad', tags: 'baston caramelo candy cane rojo blanco rayas navidad', name: 'Bastón de caramelo', desc: 'Rojo y blanco a rayas', imgs: [`${T}/navidad/18.jpg`], more: true },
  { id: 'dorado-navidad', sec: 'navidad', tags: 'dorado oro rojo elegante navidad gala', name: 'Navidad dorada', desc: 'Rojo y oro, para noches de gala', imgs: [`${T}/navidad/15.jpg`], more: true },
  { id: 'chef-navidad', sec: 'navidad', tags: 'chef cocineros churros churreros reposteria mesa dulce navidad', name: 'Chef Navidad', desc: 'Cocineros para la mesa dulce', imgs: [`${T}/navidad/19.jpg`], more: true },
  { id: 'soldados-navidad', sec: 'navidad', tags: 'soldados juguete cascanueces navidad desfile recibimiento', name: 'Soldados de juguete', desc: 'Cascanueces para recibir', imgs: [`${T}/navidad/03.jpg`, `${T}/navidad/04.jpg`], more: true },
  { id: 'zancos-navidad', sec: 'navidad', tags: 'zancos altos baston caramelo navidad desfile', name: 'Zancos navideños', desc: 'Bastones de caramelo en zancos', imgs: [`${T}/navidad/05.jpg`], more: true },
  { id: 'blanca-navidad', sec: 'navidad', tags: 'navidad blanca invierno nieve alas led plata', name: 'Blanca Navidad', desc: 'Invierno en blanco y plata', imgs: [...seq('blanca-navidad', 2), `${T}/navidad/06.jpg`], more: true },
];

/* las mismas secciones (y el mismo orden) que el catálogo impreso */
const SECCIONES = [
  { id: 'disco',      num: '01', name: 'Disco Ball',                color: '--silver',  deco: 'd-ball',    mov: 'disco', img: 'assets/img/deco/disco-ball.webp' },
  { id: 'tematicas',  num: '02', name: 'Temáticas',                 color: '--gold',    deco: 'd-feather', mov: 'flota', img: 'assets/img/deco/pluma.webp' },
  { id: 'bienvenida', num: '03', name: 'Personajes de Bienvenida',  color: '--magenta', deco: 'd-rosa',    mov: 'flota', img: 'assets/img/deco/rosa.webp' },
  { id: 'led',        num: '04', name: 'Show LED',                  color: '--cyan',    deco: 'd-bolt',    mov: 'late' },
  { id: 'dominicano', num: '05', name: 'Ritmo Dominicano',          color: '--red',     deco: 'd-mask',    mov: 'flota', img: 'assets/img/deco/tambora.webp' },
  { id: 'navidad',    num: '06', name: 'Navidad',                   color: '--green',   deco: 'd-snow',    mov: 'gira' },
];

/* En modo Navidad, esa seccion sube al principio del catalogo y los numeros
   se recalculan segun el orden que se ve. Fuera de temporada queda como
   siempre, asi que en julio no se descoloca. */
const seccionesEnOrden = () => {
  const navidenyo = document.documentElement.classList.contains('navidad');
  const lista = navidenyo
    ? [...SECCIONES].sort((a, b) => (b.id === 'navidad') - (a.id === 'navidad'))
    : SECCIONES;
  return lista.map((s, i) => ({ ...s, num: String(i + 1).padStart(2, '0') }));
};

/* Las 37 temáticas en una sola lista se leían de un tirón: nombre tras
   nombre sin aire. La sección se reparte ahora en familias, cada una con su
   subtítulo, para que se busque por tipo de fiesta y no leyendo la lista
   entera. Las secciones del catálogo impreso (01–06) no se tocan. */
const FAMILIAS = [
  { id: 'gala',     name: 'Glamour y gala',        temas: ['gold', 'shine-gold', 'vegas', 'gatsby', 'brigeston'] },
  { id: 'carnaval', name: 'Carnaval y plumas',     temas: ['brasil', 'brazil', 'samba', 'venezia', 'catrinas'] },
  { id: 'tropical', name: 'Tropical y playa',      temas: ['tropical', 'tropical-cuba', 'salsa', 'playa', 'personaje-playa', 'hawaii', 'marineros'] },
  { id: 'mundo',    name: 'Aventura y mundo',      temas: ['africa', 'safari', 'vaqueros', 'italiana'] },
  { id: 'decadas',  name: 'Décadas y retro',       temas: ['disco', 'anos-80', 'anos-90', 'neon', 'matrix'] },
  { id: 'oficios',  name: 'Oficios y personajes',  temas: ['ingenieros', 'cocineros-show', 'porristas', 'pilotos', 'cabezones', 'vaca-inflable'] },
  { id: 'fantasia', name: 'Fantasía y circo',      temas: ['hadas', 'astronauta', 'feria-circo', 'mimos'] },
  { id: 'medida',   name: 'A tu medida',           temas: ['otra'] },
];
/* Las familias son un reparto a mano: si mañana se añade una temática y se
   olvida meterla en una, cae aquí en vez de desaparecer del catálogo. */
const FAM_SECCION = 'tematicas';
const porFamilias = (deLaSeccion) => {
  const puestas = new Set(FAMILIAS.flatMap((f) => f.temas));
  const sueltas = deLaSeccion.filter((t) => !puestas.has(t.id));
  const grupos = FAMILIAS.map((f) => ({
    name: f.name,
    temas: f.temas.map((id) => deLaSeccion.find((t) => t.id === id)).filter(Boolean),
  }));
  if (sueltas.length) grupos.push({ name: 'Más temáticas', temas: sueltas });
  return grupos.filter((g) => g.temas.length);
};

const byId = (id) => SERVICES.find((s) => s.id === id);
const $ = (id) => document.getElementById(id);
/* swipe con el dedo para pasar fotos en los visores (teléfono) */
function conSwipe(el, siguiente, anterior) {
  let x0 = null, y0 = null;
  el.addEventListener('touchstart', (e) => {
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? siguiente : anterior)();
  }, { passive: true });
}
/* miniatura ligera (t-*.jpg) para tarjetas y mosaico; el archivo completo
   queda para visores, destacados y links de WhatsApp */
const thumb = (p) => typeof p === 'string' ? p.replace(/([^/]+)\.(jpg|png)$/i, 't-$1.jpg') : p;

/* ─── PRELOADER (solo index) ───
   Se quita apenas el documento está listo (no espera videos ni fotos),
   con un tope duro de 2s: la página nunca se queda "cargando". */
if ($('preloader')) {
  const fuera = () => $('preloader').classList.add('done');
  if (document.readyState !== 'loading') setTimeout(fuera, 450);
  else document.addEventListener('DOMContentLoaded', () => setTimeout(fuera, 450));
  setTimeout(fuera, 2000);
}

/* ─── SELECCIÓN (id -> cantidad), compartida entre páginas ─── */
let quote = {};
try { quote = JSON.parse(localStorage.getItem('cce-quote') || '{}'); } catch (_) { quote = {}; }
if (!quote || typeof quote !== 'object' || Array.isArray(quote)) quote = {};
Object.keys(quote).forEach((key) => {
  const [sid, tid] = key.split(':');
  const okService = !!byId(sid);
  const okTheme = !tid || THEMES.some((t) => t.id === tid);
  if (!okService || !okTheme || !Number.isInteger(quote[key]) || quote[key] < 1) delete quote[key];
});

/* Con las cookies y datos de sitios bloqueados (Safari estricto, Firefox
   estricto) setItem lanza y antes se llevaba por delante el cotizador
   entero: no se podia ni agregar ni mandar el WhatsApp. La seleccion
   vive en memoria igual; lo unico que se pierde es recordarla. */
function save() {
  try { localStorage.setItem('cce-quote', JSON.stringify(quote)); } catch (_) {}
}
function totalItems() { return Object.keys(quote).length; }

/* notas específicas por elemento ("quiero el cabezón de Bad Bunny", etc.) */
let quoteNotes = {};
try { quoteNotes = JSON.parse(localStorage.getItem('cce-notes') || '{}'); } catch (_) { quoteNotes = {}; }
if (!quoteNotes || typeof quoteNotes !== 'object' || Array.isArray(quoteNotes)) quoteNotes = {};
Object.keys(quoteNotes).forEach((k) => { if (!quote[k]) delete quoteNotes[k]; });
function saveNotes() {
  try { localStorage.setItem('cce-notes', JSON.stringify(quoteNotes)); } catch (_) {}
}

/* ─── COTIZADOR (solo cotiza.html) ─── */
const servGrid = $('servGrid');
if (servGrid) {
  const cartCount = $('cartCount');
  const cartItems = $('cartItems');
  const cartDrawer = $('cartDrawer');
  const cartOverlay = $('cartOverlay');
  const toast = $('toast');
  let toastTimer;
  let lastFocus = null;

  /* extras (todo lo que no es la Hora Loca temática) */
  servGrid.innerHTML = SERVICES.filter((s) => !s.themed).map((s) => `
    <button class="serv" data-id="${s.id}" type="button" aria-pressed="false">
      <span class="serv-check"><svg class="icon"><use href="#i-check"/></svg></span>
      <span class="serv-img"><img src="${thumb(s.img)}" alt="" loading="lazy" style="object-position:${s.pos}"></span>
      <span class="serv-body">
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <span class="serv-state state-off"><svg class="icon"><use href="#i-plus"/></svg> Agregar</span>
        <span class="serv-state state-on" hidden><svg class="icon"><use href="#i-check"/></svg> Agregado</span>
      </span>
    </button>
  `).join('');

  /* temáticas agrupadas igual que el catálogo: cada sección con su título.
     La tarjeta NO es un botón (no se pueden anidar): la foto abre el visor
     y el botón "Agregar" de abajo la mete en la cotización de un solo toque. */
  const tarjeta = (t) => `
    <article class="pk" data-key="hora-loca:${t.id}" data-sec="${t.sec || ''}" data-buscar="${(t.name + ' ' + (t.desc || '') + ' ' + (t.tags || '')).toLowerCase()}">
      <button class="pk-ver" type="button" aria-label="Ver las fotos de ${t.name}">
        <img class="pk-img on" src="${thumb(t.imgs[0])}" alt="" loading="lazy">
        ${t.imgs.length > 1 ? `<span class="pk-count">${t.imgs.length} fotos</span>` : ''}
        <span class="pk-name">${t.name}${t.desc ? `<small>${t.desc}</small>` : ''}</span>
      </button>
      <button class="pk-add" type="button" aria-pressed="false" aria-label="Agregar ${t.name} a mi cotización">
        <span class="pk-add-off"><svg class="icon"><use href="#i-plus"/></svg>Agregar</span>
        <span class="pk-add-on"><svg class="icon"><use href="#i-check"/></svg>Agregado</span>
      </button>
    </article>`;

  $('themePick').innerHTML = seccionesEnOrden().map((s) => {
    const suyas = THEMES.filter((t) => t.sec === s.id);
    if (!suyas.length) return '';
    /* adorno de la sección: el motivo grande a los lados (donde queda sitio
       cuando la sección tiene pocas temáticas) más destellos parpadeando */
    /* si la sección trae foto (la bola de disco), se usa esa; si no, el dibujo */
    const motivo = (n) => s.img
      ? `<img class="deco deco-img deco-${n} mov-${s.mov}" src="${s.img}" alt="" loading="lazy">`
      : `<svg class="deco deco-${n} mov-${s.mov}"><use href="#${s.deco}"/></svg>`;
    const deco = `
      <div class="pk-deco" aria-hidden="true">
        <i class="deco-glow"></i>
        ${motivo(1)}${motivo(2)}${motivo(3)}
        ${[1, 2, 3, 4, 5].map((i) => `<svg class="deco deco-s deco-s${i}"><use href="#d-sparkle"/></svg>`).join('')}
      </div>`;
    return `
      <section class="pk-group" data-sec="${s.id}" style="--sc:var(${s.color})">
        ${deco}
        <h3 class="pk-sec">
          ${s.img
            ? `<img class="pk-sec-ico pk-sec-foto" src="${s.img}" alt="" loading="lazy">`
            : `<svg class="pk-sec-ico"><use href="#${s.deco}"/></svg>`}
          <span class="pk-sec-n">${s.num}</span>${s.name}
          <small>${suyas.length} ${suyas.length === 1 ? 'temática' : 'temáticas'}</small>
        </h3>
        ${s.id === FAM_SECCION
          ? porFamilias(suyas).map((g) => `
            <div class="pk-fam">
              <h4 class="pk-fam-t">${g.name}<small>${g.temas.length}</small></h4>
              <div class="theme-pick">${g.temas.map(tarjeta).join('')}</div>
            </div>`).join('')
          : `<div class="theme-pick">${suyas.map(tarjeta).join('')}</div>`}
      </section>`;
  }).join('');

  /* ─── BUSCADOR TIPO CATÁLOGO: escribe o filtra por estilo ─── */
  const buscar = $('temaBuscar');
  const cats = $('temaCats');
  const vacio = $('temaVacio');
  const contador = $('temaN');
  let catActiva = '';
  /* sin tildes ni mayúsculas: "neon" encuentra "Neón" */
  const limpia = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  function filtrar() {
    const q = limpia(buscar.value.trim());
    const palabras = q ? q.split(/\s+/) : [];
    let visibles = 0;
    document.querySelectorAll('#themePick .pk').forEach((card) => {
      const texto = limpia(card.dataset.buscar || '');
      const okCat = !catActiva || card.dataset.sec === catActiva;
      const okQ = palabras.every((p) => texto.includes(p));
      const ok = okCat && okQ;
      card.hidden = !ok;
      if (ok) visibles++;
    });
    /* una familia, y luego una sección entera, desaparecen si ninguna de sus
       temáticas encaja con lo que se busca */
    document.querySelectorAll('#themePick .pk-fam').forEach((f) => {
      f.hidden = !f.querySelector('.pk:not([hidden])');
    });
    document.querySelectorAll('#themePick .pk-group').forEach((g) => {
      g.hidden = !g.querySelector('.pk:not([hidden])');
    });
    /* los titulos decian "37 tematicas" aunque solo quedaran dos a la vista,
       y contradecian al contador del buscador */
    const cuenta = (caja) => caja.querySelectorAll('.pk:not([hidden])').length;
    document.querySelectorAll('#themePick .pk-sec small').forEach((sm) => {
      const n = cuenta(sm.closest('.pk-group'));
      sm.textContent = `${n} ${n === 1 ? 'tem\u00e1tica' : 'tem\u00e1ticas'}`;
    });
    document.querySelectorAll('#themePick .pk-fam-t small').forEach((sm) => {
      sm.textContent = String(cuenta(sm.closest('.pk-fam')));
    });
    vacio.hidden = visibles > 0;
    contador.textContent = visibles === THEMES.length
      ? `${THEMES.length} temáticas disponibles`
      : `${visibles} ${visibles === 1 ? 'temática' : 'temáticas'}`;
    $('temaLimpiar').hidden = !buscar.value;
  }

  buscar.addEventListener('input', filtrar);
  $('temaLimpiar').addEventListener('click', () => { buscar.value = ''; buscar.focus(); filtrar(); });
  cats.addEventListener('click', (e) => {
    const b = e.target.closest('.bcat');
    if (!b) return;
    catActiva = b.dataset.cat;
    cats.querySelectorAll('.bcat').forEach((x) => {
      x.classList.toggle('on', x === b);
      x.setAttribute('aria-pressed', String(x === b));   // el lector de pantalla tambien
    });
    filtrar();
  });
  filtrar();

  /* slideshow: las tarjetas con varias fotos rotan estando a la vista */
  /* En el telefono las fotos cambiaban cada segundo en 7 tarjetas a la vez:
     el catalogo entero parpadeaba mientras se intentaba leer un nombre, y
     descargaba ~3 MB por minuto. Ahi la portada se queda quieta y el resto
     de fotos se ven al abrir la tematica. */
  const MOVIL = matchMedia('(max-width:700px)').matches;
  if (!MOVIL && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const rotating = [];
    const rotObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const r = rotating.find((x) => x.card === en.target);
        if (!r) return;
        r.visible = en.isIntersecting;
        const v = r.stage.querySelector('video.pk-img.on');
        if (v) { if (en.isIntersecting) v.play().catch(() => {}); else v.pause(); }
      });
    }, { threshold: 0.25 });
    document.querySelectorAll('#themePick .pk').forEach((card, i) => {
      const t = THEMES.find((x) => `hora-loca:${x.id}` === card.dataset.key);
      if (!t || t.imgs.length < 2) return;
      // las fotos viven dentro del botón .pk-ver, no en la tarjeta
      const r = { card, stage: card.querySelector('.pk-ver'), imgs: t.imgs, idx: 0, visible: false, busy: false, next: (i % 7) * 620 };
      rotating.push(r);
      rotObs.observe(card);
    });
    const STEP = 3400;      // ms que se ve cada foto
    const STEP_VIDEO = 6500; // los clips en loop se quedan más tiempo
    setInterval(() => {
      if (document.hidden) return;
      const now = performance.now();
      rotating.forEach((r) => {
        if (!r.visible || r.busy || r.card.hidden || now < r.next) return;
        if (r.card.matches(':hover, :focus')) return; // pausa mientras se mira
        r.busy = true;
        r.idx = (r.idx + 1) % r.imgs.length;
        const item = r.imgs[r.idx];
        const isVideo = typeof item === 'object';
        const layer = document.createElement(isVideo ? 'video' : 'img');
        layer.className = 'pk-img';
        const done = () => { r.busy = false; r.next = performance.now() + (isVideo ? STEP_VIDEO : STEP); };
        const show = () => {
          r.stage.insertBefore(layer, r.stage.querySelector('.pk-name'));
          requestAnimationFrame(() => requestAnimationFrame(() => {
            const old = [...r.stage.querySelectorAll('.pk-img.on')];
            layer.classList.add('on');
            old.forEach((l) => l.classList.remove('on'));
            setTimeout(() => { old.forEach((l) => l.remove()); done(); }, 950);
          }));
        };
        if (isVideo) {
          layer.muted = true; layer.loop = true; layer.playsInline = true; layer.preload = 'auto';
          // al DOM desde ya (invisible con opacity 0): un <video> suelto sin
          // referencias puede ser recolectado y sus eventos jamás disparan
          r.stage.insertBefore(layer, r.stage.querySelector('.pk-name'));
          const guard = setTimeout(() => {
            if (layer.oncanplay) { layer.oncanplay = null; layer.remove(); done(); }
          }, 6000);
          layer.onerror = () => { clearTimeout(guard); layer.oncanplay = null; layer.remove(); done(); };
          layer.oncanplay = () => {
            clearTimeout(guard);
            layer.oncanplay = null;
            layer.play().catch(() => {});
            show();
          };
          layer.src = item.v;
        } else {
          layer.alt = '';
          layer.onerror = done;
          layer.onload = show;
          layer.src = thumb(item);
        }
      });
    }, 350);
  }

  /* claves del carrito: "servicio" o "servicio:tematica" */
  const parseKey = (key) => {
    const [sid, tid] = key.split(':');
    return { sid, tid, service: byId(sid), theme: THEMES.find((t) => t.id === tid) || null };
  };
  /* la temática ES la hora loca: un solo nombre, sin servicio aparte */
  const keyName = (key) => {
    const { service, theme } = parseKey(key);
    if (!theme) return service.name;
    return theme.id === 'otra' ? 'Hora Loca (temática por definir)' : `Hora Loca ${theme.name}`;
  };
  const keyImg = (key) => {
    const { service, theme } = parseKey(key);
    return (theme && theme.imgs[0]) || service.img;
  };

  function showToast(msg, ms = 2100) {
    $('toastMsg').textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), ms);
  }

  function syncUI() {
    const keys = Object.keys(quote);
    cartCount.textContent = keys.length;
    cartCount.classList.toggle('on', keys.length > 0);

    document.querySelectorAll('.serv').forEach((card) => {
      const sid = card.dataset.id;
      const mine = keys.filter((k) => parseKey(k).sid === sid);
      const on = mine.length > 0;
      card.classList.toggle('on', on);
      card.setAttribute('aria-pressed', on);
      card.querySelector('.state-off').hidden = on;
      const stateOn = card.querySelector('.state-on');
      stateOn.hidden = !on;
      if (on) {
        stateOn.innerHTML = `<svg class="icon"><use href="#i-check"/></svg> Agregado${mine.length > 1 ? ` ×${mine.length}` : ''}`;
      }
    });
    document.querySelectorAll('.pk').forEach((p) => {
      const on = !!quote[p.dataset.key];
      p.classList.toggle('on', on);
      const add = p.querySelector('.pk-add');
      if (add) {
        add.setAttribute('aria-pressed', on);
        add.setAttribute('aria-label', `${on ? 'Quitar' : 'Agregar'} ${p.querySelector('.pk-name').firstChild.textContent.trim()}`);
      }
    });

    $('quoteHint').innerHTML = keys.length === 0
      ? 'Selecciona los elementos que quieras incluir'
      : `<strong>${keys.length}</strong> ${keys.length === 1 ? 'elemento seleccionado' : 'elementos seleccionados'}`;

    /* botón flotante: aparece con la primera selección y siempre queda a mano */
    if ($('selFloat')) {
      $('selFloat').hidden = keys.length === 0;
      $('selFloatN').textContent = keys.length;
    }

    if (!keys.length) {
      cartItems.innerHTML = `
        <div class="cart-empty">
          <svg class="icon"><use href="#i-cart"/></svg>
          Aún no has seleccionado nada.<br>Elige los elementos de tu show.
        </div>`;
      return;
    }
    cartItems.innerHTML = keys.map((key) => `
      <div class="cart-item">
        <div class="cart-item-row">
          <img class="cart-item-thumb" src="${thumb(keyImg(key))}" alt="">
          <div class="cart-item-info"><strong>${keyName(key)}</strong></div>
          <div class="cart-qty">
            <button data-dec="${key}" aria-label="Quitar uno"><svg class="icon"><use href="#i-minus"/></svg></button>
            <span>${quote[key]}</span>
            <button data-inc="${key}" aria-label="Agregar uno"><svg class="icon"><use href="#i-plus"/></svg></button>
          </div>
          <button class="cart-item-del" data-del="${key}" aria-label="Eliminar"><svg class="icon"><use href="#i-trash"/></svg></button>
        </div>
        <details class="cart-item-mas"${(quoteNotes[key] || '').trim() ? ' open' : ''}>
          <summary>Añadir una nota</summary>
          <input class="cart-item-note" data-note="${key}" aria-label="Nota para ${keyName(key)}" placeholder="Ej. quiero el cabezón de Karol G" value="${(quoteNotes[key] || '').replace(/"/g, '&quot;')}">
        </details>
      </div>`).join('');
  }

  function addKey(key) {
    quote[key] = (quote[key] || 0) + 1;
    cartCount.classList.remove('bump');
    void cartCount.offsetWidth;
    cartCount.classList.add('bump');
    showToast(`${keyName(key)} agregado`);
    save();
    syncUI();
  }
  function removeKey(key) {
    delete quote[key];
    showToast(`${keyName(key)} quitado`);
    save();
    syncUI();
  }

  /* tocar una temática abre su visor con las fotos en grande */
  const tv = $('tv');
  let tvTheme = null, tvIdx = 0;
  const tvItems = () => tvTheme.imgs;
  function tvShow() {
    const item = tvItems()[tvIdx];
    const esVideo = typeof item === 'object';
    $('tvImg').hidden = esVideo;
    $('tvVid').hidden = !esVideo;
    if (esVideo) {
      $('tvVid').src = item.v;
      $('tvVid').play().catch(() => {});
    } else {
      $('tvVid').pause();
      $('tvImg').src = item; // tamaño completo, no miniatura
    }
    $('tvName').textContent = tvTheme.name + (tvTheme.desc ? ` — ${tvTheme.desc}` : '');
    $('tvDots').innerHTML = tvItems().map((_, i) => `<i class="${i === tvIdx ? 'on' : ''}"></i>`).join('');
    const nav = tvItems().length > 1;
    $('tvPrev').hidden = !nav;
    $('tvNext').hidden = !nav;
    tvPintaBoton();
  }
  function tvPintaBoton() {
    const on = !!quote[`hora-loca:${tvTheme.id}`];
    $('tvAdd').textContent = on ? 'Quitar de mi cotización' : 'Agregar a mi cotización';
    $('tvAdd').classList.toggle('quitar', on);
  }
  function tvOpen(id) {
    tvTheme = THEMES.find((t) => t.id === id);
    if (!tvTheme) return;
    tvIdx = 0;
    tv.hidden = false;
    document.body.style.overflow = 'hidden';
    tvShow();
    $('tvClose').focus();
  }
  function tvCierra() {
    tv.hidden = true;
    $('tvVid').pause();
    document.body.style.overflow = '';
  }
  $('themePick').addEventListener('click', (e) => {
    const tarjeta = e.target.closest('.pk');
    if (!tarjeta) return;
    const key = tarjeta.dataset.key;
    /* un solo toque: el botón agrega o quita sin abrir nada */
    if (e.target.closest('.pk-add')) {
      if (quote[key]) removeKey(key); else addKey(key);
      return;
    }
    tvOpen(key.split(':')[1]);
  });
  $('tvClose').addEventListener('click', tvCierra);
  $('tvPrev').addEventListener('click', () => { tvIdx = (tvIdx - 1 + tvItems().length) % tvItems().length; tvShow(); });
  $('tvNext').addEventListener('click', () => { tvIdx = (tvIdx + 1) % tvItems().length; tvShow(); });
  tv.addEventListener('click', (e) => { if (e.target === tv || e.target.classList.contains('tv-stage')) tvCierra(); });
  $('tvAdd').addEventListener('click', () => {
    const key = `hora-loca:${tvTheme.id}`;
    if (quote[key]) { removeKey(key); tvPintaBoton(); }
    else { addKey(key); tvCierra(); }
  });
  document.addEventListener('keydown', (e) => {
    if (tv.hidden) return;
    if (e.key === 'Escape') tvCierra();
    if (e.key === 'ArrowLeft') $('tvPrev').click();
    if (e.key === 'ArrowRight') $('tvNext').click();
  });
  conSwipe(tv, () => $('tvNext').click(), () => $('tvPrev').click());

  /* panel: foco, inert y apertura */
  const background = () => [
    $('nav'),
    ...document.querySelectorAll('body > .strip, body > main, body > section, body > footer, body > .sel-float'),
  ];
  cartDrawer.inert = true; // cerrado al cargar: fuera del orden de tabulación
  function openCart() {
    lastFocus = document.activeElement;
    cartDrawer.inert = false;
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    background().forEach((el) => { el.inert = true; });
    $('cartBtn').setAttribute('aria-expanded', 'true');
    $('cartClose').focus();
  }
  function closeCart() {
    cartDrawer.inert = true;
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
    background().forEach((el) => { el.inert = false; });
    $('cartBtn').setAttribute('aria-expanded', 'false');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  document.addEventListener('click', (ev) => {
    const card = ev.target.closest('.serv');
    if (card) {
      const s = byId(card.dataset.id);
      if (quote[s.id]) removeKey(s.id); else addKey(s.id);
      return;
    }

    const btn = ev.target.closest('[data-inc],[data-dec],[data-del]');
    if (!btn) return;
    if (btn.dataset.inc) {
      // actualizar solo la cantidad, sin re-render (conserva el foco del teclado)
      quote[btn.dataset.inc]++;
      btn.closest('.cart-qty').querySelector('span').textContent = quote[btn.dataset.inc];
      save();
      return;
    }
    if (btn.dataset.dec) {
      const key = btn.dataset.dec;
      quote[key]--;
      if (quote[key] >= 1) {
        btn.closest('.cart-qty').querySelector('span').textContent = quote[key];
        save();
        return;
      }
      delete quote[key];
    }
    if (btn.dataset.del) { delete quote[btn.dataset.del]; delete quoteNotes[btn.dataset.del]; saveNotes(); }
    save();
    syncUI();
    // el botón enfocado fue destruido por el re-render: devolver el foco al panel
    if (cartDrawer.classList.contains('open')) {
      (cartItems.querySelector('button') || $('cartClose')).focus();
    }
  });

  /* guardar la nota específica de cada elemento mientras se escribe */
  cartItems.addEventListener('input', (e) => {
    const inp = e.target.closest('.cart-item-note');
    if (!inp) return;
    const v = inp.value.trim();
    if (v) quoteNotes[inp.dataset.note] = v;
    else delete quoteNotes[inp.dataset.note];
    saveNotes();
  });

  $('cartBtn').addEventListener('click', openCart);
  if ($('selFloat')) $('selFloat').addEventListener('click', openCart);
  $('quoteReview').addEventListener('click', () => {
    if (!Object.keys(quote).length) { showToast('Selecciona al menos un elemento'); return; }
    openCart();
  });
  $('cartClose').addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });

  /* ordenar: valida, crea el ticket y abre WhatsApp con fotos */
  $('cartOrder').addEventListener('click', () => {
    const keys = Object.keys(quote);
    if (!keys.length) { showToast('Selecciona al menos un elemento'); return; }

    const name = $('qName').value.trim();
    const phone = $('qPhone').value.replace(/[^\d+]/g, '');
    $('qName').classList.toggle('invalid', !name);
    $('qPhone').classList.toggle('invalid', phone.length < 8);
    if (!name) { showToast('Escribe tu nombre'); $('qName').focus(); return; }
    if (phone.length < 8) { showToast('Escribe un teléfono válido'); $('qPhone').focus(); return; }

    const date = $('qDate').value.trim();
    const place = $('qPlace').value.trim();
    const items = keys.map((key) => ({
      id: key,
      name: keyName(key),
      qty: quote[key],
      img: keyImg(key),
      note: (quoteNotes[key] || '').trim(),
    }));

    // ticket para el panel administrativo
    const ticket = {
      // aleatorio (no sale del reloj) para que no se pueda adivinar el de otra
      // persona. 10 caracteres de base32 Crockford: cabe en el CHECK de la
      // columna (^[A-Za-z0-9_-]{3,24}$). 256 % 32 === 0, así que no hay sesgo.
      id: Array.from(crypto.getRandomValues(new Uint8Array(10)),
        (b) => '0123456789ABCDEFGHJKMNPQRSTVWXYZ'[b % 32]).join(''),
      ts: new Date().toISOString(),
      name, phone,
      type: eventType || 'Por definir',
      date: date || 'Por definir',
      place: place || 'Por definir',
      items,
      status: 'nueva',
    };
    try {
      const all = JSON.parse(localStorage.getItem('cce-tickets') || '[]');
      all.unshift(ticket);
      localStorage.setItem('cce-tickets', JSON.stringify(all));
    } catch (_) { /* almacenamiento lleno o bloqueado: el WhatsApp sale igual */ }

    // si Supabase está configurado, el ticket también viaja a la nube
    const SB = window.CCE_SUPABASE || {};
    if (SB.url && SB.key) {
      fetch(`${SB.url}/rest/v1/tickets`, {
        method: 'POST',
        keepalive: true, // sobrevive a la navegación a WhatsApp (in-app browsers)
        headers: {
          apikey: SB.key,
          Authorization: `Bearer ${SB.key}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(ticket),
      }).then((r) => {
        if (!r.ok) throw new Error('insert tickets ' + r.status);
      }).catch((err) => {
        // no se descarta en silencio: el WhatsApp ya lleva todos los datos,
        // pero el cliente debe saber que no quedó registrada en el sistema
        console.error('No se pudo guardar la cotización en Supabase:', err);
        showToast('No pudimos registrar tu cotización en línea. Tu mensaje de WhatsApp lleva todos los datos.', 7000);
      });
    }

    /* El mensaje viaja DENTRO de la direccion de wa.me, y WhatsApp lo corta
       sin avisar cuando se pasa de largo. Con el catalogo entero elegido
       (70 elementos) el texto llegaba a 7.400 caracteres: a Carolina le
       entraba una cotizacion partida por la mitad y nadie se enteraba.
       Se arma en tres escalones y se manda el mas completo que quepa. */
    const TOPE = 1800;
    const cabecera = [
      `*COTIZACIÓN #${ticket.id}* — CC Entertainment`,
      '',
      `*Nombre:* ${name}`,
      `*WhatsApp:* ${phone}`,
      `*Tipo de evento:* ${ticket.type}`,
      `*Lugar:* ${ticket.place}`,
      `*Fecha:* ${ticket.date}`,
      '',
      '*Mi selección:*',
    ];
    const arma = (lineas, aviso) => [
      ...cabecera, ...lineas,
      ...(aviso ? ['', aviso] : []),
      '', 'Enviado desde la página web.',
    ].join('\n');

    const titulo = (it, i) => `${i + 1}) ${it.name}${it.qty > 1 ? ` ×${it.qty}` : ''}`;
    const conFoto = items.map((it, i) => [
      titulo(it, i),
      ...(it.note ? [`   Detalle: ${it.note}`] : []),
      `   Foto: ${new URL(it.img, document.baseURI).href}`,
    ].join('\n'));
    const sinFoto = items.map((it, i) => [
      titulo(it, i),
      ...(it.note ? [`   Detalle: ${it.note}`] : []),
    ].join('\n'));

    let msg = arma(conFoto);                                 // 1) con las fotos
    if (msg.length > TOPE) msg = arma(sinFoto);              // 2) solo los nombres
    if (msg.length > TOPE) {                                 // 3) los que quepan
      let n = sinFoto.length;
      while (n > 1 && arma(sinFoto.slice(0, n),
        `...y ${sinFoto.length - n} más. La selección completa está en el ticket #${ticket.id}.`).length > TOPE) n--;
      msg = arma(sinFoto.slice(0, n),
        `...y ${sinFoto.length - n} más. La selección completa está en el ticket #${ticket.id}.`);
    }
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

    // en in-app browsers (Instagram/Facebook) window.open devuelve null.
    // Sin 'noopener' en las opciones: con él window.open SIEMPRE devuelve
    // null y la pestaña actual navegaba también a WhatsApp. Se corta el
    // vínculo con opener a mano.
    const win = window.open(url, '_blank');
    if (win) {
      try { win.opener = null; } catch (_) {}
      // WhatsApp se abrió aparte y esta página se queda: ya se puede limpiar
      quote = {};
      quoteNotes = {};
      saveNotes();
      save();
      syncUI();
      closeCart();
      showToast(`Ticket #${ticket.id} creado`);
    } else {
      // navegador de Instagram: la página se va a WhatsApp. Antes se vaciaba
      // la selección ANTES de irse, y quien volvía con "atrás" se encontraba
      // el carrito vacío después de elegir doce cosas. Se deja como está.
      location.href = url;
    }
  });

  /* chips de tipo de evento (selección única) */
  let eventType = '';
  $('qType').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-type]');
    if (!b) return;
    const on = !b.classList.contains('on');
    $('qType').querySelectorAll('button').forEach((x) => x.classList.remove('on'));
    b.classList.toggle('on', on);
    eventType = on ? b.dataset.type : '';
  });

  syncUI();
}

/* ─── NAVBAR ─── */
const nav = $('nav');
const navLinks = $('navLinks');
const navBurger = $('navBurger');
if (!document.body.classList.contains('page-cotiza')) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}
navBurger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navBurger.classList.toggle('open', open);
  navBurger.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navBurger.classList.remove('open');
  navBurger.setAttribute('aria-expanded', 'false');
}));

/* link activo según sección visible (solo index) */
const linkFor = {};
navLinks.querySelectorAll('a[href^="#"]').forEach((a) => { linkFor[a.getAttribute('href').slice(1)] = a; });
document.querySelectorAll('section[id], footer[id]').forEach((s) => {
  new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting && linkFor[en.target.id]) {
        navLinks.querySelectorAll('a').forEach((a) => a.classList.remove('active'));
        linkFor[en.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' }).observe(s);
});

/* ─── REVEAL ON SCROLL ─── */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      revealObs.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

/* ─── CONTADORES ─── */
const statObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    statObs.unobserve(el);
    const target = +el.dataset.count;
    const dur = 1500;
    const t0 = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach((el) => statObs.observe(el));

/* ─── MOSAICO VIVO (temáticas, solo index): todo el contenido de IG rotando ─── */
const mosaic = $('mosaic');
if (mosaic) {
  const POOL = [
    'assets/img/ig/gold-duo.jpg', 'assets/img/ig/gold-zanqueros.jpg', 'assets/img/ig/gold-show.jpg',
    'assets/img/ig/gold-discoball.jpg', 'assets/img/ig/troupe.jpg', 'assets/img/ig/mirror-duo.jpg',
    'assets/img/ig/mirror-arch.jpg', 'assets/img/ig/led-tron.jpg', 'assets/img/ig/led-floor.jpg',
    'assets/img/ig/carnaval.jpg', 'assets/img/ig/carnaval-2.jpg', 'assets/img/ig/cabezon.jpg',
    'assets/img/ig/badbunny.jpg', 'assets/img/ig/tropical.jpg', 'assets/img/ig/tropical-sunset.jpg',
    'assets/img/ig/vegas-hd.jpg', 'assets/img/ig/white-dancers.jpg', 'assets/img/ig/venetian.jpg',
    'assets/img/ig/venetian-2.jpg', 'assets/img/ig/coreografia.jpg', 'assets/img/ig/zancos-color.jpg',
    'assets/img/rojo.jpg', 'assets/img/catrinas.jpg',
    /* los de /min/ son los mismos clips a 480x854: el recuadro mide 164x186,
       asi que bajar los originales era pagar 7,3 MB para pintar una estampilla */
    { v: 'assets/video/min/finale.mp4' }, { v: 'assets/video/min/rojo.mp4' },
    { v: 'assets/video/min/tambora.mp4' }, { v: 'assets/video/min/brazil.mp4' },
  ];
  const TILES = 6;
  const showing = new Array(TILES).fill(-1);
  const pickFree = () => {
    let i;
    do { i = Math.floor(Math.random() * POOL.length); } while (showing.includes(i));
    return i;
  };
  const makeLayer = (idx) => {
    const item = POOL[idx];
    let el;
    if (typeof item === 'object') {
      el = document.createElement('video');
      /* el poster ya existe al lado del clip (finale.jpg, rojo.jpg, tambora.jpg):
         sin el, el recuadro se quedaba negro hasta que cargaba el video */
      el.poster = item.v.replace('/min/', '/').replace(/\.mp4$/, '.jpg');
      el.src = item.v; el.muted = true; el.loop = true; el.autoplay = true; el.playsInline = true;
      el.play().catch(() => {});
    } else {
      el = document.createElement('img');
      el.loading = 'lazy'; el.decoding = 'async';
      el.src = thumb(item); el.alt = '';
    }
    el.className = 'm-layer';
    return el;
  };

  mosaic.innerHTML = '';
  const brazilIdx = POOL.findIndex((p) => typeof p === 'object' && p.v.includes('brazil'));
  const pickFotoLibre = () => {
    let i;
    do { i = Math.floor(Math.random() * POOL.length); } while (showing.includes(i) || typeof POOL[i] === 'object');
    return i;
  };
  // al cargar, solo fotos ligeras: los videos entran cuando el mosaico se ve
  for (let t = 0; t < TILES; t++) {
    const tile = document.createElement('div');
    tile.className = 'm-tile';
    const idx = pickFotoLibre();
    showing[t] = idx;
    const layer = makeLayer(idx);
    layer.classList.add('on');
    tile.appendChild(layer);
    mosaic.appendChild(tile);
  }

  let mosaicVisible = true;
  let brazilPuesto = false;
  new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      mosaicVisible = en.isIntersecting;
      // el video de Brazil abre la sección: entra al primer cuadro
      // la primera vez que el mosaico aparece en pantalla
      if (en.isIntersecting && !brazilPuesto && brazilIdx >= 0) {
        brazilPuesto = true;
        const tile = mosaic.children[0];
        showing[0] = brazilIdx;
        const fresh = makeLayer(brazilIdx);
        tile.appendChild(fresh);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          fresh.classList.add('on');
          const old = tile.querySelector('.m-layer.on');
          if (old && old !== fresh) old.classList.remove('on');
          setTimeout(() => { [...tile.querySelectorAll('.m-layer:not(.on)')].forEach((l) => l.remove()); }, 1000);
        }));
      }
    });
  }, { threshold: 0.05 }).observe(mosaic);

  let turn = 0;
  setInterval(() => {
    if (!mosaicVisible || document.hidden) return;
    const t = turn % TILES; // rota por turnos para que todas cambien parejo
    turn++;
    const tile = mosaic.children[t];
    const idx = pickFree();
    showing[t] = idx;
    const fresh = makeLayer(idx);
    tile.appendChild(fresh);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fresh.classList.add('on');
      const old = tile.querySelector('.m-layer.on');
      if (old && old !== fresh) old.classList.remove('on');
      setTimeout(() => {
        [...tile.querySelectorAll('.m-layer:not(.on)')].forEach((l) => l.remove());
      }, 1000);
    }));
  }, 2600);
}

/* ─── VISOR DE PAQUETES DESTACADOS (solo index) ─── */
const lb = $('lb');
if (lb && document.querySelector('.feat-cover')) {
  const PACKS = {
    ...(window.PACKS_EXTRA || {}),
    dorado: { name: 'Gold', imgs: ['assets/img/destacado/dorado-4.jpg', 'assets/img/destacado/dorado-2.jpg', 'assets/img/destacado/dorado-3.jpg', 'assets/img/destacado/dorado-1.jpg', 'assets/img/tematicas/dorado/01.jpg', 'assets/img/tematicas/dorado/02.jpg', 'assets/img/tematicas/dorado/03.jpg'] },
    plata:  { name: 'Disco Ball', imgs: ['assets/img/tematicas/espejos/main.jpg', 'assets/img/tematicas/espejos/09.jpg', 'assets/img/tematicas/espejos/10.jpg', 'assets/img/tematicas/espejos/11.jpg', 'assets/img/destacado/plata-4.jpg', 'assets/img/destacado/plata-1.jpg', 'assets/img/destacado/plata-2.jpg', 'assets/img/destacado/plata-3.jpg', 'assets/img/tematicas/espejos/01.jpg', 'assets/img/tematicas/espejos/02.jpg', 'assets/img/tematicas/espejos/03.jpg', 'assets/img/tematicas/espejos/04.jpg', 'assets/img/tematicas/espejos/05.jpg', 'assets/img/tematicas/espejos/06.jpg', 'assets/img/tematicas/espejos/07.jpg', 'assets/img/tematicas/espejos/08.jpg'] },
    brasil: { name: 'Brazil Blanco con Plateado', imgs: ['assets/img/tematicas/brasil-plata/grupo.jpg', 'assets/img/tematicas/brasil-plata/01.jpg', 'assets/img/tematicas/brasil-plata/02.jpg', 'assets/img/tematicas/brasil-plata/03.jpg', 'assets/img/destacado/brasil-1.jpg'] },
    cabezones: { name: 'Cabezones', imgs: ['assets/img/promo/artistas.jpg', 'assets/img/tematicas/cabezones/03.jpg', 'assets/img/tematicas/cabezones/01.jpg', 'assets/img/tematicas/cabezones/02.jpg', 'assets/img/tematicas/cabezones/main.jpg'] },
  };
  let pack = null, idx = 0;

  function lbShow() {
    $('lbImg').src = pack.imgs[idx];
    $('lbName').textContent = pack.name;
    $('lbDots').innerHTML = pack.imgs.map((_, i) => `<i class="${i === idx ? 'on' : ''}"></i>`).join('');
  }
  function lbOpen(key) {
    pack = PACKS[key]; idx = 0;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lbShow();
    $('lbClose').focus();
  }
  function lbClose() {
    lb.hidden = true;
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.feat-cover').forEach((b) =>
    b.addEventListener('click', () => lbOpen(b.dataset.pack)));

  /* destacado que se alterna: Disco Ball ↔ Cabezones */
  const featAlt = $('featAlt');
  if (featAlt && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const STATES = [
      { pack: 'plata', title: 'Disco Ball', sub: 'El paquete plateado completo' },
      { pack: 'cabezones', title: 'Cabezones', sub: 'Bad Bunny, Karol G y Daddy Yankee' },
    ];
    const faImgs = featAlt.querySelectorAll('.fa-img');
    let alt = 0;
    setInterval(() => {
      if (document.hidden || featAlt.matches(':hover, :focus') || !lb.hidden) return;
      alt = 1 - alt;
      faImgs[alt].classList.add('on');
      faImgs[1 - alt].classList.remove('on');
      const s = STATES[alt];
      featAlt.dataset.pack = s.pack;
      featAlt.setAttribute('aria-label', `Ver todas las fotos del paquete ${s.title}`);
      $('faTitle').textContent = s.title;
      $('faSub').textContent = s.sub;
    }, 5000);
  }
  $('lbClose').addEventListener('click', lbClose);
  $('lbPrev').addEventListener('click', () => { idx = (idx - 1 + pack.imgs.length) % pack.imgs.length; lbShow(); });
  $('lbNext').addEventListener('click', () => { idx = (idx + 1) % pack.imgs.length; lbShow(); });
  lb.addEventListener('click', (e) => { if (e.target === lb) lbClose(); });
  conSwipe(lb, () => $('lbNext').click(), () => $('lbPrev').click());
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') $('lbPrev').click();
    if (e.key === 'ArrowRight') $('lbNext').click();
  });
}

/* ─── VIDEOS: reanudar al volver a la pestaña (Chrome los pausa en background) ─── */
document.addEventListener('visibilitychange', () => {
  if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('video[autoplay], video[data-en-vista]').forEach((v) => {
    if (v.paused) v.play().catch(() => {});
  });
});

/* ─── GALERÍA: pausar los loops fuera de vista ─── */
document.querySelectorAll('.gallery video, .photo-main video').forEach((v) => {
  new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      /* la marca es para el aviso de visibilitychange de arriba: estos videos
         ya no llevan autoplay, asi que sin ella no se reanudaban al volver */
      if (en.isIntersecting) { v.dataset.enVista = '1'; v.play().catch(() => {}); }
      else { delete v.dataset.enVista; v.pause(); }
    });
  }, { threshold: 0.1 }).observe(v);
});

/* ─── VIDEO (solo index): loop continuo, pausa solo fuera de vista ─── */
const heroVideo = $('heroVideo');
if (heroVideo) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Dos montajes del mismo clip, igual que en Navidad. El original es vertical
     (720x1280): en una pantalla de computadora el navegador lo estira para
     cubrir y se come dos tercios de la imagen, justo donde estan las caras.
     Por encima de 0.7 de proporcion va el recorte horizontal, ya encuadrado
     donde toca; por debajo (telefono de pie) va el vertical, mas liviano.
     Se vuelve a elegir si se gira el aparato.
     En modo Navidad no se toca: navidad.js pone sus propios dos videos. */
  if (!document.documentElement.classList.contains('navidad')) {
    const anchoMQ = matchMedia('(min-aspect-ratio: 7/10)');
    let puesto = null;
    const ponHero = () => {
      const ancho = anchoMQ.matches;
      if (ancho === puesto) return;            // no recargar si no cambia
      puesto = ancho;
      const fuente = heroVideo.querySelector('source');
      if (fuente) fuente.src = ancho ? 'assets/hero-wide.mp4' : 'assets/hero-tall.mp4';
      heroVideo.poster = ancho ? 'assets/img/hero-poster-ancho.jpg'
                               : 'assets/img/hero-poster.jpg';
      /* el recorte horizontal ya trae el encuadre subido: no hay que subirlo otra vez */
      heroVideo.style.objectPosition = ancho ? '50% 50%' : '50% 22%';
      heroVideo.load();
      if (!reducedMotion) heroVideo.play().catch(() => {});
    };
    ponHero();
    if (anchoMQ.addEventListener) anchoMQ.addEventListener('change', ponHero);
    else anchoMQ.addListener(ponHero);         // navegadores viejos
  }

  if (reducedMotion) heroVideo.pause();
  new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting && !reducedMotion) heroVideo.play().catch(() => {});
      else heroVideo.pause();
    });
  }, { threshold: 0.05 }).observe($('inicio'));
}

/* ═══════════════════════════════════════════════════════════
   REJILLA DE TEMÁTICAS
   Todas las temáticas a la vez, repartidas en columnas. Cada recuadro
   va pasando entre las fotos de SU temática, con su propio reloj, para
   que nunca cambien todas a la vez. Sale del mismo catálogo que el
   cotizador, así que no hay dos listas que mantener.
   ═══════════════════════════════════════════════════════════ */
const temaRejilla = $('temaRejilla');
if (temaRejilla && typeof THEMES !== 'undefined') {
  const quietoR = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 'otra' es el comodín del cotizador ("Otra / por definir"): es una
     opción para el cliente, no una temática que enseñar aquí. */
  const soloFotos = (t) => (t.imgs || []).filter((x) => typeof x === 'string');
  const ELENCO = THEMES
    .filter((t) => t.id !== 'otra' && soloFotos(t).length)
    .map((t) => ({ nombre: t.name, fotos: soloFotos(t), destacada: !t.more }))
    // primero las principales, y dentro de cada grupo las que tienen más fotos
    .sort((a, b) => (b.destacada - a.destacada) || (b.fotos.length - a.fotos.length))
    .slice(0, 20);

  const cuantasColumnas = () => (innerWidth < 700 ? 2 : innerWidth < 1000 ? 3 : 4);
  // alturas alternadas: la rejilla no es una cuadrícula aburrida
  const FORMAS = ['3/4', '1/1', '3/4.4', '4/5', '1/1.18', '3/4'];

  let relojes = [];

  function montar() {
    relojes.forEach(clearInterval);
    relojes = [];
    temaRejilla.innerHTML = '';
    const COLS = cuantasColumnas();
    temaRejilla.style.setProperty('--cols', COLS);

    const columnas = Array.from({ length: COLS }, () => {
      const c = document.createElement('div');
      c.className = 'tr-col';
      temaRejilla.appendChild(c);
      return c;
    });

    const porColumna = Math.ceil(ELENCO.length / COLS);
    const recuadros = [];

    ELENCO.forEach((t, i) => {
      const a = document.createElement('a');
      a.className = 'tt';
      a.href = 'cotiza/';
      a.style.setProperty('--ar', FORMAS[i % FORMAS.length]);
      a.innerHTML = `<span class="tt-nombre"><span class="tt-n">${String(i + 1).padStart(2, '0')}</span>${t.nombre}</span>`;
      a.setAttribute('aria-label', `${t.nombre} — ver en el cotizador`);

      const img = document.createElement('img');
      img.alt = ''; img.loading = i < 8 ? 'eager' : 'lazy'; img.decoding = 'async';
      img.src = thumb(t.fotos[0]);
      img.classList.add('on');
      a.insertBefore(img, a.firstChild);

      /* De arriba abajo por columna, no en zigzag: así los números se leen
         01, 02, 03... bajando, que es como se lee una columna. */
      columnas[Math.min(COLS - 1, Math.floor(i / porColumna))].appendChild(a);
      recuadros.push({ caja: a, fotos: t.fotos, i: 0 });
    });

    if (quietoR) return;

    let aLaVista = false;
    new IntersectionObserver((ents) => {
      ents.forEach((en) => { aLaVista = en.isIntersecting; });
    }, { threshold: 0.03 }).observe(temaRejilla);

    /* Cada recuadro cambia de foto por su cuenta. Los relojes arrancan
       desfasados a propósito: si cambiaran todos juntos parecería una
       diapositiva, que es justo lo que no queremos. */
    recuadros.forEach((r, n) => {
      if (r.fotos.length < 2) return;
      const cada = 4200 + (n % 7) * 900;
      setTimeout(() => {
        relojes.push(setInterval(() => {
          if (!aLaVista || document.hidden) return;
          r.i = (r.i + 1) % r.fotos.length;
          const nueva = document.createElement('img');
          nueva.alt = ''; nueva.decoding = 'async';
          nueva.src = thumb(r.fotos[r.i]);
          r.caja.insertBefore(nueva, r.caja.firstChild);
          const vieja = r.caja.querySelector('img.on');
          requestAnimationFrame(() => requestAnimationFrame(() => {
            nueva.classList.add('on');
            if (vieja && vieja !== nueva) vieja.classList.remove('on');
            setTimeout(() => {
              [...r.caja.querySelectorAll('img:not(.on)')].forEach((x) => x.remove());
            }, 1300);
          }));
        }, cada));
      }, (n % 11) * 420);
    });
  }

  montar();

  // solo si de verdad cambia el número de columnas: girar el teléfono
  // no tiene por qué rehacer nada si sigue habiendo dos
  let cols = cuantasColumnas(), espera = 0;
  addEventListener('resize', () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      const n = cuantasColumnas();
      if (n !== cols) { cols = n; montar(); }
    }, 220);
  });
}
