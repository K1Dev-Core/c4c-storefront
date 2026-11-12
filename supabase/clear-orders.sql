-- C4C Store: สคริปต์สำหรับเคลียร์ข้อมูลคำสั่งซื้อทั้งหมด
-- นำโค้ดนี้ไปวางใน Supabase Dashboard > SQL Editor > New query แล้วกด Run

-- ลบรายการคำสั่งซื้อทั้งหมดในตาราง orders
truncate table public.orders cascade;

-- หมายเหตุสำหรับไฟล์สลิป:
-- Supabase ไม่อนุญาตให้ใช้คำสั่ง DELETE ลงตาราง storage โดยตรง (ติด storage.protect_delete)
-- หากต้องการลบไฟล์สลิปทั้งหมด สามารถทำได้ง่ายๆ ผ่านเมนู:
-- Supabase Dashboard > Storage > คลิกจุดสามจุดที่ bucket 'c4c-payment-slips' > เลือก 'Empty bucket'

