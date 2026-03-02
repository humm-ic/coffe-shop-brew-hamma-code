'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Card from './Card';
import Badge from './Badge';
import Rating from './Rating';
import type { MenuItem } from '@/types';

interface MenuCardProps {
  item: MenuItem;
  onAddToCart?: () => void;
}

export default function MenuCard({ item, onAddToCart }: MenuCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card hoverable className="overflow-hidden">
        <div className="relative mb-4 h-40 w-full overflow-hidden rounded-lg bg-gray-100">
          <Image
            src={item.image_url}
            alt={item.name}
            fill
            className="object-cover"
          />
          {!item.available && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
              <span className="text-xl font-bold text-white">Unavailable</span>
            </div>
          )}
        </div>

        <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
        <p className="mt-1 text-sm text-gray-600 line-clamp-2">
          {item.description}
        </p>

        <div className="mt-3 flex gap-2">
          {item.is_vegan && <Badge variant="success">Vegan</Badge>}
          {item.is_gluten_free && <Badge variant="info">GF</Badge>}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-primary-600">
            ${item.price.toFixed(2)}
          </span>
          <Rating value={4} readonly size="sm" />
        </div>

        <button
          onClick={onAddToCart}
          disabled={!item.available}
          className="mt-4 w-full rounded-lg bg-primary-600 py-2 text-center font-medium text-white transition-colors hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Add to Cart
        </button>
      </Card>
    </motion.div>
  );
}
