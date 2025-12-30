# InvoiceKilat - Lovable AI Integration Guide

> Dokumentasi lengkap untuk mengintegrasikan UI dari Lovable AI dengan backend logic yang sudah dibuat.

---

## 🎯 Konsep Integration

**Separation of Concerns:**
- **Lovable AI** → Buat UI/UX yang cantik (components, pages, styling)
- **Backend (sudah ada)** → Database, auth, business logic, calculations
- **Integration** → Connect UI components dengan server actions & API

---

## 📁 File Structure

```
invoicekilat/
├── src/
│   ├── lib/                    # ✅ BACKEND LOGIC (Jangan diubah)
│   │   ├── calc.ts            # Calculation functions
│   │   ├── auth.ts            # Auth helpers
│   │   ├── supabase/          # Supabase clients
│   │   └── types/             # TypeScript types
│   │
│   ├── actions/               # ✅ SERVER ACTIONS (Jangan diubah)
│   │   ├── invoice.ts         # Invoice CRUD
│   │   └── item.ts            # Item CRUD
│   │
│   ├── app/                   # 🎨 UI LAYER (Bisa diganti dari Lovable)
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── invoice/
│   │   └── view/
│   │
│   └── components/            # 🎨 UI COMPONENTS (Bisa diganti dari Lovable)
│       ├── auth/
│       └── invoice/
│
├── supabase/                  # ✅ DATABASE (Jangan diubah)
│   └── schema.sql
│
└── .env.local                 # ✅ CONFIG (Jangan diubah)
```

---

## 🔧 Backend API Reference

### 1. Calculation Functions (`lib/calc.ts`)

#### `calculateItemTotal(qty: number, harga_satuan: number): number`
Menghitung total per item.

```typescript
import { calculateItemTotal } from "@/lib/calc";

const total = calculateItemTotal(2, 100000); // 200000
```

#### `calculateInvoice(items: InvoiceItem[], pajakPersen: number): InvoiceCalculation`
Menghitung subtotal, pajak, dan total invoice.

```typescript
import { calculateInvoice } from "@/lib/calc";

const items = [
  { qty: 1, harga_satuan: 5000000, total: 5000000 }
];

const result = calculateInvoice(items, 11);
// {
//   subtotal: 5000000,
//   diskon: 0,
//   pajak: 550000,
//   total: 5550000
// }
```

#### `calculateInvoiceWithDiscount(items, discount, pajakPersen): InvoiceCalculation`
Menghitung dengan diskon (percentage atau nominal).

```typescript
import { calculateInvoiceWithDiscount } from "@/lib/calc";

const discount = { type: "percent", value: 10 }; // 10% discount
const result = calculateInvoiceWithDiscount(items, discount, 11);
```

---

### 2. Server Actions

#### Invoice Actions (`actions/invoice.ts`)

**Create Invoice**
```typescript
import { createInvoice } from "@/actions/invoice";

const newInvoice = await createInvoice({
  nomor_invoice: "INV-001",
  tanggal: "2024-01-01",
  jatuh_tempo: "2024-01-31",
  status: "draft",
  subtotal: 5000000,
  diskon: 0,
  pajak: 550000,
  total: 5550000
});
```

**Get All Invoices**
```typescript
import { getInvoices } from "@/actions/invoice";

const invoices = await getInvoices(); // Returns array of user's invoices
```

**Get Invoice by ID**
```typescript
import { getInvoiceById } from "@/actions/invoice";

const invoice = await getInvoiceById("uuid-here");
// Returns invoice with items array
```

**Update Invoice**
```typescript
import { updateInvoice } from "@/actions/invoice";

await updateInvoice("uuid-here", {
  status: "paid",
  total: 5550000
});
```

**Delete Invoice**
```typescript
import { deleteInvoice } from "@/actions/invoice";

await deleteInvoice("uuid-here"); // Cascade deletes items
```

#### Item Actions (`actions/item.ts`)

**Add Item**
```typescript
import { addInvoiceItem } from "@/actions/item";

const item = await addInvoiceItem({
  invoice_id: "uuid-here",
  deskripsi: "Web Development",
  qty: 1,
  harga_satuan: 5000000,
  total: 5000000
});
```

**Update Item**
```typescript
import { updateInvoiceItem } from "@/actions/item";

await updateInvoiceItem("item-uuid", {
  qty: 2,
  total: 10000000
});
```

**Delete Item**
```typescript
import { deleteInvoiceItem } from "@/actions/item";

await deleteInvoiceItem("item-uuid");
```

---

### 3. Authentication (`lib/auth.ts`)

**Get Current User**
```typescript
import { getUser } from "@/lib/auth";

const user = await getUser(); // Returns user object or null
```

**Sign In**
```typescript
import { signIn } from "@/lib/auth";

const { error } = await signIn("email@example.com", "password");
if (error) {
  console.error(error.message);
}
```

**Sign Up**
```typescript
import { signUp } from "@/lib/auth";

const { error } = await signUp("email@example.com", "password");
```

**Sign Out**
```typescript
import { signOut } from "@/lib/auth";

await signOut();
```

---

## 🎨 UI Components Integration

### Example: Dashboard Page (Lovable UI)

```typescript
// app/dashboard/page.tsx
import { getInvoices } from "@/actions/invoice";

export default async function DashboardPage() {
  // ✅ Backend: Fetch data
  const invoices = await getInvoices();
  
  // 🎨 Lovable: Render your beautiful UI
  return (
    <YourBeautifulDashboard invoices={invoices} />
  );
}
```

### Example: Create Invoice Form (Lovable UI)

```typescript
"use client";

import { useState } from "react";
import { createInvoice } from "@/actions/invoice";
import { addInvoiceItem } from "@/actions/item";
import { calculateInvoice } from "@/lib/calc";

export function CreateInvoiceForm() {
  const [items, setItems] = useState([]);
  
  // ✅ Backend: Calculate totals
  const calculation = calculateInvoice(items, 11);
  
  async function handleSubmit() {
    // ✅ Backend: Create invoice
    const invoice = await createInvoice({
      nomor_invoice: "INV-002",
      tanggal: "2024-01-01",
      jatuh_tempo: "2024-01-31",
      status: "draft",
      ...calculation
    });
    
    // ✅ Backend: Add items
    for (const item of items) {
      await addInvoiceItem({
        invoice_id: invoice.id,
        ...item
      });
    }
  }
  
  // 🎨 Lovable: Your beautiful form UI
  return (
    <YourBeautifulForm
      items={items}
      calculation={calculation}
      onSubmit={handleSubmit}
    />
  );
}
```

---

## 📊 TypeScript Types

```typescript
// Invoice Type
interface Invoice {
  id: string;
  user_id: string;
  nomor_invoice: string;
  tanggal: string;
  jatuh_tempo: string;
  status: "draft" | "unpaid" | "paid";
  subtotal: number;
  diskon: number;
  pajak: number;
  total: number;
  created_at: string;
  updated_at: string;
}

// Invoice Item Type
interface InvoiceItem {
  id: string;
  invoice_id: string;
  deskripsi: string;
  qty: number;
  harga_satuan: number;
  total: number;
  created_at: string;
}

// Calculation Result Type
interface InvoiceCalculation {
  subtotal: number;
  diskon: number;
  pajak: number;
  total: number;
}

// Discount Config Type
interface DiscountConfig {
  type: "percent" | "nominal";
  value: number;
}
```

---

## 🔐 Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## 🚀 Workflow Integration

### Step 1: Design UI di Lovable AI
1. Buat dashboard design
2. Buat invoice form design
3. Buat invoice detail design
4. Export components dari Lovable

### Step 2: Replace UI Components
1. Copy components dari Lovable ke `src/components/`
2. Copy pages dari Lovable ke `src/app/`
3. **JANGAN UBAH** file di `src/lib/` dan `src/actions/`

### Step 3: Connect UI dengan Backend
1. Import server actions di components
2. Import calculation functions untuk real-time updates
3. Import auth functions untuk protected routes

### Step 4: Test Integration
1. Test login/register flow
2. Test create invoice
3. Test calculations
4. Test CRUD operations

---

## ✅ Checklist Integration

- [ ] UI components dari Lovable sudah di-copy
- [ ] Server actions sudah di-import di components
- [ ] Calculation functions sudah digunakan untuk real-time calc
- [ ] Auth flow sudah terkoneksi
- [ ] Protected routes sudah di-setup
- [ ] Toast notifications sudah di-integrate
- [ ] Form validation sudah di-implement
- [ ] Error handling sudah di-setup

---

## 🐛 Common Issues & Solutions

### Issue 1: "Cannot find module '@/actions/invoice'"
**Solution:** Pastikan `tsconfig.json` punya path alias:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Issue 2: "User not authenticated"
**Solution:** Pastikan middleware sudah protect routes:
```typescript
// middleware.ts sudah ada, jangan diubah
```

### Issue 3: Calculation tidak update
**Solution:** Gunakan `useEffect` untuk recalculate:
```typescript
useEffect(() => {
  const calc = calculateInvoice(items, taxPercent);
  setCalculation(calc);
}, [items, taxPercent]);
```

---

## 📞 Support

Jika ada masalah integration:
1. Check console untuk error messages
2. Verify environment variables
3. Test backend functions secara isolated
4. Check network tab untuk failed requests

---

## 🎯 Next Steps

1. **Buat UI di Lovable AI** dengan design yang Anda mau
2. **Export components** dari Lovable
3. **Replace UI files** di project ini
4. **Connect dengan backend** menggunakan guide ini
5. **Test end-to-end** functionality

**Backend logic sudah 100% ready!** Tinggal plug-and-play dengan UI dari Lovable.

---

**Last Updated:** 2025-12-30
**Version:** 1.0.0 (Backend Ready for Lovable Integration)
