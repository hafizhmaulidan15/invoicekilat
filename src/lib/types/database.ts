// Database types for InvoiceKilat

export type InvoiceStatus = "draft" | "unpaid" | "paid";

export interface Profile {
    id: string;
    email: string;
    nama_bisnis: string | null;
    logo_url: string | null;
    created_at: string;
}

export interface Invoice {
    id: string;
    user_id: string;
    nomor_invoice: string;
    tanggal: string;
    jatuh_tempo: string;
    status: InvoiceStatus;
    subtotal: number;
    diskon: number;
    pajak: number;
    total: number;
    created_at: string;
    updated_at: string;
}

export interface InvoiceItem {
    id: string;
    invoice_id: string;
    deskripsi: string;
    qty: number;
    harga_satuan: number;
    total: number;
    created_at: string;
}

// For creating new records (omit auto-generated fields)
export type CreateInvoice = Omit<Invoice, "id" | "created_at" | "updated_at">;
export type CreateInvoiceItem = Omit<InvoiceItem, "id" | "created_at">;

// For updating records
export type UpdateInvoice = Partial<Omit<Invoice, "id" | "user_id" | "created_at">>;
export type UpdateInvoiceItem = Partial<Omit<InvoiceItem, "id" | "invoice_id" | "created_at">>;

// Invoice with items (for full display)
export interface InvoiceWithItems extends Invoice {
    items: InvoiceItem[];
}
