'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Deal {
  id: string;
  title: string;
  image: string;
  discount: number;
  price: number;
  originalPrice: number;
  link: string;
}

const featuredDeals: Deal[] = [
  {
    id: '1',
    title: 'Grand Theft Auto V - Premium Edition',
    image: '/placeholder-game-1.jpg',
    discount: 60,
    price: 15.99,
    originalPrice: 39.99,
    link: '/products/1',
  },
  {
    id: '2',
    title: 'Cyberpunk 2077',
    image: '/placeholder-game-2.jpg',
    discount: 50,
    price: 29.99,
    originalPrice: 59.99,
    link: '/products/2',
  },
  {
    id: '3',
    title: 'Red Dead Redemption 2',
    image: '/placeholder-game-3.jpg',
    discount: 45,
    price: 32.99,
    originalPrice: 59.99,
    link: '/products/3',
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredDeals.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredDeals.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredDeals.length) % featuredDeals.length);
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Carousel */}
        <div className="relative rounded-xl overflow-hidden bg-black/20 mb-6">
          <div className="relative aspect-[21/9] md:aspect-[21/7]">
            {/* Slides */}
            <div className="absolute inset-0 flex items-center">
              <div className="w-full px-8 md:px-16">
                <div className="max-w-xl">
                  <span className="inline-block bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold mb-4">
                    {featuredDeals[currentSlide].discount}% OFF
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold mb-4">
                    {featuredDeals[currentSlide].title}
                  </h2>
                  <div className="flex items-baseline space-x-3 mb-6">
                    <span className="text-4xl font-bold">
                      ${featuredDeals[currentSlide].price}
                    </span>
                    <span className="text-xl line-through opacity-70">
                      ${featuredDeals[currentSlide].originalPrice}
                    </span>
                  </div>
                  <Link
                    href={featuredDeals[currentSlide].link}
                    className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Get Deal Now
                  </Link>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {featuredDeals.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
            <div className="text-2xl font-bold mb-1">50,000+</div>
            <div className="text-sm opacity-90">Products</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
            <div className="text-2xl font-bold mb-1">1M+</div>
            <div className="text-sm opacity-90">Happy Customers</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
            <div className="text-2xl font-bold mb-1">24/7</div>
            <div className="text-sm opacity-90">Support</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
            <div className="text-2xl font-bold mb-1">Instant</div>
            <div className="text-sm opacity-90">Delivery</div>
          </div>
        </div>
      </div>
    </div>
  );
}
