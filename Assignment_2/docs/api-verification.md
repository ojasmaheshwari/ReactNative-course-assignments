# Assignment 8 — Data API Security & Verification Evidence

All requests below were executed against the Supabase Data API (`PostgREST`) using **only** the publishable client key (`apikey` and `Authorization: Bearer` headers redacted).

## 1. Security Model Breakdown

| Layer | Purpose | CampusStore Configuration |
|---|---|---|
| **Table Exposure (Data API)** | Controls which schemas and tables PostgREST exposes over HTTP | `public` schema exposed; `public.category` and `public.products` accessible |
| **Operation Privileges (PostgreSQL `GRANT` / `REVOKE`)** | Controls *what SQL operations* a database role (`anon`, `authenticated`) may attempt | `SELECT` granted on both tables; `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE` revoked |
| **Row Level Security (RLS Policies)** | Controls *which rows* are visible or modifiable when a role executes an allowed operation | RLS enabled on both tables; `category` allows public `SELECT`, `products` allows `SELECT` only where `is_available = true` |

Because `anon` and `authenticated` do not have `UPDATE`/`INSERT`/`DELETE` privileges **and** RLS has no write policies, client requests attempting mutations are rejected at the PostgreSQL permission layer before modifying any data. Database passwords and secret/service-role keys are never placed in `.env.example`, client code, or Postman exports.

## 2. Redacted Read Verification

### A. GET All Categories
- **Request:**
  `GET https://<PROJECT_REF>.supabase.co/rest/v1/category?select=id,name,image&order=id.asc`
  Headers: `apikey: <REDACTED_PUBLISHABLE_KEY>`, `Authorization: Bearer <REDACTED_PUBLISHABLE_KEY>`
- **Response (`HTTP 200`):**
  Returned 6 categories (`Stationery & Notes`, `Snacks & Brews`, `Bottles & Flasks`, `Study Desk Gear`, `Tech & Cables`, `Hostel Essentials`).

### B. GET All Products
- **Request:**
  `GET https://<PROJECT_REF>.supabase.co/rest/v1/products?select=id,name,quantity,price,category_id&order=id.asc`
- **Response (`HTTP 200`):**
  Returned all 15 available campus products across the 6 categories.

### C. GET Products Filtered by `category_id`
- **Request:**
  `GET https://<PROJECT_REF>.supabase.co/rest/v1/products?select=id,name,price,category_id&category_id=eq.1&order=id.asc`
- **Response (`HTTP 200`):**
  ```json
  [
    {"id":1,"name":"Campus Spiral Ruled Notebook","price":85.00,"category_id":1},
    {"id":2,"name":"Neon Exam Highlighter","price":45.00,"category_id":1},
    {"id":3,"name":"Sticky Index Note Pad","price":60.00,"category_id":1}
  ]
  ```

### D. GET Products Priced Under ₹100 Sorted Ascending
- **Request:**
  `GET https://<PROJECT_REF>.supabase.co/rest/v1/products?select=id,name,price&price=lt.100&order=price.asc`
- **Response (`HTTP 200`):**
  ```json
  [
    {"id":2,"name":"Neon Exam Highlighter","price":45.00},
    {"id":5,"name":"Instant Curry Noodle Cup","price":55.00},
    {"id":3,"name":"Sticky Index Note Pad","price":60.00},
    {"id":1,"name":"Campus Spiral Ruled Notebook","price":85.00},
    {"id":4,"name":"Late-Night Iced Coffee Cup","price":95.00}
  ]
  ```

## 3. Denied Guest Write Verification

### Attempted No-Op Price `PATCH` with Publishable Key
- **Request:**
  `PATCH https://<PROJECT_REF>.supabase.co/rest/v1/products?id=eq.1`
  Headers: `apikey: <REDACTED_PUBLISHABLE_KEY>`, `Authorization: Bearer <REDACTED_PUBLISHABLE_KEY>`, `Content-Type: application/json`
  Body: `{"price": 1}`
- **Response (`HTTP 401`):**
  ```json
  {
    "code": "42501",
    "details": null,
    "hint": "Grant the required privileges to the current role with: GRANT UPDATE ON public.products TO anon;",
    "message": "permission denied for table products"
  }
  ```
- **Follow-up Read (`GET .../products?select=id,name,price&id=eq.1`, `HTTP 200`):**
  ```json
  [
    {"id":1,"name":"Campus Spiral Ruled Notebook","price":85.00}
  ]
  ```
  Confirmed the database record remained completely unchanged.
