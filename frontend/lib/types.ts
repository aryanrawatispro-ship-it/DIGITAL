// Type definitions for GameHub

export interface User {
  id: string;
  email: string;
  username: string;
  role: 'buyer' | 'seller' | 'admin';
  verified: boolean;
  suspended: boolean;
  avatar_url?: string;
  created_at: string;
}

export interface SellerProfile {
  id: string;
  user_id: string;
  business_name?: string;
  description?: string;
  verified: boolean;
  rating: number;
  total_sales: number;
  fulfillment_rate: number;
  response_time_hours?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parent_id?: string;
  description?: string;
  icon_url?: string;
}

export interface Platform {
  id: string;
  name: string;
  slug: string;
  logo_url?: string;
}

export interface Product {
  id: string;
  seller_id: string;
  title: string;
  description?: string;
  category_id?: string;
  platform_id?: string;
  price: number;
  original_price?: number;
  region: string;
  stock: number;
  delivery_type: 'instant' | 'manual';
  delivery_time_minutes: number;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  cover_image_url?: string;
  screenshots?: string[];
  activation_instructions?: string;
  system_requirements?: {
    minimum?: Record<string, string>;
    recommended?: Record<string, string>;
  };
  featured: boolean;
  views: number;
  created_at: string;
  updated_at: string;
  // Joined data
  seller?: SellerProfile;
  category?: Category;
  platform?: Platform;
}

export interface ProductKey {
  id: string;
  product_id: string;
  key_value: string;
  status: 'available' | 'sold' | 'invalid' | 'reserved';
  sold_at?: string;
  order_id?: string;
}

export interface Order {
  id: string;
  order_number: string;
  buyer_id: string;
  seller_id: string;
  product_id: string;
  quantity: number;
  price_paid: number;
  platform_fee: number;
  total_amount: number;
  status: 'pending' | 'processing' | 'completed' | 'disputed' | 'refunded' | 'cancelled';
  product_key_id?: string;
  payment_method?: string;
  payment_intent_id?: string;
  delivered_at?: string;
  created_at: string;
  updated_at: string;
  // Joined data
  product?: Product;
  product_key?: ProductKey;
}

export interface Review {
  id: string;
  buyer_id: string;
  seller_id: string;
  product_id: string;
  order_id: string;
  rating: number;
  comment?: string;
  seller_response?: string;
  helpful_count: number;
  created_at: string;
  updated_at: string;
  // Joined data
  buyer?: User;
}

export interface Dispute {
  id: string;
  order_id: string;
  buyer_id: string;
  seller_id: string;
  reason: string;
  description?: string;
  evidence?: any;
  status: 'open' | 'investigating' | 'resolved' | 'closed';
  resolution?: string;
  resolved_by?: string;
  resolved_at?: string;
  created_at: string;
}

export interface Wishlist {
  id: string;
  user_id: string;
  product_id: string;
  target_price?: number;
  created_at: string;
  // Joined data
  product?: Product;
}

export interface Coupon {
  id: string;
  code: string;
  description?: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  minimum_purchase: number;
  max_uses?: number;
  current_uses: number;
  max_uses_per_user: number;
  valid_from: string;
  valid_until?: string;
  active: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message?: string;
  read: boolean;
  data?: any;
  created_at: string;
}

export interface PriceAlert {
  id: string;
  user_id: string;
  product_id: string;
  target_price: number;
  active: boolean;
  notified: boolean;
  created_at: string;
}

// Filter and search types
export interface ProductFilters {
  category?: string;
  platform?: string;
  minPrice?: number;
  maxPrice?: number;
  region?: string;
  deliveryType?: 'instant' | 'manual';
  minRating?: number;
  search?: string;
  sort?: 'price_asc' | 'price_desc' | 'popular' | 'newest' | 'rating' | 'discount';
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
