import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/layout/HeroSection';
import ProductCard from '@/components/product/ProductCard';
import { Product } from '@/lib/types';

// Mock data for demonstration
const mockProducts: Product[] = [
  {
    id: '1',
    seller_id: 'seller1',
    title: 'Grand Theft Auto V - Premium Edition',
    description: 'Experience Rockstar Games critically acclaimed open world game',
    price: 15.99,
    original_price: 39.99,
    region: 'Global',
    stock: 100,
    delivery_type: 'instant',
    delivery_time_minutes: 0,
    status: 'approved',
    cover_image_url: '/placeholder-game.jpg',
    featured: true,
    views: 15234,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    platform: { id: '1', name: 'Steam', slug: 'steam' },
    seller: { id: '1', user_id: 'user1', verified: true, rating: 4.8, total_sales: 1234, fulfillment_rate: 99.5 },
  },
  {
    id: '2',
    seller_id: 'seller2',
    title: 'Cyberpunk 2077',
    description: 'An open-world, action-adventure RPG set in Night City',
    price: 29.99,
    original_price: 59.99,
    region: 'Global',
    stock: 45,
    delivery_type: 'instant',
    delivery_time_minutes: 0,
    status: 'approved',
    featured: true,
    views: 8542,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    platform: { id: '1', name: 'Steam', slug: 'steam' },
    seller: { id: '2', user_id: 'user2', verified: true, rating: 4.9, total_sales: 856, fulfillment_rate: 98.2 },
  },
  {
    id: '3',
    seller_id: 'seller1',
    title: 'Red Dead Redemption 2',
    description: 'Epic tale of life in America at the dawn of the modern age',
    price: 32.99,
    original_price: 59.99,
    region: 'Global',
    stock: 78,
    delivery_type: 'instant',
    delivery_time_minutes: 0,
    status: 'approved',
    featured: true,
    views: 12340,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    platform: { id: '1', name: 'Steam', slug: 'steam' },
    seller: { id: '1', user_id: 'user1', verified: true, rating: 4.8, total_sales: 1234, fulfillment_rate: 99.5 },
  },
  {
    id: '4',
    seller_id: 'seller3',
    title: 'Elden Ring',
    description: 'A new fantasy action RPG from FromSoftware and George R. R. Martin',
    price: 39.99,
    original_price: 59.99,
    region: 'Global',
    stock: 120,
    delivery_type: 'instant',
    delivery_time_minutes: 0,
    status: 'approved',
    featured: false,
    views: 9876,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    platform: { id: '1', name: 'Steam', slug: 'steam' },
    seller: { id: '3', user_id: 'user3', verified: true, rating: 4.7, total_sales: 543, fulfillment_rate: 97.8 },
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* Hot Deals Section */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              🔥 Hot Deals
            </h2>
            <a href="/deals" className="text-blue-600 hover:text-blue-700 font-medium">
              View All →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Featured Games Section */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Featured Games
            </h2>
            <a href="/games" className="text-blue-600 hover:text-blue-700 font-medium">
              View All →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Categories Section */}
        <section className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Browse by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { name: 'PC Games', icon: '🎮', count: '25,000+' },
                { name: 'Gift Cards', icon: '🎁', count: '500+' },
                { name: 'Console Games', icon: '🎯', count: '15,000+' },
                { name: 'Software', icon: '💻', count: '1,200+' },
                { name: 'Subscriptions', icon: '⭐', count: '300+' },
                { name: 'Game Currency', icon: '💰', count: '800+' },
              ].map((category) => (
                <a
                  key={category.name}
                  href={`/category/${category.name.toLowerCase().replace(' ', '-')}`}
                  className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow text-center border border-gray-200"
                >
                  <div className="text-4xl mb-2">{category.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                  <p className="text-sm text-gray-600">{category.count}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔒</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Secure Payments</h3>
              <p className="text-gray-600">
                All transactions are encrypted and secure with SSL protection
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Instant Delivery</h3>
              <p className="text-gray-600">
                Get your game keys instantly after payment confirmation
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💯</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Money-back Guarantee</h3>
              <p className="text-gray-600">
                Full refund if the key doesn't work as described
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
