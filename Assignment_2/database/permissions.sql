-- CampusStore (Week 3 / Assignment 8)
-- Secure Data API permissions: read-only public catalogue via anon/authenticated roles + RLS

-- 1. Schema usage for client roles
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- 2. Grant SELECT only on catalogue tables; explicitly revoke all write privileges
REVOKE ALL ON TABLE public.category FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.products FROM PUBLIC, anon, authenticated;

GRANT SELECT ON TABLE public.category TO anon, authenticated;
GRANT SELECT ON TABLE public.products TO anon, authenticated;

-- 3. Keep Row Level Security enabled on both tables
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- 4. Create idempotent SELECT-only RLS policies
DROP POLICY IF EXISTS "Public read access for categories" ON public.category;
CREATE POLICY "Public read access for categories"
  ON public.category
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public read access for available products" ON public.products;
CREATE POLICY "Public read access for available products"
  ON public.products
  FOR SELECT
  TO anon, authenticated
  USING (is_available = true);

-- ============================================================================
-- 5. Verification Queries (run in Supabase SQL Editor)
-- ============================================================================

-- Verify RLS is enabled on both tables
SELECT schemaname, tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename IN ('category', 'products')
ORDER BY tablename;

-- Verify table grants for anon and authenticated (should show SELECT only)
SELECT grantee, table_name, privilege_type
FROM information_schema.role_table_grants
WHERE table_schema = 'public'
  AND table_name IN ('category', 'products')
  AND grantee IN ('anon', 'authenticated')
ORDER BY table_name, grantee, privilege_type;

-- Verify active RLS policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename IN ('category', 'products')
ORDER BY tablename, policyname;
