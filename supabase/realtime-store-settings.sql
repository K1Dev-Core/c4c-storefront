-- One-time setup: enable Realtime for the storefront data tables.
-- Supabase SQL does not support ADD TABLE IF NOT EXISTS for publications.
-- Run once only, or enable these four tables in Database > Publications.
alter publication supabase_realtime
  add table public.products,
             public.product_size_sets,
             public.product_size_set_rows,
             public.store_settings;
