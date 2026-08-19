import { supabase } from '../supabaseClient';

export interface Comercio {
  id?: string;
  name: string;
  description: string;
  category: string;
  contact_name: string;
  phone: string;
  address: string;
  image_url?: string;
  status?: string;
}

export const getComercios = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase.from('comercios').select('*').eq('status', 'approved').order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching comercios:', error);
    return [];
  }
  return data;
};

export const createComercio = async (comercio: Comercio) => {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase.from('comercios').insert([comercio]);
  if (error) throw error;
  return data;
};

/**
 * Edición general de un comercio (nombre, categoría, teléfono, dirección,
 * descripción, imagen) — distinta de updateComercioStatus, que solo cambia
 * status/approved_at/approved_by/rejection_reason. Mismo patrón: la
 * autorización real la impone la policy "Staff puede actualizar comercios"
 * (migración 004), no se agrega ningún control de acceso paralelo aquí.
 *
 * `updates` solo admite las columnas reales de `comercios` que el formulario
 * de edición del panel expone (ver AdminDashboardModal.tsx); quien llama
 * (App.tsx) es responsable de no incluir campos administrativos como
 * `status`/`approved_at`/`approved_by`/`rejection_reason` aquí — esos se
 * cambian exclusivamente vía updateComercioStatus.
 *
 * Si RLS bloquea la operación (usuario no staff, o el id no existe),
 * Supabase no devuelve un error de red: simplemente actualiza 0 filas. Por
 * eso se verifica explícitamente que `data` tenga al menos una fila antes de
 * considerar la operación exitosa — de lo contrario un bloqueo silencioso de
 * RLS se vería, incorrectamente, como un guardado exitoso en el frontend.
 */
export const updateComercio = async (
  id: string,
  updates: {
    name?: string;
    category?: string;
    phone?: string;
    address?: string;
    description?: string;
    image_url?: string;
  }
) => {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase
    .from('comercios')
    .update(updates)
    .eq('id', id)
    .select();
  if (error) throw error;
  if (!data || data.length === 0) {
    throw new Error('No se pudo actualizar el comercio: no se encontró el registro o no tienes permisos de administrador.');
  }
  return data[0];
};

/**
 * Devuelve TODOS los comercios (pending, approved, rejected), no solo los
 * aprobados. Solo funciona para una sesión con rol `staff`: la policy RLS
 * "Comercios aprobados o propios de staff visibles" (migración 004) exige
 * `status = 'approved' OR is_staff()`. Si quien llama no es staff, esta
 * función simplemente devolverá el mismo subconjunto que getComercios().
 */
export const getAllComercios = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('comercios')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching all comercios:', error);
    return [];
  }
  return data;
};

/**
 * Aprueba o rechaza un comercio de forma persistente en Supabase.
 * La autorización real la impone la policy "Staff puede actualizar
 * comercios" (migración 004): si quien llama no es staff, Supabase
 * devuelve un error y no se actualiza ninguna fila.
 */
export const updateComercioStatus = async (
  id: string,
  status: 'approved' | 'rejected',
  rejectionReason?: string
) => {
  if (!supabase) throw new Error('Supabase not configured');
  const payload: Record<string, any> = {
    status,
    approved_at: status === 'approved' ? new Date().toISOString() : null,
  };
  if (status === 'rejected' && rejectionReason) {
    payload.rejection_reason = rejectionReason;
  }
  const { data: userData } = await supabase.auth.getUser();
  if (userData?.user?.id) {
    payload.approved_by = userData.user.id;
  }
  const { data, error } = await supabase
    .from('comercios')
    .update(payload)
    .eq('id', id)
    .select();
  if (error) throw error;
  return data;
};
