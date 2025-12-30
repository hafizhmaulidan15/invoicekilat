# 🗄️ Supabase Setup Guide — InvoiceKilat

## Step 1: Buat Supabase Project

1. Buka [supabase.com](https://supabase.com)
2. Sign in / Sign up
3. Klik **New Project**
4. Isi:
   - **Name:** `InvoiceKilat`
   - **Database Password:** (kZWiUJs9zB?7Y4q)
   - **Region:** Southeast Asia (Singapore)
5. Tunggu ~2 menit sampai project ready

---

## Step 2: Dapatkan API Keys

1. Di dashboard project, buka **Settings** → **API**
2. Copy 2 values ini:
   - **Project URL** (https://sbzpbdkrrknmmnckfdzq.supabase.co)
   - **anon public** key (eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNienBiZGtycmtubW1uY2tmZHpxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcwNDYwNzQsImV4cCI6MjA4MjYyMjA3NH0.8OyhL9mo9SVlP043ttAcGWqLdPbK6P4m6CPFngbBgnw)

---

## Step 3: Update .env.local

Buka file `.env.local` di root project, ganti dengan credentials kamu:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Step 4: Run SQL Schema

1. Di Supabase dashboard, buka **SQL Editor**
2. Klik **New query**
3. Copy semua isi dari `supabase/schema.sql`
4. Paste ke SQL Editor
5. Klik **Run** (atau Ctrl+Enter)
6. Tunggu sampai selesai (✓ Success)

---

## Step 5: Verify Tables

1. Buka **Table Editor**
2. Pastikan 3 tabel ini ada:
   - ✅ `profiles`
   - ✅ `invoices`
   - ✅ `invoice_items`

---

## Step 6: Test Insert Dummy Invoice

### 6.1 Buat User Dummy (via Auth)

Di **Authentication** → **Users** → **Add user**:
- Email: `test@invoicekilat.com`
- Password: `test123456`
- Auto Confirm: ✅

Copy **User UID** (contoh: `550e8400-e29b-41d4-a716-446655440000`)

### 6.2 Insert Profile

Di **SQL Editor**, run:

```sql
INSERT INTO profiles (id, email, nama_bisnis)
VALUES ('550e8400-e29b-41d4-a716-446655440000', 'test@invoicekilat.com', 'Test Business');
```

### 6.3 Insert Invoice

```sql
INSERT INTO invoices (user_id, nomor_invoice, tanggal, jatuh_tempo, status, total)
VALUES (
  '550e8400-e29b-41d4-a716-446655440000',
  'INV-001',
  '2025-01-01',
  '2025-01-15',
  'draft',
  1000000
);
```

### 6.4 Get Invoice ID

```sql
SELECT id FROM invoices WHERE nomor_invoice = 'INV-001';
```

Copy **invoice_id** (contoh: `abc-123-def`)

### 6.5 Insert Invoice Items

```sql
INSERT INTO invoice_items (invoice_id, deskripsi, qty, harga_satuan, total)
VALUES 
  ('abc-123-def', 'Website Development', 1, 800000, 800000),
  ('abc-123-def', 'Domain & Hosting', 1, 200000, 200000);
```

---

## Step 7: Verify Data

Di **Table Editor**, buka tabel `invoices`:
- Pastikan ada 1 row dengan `nomor_invoice = 'INV-001'`

Buka tabel `invoice_items`:
- Pastikan ada 2 rows dengan `invoice_id` yang sama

---

## ✅ Done!

Database setup selesai. Kamu sudah punya:
- ✅ 3 tabel dengan foreign keys
- ✅ RLS policies aktif
- ✅ 1 invoice dummy dengan 2 items

**Next:** Restart dev server untuk load env vars:
```bash
# Stop server (Ctrl+C)
npm run dev
```
