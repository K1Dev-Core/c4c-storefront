# C4C Store admin

Open `/admin` while signed in as an administrator. The admin console contains the store overview, orders, product catalog, user roles, storefront copy, and the open/closed sales switch. Order records can be reviewed, updated, searched, and exported as CSV.

## Enable persistent Supabase orders

Run [`supabase/orders.sql`](supabase/orders.sql) once in the Supabase SQL Editor. The server validates product handles, visibility, availability, sizes, and prices before saving a submitted order. The order table has row level security enabled and is only accessed from the server with its service role key.

Local development without Supabase stores orders in `data/orders.json` and storefront copy in `data/storefront.json`.

## Order statuses

`pending` means the store has received the order request and still needs to confirm payment. The console can then mark it paid, preparing, shipped, completed, or cancelled, and save a tracking number and internal note. Online card/payment-provider processing is not configured by this order-recording flow.

## Step-by-step checkout

The storefront checkout uses three steps: select pickup or postal delivery and attach a transfer slip, enter recipient/contact details, then submit and show the order number. Configure the receiving bank, account holder, account number, and delivery fee in **หลังบ้าน → ข้อความหน้าร้าน → ข้อมูลรับชำระเงิน**. Postal orders use the configured fee; pickup has no shipping charge. The server calculates totals from the current catalog and stores slips privately (local `data/payment-slips` or the private Supabase `c4c-payment-slips` bucket). Admins can open a slip from the order details dialog.

## Product catalog and size sets

Run [`supabase/schema.sql`](supabase/schema.sql) in **Supabase Dashboard → SQL Editor → New query** and execute the entire file once. It creates `products`, `product_size_sets`, and `product_size_set_rows`, imports the old JSON catalog (or the included current catalog snapshot if the old database row is absent), and enables Realtime for catalog changes. The script also creates the existing store, user-role, order, and storage setup. Re-running it will not overwrite catalog edits after products have been imported.

The admin product editor then saves catalog changes to these Supabase tables through the server. Product images remain at their configured local or Supabase Storage URLs; this migration moves catalog data, not the image files themselves.
