import { supabase } from '../supabaseClient';

export interface Noticia {
  id?: string;
  title: string;
  summary: string;
  content: string;
  image_url: string;
  category: string;
  published_at?: string;
}

export const getNoticias = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase.from('noticias').select('*').order('published_at', { ascending: false });
  if (error) {
    console.error('Error fetching noticias:', error);
    return [];
  }
  return data;
};

export const deleteNews = async (id: string) => {
  if (!supabase) return;
  const { error } = await supabase.from('noticias').delete().eq('id', id);
  if (error) throw error;
};
