# Panel administrativo: enlace privado

El panel (`/admin`) no pide contraseña: se abre con un **enlace privado**.

    https://horaloca-cce.vercel.app/admin#k=<secreto>

## Por qué es distinto de como estaba antes

Antes la clave estaba **escrita dentro de `admin/index.html`**, que es una
página pública: cualquiera que abriera el código fuente la leía. Ese era el
fallo, no el hecho de tener un enlace.

Ahora el secreto vive en dos sitios y en ninguno más:

1. En la tabla `admin_config` de Supabase, que no es consultable por la API
   (RLS activo y forzado, y sin permisos para `anon` ni `authenticated`).
2. En el enlace que guarda el dueño.

En el código **no está**. Quien abra `/admin` sin el enlace no ve nada.

El secreto viaja después de la almohadilla (`#`), que el navegador **no manda
al servidor**: no queda en los registros de Vercel ni de ningún intermediario.
La primera vez se guarda en ese dispositivo y se borra de la barra de
direcciones, así que después basta con abrir `/admin`.

**Solo vale la forma `/admin#k=<secreto>`.** La forma vieja `/admin?k=<secreto>`
ya no se acepta, porque lo que va tras `?` sí llega al servidor y queda en
registros. Si alguien abre un enlace con `?k=`, la página lo borra de la barra
sin usarlo y muestra el mismo aviso que con un enlace inválido.

Como la barra se limpia al entrar, **no copies el enlace desde la barra de
direcciones** para mandarlo: ahí ya no está el secreto. Guarda el enlace
completo en un sitio seguro (por ejemplo, un gestor de contraseñas) y
compártelo desde ahí.

## Lo que hay que tener claro

- **Quien tenga el enlace, entra.** No se puede dar acceso a una persona y
  quitárselo solo a ella: el secreto es uno solo.
- Si se reenvía por WhatsApp, se comparte la pantalla o se sincroniza el
  historial del navegador, el acceso se va con él.
- No hay registro de quién entró ni cuándo.

Si algún día hace falta cerrar el acceso a alguien en concreto, el paso es
pasar a inicio de sesión con correo y contraseña (Supabase Authentication).

## Cambiar el secreto

Si el enlace se filtra, se cambia en un minuto desde el editor SQL de
Supabase y el enlace viejo deja de servir al instante:

```sql
delete from public.admin_config;
insert into public.admin_config (secret) values ('<secreto-nuevo-largo>');
```

Genera el secreto nuevo con algo que no sea adivinable, por ejemplo:

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

## Cómo está montado

- El código del panel está en `admin/app.js` (fuera del HTML, para que la
  CSP no tenga que permitir scripts en línea).
- `admin/app.js` lee el secreto **solo** de `location.hash` con la forma
  `#k=<secreto>` y limpia la barra al instante con
  `history.replaceState(null, '', location.pathname)`. Un `?k=` en la
  dirección se borra igual, pero no se usa.
- Un secreto nuevo que llega por `#k=` **no reemplaza** al guardado hasta que
  la base lo acepta (se prueba primero con `admin_tickets`). Si la base lo
  rechaza, el guardado se conserva: si había uno bueno, el panel abre con él
  y avisa de que ese enlace no es válido; si no había ninguno, se muestra el
  aviso de enlace inválido. Si no hay red al probarlo, el nuevo no se guarda
  y hay que volver a abrir el enlace cuando haya conexión.
- El secreto bueno se guarda en `localStorage` (`cce-panel-k`) de ese
  dispositivo. "Cerrar sesión" lo borra.
- Todas las operaciones pasan por funciones `SECURITY DEFINER` que comprueban
  el secreto contra `admin_config`: `admin_tickets`, `admin_insert_ticket`,
  `admin_update_ticket`, `admin_delete_ticket`.
- La tabla `tickets` no es accesible directamente: `anon` solo puede
  **insertar** (el cotizador público). Leer, editar y borrar exige el secreto.
- Si la base rechaza (400/401/403) el secreto **guardado** — por ejemplo,
  porque se cambió en `admin_config` —, se borra de ese dispositivo y se
  vuelve al aviso de acceso privado.
- Para comprobar cómo está de verdad la base en producción, ejecuta
  `docs/supabase-verificar-produccion.sql` (solo lectura).
