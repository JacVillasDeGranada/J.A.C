# Validación de Migraciones 001–006 (antes de ejecutar en Supabase real)

> Esto NO se ha ejecutado contra ningún proyecto de Supabase real. Son archivos `.sql` en `supabase/migrations/` listos para que la JAC los aplique (SQL Editor de Supabase o CLI) cuando lo autorice, en orden 001→006.

## Orden de ejecución (obligatorio)
`001 → 002 → 003 → 004 → 005 → 006` — todas dependen de `is_staff()`, creada en 001.

## Resumen por migración

| # | Tablas afectadas | Policies eliminadas | Policies creadas | Funciones | Vistas | Columnas nuevas | Datos que se conservan |
|---|---|---|---|---|---|---|---|
| 001 | `staff` (nueva) | — | `staff`: SELECT propia fila | `is_staff()` | — | — | N/A (tabla nueva) |
| 002 | `documentos` | Insert/Delete públicos | Staff: insert/update/delete | — | — | — | Todos los documentos existentes intactos |
| 003 | `noticias`, `galeria` | — (ninguna existía) | Staff: insert/update/delete en ambas | — | — | — | Todo el contenido existente intacto |
| 004 | `comercios` | Insert público abierto, Select "approved" | Insert solo `pending`, Select approved+staff, Update/Delete staff | — | — | `approved_at`, `approved_by`, `rejection_reason` (nullable) | Todas las filas existentes intactas; columnas nuevas quedan `NULL` en filas antiguas |
| 005 | `reservas` | Select público abierto, Insert público abierto | Select solo staff, Insert solo `pending`, Update/Delete staff | — | `reservas_disponibilidad` (pública, sin PII) | `approved_at`, `approved_by` (nullable) | Todas las filas existentes intactas |
| 006 | `pqrs` | Select público abierto | Select solo staff, Update staff | `get_pqrs_by_radicate_code()` | — | `response`, `updated_at` (nullable) | Todas las filas existentes intactas |

## Verificación de riesgos de escalada de privilegios / fuga de datos

- **`staff`**: sin policy de INSERT/UPDATE/DELETE → deny-by-default de Postgres. Ningún usuario, ni siquiera autenticado, puede insertarse a sí mismo como staff desde la API. ✔
- **`is_staff()`**: `security definer`, propietario = rol de migración (no `anon`/`authenticated`), `search_path` fijo a `public` (evita *search_path hijacking*), depende exclusivamente de `auth.uid()` (JWT verificado por Supabase) — nada que el cliente controle. ✔
- **`get_pqrs_by_radicate_code()`**: parametrizada (`=`, no concatenación → sin SQL injection), `limit 1`, devuelve solo columnas no administrativas, no permite enumerar. ✔
- **`reservas_disponibilidad`**: vista sin `security_invoker`, expone únicamente `id, event_date, start_time, end_time, event_type, status` — se verificó campo por campo contra `src/lib/availabilityEngine.ts`, que es el único consumidor real del calendario público, y no necesita más que eso. ✔ Ningún dato personal expuesto.
- **`comercios`/`reservas` INSERT**: forzado a `status = 'pending'` vía `WITH CHECK` → nadie puede autoaprobarse insertando directamente `status = 'approved'`. ✔
- Ninguna migración usa `DROP TABLE`, `DELETE`, ni borra columnas o filas existentes. Todas las `ALTER TABLE ... ADD COLUMN` son con `IF NOT EXISTS` y sin `NOT NULL`, por lo que no pueden fallar por datos existentes ni requieren backfill. ✔

## Pendiente antes de ejecutar en producción
1. Aplicar 001–006 en el SQL Editor de Supabase (o vía CLI) en orden.
2. Insertar manualmente al primer administrador en `staff` (instrucciones al final de `001_staff_and_is_staff.sql`) — **si se salta este paso, el panel admin queda inaccesible para todos** hasta hacerlo.
3. Desplegar los cambios de frontend/backend correspondientes (siguiente bloque de este mismo trabajo) para que el cliente use `reservas_disponibilidad`, `get_pqrs_by_radicate_code`, y el nuevo login de staff — de lo contrario el sitio público perdería datos que antes leía directo de las tablas ahora restringidas.
