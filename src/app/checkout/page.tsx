'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { orderService } from '@/services/orderService';
import { paymentService } from '@/services/paymentService';
import Button from '@/components/Button';
import Input from '@/components/Input';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import Spinner from '@/components/Spinner';
import toast from 'react-hot-toast';
import {
  loadStripe,
  EmbeddedCheckoutProvider,
  EmbeddedCheckout,
} from '@stripe/react-stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function CheckoutPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { cart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>(
    'pickup'
  );
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <Card className="text-center">
          <h2 className="text-xl font-semibold">Please sign in to checkout</h2>
          <Button
            className="mt-4"
            onClick={() => router.push('/login')}
          >
            Go to Sign In
          </Button>
        </Card>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <Card className="text-center">
          <h2 className="text-xl font-semibold">Your cart is empty</h2>
          <Button
            className="mt-4"
            onClick={() => router.push('/menu')}
          >
            Continue Shopping
          </Button>
        </Card>
      </div>
    );
  }

  const handleCheckout = async () => {
    try {
      setLoading(true);

      if (deliveryMethod === 'delivery' && !deliveryAddress) {
        toast.error('Please enter a delivery address');
        return;
      }

      const orderItems = cart.items.map((item) => ({
        id: item.id,
        menu_item_id: item.menu_item_id,
        menu_item: item.menu_item,
        quantity: item.quantity,
        customizations: item.customizations,
        special_instructions: item.special_instructions,
        price: item.price,
      }));

      const order = await orderService.createOrder(
        user!.id,
        orderItems,
        deliveryMethod,
        paymentMethod
      );

      if (paymentMethod === 'card') {
        const paymentIntent = await paymentService.createPaymentIntent(order);
        router.push(
          `/payment/${order.id}?clientSecret=${paymentIntent.client_secret}`
        );
      } else {
        toast.success('Order placed successfully!');
        clearCart();
        router.push(`/order/${order.id}`);
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Checkout failed'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Method */}
          <Card>
            <h2 className="text-lg font-semibold mb-4">Delivery Method</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="delivery"
                  value="pickup"
                  checked={deliveryMethod === 'pickup'}
                  onChange={(e) =>
                    setDeliveryMethod(e.target.value as 'pickup' | 'delivery')
                  }
                />
                <span className="font-medium">Pick up in store</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="delivery"
                  value="delivery"
                  checked={deliveryMethod === 'delivery'}
                  onChange={(e) =>
                    setDeliveryMethod(e.target.value as 'pickup' | 'delivery')
                  }
                />
                <span className="font-medium">Delivery</span>
              </label>
            </div>

            {deliveryMethod === 'delivery' && (
              <Input
                label="Delivery Address"
                placeholder="123 Main St, City, State 12345"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="mt-4"
                required
              />
            )}
          </Card>

          {/* Payment Method */}
          <Card>
            <h2 className="text-lg font-semibold mb-4">Payment Method</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value as 'card' | 'cash')
                  }
                />
                <span className="font-medium">Credit Card</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value as 'card' | 'cash')
                  }
                />
                <span className="font-medium">Pay in store</span>
              </label>
            </div>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card className="sticky top-20">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

            <div className="space-y-2 max-h-64 overflow-y-auto mb-4 pb-4 border-b">
              {cart.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.quantity}x {item.menu_item.name}
                  </span>
                  <span className="font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>${cart.subtotal.toFixed(2)}</span>
              </div>
              {deliveryMethod === 'delivery' && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span>$5.00</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span>${cart.tax.toFixed(2)}</span>
              </div>

              <div className="border-t pt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span className="text-xl text-primary-600">
                  ${(
                    cart.total +
                    (deliveryMethod === 'delivery' ? 5 : 0)
                  ).toFixed(2)}
                </span>
              </div>
            </div>

            <Button
              className="mt-6 w-full"
              onClick={handleCheckout}
              isLoading={loading}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Place Order'}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
