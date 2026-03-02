import { supabase } from '@/lib/supabase';
import type { LoyaltyReward } from '@/types';

const POINTS_PER_DOLLAR = 1;
const TIER_THRESHOLDS = {
  bronze: 0,
  silver: 500,
  gold: 1500,
  platinum: 3000,
};

export const loyaltyService = {
  async getUserLoyalty(userId: string) {
    const { data, error } = await supabase
      .from('loyalty_rewards')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data as LoyaltyReward | null;
  },

  async addPoints(userId: string, amount: number) {
    const loyalty = await this.getUserLoyalty(userId);
    const points = Math.floor(amount * POINTS_PER_DOLLAR);

    if (loyalty) {
      const newPoints = loyalty.points + points;
      const newLifetimeSpent = loyalty.lifetime_spent + amount;
      const tier = this.calculateTier(newLifetimeSpent);

      const { data, error } = await supabase
        .from('loyalty_rewards')
        .update({
          points: newPoints,
          lifetime_spent: newLifetimeSpent,
          total_orders: loyalty.total_orders + 1,
          tier,
        })
        .eq('user_id', userId)
        .select()
        .single();

      if (error) throw error;
      return data as LoyaltyReward;
    } else {
      const { data, error } = await supabase
        .from('loyalty_rewards')
        .insert({
          user_id: userId,
          points,
          lifetime_spent: amount,
          total_orders: 1,
          tier: 'bronze',
        })
        .select()
        .single();

      if (error) throw error;
      return data as LoyaltyReward;
    }
  },

  async redeemPoints(userId: string, pointsToRedeem: number) {
    const loyalty = await this.getUserLoyalty(userId);

    if (!loyalty || loyalty.points < pointsToRedeem) {
      throw new Error('Insufficient loyalty points');
    }

    const { data, error } = await supabase
      .from('loyalty_rewards')
      .update({
        points: loyalty.points - pointsToRedeem,
      })
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;
    return data as LoyaltyReward;
  },

  calculateTier(
    lifetimeSpent: number
  ): 'bronze' | 'silver' | 'gold' | 'platinum' {
    if (lifetimeSpent >= TIER_THRESHOLDS.platinum) return 'platinum';
    if (lifetimeSpent >= TIER_THRESHOLDS.gold) return 'gold';
    if (lifetimeSpent >= TIER_THRESHOLDS.silver) return 'silver';
    return 'bronze';
  },

  getTierBenefits(tier: string) {
    const benefits: Record<string, string[]> = {
      bronze: ['1 point per $1 spent'],
      silver: ['1.25 points per $1 spent', '5% discount on purchases'],
      gold: ['1.5 points per $1 spent', '10% discount on purchases', 'Free drink on birthday'],
      platinum: [
        '2 points per $1 spent',
        '15% discount on purchases',
        'Free drink on birthday',
        'Priority support',
      ],
    };
    return benefits[tier] || [];
  },
};
