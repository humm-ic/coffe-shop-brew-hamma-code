import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { MenuItem } from '@/types';

interface UseMenuOptions {
  category?: string;
  search?: string;
}

export const useMenu = (options?: UseMenuOptions) => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        let query = supabase.from('menu_items').select('*').eq('available', true);

        if (options?.category) {
          query = query.eq('category', options.category);
        }

        const { data, error: err } = await query;

        if (err) throw err;

        let filtered = data || [];

        if (options?.search) {
          const searchTerm = options.search.toLowerCase();
          filtered = filtered.filter(
            (item) =>
              item.name.toLowerCase().includes(searchTerm) ||
              item.description.toLowerCase().includes(searchTerm)
          );
        }

        setItems(filtered);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch menu'));
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [options?.category, options?.search]);

  return { items, loading, error };
};
