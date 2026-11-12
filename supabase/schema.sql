-- C4C Store complete Supabase schema.
-- Paste this whole file into Supabase Dashboard > SQL Editor > New query, then Run.

create table if not exists public.store_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  display_name text not null default '',
  picture_url text not null default '',
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  last_sign_in_at timestamptz not null default now()
);

create table if not exists public.product_size_sets (
  id text primary key,
  name text not null,
  unit text not null default 'นิ้ว' check (unit in ('นิ้ว', 'ซม.')),
  description text not null default '',
  material text not null default '',
  fit text not null default '',
  care text not null default '',
  tags text[] not null default '{}',
  notes text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_size_set_rows (
  size_set_id text not null references public.product_size_sets(id) on delete cascade,
  size text not null,
  chest text not null default '',
  length text not null default '',
  price_adjustment numeric(12,2) not null default 0 check (price_adjustment >= 0),
  sort_order integer not null default 0,
  primary key (size_set_id, size)
);

alter table public.product_size_set_rows add column if not exists price_adjustment numeric(12,2) not null default 0 check (price_adjustment >= 0);

create table if not exists public.products (
  handle text primary key,
  name text not null,
  sku text not null default '',
  color text not null default '',
  price numeric(12,2) not null default 0 check (price >= 0),
  currency text not null default 'THB' check (currency ~ '^[A-Z]{3}$'),
  available boolean not null default true,
  visible boolean not null default true,
  featured boolean not null default false,
  images jsonb not null default '[]'::jsonb check (jsonb_typeof(images) = 'array'),
  frame_image jsonb not null default '{}'::jsonb,
  side_image jsonb not null default '{}'::jsonb,
  sizes text[] not null default '{}',
  size_set_id text references public.product_size_sets(id) on delete set null,
  addon jsonb not null default '{}'::jsonb check (jsonb_typeof(addon) = 'object'),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products add column if not exists addon jsonb not null default '{}'::jsonb;

create index if not exists products_visibility_sort_idx on public.products (visible, sort_order);
create index if not exists products_size_set_id_idx on public.products (size_set_id);
create index if not exists product_size_rows_sort_idx on public.product_size_set_rows (size_set_id, sort_order);

create table if not exists public.orders (
  id uuid primary key,
  order_number text not null unique,
  customer_id uuid references auth.users (id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  phone text not null,
  shipping_address jsonb not null default '{}'::jsonb,
  fulfillment_method text not null default 'pickup' check (fulfillment_method in ('pickup','shipping')),
  shipping_fee numeric(12,2) not null default 0 check (shipping_fee >= 0),
  name_print text not null default '',
  additional_contact text not null default '',
  payment_slip_path text not null default '',
  items jsonb not null default '[]'::jsonb,
  total numeric(12,2) not null check (total >= 0),
  currency text not null default 'THB',
  status text not null default 'pending' check (status in ('pending','paid','processing','shipped','completed','cancelled')),
  tracking_number text not null default '',
  admin_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.orders add column if not exists fulfillment_method text not null default 'pickup';
alter table public.orders add column if not exists shipping_fee numeric(12,2) not null default 0;
alter table public.orders add column if not exists name_print text not null default '';
alter table public.orders add column if not exists additional_contact text not null default '';
alter table public.orders add column if not exists payment_slip_path text not null default '';

create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_customer_email_idx on public.orders (customer_email);
create index if not exists orders_customer_id_idx on public.orders (customer_id);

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

alter table public.store_settings enable row level security;
alter table public.user_roles enable row level security;
alter table public.product_size_sets enable row level security;
alter table public.product_size_set_rows enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;

revoke all on public.store_settings, public.user_roles, public.product_size_sets, public.product_size_set_rows, public.products, public.orders from anon, authenticated;
grant all on public.store_settings, public.user_roles, public.product_size_sets, public.product_size_set_rows, public.products, public.orders to service_role;

-- Import the existing JSON catalog once. Prefer the database copy; use the checked-in
-- catalog snapshot only when there is no legacy store_settings row. Later runs preserve edits.
select public.replace_product_catalog(
  coalesce(
    (select value from public.store_settings where key = 'products'),
    $catalog${"currency":"THB","products":[{"sku":"C4C-TEE-PNK","name":"เสื้อคอกลม C4C 2026 — สีชมพู","color":"ชมพู","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"front-runner-tee","images":[{"alt":"เสื้อคอกลม C4C 2026 สีชมพู ด้านหน้า","url":"/c4c/products/2026/c4c-2026-pink-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีชมพู ด้านหลัง","url":"/c4c/products/2026/c4c-2026-pink-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีชมพู","url":"/c4c/products/2026/c4c-2026-pink-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีชมพู","url":"/c4c/products/2026/c4c-2026-pink-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีชมพู ด้านหน้า","url":"/c4c/products/2026/c4c-2026-pink-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-TEE-NVY","name":"เสื้อคอกลม C4C 2026 — สีกรม","color":"กรม","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"power-on-tee","images":[{"alt":"เสื้อคอกลม C4C 2026 สีกรม ด้านหน้า","url":"/c4c/products/2026/c4c-2026-navy-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีกรม ด้านหลัง","url":"/c4c/products/2026/c4c-2026-navy-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีกรม","url":"/c4c/products/2026/c4c-2026-navy-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีกรม","url":"/c4c/products/2026/c4c-2026-navy-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีกรม ด้านหน้า","url":"/c4c/products/2026/c4c-2026-navy-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-TEE-YLW","name":"เสื้อคอกลม C4C 2026 — สีเหลือง","color":"เหลือง","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"commerce-champion-tee","images":[{"alt":"เสื้อคอกลม C4C 2026 สีเหลือง ด้านหน้า","url":"/c4c/products/2026/c4c-2026-yellow-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีเหลือง ด้านหลัง","url":"/c4c/products/2026/c4c-2026-yellow-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีเหลือง","url":"/c4c/products/2026/c4c-2026-yellow-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีเหลือง","url":"/c4c/products/2026/c4c-2026-yellow-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีเหลือง ด้านหน้า","url":"/c4c/products/2026/c4c-2026-yellow-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-TEE-BLK","name":"เสื้อคอกลม C4C 2026 — สีดำ","color":"ดำ","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"the-mvp-crew","images":[{"alt":"เสื้อคอกลม C4C 2026 สีดำ ด้านหน้า","url":"/c4c/products/2026/c4c-2026-black-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีดำ ด้านหลัง","url":"/c4c/products/2026/c4c-2026-black-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีดำ","url":"/c4c/products/2026/c4c-2026-black-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีดำ","url":"/c4c/products/2026/c4c-2026-black-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีดำ ด้านหน้า","url":"/c4c/products/2026/c4c-2026-black-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-TEE-WHT","name":"เสื้อคอกลม C4C 2026 — สีขาว","color":"ขาว","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"sprint-quarter-zip","images":[{"alt":"เสื้อคอกลม C4C 2026 สีขาว ด้านหน้า","url":"/c4c/products/2026/c4c-2026-white-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีขาว ด้านหลัง","url":"/c4c/products/2026/c4c-2026-white-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีขาว","url":"/c4c/products/2026/c4c-2026-white-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีขาว","url":"/c4c/products/2026/c4c-2026-white-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีขาว ด้านหน้า","url":"/c4c/products/2026/c4c-2026-white-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-TEE-BRG","name":"เสื้อคอกลม C4C 2026 — สีเลือดหมู","color":"เลือดหมู","price":199,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"velocity-long-sleeve-tee","images":[{"alt":"เสื้อคอกลม C4C 2026 สีเลือดหมู ด้านหน้า","url":"/c4c/products/2026/c4c-2026-maroon-front.webp"},{"alt":"เสื้อคอกลม C4C 2026 สีเลือดหมู ด้านหลัง","url":"/c4c/products/2026/c4c-2026-maroon-back.webp"},{"alt":"นายแบบสวมเสื้อ C4C 2026 สีเลือดหมู","url":"/c4c/products/2026/c4c-2026-maroon-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อ C4C 2026 สีเลือดหมู","url":"/c4c/products/2026/c4c-2026-maroon-model.webp"},"sizeSetId":"c4c-crewneck","frameImage":{"alt":"เสื้อคอกลม C4C 2026 สีเลือดหมู ด้านหน้า","url":"/c4c/products/2026/c4c-2026-maroon-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":30,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-POLO-BLK","name":"เสื้อโปโลค่าย C4C 2026 — สีดำ","color":"ดำ","price":350,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"c4c-2026-polo-black","images":[{"alt":"เสื้อโปโลค่าย C4C 2026 สีดำ ด้านหน้า","url":"/c4c/products/2026/c4c-2026-polo-black-front.webp"},{"alt":"เสื้อโปโลค่าย C4C 2026 สีดำ ด้านหลัง","url":"/c4c/products/2026/c4c-2026-polo-black-back.webp"},{"alt":"นายแบบสวมเสื้อโปโลค่าย C4C 2026 สีดำ","url":"/c4c/products/2026/c4c-2026-polo-black-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อโปโลค่าย C4C 2026 สีดำ","url":"/c4c/products/2026/c4c-2026-polo-black-model.webp"},"sizeSetId":"c4c-polo","frameImage":{"alt":"เสื้อโปโลค่าย C4C 2026 สีดำ ด้านหน้า","url":"/c4c/products/2026/c4c-2026-polo-black-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":29,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}},{"sku":"C4C-POLO-WHT","name":"เสื้อโปโลค่าย C4C 2026 — สีขาว","color":"ขาว","price":350,"sizes":["S","M","L","XL","2XL","3XL","4XL","5XL"],"handle":"c4c-2026-polo-white","images":[{"alt":"เสื้อโปโลค่าย C4C 2026 สีขาว ด้านหน้า","url":"/c4c/products/2026/c4c-2026-polo-white-front.webp"},{"alt":"เสื้อโปโลค่าย C4C 2026 สีขาว ด้านหลัง","url":"/c4c/products/2026/c4c-2026-polo-white-back.webp"},{"alt":"นายแบบสวมเสื้อโปโลค่าย C4C 2026 สีขาว","url":"/c4c/products/2026/c4c-2026-polo-white-model.webp"}],"visible":true,"currency":"THB","featured":false,"available":true,"sideImage":{"alt":"นายแบบสวมเสื้อโปโลค่าย C4C 2026 สีขาว","url":"/c4c/products/2026/c4c-2026-polo-white-model.webp"},"sizeSetId":"c4c-polo","frameImage":{"alt":"เสื้อโปโลค่าย C4C 2026 สีขาว ด้านหน้า","url":"/c4c/products/2026/c4c-2026-polo-white-front.webp"},"addon":{"enabled":true,"name":"ริสแบนด์ C4C 2026","price":29,"image":"/c4c/addons/c4c-code-bracelet.webp","imageAlt":"ริสแบนด์ C4C 2026"}}],"sizeSets":[{"id":"c4c-crewneck","name":"เสื้อคอกลม C4C 2026","rows":[{"size":"S","chest":"32","length":"25","priceAdjustment":0},{"size":"M","chest":"36","length":"27","priceAdjustment":0},{"size":"L","chest":"40","length":"29","priceAdjustment":0},{"size":"XL","chest":"44","length":"31","priceAdjustment":0},{"size":"2XL","chest":"48","length":"32","priceAdjustment":30},{"size":"3XL","chest":"52","length":"33","priceAdjustment":30},{"size":"4XL","chest":"54","length":"34","priceAdjustment":30},{"size":"5XL","chest":"56","length":"35","priceAdjustment":30}],"tags":[],"unit":"นิ้ว","notes":"","description":"","material":"","fit":"","care":""},{"id":"c4c-polo","name":"เสื้อโปโลค่าย C4C 2026","rows":[{"size":"S","chest":"38","length":"26","priceAdjustment":0},{"size":"M","chest":"40","length":"27","priceAdjustment":0},{"size":"L","chest":"42","length":"28","priceAdjustment":0},{"size":"XL","chest":"44","length":"29","priceAdjustment":0},{"size":"2XL","chest":"46","length":"30","priceAdjustment":0},{"size":"3XL","chest":"48","length":"31","priceAdjustment":0},{"size":"4XL","chest":"50","length":"31","priceAdjustment":0},{"size":"5XL","chest":"52","length":"32","priceAdjustment":0}],"tags":[],"unit":"นิ้ว","notes":"","description":"","material":"","fit":"","care":""}],"schemaVersion":1}$catalog$::jsonb
  )
)
where not exists (select 1 from public.products);

delete from public.store_settings
where key = 'products'
  and exists (select 1 from public.products);

-- Enable Realtime for these tables once in Supabase Dashboard > Database > Publications:
-- products, product_size_sets, product_size_set_rows, store_settings.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('c4c-products', 'c4c-products', true, 8388608, array['image/png', 'image/jpeg', 'image/webp', 'image/avif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

insert into storage.buckets (id, name, public)
values ('c4c-payment-slips', 'c4c-payment-slips', false)
on conflict (id) do nothing;

comment on table public.products is 'C4C Store catalog products; managed by the protected server.';
comment on table public.product_size_sets is 'Reusable C4C garment specifications and size charts.';
comment on table public.product_size_set_rows is 'Measurements for each size in a reusable size set.';
comment on table public.orders is 'Customer orders; access only from the protected server.';
