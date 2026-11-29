# CampusStore

A mobile campus-essentials browsing app built with **Expo**, **React Native**, **TypeScript**, and **Expo Router**. Students can browse categories across stationery, snacks & brews, hydration bottles, study desk gear, tech & cables, and hostel essentials.

> **Scope note:** CampusStore is a browsing interface built across five progressive milestones (`assignment-1` through `assignment-5`) using core React Native and Expo Router primitives. No backend, authentication, persistent cart, or checkout is included—tapping **ADD** displays a product-specific placeholder alert.

## Screenshots

| Home Screen | Category Product Grid |
| --- | --- |
| ![CampusStore Home](docs/screenshots/home.png) | ![Stationery & Notes Category](docs/screenshots/category-products.png) |

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
 ├── (tabs) [headerShown: false] (src/app/(tabs)/_layout.tsx)
 │    ├── Home (src/app/(tabs)/index.tsx)
 │    │    └── Tapping a CategoryCard pushes /category/[id]
 │    └── Explore (src/app/(tabs)/explore.tsx)
 └── category/[id] (src/app/category/[id].tsx)
      ├── Valid category ID -> Two-column FlatList of filtered products
      ├── Valid category with 0 products -> ListEmptyComponent state
      └── Invalid category ID (e.g. /category/999) -> "Category not found" fallback + Back button
```

## Folder Tree

```text
src/
  app/
    _layout.tsx            # Root Stack navigator
    (tabs)/
      _layout.tsx          # Tabs layout wrapping AppTabs
      index.tsx            # CampusStore Home (header, controlled search, CategoryCard grid)
      explore.tsx          # Campus pickup desks & catalog info tab
    category/
      [id].tsx             # Dynamic category screen (FlatList, empty state, invalid-ID fallback)
  components/
    CategoryCard.tsx       # Reusable accessible category card with image fallback
    ProductCard.tsx        # Reusable product card (image fallback, 2-line title, quantity, ₹ price, ADD)
    app-tabs.tsx           # NativeTabs configuration for iOS/Android
    app-tabs.web.tsx       # Web tab bar configuration using expo-router/ui
  data/
    categories.ts          # Category type & 6 campus categories
    products.ts            # Product type & 15 campus products linked via categoryId
```

## TypeScript Models

### `Category` (`src/data/categories.ts`)

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};
```

### `Product` (`src/data/products.ts`)

```ts
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Running the App

```bash
npm install
npx expo start
```

- Press `w` to open the web preview, or scan the QR code with Expo Go / run on an Android or iOS simulator.
- Typecheck with `npx tsc --noEmit`.

## Test Scenarios Verified

1. **Home Shell & Safe Area:** Header displays `CampusStore`, `"Ready for your next class"`, and `"North Quad · Hostel A"` inside a horizontal row (`flexDirection: 'row'`).
2. **Controlled Search Preview & Clear:** Typing `"notebook"` renders `"Searching for: notebook"` and reveals the **Clear** button; tapping **Clear** resets `searchQuery` and hides both the preview and the Clear button.
3. **Dynamic Category Navigation:** Tapping any of the 6 `CategoryCard` tiles pushes `/category/[id]` onto the root Stack with the Stack header title set to `category?.name ?? 'Category'`.
4. **Filtered Two-Column `FlatList`:** Each category displays only products where `product.categoryId === id` in a 2-column `FlatList` (`numColumns={2}`, `columnWrapperStyle`, `ListHeaderComponent`).
5. **Product `ADD` Placeholder Alert:** Tapping **ADD** on `"Campus Spiral Ruled Notebook"` triggers a product-specific alert (`"Cart is coming soon!"`) with no cart state or counters.
6. **Valid Empty Category vs. Unknown Category:**
   - A valid category with zero matching items renders `ListEmptyComponent` (`"No products in this category yet"`).
   - An unknown route such as `/category/999` renders a distinct `"Category not found"` view with a **Back to Home** button.
7. **Tab Switching & Back Navigation:** Switching between **Home** and **Explore** tabs and navigating back from category detail screens work without console errors.

## Milestone History

- `assignment-1`: Static CampusStore Home shell & Explore screen.
- `assignment-2`: Controlled search preview + `categories` array + reusable `CategoryCard` grid.
- `assignment-3`: Root `Stack` + `(tabs)` layout + dynamic `/category/[id]` route & invalid-ID fallback.
- `assignment-4`: Typed `products` catalog + reusable `ProductCard` + `ScrollView` filtering & `ADD` alert.
- `assignment-5`: Two-column `FlatList` catalog, `ListHeaderComponent` / `ListEmptyComponent`, web tab bar polish, and updated `README.md`.
