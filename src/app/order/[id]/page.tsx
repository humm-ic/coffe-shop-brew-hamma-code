'use client';

import React from 'react';
import { useOrder } from '@/hooks/useOrder';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import Spinner from '@/components/Spinner';
import Button from '@/components/Button';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'framer-motion';

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const { order, loading, error } = useOrder(params.id);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <Card className="text-center">
          <p className="text-red-600">Failed to load order details</p>
        </Card>
      </div>
    );
  }

  const statusSteps = ['pending', 'confirmed', 'preparing', 'ready', 'completed'];
  const currentStatusIndex = statusSteps.indexOf(order.status);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Order #{order.id.slice(0, 8)}</h1>
        <p className="mt-2 text-gray-600">
          Placed {formatDistanceToNow(new Date(order.created_at), { addSuffix: true })}
        </p>
      </div>

      {/* Status Timeline */}
      <Card className="mb-8">
        <h2 className="font-semibold text-gray-900 mb-6">Order Status</h2>
        <div className="space-y-4">
          {statusSteps.map((step, index) => (
            <motion.div
              key={step}
              className="flex items-center gap-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div
                className={`h-10 w-10 rounded-full flex items-center justify-center text-white font-semibold ${
                  index <= currentStatusIndex
                    ? 'bg-primary-600'
                    : 'bg-gray-300'
                }`}
              >
                ✓
              </div>
              <div>
                <p className="capitalize font-medium">{step}</p>
                {index === currentStatusIndex && (
                  <p className="text-sm text-primary-600">Current Status</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Order Details */}
      <div className="grid gap-8 md:grid-cols-2">
        {/* Items */}
        <Card>
          <h2 className="font-semibold text-gray-900 mb-4">Order Items</h2>
          <div className="space-y-3">
            {order.items.map((item: any) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-600">
                  {item.quantity}x {item.menu_item.name}
                </span>
                <span className="font-medium">${item.price.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Summary */}
        <Card>
          <h2 className="font-semibold text-gray-900 mb-4">Order Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax</span>
              <span>${order.tax.toFixed(2)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-${order.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t pt-3 flex justify-between font-semibold">
              <span>Total</span>
              <span className="text-primary-600">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Delivery Info */}
      <Card className="mt-8">
        <h2 className="font-semibold text-gray-900 mb-4">Delivery Information</h2>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-600">Method</p>
            <p className="font-medium capitalize">{order.delivery_method}</p>
          </div>
          {order.delivery_address && (
            <div>
              <p className="text-sm text-gray-600">Address</p>
              <p className="font-medium">{order.delivery_address}</p>
            </div>
          )}
          {order.estimated_ready_time && (
            <div>
              <p className="text-sm text-gray-600">Ready By</p>
              <p className="font-medium">
                {new Date(order.estimated_ready_time).toLocaleTimeString()}
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Payment Info */}
      <Card className="mt-8">
        <h2 className="font-semibold text-gray-900 mb-4">Payment Information</h2>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Method</span>
            <span className="capitalize">{order.payment_method}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Status</span>
            <Badge variant={order.payment_status === 'completed' ? 'success' : 'warning'}>
              {order.payment_status}
            </Badge>
          </div>
        </div>
      </Card>

      {/* Actions */}
      {order.status !== 'completed' && order.status !== 'cancelled' && (
        <div className="mt-8 flex gap-4">
          <Button variant="outline">Contact Support</Button>
          <Button variant="danger">Cancel Order</Button>
        </div>
      )}
    </div>
  );
}
