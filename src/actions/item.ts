"use server";

import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import type { CreateInvoiceItem, UpdateInvoiceItem, InvoiceItem } from "@/lib/types/database";

/**
 * Add invoice item
 */
export async function addInvoiceItem(data: CreateInvoiceItem): Promise<InvoiceItem> {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    const supabase = await createClient();

    // Verify user owns the invoice
    const { data: invoice } = await supabase
        .from("invoices")
        .select("user_id")
        .eq("id", data.invoice_id)
        .single();

    if (!invoice || invoice.user_id !== user.id) {
        throw new Error("Unauthorized");
    }

    const { data: item, error } = await supabase
        .from("invoice_items")
        .insert(data)
        .select()
        .single();

    if (error) throw new Error(error.message);

    revalidatePath(`/invoice/${data.invoice_id}`);
    return item;
}

/**
 * Update invoice item
 */
export async function updateInvoiceItem(itemId: string, data: UpdateInvoiceItem): Promise<InvoiceItem> {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    const supabase = await createClient();

    const { data: item, error } = await supabase
        .from("invoice_items")
        .update(data)
        .eq("id", itemId)
        .select()
        .single();

    if (error) throw new Error(error.message);

    revalidatePath(`/invoice/${item.invoice_id}`);
    return item;
}

/**
 * Delete invoice item
 */
export async function deleteInvoiceItem(itemId: string): Promise<void> {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    const supabase = await createClient();

    // Get invoice_id before deleting
    const { data: item } = await supabase
        .from("invoice_items")
        .select("invoice_id")
        .eq("id", itemId)
        .single();

    const { error } = await supabase
        .from("invoice_items")
        .delete()
        .eq("id", itemId);

    if (error) throw new Error(error.message);

    if (item) {
        revalidatePath(`/invoice/${item.invoice_id}`);
    }
}
