import { supabase } from '../supabaseClient';

export interface GaleriaItem {
  id?: string;
  title: string;
  image_url: string;
  category: string;
  created_at?: string;
}

export const getGaleria = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase.from('galeria').select('*').order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching galeria:', error);
    return [];
  }
  return data;
};
