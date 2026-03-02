'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { useNotifications } from '@/hooks/useNotifications';
import Button from './Button';
import Avatar from './Avatar';
import {
  Bars3Icon,
  XMarkIcon,
  ShoppingCartIcon,
  BellIcon,
  ChevronDownIcon,
} from '@heroicons/react/24/outline';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { cart } = useCart();
  const { unreadCount } = useNotifications(user?.id);

  const handleSignOut = async () => {
    await signOut();
    setProfileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary-600" />
            <span className="text-xl font-bold text-gray-900">BrewHub</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden gap-8 md:flex">
            <Link href="/menu" className="text-sm font-medium text-gray-700 hover:text-primary-600">
              Menu
            </Link>
            <Link href="/orders" className="text-sm font-medium text-gray-700 hover:text-primary-600">
              Orders
            </Link>
            <Link href="/loyalty" className="text-sm font-medium text-gray-700 hover:text-primary-600">
              Loyalty
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Cart */}
            <Link href="/cart" className="relative text-gray-700 hover:text-primary-600">
              <ShoppingCartIcon className="h-6 w-6" />
              {cart.items.length > 0 && (
                <span className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-primary-600 text-center text-xs font-bold text-white">
                  {cart.items.length}
                </span>
              )}
            </Link>

            {/* Notifications */}
            <Link href="/notifications" className="relative text-gray-700 hover:text-primary-600">
              <BellIcon className="h-6 w-6" />
              {unreadCount > 0 && (
                <span className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-red-600 text-center text-xs font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2"
                >
                  <Avatar
                    alt={user.user_metadata?.full_name || 'User'}
                    src={user.user_metadata?.avatar_url}
                    size="sm"
                  />
                  <ChevronDownIcon className="h-4 w-4 text-gray-600" />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-lg border border-gray-200 bg-white shadow-lg">
                    <Link
                      href="/profile"
                      className="block px-4 py-2 text-sm hover:bg-gray-50"
                    >
                      Profile
                    </Link>
                    <Link
                      href="/orders"
                      className="block px-4 py-2 text-sm hover:bg-gray-50"
                    >
                      Orders
                    </Link>
                    {user.user_metadata?.role === 'admin' && (
                      <Link
                        href="/admin"
                        className="block px-4 py-2 text-sm hover:bg-gray-50"
                      >
                        Admin
                      </Link>
                    )}
                    <button
                      onClick={handleSignOut}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden"
            >
              {mobileOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="border-t border-gray-200 py-4 md:hidden">
            <nav className="flex flex-col gap-4">
              <Link href="/menu" className="text-sm font-medium text-gray-700">
                Menu
              </Link>
              <Link href="/orders" className="text-sm font-medium text-gray-700">
                Orders
              </Link>
              <Link href="/loyalty" className="text-sm font-medium text-gray-700">
                Loyalty
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
