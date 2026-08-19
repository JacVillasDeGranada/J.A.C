-- ============================================================================
-- Migration 003: Policies de escritura para `noticias` y `galeria` (staff only)
-- ============================================================================
-- Estado actual (según supabase_schema.sql):
--   Ambas tablas solo tienen una policy de SELECT público. No existe ninguna
--   policy de INSERT/UPDATE/DELETE, por lo que con RLS activo esas
--   operaciones ya deberían fallar hoy para cualquiera, incluido el panel de
--   administración (deleteNews en src/lib/api/noticias.ts). Esta migración
--   corrige esa funcionalidad rota a la vez que dictamina explícitamente
--   quién puede escribir.
--
-- Objetivo:
--   Público: solo lectura (sin cambios).
--   Staff: puede crear, editar y borrar noticias y elementos de galería.
--
-- Riesgos: bajo. Es aditivo, no quita acceso de lectura a nadie.
--
-- Rollback: ver bloque comentado al final.
-- ============================================================================

create policy "Staff puede insertar noticias"
  on noticias for insert
  with check (is_staff());

create policy "Staff puede actualizar noticias"
  on noticias for update
  using (is_staff())
  with check (is_staff());

create policy "Staff puede borrar noticias"
  on noticias for delete
  using (is_staff());

create policy "Staff puede insertar galeria"
  on galeria for insert
  with check (is_staff());

create policy "Staff puede actualizar galeria"
  on galeria for update
  using (is_staff())
  with check (is_staff());

create policy "Staff puede borrar galeria"
  on galeria for delete
  using (is_staff());

-- ============================================================================
-- ROLLBACK
-- ============================================================================
-- drop policy if exists "Staff puede insertar noticias" on noticias;
-- drop policy if exists "Staff puede actualizar noticias" on noticias;
-- drop policy if exists "Staff puede borrar noticias" on noticias;
-- drop policy if exists "Staff puede insertar galeria" on galeria;
-- drop policy if exists "Staff puede actualizar galeria" on galeria;
-- drop policy if exists "Staff puede borrar galeria" on galeria;
