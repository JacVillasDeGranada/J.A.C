import { supabase } from '../supabaseClient';

export interface Reserva {
  id?: string;
  resident_name: string;
  resident_email: string;
  resident_phone: string;
  event_type: string;
  event_date: string; // YYYY-MM-DD
  start_time: string; // HH:MM
  end_time: string;   // HH:MM
  attendees_count?: number;
  status?: string;
}

export const createReserva = async (reserva: Reserva) => {
  const { data, error } = await supabase.from('reservas').insert([reserva]);
  if (error) throw error;
  return data;
};

/**
 * Edición general de una reserva (solicitante, tipo de evento, fecha,
 * horario, estado) — distinta de updateReservaStatus, que solo cambia
 * status/approved_at/approved_by desde los botones de aprobar/rechazar.
 * Mismo patrón: la autorización real la impone la policy "Staff puede
 * actualizar reservas" (migración 005).
 *
 * `updates` solo admite columnas reales de `reservas`. Nota: el formulario
 * de edición del panel también captura "Casa / Apto", pero la tabla
 * `reservas` no tiene ninguna columna equivalente en el esquema actual — no
 * se agrega una columna nueva aquí (fuera de alcance: no se debe modificar
 * Supabase), así que ese campo se mantiene solo en la UI y no se persiste.
 *
 * Igual que en updateComercio: si RLS bloquea la operación, Supabase
 * actualiza 0 filas sin devolver un error de red, así que se verifica
 * explícitamente que `data` tenga al menos una fila antes de considerar la
 * operación exitosa.
 */
export const updateReserva = async (
  id: string,
  updates: {
    resident_name?: string;
    event_type?: string;
    event_date?: string;
    start_time?: string;
    end_time?: string;
    status?: string;
  }
) => {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase
    .from('reservas')
    .update(updates)
    .eq('id', id)
    .select();
  if (error) throw error;
  if (!data || data.length === 0) {
    throw new Error('No se pudo actualizar la reserva: no se encontró el registro o no tienes permisos de administrador.');
  }
  return data[0];
};

/**
 * @deprecated Desde la migración 005, la tabla `reservas` ya no es
 * públicamente legible (contiene datos personales: nombre, correo,
 * teléfono). Esta función solo devolverá filas si quien llama tiene una
 * sesión de staff válida. Para el calendario/disponibilidad pública, usar
 * getReservasDisponibilidad(). Para el panel de administración, usar
 * getAllReservas().
 */
export const getReservas = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase.from('reservas').select('*').order('event_date', { ascending: true });
  if (error) {
    console.error('Error fetching reservas:', error);
    return [];
  }
  return data;
};

/**
 * Disponibilidad pública del salón comunal: solo fecha, hora, tipo de
 * evento y estado. Lee de la vista `reservas_disponibilidad` (migración
 * 005), que nunca expone nombre, correo, teléfono ni ningún otro dato
 * personal del solicitante. Segura para usar sin sesión (visitantes).
 */
export const getReservasDisponibilidad = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('reservas_disponibilidad')
    .select('*')
    .order('event_date', { ascending: true });
  if (error) {
    console.error('Error fetching reservas_disponibilidad:', error);
    return [];
  }
  return data;
};

/**
 * Listado completo de reservas (con datos personales) para el panel de
 * administración. Solo funciona con una sesión de staff: la policy "Staff
 * puede consultar todas las reservas" (migración 005) exige is_staff().
 */
export const getAllReservas = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('reservas')
    .select('*')
    .order('event_date', { ascending: true });
  if (error) {
    console.error('Error fetching all reservas:', error);
    return [];
  }
  return data;
};

/**
 * Aprueba o rechaza una reserva de forma persistente en Supabase. La
 * autorización real la impone la policy "Staff puede actualizar reservas"
 * (migración 005).
 */
export const updateReservaStatus = async (id: string, status: 'approved' | 'rejected') => {
  if (!supabase) throw new Error('Supabase not configured');
  const payload: Record<string, any> = {
    status,
    approved_at: status === 'approved' ? new Date().toISOString() : null,
  };
  const { data: userData } = await supabase.auth.getUser();
  if (userData?.user?.id) {
    payload.approved_by = userData.user.id;
  }
  const { data, error } = await supabase
    .from('reservas')
    .update(payload)
    .eq('id', id)
    .select();
  if (error) throw error;
  return data;
};
