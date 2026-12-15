
PRAGMA foreign_keys = ON;

-- PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT NOT NULL,
    image TEXT NOT NULL
);

-- USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- ORDERS TABLE
CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- MY 8 PRODUCTS
INSERT OR IGNORE INTO products
(id, name, category, price, description, image)
VALUES

(1, 'Wireless Noise-Canceling Headphones',
'Audio', 199.99,
'Active noise cancellation with 30-hour battery life and memory-foam ear cushions.',
'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'),

(2, 'Smart Fitness Watch Pro',
'Gadgets', 149.50,
'Heart rate tracking, built-in GPS, sleep monitoring and water resistance up to 50m.',
'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'),

(3, 'Mechanical RGB Keyboard',
'Peripherals', 89.99,
'Tactile mechanical switches with customizable RGB backlighting.',
'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500&q=80'),

(4, 'USB-C 7-in-1 Multiport Hub',
'Accessories', 39.99,
'Expand your laptop with HDMI, USB ports and SD card slots.',
'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500&q=80'),

(5, 'Bluetooth Portable Speaker',
'Audio', 79.00,
'Portable speaker with immersive sound and waterproof design.',
'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80'),

(6, 'Ergonomic Wireless Mouse',
'Peripherals', 59.99,
'Comfortable wireless mouse with adjustable DPI and silent clicks.',
'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80'),

(7, 'Mini Drone with 4K Camera',
'Gadgets', 299.00,
'Foldable drone with camera stabilization and 30-minute flight time.',
'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80'),

(8, 'Braided 100W Fast-Charging Cable',
'Accessories', 19.99,
'Durable 2-meter USB-C charging cable.',
'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&q=80');
