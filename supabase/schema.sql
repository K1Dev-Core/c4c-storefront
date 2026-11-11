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

alter table public.store_settings enable row level security;
alter table public.user_roles enable row level security;

revoke all on public.store_settings from anon, authenticated;
revoke all on public.user_roles from anon, authenticated;
grant all on public.store_settings to service_role;
grant all on public.user_roles to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('c4c-products', 'c4c-products', true, 8388608, array['image/png', 'image/jpeg', 'image/webp', 'image/avif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

comment on table public.store_settings is 'Private server-managed C4C storefront configuration.';
comment on table public.user_roles is 'Private server-managed C4C account roles and profile summary.';
