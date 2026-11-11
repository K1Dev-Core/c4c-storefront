-- Run this migration in the Supabase SQL Editor to enable checkout and order history.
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
alter table public.orders enable row level security;
revoke all on public.orders from anon, authenticated;
grant all on public.orders to service_role;
comment on table public.orders is 'C4C Store customer orders; access only from the protected server using the Supabase service role.';

-- Keep customer transfer slips private; only the server service role can read them.
insert into storage.buckets (id, name, public) values ('c4c-payment-slips', 'c4c-payment-slips', false) on conflict (id) do nothing;
