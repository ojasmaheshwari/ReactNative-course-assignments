-- CampusStore (Week 3 / Assignment 7)
-- Seed original SST1 campus categories and 15 distinct products.
-- Resolves category_id dynamically by category name instead of assuming sequential IDs.
-- Guarded against duplicate rows so re-running does not duplicate records.

-- 1. Batch insert 6 original campus categories
INSERT INTO public.category (name, image)
VALUES
  (
    'Stationery & Notes',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Emerging_professions-_stationery_store_%288347831015%29.jpg/500px-Emerging_professions-_stationery_store_%288347831015%29.jpg'
  ),
  (
    'Snacks & Brews',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Food_photography.snacks.jpg/500px-Food_photography.snacks.jpg'
  ),
  (
    'Bottles & Flasks',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/HydroFlask_Bottle.jpg/500px-HydroFlask_Bottle.jpg'
  ),
  (
    'Study Desk Gear',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Dekala_Arches%E2%84%A2_Smart_Lamp.jpg/500px-Dekala_Arches%E2%84%A2_Smart_Lamp.jpg'
  ),
  (
    'Tech & Cables',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Apple_headphones_600-1190.jpg/500px-Apple_headphones_600-1190.jpg'
  ),
  (
    'Hostel Essentials',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/2021-07-24_repaired_laundry_basket_01.jpg/500px-2021-07-24_repaired_laundry_basket_01.jpg'
  )
ON CONFLICT (name) DO NOTHING;

-- 2. Batch insert 15 campus products resolving category_id from public.category
-- Odd-count categories (3 items each): Stationery & Notes, Snacks & Brews, Bottles & Flasks
-- Even-count categories (2 items each): Study Desk Gear, Tech & Cables, Hostel Essentials
WITH product_seed (category_name, name, price, quantity, image) AS (
  VALUES
    -- Stationery & Notes (3 items)
    (
      'Stationery & Notes',
      'Campus Spiral Ruled Notebook',
      85.00,
      '200 pages · A4',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Pen-writing-notes-studying.jpg/500px-Pen-writing-notes-studying.jpg'
    ),
    (
      'Stationery & Notes',
      'Neon Exam Highlighter',
      45.00,
      'Single chisel tip',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/BIC_Brite_Liner_highlighter%2C_orange.jpg/500px-BIC_Brite_Liner_highlighter%2C_orange.jpg'
    ),
    (
      'Stationery & Notes',
      'Sticky Index Note Pad',
      60.00,
      '100 sheets · 3x3 in',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Sticky_Note_on_a_white_background.jpg/500px-Sticky_Note_on_a_white_background.jpg'
    ),

    -- Snacks & Brews (3 items)
    (
      'Snacks & Brews',
      'Late-Night Iced Coffee Cup',
      95.00,
      '300 ml · Chilled',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Cup_of_coffee_and_ice_cream.jpg/500px-Cup_of_coffee_and_ice_cream.jpg'
    ),
    (
      'Snacks & Brews',
      'Instant Curry Noodle Cup',
      55.00,
      '75 g · Ready in 3 min',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Nissin_Cup_Noodle_%28Curry%29_-_01.jpg/500px-Nissin_Cup_Noodle_%28Curry%29_-_01.jpg'
    ),
    (
      'Snacks & Brews',
      'Campus Study Snack Box',
      120.00,
      '180 g · Sharing pack',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Food_photography.snacks.jpg/500px-Food_photography.snacks.jpg'
    ),

    -- Bottles & Flasks (3 items)
    (
      'Bottles & Flasks',
      'Insulated Lecture Bottle',
      599.00,
      '750 ml · Matte finish',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/HydroFlask_Bottle.jpg/500px-HydroFlask_Bottle.jpg'
    ),
    (
      'Bottles & Flasks',
      'Stainless Steel Sipper',
      349.00,
      '1000 ml · Leak-proof',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Niksun_stainless_steel_water_bottle.jpg/500px-Niksun_stainless_steel_water_bottle.jpg'
    ),
    (
      'Bottles & Flasks',
      'Hostel Chai Thermos Flask',
      499.00,
      '500 ml · Hot & cold',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Thermos_flask_Termoverken.jpg/500px-Thermos_flask_Termoverken.jpg'
    ),

    -- Study Desk Gear (2 items)
    (
      'Study Desk Gear',
      'Smart LED Study Desk Lamp',
      799.00,
      '3 brightness modes',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Dekala_Arches%E2%84%A2_Smart_Lamp.jpg/500px-Dekala_Arches%E2%84%A2_Smart_Lamp.jpg'
    ),
    (
      'Study Desk Gear',
      '4-Socket Desk Power Strip',
      399.00,
      '2 m cord · Surge safe',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Awesome_extension_cord_with_power_strip.jpg/500px-Awesome_extension_cord_with_power_strip.jpg'
    ),

    -- Tech & Cables (2 items)
    (
      'Tech & Cables',
      'Library Wired Earphones',
      449.00,
      '3.5 mm jack · Mic',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Apple_headphones_600-1190.jpg/500px-Apple_headphones_600-1190.jpg'
    ),
    (
      'Tech & Cables',
      'Compact Desk Keyboard',
      899.00,
      'USB wired · Quiet keys',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Keyboard_computer_02.webp/500px-Keyboard_computer_02.webp'
    ),

    -- Hostel Essentials (2 items)
    (
      'Hostel Essentials',
      'Foldable Laundry Hamper',
      299.00,
      '35 L · Breathable mesh',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/2021-07-24_repaired_laundry_basket_01.jpg/500px-2021-07-24_repaired_laundry_basket_01.jpg'
    ),
    (
      'Hostel Essentials',
      'Dorm Room Extension Cord',
      349.00,
      '3 m · Heavy duty',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Awesome_extension_cord_with_power_strip.jpg/500px-Awesome_extension_cord_with_power_strip.jpg'
    )
)
INSERT INTO public.products (name, image, quantity, price, category_id)
SELECT
  ps.name,
  ps.image,
  ps.quantity,
  ps.price,
  c.id
FROM product_seed ps
JOIN public.category c
  ON c.name = ps.category_name
WHERE NOT EXISTS (
  SELECT 1
  FROM public.products existing
  WHERE existing.name = ps.name
    AND existing.category_id = c.id
);
