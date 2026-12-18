-- CampusStore (Week 3 / Assignment 7)
-- SQL query exercises & controlled constraint tests

-- 1. List all categories and all products
SELECT id, name, image, created_at
FROM public.category
ORDER BY id ASC;

SELECT id, name, quantity, price, stock, is_available, category_id, image, created_at
FROM public.products
ORDER BY id ASC;

-- 2. List products belonging to one selected category (e.g. 'Stationery & Notes')
SELECT p.id, p.name, p.quantity, p.price, p.category_id
FROM public.products p
JOIN public.category c ON c.id = p.category_id
WHERE c.name = 'Stationery & Notes'
ORDER BY p.id ASC;

-- 3. Find products by a case-insensitive partial name (ILIKE)
SELECT id, name, quantity, price, category_id
FROM public.products
WHERE name ILIKE '%cup%'
ORDER BY name ASC;

-- 4. List products priced below Rs. 100 and sort products by ascending price
SELECT id, name, quantity, price, category_id
FROM public.products
WHERE price < 100
ORDER BY price ASC, id ASC;

-- 5. Join products to category names
SELECT
  p.id AS product_id,
  p.name AS product_name,
  c.name AS category_name,
  p.quantity,
  p.price
FROM public.products p
INNER JOIN public.category c
  ON c.id = p.category_id
ORDER BY c.name ASC, p.price ASC;

-- 6. Count products per category, including categories without products
SELECT
  c.id AS category_id,
  c.name AS category_name,
  COUNT(p.id) AS product_count
FROM public.category c
LEFT JOIN public.products p
  ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id ASC;

-- 7. Update one product's image URL using a targeted WHERE clause and verify the updated row
UPDATE public.products
SET image = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Pen-writing-notes-studying.jpg/640px-Pen-writing-notes-studying.jpg'
WHERE name = 'Campus Spiral Ruled Notebook'
RETURNING id, name, image;

SELECT id, name, image
FROM public.products
WHERE name = 'Campus Spiral Ruled Notebook';

-- Optional restore to original 500px URL:
-- UPDATE public.products
-- SET image = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Pen-writing-notes-studying.jpg/500px-Pen-writing-notes-studying.jpg'
-- WHERE name = 'Campus Spiral Ruled Notebook';

-- ============================================================================
-- Controlled Constraint Verification (Assignment 6 acceptance checks)
-- Run individually in SQL Editor to observe expected constraint errors:
-- ============================================================================

-- A) Negative price must fail CHECK (price >= 0):
-- INSERT INTO public.products (name, image, quantity, price, category_id)
-- VALUES ('Invalid Negative Price Test', 'https://example.com/a.jpg', '1 unit', -10, (SELECT id FROM public.category LIMIT 1));

-- B) Non-existent category_id must fail FOREIGN KEY constraint:
-- INSERT INTO public.products (name, image, quantity, price, category_id)
-- VALUES ('Orphan Product Test', 'https://example.com/a.jpg', '1 unit', 50, 999999);

-- C) Deleting a category that still has products must fail ON DELETE RESTRICT:
-- DELETE FROM public.category WHERE name = 'Stationery & Notes';
