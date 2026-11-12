-- C4C Store 2026 catalog + size pricing + wristband add-on.
-- Paste this entire file into Supabase SQL Editor and run it once.
-- It updates the existing catalog through the same RPC used by the admin UI.

alter table public.products
  add column if not exists addon jsonb not null default '{}'::jsonb check (jsonb_typeof(addon) = 'object');

-- Run once in Supabase SQL Editor to enable configurable size-based price adjustments.
-- This is additive and preserves existing catalog rows.

alter table public.product_size_set_rows
  add column if not exists price_adjustment numeric(12,2) not null default 0 check (price_adjustment >= 0);

-- C4C crewneck sizes 2XL and above cost an additional ฿30.
update public.product_size_set_rows
set price_adjustment = 30
where size_set_id = 'c4c-crewneck' and upper(size) in ('2XL', '3XL', '4XL', '5XL');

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

  insert into public.product_size_set_rows (size_set_id, size, chest, length, price_adjustment, sort_order)
  select
    set_item->>'id',
    row_item->>'size',
    coalesce(row_item->>'chest', ''),
    coalesce(row_item->>'length', ''),
    coalesce(nullif(row_item->>'priceAdjustment', '')::numeric, 0),
    (row_entry.ordinality - 1)::integer
  from jsonb_array_elements(coalesce(p_config->'sizeSets', '[]'::jsonb)) as sets(set_item)
  cross join lateral jsonb_array_elements(coalesce(sets.set_item->'rows', '[]'::jsonb)) with ordinality as row_entry(row_item, ordinality);

  insert into public.products
    (handle, name, sku, color, price, currency, available, visible, featured, images, frame_image, side_image, sizes, size_set_id, addon, sort_order)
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


-- Seed the current C4C 2026 catalog without copying SQL identifiers by hand.
select public.replace_product_catalog(
  $catalog${"currency":"THB","products":[{"sku":"C4C-TEE-PNK","name":"เสื้อคอกลม C4C 2026 — สีชมพู","color":"ชมพู","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"front-runner-tee","images":[{"alt":"เสื้อคอกลม C4C 2026 สีชมพู ด้านหน้า","url":"/c4c/products/2026/c4c-2026-pink-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีชมพู ด้านหลัง","url":"/c4c/products/2026/c4c-2026-pink-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีชมพู","url":"/c4c/products/2026/c4c-2026-pink-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีชมพู","url":"/c4c/products/2026/c4c-2026-pink-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีชมพู ด้านหน้า","url":"/c4c/products/2026/c4c-2026-pink-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-TEE-NVY","name":"เสื้อคอกลม C4C 2026 — สีกรม","color":"กรม","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"power-on-tee","images":[{"alt":"เสื้อคอกลม C4C 2026 สีกรม ด้านหน้า","url":"/c4c/products/2026/c4c-2026-navy-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีกรม ด้านหลัง","url":"/c4c/products/2026/c4c-2026-navy-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีกรม","url":"/c4c/products/2026/c4c-2026-navy-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีกรม","url":"/c4c/products/2026/c4c-2026-navy-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีกรม ด้านหน้า","url":"/c4c/products/2026/c4c-2026-navy-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-TEE-YLW","name":"เสื้อคอกลม C4C 2026 — สีเหลือง","color":"เหลือง","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"commerce-champion-tee","images":[{"alt":"เสื้อคอกลม C4C 2026 สีเหลือง ด้านหน้า","url":"/c4c/products/2026/c4c-2026-yellow-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีเหลือง ด้านหลัง","url":"/c4c/products/2026/c4c-2026-yellow-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีเหลือง","url":"/c4c/products/2026/c4c-2026-yellow-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีเหลือง","url":"/c4c/products/2026/c4c-2026-yellow-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีเหลือง ด้านหน้า","url":"/c4c/products/2026/c4c-2026-yellow-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-TEE-BLK","name":"เสื้อคอกลม C4C 2026 — สีดำ","color":"ดำ","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"the-mvp-crew","images":[{"alt":"เสื้อคอกลม C4C 2026 สีดำ ด้านหน้า","url":"/c4c/products/2026/c4c-2026-black-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีดำ ด้านหลัง","url":"/c4c/products/2026/c4c-2026-black-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีดำ","url":"/c4c/products/2026/c4c-2026-black-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีดำ","url":"/c4c/products/2026/c4c-2026-black-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีดำ ด้านหน้า","url":"/c4c/products/2026/c4c-2026-black-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-TEE-WHT","name":"เสื้อคอกลม C4C 2026 — สีขาว","color":"ขาว","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"sprint-quarter-zip","images":[{"alt":"เสื้อคอกลม C4C 2026 สีขาว ด้านหน้า","url":"/c4c/products/2026/c4c-2026-white-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีขาว ด้านหลัง","url":"/c4c/products/2026/c4c-2026-white-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีขาว","url":"/c4c/products/2026/c4c-2026-white-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีขาว","url":"/c4c/products/2026/c4c-2026-white-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีขาว ด้านหน้า","url":"/c4c/products/2026/c4c-2026-white-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-TEE-BRG","name":"เสื้อคอกลม C4C 2026 — สีเลือดหมู","color":"เลือดหมู","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"velocity-long-sleeve-tee","images":[{"alt":"เสื้อคอกลม C4C 2026 สีเลือดหมู ด้านหน้า","url":"/c4c/products/2026/c4c-2026-maroon-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีเลือดหมู ด้านหลัง","url":"/c4c/products/2026/c4c-2026-maroon-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีเลือดหมู","url":"/c4c/products/2026/c4c-2026-maroon-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีเลือดหมู","url":"/c4c/products/2026/c4c-2026-maroon-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีเลือดหมู ด้านหน้า","url":"/c4c/products/2026/c4c-2026-maroon-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-POLO-BLK","name":"เสื้อโปโลค่าย C4C 2026 — สีดำ","color":"ดำ","price":350,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"c4c-2026-polo-black","images":[{"alt":"เสื้อโปโลค่าย C4C 2026 สีดำ ด้านหน้า","url":"/c4c/products/2026/c4c-2026-polo-black-front.webp"},{"alt":"เสื้อโปโลค่าย C4C 2026 สีดำ ด้านหลัง","url":"/c4c/products/2026/c4c-2026-polo-black-back.webp"},{"alt":"นายแบบสวมเสื้อโปโลค่าย C4C 2026 สีดำ","url":"/c4c/products/2026/c4c-2026-polo-black-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อโปโลค่าย C4C 2026 สีดำ","url":"/c4c/products/2026/c4c-2026-polo-black-model.webp"},"sizeSetId":"c4c-polo","frameImage":{"alt":"เสื้อโปโลค่าย C4C 2026 สีดำ ด้านหน้า","url":"/c4c/products/2026/c4c-2026-polo-black-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":29,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-POLO-WHT","name":"เสื้อโปโลค่าย C4C 2026 — สีขาว","color":"ขาว","price":350,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"c4c-2026-polo-white","images":[{"alt":"เสื้อโปโลค่าย C4C 2026 สีขาว ด้านหน้า","url":"/c4c/products/2026/c4c-2026-polo-white-front.webp"},{"alt":"เสื้อโปโลค่าย C4C 2026 สีขาว ด้านหลัง","url":"/c4c/products/2026/c4c-2026-polo-white-back.webp"},{"alt":"นายแบบสวมเสื้อโปโลค่าย C4C 2026 สีขาว","url":"/c4c/products/2026/c4c-2026-polo-white-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อโปโลค่าย C4C 2026 สีขาว","url":"/c4c/products/2026/c4c-2026-polo-white-model.webp"},"sizeSetId":"c4c-polo","frameImage":{"alt":"เสื้อโปโลค่าย C4C 2026 สีขาว ด้านหน้า","url":"/c4c/products/2026/c4c-2026-polo-white-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":29,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}}],"sizeSets":[{"id":"c4c-crewneck","name":"เสื้อคอกลม C4C 2026","rows":[{"size":"S","chest":"32","length":"25","priceAdjustment":0},{"size":"M","chest":"36","length":"27","priceAdjustment":0},{"size":"L","chest":"40","length":"29","priceAdjustment":0},{"size":"XL","chest":"44","length":"31","priceAdjustment":0},{"size":"2XL","chest":"48","length":"32","priceAdjustment":30},{"size":"3XL","chest":"52","length":"33","priceAdjustment":30},{"size":"4XL","chest":"54","length":"34","priceAdjustment":30},{"size":"5XL","chest":"56","length":"35","priceAdjustment":30}],"tags":[],"unit":"นิ้ว","notes":"","description":"","material":"","fit":"","care":""},{"id":"c4c-polo","name":"เสื้อโปโลค่าย C4C 2026","rows":[{"size":"S","chest":"38","length":"26","priceAdjustment":0},{"size":"M","chest":"40","length":"27","priceAdjustment":0},{"size":"L","chest":"42","length":"28","priceAdjustment":0},{"size":"XL","chest":"44","length":"29","priceAdjustment":0},{"size":"2XL","chest":"46","length":"30","priceAdjustment":0},{"size":"3XL","chest":"48","length":"31","priceAdjustment":0},{"size":"4XL","chest":"50","length":"31","priceAdjustment":0},{"size":"5XL","chest":"52","length":"32","priceAdjustment":0}],"tags":[],"unit":"นิ้ว","notes":"","description":"","material":"","fit":"","care":""}],"schemaVersion":1}$catalog$::jsonb
);
