import { supabase } from '@/lib/supabase';
import type { Order, OrderItem } from '@/types';

export const orderService = {
  async createOrder(
    userId: string,
    items: OrderItem[],
    deliveryMethod: string,
    paymentMethod: string,
    promoCodeId?: string
  ) {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    let discount = 0;

    if (promoCodeId) {
      const { data: promo } = await supabase
        .from('promo_codes')
        .select('*')
        .eq('id', promoCodeId)
        .single();

      if (promo) {
        if (promo.discount_type === 'percentage') {
          discount = (subtotal * promo.discount_value) / 100;
        } else {
          discount = promo.discount_value;
        }
      }
    }

    const total = subtotal + tax - discount;

    const { data, error } = await supabase
      .from('orders')
      .insert({
        user_id: userId,
        items,
        subtotal,
        tax,
        discount,
        total,
        delivery_method: deliveryMethod,
        payment_method: paymentMethod,
        payment_status: 'pending',
        status: 'pending',
        promo_code_id: promoCodeId,
      })
      .select()
      .single();

    if (error) throw error;
    return data as Order;
  },

  async getOrder(orderId: string) {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('id', orderId)
      .single();

    if (error) throw error;
    return data as Order;
  },

  async getUserOrders(userId: string, limit = 20) {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data as Order[];
  },

  async updateOrderStatus(orderId: string, status: Order['status']) {
    const { data, error } = await supabase
      .from('orders')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;
    return data as Order;
  },

  async updateOrderPaymentStatus(orderId: string, status: Order['payment_status']) {
    const { data, error } = await supabase
      .from('orders')
      .update({ payment_status: status, updated_at: new Date().toISOString() })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;
    return data as Order;
  },

  async cancelOrder(orderId: string) {
    const { data, error } = await supabase
      .from('orders')
      .update({
        status: 'cancelled',
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;
    return data as Order;
  },
};
