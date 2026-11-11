# Supabase database and Google sign-in

The Node server uses Supabase Auth for Google sign-in and Postgres for product configuration and user roles. The Supabase secret key is read by the server only; never put it in browser code or commit `.env`.

## Supabase project setup

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor. It creates the product config and role tables plus the public `c4c-products` image bucket.
2. In **Authentication → Providers → Google**, enable Google and enter the OAuth client ID and secret from Google Cloud. Those credentials belong in the Supabase dashboard, not this app's `.env`.
3. In Google Cloud, add `https://<project-ref>.supabase.co/auth/v1/callback` as an authorized redirect URI.
4. In Supabase **Authentication → URL Configuration**, set the Site URL and allow the application callback URL `http://localhost:4176/auth/callback`. For deployment, add the exact HTTPS callback URL.
5. Copy `.env.example` to `.env`. Set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, and `SUPABASE_ADMIN_EMAILS`. Keep `AUTH_CALLBACK_URL` aligned with the URL allowed in Supabase.
6. Restart the server and visit `/account`. The first successful login for an email in `SUPABASE_ADMIN_EMAILS` receives the `admin` role; other accounts receive `user`.

Use the Supabase project URL and API keys from the project dashboard. The `sb_secret_...` key bypasses row level security, so it is kept server-side and only used after the server verifies the signed-in user's role. Legacy `anon` and `service_role` keys are accepted as fallback, but new projects should use publishable and secret keys.

## Permissions

- Product config lives in `store_settings` under the `products` key. On first read, the server seeds that row from the existing `data/products.json`; later reads and admin edits use Supabase.
- New admin image uploads go to the Supabase Storage bucket; existing `/c4c/` images continue to work as local assets.
- User roles and display information live in `user_roles`. The app server reads and changes roles after verifying an admin session.
- RLS is enabled on both tables and direct client access is revoked. Only the server's secret key can access these tables.
- New accounts get `user`; only the configured bootstrap admin emails get `admin` automatically. Admins can manage roles at `/admin/users`; the last admin cannot be removed.
- `/admin/products` and `/api/admin/*` require an admin role whenever Supabase is configured. The local loopback preview retains a dev-only admin shortcut when Supabase is not configured.
- Supabase SSR stores PKCE verifier and session data in HTTP-only, SameSite=Lax cookies and refreshes sessions on the server.
