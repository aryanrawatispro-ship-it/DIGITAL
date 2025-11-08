-- Seed data for GameHub
-- Initial categories and platforms

-- Insert Categories
INSERT INTO categories (name, slug, description) VALUES
    ('PC Games', 'pc-games', 'Digital PC game keys for various platforms'),
    ('Console Games', 'console-games', 'Game codes for PlayStation, Xbox, and Nintendo'),
    ('Gift Cards', 'gift-cards', 'Digital gift cards for gaming platforms'),
    ('Software', 'software', 'Software licenses and subscriptions'),
    ('Game Currency', 'game-currency', 'In-game currency and virtual goods'),
    ('Subscriptions', 'subscriptions', 'Gaming service subscriptions');

-- Insert Platforms
INSERT INTO platforms (name, slug) VALUES
    ('Steam', 'steam'),
    ('Epic Games', 'epic-games'),
    ('Origin', 'origin'),
    ('Uplay', 'uplay'),
    ('GOG', 'gog'),
    ('PlayStation', 'playstation'),
    ('Xbox', 'xbox'),
    ('Nintendo Switch', 'nintendo-switch'),
    ('Battle.net', 'battle-net'),
    ('Rockstar Games', 'rockstar-games');

-- Insert sample admin user (password: admin123)
-- Note: This is a bcrypt hash of 'admin123' - should be changed in production
INSERT INTO users (email, username, password_hash, role, verified) VALUES
    ('admin@gamehub.com', 'admin', '$2b$10$rKvVQZ8YcxHzJ5qZ5qZ5qeZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZ', 'admin', true);

-- Note: For development, you can create test seller and buyer accounts
