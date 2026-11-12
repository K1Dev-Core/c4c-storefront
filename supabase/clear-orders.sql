-- C4C Store: สคริปต์สำหรับเคลียร์ข้อมูลคำสั่งซื้อและไฟล์สลิปโอนเงินทั้งหมด
-- นำโค้ดนี้ไปวางใน Supabase Dashboard > SQL Editor > New query แล้วกด Run

-- 1. ลบไฟล์สลิปโอนเงินทั้งหมดใน Supabase Storage bucket 'c4c-payment-slips'
delete from storage.objects
where bucket_id = 'c4c-payment-slips';

-- 2. ลบรายการคำสั่งซื้อทั้งหมดในตาราง orders
truncate table public.orders cascade;
