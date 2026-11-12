-- Run once in Supabase SQL Editor to enable configurable product add-ons.
-- This additive migration preserves existing product rows and updates the catalog RPC.
-- Run this file by itself and select all of its contents; do not run schema.sql for this change.

alter table public.products add column if not exists addon jsonb not null default '{}'::jsonb check (jsonb_typeof(addon) = 'object');

create or replace function public.replace_product_catalog(p_config jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if jsonb_typeof(p_config->'products') <> 'array' then
    raise exception 'Catalog must contain a products array';
  end if;

  delete from public.products;
  delete from public.product_size_sets;

  insert into public.product_size_sets
    (id, name, unit, description, material, fit, care, tags, notes, sort_order)
  select
    item->>'id',
    coalesce(item->>'name', ''),
    case when item->>'unit' = 'ซม.' then 'ซม.' else 'นิ้ว' end,
    coalesce(item->>'description', ''),
    coalesce(item->>'material', ''),
    coalesce(item->>'fit', ''),
    coalesce(item->>'care', ''),
    array(select jsonb_array_elements_text(coalesce(item->'tags', '[]'::jsonb))),
    coalesce(item->>'notes', ''),
    (entry.ordinality - 1)::integer
  from jsonb_array_elements(coalesce(p_config->'sizeSets', '[]'::jsonb)) with ordinality as entry(item, ordinality);

  insert into public.product_size_set_rows (size_set_id, size, chest, length, sort_order)
  select
    set_item->>'id',
    row_item->>'size',
    coalesce(row_item->>'chest', ''),
    coalesce(row_item->>'length', ''),
    (row_entry.ordinality - 1)::integer
  from jsonb_array_elements(coalesce(p_config->'sizeSets', '[]'::jsonb)) as sets(set_item)
  cross join lateral jsonb_array_elements(coalesce(sets.set_item->'rows', '[]'::jsonb)) with ordinality as row_entry(row_item, ordinality);

  insert into public.products
    ("handle", name, sku, color, price, currency, available, visible, featured, images, frame_image, side_image, sizes, size_set_id, addon, sort_order)
  select
    item->>'handle',
    coalesce(item->>'name', ''),
    coalesce(item->>'sku', ''),
    coalesce(item->>'color', ''),
    coalesce(nullif(item->>'price', '')::numeric, 0),
    coalesce(item->>'currency', p_config->>'currency', 'THB'),
    coalesce((item->>'available')::boolean, true),
    coalesce((item->>'visible')::boolean, true),
    coalesce((item->>'featured')::boolean, false),
    coalesce(item->'images', '[]'::jsonb),
    coalesce(item->'frameImage', '{}'::jsonb),
    coalesce(item->'sideImage', '{}'::jsonb),
    array(select jsonb_array_elements_text(coalesce(item->'sizes', '[]'::jsonb))),
    nullif(item->>'sizeSetId', ''),
    coalesce(item->'addon', '{}'::jsonb),
    (entry.ordinality - 1)::integer
  from jsonb_array_elements(p_config->'products') with ordinality as entry(item, ordinality);

  return p_config;
end;
$$;

revoke all on function public.replace_product_catalog(jsonb) from public, anon, authenticated;
grant execute on function public.replace_product_catalog(jsonb) to service_role;
