-- ============================================================================
-- Migration 002: Proteger `documentos` (SEC-03)
-- ============================================================================
-- Estado actual (según supabase_schema.sql):
--   - "Admin puede insertar documentos": INSERT ... WITH CHECK (true)
--   - "Admin puede borrar documentos":   DELETE ... USING (true)
--   Ambas abiertas a cualquiera con la anon key, sin relación con `is_staff()`.
--   No existe ninguna policy de UPDATE.
--
-- Objetivo:
--   Solo `is_staff()` puede insertar, actualizar o eliminar documentos.
--   El público sigue pudiendo leer (SELECT ya estaba correctamente abierto).
--
-- Riesgos:
--   El flujo de creación/edición/borrado de documentos en el panel deja de
--   funcionar para cualquiera que NO tenga una sesión de Supabase Auth válida
--   asociada a `staff`. Esto es exactamente el comportamiento deseado: antes
--   "funcionaba" para cualquier visitante, que era el problema de seguridad.
--   Verificar en la implementación de frontend que el panel solo intente estas
--   operaciones después de que `isStaff` sea true (ver AdminDashboardModal.tsx).
--
-- Rollback: ver bloque comentado al final.
-- ============================================================================

drop policy if exists "Admin puede insertar documentos" on documentos;
drop policy if exists "Admin puede borrar documentos" on documentos;

create policy "Staff puede insertar documentos"
  on documentos for insert
  with check (is_staff());

create policy "Staff puede actualizar documentos"
  on documentos for update
  using (is_staff())
  with check (is_staff());

create policy "Staff puede borrar documentos"
  on documentos for delete
  using (is_staff());

-- ============================================================================
-- ROLLBACK
-- ============================================================================
-- drop policy if exists "Staff puede insertar documentos" on documentos;
-- drop policy if exists "Staff puede actualizar documentos" on documentos;
-- drop policy if exists "Staff puede borrar documentos" on documentos;
-- create policy "Admin puede insertar documentos" on documentos for insert with check (true);
-- create policy "Admin puede borrar documentos" on documentos for delete using (true);
