import { stripe } from '@/lib/stripe';
import { supabase } from '@/lib/supabase';
import type { Order } from '@/types';

export const paymentService = {
  async createPaymentIntent(order: Order) {
    const intent = await stripe.paymentIntents.create({
      amount: Math.round(order.total * 100),
      currency: 'usd',
      metadata: {
        orderId: order.id,
        userId: order.user_id,
      },
    });

    return intent;
  },

  async confirmPayment(orderId: string, paymentIntentId: string) {
    try {
      const intent = await stripe.paymentIntents.retrieve(paymentIntentId);

      if (intent.status === 'succeeded') {
        const { error } = await supabase
          .from('orders')
          .update({
            payment_status: 'completed',
            updated_at: new Date().toISOString(),
          })
          .eq('id', orderId);

        if (error) throw error;
        return true;
      }

      return false;
    } catch (err) {
      console.error('Payment confirmation error:', err);
      throw err;
    }
  },

  async refundPayment(orderId: string) {
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select('*')
      .eq('id', orderId)
      .single();

    if (orderError) throw orderError;

    const paymentIntentId = (order as any).stripe_payment_intent_id;
    if (!paymentIntentId) {
      throw new Error('No payment intent found for this order');
    }

    const refund = await stripe.refunds.create({
      payment_intent: paymentIntentId,
    });

    if (refund.status === 'succeeded') {
      const { error } = await supabase
        .from('orders')
        .update({
          payment_status: 'refunded',
          updated_at: new Date().toISOString(),
        })
        .eq('id', orderId);

      if (error) throw error;
    }

    return refund;
  },

  async handleWebhookEvent(event: any) {
    switch (event.type) {
      case 'payment_intent.succeeded':
        return this.handlePaymentIntentSucceeded(event.data.object);
      case 'payment_intent.payment_failed':
        return this.handlePaymentIntentFailed(event.data.object);
      case 'charge.refunded':
        return this.handleChargeRefunded(event.data.object);
      default:
        return null;
    }
  },

  private async handlePaymentIntentSucceeded(intent: any) {
    const orderId = intent.metadata.orderId;
    const { error } = await supabase
      .from('orders')
      .update({
        payment_status: 'completed',
        status: 'confirmed',
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId);

    if (error) throw error;
  },

  private async handlePaymentIntentFailed(intent: any) {
    const orderId = intent.metadata.orderId;
    const { error } = await supabase
      .from('orders')
      .update({
        payment_status: 'failed',
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId);

    if (error) throw error;
  },

  private async handleChargeRefunded(charge: any) {
    const orderId = charge.metadata.orderId;
    const { error } = await supabase
      .from('orders')
      .update({
        payment_status: 'refunded',
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId);

    if (error) throw error;
  },
};
