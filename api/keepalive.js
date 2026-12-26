/* ═══ Mantiene despierta la base de datos ═══
   Supabase (plan gratis) pausa un proyecto tras ~7 dias sin actividad y,
   al pausarlo, le quita el dominio: la web deja de guardar cotizaciones.
   Vercel llama a esta funcion una vez al dia (ver "crons" en vercel.json)
   y la consulta cuenta como actividad, asi que el proyecto nunca se pausa.

   La consulta es minima y no expone nada: anon no puede leer tickets
   (RLS lo impide), asi que la respuesta siempre es una lista vacia.
   La key es la publishable, que ya es publica por diseno.
   CommonJS a proposito: el repo no tiene package.json, asi que Vercel
   trata los .js de api/ como CommonJS. */
const SUPABASE = 'https://ovsnjriqopsyboxyqaoz.supabase.co';
const KEY = 'sb_publishable_G5Z6TqEay-PZ8w0TWiq9dA_J64WLawK';

module.exports = async (req, res) => {
  /* Si en Vercel existe la variable CRON_SECRET, Vercel la manda sola a los
     cron como "Authorization: Bearer <CRON_SECRET>". Entonces se exige: asi
     nadie de fuera puede disparar esta funcion a voluntad. Si la variable no
     existe, se sigue respondiendo como siempre para no romper el cron que
     evita que Supabase se pause. */
  const secreto = process.env.CRON_SECRET;
  if (secreto) {
    const dado = String((req.headers && req.headers.authorization) || '');
    const esperado = `Bearer ${secreto}`;
    const a = Buffer.from(dado);
    const b = Buffer.from(esperado);
    if (a.length !== b.length || !require('crypto').timingSafeEqual(a, b)) {
      res.status(401).json({ ok: false, error: 'no autorizado' });
      return;
    }
  }

  const t0 = Date.now();
  try {
    const r = await fetch(`${SUPABASE}/rest/v1/tickets?select=id&limit=1`, {
      headers: { apikey: KEY, Accept: 'application/json' },
    });
    const ok = r.status === 200;
    res.status(ok ? 200 : 503).json({
      ok,
      status: r.status,
      ms: Date.now() - t0,
      cuando: new Date().toISOString(),
    });
  } catch (e) {
    // el detalle queda en los registros de Vercel, no en la respuesta publica
    console.error('keepalive: fallo al consultar Supabase', e);
    res.status(503).json({ ok: false, error: 'no se pudo consultar la base', cuando: new Date().toISOString() });
  }
};
