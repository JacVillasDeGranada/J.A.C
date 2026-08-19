-- ============================================================================
-- Migration 006: `pqrs` — RLS reforzada (SEC-02) + consulta pública controlada
-- ============================================================================
-- Estado actual (según supabase_schema.sql):
--   - "Cualquiera puede consultar un PQRS": SELECT ... USING (true).
--     Con la anon key, cualquiera puede leer applicant_name, applicant_email,
--     applicant_phone y description de TODOS los PQRS radicados — el hallazgo
--     más crítico de la Fase 1 (exposición de PII de vecinos).
--   - No existen columnas `response` ni `updated_at`, aunque el frontend
--     (types.ts: PQRS.response, PQRS.updatedAt; AdminDashboardModal.tsx:
--     onRespondPqrs) ya asume que el staff puede guardar una respuesta.
--     Se agregan aquí como columnas nuevas y aditivas.
--
-- Objetivo:
--   - Nadie fuera de staff puede hacer SELECT sobre la tabla completa.
--   - Se mantiene INSERT abierto (radicar sin login sigue funcionando).
--   - Se agrega una función RPC `get_pqrs_by_radicate_code` para que el
--     propio autor pueda consultar el estado de SU PQRS con el código que
--     recibió al radicar, sin exponer el resto de la tabla.
--
-- Sobre el radicado actual: se verificó src/components/PqrsSection.tsx — el
-- código se genera en el cliente como
--   Math.floor(100000 + Math.random() * 900000).toString()
-- es decir, un número de 6 dígitos (100000-999999, ~900.000 combinaciones).
-- No es criptográficamente aleatorio y es técnicamente adivinable por fuerza
-- bruta si alguien automatiza intentos contra el RPC. Igual que con
-- cualquier "token de acceso por posesión del código", la función se limita
-- a devolver una única fila, sin permitir listar ni enumerar, para
-- minimizar el impacto. Se recomienda (P1) agregar rate limiting a este RPC
-- específico y, si se desea mayor robustez, ampliar el espacio del código o
-- exigir un segundo dato (p. ej. el correo del solicitante) para consultarlo.
--
-- Riesgos:
--   El panel de administración deja de poder listar PQRS sin una sesión de
--   staff válida (correcto: antes "funcionaba" para cualquiera). La consulta
--   pública por radicado en PqrsSection.tsx debe pasar a usar esta función
--   (cambio de frontend correspondiente, fuera de este archivo SQL).
--
-- Rollback: ver bloque comentado al final.
-- ============================================================================

alter table pqrs add column if not exists response text;
alter table pqrs add column if not exists updated_at timestamptz;

drop policy if exists "Cualquiera puede consultar un PQRS" on pqrs;
create policy "Staff puede consultar todos los PQRS"
  on pqrs for select
  using (is_staff());

create policy "Staff puede actualizar PQRS"
  on pqrs for update
  using (is_staff())
  with check (is_staff());

-- No se agrega policy de DELETE: los PQRS se conservan como histórico
-- (ni siquiera staff puede borrarlos desde la API pública en esta fase).

-- ----------------------------------------------------------------------------
-- Función RPC de consulta pública por radicado.
-- ----------------------------------------------------------------------------
-- - Recibe el código como parámetro tipado (p_code text) y lo compara con
--   `=`, nunca concatenado dentro de SQL dinámico: no hay superficie de SQL
--   injection posible con esta forma.
-- - `limit 1`: nunca puede devolver más de una fila.
-- - Solo devuelve las columnas necesarias para que el propio autor vea el
--   estado y la respuesta de la JAC — nunca applicant_name/email/phone (que
--   igual ya conoce, porque son suyos, pero no se incluyen por minimización
--   de datos: no son necesarios para este caso de uso).
-- - security definer + search_path fijo, mismo razonamiento que is_staff().
create or replace function get_pqrs_by_radicate_code(p_code text)
returns table (
  radicate_code text,
  type text,
  subject text,
  description text,
  status text,
  response text,
  created_at timestamptz
)
language sql
security definer
set search_path = public
stable
as $$
  select radicate_code, type, subject, description, status, response, created_at
  from pqrs
  where radicate_code = p_code
  limit 1;
$$;

revoke all on function get_pqrs_by_radicate_code(text) from public;
grant execute on function get_pqrs_by_radicate_code(text) to anon, authenticated;

-- ============================================================================
-- ROLLBACK
-- ============================================================================
-- revoke all on function get_pqrs_by_radicate_code(text) from anon, authenticated;
-- drop function if exists get_pqrs_by_radicate_code(text);
-- drop policy if exists "Staff puede actualizar PQRS" on pqrs;
-- drop policy if exists "Staff puede consultar todos los PQRS" on pqrs;
-- create policy "Cualquiera puede consultar un PQRS" on pqrs for select using (true);
-- alter table pqrs drop column if exists response;
-- alter table pqrs drop column if exists updated_at;
