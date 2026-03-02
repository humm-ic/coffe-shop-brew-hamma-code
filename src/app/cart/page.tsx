'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/hooks/useCart';
import { useRouter } from 'next/navigation';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Input from '@/components/Input';
import { TrashIcon, MinusIcon, PlusIcon } from '@heroicons/react/outline';
import { motion } from 'framer-motion';

export default function CartPage() {
  const { cart, removeItem, updateItem, clearCart } = useCart();
  const router = useRouter();
  const [promoCode, setPromoCode] = React.useState('');

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Your cart is empty</h1>
          <p className="mt-2 text-gray-600">
            Start adding items from our menu to get started
          </p>
          <Link href="/menu">
            <Button className="mt-6">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {cart.items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Card className="flex gap-4">
                  <div className="relative h-20 w-20 flex-shrink-0 rounded-lg bg-gray-100">
                    <Image
                      src={item.menu_item.image_url}
                      alt={item.menu_item.name}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {item.menu_item.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      ${item.price.toFixed(2)} each
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateItem(item.id, {
                            quantity: Math.max(1, item.quantity - 1),
                          })
                        }
                        className="rounded-md bg-gray-200 p-1 hover:bg-gray-300"
                      >
                        <MinusIcon className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateItem(item.id, {
                            quantity: item.quantity + 1,
                          })
                        }
                        className="rounded-md bg-gray-200 p-1 hover:bg-gray-300"
                      >
                        <PlusIcon className="h-4 w-4" />
                      </button>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto text-red-600 hover:text-red-700"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Promo Code */}
          <Card>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1"
              />
              <Button>Apply</Button>
            </div>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card className="sticky top-20">
            <h2 className="text-lg font-semibold text-gray-900">Order Summary</h2>

            <div className="mt-6 space-y-4 border-t border-gray-200 pt-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${cart.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">${cart.tax.toFixed(2)}</span>
              </div>
              {cart.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-${cart.discount.toFixed(2)}</span>
                </div>
              )}

              <div className="border-t border-gray-200 pt-4 flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-2xl font-bold text-primary-600">
                  ${cart.total.toFixed(2)}
                </span>
              </div>
            </div>

            <Button
              className="mt-6 w-full"
              onClick={() => router.push('/checkout')}
            >
              Proceed to Checkout
            </Button>

            <button
              onClick={clearCart}
              className="mt-2 w-full text-sm text-red-600 hover:text-red-700"
            >
              Clear Cart
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}
