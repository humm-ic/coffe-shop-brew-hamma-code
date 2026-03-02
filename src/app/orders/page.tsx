'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import Spinner from '@/components/Spinner';
import { formatDistanceToNow } from 'date-fns';
import { useEffect, useState } from 'react';
import type { Order } from '@/types';

export default function OrdersPage() {
  const { user, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || !user) return;

    const fetchOrders = async () => {
      try {
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setOrders(data as Order[]);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <Card className="text-center">
          <h2 className="text-xl font-semibold">Please sign in to view your orders</h2>
          <Link href="/login">
            <Button className="mt-4">Sign In</Button>
          </Link>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <Card className="text-center">
          <h2 className="text-xl font-semibold">No orders yet</h2>
          <p className="mt-2 text-gray-600">Start by ordering from our menu</p>
          <Link href="/menu">
            <Button className="mt-4">Browse Menu</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'ready':
        return 'info';
      case 'preparing':
        return 'warning';
      case 'cancelled':
        return 'danger';
      default:
        return 'default';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Orders</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <Link key={order.id} href={`/order/${order.id}`}>
            <Card hoverable className="cursor-pointer">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-gray-900">Order #{order.id.slice(0, 8)}</h3>
                    <Badge variant={getStatusColor(order.status as any)}>
                      {order.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-gray-600">
                    {formatDistanceToNow(new Date(order.created_at), {
                      addSuffix: true,
                    })}
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary-600">
                    ${order.total.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600 capitalize">
                    {order.delivery_method}
                  </p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
