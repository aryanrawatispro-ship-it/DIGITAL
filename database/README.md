# GameHub Database

This directory contains database migrations and seed data for the GameHub marketplace.

## PostgreSQL Setup

### 1. Install PostgreSQL

```bash
# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib

# macOS
brew install postgresql
```

### 2. Create Database

```bash
# Access PostgreSQL
sudo -u postgres psql

# Create database and user
CREATE DATABASE gamehub;
CREATE USER gamehub_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE gamehub TO gamehub_user;
```

### 3. Run Migrations

```bash
# Connect to database
psql -U gamehub_user -d gamehub

# Run migration
\i migrations/001_create_tables.sql
```

### 4. Seed Initial Data

```bash
# Run seed file
\i seeds/001_initial_data.sql
```

## Database Schema

### Core Tables

- **users** - User accounts (buyers, sellers, admins)
- **oauth_accounts** - OAuth provider connections
- **seller_profiles** - Additional seller information
- **products** - Product listings
- **product_keys** - Digital product inventory
- **orders** - Purchase transactions
- **reviews** - Product and seller reviews
- **disputes** - Order dispute management
- **wishlists** - User wishlists
- **coupons** - Discount codes
- **notifications** - User notifications
- **price_alerts** - Price drop notifications

### Relationships

- Users can be buyers, sellers, or admins
- Sellers create products
- Products have multiple keys (inventory)
- Orders link buyers, sellers, and products
- Reviews are tied to orders
- Disputes are tied to orders

## Connection

Use the following connection string format:

```
postgresql://username:password@localhost:5432/gamehub
```

Update the `.env` file in the backend directory with your database credentials.
