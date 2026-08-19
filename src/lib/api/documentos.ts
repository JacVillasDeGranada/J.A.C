import { supabase } from '../supabaseClient';

export interface Documento {
  id?: string;
  title: string;
  category: string;
  file_url: string;
  file_name?: string;
  published_date: string;
  description?: string;
}

export const getDocumentos = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase.from('documentos').select('*').order('published_date', { ascending: false });
  if (error) {
    console.error('Error fetching documentos:', error);
    return [];
  }
  return data;
};

export const createDocumento = async (doc: Documento) => {
  const { data, error } = await supabase.from('documentos').insert([doc]).select();
  if (error) throw error;
  return data;
};

export const deleteDocumento = async (id: string) => {
  const { error } = await supabase.from('documentos').delete().eq('id', id);
  if (error) throw error;
  return true;
};
