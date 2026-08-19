import { supabase } from '../supabaseClient';

export interface PQRS {
  id?: string;
  radicate_code?: string;
  type: string;
  subject: string;
  description: string;
  applicant_name: string;
  applicant_email: string;
  applicant_phone?: string;
  status?: string;
  created_at?: string;
}

export const createPQRS = async (pqrs: PQRS) => {
  // If no radicate_code is provided, generate a 6-digit random number
  const radCode = pqrs.radicate_code || Math.floor(100000 + Math.random() * 900000).toString();
  // IMPORTANTE: no se encadena `.select()` aquí a propósito. Desde la
  // migración 006, `pqrs` ya no tiene SELECT público (solo staff, para
  // proteger nombre/correo/teléfono de los vecinos) — un visitante anónimo
  // SÍ puede insertar (policy "Cualquiera puede crear un PQRS"), pero
  // `.insert().select()` le pide a PostgREST que además lea de vuelta la
  // fila recién creada, y esa lectura sí requiere SELECT. Sin permiso de
  // SELECT, PostgREST rechaza la operación completa con un error de RLS
  // (aunque el INSERT en sí sería válido), y el PQRS nunca llega a
  // guardarse. No se necesita volver a abrir el SELECT: el radicado ya se
  // generó aquí mismo (radCode), así que no hace falta que la base de
  // datos lo devuelva.
  const { error } = await supabase.from('pqrs').insert([{ ...pqrs, radicate_code: radCode }]);
  if (error) throw error;
  // No tenemos `id` ni `created_at` reales de vuelta (ver nota arriba: no
  // hacemos SELECT). El llamador (PqrsSection.tsx) ya tiene sus propios
  // valores de respaldo para estos dos campos cuando vienen undefined.
  return [{ radicate_code: radCode, id: undefined as string | undefined, created_at: undefined as string | undefined }];
};

/**
 * @deprecated Desde la migración 006, `pqrs` solo es legible por staff
 * (contiene nombre, correo, teléfono y descripción del solicitante). Esta
 * función solo devolverá filas si quien llama tiene una sesión de staff
 * válida. Para que un visitante consulte el estado de SU PROPIO PQRS, usar
 * getPqrsByRadicateCode().
 */
export const getPQRS = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase.from('pqrs').select('*').order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching pqrs:', error);
    return [];
  }
  return data;
};

/**
 * Consulta pública y controlada del estado de un PQRS mediante su código de
 * radicado, usando la función RPC `get_pqrs_by_radicate_code` (migración
 * 006). No requiere sesión. Devuelve como máximo una fila con solo los
 * campos necesarios para mostrarle al solicitante su propio trámite (nunca
 * el listado completo ni datos de otros PQRS).
 */
export const getPqrsByRadicateCode = async (code: string) => {
  if (!supabase) return null;
  const { data, error } = await supabase.rpc('get_pqrs_by_radicate_code', { p_code: code });
  if (error) {
    console.error('Error fetching PQRS by radicate code:', error);
    return null;
  }
  return data && data.length > 0 ? data[0] : null;
};

/**
 * Actualiza el estado y/o la respuesta de un PQRS. Solo funciona con una
 * sesión de staff: la policy "Staff puede actualizar PQRS" (migración 006)
 * exige is_staff().
 */
export const updatePqrsStatus = async (id: string, status: string, response?: string) => {
  if (!supabase) throw new Error('Supabase not configured');
  const payload: Record<string, any> = {
    status,
    updated_at: new Date().toISOString(),
  };
  if (response !== undefined) {
    payload.response = response;
  }
  const { data, error } = await supabase.from('pqrs').update(payload).eq('id', id).select();
  if (error) throw error;
  return data;
};

/**
 * Traduce los valores de estado heredados que aún puedan existir en filas
 * antiguas ('open' / 'in_progress' / 'resolved', del esquema original) al
 * conjunto de etiquetas en español que usa la interfaz (PQRS['status'] en
 * src/types.ts). Cualquier valor ya guardado en español (p. ej. porque se
 * escribió desde el panel de administración después de esta migración) se
 * devuelve sin cambios.
 */
export const mapPqrsStatus = (dbStatus: string | null | undefined): string => {
  const legacyMap: Record<string, string> = {
    open: 'Recibida',
    in_progress: 'En proceso',
    resolved: 'Cerrada',
  };
  if (!dbStatus) return 'Recibida';
  return legacyMap[dbStatus] || dbStatus;
};