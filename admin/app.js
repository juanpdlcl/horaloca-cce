/* Panel administrativo (antes iba en línea dentro de admin/index.html; se
   sacó a este archivo para poder quitar 'unsafe-inline' de la CSP). */

/* Precios base por elemento: se llenan solos al abrir un ticket nuevo.
   Ajusta estos montos cuando quieras (son editables también en cada cotización). */
const PRECIOS = {
  'hora-loca': 14500, // base: se usa si la temática no tiene precio propio abajo
  'coreografia': 12000,
  'zanqueros': 6500,
  'percusion': 8500,
  'robot-led': 9500,
  'cabezones': 7500,
  'bailarines': 7000,
};

/* La temática ES la hora loca: no se cobra "hora loca" aparte.
   EDITA AQUÍ el precio de cada temática cuando tengas los montos reales. */
const TEMATICAS = {
  'gold': 'Dorado', 'shine-gold': 'Shine Gold', 'led': 'Disco Ball', 'brasil': 'Brazil plateada', 'brazil': 'Brazil',
  'vegas': 'Viva las Vegas', 'dominicana': 'Dominicana', 'neon': 'Neón', 'tropical': 'Tropical',
  'gatsby': 'Gatsby', 'alas-led': 'Alas LED', 'carnaval': 'Carnaval Dominicano',
  'marchantas': 'Marchantas', 'samba': 'Samba', 'africa': 'África', 'tropical-cuba': 'Tropical Cuba',
  'playa': 'Playa', 'hawaii': 'Hawaii', 'vaqueros': 'Vaqueros', 'porristas': 'Porristas',
  'ingenieros': 'Ingenieros', 'cocineros-show': 'Cocineros',
  'bienvenida': 'Personajes para bienvenida', 'corazon': 'Personaje de corazón',
  'personaje-playa': 'Personaje de playa', 'hadas': 'Hadas', 'astronauta': 'Astronauta y alien',
  'pelota': 'Pelota dominicana', 'cabezones': 'Cabezones', 'robot-espejo': 'Robot LED espejo',
  'led-show': 'Led', 'neon-2000': 'Neon 2000', 'navidad': 'Navidad', 'blanca-navidad': 'Blanca Navidad',
  'feria-circo': 'Feria/Circo',
  'disco': 'Disco', 'anos-80': 'Años 80', 'anos-90': 'Años 90', 'brigeston': 'Bridgerton',
  'pilotos': 'Pilotos Formula 1', 'marineros': 'Marineros', 'mimos': 'Mimos',
  'safari': 'Safari', 'bar-neon': 'Bar Neón', 'zanqueros-rd': 'Zancos dominicanos', 'vogue': 'Vogue', 'catrinas': 'Catrinas', 'venezia': 'Venezia',
};
const PRECIOS_TEMATICA = {};
Object.keys(TEMATICAS).forEach((id) => { PRECIOS_TEMATICA[id] = 14500; }); // EDITA AQUÍ precios por temática
const precioDe = (id) => {
  const [sid, tid] = String(id || '').split(':');
  if (tid && PRECIOS_TEMATICA[tid] != null) return PRECIOS_TEMATICA[tid];
  return PRECIOS[sid] || 0;
};

const $ = (id) => document.getElementById(id);
const fmt = (n) => 'RD$ ' + (Math.round(n) || 0).toLocaleString('es-DO');
const TERMS_DEFAULT = 'Cotización válida por 15 días. Se requiere un avance del 50% para reservar la fecha. El balance se completa el día del evento antes del show.';
/* los datos de tickets vienen del formulario público: siempre escapados antes de innerHTML */
const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ── capa de datos: Supabase si está configurado, localStorage si no ──
   El panel se abre con un ENLACE PRIVADO:  /admin#k=<secreto>
   El secreto NO está escrito en esta página (ese era el fallo anterior).
   Llega en el trozo de URL después de la almohadilla, que el navegador
   NO manda al servidor, así que no queda en ningún registro. Se guarda en
   este dispositivo para no tener que repetir el enlace, y se borra de la
   barra de direcciones al instante.
   Quien abra /admin sin el enlace no ve absolutamente nada. */
const SB = window.CCE_SUPABASE || {};
const REMOTE = !!(SB.url && SB.key);
let TICKETS = [];

const GUARDA = 'cce-panel-k';
const AVISO_ENLACE = 'El enlace ya no es válido: la clave del panel cambió. Abre el enlace privado nuevo.';
let secreto = '';       // el que ya está guardado en este equipo (y funcionaba)
let candidato = '';     // el que llega ahora por #k=, todavía sin comprobar
let enlaceMalo = false; // llegó un enlace que no se acepta (?k= o #k= mal formado)
/* El secreto SOLO se acepta tras la almohadilla (#k=), que el navegador no
   manda al servidor. La forma ?k= sí viaja al servidor (registros, Referer),
   así que no se usa: se limpia y se avisa igual que con un enlace inválido.
   En cuanto se lee, se borra de la barra de direcciones, para que no quede
   en el historial ni se vea al compartir pantalla. El enlace nuevo NO
   reemplaza al guardado hasta que la base lo acepta (ver entrar()). */
{
  const h = location.hash.slice(1);
  const conHash = h.startsWith('k=');
  const conQuery = new URLSearchParams(location.search).has('k');
  if (conHash) {
    try { candidato = decodeURIComponent(h.slice(2)).trim(); } catch (_) { candidato = ''; }
    if (!candidato) enlaceMalo = true;
  }
  if (conQuery && !candidato) enlaceMalo = true;
  if (conHash || conQuery) {
    try { history.replaceState(null, '', location.pathname); } catch (_) {}
  }
  try { secreto = localStorage.getItem(GUARDA) || ''; } catch (_) { secreto = ''; }
}

function olvidaEnlace() {
  secreto = '';
  try { localStorage.removeItem(GUARDA); } catch (_) {}
}

/* Si el enlace se pega en una pestaña que YA tiene /admin abierto, el
   navegador no recarga (solo cambia el trozo tras la almohadilla), así que
   nada leería el secreto. Con esto se recarga y entra igual. */
window.addEventListener('hashchange', () => {
  if (location.hash.startsWith('#k=')) location.reload();
});

const sbHeaders = (extra) => Object.assign({
  apikey: SB.key,
  Authorization: 'Bearer ' + SB.key,
  'Content-Type': 'application/json',
}, extra || {});

async function rpc(fn, body) {
  const r = await fetch(SB.url + '/rest/v1/rpc/' + fn, {
    method: 'POST', headers: sbHeaders(), body: JSON.stringify(body),
  });
  if (r.status === 400 || r.status === 401 || r.status === 403) {
    // solo se olvida el secreto guardado si fue ESE el rechazado: un enlace
    // nuevo que no sirve no debe dejar fuera a quien ya tenía acceso
    if (body && body.p_secret === secreto) olvidaEnlace();
    throw new Error('enlace no válido');
  }
  if (!r.ok) throw new Error('rpc ' + fn + ' ' + r.status);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}

const localAll = () => { try { return JSON.parse(localStorage.getItem('cce-tickets') || '[]'); } catch (_) { return []; } };
const localSave = (a) => localStorage.setItem('cce-tickets', JSON.stringify(a));

async function dbList() {
  if (!REMOTE) return localAll();
  return (await rpc('admin_tickets', { p_secret: secreto })) || [];
}
async function dbInsert(k) {
  if (!REMOTE) { const a = localAll(); a.unshift(k); localSave(a); return; }
  await rpc('admin_insert_ticket', { p_secret: secreto, p_ticket: k });
}
async function dbUpdate(id, patch) {
  if (!REMOTE) {
    const a = localAll(); const k = a.find((x) => x.id === id);
    if (k) Object.assign(k, patch);
    localSave(a); return;
  }
  await rpc('admin_update_ticket', { p_secret: secreto, p_id: id, p_patch: patch });
}
async function dbDelete(id) {
  if (!REMOTE) { localSave(localAll().filter((x) => x.id !== id)); return; }
  await rpc('admin_delete_ticket', { p_secret: secreto, p_id: id });
}

/* ── login ── */
async function showApp() {
  $('loginView').classList.add('hide');
  $('appView').classList.remove('hide');
  await refresh();
}
async function refresh() {
  TICKETS = await dbList();
  renderList();
}
$('btnLogout').addEventListener('click', () => {
  sessionStorage.removeItem('cce-admin');
  olvidaEnlace();
  location.reload();
});
function puertaCerrada(msg) {
  $('appView').classList.add('hide');
  $('loginView').classList.remove('hide');
  if (msg) $('loErr').textContent = msg;
}
/* Arranque con Supabase: si llegó un enlace nuevo (#k=) se comprueba con la
   base ANTES de guardarlo, y solo si la base lo acepta reemplaza al guardado.
   Si no sirve, se sigue con el guardado (si lo hay) y se avisa. */
async function entrar() {
  if (candidato && candidato !== secreto) {
    let valido = false;
    try {
      await rpc('admin_tickets', { p_secret: candidato });
      valido = true;
    } catch (err) {
      // sin red o base caída: no se puede comprobar; lo maneja el catch de abajo
      if (!(err && err.message === 'enlace no válido')) throw err;
    }
    if (valido) {
      secreto = candidato;
      try { localStorage.setItem(GUARDA, secreto); } catch (_) {}
    } else {
      enlaceMalo = true;
    }
  }
  if (!secreto) { puertaCerrada(enlaceMalo ? AVISO_ENLACE : ''); return; }
  await showApp();
  if (enlaceMalo) {
    const aviso = document.createElement('div');
    aviso.className = 'aviso-db';
    aviso.innerHTML = '<b>Ese enlace no es válido.</b> Sigues entrando con el acceso que ya estaba guardado en este equipo.';
    $('listView').prepend(aviso);
  }
}
if (REMOTE ? !!(secreto || candidato || enlaceMalo) : sessionStorage.getItem('cce-admin') === '1') {
  (REMOTE ? entrar() : showApp()).catch(async (err) => {
    // Enlace rechazado por la base (400/401/403): rpc() ya borro el secreto
    // guardado. Antes esto caia en el aviso de "base de datos apagada", que
    // mandaba al dueno a restaurar un proyecto que estaba sano.
    if (err && err.message === 'enlace no válido') {
      puertaCerrada(AVISO_ENLACE);
      return;
    }
    // distinguir "no hay internet" de "la base de datos no responde",
    // y en ese caso abrir igual el panel con lo guardado en este equipo
    const sinInternet = !navigator.onLine;
    const guardadas = localAll();
    $('appView').classList.remove('hide');
    $('loginView').classList.add('hide');
    TICKETS = guardadas;
    renderList();
    renderCal();
    const aviso = document.createElement('div');
    aviso.className = 'aviso-db';
    aviso.innerHTML = sinInternet
      ? '<b>Sin internet.</b> Estás viendo las cotizaciones guardadas en este equipo. Vuelve a cargar cuando tengas señal.'
      : '<b>La base de datos está apagada.</b> Supabase pausa los proyectos gratis cuando pasan días sin usarse, y las cotizaciones nuevas no se están guardando. ' +
        'Entra a <a href="https://supabase.com/dashboard/project/ovsnjriqopsyboxyqaoz" target="_blank" rel="noopener">supabase.com</a>, ' +
        'inicia sesión y pulsa <b>Restore project</b>. Mientras tanto, aquí abajo está lo guardado en este equipo' +
        (guardadas.length ? '.' : ' (no hay nada guardado en este dispositivo).');
    $('listView').prepend(aviso);
  });
}

/* ── lista: búsqueda, filtros e historial ──
   Historial automático: atendidas con más de 7 días,
   o cualquier cotización con más de 30 días. */
let current = null;
const F = { tab: 'activas', st: '', q: '' };
const DIA = 86400000;
const esHistorial = (k) => {
  const edad = Date.now() - new Date(k.ts).getTime();
  return (k.status === 'atendida' && edad > 7 * DIA) || edad > 30 * DIA;
};
function renderList() {
  const activas = TICKETS.filter((k) => !esHistorial(k));
  const historial = TICKETS.filter(esHistorial);
  document.querySelector('#fTab [data-tab="activas"] .n').textContent = activas.length;
  document.querySelector('#fTab [data-tab="historial"] .n').textContent = historial.length;
  if ($('nSolic')) $('nSolic').textContent = activas.length;
  let lista = F.tab === 'historial' ? historial : activas;
  if (F.st) lista = lista.filter((k) => k.status === F.st);
  if (F.q) {
    const q = F.q.toLowerCase();
    lista = lista.filter((k) =>
      [k.id, k.name, k.phone, k.type, k.place, ...(k.items || []).map((i) => i.name)]
        .join(' ').toLowerCase().includes(q));
  }
  $('tickets').innerHTML = lista.length ? lista.map((k) => `
    <div class="tk">
      <span class="tk-id">#${esc(k.id)}</span>
      <div class="tk-main">
        <strong>${esc(k.name)}</strong>
        <small>${esc(k.phone)} · ${esc(k.type)} · ${(k.items || []).length} ${(k.items || []).length === 1 ? 'elemento' : 'elementos'}</small>
      </div>
      <div class="tk-meta">${new Date(k.ts).toLocaleString('es-DO', { dateStyle: 'medium', timeStyle: 'short' })}</div>
      ${(k.quote || {}).pago ? `<span class="pay-badge ${esc(k.quote.pago)}">${k.quote.pago === 'pagado' ? 'Pagado' : '50%'}</span>` : ''}
      <button class="chip ${esc(k.status)}" data-st="${esc(k.id)}">${esc(k.status)}</button>
      <button class="btn btn-sm" data-open="${esc(k.id)}">Ver cotización</button>
    </div>`).join('')
    : `<div class="empty">${TICKETS.length
        ? 'Ninguna cotización coincide con estos filtros.'
        : 'Aún no hay cotizaciones.<br>Cuando un cliente ordene desde la página, aparecerá aquí.'}</div>`;
  renderCal();
}

/* ── agenda: pagos y calendario ──
   El pago vive dentro del jsonb `quote` (pago: ''|'avance'|'pagado';
   evento: {fecha:'YYYY-MM-DD', hora:'HH:MM'}) — sin tocar el esquema. */
const qDe = (k) => k.quote || {};
const agendados = () => TICKETS
  .filter((k) => ['avance', 'pagado'].includes(qDe(k).pago) && qDe(k).evento && qDe(k).evento.fecha)
  .map((k) => ({ k, fecha: qDe(k).evento.fecha, hora: qDe(k).evento.hora || '' }));
const minutos = (hora) => {
  const [h, m] = String(hora || '').split(':').map(Number);
  return Number.isFinite(h) ? h * 60 + (m || 0) : null;
};
/* dos shows "chocan" si son el mismo día y sus horas quedan a menos de
   2 horas (o alguna no tiene hora definida): es alerta, nunca bloqueo */
function choquesDe(fecha, hora, exceptoId) {
  const mios = minutos(hora);
  return agendados()
    .filter((e) => e.fecha === fecha && e.k.id !== exceptoId)
    .filter((e) => {
      const m = minutos(e.hora);
      return mios === null || m === null || Math.abs(m - mios) < 120;
    });
}
const fkey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const hora12 = (h) => {
  if (!h) return 'Sin hora';
  let [H, M] = h.split(':').map(Number);
  const ap = H >= 12 ? 'pm' : 'am';
  H = H % 12 || 12;
  return `${H}:${String(M || 0).padStart(2, '0')} ${ap}`;
};

const calRef = new Date(); calRef.setDate(1);
const DIAS_CORTOS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
function renderCal() {
  const y = calRef.getFullYear(), m = calRef.getMonth();
  $('calTitle').textContent = calRef.toLocaleDateString('es-DO', { month: 'long', year: 'numeric' });
  const inicio = new Date(y, m, 1 - new Date(y, m, 1).getDay());
  const hoyKey = fkey(new Date());
  const porDia = {};
  agendados().forEach((e) => { (porDia[e.fecha] = porDia[e.fecha] || []).push(e); });
  const MAX_VISIBLE = 2; // en un día con más shows, el resto se ve en el detalle
  let html = '', delMes = 0;
  for (let i = 0; i < 42; i++) {
    const d = new Date(inicio); d.setDate(inicio.getDate() + i);
    const key = fkey(d);
    const dia = ordenDia(porDia[key] || []);
    if (d.getMonth() === m) delMes += dia.length;
    const visibles = dia.length > MAX_VISIBLE + 1 ? dia.slice(0, MAX_VISIBLE) : dia;
    html += `<div class="cal-cell${d.getMonth() !== m ? ' fuera' : ''}${key === hoyKey ? ' hoy' : ''}${dia.length > 1 ? ' lleno' : ''}"${dia.length ? ` data-day="${key}"` : ''}>
      <div class="cal-top">
        <span class="cal-num">${d.getDate()}</span>
        ${dia.length > 1 ? `<span class="cal-cnt">${dia.length} shows</span>` : ''}
      </div>
      ${dia.length ? `<span class="cal-dots">${dia.slice(0, 3).map((e) => `<i class="pt pt-${esc(qDe(e.k).pago)}"></i>`).join('')}</span>` : ''}
      ${visibles.map((e) => `
        <button type="button" class="ev ev-${esc(qDe(e.k).pago)}${choquesDe(e.fecha, e.hora, e.k.id).length ? ' choque' : ''}" data-open="${esc(e.k.id)}" title="${esc(hora12(e.hora))} · ${esc(e.k.name)}">
          <span class="ev-h">${esc(hora12(e.hora))}</span>
          <span class="ev-n">${esc(e.k.name || '')}</span>
          <span class="ev-t">${esc(tematicaDe(e.k))}</span>
        </button>`).join('')}
      ${dia.length > visibles.length ? `<button type="button" class="ev-mas" data-day="${key}">+${dia.length - visibles.length} más</button>` : ''}
    </div>`;
  }
  $('calGrid').innerHTML = html;
  if ($('nAgenda')) $('nAgenda').textContent = agendados().length;
  $('calResumen').textContent = delMes ? `${delMes} ${delMes === 1 ? 'show agendado' : 'shows agendados'} este mes` : 'Sin shows agendados este mes';

  /* En el telefono la cuadricula son 7 columnas de 40px: no cabe nada legible.
     Debajo va la lista de los shows del mes, que es lo que sirve de verdad. */
  const delMesLista = agendados()
    .filter((e) => { const f = new Date(e.fecha + 'T00:00'); return f.getFullYear() === y && f.getMonth() === m; })
    .sort((a, b) => (a.fecha + (a.hora || '99:99')).localeCompare(b.fecha + (b.hora || '99:99')));
  $('calLista').innerHTML = delMesLista.length
    ? delMesLista.map((e) => `
      <button type="button" class="cl-row ${esc(qDe(e.k).pago)}" data-open="${esc(e.k.id)}">
        <span class="cl-fecha"><b>${new Date(e.fecha + 'T00:00').getDate()}</b><small>${DIAS_CORTOS[new Date(e.fecha + 'T00:00').getDay()]}</small></span>
        <span class="cl-info">
          <strong>${esc(e.k.name || '')}</strong>
          <small>${esc(hora12(e.hora))} · ${esc(tematicaDe(e.k))}</small>
          <small>${esc(e.k.place || 'Lugar por definir')}</small>
        </span>
        <span class="cl-pago">${qDe(e.k).pago === 'pagado' ? 'Pagado' : '50%'}</span>
      </button>`).join('')
    : '<p class="cl-vacio">No hay shows agendados este mes.</p>';
}
const ordenDia = (arr) => [...arr].sort((a, b) => (a.hora || '99:99').localeCompare(b.hora || '99:99'));
const tematicaDe = (k) => {
  const it = (k.items || [])[0];
  const n = (it && it.name) || ((qDe(k).rows || [])[0] || {}).d || '';
  return n.replace(/^Hora Loca\s*/i, '') || 'Show';
};

/* detalle de un día: todos sus shows en orden, con aviso de horas cercanas */
function abreDia(fecha) {
  const dia = ordenDia(agendados().filter((e) => e.fecha === fecha));
  if (!dia.length) return;
  $('dayTitle').textContent = fechaBonita(fecha);
  $('daySub').textContent = `${dia.length} ${dia.length === 1 ? 'show agendado' : 'shows agendados'} · toca uno para abrir su cotización.`;
  const cercanos = dia.filter((e) => choquesDe(e.fecha, e.hora, e.k.id).length);
  $('dayWarn').hidden = !cercanos.length;
  if (cercanos.length) $('dayWarn').textContent = `Ojo: ${cercanos.map((e) => hora12(e.hora)).join(' y ')} quedan muy cerca entre sí. Revisa que el equipo alcance.`;
  $('dayList').innerHTML = dia.map((e) => `
    <button type="button" class="day-row ${esc(qDe(e.k).pago)}" data-open="${esc(e.k.id)}">
      <span class="day-h">${esc(hora12(e.hora))}</span>
      <span class="day-info">
        <strong>${esc(e.k.name || '')}</strong>
        <small>${esc(tematicaDe(e.k))} · ${esc(e.k.place || 'Lugar por definir')} · ${qDe(e.k).pago === 'pagado' ? 'Pagado' : '50% pagado'}</small>
      </span>
    </button>`).join('');
  $('dayModal').hidden = false;
}
$('dayList').addEventListener('click', (e) => {
  const b = e.target.closest('[data-open]');
  if (b) { $('dayModal').hidden = true; openDoc(b.dataset.open); }
});
$('dayClose').addEventListener('click', () => { $('dayModal').hidden = true; });
$('dayModal').addEventListener('click', (e) => { if (e.target === $('dayModal')) $('dayModal').hidden = true; });
$('calGrid').addEventListener('click', (e) => {
  /* primero el show concreto; si no, el dia entero (asi la celda tambien
     se puede tocar en el telefono, donde los shows no caben dentro) */
  const b = e.target.closest('[data-open]');
  if (b) { openDoc(b.dataset.open); return; }
  const dia = e.target.closest('[data-day]');
  if (dia) abreDia(dia.dataset.day);
});
$('calLista').addEventListener('click', (e) => {
  const b = e.target.closest('[data-open]');
  if (b) openDoc(b.dataset.open);
});
$('calPrev').addEventListener('click', () => { calRef.setMonth(calRef.getMonth() - 1); renderCal(); });
$('calNext').addEventListener('click', () => { calRef.setMonth(calRef.getMonth() + 1); renderCal(); });
$('calHoy').addEventListener('click', () => { const h = new Date(); calRef.setFullYear(h.getFullYear(), h.getMonth(), 1); renderCal(); });

/* ── imprimir calendario: cada mes del rango con su grilla y su lista ── */
function mesHTML(y, m) {
  const ref = new Date(y, m, 1);
  const titulo = ref.toLocaleDateString('es-DO', { month: 'long', year: 'numeric' });
  const inicio = new Date(y, m, 1 - ref.getDay());
  const evs = ordenDia(agendados().filter((e) => +e.fecha.slice(0, 4) === y && +e.fecha.slice(5, 7) === m + 1))
    .sort((a, b) => a.fecha.localeCompare(b.fecha) || (a.hora || '99').localeCompare(b.hora || '99'));
  const porDia = {};
  evs.forEach((e) => { (porDia[e.fecha] = porDia[e.fecha] || []).push(e); });
  let celdas = '';
  for (let i = 0; i < 42; i++) {
    const d = new Date(inicio); d.setDate(inicio.getDate() + i);
    const dia = porDia[fkey(d)] || [];
    celdas += `<div class="pv-cell${d.getMonth() !== m ? ' fuera' : ''}">
      <b>${d.getDate()}</b>
      ${dia.map((e) => `<span class="pv-ev ${esc(qDe(e.k).pago)}">${esc(hora12(e.hora))} · ${esc((e.k.name || '').split(' ')[0])}</span>`).join('')}
    </div>`;
  }
  const filas = evs.map((e) => `<tr>
    <td>${new Date(e.fecha + 'T12:00').toLocaleDateString('es-DO', { weekday: 'short', day: 'numeric' })}</td>
    <td>${esc(hora12(e.hora))}</td>
    <td><b>${esc(e.k.name || '')}</b></td>
    <td>${esc(tematicaDe(e.k))}</td>
    <td>${esc(e.k.place || 'Por definir')}</td>
    <td>${esc(e.k.phone || '')}</td>
    <td class="pv-pago ${esc(qDe(e.k).pago)}">${qDe(e.k).pago === 'pagado' ? 'Pagado' : '50%'}</td>
  </tr>`).join('');
  return `<section class="pv-mes">
    <div class="pv-head">
      <img src="assets/img/logo-full-light.png" alt="CC Entertainment">
      <div style="text-align:right"><h2>${esc(titulo)}</h2><small>Agenda de shows</small></div>
    </div>
    <div class="pv-grid">
      ${DIAS_CORTOS.map((d) => `<span class="pv-dia">${d}</span>`).join('')}
      ${celdas}
    </div>
    <div class="pv-lista">
      <h3>${evs.length ? `${evs.length} ${evs.length === 1 ? 'show agendado' : 'shows agendados'}` : 'Sin shows agendados este mes'}</h3>
      ${evs.length ? `<table>
        <thead><tr><th>Día</th><th>Hora</th><th>Cliente</th><th>Temática</th><th>Lugar</th><th>WhatsApp</th><th>Pago</th></tr></thead>
        <tbody>${filas}</tbody>
      </table>` : ''}
    </div>
    <div class="pv-foot"><span>CC Entertainment · (829) 343-5460 · @horaloca_cce</span><span>Impreso el ${new Date().toLocaleDateString('es-DO', { dateStyle: 'long' })}</span></div>
  </section>`;
}
$('btnPrintCal').addEventListener('click', () => {
  const ym = `${calRef.getFullYear()}-${String(calRef.getMonth() + 1).padStart(2, '0')}`;
  $('pvDesde').value = ym;
  $('pvHasta').value = ym;
  $('printModal').hidden = false;
});
$('pvCancel').addEventListener('click', () => { $('printModal').hidden = true; });
$('printModal').addEventListener('click', (e) => { if (e.target === $('printModal')) $('printModal').hidden = true; });
$('pvOk').addEventListener('click', () => {
  const de = $('pvDesde').value, ha = $('pvHasta').value;
  if (!de) return;
  let [y, m] = de.split('-').map(Number); m--;
  let [yF, mF] = (ha && ha >= de ? ha : de).split('-').map(Number); mF--;
  let html = '', tope = 0;
  while ((y < yF || (y === yF && m <= mF)) && tope < 12) {
    html += mesHTML(y, m);
    m++; if (m > 11) { m = 0; y++; }
    tope++;
  }
  $('printView').innerHTML = html;
  $('printModal').hidden = true;
  document.body.classList.add('print-cal');
  const limpia = () => { document.body.classList.remove('print-cal'); window.removeEventListener('afterprint', limpia); };
  window.addEventListener('afterprint', limpia);
  window.print();
});

/* fecha en texto libre ("15 de octubre") → YYYY-MM-DD para el calendario */
const MES_NUM = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, setiembre: 9, octubre: 10, noviembre: 11, diciembre: 12 };
function parseFecha(txt) {
  if (!txt) return '';
  txt = String(txt).toLowerCase().trim();
  let m = txt.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) return m[0];
  m = txt.match(/(\d{1,2})\s*(?:de\s+)?([a-zá-ú]+)(?:\s*(?:de[l]?\s*)?(\d{4}))?/);
  if (m && MES_NUM[m[2]]) {
    let y = m[3] ? +m[3] : new Date().getFullYear();
    if (!m[3] && new Date(y, MES_NUM[m[2]] - 1, +m[1]) < new Date(Date.now() - 86400000)) y++;
    return `${y}-${String(MES_NUM[m[2]]).padStart(2, '0')}-${String(+m[1]).padStart(2, '0')}`;
  }
  m = txt.match(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/);
  if (m) {
    let y = +m[3]; if (y < 100) y += 2000;
    return `${y}-${String(+m[2]).padStart(2, '0')}-${String(+m[1]).padStart(2, '0')}`;
  }
  return '';
}

/* marcar el pago de la cotización abierta → agendar en el calendario */
let pagoElegido = null;
function pintaPago() {
  const p = qDe(current).pago || '';
  $('payBox').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.pago === p));
  const ev = qDe(current).evento || {};
  $('dFecha').value = ev.fecha || parseFecha(current.date) || '';
  $('dHora').value = ev.hora || '';
}
const fechaBonita = (f) => new Date(f + 'T12:00').toLocaleDateString('es-DO', { day: 'numeric', month: 'long', year: 'numeric' });

/* editar fecha/hora del show desde la barra: manda sobre la cotización y la agenda */
async function cambiaFechaShow() {
  if (!current) return;
  const fecha = $('dFecha').value;
  const hora = $('dHora').value;
  const q = { ...qDe(current), evento: { fecha, hora } };
  current.quote = q;
  const patch = { quote: q };
  if (fecha) {
    current.date = fechaBonita(fecha);
    $('dEvDate').textContent = current.date;
    patch.date = current.date;
    calRef.setFullYear(+fecha.slice(0, 4), +fecha.slice(5, 7) - 1, 1);
  }
  renderCal();
  if (q.pago && fecha) {
    const ch = choquesDe(fecha, hora, current.id);
    if (ch.length) {
      $('choqueMsg').textContent = `El ${fechaBonita(fecha)} también: ${avisoChoques(ch)}. Revisa que las horas no choquen.`;
      $('choqueAlert').hidden = false;
    } else {
      $('choqueAlert').hidden = true;
    }
  }
  await dbUpdate(current.id, patch);
}
$('dFecha').addEventListener('change', cambiaFechaShow);
$('dHora').addEventListener('change', cambiaFechaShow);
function avisoChoques(lista) {
  return lista.map((e) => `${hora12(e.hora)} — ${e.k.name}`).join(' · ');
}
$('payBox').addEventListener('click', async (e) => {
  const b = e.target.closest('button[data-pago]');
  if (!b || !current) return;
  const val = b.dataset.pago;
  if (!val) { // vuelve a pendiente: sale del calendario
    const q = { ...qDe(current), pago: '' };
    current.quote = q;
    pintaPago(); renderCal();
    await dbUpdate(current.id, { quote: q });
    return;
  }
  pagoElegido = val;
  const ev = qDe(current).evento || {};
  $('evFecha').value = ev.fecha || parseFecha(current.date) || '';
  $('evHora').value = ev.hora || '';
  $('evTitle').textContent = val === 'pagado' ? 'Pago completo — agendar el show' : '50% pagado — agendar el show';
  actualizaAvisoModal();
  $('evModal').hidden = false;
  $('evFecha').focus();
});
function actualizaAvisoModal() {
  const ch = $('evFecha').value ? choquesDe($('evFecha').value, $('evHora').value, current ? current.id : null) : [];
  $('evAlerta').hidden = !ch.length;
  if (ch.length) $('evAlerta').textContent = `Ese día ya hay ${ch.length === 1 ? 'un show' : ch.length + ' shows'}: ${avisoChoques(ch)}. Pueden convivir si las horas no chocan.`;
}
$('evFecha').addEventListener('input', actualizaAvisoModal);
$('evHora').addEventListener('input', actualizaAvisoModal);
$('evCancel').addEventListener('click', () => { $('evModal').hidden = true; pagoElegido = null; });
$('evModal').addEventListener('click', (e) => { if (e.target === $('evModal')) { $('evModal').hidden = true; pagoElegido = null; } });
$('evOk').addEventListener('click', async () => {
  if (!current || !pagoElegido) return;
  const fecha = $('evFecha').value;
  if (!fecha) { $('evFecha').focus(); return; }
  const hora = $('evHora').value;
  const q = { ...qDe(current), pago: pagoElegido, evento: { fecha, hora } };
  current.quote = q;
  /* la fecha de la cotización queda igual que la agendada */
  const bonita = fechaBonita(fecha);
  current.date = bonita;
  $('dEvDate').textContent = bonita;
  $('evModal').hidden = true;
  pintaPago();
  calRef.setFullYear(+fecha.slice(0, 4), +fecha.slice(5, 7) - 1, 1);
  renderCal();
  const ch = choquesDe(fecha, hora, current.id);
  if (ch.length) {
    $('choqueMsg').textContent = `El ${bonita} también: ${avisoChoques(ch)}. Revisa que las horas no choquen.`;
    $('choqueAlert').hidden = false;
  }
  pagoElegido = null;
  await dbUpdate(current.id, { date: bonita, quote: q });
});
$('choqueOk').addEventListener('click', () => { $('choqueAlert').hidden = true; });
$('choqueVer').addEventListener('click', () => {
  $('choqueAlert').hidden = true;
  backToList();
  verPan('agenda');
});
/* ── apartados: Solicitudes | Agenda ── */
function verPan(cual) {
  $('panSolicitudes').classList.toggle('hide', cual !== 'solicitudes');
  $('panAgenda').classList.toggle('hide', cual !== 'agenda');
  document.querySelectorAll('#panTabs .ptab').forEach((b) => b.classList.toggle('on', b.dataset.pan === cual));
  if (cual === 'agenda') renderCal();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
$('panTabs').addEventListener('click', (e) => {
  const b = e.target.closest('.ptab');
  if (b) verPan(b.dataset.pan);
});

$('fQ').addEventListener('input', (e) => { F.q = e.target.value.trim(); renderList(); });
$('fTab').addEventListener('click', (e) => {
  const b = e.target.closest('.tab');
  if (!b) return;
  F.tab = b.dataset.tab;
  $('fTab').querySelectorAll('.tab').forEach((x) => x.classList.toggle('on', x === b));
  renderList();
});
$('fStatus').addEventListener('click', (e) => {
  const b = e.target.closest('.fchip');
  if (!b) return;
  F.st = b.dataset.st;
  $('fStatus').querySelectorAll('.fchip').forEach((x) => x.classList.toggle('on', x === b));
  renderList();
});
$('tickets').addEventListener('click', async (e) => {
  const st = e.target.closest('[data-st]');
  if (st) {
    const k = TICKETS.find((x) => x.id === st.dataset.st);
    k.status = k.status === 'nueva' ? 'atendida' : 'nueva';
    renderList();
    await dbUpdate(k.id, { status: k.status });
    return;
  }
  const op = e.target.closest('[data-open]');
  if (op) openDoc(op.dataset.open);
});
$('btnRefresh').addEventListener('click', refresh);

/* ── documento ── */
function openDoc(id) {
  current = TICKETS.find((x) => x.id === id);
  if (!current) return;
  $('listView').classList.add('hide');
  $('docView').classList.remove('hide');
  $('btnBack').style.display = '';
  $('dNo').textContent = 'Nº ' + current.id;
  $('dDate').textContent = new Date(current.ts).toLocaleDateString('es-DO', { dateStyle: 'long' });
  $('dName').textContent = current.name;
  $('dPhone').textContent = current.phone;
  $('dType').textContent = current.type;
  $('dPlace').textContent = (current.quote && current.quote.place) || current.place || 'Por definir';
  $('dEvDate').textContent = current.date;
  const q = current.quote || {
    rows: (current.items || []).map((it) => ({ d: it.name, n: it.note || '', q: it.qty, p: precioDe(it.id) })),
    disc: 0,
    terms: TERMS_DEFAULT,
  };
  $('dDisc').value = q.disc;
  $('dTerms').value = q.terms || TERMS_DEFAULT;
  $('dRows').innerHTML = q.rows.map(rowHTML).join('');
  pintaPago();
  recalc();
}
function rowHTML(r) {
  return `<tr>
    <td class="rn"></td>
    <td><div class="desc" contenteditable>${esc(r.d)}</div><div class="desc" contenteditable><small>${esc(r.n || '')}</small></div></td>
    <td><input class="iq" type="number" min="1" value="${+r.q || 1}"></td>
    <td><input class="ip" type="number" min="0" value="${+r.p || 0}"></td>
    <td class="rt">RD$ 0</td>
    <td class="rm-col"><button class="rm" title="Quitar">✕</button></td>
  </tr>`;
}
function recalc() {
  let sub = 0;
  [...$('dRows').rows].forEach((tr, i) => {
    tr.querySelector('.rn').textContent = i + 1;
    const q = +tr.querySelector('.iq').value || 0;
    const p = +tr.querySelector('.ip').value || 0;
    tr.querySelector('.rt').textContent = fmt(q * p);
    sub += q * p;
  });
  $('dSub').textContent = fmt(sub);
  const disc = +$('dDisc').value || 0;
  $('discRow').classList.toggle('zero', disc === 0); // sin descuento → no sale en el PDF
  $('dTotal').textContent = fmt(Math.max(0, sub - disc));
}

/* al escribir el nombre de un elemento del catálogo en una línea, el precio base se pone solo */
const NOMBRE_PRECIO = {
  'hora loca': PRECIOS['hora-loca'], 'coreografia personalizada': PRECIOS['coreografia'],
  'coreografía personalizada': PRECIOS['coreografia'], 'coreografia': PRECIOS['coreografia'],
  'coreografía': PRECIOS['coreografia'], 'zanqueros': PRECIOS['zanqueros'],
  'percusion en vivo': PRECIOS['percusion'], 'percusión en vivo': PRECIOS['percusion'],
  'robot led': PRECIOS['robot-led'], 'cabezones': PRECIOS['cabezones'],
  'bailarines adicionales': PRECIOS['bailarines'], 'bailarines': PRECIOS['bailarines'],
  'hora loca (temática por definir)': PRECIOS['hora-loca'],
};
Object.keys(TEMATICAS).forEach((id) => {
  NOMBRE_PRECIO[('hora loca ' + TEMATICAS[id]).toLowerCase()] = precioDe('hora-loca:' + id);
});
$('dRows').addEventListener('input', (e) => {
  const desc = e.target.closest('.desc');
  if (desc) {
    const tr = desc.closest('tr');
    const priceInput = tr.querySelector('.ip');
    if (!(+priceInput.value)) {
      const match = NOMBRE_PRECIO[desc.textContent.trim().toLowerCase()];
      if (match) priceInput.value = match;
    }
  }
  recalc();
});
$('dDisc').addEventListener('input', recalc);
$('dRows').addEventListener('click', (e) => {
  const rm = e.target.closest('.rm');
  if (rm) { rm.closest('tr').remove(); recalc(); }
});
$('btnAddRow').addEventListener('click', () => {
  $('dRows').insertAdjacentHTML('beforeend', rowHTML({ d: 'Nuevo concepto', n: '', q: 1, p: 0 }));
  recalc();
});

function collectQuote() {
  return {
    ...(current.quote || {}), // conserva pago y evento agendado
    rows: [...$('dRows').rows].map((tr) => ({
      d: tr.querySelectorAll('.desc')[0].textContent.trim(),
      n: tr.querySelectorAll('.desc')[1].textContent.trim(),
      q: +tr.querySelector('.iq').value || 1,
      p: +tr.querySelector('.ip').value || 0,
    })),
    disc: +$('dDisc').value || 0,
    terms: $('dTerms').value,
    place: $('dPlace').textContent.trim(),
  };
}
function collectClient() {
  return {
    name: $('dName').textContent.trim() || '—',
    phone: $('dPhone').textContent.trim() || '—',
    type: $('dType').textContent.trim() || 'Por definir',
    date: $('dEvDate').textContent.trim() || 'Por definir',
    place: $('dPlace').textContent.trim() || 'Por definir',
  };
}
async function persistDoc() {
  const cli = collectClient();
  const patch = { ...cli, quote: collectQuote() };
  /* si la cotización ya está agendada y cambió la fecha del evento,
     la agenda se mueve sola (y avisa si el nuevo día tiene choques) */
  const ev = patch.quote.evento;
  if (ev && ev.fecha) {
    const nueva = parseFecha(cli.date);
    if (nueva && nueva !== ev.fecha) { ev.fecha = nueva; $('dFecha').value = nueva; }
  }
  Object.assign(current, patch);
  if (patch.quote.pago && ev && ev.fecha) {
    calRef.setFullYear(+ev.fecha.slice(0, 4), +ev.fecha.slice(5, 7) - 1, 1);
    const ch = choquesDe(ev.fecha, ev.hora, current.id);
    if (ch.length) {
      $('choqueMsg').textContent = `El ${new Date(ev.fecha + 'T12:00').toLocaleDateString('es-DO', { dateStyle: 'long' })} también: ${avisoChoques(ch)}. Revisa que las horas no choquen.`;
      $('choqueAlert').hidden = false;
    }
  }
  renderCal();
  await dbUpdate(current.id, patch);
}
/* ── guardado automático ──
   Ya no hay botón: cualquier cambio en la hoja se guarda solo un segundo
   después de dejar de escribir, y avisa con un "Guardado" discreto. */
let autoT = null, autoOkT = null;
function autoGuarda() {
  if (!current) return;
  clearTimeout(autoT);
  autoT = setTimeout(async () => {
    try {
      await persistDoc();
      const a = $('autoOk');
      if (a) {
        a.textContent = 'Guardado';
        a.hidden = false;
        clearTimeout(autoOkT);
        autoOkT = setTimeout(() => { a.hidden = true; }, 1800);
      }
    } catch (_) {
      const a = $('autoOk');
      if (a) { a.textContent = 'Sin guardar — revisa la conexión'; a.style.color = 'var(--danger)'; a.hidden = false; }
    }
  }, 900);
}
['input', 'change'].forEach((ev) => {
  $('doc').addEventListener(ev, autoGuarda);
  $('docTools') && $('docTools').addEventListener(ev, autoGuarda);
});
$('doc').addEventListener('blur', autoGuarda, true);
$('dFecha').addEventListener('change', autoGuarda);
$('dHora').addEventListener('change', autoGuarda);
/* al salir de la hoja, guardar lo que quede pendiente */
window.addEventListener('beforeunload', () => { if (autoT) { clearTimeout(autoT); persistDoc(); } });

/* ── exportar a Word (.docx de verdad, sin librerías) ──
   Un .docx es un ZIP con XML dentro. Se arma a mano: así el archivo se
   descarga literalmente (no abre el diálogo de imprimir) y Word lo abre
   limpio, sin avisos de "formato no coincide". */
const TABLA_CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = TABLA_CRC[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
/* ZIP sin compresión (método 0): más simple y Word lo acepta igual.
   Acepta partes de texto (texto) y binarias (datos), para el logo. */
function armaZip(archivos) {
  const cod = new TextEncoder();
  const partes = [], central = [];
  let desp = 0;
  archivos.forEach(({ nombre, texto, datos }) => {
    const cuerpo = datos || cod.encode(texto);
    const nom = cod.encode(nombre);
    const crc = crc32(cuerpo);
    const local = new Uint8Array(30 + nom.length);
    const v = new DataView(local.buffer);
    v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, 0, true);
    v.setUint16(8, 0, true); v.setUint16(10, 0, true); v.setUint16(12, 0, true);
    v.setUint32(14, crc, true); v.setUint32(18, cuerpo.length, true); v.setUint32(22, cuerpo.length, true);
    v.setUint16(26, nom.length, true); v.setUint16(28, 0, true);
    local.set(nom, 30);
    partes.push(local, cuerpo);

    const cen = new Uint8Array(46 + nom.length);
    const c = new DataView(cen.buffer);
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true);
    c.setUint16(8, 0, true); c.setUint16(10, 0, true); c.setUint16(12, 0, true); c.setUint16(14, 0, true);
    c.setUint32(16, crc, true); c.setUint32(20, cuerpo.length, true); c.setUint32(24, cuerpo.length, true);
    c.setUint16(28, nom.length, true); c.setUint16(30, 0, true); c.setUint16(32, 0, true);
    c.setUint16(34, 0, true); c.setUint16(36, 0, true); c.setUint32(38, 0, true);
    c.setUint32(42, desp, true);
    cen.set(nom, 46);
    central.push(cen);
    desp += local.length + cuerpo.length;
  });
  const tamCentral = central.reduce((a, b) => a + b.length, 0);
  const fin = new Uint8Array(22);
  const f = new DataView(fin.buffer);
  f.setUint32(0, 0x06054b50, true); f.setUint16(4, 0, true); f.setUint16(6, 0, true);
  f.setUint16(8, archivos.length, true); f.setUint16(10, archivos.length, true);
  f.setUint32(12, tamCentral, true); f.setUint32(16, desp, true); f.setUint16(20, 0, true);
  return new Blob([...partes, ...central, fin], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}
const xe = (t) => String(t == null ? '' : t)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

const TINTA = '17151D', GRIS = '6D6A78', LINEA = 'D8D5E4', SUAVE = 'F6F5FA';

/* un párrafo */
function wp(texto, o) {
  const s = o || {};
  /* OJO: WordprocessingML exige este orden exacto de hijos. Word descarta
     en silencio lo que llegue fuera de sitio (por eso antes se ignoraban la
     fuente y el ancho de la tabla): pBdr -> spacing -> jc */
  const pPr = '<w:pPr>' +
    (s.borde ? `<w:pBdr><w:bottom w:val="single" w:sz="12" w:space="3" w:color="${TINTA}"/></w:pBdr>` : '') +
    `<w:spacing w:before="${s.antes || 0}" w:after="${s.despues == null ? 60 : s.despues}" w:line="240" w:lineRule="auto"/>` +
    (s.align ? `<w:jc w:val="${s.align}"/>` : '') +
    '</w:pPr>';
  /* y en rPr: b -> caps -> color -> spacing -> sz -> szCs */
  const rPr = '<w:rPr>' + (s.bold ? '<w:b/>' : '') + (s.caps ? '<w:caps/>' : '') +
    `<w:color w:val="${s.color || TINTA}"/>` +
    (s.spacing ? `<w:spacing w:val="${s.spacing}"/>` : '') +
    `<w:sz w:val="${s.size || 20}"/><w:szCs w:val="${s.size || 20}"/>` + '</w:rPr>';
  const runs = String(texto == null ? '' : texto).split('\n').map((t, i) =>
    (i ? '<w:r>' + rPr + '<w:br/></w:r>' : '') +
    `<w:r>${rPr}<w:t xml:space="preserve">${xe(t)}</w:t></w:r>`).join('');
  return `<w:p>${pPr}${runs}</w:p>`;
}
/* una celda */
function wtc(texto, o) {
  const s = o || {};
  const bordes = s.sinBorde ? '' :
    `<w:tcBorders><w:bottom w:val="single" w:sz="4" w:space="0" w:color="${LINEA}"/></w:tcBorders>`;
  /* tcPr: tcW -> tcBorders -> shd -> vAlign */
  return `<w:tc><w:tcPr><w:tcW w:w="${s.w}" w:type="dxa"/>` + bordes +
    (s.fondo ? `<w:shd w:val="clear" w:color="auto" w:fill="${s.fondo}"/>` : '') +
    '<w:vAlign w:val="center"/></w:tcPr>' +
    wp(texto, Object.assign({}, s, { despues: 0 })) + '</w:tc>';
}
function wtbl(anchos, filas, o) {
  const s = o || {};
  /* tblPr: tblW -> tblJc -> tblBorders -> tblLayout -> tblCellMar */
  return '<w:tbl><w:tblPr>' +
    `<w:tblW w:w="${anchos.reduce((a, b) => a + b, 0)}" w:type="dxa"/>` +
    (s.jc ? `<w:jc w:val="${s.jc}"/>` : '') +
    (s.bordeArriba ? `<w:tblBorders><w:top w:val="single" w:sz="12" w:space="0" w:color="${TINTA}"/></w:tblBorders>` : '') +
    '<w:tblLayout w:type="fixed"/>' +
    '<w:tblCellMar><w:top w:w="70" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/>' +
    '<w:left w:w="90" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar>' +
    '</w:tblPr><w:tblGrid>' + anchos.map((w) => `<w:gridCol w:w="${w}"/>`).join('') + '</w:tblGrid>' +
    filas + '</w:tbl>';
}

async function descargaWord() {
  const num = ($('dNo').textContent || '').replace(/^Nº\s*/i, '').trim() || (current && current.id) || 'cotizacion';
  const fecha = ($('dDate').textContent || '').trim();
  const cli = [
    ['Cliente', $('dName').textContent.trim()],
    ['WhatsApp', $('dPhone').textContent.trim()],
    ['Tipo de evento', $('dType').textContent.trim()],
    ['Lugar del evento', $('dPlace').textContent.trim()],
    ['Fecha del evento', $('dEvDate').textContent.trim()],
  ];
  const filas = [...$('dRows').querySelectorAll('tr')].map((tr) => {
    const desc = tr.querySelector('.desc');
    const detalle = desc ? desc.querySelector('small') : null;
    const titulo = desc ? [...desc.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim() : '';
    const iq = tr.querySelector('.iq'), ip = tr.querySelector('.ip');
    return {
      d: titulo, n: detalle ? detalle.textContent.trim() : '',
      q: iq ? iq.value : '1', p: ip ? ip.value : '0',
      t: (tr.querySelector('.rt') || {}).textContent || '',
    };
  });

  /* A4 (11906) menos los márgenes (1134×2) = 9638 de ancho útil */
  const A = [520, 4918, 800, 1600, 1800];
  const th = (t, al) => wtc(t, { w: 0, bold: true, size: 15, caps: true, color: GRIS, fondo: SUAVE, align: al });
  const cab = '<w:tr><w:trPr><w:tblHeader/></w:trPr>' +
    wtc('#', { w: A[0], bold: true, size: 15, caps: true, color: GRIS, fondo: SUAVE }) +
    wtc('Descripción', { w: A[1], bold: true, size: 15, caps: true, color: GRIS, fondo: SUAVE }) +
    wtc('Cant.', { w: A[2], bold: true, size: 15, caps: true, color: GRIS, fondo: SUAVE, align: 'center' }) +
    wtc('Precio', { w: A[3], bold: true, size: 15, caps: true, color: GRIS, fondo: SUAVE, align: 'right' }) +
    wtc('Total', { w: A[4], bold: true, size: 15, caps: true, color: GRIS, fondo: SUAVE, align: 'right' }) +
    '</w:tr>';
  const cuerpo = filas.map((f, i) => {
    const descCelda = '<w:tc><w:tcPr>' + `<w:tcW w:w="${A[1]}" w:type="dxa"/>` +
      `<w:tcBorders><w:bottom w:val="single" w:sz="4" w:space="0" w:color="${LINEA}"/></w:tcBorders>` +
      '<w:vAlign w:val="center"/></w:tcPr>' +
      wp(f.d, { size: 19, despues: f.n ? 20 : 0 }) +
      (f.n ? wp(f.n, { size: 16, color: GRIS, despues: 0 }) : '') + '</w:tc>';
    return '<w:tr>' +
      wtc(String(i + 1), { w: A[0], size: 18, color: GRIS }) +
      descCelda +
      wtc(f.q, { w: A[2], size: 19, align: 'center' }) +
      wtc('RD$ ' + Number(f.p || 0).toLocaleString('es-DO'), { w: A[3], size: 19, align: 'right' }) +
      wtc(f.t.trim(), { w: A[4], size: 19, align: 'right', bold: true }) +
      '</w:tr>';
  }).join('');

  const T = [6138, 3500];
  const filaTot = (l, v, g) => '<w:tr>' +
    wtc(l, { w: T[0], align: 'right', caps: true, bold: true, sinBorde: !g,
             size: g ? 20 : 15, color: g ? TINTA : GRIS }) +
    wtc(v, { w: T[1], align: 'right', bold: true, sinBorde: !g, size: g ? 26 : 20 }) +
    '</w:tr>';
  const desc = Number($('dDisc').value || 0);
  const totales = wtbl(T,
    filaTot('Subtotal', $('dSub').textContent.trim(), false) +
    (desc > 0 ? filaTot('Descuento', '− RD$ ' + desc.toLocaleString('es-DO'), false) : '') +
    filaTot('Total', $('dTotal').textContent.trim(), true),
    { jc: 'right' });

  /* el logo va incrustado en el archivo */
  let logo = null;
  try {
    const r = await fetch('/assets/img/logo-doc.png');
    if (r.ok) logo = new Uint8Array(await r.arrayBuffer());
  } catch (_) { logo = null; }
  const ANCHO_EMU = 1600200, ALTO_EMU = Math.round(1600200 / 1.2921);
  const dibujoLogo = logo ? `<w:p><w:pPr><w:spacing w:before="0" w:after="140"/></w:pPr><w:r><w:drawing>` +
    `<wp:inline distT="0" distB="0" distL="0" distR="0">` +
    `<wp:extent cx="${ANCHO_EMU}" cy="${ALTO_EMU}"/><wp:effectExtent l="0" t="0" r="0" b="0"/>` +
    `<wp:docPr id="1" name="Logo"/><wp:cNvGraphicFramePr/>` +
    `<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">` +
    `<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">` +
    `<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">` +
    `<pic:nvPicPr><pic:cNvPr id="1" name="Logo"/><pic:cNvPicPr/></pic:nvPicPr>` +
    `<pic:blipFill><a:blip r:embed="rId10"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>` +
    `<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${ANCHO_EMU}" cy="${ALTO_EMU}"/></a:xfrm>` +
    `<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>` +
    `</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`
    : wp('CC ENTERTAINMENT', { bold: true, size: 30, spacing: 40, despues: 20 }) +
      wp('Producción de espectáculos temáticos · Coreografías · Horas Locas', { size: 16, color: GRIS, despues: 140 });

  const cuerpoDoc =
    dibujoLogo +
    wp('COTIZACIÓN', { bold: true, size: 44, spacing: 70, despues: 30 }) +
    wp('Nº ' + num + '          ' + fecha, { size: 19, color: GRIS, despues: 40, borde: true }) +
    wp('', { despues: 140 }) +
    wtbl([2600, 7038], cli.map(([k, v]) =>
      '<w:tr>' +
      wtc(k, { w: 2600, caps: true, bold: true, size: 15, color: GRIS }) +
      wtc(v || '—', { w: 7038, size: 19 }) +
      '</w:tr>').join('')) +
    wp('', { despues: 200 }) +
    wtbl(A, cab + cuerpo, { bordeArriba: true }) +
    wp('', { despues: 120 }) +
    totales +
    wp('', { despues: 220 }) +
    wp('CONDICIONES', { bold: true, size: 15, caps: true, color: GRIS, despues: 50 }) +
    wp($('dTerms').value.trim(), { size: 18, despues: 300 }) +
    wp('CC Entertainment · (829) 343-5460 · carolina.caba95@gmail.com · @horaloca_cce',
       { size: 15, color: GRIS, align: 'center' });

  const documento = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"' +
    ' xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"' +
    ' xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">' +
    '<w:body>' + cuerpoDoc +
    '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>' +
    '<w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/>' +
    '</w:sectPr></w:body></w:document>';

  /* la tipografía por defecto del documento: sin esto Word usa Times */
  const estilos = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
    '<w:docDefaults><w:rPrDefault><w:rPr>' +
    '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/>' +
    `<w:color w:val="${TINTA}"/><w:sz w:val="20"/><w:szCs w:val="20"/>` +
    '</w:rPr></w:rPrDefault>' +
    '<w:pPrDefault><w:pPr><w:spacing w:after="60" w:line="240" w:lineRule="auto"/></w:pPr></w:pPrDefault>' +
    '</w:docDefaults>' +
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>' +
    '</w:styles>';

  const tipos = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Default Extension="png" ContentType="image/png"/>' +
    '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
    '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
    '</Types>';
  const rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
    '</Relationships>';
  const relsDoc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
    (logo ? '<Relationship Id="rId10" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/>' : '') +
    '</Relationships>';

  const archivos = [
    { nombre: '[Content_Types].xml', texto: tipos },
    { nombre: '_rels/.rels', texto: rels },
    { nombre: 'word/document.xml', texto: documento },
    { nombre: 'word/styles.xml', texto: estilos },
    { nombre: 'word/_rels/document.xml.rels', texto: relsDoc },
  ];
  if (logo) archivos.push({ nombre: 'word/media/logo.png', datos: logo });

  const blob = armaZip(archivos);
  const limpio = (($('dName').textContent || '').trim() || 'cliente')
    .replace(/[^\w\sáéíóúñÁÉÍÓÚÑ-]/g, '').trim().replace(/\s+/g, '-');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Cotizacion-${num}-${limpio}.docx`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
$('btnWord').addEventListener('click', async () => {
  const b = $('btnWord');
  b.disabled = true;
  const antes = b.textContent;
  b.textContent = 'Preparando…';
  try {
    await persistDoc();
    await descargaWord();
  } finally {
    b.disabled = false;
    b.textContent = antes;
  }
});
$('btnPrint').addEventListener('click', async () => {
  await persistDoc();
  window.print();
});
$('btnDelete').addEventListener('click', async () => {
  if (!confirm(`¿Eliminar el ticket #${current.id}? Esta acción no se puede deshacer.`)) return;
  await dbDelete(current.id);
  TICKETS = TICKETS.filter((x) => x.id !== current.id);
  backToList();
});
function backToList() {
  $('docView').classList.add('hide');
  $('listView').classList.remove('hide');
  $('btnBack').style.display = 'none';
  current = null;
  renderList();
}
$('btnBack').addEventListener('click', backToList);

/* cotización manual: para clientes que llegan directo por WhatsApp */
$('btnNew').addEventListener('click', async () => {
  const k = {
    id: Date.now().toString(36).toUpperCase().slice(-6),
    ts: new Date().toISOString(),
    name: 'Nombre del cliente', phone: '—',
    type: 'Por definir', place: 'Por definir', date: 'Por definir',
    items: [], status: 'nueva', manual: true,
  };
  TICKETS.unshift(k);
  await dbInsert(k);
  openDoc(k.id);
});
