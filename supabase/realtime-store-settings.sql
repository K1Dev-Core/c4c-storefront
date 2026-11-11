-- Optional realtime-only patch. The full setup and catalog migration are in schema.sql.
do $$
declare
  table_name text;
begin
  foreach table_name in array array['products', 'product_size_sets', 'product_size_set_rows', 'store_settings'] loop
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = table_name
    ) then
      execute format('alter publication supabase_realtime add table public.%I', table_name);
    end if;
  end loop;
end;
$$;
