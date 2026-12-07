export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  // Stationery & Notes
  {
    id: 'prod-1',
    categoryId: 'stationery',
    name: 'Campus Spiral Ruled Notebook',
    price: 85,
    quantity: '200 pages · A4',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Pen-writing-notes-studying.jpg/500px-Pen-writing-notes-studying.jpg',
  },
  {
    id: 'prod-2',
    categoryId: 'stationery',
    name: 'Neon Exam Highlighter',
    price: 45,
    quantity: 'Single chisel tip',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/BIC_Brite_Liner_highlighter%2C_orange.jpg/500px-BIC_Brite_Liner_highlighter%2C_orange.jpg',
  },
  {
    id: 'prod-3',
    categoryId: 'stationery',
    name: 'Sticky Index Note Pad',
    price: 60,
    quantity: '100 sheets · 3x3 in',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Sticky_Note_on_a_white_background.jpg/500px-Sticky_Note_on_a_white_background.jpg',
  },

  // Snacks & Brews
  {
    id: 'prod-4',
    categoryId: 'snacks',
    name: 'Late-Night Iced Coffee Cup',
    price: 95,
    quantity: '300 ml · Chilled',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Cup_of_coffee_and_ice_cream.jpg/500px-Cup_of_coffee_and_ice_cream.jpg',
  },
  {
    id: 'prod-5',
    categoryId: 'snacks',
    name: 'Instant Curry Noodle Cup',
    price: 55,
    quantity: '75 g · Ready in 3 min',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Nissin_Cup_Noodle_%28Curry%29_-_01.jpg/500px-Nissin_Cup_Noodle_%28Curry%29_-_01.jpg',
  },
  {
    id: 'prod-6',
    categoryId: 'snacks',
    name: 'Campus Study Snack Box',
    price: 120,
    quantity: '180 g · Sharing pack',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Food_photography.snacks.jpg/500px-Food_photography.snacks.jpg',
  },

  // Bottles & Flasks
  {
    id: 'prod-7',
    categoryId: 'bottles',
    name: 'Insulated Lecture Bottle',
    price: 599,
    quantity: '750 ml · Matte finish',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/HydroFlask_Bottle.jpg/500px-HydroFlask_Bottle.jpg',
  },
  {
    id: 'prod-8',
    categoryId: 'bottles',
    name: 'Stainless Steel Sipper',
    price: 349,
    quantity: '1000 ml · Leak-proof',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Niksun_stainless_steel_water_bottle.jpg/500px-Niksun_stainless_steel_water_bottle.jpg',
  },
  {
    id: 'prod-9',
    categoryId: 'bottles',
    name: 'Hostel Chai Thermos Flask',
    price: 499,
    quantity: '500 ml · Hot & cold',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Thermos_flask_Termoverken.jpg/500px-Thermos_flask_Termoverken.jpg',
  },

  // Study Desk Gear
  {
    id: 'prod-10',
    categoryId: 'study-gear',
    name: 'Smart LED Study Desk Lamp',
    price: 799,
    quantity: '3 brightness modes',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Dekala_Arches%E2%84%A2_Smart_Lamp.jpg/500px-Dekala_Arches%E2%84%A2_Smart_Lamp.jpg',
  },
  {
    id: 'prod-11',
    categoryId: 'study-gear',
    name: '4-Socket Desk Power Strip',
    price: 399,
    quantity: '2 m cord · Surge safe',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Awesome_extension_cord_with_power_strip.jpg/500px-Awesome_extension_cord_with_power_strip.jpg',
  },

  // Tech & Cables
  {
    id: 'prod-12',
    categoryId: 'tech',
    name: 'Library Wired Earphones',
    price: 449,
    quantity: '3.5 mm jack · Mic',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Apple_headphones_600-1190.jpg/500px-Apple_headphones_600-1190.jpg',
  },
  {
    id: 'prod-13',
    categoryId: 'tech',
    name: 'Compact Desk Keyboard',
    price: 899,
    quantity: 'USB wired · Quiet keys',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Keyboard_computer_02.webp/500px-Keyboard_computer_02.webp',
  },

  // Hostel Essentials
  {
    id: 'prod-14',
    categoryId: 'hostel',
    name: 'Foldable Laundry Hamper',
    price: 299,
    quantity: '35 L · Breathable mesh',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/2021-07-24_repaired_laundry_basket_01.jpg/500px-2021-07-24_repaired_laundry_basket_01.jpg',
  },
  {
    id: 'prod-15',
    categoryId: 'hostel',
    name: 'Dorm Room Extension Cord',
    price: 349,
    quantity: '3 m · Heavy duty',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Awesome_extension_cord_with_power_strip.jpg/500px-Awesome_extension_cord_with_power_strip.jpg',
  },
];
