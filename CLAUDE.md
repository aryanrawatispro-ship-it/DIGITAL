Build a complete gaming marketplace web application similar to Eneba with the following specifications:

PROJECT NAME: GameHub - Digital Gaming Marketplace

TECH STACK:
- Frontend: Next.js 14 + TypeScript + Tailwind CSS
- Backend: Node.js + Express + PostgreSQL
- Payment Processing: Stripe + Razorpay (for India)
- Search: Elasticsearch or Algolia
- Authentication: NextAuth.js with OAuth (Google, Discord, Steam)
- File Storage: AWS S3 or Cloudflare R2
- Email: SendGrid or Resend
- Admin Panel: React Admin or custom dashboard
- Rate Limiting: Redis
- CDN: Cloudflare

CORE FEATURES:

1. MARKETPLACE STRUCTURE:

User Types:
- Buyers: Purchase game keys, gift cards, software licenses
- Sellers: List products with automatic or manual delivery
- Admins: Manage listings, disputes, users, transactions

Product Categories:
- PC Games (Steam, Epic, Origin, Uplay, GOG keys)
- Console Games (PlayStation, Xbox, Nintendo codes)
- Gift Cards (Steam Wallet, PlayStation Store, Xbox, Google Play, iTunes)
- Software (Windows, Office, antivirus licenses)
- Game Currency (V-Bucks, Robux, FIFA Points)
- Subscriptions (Xbox Game Pass, PlayStation Plus, EA Play)

2. HOMEPAGE LAYOUT:

Header:
- Logo + Search bar (autocomplete with game suggestions)
- Navigation: Games | Gift Cards | Software | Deals | Sell
- User menu: Cart, Wishlist, Orders, Profile
- Currency selector (USD, EUR, INR, etc.)
- Language selector

Hero Section:
- Featured deals carousel with countdown timers
- "Hot Deals" banner with percentage off badges
- "New Releases" section

Product Grid:
- Filter sidebar:
  * Platform (Steam, Epic, PlayStation, Xbox, etc.)
  * Genre (Action, RPG, Strategy, Sports, etc.)
  * Price range slider
  * Region (Global, EU, US, Asia, etc.)
  * Rating (4+ stars, etc.)
  * Delivery type (Instant, 1-hour, Manual)
- Sort options: Price (Low to High), Popular, New, Discount %
- Product cards with:
  * Game cover image
  * Title
  * Platform badge
  * Price comparison (was $59.99, now $29.99 - 50% OFF)
  * Region badge (Global/Region-locked)
  * Delivery time badge (Instant/1-hour)
  * Seller rating stars
  * "Add to Cart" button
  * Wishlist heart icon

3. PRODUCT DETAIL PAGE:

Layout:
- Left: Large game cover + screenshot gallery
- Right: Product info section
  * Game title + platform icons
  * Current price + original price strikethrough
  * Discount percentage badge
  * Region information (works in: US, EU, Asia)
  * Delivery time (Instant delivery after payment)
  * Activation instructions dropdown
  * Quantity selector
  * "Add to Cart" + "Buy Now" buttons
  * Trust badges (Money-back guarantee, Secure payment)

Seller Offers Table:
| Seller | Rating | Price | Delivery | Stock | Action |
|--------|--------|-------|----------|-------|--------|
| GamerShop | ⭐4.9 (1.2k) | $28.99 | Instant | 50+ | Buy Now |
| KeysWorld | ⭐4.7 (850) | $29.49 | 1 hour | 12 | Buy Now |
| GameDeals | ⭐4.8 (2.1k) | $29.99 | Instant | 100+ | Buy Now |

Below: 
- Product Description (expandable)
- System Requirements (for PC games)
- Reviews section with rating breakdown
- Related products carousel
- Recently viewed items

4. CHECKOUT FLOW:

Cart Page:
- List of items with seller, price, delivery time
- Remove/Save for later options
- Coupon code input
- Order summary:
  * Subtotal
  * Platform fees (if applicable)
  * Total
- "Proceed to Payment" button

Payment Page:
- Payment methods:
  * Credit/Debit Card (Stripe)
  * UPI (Razorpay for India)
  * PayPal
  * Cryptocurrency (optional: Bitcoin, USDT)
- Billing address form
- Order review section
- Terms & conditions checkbox
- "Complete Purchase" button

Order Confirmation:
- Order number
- Delivery instructions
- "View Order Details" button
- Email confirmation sent notice

5. DIGITAL DELIVERY SYSTEM:

For Instant Delivery:
- After payment confirmation, automatically reveal product key
- Display key in user dashboard under "Orders"
- Send email with key + activation instructions
- Option to copy key with one click
- Hide key initially (click "Reveal Key" to show)

For Manual Delivery:
- Seller notified of purchase
- Seller uploads key within delivery timeframe
- Buyer notified via email when key is available
- Auto-refund if seller doesn't deliver within promised time

Activation Instructions:
- Step-by-step guide per platform (Steam, Epic, etc.)
- Video tutorial embeds (optional)
- FAQ section

6. SELLER DASHBOARD:

Overview:
- Total sales, revenue, pending orders
- Performance metrics (rating, fulfillment rate, response time)
- Quick actions: Add Product, View Orders, Check Analytics

Add Product Form:
- Product name
- Category & platform selection
- Description (markdown supported)
- Price (set your price)
- Region availability
- Stock quantity
- Delivery method (Instant/Manual)
- Product keys upload (bulk import via CSV or one-by-one)
- Images upload (cover + screenshots)
- Submit for review

Orders Management:
- Pending orders (need to deliver keys)
- Completed orders
- Disputed orders
- Filter by status, date, product

Analytics:
- Sales graph (daily, weekly, monthly)
- Top-selling products
- Revenue breakdown
- Customer demographics

7. BUYER FEATURES:

My Orders:
- List of all purchases with status:
  * Completed (key delivered)
  * Pending (awaiting delivery)
  * Disputed (issue reported)
- Order details: product, key, activation instructions
- Download invoice
- Leave review button
- Report issue button

Wishlist:
- Save products for later
- Price drop notifications
- "Buy All" option

Price Alerts:
- Set target price for games
- Email notification when price drops

Reviews:
- Leave rating (1-5 stars)
- Write review
- Upload screenshots (optional)
- Seller can respond to reviews

8. TRUST & SAFETY:

Buyer Protection:
- Money-back guarantee (if key doesn't work)
- Dispute resolution system
- Secure payment processing
- Email verification required

Seller Verification:
- Identity verification for high-volume sellers
- Performance metrics tracking
- Automatic suspension for low ratings
- Escrow system (hold payment until delivery confirmed)

Dispute Process:
1. Buyer reports issue (key invalid, wrong region, etc.)
2. Seller notified, has 24 hours to respond
3. Provide evidence (screenshots, activation attempts)
4. Admin reviews and decides (refund or close dispute)
5. Decision final, funds released accordingly

9. ADMIN PANEL:

Dashboard:
- Platform statistics (users, sales, revenue)
- Recent orders
- Pending disputes
- Flagged listings

User Management:
- View all users (buyers/sellers)
- Suspend/ban users
- Verify sellers
- View transaction history

Product Management:
- Review new listings (approve/reject)
- Edit/remove products
- Manage categories
- Featured products selection

Financial Management:
- Payout requests from sellers
- Transaction logs
- Revenue reports
- Refund processing

10. SEARCH & FILTERING:

Smart Search:
- Autocomplete with game suggestions
- Search by: game title, platform, genre, publisher
- Recent searches
- Popular searches display

Advanced Filters:
- Platform (multi-select checkboxes)
- Genre (multi-select)
- Price range (slider: $0 - $100+)
- Region (Global, NA, EU, Asia, etc.)
- Delivery type (Instant, 1-hour, Manual)
- Seller rating (4+, 4.5+, etc.)
- Discount % (25%+, 50%+, 75%+)
- Release date (Last week, month, year, etc.)

Sort Options:
- Relevance
- Price: Low to High
- Price: High to Low
- Discount: High to Low
- Best Selling
- Newest
- Highest Rated

11. DEALS & PROMOTIONS:

Daily Deals:
- Rotating featured products
- Countdown timer
- Limited quantity indicators

Flash Sales:
- Time-limited discounts
- "Lightning Deal" badge
- Urgent messaging ("Only 2 hours left!")

Coupon System:
- Admin creates coupon codes
- % or fixed amount discounts
- Minimum purchase requirements
- Usage limits (total uses, per user)
- Expiry dates
- Apply at checkout

Bundle Deals:
- Buy multiple items, save more
- "Frequently bought together" suggestions

12. MOBILE RESPONSIVENESS:

Mobile Features:
- Hamburger menu navigation
- Touch-optimized product cards
- Bottom sheet cart
- One-tap "Buy Now"
- Mobile payment options (Apple Pay, Google Pay)
- Push notifications (order updates, price drops)

13. SEO & PERFORMANCE:

SEO Optimization:
- Dynamic meta titles/descriptions per product
- Structured data (Product schema)
- Sitemap generation
- Canonical URLs
- Alt text for images

Performance:
- Image optimization (WebP format, lazy loading)
- Code splitting
- Server-side rendering (Next.js)
- CDN for static assets
- Database indexing for fast queries
- Caching with Redis

14. SECURITY:

Implementation:
- SSL/TLS encryption
- CSRF protection
- Rate limiting (prevent scraping/abuse)
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- Secure password hashing (bcrypt)
- Two-factor authentication (optional for sellers)
- PCI compliance for payments
- GDPR compliance (data privacy)

15. NOTIFICATIONS SYSTEM:

Email Notifications:
- Order confirmation
- Key delivery
- Price drop alerts
- Dispute updates
- Review reminders

In-App Notifications:
- Order status changes
- Messages from sellers/support
- Promotional offers

16. CUSTOMER SUPPORT:

Features:
- Live chat widget (Intercom/Tawk.to)
- Ticket system
- FAQ section
- Contact form
- Response time tracking

AI Integration (optional):
- Chatbot for common queries
- Auto-suggest solutions
- Ticket categorization

DATABASE SCHEMA:

Users:
- id, email, password_hash, username, role (buyer/seller/admin)
- verified, created_at, suspended

Products:
- id, seller_id, title, description, category, platform
- price, original_price, region, stock, delivery_type
- status (pending/approved/rejected), created_at

Orders:
- id, buyer_id, seller_id, product_id, quantity
- price_paid, status (pending/completed/disputed/refunded)
- product_key, delivered_at, created_at

Reviews:
- id, buyer_id, seller_id, product_id, order_id
- rating (1-5), comment, created_at

Disputes:
- id, order_id, reason, evidence, status, resolution, created_at

Keys (inventory):
- id, product_id, key_value, status (available/sold/invalid), sold_at

API ENDPOINTS:

Public:
- GET /api/products (list + filters)
- GET /api/products/:id (details)
- GET /api/search (search)
- GET /api/categories

Authenticated:
- POST /api/cart/add
- GET /api/cart
- POST /api/orders (create order)
- GET /api/orders (user's orders)
- GET /api/orders/:id/key (reveal key)
- POST /api/reviews
- POST /api/disputes

Seller:
- POST /api/seller/products (add listing)
- GET /api/seller/orders (manage orders)
- PUT /api/seller/orders/:id/deliver (upload key)
- GET /api/seller/analytics

Admin:
- GET /api/admin/products/pending
- PUT /api/admin/products/:id/approve
- GET /api/admin/disputes
- PUT /api/admin/disputes/:id/resolve

DEPLOYMENT:

- Frontend: Vercel
- Backend: Railway/Render
- Database: Supabase/Neon PostgreSQL
- File Storage: AWS S3 or Cloudflare R2
- Search: Algolia or self-hosted Elasticsearch
- Monitoring: Sentry for errors

FOLDER STRUCTURE:

/
├── frontend/ (Next.js)
│   ├── app/
│   │   ├── page.tsx (homepage)
│   │   ├── products/[id]/page.tsx
│   │   ├── cart/page.tsx
│   │   ├── checkout/page.tsx
│   │   ├── orders/page.tsx
│   │   ├── seller/
│   │   └── admin/
│   ├── components/
│   │   ├── ProductCard.tsx
│   │   ├── Header.tsx
│   │   ├── FilterSidebar.tsx
│   │   └── CheckoutForm.tsx
│   └── lib/
├── backend/
│   ├── routes/
│   │   ├── products.js
│   │   ├── orders.js
│   │   ├── auth.js
│   │   └── payments.js
│   ├── models/
│   ├── middleware/
│   └── utils/
└── database/
    └── migrations/

MONETIZATION:

Revenue Streams:
1. Commission: 5-10% on each sale
2. Featured listings: Sellers pay to boost visibility
3. Premium seller accounts: Lower fees, priority support
4. Advertisement: Banner ads on homepage

UNIQUE FEATURES TO DIFFERENTIATE:

1. Price Comparison Engine:
   - Show historical price graphs
   - Compare with other platforms (Steam, Epic, etc.)
   - "Best Deal" badge for lowest price

2. Community Features:
   - User-generated game lists
   - "Staff Picks" section
   - Social sharing (share deals on Twitter, Discord)

3. Loyalty Program:
   - Earn points with purchases
   - Redeem for discounts
   - VIP tiers with benefits

4. Regional Pricing Intelligence:
   - Auto-detect user location
   - Show savings vs local prices
   - Region-lock warnings

5. Inventory Tracking:
   - "Low stock" indicators
   - "Back in stock" notifications
   - Pre-order system for unreleased games

Start building by:
1. Setting up Next.js + PostgreSQL structure
2. Building product listing and detail pages
3. Implementing user authentication
4. Creating seller dashboard for adding products
5. Integrating Stripe for payments
6. Building key delivery system
7. Adding search and filters
8. Implementing review and dispute systems
9. Creating admin panel
10. Testing entire flow end-to-end

Focus on making the buying experience seamless (3 clicks from product to key delivery) and seller experience easy (simple listing process with instant payouts). The marketplace lives or dies on trust, so prioritize seller verification, buyer protection, and fast dispute resolution.
