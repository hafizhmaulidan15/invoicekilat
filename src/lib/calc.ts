// Invoice calculation utilities

export interface InvoiceItem {
    id: string;
    deskripsi: string;
    qty: number;
    harga_satuan: number;
    total: number;
}

export interface InvoiceCalculation {
    subtotal: number;
    diskon: number;
    pajak: number;
    total: number;
}

export interface DiscountConfig {
    type: "percent" | "nominal";
    value: number;
}

/**
 * Validate qty and harga_satuan
 */
export function validateItemInput(qty: number, harga_satuan: number): string | null {
    if (qty < 0) return "Qty tidak boleh negatif";
    if (harga_satuan < 0) return "Harga satuan tidak boleh negatif";
    if (qty === 0) return "Qty tidak boleh 0";
    return null;
}

/**
 * Calculate item total
 */
export function calculateItemTotal(qty: number, harga_satuan: number): number {
    const error = validateItemInput(qty, harga_satuan);
    if (error) throw new Error(error);

    return qty * harga_satuan;
}

/**
 * Calculate invoice totals with percent discount
 */
export function calculateInvoice(
    items: InvoiceItem[],
    diskonPersen: number = 0,
    pajakPersen: number = 0
): InvoiceCalculation {
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const diskon = subtotal * (diskonPersen / 100);
    const afterDiskon = subtotal - diskon;
    const pajak = afterDiskon * (pajakPersen / 100);
    const total = afterDiskon + pajak;

    return {
        subtotal,
        diskon,
        pajak,
        total,
    };
}

/**
 * Calculate invoice totals with flexible discount (percent or nominal)
 */
export function calculateInvoiceWithDiscount(
    items: InvoiceItem[],
    discount: DiscountConfig,
    pajakPersen: number = 0
): InvoiceCalculation {
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);

    // Calculate discount based on type
    const diskon = discount.type === "percent"
        ? subtotal * (discount.value / 100)
        : discount.value;

    const afterDiskon = subtotal - diskon;
    const pajak = afterDiskon * (pajakPersen / 100);
    const total = afterDiskon + pajak;

    return {
        subtotal,
        diskon,
        pajak,
        total,
    };
}
