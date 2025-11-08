'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart, Star, Clock, Globe } from 'lucide-react';
import { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discountPercentage = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 overflow-hidden group">
      <Link href={`/products/${product.id}`}>
        {/* Product Image */}
        <div className="relative aspect-[16/9] bg-gray-100">
          {product.cover_image_url ? (
            <Image
              src={product.cover_image_url}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-gray-400">No Image</span>
            </div>
          )}

          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded-md text-xs font-bold">
              -{discountPercentage}%
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              // Add to wishlist logic
            }}
            className="absolute top-2 right-2 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
          >
            <Heart className="w-4 h-4 text-gray-600" />
          </button>

          {/* Delivery Badge */}
          {product.delivery_type === 'instant' && (
            <div className="absolute bottom-2 left-2 bg-green-600 text-white px-2 py-1 rounded-md text-xs font-semibold flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>Instant</span>
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          {/* Platform Badge */}
          {product.platform && (
            <div className="mb-2">
              <span className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                {product.platform.name}
              </span>
            </div>
          )}

          {/* Title */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600">
            {product.title}
          </h3>

          {/* Region */}
          <div className="flex items-center space-x-1 text-xs text-gray-600 mb-3">
            <Globe className="w-3 h-3" />
            <span>{product.region}</span>
          </div>

          {/* Seller Rating */}
          {product.seller && (
            <div className="flex items-center space-x-1 mb-3">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-sm font-medium">{product.seller.rating.toFixed(1)}</span>
              <span className="text-xs text-gray-500">
                ({product.seller.total_sales} sales)
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline space-x-2 mb-3">
            <span className="text-2xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.original_price && product.original_price > product.price && (
              <span className="text-sm text-gray-500 line-through">
                ${product.original_price.toFixed(2)}
              </span>
            )}
          </div>

          {/* Stock Status */}
          <div className="mb-3">
            {product.stock > 0 ? (
              <span className="text-xs text-green-600 font-medium">
                {product.stock > 50 ? '50+ in stock' : `${product.stock} in stock`}
              </span>
            ) : (
              <span className="text-xs text-red-600 font-medium">Out of stock</span>
            )}
          </div>
        </Link>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center text-sm font-semibold"
          >
            View Details
          </Link>
          <button
            onClick={(e) => {
              e.preventDefault();
              // Add to cart logic
            }}
            className="bg-gray-100 text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
