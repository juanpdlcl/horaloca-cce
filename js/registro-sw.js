/* Registra el modo a prueba de fallos (sw.js). Antes iba en linea en
   index.html y cotiza/index.html; se saco a este archivo para poder quitar
   'unsafe-inline' de script-src en la CSP. */
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
