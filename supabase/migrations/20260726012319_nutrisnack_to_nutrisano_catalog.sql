/*
# Nutrisano Snacks — replace catalog with natural dried fruits & nuts

1. Changes
- Updates the 10 existing product rows (matched by their old names) with new
  frutos secos / snacks naturales products in Spanish.
- New categories: Nueces, Frutos Secos, Semillas, Mezclas.
- New tags: Natural, Sin Azúcar, Rico en Fibra, Rico en Proteína, Vegano, Sin Gluten.
2. Security
- No RLS / policy changes.
3. Notes
- No DELETE/DROP used: existing rows are UPDATEd in place to preserve row identity.
- No user data exists in products; this only rewrites catalog seed data.
*/

UPDATE products SET
  name = 'Almendras Naturales',
  description = 'Almendras crudas de cosecha propia, dulces y crujientes. Ideales para picar o cocinar.',
  price = 6.50,
  category = 'Nueces',
  image_url = 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg?auto=compress&cs=tinysrgb&w=800',
  calories = 160, protein = 6.0, tag = 'Natural', stock = 120
WHERE name = 'Sea Salt Mixed Nuts';

UPDATE products SET
  name = 'Nueces de Castilla',
  description = 'Nueces enteras con su piel, ricas en omega-3. Un clásico que no puede faltar.',
  price = 7.20,
  category = 'Nueces',
  image_url = 'https://images.pexels.com/photos/10323364/pexels-photo-10323364.jpeg?auto=compress&cs=tinysrgb&w=800',
  calories = 190, protein = 4.5, tag = 'Rico en Omega-3', stock = 90
WHERE name = 'Almond Protein Bar';

UPDATE products SET
  name = 'Anacardos Tostados',
  description = 'Anacardos ligeramente tostados, cremosos y con un toque dulce natural.',
  price = 8.40,
  category = 'Nueces',
  image_url = 'https://images.pexels.com/photos/10111853/pexels-photo-10111853.jpeg?auto=compress&cs=tinysrgb&w=800',
  calories = 155, protein = 5.0, tag = 'Natural', stock = 75
WHERE name = 'Cocoa Energy Bites';

UPDATE products SET
  name = 'Pistachos Salados',
  description = 'Pistachos tostados con sal marina. Adictivos, crujientes y llenos de sabor.',
  price = 9.90,
  category = 'Nueces',
  image_url = 'https://images.pexels.com/photos/10902257/pexels-photo-10902257.jpeg?auto=compress&cs=tinysrgb&w=800',
  calories = 160, protein = 6.0, tag = 'Rico en Proteína', stock = 60
WHERE name = 'Roasted Chickpeas';

UPDATE products SET
  name = 'Dátiles Medjool',
  description = 'Dátiles Medjool extra grandes, suaves y caramelizados. El dulzor natural perfecto.',
  price = 8.75,
  category = 'Frutos Secos',
  image_url = 'https://images.pexels.com/photos/6984393/pexels-photo-6984393.jpeg?auto=compress&cs=tinysrgb&w=800',
  calories = 140, protein = 1.5, tag = 'Sin Azúcar Añadido', stock = 80
WHERE name = 'Kale Chips';

UPDATE products SET
  name = 'Orejones de Albaricoque',
  description = 'Albaricoques deshidratados, dulces y jugosos. Una fuente natural de fibra.',
  price = 5.95,
  category = 'Frutos Secos',
  image_url = 'https://images.pexels.com/photos/4499214/pexels-photo-4499214.jpeg?auto=compress&cs=tinysrgb&w=800',
  calories = 130, protein = 2.0, tag = 'Rico en Fibra', stock = 95
WHERE name = 'Sweet Potato Crisps';

UPDATE products SET
  name = 'Higos Secos',
  description = 'Higos deshidratados al sol, suaves y melosos. Un bocado dulce y nutritivo.',
  price = 6.30,
  category = 'Frutos Secos',
  image_url = 'https://images.pexels.com/photos/14048852/pexels-photo-14048852.jpeg?auto=compress&cs=tinysrgb&w=800',
  calories = 145, protein = 2.5, tag = 'Rico en Fibra', stock = 70
WHERE name = 'Oat Raisin Cookies';

UPDATE products SET
  name = 'Ciruelas Pasas',
  description = 'Ciruelas pasas sin hueso, suaves y dulces. Excelentes para la digestión.',
  price = 5.40,
  category = 'Frutos Secos',
  image_url = 'https://images.pexels.com/photos/4499225/pexels-photo-4499225.jpeg?auto=compress&cs=tinysrgb&w=800',
  calories = 120, protein = 1.0, tag = 'Rico en Fibra', stock = 85
WHERE name = 'Chia Seed Crackers';

UPDATE products SET
  name = 'Semillas de Calabaza',
  description = 'Pipas de calabaza crudas, verdes y crujientes. Ricas en hierro y magnesio.',
  price = 4.80,
  category = 'Semillas',
  image_url = 'https://images.pexels.com/photos/4203059/pexels-photo-4203059.jpeg?auto=compress&cs=tinysrgb&w=800',
  calories = 150, protein = 8.0, tag = 'Vegano', stock = 110
WHERE name = 'Matcha Green Smoothie';

UPDATE products SET
  name = 'Mezcla Trail Mix',
  description = 'Mezcla energética de nueces, almendras, uvas pasas y trozos de dátil. Combustible natural.',
  price = 7.95,
  category = 'Mezclas',
  image_url = 'https://images.pexels.com/photos/10902257/pexels-photo-10902257.jpeg?auto=compress&cs=tinysrgb&w=800',
  calories = 175, protein = 5.5, tag = 'Rico en Proteína', stock = 65
WHERE name = 'Cold Brew Cacao';
