'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Button from '@/components/Button';

export default function Home() {
  const features = [
    {
      title: 'Fast Ordering',
      description: 'Order ahead and pick up your coffee in minutes',
      icon: '',
    },
    {
      title: 'Loyalty Rewards',
      description: 'Earn points on every purchase and redeem for free drinks',
      icon: '',
    },
    {
      title: 'Real-time Tracking',
      description: 'Follow your order from brew to pickup',
      icon: '',
    },
    {
      title: 'Personalization',
      description: 'Customize your drink exactly how you like it',
      icon: '',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl font-bold text-gray-900 sm:text-6xl"
          >
            Your Favorite Coffee,
            <span className="text-primary-600"> On Demand</span>
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="mt-4 text-xl text-gray-600"
          >
            Order ahead, customize your drink, and skip the line with BrewHub
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="mt-8 flex justify-center gap-4"
          >
            <Link href="/menu">
              <Button size="lg">Start Ordering</Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-center text-3xl font-bold text-gray-900"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Why Choose BrewHub?
          </motion.h2>

          <motion.div
            className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="rounded-lg border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl">{feature.icon}</div>
                <h3 className="mt-4 font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl font-bold text-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Ready for Your Next Coffee?
          </motion.h2>
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Link href="/menu">
              <Button
                size="lg"
                variant="primary"
                className="bg-white text-primary-600 hover:bg-gray-100"
              >
                Browse Menu
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
