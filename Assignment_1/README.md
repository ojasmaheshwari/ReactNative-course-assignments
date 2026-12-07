# CampusStore (SST1)

A browse-only React Native and Expo Router app for checking everyday student items at the SST1 campus. It uses local mock data and a black-and-white neo theme; tapping `ADD` shows a placeholder alert rather than a real cart.

## Setup

```bash
npm install
npx expo start
```

Press `w` for web, or open it in Expo Go / a simulator. Run `npx tsc --noEmit` to typecheck.

## Screenshots

| Home | Category Products |
| --- | --- |
| ![Home screen](docs/screenshots/home.png) | ![Category products](docs/screenshots/category-products.png) |

## Navigation

```text
Root Stack (src/app/_layout.tsx)
├── (tabs) -> Home (index.tsx) & Explore (explore.tsx)
└── category/[id].tsx -> filtered 2-column product list, empty state, or "Category not found"
```

## Structure

```text
src/
  app/
    _layout.tsx          # Root Stack
    (tabs)/
      _layout.tsx        # Tab navigator
      index.tsx          # Home screen (SST1 header, search preview, category grid)
      explore.tsx        # SST1 pickup desk hours
    category/[id].tsx    # Category products screen
  components/
    CategoryCard.tsx     # Category tile with image fallback
    ProductCard.tsx      # Product tile with price and ADD alert button
  constants/theme.ts     # Black-and-white neo colors and spacing
  data/
    categories.ts        # Category type + 6 categories
    products.ts          # Product type + 15 items
```

## Data Models

```ts
// src/data/categories.ts
export type Category = { id: string; name: string; image: string };

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Checks

- Home displays `CampusStore`, the `SST1` campus badge, search input, and 6 category cards.
- Typing in search shows the query preview and `Clear` button; clearing resets both.
- Tapping a category opens `/category/[id]` with the matching products in a 2-column `FlatList`.
- Valid categories with no items show the empty message; unknown IDs like `/category/999` show `Category not found` with a back button.
- Tapping `ADD` opens an alert with the item name and price.

## Tags

- `assignment-1`: Static Home and Explore screens
- `assignment-2`: Search state and category grid
- `assignment-3`: Stack, tabs, and `/category/[id]` route
- `assignment-4`: Product data, filtering, and `ProductCard`
- `assignment-5`: `FlatList` grid, empty/invalid states, and README
