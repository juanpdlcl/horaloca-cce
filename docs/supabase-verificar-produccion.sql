-- ═══════════════════════════════════════════════════════════════════════════
-- Verificación del estado REAL de la base en producción (solo lectura)
--
-- Pégalo en Supabase → SQL Editor y ejecuta los bloques uno por uno.
-- Ninguna consulta modifica nada: todo son SELECT sobre el catálogo.
-- Ninguna muestra el secreto del panel ni correos: solo longitudes y conteos.
--
-- Qué deberías ver si el endurecimiento (docs/supabase-endurecer.sql) está
-- aplicado:
--   · tickets: RLS activo; la ÚNICA policy es un INSERT para anon.
--   · admin_config: RLS activo y forzado, sin policies y sin grants.
--   · anon: solo INSERT en tickets, y solo en las columnas
--     (id, ts, name, phone, type, place, date, items, status).
--   · authenticated: nada en tickets ni en admin_config.
--   · Las funciones admin_* son SECURITY DEFINER, con search_path fijado, y
--     comprueban p_secret contra admin_config.
-- ═══════════════════════════════════════════════════════════════════════════


-- 1 · RLS de las tablas de public (activo / forzado)
select c.relname                as tabla,
       c.relrowsecurity         as rls_activo,
       c.relforcerowsecurity    as rls_forzado
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind in ('r', 'p')
order by 1;


-- 2 · Todas las policies del esquema public
select tablename, policyname, permissive, roles, cmd,
       qual       as using_expr,
       with_check as with_check_expr
from pg_policies
where schemaname = 'public'
order by tablename, policyname;


-- 3 · Permisos de TABLA para anon y authenticated (y PUBLIC)
select grantee, table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and grantee in ('anon', 'authenticated', 'PUBLIC')
order by grantee, table_name, privilege_type;


-- 4 · Permisos de COLUMNA para anon y authenticated (y PUBLIC)
select grantee, table_name, column_name, privilege_type
from information_schema.column_privileges
where table_schema = 'public'
  and grantee in ('anon', 'authenticated', 'PUBLIC')
order by grantee, table_name, privilege_type, column_name;


-- 5 · Funciones del esquema public: quién puede ejecutarlas y cómo corren
select p.proname                                   as funcion,
       pg_get_function_identity_arguments(p.oid)    as argumentos,
       p.prosecdef                                  as security_definer,
       p.proconfig                                  as config_search_path,
       has_function_privilege('anon', p.oid, 'execute')          as anon_ejecuta,
       has_function_privilege('authenticated', p.oid, 'execute') as authenticated_ejecuta
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
order by 1;


-- 6 · Código real de las funciones admin_* y de tickets_guard
--     (revisa que todas llamen a admin_check / comparen p_secret, y que
--      admin_insert_ticket EXISTA: el panel la usa para el alta manual)
select p.proname as funcion,
       pg_get_functiondef(p.oid) as definicion
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and (p.proname like 'admin\_%' or p.proname in ('tickets_guard', 'rl_check'))
order by 1;


-- 7 · Triggers de tickets (tickets_guard debe aparecer, BEFORE INSERT)
select tgname as trigger, tgenabled as estado,
       pg_get_triggerdef(t.oid) as definicion
from pg_trigger t
where t.tgrelid = 'public.tickets'::regclass
  and not t.tgisinternal;


-- 8 · admin_config: cuántos secretos hay y su LONGITUD (nunca el valor)
--     Lo sano: exactamente 1 fila, de 32 caracteres o más.
select count(*)                     as filas,
       min(char_length(secret))     as longitud_min,
       max(char_length(secret))     as longitud_max
from public.admin_config;


-- 9 · Registros de Auth (Supabase Authentication)
--     El sitio NO usa usuarios de Auth: el panel va con enlace privado. Si
--     aquí aparecen usuarios que no creaste, los registros están abiertos.
--     (La opción en sí no se puede leer por SQL: compruébala en
--      Authentication → Sign In / Providers → "Allow new users to sign up",
--      que debería estar APAGADA.)
select count(*)                                   as usuarios,
       count(*) filter (where created_at > now() - interval '30 days') as nuevos_30_dias,
       min(created_at)                            as primero,
       max(created_at)                            as ultimo,
       count(*) filter (where is_anonymous)       as anonimos
from auth.users;

--     Por proveedor de inicio de sesión (sin correos)
select coalesce(raw_app_meta_data ->> 'provider', '(sin proveedor)') as proveedor,
       count(*) as usuarios
from auth.users
group by 1
order by 2 desc;
