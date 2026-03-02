import { supabase } from '@/lib/supabase';
import type { MenuItem } from '@/types';

export const menuService = {
  async getMenuItems(category?: string) {
    let query = supabase.from('menu_items').select('*').eq('available', true);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query.order('name', { ascending: true });

    if (error) throw error;
    return data as MenuItem[];
  },

  async getMenuItemById(id: string) {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data as MenuItem;
  },

  async searchMenuItems(query: string) {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .eq('available', true)
      .or(`name.ilike.%${query}%,description.ilike.%${query}%`);

    if (error) throw error;
    return data as MenuItem[];
  },

  async getMenuCategories() {
    const { data, error } = await supabase
      .from('menu_items')
      .select('category')
      .eq('available', true)
      .distinct();

    if (error) throw error;
    return Array.from(new Set((data as any[]).map((d) => d.category)));
  },
};
