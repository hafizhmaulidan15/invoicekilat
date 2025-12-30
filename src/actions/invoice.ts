"use server";

import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import type { CreateInvoice, UpdateInvoice, Invoice, InvoiceWithItems } from "@/lib/types/database";

/**
 * Create new invoice
 */
export async function createInvoice(data: CreateInvoice): Promise<Invoice> {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    const supabase = await createClient();

    const { data: invoice, error } = await supabase
        .from("invoices")
        .insert({
            ...data,
            user_id: user.id,
        })
        .select()
        .single();

    if (error) throw new Error(error.message);

    revalidatePath("/dashboard");
    return invoice;
}

/**
 * Get all invoices for current user
 */
export async function getInvoices(): Promise<Invoice[]> {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    const supabase = await createClient();

    const { data, error } = await supabase
        .from("invoices")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);

    return data || [];
}

/**
 * Get invoice by ID with items
 */
export async function getInvoiceById(id: string): Promise<InvoiceWithItems | null> {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    const supabase = await createClient();

    const { data: invoice, error: invoiceError } = await supabase
        .from("invoices")
        .select("*")
        .eq("id", id)
        .eq("user_id", user.id)
        .single();

    if (invoiceError || !invoice) return null;

    const { data: items, error: itemsError } = await supabase
        .from("invoice_items")
        .select("*")
        .eq("invoice_id", id)
        .order("created_at", { ascending: true });

    if (itemsError) throw new Error(itemsError.message);

    return {
        ...invoice,
        items: items || [],
    };
}

/**
 * Update invoice
 */
export async function updateInvoice(id: string, data: UpdateInvoice): Promise<Invoice> {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    const supabase = await createClient();

    const { data: invoice, error } = await supabase
        .from("invoices")
        .update({
            ...data,
            updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .eq("user_id", user.id)
        .select()
        .single();

    if (error) throw new Error(error.message);

    revalidatePath("/dashboard");
    revalidatePath(`/invoice/${id}`);
    return invoice;
}

/**
 * Delete invoice
 */
export async function deleteInvoice(id: string): Promise<void> {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    const supabase = await createClient();

    const { error } = await supabase
        .from("invoices")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);

    if (error) throw new Error(error.message);

    revalidatePath("/dashboard");
}
