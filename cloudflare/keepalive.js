/* ═══ Mantiene despierta la base de datos ═══
   Supabase (plan gratis) pausa un proyecto tras ~7 dias sin actividad y, al
   pausarlo, le quita el dominio: la web deja de guardar cotizaciones. Este
   Worker hace una consulta minima una vez al dia (cron de abajo) y esa
   consulta cuenta como actividad, asi que el proyecto nunca se pausa.

   No tiene manejador "fetch" a proposito: no hay direccion publica que
   nadie pueda llamar, solo lo dispara el reloj de Cloudflare. Por eso aqui
   no hace falta el CRON_SECRET que si necesitaba la version de Vercel.

   La key es la publishable (publica por diseno) y anon no puede leer
   tickets: las politicas RLS lo impiden, asi que la respuesta va vacia. */
const SUPABASE = 'https://ovsnjriqopsyboxyqaoz.supabase.co';
const KEY = 'sb_publishable_G5Z6TqEay-PZ8w0TWiq9dA_J64WLawK';

export default {
  async scheduled(evento, env, ctx) {
    ctx.waitUntil((async () => {
      const t0 = Date.now();
      try {
        const r = await fetch(`${SUPABASE}/rest/v1/tickets?select=id&limit=1`, {
          headers: { apikey: KEY, Accept: 'application/json' },
        });
        console.log(`keepalive: ${r.status} en ${Date.now() - t0} ms`);
      } catch (e) {
        console.error('keepalive: fallo al consultar Supabase', e);
      }
    })());
  },
};
