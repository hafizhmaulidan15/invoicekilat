-- Test Insert: 1 Invoice Dummy
-- Run this AFTER creating a test user in Supabase Auth

-- Replace 'YOUR-USER-ID-HERE' with actual user UUID from auth.users

-- 1. Insert profile
INSERT INTO profiles (id, email, nama_bisnis)
VALUES ('YOUR-USER-ID-HERE', 'test@invoicekilat.com', 'Test Business Co.');

-- 2. Insert invoice
INSERT INTO invoices (user_id, nomor_invoice, tanggal, jatuh_tempo, status, subtotal, diskon, pajak, total)
VALUES (
  'YOUR-USER-ID-HERE',
  'INV-001',
  '2025-01-01',
  '2025-01-15',
  'draft',
  1000000,
  0,
  110000,
  1110000
)
RETURNING id;

-- 3. Get the invoice ID from above, then insert items
-- Replace 'INVOICE-ID-HERE' with the returned ID

INSERT INTO invoice_items (invoice_id, deskripsi, qty, harga_satuan, total)
VALUES 
  ('INVOICE-ID-HERE', 'Website Development', 1, 800000, 800000),
  ('INVOICE-ID-HERE', 'Domain & Hosting (1 year)', 1, 200000, 200000);

-- 4. Verify
SELECT 
  i.nomor_invoice,
  i.status,
  i.total,
  COUNT(ii.id) as item_count
FROM invoices i
LEFT JOIN invoice_items ii ON i.id = ii.invoice_id
WHERE i.nomor_invoice = 'INV-001'
GROUP BY i.id, i.nomor_invoice, i.status, i.total;
