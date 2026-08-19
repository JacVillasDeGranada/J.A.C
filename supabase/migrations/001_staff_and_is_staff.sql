-- ============================================================================
-- Migration 001: Tabla `staff` + función de autorización `is_staff()`
-- ============================================================================
-- Objetivo:
--   Introducir un sistema de roles real, vinculado a auth.users, que reemplace
--   la autenticación de administrador basada en localStorage + contraseña
--   hardcodeada (SEC-01).
--
-- Tablas afectadas:
--   Nueva tabla `staff`.
--
-- Policies afectadas:
--   Nueva policy de SELECT sobre `staff` (cada usuario solo ve su propia fila).
--   No se agregan policies de INSERT/UPDATE/DELETE: la gestión de staff se
--   hace fuera de la aplicación (ver notas de despliegue), así ningún usuario
--   autenticado puede auto-convertirse en administrador desde el cliente.
--
-- Riesgos:
--   Ninguno sobre datos existentes (tabla nueva, no toca otras tablas).
--   IMPORTANTE: hasta que se inserte manualmente al primer administrador en
--   esta tabla (ver instrucciones al final de este archivo), NADIE podrá
--   pasar is_staff() y el panel de administración quedará inaccesible para
--   todos. Insertar al primer admin ANTES o INMEDIATAMENTE DESPUÉS de aplicar
--   las migraciones 002-006 (que dependen de is_staff()).
--
-- Rollback: ver bloque comentado al final de este archivo.
-- ============================================================================

create table if not exists staff (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  role       text not null default 'admin',
  active     boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now())
);

alter table staff enable row level security;

-- Cada usuario autenticado solo puede ver su propia fila de staff.
-- Esto permite que el frontend pregunte "¿soy staff?" sin exponer jamás
-- la lista completa de administradores a través de la API pública.
create policy "Un usuario puede ver su propia fila de staff"
  on staff for select
  using (user_id = auth.uid());

-- No se crean policies de insert/update/delete a propósito: por defecto,
-- PostgREST/Supabase deniega cualquier operación sin una policy que la
-- permita explícitamente. La gestión de miembros de staff (agregar, quitar,
-- desactivar) se hace desde la consola de Supabase o con la service_role key
-- en un script controlado fuera del navegador — nunca desde la app pública.

-- ----------------------------------------------------------------------------
-- Función de autorización central.
-- ----------------------------------------------------------------------------
-- - security definer: permite que la función lea `staff` sin quedar sujeta a
--   la policy de SELECT de `staff` (que solo permite ver la fila propia), y
--   sin que cada policy que la use tenga que repetir la subconsulta.
-- - set search_path = public: evita que un search_path manipulado en la sesión
--   redirija la función hacia un objeto `staff` falso creado en otro schema
--   (ataque clásico de "search_path hijacking" sobre funciones SECURITY DEFINER).
-- - stable: la función no modifica datos y su resultado es estable dentro de
--   una misma transacción, lo cual permite que el planner la optimice al
--   usarla repetidamente en varias policies de una misma consulta.
-- - Se apoya en auth.uid(), que proviene del JWT verificado criptográficamente
--   por Supabase/PostgREST, no de ningún dato enviado libremente por el cliente.
create or replace function is_staff()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from staff
    where user_id = auth.uid()
      and active = true
  );
$$;

-- La función es propiedad del rol que ejecuta esta migración (normalmente
-- `postgres` en Supabase), NUNCA de `anon` ni `authenticated`. Esto es lo que
-- le permite bypasear la RLS de `staff` en su propia consulta interna sin que
-- un cliente pueda lograr el mismo bypass directamente.
--
-- Se restringen y luego se otorgan explícitamente los permisos de ejecución,
-- para dejar documentado y auditable quién puede invocar la función (en vez
-- de depender del EXECUTE TO PUBLIC que Postgres otorga por defecto).
revoke all on function is_staff() from public;
grant execute on function is_staff() to authenticated, anon;
-- Nota: otorgar EXECUTE a `anon` es seguro: para un visitante anónimo,
-- auth.uid() es NULL, por lo que la subconsulta nunca encuentra coincidencia
-- y is_staff() siempre devuelve false. No existe ninguna forma de que un
-- usuario, autenticado o no, altere el resultado de esta función desde el
-- cliente: no depende de metadata editable ni de ningún valor enviado en la
-- petición, solo del JWT ya verificado y del contenido real de `staff`.

-- ============================================================================
-- CÓMO CREAR EL PRIMER ADMINISTRADOR (paso manual, fuera de la aplicación)
-- ============================================================================
-- No se inventa aquí ninguna cuenta ni contraseña. Pasos recomendados:
--
-- 1. La persona que será administradora debe registrarse UNA VEZ mediante el
--    flujo normal de la aplicación (Supabase Auth): la pantalla de registro
--    existente en /login o /registro (src/pages/auth/RegisterPage.tsx), con
--    su correo real y una contraseña que ella elija. Esto crea su fila en
--    auth.users de forma segura, con la contraseña ya hasheada por Supabase
--    (nunca pasa por nuestro código ni se guarda en texto plano en ningún lado).
--
-- 2. Una vez registrada, un operador con acceso al panel de Supabase (SQL
--    Editor del proyecto, o la service_role key en un script de un solo uso)
--    debe ejecutar:
--
--      insert into staff (user_id, role, active)
--      values (
--        (select id from auth.users where email = 'correo-del-admin@dominio.com'),
--        'admin',
--        true
--      );
--
-- 3. A partir de ese momento, esa cuenta podrá iniciar sesión en
--    /servicios (o donde esté el login) con su correo y contraseña, y el
--    panel de administración (AdminDashboardModal) se habilitará porque
--    is_staff() evaluará true para su auth.uid().
--
-- Si ya existe una cuenta de correo institucional conocida
-- (villasdegranada2026@gmail.com aparece hoy como remitente/destinatario de
-- notificaciones en server.ts), se recomienda registrar esa misma cuenta de
-- correo mediante Supabase Auth y luego insertarla en `staff` siguiendo los
-- pasos anteriores. No se creó ni se asumió ninguna contraseña para esa
-- cuenta: debe definirla la propia JAC al registrarse.
--
-- ============================================================================
-- ROLLBACK
-- ============================================================================
-- revoke all on function is_staff() from authenticated, anon;
-- drop function if exists is_staff();
-- drop policy if exists "Un usuario puede ver su propia fila de staff" on staff;
-- drop table if exists staff;
