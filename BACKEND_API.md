# InvoiceKilat - Backend API Documentation

> Complete reference untuk semua backend functions yang bisa digunakan dari UI Lovable.

---

## 📚 Table of Contents

1. [Calculation Functions](#calculation-functions)
2. [Invoice CRUD](#invoice-crud)
3. [Item CRUD](#item-crud)
4. [Authentication](#authentication)
5. [Types Reference](#types-reference)
6. [Usage Examples](#usage-examples)

---

## 🧮 Calculation Functions

### File: `src/lib/calc.ts`

#### `validateItemInput(qty: number, harga_satuan: number): string | null`

Validasi input item sebelum calculation.

**Parameters:**
- `qty` (number): Quantity item
- `harga_satuan` (number): Harga per unit

**Returns:**
- `string | null`: Error message jika invalid, null jika valid

**Example:**
```typescript
const error = validateItemInput(0, 100000);
// Returns: "Qty tidak boleh 0"

const error2 = validateItemInput(2, -50000);
// Returns: "Harga satuan tidak boleh negatif"

const error3 = validateItemInput(2, 100000);
// Returns: null (valid)
```

---

#### `calculateItemTotal(qty: number, harga_satuan: number): number`

Hitung total untuk satu item.

**Parameters:**
- `qty` (number): Quantity
- `harga_satuan` (number): Harga per unit

**Returns:**
- `number`: Total (qty × harga_satuan)

**Throws:**
- Error jika input invalid

**Example:**
```typescript
const total = calculateItemTotal(3, 500000);
// Returns: 1500000
```

---

#### `calculateInvoice(items: InvoiceItem[], pajakPersen: number = 0): InvoiceCalculation`

Hitung subtotal, pajak, dan total invoice (tanpa diskon).

**Parameters:**
- `items` (InvoiceItem[]): Array of invoice items
- `pajakPersen` (number, optional): Tax percentage (default: 0)

**Returns:**
- `InvoiceCalculation`: Object dengan subtotal, diskon, pajak, total

**Example:**
```typescript
const items = [
  { qty: 1, harga_satuan: 5000000, total: 5000000, deskripsi: "Web Dev" },
  { qty: 2, harga_satuan: 1000000, total: 2000000, deskripsi: "Design" }
];

const result = calculateInvoice(items, 11);
// Returns:
// {
//   subtotal: 7000000,
//   diskon: 0,
//   pajak: 770000,
//   total: 7770000
// }
```

---

#### `calculateInvoiceWithDiscount(items: InvoiceItem[], discount: DiscountConfig, pajakPersen: number = 0): InvoiceCalculation`

Hitung invoice dengan diskon (percentage atau nominal).

**Parameters:**
- `items` (InvoiceItem[]): Array of invoice items
- `discount` (DiscountConfig): Discount configuration
- `pajakPersen` (number, optional): Tax percentage (default: 0)

**Returns:**
- `InvoiceCalculation`: Object dengan subtotal, diskon, pajak, total

**Example:**
```typescript
// Percentage discount
const discount1 = { type: "percent", value: 10 };
const result1 = calculateInvoiceWithDiscount(items, discount1, 11);
// Diskon 10% dari subtotal

// Nominal discount
const discount2 = { type: "nominal", value: 500000 };
const result2 = calculateInvoiceWithDiscount(items, discount2, 11);
// Diskon Rp 500.000
```

---

## 📄 Invoice CRUD

### File: `src/actions/invoice.ts`

#### `createInvoice(data: CreateInvoice): Promise<Invoice>`

Buat invoice baru.

**Parameters:**
- `data` (CreateInvoice): Invoice data

**Returns:**
- `Promise<Invoice>`: Created invoice object

**Requires:**
- User must be authenticated

**Side Effects:**
- Revalidates `/dashboard` path

**Example:**
```typescript
const invoice = await createInvoice({
  nomor_invoice: "INV-001",
  tanggal: "2024-01-15",
  jatuh_tempo: "2024-02-15",
  status: "draft",
  subtotal: 5000000,
  diskon: 0,
  pajak: 550000,
  total: 5550000
});
```

---

#### `getInvoices(): Promise<Invoice[]>`

Get semua invoice milik user yang login.

**Returns:**
- `Promise<Invoice[]>`: Array of invoices (sorted by newest first)

**Requires:**
- User must be authenticated

**Example:**
```typescript
const invoices = await getInvoices();
// Returns: [{ id: "...", nomor_invoice: "INV-001", ... }, ...]
```

---

#### `getInvoiceById(id: string): Promise<InvoiceWithItems | null>`

Get detail invoice beserta items-nya.

**Parameters:**
- `id` (string): Invoice UUID

**Returns:**
- `Promise<InvoiceWithItems | null>`: Invoice with items array, or null if not found

**Requires:**
- User must be authenticated
- User must own the invoice

**Example:**
```typescript
const invoice = await getInvoiceById("uuid-here");
// Returns:
// {
//   id: "...",
//   nomor_invoice: "INV-001",
//   items: [
//     { deskripsi: "Web Dev", qty: 1, harga_satuan: 5000000, ... }
//   ],
//   ...
// }
```

---

#### `updateInvoice(id: string, data: UpdateInvoice): Promise<Invoice>`

Update invoice data.

**Parameters:**
- `id` (string): Invoice UUID
- `data` (UpdateInvoice): Fields to update

**Returns:**
- `Promise<Invoice>`: Updated invoice object

**Requires:**
- User must be authenticated
- User must own the invoice

**Side Effects:**
- Revalidates `/dashboard` and `/invoice/[id]` paths

**Example:**
```typescript
await updateInvoice("uuid-here", {
  status: "paid",
  total: 5550000
});
```

---

#### `deleteInvoice(id: string): Promise<void>`

Delete invoice (cascade delete items).

**Parameters:**
- `id` (string): Invoice UUID

**Requires:**
- User must be authenticated
- User must own the invoice

**Side Effects:**
- Deletes all associated items
- Revalidates `/dashboard` path

**Example:**
```typescript
await deleteInvoice("uuid-here");
```

---

## 📦 Item CRUD

### File: `src/actions/item.ts`

#### `addInvoiceItem(data: CreateInvoiceItem): Promise<InvoiceItem>`

Tambah item ke invoice.

**Parameters:**
- `data` (CreateInvoiceItem): Item data

**Returns:**
- `Promise<InvoiceItem>`: Created item object

**Requires:**
- User must be authenticated
- User must own the invoice

**Side Effects:**
- Revalidates `/invoice/[invoice_id]` path

**Example:**
```typescript
const item = await addInvoiceItem({
  invoice_id: "invoice-uuid",
  deskripsi: "Web Development",
  qty: 1,
  harga_satuan: 5000000,
  total: 5000000
});
```

---

#### `updateInvoiceItem(itemId: string, data: UpdateInvoiceItem): Promise<InvoiceItem>`

Update item data.

**Parameters:**
- `itemId` (string): Item UUID
- `data` (UpdateInvoiceItem): Fields to update

**Returns:**
- `Promise<InvoiceItem>`: Updated item object

**Requires:**
- User must be authenticated
- User must own the invoice

**Side Effects:**
- Revalidates invoice page

**Example:**
```typescript
await updateInvoiceItem("item-uuid", {
  qty: 2,
  harga_satuan: 5000000,
  total: 10000000
});
```

---

#### `deleteInvoiceItem(itemId: string): Promise<void>`

Delete item dari invoice.

**Parameters:**
- `itemId` (string): Item UUID

**Requires:**
- User must be authenticated
- User must own the invoice

**Side Effects:**
- Revalidates invoice page

**Example:**
```typescript
await deleteInvoiceItem("item-uuid");
```

---

## 🔐 Authentication

### File: `src/lib/auth.ts`

#### `getUser(): Promise<User | null>`

Get current authenticated user.

**Returns:**
- `Promise<User | null>`: User object or null if not authenticated

**Example:**
```typescript
const user = await getUser();
if (user) {
  console.log(user.email);
}
```

---

#### `signIn(email: string, password: string): Promise<{ error: Error | null }>`

Login user.

**Parameters:**
- `email` (string): User email
- `password` (string): User password

**Returns:**
- `Promise<{ error: Error | null }>`: Error object if failed, null if success

**Example:**
```typescript
const { error } = await signIn("user@example.com", "password123");
if (error) {
  console.error("Login failed:", error.message);
} else {
  // Redirect to dashboard
}
```

---

#### `signUp(email: string, password: string): Promise<{ error: Error | null }>`

Register new user.

**Parameters:**
- `email` (string): User email
- `password` (string): User password (min 6 characters)

**Returns:**
- `Promise<{ error: Error | null }>`: Error object if failed, null if success

**Side Effects:**
- Creates profile in database (via trigger)

**Example:**
```typescript
const { error } = await signUp("newuser@example.com", "password123");
if (error) {
  console.error("Registration failed:", error.message);
} else {
  // Auto login and redirect
}
```

---

#### `signOut(): Promise<void>`

Logout user.

**Example:**
```typescript
await signOut();
// Redirect to login page
```

---

## 📋 Types Reference

```typescript
// Invoice
interface Invoice {
  id: string;
  user_id: string;
  nomor_invoice: string;
  tanggal: string;          // Format: YYYY-MM-DD
  jatuh_tempo: string;      // Format: YYYY-MM-DD
  status: "draft" | "unpaid" | "paid";
  subtotal: number;
  diskon: number;
  pajak: number;
  total: number;
  created_at: string;
  updated_at: string;
}

// Invoice Item
interface InvoiceItem {
  id: string;
  invoice_id: string;
  deskripsi: string;
  qty: number;
  harga_satuan: number;
  total: number;
  created_at: string;
}

// Invoice with Items
interface InvoiceWithItems extends Invoice {
  items: InvoiceItem[];
}

// Calculation Result
interface InvoiceCalculation {
  subtotal: number;
  diskon: number;
  pajak: number;
  total: number;
}

// Discount Config
interface DiscountConfig {
  type: "percent" | "nominal";
  value: number;
}

// Create Invoice Input
interface CreateInvoice {
  nomor_invoice: string;
  tanggal: string;
  jatuh_tempo: string;
  status: "draft" | "unpaid" | "paid";
  subtotal: number;
  diskon: number;
  pajak: number;
  total: number;
}

// Update Invoice Input
interface UpdateInvoice {
  nomor_invoice?: string;
  tanggal?: string;
  jatuh_tempo?: string;
  status?: "draft" | "unpaid" | "paid";
  subtotal?: number;
  diskon?: number;
  pajak?: number;
  total?: number;
}

// Create Item Input
interface CreateInvoiceItem {
  invoice_id: string;
  deskripsi: string;
  qty: number;
  harga_satuan: number;
  total: number;
}

// Update Item Input
interface UpdateInvoiceItem {
  deskripsi?: string;
  qty?: number;
  harga_satuan?: number;
  total?: number;
}

// User
interface User {
  id: string;
  email: string;
}
```

---

## 💡 Usage Examples

### Example 1: Create Invoice with Items

```typescript
"use client";

import { useState } from "react";
import { createInvoice } from "@/actions/invoice";
import { addInvoiceItem } from "@/actions/item";
import { calculateInvoice } from "@/lib/calc";

export function CreateInvoiceFlow() {
  const [items, setItems] = useState([
    { deskripsi: "Web Development", qty: 1, harga_satuan: 5000000, total: 5000000 }
  ]);

  async function handleCreate() {
    // Calculate totals
    const calc = calculateInvoice(items, 11);

    // Create invoice
    const invoice = await createInvoice({
      nomor_invoice: "INV-001",
      tanggal: "2024-01-15",
      jatuh_tempo: "2024-02-15",
      status: "draft",
      ...calc
    });

    // Add items
    for (const item of items) {
      await addInvoiceItem({
        invoice_id: invoice.id,
        ...item
      });
    }

    // Redirect to invoice detail
    router.push(`/invoice/${invoice.id}`);
  }

  return <button onClick={handleCreate}>Create Invoice</button>;
}
```

### Example 2: Real-time Calculation

```typescript
"use client";

import { useState, useEffect } from "react";
import { calculateInvoice } from "@/lib/calc";

export function InvoiceCalculator() {
  const [items, setItems] = useState([]);
  const [taxPercent, setTaxPercent] = useState(11);
  const [calculation, setCalculation] = useState(null);

  // Recalculate when items or tax changes
  useEffect(() => {
    if (items.length > 0) {
      const calc = calculateInvoice(items, taxPercent);
      setCalculation(calc);
    }
  }, [items, taxPercent]);

  return (
    <div>
      <p>Subtotal: Rp {calculation?.subtotal.toLocaleString()}</p>
      <p>Pajak: Rp {calculation?.pajak.toLocaleString()}</p>
      <p>Total: Rp {calculation?.total.toLocaleString()}</p>
    </div>
  );
}
```

### Example 3: Protected Page

```typescript
import { getUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getInvoices } from "@/actions/invoice";

export default async function DashboardPage() {
  // Check authentication
  const user = await getUser();
  if (!user) {
    redirect("/login");
  }

  // Fetch user's invoices
  const invoices = await getInvoices();

  return (
    <div>
      <h1>Welcome, {user.email}</h1>
      <InvoiceList invoices={invoices} />
    </div>
  );
}
```

---

## 🔒 Security Notes

1. **All server actions check authentication** - User harus login
2. **RLS policies enforce ownership** - User hanya bisa akses invoice sendiri
3. **Input validation** - Semua input di-validate sebelum save
4. **No SQL injection** - Menggunakan Supabase client yang aman

---

## 🚨 Error Handling

Semua functions bisa throw error. Wrap dengan try-catch:

```typescript
try {
  const invoice = await createInvoice(data);
} catch (error) {
  console.error("Failed to create invoice:", error);
  toast.error("Gagal membuat invoice");
}
```

---

**Last Updated:** 2025-12-30
**Version:** 1.0.0
