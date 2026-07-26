/*
# Nutisnack — products & orders (single-tenant, no auth)

1. New Tables
- `products`
  - `id` (uuid, primary key)
  - `name` (text, not null)
  - `description` (text)
  - `price` (numeric, not null) — in USD cents-free decimal
  - `category` (text) — e.g. "Bars", "Nuts", "Chips", "Cookies", "Drinks"
  - `image_url` (text)
  - `calories` (int)
  - `protein` (numeric, grams)
  - `tag` (text) — e.g. "High Protein", "Vegan", "Gluten Free"
  - `stock` (int, default 0)
  - `created_at` (timestamp)
- `orders`
  - `id` (uuid, primary key)
  - `customer_name` (text)
  - `customer_email` (text)
  - `shipping_address` (text)
  - `items` (jsonb) — array of {product_id, name, price, quantity}
  - `total` (numeric)
  - `status` (text, default 'pending')
  - `created_at` (timestamp)

2. Security
- Enable RLS on both tables.
- Products: public read for anon + authenticated; no public writes (catalog is managed).
- Orders: anon + authenticated can insert (checkout) and read their own orders (public for this demo store).
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  price numeric(10,2) NOT NULL,
  category text NOT NULL DEFAULT 'Snacks',
  image_url text,
  calories integer DEFAULT 0,
  protein numeric(5,1) DEFAULT 0,
  tag text,
  stock integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_products" ON products;
CREATE POLICY "anon_read_products" ON products FOR SELECT
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  shipping_address text NOT NULL,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  total numeric(10,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders" ON orders FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_read_orders" ON orders;
CREATE POLICY "anon_read_orders" ON orders FOR SELECT
  TO anon, authenticated USING (true);

-- Seed catalog
INSERT INTO products (name, description, price, category, image_url, calories, protein, tag, stock) VALUES
('Almond Protein Bar', 'Crunchy almonds wrapped in dark chocolate — 12g of clean plant protein.', 2.49, 'Bars', 'https://images.pexels.com/photos/1346187/pexels-photo-1346187.jpeg?auto=compress&cs=tinysrgb&w=800', 190, 12.0, 'High Protein', 80),
('Cocoa Energy Bites', 'Fudgy date-and-cocoa bites for a pre-workout lift.', 3.99, 'Bars', 'https://images.pexels.com/photos/5946616/pexels-photo-5946616.jpeg?auto=compress&cs=tinysrgb&w=800', 210, 8.0, 'Vegan', 60),
('Sea Salt Mixed Nuts', 'Lightly roasted almonds, cashews and walnuts with flaky sea salt.', 6.50, 'Nuts', 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg?auto=compress&cs=tinysrgb&w=800', 160, 6.0, 'Keto', 120),
('Roasted Chickpeas', 'Crunchy oven-roasted chickpeas with smoked paprika.', 4.20, 'Nuts', 'https://images.pexels.com/photos/4198015/pexels-photo-4198015.jpeg?auto=compress&cs=tinysrgb&w=800', 130, 7.0, 'Gluten Free', 90),
('Kale Chips', 'Crispy dehydrated kale dusted with nutritional yeast.', 5.75, 'Chips', 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=800', 110, 4.0, 'Vegan', 70),
('Sweet Potato Crisps', 'Thin-sliced sweet potatoes, slow-baked with rosemary.', 4.99, 'Chips', 'https://images.pexels.com/photos/1340116/pexels-photo-1340116.jpeg?auto=compress&cs=tinysrgb&w=800', 140, 3.0, 'Gluten Free', 100),
('Oat Raisin Cookies', 'Soft-baked oat cookies sweetened only with raisins and honey.', 5.40, 'Cookies', 'https://images.pexels.com/photos/2306417/pexels-photo-2306417.jpeg?auto=compress&cs=tinysrgb&w=800', 150, 4.0, 'No Refined Sugar', 85),
('Chia Seed Crackers', 'Crispy seed crackers packed with omega-3s.', 6.20, 'Cookies', 'https://images.pexels.com/photos/4193859/pexels-photo-4193859.jpeg?auto=compress&cs=tinysrgb&w=800', 120, 5.0, 'Keto', 75),
('Matcha Green Smoothie', 'Cold-pressed matcha, banana and spinach — ready to drink.', 4.75, 'Drinks', 'https://images.pexels.com/photos/5938/food-salad-healthy-vegetables.jpg?auto=compress&cs=tinysrgb&w=800', 95, 3.0, 'Vegan', 50),
('Cold Brew Cacao', 'Smooth cold-brew cacao with a hint of coconut milk.', 4.50, 'Drinks', 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=800', 80, 2.0, 'Vegan', 55)
ON CONFLICT DO NOTHING;
