'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ShoppingCart,
  Heart,
  User,
  Search,
  Menu,
  X
} from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span>Welcome to GameHub</span>
          </div>
          <div className="flex items-center space-x-4">
            <select className="bg-gray-800 text-white px-2 py-1 rounded text-xs">
              <option>USD</option>
              <option>EUR</option>
              <option>INR</option>
              <option>GBP</option>
            </select>
            <select className="bg-gray-800 text-white px-2 py-1 rounded text-xs">
              <option>EN</option>
              <option>ES</option>
              <option>FR</option>
              <option>DE</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">GH</span>
            </div>
            <span className="font-bold text-xl hidden sm:block">GameHub</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for games, gift cards, software..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/wishlist" className="flex items-center space-x-1 hover:text-blue-600">
              <Heart className="w-5 h-5" />
              <span className="text-sm">Wishlist</span>
            </Link>
            <Link href="/cart" className="flex items-center space-x-1 hover:text-blue-600 relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="text-sm">Cart</span>
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Link>
            <Link href="/account" className="flex items-center space-x-1 hover:text-blue-600">
              <User className="w-5 h-5" />
              <span className="text-sm">Account</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6 mt-4 text-sm font-medium">
          <Link href="/games" className="hover:text-blue-600">Games</Link>
          <Link href="/gift-cards" className="hover:text-blue-600">Gift Cards</Link>
          <Link href="/software" className="hover:text-blue-600">Software</Link>
          <Link href="/subscriptions" className="hover:text-blue-600">Subscriptions</Link>
          <Link href="/deals" className="text-red-600 font-semibold">Hot Deals 🔥</Link>
          <Link href="/sell" className="text-blue-600 font-semibold">Start Selling</Link>
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t">
          <nav className="flex flex-col space-y-2 p-4">
            <Link href="/games" className="py-2 hover:text-blue-600">Games</Link>
            <Link href="/gift-cards" className="py-2 hover:text-blue-600">Gift Cards</Link>
            <Link href="/software" className="py-2 hover:text-blue-600">Software</Link>
            <Link href="/subscriptions" className="py-2 hover:text-blue-600">Subscriptions</Link>
            <Link href="/deals" className="py-2 text-red-600">Hot Deals</Link>
            <Link href="/sell" className="py-2 text-blue-600">Start Selling</Link>
            <div className="border-t pt-2 mt-2">
              <Link href="/wishlist" className="py-2 flex items-center space-x-2">
                <Heart className="w-5 h-5" />
                <span>Wishlist</span>
              </Link>
              <Link href="/cart" className="py-2 flex items-center space-x-2">
                <ShoppingCart className="w-5 h-5" />
                <span>Cart</span>
              </Link>
              <Link href="/account" className="py-2 flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Account</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
