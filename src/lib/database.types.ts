export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          phone: string | null;
          full_name: string;
          avatar_url: string | null;
          role: 'customer' | 'barista' | 'admin' | 'owner';
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['users']['Row']>;
      };
      profiles: {
        Row: {
          id: string;
          user_id: string;
          bio: string | null;
          preferences: Record<string, any> | null;
          loyalty_tier: 'bronze' | 'silver' | 'gold' | 'platinum';
          loyalty_points: number;
          total_spent: number;
          preferred_drink: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database['public']['Tables']['profiles']['Row'],
          'id' | 'created_at' | 'updated_at'
        >;
        Update: Partial<Database['public']['Tables']['profiles']['Row']>;
      };
      menu_items: {
        Row: {
          id: string;
          name: string;
          description: string;
          category: 'coffee' | 'tea' | 'food' | 'pastry' | 'merchandise';
          price: number;
          image_url: string;
          available: boolean;
          preparation_time: number | null;
          ingredients: string[] | null;
          allergens: string[] | null;
          is_vegan: boolean;
          is_gluten_free: boolean;
          customization_options: any | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database['public']['Tables']['menu_items']['Row'],
          'id' | 'created_at' | 'updated_at'
        >;
        Update: Partial<Database['public']['Tables']['menu_items']['Row']>;
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
          items: any;
          subtotal: number;
          tax: number;
          discount: number;
          total: number;
          payment_method: 'card' | 'cash' | 'wallet';
          payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
          delivery_method: 'pickup' | 'delivery' | 'dine-in';
          delivery_address: string | null;
          estimated_ready_time: string | null;
          ready_at: string | null;
          completed_at: string | null;
          notes: string | null;
          promo_code_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database['public']['Tables']['orders']['Row'],
          'id' | 'created_at' | 'updated_at'
        >;
        Update: Partial<Database['public']['Tables']['orders']['Row']>;
      };
      promo_codes: {
        Row: {
          id: string;
          code: string;
          description: string;
          discount_type: 'percentage' | 'fixed';
          discount_value: number;
          max_uses: number | null;
          times_used: number;
          valid_from: string;
          valid_until: string;
          applicable_categories: string[] | null;
          minimum_order_value: number | null;
          active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database['public']['Tables']['promo_codes']['Row'],
          'id' | 'created_at' | 'updated_at'
        >;
        Update: Partial<Database['public']['Tables']['promo_codes']['Row']>;
      };
      loyalty_rewards: {
        Row: {
          id: string;
          user_id: string;
          points: number;
          tier: 'bronze' | 'silver' | 'gold' | 'platinum';
          lifetime_spent: number;
          total_orders: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database['public']['Tables']['loyalty_rewards']['Row'],
          'id' | 'created_at' | 'updated_at'
        >;
        Update: Partial<Database['public']['Tables']['loyalty_rewards']['Row']>;
      };
      store_config: {
        Row: {
          id: string;
          name: string;
          description: string;
          logo_url: string;
          address: string;
          phone: string;
          email: string;
          opening_hours: Record<string, any>;
          currency: string;
          tax_rate: number;
          delivery_fee: number;
          minimum_order_value: number;
          enable_delivery: boolean;
          enable_dine_in: boolean;
          max_concurrent_orders: number;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['store_config']['Row'], 'updated_at'>;
        Update: Partial<Database['public']['Tables']['store_config']['Row']>;
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          type: 'order' | 'promotion' | 'system' | 'loyalty';
          title: string;
          message: string;
          read: boolean;
          action_url: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['notifications']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['notifications']['Row']>;
      };
    };
  };
};
