# GameHub - Digital Gaming Marketplace

A complete gaming marketplace web application similar to Eneba, built with modern technologies.

## 🎮 Project Overview

GameHub is a full-stack digital gaming marketplace where users can buy and sell:
- PC game keys (Steam, Epic, Origin, etc.)
- Console game codes (PlayStation, Xbox, Nintendo)
- Gift cards and subscriptions
- Software licenses
- In-game currency

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Payment UI**: Stripe Elements

### Backend
- **Runtime**: Node.js
- **Framework**: Express
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Cache**: Redis
- **Payment**: Stripe + Razorpay

### Infrastructure
- **File Storage**: AWS S3 / Cloudflare R2
- **Email**: SendGrid / Resend
- **Search**: Elasticsearch / Algolia
- **CDN**: Cloudflare

## 📁 Project Structure

```
DIGITAL/
├── frontend/          # Next.js application
│   ├── app/          # App router pages
│   ├── components/   # React components
│   └── lib/          # Utilities and helpers
├── backend/          # Express API server
│   ├── routes/       # API routes
│   ├── models/       # Database models
│   ├── middleware/   # Express middleware
│   ├── utils/        # Helper functions
│   └── config/       # Configuration files
└── database/         # Database files
    ├── migrations/   # SQL migrations
    └── seeds/        # Seed data
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 14+
- Redis (optional, for caching)

### 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd DIGITAL

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 2. Database Setup

```bash
# Create PostgreSQL database
createdb gamehub

# Run migrations
cd database
psql -U your_user -d gamehub -f migrations/001_create_tables.sql

# Seed initial data
psql -U your_user -d gamehub -f seeds/001_initial_data.sql
```

See `database/README.md` for detailed database setup instructions.

### 3. Environment Configuration

```bash
# Backend - copy and configure
cd backend
cp .env.example .env
# Edit .env with your actual credentials

# Frontend - copy and configure
cd ../frontend
cp .env.example .env.local
# Edit .env.local with your actual credentials
```

### 4. Run Development Servers

```bash
# Terminal 1 - Backend (runs on port 5000)
cd backend
npm run dev

# Terminal 2 - Frontend (runs on port 3000)
cd frontend
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 🔑 Key Features

### For Buyers
- Browse and search thousands of game keys
- Compare prices from multiple sellers
- Instant key delivery after purchase
- Wishlist and price alerts
- Secure payment processing
- Order history and reviews

### For Sellers
- Easy product listing
- Bulk key upload (CSV)
- Real-time analytics dashboard
- Order management
- Performance metrics
- Instant payouts

### For Admins
- Product approval system
- User management
- Dispute resolution
- Revenue analytics
- Platform configuration

## 🔒 Security Features

- Secure authentication with NextAuth.js
- Password hashing with bcrypt
- JWT token-based API authentication
- CSRF protection
- Rate limiting
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- PCI-compliant payment processing

## 📊 Database Schema

Core tables:
- `users` - User accounts
- `products` - Product listings
- `product_keys` - Digital inventory
- `orders` - Transactions
- `reviews` - Ratings and reviews
- `disputes` - Dispute management

See `database/migrations/001_create_tables.sql` for the complete schema.

## 🎨 Design Features

- Responsive mobile-first design
- Dark mode support (planned)
- Accessible UI components
- Fast page loads with Next.js SSR
- Optimized images with WebP
- SEO-optimized pages

## 🚢 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel deploy
```

### Backend (Railway/Render)
```bash
cd backend
# Connect to Railway/Render and deploy
```

### Database (Supabase/Neon)
- Create a PostgreSQL instance
- Run migrations
- Update connection strings in .env

## 📝 API Endpoints

### Public
- `GET /api/products` - List products
- `GET /api/products/:id` - Product details
- `GET /api/search` - Search products

### Authenticated
- `POST /api/orders` - Create order
- `GET /api/orders` - User orders
- `POST /api/reviews` - Submit review

### Seller
- `POST /api/seller/products` - Add product
- `GET /api/seller/orders` - Manage orders
- `GET /api/seller/analytics` - View analytics

### Admin
- `GET /api/admin/products/pending` - Review products
- `PUT /api/admin/disputes/:id/resolve` - Resolve disputes

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For issues and questions:
- Create an issue in the repository
- Email: support@gamehub.com

## 🗺️ Roadmap

- [ ] Complete core marketplace features
- [ ] Implement authentication system
- [ ] Add payment processing
- [ ] Build seller dashboard
- [ ] Create admin panel
- [ ] Add search functionality
- [ ] Implement review system
- [ ] Add dispute resolution
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Cryptocurrency payments

---

Built with ❤️ for gamers, by gamers.
