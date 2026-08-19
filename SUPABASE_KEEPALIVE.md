# Automatización Supabase Keep-Alive (GitHub Actions)

Este documento detalla el funcionamiento, configuración y mantenimiento del sistema automatizado de **Keep-Alive** para la base de datos de **Supabase** de la JAC Villas de Granada.

---

## 1. ¿Qué hace este sistema?

Este sistema ejecuta un flujo de trabajo ligero y automatizado en **GitHub Actions** dos veces por semana (**Lunes y Jueves** a las 06:00 UTC, con intervalos garantizados de 3 a 4 días; ~cada 4-5 días) y a petición manual. Realiza una consulta `GET` de solo lectura (`SELECT id FROM noticias LIMIT 1`) directamente a la API REST de Supabase.

- **Solo Lectura:** No crea, modifica ni elimina registros en la base de datos.
- **Ligero e Inofensivo:** Descarga como máximo 1 identificador de la tabla `noticias`, consumiendo menos de 1 KB de transferencia.
- **Sin Interferencia:** No altera la experiencia de usuario ni afecta el funcionamiento del portal web o los módulos administrativos.

---

## 2. ¿Por qué existe?

En el **plan Free de Supabase**, los proyectos que no registran actividad o consultas durante 7 días continuos entran automáticamente en estado de **pausa por inactividad** (*paused*), lo que requeriría que un administrador ingrese manualmente al dashboard de Supabase para reactivar la base de datos.

Este workflow genera una solicitud periódica de actividad real para mantener el servicio activo y disponible para la comunidad.

> **Aviso Importante:** Esta automatización ayuda a mantener la actividad dentro de los parámetros actuales del plan Free, pero **no garantiza** la disponibilidad si Supabase modifica unilateralmente sus políticas de uso, cuotas o condiciones de inactividad.

---

## 3. Configuración de GitHub Secrets

Para que el flujo funcione sin exponer credenciales en el código fuente, debes registrar las claves en los secretos de tu repositorio de GitHub:

### Pasos:
1. Ve a tu repositorio en **GitHub**.
2. Dirígete a la pestaña **Settings** (Configuración).
3. En el menú lateral izquierdo, haz clic en **Secrets and variables** → **Actions**.
4. Haz clic en el botón verde **New repository secret**.
5. Agrega los dos secretos requeridos (detallados en la siguiente sección).

---

## 4. Secretos Requeridos

| Nombre del Secreto | Descripción | Ejemplo / Origen |
| :--- | :--- | :--- |
| `SUPABASE_URL` | La URL HTTPS de tu proyecto en Supabase. | `https://xyzprojectid.supabase.co` |
| `SUPABASE_ANON_KEY` | La clave pública anónima (*anon public key*) de Supabase. | `eyJhbGciOi...` (Encuéntrala en Supabase Dashboard → Settings → API) |

> 🔒 **Seguridad:** 
> - **NUNCA** utilices ni agregues la `service_role` key para este workflow.
> - La clave pública `anon` es suficiente y segura para realizar lecturas públicas.

---

## 5. Ejecución Manual (`workflow_dispatch`)

Puedes probar la conexión en cualquier momento antes de esperar al cron automático:

1. En tu repositorio de GitHub, ve a la pestaña **Actions**.
2. En la lista de flujos de la izquierda, selecciona **Supabase Keep Alive**.
3. Haz clic en el botón desplegable **Run workflow** (lado derecho).
4. Selecciona la rama principal (`main`) y pulsa **Run workflow**.

---

## 6. ¿Cómo revisar los Logs?

1. En la pestaña **Actions**, haz clic en la ejecución más reciente del workflow.
2. Haz clic en el trabajo **Supabase Ping (Keep-Alive)**.
3. Despliega el paso **Validar Secretos y Ejecutar Consulta Keep-Alive**.
4. Podrás verificar:
   - Fecha y hora UTC de la ejecución.
   - Host de destino.
   - Código HTTP de respuesta (`HTTP 200`).
   - Estado de éxito o error del reintento.

> Los secretos y tokens están protegidos y enmascarados por GitHub Actions, evitando cualquier fuga en los registros públicos.

---

## 7. ¿Cómo cambiar la frecuencia?

El horario programado se define en el archivo `.github/workflows/supabase-keepalive.yml` mediante la sintaxis `cron`:

```yaml
on:
  schedule:
    # Se ejecuta Lunes y Jueves a las 06:00 UTC (intervalos continuos de 3 a 4 días)
    - cron: '0 6 * * 1,4'
```

- **Lunes y Jueves (Recomendado - intervalos de 3 y 4 días):** `- cron: '0 6 * * 1,4'`
- **Lunes y Viernes (intervalos de 4 y 3 días):** `- cron: '0 6 * * 1,5'`
- **Lunes, Miércoles y Viernes:** `- cron: '0 6 * * 1,3,5'`
- **Cada 4 días exactos mediante selector semanal:** `- cron: '0 6 * * 1,5'`

---

## 8. ¿Cómo desactivar el sistema?

Si migras a un plan de pago (Supabase Pro) o ya no requieres la automatización:

1. Ve a **Actions** en tu repositorio de GitHub.
2. Selecciona **Supabase Keep Alive**.
3. Haz clic en el menú de los tres puntos (`...`) en la esquina superior derecha del flujo y selecciona **Disable workflow**.
4. O alternativamente, elimina el archivo `.github/workflows/supabase-keepalive.yml`.
