-- ============================================================================
-- Migration 004: `comercios` — RLS reforzada + persistencia de aprobación (FUNC-01)
-- ============================================================================
-- Estado actual (según supabase_schema.sql):
--   - SELECT: solo status = 'approved' (correcto, se mantiene).
--   - INSERT: WITH CHECK (true) — cualquiera puede insertar CUALQUIER status,
--     incluido 'approved', auto-aprobándose. No existe policy de UPDATE, por
--     lo que aprobar/rechazar nunca pudo persistir en la base de datos: el
--     frontend (App.tsx: handleApproveComercio/handleRejectComercio) solo
--     mutaba estado de React en memoria (FUNC-01).
--
-- Objetivo:
--   - Cualquiera puede seguir registrando un comercio, pero forzado a
--     status = 'pending' (ya no puede autoaprobarse).
--   - Staff puede ver todos los comercios (incluidos pending/rejected) además
--     de los aprobados.
--   - Solo staff puede actualizar (aprobar/rechazar/editar) y borrar.
--
-- Columnas nuevas (mínimas, justificadas):
--   approved_at, approved_by, rejection_reason — trazabilidad de quién y
--   cuándo aprobó o rechazó, útil para el módulo de Auditoría que ya existe
--   como tipo en el frontend (AuditLog) pero hoy no tiene de dónde obtener
--   datos reales de esta acción.
--
-- Riesgos:
--   Cualquier formulario del frontend que hoy envíe explícitamente un status
--   distinto de 'pending' al crear un comercio dejará de poder insertar filas
--   (fallará el WITH CHECK). Se verificó src/lib/api/comercios.ts y
--   src/App.tsx (handleRegisterComercio): ambos ya envían status: 'pending'
--   de forma explícita, así que no hay impacto funcional.
--
-- Rollback: ver bloque comentado al final.
-- ============================================================================

alter table comercios add column if not exists approved_at timestamptz;
alter table comercios add column if not exists approved_by uuid references auth.users(id);
alter table comercios add column if not exists rejection_reason text;

drop policy if exists "Cualquiera puede registrar un comercio" on comercios;
create policy "Cualquiera puede registrar un comercio en estado pending"
  on comercios for insert
  with check (status = 'pending');

drop policy if exists "Comercios aprobados visibles para todos" on comercios;
create policy "Comercios aprobados o propios de staff visibles"
  on comercios for select
  using (status = 'approved' or is_staff());

create policy "Staff puede actualizar comercios"
  on comercios for update
  using (is_staff())
  with check (is_staff());

create policy "Staff puede borrar comercios"
  on comercios for delete
  using (is_staff());

-- ============================================================================
-- ROLLBACK
-- ============================================================================
-- drop policy if exists "Cualquiera puede registrar un comercio en estado pending" on comercios;
-- drop policy if exists "Comercios aprobados o propios de staff visibles" on comercios;
-- drop policy if exists "Staff puede actualizar comercios" on comercios;
-- drop policy if exists "Staff puede borrar comercios" on comercios;
-- create policy "Comercios aprobados visibles para todos" on comercios for select using (status = 'approved');
-- create policy "Cualquiera puede registrar un comercio" on comercios for insert with check (true);
-- alter table comercios drop column if exists approved_at;
-- alter table comercios drop column if exists approved_by;
-- alter table comercios drop column if exists rejection_reason;
