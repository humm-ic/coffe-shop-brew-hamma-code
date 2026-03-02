import { supabase } from '@/lib/supabase';
import type { PromoCode } from '@/types';

export const promoService = {
  async validatePromoCode(code: string, orderValue: number) {
    const { data, error } = await supabase
      .from('promo_codes')
      .select('*')
      .eq('code', code.toUpperCase())
      .single();

    if (error) {
      throw new Error('Promo code not found');
    }

    const promo = data as PromoCode;

    if (!promo.active) {
      throw new Error('Promo code is not active');
    }

    const now = new Date();
    if (new Date(promo.valid_from) > now) {
      throw new Error('Promo code is not valid yet');
    }

    if (new Date(promo.valid_until) < now) {
      throw new Error('Promo code has expired');
    }

    if (promo.max_uses && promo.times_used >= promo.max_uses) {
      throw new Error('Promo code usage limit reached');
    }

    if (promo.minimum_order_value && orderValue < promo.minimum_order_value) {
      throw new Error(
        `Minimum order value of $${promo.minimum_order_value} required`
      );
    }

    return promo;
  },

  async getDiscountAmount(
    code: string,
    orderValue: number
  ): Promise<number> {
    const promo = await this.validatePromoCode(code, orderValue);

    if (promo.discount_type === 'percentage') {
      return (orderValue * promo.discount_value) / 100;
    } else {
      return Math.min(promo.discount_value, orderValue);
    }
  },

  async incrementPromoUsage(promoId: string) {
    const { error } = await supabase
      .from('promo_codes')
      .update({ times_used: supabase.rpc('increment', { value: 1 }) })
      .eq('id', promoId);

    if (error) throw error;
  },
};
