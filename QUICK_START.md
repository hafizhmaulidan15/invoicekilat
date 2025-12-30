# InvoiceKilat - Quick Start Guide

> Panduan cepat untuk mulai development dengan Lovable AI integration.

---

## 🚀 5-Minute Setup

### 1. Clone & Install

```bash
cd D:\Fullstack\invoicekilat
npm install
```

### 2. Setup Environment

```bash
# Copy .env.example to .env.local
cp .env.example .env.local

# Edit .env.local dengan Supabase credentials Anda
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
```

### 3. Setup Database

```bash
# Login ke Supabase dashboard
# Buka SQL Editor
# Copy-paste isi file supabase/schema.sql
# Run SQL
```

### 4. Run Development Server

```bash
npm run dev
# Open http://localhost:3000
```

---

## ✅ Verify Backend Working

### Test 1: Authentication
1. Go to http://localhost:3000/register
2. Register dengan email & password
3. Should redirect to dashboard

### Test 2: Create Invoice
1. Click "Buat Invoice Baru"
2. Fill form dengan:
   - Nomor: INV-001
   - Tanggal: 2024-01-15
   - Jatuh Tempo: 2024-02-15
   - Add item: "Web Dev", Qty: 1, Price: 5000000
3. Save
4. Should see invoice in dashboard

### Test 3: Calculations
1. Open invoice detail
2. Verify:
   - Subtotal: Rp 5.000.000
   - Tax (11%): Rp 550.000
   - Total: Rp 5.550.000

✅ **Jika semua test pass, backend sudah ready!**

---

## 🎨 Integration dengan Lovable AI

### Step 1: Buat UI di Lovable

1. **Login ke Lovable AI**
2. **Create new project** atau open existing
3. **Design pages:**
   - Login page
   - Register page
   - Dashboard page
   - Create invoice page
   - Invoice detail page

### Step 2: Export dari Lovable

1. **Export components** dari Lovable
2. **Download** semua files
3. **Organize** files by type:
   - Pages → `src/app/`
   - Components → `src/components/`
   - Styles → `src/app/globals.css`

### Step 3: Copy ke Project

```bash
# Backup current UI (optional)
mkdir backup
cp -r src/app backup/
cp -r src/components backup/

# Copy Lovable files
# Replace files di src/app/ dan src/components/
# JANGAN replace files di src/lib/ dan src/actions/
```

### Step 4: Connect Backend

Di setiap page/component dari Lovable, import backend functions:

```typescript
// Example: Dashboard page
import { getInvoices } from "@/actions/invoice";

export default async function Dashboard() {
  const invoices = await getInvoices(); // ✅ Backend call
  
  return <YourLovableUI invoices={invoices} />; // 🎨 Lovable UI
}
```

### Step 5: Test Integration

```bash
npm run dev
# Test semua functionality
```

---

## 📁 File Organization

### ✅ JANGAN UBAH (Backend Logic)
```
src/
├── lib/
│   ├── calc.ts              # ✅ Calculation functions
│   ├── auth.ts              # ✅ Auth helpers
│   ├── supabase/            # ✅ Supabase clients
│   └── types/               # ✅ TypeScript types
├── actions/
│   ├── invoice.ts           # ✅ Invoice CRUD
│   └── item.ts              # ✅ Item CRUD
└── middleware.ts            # ✅ Route protection
```

### 🎨 BISA DIGANTI (UI Layer)
```
src/
├── app/
│   ├── login/page.tsx       # 🎨 Login UI
│   ├── register/page.tsx    # 🎨 Register UI
│   ├── dashboard/page.tsx   # 🎨 Dashboard UI
│   ├── invoice/             # 🎨 Invoice pages
│   └── globals.css          # 🎨 Styles
└── components/
    ├── auth/                # 🎨 Auth components
    └── invoice/             # 🎨 Invoice components
```

---

## 🔌 Common Integration Patterns

### Pattern 1: Server Component (Fetch Data)

```typescript
// app/dashboard/page.tsx
import { getInvoices } from "@/actions/invoice";

export default async function DashboardPage() {
  const invoices = await getInvoices();
  return <InvoiceList invoices={invoices} />;
}
```

### Pattern 2: Client Component (Interactive)

```typescript
"use client";

import { useState } from "react";
import { createInvoice } from "@/actions/invoice";

export function CreateInvoiceButton() {
  const [loading, setLoading] = useState(false);
  
  async function handleCreate() {
    setLoading(true);
    await createInvoice(data);
    setLoading(false);
  }
  
  return <button onClick={handleCreate}>Create</button>;
}
```

### Pattern 3: Real-time Calculation

```typescript
"use client";

import { useEffect, useState } from "react";
import { calculateInvoice } from "@/lib/calc";

export function InvoiceForm() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  
  useEffect(() => {
    const calc = calculateInvoice(items, 11);
    setTotal(calc.total);
  }, [items]);
  
  return <div>Total: Rp {total.toLocaleString()}</div>;
}
```

---

## 🐛 Troubleshooting

### Issue: "Module not found '@/actions/invoice'"

**Solution:**
```json
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Issue: "User not authenticated"

**Solution:**
```typescript
// Add to page
import { getUser } from "@/lib/auth";
import { redirect } from "next/navigation";

const user = await getUser();
if (!user) redirect("/login");
```

### Issue: Calculation tidak update

**Solution:**
```typescript
// Wrap dalam useEffect
useEffect(() => {
  const calc = calculateInvoice(items, tax);
  setCalculation(calc);
}, [items, tax]); // Dependencies
```

---

## 📚 Documentation Links

- **[LOVABLE_INTEGRATION.md](./LOVABLE_INTEGRATION.md)** - Complete integration guide
- **[BACKEND_API.md](./BACKEND_API.md)** - API reference
- **[PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)** - Full project docs
- **[README.md](./README.md)** - Project overview

---

## 🎯 Next Steps

1. ✅ Verify backend working (test auth, create invoice, calculations)
2. 🎨 Design UI di Lovable AI
3. 📦 Export & copy Lovable files
4. 🔌 Connect UI dengan backend functions
5. 🧪 Test end-to-end functionality
6. 🚀 Deploy to production

---

## 💡 Pro Tips

1. **Start small** - Integrate one page at a time
2. **Test frequently** - Test after each integration
3. **Use TypeScript** - Types will help catch errors
4. **Check console** - Look for error messages
5. **Read docs** - Refer to BACKEND_API.md for function usage

---

**Backend is ready! Tinggal plug UI dari Lovable.** 🚀

**Last Updated:** 2025-12-30
