export interface User {
  id: string;
  email: string;
  phone?: string;
  full_name: string;
  avatar_url?: string;
  role: 'customer' | 'barista' | 'admin' | 'owner';
  created_at: string;
  updated_at: string;
}

export interface Profile extends User {
  bio?: string;
  preferences?: Record<string, any>;
  loyalty_tier?: 'bronze' | 'silver' | 'gold' | 'platinum';
  loyalty_points: number;
  total_spent: number;
  preferred_drink?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'coffee' | 'tea' | 'food' | 'pastry' | 'merchandise';
  price: number;
  image_url: string;
  available: boolean;
  preparation_time?: number;
  ingredients?: string[];
  allergens?: string[];
  is_vegan?: boolean;
  is_gluten_free?: boolean;
  customization_options?: CustomizationOption[];
  created_at: string;
  updated_at: string;
}

export interface CustomizationOption {
  id: string;
  name: string;
  type: 'size' | 'temperature' | 'syrup' | 'milk' | 'extras';
  choices: CustomizationChoice[];
  required: boolean;
}

export interface CustomizationChoice {
  id: string;
  name: string;
  price_modifier?: number;
}

export interface CartItem {
  id: string;
  menu_item_id: string;
  menu_item: MenuItem;
  quantity: number;
  customizations: Record<string, string>;
  special_instructions?: string;
  price: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  promo_code?: string;
}

export interface Order {
  id: string;
  user_id: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  items: OrderItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  payment_method: 'card' | 'cash' | 'wallet';
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
  delivery_method: 'pickup' | 'delivery' | 'dine-in';
  delivery_address?: string;
  estimated_ready_time?: string;
  ready_at?: string;
  completed_at?: string;
  notes?: string;
  promo_code_id?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  menu_item_id: string;
  menu_item: MenuItem;
  quantity: number;
  customizations: Record<string, string>;
  special_instructions?: string;
  price: number;
}

export interface Payment {
  id: string;
  order_id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed' | 'refunded';
  payment_method: string;
  stripe_payment_intent_id?: string;
  created_at: string;
  updated_at: string;
}

export interface PromoCode {
  id: string;
  code: string;
  description: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  max_uses?: number;
  times_used: number;
  valid_from: string;
  valid_until: string;
  applicable_categories?: string[];
  minimum_order_value?: number;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LoyaltyReward {
  id: string;
  user_id: string;
  points: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  lifetime_spent: number;
  total_orders: number;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: 'order' | 'promotion' | 'system' | 'loyalty';
  title: string;
  message: string;
  read: boolean;
  action_url?: string;
  created_at: string;
}

export interface StoreConfig {
  id: string;
  name: string;
  description: string;
  logo_url: string;
  address: string;
  phone: string;
  email: string;
  opening_hours: OpeningHours;
  currency: string;
  tax_rate: number;
  delivery_fee: number;
  minimum_order_value: number;
  enable_delivery: boolean;
  enable_dine_in: boolean;
  max_concurrent_orders: number;
  updated_at: string;
}

export interface OpeningHours {
  [key: string]: {
    open: string;
    close: string;
    closed?: boolean;
  };
}

export interface AnalyticsData {
  total_revenue: number;
  total_orders: number;
  average_order_value: number;
  popular_items: MenuItem[];
  sales_by_category: Record<string, number>;
  peak_hours: string[];
  customer_retention: number;
  new_customers: number;
}

export interface ReviewResponse {
  success: boolean;
  message?: string;
  data?: any;
}

export interface ApiErrorResponse {
  error: string;
  code?: string;
  details?: Record<string, any>;
}
