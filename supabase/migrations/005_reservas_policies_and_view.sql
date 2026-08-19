-- ============================================================================
-- Migration 005: `reservas` — separar disponibilidad pública de datos
-- privados (SEC-02) + persistencia de aprobación/rechazo (FUNC-01)
-- ============================================================================
-- Estado actual (según supabase_schema.sql):
--   - "Cualquiera puede consultar una reserva": SELECT ... USING (true).
--     Con la anon key (pública por diseño), cualquiera puede leer
--     resident_name, resident_email, resident_phone de TODAS las reservas.
--   - No existe policy de UPDATE, por lo que aprobar/rechazar una reserva
--     nunca pudo persistir (mismo patrón que comercios, FUNC-01).
--
-- Se verificaron los consumidores del calendario/disponibilidad pública antes
-- de este cambio:
--   - src/lib/availabilityEngine.ts (parseReservationSchedule) solo usa
--     id, date, timeRange, status, eventType. NO usa nombre/correo/teléfono.
--   - src/pages/SalonCalendarPage.tsx delega en availabilityEngine y no
--     renderiza directamente nombre/correo/teléfono de terceros.
--   Conclusión: la vista pública puede excluir todos los campos personales
--   sin romper el calendario de disponibilidad.
--
-- Objetivo:
--   - La tabla base `reservas` deja de ser legible públicamente: solo staff.
--   - Se crea la vista `reservas_disponibilidad` con únicamente
--     id, event_date, start_time, end_time, event_type, status — sin ningún
--     dato personal — y se le da SELECT público.
--
-- Riesgos:
--   El frontend debe dejar de leer la tabla `reservas` completa para pintar
--   el calendario/disponibilidad pública y usar la vista en su lugar
--   (cambio de código correspondiente en src/lib/api/reservas.ts / App.tsx,
--   fuera de este archivo SQL). Mientras ese cambio de frontend no se aplique
--   junto con esta migración, el calendario público quedaría sin datos.
--
--   Nota sobre "buscar mi reserva anterior por nombre" en
--   src/components/SalonReservation.tsx: esa búsqueda ya dependía de campos
--   (radicateCode, applicantEmail, applicantPhone) que la consulta actual del
--   frontend a Supabase NUNCA mapeaba (ver App.tsx, mapeo de reservas), por lo
--   que esa búsqueda cross-sesión ya era poco fiable antes de esta migración.
--   Esta migración no empeora esa función preexistente; solo dejará de
--   exponer, además, el nombre completo de terceros en el intento.
--
-- Rollback: ver bloque comentado al final.
-- ============================================================================

alter table reservas add column if not exists approved_at timestamptz;
alter table reservas add column if not exists approved_by uuid references auth.users(id);

drop policy if exists "Cualquiera puede consultar una reserva" on reservas;
create policy "Staff puede consultar todas las reservas"
  on reservas for select
  using (is_staff());

drop policy if exists "Cualquiera puede crear una reserva" on reservas;
create policy "Cualquiera puede crear una reserva pendiente"
  on reservas for insert
  with check (status = 'pending');

create policy "Staff puede actualizar reservas"
  on reservas for update
  using (is_staff())
  with check (is_staff());

create policy "Staff puede borrar reservas"
  on reservas for delete
  using (is_staff());

-- ----------------------------------------------------------------------------
-- Vista pública de disponibilidad (sin datos personales).
-- ----------------------------------------------------------------------------
-- IMPORTANTE: esta vista se crea SIN `security_invoker`, es decir, en su
-- modo por defecto. Esto es intencional: una vista sin security_invoker se
-- ejecuta con los privilegios de su propietario (el rol que corre esta
-- migración, típicamente `postgres`), por lo que puede leer todas las filas
-- de `reservas` internamente sin quedar sujeta a la policy
-- "Staff puede consultar todas las reservas" que acabamos de crear. Así, un
-- visitante anónimo puede consultar la VISTA (que no expone columnas
-- personales) aunque no pueda consultar la TABLA base directamente.
-- Si en el futuro alguien agrega `security_invoker = true` a esta vista,
-- dejará de funcionar para el público (porque heredaría el RLS restringido
-- de la tabla base) — se documenta aquí para evitar ese error.
create or replace view reservas_disponibilidad as
select
  id,
  event_date,
  start_time,
  end_time,
  event_type,
  status
from reservas;

grant select on reservas_disponibilidad to anon, authenticated;

-- ============================================================================
-- ROLLBACK
-- ============================================================================
-- revoke select on reservas_disponibilidad from anon, authenticated;
-- drop view if exists reservas_disponibilidad;
-- drop policy if exists "Staff puede actualizar reservas" on reservas;
-- drop policy if exists "Staff puede borrar reservas" on reservas;
-- drop policy if exists "Cualquiera puede crear una reserva pendiente" on reservas;
-- drop policy if exists "Staff puede consultar todas las reservas" on reservas;
-- create policy "Cualquiera puede crear una reserva" on reservas for insert with check (true);
-- create policy "Cualquiera puede consultar una reserva" on reservas for select using (true);
-- alter table reservas drop column if exists approved_at;
-- alter table reservas drop column if exists approved_by;
